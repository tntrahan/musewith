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
  return out;
}

// Declarations that follow the theme: colors, the gradient and the border's color.
function themed(s: ElementStyle, theme: "light" | "dark", g?: (x: Gradient) => string): string[] {
  const out: string[] = [];
  if (s.color) out.push(`color: ${colorFor(s.color, theme)}`);
  if (s.gradient) out.push(`background: ${(g ?? gradientCss)(s.gradient)}`);
  else if (s.background) out.push(`background: ${colorFor(s.background, theme)}`);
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
