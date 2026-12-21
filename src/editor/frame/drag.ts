// The one drag state machine in the preview frame (editor rebuild, plan section 3):
// idle → pressed → dragging → idle.
// - A press starts nothing visible. The drag starts once the pointer moves 4 px.
// - Only the first pointer counts. A second one is ignored until the drag ends.
// - pointercancel, lost pointer capture, Escape and the window losing focus cancel.
// - Every move runs resolveDrop and draws its target. Release sends that same target, or
//   nothing when there is none. A press released before the threshold sends nothing.
// - A chip from Add pieces (armAdd) starts already dragging, with pointer positions the page
//   forwards in frame pixels.
// The machine never touches the page: the host builds the scene, sends messages and draws.

import type { PageEdit } from "../page-edits";
import { refusalAt, refusalUnder, resolveDropAt, type DragInfo, type Rect, type SlotScene } from "../drop";
import type { ScopeBriefs } from "../scope-words";
import type { DropTarget, Fine, PieceRef } from "../edits";
import type { GridCell } from "../../spec/sections";

export const THRESHOLD = 4;

export type Grab =
  // el: a library element at home (F5c). node: what follows the pointer while it drags.
  | { kind: "move"; piece: PieceRef | null; el?: string; info: DragInfo; node?: Element }
  | { kind: "add"; info: DragInfo }
  // least: the fewest columns the piece's longest word needs. hold: cells it must keep covering
  // (a panel and the pieces it carries). Both on canvases only.
  | { kind: "resize"; piece: PieceRef; cell: GridCell; edge: Edge; xs: [number, number][]; ys: [number, number][]; fine?: Fine; least?: number; hold?: GridCell }
  // A page container (F6): the frame works out the feedback and the edit for each point.
  | { kind: "page"; track: (x: number, y: number) => { fb: Feedback; edit: PageEdit | null } };

// Which sides of a cell a resize handle moves.
export type Edge = "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw";

export interface Feedback {
  target: DropTarget | null;
  bar?: Rect; // flow: where the piece goes in
  box?: Rect; // grid: the snapped cells. Flow into an empty spot: the spot.
  grid?: Rect[]; // a flow's starting grid, drawn faintly: the drop turns the flow into it
  guides?: Rect[]; // smart guides (T3): pink lines where the landing lines up with the box or another piece
  spots: (Rect & { key: string })[]; // empty boxes' drop areas that take the kind, with their "section/slot"
  size?: GridCell; // resize: the new cell
  label?: string; // words beside the box (a container's new size)
  refused?: Rect & { reason: string }; // no target: the box under the pointer that can't take it, and why (F4)
}

export type Sent =
  | { t: "drop"; piece: PieceRef; target: DropTarget }
  | { t: "dropEl"; el: string; target: DropTarget }
  | { t: "add"; target: DropTarget }
  | { t: "resize"; piece: PieceRef; c: number; r: number; w: number; h: number; fine?: Fine }
  | { t: "page"; edit: PageEdit };

export interface DragHost {
  scene(): SlotScene[];
  send(msg: Sent): void;
  draw(fb: Feedback | null): void;
  scope?(): ScopeBriefs | undefined; // where blocks fit (F4)
  // The dragged piece follows the pointer, as it looks on the page (Tracey, 2026-12-09: true
  // drag and drop). dx, dy: how far the pointer moved since the press. kept: a drop was sent,
  // so the piece stays where it was let go until the next render replaces the page.
  follow?(node: Element, dx: number, dy: number): void;
  unfollow?(kept: boolean): void;
}

// The track under a coordinate, or the nearest one (1-based).
export function trackAt(tracks: [number, number][], v: number): number {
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

export function cellRect(xs: [number, number][], ys: [number, number][], c: GridCell): Rect {
  const x0 = xs[Math.min(xs.length, c.c) - 1]!;
  const x1 = xs[Math.min(xs.length, c.c + c.w - 1) - 1]!;
  const y0 = ys[Math.min(ys.length, c.r) - 1]!;
  const y1 = ys[Math.min(ys.length, c.r + c.h - 1) - 1]!;
  return { left: x0[0], top: y0[0], right: x1[1], bottom: y1[1] };
}

const sameSlot = (a: { section: string; slot: string }, b: { section: string; slot: string }) => a.section === b.section && a.slot === b.slot;

// Where to draw a target in the scene entry it landed in.
export function feedbackFor(scene: SlotScene[], at: SlotScene | null, target: DropTarget | null, info: DragInfo, scope?: ScopeBriefs, p?: { x: number; y: number }): Feedback {
  const spots = scene.filter((s) => s.empty && !refusalAt(s, info, scope)).map((s) => ({ ...s.rect, key: `${s.slot.section}/${s.slot.slot}` }));
  if (!target || !at) {
    const no = p ? refusalUnder(scene, p, info, scope) : null;
    return { target: null, spots, ...(no ? { refused: { ...no.at.rect, reason: no.reason } } : {}) };
  }
  if (target.kind === "cell") {
    const xs = at.xs ?? [[at.rect.left, at.rect.right]];
    const ys = at.ys ?? [[at.rect.top, at.rect.bottom]];
    const fb: Feedback = { target, spots, box: cellRect(xs, ys, target.cell) };
    const self = info.piece && sameSlot(info.piece, at.slot) ? info.piece.id : undefined;
    // Other pieces' cells line up exactly with the landing cells when they share a track.
    const others = at.cells?.length ? at.cells.filter((c) => c.id !== self).map((c) => cellRect(xs, ys, c.cell)) : at.pieces.filter((p) => p.id !== self).map((p) => p.rect);
    const guides = guidesFor(fb.box!, at.base ?? at.rect, others);
    if (guides.length) fb.guides = guides;
    // The box's columns, faintly, over the rows it has now (a flow: the grid it becomes).
    {
      const top = ys[0]![0];
      const bottom = ys[Math.max(0, ys.length - 1 - (at.spare ?? 2))]![1];
      fb.grid = xs.map(([l, r]) => ({ left: l, right: r, top, bottom: Math.max(bottom, top + 24) }));
    }
    return fb;
  }
  const self = info.piece && sameSlot(info.piece, at.slot) ? info.piece.id : undefined;
  const list = at.pieces.filter((p) => p.id !== self);
  if (!list.length) return { target, spots, box: at.rect };
  const T = 3;
  const next = list[target.index];
  const prev = list[target.index - 1];
  if (at.axis === "column") {
    const y = next ? next.rect.top - T : prev!.rect.bottom + T;
    const r = (next ?? prev)!.rect;
    return { target, spots, bar: { left: r.left, right: r.right, top: y - 2, bottom: y + 2 } };
  }
  const r = (next ?? prev)!.rect;
  const x = next ? r.left - T : r.right + T;
  return { target, spots, bar: { left: x - 2, right: x + 2, top: r.top, bottom: r.bottom } };
}

// Smart guides (true drag and drop T3, as Wix and Squarespace show them; Tracey liked the
// template maker's pink guides, 2026-12-21): where the landing box's left, middle or right lines
// up with the box's own edge or middle, or another piece's, a pink line runs through it. The
// same for tops, middles and bottoms. A box line spans the box; a piece line spans both pieces.
export const GUIDE_NEAR = 2;
const HALF = 1; // 2 px wide, so the line shows over any page color
export function guidesFor(box: Rect, area: Rect, others: Rect[]): Rect[] {
  const out: Rect[] = [];
  const xs = (r: Rect) => [r.left, (r.left + r.right) / 2, r.right];
  const ys = (r: Rect) => [r.top, (r.top + r.bottom) / 2, r.bottom];
  const seen = new Set<string>();
  const add = (g: Rect) => {
    const k = `${Math.round(g.left)},${Math.round(g.top)},${Math.round(g.right)},${Math.round(g.bottom)}`;
    if (!seen.has(k)) (seen.add(k), out.push(g));
  };
  for (const o of others) {
    for (const x of xs(box)) for (const ox of xs(o)) if (Math.abs(x - ox) <= GUIDE_NEAR) add({ left: ox - HALF, right: ox + HALF, top: Math.min(box.top, o.top), bottom: Math.max(box.bottom, o.bottom) });
    for (const y of ys(box)) for (const oy of ys(o)) if (Math.abs(y - oy) <= GUIDE_NEAR) add({ top: oy - HALF, bottom: oy + HALF, left: Math.min(box.left, o.left), right: Math.max(box.right, o.right) });
  }
  for (const x of xs(box)) for (const ax of xs(area)) if (Math.abs(x - ax) <= GUIDE_NEAR) add({ left: ax - HALF, right: ax + HALF, top: area.top, bottom: area.bottom });
  for (const y of ys(box)) for (const ay of ys(area)) if (Math.abs(y - ay) <= GUIDE_NEAR) add({ top: ay - HALF, bottom: ay + HALF, left: area.left, right: area.right });
  return out;
}

// The cell a handle on `edge` gives when the pointer is over column `col` and row `row`. The
// opposite sides stay put. Never smaller than one cell or past the grid.
export function resizeCell(c: GridCell, edge: Edge, col: number, row: number, cols: number, rows: number): GridCell {
  let { c: x0, r: y0 } = c;
  let x1 = c.c + c.w - 1;
  let y1 = c.r + c.h - 1;
  if (edge.includes("e")) x1 = Math.max(x0, Math.min(cols, col));
  if (edge.includes("w")) x0 = Math.min(x1, Math.max(1, col));
  if (edge.includes("s")) y1 = Math.max(y0, Math.min(rows, row));
  if (edge.includes("n")) y0 = Math.min(y1, Math.max(1, row));
  const out: GridCell = { ...c, c: x0, r: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
  return out;
}

// A resize kept to its limits: at least `least` columns wide, growing away from the handle, and
// never off the cells in `hold`.
export function limitCell(s: GridCell, edge: Edge, cols: number, least?: number, hold?: GridCell): GridCell {
  let x0 = s.c;
  let x1 = s.c + s.w - 1;
  let y0 = s.r;
  let y1 = s.r + s.h - 1;
  if (least && x1 - x0 + 1 < least) {
    if (edge.includes("w")) x0 = Math.max(1, x1 - least + 1);
    else x1 = Math.min(cols, x0 + least - 1);
  }
  if (hold) {
    x0 = Math.min(x0, hold.c);
    y0 = Math.min(y0, hold.r);
    x1 = Math.max(x1, hold.c + hold.w - 1);
    y1 = Math.max(y1, hold.r + hold.h - 1);
  }
  return { ...s, c: x0, r: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

export class DragMachine {
  state: "idle" | "pressed" | "dragging" = "idle";
  private pointer = -1;
  private from = { x: 0, y: 0 };
  private grab: Grab | null = null;
  private scene: SlotScene[] = [];
  private now: Feedback | null = null;
  private pageEdit: PageEdit | null = null;

  constructor(private host: DragHost) {}

  // A press on a grip, or an armed chip (already dragging). False when a drag is under way.
  press(pointerId: number, x: number, y: number, grab: Grab, armed = false): boolean {
    if (this.state !== "idle") return false;
    this.pointer = pointerId;
    this.from = { x, y };
    this.grab = grab;
    this.state = "pressed";
    if (armed) this.begin(x, y);
    return true;
  }

  move(pointerId: number, x: number, y: number): void {
    if (this.state === "idle" || pointerId !== this.pointer) return;
    if (this.state === "pressed") {
      if (Math.hypot(x - this.from.x, y - this.from.y) < THRESHOLD) return;
      this.begin(x, y);
      return;
    }
    this.track(x, y);
  }

  release(pointerId: number, x: number, y: number): void {
    if (this.state === "idle" || pointerId !== this.pointer) return;
    const dragging = this.state === "dragging";
    if (dragging) this.track(x, y);
    const fb = this.now;
    const grab = this.grab!;
    const pageEdit = this.pageEdit; // end() clears it
    this.end(dragging && grab.kind === "move" && !!fb?.target);
    if (!dragging || !fb) return;
    if (grab.kind === "page") {
      if (pageEdit) this.host.send({ t: "page", edit: pageEdit });
      return;
    }
    if (grab.kind === "resize") {
      const s = fb.size;
      if (s && (s.c !== grab.cell.c || s.r !== grab.cell.r || s.w !== grab.cell.w || s.h !== grab.cell.h)) this.host.send({ t: "resize", piece: grab.piece, c: s.c, r: s.r, w: s.w, h: s.h, ...(grab.fine ? { fine: grab.fine } : {}) });
      return;
    }
    if (!fb.target) return;
    if (grab.kind === "move") this.host.send(grab.el || !grab.piece ? { t: "dropEl", el: grab.el!, target: fb.target } : { t: "drop", piece: grab.piece, target: fb.target });
    else this.host.send({ t: "add", target: fb.target });
  }

  cancel(): void {
    if (this.state !== "idle") this.end();
  }

  // The page scrolled during a drag: measure again.
  rescan(): void {
    if (this.state === "dragging") this.scene = this.host.scene();
  }

  // Window events: moves and releases anywhere, and every way a drag can be lost.
  listen(win: Window): void {
    win.addEventListener("pointermove", (e) => this.move(e.pointerId, e.clientX, e.clientY), true);
    win.addEventListener("pointerup", (e) => this.release(e.pointerId, e.clientX, e.clientY), true);
    win.addEventListener("pointercancel", (e) => {
      if (e.pointerId === this.pointer) this.cancel();
    }, true);
    win.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.state !== "idle") {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.cancel();
      }
    }, true);
    win.addEventListener("blur", () => this.cancel());
    win.addEventListener("scroll", () => this.rescan(), true);
  }

  // A grip lost its pointer capture: the drag is over.
  lost(pointerId: number): void {
    if (pointerId === this.pointer) this.cancel();
  }

  private begin(x: number, y: number): void {
    this.state = "dragging";
    // Lift the piece first: letting it out of clipping boxes can shift the page a little, so
    // the scene is measured after.
    const g = this.grab!;
    if (g.kind === "move" && g.node) this.host.follow?.(g.node, x - this.from.x, y - this.from.y);
    this.scene = this.host.scene();
    this.track(x, y);
  }

  private track(x: number, y: number): void {
    const grab = this.grab!;
    if (grab.kind === "page") {
      const r = grab.track(x, y);
      this.now = r.fb;
      this.pageEdit = r.edit;
    } else if (grab.kind === "resize") {
      const size = limitCell(resizeCell(grab.cell, grab.edge, trackAt(grab.xs, x), trackAt(grab.ys, y), grab.xs.length, grab.ys.length), grab.edge, grab.xs.length, grab.least, grab.hold);
      this.now = { target: null, spots: [], box: cellRect(grab.xs, grab.ys, size), size };
    } else {
      if (grab.kind === "move" && grab.node) {
        this.host.follow?.(grab.node, x - this.from.x, y - this.from.y);
        const r = grab.info.cells ?? grab.info.self?.[0];
        if (r) grab.info.corner = { x: r.left + x - this.from.x, y: r.top + y - this.from.y };
      }
      // The piece's own middle picks the box it goes into, so it lands where it shows. A chip
      // from Add pieces has no piece yet: the pointer picks.
      const r = grab.kind === "move" && grab.node ? grab.info.self?.[0] : undefined;
      const p = r ? { x: (r.left + r.right) / 2 + x - this.from.x, y: (r.top + r.bottom) / 2 + y - this.from.y } : { x, y };
      const scope = this.host.scope?.();
      const hit = resolveDropAt(this.scene, p, grab.info, scope);
      this.now = feedbackFor(this.scene, hit?.at ?? null, hit?.target ?? null, grab.info, scope, p);
    }
    this.host.draw(this.now);
  }

  private end(kept = false): void {
    this.host.unfollow?.(kept);
    this.state = "idle";
    this.pointer = -1;
    this.grab = null;
    this.now = null;
    this.pageEdit = null;
    this.scene = [];
    this.host.draw(null);
  }
}
