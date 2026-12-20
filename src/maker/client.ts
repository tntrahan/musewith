// The template maker page (docs/template-maker-plan.md, TM3 to TM6): musewith.app/templates/maker/.
// Page source: scripts/site-pages/maker.html. Bundled by scripts/build-template-pages.ts into
// site/templates/maker/maker.js.
//
// The template draws in a shadow root with the exact code the buyer copies (printTemplate), plus
// edit marks. Click a piece to pick it, drag it to move, drag its corner dot to resize. Arrow
// keys move the picked piece one step, Shift and an arrow resizes it. Everything snaps to the
// grid. A box carries the pieces on it. The draft stays in this browser.

import fontsFile from "../../library/fonts.json";
import { jcinkProblems } from "../lite/edit";
import { shapeEditor } from "../editor/panel/shape-editor";
import { SHAPE_STARTS } from "../shapes/shape";
import {
  addPiece,
  checkTemplate,
  DRAWER_GROUPS,
  emptyTemplate,
  FONT_SIZE,
  isBox,
  BUTTON_KINDS,
  listColumns,
  listForTool,
  MAKER_COLS,
  MAKER_ROW,
  MAKER_ROWS_MAX,
  MAKER_TURN_MAX,
  MAKER_LAYER_MAX,
  colPx,
  MAKER_ENTRIES_MAX,
  MAKER_NAME_MAX,
  MAKER_WIDTH,
  pasteEntries,
  PIECES,
  printTemplate,
  removeItem,
  ROLE_KEYS,
  ROLES,
  setFrame,
  copyItem,
  parentsOf,
  lookFromSkin,
  STARTERS,
  starterTemplate,
  type Item,
  type Role,
  type TemplateSpec,
} from "./spec";

const FONTS: string[] = (fontsFile as { groups: { fonts: string[] }[] }).groups.flatMap((g) => g.fonts);
const FONT_SET = new Set(FONTS);
const DRAFT = "musewith-maker-draft";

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
let view: "edit" | "look" = "edit";
let phone = false;
let lockSide = false; // while typing: redraw the page, keep the side panel and its focus
let wideFor: string | null = null; // the list box open in the wide entries window
const past: string[] = [];
const future: string[] = [];

function readDraft(): TemplateSpec | null {
  try {
    const raw = localStorage.getItem(DRAFT);
    if (!raw) return null;
    const t = JSON.parse(raw) as TemplateSpec;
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
.mk-tools { position: absolute; z-index: 20; display: flex; gap: 2px; padding: 3px; background: #1f2937; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, .25); font: 13px/1 system-ui, sans-serif; }
.mk-tools button { min-width: 30px; height: 28px; padding: 0 7px; border: 0; border-radius: 5px; background: transparent; color: #fff; font: inherit; cursor: pointer; }
.mk-tools button:hover:not(:disabled), .mk-tools button:focus-visible { background: #374151; }
.mk-tools button:disabled { opacity: .35; cursor: default; }
.mk-tools [data-tool="grip"] { cursor: grab; touch-action: none; }
[data-mi] { outline: 1px dashed rgba(60, 60, 60, .25); outline-offset: -1px; cursor: move; touch-action: none; }
[data-mi].mk-sel { outline: 2px solid #2563eb; outline-offset: -2px; z-index: 5; }
[data-mi].mk-join { outline: 2px dashed #16a34a; outline-offset: -2px; background-color: rgba(22, 163, 74, .06); }
.mk-handle { position: absolute; width: 14px; height: 14px; border-radius: 50%; background: #2563eb; border: 2px solid #fff; cursor: nwse-resize; z-index: 6; }
.mk-grid-lines { background-image: linear-gradient(to right, rgba(37, 99, 235, .07) 1px, transparent 1px); background-size: calc(100% / ${MAKER_COLS}) 100%; }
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
let root: ShadowRoot;
let fontsLink: HTMLLinkElement | null = null;

function draw(): void {
  if (!spec) return;
  const host = $("#mk-host");
  const sample = view === "look" && spec.kind === "post";
  host.style.width = phone ? "375px" : `${MAKER_WIDTH[spec.kind] + (sample ? 206 : 2)}px`;
  const out = printTemplate(spec, { edit: view === "edit" });
  // Fonts load in the page: a shadow root ignores @font-face from its own styles.
  const href = `https://fonts.googleapis.com/css2?${[...new Set([spec.look.head, spec.look.body])].map((f) => `family=${f.replace(/ /g, "+")}:ital,wght@0,400;0,700;1,400`).join("&")}&display=swap`;
  if (!fontsLink) {
    fontsLink = h("link", { rel: "stylesheet", href });
    document.head.append(fontsLink);
  } else if (fontsLink.href !== href) fontsLink.href = href;
  const empty = spec.items.length ? "" : `<p class="mk-empty">Your ${spec.kind === "post" ? "post" : "page"} is empty. Add a box or a piece from the list on the left.</p>`;
  const html = out.html.replace(`<div class="${prefix()}-grid">`, `<div class="${prefix()}-grid${view === "edit" ? " mk-grid-lines" : ""}">${empty}`);
  root.innerHTML = `<style>${out.css}\n${view === "edit" ? EDIT_CSS : sample ? POST_CSS : ""}</style>${sample ? inPost(html) : html}`;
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
  if (view === "edit" && picked) {
    const el = root.querySelector(`[data-mi="${picked}"]`);
    if (el) {
      el.classList.add("mk-sel");
      // Outside the piece, like the toolbar: a shaped piece has a mask that would cut it off.
      const host = $("#mk-host").getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const dot = h("span", { class: "mk-handle", "data-handle": "1", "aria-hidden": "true" });
      dot.style.left = `${r.right - host.left - 7}px`;
      dot.style.top = `${r.bottom - host.top - 7}px`;
      root.append(dot);
      root.append(toolbar(el, item(picked)!));
    } else picked = null;
  }
  if (!lockSide) side();
  updateUndo();
  const code = $("#mk-code-out") as HTMLTextAreaElement;
  if (!$("#mk-code").hidden) code.value = printTemplate(spec).code;
}
const prefix = () => printTemplate({ ...spec!, items: [] }).html.match(/class="([^"]+)"/)![1]!;

// The picked piece's toolbar (Tracey, 2026-12-10, like the Skin Builder's): turn, layers, copy
// and remove. It sits above the piece, upright even when the piece is turned. Drag the middle
// turn button to turn freely (5 degree steps, Shift for 1).
function toolbar(el: Element, it: Item): HTMLElement {
  const b = (tool: string, words: string, label: string, off = false) => {
    const x = h("button", { type: "button", "data-tool": tool, "aria-label": label, title: label }, words);
    if (off) x.disabled = true;
    return x;
  };
  const turn = it.turn ?? 0;
  const layer = it.layer ?? 0;
  const bar = h(
    "div",
    { class: "mk-tools", role: "toolbar", "aria-label": "Piece tools" },
    b("left", "↺", "Turn left 15 degrees"),
    b("grip", `${turn}°`, "Drag to turn. Hold Shift for small steps"),
    b("right", "↻", "Turn right 15 degrees"),
    b("forward", "▲", "Bring forward", layer >= MAKER_LAYER_MAX),
    b("back", "▼", "Send back", layer <= -MAKER_LAYER_MAX),
    b("copy", "⧉", isBox(it) ? "Copy box and its pieces" : "Copy"),
    b("delete", "🗑", isBox(it) ? "Remove box and its pieces" : "Remove"),
  );
  const host = $("#mk-host").getBoundingClientRect();
  const r = el.getBoundingClientRect();
  bar.style.left = `${Math.max(0, r.left - host.left)}px`;
  bar.style.top = `${Math.max(0, r.top - host.top - 40)}px`;
  return bar;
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

// The grid's columns and rows, measured, so a pointer maps to a cell.
function gridAt(): { left: number; top: number; col: number; rows: number[] } | null {
  const grid = root.querySelector(`.${prefix()}-grid`) as HTMLElement | null;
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
  return { left: r.left, top: r.top, col: r.width / MAKER_COLS, rows };
}
function rowAt(g: { top: number; rows: number[] }, clientY: number): number {
  const y = clientY - g.top;
  if (y < 0) return 0;
  let i = 0;
  while (i + 1 < g.rows.length && g.rows[i + 1]! <= y) i++;
  // Past the last row: count on in 8 px steps.
  const last = g.rows.length ? g.rows[g.rows.length - 1]! : 0;
  return y > last + 8 && i === g.rows.length - 1 ? i + Math.floor((y - last) / 8) : i;
}

// A picture let go over a shape piece fills it: the shape becomes the picture's frame
// (Tracey, 2026-12-10). The picture takes the shape's place, size, turn and layer, and the
// shape piece goes. Only within one box, where both sit on the same grid.
function framed(t: TemplateSpec, id: string): TemplateSpec {
  const pic = t.items.find((i) => i.id === id);
  if (!pic || PIECES[pic.kind]?.holds !== "picture") return t;
  const home = (i: Item) => parentsOf(t.items).get(i.id);
  // The shape the picture covers most, when it covers at least a quarter of it. Not the
  // picture's middle: a picture taller than a small shape near the top of the page is held on
  // the page, so its middle lands below the shape (Tracey, 2026-12-12).
  const f = pic.frame;
  const cover = (i: Item) => Math.max(0, Math.min(f.x + f.w, i.frame.x + i.frame.w) - Math.max(f.x, i.frame.x)) * Math.max(0, Math.min(f.y + f.h, i.frame.y + i.frame.h) - Math.max(f.y, i.frame.y));
  const under = t.items
    .filter((i) => (i.kind === "shape" || (i.kind === "frame" && i.id !== pic.id)) && home(i) === home(pic) && cover(i) >= (i.frame.w * i.frame.h) / 4)
    .sort((a, b) => cover(a) - cover(b));
  const sh = under[under.length - 1];
  if (!sh) return t;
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
  root.querySelectorAll(".mk-join").forEach((x) => x.classList.remove("mk-join"));
  const hint = $("#mk-drop");
  const it = id ? item(id) : null;
  if (!id || !it || isBox(it) || !spec) {
    hint.hidden = true;
    hint.textContent = "";
    return;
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
  let drag: { id: string; resize: boolean; sx: number; sy: number; row0: number; f0: Item["frame"]; g: NonNullable<ReturnType<typeof gridAt>>; base: TemplateSpec; moved: boolean } | null = null;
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
    const el = t.closest("[data-handle]") && picked ? root.querySelector(`[data-mi="${picked}"]`) : t.closest("[data-mi]");
    if (!el) {
      picked = null;
      dropMark(null);
      draw();
      return;
    }
    const id = el.getAttribute("data-mi")!;
    const g = gridAt();
    const it = item(id);
    if (!g || !it) return;
    e.preventDefault();
    picked = id;
    drag = { id, resize: !!t.closest("[data-handle]"), sx: e.clientX, sy: e.clientY, row0: rowAt(g, e.clientY), f0: { ...it.frame }, g, base: spec, moved: false };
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
    const dc = Math.round((e.clientX - drag.sx) / drag.g.col);
    const dr = rowAt(drag.g, e.clientY) - drag.row0;
    const f = drag.f0;
    const next = drag.resize ? { ...f, w: Math.max(1, f.w + dc), h: Math.max(1, f.h + dr) } : { ...f, x: Math.max(0, Math.min(MAKER_COLS - f.w, f.x + dc)), y: Math.max(0, f.y + dr) };
    const cur = item(drag.id)!.frame;
    if (next.x === cur.x && next.y === cur.y && next.w === cur.w && next.h === cur.h) return;
    drag.moved = true;
    spec = setFrame(drag.base, drag.id, next);
    draw();
    dropMark(drag.id);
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
    if (!d.moved) return;
    const done = d.resize ? spec : framed(spec, d.id);
    spec = d.base;
    if (change(done) && leavingList(d.base, done, d.id)) note("This piece left the list box. Its entry words are still in the table, but they no longer show.");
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
      remove(it);
      return;
    }
    if (e.key === "Escape") {
      picked = null;
      draw();
      return;
    }
    const step: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const s = step[e.key];
    if (!s) return;
    e.preventDefault();
    const f = it.frame;
    change(setFrame(spec, it.id, e.shiftKey ? { ...f, w: f.w + s[0], h: f.h + s[1] } : { ...f, x: f.x + s[0], y: f.y + s[1] }));
  });
}

function undo(): void {
  const prev = past.pop();
  if (!prev || !spec) return;
  future.push(JSON.stringify(spec));
  spec = JSON.parse(prev) as TemplateSpec;
  keepDraft();
  draw();
}
function redo(): void {
  const next = future.pop();
  if (!next || !spec) return;
  past.push(JSON.stringify(spec));
  spec = JSON.parse(next) as TemplateSpec;
  keepDraft();
  draw();
}
function remove(it: Item): void {
  if (!spec) return;
  picked = null;
  change(removeItem(spec, it.id));
}
function duplicate(it: Item): void {
  if (!spec) return;
  const out = copyItem(spec, it.id);
  if (!out) return;
  if (change(out.t)) {
    picked = out.id;
    draw();
  }
}

// ---------- Drawer ----------

function drawer(): void {
  const box = $("#mk-drawer");
  box.replaceChildren(h("h2", { class: "mk-h" }, "Add"));
  for (const g of DRAWER_GROUPS) {
    const list = h("div", { class: "mk-drawer-group" });
    for (const [kind, k] of Object.entries(PIECES)) {
      if (!k.groups.includes(g)) continue;
      const b = h("button", { type: "button", class: "button button-quiet mk-add", "data-kind": kind }, k.label);
      b.addEventListener("click", () => {
        if (!spec) return;
        // Into the picked box, or the box the picked piece rides on.
        const at = item(picked);
        const into = at && isBox(at) ? at : item(parentsOf(spec.items).get(picked ?? "") ?? null);
        const { t, id } = addPiece(spec, kind, into);
        if (change(t)) {
          picked = id;
          draw();
        }
      });
      list.append(b);
    }
    box.append(h("details", { open: "" }, h("summary", {}, g), list));
  }
  box.append(h("p", { class: "small" }, "Pick a box first to add pieces into it. Every piece works in any kind of template."));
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
    updateUndo();
  });
}

function side(): void {
  const panel = $("#mk-side");
  const keep = panel.scrollTop;
  const active = document.activeElement as HTMLElement | null;
  const key = active && panel.contains(active) ? active.getAttribute("data-fk") : null;
  const range = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement ? { start: active.selectionStart, end: active.selectionEnd } : null;
  panel.replaceChildren();
  if (!spec) return;
  const it = item(picked);
  panel.append(it ? pieceCard(it) : h("p", { class: "small mk-hint" }, "Click a piece or a box to change it. Drag it to move it. Drag its corner dot to resize it."));
  panel.append(lookCard());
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

function pieceCard(it: Item): HTMLElement {
  const k = PIECES[it.kind]!;
  const card = h("section", { class: "mk-card", "aria-label": k.label });
  card.append(h("h2", { class: "mk-h" }, k.label));
  if (k.holds === "words" || k.holds === "lines" || k.holds === "link" || k.holds === "member") {
    const area = h("textarea", { rows: k.holds === "lines" || it.kind === "text" || it.kind === "posttext" ? "5" : "2", maxlength: "4000" });
    area.value = it.text ?? k.text ?? "";
    wireText(area, it.id, (i) => (i.text = area.value));
    const hint = { lines: " One per line.", words: it.kind === "chips" ? " Split them with commas." : "", link: "", member: "", picture: "", none: "" }[k.holds];
    card.append(field(`Words.${hint}`, area));
    if (k.holds === "words" || k.holds === "lines") card.append(h("p", { class: "small" }, "Wrap words in **two stars** for bold or *one star* for italic. Three stars make both."));
    if (it.kind === "bars") card.append(h("p", { class: "small" }, 'Write each bar as "Label: 70" for 70%.'));
    if (it.kind === "facts") card.append(h("p", { class: "small" }, 'Write each fact as "Label: words".'));
  }
  if (k.holds === "picture") {
    const src = h("input", { type: "url", placeholder: "https://", value: it.src ?? "" });
    src.addEventListener("change", () => edit(it.id, (i) => (i.src = src.value.trim())));
    card.append(field("Picture address", src));
  }
  if (k.holds === "member") {
    const inList = (() => {
      const p = parentsOf(spec!.items).get(it.id);
      return !!p && item(p)?.kind === "listbox";
    })();
    const what = it.kind === "profilebtn" ? "opens the member's profile" : "starts a message to the member";
    if (inList) card.append(h("p", { class: "small" }, `This button ${what}. Each entry's member number goes in the list's table, under Member number.`));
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
    const parents = parentsOf(spec!.items);
    const optKinds: string[] = [];
    if (listId) {
      for (const k of spec!.items) {
        if (parents.get(k.id) !== listId) continue;
        const holds = PIECES[k.kind]!.holds;
        if ((holds === "words" || holds === "lines") && !optKinds.includes(k.kind)) optKinds.push(k.kind);
      }
    }
    for (const ok of optKinds) {
      const label = PIECES[ok]!.label;
      const inp = h("input", { type: "text", maxlength: "80", value: it.sortNames?.[ok] ?? label });
      inp.addEventListener("change", () =>
        edit(it.id, (i) => {
          const names = { ...(i.sortNames ?? {}) };
          const val = inp.value.trim();
          if (val && val !== label) names[ok] = val;
          else delete names[ok];
          i.sortNames = Object.keys(names).length ? names : undefined;
        }),
      );
      card.append(field(`${label} option words`, inp));
    }
    if (optKinds.length) card.append(h("p", { class: "small" }, "Shown in the sort menu for each piece. Leave one empty or as its piece name for the default."));
    card.append(
      field("Sort direction", select([["asc", "A to Z"], ["desc", "Z to A"]], it.sortDir ?? "asc", (v) => edit(it.id, (i) => (i.sortDir = v as "asc" | "desc")))),
      h("p", { class: "small" }, hasList ? "Sorts the entries of the list box it sits nearest to, by the piece picked in its menu. Drag it closer to another list box to change which one it controls." : "Add a list box first. This menu sorts the list box nearest to it."),
    );
  }
  if (it.kind === "groupbuttons") card.append(h("p", { class: "small" }, hasList ? "Makes one button per group in the list box it sits nearest to, plus All. Drag it closer to another list box to change which one it controls." : "Add a list box first. The buttons come from the group tags in the list box nearest to it."));
  if (it.kind === "tabs") card.append(h("p", { class: "small" }, hasList ? "Shows one entry of the list box it sits nearest to at a time. Tab names come from the first words piece in each entry. Drag it closer to another list box to change which one it controls." : "Add a list box first. Tabs show one entry of the list box nearest to it at a time."));
  if (!isBox(it) && it.kind !== "picture" && it.kind !== "avatar" && it.kind !== "frame") {
    const st = { ...(k.st ?? {}), ...(it.st ?? {}) };
    const set = (fn: (s: NonNullable<Item["st"]>) => void) => edit(it.id, (i) => fn((i.st ??= {})));
    card.append(field("Color", select(ROLE_KEYS.map((r) => [r, ROLES[r]]), st.color ?? (BUTTON_KINDS.has(it.kind) ? "panel" : "text"), (v) => set((s) => (s.color = v as Role)))));
    if (k.holds !== "none" || it.kind === "search" || it.kind === "sort" || it.kind === "groupbuttons" || it.kind === "tabs") {
      card.append(
        field("Font", select([["body", `Text font (${spec!.look.body})`], ["head", `Heading font (${spec!.look.head})`]], st.font ?? "body", (v) => set((s) => (s.font = v as "head" | "body")))),
        field("Size (px)", number(st.size ?? spec!.look.size, FONT_SIZE[0], FONT_SIZE[1], (v) => set((s) => (s.size = v)))),
        field("Line up", select([["left", "Left"], ["center", "Center"], ["right", "Right"]], st.align ?? "left", (v) => set((s) => (s.align = v as "left")))),
        h("div", { class: "mk-row" }, check("Bold", !!st.bold, (v) => set((s) => (s.bold = v || undefined))), check("Italic", !!st.italic, (v) => set((s) => (s.italic = v || undefined))), check("Capitals", !!st.upper, (v) => set((s) => (s.upper = v || undefined)))),
      );
    }
    if (!BUTTON_KINDS.has(it.kind)) {
      const none: [string, string] = ["none", "None"];
      const noGrad: [string, string] = ["", "None"];
      const roleList = ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string]);
      card.append(
        h("h3", { class: "mk-h" }, "Fill and spacing"),
        h(
          "div",
          { class: "mk-row" },
          field(
            "Fill",
            select([none, ...roleList], st.bg ?? "none", (v) =>
              set((s) => {
                if (v === "none") {
                  delete s.bg;
                  delete s.gradTo;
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
          field("Corners (px)", number(st.radius ?? 0, 0, 200, (v) => set((s) => (v ? (s.radius = v) : delete s.radius)))),
          field("Padding (px)", number(st.pad ?? 0, 0, 48, (v) => set((s) => (v ? (s.pad = v) : delete s.pad)))),
          field("Line height (%)", number(st.lineH ?? 160, 100, 240, (v) => set((s) => (v === 160 ? delete s.lineH : (s.lineH = v))))),
          field("Letter spacing (px)", number(st.track ?? 0, -1, 10, (v) => set((s) => (v ? (s.track = v) : delete s.track)))),
        ),
        h("p", { class: "small" }, "Fill sits behind this piece only. Gradient runs from Fill to Gradient to at the angle. 160% line height is the base."),
      );
    }
  }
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
  if (isBox(it)) card.append(...boxControls(it));
  if (BUTTON_KINDS.has(it.kind)) card.append(...buttonControls(it));
  if (it.repeat) card.append(listCard(it));
  // Its size in pixels (Tracey, 2026-12-10: grid units confused, and dragging places it, so
  // there is no place box). Sizes snap to the grid: a column across, 8 px down. Arrow keys
  // still move a picked piece, and Shift with an arrow sizes it.
  const f = it.frame;
  const col = colPx(spec!.kind);
  const pos = h("div", { class: "mk-row mk-pos" });
  pos.append(
    field("Width (px)", number(Math.round(f.w * col), Math.ceil(col), Math.round(MAKER_COLS * col), (v) => change(setFrame(spec!, it.id, { ...f, w: Math.max(1, Math.round(v / col)) })))),
    field("Height (px)", number(f.h * MAKER_ROW, MAKER_ROW, MAKER_ROWS_MAX * MAKER_ROW, (v) => change(setFrame(spec!, it.id, { ...f, h: Math.max(1, Math.round(v / MAKER_ROW)) })))),
    field("Turn (°)", number(it.turn ?? 0, -MAKER_TURN_MAX, MAKER_TURN_MAX, (v) => change(turnTo(spec!, it.id, v)))),
    field("Layer", number(it.layer ?? 0, -MAKER_LAYER_MAX, MAKER_LAYER_MAX, (v) => edit(it.id, (i) => (v ? (i.layer = v) : delete i.layer)))),
  );
  card.append(pos);
  const del = h("button", { type: "button", class: "button button-quiet" }, isBox(it) ? "Remove box and its pieces" : "Remove");
  del.addEventListener("click", () => remove(it));
  const dup = h("button", { type: "button", class: "button button-quiet" }, isBox(it) ? "Copy box and its pieces" : "Copy");
  dup.addEventListener("click", () => duplicate(it));
  card.append(h("div", { class: "mk-row" }, dup, del));
  return card;
}

// A button's look (Tracey, 2026-12-12): its fill, words color (Color above), border, corners and
// shadow. Left as they are, it keeps the template's accent pill.
function buttonControls(it: Item): HTMLElement[] {
  const b = it.box ?? {};
  const set = (fn: (s: NonNullable<Item["box"]>) => void) => edit(it.id, (i) => fn((i.box ??= {})));
  return [
    h("h3", { class: "mk-h" }, "Button look"),
    field("Fill", select(roleOptions(true), b.fill ?? "accent", (v) => set((s) => { s.fill = v as Role; if (v === "none") delete s.gradTo; }))),
    h(
      "div",
      { class: "mk-row" },
      field("Gradient to", select([["", "None"], ...ROLE_KEYS.map((r) => [r, ROLES[r]] as [string, string])], b.gradTo ?? "", (v) => set((s) => (v ? (s.gradTo = v as Role) : delete s.gradTo)))),
      field("Gradient angle (°)", number(b.gradAngle ?? 135, 0, 360, (v) => set((s) => (s.gradAngle = v)))),
    ),
    h("div", { class: "mk-row" }, field("Border", select(roleOptions(true), b.line ?? "none", (v) => set((s) => (s.line = v as Role)))), field("Border width", number(b.lineW ?? 1, 0, 12, (v) => set((s) => (s.lineW = v))))),
    field("Corners (px)", number(b.radius ?? 200, 0, 200, (v) => set((s) => (s.radius = v)))),
    check("Shadow", !!b.shadow, (v) => set((s) => (s.shadow = v || undefined))),
    h("p", { class: "small" }, "Color above sets the words. 200 px corners make a pill, 0 a square button. Gradient runs from Fill to Gradient to."),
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
    h("div", { class: "mk-row" }, field("Border", select(roleOptions(true), b.line ?? "none", (v) => set((s) => (s.line = v as Role)))), field("Border width", number(b.lineW ?? 1, 0, 12, (v) => set((s) => (s.lineW = v))))),
    field("Corners (px)", number(b.radius ?? spec!.look.radius, 0, 200, (v) => set((s) => (s.radius = v)))),
    check("Shadow", !!b.shadow, (v) => set((s) => (s.shadow = v || undefined))),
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
// sits in the side panel and in a full-width window for long lists and many columns.
function entriesEditor(it: Item, wide: boolean): HTMLElement[] {
  const rep = it.repeat!;
  const cols = listColumns(spec!, it.id);
  const out: HTMLElement[] = [];
  if (!cols.length) {
    out.push(h("p", { class: "small" }, "Add pieces into this box first, like a name, a face claim and a picture. Each one becomes a column here."));
    return out;
  }
  if (!wide) out.push(h("p", { class: "small" }, "The page shows the first entry while you edit. See it as it will look shows them all."));
  const table = h("table", { class: "mk-table" });
  table.append(h("thead", {}, h("tr", {}, ...cols.map((c) => h("th", { scope: "col" }, c.label)), h("th", {}, h("span", { class: "sr-only" }, "Remove")))));
  const body = h("tbody", {});
  const page = 50; // rows drawn at once in the wide window
  rep.entries.forEach((e, n) => {
    if (wide && n >= page) return;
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
    const x = h("button", { type: "button", class: "mk-x", "aria-label": `Remove entry ${n + 1}` }, "×");
    if (rep.entries.length <= 1) x.disabled = true;
    x.addEventListener("click", () => edit(it.id, (i) => i.repeat!.entries.splice(n, 1)));
    tr.append(h("td", {}, x));
    body.append(tr);
  });
  if (wide && rep.entries.length > page) body.append(h("tr", {}, h("td", { colspan: String(cols.length + 1), class: "small" }, `Showing the first ${page} of ${rep.entries.length} entries. Remove some to edit the rest.`)));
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
  out.push(add, field(`Paste a list: one entry per line, its parts split by | or a tab, in this order: ${cols.map((c) => c.label).join(", ")}.`, paste), fill);
  return out;
}
function listCard(it: Item): HTMLElement {
  const rep = it.repeat!;
  const card = h("div", { class: "mk-list" });
  card.append(h("h3", { class: "mk-h" }, `Entries (${rep.entries.length})`));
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
  dlg.querySelector(".mk-wide-body")!.replaceChildren(...entriesEditor(it, true));
  const heading = dlg.querySelector(".mk-wide-head .mk-h");
  if (heading) heading.textContent = `Entries (${it.repeat.entries.length})`;
}
function closeWide(): void {
  wideFor = null;
  (document.querySelector("#mk-wide") as HTMLDialogElement | null)?.close();
}

function lookCard(): HTMLElement {
  const t = spec!;
  const card = h("section", { class: "mk-card", "aria-label": "Look" });
  card.append(h("h2", { class: "mk-h" }, "Look"));
  const name = h("input", { type: "text", maxlength: String(MAKER_NAME_MAX), value: t.name });
  name.addEventListener("change", () => change({ ...t, name: name.value.replace(/[<>]/g, "").trim() }));
  card.append(field("Template name (names its code, so two templates never clash)", name));
  // Match my skin (TM6): the colors and fonts of the skin open in the Skin Builder in this browser.
  const skin = (() => {
    try {
      return (JSON.parse(localStorage.getItem("musewith-preview-draft") ?? "null") as { spec?: unknown } | null)?.spec ?? null;
    } catch {
      return null;
    }
  })();
  const matched = skin ? lookFromSkin(skin, t.look, FONT_SET) : null;
  if (matched) {
    const b = h("button", { type: "button", class: "button button-quiet", id: "mk-match" }, "Match my skin");
    b.addEventListener("click", () => change({ ...t, look: matched }));
    card.append(b, h("p", { class: "small" }, "Uses the colors and fonts of the skin you have open in the Skin Builder."));
  }
  const colors = h("div", { class: "mk-colors" });
  for (const r of ROLE_KEYS) {
    const c = h("input", { type: "color", value: t.look.colors[r] });
    c.addEventListener("change", () => change({ ...t, look: { ...t.look, colors: { ...t.look.colors, [r]: c.value } } }));
    colors.append(field(ROLES[r], c));
  }
  card.append(colors);
  const fontPick = (value: string, put: (v: string) => void) => select(FONTS.map((f) => [f, f]), value, put);
  card.append(
    field("Heading font", fontPick(t.look.head, (v) => change({ ...t, look: { ...t.look, head: v } }))),
    field("Text font", fontPick(t.look.body, (v) => change({ ...t, look: { ...t.look, body: v } }))),
    h("div", { class: "mk-row" }, field("Text size (px)", number(t.look.size, 13, 18, (v) => change({ ...t, look: { ...t.look, size: v } }))), field("Box corners (px)", number(t.look.radius, 0, 40, (v) => change({ ...t, look: { ...t.look, radius: v } })))),
  );
  return card;
}

// ---------- Start and output ----------

function start(kind: "post" | "page"): void {
  const name = ($("#mk-name") as HTMLInputElement).value.replace(/[<>]/g, "").trim().slice(0, MAKER_NAME_MAX);
  past.length = 0;
  future.length = 0;
  picked = null;
  spec = emptyTemplate(kind, name);
  keepDraft();
  open();
}
function open(): void {
  closeWide();
  $("#mk-start").hidden = true;
  $("#mk-app").hidden = false;
  drawer();
  draw();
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
async function save(): Promise<void> {
  if (!spec) return;
  const name = spec.name || prompt("Name this template") || "";
  if (!name.trim()) return;
  if (!spec.name) change({ ...spec, name: name.replace(/[<>]/g, "").trim().slice(0, MAKER_NAME_MAX) }, { quiet: true });
  const r = await api("/api/made", { method: "POST", body: JSON.stringify({ id: savedId ?? undefined, name: spec!.name, spec }) });
  if (!r.ok) return note(String(r.data.error ?? "It could not be saved."));
  savedId = String(r.data.id);
  note("Saved to your account.");
  await account();
}
async function openSaved(id: string): Promise<void> {
  if (!id) return;
  if (spec?.items.length && !confirm("Open this saved template? The one on screen stays only if you saved it.")) return;
  const r = await api(`/api/made/${encodeURIComponent(id)}`);
  if (!r.ok) return note(String(r.data.error ?? "It could not be opened."));
  const t = r.data.spec as TemplateSpec;
  if (checkTemplate(t, FONT_SET)) return note("This template can't be opened here.");
  savedId = id;
  past.length = 0;
  future.length = 0;
  picked = null;
  spec = t;
  keepDraft();
  open();
}

function wire(): void {
  root = $("#mk-host").attachShadow({ mode: "open" });
  wireStage();
  $("#mk-post").addEventListener("click", () => start("post"));
  for (const [key, st] of Object.entries(STARTERS)) {
    const b = h("button", { type: "button", class: "button button-quiet", "data-starter": key }, st.label);
    b.addEventListener("click", () => {
      start(st.kind);
      if (spec) change({ ...starterTemplate(key, spec.name)! }, { quiet: true });
    });
    $(st.free ? "#mk-free-starts" : "#mk-starters").append(b);
  }
  $("#mk-page").addEventListener("click", () => start("page"));
  $("#mk-undo").addEventListener("click", undo);
  $("#mk-redo").addEventListener("click", redo);
  $("#mk-new").addEventListener("click", () => {
    if (spec?.items.length && !confirm("Start a new template? This one will be gone from this browser.")) return;
    spec = null;
    savedId = null;
    keepDraft();
    $("#mk-app").hidden = true;
    $("#mk-start").hidden = false;
  });
  const viewBtn = $("#mk-view");
  viewBtn.addEventListener("click", () => {
    view = view === "edit" ? "look" : "edit";
    viewBtn.setAttribute("aria-pressed", String(view === "look"));
    viewBtn.textContent = view === "look" ? "Back to editing" : "See it as it will look";
    draw();
  });
  const phoneBtn = $("#mk-phone");
  phoneBtn.addEventListener("click", () => {
    phone = !phone;
    phoneBtn.setAttribute("aria-pressed", String(phone));
    $("#mk-phone-note").hidden = !phone;
    draw();
  });
  $("#mk-get").addEventListener("click", () => {
    if (!spec) return;
    const code = printTemplate(spec).code;
    ($("#mk-code-out") as HTMLTextAreaElement).value = code;
    const problems = jcinkProblems(code);
    const p = $("#mk-problems");
    p.textContent = problems.length ? `Jcink may change these on save: ${problems.join(", ")}. Reword them to be safe.` : "";
    p.hidden = !problems.length;
    $("#mk-code").hidden = false;
    $("#mk-code").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#mk-copy").addEventListener("click", async () => {
    const code = ($("#mk-code-out") as HTMLTextAreaElement).value;
    try {
      await navigator.clipboard.writeText(code);
      note("Copied.");
    } catch {
      ($("#mk-code-out") as HTMLTextAreaElement).select();
      note("Select all and copy.");
    }
  });
  $("#mk-download").addEventListener("click", () => {
    if (!spec) return;
    const blob = new Blob([printTemplate(spec).code], { type: "text/plain" });
    const a = h("a", { href: URL.createObjectURL(blob), download: `${(spec.name || "template").replace(/[^\w-]+/g, "-").toLowerCase()}.txt` });
    a.click();
    URL.revokeObjectURL(a.href);
  });
  $("#mk-save").addEventListener("click", () => void save());
  $("#mk-open").addEventListener("change", () => void openSaved(($("#mk-open") as HTMLSelectElement).value));
  $("#mk-delete").addEventListener("click", async () => {
    if (!savedId || !confirm("Delete the saved copy from your account? The one on screen stays.")) return;
    const r = await api(`/api/made/${encodeURIComponent(savedId)}`, { method: "DELETE" });
    if (!r.ok) return note(String(r.data.error ?? "It could not be deleted."));
    savedId = null;
    note("Deleted from your account.");
    await account();
  });
  const draft = readDraft();
  if (draft) {
    spec = draft;
    open();
  }
}

if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", wire);
