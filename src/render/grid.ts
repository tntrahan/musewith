// Placement grids (Tracey, 2026-12-07; editor rebuild 2026-12-08, docs/editor-rebuild-plan.md).
//
// A slot in grid mode (spec version 3, src/spec/arrangement.ts) cuts its box into columns (12,
// or 24 after Finer grid) and rows, and each piece fills a rectangle of cells. Cells may overlap:
// the piece's layer decides which draws on top. A part.json slot with "grid" starts
// in grid mode, with its own box and a place per kind:
//   "grid": { "cols": 12, "rows": 3, "fill": true, "place": { "<kind>": { "c": 1, "w": 12, "r": 1, "h": 1 } } }
// "fill" makes the rows share the box's height (a header with a set height), so a piece can sit
// in a corner. Otherwise rows fit their content. Any other slot becomes a grid when the buyer
// drops a piece into it or turns on "Place freely" (startGrid, src/spec/arrangement.ts) and prints as PLAIN_GRID.
//
// This file holds the pure geometry and the HTML. Changes go through applyEdit only.
// Phones stack the pieces in reading order (row, then column).
// No zod and no Node imports here: the preview runs this code in the browser.

import { GRID_ROWS_MAX, CELL_ALIGNS, type CellAlign, type GridCell } from "../spec/sections";

export interface GridInfo {
  cols: number;
  rows?: number;
  fill?: boolean;
  gapX?: number;
  gapY?: number;
  rowMin?: number;
  place: Record<string, GridCell>;
}

// A spot the buyer turned into a grid: 12 columns, the room its spot gives it.
export const PLAIN_GRID: GridInfo = { cols: 12, gapX: 8, gapY: 6, place: {} };

export interface GridView {
  cols: number;
  rows: number; // rows in use, at least the box's minimum
  fill: boolean;
  gapX: number;
  gapY: number;
  rowMin: number;
  cells: GridCell[]; // in reading order
}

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
export const bottom = (cells: GridCell[]) => cells.reduce((m, x) => Math.max(m, x.r + x.h - 1), 0);

// ---------- HTML ----------
// The grid box and each piece's place, as CSS variables that library/base/extra.css reads.
// Wide screens only: phones stack the pieces in reading order.
// plain: a spot the buyer turned into a grid (PLAIN_GRID). It takes the room its spot gives it,
// even in a row of other things.
export function gridOpen(view: GridView, mark?: string, plain = false): string {
  const style = `--mw-cols:${view.cols};--mw-rows:${view.rows};--mw-gx:${view.gapX}px;--mw-gy:${view.gapY}px;--mw-rmin:${view.rowMin}px${emptyRows(view)}`;
  return `<div class="mw-grid${view.fill ? " mw-grid-fill" : ""}${plain ? " mw-grid-plain" : ""}"${mark ? ` data-mw-grid="${mark}"` : ""} style="${style}">`;
}
// A row with no piece in it, above a row that has one, keeps a set height (EMPTY_ROW_PX, or the
// box's row height when taller), so a piece placed further down stays there. Grids with no
// empty rows between pieces print no row list.
export const EMPTY_ROW_PX = 40;
function emptyRows(view: GridView): string {
  if (view.fill) return "";
  const last = bottom(view.cells);
  const used = new Set<number>();
  for (const cell of view.cells) for (let r = cell.r; r < cell.r + cell.h; r++) used.add(r);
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
// layer: where pieces overlap, higher draws on top (free placement F3). 0 prints nothing.
export function cellAttrs(cell: GridCell, layer = 0): { attrs: string; style: string } {
  return {
    attrs: `data-mw-cell${cell.x ? ` data-mw-x="${cell.x}"` : ""}${cell.y ? ` data-mw-y="${cell.y}"` : ""}`,
    style: `--mw-c:${cell.c};--mw-w:${cell.w};--mw-r:${cell.r};--mw-h:${cell.h}${layer ? `;z-index:${Math.round(layer)}` : ""}`,
  };
}
