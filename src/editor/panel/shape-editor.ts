// The shape creator's point editor (SH3, docs/template-maker-plan.md). It sits on the card of a
// drawn shape piece ("Your own shape"). The buyer drags points on a square drawing board, clicks
// the outline to add a point, and sets each point's roundness and curve. Snap keeps points on a
// 5% grid (hold Alt to place freely). Mirror keeps a symmetric shape symmetric while dragging.
//
// Every finished change sends one settings Edit through `put`, so Undo works and the preview and
// the paid skin redraw from the spec. Points move on the board while dragging, then save on release.
//
// Plain DOM (no Web Awesome), so it runs in jsdom tests.

import { ELEMENT_COLORS } from "../../spec/sections";
import { checkShape, flipShape, SHAPE_DASH, SHAPE_LINE_MAX, SHAPE_LINE_STYLES, SHAPE_OPACITY, SHAPE_TURN_MAX, type ShapeLineStyle, SHAPE_MAX_POINTS, SHAPE_MAX_ROUND, SHAPE_MIN_POINTS, SHAPE_SIZE, SHAPE_STARTS, shapePath, type Shape, type ShapePoint } from "../../shapes/shape";

const NS = "http://www.w3.org/2000/svg";
export const SNAP = 50; // 5% of the box
const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};
const s = (tag: string, attrs: Record<string, string>): SVGElement => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
};
const clamp = (v: number) => Math.max(0, Math.min(SHAPE_SIZE, Math.round(v)));
const snapTo = (v: number, on: boolean) => clamp(on ? Math.round(v / SNAP) * SNAP : v);

// The picked point and the switches, kept per piece while the panel redraws.
const memory = new Map<string, { picked: number; snap: boolean; mirror: boolean }>();

// Point edits as plain functions, so tests can check them without a pointer.
export function addPoint(shape: Shape, at: { x: number; y: number }): { shape: Shape; index: number } {
  const pts = shape.points;
  if (pts.length >= SHAPE_MAX_POINTS) return { shape, index: -1 };
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]!;
    const b = pts[(i + 1) % pts.length]!;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const t = dx || dy ? Math.max(0, Math.min(1, ((at.x - a.x) * dx + (at.y - a.y) * dy) / (dx * dx + dy * dy))) : 0;
    const d = Math.hypot(a.x + t * dx - at.x, a.y + t * dy - at.y);
    if (d < bestD) [best, bestD] = [i, d];
  }
  const next = pts.map((p) => ({ ...p }));
  delete next[best]!.c; // the line it splits is two lines now
  next.splice(best + 1, 0, { x: clamp(at.x), y: clamp(at.y) });
  return { shape: { ...shape, points: next }, index: best + 1 };
}
export function removePoint(shape: Shape, i: number): Shape {
  if (shape.points.length <= SHAPE_MIN_POINTS) return shape;
  return { ...shape, points: shape.points.filter((_, j) => j !== i) };
}
// The point a mirror drag moves with point i: the one at the same height across the middle.
export function mirrorOf(shape: Shape, i: number): number {
  const p = shape.points[i]!;
  if (p.x === SHAPE_SIZE / 2) return -1;
  return shape.points.findIndex((q, j) => j !== i && Math.abs(q.x - (SHAPE_SIZE - p.x)) <= 1 && Math.abs(q.y - p.y) <= 1);
}
export function movePoint(shape: Shape, i: number, to: { x: number; y: number }, mirror: boolean): Shape {
  const twin = mirror ? mirrorOf(shape, i) : -1;
  const points = shape.points.map((p) => ({ ...p }));
  points[i] = { ...points[i]!, x: clamp(to.x), y: clamp(to.y) };
  if (twin >= 0) points[twin] = { ...points[twin]!, x: clamp(SHAPE_SIZE - to.x), y: clamp(to.y) };
  return { ...shape, points };
}
export function toggleCurve(shape: Shape, i: number): Shape {
  const points = shape.points.map((p) => ({ ...p }));
  const p = points[i]!;
  if (p.c) delete p.c;
  else {
    const q = points[(i + 1) % points.length]!;
    // Pull the handle out from the line's middle, toward the outside of the box's center.
    const mx = (p.x + q.x) / 2;
    const my = (p.y + q.y) / 2;
    const ox = mx - SHAPE_SIZE / 2;
    const oy = my - SHAPE_SIZE / 2;
    const len = Math.hypot(ox, oy) || 1;
    p.c = { x: clamp(mx + (ox / len) * 150), y: clamp(my + (oy / len) * 150) };
    delete p.r;
  }
  return { ...shape, points };
}

// The editor. put: saves a shape (null goes back to the plain box). near: where an error shows.
// outline: true for the skin's colors, false for no outline (a shaped box in the Skin Builder,
// whose own border the mask trims), or the template maker's colors as name to label.
export function shapeEditor(id: string, now: Shape | undefined, put: (next: Shape | null, near: HTMLElement) => void, outline: boolean | Record<string, string> = true, turnRow = true): HTMLElement {
  const palette: Record<string, string> =
    outline === true ? Object.fromEntries(Object.entries(ELEMENT_COLORS).filter(([k]) => k !== "transparent").map(([k, v]) => [k, v.label])) : outline || {};
  const colorKeys = outline === true ? Object.keys(ELEMENT_COLORS) : Object.keys(palette);
  const firstColor = outline === true ? "border" : Object.keys(palette).includes("line") ? "line" : (Object.keys(palette)[0] ?? "");
  const mem = memory.get(id) ?? { picked: 0, snap: true, mirror: false };
  memory.set(id, mem);
  let shape: Shape = now ?? SHAPE_STARTS.square!.shape;
  if (mem.picked >= shape.points.length) mem.picked = 0;
  const box = h("div", { class: "tune-shape", role: "group", "aria-label": "Shape" });
  const save = (next: Shape) => {
    if (checkShape(next, colorKeys)) return;
    put(next, box);
  };

  // Starting points.
  const start = h("label", { class: "tune-row tune-shape-start" }, h("span", { class: "tune-slot-name" }, "Start from"));
  const pick = h("select", {});
  pick.append(h("option", { value: "" }, "Pick a starting shape"));
  for (const [k, v] of Object.entries(SHAPE_STARTS)) pick.append(h("option", { value: k }, v.label));
  pick.addEventListener("change", () => {
    const st = SHAPE_STARTS[pick.value];
    if (st) {
      mem.picked = 0;
      const next: Shape = { ...st.shape };
      if (shape.line) next.line = shape.line;
      if (shape.rot) next.rot = shape.rot;
      save(next);
    }
  });
  start.append(pick);

  // The drawing board.
  const board = s("svg", { class: "tune-shape-board", viewBox: `-40 -40 ${SHAPE_SIZE + 80} ${SHAPE_SIZE + 80}`, tabindex: "0", role: "application", "aria-label": "Shape points. Arrow keys move the picked point, Delete removes it." }) as SVGSVGElement;
  const at = (e: PointerEvent | MouseEvent) => {
    const r = board.getBoundingClientRect();
    if (!r.width || !r.height) return { x: 0, y: 0 };
    const size = SHAPE_SIZE + 80;
    return { x: ((e.clientX - r.left) / r.width) * size - 40, y: ((e.clientY - r.top) / r.height) * size - 40 };
  };
  const paint = () => {
    board.replaceChildren(
      s("rect", { x: "0", y: "0", width: String(SHAPE_SIZE), height: String(SHAPE_SIZE), class: "tune-shape-frame" }),
      // Points are drawn and moved unturned. A dashed line shows the shape as the page turns it.
      s("path", { d: shapePath({ points: shape.points }), class: "tune-shape-fill" }),
    );
    if (shape.rot) board.append(s("path", { d: shapePath({ points: shape.points, rot: shape.rot }), class: "tune-shape-turned" }));
    shape.points.forEach((p, i) => {
      const dot = s("circle", { cx: String(p.x), cy: String(p.y), r: i === mem.picked ? "34" : "26", class: `tune-shape-point${i === mem.picked ? " is-picked" : ""}`, "data-i": String(i) });
      board.append(dot);
    });
    const c = shape.points[mem.picked]?.c;
    if (c) board.append(s("rect", { x: String(c.x - 24), y: String(c.y - 24), width: "48", height: "48", class: "tune-shape-handle", "data-handle": "1" }));
  };

  let drag: { i: number; handle: boolean; moved?: boolean } | null = null;
  board.addEventListener("pointerdown", (e) => {
    const t = e.target as Element;
    if (t.getAttribute("data-handle")) drag = { i: mem.picked, handle: true };
    else if (t.hasAttribute("data-i")) {
      mem.picked = Number(t.getAttribute("data-i"));
      drag = { i: mem.picked, handle: false };
    } else if (t.classList.contains("tune-shape-fill") || t.classList.contains("tune-shape-frame")) {
      const p = at(e);
      const added = addPoint(shape, { x: snapTo(p.x, mem.snap && !e.altKey), y: snapTo(p.y, mem.snap && !e.altKey) });
      if (added.index >= 0) {
        mem.picked = added.index;
        save(added.shape);
      }
      return;
    }
    if (drag) board.setPointerCapture?.(e.pointerId);
    paint();
    draw();
  });
  board.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const p = at(e);
    const on = mem.snap && !e.altKey;
    const to = { x: snapTo(p.x, on), y: snapTo(p.y, on) };
    if (drag.handle) {
      const points = shape.points.map((q) => ({ ...q }));
      points[drag.i] = { ...points[drag.i]!, c: to };
      shape = { ...shape, points };
    } else shape = movePoint(shape, drag.i, to, mem.mirror);
    drag.moved = true;
    paint();
  });
  const end = () => {
    if (!drag) return;
    const moved = drag.moved;
    drag = null;
    if (moved) save(shape);
  };
  board.addEventListener("pointerup", end);
  board.addEventListener("pointercancel", end);
  board.addEventListener("keydown", (e) => {
    const p = shape.points[mem.picked];
    if (!p) return;
    const step = mem.snap && !e.altKey ? SNAP : 10;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (moves[e.key]) {
      e.preventDefault();
      const [dx, dy] = moves[e.key]!;
      save(movePoint(shape, mem.picked, { x: p.x + dx, y: p.y + dy }, mem.mirror));
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      save(removePoint(shape, mem.picked));
    } else if (e.key === "Tab" && !e.shiftKey && mem.picked < shape.points.length - 1) {
      e.preventDefault();
      mem.picked++;
      paint();
      draw();
    } else if (e.key === "Tab" && e.shiftKey && mem.picked > 0) {
      e.preventDefault();
      mem.picked--;
      paint();
      draw();
    }
  });

  // The picked point's settings and the switches.
  const tools = h("div", { class: "tune-shape-tools" });
  const draw = () => {
    tools.replaceChildren();
    const p: ShapePoint | undefined = shape.points[mem.picked];
    const btn = (label: string, cls: string, on: () => void, disabled = false, pressed?: boolean) => {
      const b = h("button", { type: "button", class: `pv-btn tune-small ${cls}` }, label);
      if (disabled) b.disabled = true;
      if (pressed !== undefined) b.setAttribute("aria-pressed", String(pressed));
      b.addEventListener("click", on);
      return b;
    };
    tools.append(
      h("p", { class: "tune-note" }, `Point ${mem.picked + 1} of ${shape.points.length}. Drag points to move them. Click the outline to add one.`),
      h(
        "div",
        { class: "tune-row" },
        btn("Remove point", "tune-shape-remove", () => save(removePoint(shape, mem.picked)), shape.points.length <= SHAPE_MIN_POINTS),
        btn(p?.c ? "Straight line" : "Curve the line after it", "tune-shape-curve", () => save(toggleCurve(shape, mem.picked))),
        btn("Flip left to right", "tune-shape-flip", () => save(flipShape(shape, "x"))),
        btn("Flip top to bottom", "tune-shape-flipy", () => save(flipShape(shape, "y"))),
      ),
    );
    if (p && !p.c) {
      const row = h("label", { class: "tune-row tune-shape-round" }, h("span", { class: "tune-slot-name" }, "Roundness"));
      const range = h("input", { type: "range", min: "0", max: String(SHAPE_MAX_ROUND), step: "10", value: String(p.r ?? 0) });
      range.addEventListener("change", () => {
        const points = shape.points.map((q) => ({ ...q }));
        const r = Number(range.value);
        if (r) points[mem.picked]!.r = r;
        else delete points[mem.picked]!.r;
        save({ ...shape, points });
      });
      row.append(range);
      tools.append(row);
    }
    const toggle = (label: string, cls: string, key: "snap" | "mirror") => {
      const row = h("label", { class: `tune-row ${cls}` });
      const box = h("input", { type: "checkbox" });
      box.checked = mem[key];
      box.addEventListener("change", () => (mem[key] = box.checked));
      row.append(box, ` ${label}`);
      return row;
    };
    tools.append(toggle("Snap to a 5% grid (hold Alt to place freely)", "tune-shape-snap", "snap"), toggle("Mirror: move the matching point on the other side too", "tune-shape-mirror", "mirror"));

    // Turn (Tracey, 2026-12-10): the outline turns inside its frame. Words in a shaped box stay upright.
    const row = h("label", { class: "tune-row tune-shape-turn" }, h("span", { class: "tune-slot-name" }, "Turn"));
    const turn = h("input", { type: "range", min: "0", max: String(SHAPE_TURN_MAX), step: "5", value: String(shape.rot ?? 0), "aria-label": "Turn in degrees" });
    const turnNum = h("input", { type: "number", min: "0", max: String(SHAPE_TURN_MAX), step: "1", value: String(shape.rot ?? 0), class: "tune-num", "aria-label": "Turn in degrees" });
    const putTurn = (v: number) => {
      const r = ((Math.round(v) % 360) + 360) % 360;
      const next: Shape = { ...shape };
      if (r) next.rot = r;
      else delete next.rot;
      save(next);
    };
    turn.addEventListener("change", () => putTurn(Number(turn.value)));
    turnNum.addEventListener("change", () => putTurn(Number(turnNum.value) || 0));
    row.append(turn, turnNum, " °");
    // The template maker turns the whole piece from its toolbar instead (Tracey, 2026-12-10).
    if (turnRow) tools.append(row);

    // Outline: width, color, style, dash length and strength.
    const line = h("div", { class: "tune-row tune-shape-line" }, h("span", { class: "tune-slot-name" }, "Outline"));
    const width = h("select", { "aria-label": "Outline width" });
    for (const w of [0, 1, 2, 3, 4, 6, 8, 10, SHAPE_LINE_MAX]) {
      const o = h("option", { value: String(w) }, w ? `${w} px` : "None");
      if ((shape.line?.w ?? 0) === w) o.selected = true;
      width.append(o);
    }
    const color = h("select", { "aria-label": "Outline color" });
    for (const [k, label] of Object.entries(palette)) {
      const o = h("option", { value: k }, label);
      if ((shape.line?.color ?? firstColor) === k) o.selected = true;
      color.append(o);
    }
    const style = h("select", { "aria-label": "Outline style" });
    for (const [k, label] of Object.entries(SHAPE_LINE_STYLES)) {
      const o = h("option", { value: k }, label);
      if ((shape.line?.style ?? "solid") === k) o.selected = true;
      style.append(o);
    }
    const putLine = (more: { dash?: number; opacity?: number } = {}) => {
      const w = Number(width.value);
      const next: Shape = { ...shape };
      delete next.line;
      if (w) {
        const st = style.value as ShapeLineStyle;
        const l: NonNullable<Shape["line"]> = { w: st === "double" ? Math.max(3, w) : w, color: color.value };
        if (st !== "solid") l.style = st;
        const dash = more.dash ?? shape.line?.dash;
        if (st === "dashed" && dash) l.dash = dash;
        const op = more.opacity ?? shape.line?.opacity;
        if (op !== undefined && op < 100) l.opacity = op;
        next.line = l;
      }
      save(next);
    };
    for (const sel of [width, color, style]) sel.addEventListener("change", () => putLine());
    line.append(width, color, style);
    if (outline) {
      tools.append(line);
      const l = shape.line;
      if (l?.style === "dashed") {
        const row = h("label", { class: "tune-row tune-shape-dash" }, h("span", { class: "tune-slot-name" }, "Dash length"));
        const r = h("input", { type: "range", min: String(SHAPE_DASH[0]), max: String(SHAPE_DASH[1]), step: "1", value: String(l.dash ?? Math.max(SHAPE_DASH[0], l.w * 3)) });
        r.addEventListener("change", () => putLine({ dash: Number(r.value) }));
        row.append(r);
        tools.append(row);
      }
      if (l) {
        const row = h("label", { class: "tune-row tune-shape-strength" }, h("span", { class: "tune-slot-name" }, "Outline strength"));
        const r = h("input", { type: "range", min: String(SHAPE_OPACITY[0]), max: String(SHAPE_OPACITY[1]), step: "5", value: String(l.opacity ?? 100) });
        r.addEventListener("change", () => putLine({ opacity: Number(r.value) }));
        row.append(r);
        tools.append(row);
      }
      if (l?.style === "double") tools.append(h("p", { class: "tune-note" }, "A double outline needs 3 px or more."));
    }
    if (now) tools.append(h("div", { class: "tune-row" }, btn("Back to a plain box", "tune-shape-reset", () => put(null, box))));
  };
  paint();
  draw();
  box.append(start, board, tools);
  return box;
}
