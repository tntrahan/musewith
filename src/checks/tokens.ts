// Checks on a theme spec's tokens: contrast in every theme (advice, the buyer decides) and the
// 12px font floor (hard)
// (CLAUDE.md sections 13 and 14).

import { gradientStops } from "../render/tokens";
import type { ColorRoles, ElementStyle, ThemeSpec } from "../spec/schema";
import { contrastRatio, mix } from "../color/color";
import type { CheckIssue } from "./balance";

export const MIN_BODY_CONTRAST = 4.5;
export const MIN_FONT_PX = 12;

// Text roles and the backgrounds they appear on.
export const TEXT_PAIRS: [keyof ColorRoles, keyof ColorRoles][] = [
  ["text", "background"],
  ["text", "surface"],
  ["text", "card"],
  ["textMuted", "background"],
  ["textMuted", "surface"],
  ["link", "background"],
  ["link", "surface"],
  ["onAccent", "accent"],
  ["text", "panel"],
];

// A theme's colors as text really sits on them. Cards and panels can be see-through, so their
// tint is blended over the page background (photo backgrounds get a separate soft flag).
export function shownRoles(spec: ThemeSpec, name: "light" | "dark", own?: ColorRoles): (ColorRoles & { panel: string; card: string }) | null {
  const set = own ?? spec.tokens.themes[name];
  if (!set) return null;
  const po = spec.tokens.panelOpacity[name];
  return {
    ...set,
    panel: mix(set.background, set.panel ?? set.surface, po.panel),
    card: mix(set.background, set.card ?? set.surfaceAlt, po.card),
  };
}

export function checkContrast(spec: ThemeSpec): CheckIssue[] {
  const issues: CheckIssue[] = [];
  // Light, dark, then each extra theme (part 11) on its base theme's panels, gradient and
  // group colors. Messages name a theme by its label.
  const views = [
    ...(["light", "dark"] as const).map((name) => ({ label: name as string, name, roles: shownRoles(spec, name) })),
    ...(spec.tokens.themes.extra ?? []).map((x) => ({ label: x.name, name: x.base, roles: shownRoles(spec, x.base, x.colors) })),
  ];
  for (const { label, name, roles } of views) {
    if (!roles) continue;
    for (const [fg, bg] of TEXT_PAIRS) {
      const ratio = contrastRatio(roles[fg]!, roles[bg]!);
      if (ratio < MIN_BODY_CONTRAST) {
        issues.push({
          check: "contrast",
          severity: "advice",
          message: `${label} theme: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${MIN_BODY_CONTRAST}:1`,
        });
      }
    }
    // A gradient sits right behind text printed on the page itself (breadcrumbs, credits).
    const g = spec.tokens.backdrop?.kind === "gradient" ? spec.tokens.backdrop.gradient?.[name] : undefined;
    if (g) {
      const stops = gradientStops(g);
      stops.forEach((s, i) => {
        const stop = i === 0 ? "start" : i === stops.length - 1 ? "end" : `color ${i + 1}`;
        const ratio = contrastRatio(roles.text, s.color);
        if (ratio < MIN_BODY_CONTRAST) {
          issues.push({
            check: "contrast",
            severity: "advice",
            message: `${label} theme: text on the gradient's ${stop} ${stop.startsWith("color") ? "" : "color "}is ${ratio.toFixed(2)}:1, needs ${MIN_BODY_CONTRAST}:1`.replace("  ", " "),
          });
        }
      });
    }
    // Group colors and prefix tags are text too. Check them on the main surfaces.
    for (const [group, value] of Object.entries(spec.tokens.groupColors)) {
      const color = typeof value === "string" ? value : value[name];
      for (const bg of ["background", "surface"] as const) {
        const ratio = contrastRatio(color, roles[bg]);
        if (ratio < MIN_BODY_CONTRAST) {
          issues.push({
            check: "contrast",
          severity: "advice",
            message: `${label} theme: group ${group} color on ${bg} is ${ratio.toFixed(2)}:1, needs ${MIN_BODY_CONTRAST}:1`,
          });
        }
      }
    }
    for (const prefix of spec.tokens.prefixes) {
      const ratio = contrastRatio(prefix.color, roles.surface);
      if (ratio < MIN_BODY_CONTRAST) {
        issues.push({
          check: "contrast",
          severity: "advice",
          message: `${label} theme: prefix "${prefix.label}" on surface is ${ratio.toFixed(2)}:1, needs ${MIN_BODY_CONTRAST}:1`,
        });
      }
    }
  }
  issues.push(...checkElementContrast(spec));
  return issues;
}

// Readability of one element the buyer styled (Style things, CLAUDE.md section 13): its text
// color against what sits right behind it, in one theme. A side the buyer left on "the
// layout's own" comes from `seen` when the preview measured it. Without a measurement, text
// counts as the skin's text color and an unset fill is unknown, so there is no reading.
// A gradient fill gives one background per color in it. Null when there is nothing to read.
export interface ElementReading {
  ratio: number;
  fg: string;
  bgs: string[];
  // The text is a gradient: fixes move the gradient's colors, not one text color.
  letters?: boolean;
}
export function elementColor(spec: ThemeSpec, c: ElementStyle["color"], theme: "light" | "dark"): string | null {
  if (!c) return null;
  if (typeof c !== "string") return c[theme];
  const roles = shownRoles(spec, theme);
  if (!roles || c === "transparent") return null;
  if (c === "borderStrong") return roles.borderStrong ?? mix(roles.border, roles.text, 0.5);
  return (roles as unknown as Record<string, string>)[c] ?? null;
}
export function elementReading(spec: ThemeSpec, address: string, theme: "light" | "dark", seen?: { color?: string; behind?: string }): ElementReading | null {
  const s = spec.tokens.elements?.[address];
  if (!s || s.hide || !spec.tokens.themes[theme]) return null;
  // The fill: its gradient layers when it has any, else its color. An image is unknown, so the
  // color measured behind it in the page counts instead.
  const layers = s.fill?.layers ?? [];
  const grads = layers.flatMap((l) => (l.kind === "gradient" ? [l.gradient] : []));
  const image = layers.some((l) => l.kind === "image");
  if (!s.color && !s.fill?.color && !grads.length && !s.textGradient) return null;
  const fill = image ? [] : grads.length ? grads.flatMap((g) => gradientStops(g).map((x) => x.color)) : s.fill?.color ? [elementColor(spec, s.fill.color, theme)] : [];
  const bgs = (fill.length && fill.every(Boolean) ? fill : seen?.behind ? [seen.behind] : []) as string[];
  if (!bgs.length) return null;
  // Gradient letters: every color of the gradient is a text color, the hardest one counts.
  if (s.textGradient) {
    const worst = gradientStops(s.textGradient)
      .map((x) => ({ fg: x.color, ratio: Math.min(...bgs.map((b) => contrastRatio(x.color, b))) }))
      .sort((a, b) => a.ratio - b.ratio)[0]!;
    return { ratio: worst.ratio, fg: worst.fg, bgs, letters: true };
  }
  const fg = s.color ? elementColor(spec, s.color, theme) : seen?.color || shownRoles(spec, theme)!.text;
  if (!fg) return null;
  return { ratio: Math.min(...bgs.map((b) => contrastRatio(fg, b))), fg, bgs };
}

// Every styled element whose own text and fill are hard to read together. The message names
// the element's address, which the builder turns into a "Show it" button.
export function checkElementContrast(spec: ThemeSpec): CheckIssue[] {
  const issues: CheckIssue[] = [];
  for (const name of ["light", "dark"] as const) {
    for (const address of Object.keys(spec.tokens.elements ?? {})) {
      const r = elementReading(spec, address, name);
      if (r && r.ratio < MIN_BODY_CONTRAST) {
        issues.push({ check: "contrast", severity: "advice", message: `${name} theme: element ${address} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${MIN_BODY_CONTRAST}:1` });
      }
    }
  }
  return issues;
}

// The smallest text in a skin is one scale step below the base size.
export function smallestFontPx(spec: ThemeSpec): number {
  const t = spec.tokens.typography;
  return t.baseSizePx / t.scaleRatio;
}

export function checkFontFloor(spec: ThemeSpec): CheckIssue[] {
  const px = smallestFontPx(spec);
  if (px + 1e-9 < MIN_FONT_PX) {
    return [
      {
        check: "font-floor",
        message: `Smallest text is ${px.toFixed(2)}px, the floor is ${MIN_FONT_PX}px`,
      },
    ];
  }
  return [];
}

// Mature content on a free Jcink board breaks Jcink's terms (CLAUDE.md section 10).
// Prefix labels are the buyer's own words and we set no content rules on briefs,
// so this is a soft flag: it warns the buyer and goes to the QA queue, it never blocks.
export function checkMaturePrefix(spec: ThemeSpec): CheckIssue[] {
  if (spec.boardPremium) return [];
  return spec.tokens.prefixes
    .filter((p) => /\bmature\b/i.test(p.label))
    .map((p) => ({
      check: "mature-prefix",
      severity: "soft" as const,
      message: `Prefix "${p.label}" suggests mature content, which Jcink only allows on Premium boards`,
    }));
}
