// The CSS for every element the buyer styled or moved (tokens.elements and spec.moves,
// CLAUDE.md section 13, "Every element"). Elements are addressed by src/render/elements.ts.
// Rules use !important because each part styles its elements with more specific selectors,
// and a rule here only exists when the buyer asked for it. No zod: the browser runs this.

import { ELEMENT_COLORS, type ElementColorRole } from "../spec/sections";
import type { ElementMove, ElementStyle, Gradient, ThemeSpec } from "../spec/schema";
import { gradientCss } from "./tokens";

type ColorRef = NonNullable<ElementStyle["color"]>;

// Every address the skin's markup must keep: styled and moved elements, and the parent of
// every element whose children were reordered.
export function usedElements(spec: Pick<ThemeSpec, "tokens" | "moves">): Set<string> {
  return new Set([...Object.keys(spec.tokens.elements ?? {}), ...Object.keys(spec.moves ?? {})]);
}

// The reordered elements: parent address to the order of its children.
export function elementOrders(spec: Pick<ThemeSpec, "moves">): Record<string, number[]> {
  return Object.fromEntries(Object.entries(spec.moves ?? {}).flatMap(([a, m]) => (m.order?.length ? [[a, m.order]] : [])));
}

const sel = (address: string) => `[data-mw-el="${address}"]`;

function colorFor(c: ColorRef, theme: "light" | "dark"): string {
  return typeof c === "string" ? ELEMENT_COLORS[c as ElementColorRole].css : c[theme];
}

const SHADOW: Record<string, string> = {
  none: "none",
  soft: "0 2px 8px rgba(0, 0, 0, 0.12)",
  strong: "0 6px 18px rgba(0, 0, 0, 0.3)",
  glow: "0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",
  inset: "inset 0 2px 6px rgba(0, 0, 0, 0.25)",
};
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
  if (s.padX !== undefined) out.push(`padding-left: ${px(s.padX)}`, `padding-right: ${px(s.padX)}`);
  if (s.padY !== undefined) out.push(`padding-top: ${px(s.padY)}`, `padding-bottom: ${px(s.padY)}`);
  if (s.radius !== undefined) out.push(`border-radius: ${px(s.radius)}`);
  if (s.shadow) out.push(`box-shadow: ${SHADOW[s.shadow]}`);
  if (s.opacity !== undefined) out.push(`opacity: ${s.opacity}`);
  if (s.textShadow) out.push(s.textGradient ? `filter: ${DROP[s.textShadow]}` : `text-shadow: ${TEXT_SHADOW[s.textShadow]}`);
  // Pictures: the box takes the shape and width, and a background picture keeps the focus.
  if (s.width !== undefined) out.push(`width: ${px(s.width)}`, "max-width: 100%");
  if (s.ratio && s.ratio !== "free") out.push(`aspect-ratio: ${RATIO[s.ratio]}`, "height: auto", "overflow: hidden", "object-fit: cover");
  if (s.ratio === "free") out.push("aspect-ratio: auto", "height: auto");
  // A shape sets the corners too: round for a circle, square otherwise, unless the buyer set
  // Corners themselves (Tracey, 2026-12-07: Square left a round picture round).
  if (s.ratio === "circle") out.push("border-radius: 50%");
  else if (s.ratio && s.radius === undefined) out.push("border-radius: 0");
  if (s.focus) out.push(`object-position: ${s.focus}`, `background-position: ${s.focus}`);
  return out;
}

const RATIO: Record<string, string> = { square: "1 / 1", portrait: "3 / 4", tall: "2 / 3", landscape: "4 / 3", wide: "16 / 9", banner: "3 / 1", circle: "1 / 1" };

// A picture inside the box fills the box's new shape, trimmed to fit, never stretched.
function pictureInside(s: ElementStyle): string[] {
  const out: string[] = [];
  if (s.ratio && s.ratio !== "free") out.push("width: 100%", "height: 100%", "max-width: none", "object-fit: cover");
  else if (s.ratio === "free" || s.width !== undefined) out.push("width: 100%", "height: auto", "max-width: none");
  // The picture follows the box's corners, whatever round corners its layout gave it.
  if (s.ratio) out.push("border-radius: inherit");
  if (s.focus) out.push(`object-position: ${s.focus}`);
  return out;
}

// Declarations that follow the theme: colors, the gradient and the border's color.
function themed(s: ElementStyle, theme: "light" | "dark", g?: (x: Gradient) => string): string[] {
  const out: string[] = [];
  if (s.color) out.push(`color: ${colorFor(s.color, theme)}`);
  const draw = g ?? gradientCss;
  // The box's own fill, as an image layer so it can sit under gradient letters.
  const fill = s.gradient ? draw(s.gradient) : s.background ? colorFor(s.background, theme) : undefined;
  if (s.textGradient) {
    // Gradient letters: the gradient is clipped to the text, and a box fill sits under it.
    const box = fill === undefined ? "" : s.gradient ? `, ${fill}` : `, linear-gradient(${fill}, ${fill})`;
    out.push(`background: none`, `background-image: ${draw(s.textGradient)}${box}`);
    out.push(`-webkit-background-clip: text${box ? ", padding-box" : ""}`, `background-clip: text${box ? ", padding-box" : ""}`);
    out.push("-webkit-text-fill-color: transparent", "color: transparent");
  } else if (fill !== undefined) out.push(`background: ${fill}`);
  if (s.stroke) out.push(`-webkit-text-stroke: ${px(s.stroke.width * 2)} ${colorFor(s.stroke.color, theme)}`, "paint-order: stroke fill");
  if (s.border) {
    const b = s.border;
    const value = `${px(b.width)} ${b.style} ${colorFor(b.color, theme)}`;
    out.push(b.sides === "all" ? `border: ${value}` : `border-${b.sides}: ${value}`);
  }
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
  // Nudges move an element without moving its neighbors. Wide screens only, like piece nudges.
  const nudged = Object.entries(spec.moves ?? {}).filter((e): e is [string, ElementMove & { nudge: [number, number] }] => !!e[1].nudge && (e[1].nudge[0] !== 0 || e[1].nudge[1] !== 0));
  if (nudged.length) {
    out.push(`@media (min-width: 601px) and (min-device-width: 601px) {\n${nudged.map(([a, m]) => `  ${sel(a)} {\n    translate: ${m.nudge[0]}px ${m.nudge[1]}px !important;\n  }`).join("\n")}\n}`);
  }
  return out.filter(Boolean);
}
