// Theme spec: the platform-neutral description of one skin.
// This is the core asset (CLAUDE.md section 13). The Jcink renderer reads it now.
// The MyBB renderer and the Project Two forum platform read it later.
// Tokens hold the look. Parts hold the layout. They are stored separately so the
// edit rules in CLAUDE.md section 8 can tell a free look change from a paid layout change.

import { BOX_ID, BOX_MAX, CONTAINERS, MIN_HEIGHT_MAX, REGIONS, SIDE_MAX, SIDE_MIN, WIDTH_MAX, WIDTH_MIN, type Region } from "./page";
import { z } from "zod";
import { checkShape, SHAPE_MAX_POINTS, SHAPE_MIN_POINTS, type Shape as DrawnShape } from "../shapes/shape";
import { CANVAS_KEY } from "./canvas";
import { CARD_COLS, cardParts, columnWidths } from "./card";

export const SPEC_VERSION = 5;

import { TILT_MAX, COPYRIGHT_SIZES, STAMP_FAMILIES, STAMP_SEED_MAX, EXTRA_THEMES_MAX, EXTRA_THEME_NAME_MAX, PAGE_WIDTHS, LAYER_MAX, PHONE_ORDER_MAX, AVATAR_FOCUS, AVATAR_FRAME_COLORS, AVATAR_FRAMES, AVATAR_SHAPES, AVATAR_SPOTS, BOX_KINDS, CORNER_MAX_PX, FONT_SPOTS, isToggleFace, isButtonEmoji, BUTTON_IDS, BUTTON_SHOWS, BUTTON_WORDS_MAX, TOGGLE_LOOKS, TOGGLE_SPOTS, LAYOUT_SECTIONS, SLOT_MAX, FIELD_NUMBER_MAX, isSafeHref, isSafeLabel, isSafeText, TEXT_MAX, GRADIENT_STOPS_MAX, ELEMENT_ADDRESS, ELEMENTS_MAX, ELEMENT_COLORS, ELEMENT_CASES, ELEMENT_ALIGNS, ELEMENT_BORDERS, ELEMENT_TEXT_SHADOWS, MENU_ICON_SHOWS, MENU_ICON_TILES, MENU_ICON_SIZE, ELEMENT_STROKE_MAX, ELEMENT_EDGES, ELEMENT_EDGE_SIDES, ELEMENT_EDGE_SIZE, ELEMENT_TEXTURES, ELEMENT_SIZE, ELEMENT_RATIOS, ELEMENT_WIDTH, ELEMENT_FOCUS, ELEMENT_PAD_MAX, ELEMENT_BORDER_MAX, ELEMENT_RADIUS_MAX, ELEMENT_SHADOWS_MAX, ELEMENT_LAYERS_MAX, ELEMENT_MARGIN_MAX, ELEMENT_BOX_MAX, ELEMENT_IMAGE_SIZES, ELEMENT_REPEATS, ELEMENT_EFFECTS, isSafeImageUrl, COVER_SPOTS, COVER_FILLS, FACT_STYLES, LINK_STYLES, GRID_COLS_MAX, GRID_ROWS_MAX, GRID_GAP_MAX, GRID_ROW_MIN_MAX, CELL_ALIGNS, CANVAS_COLS, CANVAS_ROWS_MAX, CANVAS_PIECES_MAX, type FactStyle, type LinkStyle, type FontSpot, type LayoutSection, type ButtonId as ButtonIdT } from "./sections";
export { FONT_SPOTS, LAYOUT_SECTIONS, type FontSpot, type LayoutSection } from "./sections";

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
  // Tint of the large page panel behind the content. Defaults to surface.
  // Foundation uses the background color here in light and the surface color in dark.
  panel: hexColor.optional(),
  // Tint of cards (forum rows, post bodies, info boxes). Defaults to surfaceAlt.
  // Foundation's dark theme uses a grey-blue here, separate from its accent.
  card: hexColor.optional(),
  // Divider lines and strong borders. Defaults to a blend of border and text.
  borderStrong: hexColor.optional(),
});
export type ColorRoles = z.infer<typeof colorRolesSchema>;

// An extra theme: the buyer's name for it, the theme it is built on, and its own colors.
export const extraThemeSchema = z.object({
  name: z.string().trim().min(1).max(EXTRA_THEME_NAME_MAX).refine(isSafeLabel, "Letters, numbers and simple punctuation only"),
  base: z.enum(["light", "dark"]),
  colors: colorRolesSchema,
});
export type ExtraTheme = z.infer<typeof extraThemeSchema>;

export const themesSchema = z
  .object({
    light: colorRolesSchema.optional(),
    dark: colorRolesSchema.optional(),
    defaultTheme: z.enum(["light", "dark"]),
    // Extra themes (part 11). The switch steps through light, dark, then these in order.
    extra: z.array(extraThemeSchema).max(EXTRA_THEMES_MAX).optional(),
  })
  .refine((t) => t[t.defaultTheme] !== undefined, {
    message: "The default theme must be defined",
  });
export type Themes = z.infer<typeof themesSchema>;

export const typographySchema = z.object({
  headingFont: z.string().min(1),
  bodyFont: z.string().min(1),
  // Small labels and buttons. Defaults to the body font when not set.
  labelFont: z.string().min(1).optional(),
  // A font of its own for a spot, like forum titles (FONT_SPOTS). Spots left out keep the
  // part's own font.
  spotFonts: z
    .record(z.string(), z.string().min(1))
    .refine((r) => Object.keys(r).every((k) => k in FONT_SPOTS), { message: "Unknown font spot" })
    .optional(),
  // Root size in px. The 12px floor is checked against the smallest step, not this.
  baseSizePx: z.number().min(12).max(24),
  // Ratio between type steps, for example 1.2 for a minor third.
  scaleRatio: z.number().min(1.05).max(1.6),
  // Jcink's copyright notice. Left out keeps Jcink's own size.
  copyrightSize: z.enum(COPYRIGHT_SIZES).optional(),
});
export type Typography = z.infer<typeof typographySchema>;

export const shapeSchema = z.object({
  radiusPx: z.number().min(0).max(32),
  borderWidthPx: z.number().min(0).max(4),
  shadow: z.enum(["none", "soft", "strong"]),
  density: z.enum(["compact", "cozy", "spacious"]),
  // Page width (library part 1, 2026-12-09): boxed (the default), wide or the full screen.
  pageWidth: z.enum(PAGE_WIDTHS).optional(),
  // Corners per kind of box (BOX_KINDS), in px. A corner left out keeps the part's own.
  corners: z
    .record(
      z.string(),
      z.object({
        topLeft: z.number().min(0).max(CORNER_MAX_PX).optional(),
        topRight: z.number().min(0).max(CORNER_MAX_PX).optional(),
        bottomRight: z.number().min(0).max(CORNER_MAX_PX).optional(),
        bottomLeft: z.number().min(0).max(CORNER_MAX_PX).optional(),
      }),
    )
    .refine((r) => Object.keys(r).every((k) => k in BOX_KINDS), { message: "Unknown kind of box" })
    .optional(),
});
export type Shape = z.infer<typeof shapeSchema>;

export const ornamentSchema = z.object({
  // A motif family from the shape grammar. The AI picks parameters, it never draws.
  family: z.string().min(1),
  // 0 is none, 1 is heavy. A quick preset for where ornaments show, used when "places" is not
  // set: under 0.4 dividers only, under 0.75 dividers and heading marks, from 0.75 card corners too.
  amount: z.number().min(0).max(1),
  // Where each ornament shows, picked by the buyer spot by spot (Tracey, 2026-12-04). A look
  // setting, free to change after purchase. Replaces the amount preset when set.
  places: z
    .object({
      header: z.boolean(), // divider under the board name in the header
      headings: z.boolean(), // dividers under section headings (categories, profile sections, lists, stats)
      posts: z.boolean(), // divider between posts in a topic
      marks: z.boolean(), // small mark before headings
      corners: z.array(z.enum(["forums", "posts", "profile", "topics", "members", "stats"])), // card corners, per kind of card
    })
    .optional(),
  // How detailed each motif is, 0 plain to 1 ornate. Defaults to 0.5.
  ornate: z.number().min(0).max(1).optional(),
  // Picks the variant within the family (which star, which leaf, fan or diamond).
  seed: z.number().int().nonnegative(),
});
export type Ornament = z.infer<typeof ornamentSchema>;

// Forum images (CLAUDE.md "Images in a skin"). A look setting, free to change after purchase.
// style "auto" uses the index part's own default (rows: thumbnail, cards: banner, grid: tile).
// A two-color gradient behind the page. angle: 0 runs bottom to top, 90 left to right.
// radial spreads from the center out.
// A gradient (Tracey, 2026-12-06: our own editor). from and to are the first and last colors.
// stops, when set, holds every color with its place from 0 to 100 (2 to 5 colors) and wins over
// from and to. linear runs at angle. radial spreads from the center (x and y, 0 to 100).
// conic sweeps around the center, starting at angle.
export const gradientSchema = z.object({
  from: hexColor,
  to: hexColor,
  angle: z.number().int().min(0).max(360),
  shape: z.enum(["linear", "radial", "conic"]),
  stops: z
    .array(z.object({ color: hexColor, at: z.number().min(0).max(100) }))
    .min(2)
    .max(GRADIENT_STOPS_MAX)
    .optional(),
  x: z.number().min(0).max(100).optional(),
  y: z.number().min(0).max(100).optional(),
});
// A color or gradient laid over the background photo, per theme, so text reads on a busy
// photo. strength 0 to 1: how strongly it covers the photo.
export const overlaySchema = z.object({
  color: hexColor,
  strength: z.number().min(0).max(1),
  gradient: z.lazy(() => gradientSchema).optional(),
});
export type Overlay = z.infer<typeof overlaySchema>;

// Cover backs (Tracey, 2026-12-06): the large picture behind a framed portrait (post and
// profile covers) or behind the header, apart from the framed picture itself. blur: the
// portrait again, blurred (the parts' own look). field: a picture from each character's
// profile (custom field role "cover"), with the blurred portrait when it is blank. image: one
// picture for everyone. color, gradient, or group: the member's group color. blur is in px.
// The header takes image, color or gradient. A look setting, free to change after purchase.
// One element's look (Tracey, 2026-12-06: every element customizable). Everything is
// optional: what is left out keeps the layout's own look. A color is one of the skin's colors
// (so it follows the theme) or a color of its own per theme.
const keyList = <T extends Record<string, unknown>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
export const elementColorSchema = z.union([z.enum(keyList(ELEMENT_COLORS)), z.object({ light: hexColor, dark: hexColor })]);
// The full style set (free placement plan 5.7, spec version 4): borders per side, each corner,
// up to four shadows, a fill with up to three layers, spacing per side, size, outline, effects.
const pxRange = (min: number, max: number) => z.number().min(min).max(max);
export const elementBorderSchema = z.object({ width: pxRange(0, ELEMENT_BORDER_MAX), style: z.enum(keyList(ELEMENT_BORDERS)), color: elementColorSchema }).strict();
export const elementShadowSchema = z
  .object({
    angle: z.number().int().min(0).max(359), // where it falls: 0 right, 90 down
    distance: pxRange(0, 60),
    blur: pxRange(0, 80),
    spread: pxRange(-20, 40),
    color: elementColorSchema,
    strength: z.number().min(0).max(1),
    inset: z.literal(true).optional(),
  })
  .strict();
export const fillLayerSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("gradient"), gradient: z.lazy(() => gradientSchema) }).strict(),
  z
    .object({
      kind: z.literal("image"),
      url: z.string().refine(isSafeImageUrl, { message: "An image address must start with https:// and hold no quotes or spaces" }),
      size: z.union([z.enum(keyList(ELEMENT_IMAGE_SIZES)), z.object({ pct: z.number().int().min(10).max(400) }).strict()]),
      x: z.number().min(0).max(100),
      y: z.number().min(0).max(100),
      repeat: z.enum(keyList(ELEMENT_REPEATS)),
      fixed: z.literal(true).optional(),
      strength: z.number().min(0).max(1).optional(),
    })
    .strict(),
]);
const corner = pxRange(0, ELEMENT_RADIUS_MAX);
const pad = pxRange(0, ELEMENT_PAD_MAX);
const mar = pxRange(0, ELEMENT_MARGIN_MAX);
const effectsSchema = z.object(Object.fromEntries(Object.entries(ELEMENT_EFFECTS).map(([k, e]) => [k, z.number().min(e.min).max(e.max).optional()])) as Record<keyof typeof ELEMENT_EFFECTS, z.ZodOptional<z.ZodNumber>>).strict();
export const elementStyleSchema = z.object({
  hide: z.boolean().optional(),
  color: elementColorSchema.optional(),
  font: z.string().regex(/^[\w -]{1,60}$/).optional(),
  size: z.number().min(ELEMENT_SIZE[0]).max(ELEMENT_SIZE[1]).optional(), // the font size
  weight: z.number().int().min(100).max(900).multipleOf(100).optional(),
  italic: z.boolean().optional(),
  // Words toolbar U (Tracey, 2026-12-07). false takes away an underline the layout has.
  underline: z.boolean().optional(),
  case: z.enum(keyList(ELEMENT_CASES)).optional(),
  spacing: z.number().min(-2).max(20).optional(),
  lineHeight: z.number().min(0.8).max(3).optional(),
  align: z.enum(keyList(ELEMENT_ALIGNS)).optional(),
  fill: z.object({ color: elementColorSchema.optional(), layers: z.array(fillLayerSchema).min(1).max(ELEMENT_LAYERS_MAX).optional() }).strict().optional(),
  borders: z.object({ all: elementBorderSchema.optional(), top: elementBorderSchema.optional(), right: elementBorderSchema.optional(), bottom: elementBorderSchema.optional(), left: elementBorderSchema.optional() }).strict().optional(),
  corners: z.object({ all: corner.optional(), tl: corner.optional(), tr: corner.optional(), br: corner.optional(), bl: corner.optional() }).strict().optional(),
  shadows: z.array(elementShadowSchema).max(ELEMENT_SHADOWS_MAX).optional(),
  padding: z.object({ all: pad.optional(), t: pad.optional(), r: pad.optional(), b: pad.optional(), l: pad.optional() }).strict().optional(),
  margin: z.object({ t: mar.optional(), r: mar.optional(), b: mar.optional(), l: mar.optional() }).strict().optional(),
  box: z
    .object({
      w: z.union([z.literal("auto"), z.object({ px: z.number().int().min(ELEMENT_WIDTH[0]).max(ELEMENT_BOX_MAX) }).strict(), z.object({ pct: z.number().int().min(1).max(100) }).strict()]).optional(),
      h: z.union([z.literal("auto"), z.object({ px: z.number().int().min(1).max(ELEMENT_BOX_MAX) }).strict()]).optional(),
      minH: z.number().int().min(0).max(ELEMENT_BOX_MAX).optional(),
      maxW: z.number().int().min(ELEMENT_WIDTH[0]).max(ELEMENT_BOX_MAX).optional(),
    })
    .strict()
    .optional(),
  outline: z.object({ width: pxRange(0, 10), style: z.enum(keyList(ELEMENT_BORDERS)), color: elementColorSchema, offset: pxRange(-10, 20) }).strict().optional(),
  effects: effectsSchema.optional(),
  // Text effects: a gradient through the letters, an outline around them, a text shadow.
  textGradient: z.lazy(() => gradientSchema).optional(),
  stroke: z.object({ width: z.number().min(0.5).max(ELEMENT_STROKE_MAX), color: elementColorSchema }).optional(),
  textShadow: z.enum(keyList(ELEMENT_TEXT_SHADOWS)).optional(),
  // A shaped edge on the box (a mask), and a texture over its fill.
  edge: z.object({ shape: z.enum(keyList(ELEMENT_EDGES)), side: z.enum(keyList(ELEMENT_EDGE_SIDES)), size: z.number().int().min(ELEMENT_EDGE_SIZE[0]).max(ELEMENT_EDGE_SIZE[1]) }).optional(),
  // A custom shape the buyer draws (SH4): the box is masked to it. Wins over a shaped edge.
  shape: z.lazy(() => drawnShapeSchema).optional(),
  texture: z.object({ kind: z.enum(keyList(ELEMENT_TEXTURES)), strength: z.number().min(0.03).max(0.5) }).optional(),
  opacity: z.number().min(0.1).max(1).optional(),
  ratio: z.enum(keyList(ELEMENT_RATIOS)).optional(),
  focus: z.enum(keyList(ELEMENT_FOCUS)).optional(),
});
export type ElementStyle = z.infer<typeof elementStyleSchema>;
export const elementsSchema = z
  .record(z.string().regex(ELEMENT_ADDRESS), elementStyleSchema)
  .refine((r) => Object.keys(r).length <= ELEMENTS_MAX, { message: `At most ${ELEMENTS_MAX} styled elements` })
  // Only shape pieces (addresses sh-...) turn past a tilt (Tracey, 2026-12-10).
  .refine((r) => Object.entries(r).every(([a, st]) => a.startsWith("sh-") || Math.abs(st.effects?.rotate ?? 0) <= TILT_MAX), { message: `Only shapes turn past ${TILT_MAX} degrees` });

export const coverSchema = z.object({
  fill: z.enum(COVER_FILLS),
  image: z.string().regex(/^https:\/\/[^\s"'<>()]+$/).optional(),
  color: hexColor.optional(),
  gradient: z.lazy(() => gradientSchema).optional(),
  blur: z.number().min(0).max(40).optional(),
});
export type Cover = z.infer<typeof coverSchema>;
export type Gradient = z.infer<typeof gradientSchema>;

// The light and dark switch (Tracey, 2026-12-05): where it sits and what it shows. A look
// setting, free to change after purchase. "custom" shows the buyer's own emoji or short word,
// or an https image address, per theme (the face shown while that theme is on).
const toggleFace = z.string().trim().min(1).max(300).refine(isToggleFace, "An emoji or short word, or an https image address");
export const toggleSchema = z.object({
  spot: z.enum(TOGGLE_SPOTS),
  look: z.enum(TOGGLE_LOOKS),
  custom: z.object({ light: toggleFace.optional(), dark: toggleFace.optional() }).optional(),
});
export type Toggle = z.infer<typeof toggleSchema>;

// Jcink's buttons (Tracey, 2026-11-30): per button, words, an emoji or both. A look setting.
// Words left out use Jcink's own label. An emoji setting with no emoji falls back to words.
export const buttonSchema = z
  .object({
    show: z.enum(Object.keys(BUTTON_SHOWS) as [keyof typeof BUTTON_SHOWS, ...(keyof typeof BUTTON_SHOWS)[]]),
    words: z.string().trim().min(1).max(BUTTON_WORDS_MAX).refine((v) => !/[<>]/.test(v), "No < or > in button words").optional(),
    emoji: z.string().trim().refine(isButtonEmoji, "An emoji or a few characters, no spaces or markup").optional(),
  })
  .strict();
export type ButtonSetting = z.infer<typeof buttonSchema>;

export const forumImagesSchema = z.object({
  style: z.enum(["auto", "none", "thumbnail", "banner", "tile"]).default("auto"),
  // "auto" fits the style: banners wide, tiles landscape, thumbnails square.
  shape: z.enum(["auto", "wide", "landscape", "square"]).default("auto"),
  // What stays in view when the frame trims the image.
  focus: z.enum(["top", "center", "bottom"]).default("center"),
  // Where the image sits in each forum (Tracey, 2026-12-05). "auto" keeps the layout's own
  // spot. "center" sits under the forum name and description, above the counts. "alternate" puts it left, then
  // right, forum by forum. "behind" fills the forum box with the image, words on a dark band.
  // Phones show left, right and taking turns on top.
  place: z.enum(["auto", "top", "left", "right", "center", "bottom", "alternate", "behind"]).default("auto"),
});
export type ForumImages = z.infer<typeof forumImagesSchema>;

export const extrasSchema = z.object({
  fontSizeToggle: z.boolean(),
  groupTheming: z.enum(["none", "names", "full"]),
  prefixStyle: z.string().min(1),
  statSystem: z.boolean(),
});
export type Extras = z.infer<typeof extrasSchema>;

// Member pictures per spot (AVATAR_SPOTS). A look setting, free to change after purchase.
// Every field is optional: what the buyer leaves alone keeps the part's own look.
const keys = <T extends Record<string, string>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
export const avatarStyleSchema = z.object({
  shape: z.enum(keys(AVATAR_SHAPES)).optional(),
  frame: z.enum(keys(AVATAR_FRAMES)).optional(),
  frameColor: z.enum(keys(AVATAR_FRAME_COLORS)).optional(),
  // What stays in view when a shape trims the picture.
  focus: z.enum(keys(AVATAR_FOCUS)).optional(),
});
export type AvatarStyle = z.infer<typeof avatarStyleSchema>;

export const tokensSchema = z.object({
  themes: themesSchema,
  typography: typographySchema,
  shape: shapeSchema,
  ornament: ornamentSchema,
  forumImages: forumImagesSchema.default({ style: "auto", shape: "auto", focus: "center", place: "auto" }),
  avatars: z
    .record(z.string(), avatarStyleSchema)
    .refine((r) => Object.keys(r).every((k) => k in AVATAR_SPOTS), { message: "Unknown picture spot" })
    .optional(),
  extras: extrasSchema,
  // Member group id (as set in the buyer's ACP) to a color. One color for both themes,
  // or a color per theme when one color cannot read well on both backgrounds.
  groupColors: z.record(z.string(), z.union([hexColor, z.object({ light: hexColor, dark: hexColor })])),
  // Topic prefixes the buyer named. Labels are the buyer's text, never AI text.
  prefixes: z.array(z.object({ label: z.string().min(1), color: hexColor })),
  // How much the background image is dimmed in each theme. 1 means unchanged.
  // Dark themes usually dim a light photo so text stays readable.
  backgroundDim: z
    .object({
      light: z.object({ brightness: z.number().min(0.1).max(1.5), saturation: z.number().min(0).max(2) }),
      dark: z.object({ brightness: z.number().min(0.1).max(1.5), saturation: z.number().min(0).max(2) }),
    })
    .default({ light: { brightness: 1, saturation: 1 }, dark: { brightness: 0.25, saturation: 0.4 } }),
  // What sits behind the page (Tracey, 2026-12-05): the background photo (images.background),
  // a gradient made of two colors per theme, or plain background color. A look setting, free
  // to change after purchase. When it is not set: the photo if there is one, else plain.
  backdrop: z
    .object({
      kind: z.enum(["photo", "gradient", "plain"]),
      gradient: z
        .object({
          light: gradientSchema,
          dark: gradientSchema,
        })
        .optional(),
      overlay: z.object({ light: overlaySchema.optional(), dark: overlaySchema.optional() }).optional(),
    })
    .optional(),
  covers: z.partialRecord(z.enum(COVER_SPOTS), coverSchema).optional(),
  elements: elementsSchema.optional(),
  toggle: toggleSchema.optional(),
  menuIcons: z
    .object({
      show: z.enum(keyList(MENU_ICON_SHOWS)),
      tile: z.enum(keyList(MENU_ICON_TILES)),
      size: z.number().int().min(MENU_ICON_SIZE[0]).max(MENU_ICON_SIZE[1]).optional(),
    })
    .optional(),
  buttons: z.partialRecord(z.enum(BUTTON_IDS as [ButtonIdT, ...ButtonIdT[]]), buttonSchema).optional(),
  // How solid cards and panels are, per theme. Below 1 the background image shows through.
  // "card" tints with surfaceAlt, "panel" with surface.
  panelOpacity: z
    .object({
      light: z.object({ card: z.number().min(0).max(1), panel: z.number().min(0).max(1) }),
      dark: z.object({ card: z.number().min(0).max(1), panel: z.number().min(0).max(1) }),
    })
    .default({ light: { card: 0.85, panel: 0.8 }, dark: { card: 0.85, panel: 0.8 } }),
});
export type Tokens = z.infer<typeof tokensSchema>;

const modifierValue = z.union([z.string(), z.number(), z.boolean()]);

const customLabel = z.string().refine(isSafeLabel, "A label needs 1 to 40 characters, with no < or >");
export const slotEntrySchema = z.union([
  z.string().regex(/^\w+$/),
  z.object({ kind: z.literal("fact"), field: z.number().int().min(1).max(FIELD_NUMBER_MAX), label: customLabel, style: z.enum(Object.keys(FACT_STYLES) as [FactStyle, ...FactStyle[]]).optional() }).strict(),
  z.object({ kind: z.literal("link"), label: customLabel, href: z.string().refine(isSafeHref, "A link must start with https://, / or index.php"), style: z.enum(Object.keys(LINK_STYLES) as [LinkStyle, ...LinkStyle[]]).optional() }).strict(),
  z.object({ kind: z.literal("text"), text: z.string().refine(isSafeText, `Your words need 1 to ${TEXT_MAX} characters, with no < or >`) }).strict(),
]);

// Placement grid cells (see GridCell in sections.ts). A layout setting.
const cellAlign = z.enum(CELL_ALIGNS);
export const gridCellSchema = z
  .object({
    c: z.number().int().min(1).max(GRID_COLS_MAX),
    w: z.number().int().min(1).max(GRID_COLS_MAX),
    r: z.number().int().min(1).max(GRID_ROWS_MAX),
    h: z.number().int().min(1).max(GRID_ROWS_MAX),
    x: cellAlign.optional(),
    y: cellAlign.optional(),
  })
  .strict();

// One slot's arrangement (src/spec/arrangement.ts). Settings per piece: which facts show and
// their words. src/render/blocks.ts checks every piece against the part.
const stampSettingsSchema = z
  .object({
    family: z.enum(STAMP_FAMILIES).optional(),
    seed: z.number().int().min(0).max(STAMP_SEED_MAX).optional(),
    ornate: z.number().min(0).max(1).optional(),
    turn: z.number().int().min(1).max(3).optional(),
  })
  .strict();
// A drawn shape (SH2): checkShape holds the rules, so the editor and the schema agree.
const shapeXY = z.object({ x: z.number().int(), y: z.number().int() }).strict();
const drawnShapeSchema: z.ZodType<DrawnShape> = z
  .object({
    points: z.array(shapeXY.extend({ r: z.number().int().optional(), c: shapeXY.optional() }).strict()).min(SHAPE_MIN_POINTS).max(SHAPE_MAX_POINTS),
    line: z.object({ w: z.number().int(), color: z.string(), style: z.enum(["solid", "dashed", "dotted", "double"]).optional(), dash: z.number().int().optional(), opacity: z.number().int().optional() }).strict().optional(),
    rot: z.number().int().optional(),
  })
  .strict()
  .refine((v) => checkShape(v) === null, { message: "Bad shape" });
const pieceSettingsSchema = z
  .object({
    hide: z.array(z.string().regex(/^\w+$/)).max(20).optional(),
    labels: z.record(z.string().regex(/^\w+$/), customLabel).optional(),
    // Ornament stamps only (R12): their own family, design, detail and turn.
    stamp: stampSettingsSchema.optional(),
    shape: drawnShapeSchema.optional(),
  })
  .strict();
export const pieceSchema = z
  .object({
    // An own piece ("search"), a copy of one ("search~2", F4) or a buyer-made one ("c3").
    // Or a library element moved out of its place ("el:<address>", F5), with entry "el".
    id: z.string().regex(/^([a-z][a-z0-9-]{0,31}(~([2-9]|1[0-9]))?|c\d+|el:[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15})$/),
    entry: slotEntrySchema,
    // The block it prints with when its box's part has another or none for its kind (F4).
    block: z.string().regex(/^[\w-]{1,64}$/).optional(),
    settings: pieceSettingsSchema.optional(),
    cell: gridCellSchema.optional(),
    // Higher draws on top where pieces overlap in a grid (free placement F3).
    layer: z.number().int().min(-LAYER_MAX).max(LAYER_MAX).optional(),
    // Prints nothing and stays in the box (replaces version 2's Waiting list).
    hidden: z.literal(true).optional(),
    // Phones only (F9): hidden there, or shown at another place in the box's stack.
    phone: z.object({ hide: z.literal(true).optional(), order: z.number().int().min(0).max(PHONE_ORDER_MAX).optional() }).strict().optional(),
  })
  .strict();
export const gridBoxSchema = z
  .object({
    cols: z.number().int().min(1).max(GRID_COLS_MAX),
    rows: z.number().int().min(1).max(GRID_ROWS_MAX).optional(),
    gapX: z.number().int().min(0).max(GRID_GAP_MAX),
    gapY: z.number().int().min(0).max(GRID_GAP_MAX),
    rowMin: z.number().int().min(0).max(GRID_ROW_MIN_MAX),
    fine: z.literal(true).optional(),
  })
  .strict();
export const boxArrangementSchema = z
  .object({
    pieces: z.array(pieceSchema).max(SLOT_MAX),
    grid: gridBoxSchema.optional(),
    // The buyer chose Line up: drops insert in a line (free placement F3).
    lined: z.literal(true).optional(),
  })
  .strict();
export const slotArrangementSchema = boxArrangementSchema;

// A canvas (spec version 5, src/spec/canvas.ts): every piece with its own frame, 0-based, in
// CANVAS_COLS columns and 8 px rows. A layout setting.
const canvasFrameSchema = z
  .object({
    x: z.number().int().min(0).max(CANVAS_COLS - 1),
    y: z.number().int().min(0).max(CANVAS_ROWS_MAX - 1),
    w: z.number().int().min(1).max(CANVAS_COLS),
    h: z.number().int().min(1).max(CANVAS_ROWS_MAX),
  })
  .strict()
  .refine((f) => f.x + f.w <= CANVAS_COLS && f.y + f.h <= CANVAS_ROWS_MAX, "A piece must stay on its canvas");
export const canvasPieceSchema = z
  .object({
    id: pieceSchema.shape.id,
    entry: slotEntrySchema,
    block: z.string().regex(/^[\w-]{1,64}$/).optional(),
    settings: pieceSettingsSchema.optional(),
    frame: canvasFrameSchema,
    ratio: z.number().min(0.1).max(10).optional(),
    layer: z.number().int().min(-LAYER_MAX).max(LAYER_MAX).optional(),
    hidden: z.literal(true).optional(),
    phone: pieceSchema.shape.phone,
    who: z.enum(["member", "guest"]).optional(),
  })
  .strict();
export const canvasSchema = z
  .object({
    pieces: z.array(canvasPieceSchema).max(CANVAS_PIECES_MAX),
    height: z.number().int().min(1).max(CANVAS_ROWS_MAX).optional(),
    // A sidebar's 12 (L1b), or a card's body column's share of 48 (L2).
    cols: z.number().int().min(1).max(CANVAS_COLS).optional(),
  })
  .strict()
  .refine((c) => new Set(c.pieces.map((p) => p.id)).size === c.pieces.length, "Two pieces on a canvas share an id")
  .refine((c) => c.pieces.every((p) => p.frame.x + p.frame.w <= (c.cols ?? CANVAS_COLS)), "A piece must stay on its canvas");

export const partPickSchema = z
  .object({
    // Id of a part in the component library, for example "postRow.portrait-left".
    part: z.string().min(1),
    modifiers: z.record(z.string(), modifierValue),
  })
  .strict();

// Every arrangement the buyer changed, by box (src/spec/arrangement.ts). A part's slot is
// "slot:<part id>/<slot>". A box left out keeps the part's own arrangement. A layout setting.
// Page regions and container sizes (F6, src/spec/page.ts). Left out: the plan the parts imply.
const containerIdSchema = z.union([z.enum(CONTAINERS), z.string().regex(BOX_ID)]) as z.ZodType<import("./page").ContainerId>;
const containerSizeSchema = z
  .object({
    width: z.union([z.literal("full"), z.object({ px: z.number().int().min(WIDTH_MIN).max(WIDTH_MAX) }).strict()]).optional(),
    align: z.enum(["start", "center", "end"]).optional(),
    minHeight: z.number().int().min(0).max(MIN_HEIGHT_MAX).optional(),
  })
  .strict();
export const pagePlanSchema = z
  .object({
    regions: z.object(Object.fromEntries(REGIONS.map((r) => [r, z.array(containerIdSchema).max(CONTAINERS.length + BOX_MAX)])) as Record<Region, z.ZodArray<typeof containerIdSchema>>).strict(),
    sideWidth: z.object({ left: z.number().int().min(SIDE_MIN).max(SIDE_MAX).optional(), right: z.number().int().min(SIDE_MIN).max(SIDE_MAX).optional() }).strict().optional(),
    sizes: z.record(z.union([z.enum(CONTAINERS), z.string().regex(BOX_ID)]), containerSizeSchema).optional() as z.ZodOptional<z.ZodType<Partial<Record<import("./page").ContainerId, z.infer<typeof containerSizeSchema>>>>>,
  })
  .strict();

export const layoutSchema = z
  .object({
    boxes: z.record(z.string().regex(/^(slot:[a-zA-Z]+\.[\w-]+\/[\w-]+|el:[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15})$/), boxArrangementSchema),
    page: pagePlanSchema.optional(),
    canvases: z.record(z.string().regex(CANVAS_KEY), canvasSchema).optional(),
  })
  .strict()
  // A card's body columns fill its width (L2): their columns add up to the card's.
  .refine((l) => cardParts(l.canvases).every((part) => { const w = columnWidths(l.canvases, part); return !w.length || w.reduce((a, b) => a + b, 0) === CARD_COLS; }), "A card's columns must fill its width");
export type PartPick = z.infer<typeof partPickSchema>;

export const partsSchema = z.object(
  Object.fromEntries(LAYOUT_SECTIONS.map((s) => [s, partPickSchema])) as Record<
    LayoutSection,
    typeof partPickSchema
  >,
);
export type Parts = z.infer<typeof partsSchema>;

// Text the buyer types. Never AI-written (CLAUDE.md section 5).
export const boardSchema = z.object({
  name: z.string().min(1).max(80),
  tagline: z.string().max(160).default(""),
});
export type Board = z.infer<typeof boardSchema>;

const imageUrl = z
  .string()
  .regex(/^https:\/\/[^\s"'<>()]+$/, "Images must be https URLs with no spaces, quotes or brackets");

// Images the buyer uploads (usually to their Jcink File Manager).
export const imagesSchema = z.object({
  background: imageUrl.optional(),
  header: imageUrl.optional(),
});

// Custom profile field roles mapped to the field numbers in the buyer's ACP.
// A role with no number is left out of the skin. The buyer confirms every mapping.
export const fieldsSchema = z.record(z.string(), z.number().int().positive());

export const themeSpecSchema = z.object({
  specVersion: z.literal(SPEC_VERSION),
  // The library migrations already applied (library/migrations.json, src/spec/migrate.ts).
  libraryVersion: z.number().int().min(2),
  skinName: z.string().min(1),
  board: boardSchema,
  images: imagesSchema.default({}),
  fields: fieldsSchema.default({}),
  // Premium boards have no Jcink ads and may enable a Mature prefix (CLAUDE.md section 10).
  boardPremium: z.boolean(),
  tokens: tokensSchema,
  parts: partsSchema,
  layout: layoutSchema.optional(),
});
export type ThemeSpec = z.infer<typeof themeSpecSchema>;

export function parseThemeSpec(input: unknown): ThemeSpec {
  return themeSpecSchema.parse(input);
}

