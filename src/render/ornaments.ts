// Ornament motif sets (CLAUDE.md section 13, "Signature ornament").
// Each skin gets three small SVG motifs built from its ornament settings:
//   divider  a line with a centerpiece, under section headings (200 x 24)
//   mark     a small glyph beside headings (24 x 24)
//   corner   a flourish for card corners, drawn for the top-left corner (48 x 48)
// The shapes come from a fixed grammar per family. The seed picks variants and the "ornate"
// setting adds detail, so two skins in one family still differ. Nothing is drawn freehand:
// the AI only picks family, amount, ornate and seed.
//
// The SVGs are single-color stencils. The stylesheet uses them as CSS masks filled with the
// skin's own colors, so they follow every theme.

import type { Ornament } from "../spec/schema";

export const ORNAMENT_FAMILIES = ["none", "botanical", "celestial", "deco", "minimal"] as const;
export type OrnamentFamily = (typeof ORNAMENT_FAMILIES)[number];

export interface OrnamentSet {
  divider: string;
  mark: string;
  corner: string;
}

// Small, repeatable random numbers from the seed, so the same settings always give the same motifs.
function random(seed: number): () => number {
  let a = (seed + 0x6d2b79f5) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v: number) => Number(v.toFixed(2));

function svg(w: number, h: number, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

// A pointed leaf from (x, y), pointing at angle (degrees), length len.
function leaf(x: number, y: number, angle: number, len: number, vein: boolean): string {
  const r = (angle * Math.PI) / 180;
  const tx = x + Math.cos(r) * len;
  const ty = y + Math.sin(r) * len;
  const w = len * 0.38;
  const nx = -Math.sin(r) * w;
  const ny = Math.cos(r) * w;
  const mx = (x + tx) / 2;
  const my = (y + ty) / 2;
  if (!vein) {
    return `<path fill="#000" stroke="none" d="M${n(x)} ${n(y)} Q${n(mx + nx)} ${n(my + ny)} ${n(tx)} ${n(ty)} Q${n(mx - nx)} ${n(my - ny)} ${n(x)} ${n(y)}Z"/>`;
  }
  // A vein: the two halves of the leaf sit a hair apart, leaving a gap down the middle.
  const gx = (-Math.sin(r) * 0.45);
  const gy = Math.cos(r) * 0.45;
  const half = (sx: number, sy: number, side: number) =>
    `M${n(x + sx)} ${n(y + sy)} Q${n(mx + nx * side + sx)} ${n(my + ny * side + sy)} ${n(tx)} ${n(ty)} L${n(x + sx)} ${n(y + sy)}Z`;
  return `<path fill="#000" stroke="none" d="${half(gx, gy, 1)} ${half(-gx, -gy, -1)}"/>`;
}

// A circle as path commands, used as a hole inside another shape (fill-rule evenodd).
function ring(cx: number, cy: number, r: number): string {
  return `M${n(cx - r)} ${n(cy)} a${r} ${r} 0 1 0 ${n(r * 2)} 0 a${r} ${r} 0 1 0 ${n(-r * 2)} 0Z`;
}

function star(cx: number, cy: number, points: number, outer: number, inner: number, hole = 0, tilt = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? outer : inner;
    const a = ((tilt + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${n(cx + Math.cos(a) * rad)} ${n(cy + Math.sin(a) * rad)}`);
  }
  const shape = `M${pts.join(" L")}Z`;
  return hole > 0
    ? `<path fill="#000" fill-rule="evenodd" stroke="none" d="${shape} ${ring(cx, cy, hole)}"/>`
    : `<path fill="#000" stroke="none" d="${shape}"/>`;
}

function botanical(rnd: () => number, ornate: number): OrnamentSet {
  const vein = ornate > 0.6;
  const leaves = 1 + Math.round(ornate * 3);
  const berry = rnd() < 0.5;
  // Mark: a sprig of 1 to 3 leaves.
  const sprig = rnd() < 0.5 ? 1 : 3;
  let mark = `<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>`;
  if (sprig === 1) mark += leaf(12, 16, -60, 9, vein) + leaf(12, 12, -120, 9, vein);
  else mark += leaf(12, 18, -35, 8, vein) + leaf(12, 14, -145, 8, vein) + leaf(12, 10, -90, 7, vein);
  if (berry && ornate > 0.3) mark += `<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>`;

  // Divider: a vine with leaves along it and a centerpiece.
  let divider = `<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>`;
  for (let i = 1; i <= leaves; i++) {
    const off = i * (70 / (leaves + 1));
    divider += leaf(100 - off - 10, 10, -150 - rnd() * 20, 8, vein);
    divider += leaf(100 + off + 10, 10, -30 + rnd() * 20, 8, vein);
  }
  // Centerpiece: a sprig, crossed leaves, or a small five-petal bloom.
  const center = Math.floor(rnd() * 3);
  if (center === 0) {
    divider += leaf(100, 12, -90, 10, vein) + leaf(100, 12, -45, 9, vein) + leaf(100, 12, -135, 9, vein);
    if (berry) divider += `<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>`;
  } else if (center === 1) {
    divider += leaf(100, 16, -60, 12, vein) + leaf(100, 16, -120, 12, vein);
    divider += `<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>`;
  } else {
    for (let i = 0; i < 5; i++) divider += leaf(100, 12, -90 + i * 72, 8, false);
    divider += `<path fill="#000" fill-rule="evenodd" stroke="none" d="${ring(100, 12, 3)} ${ring(100, 12, 1.4)}"/>`;
  }

  // Corner: a vine curling along both edges with leaves.
  let corner = `<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>`;
  corner += leaf(6, 30, -20, 9, vein) + leaf(18, 8, 70, 9, vein);
  if (ornate > 0.4) corner += leaf(9, 18, -45, 8, vein) + leaf(30, 6, 30, 8, vein);
  return { divider: svg(200, 24, divider), mark: svg(24, 24, mark), corner: svg(48, 48, corner) };
}

function celestial(rnd: () => number, ornate: number): OrnamentSet {
  const points = [4, 5, 6, 8][Math.floor(rnd() * 4)]!;
  const moon = rnd() < 0.4;
  // Mark: a star, or a crescent moon with a small star.
  let mark = moon
    ? `<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>` + star(19, 6, 4, 2.6, 0.9)
    : star(12, 12, points, 10, points > 5 ? 4.5 : 4, ornate > 0.6 ? 1.6 : 0);

  // Divider: a constellation line with stars, and a centerpiece.
  const dots = 2 + Math.round(ornate * 4);
  let divider = `<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>`;
  for (let i = 0; i < dots; i++) {
    const x = 14 + i * (62 / dots);
    divider += star(x, 12 + (rnd() - 0.5) * 6, 4, 1.8 + rnd() * 1.4, 0.7);
    divider += star(200 - x, 12 + (rnd() - 0.5) * 6, 4, 1.8 + rnd() * 1.4, 0.7);
  }
  divider += moon
    ? `<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>`
    : star(100, 12, points, 10, points > 5 ? 4.5 : 4);

  // Corner: an arc of small stars.
  let corner = `<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>`;
  const sparks = 2 + Math.round(ornate * 3);
  for (let i = 0; i <= sparks; i++) {
    const t = i / sparks;
    const x = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * 6 + t * t * 40;
    const y = (1 - t) * (1 - t) * 40 + 2 * (1 - t) * t * 6 + t * t * 4;
    corner += star(x, y, 4, i % 2 ? 2 : 3.2, 0.9);
  }
  return { divider: svg(200, 24, divider), mark: svg(24, 24, mark), corner: svg(48, 48, corner) };
}

function deco(rnd: () => number, ornate: number): OrnamentSet {
  const rays = 3 + Math.round(ornate * 4);
  const fan = rnd() < 0.6;
  // Mark: a fan with rays, or a stepped diamond.
  // A fan is a row of wedges with small gaps between them, so the rays show as gaps.
  const fanAt = (cx: number, cy: number, r: number) => {
    const gap = 0.07;
    let d = "";
    for (let i = 0; i < rays; i++) {
      const a1 = Math.PI - (i * Math.PI) / rays - (i === 0 ? 0 : gap / 2);
      const a2 = Math.PI - ((i + 1) * Math.PI) / rays + (i === rays - 1 ? 0 : gap / 2);
      d += `M${n(cx)} ${n(cy)} L${n(cx + Math.cos(a1) * r)} ${n(cy - Math.sin(a1) * r)} A${r} ${r} 0 0 1 ${n(cx + Math.cos(a2) * r)} ${n(cy - Math.sin(a2) * r)}Z `;
    }
    return `<path fill="#000" stroke="none" d="${d.trim()}"/>`;
  };
  // A stepped diamond: outer diamond, a hollow band, and a small solid center.
  const diamondAt = (cx: number, cy: number, r: number) =>
    `<path fill="#000" fill-rule="evenodd" stroke="none" d="M${cx} ${cy - r} L${cx + r} ${cy} L${cx} ${cy + r} L${cx - r} ${cy}Z M${cx} ${cy - r / 2} L${cx + r / 2} ${cy} L${cx} ${cy + r / 2} L${cx - r / 2} ${cy}Z M${cx} ${cy - r / 5} L${cx + r / 5} ${cy} L${cx} ${cy + r / 5} L${cx - r / 5} ${cy}Z"/>`;
  const mark = fan ? fanAt(12, 20, 10) : diamondAt(12, 12, 10);

  // Divider: double lines that step down toward a centerpiece.
  let divider = `<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>`;
  divider += fan ? fanAt(100, 18, 10) : diamondAt(100, 12, 10);
  if (ornate > 0.5) divider += `<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>`;

  // Corner: stepped L lines.
  const steps = 2 + Math.round(ornate * 2);
  let corner = "";
  for (let i = 0; i < steps; i++) {
    const o = 4 + i * 6;
    corner += `<path stroke-width="1.2" d="M${o} 44 V${o} H44"/>`;
  }
  if (ornate > 0.5) corner += `<polygon fill="#000" stroke="none" points="${4 + steps * 6},${4 + steps * 6} ${7 + steps * 6},${1 + steps * 6} ${10 + steps * 6},${4 + steps * 6} ${7 + steps * 6},${7 + steps * 6}"/>`;
  return { divider: svg(200, 24, divider), mark: svg(24, 24, mark), corner: svg(48, 48, corner) };
}

function minimal(rnd: () => number, ornate: number): OrnamentSet {
  const shape = ["dot", "diamond", "bracket"][Math.floor(rnd() * 3)]!;
  const glyph = (cx: number, cy: number, s: number) =>
    shape === "dot"
      ? `<circle fill="#000" stroke="none" cx="${cx}" cy="${cy}" r="${s}"/>`
      : shape === "diamond"
        ? `<polygon fill="#000" stroke="none" points="${cx},${cy - s * 1.4} ${cx + s * 1.4},${cy} ${cx},${cy + s * 1.4} ${cx - s * 1.4},${cy}"/>`
        : `<path stroke-width="1.5" d="M${cx - s} ${cy - s * 2} H${cx - s * 2} V${cy + s * 2} H${cx - s} M${cx + s} ${cy - s * 2} H${cx + s * 2} V${cy + s * 2} H${cx + s}"/>`;
  const mark = glyph(12, 12, 4);
  let divider = `<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>` + glyph(100, 12, 4);
  if (ornate > 0.4) divider += glyph(8, 12, 1.6) + glyph(192, 12, 1.6);
  if (ornate > 0.7) divider += glyph(94, 12, 1) + glyph(106, 12, 1);
  let corner = `<path stroke-width="1.2" d="M4 30 V4 H30"/>`;
  if (ornate > 0.5) corner += `<path stroke-width="1" d="M10 22 V10 H22"/>`;
  return { divider: svg(200, 24, divider), mark: svg(24, 24, mark), corner: svg(48, 48, corner) };
}

// Builds the motif set, or null when the skin has no ornaments.
export function buildOrnaments(o: Ornament & { ornate?: number }): OrnamentSet | null {
  const family = o.family as OrnamentFamily;
  if (!ORNAMENT_FAMILIES.includes(family)) throw new Error(`Unknown ornament family "${o.family}"`);
  // Spots the buyer picked win over the amount preset (a skin can start at amount 0).
  if (family === "none" || (o.amount <= 0 && !o.places)) return null;
  const rnd = random(o.seed);
  const ornate = Math.min(1, Math.max(0, o.ornate ?? 0.5));
  const set =
    family === "botanical" ? botanical(rnd, ornate) : family === "celestial" ? celestial(rnd, ornate) : family === "deco" ? deco(rnd, ornate) : minimal(rnd, ornate);
  return { ...set, corner: boldCorner(set.corner) };
}

// Corners show small, at the edge of a card, so their lines are drawn heavier than the
// divider's to stay visible (Tracey, 2026-12-04: the first corners were too faint to find).
function boldCorner(markup: string): string {
  return markup.replace(/stroke-width="([\d.]+)"/g, (_m, w: string) => `stroke-width="${n(Number(w) * 1.9)}"`);
}

export const CORNER_CARDS = ["forums", "posts", "profile", "topics", "members", "stats"] as const;
export type OrnamentPlaces = NonNullable<Ornament["places"]>;

// Where this skin's ornaments show: the buyer's own picks, or the amount preset.
export function ornamentPlaces(o: Ornament): OrnamentPlaces {
  const off = { header: false, headings: false, posts: false, marks: false, corners: [] };
  if (o.family === "none") return off;
  if (o.places) return o.places;
  if (o.amount <= 0) return off;
  const level = ornamentLevel(o.amount);
  return {
    header: true,
    headings: true,
    posts: true,
    marks: level !== "light",
    corners: level === "heavy" ? [...CORNER_CARDS] : [],
  };
}

// Body classes that switch each ornament spot on: mw-orn-header, mw-orn-headings, mw-orn-posts,
// mw-orn-marks, mw-orn-corners (any card) and mw-orn-corners-<card>.
export function ornamentPlaceClasses(p: OrnamentPlaces): string[] {
  const classes: string[] = [];
  for (const k of ["header", "headings", "posts", "marks"] as const) if (p[k]) classes.push(`mw-orn-${k}`);
  if (p.corners.length) classes.push("mw-orn-corners", ...p.corners.map((c) => `mw-orn-corners-${c}`));
  return classes;
}

// Where ornaments show, by amount: light = dividers, medium = + marks, heavy = + card corners.
export function ornamentLevel(amount: number): "none" | "light" | "medium" | "heavy" {
  if (amount <= 0) return "none";
  if (amount < 0.4) return "light";
  if (amount < 0.75) return "medium";
  return "heavy";
}

// Safe for a CSS url("..."): the SVG uses only shape elements and no quotes that would end the string.
const ALLOWED = /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;

export function checkOrnamentSvg(name: string, markup: string): string | null {
  if (!ALLOWED.test(markup)) return `${name} ornament uses elements outside the shape grammar`;
  if (markup.length > 6000) return `${name} ornament is too large`;
  return null;
}

export function svgDataUrl(markup: string): string {
  return `url("data:image/svg+xml,${encodeURIComponent(markup).replace(/'/g, "%27").replace(/"/g, "%22")}")`;
}

// Ornament stamps (R12, docs/editor-plan-stamps.md): each part of a family's motifs on its own,
// so a buyer can place and mix them. The parts are cut from the same drawings buildOrnaments
// makes, by narrowing the divider's viewBox, so skins with ornament spots print exactly as before.
export const STAMP_PARTS = ["arm", "center", "mark", "corner"] as const;
export type StampPart = (typeof STAMP_PARTS)[number];

// Where each family's divider arm starts and ends (the left arm), and the straight line the arm
// grows by when its frame is wider than the drawing. The centerpiece sits between x 89 and 111.
const ARM: Record<Exclude<OrnamentFamily, "none">, { from: number; line: string }> = {
  botanical: { from: 8, line: `<path stroke-width="1.2" d="M0 12 H4"/>` },
  celestial: { from: 6, line: `<path stroke-width="0.9" d="M0 12 H4"/>` },
  deco: { from: 6, line: `<path stroke-width="1" d="M0 10 H4 M0 14 H4"/>` },
  minimal: { from: 8, line: `<path stroke-width="1" d="M0 12 H4"/>` },
};
const ARM_TO = 89;
const CENTER = { from: 89, to: 111 };

export interface StampSvgs {
  // The arm's own drawing, its line tile (repeats sideways to stretch the arm) and its width over height.
  arm: string;
  armLine: string;
  armRatio: number;
  armBox: string; // a solid box the arm's size: the line stops under the arm's own drawing
  center: string;
  centerRatio: number;
  mark: string;
  corner: string;
}

const crop = (markup: string, x: number, w: number) => markup.replace('viewBox="0 0 200 24"', `viewBox="${x} 0 ${w} 24"`);

// Every stamp part of one family, seed and detail level. Null for "none".
export function stampParts(family: string, seed: number, ornate = 0.5): StampSvgs | null {
  if (!ORNAMENT_FAMILIES.includes(family as OrnamentFamily)) throw new Error(`Unknown ornament family "${family}"`);
  if (family === "none") return null;
  const set = buildOrnaments({ family, amount: 1, seed, ornate } as Ornament & { ornate: number })!;
  const arm = { ...ARM[family as Exclude<OrnamentFamily, "none">] };
  // Minimal puts a small glyph on the line's outer end once it is more detailed: keep it whole.
  if (family === "minimal" && ornate > 0.4) arm.from = 3;
  return {
    arm: crop(set.divider, arm.from, ARM_TO - arm.from),
    armLine: svg(4, 24, arm.line).replace('viewBox="0 0 4 24"', 'viewBox="0 0 4 24" preserveAspectRatio="none"'),
    armRatio: n((ARM_TO - arm.from) / 24),
    armBox: svg(ARM_TO - arm.from, 24, `<rect fill="#000" stroke="none" width="${ARM_TO - arm.from}" height="24"/>`),
    center: crop(set.divider, CENTER.from, CENTER.to - CENTER.from),
    centerRatio: n((CENTER.to - CENTER.from) / 24),
    mark: set.mark,
    corner: set.corner,
  };
}

export function ornamentPart(family: string, seed: number, ornate: number, part: StampPart): string | null {
  const p = stampParts(family, seed, ornate);
  return p ? p[part] : null;
}
