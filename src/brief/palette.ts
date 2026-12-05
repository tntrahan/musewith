// Main colors of a mood image, worked out in the buyer's browser (Tracey, 2026-12-05). No AI
// call and no upload: the page shrinks the image onto a small canvas and passes its pixels here.
//
// How: k-means in CIELAB space, so colors that look alike group together. The starting
// centers are spread with a fixed seed, so the same image always gives the same colors.
// Nearly see-through pixels are skipped. Colors that end up almost the same are merged.

import { deltaE, hexToLab, labToHex } from "../color/color";

export type Swatch = { hex: string; share: number };

type Lab = { l: number; a: number; b: number };

function toHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
}

function dist(p: Lab, q: Lab): number {
  return (p.l - q.l) ** 2 + (p.a - q.a) ** 2 + (p.b - q.b) ** 2;
}

// A small fixed-seed random number source, so results never change between runs.
function random(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// pixels: RGBA bytes, as canvas getImageData gives them. Returns up to k colors, biggest
// share first. Shares add up to 1.
export function extractPalette(pixels: Uint8ClampedArray | number[], k = 6): Swatch[] {
  const points: Lab[] = [];
  for (let i = 0; i + 3 < pixels.length; i += 4) {
    if (pixels[i + 3]! < 128) continue;
    points.push(hexToLab(toHex(pixels[i]!, pixels[i + 1]!, pixels[i + 2]!)));
  }
  if (!points.length) return [];

  // Spread the starting centers: each new one is picked far from the ones before it.
  const rnd = random(points.length);
  const centers: Lab[] = [points[Math.floor(rnd() * points.length)]!];
  while (centers.length < Math.min(k, points.length)) {
    const d = points.map((p) => Math.min(...centers.map((c) => dist(p, c))));
    const total = d.reduce((x, y) => x + y, 0);
    if (total === 0) break;
    let pick = rnd() * total;
    let i = 0;
    while (pick > d[i]! && i < d.length - 1) pick -= d[i++]!;
    centers.push(points[i]!);
  }

  const owner = new Array<number>(points.length).fill(0);
  for (let round = 0; round < 12; round++) {
    let moved = false;
    points.forEach((p, i) => {
      let best = 0;
      for (let c = 1; c < centers.length; c++) if (dist(p, centers[c]!) < dist(p, centers[best]!)) best = c;
      if (owner[i] !== best) moved = true;
      owner[i] = best;
    });
    for (let c = 0; c < centers.length; c++) {
      const mine = points.filter((_p, i) => owner[i] === c);
      if (!mine.length) continue;
      centers[c] = {
        l: mine.reduce((s, p) => s + p.l, 0) / mine.length,
        a: mine.reduce((s, p) => s + p.a, 0) / mine.length,
        b: mine.reduce((s, p) => s + p.b, 0) / mine.length,
      };
    }
    if (!moved && round > 0) break;
  }

  let swatches: Swatch[] = centers
    .map((c, i) => ({ hex: labToHex(c), share: owner.filter((o) => o === i).length / points.length }))
    .filter((s) => s.share > 0)
    .sort((x, y) => y.share - x.share);

  // Merge colors a person could barely tell apart (CIELAB distance under 6).
  const merged: Swatch[] = [];
  for (const s of swatches) {
    const twin = merged.find((m) => deltaE(m.hex, s.hex) < 6);
    if (twin) twin.share += s.share;
    else merged.push({ ...s });
  }
  swatches = merged.sort((x, y) => y.share - x.share);
  return swatches;
}
