// Placement grids (Tracey, 2026-12-07: "I can't decide I want a forum to be Image at top, Forum
// Name, then split half with last post info and counts on the other half of that line").
//
// A slot whose part.json entry has "grid" is a grid: its box is cut into columns (up to 12) and
// rows, and each piece fills a rectangle of cells. part.json gives the box's own settings and
// where each kind of piece starts:
//   "grid": { "cols": 12, "rows": 3, "fill": true, "place": { "<kind>": { "c": 1, "w": 12, "r": 1, "h": 1 } } }
// "fill" makes the rows share the box's height (a header with a set height), so a piece can sit
// in a corner. Otherwise rows fit their content. The buyer's choices sit beside the slot's list
// in spec.parts[section].grid[slot] (GridLayout in src/spec/sections.ts): one cell per piece,
// in list order, the box settings and the pieces waiting to be placed (held).
//
// Rules:
// - Two pieces never share a cell, so text never overlaps. A piece dropped over others sends
//   them to the holding list (Tracey, 2026-12-07: hold it, never push or swap on its own).
// - The list stays in reading order (row, then column), which is the order phones stack in.
// - Stale or clashing cells never break a skin: a piece without a usable cell goes in a new
//   row of its own under the others, the full width of the box.
// No zod and no Node imports here: the preview runs this code in the browser.

import { GRID_COLS_MAX, GRID_GAP_MAX, GRID_ROW_MIN_MAX, GRID_ROWS_MAX, CELL_ALIGNS, SLOT_MAX, type CellAlign, type GridCell, type GridLayout, type HeldPiece, type SlotEntry } from "../spec/sections";

export interface GridInfo {
  cols: number;
  rows?: number;
  fill?: boolean;
  gapX?: number;
  gapY?: number;
  rowMin?: number;
  place: Record<string, GridCell>;
}

// Every spot can become a grid (Tracey, 2026-12-07: the pilot for every component). A spot
// whose part.json has no "grid" keeps its own look until the buyer first places a piece freely.
// Then the preview measures where each piece sits and stores those cells, and the spot prints
// as this plain 12 column grid from then on. Default skins stay exactly as they were.
export const PLAIN_GRID: GridInfo = { cols: 12, gapX: 8, gapY: 6, place: {} };
export function gridInfoOf(info: { grid?: GridInfo }, layout: unknown): GridInfo | undefined {
  return info.grid ?? (layout ? PLAIN_GRID : undefined);
}

export interface GridItem {
  entry: SlotEntry;
  index: number; // place in the slot's list
  cell: GridCell;
}

export interface GridView {
  cols: number;
  rows: number; // rows in use, at least the box's minimum
  fill: boolean;
  gapX: number;
  gapY: number;
  rowMin: number;
  items: GridItem[]; // in reading order
  held: HeldPiece[];
}

const kindOf = (e: SlotEntry): string => (typeof e === "string" ? e : e.kind);
const int = (v: unknown, lo: number, hi: number, dflt: number): number => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : dflt;
};
const align = (v: unknown): CellAlign | undefined => ((CELL_ALIGNS as readonly unknown[]).includes(v) ? (v as CellAlign) : undefined);

// A cell made safe for a box of `cols` columns, or null when it cannot be.
export function cleanCell(cell: Partial<GridCell> | null | undefined, cols: number): GridCell | null {
  if (!cell) return null;
  const c = int(cell.c, 1, cols, 0);
  if (!c) return null;
  const out: GridCell = { c, w: int(cell.w, 1, cols - c + 1, 1), r: int(cell.r, 1, GRID_ROWS_MAX, 1), h: int(cell.h, 1, GRID_ROWS_MAX, 1) };
  const x = align(cell.x);
  const y = align(cell.y);
  if (x) out.x = x;
  if (y) out.y = y;
  return out;
}

export const overlaps = (a: GridCell, b: GridCell): boolean => a.c < b.c + b.w && b.c < a.c + a.w && a.r < b.r + b.h && b.r < a.r + a.h;
const sameRect = (a: GridCell, b: GridCell) => a.c === b.c && a.w === b.w && a.r === b.r && a.h === b.h;
const bottom = (cells: GridCell[]) => cells.reduce((m, x) => Math.max(m, x.r + x.h - 1), 0);
const readingOrder = (a: GridCell, b: GridCell) => a.r - b.r || a.c - b.c;

// The box settings: the buyer's, or the part's own.
function settings(info: GridInfo, layout: GridLayout | undefined) {
  const cols = int(layout?.cols ?? info.cols, 1, GRID_COLS_MAX, info.cols);
  return {
    cols,
    minRows: int(layout?.rows ?? info.rows ?? 1, 1, GRID_ROWS_MAX, 1),
    fill: !!info.fill,
    gapX: int(layout?.gapX ?? info.gapX ?? 12, 0, GRID_GAP_MAX, 12),
    gapY: int(layout?.gapY ?? info.gapY ?? 8, 0, GRID_GAP_MAX, 8),
    rowMin: int(layout?.rowMin ?? info.rowMin ?? 0, 0, GRID_ROW_MIN_MAX, 0),
  };
}

// Where every piece of a slot sits. `list` is the slot's pieces, `layout` the buyer's grid.
export function gridView(info: GridInfo, list: SlotEntry[], layout: GridLayout | undefined): GridView {
  const s = settings(info, layout);
  const placed: GridItem[] = [];
  const later: { entry: SlotEntry; index: number }[] = [];
  list.forEach((entry, index) => {
    // The buyer's cell for this piece, else the part's own spot for its kind.
    const mine = layout?.cells?.[index];
    const cell = cleanCell(mine !== undefined ? mine : info.place[kindOf(entry)], s.cols);
    if (cell && !placed.some((p) => overlaps(p.cell, cell))) placed.push({ entry, index, cell });
    else later.push({ entry, index });
  });
  for (const it of later) {
    const r = bottom(placed.map((p) => p.cell)) + 1;
    if (r > GRID_ROWS_MAX) continue;
    placed.push({ ...it, cell: { c: 1, w: s.cols, r, h: 1 } });
  }
  placed.sort((a, b) => readingOrder(a.cell, b.cell));
  const held = (layout?.held ?? []).slice(0, SLOT_MAX);
  return { cols: s.cols, rows: Math.max(s.minRows, bottom(placed.map((p) => p.cell))), fill: s.fill, gapX: s.gapX, gapY: s.gapY, rowMin: s.rowMin, items: placed, held };
}

// ---------- HTML ----------
// The grid box and each piece's place, as CSS variables that library/base/grid.css reads.
// Wide screens only: phones stack the pieces in reading order.
// plain: a spot that became a grid when the buyer first placed a piece (PLAIN_GRID). It takes
// the room its spot gives it, even in a row of other things.
export function gridOpen(view: GridView, mark?: string, plain = false): string {
  const style = `--mw-cols:${view.cols};--mw-rows:${view.rows};--mw-gx:${view.gapX}px;--mw-gy:${view.gapY}px;--mw-rmin:${view.rowMin}px${emptyRows(view)}`;
  return `<div class="mw-grid${view.fill ? " mw-grid-fill" : ""}${plain ? " mw-grid-plain" : ""}"${mark ? ` data-mw-grid="${mark}"` : ""} style="${style}">`;
}
// Empty room the buyer dropped a piece past (Tracey, 2026-12-08: "That's not true drag and
// drop"). A row with no piece in it, above a row that has one, keeps the height the preview drew
// for it (EMPTY_ROW_PX, or the box's row height when taller), so the piece stays where it was
// dropped. Grids with no empty rows between pieces print as before.
export const EMPTY_ROW_PX = 40;
function emptyRows(view: GridView): string {
  if (view.fill) return "";
  const last = bottom(view.items.map((p) => p.cell));
  const used = new Set<number>();
  for (const p of view.items) for (let r = p.cell.r; r < p.cell.r + p.cell.h; r++) used.add(r);
  const tracks: string[] = [];
  let any = false;
  for (let r = 1; r <= last; r++) {
    if (used.has(r)) tracks.push("minmax(var(--mw-rmin, 0px), auto)");
    else {
      tracks.push(`${Math.max(EMPTY_ROW_PX, view.rowMin)}px`);
      any = true;
    }
  }
  return any ? `;--mw-trows:${tracks.join(" ")}` : "";
}
export function cellAttrs(cell: GridCell): { attrs: string; style: string } {
  return {
    attrs: `data-mw-cell${cell.x ? ` data-mw-x="${cell.x}"` : ""}${cell.y ? ` data-mw-y="${cell.y}"` : ""}`,
    style: `--mw-c:${cell.c};--mw-w:${cell.w};--mw-r:${cell.r};--mw-h:${cell.h}`,
  };
}

// ---------- Changes ----------
// Each returns the new list, cells and held pieces for the slot. writeGrid stores them.
export interface GridState {
  list: SlotEntry[];
  cells: GridCell[];
  held: HeldPiece[];
}

export function gridState(info: GridInfo, list: SlotEntry[], layout: GridLayout | undefined): GridState {
  const view = gridView(info, list, layout);
  return { list: view.items.map((i) => i.entry), cells: view.items.map((i) => i.cell), held: view.held.slice() };
}

// Sends every piece that overlaps `cell` to the held list. `spot` is where the moving piece came
// from, offered back to each piece it pushed out ("Put it where ... was").
function clear(state: GridState, cell: GridCell, spot: GridCell | undefined, by: string): void {
  for (let i = state.list.length - 1; i >= 0; i--) {
    if (!overlaps(state.cells[i]!, cell)) continue;
    const [entry] = state.list.splice(i, 1);
    state.cells.splice(i, 1);
    state.held.push({ entry: entry!, ...(spot && !overlaps(spot, cell) ? { spot, by } : {}) });
  }
}
function insert(state: GridState, entry: SlotEntry, cell: GridCell): void {
  state.list.push(entry);
  state.cells.push(cell);
  const order = state.list.map((e, i) => ({ e, c: state.cells[i]! })).sort((a, b) => readingOrder(a.c, b.c));
  state.list = order.map((o) => o.e);
  state.cells = order.map((o) => o.c);
}

// Moves piece `index` to `to`. Pieces in the way wait in the held list.
export function moveInGrid(state: GridState, index: number, to: GridCell, cols: number): GridState {
  const next = { list: state.list.slice(), cells: state.cells.slice(), held: state.held.slice() };
  const cell = cleanCell(to, cols);
  if (!cell || !next.list[index]) return state;
  const [entry] = next.list.splice(index, 1);
  const [from] = next.cells.splice(index, 1);
  clear(next, cell, from, kindOf(entry!));
  insert(next, entry!, { ...cell, ...(from!.x && !to.x ? { x: from!.x } : {}), ...(from!.y && !to.y ? { y: from!.y } : {}) });
  return next;
}

// Puts a new piece (from another spot, the pieces drawer or the held list) at `to`.
export function addToGrid(state: GridState, entry: SlotEntry, to: GridCell, cols: number): GridState {
  const next = { list: state.list.slice(), cells: state.cells.slice(), held: state.held.slice() };
  const cell = cleanCell(to, cols);
  if (!cell || next.list.length >= SLOT_MAX) return state;
  clear(next, cell, undefined, kindOf(entry));
  insert(next, entry, cell);
  return next;
}

// Places held piece `h` at `to` (its "Put it where ... was" spot, or anywhere).
export function placeHeld(state: GridState, h: number, to: GridCell, cols: number): GridState {
  const piece = state.held[h];
  if (!piece) return state;
  const rest = { ...state, held: state.held.filter((_x, i) => i !== h) };
  return addToGrid(rest, piece.entry, to, cols);
}

// Takes a piece out of the grid (Remove), or out of the held list.
export function removeFromGrid(state: GridState, index: number): GridState {
  return { list: state.list.filter((_x, i) => i !== index), cells: state.cells.filter((_x, i) => i !== index), held: state.held.slice() };
}
export function dropHeld(state: GridState, h: number): GridState {
  return { ...state, held: state.held.filter((_x, i) => i !== h) };
}

// Resizes piece `index`. It grows only into free cells: it stops at its neighbors.
export function resizeInGrid(state: GridState, index: number, w: number, h: number, cols: number): GridState {
  const cell = state.cells[index];
  if (!cell) return state;
  const others = state.cells.filter((_x, i) => i !== index);
  let nw = int(w, 1, cols - cell.c + 1, cell.w);
  let nh = int(h, 1, GRID_ROWS_MAX - cell.r + 1, cell.h);
  const fits = (ww: number, hh: number) => !others.some((o) => overlaps(o, { ...cell, w: ww, h: hh }));
  while (nw > 1 && !fits(nw, Math.min(nh, cell.h))) nw--;
  while (nh > 1 && !fits(nw, nh)) nh--;
  if (!fits(nw, nh)) return state;
  // A resized piece fills its new cells (Tracey, 2026-12-07: a centered panel only moved when
  // she made it bigger). Line-up picks keep a piece at its own size, so resizing drops them.
  const cells = state.cells.slice();
  cells[index] = { c: cell.c, w: nw, r: cell.r, h: nh };
  return { ...state, cells };
}

// Where a piece sits inside its cells.
export function alignInGrid(state: GridState, index: number, x: CellAlign | undefined, y: CellAlign | undefined): GridState {
  const cell = state.cells[index];
  if (!cell) return state;
  const cells = state.cells.slice();
  const next: GridCell = { c: cell.c, w: cell.w, r: cell.r, h: cell.h };
  if (x) next.x = x;
  if (y) next.y = y;
  cells[index] = next;
  return { ...state, cells };
}

// A new column count: every piece keeps its share of the width. Clashes go to new rows.
export function rescale(state: GridState, from: number, to: number): GridState {
  if (from === to) return state;
  const cells: GridCell[] = [];
  const list: SlotEntry[] = [];
  const spill: SlotEntry[] = [];
  state.list.forEach((e, i) => {
    const c = state.cells[i]!;
    const nc = Math.min(to, Math.max(1, Math.round(((c.c - 1) * to) / from) + 1));
    const nw = Math.max(1, Math.min(to - nc + 1, Math.round((c.w * to) / from)));
    const cell = { ...c, c: nc, w: nw };
    if (cells.some((o) => overlaps(o, cell))) spill.push(e);
    else {
      cells.push(cell);
      list.push(e);
    }
  });
  let next: GridState = { list, cells, held: state.held.slice() };
  for (const e of spill) next = addToGrid(next, e, { c: 1, w: to, r: bottom(next.cells) + 1, h: 1 }, to);
  return next;
}

// Stores a slot's grid in the part pick. The slot's list stays the source of which pieces show.
type GridPick = { slots?: Record<string, SlotEntry[]>; grid?: Record<string, GridLayout>; layout?: Record<string, unknown>; pieces?: Record<string, Record<string, unknown>> };
export function writeGrid(pick: GridPick, name: string, state: GridState, box?: Partial<Pick<GridLayout, "cols" | "rows" | "gapX" | "gapY" | "rowMin">>): void {
  (pick.slots ??= {})[name] = state.list.slice();
  const old = pick.grid?.[name] ?? {};
  const g: GridLayout = {};
  for (const k of ["cols", "rows", "gapX", "gapY", "rowMin"] as const) {
    const v = box && k in box ? box[k] : old[k];
    if (v !== undefined) g[k] = v;
  }
  g.cells = state.cells.map((c) => ({ ...c }));
  if (state.held.length) g.held = state.held.map((h) => ({ ...h }));
  (pick.grid ??= {})[name] = g;
  delete pick.layout?.[name];
  if (pick.layout && !Object.keys(pick.layout).length) delete pick.layout;
  // Settings for pieces no longer in the slot go with them.
  const mine = pick.pieces?.[name];
  if (mine) for (const kind of Object.keys(mine)) if (!state.list.includes(kind)) delete mine[kind];
  if (mine && !Object.keys(mine).length) delete pick.pieces![name];
  if (pick.pieces && !Object.keys(pick.pieces).length) delete pick.pieces;
}

// Keeps each piece's cell when a slot's list changes some other way (the panel's Add and
// Remove, a move to another spot). Pieces are matched by what they are, then by place.
export function carryCells(oldList: SlotEntry[], oldCells: (GridCell | null | undefined)[], newList: SlotEntry[]): (GridCell | null)[] {
  const key = (e: SlotEntry) => JSON.stringify(e);
  const pool = oldList.map((e, i) => ({ k: key(e), kind: kindOf(e), cell: oldCells[i] ?? null, used: false }));
  const out: (GridCell | null)[] = newList.map((e) => {
    const hit = pool.find((p) => !p.used && p.k === key(e));
    if (!hit) return undefined as unknown as GridCell | null;
    hit.used = true;
    return hit.cell;
  });
  // A piece the buyer edited (new words) keeps the cell of the old one at the same place.
  newList.forEach((e, i) => {
    if (out[i] !== undefined) return;
    const old = pool[i];
    if (old && !old.used && old.kind === kindOf(e)) {
      old.used = true;
      out[i] = old.cell;
    } else out[i] = null;
  });
  return out;
}

// Pieces dropped over others, for the panel's words: "Forum name moved to the waiting list".
export const sameCell = sameRect;
