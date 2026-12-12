// Messages between the builder page and the preview frame (editor rebuild, plan section 3).
// The page bakes { gen, mode, slots, picked, scroll } into each frame as window.__MW, never by
// message. `gen` goes up by one on every render, and the page ignores any message whose gen is
// not the shown frame's, so a message from an old page can never move the wrong piece.
// readFromFrame checks every field and returns a clean copy, or null on anything else.
// Runs in the browser: no zod, no Node imports.

import type { PageEdit } from "./page-edits";
import { BOX_ID, BOX_MAX, CONTAINERS, isContainer, MIN_HEIGHT_MAX, REGIONS, WIDTH_MAX, WIDTH_MIN, type ContainerSize, type NavKind, type PagePlan } from "../spec/page";
import { CANVAS_COLS, CANVAS_PIECES_MAX, CANVAS_ROWS_MAX, CELL_ALIGNS, GRID_COLS_MAX, GRID_ROWS_MAX, LAYOUT_SECTIONS, SLOT_MAX, ELEMENT_ADDRESS, type GridCell, type LayoutSection } from "../spec/sections";
import { COPY_ID, CUSTOM_ID, EL_ADDRESS, isElId, OWN_ID, type ElementFacts } from "../spec/arrangement";
import type { DropTarget, Fine, PieceRef, SlotRef } from "./edits";
import type { SelectRef } from "./frame/select";
import type { ScopeBriefs } from "./scope-words";

export type { SelectRef };

export const PREVIEW_PAGE_IDS = ["index", "forum", "topic", "profile", "members"] as const;
export type PreviewPageId = (typeof PREVIEW_PAGE_IDS)[number];

export interface ChainItem {
  a: string; // element address
  tag: string;
  text?: string;
  fg?: string;
  bg?: string[];
  theme?: "light" | "dark";
  now?: Record<string, number | string>;
}

export interface ScrollAnchor {
  value: string | null; // data-mw-piece or data-mw-el nearest the top
  offset: number;
  top: number;
}

export type ToFrame =
  // piece: a hidden piece from the drawer. It moves (the frame answers drop), never a second copy.
  | { t: "armAdd"; gen: number; kind: string; own: boolean; block?: string; piece?: PieceRef }
  | { t: "pointer"; gen: number; phase: "move" | "up" | "cancel"; x: number; y: number }
  | { t: "find"; gen: number; hex: string; kind: "text" | "fill" | "line" }
  // The page selects something (the panel stepping out to a parent), or a key pressed on the
  // page that steps the selection (Escape steps out).
  | { t: "select"; gen: number; ref: SelectRef | null }
  | { t: "step"; gen: number; key: "Escape" };

export type FromFrame =
  | { t: "ready"; gen: number }
  | { t: "drop"; gen: number; piece: PieceRef; target: DropTarget }
  | { t: "dropEl"; gen: number; el: string; target: DropTarget } // a library element leaves its place (F5c)
  | { t: "hideEl"; gen: number; el: string }
  | { t: "page"; gen: number; edit: PageEdit } // a container moved or sized (F6)
  | { t: "add"; gen: number; target: DropTarget | null }
  | { t: "resize"; gen: number; piece: PieceRef; c: number; r: number; w: number; h: number; fine?: Fine }
  | { t: "remove"; gen: number; piece: PieceRef }
  | { t: "layer"; gen: number; piece: PieceRef; to: "front" | "back" | "forward" | "backward" }
  | { t: "copy"; gen: number; piece: PieceRef }
  // The selection changed. chain is empty and ref null when it cleared. piece: the piece the
  // selected element sits in. open: the buyer asked for its settings.
  | { t: "select"; gen: number; ref: SelectRef | null; chain: ChainItem[]; piece?: PieceRef; open?: true }
  | { t: "scroll"; gen: number; anchor: ScrollAnchor }
  | { t: "key"; gen: number; key: string; ctrl: boolean; meta: boolean; shift: boolean }
  | { t: "found"; gen: number; count: number }
  | { t: "lost"; gen: number; piece: PieceRef } // a dropped piece landed out of sight (T4)
  | { t: "go"; gen: number; page: PreviewPageId }
  // A canvas's words need more rows than their frames give (canvas plan): measured after a render.
  | { t: "fit"; gen: number; section: LayoutSection; sizes: { id: string; h: number }[] }
  // The edge between two of a card's body columns dragged (L2c): the left column's new width.
  | { t: "colWidth"; gen: number; section: LayoutSection; zone: "c1" | "c2" | "c3"; cols: number };

// ---------- Field checks ----------

class Bad extends Error {}
const bad = (): never => {
  throw new Bad();
};
const rec = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : bad());
const int = (v: unknown, lo: number, hi: number): number => (typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi ? v : bad());
const num = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) ? v : bad());
const bool = (v: unknown): boolean => (typeof v === "boolean" ? v : bad());
const str = (v: unknown, max: number, re?: RegExp): string => (typeof v === "string" && v.length <= max && (!re || re.test(v)) ? v : bad());
const oneOf = <T extends string>(v: unknown, list: readonly T[]): T => (list.includes(v as T) ? (v as T) : bad());

function slotRef(v: unknown): SlotRef {
  const o = rec(v);
  return { section: oneOf(o.section, LAYOUT_SECTIONS as readonly LayoutSection[]), slot: str(o.slot, 40, /^[\w-]+$/) };
}

function pieceRef(v: unknown): PieceRef {
  const o = rec(v);
  const id = str(o.id, 200);
  if (!OWN_ID.test(id) && !CUSTOM_ID.test(id) && !COPY_ID.test(id) && !isElId(id)) bad();
  return { ...slotRef(o), id };
}

function selectRef(v: unknown): SelectRef {
  const o = rec(v);
  if (o.piece !== undefined) return { piece: pieceRef(o.piece) };
  return { address: str(o.address, 200, ELEMENT_ADDRESS) };
}

const COLS_MAX = Math.max(GRID_COLS_MAX, CANVAS_COLS);

function cell(v: unknown): GridCell {
  const o = rec(v);
  // Canvases have the most columns (CANVAS_COLS). applyEdit holds each box to its own.
  const c: GridCell = { c: int(o.c, 1, COLS_MAX), w: int(o.w, 1, COLS_MAX), r: int(o.r, 1, GRID_ROWS_MAX), h: int(o.h, 1, GRID_ROWS_MAX) };
  if (o.x !== undefined) c.x = oneOf(o.x, CELL_ALIGNS);
  if (o.y !== undefined) c.y = oneOf(o.y, CELL_ALIGNS);
  return c;
}

function pieceId(v: unknown): string {
  const id = str(v, 200);
  if (!OWN_ID.test(id) && !CUSTOM_ID.test(id) && !COPY_ID.test(id) && !isElId(id)) bad();
  return id;
}

// Fine rows (T2): the cells the frame measured.
function fine(v: unknown): Fine {
  const o = rec(v);
  if (!Array.isArray(o.cells) || o.cells.length > SLOT_MAX) bad();
  return { rows: int(o.rows, 1, GRID_ROWS_MAX), cells: (o.cells as unknown[]).map((x) => ({ id: pieceId(rec(x).id), cell: cell(rec(x).cell) })) };
}

function target(v: unknown): DropTarget {
  const o = rec(v);
  if (o.kind === "insert") return { kind: "insert", slot: slotRef(o.slot), index: int(o.index, 0, SLOT_MAX) };
  if (o.kind === "cell") return { kind: "cell", slot: slotRef(o.slot), cell: cell(o.cell), ...(o.fine !== undefined ? { fine: fine(o.fine) } : {}) };
  return bad();
}

// A page edit from the frame, every field checked (F6). The edit itself checks the rules.
function pageEdit(v: unknown): PageEdit {
  const o = rec(v);
  if (o.t === "addBox") return { t: "addBox", region: oneOf(o.region, REGIONS), index: int(o.index, 0, CONTAINERS.length + BOX_MAX) };
  const container = typeof o.container === "string" && isContainer(o.container) ? o.container : bad();
  switch (o.t) {
    case "removeBox":
      return BOX_ID.test(container) ? { t: "removeBox", container: container as `box:c${number}` } : bad();
    case "region":
      return { t: "region", container, region: oneOf(o.region, REGIONS), index: int(o.index, 0, CONTAINERS.length + BOX_MAX) };
    case "size": {
      if (o.size === null) return { t: "size", container, size: null };
      const s = rec(o.size);
      const size: ContainerSize = {};
      if (s.width !== undefined) size.width = s.width === "full" ? "full" : { px: int(rec(s.width).px, WIDTH_MIN, WIDTH_MAX) };
      if (s.align !== undefined) size.align = oneOf(s.align, ["start", "center", "end"] as const);
      if (s.minHeight !== undefined) size.minHeight = int(s.minHeight, 0, MIN_HEIGHT_MAX);
      return { t: "size", container, size };
    }
  }
  return bad();
}

function chainItem(v: unknown): ChainItem {
  const o = rec(v);
  const item: ChainItem = { a: str(o.a, 200, ELEMENT_ADDRESS), tag: str(o.tag, 20, /^[a-z][a-z0-9-]*$/) };
  if (o.text !== undefined) item.text = str(o.text, 200);
  if (o.fg !== undefined) item.fg = str(o.fg, 80);
  if (o.bg !== undefined) {
    if (!Array.isArray(o.bg) || o.bg.length > 40) bad();
    item.bg = (o.bg as unknown[]).map((b) => str(b, 200));
  }
  if (o.theme !== undefined) item.theme = oneOf(o.theme, ["light", "dark"] as const);
  if (o.now !== undefined) {
    const now = rec(o.now);
    if (Object.keys(now).length > 30) bad();
    item.now = Object.fromEntries(Object.entries(now).map(([k, x]) => [str(k, 30, /^\w+$/), typeof x === "number" ? num(x) : str(x, 80)]));
  }
  return item;
}

export function readFromFrame(x: unknown): FromFrame | null {
  try {
    const o = rec(x);
    const gen = int(o.gen, 0, Number.MAX_SAFE_INTEGER);
    switch (o.t) {
      case "ready":
        return { t: "ready", gen };
      case "drop":
        return { t: "drop", gen, piece: pieceRef(o.piece), target: target(o.target) };
      case "add":
        return { t: "add", gen, target: o.target === null ? null : target(o.target) };
      case "dropEl":
        return { t: "dropEl", gen, el: str(o.el, 200, EL_ADDRESS), target: target(o.target) };
      case "hideEl":
        return { t: "hideEl", gen, el: str(o.el, 200, EL_ADDRESS) };
      case "page":
        return { t: "page", gen, edit: pageEdit(o.edit) };
      case "resize":
        return { t: "resize", gen, piece: pieceRef(o.piece), c: int(o.c, 1, COLS_MAX), r: int(o.r, 1, GRID_ROWS_MAX), w: int(o.w, 1, COLS_MAX), h: int(o.h, 1, GRID_ROWS_MAX), ...(o.fine !== undefined ? { fine: fine(o.fine) } : {}) };
      case "remove":
        return { t: "remove", gen, piece: pieceRef(o.piece) };
      case "copy":
        return { t: "copy", gen, piece: pieceRef(o.piece) };
      case "layer":
        return { t: "layer", gen, piece: pieceRef(o.piece), to: oneOf(o.to, ["front", "back", "forward", "backward"] as const) };
      case "select": {
        const ref = o.ref === null ? null : selectRef(o.ref);
        if (!Array.isArray(o.chain) || o.chain.length > 13 || (ref && !o.chain.length) || (!ref && o.chain.length)) return bad();
        const msg: FromFrame = { t: "select", gen, ref, chain: o.chain.map(chainItem) };
        if (o.piece !== undefined && o.piece !== null) msg.piece = pieceRef(o.piece);
        if (o.open === true) msg.open = true;
        return msg;
      }
      case "scroll": {
        const a = rec(o.anchor);
        return { t: "scroll", gen, anchor: { value: a.value === null ? null : str(a.value, 200), offset: num(a.offset), top: num(a.top) } };
      }
      case "key":
        return { t: "key", gen, key: str(o.key, 20), ctrl: bool(o.ctrl), meta: bool(o.meta), shift: bool(o.shift) };
      case "found":
        return { t: "found", gen, count: int(o.count, 0, 1e6) };
      case "lost":
        return { t: "lost", gen, piece: pieceRef(o.piece) };
      case "go":
        return { t: "go", gen, page: oneOf(o.page, PREVIEW_PAGE_IDS) };
      case "colWidth":
        return { t: "colWidth", gen, section: oneOf(o.section, LAYOUT_SECTIONS), zone: oneOf(o.zone, ["c1", "c2", "c3"] as const), cols: int(o.cols, 1, 48) };
      case "fit": {
        const list = Array.isArray(o.sizes) && o.sizes.length <= CANVAS_PIECES_MAX ? (o.sizes as unknown[]) : bad();
        return { t: "fit", gen, section: oneOf(o.section, LAYOUT_SECTIONS), sizes: list.map((x) => ({ id: pieceId(rec(x).id), h: int(rec(x).h, 1, CANVAS_ROWS_MAX) })) };
      }
      default:
        return null;
    }
  } catch (e) {
    if (e instanceof Bad) return null;
    throw e;
  }
}

// ---------- What the page bakes into each frame (window.__MW) ----------

// One slot as the frame needs it to build its scene: everything but the page measurements.
export interface SlotMeta {
  component: string;
  takes: string[]; // kinds its part has a block for
  template: string; // the Jcink template it sits in (F4)
  part?: string; // the part it belongs to (F5c: an element's slots inside it are "<part>/<slot>")
  pieceBlocks?: Record<string, string>; // each piece's block, by piece id (F4)
  mode: "flow" | "grid";
  axis: "row" | "column";
  lined?: true; // a flow the buyer lined up: drops insert (rule 5)
  page?: true; // a page zone (above, under, left, right, footer): its empty spot gives way to boxes with pieces
  // Grid mode: its columns and the visible pieces' cells. A flow that is not lined: its starting
  // grid (startGrid), which the first drop turns it into (rule 4).
  cols?: number;
  sizes?: Record<string, { w: number; h: number }>; // the part's own size per kind (grid.place)
  cells?: { id: string; cell: GridCell }[];
  layers?: Record<string, number>; // grid mode: pieces off the default layer
  fine?: true; // grid mode: rows are FINE_ROW px (T2)
  // A canvas (canvas plan): 48 columns, 8 px rows, each piece keeps its own size. pre: the header
  // has no canvas yet. Its cells are the library's starting frames, and the first edit makes it.
  canvas?: { pre?: true; panels?: string[] };
}

export interface FrameBoot {
  gen: number;
  // "edit": grips, drag and pick (desktop and tablet). "pick": a click picks, nothing drags (phones).
  mode: "edit" | "pick";
  slots: Record<string, SlotMeta>; // "<section>/<slot>"
  scope: ScopeBriefs; // where each block fits (F4, src/editor/scope-words.ts)
  elements?: Record<string, ElementFacts>; // what each library element may do (F5c, library/elements.json)
  names: Record<string, string>; // kind to its plain name, for the hover tag
  selected: SelectRef | null; // drawn before ready, cleared (and said so) when it is gone
  scroll: ScrollAnchor | null;
  page?: PagePlan; // the page plan in force (F6)
  nav?: NavKind; // a top bar or a side column
  landed?: PieceRef; // the piece just dropped: the frame checks it shows (never lost, T4)
}

// The frame's check on what the page sends. Anything else, or an old gen, is dropped.
export function readToFrame(x: unknown, gen: number): ToFrame | null {
  try {
    const o = rec(x);
    if (o.gen !== gen) return null;
    switch (o.t) {
      case "armAdd": {
        const m: ToFrame = { t: "armAdd", gen, kind: str(o.kind, 40, /^[\w-]+$/), own: bool(o.own) };
        if (o.piece !== undefined) m.piece = pieceRef(o.piece);
        if (o.block !== undefined) m.block = str(o.block, 64, /^[\w-]+$/);
        return m;
      }
      case "pointer":
        return { t: "pointer", gen, phase: oneOf(o.phase, ["move", "up", "cancel"] as const), x: num(o.x), y: num(o.y) };
      case "find":
        return { t: "find", gen, hex: str(o.hex, 7, /^#[0-9a-fA-F]{6}$/), kind: oneOf(o.kind, ["text", "fill", "line"] as const) };
      case "select":
        return { t: "select", gen, ref: o.ref === null ? null : selectRef(o.ref) };
      case "step":
        return { t: "step", gen, key: oneOf(o.key, ["Escape"] as const) };
      default:
        return null;
    }
  } catch (e) {
    if (e instanceof Bad) return null;
    throw e;
  }
}
