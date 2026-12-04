// Builds a starting palette for a skin's missing theme from the theme it has, so a buyer who
// adds a dark theme to a light skin (or the reverse) starts from their own colors, not a stock
// palette. Pure color math, no AI. The buyer then tunes the colors as usual.
//
// Every color keeps its hue. Only lightness moves, plus a little saturation:
// - The page background flips into a light or dark band.
// - Panels and boxes keep their distance from the page background, so a raised panel stays
//   raised and a tinted box stays tinted. In a dark theme everything raised is lighter than the
//   page. In a light theme panels go lighter and tinted boxes slightly darker, as in Foundation.
// - Borders and text flip and then stay inside a band that reads well on the new background.
// - Accent and link colors keep their own color and move only as far as contrast needs.

import type { ColorRoles } from "../spec/schema";
import { hexToLab, labToHex, nudgeForContrast } from "./color";

type Theme = "light" | "dark";
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// New lightness for a color, its saturation scale, from its old lightness.
function relight(hex: string, l: (old: number) => number, sat: number): string {
  const c = hexToLab(hex);
  return labToHex({ l: l(c.l), a: c.a * sat, b: c.b * sat });
}

export function deriveTheme(from: ColorRoles, toward: Theme): ColorRoles {
  const dark = toward === "dark";
  const sat = dark ? 0.8 : 0.6;
  const bgOld = hexToLab(from.background).l;
  const bgNew = dark ? clamp(100 - bgOld, 6, 16) : clamp(100 - bgOld, 92, 97);
  const away = (c: string) => Math.abs(hexToLab(c).l - bgOld);
  const out = { ...from } as ColorRoles;

  out.background = relight(from.background, () => bgNew, sat);
  // Raised: panels and the large panel tint.
  for (const role of ["surface", "panel"] as const) {
    const c = from[role];
    if (c) out[role] = relight(c, () => (dark ? clamp(bgNew + away(c) * 1.2, bgNew, 26) : clamp(bgNew + away(c) * 1.2, bgNew, 100)), sat);
  }
  // Tinted: boxes and cards.
  for (const role of ["surfaceAlt", "card"] as const) {
    const c = from[role];
    if (c) out[role] = relight(c, () => (dark ? clamp(bgNew + away(c) * 1.2, bgNew + 3, 30) : clamp(bgNew - away(c) * 0.4, 82, bgNew - 3)), sat);
  }
  const flip = (lo: number, hi: number) => (old: number) => clamp(100 - old, lo, hi);
  out.border = relight(from.border, dark ? flip(22, 40) : flip(72, 88), sat);
  if (from.borderStrong) out.borderStrong = relight(from.borderStrong, dark ? flip(32, 58) : flip(55, 78), sat);
  out.text = relight(from.text, dark ? flip(82, 94) : flip(8, 22), sat);
  out.textMuted = relight(from.textMuted, dark ? flip(62, 76) : flip(34, 48), sat);

  const backs = [out.background, out.surface, out.surfaceAlt, out.panel, out.card].filter((c): c is string => !!c);
  out.text = nudgeForContrast(out.text, backs, 7);
  out.textMuted = nudgeForContrast(out.textMuted, backs, 4.5);
  out.link = nudgeForContrast(from.link, backs, 4.5);
  out.accent = nudgeForContrast(from.accent, [out.background, out.surface], 3);
  out.onAccent = nudgeForContrast(from.onAccent, [out.accent], 4.5);
  return out;
}
