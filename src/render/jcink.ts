// The Jcink renderer: theme spec in, complete Jcink skin out (CLAUDE.md section 13).
// It picks one library part per section, fills the placeholders, builds the stylesheet
// from the tokens, packs everything in Jcink's exact XML format and runs every check.

import { boxesOf, boxSource } from "../spec/page";
import { checkAdSafety, checkElementGuard } from "../checks/adsafety";
import { checkCopyright } from "../checks/copyright";
import { renderPick } from "../spec/arrangement";
import { stripIcons } from "./menu-icons";
import fs from "node:fs";
import path from "node:path";
import type { LayoutSection, ThemeSpec } from "../spec/schema";
import { LAYOUT_SECTIONS, parseThemeSpec } from "../spec/schema";
import { CUSTOM_KINDS } from "../spec/sections";
import { fillTemplate } from "./template";
import { keepMarks, markElements } from "./elements";
import { boxesWithCanvases, applyBoxes } from "./boxes";
import { usedElements } from "./element-style";
import { checkLayout } from "../spec/arrangement";
import { loadLibraryIndex } from "../editor/library-index-node";
import { expandSlots, partCss, partFields, slotBlockIds, STYLED, usesCoverField, type BlockManifest, type LoadedBlock } from "./blocks";
import { buildSkinXml, jcinkDate, type SkinXml } from "../jcink/xml";
import { checkCssBraces, checkHtmlComments, type CheckIssue } from "../checks/balance";
import { checkContrast, checkFontFloor, checkMaturePrefix } from "../checks/tokens";
import { checkTemplate, JCINK_TEMPLATES, type JcinkTemplate } from "../checks/macros";
import { checkScripts } from "../checks/scripts";
import { backdropKind } from "./tokens";
import { modifierClasses, pageSlots, skinFrame, withBoxSlots, type BaseFiles, type FieldInfo, type ModifierInfo, type PartManifest } from "./frame";
import { skinMacros } from "./buttons";

export { modifierClasses };
export type { BaseFiles, FieldInfo, ModifierInfo, PartManifest };

export interface LoadedPart {
  manifest: PartManifest;
  dir: string;
  css: string;
  wrapper?: string;
  // Breadcrumb block placed under Jcink's board header. Only parts that move the
  // breadcrumb out of their main markup have one.
  crumbs?: string;
  templates: Partial<Record<JcinkTemplate, string>>;
  // Every block the part's slots can hold, by block id.
  blocks: Record<string, LoadedBlock>;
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

export function loadBlock(libraryDir: string, id: string): LoadedBlock {
  if (!/^[\w-]+$/.test(id)) throw new Error(`Bad block id: ${id}`);
  const dir = path.join(libraryDir, "blocks", id);
  const manifest = JSON.parse(read(path.join(dir, "block.json"))) as BlockManifest;
  if (manifest.id !== id) throw new Error(`Block ${dir} says its id is ${manifest.id}, not ${id}`);
  const cssFile = path.join(dir, "style.css");
  return { manifest, html: markElements(read(path.join(dir, "block.html")).trim(), id), css: fs.existsSync(cssFile) ? read(cssFile) : "" };
}

export function loadPart(libraryDir: string, id: string): LoadedPart {
  const [section, name] = id.split(".");
  if (!section || !name || !/^[\w-]+$/.test(name)) throw new Error(`Bad part id: ${id}`);
  const dir = path.join(libraryDir, "parts", section, name);
  const manifest = JSON.parse(read(path.join(dir, "part.json"))) as PartManifest;
  if (manifest.id !== id) throw new Error(`Part ${dir} says its id is ${manifest.id}, not ${id}`);
  const templates: Partial<Record<JcinkTemplate, string>> = {};
  for (const t of manifest.templates) templates[t] = markElements(read(path.join(dir, `${t}.html`)), `${id}/${t}`);
  const wrapperFile = path.join(dir, "wrapper.html");
  const crumbsFile = path.join(dir, "crumbs.html");
  let css = read(path.join(dir, "style.css"));
  let wrapper = fs.existsSync(wrapperFile) ? markElements(read(wrapperFile), `${id}/wrapper`) : undefined;
  // Page zones (Tracey, 2026-12-06: every component treated the same): every header part
  // brings the shared zones above the header, above the board, at both sides and in the
  // footer, empty until the buyer adds pieces. They live with the header pick, so every skin
  // has them. The header's own look stays as it is.
  if (section === "header") {
    const zoneDir = path.join(libraryDir, "base", "zones");
    const zones = JSON.parse(read(path.join(zoneDir, "zones.json"))) as NonNullable<PartManifest["slots"]>;
    const { above, ...rest } = zones;
    manifest.slots = { above: above!, ...manifest.slots, ...rest };
    manifest.zones = true;
    wrapper = (wrapper ?? "") + markElements(read(path.join(zoneDir, "wrapper.html")), "zones/wrapper");
    css += "\n" + read(path.join(zoneDir, "zones.css"));
  }
  return {
    manifest,
    dir,
    css,
    wrapper,
    crumbs: fs.existsSync(crumbsFile) ? markElements(read(crumbsFile), `${id}/crumbs`) : undefined,
    templates,
    blocks: loadSlotBlocks(libraryDir, manifest),
  };
}

// Loads every block the part's slots name, and checks each fits the template its slot sits in.
function loadSlotBlocks(libraryDir: string, manifest: PartManifest): Record<string, LoadedBlock> {
  const blocks = Object.fromEntries(slotBlockIds(manifest).map((b) => [b, loadBlock(libraryDir, b)]));
  for (const [name, info] of Object.entries(manifest.slots ?? {})) {
    const fills = info.template === "wrapper" ? !!manifest.slot : manifest.templates.includes(info.template as JcinkTemplate);
    if (!fills) throw new Error(`${manifest.id} slot "${name}" sits in ${info.template}, a template the part does not fill`);
    for (const [kind, id] of Object.entries(info.blocks)) {
      const b = blocks[id!]!;
      if (b.manifest.kind !== kind) throw new Error(`${manifest.id} slot "${name}" uses ${id} as ${kind}, but it is a ${b.manifest.kind} block`);
      if (!b.manifest.templates.includes(info.template)) throw new Error(`Block ${id} cannot go in ${info.template}`);
    }
    // A buyer's piece with a style uses the shared block, so it must fit this slot too.
    for (const kind of CUSTOM_KINDS) {
      if (info.blocks[kind] && STYLED[kind] && !blocks[STYLED[kind]!]!.manifest.templates.includes(info.template)) throw new Error(`Block ${STYLED[kind]} cannot go in ${info.template}`);
    }
    for (const kind of info.default) if (!info.blocks[kind]) throw new Error(`${manifest.id} slot "${name}" starts with ${kind}, which it does not allow`);
  }
  return blocks;
}

function issueFor(where: string, list: CheckIssue[]): CheckIssue[] {
  return list.map((i) => ({ ...i, message: `${where}: ${i.message}` }));
}

// Reads the shared files in library/base/.
export function loadBase(libraryDir: string): BaseFiles {
  const b = (f: string) => read(path.join(libraryDir, "base", f));
  return {
    wrapper: b("wrapper.html"),
    themeInit: b("theme-init.js"),
    baseJs: b("base.js"),
    nativeJs: b("native.js"),
    textSizeJs: b("textsize.js"),
    css: { base: b("base.css"), extra: b("extra.css"), native: b("native.css"), frames: b("frames.css"), subforums: b("subforums.css"), stock: b("stock.css"), ornament: b("ornament.css") },
  };
}

// A block by id: the part's own, or any library block a moved piece prints with (F4).
const blockCache = new Map<string, LoadedBlock>();
function anyBlock(lib: string, part: LoadedPart, id: string): LoadedBlock {
  const own = part.blocks[id];
  if (own) return own;
  const key = `${lib}\0${id}`;
  let b = blockCache.get(key);
  if (!b) blockCache.set(key, (b = loadBlock(lib, id)));
  return b;
}

export function renderJcinkSkin(input: ThemeSpec, options: RenderOptions = {}): RenderResult {
  const spec = parseThemeSpec(input);
  const lib = options.libraryDir ?? "library";
  const issues: CheckIssue[] = [];
  // Every piece must fit its box by scope (free placement plan 5.3), or the skin does not ship.
  for (const message of checkLayout(spec, loadLibraryIndex(lib))) issues.push({ check: "layout", severity: "hard", message });

  const parts = {} as Record<LayoutSection, LoadedPart>;
  for (const section of LAYOUT_SECTIONS) {
    const part = loadPart(lib, spec.parts[section].part);
    if (part.manifest.section !== section) {
      throw new Error(`${part.manifest.id} is a ${part.manifest.section} part, not ${section}`);
    }
    parts[section] = part;
  }
  // Buyer boxes are slots of the header pick, printed at the end of its wrapper (S32).
  const plan = spec.layout?.page;
  if (boxesOf(plan).length) parts.header = { ...parts.header, manifest: withBoxSlots(parts.header.manifest, plan), wrapper: `${parts.header.wrapper ?? ""}${boxSource(plan)}` };

  // Elements the buyer styled or moved keep their address (src/render/elements.ts).
  const used = usedElements(spec);

  // Templates: each of Jcink's 12 must come from exactly one part.
  const templates = {} as Record<JcinkTemplate, string>;
  // A part's templates move elements together (F5): a post row element can go into the mini profile.
  for (const part of Object.values(parts)) {
    const pick = renderPick(spec, part.manifest.section);
    const expanded: Record<string, string> = {};
    for (const [name, html] of Object.entries(part.templates) as [JcinkTemplate, string][]) {
      if (templates[name]) throw new Error(`Two parts both provide ${name}`);
      expanded[name] = expandSlots(html, name, part.manifest, pick, (id) => anyBlock(lib, part, id).html);
    }
    const moved = applyBoxes(expanded, boxesWithCanvases(spec.layout));
    for (const name of Object.keys(expanded) as JcinkTemplate[]) templates[name] = keepMarks(fillTemplate(moved[name]!, spec), used);
  }
  for (const t of JCINK_TEMPLATES) if (!templates[t]) throw new Error(`No part provides the ${t} template`);

  // Wrapper: the base frame with the header and navigation parts in their slots.
  // Header and navigation share the wrapper, so elements move between them (F5).
  const wrappers: Record<string, string> = {};
  for (const s of ["header", "navigation"] as const) {
    const p = Object.values(parts).find((x) => x.manifest.slot === s);
    if (p?.wrapper) wrappers[s] = expandSlots(p.wrapper, "wrapper", p.manifest, renderPick(spec, p.manifest.section), (id) => anyBlock(lib, p, id).html);
  }
  const movedWrappers = applyBoxes(wrappers, boxesWithCanvases(spec.layout));
  const slot = (s: "header" | "navigation") => (movedWrappers[s] !== undefined ? fillTemplate(movedWrappers[s], spec) : "");
  const crumbs = Object.values(parts)
    .map((p) => (p.crumbs ? fillTemplate(p.crumbs, spec) : ""))
    .join("");
  const base = loadBase(lib);
  const styled = Object.fromEntries(
    LAYOUT_SECTIONS.map((s) => {
      const p = parts[s];
      return [s, { manifest: p.manifest, css: partCss(p.manifest, p.css, renderPick(spec, s), (id) => anyBlock(lib, p, id).css) }];
    }),
  ) as Record<LayoutSection, { manifest: PartManifest; css: string }>;
  const frame = skinFrame(spec, styled, base);
  issues.push(...frame.issues);
  const themes = spec.tokens.themes;
  const raw = {
    ...frame.raw,
    ...pageSlots(spec, parts.navigation.manifest, { header: slot("header"), navigation: slot("navigation"), crumbs }),
    "license-comment": options.buyerId ? `\n          <!-- Musewith license ${options.buyerId.replace(/[^\w-]/g, "")} -->` : "",
  };
  const filled = keepMarks(fillTemplate(base.wrapper, spec, raw), used);
  // Menu icon marks stay only when the buyer turned menu icons on (src/render/menu-icons.ts).
  const wrapper = spec.tokens.menuIcons ? filled : stripIcons(filled);
  const css = frame.css;

  // Checks. Hard issues block release, soft ones go to the QA queue.
  issues.push(...issueFor("stylesheet", checkCssBraces(css)));
  issues.push(...checkAdSafety(wrapper, css), ...checkElementGuard(wrapper, spec.tokens.elements), ...checkCopyright(spec, wrapper, css));
  issues.push(...issueFor("wrapper", [...checkHtmlComments(wrapper), ...checkTemplate("wrapper", wrapper), ...checkScripts(wrapper)]));
  for (const t of JCINK_TEMPLATES) {
    const html = templates[t];
    issues.push(...issueFor(t, [...checkHtmlComments(html), ...checkTemplate(t, html), ...checkScripts(html)]));
  }
  issues.push(...checkContrast(spec), ...checkFontFloor(spec), ...checkMaturePrefix(spec));
  if (spec.images.background && backdropKind(spec) === "photo") {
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
  for (const s of LAYOUT_SECTIONS) {
    const p = parts[s];
    Object.assign(fieldRoles, partFields(p.manifest, renderPick(spec, s), (id) => anyBlock(lib, p, id).manifest.fields));
  }
  // The cover picture field is asked for only when a cover reads it.
  if (!usesCoverField(spec.tokens)) delete fieldRoles.cover;
  for (const role of Object.keys(spec.fields)) {
    if (!(role in fieldRoles)) {
      issues.push({ check: "fields", severity: "soft", message: `Field "${role}" is mapped but no chosen part uses it` });
    }
  }

  // Foundation's macros, with the buyer's buttons swapped in (src/render/buttons.ts).
  const macros = skinMacros((JSON.parse(read(path.join(lib, "base", "macros.json"))) as { macros: [string, string][] }).macros, spec.tokens.buttons);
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
