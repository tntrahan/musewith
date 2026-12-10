import { shapeBoxMask } from "../shapes/shape";
// The CSS for every element the buyer styled (tokens.elements, CLAUDE.md section 13,
// "Every element"). Elements are addressed by src/render/elements.ts.
// Rules use !important because each part styles its elements with more specific selectors,
// and a rule here only exists when the buyer asked for it. No zod: the browser runs this.

import { ELEMENT_COLORS, type ElementColorRole } from "../spec/sections";
import type { ElementStyle, Gradient, ThemeSpec } from "../spec/schema";
import { gradientCss } from "./tokens";

type ColorRef = NonNullable<ElementStyle["color"]>;

// Every address the skin's markup must keep: the styled elements.
export function usedElements(spec: Pick<ThemeSpec, "tokens">): Set<string> {
  return new Set(Object.keys(spec.tokens.elements ?? {}));
}

const sel = (address: string) => `[data-mw-el="${address}"]`;

function colorFor(c: ColorRef, theme: "light" | "dark"): string {
  return typeof c === "string" ? ELEMENT_COLORS[c as ElementColorRole].css : c[theme];
}

// Text shadows. Over gradient letters a text shadow would paint over the gradient, so those
// use a drop-shadow filter instead, which sits behind the letters.
const TEXT_SHADOW: Record<string, string> = {
  soft: "0 1px 3px rgba(0, 0, 0, 0.35)",
  glow: "0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",
  offset: "2px 2px 0 var(--color-primary)",
  lift: "0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)",
};
const DROP: Record<string, string> = {
  soft: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",
  glow: "drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",
  offset: "drop-shadow(2px 2px 0 var(--color-primary))",
  lift: "drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))",
};

const CASE: Record<string, [string, string]> = {
  none: ["text-transform", "none"],
  upper: ["text-transform", "uppercase"],
  lower: ["text-transform", "lowercase"],
  title: ["text-transform", "capitalize"],
  small: ["font-variant", "small-caps"],
};

const px = (n: number) => `${Math.round(n * 100) / 100}px`;
const font = (name: string) => (/^[\w-]+$/.test(name) ? name : `'${name.replace(/'/g, "")}'`);

// Declarations that are the same in every theme.
function fixed(s: ElementStyle): string[] {
  const out: string[] = [];
  if (s.hide) out.push("display: none");
  if (s.font) out.push(`font-family: ${font(s.font)}, var(--font-body)`);
  if (s.size !== undefined) out.push(`font-size: ${px(s.size)}`);
  if (s.weight !== undefined) out.push(`font-weight: ${s.weight}`);
  if (s.italic !== undefined) out.push(`font-style: ${s.italic ? "italic" : "normal"}`);
  if (s.underline !== undefined) out.push(`text-decoration-line: ${s.underline ? "underline" : "none"}`);
  if (s.case) {
    const [prop, value] = CASE[s.case]!;
    out.push(`${prop}: ${value}`);
    if (s.case === "small") out.push("text-transform: none");
  }
  if (s.spacing !== undefined) out.push(`letter-spacing: ${px(s.spacing)}`);
  if (s.lineHeight !== undefined) out.push(`line-height: ${s.lineHeight}`);
  if (s.align) out.push(`text-align: ${s.align}`);
  out.push(...sides("padding", s.padding, PAD_SIDES));
  out.push(...sides("margin", s.margin, PAD_SIDES));
  out.push(...corners(s.corners));
  if (s.shadows && !shadowsThemed(s.shadows)) out.push(`box-shadow: ${shadowCss(s.shadows, "light")}`);
  if (s.opacity !== undefined) out.push(`opacity: ${s.opacity}`);
  const filters = effectFilters(s.effects);
  if (s.textShadow && s.textGradient) filters.unshift(DROP[s.textShadow]!);
  else if (s.textShadow) out.push(`text-shadow: ${TEXT_SHADOW[s.textShadow]}`);
  if (filters.length) out.push(`filter: ${filters.join(" ")}`);
  if (s.effects?.backdropBlur) out.push(`backdrop-filter: blur(${px(s.effects.backdropBlur)})`, `-webkit-backdrop-filter: blur(${px(s.effects.backdropBlur)})`);
  if (s.effects?.rotate) out.push(`rotate: ${s.effects.rotate}deg`);
  // Pictures: the box takes the shape and size, and a background picture keeps the focus.
  out.push(...boxCss(s.box));
  if (s.ratio && s.ratio !== "free") out.push(`aspect-ratio: ${RATIO[s.ratio]}`, "height: auto", "overflow: hidden", "object-fit: cover");
  if (s.ratio === "free") out.push("aspect-ratio: auto", "height: auto");
  // A shape sets the corners too: round for a circle, square otherwise, unless the buyer set
  // Corners themselves (Tracey, 2026-12-07: Square left a round picture round).
  if (s.ratio === "circle") out.push("border-radius: 50%");
  else if (s.ratio && !s.corners) out.push("border-radius: 0");
  if (s.focus) out.push(`object-position: ${s.focus}`, `background-position: ${s.focus}`);
  out.push(...(s.shape ? shapeBoxMask(s.shape) : edgeCss(s)));
  return out;
}

// Spacing, corners and size (spec version 4). "all" prints first, then each side over it.
const PAD_SIDES = [["all", ""], ["l", "-left"], ["r", "-right"], ["t", "-top"], ["b", "-bottom"]] as const;
function sides(prop: string, v: Partial<Record<string, number>> | undefined, keys: typeof PAD_SIDES): string[] {
  if (!v) return [];
  return keys.flatMap(([k, suffix]) => (v[k] !== undefined ? [`${prop}${suffix}: ${px(v[k]!)}`] : []));
}
const CORNER_PROPS = [["all", "border-radius"], ["tl", "border-top-left-radius"], ["tr", "border-top-right-radius"], ["br", "border-bottom-right-radius"], ["bl", "border-bottom-left-radius"]] as const;
function corners(c: ElementStyle["corners"]): string[] {
  if (!c) return [];
  return CORNER_PROPS.flatMap(([k, prop]) => (c[k] !== undefined ? [`${prop}: ${px(c[k]!)}`] : []));
}
const BORDER_SIDES = ["all", "top", "right", "bottom", "left"] as const;
function boxCss(b: ElementStyle["box"]): string[] {
  if (!b) return [];
  const out: string[] = [];
  if (b.w === "auto") out.push("width: auto");
  else if (b.w && "px" in b.w) out.push(`width: ${px(b.w.px)}`, b.maxW === undefined ? "max-width: 100%" : `max-width: min(${px(b.maxW)}, 100%)`);
  else if (b.w) out.push(`width: ${b.w.pct}%`);
  if (b.maxW !== undefined && !(b.w && b.w !== "auto" && "px" in b.w)) out.push(`max-width: min(${px(b.maxW)}, 100%)`);
  if (b.h === "auto") out.push("height: auto");
  else if (b.h) out.push(`height: ${px(b.h.px)}`);
  if (b.minH !== undefined) out.push(`min-height: ${px(b.minH)}`);
  return out;
}

// Effects that go in one filter, in a fixed order.
function effectFilters(e: ElementStyle["effects"]): string[] {
  if (!e) return [];
  const out: string[] = [];
  if (e.blur) out.push(`blur(${px(e.blur)})`);
  for (const k of ["brightness", "contrast", "saturate", "grayscale", "sepia"] as const) if (e[k] !== undefined) out.push(`${k}(${e[k]}%)`);
  return out;
}

// Shadows: where each falls (0 right, 90 down), how far, how soft, how wide, the color and how
// strong. A shadow in a skin color, or the same color in both themes, prints once for every theme.
type Shadow = NonNullable<ElementStyle["shadows"]>[number];
const len = (n: number) => {
  const r = Math.round(n * 100) / 100;
  return r === 0 ? "0" : `${r}px`;
};
const shadowsThemed = (list: Shadow[]) => list.some((x) => typeof x.color !== "string" && x.color.light.toLowerCase() !== x.color.dark.toLowerCase());
function shadowColor(c: Shadow["color"], strength: number, theme: "light" | "dark"): string {
  const pct = Math.round(strength * 100);
  if (typeof c === "string") return c === "transparent" ? "transparent" : `color-mix(in srgb, ${ELEMENT_COLORS[c as ElementColorRole].css} ${pct}%, transparent)`;
  const hex = c[theme].replace("#", "");
  const full = hex.length === 3 ? [...hex].map((h) => h + h).join("") : hex.slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${Math.round(strength * 100) / 100})`;
}
export function shadowCss(list: Shadow[], theme: "light" | "dark"): string {
  if (!list.length) return "none";
  return list
    .map((x) => {
      const a = (x.angle * Math.PI) / 180;
      const parts = [len(Math.cos(a) * x.distance), len(Math.sin(a) * x.distance), len(x.blur)];
      if (x.spread) parts.push(len(x.spread));
      return `${x.inset ? "inset " : ""}${parts.join(" ")} ${shadowColor(x.color, x.strength, theme)}`;
    })
    .join(", ");
}

const REPEAT: Record<string, string> = { none: "no-repeat", both: "repeat", x: "repeat-x", y: "repeat-y" };
// The schema already refuses quotes and brackets in an address. Escape anyway.
const imageUrl = (u: string) => `url("${u.replace(/[\\"]/g, (c) => `\\${c}`).replace(/[\n\r]/g, "")}")`;

const RATIO: Record<string, string> = { square: "1 / 1", portrait: "3 / 4", tall: "2 / 3", landscape: "4 / 3", wide: "16 / 9", banner: "3 / 1", circle: "1 / 1" };

// A picture inside the box fills the box's new shape, trimmed to fit, never stretched.
function pictureInside(s: ElementStyle): string[] {
  const out: string[] = [];
  if (s.ratio && s.ratio !== "free") out.push("width: 100%", "height: 100%", "max-width: none", "object-fit: cover");
  else if (s.ratio === "free" || (s.box?.w !== undefined && s.box.w !== "auto")) out.push("width: 100%", "height: auto", "max-width: none");
  // The picture follows the box's corners, whatever round corners its layout gave it.
  if (s.ratio) out.push("border-radius: inherit");
  if (s.focus) out.push(`object-position: ${s.focus}`);
  return out;
}

// Declarations that follow the theme: colors, the gradient and the border's color.
// Backgrounds are layers, top first: gradient letters (clipped to the text), a texture, then
// the box's own gradient. A plain fill is the background color under them all. Without gradient
// letters, a plain fill alone resets the whole background, as before.
function themed(s: ElementStyle, theme: "light" | "dark", g?: (x: Gradient) => string): string[] {
  const out: string[] = [];
  if (s.color) out.push(`color: ${colorFor(s.color, theme)}`);
  const draw = g ?? gradientCss;
  const solid = s.fill?.color ? colorFor(s.fill.color, theme) : undefined;
  type Layer = { image: string; size: string; clip: string; position?: string; repeat?: string; attach?: string };
  const layers: Layer[] = [];
  if (s.textGradient) layers.push({ image: draw(s.textGradient), size: "auto", clip: "text" });
  if (s.texture) for (const [image, size] of textureLayers(s.texture, theme)) layers.push({ image, size, clip: "padding-box" });
  for (const l of s.fill?.layers ?? []) {
    if (l.kind === "gradient") {
      layers.push({ image: draw(l.gradient), size: "auto", clip: "padding-box" });
      continue;
    }
    // A faded picture: the fill's color (or the panels') laid over it, as strong as the fade.
    if (l.strength !== undefined && l.strength < 1) {
      const c = `color-mix(in srgb, ${solid ?? ELEMENT_COLORS.surface.css} ${Math.round((1 - l.strength) * 100)}%, transparent)`;
      layers.push({ image: `linear-gradient(${c}, ${c})`, size: "auto", clip: "padding-box" });
    }
    const size = typeof l.size === "string" ? l.size : `${l.size.pct}%`;
    layers.push({ image: imageUrl(l.url), size, clip: "padding-box", position: `${l.x}% ${l.y}%`, repeat: REPEAT[l.repeat], attach: l.fixed ? "fixed" : "scroll" });
  }
  if (!layers.length) {
    if (solid) out.push(`background: ${solid}`);
  } else {
    // The background color is clipped like the last layer, so it never ends on the text clip.
    if (layers[layers.length - 1]!.clip === "text") layers.push({ image: "linear-gradient(transparent, transparent)", size: "auto", clip: "padding-box" });
    if (solid) out.push(`background-color: ${solid}`);
    out.push(`background-image: ${layers.map((l) => l.image).join(", ")}`);
    out.push(`background-size: ${layers.map((l) => l.size).join(", ")}`);
    // Pictures place and repeat each layer. Without one, every layer tiles from the corner.
    if (layers.some((l) => l.position)) {
      out.push(`background-repeat: ${layers.map((l) => l.repeat ?? "repeat").join(", ")}`, `background-position: ${layers.map((l) => l.position ?? "0 0").join(", ")}`);
      if (layers.some((l) => l.attach === "fixed")) out.push(`background-attachment: ${layers.map((l) => l.attach ?? "scroll").join(", ")}`);
    } else out.push("background-repeat: repeat", "background-position: 0 0");
    if (s.textGradient) {
      const clips = layers.map((l) => l.clip).join(", ");
      out.push(`-webkit-background-clip: ${clips}`, `background-clip: ${clips}`);
      out.push("-webkit-text-fill-color: transparent", "color: transparent");
    }
  }
  if (s.stroke) out.push(`-webkit-text-stroke: ${px(s.stroke.width * 2)} ${colorFor(s.stroke.color, theme)}`, "paint-order: stroke fill");
  for (const side of BORDER_SIDES) {
    const b = s.borders?.[side];
    if (b) out.push(`${side === "all" ? "border" : `border-${side}`}: ${px(b.width)} ${b.style} ${colorFor(b.color, theme)}`);
  }
  if (s.outline) out.push(`outline: ${px(s.outline.width)} ${s.outline.style} ${colorFor(s.outline.color, theme)}`, `outline-offset: ${px(s.outline.offset)}`);
  if (s.shadows && shadowsThemed(s.shadows)) out.push(`box-shadow: ${shadowCss(s.shadows, theme)}`);
  return out;
}

// Textures: fine patterns in the skin's text color, laid over the box's fill. Grain is our own
// noise, dark specks in light themes and light specks in dark ones.
function textureLayers(t: NonNullable<ElementStyle["texture"]>, theme: "light" | "dark"): [string, string][] {
  const c = `color-mix(in srgb, var(--color-text) ${Math.round(t.strength * 100)}%, transparent)`;
  switch (t.kind) {
    case "dots":
      return [[`radial-gradient(${c} 1px, transparent 1.6px)`, "10px 10px"]];
    case "lines":
      return [[`repeating-linear-gradient(45deg, ${c} 0 1px, transparent 1px 6px)`, "auto"]];
    case "stripes":
      return [[`repeating-linear-gradient(-45deg, ${c} 0 10px, transparent 10px 20px)`, "auto"]];
    case "grid":
      return [
        [`linear-gradient(${c} 1px, transparent 1px)`, "16px 16px"],
        [`linear-gradient(90deg, ${c} 1px, transparent 1px)`, "16px 16px"],
      ];
    case "crosshatch":
      return [
        [`repeating-linear-gradient(45deg, ${c} 0 1px, transparent 1px 7px)`, "auto"],
        [`repeating-linear-gradient(-45deg, ${c} 0 1px, transparent 1px 7px)`, "auto"],
      ];
    case "grain": {
      const v = theme === "dark" ? 1 : 0;
      const a = Math.round(t.strength * 2 * 100) / 100;
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${v} 0 0 0 0 ${v} 0 0 0 0 ${v} ${a} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
      return [[svgUrl(svg), "160px 160px"]];
    }
  }
}

const svgUrl = (svg: string) => `url("data:image/svg+xml,${svg.replace(/%/g, "%25").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/#/g, "%23")}")`;

// Shaped edges: one tile of each shape, 40 by 20, the kept part of the box filled. The tile
// repeats along the edge as a mask, and the rest of the box stays whole.
const EDGE_PATH: Record<string, string> = {
  wave: "M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",
  scallop: "M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",
  zigzag: "M0 0H40V8L30 20L20 8L10 20L0 8Z",
  torn: "M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",
  steps: "M0 0H40V8H30V18H20V8H10V18H0Z",
  drip: "M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z",
};
function edgeTile(shape: string, top: boolean): string {
  const path = `<path d='${EDGE_PATH[shape]}'/>`;
  return svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${top ? `<g transform='matrix(1 0 0 -1 0 20)'>${path}</g>` : path}</svg>`);
}
function edgeCss(s: ElementStyle): string[] {
  const e = s.edge;
  if (!e) return [];
  const h = e.size;
  const tile = `${h * 2}px ${h}px`;
  const top = `${edgeTile(e.shape, true)} top center / ${tile} repeat-x`;
  const bottom = `${edgeTile(e.shape, false)} bottom center / ${tile} repeat-x`;
  const body = (at: string, cut: number) => `linear-gradient(#000 0 0) ${at} / 100% calc(100% - ${cut}px) no-repeat`;
  const mask = e.side === "bottom" ? [bottom, body("top", h - 1)] : e.side === "top" ? [top, body("bottom", h - 1)] : [top, bottom, body("center", 2 * h - 2)];
  const out = [`-webkit-mask: ${mask.join(", ")}`, `mask: ${mask.join(", ")}`];
  // Room for the shape, so it never cuts into the words.
  const pad = (k: "t" | "b") => (s.padding?.[k] ?? s.padding?.all ?? 6) + h;
  if (e.side !== "top") out.push(`padding-bottom: ${px(pad("b"))}`);
  if (e.side !== "bottom") out.push(`padding-top: ${px(pad("t"))}`);
  return out;
}

const rule = (selector: string, decl: string[]) => (decl.length ? `${selector} {\n${decl.map((d) => `  ${d} !important;`).join("\n")}\n}` : "");

export function elementCss(spec: ThemeSpec): string[] {
  const out: string[] = [];
  const themes = spec.tokens.themes;
  const def = themes.defaultTheme;
  const other = def === "light" ? "dark" : "light";
  for (const [address, s] of Object.entries(spec.tokens.elements ?? {})) {
    out.push(rule(sel(address), [...fixed(s), ...themed(s, def)]));
    out.push(rule(`${sel(address)} img`, pictureInside(s)));
    // A color of its own differs per theme. Skin colors follow the theme by themselves.
    if (themes[other]) {
      const a = themed(s, def).join();
      const b = themed(s, other);
      if (b.join() !== a) out.push(rule(`:root[data-theme="${other}"] ${sel(address)}`, b));
    }
  }
  return out.filter(Boolean);
}
