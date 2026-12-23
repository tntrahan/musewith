// Fine-tune controls for the live preview (CLAUDE.md section 13, buyer flow step 6).
// Builds a panel of plain form controls from the library's own data: the parts list, the
// font list and the spec being edited. Every control can only produce a valid value, so the
// browser never needs the schema library. No AI calls: every change is the buyer's own.
//
// Layout picks (parts and their options) are layout changes. Everything else is a look
// change, free after purchase (CLAUDE.md section 8). The panel says which is which.

import { canvasCard, stampCard } from "../editor/panel/canvas-card";
import { placeName } from "../editor/canvas-edits";
import { CANVAS_NAME, isCanvasName } from "../spec/canvas";
import { ZONE_NAMES, type Zone } from "../spec/card";
import type { ButtonSetting, ColorRoles, ElementStyle, Gradient, LayoutSection, ThemeSpec } from "../spec/schema";
import { checkLayout, componentOf, dropUnpicked, fitPage, layoutEmpty, slotKey, type LibraryIndex, withBuyerBoxes } from "../spec/arrangement";
import type { PieceRef } from "../editor/edits";
import { arrangementCard } from "../editor/panel/arrangement";
import { canvasPhoneList, layersList } from "../editor/panel/layers";
import { styleBox } from "../editor/panel/style-box";
import type { Edit, EditResult } from "../editor/edits";

const WEIGHT_WORDS: Record<number, string> = { 300: "Light", 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold", 800: "Extra bold", 900: "Black" };
import { COPYRIGHT_SIZES, COPYRIGHT_SIZE_LABELS, EXTRA_THEMES_MAX, EXTRA_THEME_NAME_MAX, PAGE_WIDTHS, PAGE_WIDTH_LABELS, GRADIENT_STOPS_MAX, ELEMENT_COLORS, ELEMENT_CASES, ELEMENT_ALIGNS, ELEMENT_TEXT_SHADOWS, ELEMENT_STROKE_MAX, MENU_ICON_SHOWS, MENU_ICON_TILES, MENU_ICON_SIZE, ELEMENT_EDGES, ELEMENT_EDGE_SIDES, ELEMENT_EDGE_SIZE, ELEMENT_TEXTURES, ELEMENT_SIZE, ELEMENT_RATIOS, ELEMENT_WIDTH, ELEMENT_FOCUS, COVER_FILL_LABELS, COVER_LABELS, COVER_PARTS, HEADER_COVER_FILLS, COVER_FILLS, type CoverSpot, type CoverFill, AVATAR_FOCUS, AVATAR_FRAME_COLORS, AVATAR_FRAMES, AVATAR_SHAPES, AVATAR_SPOTS, BOX_KINDS, CORNER_LABELS, CORNER_MAX_PX, CORNERS, FONT_SPOTS, isToggleFace, isButtonEmoji, BUTTONS, BUTTON_IDS, BUTTON_SHOWS, BUTTON_WORDS_MAX, type ButtonId, type ButtonShow, type AvatarSpot, type BoxKind, type FontSpot } from "../spec/sections";
import type { FieldInfo, ModifierInfo } from "../render/frame";
import { briefFields, matchFields, shortLabel } from "./fields";
import { fieldSheetHtml, fieldSheetRows } from "../render/fieldsheet";
import { ORNAMENT_FAMILIES, CORNER_CARDS, ornamentPlaces } from "../render/ornaments";
import type { GridInfo } from "../render/grid";
import { backdropKind, gradientCss, gradientStops } from "../render/tokens";
import { checkCopyrightColors } from "../checks/copyright";
import { checkContrast, checkFontFloor, elementColor, elementReading, MIN_BODY_CONTRAST, shownRoles, TEXT_PAIRS } from "../checks/tokens";
import { contrastRatio, nudgeToward } from "../color/color";
import { colorPicker } from "./picker";
import { SHAPE_STARTS } from "../shapes/shape";
import { shapeEditor } from "../editor/panel/shape-editor";
import { deriveTheme } from "../color/derive";

export interface PartEntry {
  id: string;
  section: LayoutSection;
  name: string;
  modifiers?: Record<string, ModifierInfo>;
  // Page zones: the slots are zones, and pieces move between them.
  zones?: boolean;
  // Block editor slots: label, the pieces each allows (BLOCK_KINDS) and the part's own order.
  // facts: per kind of piece, the facts it offers settings for (which show, their words).
  slots?: Record<string, { label: string; kinds: string[]; default: string[]; facts?: Record<string, { role: string; label: string }[]>; grid?: GridInfo }>;
}
export interface FontGroup {
  label: string;
  fonts: string[];
}
export interface TunerContext {
  parts: PartEntry[];
  // The library index (src/editor/library-index.ts): every slot's own pieces and rules.
  lib: LibraryIndex;
  // A layout change: one Edit through the editor session (src/editor/session.ts).
  dispatch(edit: Edit): EditResult<ThemeSpec>;
  fonts: FontGroup[];
  spec(): ThemeSpec;
  // The theme the buyer is looking at. Colors edit this theme.
  theme(): "light" | "dark";
  // The extra theme on screen (part 11), 1 for the first, or null. viewExtra puts one on screen.
  extra?(): number | null;
  viewExtra?(n: number | null): void;
  // Apply a change. rebuild: redraw the panel too (when the change adds or removes controls).
  change(edit: (spec: ThemeSpec) => void, rebuild?: boolean): void;
  reset(): void;
  // Show a sample page, so a control's change is in view (Tracey, 2026-12-05: forum image
  // settings looked broken while the preview sat on a topic).
  showPage?(page: "index" | "forum" | "topic" | "profile" | "members"): void;
  // Show where a color is used: scroll the preview to it and flash it briefly (Tracey,
  // 2026-12-06). kind says how the color is used: as text, as a fill or as a line.
  showColor?(hex: string, kind: "text" | "fill" | "line"): void;
  // The custom field spots the picked parts use, by role.
  fieldRoles?(): Record<string, FieldInfo>;
  // Style things (Tracey, 2026-12-06): the element picked in the preview, and picking another.
  picked?(): PickedElement | null;
  pick?(address: string | null): void;
  // The Layers list (F5c): select a piece in the preview.
  selectPiece?(ref: PieceRef): void;
  // Bundles that split into pieces (Last post and the rest): the parts' names, and the split.
  splitParts?(piece: string): string[];
  splitPiece?(piece: string): void;
}

export interface Seen {
  theme: "light" | "dark";
  color: string;
  behind: string;
}

// An element picked in the preview: its address, a name for it, the elements around it
// (innermost first) and how it looks now, so the controls start from the real values.
export interface PickedElement {
  address: string;
  name: string;
  parents: { address: string; name: string; seen?: Seen }[];
  now: { size: number; weight: number; spacing: number; lineHeight: number; padX: number; padY: number; radius: number; opacity: number; color: string; background: string; width?: number; pic?: boolean; words?: boolean; guard?: boolean; framed?: boolean };
  // Its text color and the solid color behind it as the preview drew them, and the theme on
  // screen then, for the readability readout. Left out when the frame could not measure them.
  seen?: Seen;
  // Its neighbors inside the box around it, as child numbers in the order they show now, and
  // its own number (for moving it earlier or later).
  kids?: number[];
  me?: number;
  phone?: boolean;
  // The piece it sits in, "<section>.<slot>.<number>", when it sits in one.
  piece?: string;
}

export const SECTION_LABELS: Record<LayoutSection, string> = {
  header: "Header",
  navigation: "Navigation",
  index: "Forum index",
  postRow: "Posts",
  profile: "Profile",
  topicList: "Topic list",
  memberList: "Member list",
  boardStats: "Board stats",
};

// Areas of the panel, in the order a skin is built (Tracey, 2026-12-05: by area, the way she
// builds a skin). Controls that change more than one area say which others they change.
const AREAS = {
  // Jcink's own names for each part of a skin (approved 2026-12-07).
  skin: "Whole skin",
  header: "Wrapper: header and menu",
  index: "Forum rows and stats",
  topics: "Topic rows",
  posts: "Post rows and mini profiles",
  profile: "Profile",
  members: "Member list rows",
} as const;

// The sample page where each area's controls show.
const AREA_PAGE: Partial<Record<keyof typeof AREAS, "index" | "forum" | "topic" | "profile" | "members">> = {
  index: "index",
  topics: "forum",
  posts: "topic",
  profile: "profile",
  members: "members",
};
type Area = keyof typeof AREAS;
const SECTION_AREA: Record<LayoutSection, Area> = {
  header: "header",
  navigation: "header",
  index: "index",
  boardStats: "index",
  topicList: "topics",
  postRow: "posts",
  profile: "profile",
  memberList: "members",
};

const ROLE_LABELS: Record<keyof ColorRoles, string> = {
  background: "Page background",
  surface: "Panels",
  surfaceAlt: "Boxes",
  text: "Text",
  textMuted: "Quiet text",
  accent: "Accent",
  onAccent: "Text on accent",
  link: "Links",
  border: "Borders",
  panel: "Large panel tint",
  card: "Card tint",
  borderStrong: "Strong lines",
};
const REQUIRED_ROLES: (keyof ColorRoles)[] = ["background", "surface", "surfaceAlt", "text", "textMuted", "accent", "onAccent", "link", "border"];
const OPTIONAL_ROLES: (keyof ColorRoles)[] = ["panel", "card", "borderStrong"];
// What each color is read against, for the picker's contrast readout.
const PARTNER: Partial<Record<keyof ColorRoles, keyof ColorRoles>> = {
  background: "text",
  surface: "text",
  surfaceAlt: "text",
  panel: "text",
  card: "text",
  text: "surface",
  textMuted: "surface",
  link: "surface",
  accent: "onAccent",
  onAccent: "accent",
};

// How each color shows on the page, so the preview can find it.
const ROLE_USE: Partial<Record<keyof ColorRoles, "text" | "fill" | "line">> = {
  text: "text",
  textMuted: "text",
  link: "text",
  onAccent: "text",
  border: "line",
  borderStrong: "line",
};

const CARD_LABELS: Record<(typeof CORNER_CARDS)[number], string> = {
  forums: "Forums",
  posts: "Posts",
  profile: "Profile",
  topics: "Topics",
  members: "Members",
  stats: "Stats",
};

// Option values that read better as a phrase than as the value itself.
const VALUE_LABELS: Record<string, string> = {
  above: "Above the header",
  below: "Under the header",
  tworows: "Two rows",
  collapsible: "Open, can close",
  toggle: "Closed, opens on tap",
  all: "All shown, one after another",
  tabs: "Tabs, one at a time",
  fold: "Each folds open and shut",
  click: "On a tap or click",
  hover: "Under the pointer",
  board: "Board panel open",
  shut: "Shut until tapped",
};

// "portrait-left" -> "Portrait left", true -> "On"
const words = (v: string | boolean | number): string =>
  v === true ? "On" : v === false ? "Off" : String(v).replace(/[-_]/g, " ").replace(/^./, (c) => c.toUpperCase());

function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}

// Web Awesome controls (src/preview/wa.ts registers them in the browser). Each keeps the plain
// value and disabled properties and fires the usual input and change events, so the panel
// code reads them like the native controls they replace.
export type WaControl = HTMLElement & { value: string; disabled: boolean };
export type WaSwitch = HTMLElement & { checked: boolean; disabled: boolean };
function wa<T extends HTMLElement = WaControl>(tag: string, attrs: Record<string, string> = {}, text?: string): T {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e as T;
}

let uid = 0;
// A labeled control row. Returns the row so callers can add notes. A Web Awesome control
// shows its own label (switches beside the switch, the rest above), so it reads as one piece.
function row(parent: HTMLElement, label: string, control: HTMLElement): HTMLElement {
  const r = el("div", { class: "tune-row" });
  // The sidebar search finds rows by these words.
  r.dataset.find = label;
  const own = control.matches("wa-select, wa-slider, wa-switch") ? control : control.querySelector<HTMLElement>(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");
  if (own?.tagName === "WA-SWITCH") own.textContent = label;
  else if (own) own.setAttribute("label", label);
  else {
    const id = `tune-${++uid}`;
    // The label points at the input itself, even inside a wrapper.
    (control.matches("input, select") ? control : (control.querySelector("input, select") ?? control)).id = id;
    r.append(el("label", { for: id }, label));
  }
  r.append(control);
  parent.append(r);
  return r;
}

// Web Awesome reads an empty value as "nothing picked", so a real empty choice ("The layout's
// own style") travels as NONE inside the control. A first empty choice whose words end in "…"
// ("Add a piece…") is a prompt, shown as the control's placeholder.
// Screens this narrow get the phone builder: free changes only and a small preview.
export const PHONE_QUERY = "(max-width: 699px)";

const NONE = "__none";
function select(options: { value: string; label: string }[], current: string, onChange: (v: string) => void): WaControl {
  const prompt = options[0]?.value === "" && options[0].label.endsWith("…") ? options[0].label : "";
  const s = wa("wa-select", { size: "small" });
  if (prompt) s.setAttribute("placeholder", prompt);
  for (const o of prompt ? options.slice(1) : options) s.append(wa("wa-option", { value: o.value || NONE }, o.label));
  const set = (v: string) => {
    const inner = v || (prompt ? "" : NONE);
    s.setAttribute("value", inner);
    s.value = inner;
  };
  set(current);
  s.addEventListener("change", () => onChange(s.value === NONE ? "" : s.value));
  return s;
}

// A slider with its value written beside it ("12 px").
// A slider with a number box beside it, so a buyer can type the exact number too (Tracey,
// 2026-12-06). A typed number is kept inside min and max and snapped to the step. The words
// beside it show the unit ("px") or a word for the value ("Plain", "Left").
function slider(min: number, max: number, step: number, value: number, show: (v: number) => string, onInput: (v: number) => void): HTMLElement {
  const wrap = el("span", { class: "tune-slider" });
  const input = wa<HTMLElement & { value: number }>("wa-slider", { min: String(min), max: String(max), step: String(step), value: String(value), size: "small" });
  const box = el("input", { type: "number", min: String(min), max: String(max), step: String(step), class: "tune-num", "aria-label": "Type a number" });
  const out = el("output", {});
  const decimals = (String(step).split(".")[1] ?? "").length;
  const words = (v: number) => {
    const text = show(v);
    // A plain number with a unit shows only the unit, since the box already shows the number.
    const unit = text.match(/^-?[\d.]+\s*([a-z%°]*)$/i);
    out.textContent = unit ? unit[1]! : text;
  };
  box.value = String(value);
  words(value);
  input.addEventListener("input", () => {
    const v = Number(input.value);
    box.value = String(v);
    words(v);
    onInput(v);
  });
  box.addEventListener("change", () => {
    const typed = Number(box.value);
    if (!Number.isFinite(typed) || box.value.trim() === "") {
      box.value = String(input.value);
      return;
    }
    const snapped = Number((Math.round((Math.min(max, Math.max(min, typed)) - min) / step) * step + min).toFixed(decimals));
    box.value = String(snapped);
    input.value = snapped;
    words(snapped);
    onInput(snapped);
  });
  wrap.append(input, box, out);
  return wrap;
}

function checkbox(checked: boolean, onChange: (v: boolean) => void): WaSwitch {
  const c = wa<WaSwitch>("wa-switch", { size: "small" });
  if (checked) c.setAttribute("checked", "");
  c.checked = checked;
  c.addEventListener("change", () => onChange(c.checked));
  return c;
}

// A small button with an icon only. Its words are the icon's label, for screen readers.
function iconButton(icon: string, words: string, disabled: boolean, act: () => void): HTMLElement {
  const b = wa<WaControl>("wa-button", { size: "small", appearance: "outlined", class: "tune-icon-btn", title: words });
  b.append(wa("wa-icon", { name: icon, label: words }));
  b.disabled = disabled;
  b.addEventListener("click", act);
  return b;
}

// A folding section. open: starts open. onToggle hears every open and close.
function fold(cls: string, title: string, isOpen: boolean, onToggle?: (open: boolean) => void): HTMLElement & { open: boolean } {
  const d = wa<HTMLElement & { open: boolean }>("wa-details", { class: cls, summary: title, appearance: "plain" });
  if (isOpen) d.setAttribute("open", "");
  // Only the fold's own events count: one inside it (a select's menu) bubbles up too.
  if (onToggle) {
    d.addEventListener("wa-show", (e) => e.target === d && onToggle(true));
    d.addEventListener("wa-hide", (e) => e.target === d && onToggle(false));
  }
  return d;
}

// Our own gradient editor (Tracey, 2026-12-06): a strip that shows the gradient, 2 to 5
// colors each with its place along it, the shape (a line, a circle from a point, or a sweep
// around a point), the angle and the center. Every color uses our own picker. edit applies a
// change to the gradient being edited. rebuild: the editor's controls change too.
function gradientEditor(parent: HTMLElement, g: Gradient, edit: (fn: (x: Gradient) => void, rebuild?: boolean) => void, palette: () => { label: string; hex: string }[]): void {
  const box = el("div", { class: "tune-grad" });
  const strip = el("div", { class: "tune-grad-strip", role: "img", "aria-label": "How the gradient looks" });
  strip.style.background = gradientCss({ ...g, shape: "linear", angle: 90 });
  box.append(strip);
  // Writes the color list back, keeping from and to as the first and last colors.
  const setStops = (x: Gradient, list: { color: string; at: number }[]) => {
    x.stops = list.map((c) => ({ color: c.color, at: Math.round(c.at) }));
    const sorted = gradientStops(x);
    x.from = sorted[0]!.color;
    x.to = sorted[sorted.length - 1]!.color;
  };
  const stops = gradientStops(g);
  stops.forEach((stop, i) => {
    const r = el("div", { class: "tune-grad-stop" });
    const name = `Color ${i + 1}`;
    r.append(
      el("span", { class: "tune-grad-name" }, name),
      colorPicker({
        label: name,
        value: stop.color,
        palette,
        onInput: (v) =>
          edit((x) => {
            const list = gradientStops(x);
            list[i]!.color = v;
            setStops(x, list);
          }),
      }),
    );
    const at = slider(0, 100, 1, stop.at, (v) => `${Math.round(v)}%`, (v) =>
      edit((x) => {
        const list = gradientStops(x);
        list[i]!.at = v;
        setStops(x, list);
      }),
    );
    at.classList.add("tune-grad-at");
    r.append(at);
    if (stops.length > 2) {
      const rm = el("button", { type: "button", class: "pv-btn tune-small" }, "Remove");
      rm.setAttribute("aria-label", `Remove ${name.toLowerCase()}`);
      rm.addEventListener("click", () =>
        edit((x) => {
          const list = gradientStops(x);
          list.splice(i, 1);
          setStops(x, list);
        }, true),
      );
      r.append(rm);
    }
    box.append(r);
  });
  if (stops.length < GRADIENT_STOPS_MAX) {
    const add = el("button", { type: "button", class: "pv-btn tune-small" }, "Add a color");
    add.addEventListener("click", () =>
      edit((x) => {
        // The new color goes in the widest gap, as the color the gradient already shows there.
        const list = gradientStops(x);
        let gap = 0;
        for (let k = 1; k < list.length; k++) if (list[k]!.at - list[k - 1]!.at > list[gap + 1]!.at - list[gap]!.at) gap = k - 1;
        const a = list[gap]!;
        const b = list[gap + 1]!;
        const mix = [1, 3, 5].map((o) => Math.round((parseInt(a.color.slice(o, o + 2), 16) + parseInt(b.color.slice(o, o + 2), 16)) / 2).toString(16).padStart(2, "0"));
        list.splice(gap + 1, 0, { color: `#${mix.join("")}`, at: (a.at + b.at) / 2 });
        setStops(x, list);
      }, true),
    );
    box.append(add);
  }
  row(
    box,
    "Shape",
    select(
      [
        { value: "linear", label: "In a line" },
        { value: "radial", label: "In circles from a point" },
        { value: "conic", label: "Sweeping around a point" },
      ],
      g.shape,
      (v) => edit((x) => (x.shape = v as Gradient["shape"]), true),
    ),
  );
  if (g.shape !== "radial") row(box, g.shape === "conic" ? "Starting angle" : "Direction", slider(0, 360, 1, g.angle, (v) => `${Math.round(v)}°`, (v) => edit((x) => (x.angle = Math.round(v)))));
  if (g.shape !== "linear") {
    row(box, "Center, left to right", slider(0, 100, 1, g.x ?? 50, (v) => `${Math.round(v)}%`, (v) => edit((x) => (x.x = Math.round(v)))));
    row(box, "Center, top to bottom", slider(0, 100, 1, g.y ?? 50, (v) => `${Math.round(v)}%`, (v) => edit((x) => (x.y = Math.round(v)))));
  }
  parent.append(box);
}

export function buildTuner(root: HTMLElement, ctx: TunerContext): { refresh(): void; redraw(): void } {
  // Which groups are open survives a redraw.
  // Layout starts open beside the preview on wide screens. On phones everything starts closed.
  // Themes the buyer took out on this visit, so putting one back restores its colors.
  const parkedThemes: { light?: ColorRoles; dark?: ColorRoles } = {};
  const open = new Set<string>();
  // The area on screen (desktop tabs), the areas open on phones, and areas already shown once.
  let area: Area = "skin";
  let autoArea = "";
  const openAreas = new Set<Area>();
  const seen = new Set<Area>();
  // Desktop shows tabs, phones show folding areas (Tracey, 2026-12-05).
  const wide = matchMedia("(min-width: 1100px)");
  wide.addEventListener("change", () => redraw());
  // Phones get the free changes only: colors, fonts, sizes, images, words and other look
  // settings. Layout picks, pieces and moving boxes need a tablet or computer (Tracey,
  // 2026-12-05). The buyer's layout stays as it is.
  const phone = matchMedia(PHONE_QUERY);
  phone.addEventListener("change", () => redraw());
  let warnBox: HTMLElement | null = null;
  // The picked element's readability readout, kept fresh by refresh().
  let inspectRead: (() => void) | null = null;
  let floorBox: HTMLElement | null = null;
  // The text color whose Fix choices are open, kept while the panel redraws.
  let fixOpen: keyof ColorRoles | null = null;

  // A folding group of controls inside an area. Which groups are open survives a redraw.
  // The first group of an area opens the first time the area shows.
  function group(parent: HTMLElement, title: string, note: string, also?: string): HTMLElement {
    const key = `${area}:${title}`;
    const first = open.has(key) || (!seen.has(area) && !parent.querySelector("wa-details.tune-group"));
    if (first) open.add(key);
    const d = fold("tune-group", title, first, (o) => (o ? open.add(key) : open.delete(key)));
    if (also) d.append(el("p", { class: "tune-also" }, `Also changes: ${also}.`));
    if (note) d.append(el("p", { class: "tune-note" }, note));
    parent.append(d);
    return d;
  }

  function fontSelect(current: string | undefined, allowSame: boolean | string, onChange: (v: string) => void): WaControl {
    const s = wa("wa-select", { size: "small", value: current || NONE });
    if (allowSame) s.append(wa("wa-option", { value: NONE }, typeof allowSame === "string" ? allowSame : "Same as body text"));
    const known = ctx.fonts.some((g) => g.fonts.includes(current ?? ""));
    if (current && !known) s.append(wa("wa-option", { value: current }, current));
    for (const g of ctx.fonts) {
      s.append(el("small", {}, g.label));
      for (const f of g.fonts) s.append(wa("wa-option", { value: f }, f));
    }
    s.value = current || NONE;
    s.addEventListener("change", () => onChange(s.value === NONE ? "" : s.value));
    return s;
  }

  // The font menu shows each font in its own face. The names load from Google Fonts once,
  // only the letters of the names (the text= option), when a menu first opens.
  let facesLoaded = false;
  function loadFaces(): void {
    if (facesLoaded) return;
    facesLoaded = true;
    const all = ctx.fonts.flatMap((g) => g.fonts);
    const text = [...new Set(all.join(""))].join("");
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?${all.map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}`).join("&")}&text=${encodeURIComponent(text)}&display=swap`;
    document.head.append(link);
  }

  // The words toolbar (Tracey, 2026-12-07). now: the element's own settings. seen: what the
  // frame measured. Bold reads as pressed when the words look bold, set or not.
  function wordsToolbar(now: ElementStyle, seen: PickedElement["now"], set: (fn: (x: ElementStyle) => void, rebuild?: boolean) => void): HTMLElement {
    const bar = el("div", { class: "tune-words", role: "toolbar", "aria-label": "Words" });
    const fontMenu = wa("wa-select", { size: "small", value: now.font || NONE, class: "tune-words-font", "aria-label": "Font" });
    fontMenu.append(wa("wa-option", { value: NONE }, "The layout's font"));
    for (const g of ctx.fonts) {
      fontMenu.append(el("small", {}, g.label));
      for (const f of g.fonts) {
        const o = wa("wa-option", { value: f }, f);
        o.style.fontFamily = `"${f}", system-ui, sans-serif`;
        fontMenu.append(o);
      }
    }
    if (now.font && !ctx.fonts.some((g) => g.fonts.includes(now.font!))) fontMenu.append(wa("wa-option", { value: now.font }, now.font));
    fontMenu.value = now.font || NONE;
    if (now.font) fontMenu.style.fontFamily = `"${now.font}", system-ui, sans-serif`;
    fontMenu.addEventListener("wa-show", loadFaces);
    fontMenu.addEventListener("pointerenter", loadFaces, { once: true });
    fontMenu.addEventListener("focusin", loadFaces, { once: true });
    fontMenu.addEventListener("change", () => set((x) => (x.font = fontMenu.value === NONE ? undefined : fontMenu.value), true));
    bar.append(fontMenu);

    const strip = el("div", { class: "tune-words-strip" });
    const toggle = (icon: string, words: string, on: boolean, act: () => void) => {
      const b = wa<WaControl>("wa-button", { size: "small", appearance: on ? "accent" : "outlined", variant: on ? "brand" : "neutral", class: "tune-icon-btn", title: words });
      b.setAttribute("aria-pressed", String(on));
      b.append(wa("wa-icon", { name: icon, label: words }));
      b.addEventListener("click", act);
      return b;
    };
    const style = wa("wa-button-group", { label: "Bold, italic, underline" });
    const bold = (now.weight ?? seen.weight) >= 600;
    style.append(
      toggle("text-b", "Bold", bold, () => set((x) => (x.weight = bold ? 400 : 700), true)),
      toggle("text-italic", "Italic", now.italic === true, () => set((x) => (x.italic = now.italic ? undefined : true), true)),
      toggle("text-underline", "Underline", now.underline === true, () => set((x) => (x.underline = now.underline ? undefined : true), true)),
    );
    strip.append(style);
    const caseMenu = wa("wa-select", { size: "small", value: now.case ?? NONE, class: "tune-words-case", "aria-label": "Letters", title: "Letters" });
    caseMenu.append(wa("wa-option", { value: NONE }, "Aa"));
    for (const [v, label] of Object.entries(ELEMENT_CASES)) caseMenu.append(wa("wa-option", { value: v }, label));
    caseMenu.value = now.case ?? NONE;
    caseMenu.addEventListener("change", () => set((x) => (x.case = caseMenu.value === NONE ? undefined : (caseMenu.value as ElementStyle["case"])), true));
    strip.append(caseMenu);
    const align = wa("wa-button-group", { label: "Line up" });
    for (const [v, icon] of [["left", "text-align-left"], ["center", "text-align-center"], ["right", "text-align-right"], ["justify", "text-align-justify"]] as const) {
      const on = now.align === v;
      align.append(toggle(icon, `Line up: ${ELEMENT_ALIGNS[v]}`, on, () => set((x) => (x.align = on ? undefined : v), true)));
    }
    strip.append(align);
    // Size: − and + by 1px, the 12px floor kept.
    const size = now.size ?? (Math.round(seen.size) || 16);
    const sizeBox = el("span", { class: "tune-words-size", role: "group", "aria-label": "Text size" });
    const out = el("output", { "aria-live": "polite" }, `${size} px`);
    if (now.size === undefined) out.classList.add("tune-unset-out");
    const step = (by: number) => set((x) => (x.size = Math.min(ELEMENT_SIZE[1], Math.max(ELEMENT_SIZE[0], size + by))), true);
    sizeBox.append(iconButton("minus", "Smaller text", size <= ELEMENT_SIZE[0], () => step(-1)), out, iconButton("plus", "Bigger text", size >= ELEMENT_SIZE[1], () => step(1)));
    strip.append(sizeBox);
    bar.append(strip);
    if (now.size !== undefined || now.font || now.weight !== undefined || now.italic !== undefined || now.underline !== undefined || now.case || now.align) {
      const back = el("button", { type: "button", class: "tune-link" }, "Words back to the layout's own");
      back.addEventListener("click", () =>
        set((x) => {
          for (const k of ["size", "font", "weight", "italic", "underline", "case", "align"] as const) delete x[k];
        }, true),
      );
      bar.append(back);
    }
    return bar;
  }

  // ---------- Style things: one element's look (tokens.elements) ----------
  function inspector(parent: HTMLElement, p: PickedElement): void {
    const outer = el("section", { class: "tune-inspect", "aria-label": "The element you picked" });
    let box: HTMLElement = outer;
    // Two tabs (Tracey, 2026-12-07: less scrolling to find a setting). Layout: where it sits,
    // hiding, nudges and the box around it. Style: words, colors, shape. The tab picked last
    // stays picked for the next element. Phones start on Style, since layouts need a bigger screen.
    const panes = { layout: el("div", { class: "tune-inspect-pane", role: "tabpanel", id: "tune-pane-layout" }), style: el("div", { class: "tune-inspect-pane", role: "tabpanel", id: "tune-pane-style" }) };
    const which: keyof typeof panes = open.has("insp-tab:style") || (p.phone && !open.has("insp-tab:layout")) ? "style" : "layout";
    // Inside each tab the settings sit in folding groups. What the buyer opens or closes stays
    // so on a redraw.
    const group = (title: string, start: boolean, into: HTMLElement = panes.style) => {
      const key = `insp:${title}`;
      const d = fold("tune-inspect-group", title, open.has(key) || (start && !open.has(`!${key}`)), (o) => {
        open.delete(o ? `!${key}` : key);
        open.add(o ? key : `!${key}`);
      });
      into.append(d);
      box = d;
      return d;
    };
    const top = el("div", { class: "tune-inspect-head" });
    // "Tagline: paragraph "where…"": the name as the heading, what it is in small words under it.
    const cut = p.name.indexOf(": ");
    const title = el("div");
    title.append(el("h3", {}, cut > 0 ? p.name.slice(0, cut) : p.name));
    if (cut > 0) title.append(el("p", { class: "tune-note tune-inspect-what" }, p.name.slice(cut + 2)));
    top.append(title);
    const done = el("button", { type: "button", class: "pv-btn" }, "Done");
    done.addEventListener("click", () => ctx.pick?.(null));
    top.append(done);
    box.append(top);
    const tabs = el("div", { class: "tune-inspect-tabs", role: "tablist", "aria-label": "Settings for it" });
    for (const [k, label] of [["layout", "Layout"], ["style", "Style"]] as const) {
      const t = el("button", { type: "button", role: "tab", id: `tune-tab-${k}`, "aria-controls": `tune-pane-${k}`, "aria-selected": String(k === which) }, label);
      t.tabIndex = k === which ? 0 : -1;
      t.addEventListener("click", () => {
        open.delete("insp-tab:layout");
        open.delete("insp-tab:style");
        open.add(`insp-tab:${k}`);
        for (const [n, pane] of Object.entries(panes)) pane.hidden = n !== k;
        for (const b of tabs.querySelectorAll<HTMLElement>("[role=tab]")) {
          const on = b === t;
          b.setAttribute("aria-selected", String(on));
          b.tabIndex = on ? 0 : -1;
        }
      });
      t.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        const other = tabs.querySelector<HTMLElement>(`[role=tab]:not(#${t.id})`)!;
        other.click();
        other.focus();
      });
      tabs.append(t);
    }
    outer.append(tabs);
    for (const [n, pane] of Object.entries(panes)) {
      pane.setAttribute("aria-labelledby", `tune-tab-${n}`);
      pane.hidden = n !== which;
      outer.append(pane);
    }
    box = panes.layout;
    // One card per pick (Tracey, 2026-12-07: a piece had two settings boxes). Its place comes
    // first, then its look in folding groups, then the bigger box and the reset.
    if (!p.phone && p.piece) {
      // An element piece's id may hold a slash (el:<address>), so the id is the rest.
      const [sec, slotName, ...rest] = p.piece.split("/") as [LayoutSection, string, ...string[]];
      const id = rest.join("/");
      const part = ctx.parts.find((x) => x.id === ctx.spec().parts[sec]?.part);
      const slot = part?.slots?.[slotName];
      // A piece on a header canvas (K3) has no slot: its own small card.
      const canvasKey = part ? `${part.id}/${slotName}` : "";
      if (part && isCanvasName(slotName) && (!slot || ctx.spec().layout?.canvases?.[canvasKey] || ctx.lib.canvases?.[canvasKey])) {
        const place = el("div", { class: "tune-inspect-place" });
        place.append(el("p", { class: "tune-inspect-sub" }, slotName === CANVAS_NAME ? "Where it sits in the header" : `Where it sits in the ${placeName(sec)}: ${ZONE_NAMES[slotName as Zone].toLowerCase()}`));
        canvasCard(place, { section: sec, slot: slotName, id }, { spec: ctx.spec, dispatch: (e) => ctx.dispatch(e) }, ctx.lib, {
          shade,
          shaded,
          headerImage: {
            get: () => ctx.spec().images.header ?? "",
            set: (v) => {
              if (v && !/^https:\/\/[^\s"'<>()]+$/.test(v)) return "That address won't work. It must start with https:// and have no spaces, quotes or brackets.";
              ctx.change((s) => {
                if (v) s.images.header = v;
                else delete s.images.header;
              }, true);
              return null;
            },
          },
        });
        // A bundle piece on a card splits there too (L4).
        const parts = slotName === CANVAS_NAME ? [] : (ctx.splitParts?.(p.piece) ?? []);
        if (parts.length) {
          const piece = p.piece;
          const split = el("button", { type: "button", class: "pv-btn" }, "Split into pieces");
          split.addEventListener("click", () => ctx.splitPiece?.(piece));
          place.append(el("p", { class: "tune-note" }, `Split it into ${parts.join(", ")}, so each moves on its own.`), split);
        }
        panes.layout.append(place);
      }
      if (slot) {
        const place = el("div", { class: "tune-inspect-place" });
        place.append(el("p", { class: "tune-inspect-sub" }, `Where it sits in ${slot.label.replace(/^The /, "the ")}`));
        slotEditor(place, sec, slotName, slot, id);
        const all = el("button", { type: "button", class: "tune-link" }, `Every piece in ${slot.label.replace(/^The /, "the ")}`);
        all.addEventListener("click", () => {
          const to = SECTION_AREA[sec];
          if (to) area = to;
          open.add(`${area}:Layout`);
          redraw();
          root.querySelector<HTMLElement>(".tune-area")?.scrollIntoView({ block: "start" });
        });
        place.append(all);
        const parts = ctx.splitParts?.(p.piece) ?? [];
        if (parts.length) {
          const piece = p.piece;
          const split = el("button", { type: "button", class: "pv-btn" }, "Split into pieces");
          split.addEventListener("click", () => ctx.splitPiece?.(piece));
          place.append(el("p", { class: "tune-note" }, `Split it into ${parts.join(", ")}, so each moves on its own.`), split);
        }
        panes.layout.append(place);
        // Every box of this component, its pieces and hidden parts (F5c).
        const tpl = withBuyerBoxes(ctx.spec(), ctx.lib).parts[ctx.spec().parts[sec]!.part]?.slots[slotName]?.template;
        const comp = componentOf(sec, tpl ?? "");
        const layers = el("details", { class: "tune-inspect-layers", open: "" });
        layers.append(el("summary", {}, "Layers"));
        layersList(layers, comp, { spec: ctx.spec, dispatch: (e) => ctx.dispatch(e), select: (ref) => ref && ctx.selectPiece?.(ref), selected: () => p.piece ?? null }, withBuyerBoxes(ctx.spec(), ctx.lib));
        panes.layout.append(layers);
      }
    }
    const addr = p.address;
    const now = ctx.spec().tokens.elements?.[addr] ?? {};
    const theme = ctx.theme();
    const roles = ctx.spec().tokens.themes[theme]!;
    const set = (fn: (x: ElementStyle) => void, rebuild = false) =>
      ctx.change((spec) => {
        const all = (spec.tokens.elements ??= {});
        const mine = (all[addr] ??= {});
        fn(mine);
        for (const k of Object.keys(mine) as (keyof ElementStyle)[]) if (mine[k] === undefined) delete mine[k];
        if (!Object.keys(mine).length) delete all[addr];
        if (!Object.keys(all).length) delete spec.tokens.elements;
      }, rebuild);
    const own = (v: string) => (v === "" ? undefined : v);

    row(panes.layout, "Hide it", checkbox(!!now.hide, (v) => set((x) => (x.hide = v || undefined))));
    if (p.phone && p.piece) {
      // An ornament stamp keeps its own drawing settings on phones (R12, R8).
      const [sec, slotName, ...rest] = p.piece.split("/") as [LayoutSection, string, ...string[]];
      if (isCanvasName(slotName)) stampCard(panes.style, { section: sec, slot: slotName, id: rest.join("/") }, { spec: ctx.spec, dispatch: (e) => ctx.dispatch(e) }, ctx.lib);
    }
    if (p.phone) {
      panes.layout.append(el("p", { class: "tune-note" }, "Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete."));
      // The phone set (F9): the Layers list with only safe edits.
      if (p.piece) {
        const [sec, slotName] = p.piece.split("/") as [LayoutSection, string];
        const tpl = withBuyerBoxes(ctx.spec(), ctx.lib).parts[ctx.spec().parts[sec]?.part ?? ""]?.slots[slotName]?.template;
        if (tpl) {
          const layers = el("details", { class: "tune-inspect-layers", open: "" });
          layers.append(el("summary", {}, "Layers"));
          layersList(layers, componentOf(sec, tpl), { spec: ctx.spec, dispatch: (e) => ctx.dispatch(e), select: (ref) => ref && ctx.selectPiece?.(ref), selected: () => p.piece ?? null, phone: true }, withBuyerBoxes(ctx.spec(), ctx.lib));
          panes.layout.append(layers);
        } else if (isCanvasName(slotName) && slotName !== CANVAS_NAME && ctx.spec().parts[sec]) {
          // A card's zone (L4): its pieces' phone rules.
          const layers = el("details", { class: "tune-inspect-layers", open: "" });
          layers.append(el("summary", {}, "Layers"));
          canvasPhoneList(layers, { section: sec, slot: slotName, part: ctx.spec().parts[sec]!.part }, { spec: ctx.spec, dispatch: (e) => ctx.dispatch(e), select: (ref) => ref && ctx.selectPiece?.(ref), selected: () => p.piece ?? null, phone: true }, ctx.lib);
          panes.layout.append(layers);
        }
      }
    }

    // A color: the layout's own, one of the skin's colors, or one of the buyer's own per theme.
    const colorControl = (label: string, value: ElementStyle["color"], start: string, put: (x: ElementStyle, c: ElementStyle["color"]) => void) => {
      const kind = value === undefined ? "" : typeof value === "string" ? value : "own";
      row(
        box,
        label,
        select(
          [{ value: "", label: "The layout's own" }, ...Object.entries(ELEMENT_COLORS).map(([k, v]) => ({ value: k, label: v.label })), { value: "own", label: "A color of my own" }],
          kind,
          (v) =>
            set((x) => {
              if (v === "own") {
                const hex = /^#[0-9a-f]{6}$/i.test(start) ? start.toLowerCase() : roles.accent;
                put(x, { light: hex, dark: hex });
              } else put(x, own(v) as ElementStyle["color"]);
            }, true),
        ),
      );
      if (value && typeof value !== "string")
        row(box, `${label}, ${theme} theme`, colorPicker({ label, value: value[theme], palette: skinColors, onInput: (hex) => set((x) => put(x, { ...value, [theme]: hex })) }));
    };
    group("Colors", false);
    if (p.now.words !== false) colorControl("Text color", now.color, p.now.color, (x, c) => (x.color = c));
    // An ornament is a stencil: its Fill color is the color it shows in.
    box.append(el("p", { class: "tune-note" }, /ornament/i.test(p.name) ? (ctx.spec().tokens.ornament.family === "none" && !/^Ornament (line|centerpiece|mark|corner)/.test(p.name) ? "Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color." : "The ornament shows in its Fill color. Pick it under Fill.") : "The fill, its gradients and pictures are under Fill."));

    // Readability of this element's own text and fill, in the theme on screen. Advice, like
    // the skin's other colors: the buyer picks a fix or keeps their colors (CLAUDE.md section 14).
    // Each fix keeps the hue and moves lightness only. The other theme keeps its own color.
    const readBox = el("div", { class: "tune-warnings", "aria-live": "polite" });
    box.append(readBox);
    inspectRead = () => {
      readBox.textContent = "";
      if (p.now.words === false) return;
      const spec = ctx.spec();
      const th = ctx.theme();
      const r = elementReading(spec, addr, th, p.seen?.theme === th ? p.seen : undefined);
      if (!r) return;
      const ratio = r.ratio.toFixed(2);
      if (r.ratio >= MIN_BODY_CONTRAST) {
        readBox.append(el("p", { class: "tune-ok" }, `Easy to read: ${ratio} to 1.`));
        return;
      }
      readBox.append(el("p", { class: "tune-warn-head" }, `This text may be hard to read: ${ratio} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));
      const mine = spec.tokens.elements?.[addr] ?? {};
      const other = th === "light" ? "dark" : "light";
      const perTheme = (c: ElementStyle["color"], fixed: string) => {
        const kept = spec.tokens.themes[other] ? elementColor(spec, c, other) : null;
        return (th === "light" ? { light: fixed, dark: kept ?? fixed } : { light: kept ?? fixed, dark: fixed }) as { light: string; dark: string };
      };
      const choices = el("div", { class: "tune-choices", role: "group", "aria-label": "Ways to make it easier to read" });
      const seen = new Set<string>();
      const add = (label: string, fg: string | null, bg: string, put: (x: ElementStyle) => void) => {
        if (!fg || seen.has(label + fg + bg)) return;
        seen.add(label + fg + bg);
        const pick = el("button", { type: "button", class: "tune-choice" });
        const sample = el("span", { class: "tune-sample", "aria-hidden": "true" }, "Aa");
        sample.style.color = fg;
        sample.style.background = bg;
        pick.append(sample, el("span", {}, label));
        pick.addEventListener("click", () => set(put, true));
        choices.append(pick);
      };
      const first = r.bgs[0]!;
      const darkBack = r.bgs.every((b) => contrastRatio(b, "#000000") < contrastRatio(b, "#ffffff"));
      if (r.letters) {
        readBox.append(el("p", { class: "tune-note" }, "The hardest part is the gradient color " + r.fg + ". Move that color in Text effects, or keep it as it is."));
        return;
      }
      for (const [label, toward, target] of [
        ["Darker text", "#000000", 4.5],
        ["Lighter text", "#ffffff", 4.5],
        ["Extra clear text", darkBack ? "#ffffff" : "#000000", 7],
      ] as const) {
        const c = nudgeToward(r.fg, r.bgs, toward, target);
        if (c) add(label, c, first, (x) => (x.color = perTheme(mine.color, c)));
      }
      // A plain fill the buyer set can move instead.
      const fill = !mine.fill?.layers?.length && mine.fill?.color ? elementColor(spec, mine.fill.color, th) : null;
      if (fill) {
        const textIsDark = contrastRatio(r.fg, "#000000") < contrastRatio(r.fg, "#ffffff");
        const moved = nudgeToward(fill, [r.fg], textIsDark ? "#ffffff" : "#000000");
        if (moved) add(textIsDark ? "Lighter fill" : "Darker fill", r.fg, moved, (x) => (x.fill = { ...x.fill, color: perTheme(mine.fill?.color, moved) }));
      }
      if (choices.childElementCount) {
        readBox.append(el("p", { class: "tune-note" }, "Pick one, or keep your colors as they are."));
        readBox.append(choices);
      }
    };
    inspectRead();

    // No words in it (an ornament, a picture, a shape): its Words group stays out of sight
    // (Tracey, 2026-12-09).
    group("Words", !p.now.pic).hidden = p.now.words === false;
    panes.style.prepend(box);
    // The words toolbar (Tracey, 2026-12-07): a font menu in each font's own face, then B, I,
    // U, letter case, line up and size steppers in one strip. Each press sets one look setting.
    // Pressing a pressed button gives the layout's own back.
    box.append(wordsToolbar(now, p.now, set));
    const num = (label: string, key: "size" | "spacing" | "lineHeight" | "opacity", min: number, max: number, step: number, start: number, unit: (v: number) => string) => {
      const value = now[key] ?? Math.min(max, Math.max(min, Math.round(start / step) * step));
      const r = row(box, label, slider(min, max, step, value, unit, (v) => {
        r.classList.remove("tune-unset");
        set((x) => (x[key] = v));
      }));
      if (now[key] === undefined) r.classList.add("tune-unset");
      else {
        const back = el("button", { type: "button", class: "tune-link" }, "Use the layout's own");
        back.addEventListener("click", () => set((x) => delete x[key], true));
        r.append(back);
      }
    };
    const more = fold("tune-inspect-group tune-more", "More word settings", open.has("insp:more"), (o) => (o ? open.add("insp:more") : open.delete("insp:more")));
    box.append(more);
    const keep = box;
    box = more;
    row(
      box,
      "Weight",
      select(
        [{ value: "", label: "The layout's own" }, ...[300, 400, 500, 600, 700, 800, 900].map((w) => ({ value: String(w), label: WEIGHT_WORDS[w] ?? String(w) }))],
        now.weight ? String(now.weight) : "",
        (v) => set((x) => (x.weight = v ? Number(v) : undefined)),
      ),
    );
    num("Letter spacing", "spacing", -2, 20, 0.5, p.now.spacing, (v) => `${v} px`);
    num("Line height", "lineHeight", 0.8, 3, 0.05, p.now.lineHeight || 1.4, (v) => `${v}×`);
    box = keep;
    // Text effects (Tracey, 2026-12-08: an option on any title, never forced): a gradient
    // through the letters, an outline and a shadow. All off until the buyer turns one on.
    const fx = fold("tune-inspect-group tune-more", "Text effects", open.has("insp:fx") || !!(now.textGradient || now.stroke || now.textShadow), (o) => (o ? open.add("insp:fx") : open.delete("insp:fx")));
    box.append(fx);
    box = fx;
    row(
      box,
      "Gradient letters",
      checkbox(!!now.textGradient, (v) =>
        set((x) => {
          if (v) x.textGradient = { from: roles.accent, to: roles.text, angle: 90, shape: "linear", stops: [{ color: roles.accent, at: 0 }, { color: roles.text, at: 100 }] };
          else delete x.textGradient;
        }, true),
      ),
    );
    if (now.textGradient) {
      box.append(el("p", { class: "tune-note" }, "Check it in both themes. Every color of the gradient has to read well on what sits behind it."));
      gradientEditor(box, now.textGradient, (fn, rebuild) => set((x) => fn(x.textGradient!), rebuild), skinColors);
    }
    const sw = now.stroke?.width ?? 0;
    row(box, "Outline", slider(0, ELEMENT_STROKE_MAX, 0.5, sw, (v) => (v ? `${v} px` : "None"), (v) =>
      set((x) => {
        if (!v) delete x.stroke;
        else x.stroke = { width: v, color: x.stroke?.color ?? "text" };
      }, !!v !== !!sw),
    ));
    if (now.stroke) colorControl("Outline color", now.stroke.color, roles.text, (x, c) => (x.stroke = { width: x.stroke?.width ?? 1, color: c ?? "text" }));
    row(box, "Text shadow", select([{ value: "", label: "None" }, ...Object.entries(ELEMENT_TEXT_SHADOWS).map(([value, label]) => ({ value, label }))], now.textShadow ?? "", (v) => set((x) => (x.textShadow = own(v) as ElementStyle["textShadow"]))));
    box = keep;
    // Pictures (Tracey, 2026-12-07): shape, width and what stays in view, for anything that
    // shows a picture. The picture is trimmed to the shape, never stretched.
    if (p.now.pic) {
      group("Picture", true);
      row(
        box,
        "Shape",
        select([{ value: "", label: "The layout's own" }, ...Object.entries(ELEMENT_RATIOS).map(([value, label]) => ({ value, label }))], now.ratio ?? "", (v) => set((x) => (x.ratio = own(v) as ElementStyle["ratio"]), true)),
      );
      if (!p.now.framed) {
        const start = Math.round(Math.min(ELEMENT_WIDTH[1], Math.max(ELEMENT_WIDTH[0], p.now.width || 200)));
        const w = now.box?.w && now.box.w !== "auto" && "px" in now.box.w ? now.box.w.px : undefined;
        const r = row(box, "Width", slider(ELEMENT_WIDTH[0], ELEMENT_WIDTH[1], 1, w ?? start, (v) => `${v} px`, (v) => {
          r.classList.remove("tune-unset");
          set((x) => (x.box = { ...x.box, w: { px: v } }));
        }));
        if (w === undefined) r.classList.add("tune-unset");
        else {
          const back = el("button", { type: "button", class: "tune-link" }, "Use the layout's own");
          back.addEventListener("click", () => set((x) => {
            const { w: _w, ...rest } = x.box ?? {};
            x.box = Object.keys(rest).length ? rest : undefined;
          }, true));
          r.append(back);
        }
      }
      row(
        box,
        "What stays in view",
        select([{ value: "", label: "The layout's own" }, ...Object.entries(ELEMENT_FOCUS).map(([value, label]) => ({ value, label }))], now.focus ?? "", (v) => set((x) => (x.focus = own(v) as ElementStyle["focus"]), true)),
      );
      // A picture's own frame (Tracey, 2026-12-23): the same mask as Draw my own shape, named
      // for what it does to a picture. It uses the shared shape editor and its starting shapes.
      const ownFrame = checkbox(!!now.shape, (on) =>
        set((x) => {
          if (on) x.shape = structuredClone(SHAPE_STARTS.square!.shape);
          else delete x.shape;
        }, true),
      );
      ownFrame.classList.add("tune-pic-frame");
      row(box, "Choose your own frame", ownFrame);
      if (now.shape) {
        box.append(
          shapeEditor(`el:${addr}`, now.shape, (next) =>
            set((x) => {
              if (next) x.shape = { points: next.points };
              else delete x.shape;
            }, true),
            false,
          ),
          el("p", { class: "tune-note" }, "The shape cuts the picture to a frame. Pick a starting shape, then drag its points to change it."),
        );
      }
      box.append(el("p", { class: "tune-note" }, "On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape."));
      // For a picture, its own settings come first.
      panes.style.prepend(box);
    }
    // The box (F7, spec version 4): fill, border, corners, shadow, spacing, size and effects.
    box = styleBox(
      { el, row, select, slider, checkbox, group: (t, start) => group(t, start), color: (label, value, start, put) => colorControl(label, value, start, put), gradient: (parent, g, edit) => gradientEditor(parent, g, edit, skinColors) },
      { now, seen: { padX: p.now.padX, padY: p.now.padY, radius: p.now.radius, width: p.now.width }, roles: { accent: roles.accent, surface: roles.surface, text: roles.text, border: roles.border }, set, guarded: !!p.now.guard, framed: !!p.now.framed, shape: /^sh-/.test(addr), memo: open, id: addr },
    );
    // Shaped edge and texture (Tracey, 2026-12-08). Off until the buyer picks one.
    row(box, "Edge shape", select([{ value: "", label: "Straight (the layout's own)" }, ...Object.entries(ELEMENT_EDGES).map(([value, label]) => ({ value, label }))], now.edge?.shape ?? "", (v) =>
      set((x) => {
        if (!v) delete x.edge;
        else x.edge = { shape: v as keyof typeof ELEMENT_EDGES, side: x.edge?.side ?? "bottom", size: x.edge?.size ?? 12 };
      }, true),
    ));
    if (now.edge) {
      const e = now.edge;
      row(box, "Shaped side", select(Object.entries(ELEMENT_EDGE_SIDES).map(([value, label]) => ({ value, label })), e.side, (v) => set((x) => (x.edge = { ...e, side: v as keyof typeof ELEMENT_EDGE_SIDES }))));
      row(box, "Edge size", slider(ELEMENT_EDGE_SIZE[0], ELEMENT_EDGE_SIZE[1], 1, e.size, (v) => `${v} px`, (v) => set((x) => (x.edge = { ...x.edge!, size: v }))));
      box.append(el("p", { class: "tune-note" }, "The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."));
    }
    // A custom shape (SH4): the shape creator's point editor, for any box. It wins over an edge shape.
    // A picture has its own frame tool under Picture instead.
    if (!p.now.pic) {
      const drawOwn = checkbox(!!now.shape, (on) =>
        set((x) => {
          if (on) x.shape = structuredClone(SHAPE_STARTS.square!.shape);
          else delete x.shape;
        }, true),
      );
      drawOwn.classList.add("tune-box-shape");
      row(box, "Draw my own shape", drawOwn);
      if (now.shape) {
        box.append(
          shapeEditor(`el:${addr}`, now.shape, (next) =>
            set((x) => {
              if (next) x.shape = { points: next.points };
              else delete x.shape;
            }, true),
            false,
          ),
          el("p", { class: "tune-note" }, "The shape trims the box, its border and shadow included. Add spacing inside so the words stay clear. An outline needs a drawn shape piece."),
        );
      }
    }
    row(box, "Texture", select([{ value: "", label: "None" }, ...Object.entries(ELEMENT_TEXTURES).map(([value, label]) => ({ value, label }))], now.texture?.kind ?? "", (v) =>
      set((x) => {
        if (!v) delete x.texture;
        else x.texture = { kind: v as keyof typeof ELEMENT_TEXTURES, strength: x.texture?.strength ?? 0.12 };
      }, true),
    ));
    if (now.texture) row(box, "Texture strength", slider(3, 50, 1, Math.round(now.texture.strength * 100), (v) => `${v} %`, (v) => set((x) => (x.texture = { ...x.texture!, strength: v / 100 }))));
    {
      // Shown as a percent, kept as 0.1 to 1.
      const r = row(box, "How solid", slider(10, 100, 5, Math.round((now.opacity ?? (p.now.opacity || 1)) * 100), (v) => `${v} %`, (v) => {
        r.classList.remove("tune-unset");
        set((x) => (x.opacity = v / 100));
      }));
      if (now.opacity === undefined) r.classList.add("tune-unset");
    }

    const foot = el("div", { class: "tune-inspect-foot" });
    if (p.parents.length)
      row(
        foot,
        "Pick the box around it",
        select(
          [{ value: "", label: "Choose a bigger box…" }, ...p.parents.map((x) => ({ value: x.address, label: x.name }))],
          "",
          (v) => v && ctx.pick?.(v),
        ),
      );
    panes.layout.append(foot);
    outer.append(el("p", { class: "tune-note" }, "Settings here apply everywhere this shows, like every post's date."));
    const reset = el("button", { type: "button", class: "pv-btn tune-fix" }, "Use the layout's own look for this element");
    reset.disabled = !ctx.spec().tokens.elements?.[addr];
    reset.addEventListener("click", () =>
      ctx.change((spec) => {
        delete spec.tokens.elements?.[addr];
        if (spec.tokens.elements && !Object.keys(spec.tokens.elements).length) delete spec.tokens.elements;
      }, true),
    );
    outer.append(reset);
    parent.append(outer);
  }

  // Ways to make one text color readable, for the buyer to pick from (Tracey, 2026-12-04:
  // recommend, never auto fix). Each keeps the hue and moves lightness only (CLAUDE.md,
  // defensive build rules). Text darker or lighter, text extra clear, or the background instead.
  type FixChoice = { label: string; role: keyof ColorRoles; color: string; fg: string; bg: string };
  function fixChoices(role: keyof ColorRoles, roles: Record<string, string>, set: Partial<Record<keyof ColorRoles, string>>, failing: (keyof ColorRoles)[]): FixChoice[] {
    const out: FixChoice[] = [];
    const bgRoles = TEXT_PAIRS.filter(([fg]) => fg === role).map(([, bg]) => bg);
    const bgs = bgRoles.map((b) => roles[b]!);
    const first = roles[failing[0] ?? bgRoles[0]!]!;
    const add = (label: string, target: keyof ColorRoles, color: string | null, fg: string, bg: string) => {
      if (!color || out.some((c) => c.role === target && c.color === color)) return;
      out.push({ label, role: target, color, fg, bg });
    };
    const textName = ROLE_LABELS[role].toLowerCase();
    const darker = nudgeToward(roles[role]!, bgs, "#000000");
    const lighter = nudgeToward(roles[role]!, bgs, "#ffffff");
    add(`Darker ${textName}`, role, darker, darker ?? "", first);
    add(`Lighter ${textName}`, role, lighter, lighter ?? "", first);
    const darkPage = bgs.every((b) => contrastRatio(b, "#000000") < contrastRatio(b, "#ffffff"));
    const strong = nudgeToward(roles[role]!, bgs, darkPage ? "#ffffff" : "#000000", 7);
    add(`Extra clear ${textName}`, role, strong, strong ?? "", first);
    // Or change the background. Only plain colors the buyer sets here, not the blended tints.
    for (const bg of failing) {
      if (bg === "panel" || bg === "card" || !set[bg]) continue;
      const textIsDark = contrastRatio(roles[role]!, "#000000") < contrastRatio(roles[role]!, "#ffffff");
      const moved = nudgeToward(set[bg]!, [roles[role]!], textIsDark ? "#ffffff" : "#000000");
      add(`${textIsDark ? "Lighter" : "Darker"} ${ROLE_LABELS[bg].toLowerCase()}`, bg, moved, roles[role]!, moved ?? "");
    }
    return out;
  }

  // Contrast and font size problems, in plain words. Contrast is a recommendation: the buyer
  // decides, and confirms once at checkout (CLAUDE.md section 14).
  function refresh(): void {
    const spec = ctx.spec();
    const theme = ctx.theme();
    inspectRead?.();
    if (warnBox) {
      warnBox.textContent = "";
      const issues = checkContrast(spec).filter((i) => i.message.startsWith(`${theme} theme`));
      if (!issues.length) {
        fixOpen = null;
        warnBox.append(el("p", { class: "tune-ok" }, "All text is easy to read on its background."));
      } else {
        warnBox.append(el("p", { class: "tune-warn-head" }, "Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));
        const ul = el("ul", { class: "tune-warn" });
        const roles = shownRoles(spec, theme)! as unknown as Record<string, string>;
        const set = spec.tokens.themes[theme]!;
        const failing = new Map<keyof ColorRoles, (keyof ColorRoles)[]>();
        for (const i of issues) {
          let m = i.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);
          if (m && m[1]! in ROLE_LABELS) {
            const fg = m[1] as keyof ColorRoles;
            failing.set(fg, [...(failing.get(fg) ?? []), m[2] as keyof ColorRoles]);
            ul.append(el("li", {}, `${ROLE_LABELS[fg]} on ${ROLE_LABELS[m[2] as keyof ColorRoles].toLowerCase()}: ${m[3]} to 1. Easy reading starts at 4.5 to 1.`));
          } else if ((m = i.message.match(/element (\S+) text on its fill is ([\d.]+):1/))) {
            // An element the buyer styled in Style things. Show it opens it in the panel.
            const address = m[1]!;
            const li = el("li", {}, `Text you styled yourself, on its fill: ${m[2]} to 1. `);
            if (ctx.pick) {
              const show = el("button", { type: "button", class: "tune-link" }, "Show it");
              show.addEventListener("click", () => ctx.pick?.(address));
              li.append(show);
            }
            ul.append(li);
          } else {
            ul.append(el("li", {}, i.message.replace(/^\w+ theme: /, "")));
          }
        }
        warnBox.append(ul);
        if (fixOpen && !failing.has(fixOpen)) fixOpen = null;
        for (const [role, bgs] of failing) {
          const b = el("button", { type: "button", class: "pv-btn tune-fix", "aria-expanded": String(fixOpen === role) }, `Fix ${ROLE_LABELS[role].toLowerCase()}`);
          b.addEventListener("click", () => {
            fixOpen = fixOpen === role ? null : role;
            refresh();
          });
          warnBox.append(b);
        }
        if (fixOpen) {
          const role = fixOpen;
          const box = el("div", { class: "tune-choices", role: "group", "aria-label": `Ways to fix ${ROLE_LABELS[role].toLowerCase()}` });
          box.append(el("p", { class: "tune-note" }, "Pick one, or keep your colors as they are."));
          for (const c of fixChoices(role, roles, set, failing.get(role)!)) {
            const pick = el("button", { type: "button", class: "tune-choice" });
            const sample = el("span", { class: "tune-sample", "aria-hidden": "true" }, "Aa");
            sample.style.color = c.fg;
            sample.style.background = c.bg;
            pick.append(sample, el("span", {}, c.label));
            pick.addEventListener("click", () => {
              fixOpen = null;
              ctx.change((s) => {
                s.tokens.themes[theme]![c.role] = c.color;
              }, true);
            });
            box.append(pick);
          }
          const keep = el("button", { type: "button", class: "pv-btn" }, "Keep my colors");
          keep.addEventListener("click", () => {
            fixOpen = null;
            refresh();
          });
          box.append(keep);
          warnBox.append(box);
        }
      }
    }
    // Jcink's copyright notice must stay readable in every theme. A hard check, unlike the
    // advice above (CLAUDE.md section 14). A photo is only flagged for review, so not shown here.
    if (warnBox) {
      const cr = checkCopyrightColors(spec).filter((i) => i.severity === "hard");
      if (cr.length) {
        const box = el("div", { class: "tune-copyright", role: "status" });
        box.append(el("p", { class: "tune-warn-head" }, "Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));
        const ul = el("ul");
        for (const i of cr) ul.append(el("li", {}, i.message.replace("Jcink's copyright ", "")));
        box.append(ul);
        warnBox.prepend(box);
      }
    }
    if (floorBox) {
      const f = checkFontFloor(spec);
      floorBox.textContent = f.length ? "The smallest text would fall under 12px. Raise the text size or lower the step between sizes." : "";
      floorBox.hidden = !f.length;
    }
  }

  // ---------- Blocks that areas share ----------

  // One layout section: its part, then that part's options. A paid change after purchase.
  let lastNav: { part: string; modifiers: Record<string, string | number | boolean> } | undefined;
  function layoutBlock(parent: HTMLElement, section: LayoutSection): void {
    const spec = ctx.spec();
    const pick = spec.parts[section];
    // "No navigation bar" shows as a checkbox, not as one more style in the list
    // (Tracey, 2026-12-05). Unticking it brings back the last bar the buyer had.
    const NONE_NAV = "navigation.none";
    const box = el("div", { class: "tune-part" });
    if (section === "navigation" && ctx.parts.some((p) => p.id === NONE_NAV)) {
      const off = pick.part === NONE_NAV;
      const l = el("label", { class: "tune-check" });
      l.append(
        checkbox(off, (v) =>
          ctx.change((s) => {
            if (v) {
              lastNav = s.parts.navigation;
              const pb = s.parts.navigation.modifiers.phonebar;
              s.parts.navigation = { part: NONE_NAV, modifiers: pb === undefined ? {} : { phonebar: pb } };
            } else {
              s.parts.navigation = lastNav ?? { part: "navigation.foundation", modifiers: {} };
            }
          }, true),
        ),
        document.createTextNode("No navigation bar (keeps a small line of account links)"),
      );
      box.append(l);
    }
    const choices = ctx.parts.filter((p) => p.section === section && p.id !== NONE_NAV);
    if (pick.part !== NONE_NAV) {
      row(
        box,
        SECTION_LABELS[section],
        select(
          choices.map((p) => ({ value: p.id, label: p.name })),
          pick.part,
          // Options the new part shares with the old one (like the phone bottom bar) carry over.
          (v) =>
            ctx.change((s) => {
              const next = ctx.parts.find((p) => p.id === v)?.modifiers ?? {};
              const kept = Object.fromEntries(Object.entries(s.parts[section].modifiers).filter(([k, val]) => next[k]?.values.includes(val as string | boolean)));
              // A spot's arrangement carries over when the new part has that spot and the result
              // keeps every rule (src/spec/arrangement.ts). Otherwise the new part starts fresh.
              const old = s.parts[section].part;
              s.parts[section] = { part: v, modifiers: kept };
              const boxes = s.layout?.boxes ?? {};
              const head = `slot:${old}/`;
              const nextSlots = ctx.lib.parts[v]?.slots ?? {};
              const carried: string[] = [];
              for (const k of Object.keys(boxes)) {
                const slot = k.startsWith(head) ? k.slice(head.length) : null;
                if (slot === null || !(slot in nextSlots)) continue;
                boxes[slotKey(v, slot)] = boxes[k]!;
                carried.push(slotKey(v, slot));
              }
              dropUnpicked(s);
              fitPage(s, ctx.lib);
              if (carried.length && checkLayout(s, ctx.lib).length) for (const k of carried) delete s.layout?.boxes[k];
              if (s.layout && layoutEmpty(s.layout)) delete s.layout;
            }, true),
        ),
      );
    }
    const info = ctx.parts.find((p) => p.id === pick.part);
    for (const [key, mod] of Object.entries(info?.modifiers ?? {})) {
      const current = pick.modifiers[key] ?? mod.default;
      row(
        box,
        mod.label,
        select(
          mod.values.map((v) => ({ value: String(v), label: VALUE_LABELS[String(v)] ?? words(v) })),
          String(current),
          (v) =>
            ctx.change((s) => {
              const typed = mod.values.find((x) => String(x) === v)!;
              s.parts[section].modifiers[key] = typed;
            }),
        ),
      ).classList.add("tune-sub");
    }
    for (const [name, slot] of Object.entries(info?.slots ?? {})) slotEditor(box, section, name, slot);
    parent.append(box);
  }

  // A spot's arrangement card (src/editor/panel/arrangement.ts). focus: the piece the buyer
  // picked in the preview. Every change is one Edit through ctx.dispatch.
  function slotEditor(parent: HTMLElement, section: LayoutSection, name: string, slot: NonNullable<PartEntry["slots"]>[string], focus?: string): void {
    const ref = focus !== undefined ? { section, slot: name, id: focus } : { section, slot: name };
    arrangementCard(parent, ref, { spec: ctx.spec, dispatch: (e) => ctx.dispatch(e) }, withBuyerBoxes(ctx.spec(), ctx.lib), {
      label: slot.label,
      ...(slot.facts ? { facts: slot.facts } : {}),
      shade,
      shaded,
    });
  }

  // A shade behind words over a picture: a panel-colored box with a little room (plan 5.7).
  function shade(address: string): void {
    ctx.change((spec) => {
      const all = (spec.tokens.elements ??= {});
      all[address] = { ...all[address], fill: { color: "surface" }, padding: { l: 8, r: 8, t: 4, b: 4 }, corners: { all: 4 } };
    });
  }
  function shaded(address: string): boolean {
    return !!ctx.spec().tokens.elements?.[address]?.fill?.color;
  }

  // The skin's colors for the theme on screen, offered in every color picker for reuse.
  function skinColors(): { label: string; hex: string }[] {
    const roles = ctx.spec().tokens.themes[ctx.theme()];
    if (!roles) return [];
    return [...REQUIRED_ROLES, ...OPTIONAL_ROLES].flatMap((r) => (roles[r] ? [{ label: ROLE_LABELS[r], hex: roles[r]! }] : []));
  }



  // The light and dark switch: where it sits and what it shows (Tracey, 2026-12-05).
  function toggleControls(parent: HTMLElement): void {
    const t = ctx.spec().tokens.toggle ?? { spot: "corner" as const, look: "icon" as const };
    const edit = (fn: (x: NonNullable<ThemeSpec["tokens"]["toggle"]>) => void, rebuild = false) =>
      ctx.change((s) => fn((s.tokens.toggle ??= { spot: "corner", look: "icon" })), rebuild);
    row(
      parent,
      "Toggle sits",
      select(
        [
          { value: "corner", label: "Floating in the corner" },
          { value: "nav", label: "In the navigation" },
          { value: "header", label: "In the header" },
          { value: "footer", label: "At the bottom of the page" },
        ],
        t.spot,
        (v) => edit((x) => (x.spot = v as typeof x.spot)),
      ),
    ).classList.add("tune-sub");
    row(
      parent,
      "Toggle shows",
      select(
        [
          { value: "icon", label: "Moon and sun" },
          { value: "words", label: "Words (Dark, Light)" },
          { value: "both", label: "Moon and sun with words" },
          { value: "switch", label: "A simple switch" },
          { value: "custom", label: "My own emoji, word or image" },
        ],
        t.look,
        (v) => edit((x) => (x.look = v as typeof x.look), true),
      ),
    ).classList.add("tune-sub");
    if (t.look === "custom") {
      const tip = "An emoji, a word up to 12 letters, or an image address that starts with https://";
      const note = el("p", { class: "tune-note" }, tip);
      for (const [name, label] of [["light", "Shown in light theme"], ["dark", "Shown in dark theme"]] as const) {
        const input = el("input", { type: "text", maxlength: "300", spellcheck: "false", placeholder: name === "light" ? "🌙" : "☀️" });
        input.value = t.custom?.[name] ?? "";
        input.addEventListener("change", () => {
          const v = input.value.trim();
          if (v && !isToggleFace(v)) {
            note.textContent = "That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";
            return;
          }
          note.textContent = tip;
          edit((x) => {
            x.custom ??= {};
            if (v) x.custom[name] = v;
            else delete x.custom[name];
          });
        });
        row(parent, label, input).classList.add("tune-sub");
      }
      parent.append(note);
    }
    parent.append(el("p", { class: "tune-note" }, "When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."));
  }

  function layoutGroup(parent: HTMLElement, sections: LayoutSection[]): void {
    if (phone.matches) return;
    const g = group(parent, "Layout", "A layout change after purchase carries a small fee. Everything else here is free to change.");
    for (const sec of sections) layoutBlock(g, sec);
  }

  // A font of its own for single spots. "Keep the skin's font" leaves the skin's choice.
  function spotFontsGroup(parent: HTMLElement, spots: FontSpot[], also?: string): void {
    const ty = ctx.spec().tokens.typography;
    const g = group(parent, "Fonts", "Give these spots a font of their own. The skin's main fonts are under Whole skin.", also);
    for (const spot of spots) {
      row(
        g,
        FONT_SPOTS[spot],
        fontSelect(ty.spotFonts?.[spot], "Keep the skin's font", (v) =>
          ctx.change((s) => {
            const t = s.tokens.typography;
            const all = { ...(t.spotFonts ?? {}) };
            if (v) all[spot] = v;
            else delete all[spot];
            if (Object.keys(all).length) t.spotFonts = all;
            else delete t.spotFonts;
          }),
        ),
      );
    }
  }

  // Four corner sliders per kind of box. Each corner starts at the skin's own roundness.
  function cornersGroup(parent: HTMLElement, kinds: BoxKind[]): void {
    const sh = ctx.spec().tokens.shape;
    const g = group(parent, "Corners", "Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");
    for (const kind of kinds) {
      g.append(el("p", { class: "tune-sub-head" }, BOX_KINDS[kind]));
      const own = sh.corners?.[kind] ?? {};
      const back = el("button", { type: "button", class: "pv-btn tune-fix" }, "Use the skin's corners");
      for (const corner of CORNERS) {
        const r = row(
          g,
          CORNER_LABELS[corner],
          slider(0, CORNER_MAX_PX, 1, own[corner] ?? sh.radiusPx, (v) => `${v}px`, (v) =>
            ctx.change((s) => {
              const all = (s.tokens.shape.corners ??= {});
              (all[kind] ??= {})[corner] = v;
            }),
          ),
        );
        r.classList.add("tune-corner");
        if (own[corner] === undefined) r.classList.add("tune-unset");
        r.querySelector(".tune-slider")!.addEventListener("input", () => {
          r.classList.remove("tune-unset");
          back.disabled = false;
        });
      }
      back.disabled = !sh.corners?.[kind];
      back.addEventListener("click", () =>
        ctx.change((s) => {
          const all = s.tokens.shape.corners;
          if (!all) return;
          delete all[kind];
          if (!Object.keys(all).length) delete s.tokens.shape.corners;
        }, true),
      );
      g.append(back);
    }
  }

  // Member pictures in one spot. Each choice starts at the layout's own look.
  function picturesGroup(parent: HTMLElement, spot: AvatarSpot, also?: string): void {
    const spec = ctx.spec();
    const g = group(parent, spot === "small" ? "Small pictures" : AVATAR_SPOTS[spot], "Anything left on \"The layout's own\" keeps the layout's look. Size stays with the layout.", also);
    const av = spec.tokens.avatars?.[spot] ?? {};
    const setAv = <K extends keyof typeof av>(key: K, v: string) =>
      ctx.change((s) => {
        const all = (s.tokens.avatars ??= {});
        const mine = (all[spot] ??= {});
        if (v) (mine as Record<string, string>)[key] = v;
        else delete mine[key];
        if (!Object.keys(mine).length) delete all[spot];
        if (!Object.keys(all).length) delete s.tokens.avatars;
      }, true);
    const ownOr = (o: Record<string, string>) => [{ value: "", label: "The layout's own" }, ...Object.entries(o).map(([value, label]) => ({ value, label }))];
    row(g, "Shape", select(ownOr(AVATAR_SHAPES), av.shape ?? "", (v) => setAv("shape", v)));
    row(g, "Frame", select(ownOr(AVATAR_FRAMES), av.frame ?? "", (v) => setAv("frame", v)));
    row(g, "Frame color", select(ownOr(AVATAR_FRAME_COLORS), av.frameColor ?? "", (v) => setAv("frameColor", v)));
    row(g, "Keep in view", select(ownOr(AVATAR_FOCUS), av.focus ?? "", (v) => setAv("focus", v)));
    const back = el("button", { type: "button", class: "pv-btn tune-fix" }, "Use the layout's own look here");
    back.disabled = !spec.tokens.avatars?.[spot];
    back.addEventListener("click", () =>
      ctx.change((s) => {
        if (!s.tokens.avatars) return;
        delete s.tokens.avatars[spot];
        if (!Object.keys(s.tokens.avatars).length) delete s.tokens.avatars;
      }, true),
    );
    g.append(back);
  }

  // The large back behind a framed portrait or the header (tokens.covers), apart from the
  // framed picture itself. Starts at the layout's own look.
  function coverGroup(parent: HTMLElement, spot: CoverSpot): void {
    const spec = ctx.spec();
    const where = COVER_PARTS[spot];
    if (!where.parts.includes(spec.parts[where.section].part)) return;
    const g = group(parent, COVER_LABELS[spot], spot === "header" ? "What fills the header's box. A header photo still sits on top." : "The big picture behind the framed portrait. The framed portrait stays as it is.");
    const c = spec.tokens.covers?.[spot];
    const roles = spec.tokens.themes[spec.tokens.themes.light ? "light" : "dark"]!;
    const fills = spot === "header" ? HEADER_COVER_FILLS : [...COVER_FILLS];
    const edit = (fn: (x: NonNullable<typeof c>) => void, rebuild = false) => ctx.change((s) => fn(s.tokens.covers![spot]!), rebuild);
    row(
      g,
      "Fill",
      select(
        [{ value: "", label: "The layout's own" }, ...fills.map((f) => ({ value: f, label: COVER_FILL_LABELS[f] }))],
        c?.fill ?? "",
        (v) =>
          ctx.change((s) => {
            const all = (s.tokens.covers ??= {});
            if (!v) delete all[spot];
            else {
              const now = all[spot] ?? { fill: v as CoverFill };
              now.fill = v as CoverFill;
              if (v === "color") now.color ??= roles.accent;
              if (v === "gradient") now.gradient ??= { from: roles.accent, to: roles.background, angle: 180, shape: "linear", stops: [{ color: roles.accent, at: 0 }, { color: roles.background, at: 100 }] };
              all[spot] = now;
            }
            if (!Object.keys(all).length) delete s.tokens.covers;
          }, true),
      ),
    );
    if (!c) return;
    if (c.fill === "image") {
      const box = el("input", { type: "text", inputmode: "url", placeholder: "https://", spellcheck: "false" });
      box.value = c.image ?? "";
      const tip = "Upload it to your board's File Manager, then paste its address.";
      const note = el("p", { class: "tune-note" }, tip);
      box.addEventListener("change", () => {
        const v = box.value.trim();
        if (v && !/^https:\/\/[^\s"'<>()]+$/.test(v)) return void (note.textContent = "That address won't work. It must start with https:// and have no spaces, quotes or brackets.");
        note.textContent = tip;
        edit((x) => {
          if (v) x.image = v;
          else delete x.image;
        }, true);
      });
      row(g, "Picture address", box);
      g.append(note);
    }
    if (c.fill === "field") {
      g.append(el("p", { class: "tune-note" }, "Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait."));
    }
    if (c.fill === "group") {
      g.append(el("p", { class: "tune-note" }, "Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color."));
    }
    if (c.fill === "color") row(g, "Color", colorPicker({ label: "Cover color", value: c.color ?? roles.accent, palette: skinColors, onInput: (v) => edit((x) => (x.color = v)) }));
    if (c.fill === "gradient" && c.gradient) gradientEditor(g, c.gradient, (fn, rebuild) => edit((x) => fn(x.gradient!), rebuild), skinColors);
    if (c.fill === "blur" || c.fill === "field" || c.fill === "image") {
      const now = c.blur ?? (c.fill === "image" ? 0 : 24);
      row(g, "Blur", slider(0, 40, 1, now, (v) => (v ? `${v}px` : "Sharp"), (v) => edit((x) => (x.blur = v))));
    }
  }

  // Ornament spots that belong to one area: dividers and card corners. The ornament style
  // itself is under Whole skin.
  type PlaceSpot = "header" | "headings" | "posts" | "marks";
  const PLACE_LABELS: Record<PlaceSpot, string> = {
    header: "Under the header",
    headings: "Under headings",
    posts: "Between posts",
    marks: "Marks before headings",
  };
  function ornamentGroup(parent: HTMLElement, spots: PlaceSpot[], cards: (typeof CORNER_CARDS)[number][], title = "Ornaments"): void {
    const o = ctx.spec().tokens.ornament;
    const g = group(parent, title, "");
    if (o.family === "none") {
      g.append(el("p", { class: "tune-note" }, "Pick an ornament style under Whole skin first."));
      return;
    }
    const places = o.places ?? ornamentPlaces(o);
    const setPlace = (edit: (p: NonNullable<typeof o.places>) => void) =>
      ctx.change((s) => {
        const p = structuredClone(s.tokens.ornament.places ?? ornamentPlaces(s.tokens.ornament));
        edit(p);
        s.tokens.ornament.places = p;
      });
    const check = (label: string, on: boolean, edit: (v: boolean) => void) => {
      const l = el("label", { class: "tune-check" });
      l.append(checkbox(on, edit), document.createTextNode(label));
      g.append(l);
    };
    for (const sp of spots) check(PLACE_LABELS[sp], places[sp], (v) => setPlace((p) => (p[sp] = v)));
    for (const card of cards) {
      check(`Corners on ${CARD_LABELS[card].toLowerCase()}`, places.corners.includes(card), (v) =>
        setPlace((p) => {
          p.corners = v ? [...new Set([...p.corners, card])] : p.corners.filter((c) => c !== card);
        }),
      );
    }
  }

  // ---------- Areas ----------

  function wholeSkin(parent: HTMLElement): void {
    const spec = ctx.spec();
    const theme = ctx.theme();
    // Natural order (2026-12-07): name, then themes and colors, background, fonts, shape,
    // ornaments, then buttons and fields.
    const board = group(parent, "Board name", "Your own words.");
    const name = el("input", { type: "text", maxlength: "80" });
    name.value = spec.board.name;
    name.addEventListener("input", () => ctx.change((s) => (s.board.name = name.value.trim() || "Your Board")));
    row(board, "Name", name);
    const tag = el("input", { type: "text", maxlength: "160" });
    tag.value = spec.board.tagline;
    tag.addEventListener("input", () => ctx.change((s) => (s.board.tagline = tag.value.trim())));
    row(board, "Tagline", tag);

    // Themes: light, dark or both with a toggle, and which one a visitor sees first.
    // Adding a theme starts from the other theme's colors (deriveTheme). A theme taken out is
    // kept for this visit, so putting it back brings the buyer's own colors back.
    const th = group(parent, "Themes", "Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme.");
    const has = spec.tokens.themes;
    const which = has.light && has.dark ? "both" : has.light ? "light" : "dark";
    row(
      th,
      "This skin has",
      select(
        [
          { value: "both", label: "Light and dark, with a toggle" },
          { value: "light", label: "Light only" },
          { value: "dark", label: "Dark only" },
        ],
        which,
        (v) =>
          ctx.change((s) => {
            const t = s.tokens.themes;
            for (const name of ["light", "dark"] as const) {
              const other = name === "light" ? "dark" : "light";
              const keep = v === "both" || v === name;
              if (keep && !t[name]) t[name] = parkedThemes[name] ?? deriveTheme(t[other]!, name);
              if (!keep && t[name]) {
                parkedThemes[name] = t[name];
                delete t[name];
              }
            }
            if (!t[t.defaultTheme]) t.defaultTheme = t.light ? "light" : "dark";
          }, true),
      ),
    );
    if (which === "both") {
      row(
        th,
        "First theme",
        select(
          [
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
          ],
          has.defaultTheme,
          (v) => ctx.change((s) => (s.tokens.themes.defaultTheme = v as "light" | "dark")),
        ),
      );
      toggleControls(th);
    }
    th.append(el("p", { class: "tune-note" }, "A new theme starts from your other theme's colors, flipped. Tune it under Colors."));

    // Extra themes (part 11): up to EXTRA_THEMES_MAX more, each named by the buyer and built
    // on light or dark. The switch steps through them all. View this theme puts one on screen,
    // and Colors then edits it.
    const extras = spec.tokens.themes.extra ?? [];
    const onScreen = ctx.extra?.() ?? null;
    const xg = group(parent, "Extra themes", `Up to ${EXTRA_THEMES_MAX} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);
    extras.forEach((x, i) => {
      const nameBox = el("input", { type: "text", maxlength: String(EXTRA_THEME_NAME_MAX), "aria-label": `Name of extra theme ${i + 1}` });
      nameBox.value = x.name;
      // Saved when the buyer leaves the box, so the panel's titles follow the new name.
      nameBox.addEventListener("change", () => {
        const v = nameBox.value.replace(/[<>]/g, "").trim();
        if (v && v !== x.name) ctx.change((s) => (s.tokens.themes.extra![i]!.name = v), true);
      });
      row(xg, `Theme ${i + 1} name`, nameBox);
      row(
        xg,
        "Built on",
        select(
          [
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
          ],
          x.base,
          (v) => ctx.change((s) => (s.tokens.themes.extra![i]!.base = v as "light" | "dark"), true),
        ),
      );
      const tools = el("div", { class: "tune-row tune-add" });
      const show = el("button", { type: "button", class: "pv-btn" }, onScreen === i + 1 ? "On screen" : "View this theme");
      show.setAttribute("aria-pressed", String(onScreen === i + 1));
      show.addEventListener("click", () => ctx.viewExtra?.(onScreen === i + 1 ? null : i + 1));
      const remove = el("button", { type: "button", class: "pv-btn" }, "Remove");
      remove.addEventListener("click", () => {
        if (onScreen) ctx.viewExtra?.(null);
        ctx.change((s) => {
          s.tokens.themes.extra!.splice(i, 1);
          if (!s.tokens.themes.extra!.length) delete s.tokens.themes.extra;
        }, true);
      });
      tools.append(show, remove);
      xg.append(tools);
    });
    if (extras.length < EXTRA_THEMES_MAX) {
      const add = el("button", { type: "button", class: "pv-btn" }, "Add a theme");
      add.addEventListener("click", () => {
        const n = extras.length + 1;
        ctx.change((s) => {
          const t = s.tokens.themes;
          const base = t[theme] ? theme : t.defaultTheme;
          (t.extra ??= []).push({ name: `Theme ${n + 2}`, base, colors: JSON.parse(JSON.stringify(t[base]!)) });
        }, true);
        ctx.viewExtra?.(n);
      });
      const r = el("div", { class: "tune-row tune-add" });
      r.append(add);
      xg.append(r);
    }

    // A one-theme skin with extras still has a switch, so its settings show here.
    if (which !== "both" && extras.length) toggleControls(xg);

    // Colors for the theme being viewed: light, dark, or an extra theme on screen.
    const xOn = onScreen ? extras[onScreen - 1] : undefined;
    const colorsOf = (s: ThemeSpec) => (xOn ? s.tokens.themes.extra![onScreen! - 1]!.colors : s.tokens.themes[theme]!);
    const colors = group(parent, `Colors (${xOn ? xOn.name : theme} theme)`, "Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme.");
    const set = colorsOf(spec);
    const grid = el("div", { class: "tune-colors" });
    for (const role of [...REQUIRED_ROLES, ...OPTIONAL_ROLES.filter((r) => set[r])]) {
      const partner = PARTNER[role];
      const c = colorPicker({
        label: ROLE_LABELS[role],
        value: set[role]!,
        onInput: (v) => ctx.change((s) => (colorsOf(s)[role] = v)),
        onOpen: () => ctx.showColor?.(colorsOf(ctx.spec())[role]!, ROLE_USE[role] ?? "fill"),
        palette: skinColors,
        against: () => {
          const hex = partner && colorsOf(ctx.spec())[partner];
          return hex ? { label: ROLE_LABELS[partner!].toLowerCase(), hex } : undefined;
        },
      });
      row(grid, ROLE_LABELS[role], c);
    }
    colors.append(grid);
    warnBox = el("div", { class: "tune-warnings", "aria-live": "polite" });
    colors.append(warnBox);

    // Member group colors: names in a group show in its color. Group numbers come from the
    // buyer's Admin CP. Jcink's own groups 1 to 5 carry their usual names as a hint.
    const JCINK_GROUPS: Record<string, string> = { "1": "Validating", "2": "Guests", "3": "Members", "4": "Admin", "5": "Banned" };
    // Groups the buyer listed on the brief page, by number, with their names.
    const briefGroups: Record<string, string> = {};
    try {
      const raw = JSON.parse(localStorage.getItem("musewith-brief") ?? "{}") as { board?: { groups?: { id?: unknown; name?: unknown }[] } };
      for (const g of raw.board?.groups ?? []) {
        if (Number.isInteger(g.id) && (g.id as number) > 0 && (g.id as number) < 1000) briefGroups[String(g.id)] = typeof g.name === "string" ? g.name.slice(0, 40) : "";
      }
    } catch {}
    const gc = group(parent, `Member group colors (${theme} theme)`, "Names of members in a group show in its color. Use the group numbers from your Admin CP.");
    for (const [id, value] of Object.entries(spec.tokens.groupColors).sort((a, b) => Number(a[0]) - Number(b[0]))) {
      const c = colorPicker({
        label: `Group ${id}`,
        value: typeof value === "string" ? value : value[theme],
        onInput: (v) =>
          ctx.change((s) => {
            const old = s.tokens.groupColors[id]!;
            const both = typeof old === "string" ? { light: old, dark: old } : { ...old };
            both[theme] = v;
            s.tokens.groupColors[id] = both;
          }),
        onOpen: () => {
          const now = ctx.spec().tokens.groupColors[id];
          if (now) ctx.showColor?.(typeof now === "string" ? now : now[theme], "text");
        },
        palette: skinColors,
        // Names in the group sit on panels.
        against: () => ({ label: "panels", hex: ctx.spec().tokens.themes[theme]!.surface }),
      });
      const known = briefGroups[id] || JCINK_GROUPS[id];
      const r = row(gc, known ? `Group ${id} (${known})` : `Group ${id}`, c);
      const drop = el("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Remove group ${id}` }, "Remove");
      drop.addEventListener("click", () => ctx.change((s) => delete s.tokens.groupColors[id], true));
      r.classList.add("tune-gc");
      r.append(drop);
    }
    const addRow = el("div", { class: "tune-row tune-add" });
    const num = el("input", { type: "number", min: "1", max: "999", step: "1", placeholder: "Group number", "aria-label": "Group number" });
    const add = el("button", { type: "button", class: "pv-btn" }, "Add a group");
    add.addEventListener("click", () => {
      const id = String(Math.trunc(Number(num.value)));
      if (!/^[1-9]\d{0,2}$/.test(id) || id in spec.tokens.groupColors) return;
      const base = spec.tokens.themes[theme]!.link;
      ctx.change((s) => (s.tokens.groupColors[id] = base), true);
    });
    addRow.append(num, add);
    gc.append(addRow);
    // One tap adds each group from the brief that has no color yet.
    const fromBrief = Object.keys(briefGroups).filter((id) => !(id in spec.tokens.groupColors));
    if (fromBrief.length) {
      const quick = el("div", { class: "tune-row tune-add" });
      quick.append(el("span", { class: "tune-note" }, "From your brief:"));
      for (const id of fromBrief) {
        const b = el("button", { type: "button", class: "pv-btn" }, briefGroups[id] ? `Add ${briefGroups[id]} (${id})` : `Add group ${id}`);
        b.addEventListener("click", () => ctx.change((s) => (s.tokens.groupColors[id] = spec.tokens.themes[theme]!.link), true));
        quick.append(b);
      }
      gc.append(quick);
    }

    // Background photo and panels. All look settings, free to change after purchase.
    const bg = group(parent, "Background and panels", `What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${theme} theme.`);
    const kind = backdropKind(spec);
    row(
      bg,
      "Behind the page",
      select(
        [
          { value: "photo", label: "A photo" },
          { value: "gradient", label: "A gradient" },
          { value: "plain", label: "Plain color" },
        ],
        kind,
        (v) =>
          ctx.change((s) => {
            const b = (s.tokens.backdrop ??= { kind: "plain" });
            b.kind = v as "photo" | "gradient" | "plain";
            // A first gradient starts from the skin's own colors, per theme.
            if (v === "gradient" && !b.gradient) {
              const from = (n: "light" | "dark") => {
                const t = s.tokens.themes[n] ?? s.tokens.themes[n === "light" ? "dark" : "light"]!;
                return { from: t.background, to: t.surfaceAlt, angle: 180, shape: "linear" as const };
              };
              b.gradient = { light: from("light"), dark: from("dark") };
            }
          }, true),
      ),
    );
    if (kind === "photo" || (kind === "plain" && spec.tokens.backdrop?.kind !== "plain")) {
      const photo = el("input", { type: "text", inputmode: "url", placeholder: "https://", spellcheck: "false" });
      photo.value = spec.images.background?.startsWith("blob:") ? "" : (spec.images.background ?? "");
      const photoTip = "Upload it to your board's File Manager, then paste its address.";
      const photoNote = el("p", { class: "tune-note" }, photoTip);
      photo.addEventListener("change", () => {
        const v = photo.value.trim();
        if (v && !/^https:\/\/[^\s"'<>()]+$/.test(v)) {
          photoNote.textContent = "That address won't work. It must start with https:// and have no spaces, quotes or brackets.";
          return;
        }
        photoNote.textContent = photoTip;
        ctx.change((s) => {
          if (v) s.images.background = v;
          else delete s.images.background;
          if (s.tokens.backdrop) s.tokens.backdrop.kind = "photo";
        }, true);
      });
      row(bg, "Background photo", photo);
      bg.append(photoNote);
      // A picture from the buyer's device, shown in this preview only. It never leaves the
      // device. The real skin needs the photo on the board's File Manager.
      const file = el("input", { type: "file", accept: "image/png, image/jpeg, image/webp, image/gif", class: "tune-file" });
      file.addEventListener("change", () => {
        const f = file.files?.[0];
        if (!f) return;
        ctx.change((s) => {
          if (s.images.background?.startsWith("blob:")) URL.revokeObjectURL(s.images.background);
          s.images.background = URL.createObjectURL(f);
          if (s.tokens.backdrop) s.tokens.backdrop.kind = "photo";
        }, true);
      });
      const pick = el("label", { class: "pv-btn tune-file-btn" }, "Try a picture from this device");
      pick.append(file);
      const r = el("div", { class: "tune-row" });
      r.append(pick);
      bg.append(r);
      if (spec.images.background?.startsWith("blob:")) {
        bg.append(el("p", { class: "tune-note" }, "Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above."));
      }
      if (spec.images.background) {
        const dim = spec.tokens.backgroundDim[theme];
        row(bg, "Photo brightness", slider(0.1, 1.5, 0.05, dim.brightness, (v) => `${Math.round(v * 100)}%`, (v) => ctx.change((s) => (s.tokens.backgroundDim[theme].brightness = v))));
        row(bg, "Photo color", slider(0, 2, 0.05, dim.saturation, (v) => (v === 0 ? "Gray" : `${Math.round(v * 100)}%`), (v) => ctx.change((s) => (s.tokens.backgroundDim[theme].saturation = v))));
        // A color or gradient over the photo, so text reads on a busy picture.
        const ov = spec.tokens.backdrop?.overlay?.[theme];
        const roles = spec.tokens.themes[theme]!;
        row(
          bg,
          `Over the photo (${theme} theme)`,
          select(
            [
              { value: "none", label: "Nothing" },
              { value: "color", label: "A color" },
              { value: "gradient", label: "A gradient" },
            ],
            ov ? (ov.gradient ? "gradient" : "color") : "none",
            (v) =>
              ctx.change((s) => {
                const b = (s.tokens.backdrop ??= { kind: "photo" });
                const all = (b.overlay ??= {});
                if (v === "none") delete all[theme];
                else {
                  const now = all[theme] ?? { color: roles.background, strength: 0.4 };
                  if (v === "gradient") now.gradient ??= { from: roles.background, to: roles.text, angle: 180, shape: "linear", stops: [{ color: roles.background, at: 0 }, { color: roles.text, at: 100 }] };
                  else delete now.gradient;
                  all[theme] = now;
                }
                if (!Object.keys(all).length) delete b.overlay;
              }, true),
          ),
        );
        if (ov) {
          const editOv = (fn: (x: NonNullable<typeof ov>) => void, rebuild = false) => ctx.change((s) => fn(s.tokens.backdrop!.overlay![theme]!), rebuild);
          if (ov.gradient) gradientEditor(bg, ov.gradient, (fn, rebuild) => editOv((x) => fn(x.gradient!), rebuild), skinColors);
          else row(bg, "Overlay color", colorPicker({ label: "Overlay color", value: ov.color, palette: skinColors, onInput: (v) => editOv((x) => (x.color = v)) }));
          row(bg, "How strongly it covers the photo", slider(0, 1, 0.05, ov.strength, (v) => `${Math.round(v * 100)}%`, (v) => editOv((x) => (x.strength = v))));
        }
      }
    }
    if (kind === "gradient") {
      gradientEditor(bg, spec.tokens.backdrop!.gradient![theme], (fn, rebuild) => ctx.change((s) => fn(s.tokens.backdrop!.gradient![theme]), rebuild), skinColors);
    }
    const po = spec.tokens.panelOpacity[theme];
    row(bg, "Cards", slider(0, 1, 0.05, po.card, (v) => `${Math.round(v * 100)}% solid`, (v) => ctx.change((s) => (s.tokens.panelOpacity[theme].card = v))));
    row(bg, "Large panels", slider(0, 1, 0.05, po.panel, (v) => `${Math.round(v * 100)}% solid`, (v) => ctx.change((s) => (s.tokens.panelOpacity[theme].panel = v))));
    bg.append(el("p", { class: "tune-note" }, "Below 100% the background shows through. Readability tips under Colors update as you go."));

    // Main fonts and sizes. Single spots get their own font in each area.
    const ty = spec.tokens.typography;
    const fonts = group(parent, "Fonts and sizes", "Each area can also give single spots a font of their own.");
    row(fonts, "Headings", fontSelect(ty.headingFont, false, (v) => ctx.change((s) => (s.tokens.typography.headingFont = v))));
    row(fonts, "Body text", fontSelect(ty.bodyFont, false, (v) => ctx.change((s) => (s.tokens.typography.bodyFont = v))));
    row(
      fonts,
      "Labels and buttons",
      fontSelect(ty.labelFont, true, (v) =>
        ctx.change((s) => {
          if (v) s.tokens.typography.labelFont = v;
          else delete s.tokens.typography.labelFont;
        }),
      ),
    );
    row(fonts, "Text size", slider(13, 20, 0.5, ty.baseSizePx, (v) => `${v}px`, (v) => ctx.change((s) => (s.tokens.typography.baseSizePx = v))));
    row(fonts, "Step between sizes", slider(1.1, 1.4, 0.01, ty.scaleRatio, (v) => v.toFixed(2), (v) => ctx.change((s) => (s.tokens.typography.scaleRatio = v))));
    row(
      fonts,
      "Text size button",
      checkbox(spec.tokens.extras.fontSizeToggle, (v) => ctx.change((s) => (s.tokens.extras.fontSizeToggle = v))),
    );
    fonts.append(el("p", { class: "tune-note" }, "Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser."));
    row(
      fonts,
      "Jcink copyright notice",
      select(
        COPYRIGHT_SIZES.map((v) => ({ value: v, label: COPYRIGHT_SIZE_LABELS[v] })),
        ty.copyrightSize ?? "jcink",
        (v) =>
          ctx.change((s) => {
            if (v === "jcink") delete s.tokens.typography.copyrightSize;
            else s.tokens.typography.copyrightSize = v as (typeof COPYRIGHT_SIZES)[number];
          }),
      ),
    );
    floorBox = el("p", { class: "tune-warn-head", role: "status" });
    fonts.append(floorBox);

    // Shape and spacing for the whole skin. Each area can reshape its own boxes' corners.
    const sh = spec.tokens.shape;
    const shape = group(parent, "Shape and spacing", "Each area can also shape the corners of its own boxes.");
    row(shape, "Corner roundness", slider(0, 32, 1, sh.radiusPx, (v) => `${v}px`, (v) => ctx.change((s) => (s.tokens.shape.radiusPx = v))));
    row(shape, "Border width", slider(0, 4, 0.5, sh.borderWidthPx, (v) => `${v}px`, (v) => ctx.change((s) => (s.tokens.shape.borderWidthPx = v))));
    row(
      shape,
      "Shadows",
      select(["none", "soft", "strong"].map((v) => ({ value: v, label: words(v) })), sh.shadow, (v) => ctx.change((s) => (s.tokens.shape.shadow = v as typeof sh.shadow))),
    );
    row(
      shape,
      "Spacing",
      select(
        [
          { value: "compact", label: "Compact" },
          { value: "cozy", label: "Cozy" },
          { value: "spacious", label: "Spacious" },
        ],
        sh.density,
        (v) => ctx.change((s) => (s.tokens.shape.density = v as typeof sh.density)),
      ),
    );
    row(
      shape,
      "Page width",
      select(
        PAGE_WIDTHS.map((v) => ({ value: v, label: PAGE_WIDTH_LABELS[v] })),
        sh.pageWidth ?? "boxed",
        (v) =>
          ctx.change((s) => {
            if (v === "boxed") delete s.tokens.shape.pageWidth;
            else s.tokens.shape.pageWidth = v as (typeof PAGE_WIDTHS)[number];
          }),
      ),
    );

    // Ornament style for the whole skin. Spots that sit on every page live here too. Each
    // area holds the spots that belong to it.
    const o = spec.tokens.ornament;
    const orn = group(parent, "Ornaments", "Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");
    row(
      orn,
      "Style",
      select(ORNAMENT_FAMILIES.map((f) => ({ value: f, label: f === "deco" ? "Art Deco" : words(f) })), o.family, (v) =>
        ctx.change((s) => {
          s.tokens.ornament.family = v;
          // A skin that started with no ornaments has amount 0. Picking a style shows dividers.
          if (v !== "none" && s.tokens.ornament.amount <= 0 && !s.tokens.ornament.places) s.tokens.ornament.amount = 0.3;
        }, true),
      ),
    );
    if (o.family !== "none") {
      row(orn, "Detail", slider(0, 1, 0.05, o.ornate ?? 0.5, (v) => (v < 0.34 ? "Plain" : v < 0.67 ? "Medium" : "Ornate"), (v) => ctx.change((s) => (s.tokens.ornament.ornate = v))));
      const another = el("button", { type: "button", class: "pv-btn" }, "Try another design");
      another.addEventListener("click", () => ctx.change((s) => (s.tokens.ornament.seed = (s.tokens.ornament.seed + 1 + Math.floor(Math.random() * 997)) % 100000)));
      const r = el("div", { class: "tune-row" });
      r.append(another);
      orn.append(r);
    }
    ornamentGroup(parent, ["headings", "marks"], [], "Ornaments on every heading");
    fieldsGroup(parent);
    buttonsGroup(parent);
  }

  // Which of the board's custom fields fills each spot the skin uses (buyer flow step 4).
  // The buyer confirms every pick. Matching by name is plain word matching, never AI.
  function fieldsGroup(parent: HTMLElement): void {
    const roles = Object.entries(ctx.fieldRoles?.() ?? {}).filter(([role]) => !role.startsWith("field_"));
    if (!roles.length) return;
    const spec = ctx.spec();
    const fields = briefFields();
    const box = group(parent, "Custom profile fields", "Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick.");
    const set = (role: string, id: number | null) =>
      ctx.change((s) => {
        if (id) s.fields[role] = id;
        else delete s.fields[role];
      }, true);
    if (fields.length) {
      const match = el("button", { type: "button", class: "pv-btn" }, "Match my fields by name");
      const note = el("p", { class: "tune-note", role: "status" });
      match.addEventListener("click", () => {
        const found = matchFields(Object.fromEntries(roles), fields);
        ctx.change((s) => {
          for (const [role] of roles) delete s.fields[role];
          Object.assign(s.fields, found);
        }, true);
        note.textContent = `Matched ${Object.keys(found).length} of ${roles.length} spots. Check each one below.`;
      });
      const r = el("div", { class: "tune-row" });
      r.append(match);
      box.append(r, note);
    } else {
      const p = el("p", { class: "tune-note" });
      const a = el("a", { href: "/skin-builder/brief/" }, "your brief");
      p.append("List your board's fields in ", a, " to pick them by name. Or type each field's number from your Admin CP.");
      box.append(p);
    }
    for (const [role, info] of roles) {
      const current = spec.fields[role];
      let control: HTMLElement;
      if (fields.length) {
        const options = [{ value: "", label: "Not on my board" }, ...fields.map((f) => ({ value: String(f.id), label: f.name ? `Field ${f.id}: ${f.name}` : `Field ${f.id}` }))];
        if (current && !fields.some((f) => f.id === current)) options.push({ value: String(current), label: `Field ${current}` });
        control = select(options, current ? String(current) : "", (v) => set(role, v ? Number(v) : null));
      } else {
        const n = el("input", { type: "number", min: "1", max: "999", step: "1", inputmode: "numeric", placeholder: "Not on my board" });
        n.value = current ? String(current) : "";
        n.addEventListener("change", () => {
          const v = Math.trunc(Number(n.value));
          set(role, n.value.trim() && v >= 1 && v <= 999 ? v : null);
        });
        control = n;
      }
      const r = row(box, shortLabel(info.label), control);
      if (info.label !== shortLabel(info.label)) r.title = info.label;
    }
    // The field sheet for this skin as it stands: what each field is for, and which to make.
    const sheet = el("button", { type: "button", class: "pv-btn" }, "Download field sheet");
    sheet.addEventListener("click", () => {
      const now = ctx.spec();
      const html = fieldSheetHtml(now.skinName, fieldSheetRows(ctx.fieldRoles?.() ?? {}, now.fields));
      const a = el("a", { href: URL.createObjectURL(new Blob([html], { type: "text/html" })), download: `${now.skinName.replace(/[^\w -]+/g, "").trim() || "skin"} field sheet.html` });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    const sr = el("div", { class: "tune-row" });
    sr.append(sheet);
    box.append(sr);
  }

  // Jcink's buttons: words, an emoji, or both, per button (Tracey, 2026-11-30). A look setting.
  // The emoji is the buyer's own: no suggestions, since the AI never picks them.
  function buttonsGroup(parent: HTMLElement): void {
    const set = ctx.spec().tokens.buttons ?? {};
    const box = group(parent, "Buttons", "Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers.");
    const edit = (id: ButtonId, fn: (b: ButtonSetting) => void, redraw = false) =>
      ctx.change((s) => {
        const all = (s.tokens.buttons ??= {});
        const b: ButtonSetting = all[id] ?? { show: "words" };
        fn(b);
        if (b.show === "words" && !b.words && !b.emoji) delete all[id];
        else all[id] = b;
        if (!Object.keys(all).length) delete s.tokens.buttons;
      }, redraw);
    for (const [size, title] of [["large", "Topic and forum buttons"], ["small", "Post buttons"]] as const) {
      box.append(el("p", { class: "tune-subhead" }, title));
      for (const id of BUTTON_IDS.filter((x) => BUTTONS[x].size === size)) {
        const b = set[id];
        const label = BUTTONS[id].label;
        row(
          box,
          label,
          select(
            (Object.keys(BUTTON_SHOWS) as ButtonShow[]).map((v) => ({ value: v, label: BUTTON_SHOWS[v] })),
            b?.show ?? "words",
            (v) => edit(id, (x) => (x.show = v as ButtonShow), true),
          ),
        );
        const show = b?.show ?? "words";
        if (show !== "emoji") {
          const w = el("input", { type: "text", maxlength: String(BUTTON_WORDS_MAX), placeholder: label });
          w.value = b?.words ?? "";
          w.addEventListener("change", () => {
            const v = w.value.trim().replace(/[<>]/g, "");
            w.value = v;
            edit(id, (x) => {
              if (v && v !== label) x.words = v;
              else delete x.words;
            });
          });
          row(box, "Words", w).classList.add("tune-sub");
        }
        if (show !== "words") {
          const note = el("p", { class: "tune-note" });
          const e = el("input", { type: "text", maxlength: "12", spellcheck: "false" });
          e.value = b?.emoji ?? "";
          e.addEventListener("change", () => {
            const v = e.value.trim();
            if (v && !isButtonEmoji(v)) {
              note.textContent = "That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";
              return;
            }
            note.textContent = v ? "" : "Add an emoji. Until then the button shows its words.";
            edit(id, (x) => {
              if (v) x.emoji = v;
              else delete x.emoji;
            });
          });
          if (!b?.emoji) note.textContent = "Add an emoji. Until then the button shows its words.";
          const r = row(box, "Emoji", e);
          r.classList.add("tune-sub");
          note.id = `${e.id}-note`;
          e.setAttribute("aria-describedby", note.id);
          r.after(note);
        }
      }
    }
  }

  // Menu icons (Tracey, 2026-12-08): an icon beside every menu and header link, or in place
  // of the words, on a tile or not. The new messages count sits on the icon.
  function menuIconsGroup(parent: HTMLElement): void {
    const m = ctx.spec().tokens.menuIcons;
    const box = group(parent, "Menu icons", "Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");
    row(
      box,
      "Menu links show",
      select([{ value: "", label: "Words only (the layout's own)" }, ...Object.entries(MENU_ICON_SHOWS).map(([value, label]) => ({ value, label }))], m?.show ?? "", (v) =>
        ctx.change((s) => {
          if (!v) delete s.tokens.menuIcons;
          else s.tokens.menuIcons = { ...(s.tokens.menuIcons ?? { tile: "none" }), show: v as keyof typeof MENU_ICON_SHOWS };
        }, true),
      ),
    );
    if (!m) return;
    row(box, "Tile", select(Object.entries(MENU_ICON_TILES).map(([value, label]) => ({ value, label })), m.tile, (v) => ctx.change((s) => (s.tokens.menuIcons!.tile = v as keyof typeof MENU_ICON_TILES))));
    const start = m.size ?? (m.show === "icons" ? 20 : 16);
    row(box, "Icon size", slider(MENU_ICON_SIZE[0], MENU_ICON_SIZE[1], 1, start, (v) => `${v} px`, (v) => ctx.change((s) => (s.tokens.menuIcons!.size = v))));
  }

  function headerArea(parent: HTMLElement): void {
    layoutGroup(parent, ["header", "navigation"]);
    spotFontsGroup(parent, ["board", "nav"]);
    menuIconsGroup(parent);
    cornersGroup(parent, ["header", "navigation"]);
    coverGroup(parent, "header");
    ornamentGroup(parent, ["header"], []);
  }

  function indexArea(parent: HTMLElement): void {
    const fi = ctx.spec().tokens.forumImages;
    layoutGroup(parent, ["index", "boardStats"]);
    spotFontsGroup(parent, ["category", "forum"], "forum titles on the Topic list too");
    const img = group(parent, "Forum images", "Admins paste an image into each forum's description.");
    row(
      img,
      "Style",
      select(
        [
          { value: "auto", label: "The layout's own style" },
          { value: "none", label: "None" },
          { value: "thumbnail", label: "Thumbnail" },
          { value: "banner", label: "Banner" },
          { value: "tile", label: "Tile" },
        ],
        fi.style,
        (v) => ctx.change((s) => (s.tokens.forumImages.style = v as typeof fi.style)),
      ),
    );
    row(
      img,
      "Shape",
      select(
        [
          { value: "auto", label: "Fit the style" },
          { value: "wide", label: "Wide" },
          { value: "landscape", label: "Landscape" },
          { value: "square", label: "Square" },
        ],
        fi.shape,
        (v) => ctx.change((s) => (s.tokens.forumImages.shape = v as typeof fi.shape)),
      ),
    );
    // A forum row with a placement grid places its image as a piece, so this setting skips it.
    const gridRow = !!ctx.parts.find((x) => x.id === ctx.spec().parts.index.part)?.slots?.row?.grid;
    if (gridRow) img.append(el("p", { class: "tune-note" }, "This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index."));
    else row(
      img,
      "Where it sits",
      select(
        [
          { value: "auto", label: "The layout's own spot" },
          { value: "top", label: "Top" },
          { value: "left", label: "Left" },
          { value: "right", label: "Right" },
          { value: "alternate", label: "Left and right, taking turns" },
          { value: "center", label: "Center, under the description" },
          { value: "bottom", label: "Bottom" },
          { value: "behind", label: "Behind the words" },
        ],
        fi.place ?? "auto",
        (v) => ctx.change((s) => (s.tokens.forumImages.place = v as NonNullable<typeof fi.place>)),
      ),
    );
    row(
      img,
      "Keep in view",
      select(["top", "center", "bottom"].map((v) => ({ value: v, label: words(v) })), fi.focus, (v) => ctx.change((s) => (s.tokens.forumImages.focus = v as typeof fi.focus))),
    );
    cornersGroup(parent, ["category", "forum", "stats"]);
    picturesGroup(parent, "small", "Header and menu, Topic list, Posts");
    ornamentGroup(parent, [], ["forums", "stats"]);
  }

  function topicsArea(parent: HTMLElement): void {
    layoutGroup(parent, ["topicList"]);
    spotFontsGroup(parent, ["topic"]);
    cornersGroup(parent, ["topic"]);
    ornamentGroup(parent, [], ["topics"]);
  }

  function postsArea(parent: HTMLElement): void {
    layoutGroup(parent, ["postRow"]);
    spotFontsGroup(parent, ["postname", "posttext"]);
    cornersGroup(parent, ["post", "miniprofile"]);
    picturesGroup(parent, "post");
    coverGroup(parent, "post");
    ornamentGroup(parent, ["posts"], ["posts"]);
  }

  function profileArea(parent: HTMLElement): void {
    layoutGroup(parent, ["profile"]);
    spotFontsGroup(parent, ["profilename"]);
    cornersGroup(parent, ["profile"]);
    picturesGroup(parent, "profile");
    coverGroup(parent, "profile");
    ornamentGroup(parent, [], ["profile"]);
  }

  function membersArea(parent: HTMLElement): void {
    layoutGroup(parent, ["memberList"]);
    spotFontsGroup(parent, ["membername"]);
    cornersGroup(parent, ["member"]);
    picturesGroup(parent, "member");
    ornamentGroup(parent, [], ["members"]);
  }

  const BUILD: Record<Area, (parent: HTMLElement) => void> = {
    skin: wholeSkin,
    header: headerArea,
    index: indexArea,
    topics: topicsArea,
    posts: postsArea,
    profile: profileArea,
    members: membersArea,
  };

  function redraw(): void {
    // Keep the panel and the page where they were (Tracey, 2026-12-06: picking a gradient, a
    // color or an ornament style jumped the panel back to the top). The panel holds its height
    // while it rebuilds, so the page never shrinks, then both scroll spots come back once the
    // controls have drawn.
    const panelTop = root.scrollTop;
    const pageTop = window.scrollY;
    root.style.minHeight = `${root.offsetHeight}px`;
    const restore = () => {
      root.scrollTop = panelTop;
      if (Math.abs(window.scrollY - pageTop) > 1) window.scrollTo(window.scrollX, pageTop);
    };
    requestAnimationFrame(() => {
      restore();
      requestAnimationFrame(() => {
        restore();
        root.style.minHeight = "";
      });
    });
    root.textContent = "";
    warnBox = null;
    floorBox = null;
    inspectRead = null;

    const head = el("div", { class: "tune-head" });
    head.append(el("h2", {}, "Fine-tune"));
    root.append(head);
    root.append(searchBox());
    const picked = ctx.picked?.();
    // A new pick opens the area of the part it belongs to, so that part's layout choices sit
    // right under its settings (usability pass, 2026-12-07). Only on a new pick, so the buyer
    // can still switch tabs while it stays picked.
    if (picked && picked.address !== autoArea) {
      autoArea = picked.address;
      const sec = (picked.piece ?? picked.address).split(/[.@/]/)[0] as LayoutSection;
      const to = SECTION_AREA[sec];
      if (to && to !== area) {
        area = to;
        openAreas.add(to);
      }
    }
    if (!picked) autoArea = "";
    if (picked) inspector(root, picked);
    if (phone.matches)
      root.append(el("p", { class: "tune-note tune-phone" }, "On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer."));

    if (wide.matches) {
      // Desktop: one area at a time, picked from tabs on one line. The tabs scroll with arrows
      // when the panel is narrow. Only the area on screen is built.
      const tabs = wa("wa-tab-group", { class: "tune-tabs", active: area, "aria-label": "Areas of the skin" });
      let panel = el("div");
      for (const [id, label] of Object.entries(AREAS) as [Area, string][]) {
        tabs.append(wa("wa-tab", { slot: "nav", panel: id }, label));
        const p = wa("wa-tab-panel", { name: id });
        if (id === area) {
          panel = el("div", { class: "tune-area", id: "tune-area", "data-area": id });
          p.append(panel);
        }
        tabs.append(p);
      }
      tabs.addEventListener("wa-tab-show", (e) => {
        const name = (e as CustomEvent<{ name: string }>).detail?.name as Area | undefined;
        if (!name || name === area || !(name in AREAS)) return;
        area = name;
        showAreaPage(name);
        // Redraw after the tab group finishes its own switch.
        setTimeout(() => {
          redraw();
          root.querySelector<HTMLElement>(`wa-tab[panel="${name}"]`)?.focus();
        });
      });
      root.append(tabs);
      BUILD[area](panel);
      seen.add(area);
    } else {
      // Phones: every area folds open on its own.
      for (const [id, label] of Object.entries(AREAS) as [Area, string][]) {
        const d = fold("tune-area-fold", label, openAreas.has(id), (o) => {
          if (o) {
            openAreas.add(id);
            showAreaPage(id);
          } else openAreas.delete(id);
        });
        d.setAttribute("appearance", "outlined");
        const inner = el("div", { class: "tune-area", "data-area": id });
        d.append(inner);
        root.append(d);
        const prev = area;
        area = id;
        BUILD[id](inner);
        seen.add(id);
        area = prev;
      }
    }

    refresh();
  }

  // ---------- Find a setting (Tracey, 2026-12-07: too much scrolling to find one) ----------
  // Every area is built once off screen to list its groups and rows, so a result can open the
  // right tab and group and scroll to the row. The list is made again when the box gets focus,
  // since some rows show only with some picks.
  type Found = { area: Area; group: string; label: string };
  let index: Found[] = [];
  let query = "";
  // Other words people use for the same setting.
  const ALSO: Record<string, string> = {
    colour: "color",
    radius: "corner",
    rounded: "corner",
    round: "corner",
    typeface: "font",
    bold: "weight",
    padding: "room",
    margin: "room",
    avatar: "picture",
    portrait: "picture",
    photo: "picture",
    nav: "menu",
    navigation: "menu",
    divider: "ornament",
    toggle: "switch",
  };
  // A row under a small heading ("Posts" above "Top left") is named with it.
  function rowName(r: HTMLElement): string {
    for (let x = r.previousElementSibling; x; x = x.previousElementSibling)
      if (x.classList.contains("tune-sub-head")) return `${x.textContent}: ${r.dataset.find}`.trim();
    return (r.dataset.find ?? "").trim();
  }
  function buildIndex(): void {
    const keep = { open: new Set(open), area, warnBox, floorBox };
    const out: Found[] = [];
    for (const id of Object.keys(AREAS) as Area[]) {
      const tmp = el("div");
      area = id;
      try {
        BUILD[id](tmp);
      } catch {
        continue;
      }
      for (const g of tmp.querySelectorAll<HTMLElement>("wa-details.tune-group")) {
        const title = g.getAttribute("summary") ?? "";
        out.push({ area: id, group: title, label: "" });
        for (const r of g.querySelectorAll<HTMLElement>(".tune-row[data-find]")) {
          const label = rowName(r);
          if (label && !out.some((x) => x.area === id && x.group === title && x.label === label)) out.push({ area: id, group: title, label });
        }
      }
    }
    open.clear();
    for (const k of keep.open) open.add(k);
    area = keep.area;
    warnBox = keep.warnBox;
    floorBox = keep.floorBox;
    index = out;
  }
  function matches(q: string): Found[] {
    const words = q
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ALSO[w] ?? w);
    if (!words.length) return [];
    const scored = index
      .map((f) => {
        const hay = `${f.label} ${f.group} ${AREAS[f.area]}`.toLowerCase();
        if (!words.every((w) => hay.includes(w))) return null;
        // Rows whose own words match come first, then whole groups, then the rest.
        const own = (f.label || f.group).toLowerCase();
        return { f, score: words.every((w) => own.includes(w)) ? (f.label ? 1 : 0) : 2 };
      })
      .filter((x): x is { f: Found; score: number } => !!x);
    scored.sort((a, b) => a.score - b.score);
    return scored.slice(0, 12).map((x) => x.f);
  }
  function goTo(f: Found): void {
    area = f.area;
    openAreas.add(f.area);
    open.add(`${f.area}:${f.group}`);
    query = "";
    showAreaPage(f.area);
    redraw();
    // After redraw puts the panel's old scroll spot back (two frames).
    setTimeout(() => {
      const g = [...root.querySelectorAll<HTMLElement>(`.tune-area[data-area="${f.area}"] wa-details.tune-group`)].find((d) => d.getAttribute("summary") === f.group);
      if (!g) return;
      (g as HTMLElement & { open: boolean }).open = true;
      const target = (f.label && [...g.querySelectorAll<HTMLElement>(".tune-row[data-find]")].find((r) => rowName(r) === f.label)) || g;
      target.scrollIntoView({ block: "center", behavior: document.body.classList.contains("pv-calm") ? "auto" : "smooth" });
      target.classList.add("tune-found");
      setTimeout(() => target.classList.remove("tune-found"), 2400);
      target.querySelector<HTMLElement>("input, select, wa-select, wa-slider, wa-switch, button")?.focus({ preventScroll: true });
    }, 80);
  }
  function searchBox(): HTMLElement {
    const wrap = el("div", { class: "tune-search", role: "search" });
    const input = el("input", { type: "search", placeholder: "Find a setting: font, corners, buttons…", "aria-label": "Find a setting", autocomplete: "off", "aria-controls": "tune-search-results" });
    input.value = query;
    const list = el("div", { class: "tune-search-results", id: "tune-search-results", role: "group", "aria-label": "Settings found" });
    const show = () => {
      list.textContent = "";
      if (!query.trim()) return;
      const found = matches(query);
      if (!found.length) {
        list.append(el("p", { class: "tune-note" }, "No setting by that name. Try another word, like color, font or corners."));
        return;
      }
      for (const f of found) {
        const b = el("button", { type: "button", class: "tune-search-hit" });
        b.append(el("span", { class: "tune-search-name" }, f.label || f.group), el("span", { class: "tune-search-where" }, f.label ? `${AREAS[f.area]} › ${f.group}` : AREAS[f.area]));
        b.addEventListener("click", () => goTo(f));
        b.addEventListener("keydown", (e) => {
          const all = [...list.querySelectorAll<HTMLElement>(".tune-search-hit")];
          const i = all.indexOf(b);
          if (e.key === "ArrowDown") (all[i + 1] ?? all[0])?.focus();
          else if (e.key === "ArrowUp") (i === 0 ? input : all[i - 1])?.focus();
          else if (e.key === "Escape") input.focus();
          else return;
          e.preventDefault();
        });
        list.append(b);
      }
    };
    // The list is made fresh after the box gets focus, without holding up the focus itself.
    input.addEventListener("focus", () => {
      index = [];
      setTimeout(() => {
        if (!index.length) buildIndex();
        show();
      });
    });
    input.addEventListener("input", () => {
      query = input.value;
      if (!index.length) buildIndex();
      show();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = matches(query)[0];
        if (first) goTo(first);
        e.preventDefault();
      } else if (e.key === "ArrowDown") {
        list.querySelector<HTMLElement>(".tune-search-hit")?.focus();
        e.preventDefault();
      } else if (e.key === "Escape" && query) {
        query = "";
        input.value = "";
        show();
        e.preventDefault();
      }
    });
    wrap.append(input, list);
    return wrap;
  }

  // Each area's controls change one sample page. Opening the area shows that page. Whole skin
  // and Header and menu show on every page, so the preview stays where it is.
  function showAreaPage(a: Area): void {
    const page = AREA_PAGE[a];
    if (page) ctx.showPage?.(page);
  }

  return { refresh, redraw };
}
