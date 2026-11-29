// Theme spec: the platform-neutral description of one skin.
// This is the core asset (CLAUDE.md section 13). The Jcink renderer reads it now.
// The MyBB renderer and the Project Two forum platform read it later.
// Tokens hold the look. Parts hold the layout. They are stored separately so the
// edit rules in CLAUDE.md section 8 can tell a free look change from a paid layout change.

import { z } from "zod";

export const SPEC_VERSION = 1;

// The major sections of a skin. Each one carries its own share of the
// layout weight in the uniqueness score (CLAUDE.md section 13).
export const LAYOUT_SECTIONS = [
  "header",
  "navigation",
  "index",
  "postRow",
  "profile",
  "topicList",
  "memberList",
  "boardStats",
] as const;
export type LayoutSection = (typeof LAYOUT_SECTIONS)[number];

const hexColor = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Colors must be 6-digit hex, like #1a2b3c");

// Color roles every theme must define. Contrast checks pair these up.
export const colorRolesSchema = z.object({
  background: hexColor,
  surface: hexColor,
  surfaceAlt: hexColor,
  text: hexColor,
  textMuted: hexColor,
  accent: hexColor,
  onAccent: hexColor,
  link: hexColor,
  border: hexColor,
});
export type ColorRoles = z.infer<typeof colorRolesSchema>;

export const themesSchema = z
  .object({
    light: colorRolesSchema.optional(),
    dark: colorRolesSchema.optional(),
    defaultTheme: z.enum(["light", "dark"]),
  })
  .refine((t) => t[t.defaultTheme] !== undefined, {
    message: "The default theme must be defined",
  });
export type Themes = z.infer<typeof themesSchema>;

export const typographySchema = z.object({
  headingFont: z.string().min(1),
  bodyFont: z.string().min(1),
  // Root size in px. The 12px floor is checked against the smallest step, not this.
  baseSizePx: z.number().min(12).max(24),
  // Ratio between type steps, for example 1.2 for a minor third.
  scaleRatio: z.number().min(1.05).max(1.6),
});
export type Typography = z.infer<typeof typographySchema>;

export const shapeSchema = z.object({
  radiusPx: z.number().min(0).max(32),
  borderWidthPx: z.number().min(0).max(4),
  shadow: z.enum(["none", "soft", "strong"]),
  density: z.enum(["compact", "cozy", "spacious"]),
});
export type Shape = z.infer<typeof shapeSchema>;

export const ornamentSchema = z.object({
  // A motif family from the shape grammar. The AI picks parameters, it never draws.
  family: z.string().min(1),
  // 0 is none, 1 is heavy.
  amount: z.number().min(0).max(1),
  seed: z.number().int().nonnegative(),
});
export type Ornament = z.infer<typeof ornamentSchema>;

export const extrasSchema = z.object({
  fontSizeToggle: z.boolean(),
  groupTheming: z.enum(["none", "names", "full"]),
  prefixStyle: z.string().min(1),
  statSystem: z.boolean(),
});
export type Extras = z.infer<typeof extrasSchema>;

export const tokensSchema = z.object({
  themes: themesSchema,
  typography: typographySchema,
  shape: shapeSchema,
  ornament: ornamentSchema,
  extras: extrasSchema,
  // Member group id (as set in the buyer's ACP) to a hex color.
  groupColors: z.record(z.string(), hexColor),
  // Topic prefixes the buyer named. Labels are the buyer's text, never AI text.
  prefixes: z.array(z.object({ label: z.string().min(1), color: hexColor })),
});
export type Tokens = z.infer<typeof tokensSchema>;

const modifierValue = z.union([z.string(), z.number(), z.boolean()]);

export const partPickSchema = z.object({
  // Id of a part in the component library, for example "postRow.portrait-left".
  part: z.string().min(1),
  modifiers: z.record(z.string(), modifierValue),
});
export type PartPick = z.infer<typeof partPickSchema>;

export const partsSchema = z.object(
  Object.fromEntries(LAYOUT_SECTIONS.map((s) => [s, partPickSchema])) as Record<
    LayoutSection,
    typeof partPickSchema
  >,
);
export type Parts = z.infer<typeof partsSchema>;

export const themeSpecSchema = z.object({
  specVersion: z.literal(SPEC_VERSION),
  skinName: z.string().min(1),
  // Premium boards have no Jcink ads and may enable a Mature prefix (CLAUDE.md section 10).
  boardPremium: z.boolean(),
  tokens: tokensSchema,
  parts: partsSchema,
});
export type ThemeSpec = z.infer<typeof themeSpecSchema>;

export function parseThemeSpec(input: unknown): ThemeSpec {
  return themeSpecSchema.parse(input);
}
