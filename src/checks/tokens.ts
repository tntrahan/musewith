// Checks on a theme spec's tokens: contrast in every theme (advice, the buyer decides) and the
// 12px font floor (hard)
// (CLAUDE.md sections 13 and 14).

import { gradientStops } from "../render/tokens";
import type { ColorRoles, ThemeSpec } from "../spec/schema";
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
export function shownRoles(spec: ThemeSpec, name: "light" | "dark"): (ColorRoles & { panel: string; card: string }) | null {
  const set = spec.tokens.themes[name];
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
  for (const name of ["light", "dark"] as const) {
    const roles = shownRoles(spec, name);
    if (!roles) continue;
    for (const [fg, bg] of TEXT_PAIRS) {
      const ratio = contrastRatio(roles[fg]!, roles[bg]!);
      if (ratio < MIN_BODY_CONTRAST) {
        issues.push({
          check: "contrast",
          severity: "advice",
          message: `${name} theme: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${MIN_BODY_CONTRAST}:1`,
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
            message: `${name} theme: text on the gradient's ${stop} ${stop.startsWith("color") ? "" : "color "}is ${ratio.toFixed(2)}:1, needs ${MIN_BODY_CONTRAST}:1`.replace("  ", " "),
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
            message: `${name} theme: group ${group} color on ${bg} is ${ratio.toFixed(2)}:1, needs ${MIN_BODY_CONTRAST}:1`,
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
          message: `${name} theme: prefix "${prefix.label}" on surface is ${ratio.toFixed(2)}:1, needs ${MIN_BODY_CONTRAST}:1`,
        });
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
