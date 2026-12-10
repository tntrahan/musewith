// The parts of a skin that both the paid skin and the live preview build the same way:
// the stylesheet, the <body> classes and the wrapper's script values. No file access here,
// so it runs in Node (src/render/jcink.ts) and in the buyer's browser (src/preview/).
// One copy of this logic is what keeps "what you preview is what you get" true.

import type { SlotInfo } from "./blocks";
import type { LayoutSection, ThemeSpec } from "../spec/schema";
import { LAYOUT_SECTIONS } from "../spec/sections";
import type { CheckIssue } from "../checks/balance";
import { fillTemplate } from "./template";
import { googleFontsHref, tokensToCss } from "./tokens";
import { PHONE_CSS, usesPhoneRules } from "./grid";
import { CANVAS_CSS, usesCanvas } from "./canvas";
import { cardZones } from "../spec/card";
import { MINIPROFILE_CSS, usesMiniToggle } from "./miniprofile";
import { TOGGLE_SWITCH_CSS, usesToggleSwitch } from "./toggle-switch";
import { categoryCss } from "./categories";
import { shapesIn, stampCss, stampsIn } from "./stamps";
import { shapeCss } from "../shapes/shape";
import { buildOrnaments, checkOrnamentSvg, ornamentPlaceClasses, ornamentPlaces, svgDataUrl } from "./ornaments";
import type { JcinkTemplate } from "../checks/macros";
import { BOX_MARKS, BOX_SLOT, boxesOf, boxSlot, markContainer, navKindOf, pageCss, type BoxId, type ContainerId, type PagePlan } from "../spec/page";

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
  // Page zones: the part's slots are zones of the page, and a piece moves between them. Each
  // piece of the layout's own (not the buyer's) sits in one zone at a time.
  zones?: boolean;
  // Images this part shows, with the size to upload. Feeds the buyer's image size guide.
  images?: Record<string, string>;
  // Index parts: the forum image style used when the buyer leaves it on "auto".
  forumImageDefault?: "none" | "thumbnail" | "banner" | "tile";
  // Where the forum image sits when the buyer keeps "the layout's own spot".
  forumImagePlace?: "top" | "left" | "right" | "center" | "bottom" | "alternate" | "behind";
  templates: JcinkTemplate[];
  fields: Record<string, FieldInfo>;
  // Spots in the templates that hold buyer-arranged blocks (src/render/blocks.ts).
  slots?: Record<string, SlotInfo>;
  // Navigation on a canvas (L1): the phone menu's element (by class) is filled from the canvas.
  // keep: how many of its first child elements stay as written (the welcome, the search).
  // section: the class of the box the canvas's links print in.
  phoneMenu?: { list: string; keep: number; section: string };
  // Menus that open, written in the wrapper (a dropdown's details, a tab strip): on a canvas each
  // is one piece, printed whole with its list slots (L1a-3). class: a class of its outer element,
  // the first not taken yet. after: never a piece, printed whole after the canvas (tab panels).
  // who: a piece only members or guests see (the sidebar's guest buttons).
  openers?: Record<string, { class: string; after?: true; who?: "member" | "guest" }>;
  // The canvas's element, by a class, when it is not the wrapper's first (the sidebar, L1b).
  canvasRoot?: string;
  // A card canvas (L2): the template it fills, the elements written in it that become one piece
  // each (the date, the mini profile, the post text), and before the first edit, the class of the
  // element that stands in for each zone.
  card?: {
    template: string;
    // zone: where an opener sits when no zone's element holds it (the Icon post's details box,
    // between its header and its words).
    openers: Record<string, { class: string; zone?: import("../spec/card").Zone }>;
    // Slots inside a column whose element draws a box (the Dossier post's header and footer):
    // each becomes a panel piece named after the slot, measured by this class.
    panels?: Record<string, string>;
    // Bars where live words may sit and grow (the Cover profile's header holds its fields).
    growBars?: string[];
    zones: Partial<Record<import("../spec/card").Zone, string>>;
    // The class of each card's own outer element, when its template prints inside another's
    // (a forum row inside its category, L4): each one is a card of its own.
    root?: string;
    // Classes of elements the card keeps whole beside its zones (L5).
    keep?: string[];
    // Classes of elements printed whole after the zones, their slots still slots (the Tabbed
    // profile's tabs and panels, the Application profile's sections).
    rest?: string[];
    // The slots inside those elements (a test checks the list against the template).
    restSlots?: string[];
  };
  // Columns of the part's canvas when not 48: a sidebar or the rail (L1b).
  canvasCols?: number;
}

// A part's rules for its card zones (L2) sit between these lines in its style.css. They print only
// once the buyer's zones exist, so a skin nobody edited stays byte for byte the same.
export const CARD_CSS_MARK = "/* mw:card-zones */";
const CARD_CSS_END = "/* mw:card-zones end */";
function partCss(css: string, zoned: boolean): string {
  const at = css.indexOf(`\n${CARD_CSS_MARK}\n`);
  const end = css.indexOf(`${CARD_CSS_END}\n`, at);
  if (at < 0 || end < 0) return css;
  const rules = css.slice(at + CARD_CSS_MARK.length + 2, end);
  return css.slice(0, at) + (zoned ? `\n${rules}` : "") + css.slice(end + CARD_CSS_END.length + 1);
}

// The shared files in library/base/ that every skin uses.
export interface BaseFiles {
  wrapper: string;
  themeInit: string;
  baseJs: string;
  nativeJs: string;
  // The reader's text size button (library/base/textsize.js). Prints only for skins with
  // tokens.extras.fontSizeToggle on.
  textSizeJs: string;
  // Stylesheets in the order they go into the skin.
  css: { base: string; extra: string; native: string; frames: string; subforums: string; stock: string; ornament: string };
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

// Top bars can sit above the header or under it (Tracey, 2026-12-05). Option "place" on the
// navigation part picks which wrapper slot gets the bar. Parts without the option sit above.
export function navigationSlots(spec: ThemeSpec, manifest: PartManifest, html: string): { navigation: string; "navigation-below": string } {
  const place = spec.parts.navigation.modifiers.place ?? manifest.modifiers?.place?.default ?? "above";
  return place === "below" ? { navigation: "", "navigation-below": html } : { navigation: html, "navigation-below": "" };
}

// Page zones: a header part may hand pieces to other spots of the page by wrapping them in
// <!--mw-zone:NAME--> ... <!--/mw-zone-->. NAME is above (above the header), under (just
// above the board, after the ad), left and right (beside the board, below the ad) or footer
// (under the board). This pulls them out of the header and returns them for the base
// wrapper's {{raw:zone-NAME}}. An empty zone is dropped. The Jcink ad and copyright never move.
export const ZONES = ["above", "under", "left", "right", "footer"] as const;
export type ZoneSpots = Record<`zone-${(typeof ZONES)[number]}`, string>;
export function splitZones(html: string): { header: string } & ZoneSpots {
  const zones = Object.fromEntries(ZONES.map((z) => [`zone-${z}`, ""])) as ZoneSpots;
  const header = html.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g, (_m, z: (typeof ZONES)[number], inner: string) => {
    // An empty zone prints nothing, so a skin that uses no zones keeps its wrapper as it was.
    if (!/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(inner)) zones[`zone-${z}`] += inner;
    return "";
  });
  return { header, ...zones };
}

// Every container spot of the base wrapper (docs/page-regions.md): the navigation outside
// #wrapper, the zones, the header's #logo box, the breadcrumb. With no page plan the spots are
// exactly what they always were. With one, each region prints its containers in order, and
// the region's own box (its zone) stays where the zone always sat.
export type PageSpots = ZoneSpots & { navigation: string; "navigation-below": string; logo: string; crumbs: string };
// mark (the preview's editor only): each container's root says which it is, and the header's
// #logo box, which has no address of its own, gets one so the editor can select it.
export function pageSlots(spec: ThemeSpec, nav: PartManifest, given: { header: string; navigation: string; crumbs: string }, mark = false): PageSpots {
  // The root gets an address too when it has none, so the editor's tree can select it.
  const tag = (html: string, c: ContainerId) =>
    mark ? html.replace(/<([a-zA-Z][\w-]*)([^>]*)>/, (_m, t: string, rest: string) => `<${t} data-mw-container="${c}"${/\sdata-mw-el=/.test(rest) ? "" : ` data-mw-el="page.${c.replace(":", "-")}@0"`}${rest}>`) : html;
  // Buyer boxes print at the end of the header's wrapper (boxSource): lift each one out.
  const boxes: Partial<Record<ContainerId, string>> = {};
  // In the editor an empty box keeps some height, so it can be seen and picked.
  const roomy = (inner: string) => (mark && !inner.includes("data-mw-piece") ? inner.replace(/^(\s*<div\b)/, '$1 style="min-height:40px"') : inner);
  const header = given.header.replace(BOX_MARKS, (_m, id: BoxId, inner: string) => ((boxes[id] = markContainer(tag(roomy(inner), id), id)), ""));
  const parts = { ...given, header, navigation: tag(given.navigation, "navigation"), crumbs: tag(given.crumbs, "crumbs") };
  const zones = splitZones(parts.header);
  const logo = (h: string) => `      <div id="logo"${mark ? ' data-mw-container="header" data-mw-el="page.header@0"' : ""}>\n${h}\n      </div>`;
  const plan = spec.layout?.page;
  if (!plan) return { ...zones, ...navigationSlots(spec, nav, parts.navigation), logo: logo(zones.header), crumbs: parts.crumbs };
  const kind = navKindOf(nav.modifiers);
  const html: Partial<Record<ContainerId, string>> = {
    ...boxes,
    header: markContainer(logo(zones.header), "header"),
    navigation: markContainer(parts.navigation, "navigation"),
    crumbs: markContainer(parts.crumbs, "crumbs"),
  };
  const join = (ids: ContainerId[]) => ids.map((c) => html[c] ?? "").join("\n");
  const spots: PageSpots = { ...zones, navigation: "", "navigation-below": "", logo: "", crumbs: "" };
  // A side column always prints in #mw-shell: its part's CSS lays the shell out by its side.
  const top = [...plan.regions.top];
  if (kind === "side") spots.navigation = html.navigation!;
  else if (top[0] === "navigation") spots.navigation = html[top.shift()!]!;
  spots.logo = join(top);
  spots.crumbs = join(plan.regions.under);
  // Left and right: inside the side's own box, so the board's grid lays them out (zones.css).
  for (const side of ["left", "right"] as const) {
    const ids = plan.regions[side].filter((c) => !(c === "navigation" && kind === "side"));
    if (!ids.length) continue;
    const key = `zone-${side}` as const;
    const open = `<aside class="mwz mwz-side mwz-${side}" aria-label="${side === "left" ? "Left" : "Right"} side">`;
    // The side's box may already hold pieces: the containers go first inside it.
    const had = spots[key] && /<aside\b[^>]*>/.exec(spots[key]);
    spots[key] = had ? spots[key].replace(had[0], `${had[0]}${join(ids)}`) : `${open}${join(ids)}</aside>`;
  }
  if (plan.regions.bottom.length) spots["zone-footer"] = `${join(plan.regions.bottom)}${spots["zone-footer"]}`;
  return spots;
}

// The light and dark switch settings for base.js, as the inside of a double-quoted JS string
// holding JSON. "<" is escaped so the value can never close the script tag.
export function toggleConfig(spec: ThemeSpec): string {
  const t = spec.tokens.toggle ?? { spot: "corner", look: "icon" };
  const extras = (spec.tokens.themes.extra ?? []).map((x, i) => ({ id: `x${i + 1}`, name: x.name, base: x.base }));
  const json = JSON.stringify({ spot: t.spot, look: t.look, light: t.custom?.light ?? "", dark: t.custom?.dark ?? "", ...(extras.length ? { extras, hasLight: !!spec.tokens.themes.light, hasDark: !!spec.tokens.themes.dark } : {}) });
  return JSON.stringify(json).slice(1, -1).replace(/</g, "\\u003c");
}

// Extra themes (part 11): put back a visitor's extra theme before the page draws. Only skins
// with extra themes get this, so every other skin's script stays as it was.
export function extraThemeInit(spec: ThemeSpec): string {
  const extras = spec.tokens.themes.extra ?? [];
  if (!extras.length) return "";
  const bases = JSON.stringify(Object.fromEntries(extras.map((x, i) => [`x${i + 1}`, x.base])));
  return `
(function () {
  try {
    var bases = ${bases};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`;
}

// Text size for readers: put back a visitor's pick before the page draws. Only skins with the
// text size button get this.
export function textSizeInit(spec: ThemeSpec): string {
  if (!spec.tokens.extras.fontSizeToggle) return "";
  return `
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`;
}

function textSizeScript(spec: ThemeSpec, base: BaseFiles): string {
  if (!spec.tokens.extras.fontSizeToggle) return "";
  const themes = spec.tokens.themes;
  const hasSwitch = (themes.light && themes.dark) || themes.extra?.length;
  const spot = hasSwitch ? (spec.tokens.toggle?.spot ?? "corner") : "footer";
  return "\n" + fillTemplate(base.textSizeJs, spec, { "size-spot": spot }).trim();
}

export interface SkinFrame {
  css: string;
  bodyClasses: string[];
  // Wrapper values except the header, navigation and breadcrumb slots, which come from parts.
  raw: Record<string, string>;
  issues: CheckIssue[];
}

export function skinFrame(
  spec: ThemeSpec,
  parts: Record<LayoutSection, { manifest: PartManifest; css: string }>,
  base: BaseFiles,
): SkinFrame {
  const issues: CheckIssue[] = [];
  const bodyClasses = LAYOUT_SECTIONS.flatMap((s) => modifierClasses(s, parts[s].manifest, spec.parts[s].modifiers));
  // One class per part pick, mw-part-<section>-<name>, so a part can adapt to its neighbors
  // (the Foundation top bar shows board links unless the Foundation header already does).
  for (const s of LAYOUT_SECTIONS) bodyClasses.push(`mw-part-${s}-${spec.parts[s].part.split(".").pop()}`);

  // Forum images: style, shape and focus as body classes. The frames' CSS reads them.
  const fi = spec.tokens.forumImages;
  const imageStyle = fi.style === "auto" ? (parts.index.manifest.forumImageDefault ?? "banner") : fi.style;
  const AUTO_SHAPE = { none: "wide", thumbnail: "square", banner: "wide", tile: "landscape" } as const;
  const imagePlace = fi.place === "auto" || !fi.place ? (parts.index.manifest.forumImagePlace ?? "auto") : fi.place;
  // A wide strip beside the words is too thin to see, so side spots default to landscape.
  const side = imagePlace === "left" || imagePlace === "right" || imagePlace === "alternate";
  const imageShape = fi.shape === "auto" ? (side && imageStyle !== "thumbnail" ? "landscape" : AUTO_SHAPE[imageStyle]) : fi.shape;
  bodyClasses.push(`mw-forumimg-${imageStyle}`, `mw-forumimg-shape-${imageShape}`, `mw-forumimg-focus-${fi.focus}`, `mw-forumimg-place-${imagePlace}`);

  // Ornaments: three SVG motifs as CSS variables, a body class for the family, and one body
  // class for each spot where the buyer wants ornaments (see ornamentPlaces).
  const ornament = spec.tokens.ornament;
  // A divider the buyer placed on a canvas shows the skin's motif even when no ornament spot is
  // on (Tracey, 2026-12-09: Celestial picked, the placed divider stayed empty).
  const placed = Object.values(spec.layout?.canvases ?? {}).some((c) => c.pieces.some((p) => !p.hidden && (typeof p.entry === "string" ? p.entry : p.id) === "divider"));
  const motifs = buildOrnaments(placed && ornament.amount <= 0 && !ornament.places ? { ...ornament, places: ornamentPlaces(ornament) } : ornament);
  if (motifs) bodyClasses.push(`mw-ornament-${ornament.family}`, ...ornamentPlaceClasses(ornamentPlaces(ornament)));
  for (const [name, markup] of Object.entries(motifs ?? {})) {
    const problem = checkOrnamentSvg(name, markup);
    if (problem) issues.push({ check: "ornament", message: problem });
  }
  // Ornament stamps the buyer placed (R12): the drawings each one uses. Printed only with stamps.
  const stamps = stampCss(stampsIn(spec.layout), ornament, issues) + shapeCss(shapesIn(spec.layout));
  const ornamentCss =
    (motifs
      ? `:root {\n  --orn-divider: ${svgDataUrl(motifs.divider)};\n  --orn-mark: ${svgDataUrl(motifs.mark)};\n  --orn-corner: ${svgDataUrl(motifs.corner)};\n}\n`
      : `:root {\n  --orn-divider: none;\n  --orn-mark: none;\n  --orn-corner: none;\n}\n`) + stamps;

  const themes = spec.tokens.themes;
  const raw: Record<string, string> = {
    "theme-init": base.themeInit.trim() + extraThemeInit(spec) + textSizeInit(spec),
    "fonts-href": googleFontsHref(spec),
    "body-class": bodyClasses.join(" "),
    "theme-toggle": (themes.light && themes.dark) || themes.extra?.length ? "yes" : "",
    // A bar of board links fixed to the bottom of phone screens (option "phonebar").
    phonebar: (spec.parts.navigation.modifiers.phonebar ?? parts.navigation.manifest.modifiers?.phonebar?.default) === true ? "yes" : "",
    "base-script": fillTemplate(base.baseJs, spec, { "default-theme": themes.defaultTheme, "toggle-config": toggleConfig(spec) }).trim() + textSizeScript(spec, base),
    // The JS layer for Jcink's own page parts (pagination, topic tools, search, mark as read,
    // account switcher). Styled by base/native.css.
    "native-script": base.nativeJs.trim(),
  };

  // Stylesheet: tokens first, then the shared base, then each part in section order.
  const css = [
    tokensToCss(spec),
    base.css.base,
    base.css.extra,
    base.css.native,
    base.css.frames,
    base.css.subforums,
    base.css.stock,
    ornamentCss + base.css.ornament,
    ...LAYOUT_SECTIONS.map((s) => partCss(parts[s].css, cardZones(spec.layout?.canvases, spec.parts[s].part).length > 0)),
    // Container sizes and side widths (F6). Nothing with no page plan.
    ...(spec.layout?.page ? [pageCss(spec.layout.page)] : []),
    // Pieces hidden or reordered on phones (F9). Nothing when no piece has a phone rule.
    ...(usesPhoneRules(spec) ? [PHONE_CSS] : []),
    // Canvases (docs/editor-plan-canvas.md). Nothing in a skin with none.
    ...(usesCanvas(spec) ? [CANVAS_CSS] : []),
    // Mini profile on a toggle (part 8). Nothing unless the post row picks it.
    ...(usesMiniToggle(bodyClasses) ? [MINIPROFILE_CSS] : []),
    // The light and dark button as a plain switch. Nothing unless the buyer picks it.
    ...(usesToggleSwitch(spec) ? [TOGGLE_SWITCH_CSS] : []),
    // Tabbed or folding categories (part 7). Nothing unless the index picks one.
    ...categoryCss(bodyClasses),
  ].join("\n");

  return { css, bodyClasses, raw, issues };
}

// The header pick with its buyer boxes as slots (S32). Unchanged with no boxes.
export function withBoxSlots<M extends PartManifest>(m: M, plan: PagePlan | undefined): M {
  const ids = m.section === "header" ? boxesOf(plan) : [];
  if (!ids.length) return m;
  const extra = Object.fromEntries(ids.map((b) => [boxSlot(b), { ...BOX_SLOT, blocks: {}, default: [] } as SlotInfo]));
  return { ...m, slots: { ...(m.slots ?? {}), ...extra } };
}
