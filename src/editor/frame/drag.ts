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
import type { DropTarget, PieceRef } from "../edits";
import type { GridCell } from "../../spec/sections";

export const THRESHOLD = 4;

export type Grab =
  | { kind: "move"; piece: PieceRef | null; el?: string; info: DragInfo } // el: a library element at home (F5c)
  | { kind: "add"; info: DragInfo }
  | { kind: "resize"; piece: PieceRef; cell: GridCell; edge: Edge; xs: [number, number][]; ys: [number, number][] }
  // A page container (F6): the frame works out the feedback and the edit for each point.
  | { kind: "page"; track: (x: number, y: number) => { fb: Feedback; edit: PageEdit | null } };

// Which sides of a cell a resize handle moves.
export type Edge = "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw";

export interface Feedback {
  target: DropTarget | null;
  bar?: Rect; // flow: where the piece goes in
  box?: Rect; // grid: the snapped cells. Flow into an empty spot: the spot.
  grid?: Rect[]; // a flow's starting grid, drawn faintly: the drop turns the flow into it
  spots: (Rect & { key: string })[]; // empty boxes' drop areas that take the kind, with their "section/slot"
  size?: GridCell; // resize: the new cell
  label?: string; // words beside the box (a container's new size)
  refused?: Rect & { reason: string }; // no target: the box under the pointer that can't take it, and why (F4)
}

export type Sent =
  | { t: "drop"; piece: PieceRef; target: DropTarget }
  | { t: "dropEl"; el: string; target: DropTarget }
  | { t: "add"; target: DropTarget }
  | { t: "resize"; piece: PieceRef; c: number; r: number; w: number; h: number }
  | { t: "page"; edit: PageEdit };

export interface DragHost {
  scene(): SlotScene[];
  send(msg: Sent): void;
  draw(fb: Feedback | null): void;
  scope?(): ScopeBriefs | undefined; // where blocks fit (F4)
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
    // A flow about to become a grid: its columns, faintly, over the rows it has now.
    if (at.mode === "flow") {
      const top = ys[0]![0];
      const bottom = ys[Math.max(0, ys.length - 3)]![1];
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
    this.end();
    if (!dragging || !fb) return;
    if (grab.kind === "page") {
      if (pageEdit) this.host.send({ t: "page", edit: pageEdit });
      return;
    }
    if (grab.kind === "resize") {
      const s = fb.size;
      if (s && (s.c !== grab.cell.c || s.r !== grab.cell.r || s.w !== grab.cell.w || s.h !== grab.cell.h)) this.host.send({ t: "resize", piece: grab.piece, c: s.c, r: s.r, w: s.w, h: s.h });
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
      const size = resizeCell(grab.cell, grab.edge, trackAt(grab.xs, x), trackAt(grab.ys, y), grab.xs.length, grab.ys.length);
      this.now = { target: null, spots: [], box: cellRect(grab.xs, grab.ys, size), size };
    } else {
      const scope = this.host.scope?.();
      const hit = resolveDropAt(this.scene, { x, y }, grab.info, scope);
      this.now = feedbackFor(this.scene, hit?.at ?? null, hit?.target ?? null, grab.info, scope, { x, y });
    }
    this.host.draw(this.now);
  }

  private end(): void {
    this.state = "idle";
    this.pointer = -1;
    this.grab = null;
    this.now = null;
    this.pageEdit = null;
    this.scene = [];
    this.host.draw(null);
  }
}
