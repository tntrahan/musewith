// Fine-tune controls for the live preview (CLAUDE.md section 13, buyer flow step 6).
// Builds a panel of plain form controls from the library's own data: the parts list, the
// font list and the spec being edited. Every control can only produce a valid value, so the
// browser never needs the schema library. No AI calls: every change is the buyer's own.
//
// Layout picks (parts and their options) are layout changes. Everything else is a look
// change, free after purchase (CLAUDE.md section 8). The panel says which is which.

import type { ButtonSetting, ColorRoles, ElementMove, ElementStyle, Gradient, LayoutSection, PartPick, ThemeSpec } from "../spec/schema";

const WEIGHT_WORDS: Record<number, string> = { 300: "Light", 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold", 800: "Extra bold", 900: "Black" };
import { GRADIENT_STOPS_MAX, ELEMENT_COLORS, ELEMENT_CASES, ELEMENT_ALIGNS, ELEMENT_BORDERS, ELEMENT_SHADOWS, ELEMENT_TEXT_SHADOWS, ELEMENT_STROKE_MAX, MENU_ICON_SHOWS, MENU_ICON_TILES, MENU_ICON_SIZE, ELEMENT_EDGES, ELEMENT_EDGE_SIDES, ELEMENT_EDGE_SIZE, ELEMENT_TEXTURES, ELEMENT_SIDES, ELEMENT_SIZE, ELEMENT_RATIOS, ELEMENT_WIDTH, ELEMENT_FOCUS, ELEMENT_PAD_MAX, ELEMENT_BORDER_MAX, ELEMENT_RADIUS_MAX, COVER_FILL_LABELS, COVER_LABELS, COVER_PARTS, HEADER_COVER_FILLS, COVER_FILLS, type CoverSpot, type CoverFill, AVATAR_FOCUS, BLOCK_KINDS, AVATAR_FRAME_COLORS, AVATAR_FRAMES, AVATAR_SHAPES, AVATAR_SPOTS, BOX_KINDS, CORNER_LABELS, CORNER_MAX_PX, CORNERS, FONT_SPOTS, isSafeHref, isSafeLabel, isSafeText, TEXT_MAX, type CustomKind, isToggleFace, isButtonEmoji, ROW_ALIGNS, NUDGE_MAX, type RowAlign, CELL_X, CELL_Y, type CellAlign, GRID_COLS_MAX, GRID_ROWS_MAX, GRID_GAP_MAX, GRID_ROW_MIN_MAX, BUTTONS, BUTTON_IDS, BUTTON_SHOWS, BUTTON_WORDS_MAX, type ButtonId, type ButtonShow, CUSTOM_KINDS, FIELD_NUMBER_MAX, FACT_STYLES, LINK_STYLES, type FactStyle, type LinkStyle, type PieceSettings, LAYOUT_SECTIONS, type SlotEntry, type GridCell, type AvatarSpot, type BlockKind, type BoxKind, type FontSpot } from "../spec/sections";
import type { FieldInfo, ModifierInfo } from "../render/frame";
import { briefFields, matchFields, shortLabel } from "./fields";
import { fieldSheetHtml, fieldSheetRows } from "../render/fieldsheet";
import { ORNAMENT_FAMILIES, CORNER_CARDS, ornamentPlaces } from "../render/ornaments";
import { movePiece, moveToSlot as moveBetween, setSlotRows, slotRows, type LayoutRow } from "../render/blocks";
import { addToGrid, alignInGrid, dropHeld, gridInfoOf, gridState, gridView, moveInGrid, placeHeld, removeFromGrid, rescale, resizeInGrid, writeGrid, type GridInfo, type GridState } from "../render/grid";
import { backdropKind, gradientCss, gradientStops } from "../render/tokens";
import { checkContrast, checkFontFloor, elementColor, elementReading, MIN_BODY_CONTRAST, shownRoles, TEXT_PAIRS } from "../checks/tokens";
import { contrastRatio, nudgeToward } from "../color/color";
import { colorPicker } from "./picker";
import { deriveTheme } from "../color/derive";

export interface PartEntry {
  id: string;
  section: LayoutSection;
  name: string;
  modifiers?: Record<string, ModifierInfo>;
  movable?: Record<string, string>;
  // Page zones: the slots are zones, and pieces move between them.
  zones?: boolean;
  // Block editor slots: label, the pieces each allows (BLOCK_KINDS) and the part's own order.
  // facts: per kind of piece, the facts it offers settings for (which show, their words).
  slots?: Record<string, { label: string; kinds: string[]; default: string[]; facts?: Record<string, { role: string; label: string }[]>; grid?: GridInfo; from?: Record<string, string[]> }>;
}
export interface FontGroup {
  label: string;
  fonts: string[];
}
export interface TunerContext {
  parts: PartEntry[];
  fonts: FontGroup[];
  spec(): ThemeSpec;
  // The theme the buyer is looking at. Colors edit this theme.
  theme(): "light" | "dark";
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
  now: { size: number; weight: number; spacing: number; lineHeight: number; padX: number; padY: number; radius: number; opacity: number; color: string; background: string; width?: number; pic?: boolean };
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
const VALUE_LABELS: Record<string, string> = { above: "Above the header", below: "Under the header", tworows: "Two rows" };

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

export function buildTuner(root: HTMLElement, ctx: TunerContext): { refresh(): void; redraw(): void; customPiece(form: HTMLElement, kind: CustomKind, done: (e: SlotEntry) => void, cancel: () => void): void } {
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

  // ---------- Style things: one element's look (tokens.elements) and place (spec.moves) ----------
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
      const [sec, slotName, num] = p.piece.split(".") as [LayoutSection, string, string];
      const part = ctx.parts.find((x) => x.id === ctx.spec().parts[sec]?.part);
      const slot = part?.slots?.[slotName];
      if (slot) {
        const place = el("div", { class: "tune-inspect-place" });
        place.append(el("p", { class: "tune-inspect-sub" }, `Where it sits in ${slot.label.replace(/^The /, "the ")}`));
        slotEditor(place, sec, slotName, slot, part?.zones ? part.slots : undefined, Number(num));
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
    if (p.phone) panes.layout.append(el("p", { class: "tune-note" }, "Moving things needs a tablet or computer."));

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
    colorControl("Text color", now.color, p.now.color, (x, c) => (x.color = c));
    colorControl("Fill", now.gradient ? undefined : now.background, p.now.background, (x, c) => {
      x.background = c;
      delete x.gradient;
    });
    row(
      box,
      "Gradient fill",
      checkbox(!!now.gradient, (v) =>
        set((x) => {
          if (v) x.gradient = { from: roles.accent, to: roles.surface, angle: 135, shape: "linear", stops: [{ color: roles.accent, at: 0 }, { color: roles.surface, at: 100 }] };
          else delete x.gradient;
        }, true),
      ),
    );
    if (now.gradient) gradientEditor(box, now.gradient, (fn, rebuild) => set((x) => fn(x.gradient!), rebuild), skinColors);

    // Readability of this element's own text and fill, in the theme on screen. Advice, like
    // the skin's other colors: the buyer picks a fix or keeps their colors (CLAUDE.md section 14).
    // Each fix keeps the hue and moves lightness only. The other theme keeps its own color.
    const readBox = el("div", { class: "tune-warnings", "aria-live": "polite" });
    box.append(readBox);
    inspectRead = () => {
      readBox.textContent = "";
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
      const fill = !mine.gradient && mine.background ? elementColor(spec, mine.background, th) : null;
      if (fill) {
        const textIsDark = contrastRatio(r.fg, "#000000") < contrastRatio(r.fg, "#ffffff");
        const moved = nudgeToward(fill, [r.fg], textIsDark ? "#ffffff" : "#000000");
        if (moved) add(textIsDark ? "Lighter fill" : "Darker fill", r.fg, moved, (x) => (x.background = perTheme(mine.background, moved)));
      }
      if (choices.childElementCount) {
        readBox.append(el("p", { class: "tune-note" }, "Pick one, or keep your colors as they are."));
        readBox.append(choices);
      }
    };
    inspectRead();

    group("Words", !p.now.pic);
    panes.style.prepend(box);
    // The words toolbar (Tracey, 2026-12-07): a font menu in each font's own face, then B, I,
    // U, letter case, line up and size steppers in one strip. Each press sets one look setting.
    // Pressing a pressed button gives the layout's own back.
    box.append(wordsToolbar(now, p.now, set));
    const num = (label: string, key: "size" | "spacing" | "lineHeight" | "padX" | "padY" | "radius" | "opacity", min: number, max: number, step: number, start: number, unit: (v: number) => string) => {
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
      {
        const start = Math.round(Math.min(ELEMENT_WIDTH[1], Math.max(ELEMENT_WIDTH[0], p.now.width || 200)));
        const r = row(box, "Width", slider(ELEMENT_WIDTH[0], ELEMENT_WIDTH[1], 1, now.width ?? start, (v) => `${v} px`, (v) => {
          r.classList.remove("tune-unset");
          set((x) => (x.width = v));
        }));
        if (now.width === undefined) r.classList.add("tune-unset");
        else {
          const back = el("button", { type: "button", class: "tune-link" }, "Use the layout's own");
          back.addEventListener("click", () => set((x) => delete x.width, true));
          r.append(back);
        }
      }
      row(
        box,
        "What stays in view",
        select([{ value: "", label: "The layout's own" }, ...Object.entries(ELEMENT_FOCUS).map(([value, label]) => ({ value, label }))], now.focus ?? "", (v) => set((x) => (x.focus = own(v) as ElementStyle["focus"]), true)),
      );
      box.append(el("p", { class: "tune-note" }, "On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape."));
      // For a picture, its own settings come first.
      panes.style.prepend(box);
    }
    group("Shape and box", false);
    num("Room at the sides", "padX", 0, ELEMENT_PAD_MAX, 1, p.now.padX, (v) => `${v} px`);
    num("Room above and below", "padY", 0, ELEMENT_PAD_MAX, 1, p.now.padY, (v) => `${v} px`);
    // Border: a width of 0 means the layout's own.
    const b = now.border;
    row(
      box,
      "Border",
      select(
        [{ value: "", label: "The layout's own" }, ...Object.entries(ELEMENT_BORDERS).map(([value, label]) => ({ value, label })), { value: "none", label: "No border" }],
        b ? (b.width === 0 ? "none" : b.style) : "",
        (v) =>
          set((x) => {
            if (!v) delete x.border;
            else if (v === "none") x.border = { width: 0, style: "solid", color: "border", sides: "all" };
            else x.border = { width: x.border?.width || 2, style: v as NonNullable<ElementStyle["border"]>["style"], color: x.border?.color ?? "border", sides: x.border?.sides ?? "all" };
          }, true),
      ),
    );
    if (b && b.width > 0) {
      row(box, "Border width", slider(1, ELEMENT_BORDER_MAX, 1, b.width, (v) => `${v} px`, (v) => set((x) => (x.border!.width = v))));
      row(
        box,
        "Border on",
        select(
          ELEMENT_SIDES.map((v) => ({ value: v, label: v === "all" ? "Every side" : `The ${v} only` })),
          b.sides,
          (v) => set((x) => (x.border!.sides = v as (typeof ELEMENT_SIDES)[number])),
        ),
      );
      colorControl("Border color", b.color, roles.border, (x, c) => (x.border!.color = c ?? "border"));
    }
    num("Corners", "radius", 0, ELEMENT_RADIUS_MAX, 1, p.now.radius, (v) => `${v} px`);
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
    row(box, "Texture", select([{ value: "", label: "None" }, ...Object.entries(ELEMENT_TEXTURES).map(([value, label]) => ({ value, label }))], now.texture?.kind ?? "", (v) =>
      set((x) => {
        if (!v) delete x.texture;
        else x.texture = { kind: v as keyof typeof ELEMENT_TEXTURES, strength: x.texture?.strength ?? 0.12 };
      }, true),
    ));
    if (now.texture) row(box, "Texture strength", slider(3, 50, 1, Math.round(now.texture.strength * 100), (v) => `${v} %`, (v) => set((x) => (x.texture = { ...x.texture!, strength: v / 100 }))));
    row(box, "Shadow", select([{ value: "", label: "The layout's own" }, ...Object.entries(ELEMENT_SHADOWS).map(([value, label]) => ({ value, label }))], now.shadow ?? "", (v) => set((x) => (x.shadow = own(v) as ElementStyle["shadow"]))));
    {
      // Shown as a percent, kept as 0.1 to 1.
      const r = row(box, "How solid", slider(10, 100, 5, Math.round((now.opacity ?? (p.now.opacity || 1)) * 100), (v) => `${v} %`, (v) => {
        r.classList.remove("tune-unset");
        set((x) => (x.opacity = v / 100));
      }));
      if (now.opacity === undefined) r.classList.add("tune-unset");
    }

    // Where it sits. Moving is a layout change, for tablets and computers.
    if (!p.phone) {
      const move = ctx.spec().moves?.[addr];
      const nudge = move?.nudge ?? [0, 0];
      const setMove = (fn: (m: ElementMove) => void, rebuild = false) =>
        ctx.change((spec) => {
          const all = (spec.moves ??= {});
          const m = (all[addr] ??= {});
          fn(m);
          if (m.nudge && !m.nudge[0] && !m.nudge[1]) delete m.nudge;
          if (!Object.keys(m).length) delete all[addr];
          if (!Object.keys(all).length) delete spec.moves;
        }, rebuild);
      group("Nudge it a little", false, panes.layout);
      box.append(el("p", { class: "tune-note" }, "A layout change. Nudges show on screens wider than a phone."));
      row(box, "Nudge left or right", slider(-NUDGE_MAX, NUDGE_MAX, 1, nudge[0], (v) => `${v} px`, (v) => setMove((m) => (m.nudge = [v, m.nudge?.[1] ?? 0]))));
      row(box, "Nudge up or down", slider(-NUDGE_MAX, NUDGE_MAX, 1, nudge[1], (v) => `${v} px`, (v) => setMove((m) => (m.nudge = [m.nudge?.[0] ?? 0, v]))));
      const kids = p.kids ?? [];
      const at = p.me === undefined ? -1 : kids.indexOf(p.me);
      if (kids.length > 1 && at >= 0 && p.parents[0]) {
        const parentAddr = p.parents[0].address;
        const r = el("div", { class: "tune-row tune-order" });
        r.append(el("span", {}, `Place ${at + 1} of ${kids.length} in the box around it`));
        const shift = (by: number) =>
          ctx.change((spec) => {
            const to = at + by;
            if (to < 0 || to >= kids.length) return;
            const order = [...kids];
            [order[at], order[to]] = [order[to]!, order[at]!];
            const all = (spec.moves ??= {});
            const m = (all[parentAddr] ??= {});
            if (order.every((v, i) => i === 0 || v > order[i - 1]!)) delete m.order;
            else m.order = order;
            if (!Object.keys(m).length) delete all[parentAddr];
            if (!Object.keys(all).length) delete spec.moves;
          }, true);
        r.append(iconButton("arrow-up", "Move earlier", at === 0, () => shift(-1)), iconButton("arrow-down", "Move later", at === kids.length - 1, () => shift(1)));
        box.append(r);
      }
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
    reset.disabled = !ctx.spec().tokens.elements?.[addr] && !ctx.spec().moves?.[addr];
    reset.addEventListener("click", () =>
      ctx.change((spec) => {
        delete spec.tokens.elements?.[addr];
        delete spec.moves?.[addr];
        if (spec.tokens.elements && !Object.keys(spec.tokens.elements).length) delete spec.tokens.elements;
        if (spec.moves && !Object.keys(spec.moves).length) delete spec.moves;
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
              // A slot arrangement carries over only to a slot of the same name that allows every piece in it.
              const nextSlots = ctx.parts.find((p) => p.id === v)?.slots ?? {};
              const slots = Object.fromEntries(
                Object.entries(s.parts[section].slots ?? {}).filter(([n, list]) => nextSlots[n] && list.every((k) => nextSlots[n]!.kinds.includes(typeof k === "string" ? k : k.kind))),
              );
              // Piece settings carry over for facts the new part's piece also has.
              const pieces: NonNullable<PartPick["pieces"]> = {};
              for (const [n, kinds] of Object.entries(s.parts[section].pieces ?? {})) {
                for (const [kind, set] of Object.entries(kinds)) {
                  const roles = nextSlots[n]?.facts?.[kind]?.map((f) => f.role) ?? [];
                  const hide = set.hide?.filter((r) => roles.includes(r)) ?? [];
                  const labels = Object.fromEntries(Object.entries(set.labels ?? {}).filter(([r]) => roles.includes(r)));
                  if (!roles.length || roles.every((r) => hide.includes(r))) continue;
                  if (!hide.length && !Object.keys(labels).length) continue;
                  ((pieces[n] ??= {})[kind] = { ...(hide.length ? { hide } : {}), ...(Object.keys(labels).length ? { labels } : {}) });
                }
              }
              // Rows and nudges go along with an arrangement that carries over.
              const nextSlotNames = new Set(Object.keys(nextSlots));
              const layout = Object.fromEntries(Object.entries(s.parts[section].layout ?? {}).filter(([n]) => nextSlotNames.has(n) && n in slots));
              s.parts[section] = { part: v, modifiers: kept, ...(Object.keys(slots).length ? { slots } : {}), ...(Object.keys(pieces).length ? { pieces } : {}), ...(Object.keys(layout).length ? { layout } : {}) };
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
    for (const [name, slot] of Object.entries(info?.slots ?? {})) slotEditor(box, section, name, slot, info?.zones ? info.slots : undefined);
    parent.append(box);
  }

  // Block editor (Tracey, 2026-12-05): the part is the starting point. Each slot's pieces sit
  // in rows. A piece moves a row up or down, or a place left or right, with the buttons here or
  // by dragging it in the preview's move mode. Each row lines up its pieces. A nudge moves one
  // piece a few pixels on wide screens. Phones keep the plain stack.
  function moveToSlot(pick: ThemeSpec["parts"][LayoutSection], from: string, i: number, to: string, zones: NonNullable<PartEntry["slots"]>): void {
    moveBetween(pick, from, zones[from]!.default as SlotEntry[], i, to, zones[to]!.default as SlotEntry[]);
  }

  // zones: for a part whose slots are zones of the page, every zone, so a piece can move to
  // another one and each piece of the layout's own sits in one zone only.
  // focus: the piece (by its number in the slot) to mark, when the buyer picked it in the preview.
  function slotEditor(parent: HTMLElement, section: LayoutSection, name: string, slot: NonNullable<PartEntry["slots"]>[string], zones?: NonNullable<PartEntry["slots"]>, focus?: number): void {
    const gi = gridInfoOf(slot, ctx.spec().parts[section].grid?.[name]);
    if (gi) return gridEditor(parent, section, name, slot, gi, focus);
    const pick = ctx.spec().parts[section];
    const list: SlotEntry[] = pick.slots?.[name] ?? slot.default;
    const rows = slotRows(list, pick.layout?.[name]);
    const commit = (next: LayoutRow[], redraw = true) => ctx.change((s) => setSlotRows(s.parts[section], name, next, slot.default), redraw);
    // Buyer-made pieces show their own words: "Fact: Hometown (field 7)", "Link: Discord".
    const label = (e: SlotEntry) =>
      typeof e === "string"
        ? (BLOCK_KINDS[e as BlockKind] ?? words(e))
        : e.kind === "text"
          ? `Your words: ${e.text.length > 28 ? e.text.slice(0, 28).trimEnd() + "…" : e.text}`
          : (e.kind === "fact" ? `Fact: ${e.label} (field ${e.field})` : `Link: ${e.label}`) + (e.style ? `, ${(e.kind === "fact" ? FACT_STYLES : LINK_STYLES)[e.style as never]}` : "");
    const wrap = el("div", { class: "tune-slot" });
    // focus: the inspector shows that one piece only, in the same card as its look (Tracey,
    // 2026-12-07: one piece had two settings boxes). The whole spot stays under its area.
    const only = focus !== undefined;
    if (!only) wrap.append(el("p", { class: "tune-slot-title" }, `${slot.label}: pieces in rows, top to bottom`));
    // Every spot can become a placement grid (Tracey, 2026-12-07): each row becomes a grid row,
    // its pieces sharing the 12 columns. Dragging a piece by its grip in the preview does the same.
    if (list.length > 1 && !only && !slot.grid) {
      const free = el("button", { type: "button", class: "tune-slot-free" }, "Place pieces freely");
      free.addEventListener("click", () =>
        ctx.change((sp) => {
          const cells: GridCell[] = [];
          rows.forEach((rw, r) => {
            const n = Math.min(rw.items.length, 12);
            rw.items.forEach((_x, c) => {
              const w = Math.max(1, Math.floor(12 / n));
              cells.push(c < 12 ? { c: c * w + 1, w, r: r + 1, h: 1 } : { c: 1, w: 12, r: rows.length + c - 11, h: 1 });
            });
          });
          writeGrid(sp.parts[section], name, { list: rows.flatMap((rw) => rw.items.map((x) => x.entry)), cells, held: [] });
        }, true),
      );
      wrap.append(free, el("p", { class: "tune-note" }, "Places each piece on a grid you can drag pieces across and resize them on. Dragging a piece by its grip in the preview does this too."));
    }
    if (list.length && focus === undefined) wrap.append(el("p", { class: "tune-note" }, "The arrows move a piece between rows or along its row. Pieces in one row sit side by side when they fit, and stack on phones. In the preview you can also drag a piece by its grip: drop it on another piece to sit beside it, or on empty room in its box to line it up left, center or right."));
    const form = el("div", { class: "tune-slot-form" });
    form.hidden = true;
    rows.forEach((rowData, r) => {
      if (only && !rowData.items.some((_x, c) => rows.slice(0, r).reduce((n, x) => n + x.items.length, 0) + c === focus)) return;
      const box = el("div", { class: "tune-slot-row", role: "group", "aria-label": `Row ${r + 1}` });
      const head = el("div", { class: "tune-slot-rowhead" });
      head.append(el("span", {}, `Row ${r + 1}`));
      const align = select(
        // "The layout's own" keeps the part's look. Every other pick is drawn as asked, so
        // Left means left even in a header that centers its pieces (Tracey, 2026-12-06).
        [{ value: "", label: "The layout's own" }, ...(Object.keys(ROW_ALIGNS) as RowAlign[]).map((v) => ({ value: v, label: ROW_ALIGNS[v] }))],
        rowData.align ?? "",
        (v) => {
          const next = rows.map((x, k) => (k === r ? { ...x, align: v === "" ? undefined : (v as RowAlign) } : x));
          commit(next);
        },
      );
      align.setAttribute("aria-label", `Line up row ${r + 1}`);
      head.append(align);
      box.append(head);
      const ol = el("ol", { class: "tune-slot-list" });
      rowData.items.forEach((it, c) => {
        const entry = it.entry;
        const li = el("li");
        if (only && rows.slice(0, r).reduce((n, x) => n + x.items.length, 0) + c !== focus) return;
        li.append(el("span", { class: "tune-slot-name" }, label(entry)));
        // Small icon buttons in one strip: arrows, Remove, Edit.
        const tools = el("div", { class: "tune-piece-tools" });
        const ICONS: Record<string, string> = { "↑": "arrow-up", "↓": "arrow-down", "←": "arrow-left", "→": "arrow-right", Remove: "trash", Edit: "pencil" };
        const btn = (text: string, aria: string, disabled: boolean, act: () => void) => tools.append(iconButton(ICONS[text] ?? "ellipsis", `${aria} ${label(entry)}`, disabled, act));
        const alone = rowData.items.length === 1;
        btn("↑", "Move up", r === 0 && alone, () => commit(movePiece(rows, r, c, "up")));
        btn("↓", "Move down", r === rows.length - 1 && alone, () => commit(movePiece(rows, r, c, "down")));
        btn("←", "Move left", c === 0, () => commit(movePiece(rows, r, c, "left")));
        btn("→", "Move right", c === rowData.items.length - 1, () => commit(movePiece(rows, r, c, "right")));
        btn("Remove", "Remove", false, () => commit(rows.map((x, k) => (k === r ? { ...x, items: x.items.filter((_y, j) => j !== c) } : x))));
        // Settings per piece: a buyer's own piece reopens its form, a piece of the layout's own
        // lists its facts (which show, their words).
        if (typeof entry !== "string")
          btn("Edit", "Edit", false, () =>
            customForm(
              form,
              entry.kind,
              (e) => commit(rows.map((x, k) => (k === r ? { ...x, items: x.items.map((y, j) => (j === c ? { ...y, entry: e } : y)) } : x))),
              () => {},
              entry,
            ),
          );
        li.append(tools);
        // Page zones: move the piece to another zone, where it starts a new last row.
        if (zones) {
          const others = Object.entries(zones).filter(([z, info]) => z !== name && info.kinds.includes(typeof entry === "string" ? entry : entry.kind));
          if (others.length) {
            const index = rows.slice(0, r).reduce((n, x) => n + x.items.length, 0) + c;
            const to = select(
              [{ value: "", label: "Move to…" }, ...others.map(([z, info]) => ({ value: z, label: info.label }))],
              "",
              (z) => z && ctx.change((sp) => moveToSlot(sp.parts[section], name, index, z, zones), true),
            );
            to.setAttribute("aria-label", `Move ${label(entry)} to another zone`);
            li.append(to);
          }
        }
        const facts = typeof entry === "string" ? slot.facts?.[entry] : undefined;
        if (facts && typeof entry === "string") li.append(factSettings(section, name, entry, facts));
        // In the settings card the element's own "Nudge it a little" does this, so one nudge shows.
        if (!only) li.append(nudgeControls(it, rows, commit, label(entry)));
        ol.append(li);
      });
      box.append(ol);
      wrap.append(box);
    });
    if (only) {
      wrap.append(form);
      parent.append(wrap);
      return;
    }
    if (!list.length) wrap.append(el("p", { class: "tune-note" }, "This spot is empty. Add a piece below."));
    const custom = (CUSTOM_KINDS as readonly string[]).filter((k) => slot.kinds.includes(k));
    // In page zones, a piece of the layout's own already in another zone is moved, not added.
    const usedElsewhere = zones ? Object.entries(zones).flatMap(([z, info]) => (z === name ? [] : (ctx.spec().parts[section].slots?.[z] ?? info.default))) : [];
    const missing = slot.kinds.filter((k) => !custom.includes(k) && !list.includes(k) && !usedElsewhere.includes(k));
    const full = list.length >= 12;
    const addPiece = (e: SlotEntry) => commit([...rows, { items: [{ entry: e }] }]);
    if (!full && (missing.length || custom.length)) {
      const options = [{ value: "", label: "Add a piece…" }, ...missing.map((k) => ({ value: k, label: label(k) }))];
      if (custom.includes("fact")) options.push({ value: "fact", label: "Your own fact (any custom field)…" });
      if (custom.includes("link")) options.push({ value: "link", label: "Your own link…" });
      if (custom.includes("text")) options.push({ value: "text", label: "Your own words…" });
      const add = select(options, "", (v) => {
        if (v === "fact" || v === "link" || v === "text") customForm(form, v, addPiece, () => (add.value = ""));
        else if (v) addPiece(v);
      });
      row(wrap, "Add", add);
    }
    if (full) wrap.append(el("p", { class: "tune-note" }, "This spot holds 12 pieces, the most it can take."));
    wrap.append(form);
    if (pick.slots?.[name] || pick.layout?.[name]) {
      const reset = el("button", { type: "button", class: "tune-slot-reset" }, "Back to the layout's own pieces");
      reset.addEventListener("click", () => commit(slotRows(slot.default, undefined)));
      wrap.append(reset);
    }
    parent.append(wrap);
  }

  // A placement grid (src/render/grid.ts): the box's settings, then each piece with where it
  // sits (columns and rows) and how it lines up inside its cells, then the pieces waiting to be
  // placed. Every change here also works by dragging in the preview.
  function gridEditor(parent: HTMLElement, section: LayoutSection, name: string, slot: NonNullable<PartEntry["slots"]>[string], info: GridInfo, focus?: number): void {
    const pick = ctx.spec().parts[section];
    const list: SlotEntry[] = pick.slots?.[name] ?? slot.default;
    const layout = pick.grid?.[name];
    const view = gridView(info, list, layout);
    const state = gridState(info, list, layout);
    const commit = (next: GridState, box?: Parameters<typeof writeGrid>[3], redraw = true) =>
      ctx.change((sp) => writeGrid(sp.parts[section], name, next, box), redraw);
    const label = (e: SlotEntry) =>
      typeof e === "string"
        ? (BLOCK_KINDS[e as BlockKind] ?? words(e))
        : e.kind === "text"
          ? `Your words: ${e.text.length > 28 ? e.text.slice(0, 28).trimEnd() + "…" : e.text}`
          : e.kind === "fact"
            ? `Fact: ${e.label} (field ${e.field})`
            : `Link: ${e.label}`;
    const wrap = el("div", { class: "tune-slot tune-grid" });
    const only = focus !== undefined;
    if (!only) wrap.append(el("p", { class: "tune-slot-title" }, `${slot.label}: a grid of ${view.cols} columns`));
    if (!only)
      wrap.append(el("p", { class: "tune-note" }, "Each piece fills a block of cells. In the preview, drag a piece by its grip to any cells, or drag its corner handle to make it bigger or smaller. A piece dropped on another sends that one to Waiting to be placed. Phones stack the pieces from top left to bottom right."));
    // The box's own settings.
    const box = fold("tune-grid-box", "Grid settings", open.has(`grid:${section}.${name}`), (o) => (o ? open.add(`grid:${section}.${name}`) : open.delete(`grid:${section}.${name}`)));
    row(box, "Columns", slider(1, GRID_COLS_MAX, 1, view.cols, (v) => String(v), (v) => commit(rescale(state, view.cols, v), { cols: v }, false)));
    row(box, "Space between columns", slider(0, GRID_GAP_MAX, 2, view.gapX, (v) => `${v}px`, (v) => commit(state, { gapX: v }, false)));
    row(box, "Space between rows", slider(0, GRID_GAP_MAX, 2, view.gapY, (v) => `${v}px`, (v) => commit(state, { gapY: v }, false)));
    row(box, "Shortest row", slider(0, GRID_ROW_MIN_MAX, 4, view.rowMin, (v) => `${v}px`, (v) => commit(state, { rowMin: v }, false)));
    if (info.fill) {
      box.append(el("p", { class: "tune-note" }, "The rows share the height of the box, so a piece can sit in a corner."));
      row(box, "Rows at least", slider(1, 8, 1, Math.max(1, layout?.rows ?? info.rows ?? 1), (v) => String(v), (v) => commit(state, { rows: v }, false)));
    }
    if (!only) wrap.append(box);
    // A number with − and + buttons.
    const stepper = (what: string, value: number, min: number, max: number, set: (v: number) => void) => {
      const s2 = el("span", { class: "tune-step", role: "group", "aria-label": what });
      s2.append(el("span", { class: "tune-step-label" }, what));
      s2.append(iconButton("minus", `Less ${what.toLowerCase()}`, value <= min, () => set(value - 1)));
      s2.append(el("output", {}, String(value)));
      s2.append(iconButton("plus", `More ${what.toLowerCase()}`, value >= max, () => set(value + 1)));
      return s2;
    };
    const form = el("div", { class: "tune-slot-form" });
    form.hidden = true;
    const ol = el("ol", { class: "tune-slot-list" });
    view.items.forEach((it, k) => {
      const c = it.cell;
      if (only && it.index !== focus) return;
      const li = el("li");
      if (!only) li.append(el("span", { class: "tune-slot-name" }, label(it.entry)));
      li.append(el("span", { class: "tune-grid-where" }, `${c.w === 1 ? `Column ${c.c}` : `Columns ${c.c} to ${c.c + c.w - 1}`}, ${c.h === 1 ? `row ${c.r}` : `rows ${c.r} to ${c.r + c.h - 1}`}`));
      const tools = el("div", { class: "tune-piece-tools" });
      tools.append(iconButton("trash", `Remove ${label(it.entry)}`, false, () => commit(removeFromGrid(state, k))));
      if (typeof it.entry !== "string") {
        const entry = it.entry;
        tools.append(
          iconButton("pencil", `Edit ${label(entry)}`, false, () =>
            customForm(form, entry.kind, (e) => commit({ ...state, list: state.list.map((x, j) => (j === k ? e : x)) }), () => {}, entry),
          ),
        );
      }
      li.append(tools);
      const steps = el("div", { class: "tune-grid-steps" });
      steps.append(stepper("Column", c.c, 1, view.cols - c.w + 1, (v) => commit(moveInGrid(state, k, { ...c, c: v }, view.cols))));
      steps.append(stepper("Width", c.w, 1, view.cols - c.c + 1, (v) => commit(resizeInGrid(state, k, v, c.h, view.cols))));
      steps.append(stepper("Row", c.r, 1, GRID_ROWS_MAX, (v) => commit(moveInGrid(state, k, { ...c, r: v }, view.cols))));
      steps.append(stepper("Height", c.h, 1, GRID_ROWS_MAX - c.r + 1, (v) => commit(resizeInGrid(state, k, c.w, v, view.cols))));
      li.append(steps);
      const across = select(
        [{ value: "", label: "Fill the cells" }, ...(Object.keys(CELL_X) as CellAlign[]).map((v) => ({ value: v, label: CELL_X[v] }))],
        c.x ?? "",
        (v) => commit(alignInGrid(state, k, (v || undefined) as CellAlign | undefined, c.y)),
      );
      across.setAttribute("aria-label", `${label(it.entry)}: across its cells`);
      const down = select(
        [{ value: "", label: "Fill the cells" }, ...(Object.keys(CELL_Y) as CellAlign[]).map((v) => ({ value: v, label: CELL_Y[v] }))],
        c.y ?? "",
        (v) => commit(alignInGrid(state, k, c.x, (v || undefined) as CellAlign | undefined)),
      );
      down.setAttribute("aria-label", `${label(it.entry)}: up and down in its cells`);
      const lines = el("div", { class: "tune-grid-align" });
      row(lines, "Across", across);
      row(lines, "Up and down", down);
      li.append(lines);
      const facts = typeof it.entry === "string" ? slot.facts?.[it.entry] : undefined;
      if (facts && typeof it.entry === "string") li.append(factSettings(section, name, it.entry, facts));
      ol.append(li);
    });
    wrap.append(ol);
    if (only) {
      wrap.append(form);
      parent.append(wrap);
      return;
    }
    if (!view.items.length) wrap.append(el("p", { class: "tune-note" }, "This box is empty. Add a piece below."));
    // Pieces waiting to be placed.
    if (view.held.length) {
      const w = el("div", { class: "tune-held", role: "group", "aria-label": "Waiting to be placed" });
      w.append(el("p", { class: "tune-slot-title" }, "Waiting to be placed"));
      w.append(el("p", { class: "tune-note" }, "These pieces don't show in the skin until you place them. Drag them from Add pieces above the preview, or use a button here."));
      const bottomRow = view.items.reduce((m, x) => Math.max(m, x.cell.r + x.cell.h - 1), 0) + 1;
      view.held.forEach((h, i) => {
        const d = el("div", { class: "tune-held-item" });
        d.append(el("span", { class: "tune-slot-name" }, label(h.entry)));
        if (h.spot) {
          const b = el("button", { type: "button", class: "pv-btn" }, `Put it where ${(BLOCK_KINDS[h.by as BlockKind] ?? "the other piece").toLowerCase()} was`);
          b.addEventListener("click", () => commit(placeHeld(state, i, h.spot!, view.cols)));
          d.append(b);
        }
        const nb = el("button", { type: "button", class: "pv-btn" }, "Put it in a new row");
        nb.addEventListener("click", () => commit(placeHeld(state, i, { c: 1, w: view.cols, r: Math.min(GRID_ROWS_MAX, bottomRow), h: 1 }, view.cols)));
        d.append(nb);
        d.append(iconButton("trash", `Remove ${label(h.entry)}`, false, () => commit(dropHeld(state, i))));
        w.append(d);
      });
      wrap.append(w);
    }
    // Add a piece: it starts in a new row at the bottom.
    const custom = (CUSTOM_KINDS as readonly string[]).filter((k) => slot.kinds.includes(k));
    const used = new Set([...state.list, ...state.held.map((h) => h.entry)].filter((e): e is string => typeof e === "string"));
    const others = Object.entries(ctx.parts.find((x) => x.id === ctx.spec().parts[section].part)?.slots ?? {}).flatMap(([n, i]) => (n === name ? [] : ((ctx.spec().parts[section].slots?.[n] ?? i.default) as SlotEntry[])));
    const missing = slot.kinds.filter((k) => !custom.includes(k) && !used.has(k) && !others.includes(k));
    const bottom = view.items.reduce((m, x) => Math.max(m, x.cell.r + x.cell.h - 1), 0) + 1;
    const addPiece = (e: SlotEntry) => commit(addToGrid(state, e, { c: 1, w: view.cols, r: Math.min(GRID_ROWS_MAX, bottom), h: 1 }, view.cols));
    if (state.list.length < 12 && (missing.length || custom.length)) {
      const options = [{ value: "", label: "Add a piece…" }, ...missing.map((k) => ({ value: k, label: label(k) }))];
      if (custom.includes("fact")) options.push({ value: "fact", label: "Your own fact (any custom field)…" });
      if (custom.includes("link")) options.push({ value: "link", label: "Your own link…" });
      if (custom.includes("text")) options.push({ value: "text", label: "Your own words…" });
      const add = select(options, "", (v) => {
        if (v === "fact" || v === "link" || v === "text") customForm(form, v, addPiece, () => (add.value = ""));
        else if (v) addPiece(v);
      });
      row(wrap, "Add", add);
    }
    wrap.append(form);
    // A spot that became a grid (its layout has none of its own) can go back to rows.
    if (!only && !slot.grid && pick.grid?.[name]) {
      const back = el("button", { type: "button", class: "tune-slot-free" }, "Back to rows");
      back.addEventListener("click", () =>
        ctx.change((sp) => {
          const p2 = sp.parts[section];
          delete p2.grid?.[name];
          if (p2.grid && !Object.keys(p2.grid).length) delete p2.grid;
        }, true),
      );
      wrap.append(back);
    }
    if (pick.slots?.[name] || pick.grid?.[name]) {
      const reset = el("button", { type: "button", class: "tune-slot-reset" }, "Back to the layout's own pieces");
      reset.addEventListener("click", () =>
        ctx.change((sp) => {
          const p2 = sp.parts[section];
          delete p2.slots?.[name];
          delete p2.grid?.[name];
          if (p2.slots && !Object.keys(p2.slots).length) delete p2.slots;
          if (p2.grid && !Object.keys(p2.grid).length) delete p2.grid;
        }, true),
      );
      wrap.append(reset);
    }
    parent.append(wrap);
  }

  // Nudge: two sliders that move one piece a few pixels, wide screens only. The sliders change
  // the preview live without redrawing the panel, so a finger or the keys stay on them.
  function nudgeControls(it: LayoutRow["items"][number], rows: LayoutRow[], commit: (next: LayoutRow[], redraw?: boolean) => void, name: string): HTMLElement {
    const d = fold("tune-nudge", it.nudge ? `Nudged ${it.nudge[0]}, ${it.nudge[1]}` : "Nudge", false);
    d.setAttribute("aria-label", `Nudge ${name}`);
    const set = (axis: 0 | 1, v: number) => {
      const n: [number, number] = [...(it.nudge ?? [0, 0])] as [number, number];
      n[axis] = v;
      if (n[0] || n[1]) it.nudge = n;
      else delete it.nudge;
      commit(rows, false);
    };
    const px = (v: number) => (v ? `${v > 0 ? "+" : ""}${v}px` : "0");
    row(d, "Left and right", slider(-NUDGE_MAX, NUDGE_MAX, 1, it.nudge?.[0] ?? 0, px, (v) => set(0, v))).classList.add("tune-sub");
    row(d, "Up and down", slider(-NUDGE_MAX, NUDGE_MAX, 1, it.nudge?.[1] ?? 0, px, (v) => set(1, v))).classList.add("tune-sub");
    const back = el("button", { type: "button", class: "pv-btn tune-small" }, "No nudge");
    back.addEventListener("click", () => {
      delete it.nudge;
      commit(rows);
    });
    d.append(back, el("p", { class: "tune-note" }, "Nudges show on wide screens. Turn on Move things to drag pieces in the preview."));
    return d;
  }

  // The skin's colors for the theme on screen, offered in every color picker for reuse.
  function skinColors(): { label: string; hex: string }[] {
    const roles = ctx.spec().tokens.themes[ctx.theme()];
    if (!roles) return [];
    return [...REQUIRED_ROLES, ...OPTIONAL_ROLES].flatMap((r) => (roles[r] ? [{ label: ROLE_LABELS[r], hex: roles[r]! }] : []));
  }

  // Drops empty piece settings, so an untouched skin keeps no trace of them.
  function tidyPieces(pick: PartPick): void {
    for (const [n, kinds] of Object.entries(pick.pieces ?? {})) {
      for (const [k, set] of Object.entries(kinds)) {
        if (set.hide && !set.hide.length) delete set.hide;
        if (set.labels && !Object.keys(set.labels).length) delete set.labels;
        if (!set.hide && !set.labels) delete kinds[k];
      }
      if (!Object.keys(kinds).length) delete pick.pieces![n];
    }
    if (pick.pieces && !Object.keys(pick.pieces).length) delete pick.pieces;
  }

  // Which facts a piece shows and the words beside each (Tracey, 2026-12-05). A look the
  // buyer can see change at once, so the panel stays open while they type.
  function factSettings(section: LayoutSection, slotName: string, kind: string, facts: { role: string; label: string }[]): HTMLElement {
    const box = fold("tune-slot-piece", "Which facts show, and their words", false);
    const msg = el("p", { class: "tune-note tune-slot-error", role: "alert" });
    const now = () => ctx.spec().parts[section].pieces?.[slotName]?.[kind] ?? {};
    const edit = (fn: (set: PieceSettings) => void) =>
      ctx.change((s) => {
        const pick = s.parts[section];
        fn((((pick.pieces ??= {})[slotName] ??= {})[kind] ??= {}));
        tidyPieces(pick);
      });
    for (const f of facts) {
      const line = el("div", { class: "tune-slot-fact" });
      const show = checkbox(!now().hide?.includes(f.role), () => {});
      show.setAttribute("aria-label", `Show ${f.label}`);
      show.addEventListener("change", () => {
        const hidden = new Set(now().hide ?? []);
        if (show.checked) hidden.delete(f.role);
        else hidden.add(f.role);
        if (facts.every((x) => hidden.has(x.role))) {
          show.checked = true;
          return void (msg.textContent = "Keep at least one fact. To show none, remove the piece.");
        }
        msg.textContent = "";
        edit((set) => (set.hide = facts.map((x) => x.role).filter((r) => hidden.has(r))));
      });
      const words = el("input", { type: "text", maxlength: "40", placeholder: f.label, "aria-label": `Words for ${f.label}` });
      words.value = now().labels?.[f.role] ?? "";
      words.addEventListener("change", () => {
        const v = words.value.trim();
        if (v && !isSafeLabel(v)) return void (msg.textContent = "Type 1 to 40 characters, with no < or >.");
        msg.textContent = "";
        edit((set) => {
          const labels = { ...(set.labels ?? {}) };
          if (v && v !== f.label) labels[f.role] = v;
          else delete labels[f.role];
          set.labels = labels;
        });
      });
      line.append(show, words);
      box.append(line);
    }
    box.append(msg, el("p", { class: "tune-note" }, "Leave the words blank to keep the layout's own."));
    return box;
  }

  // The small form for a buyer-made piece. A fact asks for the field number from the buyer's
  // Admin CP and the words to show beside it. A link asks for its words and its address.
  function customForm(form: HTMLElement, kind: CustomKind, done: (e: SlotEntry) => void, cancel: () => void, was?: Exclude<SlotEntry, string>): void {
    form.replaceChildren();
    form.hidden = false;
    if (kind === "text") return textForm(form, done, cancel, was?.kind === "text" ? was : undefined);
    if (was?.kind === "text") return;
    const labelIn = el("input", { type: "text", maxlength: "40", placeholder: kind === "fact" ? "Hometown" : "Discord" });
    if (was) labelIn.value = was.label;
    const second =
      kind === "fact"
        ? el("input", { type: "number", min: "1", max: String(FIELD_NUMBER_MAX), step: "1", inputmode: "numeric", placeholder: "7" })
        : el("input", { type: "url", maxlength: "300", spellcheck: "false", placeholder: "https://" });
    if (was) second.value = was.kind === "fact" ? String(was.field) : was.href;
    if (kind === "fact") {
      row(form, "Field number", second);
      form.append(el("p", { class: "tune-note" }, "The number Jcink gives the field in Admin CP, Custom Profile Fields."));
    }
    row(form, kind === "fact" ? "Show it as" : "Link words", labelIn);
    if (kind === "link") {
      row(form, "Goes to", second);
      form.append(el("p", { class: "tune-note" }, "A full https:// address, or a board page starting with / or index.php."));
    }
    // The layout's own look, or a shared pill, box, button or plain style (Tracey, 2026-12-05).
    const styles: Record<string, string> = kind === "fact" ? FACT_STYLES : LINK_STYLES;
    let style: string = was?.style ?? "";
    row(
      form,
      "Looks like",
      select([{ value: "", label: "The layout's own style" }, ...Object.entries(styles).map(([value, label]) => ({ value, label }))], style, (v) => (style = v)),
    );
    const msg = el("p", { class: "tune-note tune-slot-error", role: "alert" });
    const ok = el("button", { type: "button" }, was ? "Save" : kind === "fact" ? "Add fact" : "Add link");
    const no = el("button", { type: "button" }, "Cancel");
    const close = () => {
      form.hidden = true;
      form.replaceChildren();
      cancel();
    };
    ok.addEventListener("click", () => {
      const words = labelIn.value.trim();
      if (!isSafeLabel(words)) return void (msg.textContent = "Type 1 to 40 characters, with no < or >.");
      if (kind === "fact") {
        const n = Number(second.value);
        if (!(Number.isInteger(n) && n >= 1 && n <= FIELD_NUMBER_MAX)) return void (msg.textContent = `Type a field number from 1 to ${FIELD_NUMBER_MAX}.`);
        done({ kind, field: n, label: words, ...(style ? { style: style as FactStyle } : {}) });
      } else {
        const href = second.value.trim();
        if (!isSafeHref(href)) return void (msg.textContent = "Start the address with https://, / or index.php, with no spaces or quotes.");
        done({ kind, label: words, href, ...(style ? { style: style as LinkStyle } : {}) });
      }
    });
    no.addEventListener("click", close);
    const buttons = el("div", { class: "tune-slot-formbuttons" });
    buttons.append(ok, no);
    form.append(msg, buttons);
    labelIn.focus();
  }

  // The buyer's own words, like a blurb beside the header image. Plain text only. The AI never
  // writes these (CLAUDE.md section 5).
  function textForm(form: HTMLElement, done: (e: SlotEntry) => void, cancel: () => void, was?: { kind: "text"; text: string }): void {
    const area = el("textarea", { rows: "4", maxlength: String(TEXT_MAX), placeholder: "A line or two about your board" }) as HTMLTextAreaElement;
    if (was) area.value = was.text;
    row(form, "Your words", area);
    const msg = el("p", { class: "tune-note tune-slot-error", role: "alert" });
    const ok = el("button", { type: "button" }, was ? "Save" : "Add words");
    const no = el("button", { type: "button" }, "Cancel");
    ok.addEventListener("click", () => {
      const text = area.value.replace(/\r\n/g, "\n").trim();
      if (!isSafeText(text)) return void (msg.textContent = `Type 1 to ${TEXT_MAX} characters, with no < or >.`);
      done({ kind: "text", text });
    });
    no.addEventListener("click", () => {
      form.hidden = true;
      form.replaceChildren();
      cancel();
    });
    const buttons = el("div", { class: "tune-slot-formbuttons" });
    buttons.append(ok, no);
    form.append(msg, buttons);
    area.focus();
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

    // Colors for the theme being viewed.
    const colors = group(parent, `Colors (${theme} theme)`, "Switch the view to Light or Dark to edit that theme.");
    const set = spec.tokens.themes[theme]!;
    const grid = el("div", { class: "tune-colors" });
    for (const role of [...REQUIRED_ROLES, ...OPTIONAL_ROLES.filter((r) => set[r])]) {
      const partner = PARTNER[role];
      const c = colorPicker({
        label: ROLE_LABELS[role],
        value: set[role]!,
        onInput: (v) => ctx.change((s) => (s.tokens.themes[theme]![role] = v)),
        onOpen: () => ctx.showColor?.(ctx.spec().tokens.themes[theme]![role]!, ROLE_USE[role] ?? "fill"),
        palette: skinColors,
        against: () => {
          const hex = partner && ctx.spec().tokens.themes[theme]?.[partner];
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
      root.append(el("p", { class: "tune-note tune-phone" }, "On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is."));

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

  return { refresh, redraw, customPiece: (form, kind, done, cancel) => customForm(form, kind, done, cancel) };
}
