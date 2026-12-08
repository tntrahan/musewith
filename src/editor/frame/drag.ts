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

import { covered, resolveDropAt, type DragInfo, type Rect, type SlotScene } from "../drop";
import type { DropTarget, PieceRef } from "../edits";
import type { GridCell } from "../../spec/sections";

export const THRESHOLD = 4;

export type Grab =
  | { kind: "move"; piece: PieceRef; info: DragInfo }
  | { kind: "add"; info: DragInfo }
  | { kind: "resize"; piece: PieceRef; cell: GridCell; xs: [number, number][]; ys: [number, number][] };

export interface Feedback {
  target: DropTarget | null;
  bar?: Rect; // flow: where the piece goes in
  box?: Rect; // grid: the snapped cells. Flow into an empty spot: the spot.
  warn?: number; // pieces the drop sends to Waiting
  spots: Rect[]; // empty spots that take the kind
  size?: { w: number; h: number }; // resize: the new size in cells
}

export type Sent =
  | { t: "drop"; piece: PieceRef; target: DropTarget }
  | { t: "add"; target: DropTarget }
  | { t: "resize"; piece: PieceRef; w: number; h: number };

export interface DragHost {
  scene(): SlotScene[];
  send(msg: Sent): void;
  draw(fb: Feedback | null): void;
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
export function feedbackFor(scene: SlotScene[], at: SlotScene | null, target: DropTarget | null, info: DragInfo): Feedback {
  const spots = scene.filter((s) => !s.pieces.length && s.mode === "flow" && s.takes.includes(info.kind)).map((s) => s.rect);
  if (!target || !at) return { target: null, spots };
  if (target.kind === "cell") {
    const self = info.piece && sameSlot(info.piece, at.slot) ? info.piece.id : undefined;
    return { target, spots, box: cellRect(at.xs ?? [[at.rect.left, at.rect.right]], at.ys ?? [[at.rect.top, at.rect.bottom]], target.cell), warn: covered(at, target.cell, self).length };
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

export class DragMachine {
  state: "idle" | "pressed" | "dragging" = "idle";
  private pointer = -1;
  private from = { x: 0, y: 0 };
  private grab: Grab | null = null;
  private scene: SlotScene[] = [];
  private now: Feedback | null = null;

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
    this.end();
    if (!dragging || !fb) return;
    if (grab.kind === "resize") {
      if (fb.size && (fb.size.w !== grab.cell.w || fb.size.h !== grab.cell.h)) this.host.send({ t: "resize", piece: grab.piece, ...fb.size });
      return;
    }
    if (!fb.target) return;
    if (grab.kind === "move") this.host.send({ t: "drop", piece: grab.piece, target: fb.target });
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
    if (grab.kind === "resize") {
      const c = grab.cell;
      const w = Math.max(1, Math.min(grab.xs.length - c.c + 1, trackAt(grab.xs, x) - c.c + 1));
      const h = Math.max(1, Math.min(grab.ys.length - c.r + 1, trackAt(grab.ys, y) - c.r + 1));
      this.now = { target: null, spots: [], box: cellRect(grab.xs, grab.ys, { ...c, w, h }), size: { w, h } };
    } else {
      const hit = resolveDropAt(this.scene, { x, y }, grab.info);
      this.now = feedbackFor(this.scene, hit?.at ?? null, hit?.target ?? null, grab.info);
    }
    this.host.draw(this.now);
  }

  private end(): void {
    this.state = "idle";
    this.pointer = -1;
    this.grab = null;
    this.now = null;
    this.scene = [];
    this.host.draw(null);
  }
}
