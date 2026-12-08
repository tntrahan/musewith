// Uniqueness score (CLAUDE.md section 13).
// Two skins may share a layout as long as about 40% of the whole package differs.
// Each dimension scores 0 (same) to 1 (fully different). Weights add up to 1.

import { AVATAR_SPOTS, BOX_KINDS, CORNERS, FONT_SPOTS, type BoxKind, type FontSpot } from "../spec/sections";
import type {
  ColorRoles,
  Extras,
  LayoutSection,
  Ornament,
  PartPick,
  Shape,
  ThemeSpec,
  Typography,
} from "../spec/schema";
import { ornamentPlaces } from "../render/ornaments";
import { LAYOUT_SECTIONS } from "../spec/schema";
import { storedSlots } from "../spec/arrangement";
import { defaultPage, isBox, navKindOf, type ContainerId, type PagePlan } from "../spec/page";
import { deltaE } from "../color/color";

export const MIN_DIFFERENCE = 0.4;

// Keep in sync with the weights table in CLAUDE.md section 13.
export const LAYOUT_WEIGHTS: Record<LayoutSection, number> = {
  header: 0.06,
  navigation: 0.06,
  index: 0.08,
  postRow: 0.1,
  profile: 0.06,
  topicList: 0.02,
  memberList: 0.01,
  boardStats: 0.01,
};

export const TOKEN_WEIGHTS = {
  color: 0.25,
  typography: 0.12,
  shape: 0.1,
  ornament: 0.08,
  extras: 0.05,
} as const;

export interface DifferenceReport {
  total: number;
  passes: boolean;
  layout: Record<LayoutSection, number>;
  color: number;
  typography: number;
  shape: number;
  ornament: number;
  extras: number;
}

// A different part counts fully. The same part with different modifiers counts at most half.
export function partDifference(a: PartPick & { slots?: Record<string, unknown> }, b: PartPick & { slots?: Record<string, unknown> }): number {
  if (a.part !== b.part) return 1;
  const keys = new Set([...Object.keys(a.modifiers), ...Object.keys(b.modifiers)]);
  // Block editor slots count like options: a slot arranged differently is one change.
  // A slot left out means the part's own arrangement, so it compares as such.
  const slots = new Set([...Object.keys(a.slots ?? {}), ...Object.keys(b.slots ?? {})]);
  if (keys.size + slots.size === 0) return 0;
  let changed = 0;
  for (const k of keys) if (a.modifiers[k] !== b.modifiers[k]) changed++;
  for (const k of slots) if (JSON.stringify(a.slots?.[k] ?? null) !== JSON.stringify(b.slots?.[k] ?? null)) changed++;
  return 0.5 * (changed / (keys.size + slots.size));
}

// Colors this far apart (CIELAB delta E) or more count as fully different.
const COLOR_FULL_DIFFERENCE = 30;

// Optional roles fall back the same way the CSS does, so a missing value compares fairly.
function resolved(c: ColorRoles): Required<ColorRoles> {
  return {
    ...c,
    panel: c.panel ?? c.surface,
    card: c.card ?? c.surfaceAlt,
    borderStrong: c.borderStrong ?? c.border,
  };
}

function rolesDifference(a: ColorRoles, b: ColorRoles): number {
  const ra = resolved(a);
  const rb = resolved(b);
  const roles = Object.keys(ra) as (keyof ColorRoles)[];
  let sum = 0;
  for (const r of roles) sum += Math.min(1, deltaE(ra[r], rb[r]) / COLOR_FULL_DIFFERENCE);
  return sum / roles.length;
}

export function colorDifference(a: ThemeSpec, b: ThemeSpec): number {
  const names = ["light", "dark"] as const;
  let sum = 0;
  let count = 0;
  for (const n of names) {
    const ta = a.tokens.themes[n];
    const tb = b.tokens.themes[n];
    if (!ta && !tb) continue;
    count++;
    // A theme only one skin has is fully different.
    sum += ta && tb ? rolesDifference(ta, tb) : 1;
  }
  return count === 0 ? 0 : sum / count;
}

export function typographyDifference(a: Typography, b: Typography): number {
  const heading = a.headingFont.toLowerCase() === b.headingFont.toLowerCase() ? 0 : 1;
  const body = a.bodyFont.toLowerCase() === b.bodyFont.toLowerCase() ? 0 : 1;
  const size = Math.min(1, Math.abs(a.baseSizePx - b.baseSizePx) / 4);
  const scale = Math.min(1, Math.abs(a.scaleRatio - b.scaleRatio) / 0.2);
  // Fonts for single spots (FONT_SPOTS): the share of spots that differ. A spot left at the
  // skin's font counts as its own value.
  const spots = Object.keys(FONT_SPOTS) as FontSpot[];
  const spot = (t: Typography, k: FontSpot) => (t.spotFonts?.[k] ?? "").toLowerCase();
  const spotDiff = spots.filter((k) => spot(a, k) !== spot(b, k)).length / spots.length;
  return 0.3 * heading + 0.3 * body + 0.2 * spotDiff + 0.1 * size + 0.1 * scale;
}

export function shapeDifference(a: Shape, b: Shape, avA: ThemeSpec["tokens"]["avatars"] = undefined, avB: ThemeSpec["tokens"]["avatars"] = undefined): number {
  const radius = Math.min(1, Math.abs(a.radiusPx - b.radiusPx) / 12);
  const border = Math.min(1, Math.abs(a.borderWidthPx - b.borderWidthPx) / 2);
  const shadow = a.shadow === b.shadow ? 0 : 1;
  const density = a.density === b.density ? 0 : 1;
  // Corners shaped per kind of box: the share of box kinds whose four corners differ.
  const kinds = Object.keys(BOX_KINDS) as BoxKind[];
  const corner = (sh: Shape, k: BoxKind) => CORNERS.map((c) => sh.corners?.[k]?.[c] ?? sh.radiusPx);
  const corners = kinds.filter((k) => corner(a, k).some((v, i) => Math.abs(v - corner(b, k)[i]!) >= 6)).length / kinds.length;
  // Member pictures per spot: the share of spots whose shape, frame, frame color or crop differ.
  const spots = Object.keys(AVATAR_SPOTS) as (keyof typeof AVATAR_SPOTS)[];
  const pic = (av: typeof avA, k: keyof typeof AVATAR_SPOTS) => JSON.stringify([av?.[k]?.shape, av?.[k]?.frame, av?.[k]?.frameColor, av?.[k]?.focus]);
  const pictures = spots.filter((k) => pic(avA, k) !== pic(avB, k)).length / spots.length;
  return (radius + border + shadow + density + corners + pictures) / 6;
}

export function ornamentDifference(a: Ornament, b: Ornament): number {
  if (a.family !== b.family) return 1;
  // Same family: where the ornaments show matters, and a new seed changes the motif set somewhat.
  const spots = (o: Ornament) => {
    const p = ornamentPlaces(o);
    return new Set([...(["header", "headings", "posts", "marks"] as const).filter((k) => p[k]), ...p.corners.map((c) => `corner-${c}`)]);
  };
  const sa = spots(a);
  const sb = spots(b);
  const union = new Set([...sa, ...sb]);
  const places = union.size ? [...union].filter((x) => !(sa.has(x) && sb.has(x))).length / union.size : 0;
  const seed = a.seed === b.seed ? 0 : 0.5;
  return Math.min(1, Math.max(places, seed));
}

export function extrasDifference(a: Extras, b: Extras): number {
  const keys = Object.keys(a) as (keyof Extras)[];
  let changed = 0;
  for (const k of keys) if (a[k] !== b[k]) changed++;
  return changed / keys.length;
}

// Free placement (F10): a section's layout is its part's slot boxes, the library elements moved
// or hidden in its templates (el: boxes, keyed by the part's address), and where its containers
// sit on the page. The header owns its container and the buyer's boxes. The menu owns its
// container, the breadcrumb and the side widths. Page places count only when one of the
// two skins has a page plan (withPage). The other then compares as the plan its parts imply.
function planOf(spec: ThemeSpec): PagePlan {
  const nav = spec.parts.navigation;
  return spec.layout?.page ?? defaultPage(navKindOf(nav?.modifiers), { place: nav?.modifiers.place, side: nav?.modifiers.side });
}
export function layoutOf(spec: ThemeSpec, section: LayoutSection, withPage = false): Record<string, unknown> {
  const out: Record<string, unknown> = { ...storedSlots(spec, section) };
  const part = spec.parts[section]?.part;
  for (const [k, box] of Object.entries(spec.layout?.boxes ?? {})) if (part && k.startsWith(`el:${part}/`)) out[k] = box;
  if (!withPage) return out;
  const plan = planOf(spec);
  const owns = (c: ContainerId) => (section === "header" ? c === "header" || isBox(c) : section === "navigation" ? c === "navigation" || c === "crumbs" : false);
  for (const [region, list] of Object.entries(plan.regions)) list.forEach((c, i) => owns(c) && (out[`page:${c}`] = { region, i, size: plan.sizes?.[c] ?? null }));
  if (section === "navigation" && plan.sideWidth) out["page:sideWidth"] = plan.sideWidth;
  return out;
}

export function compareSpecs(a: ThemeSpec, b: ThemeSpec): DifferenceReport {
  const layout = {} as Record<LayoutSection, number>;
  let total = 0;
  for (const s of LAYOUT_SECTIONS) {
    const page = !!(a.layout?.page || b.layout?.page);
    layout[s] = partDifference({ ...a.parts[s], slots: layoutOf(a, s, page) }, { ...b.parts[s], slots: layoutOf(b, s, page) });
    total += LAYOUT_WEIGHTS[s] * layout[s];
  }
  const color = colorDifference(a, b);
  const typography = typographyDifference(a.tokens.typography, b.tokens.typography);
  const shape = shapeDifference(a.tokens.shape, b.tokens.shape, a.tokens.avatars, b.tokens.avatars);
  const ornament = ornamentDifference(a.tokens.ornament, b.tokens.ornament);
  const extras = extrasDifference(a.tokens.extras, b.tokens.extras);
  total +=
    TOKEN_WEIGHTS.color * color +
    TOKEN_WEIGHTS.typography * typography +
    TOKEN_WEIGHTS.shape * shape +
    TOKEN_WEIGHTS.ornament * ornament +
    TOKEN_WEIGHTS.extras * extras;
  // Round away floating point noise so 0.4 really means 0.4.
  total = Math.round(total * 10000) / 10000;
  return { total, passes: total >= MIN_DIFFERENCE, layout, color, typography, shape, ornament, extras };
}

// Check a candidate against every existing skin (sold and free beta).
// Returns the closest match so the engine knows what to re-pick.
export function checkUniqueness(
  candidate: ThemeSpec,
  existing: { id: string; spec: ThemeSpec }[],
): { passes: boolean; closest?: { id: string; report: DifferenceReport } } {
  let closest: { id: string; report: DifferenceReport } | undefined;
  for (const e of existing) {
    const report = compareSpecs(candidate, e.spec);
    if (!closest || report.total < closest.report.total) closest = { id: e.id, report };
  }
  return { passes: !closest || closest.report.passes, closest };
}
