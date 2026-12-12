// Where a dragged piece lands (free placement F3, plan section 5.4). Pure: the frame builds the
// scene from the page, calls resolveDrop on every pointer move to draw the insertion bar or the
// snapped cells, and sends the same target on release. Nothing else decides a drop.
//
// The only rules:
// 1. Candidates. A box is a candidate when its rect, grown by 12 px and at least 24 px each way,
//    holds the pointer, the piece fits it by scope (F4: the box's part has a block for the kind,
//    or the piece's own block fits the box's template), and it does not lie inside the dragged
//    piece. A box under the pointer that the piece does not fit gives a refusal with a reason
//    (refusalAt), drawn as a red tag. Copies are fine: applyEdit gives a repeat a copy id.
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
import { familyOf, type PieceId } from "../spec/arrangement";
import type { DropTarget, Fine, PieceRef, SlotRef } from "./edits";
import { FINE_ROW } from "../spec/sections";
import { isZone } from "../spec/card";
import { CANT, reasonFor, type ScopeBriefs } from "./scope-words";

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
  takes: string[]; // kinds its part has a block for
  template?: string; // the Jcink template it sits in (F4)
  part?: string; // its part (F5c)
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
  page?: true; // a page zone beside the header and board
  // Fine rows (T2): ys are FINE_ROW px rows. fine: the box is not fine yet, so a drop carries
  // where every piece sits now in fine rows (cells holds the same), and applyEdit turns it fine.
  fineRows?: true;
  fine?: Fine;
  spare?: number; // how many of ys are spare rows under the last (2 when absent)
  // The box without its spare rows. Only a piece already in the box reaches the spare rows, so
  // they never catch a drop meant for the box below (T2).
  base?: Rect;
}

export interface DragInfo {
  piece?: PieceRef; // absent for a chip from Add pieces
  component?: string; // the dragged piece's component. Absent for a chip.
  kind: string;
  own: boolean;
  block?: string; // the block the piece prints with now (F4): kept where the box's part has none
  size?: { w: number; h: number }; // the piece's cell size in grid mode
  grab?: [number, number]; // which cell of the piece the pointer holds
  // Where the dragged piece's top left corner is now (it follows the pointer). In a grid the
  // piece snaps from this corner, so it lands where it shows (Tracey, 2026-12-09).
  corner?: { x: number; y: number };
  // The piece's cells on the page when the drag started (a piece may sit centered inside
  // them): their corner is what snaps.
  cells?: Rect;
  self?: Rect[]; // the dragged piece and everything inside it: never a target
  el?: ElementDrag; // a library element leaving its place (F5c)
}

// What an element drag knows about where the element may go (library/elements.json).
export interface ElementDrag {
  address: string;
  fits: string[]; // templates its macros work in
  from: string | null; // the template it sits in now: it travels only within its family
  inner?: string[]; // spots inside it ("<part>/<slot>")
  stay?: string[]; // a script keeps it inside these spots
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

const under = (s: SlotScene, p: { x: number; y: number }, drag?: DragInfo) => {
  const home = !!drag?.piece && sameSlot(drag.piece, s.slot);
  const r = catchRect(home || !s.base ? s.rect : s.base);
  return p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
};

// Why the piece can't go in this box, or null when it can (rule 1). Without scope (old tests),
// only the box part's own kinds fit.
export function refusalAt(s: SlotScene, drag: DragInfo, scope?: ScopeBriefs): string | null {
  const e = drag.el;
  if (e) {
    if (!s.template) return `${CANT} This spot does not take this piece.`;
    if (!e.fits.includes(s.template)) return reasonFor({ fits: e.fits }, s.template);
    if (e.from && !familyOf(e.from).includes(s.template)) return `${CANT} It stays with the rest of its template.`;
    const key = `${s.part}/${s.slot.slot}`;
    if (e.inner?.includes(key)) return `${CANT} That spot is inside it.`;
    if (e.stay && !e.stay.includes(key)) return `${CANT} The skin's script looks for it where it is.`;
    return null;
  }
  if (s.takes.includes(drag.kind)) return null;
  if (!drag.block) return `${CANT} This spot does not take this piece.`;
  const brief = scope?.[drag.block];
  if (!brief || !s.template) return `${CANT} This spot does not take this piece.`;
  return brief.fits.includes(s.template) ? null : reasonFor(brief, s.template);
}

function candidate(s: SlotScene, p: { x: number; y: number }, drag: DragInfo, scope?: ScopeBriefs): boolean {
  if (!under(s, p, drag)) return false;
  if (refusalAt(s, drag, scope)) return false;
  if (drag.self?.some((x) => inside(s.rect, x))) return false;
  return true;
}

export function resolveDrop(scene: SlotScene[], p: { x: number; y: number }, drag: DragInfo, scope?: ScopeBriefs): DropTarget | null {
  return resolveDropAt(scene, p, drag, scope)?.target ?? null;
}

// When nothing takes the drop: the deepest box under the pointer that refuses it, with why.
export function refusalUnder(scene: SlotScene[], p: { x: number; y: number }, drag: DragInfo, scope?: ScopeBriefs): { at: SlotScene; reason: string } | null {
  const found = scene
    .filter((s) => under(s, p, drag) && !drag.self?.some((x) => inside(s.rect, x)))
    .map((s) => ({ at: s, reason: refusalAt(s, drag, scope) }))
    .filter((x): x is { at: SlotScene; reason: string } => !!x.reason);
  found.sort((a, b) => b.at.depth - a.at.depth || area(a.at.rect) - area(b.at.rect));
  return found[0] ?? null;
}

// The same, with the scene entry it landed in, so the frame draws the bar or cells in the right
// copy of a spot that repeats (every post).
export function resolveDropAt(scene: SlotScene[], p: { x: number; y: number }, drag: DragInfo, scope?: ScopeBriefs): { target: DropTarget; at: SlotScene } | null {
  const found = scene.filter((s) => candidate(s, p, drag, scope));
  if (!found.length) return null;
  found.sort((a, b) => b.depth - a.depth || area(a.rect) - area(b.rect));
  const inRect = (r: Rect) => p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
  // An empty box's drop area reaches past its marker. Where it spreads sideways over a box with
  // pieces in the same row (one that starts right of the marker and spans its top) at the same depth that the point is
  // really in, the box with pieces wins: a drop on links lands among them, never in an invisible
  // neighbor (an empty links box beside them). A box stacked under the marker loses, since the
  // drop area shows over it. An empty box nested inside another (deeper) still wins there.
  let s = found[0]!;
  if (s.empty) {
    const e = s;
    const beside = (r: Rect) => r.left > e.rect.left + 2 && r.top <= e.rect.top + 2 && r.bottom > e.rect.top;
    // An empty page zone's marker sits at the edge of the header or the board, so its drop area
    // lies over them: there any box with pieces really under the point wins, at any depth.
    const real = found.find((o) => !o.empty && (e.page || (o.depth >= e.depth && beside(o.base ?? o.rect))) && inRect(o.base ?? o.rect));
    if (real) s = real;
  }
  // A box reaches the point only by its spare rows (outside its base), and the box really under the point refuses
  // the piece: the refusal wins, so a drop never lands in a box the buyer can't see there.
  if (!s.empty && !inRect(s.base ?? s.rect) && scene.some((o) => o !== s && o.depth >= s.depth && inRect(o.rect) && refusalAt(o, drag, scope))) return null;
  const target = s.mode === "grid" || s.xs ? gridTarget(s, p, drag) : flowTarget(s, p, drag);
  if (target.kind === "cell" && s.fine) target.fine = s.fine;
  return { target, at: s };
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

// The track (1-based) whose start is nearest v.
function nearestStart(tracks: [number, number][], v: number): number {
  let best = 0;
  tracks.forEach(([a], i) => {
    if (Math.abs(a - v) < Math.abs(tracks[best]![0] - v)) best = i;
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
  // In fine rows a piece from elsewhere keeps its height on the page (a chip: 40 px).
  const tall = drag.self?.[0] ? drag.self[0].bottom - drag.self[0].top : 40;
  // Between zones of one card (L2) a piece keeps its width on the page.
  const sib = !home && !!drag.piece && !!drag.self?.[0] && drag.piece.section === s.slot.section && isZone(drag.piece.slot) && isZone(s.slot.slot);
  const colW = xs[0] ? xs[0][1] - xs[0][0] : 0;
  const keep = sib && colW > 0 ? { w: Math.max(1, Math.ceil((drag.self![0]!.right - drag.self![0]!.left - 1) / colW)), h: 1 } : null;
  const size0 = home && drag.size ? drag.size : (keep ?? s.sizes?.[drag.kind] ?? DEFAULT_SIZE);
  const size = s.fineRows && !home ? { w: size0.w, h: Math.max(1, Math.round(tall / FINE_ROW)) } : size0;
  let w = Math.max(1, Math.min(cols, size.w));
  let h = Math.max(1, Math.min(rows, size.h));
  // An empty box has no layout of its own: a piece from elsewhere keeps its width on the page, up
  // to the whole box (Tracey, 2026-12-10: a search bar moved into a narrow side shrank to 57 px).
  if (s.empty && !home && drag.self?.[0] && colW > 0) w = Math.min(cols, Math.max(w, Math.ceil((drag.self[0].right - drag.self[0].left - 1) / colW)));
  // From elsewhere the piece takes this box's size for it: those cells center on the point (the
  // dragged piece's middle, or the pointer for a chip from Add pieces).
  const grabOf = (w: number, h: number) => (home && drag.grab ? drag.grab : [Math.floor((w - 1) / 2), Math.floor((h - 1) / 2)]);
  const pc = track(xs, p.x);
  const pr = track(ys, p.y);
  // Following the pointer: the track whose start is nearest the piece's corner.
  const k = home ? drag.corner : undefined;
  const at = (w: number, h: number): GridCell =>
    k
      ? { c: Math.max(1, Math.min(cols - w + 1, nearestStart(xs, k.x))), w, r: Math.max(1, Math.min(rows - h + 1, nearestStart(ys, k.y))), h }
      : {
          c: Math.max(1, Math.min(cols - w + 1, pc - Math.min(grabOf(w, h)[0]!, w - 1))),
          w,
          r: Math.max(1, Math.min(rows - h + 1, pr - Math.min(grabOf(w, h)[1]!, h - 1))),
          h,
        };
  let cell = at(w, h);
  if (!home && !covered(s, { c: pc, w: 1, r: pr, h: 1 }).length) {
    // On a free cell: shrink until it covers nothing.
    while (w > 1 && covered(s, (cell = at(w, h))).length) w--;
    // Fine rows keep the piece's height: its words would grow the rows back anyway.
    while (!s.fineRows && h > 1 && covered(s, (cell = at(w, h))).length) h--;
    cell = at(w, h);
  }
  return { kind: "cell", slot: s.slot, cell };
}
