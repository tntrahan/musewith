// The template maker page (docs/template-maker-plan.md, TM3 to TM6): musewith.app/templates/maker/.
// Page source: scripts/site-pages/maker.html. Bundled by scripts/build-template-pages.ts into
// site/templates/maker/maker.js.
//
// The template draws in a shadow root with the exact code the buyer copies (printTemplate), plus
// edit marks. Click a piece to pick it, drag it to move, drag a corner dot to resize. Arrow keys
// move the picked piece half a column, Shift and an arrow resizes it. While dragging, pink guides
// line pieces up with the page middle and other pieces, and the piece snaps to them. A box
// carries the pieces on it. The draft stays in this browser.

import fontsFile from "../../library/fonts.json";
import { jcinkProblems } from "../lite/edit";
import { shapeEditor } from "../editor/panel/shape-editor";
import { SHAPE_STARTS } from "../shapes/shape";
import {
  addPiece,
  alignItems,
  applyLook,
  BORDER_SIDES,
  BORDER_STYLES,
  BORDER_WIDTH_MAX,
  checkTemplate,
  designAdvice,
  DESIGN_COLS,
  FRAMER_OPENING,
  fontHref,
  measureWindowFromAlpha,
  matchFrameShape as fitFramerShape,
  moveItems,
  pictureTarget,
  ratioOff,
  templatePrefix,
  underAnother,
  usedFonts,
  type BoxStyle,
  type PieceStyle,
  isHexColor,
  itemLook,
  MAKER_VERSION,
  placeItem,
  upgradeTemplate,
  sortColumns,
  withTestEntries,
  type AlignMode,
  type BorderColor,
  type BorderSide,
  type BorderSides,
  type BorderSideName,
  type BorderStyle,
  type FrameOpening,
  type ItemLook,
  type Look,
  type MainBox,
  DRAWER_GROUPS,
  emptyTemplate,
  FONT_SIZE,
  isBox,
  BUTTON_KINDS,
  listColumns,
  listForTool,
  linesOf,
  memberListBoxIds, memberListChoice,
  MEMBER_FIELD_MAX,
  pieceTakesMemberField,
  pieceTakesMemberLines,
  MAKER_COLS,
  MAKER_ROW,
  MAKER_ROWS_MAX,
  MAKER_TURN_MAX,
  MAKER_LAYER_MAX,
  colPx,
  MAKER_ENTRIES_MAX,
  MAKER_NAME_MAX,
  MAKER_WIDTH,
  MAIN_HEIGHT,
  MAIN_PAD,
  MAIN_RADIUS,
  MAIN_WIDTH,
  pasteEntries,
  PIECES,
  printTemplate,
  type Printed,
  removeItem,
  ROLE_KEYS,
  ROLES,
  setFrame,
  copyItem,
  parentsOf,
  pieceWidthPx,
  lookFromSkin,
  STARTERS,
  starterTemplate,
  stripHtmlComments,
  type Item,
  type Role,
  type TemplateSpec,
} from "./spec";

const FONT_GROUPS = (fontsFile as { groups: { label: string; fonts: string[] }[] }).groups;
const FONTS: string[] = FONT_GROUPS.flatMap((g) => g.fonts);
const FONT_SET = new Set(FONTS);
const DRAFT = "musewith-maker-draft";
const HISTORY = "musewith-maker-history";
const COPIES = "musewith-maker-copies";
const HISTORY_MAX = 100;
const COPIES_MAX = 12;
const ACCOUNT_MAX_BYTES = 200_000;
const WIDE_PAGE = 50;
const FINE = 2; // fine columns per design column: widths change in 2s so every width stays even

const $ = <T extends HTMLElement>(sel: string) => document.querySelector(sel) as T;
const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};

let spec: TemplateSpec | null = null;
let savedId: string | null = null; // the account copy this draft came from, if any
let picked: string | null = null;
let extraPicked: string[] = []; // more selected pieces, lined up with the picked one
let copiedLook: ItemLook | null = null; // Copy look, ready to Paste look on another piece
let mode: "edit" | "preview" | "phone" = "edit";
let view: "edit" | "look" = "edit";
let phone = false;
let sideTab: "element" | "look" | "checks" = "element";
let drawerQuery = ""; // Add drawer filter words
const MODE_BUTTONS: ["edit" | "preview" | "phone", string][] = [
  ["edit", "mk-mode-edit"],
  ["preview", "mk-mode-preview"],
  ["phone", "mk-mode-phone"],
];
function setModeState(next: "edit" | "preview" | "phone"): void {
  mode = next;
  view = next === "edit" ? "edit" : "look";
  phone = next === "phone";
}
const SVG_NS = "http://www.w3.org/2000/svg";
function svgIcon(inner: string, cls = "mk-ico"): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.4");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", cls);
  svg.innerHTML = inner;
  return svg;
}
let testData = false; // look preview: replace entries with long sample words
let lockSide = false; // while typing: redraw the page, keep the side panel and its focus
let wideFor: string | null = null; // the list box open in the wide entries window
let wideQuery = ""; // the wide entries window's search words
let wideShown = WIDE_PAGE; // rows shown in the wide entries window
interface Guide {
  axis: "x" | "y"; // the axis the line marks: x is a vertical line at a column, y a level line at a row
  at: number; // fine columns or rows
}
let guides: Guide[] = []; // shown while dragging, then cleared
const past: string[] = [];
const future: string[] = [];

const selectedIds = () => (picked ? [picked, ...extraPicked.filter((id) => id !== picked)] : [...extraPicked]);
function clearPicked(): void {
  picked = null;
  extraPicked = [];
}

interface LocalCopy {
  id: string;
  name: string;
  at: string;
  spec: TemplateSpec;
}
function readCopies(): LocalCopy[] {
  try {
    const raw = JSON.parse(localStorage.getItem(COPIES) ?? "[]") as unknown;
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((c): c is LocalCopy => !!c && typeof c === "object" && typeof (c as LocalCopy).id === "string" && typeof (c as LocalCopy).name === "string" && typeof (c as LocalCopy).at === "string")
      .map((c) => ({ ...c, spec: upgradeTemplate(c.spec) as TemplateSpec }))
      .filter((c) => !checkTemplate(c.spec, FONT_SET))
      .slice(0, COPIES_MAX);
  } catch {
    return [];
  }
}
function writeCopies(list: LocalCopy[]): boolean {
  try {
    localStorage.setItem(COPIES, JSON.stringify(list.slice(0, COPIES_MAX)));
    return true;
  } catch {
    return false; /* storage may be full or off */
  }
}
function keepCopy(t: TemplateSpec | null): boolean {
  if (!t?.items.length) return false;
  const list = readCopies();
  list.unshift({ id: `c${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`, name: t.name || "Untitled template", at: new Date().toISOString(), spec: structuredClone(t) });
  const ok = writeCopies(list);
  renderCopies();
  return ok;
}
function keepHistory(): void {
  try {
    if (!past.length && !future.length) {
      localStorage.removeItem(HISTORY);
      return;
    }
    // Keep up to 100 steps, newest kept, within about 2 MB so browser storage stays safe.
    const trim = (list: string[], newestAtEnd: boolean): string[] => {
      const out: string[] = [];
      let bytes = 0;
      const arr = newestAtEnd ? [...list].reverse() : list;
      for (const s of arr) {
        bytes += s.length;
        if (out.length >= HISTORY_MAX || bytes > 2_000_000) break;
        out.push(s);
      }
      return newestAtEnd ? out.reverse() : out;
    };
    localStorage.setItem(HISTORY, JSON.stringify({ past: trim(past, true), future: trim(future, false) }));
  } catch {
    /* history is a convenience: the draft still works */
  }
}
function readHistory(): void {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY) ?? "null") as { past?: unknown; future?: unknown } | null;
    const ok = (s: unknown): s is string => typeof s === "string" && s.length < 1_500_000;
    const up = (s: string) => {
      try {
        return JSON.stringify(upgradeTemplate(JSON.parse(s)));
      } catch {
        return s;
      }
    };
    if (Array.isArray(raw?.past)) past.push(...raw.past.filter(ok).map(up).slice(-HISTORY_MAX));
    if (Array.isArray(raw?.future)) future.push(...raw.future.filter(ok).map(up).slice(0, HISTORY_MAX));
  } catch {
    /* ignore bad history */
  }
}

function readDraft(): TemplateSpec | null {
  try {
    const raw = localStorage.getItem(DRAFT);
    if (!raw) return null;
    const t = upgradeTemplate(JSON.parse(raw)) as TemplateSpec;
    return checkTemplate(t, FONT_SET) ? null : t;
  } catch {
    return null;
  }
}
function keepDraft(): void {
  try {
    if (spec) localStorage.setItem(DRAFT, JSON.stringify(spec));
    else localStorage.removeItem(DRAFT);
  } catch {
    /* storage may be off: the maker still works */
  }
}

// Every change goes through here: checked, kept for Undo, drawn.
function change(next: TemplateSpec, opts: { quiet?: boolean } = {}): boolean {
  const bad = checkTemplate(next, FONT_SET);
  if (bad) {
    note(bad);
    return false;
  }
  if (spec && !opts.quiet) {
    past.push(JSON.stringify(spec));
    if (past.length > 100) past.shift();
    future.length = 0;
  }
  spec = next;
  keepDraft();
  keepHistory();
  draw();
  return true;
}
function note(words: string): void {
  const n = $("#mk-note");
  n.textContent = words;
  n.hidden = !words;
}
const item = (id: string | null) => spec?.items.find((i) => i.id === id) ?? null;

// ---------- The template ----------

const EDIT_CSS = `
:host { display: block; position: relative; }
.mk-tools { position: absolute; z-index: 20; display: flex; align-items: center; gap: 2px; padding: 3px; background: #1f2937; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, .25); font: 12px/1 system-ui, sans-serif; }
.mk-tools button { position: relative; display: inline-flex; align-items: center; justify-content: center; min-width: 30px; height: 28px; padding: 0 7px; border: 0; border-radius: 5px; background: transparent; color: #fff; font: inherit; cursor: pointer; }
.mk-tools svg { display: block; width: 15px; height: 15px; pointer-events: none; }
.mk-tools button::after { content: attr(data-tip); position: absolute; left: 50%; top: calc(100% + 7px); z-index: 30; transform: translateX(-50%); padding: 4px 7px; border-radius: 5px; background: #111827; color: #fff; font: 11px/1.2 system-ui, sans-serif; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .12s; }
.mk-tools button:hover::after, .mk-tools button:focus-visible::after { opacity: 1; }
.mk-tools button:hover:not(:disabled), .mk-tools button:focus-visible { background: #374151; }
.mk-tools button:disabled { opacity: .35; cursor: default; }
.mk-tools [data-tool="grip"] { min-width: 42px; cursor: grab; touch-action: none; }
[data-mi] { outline: 1px dashed rgba(60, 60, 60, .25); outline-offset: -1px; cursor: move; touch-action: none; }
[data-mi].mk-sel { outline: 2px solid #2563eb; outline-offset: -2px; }
[data-mi].mk-sel2 { outline: 2px dashed #2563eb; outline-offset: -3px; }
[data-mi].mk-under { outline: 2px dashed #d97706; outline-offset: -2px; }
[data-mi].mk-join, [data-mi].mk-target { outline: 2px dashed #16a34a; outline-offset: -2px; background-color: rgba(22, 163, 74, .06); }
.mk-clone { pointer-events: none; }
.mk-ghost { display: flex; align-items: center; justify-content: center; min-height: 8px; padding: 8px; border: 1px dashed rgba(60, 60, 60, .25); border-radius: 8px; color: #777; font: 12px/1.4 system-ui, sans-serif; pointer-events: none; text-align: center; }
.mk-ghost-more { grid-column: 1 / -1; }
.mk-handle { position: absolute; width: 14px; height: 14px; border-radius: 50%; background: #2563eb; border: 2px solid #fff; cursor: nwse-resize; z-index: 6; }
.mk-handle[data-handle="nw"], .mk-handle[data-handle="se"] { cursor: nwse-resize; }
.mk-handle[data-handle="ne"], .mk-handle[data-handle="sw"] { cursor: nesw-resize; }
.mk-guide { position: absolute; z-index: 15; background: #ec4899; pointer-events: none; }
.mk-guide-v { width: 2px; margin-left: -1px; }
.mk-guide-h { height: 2px; margin-top: -1px; }
.mk-grid-lines { background-image: linear-gradient(to right, rgba(37, 99, 235, .07) 1px, transparent 1px); background-size: calc(100% / ${DESIGN_COLS}) 100%; }
.mk-empty { padding: 40px 16px; text-align: center; color: #666; font: 15px/1.5 system-ui, sans-serif; }
`;
// A post template shows inside a plain sample post when the buyer looks at it (TM3 follow-up,
// 2026-12-10): a mini profile beside the post, like most Jcink skins. Neutral colors, so the
// template's own look stands out. No real board content.
const POST_CSS = `
.mk-post { display: grid; grid-template-columns: 170px 1fr; border: 1px solid #c9ccd3; background: #f3f4f6; font: 13px/1.4 system-ui, sans-serif; color: #33363d; }
.mk-post-head { grid-column: 1 / -1; display: flex; justify-content: space-between; padding: 8px 12px; background: #dfe2e8; border-bottom: 1px solid #c9ccd3; }
.mk-post-head b { font-size: 14px; }
.mk-post-mini { padding: 12px; border-right: 1px solid #c9ccd3; text-align: center; }
.mk-post-av { width: 120px; height: 150px; margin: 0 auto 8px; background: #d5d8de; border-radius: 4px; }
.mk-post-body { padding: 16px; background: #fff; min-width: 0; }
.mk-post-foot { grid-column: 1 / -1; padding: 6px 12px; text-align: right; border-top: 1px solid #c9ccd3; color: #5b606a; }
.mk-post.mk-phone { grid-template-columns: 1fr; } .mk-phone .mk-post-mini { border-right: 0; border-bottom: 1px solid #c9ccd3; } .mk-phone .mk-post-av { width: 80px; height: 100px; }
`;
const inPost = (html: string) =>
  `<div class="mk-post${phone ? " mk-phone" : ""}"><div class="mk-post-head"><b>Character Name</b><span>Posted today</span></div><div class="mk-post-mini"><div class="mk-post-av"></div>Group<br>Posts: 12</div><div class="mk-post-body">${html}</div><div class="mk-post-foot">Quote · Edit</div></div>`;
// A page template shows inside a plain sample Webpage Maker page when the buyer looks at it.
// Neutral colors, so the template's own look stands out. No real board content.
const PAGE_CSS = `
.mk-pgm { border: 1px solid #c9ccd3; background: #fff; font: 13px/1.4 system-ui, sans-serif; color: #33363d; }
.mk-pgm-bar { display: flex; justify-content: space-between; gap: 8px; padding: 8px 12px; background: #dfe2e8; border-bottom: 1px solid #c9ccd3; }
.mk-pgm-bar b { font-size: 14px; }
.mk-pgm-body { background: #fff; min-width: 0; }
.mk-pgm-foot { padding: 6px 12px; text-align: right; border-top: 1px solid #c9ccd3; color: #5b606a; }
.mk-pgm.mk-phone .mk-pgm-bar { flex-direction: column; }
`;
const inPage = (html: string) =>
  `<div class="mk-pgm${phone ? " mk-phone" : ""}"><div class="mk-pgm-bar"><b>Board header</b><span>Board navigation</span></div><div class="mk-pgm-body">${html}</div><div class="mk-pgm-foot">Board footer</div></div>`;
let root: ShadowRoot;
let fontsLink: HTMLLinkElement | null = null;

// Phone width is a narrow preview box on a desktop screen, where the printed max-width media
// query does not fire. These rules apply the same stacked phone layout inside the shadow root.
function phoneViewCss(t: TemplateSpec, P: string): string {
  const rules = [
    `.${P}-grid, .${P}-box, .${P}-entry { display: flex !important; flex-direction: column !important; gap: 8px !important; }`,
    `.${P}-grid > *, .${P}-box > *, .${P}-entry > * { width: 100% !important; min-width: 0; transform: none !important; z-index: auto !important; }`,
    `.${P}-list { display: grid !important; grid-template-columns: 1fr !important; }`,
    `.${P} img { height: auto !important; aspect-ratio: 1; }`,
  ];
  for (const i of t.items) {
    if (isBox(i) || PIECES[i.kind]?.holds !== "picture") continue;
    rules.push(`.${P}-${i.id} { height: auto !important; }`);
    if (i.kind === "framer" && i.frameSrc) {
      rules.push(`.${P}-${i.id} .${P}-top { position: relative !important; inset: auto !important; height: auto !important; aspect-ratio: auto !important; }`);
    } else {
      rules.push(`.${P}-${i.id} > img, .${P}-${i.id} > .${P}-noimg { position: relative !important; inset: auto !important; min-height: 40px; }`);
    }
  }
  return rules.join("\n");
}
function scrollEditorTop(): void {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  const stage = document.getElementById("mk-stage");
  if (stage) {
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  }
  requestAnimationFrame(() => window.scrollTo(0, 0));
}

// Fill the code dialog. A member list template has two parts: the Member List Headers template
// (the styles, page and tools once) and the Member List Row template (one card that repeats for
// each member). A page with one list box splits even without member account pictures.
function fillCodeDlg(printed: { code: string; memberList?: { header: string; rows: string } | null }): void {
  const split = !!printed.memberList;
  const single = document.getElementById("mk-code-single");
  const parts = document.getElementById("mk-code-split");
  const intro = document.getElementById("mk-code-intro");
  const introSplit = document.getElementById("mk-code-intro-split");
  const out = document.getElementById("mk-code-out") as HTMLTextAreaElement | null;
  const headOut = document.getElementById("mk-code-head") as HTMLTextAreaElement | null;
  const rowsOut = document.getElementById("mk-code-rows") as HTMLTextAreaElement | null;
  if (single) single.hidden = split;
  if (parts) parts.hidden = !split;
  if (intro) intro.hidden = split;
  if (introSplit) introSplit.hidden = !split;
  if (split && printed.memberList) {
    if (headOut) headOut.value = printed.memberList.header;
    if (rowsOut) rowsOut.value = printed.memberList.rows;
    if (out) out.value = "";
  } else if (out) out.value = printed.code;
  // The HTML notes can break a Jcink post. Show the warning and its button only when the
  // printed code has notes to remove. Jcink's member list macros stay in place.
  const note = document.getElementById("mk-code-comments");
  const strip = document.getElementById("mk-code-strip") as HTMLButtonElement | null;
  const code = split && printed.memberList ? `${printed.memberList.header}\n${printed.memberList.rows}` : printed.code;
  if (note) note.hidden = stripHtmlComments(code) === code;
  if (strip) {
    strip.disabled = false;
    strip.textContent = "Remove HTML comments";
  }
  const stripStatus = document.getElementById("mk-code-strip-status");
  if (stripStatus) stripStatus.textContent = "";
  for (const id of ["mk-copy-status", "mk-copy-head-status", "mk-copy-rows-status"]) {
    const s = document.getElementById(id);
    if (s) s.textContent = "";
  }
  for (const [id, words] of [["mk-copy", "Copy the code"], ["mk-copy-head", "Copy the Part 1 code"], ["mk-copy-rows", "Copy the Part 2 code"]] as const) {
    const b = document.getElementById(id);
    if (b) b.textContent = words;
  }
}

function draw(): void {
  if (!spec) return;
  if (picked && !item(picked)) clearPicked();
  extraPicked = extraPicked.filter((id) => id !== picked && !!item(id));
  // The editor is locked to the viewport, so a stray scroll never hides the toolbar.
  if (document.documentElement.classList.contains("mk-editing") && window.scrollY !== 0) window.scrollTo(0, 0);
  const app = document.getElementById("mk-app");
  app?.classList.toggle("mk-looking", view === "look");
  const phoneNote = document.getElementById("mk-phone-note");
  if (phoneNote) phoneNote.hidden = !phone;
  for (const [key, id] of MODE_BUTTONS) document.getElementById(id)?.setAttribute("aria-pressed", String(mode === key));
  const host = $("#mk-host");
  const sample = view === "look" && spec.kind === "post";
  const pageSample = view === "look" && spec.kind === "page";
  host.style.width = phone ? "375px" : `${(spec.look.main?.w ?? MAKER_WIDTH[spec.kind]) + (sample ? 206 : pageSample ? 48 : 2)}px`;
  // Room above the canvas for the picked piece's toolbar, so it never covers a piece at the top.
  host.style.marginTop = view === "edit" ? "40px" : "";
  const shown = view === "look" && testData ? withTestEntries(spec) : spec;
  const out = printTemplate(shown, { edit: view === "edit", sample: true });
  const testBtn = $("#mk-test") as HTMLButtonElement;
  const canTest = view === "look" && spec.items.some((i) => i.kind === "listbox");
  testBtn.hidden = !canTest;
  testBtn.setAttribute("aria-pressed", String(testData));
  testBtn.textContent = testData ? "Use my entries" : "Test with long words";
  // Fonts load in the page: a shadow root ignores @font-face from its own styles. Every font
  // the template uses loads, including fonts picked on a piece.
  const href = fontHref(usedFonts(spec));
  if (!fontsLink) {
    fontsLink = h("link", { rel: "stylesheet", href });
    document.head.append(fontsLink);
  } else if (fontsLink.href !== href) fontsLink.href = href;
  const P = prefix();
  const empty = spec.items.length ? "" : `<p class="mk-empty">Your ${spec.kind === "post" ? "post" : "page"} is empty. Add a box or a piece from the list on the left.</p>`;
  const html = out.html.replace(`<div class="${P}-grid">`, `<div class="${P}-grid${view === "edit" ? " mk-grid-lines" : ""}">${empty}`);
  root.innerHTML = `<style>${out.css}\n${phone ? phoneViewCss(spec, P) : ""}\n${view === "edit" ? EDIT_CSS : sample ? POST_CSS : pageSample ? PAGE_CSS : ""}</style>${sample ? inPost(html) : pageSample ? inPage(html) : html}`;
  // In the look preview, run the list script against the shadow root, so Search, Sort, Group
  // buttons and Tabs work there as they will on the board.
  if (view === "look" && out.script) {
    const doc = { createElement: (tag: string) => document.createElement(tag), querySelectorAll: (sel: string) => root.querySelectorAll(sel) };
    try {
      new Function("document", out.script)(doc);
    } catch {
      /* our own list script: if it cannot run here, the template still shows */
    }
  }
  if (view === "edit") {
    for (const id of selectedIds()) {
      const el = root.querySelector(`[data-mi="${id}"]`);
      if (!el) continue;
      el.classList.add(id === picked ? "mk-sel" : "mk-sel2");
      if (underAnother(spec, id)) el.classList.add("mk-under");
    }
  }
  if (view === "edit" && picked) {
    const el = root.querySelector(`[data-mi="${picked}"]`);
    if (el) {
      // Outside the piece, like the toolbar: a shaped piece has a mask that would cut it off.
      const hb = $("#mk-host").getBoundingClientRect();
      const r = el.getBoundingClientRect();
      for (const [edge, left, top] of [["nw", true, true], ["ne", false, true], ["sw", true, false], ["se", false, false]] as const) {
        const dot = h("span", { class: "mk-handle", "data-handle": edge, "aria-hidden": "true" });
        dot.style.left = `${(left ? r.left : r.right) - hb.left - 7}px`;
        dot.style.top = `${(top ? r.top : r.bottom) - hb.top - 7}px`;
        root.append(dot);
      }
      const bar = toolbar(el, item(picked)!);
      root.append(bar);
      placeToolbar(bar, el);
    } else clearPicked();
  }
  if (view === "edit" && guides.length) {
    const g = gridAt(picked);
    if (g) {
      const hb = $("#mk-host").getBoundingClientRect();
      for (const gd of guides) {
        const line = h("span", { class: `mk-guide mk-guide-${gd.axis === "x" ? "v" : "h"}`, "aria-hidden": "true" });
        if (gd.axis === "x") {
          line.style.left = `${g.left - hb.left + (gd.at - g.ox) * g.col}px`;
          line.style.top = `${g.top - hb.top}px`;
          line.style.height = `${g.h}px`;
        } else {
          line.style.top = `${g.top - hb.top + rowPx(g, gd.at - g.oy)}px`;
          line.style.left = `${g.left - hb.left}px`;
          line.style.width = `${g.w}px`;
        }
        root.append(line);
      }
    }
  }
  if (!lockSide) side();
  updateUndo();
  const codeDlg = document.getElementById("mk-code") as HTMLDialogElement | null;
  if (codeDlg?.open) fillCodeDlg(printTemplate(spec));
}
const prefix = () => templatePrefix(spec!);

// The picked piece's toolbar (Tracey, 2026-12-10, like the Skin Builder's): turn, layers, copy
// and remove. It sits outside the piece, above or below, upright even when the piece is turned.
// Drag the middle turn button to turn freely (5 degree steps, Shift for 1). Buttons carry text
// labels for screen readers and instant tooltips on hover and keyboard focus.
const TOOL_ICONS = {
  left: '<path d="M5 3L2.5 5.5 5 8"/><path d="M2.5 5.5H9a4 4 0 0 1 0 8H6"/>',
  right: '<path d="M11 3l2.5 2.5L11 8"/><path d="M13.5 5.5H7a4 4 0 0 0 0 8h3"/>',
  forward: '<path d="M8 13V3M4.5 6.5L8 3l3.5 3.5"/>',
  back: '<path d="M8 3v10M4.5 9.5L8 13l3.5-3.5"/>',
  copy: '<rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V4a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5"/>',
  delete: '<path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5M6.8 7v4M9.2 7v4"/>',
} as const;
function toolbar(el: Element, it: Item): HTMLElement {
  const b = (tool: string, label: string, tipWords: string, inner: Node | string, off = false) => {
    const x = h("button", { type: "button", "data-tool": tool, "aria-label": label, "data-tip": tipWords }, inner);
    if (off) x.disabled = true;
    return x;
  };
  const turn = it.turn ?? 0;
  const layer = it.layer ?? 0;
  const boxCopy = isBox(it) ? "Copy box and its pieces" : "Copy";
  const boxRemove = isBox(it) ? "Remove box and its pieces" : "Remove";
  const bar = h(
    "div",
    { class: "mk-tools", role: "toolbar", "aria-label": "Piece tools" },
    b("left", "Turn left 15 degrees", "Turn left 15°", svgIcon(TOOL_ICONS.left, "mk-tool-ico")),
    b("grip", `Turn angle ${turn} degrees. Drag to turn. Hold Shift for small steps.`, "Drag to turn. Hold Shift for small steps", h("span", { "aria-hidden": "true" }, `${turn}°`)),
    b("right", "Turn right 15 degrees", "Turn right 15°", svgIcon(TOOL_ICONS.right, "mk-tool-ico")),
    b("forward", "Bring forward", "Bring forward", svgIcon(TOOL_ICONS.forward, "mk-tool-ico"), layer >= MAKER_LAYER_MAX),
    b("back", "Send back", "Send back", svgIcon(TOOL_ICONS.back, "mk-tool-ico"), layer <= -MAKER_LAYER_MAX),
    b("copy", boxCopy, boxCopy, svgIcon(TOOL_ICONS.copy, "mk-tool-ico")),
    b("delete", boxRemove, boxRemove, svgIcon(TOOL_ICONS.delete, "mk-tool-ico")),
  );
  return bar;
}
// Places the toolbar just outside the piece's box. It picks above or below by measuring how much
// of another piece each spot would cover, and stays inside the canvas width.
function placeToolbar(bar: HTMLElement, el: Element): void {
  const hostEl = document.getElementById("mk-host");
  if (!hostEl) return;
  const host = hostEl.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const w = bar.offsetWidth;
  const bh = bar.offsetHeight;
  const gap = 6;
  const left = Math.max(0, Math.min(Math.max(0, host.width - w), r.left - host.left));
  const above = r.top - host.top - bh - gap;
  const below = r.bottom - host.top + gap;
  const others: { l: number; t: number; r: number; b: number }[] = [];
  root.querySelectorAll("[data-mi]").forEach((o) => {
    if (o === el || o.contains(el) || el.contains(o)) return;
    const b = o.getBoundingClientRect();
    others.push({ l: b.left - host.left, t: b.top - host.top, r: b.right - host.left, b: b.bottom - host.top });
  });
  const cover = (top: number) =>
    others.reduce((sum, o) => {
      const ow = Math.min(left + w, o.r) - Math.max(left, o.l);
      const oh = Math.min(top + bh, o.b) - Math.max(top, o.t);
      return sum + (ow > 0 && oh > 0 ? ow * oh : 0);
    }, 0);
  const aboveCover = cover(above);
  const belowCover = cover(below);
  // The host has top room for the toolbar (a 40 px margin while editing), so above can sit over the top edge.
  const canAbove = above >= -40;
  const top = canAbove && belowCover >= aboveCover ? above : below;
  bar.style.left = `${Math.round(left)}px`;
  bar.style.top = `${Math.round(top)}px`;
}
const turnTo = (t: TemplateSpec, id: string, deg: number): TemplateSpec => {
  const next = structuredClone(t);
  const it = next.items.find((i) => i.id === id)!;
  // Into -180 to 180.
  const d = ((((Math.round(deg) + 180) % 360) + 360) % 360) - 180;
  if (d) it.turn = d;
  else delete it.turn;
  return next;
};
function useTool(tool: string, it: Item): void {
  if (!spec) return;
  if (tool === "left" || tool === "right") change(turnTo(spec, it.id, (it.turn ?? 0) + (tool === "left" ? -15 : 15)));
  else if (tool === "forward" || tool === "back")
    edit(it.id, (i) => {
      const l = Math.max(-MAKER_LAYER_MAX, Math.min(MAKER_LAYER_MAX, (i.layer ?? 0) + (tool === "forward" ? 1 : -1)));
      if (l) i.layer = l;
      else delete i.layer;
    });
  else if (tool === "copy") duplicate(it);
  else if (tool === "delete") remove(it);
}

// The grid's columns and rows, measured, so a pointer maps to a cell. A piece inside a list
// box sits on its entry's grid, which is narrower than the page grid, so its pointer movement
// is read in entry columns and rows. ox and oy are the frame origin of that grid.
interface GridInfo {
  left: number;
  top: number;
  col: number;
  rows: number[];
  w: number;
  h: number;
  ox: number;
  oy: number;
}
function gridAt(id?: string | null): GridInfo | null {
  let grid: HTMLElement | null = null;
  let cols = MAKER_COLS;
  let ox = 0;
  let oy = 0;
  if (id && spec) {
    const el = root.querySelector(`[data-mi="${id}"]`) as HTMLElement | null;
    const pid = parentsOf(spec.items).get(id);
    const holder = pid ? spec.items.find((i) => i.id === pid) : null;
    if (el && holder?.kind === "listbox" && el.parentElement) {
      grid = el.parentElement;
      cols = holder.frame.w;
      ox = holder.frame.x;
      oy = holder.frame.y;
    }
  }
  if (!grid) grid = root.querySelector(`.${prefix()}-grid`) as HTMLElement | null;
  if (!grid) return null;
  const r = grid.getBoundingClientRect();
  const rows: number[] = [];
  let y = 0;
  for (const t of getComputedStyle(grid).gridTemplateRows.split(" ")) {
    const n = parseFloat(t);
    if (!Number.isNaN(n)) {
      rows.push(y);
      y += n;
    }
  }
  return { left: r.left, top: r.top, col: r.width / cols, rows, w: r.width, h: r.height, ox, oy };
}
// The row under a pointer, as a whole or fractional number, so dragging moves smoothly even
// through a row that grew taller for its words.
function rowAt(g: { top: number; rows: number[] }, clientY: number): number {
  const y = clientY - g.top;
  if (y <= 0) return 0;
  const rows = g.rows;
  if (!rows.length) return y / MAKER_ROW;
  for (let i = 0; i + 1 < rows.length; i++) {
    if (y < rows[i + 1]!) {
      const h = rows[i + 1]! - rows[i]!;
      return i + (h > 0 ? (y - rows[i]!) / h : 0);
    }
  }
  const last = rows.length - 1;
  return last + (y - rows[last]!) / MAKER_ROW;
}
// The pixel top of a grid row (a fraction between two rows when needed).
function rowPx(g: { top: number; rows: number[] }, r: number): number {
  const rows = g.rows;
  if (!rows.length) return r * MAKER_ROW;
  if (r <= 0) return 0;
  const i = Math.floor(r);
  if (i + 1 < rows.length) return rows[i]! + (rows[i + 1]! - rows[i]!) * (r - i);
  const last = rows.length - 1;
  return rows[last]! + (r - last) * MAKER_ROW;
}
// While dragging, a piece pulls to the page middle, the page edges, and the edges and middles of
// every other piece. The pointer position is continuous, so a piece near the middle snaps to it
// and a piece can still be pulled clear of it. A guide marks every line it lines up with.
// Widths are even, so the page middle is always a whole fine column.
const SNAP_NEAR = 0.35; // fine columns or rows
function snapFrame(f: Item["frame"], base: TemplateSpec, id: string): { frame: Item["frame"]; guides: Guide[] } {
  const found: Guide[] = [];
  const parents = parentsOf(base.items);
  const home = parents.get(id);
  const holder = home ? base.items.find((i) => i.id === home) : null;
  const inList = holder?.kind === "listbox";
  // A piece in a list entry lines up with its own box and its entry's other pieces.
  const others = base.items.filter((i) => i.id !== id && parents.get(i.id) !== id && (!inList || parents.get(i.id) === home));
  const xTargets = inList ? [holder!.frame.x, holder!.frame.x + holder!.frame.w / 2, holder!.frame.x + holder!.frame.w] : [0, MAKER_COLS / 2, MAKER_COLS];
  const yTargets = inList ? [holder!.frame.y] : [0];
  for (const o of others) {
    xTargets.push(o.frame.x, o.frame.x + o.frame.w / 2, o.frame.x + o.frame.w);
    yTargets.push(o.frame.y, o.frame.y + o.frame.h);
    if (o.frame.h % 2 === 0) yTargets.push(o.frame.y + o.frame.h / 2);
  }
  const unique = (list: number[]) => list.filter((v, n) => list.indexOf(v) === n);
  const xAnchors = (x: number) => [x, x + f.w / 2, x + f.w];
  const yAnchors = (y: number) => (f.h % 2 === 0 ? [y, y + f.h / 2, y + f.h] : [y, y + f.h]);
  // Across
  const cx = Math.max(0, Math.min(MAKER_COLS - f.w, f.x));
  let sx: { x: number; at: number; d: number } | null = null;
  for (const t of xTargets) {
    for (const a of xAnchors(cx)) {
      const d = t - a;
      const nx = cx + d;
      if (Math.abs(d) <= SNAP_NEAR && nx >= 0 && nx + f.w <= MAKER_COLS && (!sx || Math.abs(d) < Math.abs(sx.d))) sx = { x: nx, at: t, d };
    }
  }
  const x = sx ? Math.round(sx.x) : Math.round(cx);
  const hitX = unique([...(sx ? [sx.at] : []), ...xTargets.filter((t) => xAnchors(x).some((a) => Math.abs(a - t) < 1e-6))]);
  for (const at of hitX) found.push({ axis: "x", at });
  // Down
  const cy = Math.max(0, f.y);
  let sy: { y: number; at: number; d: number } | null = null;
  for (const t of yTargets) {
    for (const a of yAnchors(cy)) {
      const d = t - a;
      const ny = cy + d;
      if (Math.abs(d) <= SNAP_NEAR && ny >= 0 && (!sy || Math.abs(d) < Math.abs(sy.d))) sy = { y: ny, at: t, d };
    }
  }
  const y = sy ? Math.round(sy.y) : Math.round(cy);
  const hitY = unique([...(sy ? [sy.at] : []), ...yTargets.filter((t) => yAnchors(y).some((a) => Math.abs(a - t) < 1e-6))]);
  for (const at of hitY) found.push({ axis: "y", at });
  return { frame: { x, y, w: f.w, h: f.h }, guides: found };
}

// A picture let go over a shape piece fills it: the shape becomes the picture's frame
// (Tracey, 2026-12-10). The picture takes the shape's place, size, turn and layer, and the
// shape piece goes. Only within one box, where both sit on the same grid.
function framed(t: TemplateSpec, id: string): TemplateSpec {
  const pic = t.items.find((i) => i.id === id);
  const sh = pictureTarget(t, id);
  if (!pic || !sh) return t;
  // A frame keeps its shape and size and takes the picture in.
  if (sh.kind === "frame") {
    if (pic.kind === "frame") return t;
    note("Your picture now fills the frame.");
    return { ...t, items: t.items.filter((i) => i.id !== pic.id).map((i) => (i.id === sh.id ? { ...i, ...(pic.src ? { src: pic.src } : {}) } : i)) };
  }
  // A shape piece not drawn yet is a plain box: the picture takes its place and size only.
  const next: Item = { ...pic, frame: { ...sh.frame } };
  if (sh.shape) next.shape = structuredClone(sh.shape);
  else delete next.shape;
  if (sh.turn) next.turn = sh.turn;
  else delete next.turn;
  if (sh.layer) next.layer = sh.layer;
  note("Your picture now fills the shape.");
  return { ...t, items: t.items.filter((i) => i.id !== sh.id).map((i) => (i.id === id ? next : i)) };
}
// While dragging, show which box the piece will join, and say so in words.
function dropMark(id: string | null): void {
  root.querySelectorAll(".mk-join, .mk-target").forEach((x) => x.classList.remove("mk-join", "mk-target"));
  const hint = $("#mk-drop");
  const it = id ? item(id) : null;
  if (!id || !it || isBox(it) || !spec) {
    hint.hidden = true;
    hint.textContent = "";
    return;
  }
  // A picture let go over a shape or frame fills it. Say so before the drop.
  if (PIECES[it.kind]?.holds === "picture") {
    const target = pictureTarget(spec, id);
    if (target) {
      root.querySelector(`[data-mi="${target.id}"]`)?.classList.add("mk-target");
      hint.textContent =
        target.kind === "frame"
          ? "Let go to fill this frame with the picture. The frame keeps its shape and size."
          : "Let go to fill this shape with the picture. Your picture takes its place, size, turn and layer, and the shape piece is removed.";
      hint.hidden = false;
      return;
    }
  }
  const parent = parentsOf(spec.items).get(id);
  const box = parent ? spec.items.find((i) => i.id === parent) : null;
  if (box) root.querySelector(`[data-mi="${box.id}"]`)?.classList.add("mk-join");
  hint.textContent = box ? `This piece will sit in the ${box.kind === "listbox" ? "list box (repeats)" : "box"}.` : "This piece will sit on the page, outside any box.";
  hint.hidden = false;
}
// True when a piece just left a list box that holds typed entry words.
function leavingList(base: TemplateSpec, done: TemplateSpec, id: string): boolean {
  const before = parentsOf(base.items).get(id);
  const after = parentsOf(done.items).get(id);
  if (!before || before === after) return false;
  const old = base.items.find((i) => i.id === before);
  return !!old && old.kind === "listbox" && !!old.repeat?.entries.some((e) => Object.keys(e).length);
}
let turning: { id: string; cx: number; cy: number; a0: number; t0: number; base: TemplateSpec; moved: boolean } | null = null;
function wireStage(): void {
  let drag: { id: string; edge: string; ids: string[]; f0s: Record<string, Item["frame"]>; sx: number; sy: number; row0: number; g: NonNullable<ReturnType<typeof gridAt>>; base: TemplateSpec; moved: boolean } | null = null;
  root.addEventListener("pointerdown", (ev) => {
    const e = ev as PointerEvent;
    if (view !== "edit" || !spec) return;
    const t = e.target as Element;
    const tools = t.closest(".mk-tools");
    if (tools) {
      const it = item(picked);
      if (!it || t.closest("[data-tool]")?.getAttribute("data-tool") !== "grip") return;
      // Turning: the angle from the piece's middle to the pointer.
      e.preventDefault();
      const r = root.querySelector(`[data-mi="${it.id}"]`)!.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      turning = { id: it.id, cx, cy, a0: Math.atan2(e.clientY - cy, e.clientX - cx), t0: it.turn ?? 0, base: spec, moved: false };
      ($("#mk-host") as HTMLElement).setPointerCapture?.(e.pointerId);
      return;
    }
    const handleEl = t.closest("[data-handle]");
    const el = handleEl && picked ? root.querySelector(`[data-mi="${picked}"]`) : t.closest("[data-mi]");
    if (!el) {
      clearPicked();
      guides = [];
      dropMark(null);
      draw();
      return;
    }
    const id = el.getAttribute("data-mi")!;
    if ((e.shiftKey || e.ctrlKey || e.metaKey) && !handleEl) {
      e.preventDefault();
      togglePicked(id);
      return;
    }
    const g = gridAt(id);
    const it = item(id);
    if (!g || !it) return;
    e.preventDefault();
    guides = [];
    // Dragging a piece that is part of a multi-selection moves the whole selection together.
    const sel = selectedIds();
    if (!handleEl && sel.length > 1 && sel.includes(id)) {
      picked = id;
      extraPicked = sel.filter((x) => x !== id);
    } else {
      extraPicked = [];
      picked = id;
    }
    sideTab = "element";
    // A picked box carries its pieces, so a piece inside a picked box is not moved twice.
    const chosen = handleEl ? [id] : selectedIds();
    const parents = parentsOf(spec.items);
    const ids = chosen.filter((gid) => !!handleEl || !chosen.includes(parents.get(gid) ?? ""));
    const f0s: Record<string, Item["frame"]> = {};
    for (const gid of ids) f0s[gid] = { ...item(gid)!.frame };
    drag = { id, edge: handleEl?.getAttribute("data-handle") ?? "", ids, f0s, sx: e.clientX, sy: e.clientY, row0: rowAt(g, e.clientY), g, base: spec, moved: false };
    ($("#mk-host") as HTMLElement).setPointerCapture?.(e.pointerId);
    draw();
    dropMark(id);
    $("#mk-stage").focus({ preventScroll: true });
  });
  const host = $("#mk-host");
  root.addEventListener("click", (e) => {
    const tool = (e.target as Element).closest(".mk-tools [data-tool]")?.getAttribute("data-tool");
    const it = item(picked);
    if (tool && tool !== "grip" && it) useTool(tool, it);
  });
  host.addEventListener("pointermove", (e) => {
    if (turning && spec) {
      const a = Math.atan2(e.clientY - turning.cy, e.clientX - turning.cx);
      const step = e.shiftKey ? 1 : 5;
      const deg = Math.round((turning.t0 + ((a - turning.a0) * 180) / Math.PI) / step) * step;
      const next = turnTo(turning.base, turning.id, deg);
      if (JSON.stringify(next) === JSON.stringify(spec)) return;
      turning.moved = true;
      spec = next;
      draw();
      return;
    }
    if (!drag || !spec) return;
    const f = drag.f0s[drag.id]!;
    const cur = item(drag.id)!.frame;
    let next: Item["frame"];
    let nextGuides: Guide[] = [];
    if (drag.edge) {
      const dc = (e.clientX - drag.sx) / drag.g.col;
      const dr = Math.round(rowAt(drag.g, e.clientY) - drag.row0);
      let { x, y, w, h } = f;
      if (drag.edge.includes("e")) {
        w = Math.min(MAKER_COLS - f.x, Math.max(FINE, f.w + FINE * Math.round(dc / FINE)));
        w -= w % FINE;
      }
      if (drag.edge.includes("w")) {
        w = Math.min(f.x + f.w, Math.max(FINE, f.w - FINE * Math.round(dc / FINE)));
        w -= w % FINE;
        w = Math.max(FINE, w);
        x = f.x + f.w - w;
      }
      if (drag.edge.includes("s")) h = Math.max(1, f.h + dr);
      if (drag.edge.includes("n")) {
        h = Math.min(f.y + f.h, Math.max(1, f.h - dr));
        y = f.y + f.h - h;
      }
      next = { x, y, w, h };
    } else {
      const dc = (e.clientX - drag.sx) / drag.g.col;
      const dr = rowAt(drag.g, e.clientY) - drag.row0;
      const raw = { ...f, x: f.x + dc, y: Math.max(0, f.y + dr) };
      const snapped = snapFrame(raw, drag.base, drag.id);
      next = snapped.frame;
      nextGuides = snapped.guides;
    }
    const changed = next.x !== cur.x || next.y !== cur.y || next.w !== cur.w || next.h !== cur.h;
    const guideChanged = JSON.stringify(nextGuides) !== JSON.stringify(guides);
    if (!changed && !guideChanged) return;
    guides = nextGuides;
    if (changed) {
      drag.moved = true;
      if (drag.edge) spec = setFrame(drag.base, drag.id, next, { keepRiders: true });
      else if (drag.ids.length > 1) {
        const dx = next.x - f.x;
        const dy = next.y - f.y;
        let s = drag.base;
        for (const gid of drag.ids) {
          const gf = drag.f0s[gid]!;
          s = setFrame(s, gid, { ...gf, x: gf.x + dx, y: gf.y + dy });
        }
        spec = s;
      } else spec = setFrame(drag.base, drag.id, next);
    }
    draw();
    if (changed) dropMark(drag.id);
  });
  const end = () => {
    dropMark(null);
    if (turning && spec) {
      const d = turning;
      turning = null;
      if (!d.moved) return;
      const done = spec;
      spec = d.base;
      change(done);
      return;
    }
    if (!drag || !spec) return;
    const d = drag;
    drag = null;
    if (!d.moved) {
      if (guides.length) {
        guides = [];
        draw();
      }
      return;
    }
    guides = [];
    const done = d.edge ? spec : framed(spec, d.id);
    spec = d.base;
    if (change(done) && leavingList(d.base, done, d.id)) note("This piece left the list box. Its entry words were removed from the list.");
  };
  host.addEventListener("pointerup", end);
  host.addEventListener("pointercancel", end);
  $("#mk-stage").addEventListener("keydown", (e) => {
    if (!spec) return;
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === "z") {
      e.preventDefault();
      e.shiftKey ? redo() : undo();
      return;
    }
    if (mod && e.key.toLowerCase() === "y") {
      e.preventDefault();
      redo();
      return;
    }
    const it = item(picked);
    if (!it) return;
    if (mod && e.key.toLowerCase() === "d") {
      e.preventDefault();
      duplicate(it);
      return;
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      const ids = selectedIds();
      let next = spec;
      for (const id of ids) next = removeItem(next, id);
      clearPicked();
      change(next);
      return;
    }
    if (e.key === "Escape") {
      clearPicked();
      guides = [];
      dropMark(null);
      draw();
      return;
    }
    const step: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const s = step[e.key];
    if (!s) return;
    e.preventDefault();
    const f = it.frame;
    if (e.shiftKey) change(setFrame(spec, it.id, { ...f, w: Math.max(FINE, f.w + (s[0] ? FINE * s[0] : 0)), h: Math.max(1, f.h + s[1]) }));
    else change(moveItems(spec, selectedIds(), s[0]!, s[1]!));
  });
}

function togglePicked(id: string): void {
  if (picked === id) {
    picked = extraPicked.pop() ?? null;
  } else if (!picked) picked = id;
  else if (extraPicked.includes(id)) extraPicked = extraPicked.filter((x) => x !== id);
  else extraPicked.push(id);
  if (picked) sideTab = "element";
  dropMark(null);
  draw();
}
function undo(): void {
  const prev = past.pop();
  if (!prev || !spec) return;
  future.push(JSON.stringify(spec));
  spec = JSON.parse(prev) as TemplateSpec;
  keepDraft();
  keepHistory();
  draw();
}
function redo(): void {
  const next = future.pop();
  if (!next || !spec) return;
  past.push(JSON.stringify(spec));
  spec = JSON.parse(next) as TemplateSpec;
  keepDraft();
  keepHistory();
  draw();
}
function remove(it: Item): void {
  if (!spec) return;
  clearPicked();
  change(removeItem(spec, it.id));
}
function duplicate(it: Item): void {
  if (!spec) return;
  const out = copyItem(spec, it.id);
  if (!out) return;
  if (change(out.t)) {
    clearPicked();
    picked = out.id;
    draw();
  }
}

// ---------- Drawer ----------

// Short helper tips for the Add tiles. Ambiguous pieces say how they differ.
const PIECE_TIPS: Record<string, string> = {
  box: "A plain box that holds other pieces.",
  listbox: "A box that repeats one entry for each list row.",
  heading: "A large title line.",
  subheading: "A smaller title line.",
  text: "A paragraph of words.",
  label: "A small caption line.",
  picture: "One picture linked from your image host.",
  framer: "A picture with a frame image laid over it. Link both images.",
  divider: "A horizontal line between pieces.",
  shape: "A solid shape filled with color. Draw its outline.",
  frame: "A picture cut to a shape you draw.",
  button: "A link styled as a button.",
  profilebtn: "A link to a member's profile.",
  messagebtn: "A link that starts a message to a member.",
  quote: "Words set apart as a quote.",
  posttext: "The main body of a post.",
  chips: "Small rounded tags, split by commas.",
  bars: "Stat bars, written Label: 70 for 70%.",
  facts: "Label and value pairs, like Age: 27.",
  name: "A character's name line.",
  faceclaim: "The face claim line.",
  occupation: "The occupation line.",
  group: "A group tag, like Witches.",
  avatar: "A small picture for lists.",
  search: "A search field for the nearest list.",
  sort: "A menu that sorts the nearest list.",
  groupbuttons: "Buttons that filter the nearest list by group.",
  tabs: "Tabs that show one list entry at a time.",
  rules: "A numbered list, one rule per line.",
  bullets: "A bulleted list, one point per line.",
};
// Simple 16 px line icons, one for each piece.
const PIECE_ICONS: Record<string, string> = {
  box: '<rect x="2" y="3" width="12" height="10" rx="2"/>',
  listbox: '<rect x="2" y="2.5" width="12" height="4" rx="1"/><rect x="2" y="9.5" width="12" height="4" rx="1"/>',
  heading: '<path d="M4 3v10M12 3v10M4 8h8"/>',
  subheading: '<path d="M3 5h10M3 9.5h6"/>',
  text: '<path d="M3 4h10M3 8h10M3 12h7"/>',
  label: '<path d="M4 6h8M4 10h5"/>',
  picture: '<rect x="2" y="3" width="12" height="10" rx="1.5"/><path d="M2.5 10.5l3-3 2.5 2.5 2-2 3.5 3.5"/><circle cx="10.5" cy="6" r="1"/>',
  framer: '<rect x="3" y="2" width="10" height="12" rx="2"/><rect x="5.5" y="4.5" width="5" height="7" rx="1" stroke-dasharray="1.5 1.5"/>',
  divider: '<path d="M2 8h12M4.5 5h7M4.5 11h7" opacity=".45"/>',
  shape: '<path d="M8 2l5 3v6l-5 3-5-3V5z"/>',
  frame: '<path d="M4 13V7a4 4 0 0 1 8 0v6z"/>',
  button: '<rect x="2" y="5" width="12" height="6" rx="3"/><path d="M6 8h4"/>',
  profilebtn: '<circle cx="8" cy="5.5" r="2.5"/><path d="M3.5 13a4.5 4.5 0 0 1 9 0"/>',
  messagebtn: '<path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z"/>',
  quote: '<path d="M6 4H3v4h3V6c0 2-1 3-2 3.5M13 4h-3v4h3V6c0 2-1 3-2 3.5"/>',
  posttext: '<rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M4.5 5.5h7M4.5 8h7M4.5 10.5h4"/>',
  chips: '<rect x="2" y="5.5" width="5" height="5" rx="2.5"/><rect x="9" y="5.5" width="5" height="5" rx="2.5"/>',
  bars: '<path d="M2 4.5h9M2 8h6M2 11.5h11" stroke-width="2"/>',
  facts: '<path d="M3 4.5h4M9 4.5h4M3 8h3M8 8h5M3 11.5h4M9 11.5h3"/>',
  name: '<rect x="2" y="4" width="12" height="8" rx="4"/><path d="M5 8h6"/>',
  faceclaim: '<circle cx="8" cy="8" r="5"/><path d="M5.5 7.5h.01M10.5 7.5h.01M5.5 10c1.5 1.5 3.5 1.5 5 0"/>',
  occupation: '<rect x="2.5" y="5" width="11" height="7.5" rx="1.5"/><path d="M6 5V4a1.5 1.5 0 0 1 3 0v1"/>',
  group: '<path d="M2 8l4-4h6l2 4-2 4H6z"/><circle cx="6" cy="8" r="1"/>',
  avatar: '<rect x="3.5" y="2.5" width="9" height="11" rx="1.5"/><circle cx="8" cy="6.5" r="1.8"/><path d="M5 11.5c.8-1.5 5.2-1.5 6 0"/>',
  search: '<circle cx="7" cy="7" r="4"/><path d="M10 10l3.5 3.5"/>',
  sort: '<path d="M5 3v10M5 13l-2-2M5 13l2-2M11 13V3M11 3L9 5M11 3l2 2"/>',
  groupbuttons: '<rect x="1.5" y="5" width="4" height="6" rx="1.5"/><rect x="6.5" y="5" width="4" height="6" rx="1.5"/><rect x="11.5" y="5" width="3" height="6" rx="1.5"/>',
  tabs: '<path d="M2.5 6.5V4.5h4l1.5 2h5.5v6.5h-11z"/>',
  rules: '<path d="M3 4h1M6 4h7M3 8h1M6 8h7M3 12h1M6 12h7"/>',
  bullets: '<circle cx="3.5" cy="4" r=".8"/><circle cx="3.5" cy="8" r=".8"/><circle cx="3.5" cy="12" r=".8"/><path d="M6 4h7M6 8h7M6 12h7"/>',
};
function drawer(): void {
  const box = $("#mk-drawer");
  box.replaceChildren(h("h2", { class: "mk-h" }, "Add"));
  const find = h("input", { type: "search", placeholder: "Find a piece", "aria-label": "Find a piece", "data-fk": "add-find" });
  find.value = drawerQuery;
  box.append(h("label", { class: "mk-find" }, find));
  const list = h("div");
  const noMatch = h("p", { class: "small", hidden: "" }, "No pieces match those words.");
  const groups: { details: HTMLDetailsElement; tiles: HTMLButtonElement[] }[] = [];
  for (const g of DRAWER_GROUPS) {
    const grid = h("div", { class: "mk-add-grid" });
    const tiles: HTMLButtonElement[] = [];
    for (const [kind, k] of Object.entries(PIECES)) {
      if (!k.groups.includes(g)) continue;
      const tip = PIECE_TIPS[kind] ?? "";
      const b = h("button", { type: "button", class: "mk-add", "data-kind": kind, title: tip, "aria-label": `${k.label}. ${tip}` }, svgIcon(PIECE_ICONS[kind] ?? PIECE_ICONS.box!, "mk-ico"), h("span", {}, k.label));
      b.addEventListener("click", () => {
        if (!spec) return;
        // Into the picked box, or the box the picked piece rides on.
        const at = item(picked);
        const into = at && isBox(at) ? at : item(parentsOf(spec.items).get(picked ?? "") ?? null);
        const { t, id } = addPiece(spec, kind, into);
        if (change(t)) {
          picked = id;
          sideTab = "element";
          draw();
        }
      });
      grid.append(b);
      tiles.push(b);
    }
    if (!tiles.length) continue;
    const d = h("details", { open: "" }, h("summary", {}, g), grid) as HTMLDetailsElement;
    groups.push({ details: d, tiles });
    list.append(d);
  }
  box.append(list, noMatch);
  box.append(h("p", { class: "small mk-drawer-note" }, "Pick a box first to add pieces into it. Every piece works in any kind of template."));
  const applyFilter = () => {
    drawerQuery = find.value;
    const q = drawerQuery.trim().toLowerCase();
    let shownAll = 0;
    for (const group of groups) {
      let shown = 0;
      for (const t of group.tiles) {
        const kind = t.getAttribute("data-kind") ?? "";
        const words = `${PIECES[kind]?.label ?? ""} ${PIECE_TIPS[kind] ?? ""}`.toLowerCase();
        const on = !q || words.includes(q);
        t.hidden = !on;
        if (on) shown++;
      }
      group.details.hidden = shown === 0;
      if (q && shown) group.details.open = true;
      shownAll += shown;
    }
    noMatch.hidden = shownAll > 0;
  };
  find.addEventListener("input", applyFilter);
  applyFilter();
}

// ---------- Side panel ----------

const field = (label: string, control: HTMLElement, cls = "") => {
  if (!control.getAttribute("data-fk")) control.setAttribute("data-fk", label.replace(/[^a-z0-9]+/gi, "-").toLowerCase());
  return h("label", { class: `mk-field ${cls}` }, h("span", {}, label), control);
};
function select(options: [string, string][], value: string, on: (v: string) => void): HTMLSelectElement {
  const s = h("select", {});
  for (const [v, words] of options) {
    const o = h("option", { value: v }, words);
    if (v === value) o.selected = true;
    s.append(o);
  }
  s.addEventListener("change", () => on(s.value));
  return s;
}
// Any of the 68 fonts for one piece. Text font and Heading font follow the Look card.
function fontSelect(value: string, head: string, body: string, on: (v: string) => void): HTMLSelectElement {
  const s = h("select", {});
  for (const [v, words] of [["body", `Text font (${body})`], ["head", `Heading font (${head})`]]) {
    const o = h("option", { value: v! }, words!);
    if (v === value) o.selected = true;
    s.append(o);
  }
  for (const g of FONT_GROUPS) {
    const og = h("optgroup", { label: g.label });
    for (const f of g.fonts) {
      const o = h("option", { value: f }, f);
      if (f === value) o.selected = true;
      og.append(o);
    }
    s.append(og);
  }
  s.addEventListener("change", () => on(s.value));
  return s;
}
function number(value: number, lo: number, hi: number, on: (v: number) => void): HTMLInputElement {
  const n = h("input", { type: "number", min: String(lo), max: String(hi), value: String(value) });
  n.addEventListener("change", () => {
    const v = Math.round(Number(n.value));
    if (Number.isFinite(v)) on(Math.max(lo, Math.min(hi, v)));
  });
  return n;
}
function check(label: string, on: boolean, put: (v: boolean) => void): HTMLLabelElement {
  const c = h("input", { type: "checkbox", "data-fk": "check-" + label.toLowerCase().replace(/[^a-z0-9]+/g, "-") });
  c.checked = on;
  c.addEventListener("change", () => put(c.checked));
  return h("label", { class: "mk-check" }, c, ` ${label}`);
}
const roleOptions = (none: boolean): [string, string][] => [...(none ? ([["none", "None"]] as [string, string][]) : []), ...ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string])];
const BORDER_STYLE_WORDS: Record<BorderStyle, string> = { solid: "Solid", dashed: "Dashed", dotted: "Dotted", double: "Double", groove: "Groove", ridge: "Ridge", inset: "Inset", outset: "Outset" };
// A border color choice: None, a theme color, or Custom color for any color. Custom shows a
// color picker, which starts from the current theme color.
function borderColorField(value: BorderColor | "none" | undefined, look: Look, on: (v: BorderColor | "none") => void, label = "Border"): HTMLElement[] {
  const cur = value ?? "none";
  const hex = isHexColor(cur);
  const pick = h("input", { type: "color", value: hex ? cur.toLowerCase() : look.colors.line });
  pick.addEventListener("change", () => on(pick.value as BorderColor));
  const sel = select(
    [["none", "None"], ...ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string]), ["custom", "Custom color"]],
    hex ? "custom" : cur,
    (v) => {
      if (v !== "custom") on(v as Role | "none");
      else on(hex ? cur : (cur !== "none" && cur in look.colors ? look.colors[cur as Role] : look.colors.line) as BorderColor);
    },
  );
  return hex ? [field(label, sel), field(`${label} custom color`, pick)] : [field(label, sel)];
}
const borderStyleField = (value: BorderStyle | undefined, on: (v: BorderStyle | undefined) => void, label = "Border style") =>
  field(
    label,
    select(BORDER_STYLES.map((b) => [b, BORDER_STYLE_WORDS[b]] as [string, string]), value ?? "solid", (v) => on(v === "solid" ? undefined : (v as BorderStyle))),
  );
// A collapsible side panel section. Open when it holds a setting in use.
const details = (summary: string, open: boolean, ...kids: (Node | string)[]): HTMLDetailsElement => {
  const d = h("details", { class: "mk-details" }, h("summary", {}, summary), ...kids) as HTMLDetailsElement;
  if (open) d.open = true;
  return d;
};
// A small group heading in the inspector, with a hairline above it.
const subh = (words: string): HTMLElement => h("h3", { class: "mk-subh" }, words);
// Each side of a border can take its own color, width and line type (Tracey, 2026-12-23).
// "Same as border" follows the shared border above it. None turns that side off.
function borderSidesControls(
  base: { c?: BorderColor | "none"; w?: number; s?: BorderStyle },
  sides: BorderSides | undefined,
  look: Look,
  put: (next: BorderSides | undefined) => void,
): HTMLElement[] {
  const patch = (name: BorderSideName, change: Partial<BorderSide>) => {
    const cur = { ...(sides?.[name] ?? {}), ...change };
    for (const k of Object.keys(cur) as (keyof BorderSide)[]) if (cur[k] === undefined) delete cur[k];
    const next: BorderSides = { ...(sides ?? {}) };
    if (Object.keys(cur).length) next[name] = cur;
    else delete next[name];
    put(Object.keys(next).length ? next : undefined);
  };
  const baseColor = base.c && base.c !== "none" ? (isHexColor(base.c) ? base.c : look.colors[base.c as Role]) : look.colors.line;
  const out: HTMLElement[] = [
    h("p", { class: "small" }, "Same as border follows the border above. None turns that side off. Width goes up to 50 px. Double, groove, ridge, inset and outset show best at 3 px or more."),
  ];
  for (const name of BORDER_SIDES) {
    const sd = sides?.[name];
    const word = name.charAt(0).toUpperCase() + name.slice(1);
    const hex = isHexColor(sd?.line);
    const colorSel = select(
      [["same", "Same as border"], ["none", "None"], ...ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string]), ["custom", "Custom color"]],
      hex ? "custom" : sd?.line ?? "same",
      (v) => {
        if (v === "same") patch(name, { line: undefined });
        else if (v === "none") patch(name, { line: "none" });
        else if (v === "custom") patch(name, { line: (hex ? String(sd!.line) : baseColor) as BorderColor });
        else patch(name, { line: v as Role });
      },
    );
    out.push(
      h(
        "div",
        { class: "mk-row" },
        field(`${word} border`, colorSel),
        field(`${word} border width`, number(sd?.lineW ?? base.w ?? 1, 0, BORDER_WIDTH_MAX, (v) => patch(name, { lineW: v }))),
        field(
          `${word} border style`,
          select(
            [["same", "Same as border"], ...BORDER_STYLES.map((b) => [b, BORDER_STYLE_WORDS[b]] as [string, string])],
            sd?.lineStyle ?? "same",
            (v) => patch(name, { lineStyle: v === "same" ? undefined : (v as BorderStyle) }),
          ),
        ),
      ),
    );
    if (hex) {
      const pick = h("input", { type: "color", value: String(sd!.line).toLowerCase() });
      pick.addEventListener("change", () => patch(name, { line: pick.value as BorderColor }));
      out.push(field(`${word} border custom color`, pick));
    }
  }
  return [details("Each side", !!sides && Object.keys(sides).length > 0, ...out)];
}
function edit(id: string, fn: (i: Item) => void): void {
  if (!spec) return;
  const next = structuredClone(spec);
  const it = next.items.find((i) => i.id === id);
  if (!it) return;
  fn(it);
  change(next);
}
function updateUndo(): void {
  ($("#mk-undo") as HTMLButtonElement).disabled = !past.length;
  ($("#mk-redo") as HTMLButtonElement).disabled = !future.length;
}
// Words and list entries update the page as you type. One change is one Undo step.
const typingBase = new WeakMap<HTMLElement, string>();
function liveText(id: string, fn: (i: Item) => void): void {
  if (!spec) return;
  const next = structuredClone(spec);
  const it = next.items.find((i) => i.id === id);
  if (!it) return;
  fn(it);
  if (checkTemplate(next, FONT_SET)) return;
  spec = next;
  keepDraft();
  lockSide = true;
  draw();
  lockSide = false;
}
function wireText(el: HTMLInputElement | HTMLTextAreaElement, id: string, fn: (i: Item) => void): void {
  el.addEventListener("focus", () => {
    if (spec) typingBase.set(el, JSON.stringify(spec));
  });
  el.addEventListener("input", () => liveText(id, fn));
  el.addEventListener("change", () => {
    const base = typingBase.get(el);
    typingBase.delete(el);
    if (!spec || !base || base === JSON.stringify(spec)) return;
    past.push(base);
    if (past.length > 100) past.shift();
    future.length = 0;
    keepDraft();
    keepHistory();
    updateUndo();
  });
}

const SIDE_TABS: ["element" | "look" | "checks", string][] = [
  ["element", "Element"],
  ["look", "Look"],
  ["checks", "Checks"],
];
function sideTabBar(tips: string[]): HTMLElement {
  const bar = h("div", { class: "mk-tabs", role: "tablist", "aria-label": "Inspector" });
  for (const [key, label] of SIDE_TABS) {
    const id = `mk-tab-${key}`;
    const b = h("button", { type: "button", class: "mk-tab", role: "tab", id, "data-tab": key, "data-fk": `tab-${key}`, "aria-selected": String(sideTab === key), "aria-controls": `mk-tabpanel-${key}`, tabindex: sideTab === key ? "0" : "-1" });
    b.append(h("span", {}, label));
    if (key === "checks") {
      const count = tips.length;
      const status = count ? `${count} check${count === 1 ? "" : "s"} need attention` : "No issues found";
      b.append(h("span", { class: `mk-tab-badge ${count ? "has-issues" : "is-ok"}`, title: status, "aria-label": status }, count ? String(count) : ""));
    }
    b.addEventListener("click", () => {
      if (sideTab === key) return;
      sideTab = key;
      $("#mk-side").scrollTop = 0;
      side();
    });
    b.addEventListener("keydown", (e) => {
      const order = SIDE_TABS.map(([k]) => k);
      const at = order.indexOf(key);
      const next = e.key === "ArrowRight" ? at + 1 : e.key === "ArrowLeft" ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? order.length - 1 : null;
      if (next === null) return;
      e.preventDefault();
      sideTab = order[(next + order.length) % order.length]!;
      $("#mk-side").scrollTop = 0;
      side();
      ($(`#mk-side [data-tab="${sideTab}"]`) as HTMLElement | null)?.focus({ preventScroll: true });
    });
    bar.append(b);
  }
  return bar;
}
function side(): void {
  const panel = $("#mk-side");
  const keep = panel.scrollTop;
  const active = document.activeElement as HTMLElement | null;
  const key = active && panel.contains(active) ? active.getAttribute("data-fk") : null;
  const range = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement ? { start: active.selectionStart, end: active.selectionEnd } : null;
  panel.replaceChildren();
  if (!spec) return;
  const tips = designAdvice(spec);
  panel.append(sideTabBar(tips));
  const body = h("div", { class: "mk-side-body", role: "tabpanel", id: `mk-tabpanel-${sideTab}`, "aria-labelledby": `mk-tab-${sideTab}` });
  if (sideTab === "element") {
    const it = item(picked);
    if (it) body.append(pieceCard(it));
    else body.append(h("p", { class: "small mk-hint mk-empty-side" }, "Nothing selected. Click a piece or a box to change its words, colors, size or position. Drag it to move it, or drag a corner dot to resize it."));
    if (selectedIds().length > 1) body.append(alignCard());
  } else if (sideTab === "look") body.append(lookCard());
  else body.append(adviceCard(tips));
  panel.append(body);
  panel.scrollTop = keep;
  if (key) {
    const again = panel.querySelector(`[data-fk="${key}"]`) as HTMLElement | null;
    if (again) {
      again.focus({ preventScroll: true });
      if (range && range.start !== null && range.end !== null && (again instanceof HTMLInputElement || again instanceof HTMLTextAreaElement)) {
        try {
          again.setSelectionRange(range.start, range.end);
        } catch {
          /* number and color inputs have no text selection */
        }
      }
    }
  }
  if (wideFor) openWide();
}

// Base values the printed CSS already gives the control inside a chip, group tag, search box,
// sort menu, group button or tab. The card shows them as the starting value, so every control
// matches what the buyer sees. fills: the base control has a panel background.
const INNER_BASE: Record<string, { size?: number; pad: number; padX: number; fills: boolean }> = {
  chips: { size: 12, pad: 2, padX: 10, fills: false },
  group: { size: 12, pad: 2, padX: 10, fills: false },
  search: { pad: 6, padX: 10, fills: true },
  sort: { pad: 6, padX: 10, fills: true },
  groupbuttons: { size: 13, pad: 4, padX: 12, fills: true },
  tabs: { pad: 4, padX: 12, fills: true },
};

// ---------- Framed picture: find the opening ----------
interface FrameInfo {
  opening: FrameOpening | null; // the detected opening, or null when none was found
  width: number; // the frame image's natural size, in px
  height: number;
  failed?: "blocked" | "load" | "canvas";
}
const frameInfo = new Map<string, FrameInfo>(); // frame image address -> measured info
// Loads a frame image and reads its transparency. The image host must allow reading pixels.
// When it does not, the opening stays as it is and the buyer sets the opening by hand.
function measureFrameImage(url: string): Promise<FrameInfo> {
  const known = frameInfo.get(url);
  if (known) return Promise.resolve(known);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const done = (info: FrameInfo) => {
      frameInfo.set(url, info);
      resolve(info);
    };
    img.onload = () => {
      try {
        const w0 = img.naturalWidth || 1;
        const h0 = img.naturalHeight || 1;
        const scale = Math.min(1, 600 / Math.max(w0, h0));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(w0 * scale));
        c.height = Math.max(1, Math.round(h0 * scale));
        const ctx = c.getContext("2d");
        if (!ctx) return done({ opening: null, width: w0, height: h0, failed: "canvas" });
        ctx.drawImage(img, 0, 0, c.width, c.height);
        const data = ctx.getImageData(0, 0, c.width, c.height).data;
        done({ opening: measureWindowFromAlpha(data, c.width, c.height), width: w0, height: h0 });
      } catch {
        done({ opening: null, width: img.naturalWidth || 0, height: img.naturalHeight || 0, failed: "blocked" });
      }
    };
    img.onerror = () => done({ opening: null, width: 0, height: 0, failed: "load" });
    img.src = url;
  });
}
// Reads the frame image and saves the opening it found on the piece. Late answers are
// dropped when the buyer has changed the address again.
async function findOpening(id: string, url: string): Promise<void> {
  const info = await measureFrameImage(url);
  if (!spec) return;
  const cur = item(id);
  if (!cur || cur.frameSrc !== url) return;
  if (!info.opening) {
    note(info.failed ? "Could not read the frame image pixels. Check the address, or use an image host that allows reading. Then set the opening by hand." : "No see-through middle found. Use a PNG with a clear opening, or set the opening by hand.");
    return;
  }
  const found = info.opening;
  edit(id, (i) => {
    if (i.frameSrc === url) i.opening = found;
  });
  note(`Found the opening: left ${found.x}%, top ${found.y}%, width ${found.w}%, height ${found.h}%. Change the numbers if it needs a nudge.`);
}
// Reads only a frame image's width and height, without reading pixels. This works on image
// hosts that block pixel reading, so the card can still warn about a stretched frame.
const frameSize = new Map<string, { width: number; height: number } | null>();
function imageSize(url: string): Promise<{ width: number; height: number } | null> {
  const known = frameSize.get(url);
  if (known !== undefined) return Promise.resolve(known);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const v = { width: img.naturalWidth || 0, height: img.naturalHeight || 0 };
      frameSize.set(url, v);
      resolve(v);
    };
    img.onerror = () => {
      frameSize.set(url, null);
      resolve(null);
    };
    img.src = url;
  });
}
// A small frame preview with the opening box over it. Drag the box to move the opening, or its
// corner dot to resize it. This needs no pixel reading, so it works with any image host.
function framePreview(it: Item, start: FrameOpening): HTMLElement {
  const pv = h("div", { class: "mk-frame-preview" });
  const img = h("img", { src: it.frameSrc!, alt: "" });
  const box = h("div", { class: "mk-frame-open" });
  const grip = h("span", { class: "mk-frame-grip", "aria-hidden": "true" });
  box.append(grip);
  const placeBox = (open: FrameOpening) => {
    box.style.left = `${open.x}%`;
    box.style.top = `${open.y}%`;
    box.style.width = `${open.w}%`;
    box.style.height = `${open.h}%`;
  };
  placeBox(start);
  pv.append(img, box);
  let fd: { mode: "move" | "size"; sx: number; sy: number; o0: FrameOpening; base: TemplateSpec; moved: boolean } | null = null;
  pv.addEventListener("pointerdown", (ev) => {
    if (!spec) return;
    const e = ev as PointerEvent;
    e.preventDefault();
    fd = { mode: (e.target as Element) === grip ? "size" : "move", sx: e.clientX, sy: e.clientY, o0: { ...start }, base: spec, moved: false };
    pv.setPointerCapture?.(e.pointerId);
  });
  pv.addEventListener("pointermove", (ev) => {
    if (!fd || !spec) return;
    const e = ev as PointerEvent;
    const r = pv.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const cur = { ...fd.o0 };
    const dx = Math.round(((e.clientX - fd.sx) / r.width) * 100);
    const dy = Math.round(((e.clientY - fd.sy) / r.height) * 100);
    if (fd.mode === "move") {
      cur.x = Math.max(0, Math.min(100 - cur.w, cur.x + dx));
      cur.y = Math.max(0, Math.min(100 - cur.h, cur.y + dy));
    } else {
      cur.w = Math.max(1, Math.min(100 - cur.x, cur.w + dx));
      cur.h = Math.max(1, Math.min(100 - cur.y, cur.h + dy));
    }
    const next: TemplateSpec = { ...fd.base, items: fd.base.items.map((x) => (x.id === it.id ? { ...x, opening: cur } : x)) };
    if (JSON.stringify(next) === JSON.stringify(spec)) return;
    fd.moved = true;
    spec = next;
    keepDraft();
    lockSide = true;
    draw();
    lockSide = false;
    placeBox(cur);
  });
  const end = () => {
    if (!fd) return;
    const d = fd;
    fd = null;
    if (!d.moved || !spec) return;
    const done = spec;
    spec = d.base;
    change(done);
  };
  pv.addEventListener("pointerup", end);
  pv.addEventListener("pointercancel", end);
  return pv;
}
// Sets the piece height so the frame image keeps its own width and height proportions.
async function matchFrameShape(id: string, url: string): Promise<void> {
  const info = await measureFrameImage(url);
  if (!spec) return;
  const it = item(id);
  if (!it || it.frameSrc !== url) return;
  if (!info.width || !info.height) {
    note("Could not read the frame image size. Check the address and the image host.");
    return;
  }
  const boxId = parentsOf(spec.items).get(id);
  const boxBefore = boxId ? spec.items.find((x) => x.id === boxId) : undefined;
  const next = fitFramerShape(spec, id, info.width, info.height);
  const boxAfter = boxId ? next.items.find((x) => x.id === boxId) : undefined;
  change(next);
  const grew = !!boxBefore && !!boxAfter && boxAfter.frame.h > boxBefore.frame.h;
  note(grew ? "The piece now has the frame image's width and height. Its box grew to keep it inside." : "The piece now has the frame image's width and height.");
}

function pieceCard(it: Item): HTMLElement {
  const k = PIECES[it.kind]!;
  const card = h("section", { class: "mk-card", "aria-label": k.label });
  const head = h("div", { class: "mk-card-head" }, h("h2", { class: "mk-h" }, k.label));
  card.append(head);
  if (underAnother(spec!, it.id)) card.append(h("p", { class: "small mk-warn" }, "Another piece overlaps this one and sits above it. Its layer is higher. Raise Layer or lower the other piece's layer to bring this one forward."));
  const hasContent =
    k.holds === "words" || k.holds === "lines" || k.holds === "picture" || k.holds === "link" || k.holds === "member" ||
    it.kind === "search" || it.kind === "sort" || it.kind === "groupbuttons" || it.kind === "tabs";
  if (hasContent) card.append(subh("Content"));
  if (k.holds === "words" || k.holds === "lines" || k.holds === "link" || k.holds === "member") {
    const area = h("textarea", { rows: k.holds === "lines" || it.kind === "text" || it.kind === "posttext" ? "5" : "2", maxlength: "4000" });
    area.value = it.text ?? k.text ?? "";
    wireText(area, it.id, (i) => (i.text = area.value));
    const hint = { lines: " One per line.", words: it.kind === "chips" ? " Split them with commas." : "", link: "", member: "", picture: "", none: "" }[k.holds];
    card.append(field(`Words${hint}`, area));
    if (k.holds === "words" || k.holds === "lines") card.append(h("p", { class: "small" }, "Wrap words in **two stars** for bold or *one star* for italic. Three stars make both."));
    if (spec!.kind === "post" && (it.kind === "text" || it.kind === "posttext" || it.kind === "quote"))
      card.append(h("p", { class: "small" }, "Line breaks and blank lines show as you type them. No HTML tags are needed."));
    if (it.kind === "bars") card.append(h("p", { class: "small" }, 'Write each bar as "Label: 70" for 70%.'));
    if (it.kind === "facts") card.append(h("p", { class: "small" }, 'Write each fact as "Label: words".'));
    const holder = parentsOf(spec!.items).get(it.id);
    const inMemberRow = !!holder && memberListBoxIds(spec!).has(holder);
    const useField = !!it.memberFieldOn || it.memberField !== undefined || (it.memberLineFields?.some((n) => n > 0) ?? false);
    const takesField = pieceTakesMemberField(it.kind);
    const takesLines = pieceTakesMemberLines(it.kind);
    if (inMemberRow && !useField && (it.kind === "name" || it.kind === "group")) {
      card.append(
        h(
          "p",
          { class: "small" },
          it.kind === "name"
            ? "In Jcink's Member List Row template this piece uses Jcink's name macro, so each card shows that member's linked name. The maker keeps your sample words for the preview."
            : "In Jcink's Member List Row template this piece uses Jcink's group macro, so each card shows that member's group. The maker keeps your sample words for the preview.",
        ),
      );
    }
    if (inMemberRow && (takesField || takesLines)) {
      card.append(
        check(
          "Pull content from a custom profile field",
          useField,
          (v) =>
            edit(it.id, (i) => {
              if (v) i.memberFieldOn = true;
              else {
                delete i.memberFieldOn;
                delete i.memberField;
                delete i.memberLineFields;
              }
            }),
        ),
      );
      if (useField && takesField) {
        const digits = String(MEMBER_FIELD_MAX).length;
        const inp = h("input", {
          type: "text",
          inputmode: "numeric",
          pattern: "[0-9]*",
          maxlength: String(digits),
          placeholder: "None",
          value: it.memberField ? String(it.memberField) : "",
          "data-fk": `member-field-${it.id}`,
        });
        inp.addEventListener("change", () => {
          const n = Number(inp.value.replace(/\D/g, "").slice(0, digits));
          edit(it.id, (i) => {
            if (n >= 1 && n <= MEMBER_FIELD_MAX) i.memberField = n;
            else delete i.memberField;
          });
        });
        const buttonWords = k.holds === "link" || k.holds === "member";
        card.append(
          field("Custom profile field number", inp),
          h(
            "p",
            { class: "small" },
            it.memberField
              ? `In Jcink's Member List Row template this piece shows custom profile field ${it.memberField}, so the code puts <!-- |field_${it.memberField}| --> ${buttonWords ? "in the button" : "here"}.${it.kind === "name" || it.kind === "group" ? ` That field replaces Jcink's ${it.kind === "name" ? "name" : "group"} macro.` : ""} The maker keeps your sample words for the preview.`
              : "Type the field number from Admin CP, Users and Groups, Custom Profile Fields. The code then puts Jcink's field macro in this piece. Leave the number empty to keep your sample words on every card.",
          ),
        );
      }
      if (useField && takesLines) {
        const holderItem = holder ? item(holder) : null;
        const fieldLines = linesOf(holderItem?.repeat?.entries[0]?.[it.id] ?? it.text ?? k.text ?? "");
        if (fieldLines.length) {
          card.append(subh(it.kind === "facts" ? "Field number for each fact" : "Field number for each line"));
          const saved = it.memberLineFields ?? [];
          const digits = String(MEMBER_FIELD_MAX).length;
          fieldLines.forEach((line, idx) => {
            const at = line.indexOf(":");
            const label = it.kind === "facts" && at > 0 ? line.slice(0, at).trim() : `Line ${idx + 1}`;
            const inp = h("input", {
              type: "text",
              inputmode: "numeric",
              pattern: "[0-9]*",
              maxlength: String(digits),
              placeholder: "None",
              value: saved[idx] ? String(saved[idx]) : "",
              "data-fk": `member-field-${it.id}-${idx}`,
            });
            inp.addEventListener("change", () => {
              const n = Number(inp.value.replace(/\D/g, "").slice(0, digits));
              edit(it.id, (i) => {
                const vals = [...(i.memberLineFields ?? [])];
                while (vals.length < fieldLines.length) vals.push(0);
                vals.length = fieldLines.length;
                vals[idx] = n >= 1 && n <= MEMBER_FIELD_MAX ? n : 0;
                while (vals.length && !vals[vals.length - 1]) vals.pop();
                if (vals.length) i.memberLineFields = vals;
                else delete i.memberLineFields;
              });
            });
            card.append(field(`${label} field number`, inp));
          });
          card.append(
            h(
              "p",
              { class: "small" },
              it.kind === "facts"
                ? "Each fact can show its own custom profile field for each member. Type the field number from Admin CP, Users and Groups, Custom Profile Fields. Jcink's field macro goes after that fact's label in the code. Leave a box empty to keep your sample words for that fact."
                : "Each line can show its own custom profile field for each member. Type the field number from Admin CP, Users and Groups, Custom Profile Fields. Jcink's field macro replaces that line in the code. Leave a box empty to keep your sample words for that line.",
            ),
          );
        } else {
          card.append(h("p", { class: "small" }, "Add at least one line first. Each line can then take its own field number."));
        }
      }
    }
  }
  if (k.holds === "picture") {
    const pid = parentsOf(spec!.items).get(it.id);
    const inList = !!pid && item(pid)?.kind === "listbox";
    const src = h("input", { type: "url", placeholder: "https://", value: it.src ?? "" });
    src.addEventListener("change", () => edit(it.id, (i) => (i.src = src.value.trim())));
    const picLabel = it.memberPic ? "Sample picture address (maker only)" : it.kind === "framer" ? "Picture address (inside the frame)" : "Picture address";
    card.append(field(picLabel, src));
    if (inList) {
      card.append(
        check("Use each member's own picture", !!it.memberPic, (v) => edit(it.id, (i) => (i.memberPic = v || undefined))),
        h(
          "p",
          { class: "small" },
          it.kind === "framer"
            ? "On the forum, each card puts the listed member's avatar inside this frame. The maker keeps your sample pictures. The code has a Member List Headers part and one card for Member List Row, so the frame image stays the same and each member has their own picture inside it."
            : "On the forum, each card shows the listed member's avatar. The maker keeps your sample pictures. The code has a Member List Headers part and one card for Member List Row, so each member has their own picture.",
        ),
      );
    }
  }
  if (it.kind === "framer") {
    const frameIn = h("input", { type: "url", placeholder: "https://", value: it.frameSrc ?? "" });
    frameIn.addEventListener("change", async () => {
      const url = frameIn.value.trim();
      const prev = it.frameSrc ?? "";
      edit(it.id, (i) => {
        i.frameSrc = url || undefined;
        // A different image starts from the default opening, not the old image's opening.
        if (url !== prev) delete i.opening;
      });
      if (url) await findOpening(it.id, url);
    });
    const o = it.opening ?? FRAMER_OPENING;
    const setOpen = (patch: Partial<FrameOpening>) =>
      edit(it.id, (i) => {
        const cur = { ...(i.opening ?? FRAMER_OPENING), ...patch };
        cur.x = Math.max(0, Math.min(99, Math.round(cur.x)));
        cur.y = Math.max(0, Math.min(99, Math.round(cur.y)));
        cur.w = Math.max(1, Math.min(100 - cur.x, Math.round(cur.w)));
        cur.h = Math.max(1, Math.min(100 - cur.y, Math.round(cur.h)));
        i.opening = cur;
      });
    const refind = h("button", { type: "button", class: "button button-quiet" }, "Find the opening again");
    refind.disabled = !it.frameSrc;
    refind.addEventListener("click", () => {
      if (it.frameSrc) void findOpening(it.id, it.frameSrc);
    });
    const shapeBtn = h("button", { type: "button", class: "button button-quiet" }, "Match frame image shape");
    shapeBtn.disabled = !it.frameSrc;
    shapeBtn.addEventListener("click", () => {
      if (it.frameSrc) void matchFrameShape(it.id, it.frameSrc);
    });
    const pid = parentsOf(spec!.items).get(it.id);
    const inList = !!pid && item(pid)?.kind === "listbox";
    const ratioNote = h("p", { class: "small mk-warn", hidden: "hidden" }, "");
    if (it.frameSrc) {
      const url = it.frameSrc;
      const wpx = pieceWidthPx(spec!, it);
      const hpx = it.frame.h * MAKER_ROW;
      void imageSize(url).then((sz) => {
        if (!sz || !ratioOff(wpx, hpx, sz.width, sz.height)) return;
        ratioNote.textContent = "The piece's width and height differ from the frame image, so the frame may look stretched. Choose Match frame image shape to fit it.";
        ratioNote.hidden = false;
      });
    }
    const preview = it.frameSrc ? framePreview(it, o) : null;
    card.append(
      field("Frame image address", frameIn),
      h("p", { class: "small" }, "Link the frame PNG from your image host. It lies over the picture. Its see-through middle shows the picture. Both images need https:// addresses."),
      ...(inList
        ? [
            h(
              "p",
              { class: "small" },
              it.memberPic
                ? "In a list, the picture column holds sample pictures for the maker. With Use each member's own picture on, the printed Member List Row part puts the listed member's avatar inside this frame, and that one card repeats for each member. The frame image is one address for every entry."
                : "In a list, each entry's picture goes in the list table under this piece's address column. The frame image is one address for every entry.",
            ),
          ]
        : []),
      ...(preview ? [preview, h("p", { class: "small" }, "Drag the blue box on the frame preview to move the opening. Drag its corner dot to resize it. This works with any image host.")] : []),
      ratioNote,
      h("div", { class: "mk-row" }, refind, shapeBtn),
      h("p", { class: "small" }, "Find the opening reads the frame PNG and keeps the picture inside its see-through part. Match frame image shape sets the piece height to the frame PNG's width and height. Inside a box, the box grows so the piece stays inside and repeats in every list entry. If the image host blocks reading, drag the opening box on the preview or set the numbers by hand."),
      h(
        "div",
        { class: "mk-row" },
        field("Opening left (%)", number(o.x, 0, 99, (v) => setOpen({ x: Math.min(v, 100 - o.w) }))),
        field("Opening top (%)", number(o.y, 0, 99, (v) => setOpen({ y: Math.min(v, 100 - o.h) }))),
        field("Opening width (%)", number(o.w, 1, 100 - o.x, (v) => setOpen({ w: v }))),
        field("Opening height (%)", number(o.h, 1, 100 - o.y, (v) => setOpen({ h: v }))),
      ),
      field("Picture fit", select([["cover", "Fill the opening (crop)"], ["contain", "Show the whole picture"]], it.fit ?? "cover", (v) => edit(it.id, (i) => { if (v === "contain") i.fit = "contain"; else delete i.fit; }))),
    );
  }
  if (k.holds === "member") {
    const pid = parentsOf(spec!.items).get(it.id);
    const inList = !!pid && item(pid)?.kind === "listbox";
    const inMemberRow = !!pid && memberListBoxIds(spec!).has(pid);
    const what = it.kind === "profilebtn" ? "opens the member's profile" : "starts a message to the member";
    if (inMemberRow) {
      card.append(
        h(
          "p",
          { class: "small" },
          `This button ${what}. In Jcink's Member List Row template it uses Jcink's ${it.kind === "profilebtn" ? "id macro for the member's profile link" : "pm macro for a new message to the member"}, so each card goes to its own member. The maker keeps your sample button for the preview.`,
        ),
      );
    } else if (inList) card.append(h("p", { class: "small" }, `This button ${what}. Each entry's member number goes in the list's table, under Member number.`));
    else {
      const no = h("input", { type: "text", inputmode: "numeric", pattern: "[0-9]*", maxlength: "9", placeholder: "12", value: it.member ?? "" });
      no.addEventListener("change", () => edit(it.id, (i) => (i.member = no.value.replace(/\D/g, ""))));
      card.append(field("Member number", no), h("p", { class: "small" }, `This button ${what}. The number is at the end of the member's profile address (showuser=12), or in the Admin CP.`));
    }
  }
  if (k.holds === "link") {
    const href = h("input", { type: "url", placeholder: "https://", value: it.href ?? "" });
    href.addEventListener("change", () => edit(it.id, (i) => (i.href = href.value.trim())));
    card.append(field("Link address", href));
  }
  // The words of the list widgets belong to the buyer, so themed and non-English templates read right.
  const toolWord: Record<string, { label: string; fallback: string }> = {
    search: { label: "Placeholder words", fallback: "Search" },
    sort: { label: "List order option words", fallback: "List order" },
    groupbuttons: { label: "All button words", fallback: "All" },
    tabs: { label: "Tab name fallback (a number is added)", fallback: "Tab" },
  };
  const tw = toolWord[it.kind];
  if (tw) {
    const inp = h("input", { type: "text", maxlength: "40", value: it.text ?? tw.fallback });
    inp.addEventListener("change", () => edit(it.id, (i) => (i.text = inp.value.trim() || undefined)));
    card.append(field(tw.label, inp), h("p", { class: "small" }, `Shown in the list widget. Leave it empty for "${tw.fallback}".`));
  }
  const hasList = spec!.items.some((i) => i.kind === "listbox");
  if (it.kind === "search") card.append(h("p", { class: "small" }, hasList ? "Filters the entries of the list box it sits nearest to. Drag it closer to another list box to change which one it controls." : "Add a list box first. This box filters the entries of the list box nearest to it."));
  if (it.kind === "sort") {
    const listId = listForTool(spec!.items, it.id);
    const optCols = sortColumns(spec!, it.id);
    for (const col of optCols) {
      const inp = h("input", { type: "text", maxlength: "80", value: it.sortNames?.[col.id] ?? it.sortNames?.[col.kind] ?? col.label, "data-fk": `sort-${it.id}-${col.id}` });
      inp.addEventListener("change", () =>
        edit(it.id, (i) => {
          const names = { ...(i.sortNames ?? {}) };
          const val = inp.value.trim();
          if (val && val !== col.label) names[col.id] = val;
          else {
            delete names[col.id];
            delete names[col.kind];
          }
          i.sortNames = Object.keys(names).length ? names : undefined;
        }),
      );
      card.append(field(`${col.label} option words`, inp));
    }
    if (optCols.length) card.append(h("p", { class: "small" }, "Shown in the sort menu for each piece. Leave one empty or as its piece name for the default. Two pieces of the same kind each get their own option."));
    card.append(
      field("Sort direction", select([["asc", "A to Z"], ["desc", "Z to A"]], it.sortDir ?? "asc", (v) => edit(it.id, (i) => (i.sortDir = v as "asc" | "desc")))),
      h("p", { class: "small" }, hasList ? "Sorts the entries of the list box it sits nearest to, by the piece picked in its menu. Drag it closer to another list box to change which one it controls." : "Add a list box first. This menu sorts the list box nearest to it."),
    );
  }
  if (it.kind === "groupbuttons") card.append(h("p", { class: "small" }, hasList ? "Makes one button per group in the list box it sits nearest to, plus All. Drag it closer to another list box to change which one it controls." : "Add a list box first. The buttons come from the group tags in the list box nearest to it."));
  if (it.kind === "tabs") card.append(h("p", { class: "small" }, hasList ? "Shows one entry of the list box it sits nearest to at a time. Tab names come from the first words piece in each entry. Drag it closer to another list box to change which one it controls." : "Add a list box first. Tabs show one entry of the list box nearest to it at a time."));
  if (!isBox(it) && k.holds !== "picture") {
    const wordsStyle = k.holds !== "none" || BUTTON_KINDS.has(it.kind) || it.kind === "search" || it.kind === "sort" || it.kind === "groupbuttons" || it.kind === "tabs";
    card.append(subh(wordsStyle ? "Typography" : "Color"));
    const st = { ...(k.st ?? {}), ...(it.st ?? {}) };
    const set = (fn: (s: NonNullable<Item["st"]>) => void) => edit(it.id, (i) => fn((i.st ??= {})));
    const ib = INNER_BASE[it.kind];
    const innerFill = !!ib?.fills;
    card.append(field("Color", select(ROLE_KEYS.map((r) => [r, ROLES[r]]), st.color ?? (BUTTON_KINDS.has(it.kind) ? "panel" : it.kind === "bars" ? "muted" : "text"), (v) => set((s) => (s.color = v as Role)))));
    if (k.holds !== "none" || it.kind === "search" || it.kind === "sort" || it.kind === "groupbuttons" || it.kind === "tabs") {
      card.append(
        field(
          "Font",
          fontSelect(st.font ?? "body", spec!.look.head, spec!.look.body, (v) =>
            set((s) => {
              if (v === "body") delete s.font;
              else s.font = v;
            }),
          ),
        ),
        field("Size (px)", number(st.size ?? ib?.size ?? (it.kind === "bars" ? 12 : spec!.look.size), FONT_SIZE[0], FONT_SIZE[1], (v) => set((s) => (s.size = v)))),
        field("Line up", select([["left", "Left"], ["center", "Center"], ["right", "Right"]], st.align ?? "left", (v) => set((s) => (s.align = v as "left")))),
        h(
          "div",
          { class: "mk-row" },
          check("Bold", BUTTON_KINDS.has(it.kind) ? st.bold !== false : !!st.bold, (v) =>
            set((s) => {
              if (BUTTON_KINDS.has(it.kind)) {
                if (v) delete s.bold;
                else s.bold = false;
              } else if (v) s.bold = true;
              else delete s.bold;
            }),
          ),
          check("Italic", !!st.italic, (v) => set((s) => (s.italic = v || undefined))),
          check("Capitals", it.kind === "bars" ? st.upper !== false : !!st.upper, (v) =>
            set((s) => {
              if (it.kind === "bars") {
                if (v) delete s.upper;
                else s.upper = false;
              } else if (v) s.upper = true;
              else delete s.upper;
            }),
          ),
        ),
      );
    }
    if (it.kind === "bars") {
      card.append(
        h(
          "div",
          { class: "mk-row" },
          field("Bar track", select(ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string]), st.barTrack ?? "line", (v) => set((s) => (s.barTrack = v as Role)))),
          field("Bar fill", select(ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string]), st.barFill ?? "accent", (v) => set((s) => (s.barFill = v as Role)))),
        ),
        h("p", { class: "small" }, "The words style above sets the bar labels. Bar track is the bar behind, and Bar fill is the colored part."),
      );
    }
    if (it.kind === "facts") {
      card.append(
        field("Label color", select(ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string]), st.labelColor ?? "muted", (v) => set((s) => (s.labelColor = v as Role)))),
        h("p", { class: "small" }, "Label color sets the words before each colon. Color above sets the words after it."),
      );
    }
    if (!BUTTON_KINDS.has(it.kind)) {
      const none: [string, string] = ["none", "None"];
      const noGrad: [string, string] = ["", "None"];
      const roleList = ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string]);
      card.append(
        subh("Fill, corners and spacing"),
        h(
          "div",
          { class: "mk-row" },
          field(
            "Fill",
            select([none, ...roleList], st.bg ?? (innerFill ? "panel" : "none"), (v) =>
              set((s) => {
                if (v === "none") {
                  delete s.gradTo;
                  if (innerFill) s.bg = "none";
                  else delete s.bg;
                } else s.bg = v as Role;
              }),
            ),
          ),
          field("Gradient to", select([noGrad, ...roleList], st.gradTo ?? "", (v) => set((s) => (v ? (s.gradTo = v as Role) : delete s.gradTo)))),
          field("Gradient angle (°)", number(st.gradAngle ?? 135, 0, 360, (v) => set((s) => (s.gradAngle = v)))),
        ),
        h(
          "div",
          { class: "mk-row" },
          field("Corners (px)", number(st.radius ?? (ib ? 200 : 0), 0, 200, (v) => set((s) => (ib || v ? (s.radius = v) : delete s.radius)))),
          field("Padding (px)", number(st.pad ?? ib?.pad ?? 0, 0, 48, (v) => set((s) => (ib || v ? (s.pad = v) : delete s.pad)))),
          ...(ib ? [field("Padding left and right (px)", number(st.padX ?? ib.padX, 0, 48, (v) => set((s) => (s.padX = v))))] : []),
          field("Line height (%)", number(st.lineH ?? 160, 100, 240, (v) => set((s) => (v === 160 ? delete s.lineH : (s.lineH = v))))),
          field("Letter spacing (px)", number(st.track ?? 0, -1, 10, (v) => set((s) => (v ? (s.track = v) : delete s.track)))),
        ),
        h("p", { class: "small" }, `Fill sits behind this piece only. Gradient runs from Fill to Gradient to at the angle. 160% line height is the base.${ib ? " On this piece the words style and these controls shape the control itself." : ""}`),
      );
    }
  }
  if (!isBox(it) && !BUTTON_KINDS.has(it.kind)) card.append(...borderControls(it));
  // A picture framed by a shape keeps the shape editor, and can drop the shape.
  if (it.kind === "shape" || it.kind === "frame" || (it.shape && PIECES[it.kind]?.holds === "picture")) {
    if (it.kind === "frame") card.append(h("p", { class: "mk-hint" }, "The frame cuts your picture to its shape. Drag its points to change it. Drop a picture on it to fill it."));
    else if (it.kind !== "shape") card.append(h("p", { class: "mk-hint" }, "This picture is framed by your shape. Remove the shape to show the whole picture."));
    card.append(
      shapeEditor(
        `mk-${it.id}`,
        it.shape,
        (next) =>
          edit(it.id, (i) => {
            if (next) i.shape = next;
            else delete i.shape;
          }),
        ROLES,
        false,
      ),
    );
  }
  if (isBox(it)) card.append(subh("Box look"), ...boxControls(it));
  if (BUTTON_KINDS.has(it.kind)) card.append(...buttonControls(it));
  if (it.repeat) card.append(listCard(it));
  // One piece at a time: across its box, or across the page when it is not in a box.
  const holderId = parentsOf(spec!.items).get(it.id);
  const holder = holderId ? item(holderId) : null;
  const place = h("div", { class: "mk-row" });
  for (const mode of ["left", "center", "right"] as const) {
    const b = h("button", { type: "button", class: "button button-quiet", "data-place": mode }, mode === "left" ? "Left" : mode === "center" ? "Center" : "Right");
    b.addEventListener("click", () => change(placeItem(spec!, it.id, mode)));
    place.append(b);
  }
  card.append(
    subh("Position and layer"),
    place,
    h("p", { class: "small" }, holder ? `Left, Center and Right place this piece inside the ${holder.kind === "listbox" ? "list box" : "box"}.` : "Left, Center and Right place this piece across the page. Center lands exactly on the middle line."),
  );
  // Its size in pixels (Tracey, 2026-12-10: grid units confused, and dragging places it, so
  // there is no place box). Sizes snap to the grid: widths in 2 fine columns (one design column),
  // heights in 8 px rows. Arrow keys still move a picked piece, and Shift with an arrow sizes it.
  const f = it.frame;
  const col = colPx(spec!.kind);
  const pos = h("div", { class: "mk-row mk-pos" });
  pos.append(
    field("Width (px)", number(Math.round(f.w * col), Math.ceil(col * FINE), Math.round(MAKER_COLS * col), (v) => change(setFrame(spec!, it.id, { ...f, w: Math.max(FINE, FINE * Math.round(v / (col * FINE))) })))),
    field("Height (px)", number(f.h * MAKER_ROW, MAKER_ROW, MAKER_ROWS_MAX * MAKER_ROW, (v) => change(setFrame(spec!, it.id, { ...f, h: Math.max(1, Math.round(v / MAKER_ROW)) })))),
    field("Turn (°)", number(it.turn ?? 0, -MAKER_TURN_MAX, MAKER_TURN_MAX, (v) => change(turnTo(spec!, it.id, v)))),
    field("Layer", number(it.layer ?? 0, -MAKER_LAYER_MAX, MAKER_LAYER_MAX, (v) => edit(it.id, (i) => (v ? (i.layer = v) : delete i.layer)))),
  );
  card.append(pos, h("p", { class: "small" }, "Higher layers draw on top, across boxes too. A box with its own layer moves the whole box and its pieces together."));
  const del = h("button", { type: "button", class: "button button-quiet" }, isBox(it) ? "Remove box and its pieces" : "Remove");
  del.addEventListener("click", () => remove(it));
  const dup = h("button", { type: "button", class: "button button-quiet" }, isBox(it) ? "Copy box and its pieces" : "Copy");
  dup.addEventListener("click", () => duplicate(it));
  card.append(h("div", { class: "mk-row" }, dup, del));
  return card;
}

// Border and shadow for any piece that is not a box or a button. Buttons keep their own Border
// and Shadow rows under Button look. A divider's border settings style its line. A picture gets
// Corners here, since it has no Fill and spacing rows. Inner controls (chips, search, sort,
// group buttons, tabs) show the border they already have, and Border None clears it.
function borderControls(it: Item): HTMLElement[] {
  const st = it.st ?? {};
  const set = (fn: (s: NonNullable<Item["st"]>) => void) => edit(it.id, (i) => fn((i.st ??= {})));
  const inner = it.kind in INNER_BASE;
  const divider = it.kind === "divider";
  const pic = PIECES[it.kind]?.holds === "picture";
  const open = st.border !== undefined || st.borderW !== undefined || st.borderStyle !== undefined || !!st.shadow || st.radius !== undefined || !!(st.sides && Object.keys(st.sides).length);
  const body: HTMLElement[] = [
    h(
      "div",
      { class: "mk-row" },
      ...borderColorField(divider ? (st.border ?? "none") : inner ? (st.border ?? "line") : st.border, spec!.look, (v) =>
        set((s) => {
          if (v === "none") {
            if (inner) s.border = "none";
            else delete s.border;
          } else s.border = v;
        }),
      ),
    ),
    h(
      "div",
      { class: "mk-row" },
      field("Border width", number(st.borderW ?? 1, 0, BORDER_WIDTH_MAX, (v) => set((s) => {
        if (inner) {
          if (s.border === undefined) s.border = "line";
          s.borderW = v;
        } else if (divider || v) s.borderW = v;
        else delete s.borderW;
      }))),
      borderStyleField(
        st.borderStyle,
        (v) => set((s) => {
          if (inner && s.border === undefined) s.border = "line";
          if (v) s.borderStyle = v;
          else delete s.borderStyle;
        }),
      ),
    ),
    ...(divider ? [] : borderSidesControls({ c: st.border, w: st.borderW, s: st.borderStyle }, st.sides, spec!.look, (sides) => set((s) => (sides ? (s.sides = sides) : delete s.sides)))),
    check("Shadow", !!st.shadow, (v) => set((s) => (v ? (s.shadow = true) : delete s.shadow))),
    ...(pic ? [field("Corners (px)", number(st.radius ?? 0, 0, 200, (v) => set((s) => (v ? (s.radius = v) : delete s.radius)))), h("p", { class: "small" }, "Corners round this picture. A shape from Your own frame cuts it to that shape instead.")] : []),
    h(
      "p",
      { class: "small" },
      divider
        ? "The line takes these border color, width and line type settings. Leave Border None to follow Color. Shadow sits on the line."
        : "Border and shadow sit around this piece. Set Border to None to turn them off. Custom color takes any color. Double and Groove show at 3 px or more.",
    ),
  ];
  return [details(divider ? "Line" : "Border and shadow", open, ...body)];
}

// Button starts: quick looks a buyer can drop on any button.
const BUTTON_STARTS: { label: string; box: BoxStyle; st: Partial<PieceStyle> }[] = [
  { label: "Pill", box: { fill: "accent", radius: 200 }, st: { color: "panel" } },
  { label: "Soft", box: { fill: "line", radius: 200 }, st: { color: "text" } },
  { label: "Outline", box: { fill: "none", line: "accent", lineW: 1, radius: 200 }, st: { color: "accent" } },
  { label: "Plain link", box: { fill: "none", radius: 0 }, st: { color: "accent", bold: false, pad: 0, padX: 0 } },
];
// A button's look (Tracey, 2026-12-12, full words controls 2026-12-24): its fill, words color
// (Color above), words style, border, corners, shadow, spacing and hover look. Profile and
// Message buttons are links styled as buttons, and take every control. Left as they are, an
// old button keeps the template's accent pill.
function buttonControls(it: Item): HTMLElement[] {
  const b = it.box ?? {};
  const st = it.st ?? {};
  const set = (fn: (s: NonNullable<Item["box"]>) => void) => edit(it.id, (i) => fn((i.box ??= {})));
  const setSt = (fn: (s: NonNullable<Item["st"]>) => void) => edit(it.id, (i) => fn((i.st ??= {})));
  const starts = h("div", { class: "mk-row" });
  for (const preset of BUTTON_STARTS) {
    const btn = h("button", { type: "button", class: "button button-quiet" }, preset.label);
    btn.addEventListener("click", () =>
      edit(it.id, (i) => {
        const keep: PieceStyle = {};
        const old = i.st ?? {};
        for (const k of ["font", "size", "italic", "upper", "align", "lineH", "track", "full", "hoverBg", "hoverColor"] as const) {
          if (old[k] !== undefined) (keep as Record<string, unknown>)[k] = old[k];
        }
        i.st = { ...keep, ...preset.st };
        i.box = structuredClone(preset.box);
      }),
    );
    starts.append(btn);
  }
  return [
    subh("Button look"),
    starts,
    h("p", { class: "small" }, "Start from one of these looks, then change anything below. Profile and Message buttons are links styled as buttons. Each prints Jcink's own address from the member number in the button's box or the list table."),
    field("Fill", select(roleOptions(true), b.fill ?? "accent", (v) => set((s) => { s.fill = v as Role; if (v === "none") delete s.gradTo; }))),
    h(
      "div",
      { class: "mk-row" },
      field("Gradient to", select([["", "None"], ...ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string])], b.gradTo ?? "", (v) => set((s) => (v ? (s.gradTo = v as Role) : delete s.gradTo)))),
      field("Gradient angle (°)", number(b.gradAngle ?? 135, 0, 360, (v) => set((s) => (s.gradAngle = v)))),
    ),
    details(
      "Border and shadow",
      b.line !== undefined || b.lineW !== undefined || b.lineStyle !== undefined || !!b.shadow || !!(b.sides && Object.keys(b.sides).length),
      h("div", { class: "mk-row" }, ...borderColorField(b.line, spec!.look, (v) => set((s) => (s.line = v)))),
      h(
        "div",
        { class: "mk-row" },
        field("Border width", number(b.lineW ?? 1, 0, BORDER_WIDTH_MAX, (v) => set((s) => (s.lineW = v)))),
        borderStyleField(b.lineStyle, (v) => set((s) => (v ? (s.lineStyle = v) : delete s.lineStyle))),
      ),
      ...borderSidesControls({ c: b.line, w: b.lineW, s: b.lineStyle }, b.sides, spec!.look, (sides) => set((s) => (sides ? (s.sides = sides) : delete s.sides))),
      check("Shadow", !!b.shadow, (v) => set((s) => (s.shadow = v || undefined))),
    ),
    field("Corners (px)", number(b.radius ?? 200, 0, 200, (v) => set((s) => (s.radius = v)))),
    h(
      "div",
      { class: "mk-row" },
      field("Hover fill", select([["", "No change"], ...ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string])], st.hoverBg ?? "", (v) => edit(it.id, (i) => { const s = (i.st ??= {}); if (v) s.hoverBg = v as Role; else delete s.hoverBg; }))),
      field("Hover words", select([["", "No change"], ...ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string])], st.hoverColor ?? "", (v) => edit(it.id, (i) => { const s = (i.st ??= {}); if (v) s.hoverColor = v as Role; else delete s.hoverColor; }))),
    ),
    subh("Words layout"),
    h(
      "div",
      { class: "mk-row" },
      field("Padding up and down (px)", number(st.pad ?? 6, 0, 48, (v) => setSt((s) => { s.pad = v; }))),
      field("Padding left and right (px)", number(st.padX ?? 16, 0, 48, (v) => setSt((s) => { s.padX = v; }))),
      field("Line height (%)", number(st.lineH ?? 160, 100, 240, (v) => setSt((s) => (v === 160 ? delete s.lineH : (s.lineH = v))))),
      field("Letter spacing (px)", number(st.track ?? 0, -1, 10, (v) => setSt((s) => (v ? (s.track = v) : delete s.track)))),
    ),
    check("Fill its width", !!st.full, (v) => setSt((s) => (v ? (s.full = true) : delete s.full))),
    h("p", { class: "small" }, "Color, Font, Size, Bold, Italic and Capitals sit above. 200 px corners make a pill, 0 a square button. Fill its width makes the button as wide as its frame, and Line up then sets where its words sit (center by default). Hover looks show on mouse over and on keyboard focus."),
  ];
}
function boxControls(it: Item): HTMLElement[] {
  const b = it.box ?? {};
  const set = (fn: (s: NonNullable<Item["box"]>) => void) => edit(it.id, (i) => fn((i.box ??= {})));
  const pic = h("input", { type: "url", placeholder: "https://", value: b.picture ?? "" });
  pic.addEventListener("change", () => set((s) => (s.picture = pic.value.trim() || undefined)));
  const out: HTMLElement[] = [
    field("Fill", select(roleOptions(true), b.fill ?? "panel", (v) => set((s) => { s.fill = v as Role; if (v === "none") delete s.gradTo; }))),
    h(
      "div",
      { class: "mk-row" },
      field("Gradient to", select([["", "None"], ...ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string])], b.gradTo ?? "", (v) => set((s) => (v ? (s.gradTo = v as Role) : delete s.gradTo)))),
      field("Gradient angle (°)", number(b.gradAngle ?? 135, 0, 360, (v) => set((s) => (s.gradAngle = v)))),
    ),
    h("p", { class: "small" }, "Gradient runs from Fill to Gradient to. A background picture covers the fill."),
    field("Background picture", pic),
    details(
      "Border and shadow",
      b.line !== undefined || b.lineW !== undefined || b.lineStyle !== undefined || !!b.shadow || !!(b.sides && Object.keys(b.sides).length),
      h("div", { class: "mk-row" }, ...borderColorField(b.line, spec!.look, (v) => set((s) => (s.line = v)))),
      h(
        "div",
        { class: "mk-row" },
        field("Border width", number(b.lineW ?? 1, 0, BORDER_WIDTH_MAX, (v) => set((s) => (s.lineW = v)))),
        borderStyleField(b.lineStyle, (v) => set((s) => (v ? (s.lineStyle = v) : delete s.lineStyle))),
      ),
      ...borderSidesControls({ c: b.line, w: b.lineW, s: b.lineStyle }, b.sides, spec!.look, (sides) => set((s) => (sides ? (s.sides = sides) : delete s.sides))),
      check("Shadow", !!b.shadow, (v) => set((s) => (s.shadow = v || undefined))),
    ),
    field("Corners (px)", number(b.radius ?? spec!.look.radius, 0, 200, (v) => set((s) => (s.radius = v)))),
    check("Draw my own shape", !!b.shape, (v) => set((s) => (v ? (s.shape = structuredClone(SHAPE_STARTS.square!.shape)) : delete s.shape))),
  ];
  if (b.shape)
    out.push(
      shapeEditor(`mk-box-${it.id}`, b.shape, (next) => set((s) => (next ? (s.shape = next) : delete s.shape)), ROLES, false),
      h("p", { class: "small" }, "The shape trims the box, its border and shadow too. Keep pieces away from its edges."),
    );
  return out;
}

// A list box's entries (TM4): one row per entry, one column per piece in it. The same table
// sits in the side panel and in a full-width window for long lists and many columns. The wide
// window adds search, pages of 50 rows, and a Copy button on each row.
function entriesEditor(it: Item, wide: boolean): HTMLElement[] {
  const rep = it.repeat!;
  const cols = listColumns(spec!, it.id);
  const out: HTMLElement[] = [];
  if (!cols.length) {
    out.push(h("p", { class: "small" }, "Add pieces into this box first, like a name, a face claim and a picture. Each one becomes a column here."));
    return out;
  }
  const memberList = memberListBoxIds(spec!).has(it.id);
  const hasMemberPic = spec!.items.some((i) => parentsOf(spec!.items).get(i.id) === it.id && i.memberPic);
  if (memberListChoice(spec!, it.id) && !hasMemberPic) {
    out.push(check("This list shows the board's members (Jcink member list)", !it.typedList, (v) => edit(it.id, (i) => (i.typedList = v ? undefined : true))));
    if (it.typedList) out.push(h("p", { class: "small" }, "Typed list: the code holds every entry you typed. Turn this on to make a member list that fills itself from the board."));
  }
  if (memberList) {
    out.push(
      h(
        "p",
        { class: "small" },
        "This list makes Jcink's two member list parts. Name, group tag, Profile and Message buttons use Jcink's Member List Row macros. Tick Pull content from a custom profile field on a content piece to use it in the card. The first entry is the card that repeats in Member List Row. The other entries stay for preview.",
      ),
    );
  }
  const memberPics = spec!.items.filter((i) => parentsOf(spec!.items).get(i.id) === it.id && i.memberPic);
  if (memberPics.length) {
    out.push(
      h(
        "p",
        { class: "small" },
        "Member account pictures are on. On the forum each card shows the listed member's own avatar. The picture columns here are sample pictures for the maker, and the printed code uses the avatar macro instead.",
      ),
    );
  }
  if (!wide) out.push(h("p", { class: "small" }, "The first entry is the one you edit on the page. Every entry uses the same layout. See it as it will look shows the finished list."));
  const q = wide ? wideQuery.trim().toLowerCase() : "";
  const indexed = rep.entries.map((e, n) => ({ e, n }));
  const filtered = q ? indexed.filter(({ e, n }) => String(n + 1) === q || cols.some((c) => (e[c.key] ?? "").toLowerCase().includes(q))) : indexed;
  if (wide) {
    const bar = h("div", { class: "mk-wide-tools" });
    const find = h("input", { type: "search", placeholder: "Find an entry", "aria-label": "Find an entry", value: wideQuery, "data-fk": "wide-entry-search" });
    find.addEventListener("input", () => {
      wideQuery = find.value;
      wideShown = WIDE_PAGE;
      openWide();
    });
    bar.append(find);
    if (q) {
      const clear = h("button", { type: "button", class: "button button-quiet" }, "Clear search");
      clear.addEventListener("click", () => {
        wideQuery = "";
        wideShown = WIDE_PAGE;
        openWide();
      });
      bar.append(clear);
    }
    out.push(bar, h("p", { class: "small" }, `Showing ${Math.min(wideShown, filtered.length)} of ${filtered.length}${q ? ` matching entries (${rep.entries.length} in all)` : " entries"}.`));
  }
  const table = h("table", { class: "mk-table" });
  table.append(h("thead", {}, h("tr", {}, ...cols.map((c) => h("th", { scope: "col" }, c.label)), h("th", {}, h("span", { class: "sr-only" }, "Copy or remove")))));
  const body = h("tbody", {});
  const rows = wide ? filtered.slice(0, wideShown) : filtered;
  for (const { e, n } of rows) {
    const tr = h("tr", {});
    for (const c of cols) {
      const inp = h("input", { type: "text", value: e[c.key] ?? "", "aria-label": `Entry ${n + 1}, ${c.label}`, "data-fk": `entry-${n}-${c.key}` });
      wireText(inp, it.id, (i) => {
        const v = c.key === "mid" ? inp.value.replace(/\D/g, "").slice(0, 9) : inp.value.trim();
        if (v) i.repeat!.entries[n]![c.key] = v;
        else delete i.repeat!.entries[n]![c.key];
      });
      tr.append(h("td", {}, inp));
    }
    const copyRow = h("button", { type: "button", class: "mk-x", "aria-label": `Copy entry ${n + 1}` }, "⧉");
    if (rep.entries.length >= MAKER_ENTRIES_MAX) copyRow.disabled = true;
    copyRow.addEventListener("click", () => edit(it.id, (i) => i.repeat!.entries.splice(n + 1, 0, { ...e })));
    const x = h("button", { type: "button", class: "mk-x", "aria-label": `Remove entry ${n + 1}` }, "×");
    if (rep.entries.length <= 1) x.disabled = true;
    x.addEventListener("click", () => edit(it.id, (i) => i.repeat!.entries.splice(n, 1)));
    tr.append(h("td", {}, copyRow, x));
    body.append(tr);
  }
  if (wide && !filtered.length) body.append(h("tr", {}, h("td", { colspan: String(cols.length + 1), class: "small" }, "No entries match those words.")));
  if (wide && filtered.length > rows.length) {
    const more = h("button", { type: "button", class: "button button-quiet" }, `Show ${WIDE_PAGE} more`);
    more.addEventListener("click", () => {
      wideShown += WIDE_PAGE;
      openWide();
    });
    body.append(h("tr", {}, h("td", { colspan: String(cols.length + 1) }, more)));
  }
  table.append(body);
  out.push(h("div", { class: "mk-table-wrap" }, table));
  const add = h("button", { type: "button", class: "button button-quiet" }, "Add an entry");
  if (rep.entries.length >= MAKER_ENTRIES_MAX) add.disabled = true;
  add.addEventListener("click", () => edit(it.id, (i) => i.repeat!.entries.push({})));
  const paste = h("textarea", { rows: "4", placeholder: cols.map((c) => c.label).join(" | ") });
  const fill = h("button", { type: "button", class: "button button-quiet" }, "Fill the table from this list");
  fill.addEventListener("click", () => {
    const list = pasteEntries(paste.value, cols);
    if (!list.length) return note("Paste one entry per line first.");
    edit(it.id, (i) => (i.repeat!.entries = list));
  });
  const file = h("input", { type: "file", accept: ".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain", "data-fk": `entry-file-${it.id}-${wide ? "wide" : "side"}` });
  file.addEventListener("change", async () => {
    const f = file.files?.[0];
    if (!f) return;
    if (f.size > 2_000_000) {
      note("That file is too large. Keep it under 2 MB.");
      file.value = "";
      return;
    }
    let rows: Record<string, string>[] = [];
    try {
      rows = pasteEntries(await f.text(), cols);
    } catch {
      note("That file could not be read.");
    }
    file.value = "";
    if (!rows.length) return note("No entries found in that file. Use one entry per row, in the table's column order.");
    if (rep.entries.some((x) => Object.keys(x).length) && !confirm("Replace the entries with the rows in this file?")) return;
    edit(it.id, (i) => (i.repeat!.entries = rows));
  });
  out.push(
    add,
    field(`Paste a list: one entry per line, its parts split by tab, comma or |, in this order: ${cols.map((c) => c.label).join(", ")}.`, paste),
    fill,
    field("Import a spreadsheet file (CSV, TSV or TXT). The first row can hold the column names. Columns import in the table's order or by their column name.", file),
  );
  return out;
}
function listCard(it: Item): HTMLElement {
  const rep = it.repeat!;
  const card = h("div", { class: "mk-list" });
  card.append(subh(`Entries (${rep.entries.length})`));
  card.append(field("Side by side", select([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], String(rep.cols), (v) => edit(it.id, (i) => (i.repeat!.cols = Number(v))))));
  card.append(...entriesEditor(it, false));
  if (listColumns(spec!, it.id).length) {
    const wide = h("button", { type: "button", class: "button button-quiet", id: "mk-wide-open" }, "Open in a wide window");
    wide.addEventListener("click", () => {
      wideFor = it.id;
      openWide();
    });
    card.append(wide);
  }
  return card;
}
function openWide(): void {
  const it = item(wideFor);
  if (!it?.repeat) return closeWide();
  let dlg = document.querySelector("#mk-wide") as HTMLDialogElement | null;
  if (!dlg) {
    wideQuery = "";
    wideShown = WIDE_PAGE;
    dlg = h("dialog", { id: "mk-wide", class: "mk-wide", "aria-label": "List entries" }) as HTMLDialogElement;
    dlg.addEventListener("close", () => {
      wideFor = null;
      dlg?.remove();
      side();
    });
    const close = h("button", { type: "button", class: "button button-quiet" }, "Close");
    close.addEventListener("click", () => dlg?.close());
    dlg.append(h("div", { class: "mk-wide-head" }, h("h2", { class: "mk-h" }, `Entries (${it.repeat.entries.length})`), close));
    dlg.append(h("div", { class: "mk-wide-body" }));
    document.body.append(dlg);
    dlg.showModal();
  }
  const body = dlg.querySelector(".mk-wide-body") as HTMLElement;
  const active = document.activeElement as HTMLElement | null;
  const fk = active && body.contains(active) ? active.getAttribute("data-fk") : null;
  const range = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement ? { start: active.selectionStart, end: active.selectionEnd } : null;
  body.replaceChildren(...entriesEditor(it, true));
  const heading = dlg.querySelector(".mk-wide-head .mk-h");
  if (heading) heading.textContent = `Entries (${it.repeat.entries.length})`;
  if (fk) {
    const again = body.querySelector(`[data-fk="${fk}"]`) as HTMLElement | null;
    if (again) {
      again.focus({ preventScroll: true });
      if (range && range.start !== null && range.end !== null && (again instanceof HTMLInputElement || again instanceof HTMLTextAreaElement)) {
        try {
          again.setSelectionRange(range.start, range.end);
        } catch {
          /* search inputs have no text selection in some browsers */
        }
      }
    }
  }
}
function closeWide(): void {
  wideFor = null;
  wideQuery = "";
  wideShown = WIDE_PAGE;
  (document.querySelector("#mk-wide") as HTMLDialogElement | null)?.close();
}

const ALIGN_BUTTONS: [AlignMode, string][] = [
  ["left", "Line up left"],
  ["hcenter", "Centers across"],
  ["right", "Line up right"],
  ["top", "Line up top"],
  ["vmiddle", "Centers down"],
  ["bottom", "Line up bottom"],
  ["sameW", "Match width"],
  ["sameH", "Match height"],
  ["spaceH", "Space across"],
  ["spaceV", "Space down"],
];
function alignCard(): HTMLElement {
  const ids = selectedIds();
  const card = h("section", { class: "mk-card", "aria-label": "Line up pieces" });
  card.append(
    h("h2", { class: "mk-h" }, `Line up ${ids.length} pieces`),
    h("p", { class: "small" }, "Ctrl or Shift and click to add or remove pieces. Only pieces in the same box line up together. The last piece picked sets Match width and Match height."),
  );
  const row = h("div", { class: "mk-row" });
  for (const [mode, label] of ALIGN_BUTTONS) {
    const b = h("button", { type: "button", class: "button button-quiet" }, label);
    if ((mode === "spaceH" || mode === "spaceV") && ids.length < 3) b.disabled = true;
    b.addEventListener("click", () => {
      if (spec) change(alignItems(spec, ids, mode));
    });
    row.append(b);
  }
  card.append(row);
  return card;
}
function adviceCard(tips: string[]): HTMLElement {
  const card = h("section", { class: "mk-card mk-advice", "aria-label": "Checks" });
  card.append(h("h2", { class: "mk-h" }, "Checks"));
  if (!tips.length) card.append(h("p", { class: "small" }, "No contrast or overflow problems found."));
  else {
    const ul = h("ul", { class: "small" });
    for (const t of tips) ul.append(h("li", {}, t));
    card.append(ul);
  }
  return card;
}

function lookCard(): HTMLElement {
  const t = spec!;
  const card = h("section", { class: "mk-card", "aria-label": "Look" });
  card.append(h("h2", { class: "mk-h" }, "Look"));
  const name = h("input", { type: "text", maxlength: String(MAKER_NAME_MAX), value: t.name, "data-fk": "template-name" });
  name.addEventListener("change", () => change({ ...t, name: name.value.replace(/[<>]/g, "").trim() }));
  card.append(field("Template name (sets the code's class prefix. Give each template its own name.)", name));
  card.append(check('Keep the "made with MuseWith" credit (taking it off adds $1)', !t.noCredit, (v) => {
    const next = { ...t };
    if (v) delete next.noCredit;
    else next.noCredit = true;
    change(next);
  }));
  // Match my skin (TM6): the colors and fonts of the skin open in the Skin Builder in this browser.
  const skin = (() => {
    try {
      return (JSON.parse(localStorage.getItem("musewith-preview-draft") ?? "null") as { spec?: unknown } | null)?.spec ?? null;
    } catch {
      return null;
    }
  })();
  const matched = skin ? lookFromSkin(skin, t.look, FONT_SET) : null;
  const colors = h("div", { class: "mk-colors" });
  for (const r of ROLE_KEYS) {
    const c = h("input", { type: "color", value: t.look.colors[r] });
    c.addEventListener("change", () => change({ ...t, look: { ...t.look, colors: { ...t.look.colors, [r]: c.value } } }));
    colors.append(field(ROLES[r], c));
  }
  card.append(subh("Colors"), colors);
  if (matched) {
    const b = h("button", { type: "button", class: "button button-quiet", id: "mk-match" }, "Match my skin");
    b.addEventListener("click", () => change({ ...t, look: matched }));
    card.append(b, h("p", { class: "small" }, "Uses the colors and fonts of the skin you have open in the Skin Builder."));
  }
  const fontPick = (value: string, put: (v: string) => void) => select(FONTS.map((f) => [f, f]), value, put);
  card.append(
    details(
      "Fonts, text size and corners",
      true,
      field("Heading font", fontPick(t.look.head, (v) => change({ ...t, look: { ...t.look, head: v } }))),
      field("Text font", fontPick(t.look.body, (v) => change({ ...t, look: { ...t.look, body: v } }))),
      h("div", { class: "mk-row" }, field("Text size (px)", number(t.look.size, 13, 18, (v) => change({ ...t, look: { ...t.look, size: v } }))), field("Box corners (px)", number(t.look.radius, 0, 40, (v) => change({ ...t, look: { ...t.look, radius: v } })))),
    ),
  );
  // The main background: the box around the whole template (Tracey, 2026-12-23).
  const m = t.look.main ?? {};
  const setMain = (fn: (x: MainBox) => void) => {
    const next: MainBox = { ...(t.look.main ?? {}) };
    fn(next);
    for (const k of Object.keys(next) as (keyof MainBox)[]) if (next[k] === undefined) delete next[k];
    const look: Look = { ...t.look };
    if (Object.keys(next).length) look.main = next;
    else delete look.main;
    change({ ...t, look });
  };
  const mainPic = h("input", { type: "url", placeholder: "https://", value: m.picture ?? "" });
  mainPic.addEventListener("change", () => setMain((x) => (x.picture = mainPic.value.trim() || undefined)));
  card.append(
    details(
      "Main background",
      !!t.look.main,
      field("Main background fill", select(roleOptions(true), m.fill ?? "bg", (v) => setMain((x) => {
        if (v === "bg") delete x.fill;
        else x.fill = v as Role | "none";
        if (v === "none") delete x.gradTo;
      }))),
      h(
        "div",
        { class: "mk-row" },
        field("Gradient to", select([["", "None"], ...ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string])], m.gradTo ?? "", (v) => setMain((x) => (v ? (x.gradTo = v as Role) : delete x.gradTo)))),
        field("Gradient angle (°)", number(m.gradAngle ?? 135, 0, 360, (v) => setMain((x) => (x.gradAngle = v)))),
      ),
      h("p", { class: "small" }, "Fill None makes the main background see-through. Gradient runs from Fill to Gradient to. A background picture covers the fill."),
      field("Main background picture", mainPic),
      h(
        "div",
        { class: "mk-row" },
        field("Main background width (px)", number(m.w ?? MAKER_WIDTH[t.kind], MAIN_WIDTH[0], MAIN_WIDTH[1], (v) => setMain((x) => (x.w = v)))),
      field("Main background height (px)", number(m.h ?? 0, MAIN_HEIGHT[0], MAIN_HEIGHT[1], (v) => setMain((x) => (v ? (x.h = v) : delete x.h)))),
      field("Main background padding (px)", number(m.pad ?? 16, MAIN_PAD[0], MAIN_PAD[1], (v) => setMain((x) => (x.pad = v)))),
      field("Main background corners (px)", number(m.radius ?? 0, MAIN_RADIUS[0], MAIN_RADIUS[1], (v) => setMain((x) => (v ? (x.radius = v) : delete x.radius)))),
    ),
    h("p", { class: "small" }, "The main background is the box around the whole template. Height 0 fits the pieces. Width 600 matches a post and 1000 a page."),
    h("div", { class: "mk-row" }, ...borderColorField(m.line, t.look, (v) => setMain((x) => (v === "none" ? delete x.line : (x.line = v))), "Main border")),
    h(
      "div",
      { class: "mk-row" },
      field("Main border width", number(m.lineW ?? 1, 0, BORDER_WIDTH_MAX, (v) => setMain((x) => (v ? (x.lineW = v) : delete x.lineW)))),
      borderStyleField(m.lineStyle, (v) => setMain((x) => (v ? (x.lineStyle = v) : delete x.lineStyle)), "Main border style"),
    ),
    ...borderSidesControls({ c: m.line, w: m.lineW, s: m.lineStyle }, m.sides, t.look, (sides) => setMain((x) => (sides ? (x.sides = sides) : delete x.sides))),
    ),
  );
  // Copy look and Paste look: take a piece's fill, border, corners, shadow and words style to another piece.
  const it = item(picked);
  const copyLookBtn = h("button", { type: "button", class: "button button-quiet", title: "Copy look takes the fill, border, corners, shadow and words style." }, "Copy look");
  copyLookBtn.disabled = !it;
  copyLookBtn.addEventListener("click", () => {
    if (!it) return;
    copiedLook = itemLook(it);
    note("Look copied. Pick another piece and choose Paste look.");
    draw();
  });
  const pasteLookBtn = h("button", { type: "button", class: "button button-quiet", title: "Paste look puts the copied look on this piece." }, "Paste look");
  pasteLookBtn.disabled = !copiedLook || !it;
  pasteLookBtn.addEventListener("click", () => {
    if (!copiedLook || !it || !spec) return;
    const look = copiedLook;
    const next = structuredClone(spec);
    next.items = next.items.map((x) => (x.id === it.id ? applyLook(x, look) : x));
    change(next);
  });
  card.append(subh("Copy look between pieces"), h("div", { class: "mk-row" }, copyLookBtn, pasteLookBtn));
  card.append(h("p", { class: "small" }, it ? "Copy look takes the fill, border, corners, shadow and words style of the picked piece. Paste look puts them on the picked piece." : "Pick a piece in the editor first, then copy its look or paste a copied look onto it."));
  return card;
}

// A small CSS-drawn thumbnail of a template for the start screen cards.
function miniPreview(t: TemplateSpec): HTMLElement {
  const wrap = h("span", { class: "mk-thumb", "aria-hidden": "true" });
  wrap.style.setProperty("--t-bg", t.look.colors.bg);
  wrap.style.setProperty("--t-panel", t.look.colors.panel);
  wrap.style.setProperty("--t-text", t.look.colors.text);
  wrap.style.setProperty("--t-muted", t.look.colors.muted);
  wrap.style.setProperty("--t-accent", t.look.colors.accent);
  wrap.style.setProperty("--t-line", t.look.colors.line);
  const maxY = Math.max(1, ...t.items.map((i) => i.frame.y + i.frame.h));
  const page = h("span", { class: `mk-thumb-page${t.kind === "post" ? " is-post" : ""}` });
  const ordered = [...t.items].sort((a, b) => Number(isBox(b)) - Number(isBox(a)));
  for (const i of ordered) {
    const k = PIECES[i.kind]!;
    const cls = isBox(i)
      ? i.kind === "listbox"
        ? "mk-thumb-box mk-thumb-list"
        : "mk-thumb-box"
      : k.holds === "picture"
        ? "mk-thumb-pic"
        : i.kind === "heading" || i.kind === "name"
          ? "mk-thumb-head"
          : i.kind === "divider"
            ? "mk-thumb-rule"
            : i.kind === "chips" || i.kind === "group" || BUTTON_KINDS.has(i.kind)
              ? "mk-thumb-chip"
              : i.kind === "subheading" || i.kind === "label" || i.kind === "faceclaim" || i.kind === "occupation"
                ? "mk-thumb-quiet"
                : "mk-thumb-text";
    const piece = h("span", { class: `mk-thumb-piece ${cls}` });
    piece.style.left = `${(i.frame.x / MAKER_COLS) * 100}%`;
    piece.style.top = `${(i.frame.y / maxY) * 100}%`;
    piece.style.width = `${(i.frame.w / MAKER_COLS) * 100}%`;
    piece.style.height = `${Math.max(2.5, (i.frame.h / maxY) * 100)}%`;
    page.append(piece);
  }
  wrap.append(page);
  return wrap;
}

// ---------- Start and output ----------

function start(kind: "post" | "page"): void {
  const name = ($("#mk-name") as HTMLInputElement).value.replace(/[<>]/g, "").trim().slice(0, MAKER_NAME_MAX);
  past.length = 0;
  future.length = 0;
  testData = false;
  clearPicked();
  keepHistory();
  spec = emptyTemplate(kind, name);
  keepDraft();
  open();
}
// The intro stays open on the start screen and folds into its compact info bar while editing.
function setEditing(on: boolean): void {
  document.body.classList.toggle("mk-editing", on);
  document.documentElement.classList.toggle("mk-editing", on);
  const intro = document.getElementById("mk-intro") as HTMLDetailsElement | null;
  if (intro) intro.open = !on;
}
function open(): void {
  closeWide();
  setModeState("edit");
  setEditing(true);
  $("#mk-start").hidden = true;
  $("#mk-app").hidden = false;
  $("#mk-drawer").scrollTop = 0;
  $("#mk-side").scrollTop = 0;
  drawer();
  draw();
  scrollEditorTop();
  void account();
}

// ---------- Saving to the account (TM6) ----------

async function api(path: string, init?: RequestInit): Promise<{ ok: boolean; status: number; data: Record<string, unknown> }> {
  try {
    const r = await fetch(path, { credentials: "same-origin", ...init, headers: { "content-type": "application/json", ...(init?.headers ?? {}) } });
    return { ok: r.ok, status: r.status, data: (await r.json().catch(() => ({}))) as Record<string, unknown> };
  } catch {
    return { ok: false, status: 0, data: { error: "No connection" } };
  }
}
async function account(): Promise<void> {
  const r = await api("/api/made");
  $("#mk-login").hidden = r.status !== 401;
  $("#mk-saved").hidden = !r.ok;
  if (!r.ok) return;
  const pick = $("#mk-open") as HTMLSelectElement;
  pick.replaceChildren(h("option", { value: "" }, "My templates"));
  for (const t of (r.data.templates as { id: string; name: string }[]) ?? []) {
    const o = h("option", { value: t.id }, t.name);
    if (t.id === savedId) o.selected = true;
    pick.append(o);
  }
  $("#mk-delete").hidden = !savedId;
}
async function save(quiet = false): Promise<boolean> {
  if (!spec) return false;
  if (!spec.name.trim()) {
    // Use the Look tab's name field, not prompt(): some browsers block prompt windows.
    sideTab = "look";
    side();
    const nameInput = document.querySelector('#mk-side [data-fk="template-name"]') as HTMLInputElement | null;
    if (nameInput) {
      nameInput.focus();
      nameInput.scrollIntoView({ block: "center" });
    }
    note(quiet ? "Type a template name in the Look tab under Template name, then choose Get the code again." : "Type a template name in the Look tab under Template name, then choose Save to my account again.");
    return false;
  }
  const body = JSON.stringify({ id: savedId ?? undefined, name: spec.name, spec });
  if (new Blob([body]).size > ACCOUNT_MAX_BYTES) {
    note("This template is over the 200 KB account limit. Shorten the lists, or use Save a template file and open it later.");
    return false;
  }
  const r = await api("/api/made", { method: "POST", body });
  if (!r.ok) {
    note(String(r.data.error ?? "It could not be saved."));
    return false;
  }
  savedId = String(r.data.id);
  if (!quiet) note("Saved to your account.");
  await account();
  return true;
}
async function openSaved(id: string): Promise<void> {
  if (!id) return;
  if (spec?.items.length && !confirm("Open this saved template? Your current one is saved in this browser first.")) return;
  const r = await api(`/api/made/${encodeURIComponent(id)}`);
  if (!r.ok) return note(String(r.data.error ?? "It could not be opened."));
  const t = upgradeTemplate(r.data.spec) as TemplateSpec;
  if (checkTemplate(t, FONT_SET)) return note("This template can't be opened here.");
  if (spec?.items.length) keepCopy(spec);
  savedId = id;
  past.length = 0;
  future.length = 0;
  testData = false;
  clearPicked();
  keepHistory();
  spec = t;
  keepDraft();
  open();
}

function startNote(words: string): void {
  const n = $("#mk-start-note");
  n.textContent = words;
  n.hidden = !words;
}
const dateWords = (iso: string): string => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
};
function renderCopies(): void {
  const wrap = document.querySelector("#mk-local-wrap") as HTMLElement | null;
  const list = document.querySelector("#mk-local-list") as HTMLElement | null;
  if (!wrap || !list) return;
  const copies = readCopies();
  wrap.hidden = !copies.length;
  list.replaceChildren();
  for (const c of copies) {
    const row = h("div", { class: "mk-local-row" });
    const openBtn = h("button", { type: "button", class: "button button-quiet", "data-copy": c.id }, `Open ${c.name || "Untitled template"}`);
    openBtn.addEventListener("click", () => {
      const fresh = readCopies().find((x) => x.id === c.id);
      if (!fresh) return;
      if (spec?.items.length && !confirm("Open this saved copy? Your current template is saved in this browser first.")) return;
      if (spec?.items.length) keepCopy(spec);
      openTemplate(structuredClone(fresh.spec), `Opened ${fresh.name}.`);
    });
    const rename = h("button", { type: "button", class: "button button-quiet", "aria-label": `Rename saved copy ${c.name}` }, "Rename");
    rename.addEventListener("click", () => {
      const inp = h("input", { type: "text", maxlength: String(MAKER_NAME_MAX), value: c.name, "aria-label": "Saved copy name" });
      const saveBtn = h("button", { type: "button", class: "button button-quiet" }, "Save name");
      const apply = () => {
        const nm = inp.value.replace(/[<>]/g, "").trim().slice(0, MAKER_NAME_MAX) || "Untitled template";
        const list = readCopies().map((x) => (x.id === c.id ? { ...x, name: nm, spec: { ...x.spec, name: nm === "Untitled template" ? "" : nm } } : x));
        writeCopies(list);
        renderCopies();
        startNote(`Renamed the saved copy to ${nm}.`);
      };
      saveBtn.addEventListener("click", apply);
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          apply();
        }
      });
      row.replaceChild(inp, openBtn);
      rename.replaceWith(saveBtn);
      inp.focus();
    });
    const del = h("button", { type: "button", class: "button button-quiet", "aria-label": `Delete saved copy ${c.name}` }, "Delete");
    del.addEventListener("click", () => {
      if (!confirm(`Delete the saved copy "${c.name}" from this browser?`)) return;
      writeCopies(readCopies().filter((x) => x.id !== c.id));
      renderCopies();
    });
    row.append(openBtn, h("span", { class: "small" }, dateWords(c.at)), rename, del);
    list.append(row);
  }
}
function openTemplate(t: TemplateSpec, message = ""): void {
  spec = t;
  savedId = null;
  past.length = 0;
  future.length = 0;
  testData = false;
  clearPicked();
  startNote("");
  keepDraft();
  keepHistory();
  open();
  if (message) note(message);
}
const fileBase = (t: TemplateSpec) => (t.name || "template").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase() || "template";
function downloadText(filename: string, text: string, type = "text/plain"): void {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = h("a", { href: url, download: filename });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function exportTemplateFile(): void {
  if (!spec) return;
  downloadText(`${fileBase(spec)}-template.json`, JSON.stringify({ app: "musewith-template", v: MAKER_VERSION, spec }, null, 2), "application/json");
  note("Template file saved. Open it here or on another computer.");
}
async function importTemplateFile(file: File): Promise<void> {
  const show = (words: string) => ($("#mk-app").hidden ? startNote(words) : note(words));
  if (file.size > 4_000_000) return show("That template file is too large. Keep it under 4 MB.");
  try {
    const raw = JSON.parse(await file.text()) as unknown;
    const t = upgradeTemplate(raw && typeof raw === "object" && "spec" in raw ? (raw as { spec?: unknown }).spec : raw) as TemplateSpec;
    const bad = checkTemplate(t, FONT_SET);
    if (bad) return show(`That file is not a template this maker can open: ${bad}.`);
    if (spec?.items.length && !confirm("Open this template file? Your current template is saved in this browser first.")) return;
    if (spec?.items.length) keepCopy(spec);
    const name = t.name || "template";
    openTemplate(structuredClone(t), `Opened ${name} from the file.`);
  } catch {
    show("That file could not be read as a template.");
  }
}

function wire(): void {
  root = $("#mk-host").attachShadow({ mode: "open" });
  wireStage();
  const setTop = () => {
    const bar = document.querySelector(".topbar") as HTMLElement | null;
    document.documentElement.style.setProperty("--mk-top", `${Math.round(bar?.getBoundingClientRect().height ?? 61)}px`);
  };
  setTop();
  window.addEventListener("resize", setTop);
  $("#mk-post").addEventListener("click", () => start("post"));
  for (const [key, st] of Object.entries(STARTERS)) {
    const t = starterTemplate(key);
    const b = h(
      "button",
      { type: "button", class: "mk-tpl-card", "data-starter": key, title: `Start from ${st.label}` },
      t ? miniPreview(t) : "",
      h("span", { class: "mk-tpl-name" }, st.label),
    );
    b.addEventListener("click", () => {
      start(st.kind);
      if (spec) change({ ...starterTemplate(key, spec.name)! }, { quiet: true });
      scrollEditorTop();
    });
    $(st.free ? (st.kind === "page" ? "#mk-free-pages" : "#mk-free-posts") : "#mk-starters").append(b);
  }
  $("#mk-page").addEventListener("click", () => start("page"));
  $("#mk-undo").addEventListener("click", undo);
  $("#mk-redo").addEventListener("click", redo);
  $("#mk-new").addEventListener("click", () => {
    if (spec?.items.length && !confirm("Start a new template? Your current one will be saved in this browser.")) return;
    if (spec?.items.length && !keepCopy(spec)) note("This browser could not keep a copy. Use Save a template file before starting a new one.");
    spec = null;
    savedId = null;
    past.length = 0;
    future.length = 0;
    testData = false;
    clearPicked();
    closeWide();
    keepDraft();
    keepHistory();
    startNote("");
    $("#mk-app").hidden = true;
    $("#mk-start").hidden = false;
    setEditing(false);
    setModeState("edit");
    renderCopies();
    scrollEditorTop();
  });
  // The File menu closes after a choice, on Escape, or on a click outside it.
  const fileMenu = document.getElementById("mk-file-menu") as HTMLDetailsElement;
  document.addEventListener("click", (e) => {
    if (fileMenu.open && !fileMenu.contains(e.target as Node)) fileMenu.open = false;
  });
  fileMenu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      fileMenu.open = false;
      (fileMenu.querySelector("summary") as HTMLElement | null)?.focus();
    }
  });
  fileMenu.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => (fileMenu.open = false)));
  for (const [key, id] of MODE_BUTTONS) {
    document.getElementById(id)?.addEventListener("click", () => {
      if (!spec || mode === key) return;
      setModeState(key);
      draw();
    });
  }
  const testBtn = $("#mk-test");
  testBtn.addEventListener("click", () => {
    testData = !testData;
    draw();
  });
  $("#mk-export").addEventListener("click", exportTemplateFile);
  $("#mk-local-save").addEventListener("click", () => {
    if (!spec) return;
    if (!keepCopy(spec)) return note("Add a piece first, then save a copy.");
    note("Saved a copy in this browser.");
  });
  const fileInput = $("#mk-file-open") as HTMLInputElement;
  const pickFile = () => fileInput.click();
  $("#mk-import-start").addEventListener("click", pickFile);
  $("#mk-import-app").addEventListener("click", pickFile);
  fileInput.addEventListener("change", () => {
    const f = fileInput.files?.[0];
    fileInput.value = "";
    if (f) void importTemplateFile(f);
  });
  const codeDlg = document.getElementById("mk-code") as HTMLDialogElement;
  // The template maker is never free (Tracey, 2026-12-28): $5 per template. Get the code saves
  // the template to the account, then the server prints the code only once it is paid for. A
  // paid template stays unlocked through later edits.
  const buyView = (words: string, buy: "buy" | "login" | "none") => {
    $("#mk-code-body").hidden = true;
    $("#mk-buy").hidden = false;
    $("#mk-buy-words").textContent = words;
    $("#mk-buy-btn").hidden = buy !== "buy";
    $("#mk-buy-login").hidden = buy !== "login";
    if (!codeDlg.open) codeDlg.showModal();
  };
  const openCode = async (session = "") => {
    if (!spec) return;
    const me = await api("/api/made");
    if (me.status === 401) return buyView("Each template's code is $5. Log in to buy it. Your draft stays in this browser.", "login");
    if (!(await save(true)) || !savedId) return;
    const r = await api(`/api/made/${encodeURIComponent(savedId)}/code${session ? `?session=${encodeURIComponent(session)}` : ""}`);
    if (r.status === 402) {
      const cents = Number(r.data.price ?? 500);
      const words = r.data.upgrade
        ? `Taking the credit off this template costs $${(cents / 100).toFixed(2)} more. Turn the credit back on in the Look tab to get the code with it at no charge.`
        : `This template's code is $${(cents / 100).toFixed(2)}${spec.noCredit ? ", with the credit taken off" : ""}. You pay once for this template, and later edits to it stay unlocked.`;
      return buyView(`${words}${session ? " Your payment is still on its way. Try Get the code again in a minute." : ""}`, "buy");
    }
    if (!r.ok) return buyView(String(r.data.error ?? "The code could not load. Please try again."), "none");
    $("#mk-buy").hidden = true;
    $("#mk-code-body").hidden = false;
    const printed = { code: String(r.data.code ?? ""), memberList: (r.data.memberList as { header: string; rows: string } | null) ?? null };
    fillCodeDlg(printed);
    const code = printed.memberList ? `${printed.memberList.header}\n${printed.memberList.rows}` : printed.code;
    const problems = jcinkProblems(code);
    const p = $("#mk-problems");
    p.textContent = problems.length ? `Jcink may change these on save: ${problems.join(", ")}. Reword them to be safe.` : "";
    p.hidden = !problems.length;
    if (!codeDlg.open) codeDlg.showModal();
  };
  $("#mk-get").addEventListener("click", () => void openCode());
  $("#mk-buy-btn").addEventListener("click", async () => {
    if (!savedId) return;
    const btn = $("#mk-buy-btn") as HTMLButtonElement;
    btn.disabled = true;
    const r = await api(`/api/made/${encodeURIComponent(savedId)}/checkout`, { method: "POST" });
    btn.disabled = false;
    if (r.ok && r.data.paid) return void openCode();
    if (r.ok && typeof r.data.url === "string") return void (location.href = r.data.url);
    $("#mk-buy-words").textContent = String(r.data.error ?? "Checkout could not start. Please try again.");
  });
  // Back from Stripe: ?made=<id>&paid=<session> opens that saved template and its code.
  {
    const q = new URLSearchParams(location.search);
    const made = q.get("made") ?? "";
    if (/^[\w-]{1,40}$/.test(made)) {
      history.replaceState(null, "", location.pathname);
      void (async () => {
        if (savedId !== made) await openSaved(made);
        if (savedId === made && q.get("paid")) await openCode(q.get("paid") ?? "");
      })();
    }
  }
  document.getElementById("mk-code-close")?.addEventListener("click", () => codeDlg.close());
  codeDlg.addEventListener("click", (e) => {
    if (e.target === codeDlg) codeDlg.close();
  });
  // Copy one code box. A template with member account pictures has two copy buttons.
  const wireCopy = (btnId: string, fieldId: string, statusId: string, label: string) => {
    $(`#${btnId}`).addEventListener("click", async () => {
      const field = document.getElementById(fieldId) as HTMLTextAreaElement;
      const status = document.getElementById(statusId);
      const btn = document.getElementById(btnId) as HTMLButtonElement;
      try {
        await navigator.clipboard.writeText(field.value);
        if (status) status.textContent = "Copied. Paste it where the directions say.";
        btn.textContent = "Copied";
        setTimeout(() => {
          if (btn.textContent === "Copied") btn.textContent = label;
        }, 2000);
      } catch {
        field.select();
        if (status) status.textContent = "Selected. Press Ctrl+C or Cmd+C to copy.";
      }
    });
  };
  wireCopy("mk-copy", "mk-code-out", "mk-copy-status", "Copy the code");
  wireCopy("mk-copy-head", "mk-code-head", "mk-copy-head-status", "Copy the Part 1 code");
  wireCopy("mk-copy-rows", "mk-code-rows", "mk-copy-rows-status", "Copy the Part 2 code");
  // Remove the HTML notes from the code boxes shown, so Copy takes the clean code. Jcink's
  // member list macros are kept by stripHtmlComments.
  document.getElementById("mk-code-strip")?.addEventListener("click", () => {
    for (const id of ["mk-code-out", "mk-code-head", "mk-code-rows"]) {
      const field = document.getElementById(id) as HTMLTextAreaElement | null;
      if (field) field.value = stripHtmlComments(field.value);
    }
    const btn = document.getElementById("mk-code-strip") as HTMLButtonElement | null;
    if (btn) {
      btn.disabled = true;
      btn.textContent = "HTML comments removed";
    }
    const status = document.getElementById("mk-code-strip-status");
    if (status) status.textContent = "Copy or download the code now. Jcink's member list macros stay.";
  });
  $("#mk-download").addEventListener("click", () => {
    if (!spec) return;
    const parts = document.getElementById("mk-code-split");
    const headOut = document.getElementById("mk-code-head") as HTMLTextAreaElement | null;
    const rowsOut = document.getElementById("mk-code-rows") as HTMLTextAreaElement | null;
    const out = document.getElementById("mk-code-out") as HTMLTextAreaElement | null;
    const split = !!parts && !parts.hidden;
    // Download what the code window shows, so Remove HTML comments applies here too.
    const text = split
      ? `Part 1: Member List Headers\nPaste in Admin CP, Skins and Templates, HTML Templates, Member List Headers.\n\n${headOut?.value ?? ""}\n\nPart 2: Member List Row\nPaste in Admin CP, Skins and Templates, HTML Templates, Member List Row.\n\n${rowsOut?.value ?? ""}`
      : out?.value || printTemplate(spec).code;
    downloadText(`${fileBase(spec)}.txt`, text);
  });
  $("#mk-save").addEventListener("click", () => void save());
  $("#mk-open").addEventListener("change", () => {
    fileMenu.open = false;
    void openSaved(($("#mk-open") as HTMLSelectElement).value);
  });
  $("#mk-delete").addEventListener("click", async () => {
    if (!savedId || !confirm("Delete the saved copy from your account? The one on screen stays.")) return;
    const r = await api(`/api/made/${encodeURIComponent(savedId)}`, { method: "DELETE" });
    if (!r.ok) return note(String(r.data.error ?? "It could not be deleted."));
    savedId = null;
    note("Deleted from your account.");
    await account();
  });
  renderCopies();
  const draft = readDraft();
  if (draft) {
    spec = draft;
    readHistory();
    open();
    updateUndo();
  }
}

if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", wire);
