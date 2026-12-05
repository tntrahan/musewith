// Color math shared by the contrast check and the uniqueness score.

export interface Rgb {
  r: number;
  g: number;
  b: number;
}

export function hexToRgb(hex: string): Rgb {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!m) throw new Error(`Not a 6-digit hex color: ${hex}`);
  return { r: parseInt(m[1]!, 16), g: parseInt(m[2]!, 16), b: parseInt(m[3]!, 16) };
}

function channelToLinear(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

// WCAG 2.x relative luminance.
export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * channelToLinear(r) + 0.7152 * channelToLinear(g) + 0.0722 * channelToLinear(b);
}

// WCAG 2.x contrast ratio, from 1 to 21.
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

// sRGB to CIELAB (D65), used for perceptual color distance.
export function hexToLab(hex: string): { l: number; a: number; b: number } {
  const { r, g, b } = hexToRgb(hex);
  const R = channelToLinear(r);
  const G = channelToLinear(g);
  const B = channelToLinear(b);
  const x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(x);
  const fy = f(y);
  const fz = f(z);
  return { l: 116 * fy - 16, a: 500 * (fx - fy), b: 200 * (fy - fz) };
}

// CIE76 delta E. Simple and good enough for "are these palettes alike".
export function deltaE(a: string, b: string): number {
  const p = hexToLab(a);
  const q = hexToLab(b);
  return Math.hypot(p.l - q.l, p.a - q.a, p.b - q.b);
}

function rgbToHex({ r, g, b }: Rgb): string {
  const h = (n: number) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

// Mixes two colors. amount 0 gives a, 1 gives b.
export function mix(a: string, b: string, amount: number): string {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  return rgbToHex({ r: x.r + (y.r - x.r) * amount, g: x.g + (y.g - x.g) * amount, b: x.b + (y.b - x.b) * amount });
}

// The smallest change to a color that makes it pass contrast against every background given.
// It moves toward white on dark backgrounds and toward black on light ones, keeping the hue,
// in 1% steps, and returns the first color that passes. Used to keep a designer's palette as
// close as possible while meeting WCAG.
export function nudgeForContrast(color: string, backgrounds: string[], target = 4.5): string {
  const darkBgs = backgrounds.every((bg) => relativeLuminance(bg) < 0.18);
  const toward = darkBgs ? "#ffffff" : "#000000";
  for (let i = 0; i <= 100; i++) {
    const c = mix(color, toward, i / 100);
    if (backgrounds.every((bg) => contrastRatio(c, bg) >= target)) return c;
  }
  return toward;
}

// Moves a color toward black or white, keeping its hue, until it passes contrast against every
// background given. Returns null when even pure black or white would not pass.
export function nudgeToward(color: string, backgrounds: string[], toward: "#000000" | "#ffffff", target = 4.5): string | null {
  for (let i = 0; i <= 100; i++) {
    const c = mix(color, toward, i / 100);
    if (backgrounds.every((bg) => contrastRatio(c, bg) >= target)) return c;
  }
  return null;
}

// CIELAB (D65) back to sRGB hex. Values outside sRGB are clipped.
export function labToHex(lab: { l: number; a: number; b: number }): string {
  const fy = (lab.l + 16) / 116;
  const fx = fy + lab.a / 500;
  const fz = fy - lab.b / 200;
  const inv = (t: number) => (t ** 3 > 0.008856 ? t ** 3 : (t - 16 / 116) / 7.787);
  const x = inv(fx) * 0.95047;
  const y = inv(fy);
  const z = inv(fz) * 1.08883;
  const lin = [x * 3.2406 + y * -1.5372 + z * -0.4986, x * -0.9689 + y * 1.8758 + z * 0.0415, x * 0.0557 + y * -0.204 + z * 1.057];
  const [r, g, b] = lin.map((c) => {
    const v = Math.max(0, Math.min(1, c));
    return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  });
  return rgbToHex({ r: r!, g: g!, b: b! });
}

