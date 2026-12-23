// Custom shapes (shape creator SH1, docs/template-maker-plan.md): blank shapes the buyer draws and
// adjusts, used by the Skin Builder and the template maker.
//
// A shape is a list of points in a 0 to 1000 box. Each point may round its corner (`r`) or curve
// the line to the next point with one handle (`c`). Numbers only: no buyer-typed SVG or CSS ever
// reaches a skin. The paid skin and the preview both draw shapes with this file, so what the
// buyer previews is what they get.
//
// Browser safe: no Node imports, no zod.

import { ELEMENT_COLORS } from "../spec/sections";

export const SHAPE_SIZE = 1000;
export const SHAPE_MIN_POINTS = 3;
export const SHAPE_MAX_POINTS = 64;
// A corner rounds by at most half the box.
export const SHAPE_MAX_ROUND = 500;

export interface ShapePoint {
  x: number;
  y: number;
  // Corner roundness, 0 (sharp) to SHAPE_MAX_ROUND. Only on a corner between two straight lines.
  r?: number;
  // A curve handle for the line from this point to the next one (a quadratic curve).
  c?: { x: number; y: number };
}

// An outline drawn just inside the shape's edge (SH3): its width in px and a skin color role
// (ELEMENT_COLORS), so it follows every theme.
export const SHAPE_LINE_MAX = 12;
// Advanced outlines (Tracey, 2026-12-10): a style, a dash length for dashed lines and a strength.
// Double needs 3 px or more, so each of its two lines and the gap between shows.
export const SHAPE_LINE_STYLES = { solid: "Solid", dashed: "Dashed", dotted: "Dotted", double: "Double" } as const;
export type ShapeLineStyle = keyof typeof SHAPE_LINE_STYLES;
export const SHAPE_DASH = [2, 60] as const;
export const SHAPE_OPACITY = [10, 100] as const;
export interface ShapeLine {
  w: number;
  color: string;
  style?: ShapeLineStyle;
  dash?: number; // dashed only: each dash and each gap, in px
  opacity?: number; // percent, 100 when left out
}

// Turn (Tracey, 2026-12-10): degrees clockwise, 0 to 359. The outline turns inside its frame and
// shrinks only as far as it must to stay inside, so words in a shaped box stay upright.
export const SHAPE_TURN_MAX = 359;
export interface Shape {
  points: ShapePoint[];
  line?: ShapeLine;
  rot?: number;
}

const inBox = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= SHAPE_SIZE;

// Why a shape can't be used, or null when it can. The schema and the piece checks both call this.
// colors: the color names an outline may take (the skin's ELEMENT_COLORS, or the template
// maker's roles).
const isIntIn = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
export function checkShape(shape: unknown, colors: readonly string[] = Object.keys(ELEMENT_COLORS)): string | null {
  if (!shape || typeof shape !== "object" || Array.isArray(shape)) return "A shape must be an object";
  const keys = Object.keys(shape);
  if (!keys.includes("points") || keys.some((k) => k !== "points" && k !== "line" && k !== "rot")) return "A shape holds only its points, outline and turn";
  const rot = (shape as { rot?: unknown }).rot;
  if (rot !== undefined && !isIntIn(rot, 0, SHAPE_TURN_MAX)) return `A shape turns 0 to ${SHAPE_TURN_MAX} degrees`;
  const line = (shape as { line?: unknown }).line;
  if (line !== undefined) {
    const l = line as Record<string, unknown> | null;
    if (!l || typeof l !== "object" || Array.isArray(l) || Object.keys(l).some((k) => !["w", "color", "style", "dash", "opacity"].includes(k))) return "An outline holds only its width, color, style, dash and strength";
    if (!isIntIn(l.w, 1, SHAPE_LINE_MAX)) return `An outline is 1 to ${SHAPE_LINE_MAX} px wide`;
    if (typeof l.color !== "string" || !colors.includes(l.color)) return "An outline takes one of the listed colors";
    if (l.style !== undefined && !(typeof l.style === "string" && Object.hasOwn(SHAPE_LINE_STYLES, l.style))) return "An outline is solid, dashed, dotted or double";
    if (l.style === "double" && (l.w as number) < 3) return "A double outline needs 3 px or more";
    if (l.dash !== undefined && (l.style !== "dashed" || !isIntIn(l.dash, SHAPE_DASH[0], SHAPE_DASH[1]))) return `A dash is ${SHAPE_DASH[0]} to ${SHAPE_DASH[1]} px, on a dashed outline only`;
    if (l.opacity !== undefined && !isIntIn(l.opacity, SHAPE_OPACITY[0], SHAPE_OPACITY[1])) return `An outline's strength is ${SHAPE_OPACITY[0]} to ${SHAPE_OPACITY[1]}%`;
  }
  const points = (shape as { points: unknown }).points;
  if (!Array.isArray(points)) return "A shape's points must be a list";
  if (points.length < SHAPE_MIN_POINTS) return `A shape needs at least ${SHAPE_MIN_POINTS} points`;
  if (points.length > SHAPE_MAX_POINTS) return `A shape has at most ${SHAPE_MAX_POINTS} points`;
  for (const [i, p] of points.entries()) {
    if (!p || typeof p !== "object" || Array.isArray(p)) return `Point ${i + 1} must be an object`;
    for (const k of Object.keys(p)) if (!["x", "y", "r", "c"].includes(k)) return `Point ${i + 1} has an unknown setting "${k}"`;
    const q = p as Record<string, unknown>;
    if (!inBox(q.x) || !inBox(q.y)) return `Point ${i + 1} must sit inside the box, in whole numbers 0 to ${SHAPE_SIZE}`;
    if (q.r !== undefined && !(typeof q.r === "number" && Number.isInteger(q.r) && q.r >= 0 && q.r <= SHAPE_MAX_ROUND)) return `Point ${i + 1}'s roundness must be 0 to ${SHAPE_MAX_ROUND}`;
    if (q.c !== undefined) {
      const c = q.c as Record<string, unknown> | null;
      if (!c || typeof c !== "object" || Array.isArray(c) || Object.keys(c).some((k) => k !== "x" && k !== "y") || !inBox(c.x) || !inBox(c.y)) return `Point ${i + 1}'s curve handle must sit inside the box`;
    }
  }
  return null;
}

type XY = { x: number; y: number };
const dist = (a: XY, b: XY) => Math.hypot(b.x - a.x, b.y - a.y);
const toward = (from: XY, to: XY, d: number): XY => {
  const len = dist(from, to);
  return len === 0 ? { ...from } : { x: from.x + ((to.x - from.x) / len) * d, y: from.y + ((to.y - from.y) / len) * d };
};

// The SVG path of a shape drawn in a w by h box. A rounded corner is cut back along both of its
// lines (by its roundness, at most half of either line) and joined with a curve through the corner.
// dec: decimals kept (2 for a drawing, 4 for a clip path in 0 to 1 units).
export function shapePath(shape: Shape, w = SHAPE_SIZE, h = SHAPE_SIZE, dec = 2): string {
  const pts = turnedPoints(shape);
  const n = pts.length;
  const sx = w / SHAPE_SIZE;
  const sy = h / SHAPE_SIZE;
  const num = (v: number) => String(Number(v.toFixed(dec)));
  const xy = (p: XY) => `${num(p.x * sx)} ${num(p.y * sy)}`;
  // Where the line into each point ends (entry) and the line out of it starts (exit).
  const entry: XY[] = [];
  const exit: XY[] = [];
  for (let i = 0; i < n; i++) {
    const p = pts[i]!;
    const prev = pts[(i - 1 + n) % n]!;
    const next = pts[(i + 1) % n]!;
    const r = p.r ?? 0;
    // Only a corner between two straight lines rounds.
    if (r > 0 && !prev.c && !p.c) {
      const d = Math.min(r, dist(p, prev) / 2, dist(p, next) / 2);
      entry.push(toward(p, prev, d));
      exit.push(toward(p, next, d));
    } else {
      entry.push({ x: p.x, y: p.y });
      exit.push({ x: p.x, y: p.y });
    }
  }
  const out: string[] = [`M${xy(exit[0]!)}`];
  for (let k = 1; k <= n; k++) {
    const i = k % n;
    const from = pts[k - 1]!;
    out.push(from.c ? `Q${xy(from.c)} ${xy(entry[i]!)}` : `L${xy(entry[i]!)}`);
    const p = pts[i]!;
    if (entry[i]!.x !== exit[i]!.x || entry[i]!.y !== exit[i]!.y) out.push(`Q${xy(p)} ${xy(exit[i]!)}`);
  }
  out.push("Z");
  return out.join("");
}

// The points as the page draws them: turned by `rot` around the box's middle, then drawn in
// toward the middle only as far as needed to keep every point and handle inside the box.
export function turnedPoints(shape: Shape): ShapePoint[] {
  const deg = shape.rot ?? 0;
  if (!deg) return shape.points;
  const a = (deg * Math.PI) / 180;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const mid = SHAPE_SIZE / 2;
  const turn = (p: XY): XY => ({ x: (p.x - mid) * cos - (p.y - mid) * sin, y: (p.x - mid) * sin + (p.y - mid) * cos });
  const out = shape.points.map((p) => ({ ...p, ...turn(p), ...(p.c ? { c: turn(p.c) } : {}) }));
  let far = 0;
  for (const p of out) for (const q of p.c ? [p, p.c] : [p]) far = Math.max(far, Math.abs(q.x), Math.abs(q.y));
  const k = far > mid ? mid / far : 1;
  const back = (q: XY): XY => ({ x: mid + q.x * k, y: mid + q.y * k });
  return out.map((p) => {
    const q: ShapePoint = { ...p, ...back(p) };
    if (p.c) q.c = back(p.c);
    if (p.r) q.r = Math.round(p.r * k);
    return q;
  });
}

// The shape turned over: "x" swaps left and right, "y" top and bottom. Point order reverses so the
// outline keeps its direction, and each curve handle moves to the line it now belongs to.
export function flipShape(shape: Shape, axis: "x" | "y"): Shape {
  const f = (p: XY): XY => (axis === "x" ? { x: SHAPE_SIZE - p.x, y: p.y } : { x: p.x, y: SHAPE_SIZE - p.y });
  const pts = shape.points;
  const n = pts.length;
  const out: ShapePoint[] = [];
  for (let k = 0; k < n; k++) {
    const p = pts[n - 1 - k]!;
    // The line from p to the next point, reversed, is the line from the point before p.
    const before = pts[(n - 2 - k + n) % n]!;
    const q: ShapePoint = { ...f(p) };
    if (p.r) q.r = p.r;
    if (before.c) q.c = f(before.c);
    out.push(q);
  }
  const flipped: Shape = { points: out };
  if (shape.line) flipped.line = shape.line;
  if (shape.rot) flipped.rot = (360 - shape.rot) % 360;
  return flipped;
}

// Starting points to adjust (never to keep as they are). Each is just points, so every one edits
// the same way.
const star = (): ShapePoint[] =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? 200 : 500;
    return { x: Math.round(500 + rad * Math.cos(a)), y: Math.round(500 + rad * Math.sin(a)) };
  });
const polar = (deg: number, rad: number): { x: number; y: number } => ({
  x: Math.round(500 + rad * Math.cos((deg * Math.PI) / 180)),
  y: Math.round(500 + rad * Math.sin((deg * Math.PI) / 180)),
});
// Twelve soft scallops around a circle: valleys at 380, curves out to 515.
const scallopCircle = (): ShapePoint[] =>
  Array.from({ length: 12 }, (_, i) => {
    const a = -90 + i * 30;
    return { ...polar(a, 380), c: polar(a + 15, 515) };
  });
// Six round petals: tips at 470, valleys at 250, and a handle midway for each line.
const flower = (): ShapePoint[] =>
  Array.from({ length: 12 }, (_, i) => {
    const a = -90 + i * 30;
    return { ...polar(a, i % 2 ? 250 : 470), c: polar(a + 15, 440) };
  });
// A postage stamp (Tracey, 2026-12-23): a square edge with five small round perforations cut
// into each side. Each perforation is a curve handle pulled straight in from the edge, so the
// curve reaches half the handle's depth (55): a round bite half as wide as its 110 width.
const postageStamp = (): ShapePoint[] => {
  const edge = 1000;
  const cut = 110; // perforation width
  const gap = 62;
  const first = 101; // corner margin: 101 before the first bite, 101 after the last
  const depth = 110; // handle depth, twice the bite's depth
  const marks = Array.from({ length: 5 }, (_, i) => {
    const a = first + i * (cut + gap);
    return [a, a + cut] as const;
  });
  const pts: ShapePoint[] = [{ x: 0, y: 0 }];
  // Top edge, left to right.
  for (const [a, b] of marks) pts.push({ x: a, y: 0, c: { x: (a + b) / 2, y: depth } }, { x: b, y: 0 });
  pts.push({ x: edge, y: 0 });
  // Right edge, top to bottom.
  for (const [a, b] of marks) pts.push({ x: edge, y: a, c: { x: edge - depth, y: (a + b) / 2 } }, { x: edge, y: b });
  pts.push({ x: edge, y: edge });
  // Bottom edge, right to left.
  for (const [a, b] of [...marks].reverse()) pts.push({ x: b, y: edge, c: { x: (a + b) / 2, y: edge - depth } }, { x: a, y: edge });
  pts.push({ x: 0, y: edge });
  // Left edge, bottom to top.
  for (const [a, b] of [...marks].reverse()) pts.push({ x: 0, y: b, c: { x: depth, y: (a + b) / 2 } }, { x: 0, y: a });
  return pts;
};
export const SHAPE_STARTS: Readonly<Record<string, { label: string; shape: Shape }>> = {
  square: { label: "Square", shape: { points: [{ x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 1000, y: 1000 }, { x: 0, y: 1000 }] } },
  // A circle (Tracey, 2026-12-21): eight smooth points, with handles where the tangents meet.
  circle: {
    label: "Circle",
    shape: {
      points: [
        { x: 500, y: 0, c: { x: 707, y: 0 } },
        { x: 854, y: 146, c: { x: 1000, y: 293 } },
        { x: 1000, y: 500, c: { x: 1000, y: 707 } },
        { x: 854, y: 854, c: { x: 707, y: 1000 } },
        { x: 500, y: 1000, c: { x: 293, y: 1000 } },
        { x: 146, y: 854, c: { x: 0, y: 707 } },
        { x: 0, y: 500, c: { x: 0, y: 293 } },
        { x: 146, y: 146, c: { x: 293, y: 0 } },
      ],
    },
  },
  triangle: { label: "Triangle", shape: { points: [{ x: 500, y: 0 }, { x: 1000, y: 1000 }, { x: 0, y: 1000 }] } },
  // A plain horizontal rule. Turn it or change its frame to make any straight line.
  line: { label: "Line", shape: { points: [{ x: 0, y: 450 }, { x: 1000, y: 450 }, { x: 1000, y: 550 }, { x: 0, y: 550 }] } },
  ticket: { label: "Ticket", shape: { points: [{ x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 1000, y: 400 }, { x: 920, y: 500, r: 60 }, { x: 1000, y: 600 }, { x: 1000, y: 1000 }, { x: 0, y: 1000 }, { x: 0, y: 600 }, { x: 80, y: 500, r: 60 }, { x: 0, y: 400 }] } },
  arch: { label: "Arch", shape: { points: [{ x: 0, y: 1000 }, { x: 0, y: 500, c: { x: 0, y: 0 } }, { x: 500, y: 0, c: { x: 1000, y: 0 } }, { x: 1000, y: 500 }, { x: 1000, y: 1000 }] } },
  banner: { label: "Banner", shape: { points: [{ x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 880, y: 500 }, { x: 1000, y: 1000 }, { x: 0, y: 1000 }] } },
  // A manila folder (Tracey, 2026-12-12): a wide tab on the left over a full body.
  folder: { label: "Manila folder", shape: { points: [{ x: 0, y: 1000 }, { x: 0, y: 170 }, { x: 60, y: 0, r: 40 }, { x: 440, y: 0, r: 40 }, { x: 500, y: 170 }, { x: 1000, y: 170 }, { x: 1000, y: 1000 }] } },
  hexagon: { label: "Hexagon", shape: { points: [{ x: 250, y: 0 }, { x: 750, y: 0 }, { x: 1000, y: 500 }, { x: 750, y: 1000 }, { x: 250, y: 1000 }, { x: 0, y: 500 }] } },
  star: { label: "Star", shape: { points: star() } },
  bubble: { label: "Speech bubble", shape: { points: [{ x: 0, y: 0, r: 60 }, { x: 1000, y: 0, r: 60 }, { x: 1000, y: 750, r: 60 }, { x: 380, y: 750 }, { x: 200, y: 1000 }, { x: 220, y: 750 }, { x: 0, y: 750, r: 60 }] } },
  wave: { label: "Wavy bottom", shape: { points: [{ x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 1000, y: 850, c: { x: 875, y: 1000 } }, { x: 750, y: 850, c: { x: 625, y: 700 } }, { x: 500, y: 850, c: { x: 375, y: 1000 } }, { x: 250, y: 850, c: { x: 125, y: 700 } }, { x: 0, y: 850 }] } },
  // Decorative starts (Tracey, 2026-12-22): scalloped edges, postage stamp, heart, leaf, cloud,
  // flower, blob, sparkle, shield, chevron, soft box, pill and diamond.
  scallopCircle: { label: "Scalloped circle", shape: { points: scallopCircle() } },
  scallopSquare: {
    label: "Scalloped square",
    shape: {
      points: [
        { x: 120, y: 120, c: { x: 215, y: 0 } },
        { x: 310, y: 120, c: { x: 405, y: 0 } },
        { x: 500, y: 120, c: { x: 595, y: 0 } },
        { x: 690, y: 120, c: { x: 785, y: 0 } },
        { x: 880, y: 120, c: { x: 1000, y: 215 } },
        { x: 880, y: 310, c: { x: 1000, y: 405 } },
        { x: 880, y: 500, c: { x: 1000, y: 595 } },
        { x: 880, y: 690, c: { x: 1000, y: 785 } },
        { x: 880, y: 880, c: { x: 785, y: 1000 } },
        { x: 690, y: 880, c: { x: 595, y: 1000 } },
        { x: 500, y: 880, c: { x: 405, y: 1000 } },
        { x: 310, y: 880, c: { x: 215, y: 1000 } },
        { x: 120, y: 880, c: { x: 0, y: 785 } },
        { x: 120, y: 690, c: { x: 0, y: 595 } },
        { x: 120, y: 500, c: { x: 0, y: 405 } },
        { x: 120, y: 310, c: { x: 0, y: 215 } },
      ],
    },
  },
  postageStamp: { label: "Postage stamp", shape: { points: postageStamp() } },
  heart: {
    label: "Heart",
    shape: {
      points: [
        { x: 500, y: 200, c: { x: 575, y: 55 } },
        { x: 750, y: 75, c: { x: 930, y: 75 } },
        { x: 955, y: 330, c: { x: 1000, y: 530 } },
        { x: 820, y: 710, c: { x: 675, y: 890 } },
        { x: 500, y: 1000, c: { x: 325, y: 890 } },
        { x: 180, y: 710, c: { x: 0, y: 530 } },
        { x: 45, y: 330, c: { x: 70, y: 75 } },
        { x: 250, y: 75, c: { x: 425, y: 55 } },
      ],
    },
  },
  leaf: {
    label: "Leaf",
    shape: {
      points: [
        { x: 500, y: 0, c: { x: 900, y: 200 } },
        { x: 940, y: 520, c: { x: 900, y: 820 } },
        { x: 500, y: 1000, c: { x: 100, y: 820 } },
        { x: 60, y: 520, c: { x: 100, y: 200 } },
      ],
    },
  },
  cloud: {
    label: "Cloud",
    shape: {
      points: [
        { x: 100, y: 820 },
        { x: 900, y: 820, c: { x: 1000, y: 700 } },
        { x: 880, y: 520, c: { x: 840, y: 220 } },
        { x: 640, y: 420, c: { x: 490, y: 100 } },
        { x: 340, y: 400, c: { x: 80, y: 180 } },
        { x: 140, y: 600, c: { x: 20, y: 720 } },
      ],
    },
  },
  flower: { label: "Flower", shape: { points: flower() } },
  blob: {
    label: "Blob",
    shape: {
      points: [
        { x: 500, y: 60, c: { x: 740, y: 80 } },
        { x: 860, y: 280, c: { x: 970, y: 520 } },
        { x: 800, y: 760, c: { x: 600, y: 950 } },
        { x: 430, y: 940, c: { x: 180, y: 900 } },
        { x: 120, y: 650, c: { x: 50, y: 360 } },
        { x: 220, y: 220, c: { x: 340, y: 70 } },
      ],
    },
  },
  sparkle: {
    label: "Sparkle",
    shape: {
      points: [
        { x: 500, y: 0, c: { x: 560, y: 250 } },
        { x: 630, y: 370, c: { x: 780, y: 450 } },
        { x: 1000, y: 500, c: { x: 780, y: 550 } },
        { x: 630, y: 630, c: { x: 560, y: 750 } },
        { x: 500, y: 1000, c: { x: 440, y: 750 } },
        { x: 370, y: 630, c: { x: 220, y: 550 } },
        { x: 0, y: 500, c: { x: 220, y: 450 } },
        { x: 370, y: 370, c: { x: 440, y: 250 } },
      ],
    },
  },
  shield: {
    label: "Shield",
    shape: {
      points: [
        { x: 120, y: 70 },
        { x: 880, y: 70, c: { x: 950, y: 110 } },
        { x: 940, y: 420, c: { x: 920, y: 640 } },
        { x: 760, y: 760, c: { x: 640, y: 900 } },
        { x: 500, y: 1000, c: { x: 360, y: 900 } },
        { x: 240, y: 760, c: { x: 80, y: 640 } },
        { x: 60, y: 420, c: { x: 50, y: 110 } },
      ],
    },
  },
  chevron: { label: "Chevron", shape: { points: [{ x: 0, y: 0 }, { x: 600, y: 0 }, { x: 1000, y: 500 }, { x: 600, y: 1000 }, { x: 0, y: 1000 }, { x: 400, y: 500 }] } },
  softBox: { label: "Soft box", shape: { points: [{ x: 0, y: 0, r: 160 }, { x: 1000, y: 0, r: 160 }, { x: 1000, y: 1000, r: 160 }, { x: 0, y: 1000, r: 160 }] } },
  pill: { label: "Pill", shape: { points: [{ x: 0, y: 250, r: 250 }, { x: 1000, y: 250, r: 250 }, { x: 1000, y: 750, r: 250 }, { x: 0, y: 750, r: 250 }] } },
  diamond: { label: "Diamond", shape: { points: [{ x: 500, y: 0, r: 70 }, { x: 1000, y: 500, r: 70 }, { x: 500, y: 1000, r: 70 }, { x: 0, y: 500, r: 70 }] } },
};

// A shape piece's drawing: an SVG that stretches to its frame. Its fill and border come from the
// piece's Style (CSS on .mw-shape path), and the border keeps its width at any size.
export function shapeSvg(shape: Shape): string {
  return `<svg class="mw-shape" viewBox="0 0 ${SHAPE_SIZE} ${SHAPE_SIZE}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${shapePath(shape)}" vector-effect="non-scaling-stroke"/></svg>`;
}

// A shaped box (SH4): a clip path in 0 to 1 units, so it follows the box at any size, and the CSS
// that uses it. id: a name of the caller's choosing, unique on the page.
export function shapeClip(shape: Shape, id: string): { svg: string; css: string } {
  if (!/^[a-z][\w-]*$/.test(id)) throw new Error(`Bad clip id "${id}"`);
  return {
    svg: `<svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute"><clipPath id="${id}" clipPathUnits="objectBoundingBox"><path d="${shapePath(shape, 1, 1, 4)}"/></clipPath></svg>`,
    css: `clip-path: url(#${id})`,
  };
}

// A short name for a shape, the same for the same points and outline. The piece carries it
// (data-mw-shape) and the skin's shape styles (shapeCss) fill it.
export function shapeKey(shape: Shape): string {
  let h = 0x811c9dc5;
  for (const ch of JSON.stringify(shape)) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  return h.toString(36);
}

const maskUrl = (inner: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SHAPE_SIZE} ${SHAPE_SIZE}" preserveAspectRatio="none">${inner}</svg>`).replace(/'/g, "%27")}")`;
const mask = (url: string) => `-webkit-mask: ${url} center / 100% 100% no-repeat;\n  mask: ${url} center / 100% 100% no-repeat;`;

// The mask for a shape's outline, drawn just inside its edge. The stroke is twice the outline's
// width because the shape's edge hides its outer half. Dashes keep their length at any size
// (non-scaling stroke). A double outline cuts its middle third out with a mask of its own.
export function shapeLineMask(shape: Shape): string[] {
  const l = shape.line;
  if (!l) return [];
  const d = shapePath(shape);
  const w2 = l.w * 2;
  const stroke = (sw: number, color: string, extra = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${Number(sw.toFixed(2))}" vector-effect="non-scaling-stroke"${extra}/>`;
  let inner: string;
  const style = l.style ?? "solid";
  if (style === "dashed") {
    const dash = l.dash ?? Math.max(SHAPE_DASH[0], l.w * 3);
    inner = stroke(w2, "#000", ` stroke-dasharray="${dash} ${dash}"`);
  } else if (style === "dotted") inner = stroke(w2, "#000", ` stroke-linecap="round" stroke-dasharray="0 ${l.w * 3}"`);
  else if (style === "double") inner = `<mask id="g"><rect x="-10" y="-10" width="${SHAPE_SIZE + 20}" height="${SHAPE_SIZE + 20}" fill="#fff"/>${stroke((w2 * 2) / 3, "#000")}</mask><g mask="url(#g)">${stroke(w2, "#fff")}</g>${stroke(w2 / 3, "#fff")}`;
  else inner = stroke(w2, "#000");
  return [mask(maskUrl(inner))];
}
// The outline's own declarations, for a ::after over the shaped element. color: a CSS color.
export function shapeLineCss(shape: Shape, color: string): string {
  const l = shape.line;
  if (!l) return "";
  const op = l.opacity !== undefined && l.opacity < 100 ? `\n  opacity: ${l.opacity / 100};` : "";
  return `content: "";\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background: ${color};${op}\n  ${shapeLineMask(shape)[0]}`;
}

// The CSS for the drawn shapes a skin uses: each one masks its piece, so the piece's Style fill
// (a color, a gradient or a picture) shows inside the shape only. An outline is a second mask
// filled with its color, drawn twice as wide since the shape's edge hides its outer half.
export function shapeCss(shapes: Shape[]): string {
  const seen = new Set<string>();
  let out = "";
  for (const shape of shapes) {
    const key = shapeKey(shape);
    if (seen.has(key)) continue;
    seen.add(key);
    // A drawn shape piece, or a picture it frames.
    const sel = `[data-mw-shape="${key}"]`;
    const d = shapePath(shape);
    out += `${sel} {\n  ${mask(maskUrl(`<path d="${d}"/>`))}\n}\n`;
    if (shape.line) out += `${sel}:not(.mwb-shape) {\n  position: relative;\n}\n`;
    if (shape.line) out += `${sel}::after {\n  ${shapeLineCss(shape, ELEMENT_COLORS[shape.line.color as keyof typeof ELEMENT_COLORS].css)}\n}\n`;
  }
  return out;
}

// A box given a custom shape (SH4): the mask declarations for it, so its fill, border and words
// show inside the shape only. The Style card's words for it say to leave room inside.
export function shapeBoxMask(shape: Shape): string[] {
  const url = maskUrl(`<path d="${shapePath(shape)}"/>`);
  return [`-webkit-mask: ${url} center / 100% 100% no-repeat`, `mask: ${url} center / 100% 100% no-repeat`];
}
