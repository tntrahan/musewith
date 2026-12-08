// Where a dragged piece lands (free placement F3, plan section 5.4). Pure: the frame builds the
// scene from the page, calls resolveDrop on every pointer move to draw the insertion bar or the
// snapped cells, and sends the same target on release. Nothing else decides a drop.
//
// The only rules:
// 1. Candidates. A box is a candidate when its rect, grown by 12 px and at least 24 px each way,
//    holds the pointer, it takes the kind, an own kind does not already sit elsewhere in the
//    component (unless this is that same piece moving), it does not lie inside the dragged
//    piece, and it is in the dragged piece's component (header and navigation share one).
//    Empty boxes count, with the 48 px drop area the scene gives them (rule 6).
// 2. Deepest wins. A tie goes to the smaller area.
// 3. Grid box. Snap with the piece's size and grab cell. A piece from elsewhere takes the part's
//    size for its kind, else 4 by 1, and shrinks to fit when the pointer sits on a free cell.
//    Over taken cells it keeps its size. Pieces under it stay. (applyEdit gives it the layer
//    above the highest piece it covers.)
// 4. Flow box, not lined. The scene carries its starting grid (library/layouts.json), and the
//    drop snaps to it as in rule 3. applyEdit turns the flow into that grid and places the
//    piece, as one edit.
// 5. Lined box. The index counts the pieces before the pointer along the box's axis, leaving out
//    the dragged piece itself.
// 6. Empty boxes. The scene gives each a 48 px drop area at its marker. The page never moves.
// 7. Nothing matches: null. Release cancels.
//
// Runs in the browser: no zod, no Node imports.

import type { GridCell } from "../spec/sections";
import type { PieceId } from "../spec/arrangement";
import type { DropTarget, PieceRef, SlotRef } from "./edits";

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface SlotScene {
  slot: SlotRef;
  component: string; // componentOf(section, template)
  rect: Rect;
  depth: number; // nesting level: deeper wins
  takes: string[];
  ownInComponent: string[]; // own kinds already in the component
  mode: "flow" | "grid";
  axis: "row" | "column";
  pieces: { id: PieceId; rect: Rect }[]; // visible pieces only
  // Grid boxes: the tracks and cells. Flow boxes that are not lined: their starting grid (rule
  // 4). A flow box without them keeps its line (rule 5).
  xs?: [number, number][]; // column tracks
  ys?: [number, number][]; // row tracks, plus 2 spare rows
  cells?: { id: PieceId; cell: GridCell }[];
  sizes?: Record<string, { w: number; h: number }>; // the part's own size per kind (grid.place)
  empty?: true; // an empty box: its rect is the 48 px drop area (rule 6)
}

export interface DragInfo {
  piece?: PieceRef; // absent for a chip from Add pieces
  component?: string; // the dragged piece's component. Absent for a chip.
  kind: string;
  own: boolean;
  size?: { w: number; h: number }; // the piece's cell size in grid mode
  grab?: [number, number]; // which cell of the piece the pointer holds
  self?: Rect[]; // the dragged piece and everything inside it: never a target
}

export const GROW = 12;
export const MIN_SIZE = 24; // thin boxes grow to this, each way
export const DROP_AREA = 48; // an empty box's drop area (rule 6)
export const DEFAULT_SIZE = { w: 4, h: 1 };

const sameSlot = (a: SlotRef, b: SlotRef) => a.section === b.section && a.slot === b.slot;
const area = (r: Rect) => (r.right - r.left) * (r.bottom - r.top);
const inside = (a: Rect, b: Rect) => a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 1;

export function catchRect(r: Rect): Rect {
  const g = { left: r.left - GROW, top: r.top - GROW, right: r.right + GROW, bottom: r.bottom + GROW };
  if (g.bottom - g.top < MIN_SIZE) {
    const mid = (g.top + g.bottom) / 2;
    g.top = mid - MIN_SIZE / 2;
    g.bottom = mid + MIN_SIZE / 2;
  }
  if (g.right - g.left < MIN_SIZE) {
    const mid = (g.left + g.right) / 2;
    g.left = mid - MIN_SIZE / 2;
    g.right = mid + MIN_SIZE / 2;
  }
  return g;
}

function candidate(s: SlotScene, p: { x: number; y: number }, drag: DragInfo): boolean {
  const r = catchRect(s.rect);
  if (p.x < r.left || p.x > r.right || p.y < r.top || p.y > r.bottom) return false;
  if (!s.takes.includes(drag.kind)) return false;
  if (drag.component !== undefined && drag.component !== s.component) return false;
  const moving = !!drag.piece && drag.component === s.component;
  if (drag.own) {
    // The spot already shows this kind: only the same piece, in its own spot, may land.
    const here = s.pieces.some((x) => x.id === drag.kind) || s.cells?.some((x) => x.id === drag.kind);
    if (here && !(drag.piece && sameSlot(drag.piece, s.slot))) return false;
    if (s.ownInComponent.includes(drag.kind) && !moving) return false;
  }
  if (drag.self?.some((x) => inside(s.rect, x))) return false;
  return true;
}

export function resolveDrop(scene: SlotScene[], p: { x: number; y: number }, drag: DragInfo): DropTarget | null {
  return resolveDropAt(scene, p, drag)?.target ?? null;
}

// The same, with the scene entry it landed in, so the frame draws the bar or cells in the right
// copy of a spot that repeats (every post).
export function resolveDropAt(scene: SlotScene[], p: { x: number; y: number }, drag: DragInfo): { target: DropTarget; at: SlotScene } | null {
  const found = scene.filter((s) => candidate(s, p, drag));
  if (!found.length) return null;
  found.sort((a, b) => b.depth - a.depth || area(a.rect) - area(b.rect));
  const s = found[0]!;
  return { target: s.mode === "grid" || s.xs ? gridTarget(s, p, drag) : flowTarget(s, p, drag), at: s };
}

// ---------- Flow ----------

function before(r: Rect, p: { x: number; y: number }, axis: "row" | "column"): boolean {
  if (axis === "column") return (r.top + r.bottom) / 2 < p.y;
  // A row may wrap: a piece on a line above comes before, one on a line below after, and on the
  // pointer's own line its middle decides.
  if (p.y > r.bottom) return true;
  if (p.y < r.top) return false;
  return (r.left + r.right) / 2 < p.x;
}

function flowTarget(s: SlotScene, p: { x: number; y: number }, drag: DragInfo): DropTarget {
  const own = drag.piece && sameSlot(drag.piece, s.slot) ? drag.piece.id : undefined;
  const index = s.pieces.filter((x) => x.id !== own && before(x.rect, p, s.axis)).length;
  return { kind: "insert", slot: s.slot, index };
}

// ---------- Grid ----------

// The track under a coordinate, or the nearest one.
function track(tracks: [number, number][], v: number): number {
  let best = 0;
  let dist = Infinity;
  tracks.forEach(([a, b], i) => {
    const d = v < a ? a - v : v > b ? v - b : 0;
    if (d < dist) {
      dist = d;
      best = i;
    }
  });
  return best + 1;
}

const overlaps = (a: GridCell, b: GridCell) => a.c < b.c + b.w && b.c < a.c + a.w && a.r < b.r + b.h && b.r < a.r + a.h;

// The pieces a cell would sit over (it draws on top of them).
export function covered(s: SlotScene, cell: GridCell, self?: PieceId): PieceId[] {
  return (s.cells ?? []).filter((x) => x.id !== self && overlaps(x.cell, cell)).map((x) => x.id);
}

function gridTarget(s: SlotScene, p: { x: number; y: number }, drag: DragInfo): DropTarget {
  const xs = s.xs ?? [[s.rect.left, s.rect.right]];
  const ys = s.ys ?? [[s.rect.top, s.rect.bottom]];
  const cols = xs.length;
  const rows = ys.length;
  const home = !!drag.piece && sameSlot(drag.piece, s.slot);
  const self = home ? drag.piece!.id : undefined;
  const size = home && drag.size ? drag.size : (s.sizes?.[drag.kind] ?? DEFAULT_SIZE);
  const grab = home && drag.grab ? drag.grab : [0, 0];
  let w = Math.max(1, Math.min(cols, size.w));
  let h = Math.max(1, Math.min(rows, size.h));
  const pc = track(xs, p.x);
  const pr = track(ys, p.y);
  const at = (w: number, h: number): GridCell => ({
    c: Math.max(1, Math.min(cols - w + 1, pc - Math.min(grab[0]!, w - 1))),
    w,
    r: Math.max(1, Math.min(rows - h + 1, pr - Math.min(grab[1]!, h - 1))),
    h,
  });
  let cell = at(w, h);
  if (!home && !covered(s, { c: pc, w: 1, r: pr, h: 1 }).length) {
    // On a free cell: shrink until it covers nothing.
    while (w > 1 && covered(s, (cell = at(w, h))).length) w--;
    while (h > 1 && covered(s, (cell = at(w, h))).length) h--;
    cell = at(w, h);
  }
  return { kind: "cell", slot: s.slot, cell };
}
