// The Jcink renderer: theme spec in, complete Jcink skin out (CLAUDE.md section 13).
// It picks one library part per section, fills the placeholders, builds the stylesheet
// from the tokens, packs everything in Jcink's exact XML format and runs every check.

import fs from "node:fs";
import path from "node:path";
import type { LayoutSection, ThemeSpec } from "../spec/schema";
import { LAYOUT_SECTIONS, parseThemeSpec } from "../spec/schema";
import { fillTemplate } from "./template";
import { googleFontsHref, tokensToCss } from "./tokens";
import { buildSkinXml, jcinkDate, type SkinXml } from "../jcink/xml";
import { checkCssBraces, checkHtmlComments, type CheckIssue } from "../checks/balance";
import { checkContrast, checkFontFloor, checkMaturePrefix } from "../checks/tokens";
import { checkTemplate, JCINK_TEMPLATES, type JcinkTemplate } from "../checks/macros";
import { checkScripts } from "../checks/scripts";
import { buildOrnaments, checkOrnamentSvg, ornamentPlaceClasses, ornamentPlaces, svgDataUrl } from "./ornaments";

export interface FieldInfo {
  label: string;
  kind: "text" | "url" | "long";
}

// A part option the buyer or the AI can pick, like which side a sidebar sits on.
// Each choice becomes a class on <body>: mw-<section>-<option>-<value>.
export interface ModifierInfo {
  label: string;
  values: (string | boolean)[];
  default: string | boolean;
}

export interface PartManifest {
  id: string;
  section: LayoutSection;
  name: string;
  slot?: "header" | "navigation";
  // Classes this part needs on <body>, for page shells that change the whole layout.
  bodyClass?: string;
  modifiers?: Record<string, ModifierInfo>;
  // Images this part shows, with the size to upload. Feeds the buyer's image size guide.
  images?: Record<string, string>;
  // Index parts: the forum image style used when the buyer leaves it on "auto".
  forumImageDefault?: "none" | "thumbnail" | "banner" | "tile";
  templates: JcinkTemplate[];
  fields: Record<string, FieldInfo>;
}

export interface LoadedPart {
  manifest: PartManifest;
  dir: string;
  css: string;
  wrapper?: string;
  // Breadcrumb block placed under Jcink's board header. Only parts that move the
  // breadcrumb out of their main markup have one.
  crumbs?: string;
  templates: Partial<Record<JcinkTemplate, string>>;
}

export interface RenderOptions {
  libraryDir?: string;
  // Musewith account id of the buyer, written in a comment for license enforcement.
  buyerId?: string;
  date?: Date;
}

export interface RenderResult {
  skin: SkinXml;
  xml: string;
  issues: CheckIssue[];
  // Every custom field role the chosen parts use, for the buyer's field sheet.
  fieldRoles: Record<string, FieldInfo>;
}

function read(file: string): string {
  return fs.readFileSync(file, "utf8");
}

export function loadPart(libraryDir: string, id: string): LoadedPart {
  const [section, name] = id.split(".");
  if (!section || !name || !/^[\w-]+$/.test(name)) throw new Error(`Bad part id: ${id}`);
  const dir = path.join(libraryDir, "parts", section, name);
  const manifest = JSON.parse(read(path.join(dir, "part.json"))) as PartManifest;
  if (manifest.id !== id) throw new Error(`Part ${dir} says its id is ${manifest.id}, not ${id}`);
  const templates: Partial<Record<JcinkTemplate, string>> = {};
  for (const t of manifest.templates) templates[t] = read(path.join(dir, `${t}.html`));
  const wrapperFile = path.join(dir, "wrapper.html");
  const crumbsFile = path.join(dir, "crumbs.html");
  return {
    manifest,
    dir,
    css: read(path.join(dir, "style.css")),
    wrapper: fs.existsSync(wrapperFile) ? read(wrapperFile) : undefined,
    crumbs: fs.existsSync(crumbsFile) ? read(crumbsFile) : undefined,
    templates,
  };
}

// Checks the spec's modifier picks against the part's list and returns the body classes.
export function modifierClasses(section: LayoutSection, part: PartManifest, picked: Record<string, string | number | boolean>): string[] {
  const declared = part.modifiers ?? {};
  for (const key of Object.keys(picked)) {
    if (!(key in declared)) throw new Error(`${part.id} has no option "${key}"`);
  }
  const classes = part.bodyClass ? [part.bodyClass] : [];
  for (const [key, info] of Object.entries(declared)) {
    const value = picked[key] ?? info.default;
    if (!info.values.includes(value as string | boolean)) {
      throw new Error(`${part.id} option "${key}" must be one of ${info.values.join(", ")}, not ${String(value)}`);
    }
    classes.push(`mw-${section.toLowerCase()}-${key}-${String(value)}`);
  }
  return classes;
}

function issueFor(where: string, list: CheckIssue[]): CheckIssue[] {
  return list.map((i) => ({ ...i, message: `${where}: ${i.message}` }));
}

export function renderJcinkSkin(input: ThemeSpec, options: RenderOptions = {}): RenderResult {
  const spec = parseThemeSpec(input);
  const lib = options.libraryDir ?? "library";
  const issues: CheckIssue[] = [];

  const parts = {} as Record<LayoutSection, LoadedPart>;
  for (const section of LAYOUT_SECTIONS) {
    const part = loadPart(lib, spec.parts[section].part);
    if (part.manifest.section !== section) {
      throw new Error(`${part.manifest.id} is a ${part.manifest.section} part, not ${section}`);
    }
    parts[section] = part;
  }

  // Templates: each of Jcink's 12 must come from exactly one part.
  const templates = {} as Record<JcinkTemplate, string>;
  for (const part of Object.values(parts)) {
    for (const [name, html] of Object.entries(part.templates) as [JcinkTemplate, string][]) {
      if (templates[name]) throw new Error(`Two parts both provide ${name}`);
      templates[name] = fillTemplate(html, spec);
    }
  }
  for (const t of JCINK_TEMPLATES) if (!templates[t]) throw new Error(`No part provides the ${t} template`);

  // Wrapper: the base frame with the header and navigation parts in their slots.
  const slot = (s: "header" | "navigation") => {
    const p = Object.values(parts).find((x) => x.manifest.slot === s);
    return p?.wrapper ? fillTemplate(p.wrapper, spec) : "";
  };
  const crumbs = Object.values(parts)
    .map((p) => (p.crumbs ? fillTemplate(p.crumbs, spec) : ""))
    .join("");
  const bodyClasses = LAYOUT_SECTIONS.flatMap((s) => modifierClasses(s, parts[s].manifest, spec.parts[s].modifiers));

  // Forum images: style, shape and focus as body classes. The frames' CSS reads them.
  const fi = spec.tokens.forumImages;
  const imageStyle = fi.style === "auto" ? (parts.index.manifest.forumImageDefault ?? "banner") : fi.style;
  const AUTO_SHAPE = { none: "wide", thumbnail: "square", banner: "wide", tile: "landscape" } as const;
  const imageShape = fi.shape === "auto" ? AUTO_SHAPE[imageStyle] : fi.shape;
  bodyClasses.push(`mw-forumimg-${imageStyle}`, `mw-forumimg-shape-${imageShape}`, `mw-forumimg-focus-${fi.focus}`);

  // Ornaments: three SVG motifs as CSS variables, a body class for the family, and one body
  // class for each spot where the buyer wants ornaments (see ornamentPlaces).
  const ornament = spec.tokens.ornament;
  const motifs = buildOrnaments(ornament);
  if (motifs) bodyClasses.push(`mw-ornament-${ornament.family}`, ...ornamentPlaceClasses(ornamentPlaces(ornament)));
  for (const [name, markup] of Object.entries(motifs ?? {})) {
    const problem = checkOrnamentSvg(name, markup);
    if (problem) issues.push({ check: "ornament", message: problem });
  }
  const ornamentCss = motifs
    ? `:root {\n  --orn-divider: ${svgDataUrl(motifs.divider)};\n  --orn-mark: ${svgDataUrl(motifs.mark)};\n  --orn-corner: ${svgDataUrl(motifs.corner)};\n}\n`
    : `:root {\n  --orn-divider: none;\n  --orn-mark: none;\n  --orn-corner: none;\n}\n`;
  const themes = spec.tokens.themes;
  const raw = {
    "theme-init": read(path.join(lib, "base", "theme-init.js")).trim(),
    "fonts-href": googleFontsHref(spec),
    navigation: slot("navigation"),
    header: slot("header"),
    crumbs,
    "body-class": bodyClasses.join(" "),
    "theme-toggle": themes.light && themes.dark ? "yes" : "",
    "license-comment": options.buyerId ? `\n          <!-- Musewith license ${options.buyerId.replace(/[^\w-]/g, "")} -->` : "",
    "base-script": fillTemplate(read(path.join(lib, "base", "base.js")), spec, { "default-theme": themes.defaultTheme }).trim(),
    // The JS layer for Jcink's own page parts (pagination, topic tools, search, mark as read,
    // account switcher). Styled by base/native.css.
    "native-script": read(path.join(lib, "base", "native.js")).trim(),
  };
  const wrapper = fillTemplate(read(path.join(lib, "base", "wrapper.html")), spec, raw);

  // Stylesheet: tokens first, then the shared base, then each part in section order.
  const css = [
    tokensToCss(spec),
    read(path.join(lib, "base", "base.css")),
    read(path.join(lib, "base", "extra.css")),
    read(path.join(lib, "base", "native.css")),
    read(path.join(lib, "base", "frames.css")),
    read(path.join(lib, "base", "stock.css")),
    ornamentCss + read(path.join(lib, "base", "ornament.css")),
    ...LAYOUT_SECTIONS.map((s) => parts[s].css),
  ].join("\n");

  // Checks. Hard issues block release, soft ones go to the QA queue.
  issues.push(...issueFor("stylesheet", checkCssBraces(css)));
  issues.push(...issueFor("wrapper", [...checkHtmlComments(wrapper), ...checkTemplate("wrapper", wrapper), ...checkScripts(wrapper)]));
  for (const t of JCINK_TEMPLATES) {
    const html = templates[t];
    issues.push(...issueFor(t, [...checkHtmlComments(html), ...checkTemplate(t, html), ...checkScripts(html)]));
  }
  issues.push(...checkContrast(spec), ...checkFontFloor(spec), ...checkMaturePrefix(spec));
  if (spec.images.background) {
    const po = spec.tokens.panelOpacity;
    const thin = (["light", "dark"] as const).filter((n) => themes[n] && Math.min(po[n].card, po[n].panel) < 0.9);
    if (thin.length) {
      issues.push({
        check: "text-over-image",
        severity: "soft",
        message: `Text sits on see-through panels over the background image in the ${thin.join(" and ")} theme${thin.length > 1 ? "s" : ""}. Contrast depends on the photo, so a person should check readability.`,
      });
    }
  }

  const fieldRoles: Record<string, FieldInfo> = {};
  for (const p of Object.values(parts)) Object.assign(fieldRoles, p.manifest.fields);
  for (const role of Object.keys(spec.fields)) {
    if (!(role in fieldRoles)) {
      issues.push({ check: "fields", severity: "soft", message: `Field "${role}" is mapped but no chosen part uses it` });
    }
  }

  const macros = (JSON.parse(read(path.join(lib, "base", "macros.json"))) as { macros: [string, string][] }).macros;
  const skin: SkinXml = {
    skinName: spec.skinName,
    date: jcinkDate(options.date ?? new Date()),
    stylesheet: css,
    wrapper,
    macros,
    // Same order as Jcink's own export.
    templates: (["profile", "post_row", "cat_head", "mini_profile", "forum_row", "board_stats", "memberlist_head", "memberlist_row", "subf_head", "topic_list_head", "topic_row", "redirect_row"] as JcinkTemplate[]).map(
      (t) => [t, templates[t]],
    ),
  };
  return { skin, xml: buildSkinXml(skin), issues, fieldRoles };
}
