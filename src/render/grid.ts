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

import { FINE_ROW, GRID_ROWS_MAX, CELL_ALIGNS, type CellAlign, type GridCell } from "../spec/sections";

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
  fine?: boolean; // rows FINE_ROW px that grow with content: empty rows need no list
  cells: GridCell[]; // in reading order
}

// The view's row settings for a grid box: fine rows are FINE_ROW px with no gap.
export function rowsOfBox(box: { gapY: number; rowMin: number; fine?: true }): { gapY: number; rowMin: number; fine?: boolean } {
  return box.fine ? { gapY: 0, rowMin: FINE_ROW, fine: true } : { gapY: box.gapY, rowMin: box.rowMin };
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

// Phone rules (F9): a piece hidden on phones, or placed elsewhere in its box's phone stack.
// PHONE_CSS reads them under the phone breakpoint only. It prints only in skins that use a
// phone rule (usesPhoneRules), so every other skin's stylesheet stays as it was.
export function phoneAttrs(phone: { hide?: true; order?: number } | undefined): { attrs: string; style: string } {
  if (!phone) return { attrs: "", style: "" };
  const order = phone.order !== undefined && Number.isInteger(phone.order) ? Math.max(0, Math.min(99, phone.order)) : undefined;
  return { attrs: `${phone.hide ? 'data-mw-phone="hide"' : ""}${order !== undefined ? `${phone.hide ? " " : ""}data-mw-po` : ""}`, style: order !== undefined ? `--mw-po:${order}` : "" };
}
// Order works where the box stacks as a flex or grid box (every placed grid does on phones).
// Screen readers keep the reading order.
export const PHONE_CSS = `/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;
export function usesPhoneRules(spec: { layout?: { boxes?: Record<string, { pieces: { phone?: unknown; hidden?: true }[] }> } }): boolean {
  return Object.values(spec.layout?.boxes ?? {}).some((a) => a.pieces.some((p) => p.phone && !p.hidden));
}
const join = (a: string, b: string, sep: string) => (a && b ? `${a}${sep}${b}` : a || b);
// A piece's cell, layer and phone rule together.
export function pieceAttrs(p: { cell?: GridCell; layer?: number; phone?: { hide?: true; order?: number } }): { attrs: string; style: string } {
  const ph = phoneAttrs(p.phone);
  if (!p.cell) return ph;
  const c = cellAttrs(p.cell, p.layer);
  return { attrs: join(c.attrs, ph.attrs, " "), style: join(c.style, ph.style, ";") };
}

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
  if (view.fill || view.fine) return "";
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
