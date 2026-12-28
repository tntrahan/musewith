// The template maker (docs/template-maker-plan.md, TM2): a template the buyer builds from boxes
// and pieces on a grid, and the code it prints. Browser safe: no Node imports, no zod.
//
// A template is one flat list of items on a 24 column grid, like a Skin Builder canvas. Boxes are
// items drawn under the rest. A piece belongs to the smallest box whose frame holds its frame,
// and prints inside it, so pieces ride on their box. A box marked as a list repeats: the buyer
// designs one entry, then types each entry's words in a table (TM4).
//
// No AI writes or changes anything here (CLAUDE.md section 5). Every word, address and color is
// the buyer's, checked by checkTemplate and escaped when printed.

import { checkShape, SHAPE_STARTS, shapeBoxMask, shapeLineCss, type Shape } from "../shapes/shape";

export const MAKER_VERSION = 2;
// Starter layouts and piece sizes are written in 24 design columns. Frames store 48 fine
// columns, two per design column, so a piece can sit on half a column and Center lands exactly.
export const DESIGN_COLS = 24;
const FINE = 2;
export const MAKER_COLS = DESIGN_COLS * FINE;
export const MAKER_ROWS_MAX = 800;
export const MAKER_ITEMS_MAX = 120;
export const MAKER_ENTRIES_MAX = 200;
export const MAKER_WORDS_MAX = 4000;
export const MAKER_NAME_MAX = 40;
export const MAKER_WIDTH = { post: 600, page: 1000 } as const;
export const MAKER_TURN_MAX = 180;
export const MAKER_LAYER_MAX = 10;
export const MEMBER_FIELD_MAX = 9999;
export const MAKER_ROW = 8; // one grid row, in px (rows grow with their words)
// One column in px: the template's width less its 16 px padding each side, over the columns.
export const colPx = (kind: keyof typeof MAKER_WIDTH): number => (MAKER_WIDTH[kind] - 32) / MAKER_COLS;
export const MAKER_PHONE = 640; // under this width, pieces stack in reading order

export const ROLES = { bg: "Background", panel: "Boxes", text: "Text", muted: "Quiet text", accent: "Accent", line: "Lines" } as const;
export type Role = keyof typeof ROLES;
export const ROLE_KEYS = Object.keys(ROLES) as Role[];
// Border line types the buyer can pick.
export const BORDER_STYLES = ["solid", "dashed", "dotted", "double", "groove", "ridge", "inset", "outset"] as const;
export type BorderStyle = (typeof BORDER_STYLES)[number];
// A border color is a theme color, or any #rrggbb color.
export type BorderColor = Role | `#${string}`;
export const BORDER_WIDTH_MAX = 50;
// Each side of a border can take its own color, width and line type (Tracey, 2026-12-23).
// Anything left out follows the shared border.
export const BORDER_SIDES = ["top", "right", "bottom", "left"] as const;
export type BorderSideName = (typeof BORDER_SIDES)[number];
export interface BorderSide {
  line?: BorderColor | "none";
  lineW?: number; // px, 0 to BORDER_WIDTH_MAX
  lineStyle?: BorderStyle;
}
export type BorderSides = Partial<Record<BorderSideName, BorderSide>>;

// The main background: the box around the whole template (Tracey, 2026-12-23). Width falls
// back to the template width for its kind, padding to 16 px and height to fitting the pieces.
export const MAIN_WIDTH = [200, 1600] as const;
export const MAIN_HEIGHT = [0, 4000] as const;
export const MAIN_PAD = [0, 120] as const;
export const MAIN_RADIUS = [0, 200] as const;
export interface MainBox {
  w?: number; // width px
  h?: number; // minimum height px, 0 fits the pieces
  pad?: number; // padding px
  radius?: number; // corners px
  fill?: Role | "none"; // missing means Background, none is see-through
  gradTo?: Role; // with fill: a gradient from fill to this color
  gradAngle?: number; // degrees, 0 to 360
  picture?: string; // background picture, covers the fill
  line?: BorderColor | "none";
  lineW?: number; // px, 0 to BORDER_WIDTH_MAX
  lineStyle?: BorderStyle;
  sides?: BorderSides;
}
export interface Look {
  colors: Record<Role, string>;
  head: string; // a font from library/fonts.json
  body: string;
  size: number; // body text px, 13 to 18
  radius: number; // box corners px, 0 to 40
  main?: MainBox; // the main background's size and borders
}
export interface Frame {
  x: number;
  y: number;
  w: number;
  h: number;
}
// A framed picture's see-through opening, in whole % of the frame image's width and height.
export interface FrameOpening {
  x: number;
  y: number;
  w: number;
  h: number;
}
// Used until the buyer finds or sets the opening by hand.
export const FRAMER_OPENING: FrameOpening = { x: 10, y: 10, w: 80, h: 80 };
export interface PieceStyle {
  size?: number;
  bold?: boolean;
  italic?: boolean;
  upper?: boolean;
  align?: "left" | "center" | "right";
  color?: Role;
  // "head" and "body" follow the Look card. Any other name is one of the fonts in
  // library/fonts.json (Tracey, 2026-12-24: a piece can pick any font).
  font?: string;
  // Per-piece fill and spacing, so one piece can stand out on its own.
  bg?: Role | "none"; // fill behind this piece's words
  gradTo?: Role; // with bg: a gradient from bg to this color
  gradAngle?: number; // degrees, 0 to 360
  radius?: number; // corners of the piece's fill, 0 to 200 px
  pad?: number; // padding around the piece's words, 0 to 48 px. On a button: up and down
  padX?: number; // a button's padding left and right, 0 to 48 px (16 when missing)
  lineH?: number; // line height percent, 100 to 240 (160 is the base)
  track?: number; // letter spacing, -1 to 10 px
  full?: boolean; // a button fills the width of its frame; its words line up with align
  border?: BorderColor | "none"; // border around any non-box piece
  borderW?: number; // border width px, 0 to BORDER_WIDTH_MAX
  borderStyle?: BorderStyle; // line type, solid when missing
  sides?: BorderSides; // borders on each side, over the shared border
  shadow?: boolean; // drop shadow under any non-box piece
  labelColor?: Role; // Facts: the color of each label before its colon
  barTrack?: Role; // Stat bars: the track behind each bar
  barFill?: Role; // Stat bars: the colored part of each bar
  hoverBg?: Role | "none"; // button fill on hover and keyboard focus
  hoverColor?: Role; // button words on hover and keyboard focus
}
export interface BoxStyle {
  fill?: Role | "none";
  line?: BorderColor | "none";
  lineW?: number;
  lineStyle?: BorderStyle;
  sides?: BorderSides; // borders on each side, over the shared border
  radius?: number;
  shadow?: boolean;
  picture?: string;
  shape?: Shape;
  gradTo?: Role; // with fill: a gradient from fill to this color
  gradAngle?: number; // degrees, 0 to 360
}
export interface Item {
  id: string;
  kind: string;
  frame: Frame;
  text?: string;
  src?: string;
  href?: string;
  // A framed picture (Tracey, 2026-12-24): a frame image with a see-through opening laid over
  // the picture. The buyer's image host supplies both addresses. opening is the see-through
  // part of the frame image, in whole % of its width and height. fit covers the opening
  // (the default) or shows the whole picture inside it.
  frameSrc?: string;
  opening?: FrameOpening;
  fit?: "cover" | "contain";
  // A Profile or Message button outside a list: the member's number on the board (Admin CP,
  // Members). In a list, each entry carries its own under "mid".
  member?: string;
  // A picture inside a list that shows the listed member's own avatar from Jcink's Member List
  // Row HTML template (Tracey, 2026-12-27). The printed code puts Jcink's avatar_url macro
  // in the picture source, while the maker and its preview keep each entry's sample picture.
  memberPic?: boolean;
  // A page's one list box prints as Jcink's member list unless the buyer turns that off for a
  // list that is not about members (factions, places). Off prints every typed entry.
  typedList?: boolean;
  // Ticked in the maker when a content piece in Jcink's Member List Row template pulls its
  // content from a custom profile field (Tracey, 2026-12-27). A words piece or button uses
  // memberField. A line piece (Facts, Numbered rules or Bullet list) uses one field per line in
  // memberLineFields. The printed row puts <!-- |field_N| --> in the piece's place, while the
  // maker and previews keep sample words.
  memberFieldOn?: boolean;
  memberField?: number;
  memberLineFields?: number[];
  // A sort menu's direction: A to Z (the default) or Z to A.
  sortDir?: "asc" | "desc";
  // A sort menu's option words by piece kind. Empty or missing keeps the piece name.
  sortNames?: Record<string, string>;
  st?: PieceStyle;
  box?: BoxStyle;
  shape?: Shape; // a drawn shape piece
  turn?: number; // degrees, -180 to 180: the whole piece turns, its shape kept (Tracey, 2026-12-10)
  layer?: number; // -10 to 10: higher draws on top of pieces it overlaps
  // A list box (TM4): how many side by side, and each entry's words by piece id. A picture's
  // address is "<id>.src", a link's "<id>.href", and the member's number for Profile and
  // Message buttons "mid" (one per entry, shared by both buttons).
  repeat?: { cols: number; entries: Record<string, string>[] };
}
export interface TemplateSpec {
  v: typeof MAKER_VERSION;
  kind: "post" | "page";
  name: string;
  look: Look;
  items: Item[];
  // The "made with MuseWith" credit is on unless this is true. Taking it off costs $1 more
  // (Tracey, 2026-12-28).
  noCredit?: boolean;
}

// What a piece holds: words, words on lines, a picture, a link, or nothing.
// member: a Profile or Message button, its words plus a member number that builds the link.
type Holds = "words" | "lines" | "picture" | "link" | "member" | "none";
export interface PieceKind {
  label: string;
  groups: string[];
  holds: Holds;
  text?: string;
  w: number;
  h: number;
  st?: PieceStyle;
}
// The drawer: every piece by template type. Every piece drops anywhere (Tracey, 2026-12-10).
// Each piece sits in one group, so the drawer lists it once. Shared pieces live in Basics,
// and the other groups hold pieces that belong to that kind of template.
export const DRAWER_GROUPS = ["Basics", "Posts", "Lists and face claims", "Guidebooks and rules"] as const;
export const PIECES: Record<string, PieceKind> = {
  box: { label: "Box", groups: ["Basics"], holds: "none", w: 12, h: 20 },
  listbox: { label: "List box (repeats)", groups: ["Lists and face claims"], holds: "none", w: 24, h: 14 },
  heading: { label: "Heading", groups: ["Basics"], holds: "words", text: "Heading", w: 16, h: 6, st: { font: "head", size: 30 } },
  subheading: { label: "Subheading", groups: ["Basics"], holds: "words", text: "Subheading", w: 12, h: 4, st: { size: 13, upper: true, color: "muted" } },
  text: { label: "Text", groups: ["Basics"], holds: "words", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.", w: 24, h: 10 },
  label: { label: "Small label", groups: ["Basics"], holds: "words", text: "Label", w: 6, h: 3, st: { size: 12, upper: true, color: "muted" } },
  picture: { label: "Picture", groups: ["Basics"], holds: "picture", w: 8, h: 24 },
  // A picture with a frame image laid over it (Tracey, 2026-12-24). In a list, the frame
  // image is one address for the whole piece, and each entry's picture fills it.
  framer: { label: "Framed picture", groups: ["Basics"], holds: "picture", w: 8, h: 24 },
  divider: { label: "Divider line", groups: ["Basics"], holds: "none", w: 24, h: 2, st: { color: "line" } },
  shape: { label: "Your own shape", groups: ["Basics"], holds: "none", w: 6, h: 10, st: { color: "accent" } },
  // A picture cut to a shape the buyer draws (Tracey, 2026-12-12). A shape is a filled drawing,
  // a frame holds a picture.
  frame: { label: "Your own frame", groups: ["Basics"], holds: "picture", w: 8, h: 24 },
  button: { label: "Link button", groups: ["Basics"], holds: "link", text: "Link", w: 6, h: 5 },
  // Jcink's own addresses for a member's profile and a new message to them, as the test board
  // prints them (reference/captures): index.php?showuser=N and index.php?act=Msg&CODE=04&MID=N.
  profilebtn: { label: "Profile button", groups: ["Lists and face claims"], holds: "member", text: "Profile", w: 6, h: 5 },
  messagebtn: { label: "Message button", groups: ["Lists and face claims"], holds: "member", text: "Message", w: 6, h: 5 },
  quote: { label: "Quote", groups: ["Posts"], holds: "words", text: "A line worth quoting.", w: 20, h: 6, st: { italic: true, align: "center", font: "head", size: 20 } },
  posttext: { label: "Post text", groups: ["Posts"], holds: "words", text: "Your post goes here. Lorem ipsum dolor sit amet, consectetur adipiscing elit.", w: 24, h: 16 },
  chips: { label: "Chips", groups: ["Posts"], holds: "words", text: "Location, Time, With", w: 16, h: 4 },
  bars: { label: "Stat bars", groups: ["Posts"], holds: "lines", text: "Health: 80\nMood: 55\nEnergy: 30", w: 10, h: 12 },
  facts: { label: "Facts", groups: ["Posts"], holds: "lines", text: "Age: 27\nHome: Somewhere\nPlayed by: Writer", w: 12, h: 10 },
  name: { label: "Name", groups: ["Lists and face claims"], holds: "words", text: "Character Name", w: 12, h: 5, st: { font: "head", size: 22 } },
  faceclaim: { label: "Face claim", groups: ["Lists and face claims"], holds: "words", text: "Face Claim", w: 10, h: 3, st: { color: "muted" } },
  occupation: { label: "Occupation", groups: ["Lists and face claims"], holds: "words", text: "Occupation", w: 10, h: 3 },
  group: { label: "Group tag", groups: ["Lists and face claims"], holds: "words", text: "Group", w: 5, h: 4 },
  avatar: { label: "Small picture", groups: ["Lists and face claims"], holds: "picture", w: 4, h: 12 },
  search: { label: "Search box", groups: ["Lists and face claims"], holds: "none", w: 10, h: 5 },
  sort: { label: "Sort menu", groups: ["Lists and face claims"], holds: "none", w: 10, h: 5 },
  groupbuttons: { label: "Group buttons", groups: ["Lists and face claims"], holds: "none", w: 24, h: 5 },
  tabs: { label: "Tabs", groups: ["Lists and face claims"], holds: "none", w: 24, h: 5 },
  rules: { label: "Numbered rules", groups: ["Guidebooks and rules"], holds: "lines", text: "Be kind to every writer.\nAsk before you play someone else's character.\nKeep the board PG-13 outside marked forums.", w: 24, h: 14 },
  bullets: { label: "Bullet list", groups: ["Guidebooks and rules"], holds: "lines", text: "First point\nSecond point\nThird point", w: 24, h: 10 },
};
export const isBox = (i: Item) => i.kind === "box" || i.kind === "listbox";
// Pieces that can pull their content from a custom profile field in Jcink's Member List Row
// template. Link and member buttons take the field for their words. Line pieces take one
// field for each line. Picture sources and link addresses stay out because Jcink field macros
// are text, never attribute safe.
export const pieceTakesMemberField = (kind: string): boolean => {
  const k = PIECES[kind];
  return !!k && (k.holds === "words" || k.holds === "link" || k.holds === "member");
};
export const pieceTakesMemberLines = (kind: string): boolean => kind === "facts" || kind === "rules" || kind === "bullets";
// Pieces drawn as a button: the button look (Item.box) styles the link itself.
export const BUTTON_KINDS = new Set(["button", "profilebtn", "messagebtn"]);

export const FONT_SIZE = [10, 64] as const;
const HEX = /^#[0-9a-f]{6}$/i;

export function defaultLook(): Look {
  return { colors: { bg: "#f6f1e9", panel: "#ffffff", text: "#2b2622", muted: "#6b625a", accent: "#8a4b3c", line: "#d8cfc4" }, head: "Playfair Display", body: "Lora", size: 15, radius: 8 };
}
export function emptyTemplate(kind: "post" | "page", name = ""): TemplateSpec {
  return { v: MAKER_VERSION, kind, name, look: defaultLook(), items: [] };
}
// Old saves (v 1) sat on 24 columns. Move them to the 48 column grid, two fine columns per
// old column, so every old layout keeps its place. Other values stay as they are.
export function upgradeTemplate(raw: unknown): unknown {
  const s = raw as { v?: unknown; items?: unknown } & Record<string, unknown>;
  if (!s || typeof s !== "object" || s.v !== 1 || !Array.isArray(s.items)) return raw;
  const scale = (v: unknown) => (typeof v === "number" ? v * FINE : v);
  const items = s.items.map((it) => {
    const i = it as { frame?: Frame } & Record<string, unknown>;
    if (!i || typeof i !== "object" || !i.frame || typeof i.frame !== "object") return it;
    return { ...i, frame: { ...i.frame, x: scale(i.frame.x), w: scale(i.frame.w) } };
  });
  return { ...s, v: MAKER_VERSION, items };
}

// Safe words for addresses (the same rules as the Skin Builder's).
export const isSafeImage = (v: string) => v.length <= 500 && /^https:\/\/[^\s]+$/.test(v) && !/["'<>\\`()]/.test(v);
// A single / starts a board page. // starts another host (protocol-relative), which is not allowed.
export const isSafeLink = (v: string) => v.length <= 300 && /^(https:\/\/|\/(?!\/)|index\.php|\?|#)/.test(v) && !/["'<>\s\\`]/.test(v);
const isInt = (v: unknown, lo: number, hi: number): v is number => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const isRole = (v: unknown): v is Role => typeof v === "string" && (ROLE_KEYS as string[]).includes(v);
const roleOrNone = (v: unknown) => v === undefined || v === "none" || isRole(v);
export const isHexColor = (v: unknown): v is `#${string}` => typeof v === "string" && HEX.test(v);
const borderOrNone = (v: unknown) => v === undefined || v === "none" || isRole(v) || isHexColor(v);
const isBorderStyle = (v: unknown) => v === undefined || (typeof v === "string" && (BORDER_STYLES as readonly string[]).includes(v));
const isBorderWidth = (v: unknown) => isInt(v, 0, BORDER_WIDTH_MAX);
// Why per-side borders can't be used, or null.
function checkSides(sides: unknown): string | null {
  if (sides === undefined) return null;
  if (!sides || typeof sides !== "object" || Array.isArray(sides)) return "Borders on each side must be an object";
  for (const [side, raw] of Object.entries(sides as Record<string, unknown>)) {
    if (!(BORDER_SIDES as readonly string[]).includes(side)) return `Unknown border side "${side}"`;
    if (raw === undefined) continue;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return `The ${side} border must be an object`;
    const sd = raw as Record<string, unknown>;
    if (Object.keys(sd).some((k) => !["line", "lineW", "lineStyle"].includes(k))) return `The ${side} border has an unknown setting`;
    if (!borderOrNone(sd.line) || !isBorderStyle(sd.lineStyle) || (sd.lineW !== undefined && !isBorderWidth(sd.lineW))) return `Bad ${side} border`;
  }
  return null;
}

// Why a template can't be used, or null. fonts: the names the buyer may pick.
export function checkTemplate(t: unknown, fonts: Set<string>): string | null {
  const s = t as TemplateSpec;
  if (!s || typeof s !== "object" || s.v !== MAKER_VERSION) return "Not a template";
  if (s.kind !== "post" && s.kind !== "page") return "A template is a post or a page";
  if (typeof s.name !== "string" || s.name.length > MAKER_NAME_MAX || /[<>]/.test(s.name)) return `A name is up to ${MAKER_NAME_MAX} characters, with no < or >`;
  if (s.noCredit !== undefined && s.noCredit !== true) return "The credit setting is broken";
  const l = s.look;
  if (!l || !ROLE_KEYS.every((r) => typeof l.colors?.[r] === "string" && HEX.test(l.colors[r]))) return "Colors are #rrggbb";
  if (!fonts.has(l.head) || !fonts.has(l.body)) return "Pick fonts from the list";
  if (!isInt(l.size, 13, 18) || !isInt(l.radius, 0, 40)) return "Text size or corners out of range";
  if (l.main !== undefined) {
    const m = l.main as Record<string, unknown>;
    if (!m || typeof m !== "object" || Array.isArray(m)) return "Bad main background";
    if (Object.keys(m).some((k) => !["w", "h", "pad", "radius", "fill", "gradTo", "gradAngle", "picture", "line", "lineW", "lineStyle", "sides"].includes(k))) return "Bad main background";
    if (
      (m.w !== undefined && !isInt(m.w, MAIN_WIDTH[0], MAIN_WIDTH[1])) ||
      (m.h !== undefined && !isInt(m.h, MAIN_HEIGHT[0], MAIN_HEIGHT[1])) ||
      (m.pad !== undefined && !isInt(m.pad, MAIN_PAD[0], MAIN_PAD[1])) ||
      (m.radius !== undefined && !isInt(m.radius, MAIN_RADIUS[0], MAIN_RADIUS[1])) ||
      !roleOrNone(m.fill) ||
      (m.gradTo !== undefined && !isRole(m.gradTo)) ||
      (m.gradAngle !== undefined && !isInt(m.gradAngle, 0, 360)) ||
      (m.picture !== undefined && (typeof m.picture !== "string" || (m.picture !== "" && !isSafeImage(m.picture)))) ||
      !borderOrNone(m.line) ||
      !isBorderStyle(m.lineStyle) ||
      (m.lineW !== undefined && !isBorderWidth(m.lineW))
    )
      return "Bad main background";
    const badMain = checkSides(m.sides);
    if (badMain) return badMain;
  }
  if (!Array.isArray(s.items) || s.items.length > MAKER_ITEMS_MAX) return `A template holds up to ${MAKER_ITEMS_MAX} pieces`;
  const ids = new Set<string>();
  // Jcink's Member List Row template holds one card that repeats for each member, so only
  // one list can use member account pictures.
  const kindOf = new Map(s.items.map((i) => [i.id, i.kind]));
  const parentOf = parentsOf(s.items);
  const memberPicLists = new Set<string>();
  for (const i of s.items) {
    if (!i || typeof i.id !== "string" || !/^i\d{1,4}$/.test(i.id) || ids.has(i.id)) return "Bad piece id";
    ids.add(i.id);
    const k = PIECES[i.kind];
    if (!k) return `Unknown piece "${String(i.kind)}"`;
    const f = i.frame;
    if (!f || !isInt(f.x, 0, MAKER_COLS - FINE) || !isInt(f.w, FINE, MAKER_COLS) || f.w % FINE || f.x + f.w > MAKER_COLS || !isInt(f.y, 0, MAKER_ROWS_MAX) || !isInt(f.h, 1, MAKER_ROWS_MAX)) return "A piece sits off the grid";
    if (i.turn !== undefined && !isInt(i.turn, -MAKER_TURN_MAX, MAKER_TURN_MAX)) return `A piece turns ${-MAKER_TURN_MAX} to ${MAKER_TURN_MAX} degrees`;
    if (i.layer !== undefined && !isInt(i.layer, -MAKER_LAYER_MAX, MAKER_LAYER_MAX)) return `A layer is ${-MAKER_LAYER_MAX} to ${MAKER_LAYER_MAX}`;
    if (i.text !== undefined && (typeof i.text !== "string" || i.text.length > MAKER_WORDS_MAX)) return "Too many words in one piece";
    if (i.src !== undefined && (typeof i.src !== "string" || (i.src && !isSafeImage(i.src)))) return "A picture address must start with https://";
    if (i.frameSrc !== undefined && (i.kind !== "framer" || typeof i.frameSrc !== "string" || (i.frameSrc && !isSafeImage(i.frameSrc)))) return "A frame image address must start with https://";
    if (i.opening !== undefined) {
      const o = i.opening as unknown as Record<string, unknown>;
      if (i.kind !== "framer" || !o || typeof o !== "object" || Array.isArray(o) || Object.keys(o).some((k) => !["x", "y", "w", "h"].includes(k))) return "Bad frame opening";
      if (!isInt(o.x, 0, 99) || !isInt(o.y, 0, 99) || !isInt(o.w, 1, 100) || !isInt(o.h, 1, 100)) return "Bad frame opening";
      if ((o.x as number) + (o.w as number) > 100 || (o.y as number) + (o.h as number) > 100) return "Bad frame opening";
    }
    if (i.fit !== undefined && (i.kind !== "framer" || (i.fit !== "cover" && i.fit !== "contain"))) return "A framed picture fills or fits its opening";
    if (i.memberPic !== undefined && (typeof i.memberPic !== "boolean" || k.holds !== "picture")) return "Only a picture can show the member account picture";
    if (i.typedList !== undefined && (i.typedList !== true || i.kind !== "listbox")) return "Only a list box can be a typed list";
    if (i.memberFieldOn !== undefined && typeof i.memberFieldOn !== "boolean") return "Bad custom profile field setting";
    if (i.memberField !== undefined && (!pieceTakesMemberField(i.kind) || !isInt(i.memberField, 1, MEMBER_FIELD_MAX))) return `A custom profile field number is 1 to ${MEMBER_FIELD_MAX}`;
    if (
      i.memberLineFields !== undefined &&
      (!pieceTakesMemberLines(i.kind) || !Array.isArray(i.memberLineFields) || i.memberLineFields.length > 100 || i.memberLineFields.some((v) => !isInt(v, 0, MEMBER_FIELD_MAX)))
    )
      return `A custom profile field number is 1 to ${MEMBER_FIELD_MAX}`;
    if (i.href !== undefined && (typeof i.href !== "string" || (i.href && !isSafeLink(i.href)))) return "A link must start with https://, / or #";
    if (i.member !== undefined && (typeof i.member !== "string" || !MEMBER_NO.test(i.member))) return "A member number is digits only";
    if (i.sortDir !== undefined && (i.kind !== "sort" || (i.sortDir !== "asc" && i.sortDir !== "desc"))) return "A sort menu sorts A to Z or Z to A";
    if (i.sortNames !== undefined) {
      if (i.kind !== "sort" || !i.sortNames || typeof i.sortNames !== "object" || Array.isArray(i.sortNames)) return "Bad sort option words";
      for (const [key, val] of Object.entries(i.sortNames)) {
        // New saves key option words by piece id. Old saves used the piece kind, and stay readable.
        const holds = PIECES[key]?.holds;
        if (!/^i\d{1,4}$/.test(key) && holds !== "words" && holds !== "lines") return "Bad sort option words";
        if (typeof val !== "string" || val.length > 80) return "Bad sort option words";
      }
    }
    if (i.st) {
      const st = i.st;
      if (
        (st.size !== undefined && !isInt(st.size, FONT_SIZE[0], FONT_SIZE[1])) ||
        (st.color !== undefined && !isRole(st.color)) ||
        (st.align !== undefined && !["left", "center", "right"].includes(st.align)) ||
        (st.font !== undefined && (typeof st.font !== "string" || (st.font !== "head" && st.font !== "body" && !fonts.has(st.font)))) ||
        !roleOrNone(st.bg) ||
        (st.gradTo !== undefined && !isRole(st.gradTo)) ||
        (st.gradAngle !== undefined && !isInt(st.gradAngle, 0, 360)) ||
        (st.radius !== undefined && !isInt(st.radius, 0, 200)) ||
        (st.pad !== undefined && !isInt(st.pad, 0, 48)) ||
        (st.padX !== undefined && !isInt(st.padX, 0, 48)) ||
        (st.lineH !== undefined && !isInt(st.lineH, 100, 240)) ||
        (st.track !== undefined && !isInt(st.track, -1, 10)) ||
        (st.full !== undefined && typeof st.full !== "boolean") ||
        !borderOrNone(st.border) ||
        !isBorderStyle(st.borderStyle) ||
        (st.borderW !== undefined && !isBorderWidth(st.borderW)) ||
        (st.shadow !== undefined && typeof st.shadow !== "boolean") ||
        (st.labelColor !== undefined && !isRole(st.labelColor)) ||
        (st.barTrack !== undefined && !isRole(st.barTrack)) ||
        (st.barFill !== undefined && !isRole(st.barFill)) ||
        !roleOrNone(st.hoverBg) ||
        (st.hoverColor !== undefined && !isRole(st.hoverColor))
      )
        return "Bad words style";
      const badStSides = checkSides(st.sides);
      if (badStSides) return badStSides;
      if (st.gradTo !== undefined && (st.bg === undefined || st.bg === "none")) return "Pick a fill before a gradient";
    }
    if (i.box) {
      const b = i.box;
      if (
        !roleOrNone(b.fill) ||
        !borderOrNone(b.line) ||
        !isBorderStyle(b.lineStyle) ||
        (b.lineW !== undefined && !isBorderWidth(b.lineW)) ||
        (b.radius !== undefined && !isInt(b.radius, 0, 200)) ||
        (b.gradTo !== undefined && !isRole(b.gradTo)) ||
        (b.gradAngle !== undefined && !isInt(b.gradAngle, 0, 360)) ||
        (b.picture !== undefined && b.picture !== "" && !isSafeImage(b.picture))
      )
        return "Bad box style";
      const badSides = checkSides(b.sides);
      if (badSides) return badSides;
      if (b.shape && checkShape(b.shape, ROLE_KEYS)) return checkShape(b.shape, ROLE_KEYS);
    }
    if (i.shape && i.kind !== "shape" && k.holds !== "picture") return "Only shapes and pictures take a drawn shape";
    if (i.shape && checkShape(i.shape, ROLE_KEYS)) return checkShape(i.shape, ROLE_KEYS);
    if (i.memberPic) {
      const holder = parentOf.get(i.id);
      if (holder && kindOf.get(holder) === "listbox") memberPicLists.add(holder);
    }
    if (i.repeat) {
      if (i.kind !== "listbox") return "Only a list box repeats";
      if (!isInt(i.repeat.cols, 1, 4) || !Array.isArray(i.repeat.entries) || i.repeat.entries.length < 1 || i.repeat.entries.length > MAKER_ENTRIES_MAX) return `A list holds 1 to ${MAKER_ENTRIES_MAX} entries, 1 to 4 side by side`;
      for (const e of i.repeat.entries) {
        if (!e || typeof e !== "object") return "Bad list entry";
        for (const [key, v] of Object.entries(e)) {
          if (!/^(i\d{1,4}(\.(src|href))?|mid)$/.test(key) || typeof v !== "string" || v.length > MAKER_WORDS_MAX) return "Bad list entry";
          if (key === "mid" && !MEMBER_NO.test(v)) return "A member number is digits only";
          if (key.endsWith(".src") && v && !isSafeImage(v)) return "A picture address must start with https://";
          if (key.endsWith(".href") && v && !isSafeLink(v)) return "A link must start with https://, / or #";
        }
      }
    }
  }
  if (memberPicLists.size > 1) return "Only one list can use member account pictures, because Jcink's Member List Row template repeats one card";
  return null;
}

const overlaps = (a: Frame, b: Frame) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const before = (a: Item, b: Item) => a.frame.y < b.frame.y || (a.frame.y === b.frame.y && a.frame.x <= b.frame.x);
// The layer a piece paints at next to pieces outside its box. A box with its own layer moves
// its pieces together as one layer. A box without a layer does not stack them.
function stackKey(t: TemplateSpec, id: string, parents: Map<string, string>): number {
  const it = t.items.find((i) => i.id === id);
  if (!it) return 0;
  if (isBox(it)) return it.layer ?? 0;
  const holder = parents.get(id);
  const box = holder ? t.items.find((i) => i.id === holder) : undefined;
  if (box?.layer) return box.layer;
  return 1 + (it.layer ?? 0);
}
// True when another piece that overlaps this one draws above it in the printed code. The edit
// view no longer lifts the picked piece, so the maker uses this to mark a piece as under
// another. Pieces in one box compare their own layers. Reading order breaks a tie.
export function underAnother(t: TemplateSpec, id: string): boolean {
  const it = t.items.find((i) => i.id === id);
  if (!it || isBox(it)) return false;
  const parents = parentsOf(t.items);
  const home = parents.get(id) ?? null;
  for (const o of t.items) {
    if (o.id === id || isBox(o) || !overlaps(it.frame, o.frame)) continue;
    const otherHome = parents.get(o.id) ?? null;
    const sameBox = home !== null && otherHome === home;
    const az = sameBox ? 1 + (it.layer ?? 0) : stackKey(t, id, parents);
    const bz = sameBox ? 1 + (o.layer ?? 0) : stackKey(t, o.id, parents);
    if (bz > az) return true;
    if (bz === az && before(it, o)) return true;
  }
  return false;
}
// The shape or frame piece a picture let go over would fill: the one it covers most, when it
// covers at least a quarter of it, within one box. Not the picture's middle: a picture taller
// than a small shape near the top of the page is held on the page, so its middle lands below
// the shape (Tracey, 2026-12-12).
export function pictureTarget(t: TemplateSpec, id: string): Item | null {
  const pic = t.items.find((i) => i.id === id);
  if (!pic || PIECES[pic.kind]?.holds !== "picture") return null;
  const parents = parentsOf(t.items);
  const home = parents.get(id);
  const f = pic.frame;
  const cover = (i: Item) => Math.max(0, Math.min(f.x + f.w, i.frame.x + i.frame.w) - Math.max(f.x, i.frame.x)) * Math.max(0, Math.min(f.y + f.h, i.frame.y + i.frame.h) - Math.max(f.y, i.frame.y));
  const under = t.items
    .filter((i) => (i.kind === "shape" || (i.kind === "frame" && i.id !== pic.id)) && parents.get(i.id) === home && cover(i) >= (i.frame.w * i.frame.h) / 4)
    .sort((a, b) => cover(a) - cover(b));
  return under[under.length - 1] ?? null;
}
// True when a piece's pixel width and height differ from an image's proportions by more than
// 5%, so the image would look stretched.
export const ratioOff = (w: number, h: number, imgW: number, imgH: number): boolean => {
  if (w <= 0 || h <= 0 || imgW <= 0 || imgH <= 0) return false;
  const a = w / h;
  const b = imgW / imgH;
  return Math.abs(a - b) / b > 0.05;
};

// Finds the opening a frame image leaves for the picture (Tracey, 2026-12-24). data holds the
// RGBA pixels of the frame image, row by row. See-through pixels that touch the image edge are
// outside the frame. The largest enclosed see-through area is the opening. Returns null when
// the image has no enclosed opening, is fully see-through, or only has specks. The result is in
// whole % of the full image, so the printed code can place the picture inside the opening.
export function measureWindowFromAlpha(data: Uint8ClampedArray | number[], width: number, height: number, threshold = 24): FrameOpening | null {
  const n = width * height;
  if (width < 1 || height < 1 || data.length < n * 4) return null;
  const clear = (p: number) => data[p * 4 + 3]! <= threshold;
  const seen = new Uint8Array(n);
  const stack: number[] = [];
  const push = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const p = y * width + x;
    if (seen[p] || !clear(p)) return;
    seen[p] = 1;
    stack.push(p);
  };
  // Everything see-through that reaches the image edge is the world outside the frame.
  for (let x = 0; x < width; x++) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    push(0, y);
    push(width - 1, y);
  }
  while (stack.length) {
    const p = stack.pop()!;
    const x = p % width;
    const y = (p - x) / width;
    push(x - 1, y);
    push(x + 1, y);
    push(x, y - 1);
    push(x, y + 1);
  }
  // The largest see-through area left is the opening.
  let best: { area: number; x0: number; y0: number; x1: number; y1: number } | null = null;
  for (let start = 0; start < n; start++) {
    if (seen[start] || !clear(start)) continue;
    let x0 = width;
    let y0 = height;
    let x1 = -1;
    let y1 = -1;
    let area = 0;
    seen[start] = 1;
    stack.push(start);
    while (stack.length) {
      const p = stack.pop()!;
      const x = p % width;
      const y = (p - x) / width;
      area++;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
      push(x - 1, y);
      push(x + 1, y);
      push(x, y - 1);
      push(x, y + 1);
    }
    if (!best || area > best.area) best = { area, x0, y0, x1, y1 };
  }
  if (!best || best.area < Math.max(4, n * 0.01)) return null;
  const x = Math.max(0, Math.min(99, Math.round((best.x0 / width) * 100)));
  const y = Math.max(0, Math.min(99, Math.round((best.y0 / height) * 100)));
  const w = Math.max(1, Math.min(100 - x, Math.round(((best.x1 + 1) / width) * 100) - x));
  const h = Math.max(1, Math.min(100 - y, Math.round(((best.y1 + 1) / height) * 100) - y));
  return { x, y, w, h };
}

// A member number: what Jcink shows in the Admin CP and in a profile's address. Empty is allowed
// while the buyer fills the list in.
const MEMBER_NO = /^\d{0,9}$/;
const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Buyer words with inline bold and italic: **bold**, *italic* and ***both***.
// Everything is escaped first, so only these three tags ever come out.
function inline(v: string): string {
  return esc(v)
    .replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
}
// A short stable hash for a template with no name, so two unnamed templates with different
// pieces never share a class prefix.
function nameHash(seed: string): string {
  let n = 0x811c9dc5;
  for (let k = 0; k < seed.length; k++) {
    n ^= seed.charCodeAt(k);
    n = Math.imul(n, 0x01000193) >>> 0;
  }
  return n.toString(36).padStart(6, "0").slice(-6);
}
// What makes one unnamed template different from another: the whole template except its
// name, so pieces with the same frames but different looks, shapes or layers never share a
// prefix.
const prefixSeed = (t: TemplateSpec) => JSON.stringify({ ...t, name: "" });
// The class prefix: "mwt-" and the buyer's name in plain letters. Two named templates with
// the same name share a prefix, so give each template its own name.
// With no name, the prefix comes from the whole template instead of a shared word.
export function prefixOf(name: string, seed = ""): string {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 20);
  return `mwt-${slug || nameHash(seed)}`;
}
// The prefix a template prints with.
export function templatePrefix(t: TemplateSpec): string {
  return prefixOf(t.name, prefixSeed(t));
}
const inside = (a: Frame, b: Frame) => a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h;
// The box each piece rides on: the smallest box that holds its frame, or none.
export function parentsOf(items: Item[]): Map<string, string> {
  const boxes = items.filter(isBox);
  const out = new Map<string, string>();
  for (const i of items) {
    if (isBox(i)) continue;
    const holders = boxes.filter((b) => inside(i.frame, b.frame)).sort((a, b) => a.frame.w * a.frame.h - b.frame.w * b.frame.h);
    if (holders[0]) out.set(i.id, holders[0].id);
  }
  return out;
}
// The list box a list tool works on: the nearest list box by the gap between their frames
// (0 when they touch or overlap). Ties go to the first box in reading order. One list box
// means every tool works on it. Each tool is scoped to its list, so a template can hold
// two lists, each with its own Search, Sort, Group buttons and Tabs.
export function listForTool(items: Item[], toolId: string): string | null {
  const tool = items.find((i) => i.id === toolId);
  if (!tool) return null;
  const boxes = items.filter((i) => i.kind === "listbox");
  if (!boxes.length) return null;
  const gap = (a: Frame, b: Frame) =>
    Math.max(0, Math.max(a.x - (b.x + b.w), b.x - (a.x + a.w))) + Math.max(0, Math.max(a.y - (b.y + b.h), b.y - (a.y + a.h)));
  return [...boxes].sort((a, b) => gap(tool.frame, a.frame) - gap(tool.frame, b.frame) || a.frame.y - b.frame.y || a.frame.x - b.frame.x)[0]!.id;
}
// Reading order: top to bottom, then left to right.
const byReading = (a: Item, b: Item) => a.frame.y - b.frame.y || a.frame.x - b.frame.x;
// Each words piece in the list nearest to a Sort menu, with its own sort option. Duplicate
// kinds get a number after their name (Text 1, Text 2) so the options stay distinct.
export function sortColumns(t: TemplateSpec, sortId: string): { id: string; kind: string; label: string }[] {
  const listId = listForTool(t.items, sortId);
  if (!listId) return [];
  const parents = parentsOf(t.items);
  const kids = t.items.filter((i) => parents.get(i.id) === listId).sort(byReading);
  const words = kids.filter((k) => {
    const holds = PIECES[k.kind]?.holds;
    return holds === "words" || holds === "lines";
  });
  const totals: Record<string, number> = {};
  for (const w of words) totals[w.kind] = (totals[w.kind] ?? 0) + 1;
  const seen: Record<string, number> = {};
  return words.map((w) => {
    const base = PIECES[w.kind]!.label;
    let label = base;
    if (totals[w.kind]! > 1) {
      seen[w.kind] = (seen[w.kind] ?? 0) + 1;
      label = `${base} ${seen[w.kind]}`;
    }
    return { id: w.id, kind: w.kind, label };
  });
}

export function linesOf(v: string): string[] {
  return v.split("\n").map((l) => l.trim()).filter(Boolean);
}
function wordsHtml(v: string): string {
  return v
    .split(/\n\s*\n/)
    .map((p) => `<p>${inline(p.trim()).replace(/\n/g, "<br>")}</p>`)
    .join("");
}
// Post template words keep their line breaks as typed. With white-space: pre-line in the
// printed CSS, a buyer can paste a post with lines and needs no paragraph or break tags.
function proseHtml(v: string): string {
  return inline(v.replace(/\r\n?/g, "\n").trim());
}
// Jcink's own links for a member's profile and a new message, from their member number.
// Board-relative, so they work on any board the template is pasted into.
const memberLink = (kind: string, mid: string) => (!mid ? "#" : kind === "profilebtn" ? `/index.php?showuser=${mid}` : `/index.php?act=Msg&CODE=04&MID=${mid}`);
// Jcink's Member List Row HTML template fills these comments from the listed member's account.
// They are all documented memberlist_row macros (library/jcink/macros.json). Only the avatar URL,
// member id and PM URL go in attributes. Name and group are text, so they stay inside the tag.
const MEMBER_PIC = "<!-- |avatar_url| -->";
const MEMBER_NAME = "<!-- |name| -->";
const MEMBER_GROUP = "<!-- |group| -->";
const MEMBER_ID = "<!-- |id| -->";
const MEMBER_PM = "<!-- |pm| -->";
const memberFieldMacro = (n: number) => `<!-- |field_${n}| -->`;
// Short notes above the spots a buyer changes in a copied post template, like the notes in the
// free post templates. They stay out of the maker's own views.
function postNote(i: Item, words?: Record<string, string>): string {
  const label = (PIECES[i.kind]?.label ?? "").toLowerCase();
  const src = words?.[`${i.id}.src`] ?? i.src ?? "";
  switch (i.kind) {
    case "posttext":
      return "TEXT: post text. Type or paste your post between the tags. Line breaks and blank lines show as you type them. Keep the text touching the tags.";
    case "quote":
      return "TEXT: quote. Type or paste the words between the tags. Line breaks show as you type them.";
    case "text":
      return "TEXT: text. Type or paste the words between the tags. Line breaks and blank lines show as you type them.";
    case "chips":
      return "TEXT: chips. Split the words with commas.";
    case "facts":
      return "TEXT: facts. Write one per line as Label: words.";
    case "bars":
      return "BARS: rename the labels and change each %.";
    case "rules":
      return "TEXT: numbered list. Write one item per line.";
    case "bullets":
      return "TEXT: bullet list. Write one item per line.";
    case "picture":
    case "avatar":
    case "frame":
      return src ? "IMAGE: paste your picture link between the quotes." : "";
    case "framer":
      if (!src && !i.frameSrc) return "";
      return src && i.frameSrc
        ? "IMAGE: paste your picture link between the quotes. Keep the frame image link."
        : "IMAGE: paste your picture link between the quotes.";
    case "button":
      return "BUTTON: change the words and the link address.";
    case "profilebtn":
    case "messagebtn":
      return "BUTTON: change the words. The link comes from the member number in the maker.";
    default:
      return PIECES[i.kind]?.holds === "words" ? `TEXT: ${label}. Type your words between the tags.` : "";
  }
}
// Edit-view placeholders for list tools: the printed code fills these with the list script.
interface EditTools {
  groups: string[];
  tabTitle: string;
}
// One piece's inner markup, with an entry's words when it sits in a list. memberPic prints the
// member list avatar macro in a list picture's place, so the visible code reflects the account
// picture. memberRow prints Jcink's Member List Row macros for the member name, group tag,
// profile link and message link. The maker preview and edit view pass false and keep showing
// the sample words and pictures.
function pieceHtml(i: Item, P: string, words: Record<string, string> | undefined, sortOpts = "", editTools: EditTools | null = null, memberPic = false, memberRow = false, post = false): string {
  const sampleText = words?.[i.id] ?? i.text ?? PIECES[i.kind]?.text ?? "";
  // A ticked content piece can pull its words or button words from a custom profile field.
  // That field replaces the built-in name and group macros when the buyer chooses it.
  const custom = memberRow && i.memberField && pieceTakesMemberField(i.kind) ? memberFieldMacro(i.memberField) : null;
  const text = custom ?? sampleText;
  const lineField = (idx: number) => (memberRow ? i.memberLineFields?.[idx] ?? 0 : 0);
  const src = memberPic && i.memberPic ? MEMBER_PIC : esc(words?.[`${i.id}.src`] ?? i.src ?? "");
  const href = words?.[`${i.id}.href`] ?? i.href ?? "";
  switch (i.kind) {
    case "heading":
      return `<h2>${custom ?? inline(text)}</h2>`;
    case "text":
    case "posttext":
      if (custom) return `<p>${custom}</p>`;
      return post ? proseHtml(text) : wordsHtml(text);
    case "quote":
      if (custom) return `<blockquote>${custom}</blockquote>`;
      return `<blockquote>${post ? proseHtml(text) : wordsHtml(text)}</blockquote>`;
    case "picture":
    case "frame":
    case "avatar":
      return src ? `<img src="${src}" alt="">` : `<span class="${P}-noimg">Picture</span>`;
    case "framer": {
      const under = src ? `<img class="${P}-pic" src="${src}" alt="">` : `<span class="${P}-pic ${P}-noimg">Picture</span>`;
      return under + (i.frameSrc ? `<img class="${P}-top" src="${esc(i.frameSrc)}" alt="">` : "");
    }
    case "divider":
      return `<hr>`;
    case "shape":
      return `<span class="${P}-shape"></span>`;
    case "button":
      return `<a class="${P}-btn" href="${esc(href || "#")}">${custom ?? inline(text)}</a>`;
    case "profilebtn":
    case "messagebtn": {
      if (memberRow) {
        const href = i.kind === "profilebtn" ? `/index.php?showuser=${MEMBER_ID}` : MEMBER_PM;
        return `<a class="${P}-btn" href="${href}">${custom ?? inline(text)}</a>`;
      }
      const mid = (words ? words.mid : i.member)?.trim() ?? "";
      return `<a class="${P}-btn" href="${esc(memberLink(i.kind, mid))}">${inline(text)}</a>`;
    }
    case "chips":
      if (custom) return `<span class="${P}-chip">${custom}</span>`;
      return text
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean)
        .map((c) => `<span class="${P}-chip">${inline(c)}</span>`)
        .join("");
    case "name":
      return custom ?? (memberRow ? MEMBER_NAME : inline(text));
    case "group":
      if (custom) return `<span class="${P}-chip">${custom}</span>`;
      if (memberRow) return `<span class="${P}-chip">${MEMBER_GROUP}</span>`;
      return `<span class="${P}-chip" data-group="${esc(text)}">${inline(text)}</span>`;
    case "bars":
      return linesOf(text)
        .map((l) => {
          const m = /^(.*?):\s*(\d{1,3})\s*%?$/.exec(l);
          const v = m ? Math.min(100, Number(m[2])) : 0;
          return `<div class="${P}-bar"><span>${inline(m ? m[1]! : l)}</span><i><b style="width:${v}%"></b></i></div>`;
        })
        .join("");
    case "facts": {
      return `<dl>${linesOf(sampleText)
        .map((l, idx) => {
          const at = l.indexOf(":");
          const field = lineField(idx);
          const value = field > 0 ? memberFieldMacro(field) : inline(at > 0 ? l.slice(at + 1).trim() : l);
          return at > 0 ? `<dt>${inline(l.slice(0, at).trim())}</dt><dd>${value}</dd>` : `<dd>${value}</dd>`;
        })
        .join("")}</dl>`;
    }
    case "rules":
      return `<ol>${linesOf(sampleText)
        .map((l, idx) => `<li>${lineField(idx) > 0 ? memberFieldMacro(lineField(idx)) : inline(l)}</li>`)
        .join("")}</ol>`;
    case "bullets":
      return `<ul>${linesOf(sampleText)
        .map((l, idx) => `<li>${lineField(idx) > 0 ? memberFieldMacro(lineField(idx)) : inline(l)}</li>`)
        .join("")}</ul>`;
    case "search": {
      const words = text.trim() || "Search";
      return `<input type="search" class="${P}-search" placeholder="${esc(words)}" aria-label="${esc(words)}">`;
    }
    case "sort":
      return `<select class="${P}-sort" aria-label="Sort the list" data-mw-dir="${i.sortDir ?? "asc"}">${sortOpts}</select>`;
    case "groupbuttons": {
      const all = esc(text.trim() || "All");
      const names = editTools ? [text.trim() || "All", ...editTools.groups].filter((n, k, a) => a.indexOf(n) === k) : [];
      const buttons = names.map((n, k) => `<button type="button" aria-pressed="${k ? "false" : "true"}">${esc(n)}</button>`).join("");
      return `<div class="${P}-groups" role="group" aria-label="Show a group" data-mw-all="${all}">${buttons}</div>`;
    }
    case "tabs": {
      const tab = editTools ? `<button type="button" role="tab" aria-selected="true" tabindex="0">${esc(editTools.tabTitle || "Tab 1")}</button>` : "";
      return `<div class="${P}-tabs" role="tablist" aria-label="List sections" data-mw-tab="${esc(text.trim() || "Tab")}">${tab}</div>`;
    }
    default:
      return custom ?? inline(text);
  }
}

// The font a piece prints with: "head" and "body" follow the Look card. Any other name is one
// of the fonts in library/fonts.json.
const fontName = (f: string | undefined, look: Look): string => (f === "head" ? look.head : f === "body" || !f ? look.body : f);
// Every font a template uses: its two Look fonts and any font picked on a piece.
export function usedFonts(t: TemplateSpec): string[] {
  const out = new Set([t.look.head, t.look.body]);
  for (const i of t.items) {
    const st = { ...(PIECES[i.kind]?.st ?? {}), ...(i.st ?? {}) };
    if (st.font && st.font !== "head" && st.font !== "body") out.add(st.font);
  }
  return [...out];
}
// One Google Fonts link for every font. No weight list: Google Fonts rejects the whole
// request when any family lacks a listed weight, and piece fonts can be any of the 68.
export const fontHref = (names: string[]): string =>
  `https://fonts.googleapis.com/css2?${[...new Set(names)].map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}`).join("&")}&display=swap`;

export interface Printed {
  code: string; // what the buyer pastes
  css: string;
  html: string;
  script: string; // the list script without its tags, for the maker's look preview
  // Set for a member list template: a template built around one list box, or any list that
  // uses member account pictures. The code then splits into Jcink's Member List Headers
  // template (header: styles, page, heading, search and tools once, with <% MEMBERLIST_ROWS %>
  // standing in for the cards) and Member List Row template (rows: one card that repeats for
  // each member, with Jcink's row macros for name, group, links and account pictures). A page
  // with one list box is a member list template and always splits, even without member account
  // pictures. code and html hold the Member List Headers part.
  memberList?: { header: string; rows: string };
}
// The list boxes that print as Jcink's two member list parts: any list using member account
// pictures, and the one list box of a page template unless Tabs drives it.
// True when this list box is the page's one list, so the buyer may pick member list or typed list.
export function memberListChoice(t: TemplateSpec, id: string): boolean {
  const boxes = t.items.filter((b) => b.kind === "listbox" && !!b.repeat);
  if (t.kind !== "page" || boxes.length !== 1 || boxes[0]?.id !== id) return false;
  return !t.items.some((x) => x.kind === "tabs" && listForTool(t.items, x.id) === id);
}
export function memberListBoxIds(t: TemplateSpec): Set<string> {
  const parents = parentsOf(t.items);
  const boxes = t.items.filter((b) => b.kind === "listbox" && !!b.repeat);
  const sole = boxes.length === 1 ? boxes[0] : undefined;
  const tabbed = !!sole && t.items.some((x) => x.kind === "tabs" && listForTool(t.items, x.id) === sole.id);
  const out = new Set<string>();
  for (const b of boxes) {
    const memberPic = t.items.some((k) => parents.get(k.id) === b.id && k.memberPic && PIECES[k.kind]?.holds === "picture");
    if (memberPic || (t.kind === "page" && b === sole && !tabbed && !b.typedList)) out.add(b.id);
  }
  return out;
}
// The template's code. edit: the maker's own view, with every item marked (data-mi). List boxes
// show their entries at their real width, with the first entry marked for editing and the rest
// as display copies, so the edit view matches what the buyer pastes. sample: the maker's look
// preview, which keeps sample pictures where the printed code uses the member list avatar macro.
export function printTemplate(t: TemplateSpec, opts: { edit?: boolean; sample?: boolean } = {}): Printed {
  const P = templatePrefix(t);
  const post = t.kind === "post";
  const { colors, head, body, size, radius } = t.look;
  const parents = parentsOf(t.items);
  const kids = (boxId: string) => t.items.filter((i) => parents.get(i.id) === boxId).sort(byReading);
  const top = t.items.filter((i) => !parents.has(i.id)).sort(byReading);
  // A member list template needs two parts in Jcink's HTML template system: Member List
  // Headers holds the page once and Member List Row holds one card that repeats for each
  // member. Any template built around one list box is a member list template. A template with
  // several lists, or a list driven by Tabs (a page of sections, like a guidebook), keeps its
  // single page code unless a list uses member account pictures. The edit view and look
  // preview keep every entry so the maker matches the sample list.
  const memberBoxes = memberListBoxIds(t);
  const memberListBox = (b: Item) => memberBoxes.has(b.id);
  const splitMemberList = !opts.edit && !opts.sample && memberBoxes.size > 0;
  // Sort options for one list box. Each words piece gets its own option, keyed by piece id.
  // A name from an older save, keyed by piece kind, still works as a fallback.
  const sortOptsFor = (sortItem: Item) => {
    const names = sortItem.sortNames ?? {};
    const cols = sortColumns(t, sortItem.id);
    return (
      `<option value="">${esc(sortItem.text?.trim() || "List order")}</option>` +
      cols.map((c) => `<option value="${c.id}">${esc(names[c.id]?.trim() || names[c.kind]?.trim() || c.label)}</option>`).join("")
    );
  };
  const css: string[] = [];
  css.push(`@import url('${fontHref(usedFonts(t))}');`);
  css.push(`/* EDIT COLORS HERE. */\n.${P} {\n${ROLE_KEYS.map((r) => `  --${P}-${r}: ${colors[r]};`).join("\n")}\n}`);
  // Notes in the style block tell a buyer who reads the code where each Jcink link comes from.
  // They stay in CSS comments, which Jcink keeps and readers never see.
  const linkNotes: string[] = [];
  for (const i of t.items) {
    const k = PIECES[i.kind]!;
    if (i.kind === "button") {
      linkNotes.push(
        i.href?.trim()
          ? "/* Link button: its Link address box in the maker sets this address. */"
          : "/* Link button: no link address yet. Add one under Link address in the maker so the button goes somewhere. */",
      );
    }
    const holder = parents.has(i.id) ? t.items.find((x) => x.id === parents.get(i.id)) : undefined;
    const inMemberRow = splitMemberList && !!holder && memberListBox(holder);
    if (inMemberRow) {
      if (i.memberField && pieceTakesMemberField(i.kind)) {
        linkNotes.push(
          `/* ${k.label}: in Jcink's Member List Row HTML template this uses custom profile field ${i.memberField}. Set up field ${i.memberField} in Admin CP, Users and Groups, Custom Profile Fields. The maker keeps your sample words for the preview. */`,
        );
      }
      if (pieceTakesMemberLines(i.kind)) {
        const fields = [...new Set((i.memberLineFields ?? []).filter((n) => n > 0))];
        if (fields.length) {
          linkNotes.push(
            `/* ${k.label}: in Jcink's Member List Row HTML template these lines use custom profile fields ${fields.join(", ")}. Set up these fields in Admin CP, Users and Groups, Custom Profile Fields. Lines without a field keep your sample words. */`,
          );
        }
      }
    }
    if (i.memberPic && k.holds === "picture" && parents.has(i.id)) {
      linkNotes.push(
        i.kind === "framer"
          ? "/* Framed picture: in the printed code, Jcink's Member List Headers HTML template holds the page once and its Member List Row HTML template holds one card that repeats for each member, with the listed member's own avatar inside the frame. The maker preview keeps your sample pictures. */"
          : `/* ${k.label}: in the printed code, Jcink's Member List Headers HTML template holds the page once and its Member List Row HTML template holds one card that repeats for each member, with the listed member's own avatar. The maker preview keeps your sample pictures. */`,
      );
    }
    if (k.holds !== "member") continue;
    const what = i.kind === "profilebtn" ? "Profile button" : "Message button";
    const opens = i.kind === "profilebtn" ? "profile" : "message form";
    if (inMemberRow) {
      linkNotes.push(
        i.kind === "profilebtn"
          ? "/* Profile button: in Jcink's Member List Row HTML template this uses the listed member's id macro, so each card opens its own member's profile. The maker keeps your sample button for the preview. */"
          : "/* Message button: in Jcink's Member List Row HTML template this uses the listed member's pm macro, so each card starts a message to its own member. The maker keeps your sample button for the preview. */",
      );
    } else if (parents.has(i.id)) linkNotes.push(`/* ${what}: each entry's member number builds ${memberLink(i.kind, "N")}. Type it in the Member number column in the maker. */`);
    else {
      const mid = (i.member ?? "").trim();
      linkNotes.push(
        mid
          ? `/* ${what}: member number ${mid} builds ${memberLink(i.kind, mid)}. Change it under Member number in the maker. */`
          : `/* ${what}: no member number yet. Add one under Member number in the maker so the button opens the ${opens}. */`,
      );
    }
  }
  if (linkNotes.length) css.push(linkNotes.join("\n"));
  const v = (r: Role) => `var(--${P}-${r})`;
  // A theme color prints as its variable. Any #rrggbb border color prints as written.
  const col = (c: BorderColor) => (isHexColor(c) ? c.toLowerCase() : v(c as Role));
  const edge = (w: number | undefined, style: BorderStyle | undefined, c: BorderColor) => `border: ${w ?? 1}px ${style ?? "solid"} ${col(c)}`;
  // One element's borders: the shared border, then each side that sets its own. A side takes
  // its color, width and line type from the shared border unless it sets its own.
  const bordersCss = (base: { c?: BorderColor | "none"; w?: number; s?: BorderStyle }, sides: BorderSides | undefined): string[] => {
    const out: string[] = [];
    const on = (c: BorderColor | "none" | undefined, w: number | undefined) => !!c && c !== "none" && (w ?? 1) > 0;
    if (on(base.c, base.w)) out.push(edge(base.w, base.s, base.c as BorderColor));
    if (sides) {
      for (const side of BORDER_SIDES) {
        const sd = sides[side];
        if (!sd) continue;
        const c = sd.line !== undefined ? sd.line : base.c;
        const w = sd.lineW !== undefined ? sd.lineW : (base.w ?? 1);
        const st = sd.lineStyle !== undefined ? sd.lineStyle : base.s;
        out.push(on(c, w) ? `border-${side}: ${w}px ${st ?? "solid"} ${col(c as BorderColor)}` : `border-${side}: 0`);
      }
    }
    return out;
  };
  // The main background: the box around the whole template. Fill, gradient and picture work
  // like a box's. Without them the root keeps its old background rule.
  const main = t.look.main;
  const mainFill = main?.fill ?? "bg";
  const mainBg: string[] = [];
  if (main && (main.fill !== undefined || main.gradTo !== undefined || main.picture !== undefined)) {
    if (mainFill === "none") mainBg.push("background: none");
    else if (main.gradTo) mainBg.push(`background-color: ${v(mainFill)}`, `background-image: linear-gradient(${main.gradAngle ?? 135}deg, ${v(mainFill)}, ${v(main.gradTo)})`);
    else mainBg.push(`background-color: ${v(mainFill)}`);
    if (main.picture) mainBg.push(`background-image: url('${main.picture}')`, "background-size: cover", "background-position: center");
  } else mainBg.push(`background: ${v("bg")}`);
  const rootCss = [
    main?.w ? `width: ${main.w}px; max-width: 100%` : `max-width: ${MAKER_WIDTH[t.kind]}px`,
    "margin: 24px auto",
    `padding: ${main?.pad ?? 16}px`,
    ...(main?.h ? [`min-height: ${main.h}px`] : []),
    ...(main?.radius ? [`border-radius: ${main.radius}px`] : []),
    ...mainBg,
    `color: ${v("text")}`,
    `font: ${size}px/1.6 '${body}', serif`,
    "text-align: left",
    "box-sizing: border-box",
    "overflow-wrap: anywhere",
    ...bordersCss({ c: main?.line, w: main?.lineW, s: main?.lineStyle }, main?.sides),
  ];
  css.push(
    `.${P} { ${rootCss.join("; ")}; }`,
    `.${P} * { box-sizing: border-box; }`,
    `.${P} p { margin: 0 0 .7em; } .${P} p:last-child { margin-bottom: 0; }`,
    `.${P} h2 { margin: 0; font: inherit; }`,
    // isolation keeps negative-layer pieces and boxes in front of the template background.
    `.${P}-grid { display: grid; grid-template-columns: repeat(${MAKER_COLS}, minmax(0, 1fr)); grid-auto-rows: minmax(8px, auto); isolation: isolate; }`,
    `.${P}-grid > * { min-width: 0; position: relative; z-index: 1; }`,
    // Boxes and lists are not stacking contexts, so a piece inside one compares its layer
    // with pieces on the page too. A box with its own layer sets z-index in the desk rules.
    `.${P}-grid > .${P}-box, .${P}-grid > .${P}-list { z-index: auto; }`,
    `.${P}-box { display: grid; grid-template-columns: subgrid; grid-template-rows: subgrid; border-radius: ${radius}px; }`,
    `.${P}-list { display: grid; gap: 12px; align-content: start; }`,
    `.${P}-entry { display: grid; grid-auto-rows: minmax(8px, auto); border-radius: ${radius}px; }`,
    `.${P} img { display: block; width: 100%; height: 100%; object-fit: cover; margin: 0; border: 0; max-width: none; border-radius: inherit; }`,
    `.${P}-noimg { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; min-height: 40px; background: ${v("line")}; color: ${v("muted")}; font-size: 12px; }`,
    `.${P} hr { border: 0; border-top: 1px solid currentColor; margin: 8px 0; }`,
    `.${P} blockquote { margin: 0; }`,
    `.${P}-shape { display: block; width: 100%; height: 100%; min-height: 8px; background: currentColor; }`,
    `.${P}-btn { display: inline-block; padding: 6px 16px; border-radius: 999px; background: ${v("accent")}; color: ${v("panel")}; text-decoration: none; font-weight: bold; }`,
    `.${P}-chip { display: inline-block; margin: 0 6px 6px 0; padding: 2px 10px; border: 1px solid ${v("line")}; border-radius: 999px; font-size: 12px; }`,
    `.${P}-bar { display: grid; gap: 2px; margin-bottom: 6px; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: ${v("muted")}; }`,
    `.${P}-bar i { display: block; height: 8px; background: ${v("line")}; border-radius: 4px; overflow: hidden; } .${P}-bar b { display: block; height: 100%; background: ${v("accent")}; }`,
    `.${P} dl { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; margin: 0; } .${P} dt { color: ${v("muted")}; } .${P} dd { margin: 0; }`,
    `.${P} ol, .${P} ul { margin: 0; padding-left: 1.4em; } .${P} li { margin-bottom: .4em; }`,
    `input.${P}-search { width: 100%; padding: 6px 10px; border: 1px solid ${v("line")}; border-radius: 999px; background: ${v("panel")}; color: ${v("text")}; font: inherit; }`,
    `.${P}-groups button { margin: 0 6px 6px 0; padding: 4px 12px; border: 1px solid ${v("line")}; border-radius: 999px; background: ${v("panel")}; color: ${v("text")}; font: inherit; font-size: 13px; cursor: pointer; } .${P}-groups button[aria-pressed="true"] { background: ${v("accent")}; color: ${v("panel")}; }`,
    `select.${P}-sort { width: 100%; padding: 6px 10px; border: 1px solid ${v("line")}; border-radius: 999px; background: ${v("panel")}; color: ${v("text")}; font: inherit; }`,
    `.${P}-tabs[role="tablist"] { display: flex; flex-wrap: wrap; gap: 6px; }`,
    `.${P}-tabs[role="tablist"] button { padding: 4px 12px; border: 1px solid ${v("line")}; border-radius: 999px; background: ${v("panel")}; color: ${v("text")}; font: inherit; cursor: pointer; } .${P}-tabs[role="tablist"] button[aria-selected="true"] { background: ${v("accent")}; color: ${v("panel")}; }`,
    `.${P}-list.${P}-tabbed { grid-template-columns: 1fr; }`,
    `.${P}-credit { margin-top: 12px; text-align: right; font-size: 12px; } .${P}-credit a { color: ${v("muted")}; }`,
  );
  // Post templates keep the line breaks in prose pieces exactly as typed, so a buyer can
  // paste a post with lines and needs no paragraph or break tags.
  if (post) {
    const prose = (["text", "quote", "posttext"] as const).filter((k) => t.items.some((i) => i.kind === k));
    if (prose.length) css.push(`${prose.map((k) => `.${P}-${k}`).join(", ")} { white-space: pre-line; }`);
  }
  // Where a piece sits, its turn and its layer. Pieces start at layer 1, so their z-index
  // is 1 + layer. Boxes keep z-index auto (no stacking context) unless they have a layer,
  // which the print loop writes on the grid child. On phones pieces stack in reading order,
  // upright.
  const place = (i: Item, ox: number, oy: number) =>
    `grid-column: ${i.frame.x - ox + 1} / span ${i.frame.w}; grid-row: ${i.frame.y - oy + 1} / span ${i.frame.h};` +
    (i.turn ? ` transform: rotate(${i.turn}deg);` : "") +
    (i.layer && !isBox(i) ? ` z-index: ${1 + i.layer};` : "");
  const desk: string[] = [];
  // Some pieces draw their own inner control: a chip, a search field, a sort menu or a button
  // in the group buttons and tabs. Words style goes on that control, and fill and borders go
  // there too. Chips are the exception: their fill stays behind the whole piece, as before,
  // so a group tag can still be a full-width band.
  const innerOf: Record<string, string> = {
    chips: `.${P}-chip`,
    group: `.${P}-chip`,
    bars: `.${P}-bar`,
    search: `input.${P}-search`,
    sort: `select.${P}-sort`,
    groupbuttons: `.${P}-groups button`,
    tabs: `.${P}-tabs button`,
  };
  // The up and down, left and right padding the base CSS gives each inner control. A buyer
  // setting only one side keeps the other at this value.
  const innerPad: Record<string, [number, number]> = {
    chips: [2, 10],
    group: [2, 10],
    search: [6, 10],
    sort: [6, 10],
    groupbuttons: [4, 12],
    tabs: [4, 12],
  };
  const styleOf = (i: Item, sel: string) => {
    const k = PIECES[i.kind]!;
    const st = { ...(k.st ?? {}), ...(i.st ?? {}) };
    const d: string[] = [];
    if (BUTTON_KINDS.has(i.kind)) {
      // A button prints its words style on the link itself (buttonLook). Line up sits on the
      // piece box, so an inline pill can sit left, center or right inside its frame.
      if (st.align) css.push(`${sel} { text-align: ${st.align}; }`);
    } else {
      const inner = innerOf[i.kind];
      const chip = i.kind === "chips" || i.kind === "group";
      const innerD: string[] = [];
      const put = (line: string, onWrapper = false) => (inner && !onWrapper ? innerD : d).push(line);
      if (st.font) put(`font-family: '${fontName(st.font, t.look)}', serif`);
      if (st.size) {
        put(`font-size: ${st.size}px`);
        put("line-height: 1.25");
      }
      if (st.bold) put("font-weight: bold");
      if (st.italic) put("font-style: italic");
      if (st.upper) put("text-transform: uppercase");
      else if (st.upper === false) put("text-transform: none");
      if (st.upper && st.track === undefined) put("letter-spacing: .08em");
      if (st.align) d.push(`text-align: ${st.align}`);
      if (st.color) put(`color: ${v(st.color)}`);
      // Inner controls have a base fill (a search box, a sort menu, a group or tab button).
      // Fill None writes background: none so it can turn that fill off. Chips and group tags
      // keep their fill on the wrapper, so a group tag can still be a full-width band.
      if (st.bg === "none" && inner && !chip) innerD.push("background: none");
      else if (st.bg && st.bg !== "none") {
        if (st.gradTo) put(`background: linear-gradient(${st.gradAngle ?? 135}deg, ${v(st.bg)}, ${v(st.gradTo)})`, chip);
        else put(`background-color: ${v(st.bg)}`, chip);
      }
      if (st.radius !== undefined) put(`border-radius: ${st.radius}px`);
      if (inner && (st.pad !== undefined || st.padX !== undefined)) {
        const [padY, padX] = innerPad[i.kind] ?? [0, 0];
        innerD.push(`padding: ${st.pad ?? padY}px ${st.padX ?? padX}px`);
      } else if (st.pad !== undefined) put(`padding: ${st.pad}px`);
      if (st.lineH !== undefined) put(`line-height: ${st.lineH / 100}`);
      if (st.track !== undefined) put(`letter-spacing: ${st.track}px`);
      if (i.kind !== "divider") {
        // An inner control's base CSS has its own border. Border None or width 0 clears it.
        const borderOn = !!st.border && st.border !== "none" && (st.borderW ?? 1) > 0;
        if (inner && (st.border === "none" || st.borderW === 0 || (!borderOn && st.sides))) innerD.push("border: 0");
        for (const line of bordersCss({ c: st.border, w: st.borderW, s: st.borderStyle }, st.sides)) put(line);
      }
      if (st.shadow && i.kind !== "divider") put("box-shadow: 0 4px 12px rgba(0, 0, 0, .18)");
      if (inner && innerD.length) css.push(`${sel} ${inner} { ${innerD.join("; ")}; }`);
      // The chosen group or tab button keeps the accent look when the inner buttons have their
      // own fill or word color.
      if ((i.kind === "groupbuttons" || i.kind === "tabs") && inner && (st.bg || st.color)) {
        const on = i.kind === "groupbuttons" ? '[aria-pressed="true"]' : '[aria-selected="true"]';
        css.push(`${sel} ${inner}${on} { background-color: ${v("accent")}; color: ${v("panel")}; }`);
      }
      if (i.kind === "facts" && st.labelColor) css.push(`${sel} dt { color: ${v(st.labelColor)}; }`);
      if (i.kind === "bars") {
        if (st.barTrack) css.push(`${sel} .${P}-bar i { background-color: ${v(st.barTrack)}; }`);
        if (st.barFill) css.push(`${sel} .${P}-bar b { background-color: ${v(st.barFill)}; }`);
      }
      // A divider is one line: its border controls set that line, not a box around it.
      if (i.kind === "divider") {
        const w = st.border === "none" || st.borderW === 0 ? 0 : (st.borderW ?? 1);
        const c = st.border && st.border !== "none" ? col(st.border) : "currentColor";
        const line = w > 0 ? `border-top: ${w}px ${st.borderStyle ?? "solid"} ${c};` : "border-top: 0;";
        const glow = st.shadow ? " box-shadow: 0 4px 12px rgba(0, 0, 0, .18);" : "";
        css.push(`${sel} hr { ${line}${glow} }`);
      }
    }
    // A framed picture lays the frame image over the picture. The picture sits in the frame's
    // see-through opening, in % so both images scale together. The frame image stretches to
    // the piece's frame. Without a frame image the picture fills the frame as a normal picture.
    if (i.kind === "framer") {
      const o = i.opening ?? FRAMER_OPENING;
      if (i.frameSrc) {
        d.push("position: relative");
        css.push(`${sel} .${P}-pic { position: absolute; left: ${o.x}%; top: ${o.y}%; width: ${o.w}%; height: ${o.h}%; object-fit: ${i.fit ?? "cover"}; min-height: 0; }`);
        // The frame image stays in the page flow so it gives the picture its height when
        // pieces stack on phones. The picture sits behind it in the opening.
        css.push(`${sel} .${P}-top { position: relative; display: block; width: 100%; height: 100%; object-fit: fill; pointer-events: none; aspect-ratio: auto; }`);
      } else if (i.fit === "contain") {
        css.push(`${sel} .${P}-pic { object-fit: contain; }`);
      }
    }
    // A shape piece, or a picture framed by a shape dropped on it (Tracey, 2026-12-10).
    const shaped = !!i.shape && (i.kind === "shape" || k.holds === "picture");
    if (shaped) d.push(...shapeBoxMask(i.shape!));
    if (shaped && i.shape!.line) d.push("position: relative");
    if (d.length) css.push(`${sel} { ${d.join("; ")}; }`);
    if (shaped && i.shape?.line) css.push(`${sel}::after { ${shapeLineCss(i.shape, v(i.shape.line.color as Role))} }`);
    if (BUTTON_KINDS.has(i.kind)) buttonLook(i, `${sel} .${P}-btn`);
    // A picture keeps its set height on wide screens. Its images fill the piece and add
    // nothing to the grid rows, so a tall image does not push the pieces below it down.
    // On phones pieces stack and the in-flow image still gives the piece its height.
    if (k.holds === "picture") {
      // The set height in px keeps the picture at its frame size even when a neighbour's words
      // wrap and grow the shared grid rows, so the edit view and the printed list agree.
      desk.push(`.${P}-${i.id} { position: relative; height: ${i.frame.h * MAKER_ROW}px; }`);
      if (i.kind === "framer" && i.frameSrc) {
        desk.push(`.${P}-${i.id} .${P}-top { position: absolute; inset: 0; }`);
      } else {
        desk.push(`.${P}-${i.id} > img, .${P}-${i.id} > .${P}-noimg { position: absolute; inset: 0; min-height: 0; }`);
      }
    }
  };
  // A button's own look (Tracey, 2026-12-12, full words controls 2026-12-24): fill, words,
  // border, corners, shadow and hover. Left as they are, an old button keeps the template's
  // accent pill from the base .P-btn rule.
  const buttonLook = (i: Item, sel: string) => {
    const b = i.box ?? {};
    const st = i.st ?? {};
    const d: string[] = [];
    if (b.fill === "none") d.push("background: none");
    else if (b.gradTo) d.push(`background: linear-gradient(${b.gradAngle ?? 135}deg, ${v(b.fill ?? "accent")}, ${v(b.gradTo)})`);
    else if (b.fill) d.push(`background-color: ${v(b.fill)}`);
    if (st.color) d.push(`color: ${v(st.color)}`);
    if (st.font) d.push(`font-family: '${fontName(st.font, t.look)}', serif`);
    if (st.size) d.push(`font-size: ${st.size}px`);
    if (st.bold === false) d.push("font-weight: normal");
    if (st.italic) d.push("font-style: italic");
    if (st.upper) d.push("text-transform: uppercase");
    if (st.track !== undefined) d.push(`letter-spacing: ${st.track}px`);
    else if (st.upper) d.push("letter-spacing: .08em");
    if (st.lineH !== undefined) d.push(`line-height: ${st.lineH / 100}`);
    if (st.pad !== undefined || st.padX !== undefined) d.push(`padding: ${st.pad ?? 6}px ${st.padX ?? 16}px`);
    if (st.full) d.push("display: block", "width: 100%", `text-align: ${st.align ?? "center"}`);
    d.push(...bordersCss({ c: b.line, w: b.lineW, s: b.lineStyle }, b.sides));
    if (b.radius !== undefined) d.push(`border-radius: ${b.radius}px`);
    if (b.shadow) d.push("box-shadow: 0 4px 12px rgba(0, 0, 0, .18)");
    if (d.length) css.push(`${sel} { ${d.join("; ")}; }`);
    const hover: string[] = [];
    if (st.hoverBg && st.hoverBg !== "none") hover.push(`background: ${v(st.hoverBg)}`);
    else if (st.hoverBg === "none") hover.push("background: none");
    if (st.hoverColor) hover.push(`color: ${v(st.hoverColor)}`);
    if (hover.length) css.push(`${sel}:hover, ${sel}:focus-visible { ${hover.join("; ")}; }`);
  };
  const boxLook = (i: Item, sel: string) => {
    const b = i.box ?? {};
    const d: string[] = [];
    const fill = b.fill ?? "panel";
    if (fill !== "none") {
      if (b.gradTo) d.push(`background-image: linear-gradient(${b.gradAngle ?? 135}deg, ${v(fill)}, ${v(b.gradTo)})`);
      else d.push(`background-color: ${v(fill)}`);
    }
    if (b.picture) d.push(`background-image: url('${b.picture}')`, "background-size: cover", "background-position: center");
    d.push(...bordersCss({ c: b.line, w: b.lineW, s: b.lineStyle }, b.sides));
    if (b.radius !== undefined) d.push(`border-radius: ${b.radius}px`);
    if (b.shadow) d.push("box-shadow: 0 6px 18px rgba(0, 0, 0, .18)");
    if (b.shape) d.push(...shapeBoxMask(b.shape));
    if (b.shape?.line) d.push("position: relative");
    if (d.length) css.push(`${sel} { ${d.join("; ")}; }`);
    if (b.shape?.line) css.push(`${sel}::after { ${shapeLineCss(b.shape, v(b.shape.line.color as Role))} }`);
  };
  const mark = (i: Item) => (opts.edit ? ` data-mi="${i.id}"` : "");
  const TOOL_KINDS = new Set(["search", "sort", "groupbuttons", "tabs"]);
  const pieceEl = (i: Item, words?: Record<string, string>, editTools: EditTools | null = null, marked = true, memberRow = false) => {
    const k = PIECES[i.kind]!;
    const text = k.holds === "words" || k.holds === "lines" ? ' data-mw-text=""' : "";
    // A list tool names the list box it works on (data-mw-for), so the script scopes it.
    const forId = TOOL_KINDS.has(i.kind) ? listForTool(t.items, i.id) : null;
    const toolAttrs = forId ? ` data-mw-for="${forId}"` : "";
    const optsFor = i.kind === "sort" ? sortOptsFor(i) : "";
    // In the edit view, the list script does not run, so tools show their first look here.
    const edit = opts.edit ? (editTools ?? { groups: [], tabTitle: "Tab 1" }) : null;
    const attrs = marked ? mark(i) : "";
    // Only the printed code swaps in the member list avatar macro. The edit view and the look
    // preview keep the sample pictures, because the maker cannot read the board's members.
    const accountPic = !opts.edit && !opts.sample && parents.has(i.id);
    return `<div class="${P}-${i.id} ${P}-${i.kind}"${text}${toolAttrs}${attrs}>${pieceHtml(i, P, words, optsFor, edit, accountPic, memberRow, post)}</div>`;
  };
  // Entries drawn in the edit view. The rest still print and show in the look preview.
  const EDIT_LIST_SHOW = 24;
  // Edit-view list tools: group buttons list every group any entry uses, and a tab strip
  // starts with the first entry's title, the same as the list script does in the output.
  const listTools = new Map<string, EditTools>();
  if (opts.edit) {
    for (const b of t.items) {
      if (b.kind !== "listbox" || !b.repeat) continue;
      const bin = kids(b.id);
      const groups: string[] = [];
      for (const e of b.repeat.entries) {
        for (const k of bin) {
          if (k.kind !== "group") continue;
          const kk = PIECES[k.kind]!;
          const text = (e[k.id] ?? k.text ?? kk.text ?? "").trim();
          if (text && !groups.includes(text)) groups.push(text);
        }
      }
      let tabTitle = "Tab 1";
      const first = b.repeat.entries[0];
      for (const k of bin) {
        const kk = PIECES[k.kind]!;
        if (kk.holds !== "words" && kk.holds !== "lines") continue;
        const text = (first?.[k.id] ?? k.text ?? kk.text ?? "").trim();
        if (text) {
          tabTitle = text.slice(0, 80);
          break;
        }
      }
      listTools.set(b.id, { groups, tabTitle });
    }
  }
  const out: string[] = [];
  let memberRow = "";
  let noted = false;
  const pad = (n: number) => "  ".repeat(n);
  // Post templates print one piece per line with short notes above the spots a buyer changes,
  // like the free post templates. The maker's own views keep flat code and no notes. Prose
  // pieces keep their lines unindented so white-space: pre-line shows them as typed.
  const notesOn = post && !opts.edit && !opts.sample;
  const postPiece = (i: Item, level: number, words?: Record<string, string>, editTools: EditTools | null = null) => {
    const html = pieceEl(i, words, editTools);
    const note = notesOn ? postNote(i, words) : "";
    if (note) noted = true;
    return `${note ? `${pad(level)}<!-- ${note} -->\n` : ""}${pad(level)}${html}`;
  };
  for (const i of top) {
    desk.push(`.${P}-${i.id} { ${place(i, 0, 0)} }`);
    if (isBox(i) && i.layer) desk.push(`.${P}-grid > .${P}-${i.id} { z-index: ${i.layer}; }`);
    if (!isBox(i)) {
      styleOf(i, `.${P}-${i.id}`);
      const target = TOOL_KINDS.has(i.kind) ? listForTool(t.items, i.id) : null;
      const tools = target ? listTools.get(target) ?? null : null;
      out.push(post ? postPiece(i, 2, undefined, tools) : pieceEl(i, undefined, tools));
      continue;
    }
    const inner = kids(i.id);
    for (const k of inner) {
      desk.push(`.${P}-${i.id} .${P}-${k.id} { ${place(k, i.frame.x, i.frame.y)} }`);
      styleOf(k, `.${P}-${k.id}`);
    }
    if (!i.repeat) {
      boxLook(i, `.${P}-${i.id}`);
      if (post) {
        const inside = inner.map((k) => postPiece(k, 3)).join("\n");
        out.push(`${pad(2)}<div class="${P}-${i.id} ${P}-box"${mark(i)}>${inside ? `\n${inside}\n${pad(2)}` : ""}</div>`);
      } else {
        out.push(`<div class="${P}-${i.id} ${P}-box"${mark(i)}>${inner.map((k) => pieceEl(k)).join("")}</div>`);
      }
      continue;
    }
    // A list: each entry is the box, its pieces on the box's own grid. The edit view draws
    // the entries at their real width too, so wrapping and picture sizes match the output.
    // Only the first entry is marked for editing; the rest are display copies.
    const tabbed = t.items.some((x) => x.kind === "tabs" && listForTool(t.items, x.id) === i.id);
    boxLook(i, `.${P}-${i.id} > .${P}-entry`);
    css.push(`.${P}-${i.id} { grid-template-columns: repeat(${i.repeat.cols}, minmax(0, 1fr)); }`, `.${P}-${i.id} > .${P}-entry { grid-template-columns: repeat(${i.frame.w}, minmax(0, 1fr)); }`);
    if (opts.edit) {
      const entries = i.repeat.entries;
      const shown = Math.min(entries.length, tabbed ? 1 : EDIT_LIST_SHOW);
      const tools = listTools.get(i.id) ?? { groups: [], tabTitle: "Tab 1" };
      const cells: string[] = [];
      for (let n = 0; n < shown; n++) {
        const words = entries[n];
        const kidsHtml = inner.map((k) => pieceEl(k, words, tools, n === 0)).join("");
        cells.push(n === 0 ? `<div class="${P}-entry">${kidsHtml}</div>` : `<div class="${P}-entry mk-clone" aria-hidden="true">${kidsHtml}</div>`);
      }
      if (!tabbed && entries.length > shown) cells.push(`<div class="mk-ghost mk-ghost-more" aria-hidden="true">Entries ${shown + 1} to ${entries.length} show in See it as it will look.</div>`);
      out.push(`<div class="${P}-${i.id} ${P}-list${tabbed ? ` ${P}-tabbed` : ""}"${mark(i)}>${cells.join("")}</div>`);
      continue;
    }
    if (splitMemberList && memberListBox(i)) {
      // Jcink repeats the Member List Row template where this placeholder sits. The row is one
      // card built from the first entry, with Jcink's row macros for member data.
      out.push(`${post ? pad(2) : ""}<div class="${P}-${i.id} ${P}-list"><% MEMBERLIST_ROWS %></div>`);
      const rowKids = inner.map((k) => pieceEl(k, i.repeat!.entries[0], null, true, true));
      memberRow = post
        ? `<div class="${P}-entry">\n${rowKids.map((s) => `${pad(1)}${s}`).join("\n")}\n</div>`
        : `<div class="${P}-entry">${rowKids.join("")}</div>`;
      continue;
    }
    if (post) {
      // Lists in a post template get one entry per block, with no notes repeated for each entry.
      const entries = i.repeat.entries
        .map((e) => {
          const cells = inner.map((k) => `${pad(4)}${pieceEl(k, e)}`).join("\n");
          return `${pad(3)}<div class="${P}-entry">${cells ? `\n${cells}\n${pad(3)}` : ""}</div>`;
        })
        .join("\n");
      out.push(`${pad(2)}<div class="${P}-${i.id} ${P}-list">${entries ? `\n${entries}\n${pad(2)}` : ""}</div>`);
      continue;
    }
    const entries = i.repeat.entries.map((e) => `<div class="${P}-entry">${inner.map((k) => pieceEl(k, e)).join("")}</div>`).join("");
    out.push(`<div class="${P}-${i.id} ${P}-list">${entries}</div>`);
  }
  css.push(`@media (min-width: ${MAKER_PHONE + 1}px) {\n${desk.map((d) => `  ${d}`).join("\n")}\n}`);
  css.push(`@media (max-width: ${MAKER_PHONE}px) {\n  .${P}-grid, .${P}-box, .${P}-entry { display: flex; flex-direction: column; gap: 8px; }\n  .${P}-list { grid-template-columns: 1fr !important; }\n  .${P} img { height: auto; aspect-ratio: 1; }\n}`);
  const hasScript = t.items.some((i) => i.kind === "search" || i.kind === "sort" || i.kind === "groupbuttons" || i.kind === "tabs");
  const script = hasScript && !opts.edit ? listScript(P) : "";
  const credit = t.noCredit ? "" : `<div class="${P}-credit"><a href="https://musewith.app">made with MuseWith</a></div>`;
  const html = post
    ? `<div class="${P}">\n${pad(1)}<div class="${P}-grid">\n${out.join("\n")}\n${pad(1)}</div>\n${credit ? `${pad(1)}${credit}\n` : ""}</div>`
    : `<div class="${P}"><div class="${P}-grid">${out.join("")}</div>${credit}</div>`;
  const styles = css.join("\n");
  // A short guide at the top of a copied post template points to the notes inside.
  const guide = notesOn && noted ? "<!-- EDIT HERE: look for the TEXT, IMAGE, BARS and BUTTON notes below. -->\n" : "";
  const inner = `<style>\n${styles}\n</style>\n${guide}${html}${script ? `\n<script>${script}</script>` : ""}`;
  if (splitMemberList) {
    // Both parts go in Admin CP, Skins and Templates, HTML Templates, so neither takes a
    // [dohtml] wrapper.
    return { css: styles, html, code: inner, script, memberList: { header: inner, rows: memberRow } };
  }
  return { css: styles, html, code: t.kind === "post" ? `[dohtml]\n${inner}\n[/dohtml]` : inner, script };
}

// Removes HTML comments from printed code, keeping Jcink's member list macros like
// <!-- |name| -->. The [dohtml] tags hide CSS comments, but HTML comments can break a Jcink
// post, so the code window has a button that calls this before copy or download.
export function stripHtmlComments(code: string): string {
  const keep = "(?!\\s*\\|[^|>]+\\|\\s*-->)";
  return code
    .replace(new RegExp(`^[ \\t]*<!--${keep}[\\s\\S]*?-->[ \\t]*\\r?\\n?`, "gm"), "")
    .replace(new RegExp(`<!--${keep}[\\s\\S]*?-->`, "g"), "");
}

// Search, sort, group buttons and tabs for lists (TM4): they read the words each entry shows,
// never the board. No one-letter name before a ")": Jcink turns "b)" and the like into smileys
// (jcinkProblems). Tabs make one tab per entry and show one entry at a time. Sort reorders each
// list box by the words a piece shows.
function listScript(P: string): string {
  return `(function(){document.querySelectorAll(".${P}").forEach(function(root,r){
var C="${P}";
var states=[];
function target(el){var w=el;while(w&&w.getAttribute&&!w.getAttribute("data-mw-for"))w=w.parentNode;var id=w&&w.getAttribute?w.getAttribute("data-mw-for"):null;return id?root.querySelector("."+C+"-"+id):null;}
function stateFor(el){if(!el)return null;for(var i=0;i<states.length;i++){if(states[i].el===el)return states[i];}var s={el:el,entries:[].slice.call(el.children),order:[].slice.call(el.children),q:[],g:"",sort:"",dir:1,active:null,tabCount:0,sync:[]};states.push(s);return s;}
function hide(e,yes){e.hidden=yes;if(yes)e.style.setProperty("display","none","important");else e.style.removeProperty("display");}
function groupsOf(e){var ts=e.querySelectorAll("[data-group],."+C+"-group"),out=[];for(var j=0;j<ts.length;j++){var n=ts[j].getAttribute("data-group")||ts[j].textContent.trim();if(n&&out.indexOf(n)<0)out.push(n);}return out;}
function show(s){s.entries.forEach(function(e){var t=e.textContent.toLowerCase();var gs=groupsOf(e);var ok=!s.g||gs.indexOf(s.g)>=0;for(var i=0;ok&&i<s.q.length;i++){if(s.q[i]&&t.indexOf(s.q[i])<0)ok=false;}if(s.active)ok=ok&&e===s.active;hide(e,!ok);});}
root.querySelectorAll("input."+C+"-search").forEach(function(inp){var s=stateFor(target(inp));if(!s)return;var slot=s.q.length;s.q.push("");inp.addEventListener("input",function(){s.q[slot]=inp.value.toLowerCase().trim();show(s);});});
root.querySelectorAll("."+C+"-groups").forEach(function(box){var s=stateFor(target(box));if(!s)return;var seen=[];s.entries.forEach(function(e){groupsOf(e).forEach(function(n){if(seen.indexOf(n)<0)seen.push(n);});});[box.getAttribute("data-mw-all")||"All"].concat(seen).forEach(function(n,k){var btn=document.createElement("button");btn.type="button";btn.textContent=n;btn.setAttribute("aria-pressed",k?"false":"true");btn.addEventListener("click",function(){s.g=k?n:"";box.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===btn?"true":"false");});show(s);});box.appendChild(btn);});});
function key(e,id){var el=e.getElementsByClassName(C+"-"+id)[0];return el?el.textContent.trim().toLowerCase():"";}
function sortList(s){var es=s.sort?s.entries.slice():s.order.slice();if(s.sort)es.sort(function(a,d){return key(a,s.sort).localeCompare(key(d,s.sort),undefined,{numeric:true})*s.dir;});es.forEach(function(e){s.el.appendChild(e);});}
root.querySelectorAll("select."+C+"-sort").forEach(function(sel){var s=stateFor(target(sel));if(!s)return;s.dir=sel.getAttribute("data-mw-dir")==="desc"?-1:1;sel.addEventListener("change",function(){s.sort=sel.value;sortList(s);show(s);});});
root.querySelectorAll("."+C+"-tabs[role='tablist']").forEach(function(bar){var s=stateFor(target(bar));if(!s||!s.entries.length)return;s.tabCount++;var n=s.tabCount;s.el.classList.add(C+"-tabbed");function title(e,n){var els=e.querySelectorAll("[data-mw-text]");for(var i=0;i<els.length;i++){var t=els[i].textContent.trim().slice(0,80);if(t)return t;}return (bar.getAttribute("data-mw-tab")||"Tab")+" "+(n+1);}var tabs=[];function pick(n){s.active=s.entries[n];s.sync.forEach(function(f){f(n);});show(s);}s.entries.forEach(function(e,i){if(!e.id){e.id=C+"-"+r+"-"+n+"-"+i;e.setAttribute("role","tabpanel");e.setAttribute("tabindex","0");}var btn=document.createElement("button");btn.type="button";btn.className=C+"-tab";btn.setAttribute("role","tab");btn.id=e.id+"-tab-"+n;if(!e.getAttribute("aria-labelledby"))e.setAttribute("aria-labelledby",btn.id);btn.setAttribute("aria-controls",e.id);btn.setAttribute("aria-selected",i?"false":"true");btn.tabIndex=i?-1:0;btn.textContent=title(e,i);btn.addEventListener("click",function(){pick(i);});btn.addEventListener("keydown",function(ev){var x=ev.key==="ArrowRight"?i+1:ev.key==="ArrowLeft"?i-1:null;if(x===null)return;x=(x+s.entries.length)%s.entries.length;pick(x);tabs[x].focus();});bar.appendChild(btn);tabs.push(btn);});s.sync.push(function(k){tabs.forEach(function(t,i){t.setAttribute("aria-selected",i===k?"true":"false");t.tabIndex=i===k?0:-1;});});});
states.forEach(function(s){if(s.entries.length&&s.el.classList.contains(C+"-tabbed"))s.active=s.entries[0];show(s);});
});})();`;
}

// The next free id.
export function nextId(t: TemplateSpec): string {
  let n = 1;
  for (const i of t.items) n = Math.max(n, Number(i.id.slice(1)) + 1);
  return `i${n}`;
}
// The lowest row a new piece can take inside a frame without covering another piece there.
export function freeRow(t: TemplateSpec, within: Frame | null): number {
  const parents = parentsOf(t.items);
  let y = within ? within.y : 0;
  for (const i of t.items) {
    if (within ? inside(i.frame, within) && !(i.frame.x === within.x && i.frame.y === within.y && i.frame.w === within.w && i.frame.h === within.h) : !parents.has(i.id)) y = Math.max(y, i.frame.y + i.frame.h);
  }
  return y;
}
// Adds a piece: inside the picked box when there is room, else under everything.
export function addPiece(t: TemplateSpec, kind: string, box: Item | null): { t: TemplateSpec; id: string } {
  const k = PIECES[kind];
  if (!k) throw new Error(`Unknown piece ${kind}`);
  const id = nextId(t);
  const item: Item = { id, kind, frame: { x: 0, y: 0, w: k.w * FINE, h: k.h } };
  if (kind === "listbox") {
    item.repeat = { cols: 1, entries: [{}] };
    item.box = { fill: "panel" };
  }
  if (kind === "box") item.box = { fill: "panel" };
  // A new button starts as the accent pill it always printed, written out so every button
  // control can change it. Old saves without a box keep the base pill rule.
  if (BUTTON_KINDS.has(kind)) item.box = { fill: "accent", radius: 200 };
  if (kind === "frame") item.shape = structuredClone(SHAPE_STARTS.arch!.shape);
  // Search, sort, group buttons and tabs work on a whole list, so they never go inside one.
  const listTools = kind === "search" || kind === "sort" || kind === "groupbuttons" || kind === "tabs";
  if (box && isBox(box) && !isBox(item) && !(box.repeat && listTools)) {
    const w = Math.min(k.w * FINE, box.frame.w);
    const y = freeRow(t, box.frame);
    item.frame = { x: box.frame.x, y, w, h: k.h };
    const grow = y + k.h - (box.frame.y + box.frame.h);
    const items = t.items.map((i) => (i.id === box.id && grow > 0 ? { ...i, frame: { ...i.frame, h: i.frame.h + grow } } : i));
    return { t: { ...t, items: [...items, item] }, id };
  }
  item.frame.y = freeRow(t, null);
  return { t: { ...t, items: [...t.items, item] }, id };
}
// Moves or resizes an item. A box carries the pieces that ride on it, unless keepRiders is set
// (a resize from the maker's left or top corner keeps them where they are).
export function setFrame(t: TemplateSpec, id: string, f: Frame, opts: { keepRiders?: boolean } = {}): TemplateSpec {
  const it = t.items.find((i) => i.id === id);
  if (!it) return t;
  const x = Math.max(0, Math.min(MAKER_COLS - FINE, f.x));
  let w = Math.max(FINE, Math.min(MAKER_COLS - x, f.w));
  w -= w % FINE;
  const y = Math.max(0, Math.min(MAKER_ROWS_MAX, f.y));
  const h = Math.max(1, Math.min(MAKER_ROWS_MAX, f.h));
  const dx = x - it.frame.x;
  const dy = y - it.frame.y;
  const moving = dx || dy;
  const riders = isBox(it) && moving && !opts.keepRiders ? new Set([...parentsOf(t.items)].filter(([, b]) => b === id).map(([k]) => k)) : new Set<string>();
  const out: TemplateSpec = {
    ...t,
    items: t.items.map((i) => {
      if (i.id === id) return { ...i, frame: { x, y, w, h } };
      if (riders.has(i.id)) return { ...i, frame: { ...i.frame, x: Math.max(0, Math.min(MAKER_COLS - i.frame.w, i.frame.x + dx)), y: Math.max(0, i.frame.y + dy) } };
      return i;
    }),
  };
  // Moving a piece out of a list drops its entry words, so saves do not keep orphans.
  return isBox(it) ? out : pruneEntries(out);
}
// The width of a piece in px on its real grid. A piece in a list entry shares the entry's
// width, so its columns are narrower than the page's columns by the list's column count.
export function pieceWidthPx(t: TemplateSpec, it: Item): number {
  const pid = parentsOf(t.items).get(it.id);
  const box = pid ? t.items.find((x) => x.id === pid) : undefined;
  const cols = box?.kind === "listbox" ? Math.max(1, box.repeat?.cols ?? 1) : 1;
  return (it.frame.w * colPx(t.kind)) / cols;
}
// Match frame image shape: the piece height that gives a framed picture the frame image's
// width and height. Inside a box the box grows down when needed, so a framed picture on a list
// stays on the list and repeats in every entry.
export function matchFrameShape(t: TemplateSpec, id: string, imgW: number, imgH: number): TemplateSpec {
  const it = t.items.find((i) => i.id === id);
  if (!it || it.kind !== "framer" || !imgW || !imgH) return t;
  const rows = Math.max(1, Math.round(pieceWidthPx(t, it) / (imgW / imgH) / MAKER_ROW));
  const pid = parentsOf(t.items).get(id);
  const box = pid ? t.items.find((x) => x.id === pid) : undefined;
  // Grow the box first, so the piece never leaves it and a list keeps every entry's words.
  let out = t;
  if (box) {
    const needH = it.frame.y + rows - box.frame.y;
    if (needH > box.frame.h) out = setFrame(out, box.id, { ...box.frame, h: needH });
  }
  return setFrame(out, id, { ...it.frame, h: rows });
}
// Moves several picked pieces together by one step, clamped so none leaves the grid or changes
// width. A picked box carries its own pieces, so a piece inside a picked box is not moved twice.
export function moveItems(t: TemplateSpec, ids: string[], dx: number, dy: number): TemplateSpec {
  const parents = parentsOf(t.items);
  const picked = new Set(ids);
  const move = ids.filter((id, n) => ids.indexOf(id) === n && t.items.some((i) => i.id === id) && !picked.has(parents.get(id) ?? ""));
  if (!move.length) return t;
  const frames = move.map((id) => t.items.find((i) => i.id === id)!.frame);
  const minDx = Math.max(...frames.map((f) => -f.x));
  const maxDx = Math.min(...frames.map((f) => MAKER_COLS - (f.x + f.w)));
  const minDy = Math.max(...frames.map((f) => -f.y));
  const maxDy = Math.min(...frames.map((f) => MAKER_ROWS_MAX - (f.y + f.h)));
  const mx = Math.max(minDx, Math.min(maxDx, Math.round(dx)));
  const my = Math.max(minDy, Math.min(maxDy, Math.round(dy)));
  if (!mx && !my) return t;
  let next = t;
  for (const id of move) {
    const it = next.items.find((i) => i.id === id)!;
    next = setFrame(next, id, { ...it.frame, x: it.frame.x + mx, y: it.frame.y + my });
  }
  return next;
}
// Copies a piece, or a box with its pieces, just under the original. A list box's entries
// follow the copy, keyed to the new pieces.
export function copyItem(t: TemplateSpec, id: string): { t: TemplateSpec; id: string } | null {
  const it = t.items.find((i) => i.id === id);
  if (!it) return null;
  const parents = parentsOf(t.items);
  const riders = isBox(it) ? t.items.filter((i) => parents.get(i.id) === id).sort(byReading) : [];
  const copied = new Set([it.id, ...riders.map((r) => r.id)]);
  // Just under the original, or below everything when that spot is taken. A copy never lands
  // on a list tool below its list box, which would move the tool to the copy.
  let top = Math.min(MAKER_ROWS_MAX - it.frame.h, it.frame.y + it.frame.h);
  const overlaps = (y: number) => t.items.some((o) => !copied.has(o.id) && o.frame.x < it.frame.x + it.frame.w && it.frame.x < o.frame.x + o.frame.w && o.frame.y < y + it.frame.h && y < o.frame.y + o.frame.h);
  if (overlaps(top)) {
    top = 0;
    for (const o of t.items) if (!copied.has(o.id)) top = Math.max(top, o.frame.y + o.frame.h);
    top = Math.min(top, MAKER_ROWS_MAX - it.frame.h);
  }
  const dy = top - it.frame.y;
  const items = t.items.slice();
  const shift = (src: Item, nid: string): Item => ({ ...structuredClone(src), id: nid, frame: { ...src.frame, y: src.frame.y + dy } });
  const ids = new Map<string, string>();
  const copy = shift(it, nextId({ ...t, items }));
  ids.set(it.id, copy.id);
  items.push(copy);
  for (const k of riders) {
    const nid = nextId({ ...t, items });
    ids.set(k.id, nid);
    items.push(shift(k, nid));
  }
  if (it.repeat && riders.length) {
    const remapKey = (key: string) => {
      const dot = key.indexOf(".");
      const base = dot < 0 ? key : key.slice(0, dot);
      return (ids.get(base) ?? base) + (dot < 0 ? "" : key.slice(dot));
    };
    const remapEntry = (e: Record<string, string>) => Object.fromEntries(Object.entries(e).map(([key, v]) => [remapKey(key), v]));
    copy.repeat = { cols: it.repeat.cols, entries: it.repeat.entries.map(remapEntry) };
  }
  return { t: { ...t, items }, id: copy.id };
}
// Drops list entry keys for pieces that are no longer in the list, so saves stay small.
function pruneEntries(t: TemplateSpec): TemplateSpec {
  const parents = parentsOf(t.items);
  let any = false;
  const items = t.items.map((i) => {
    if (i.kind !== "listbox" || !i.repeat) return i;
    const kids = new Set([...parents].filter(([, b]) => b === i.id).map(([k]) => k));
    let changed = false;
    const entries = i.repeat.entries.map((e) => {
      const kept = Object.entries(e).filter(([key]) => key === "mid" || kids.has(key.split(".")[0]!));
      if (kept.length === Object.keys(e).length) return e;
      changed = true;
      return Object.fromEntries(kept);
    });
    if (!changed) return i;
    any = true;
    return { ...i, repeat: { ...i.repeat, entries } };
  });
  return any ? { ...t, items } : t;
}
// Takes an item out. A box takes its riders with it, and list entries drop keys for it.
export function removeItem(t: TemplateSpec, id: string): TemplateSpec {
  const it = t.items.find((i) => i.id === id);
  if (!it) return t;
  const gone = new Set([id]);
  if (isBox(it)) for (const [k, b] of parentsOf(t.items)) if (b === id) gone.add(k);
  return pruneEntries({ ...t, items: t.items.filter((i) => !gone.has(i.id)) });
}
// The columns of a list's table: what each piece in its entry holds.
export function listColumns(t: TemplateSpec, boxId: string): { key: string; label: string }[] {
  const parents = parentsOf(t.items);
  const cols: { key: string; label: string }[] = [];
  for (const i of t.items.filter((x) => parents.get(x.id) === boxId).sort(byReading)) {
    const k = PIECES[i.kind]!;
    if (k.holds === "words" || k.holds === "lines") cols.push({ key: i.id, label: k.label });
    if (k.holds === "picture") cols.push({ key: `${i.id}.src`, label: `${k.label} address` });
    if (k.holds === "link") cols.push({ key: i.id, label: `${k.label} words` }, { key: `${i.id}.href`, label: `${k.label} address` });
    if (k.holds === "member" && !cols.some((c) => c.key === "mid")) cols.push({ key: "mid", label: "Member number" });
  }
  return cols;
}
// Splits tab, comma or pipe separated text into rows. Quotes keep a delimiter or newline inside
// one cell, and two quotes in a row become one quote. A UTF-8 byte order mark is dropped.
function tableRows(text: string): string[][] {
  const clean = text.replace(/^\uFEFF/, "");
  const delim = clean.includes("\t") ? "\t" : clean.includes("|") ? "|" : clean.includes(",") ? "," : "";
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let n = 0; n < clean.length; n++) {
    const ch = clean[n]!;
    if (quoted) {
      if (ch === '"') {
        if (clean[n + 1] === '"') {
          cell += '"';
          n++;
        } else quoted = false;
      } else cell += ch;
      continue;
    }
    if (ch === '"' && !cell.trim()) {
      quoted = true;
      cell = "";
    } else if (ch === delim) {
      row.push(cell.trim());
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && clean[n + 1] === "\n") n++;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows.slice(0, MAKER_ENTRIES_MAX + 1);
}
const normHead = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
// A pasted or imported list: one entry per line, its fields split by tabs, commas or " | " in the
// table's order. A first row that matches the column labels is used as a header, even when its
// columns are in another order. Spreadsheet files (CSV and TSV) use the same reader.
export function pasteEntries(text: string, cols: { key: string; label?: string }[]): Record<string, string>[] {
  const rows = tableRows(text);
  if (!rows.length) return [];
  const labels = cols.map((c) => normHead(c.label ?? ""));
  const header = rows[0]!;
  const isHeader = header.some((cell) => cell.trim()) && header.every((cell) => !cell.trim() || cols.some((c, n) => normHead(cell) === labels[n]));
  const data = isHeader ? rows.slice(1) : rows;
  const indexOf = (n: number) => {
    if (!isHeader) return n;
    // A named column that is not in the file stays empty, so other named columns never shift.
    return header.findIndex((cell) => labels[n] && normHead(cell) === labels[n]);
  };
  return data.slice(0, MAKER_ENTRIES_MAX).map((parts) => {
    const e: Record<string, string> = {};
    cols.forEach((c, n) => {
      const raw = (parts[indexOf(n)] ?? "").trim();
      const v = c.key === "mid" ? raw.replace(/\D/g, "").slice(0, 9) : raw;
      if (v) e[c.key] = v;
    });
    return e;
  });
}

// ---------- Visual looks, alignment, advice and test entries ----------

const BOX_STYLE_KEYS = ["fill", "line", "lineW", "lineStyle", "sides", "radius", "shadow", "gradTo", "gradAngle"] as const;
export interface ItemLook {
  st?: PieceStyle;
  box?: BoxStyle;
}
// The visual look of a piece: its own style and the style part of a box (not its shape or picture).
export function itemLook(it: Item): ItemLook {
  const look: ItemLook = {};
  if (it.st) look.st = structuredClone(it.st);
  if (it.box) {
    const b: BoxStyle = {};
    for (const k of BOX_STYLE_KEYS) if (it.box[k] !== undefined) (b as Record<string, unknown>)[k] = it.box[k];
    if (Object.keys(b).length) look.box = b;
  }
  return look;
}
// Applies a copied look to a piece. Boxes take box style, buttons take button and words style,
// and words, pictures and shapes take piece style. A look from one family works on another.
export function applyLook(target: Item, look: ItemLook): Item {
  const out = structuredClone(target);
  const fromSt = look.st;
  const fromBox = look.box;
  const boxFromSt = (): BoxStyle => {
    const b: BoxStyle = {};
    if (!fromSt) return b;
    if (fromSt.bg !== undefined) b.fill = fromSt.bg;
    if (fromSt.gradTo !== undefined) b.gradTo = fromSt.gradTo;
    if (fromSt.gradAngle !== undefined) b.gradAngle = fromSt.gradAngle;
    if (fromSt.radius !== undefined) b.radius = fromSt.radius;
    if (fromSt.border !== undefined) b.line = fromSt.border;
    if (fromSt.borderW !== undefined) b.lineW = fromSt.borderW;
    if (fromSt.borderStyle !== undefined) b.lineStyle = fromSt.borderStyle;
    if (fromSt.sides !== undefined) b.sides = structuredClone(fromSt.sides);
    if (fromSt.shadow) b.shadow = true;
    return b;
  };
  const stFromBox = (): PieceStyle => {
    const s: PieceStyle = {};
    if (!fromBox) return s;
    if (fromBox.fill !== undefined) s.bg = fromBox.fill;
    if (fromBox.gradTo !== undefined && s.bg !== undefined && s.bg !== "none") s.gradTo = fromBox.gradTo;
    if (fromBox.gradAngle !== undefined) s.gradAngle = fromBox.gradAngle;
    if (fromBox.radius !== undefined) s.radius = fromBox.radius;
    if (fromBox.line !== undefined) s.border = fromBox.line;
    if (fromBox.lineW !== undefined) s.borderW = fromBox.lineW;
    if (fromBox.lineStyle !== undefined) s.borderStyle = fromBox.lineStyle;
    if (fromBox.sides !== undefined) s.sides = structuredClone(fromBox.sides);
    if (fromBox.shadow) s.shadow = true;
    return s;
  };
  if (isBox(out)) {
    const b: BoxStyle = {};
    if (out.box?.picture) b.picture = out.box.picture;
    if (out.box?.shape) b.shape = structuredClone(out.box.shape);
    Object.assign(b, structuredClone(fromBox ?? boxFromSt()));
    if (Object.keys(b).length) out.box = b;
    else delete out.box;
    return out;
  }
  if (BUTTON_KINDS.has(out.kind)) {
    const s: PieceStyle = {};
    for (const k of ["color", "hoverBg", "hoverColor", "size", "bold", "italic", "upper", "font", "align", "lineH", "track", "pad", "padX", "full"] as const) {
      if (fromSt?.[k] !== undefined) (s as Record<string, unknown>)[k] = fromSt[k];
    }
    if (Object.keys(s).length) out.st = s;
    else delete out.st;
    const style = structuredClone(fromBox ?? boxFromSt());
    if (Object.keys(style).length) out.box = style;
    else delete out.box;
    return out;
  }
  if (fromSt) out.st = structuredClone(fromSt);
  else {
    const s = stFromBox();
    if (Object.keys(s).length) out.st = s;
    else delete out.st;
  }
  return out;
}

export type PlaceMode = "left" | "center" | "right";
// Places one piece inside its box, or across the page when it is not in a box. Widths are
// always even, so Center lands exactly on the middle line.
export function placeItem(t: TemplateSpec, id: string, mode: PlaceMode): TemplateSpec {
  const it = t.items.find((i) => i.id === id);
  if (!it) return t;
  const pid = parentsOf(t.items).get(id);
  const holder = pid ? t.items.find((i) => i.id === pid) : null;
  const left = holder ? holder.frame.x : 0;
  const width = holder ? holder.frame.w : MAKER_COLS;
  const want = mode === "left" ? left : mode === "center" ? left + Math.round((width - it.frame.w) / 2) : left + width - it.frame.w;
  const x = Math.max(0, Math.min(MAKER_COLS - it.frame.w, want));
  return setFrame(t, id, { ...it.frame, x });
}

export type AlignMode = "left" | "hcenter" | "right" | "top" | "vmiddle" | "bottom" | "sameW" | "sameH" | "spaceH" | "spaceV";
// Lines up, matches or spaces selected pieces in the same box. Pieces in other boxes stay put.
// The last selected piece is the size reference, and edges use the whole selection.
export function alignItems(t: TemplateSpec, ids: string[], mode: AlignMode): TemplateSpec {
  const parents = parentsOf(t.items);
  const selected = ids.filter((id, n) => ids.indexOf(id) === n && t.items.some((i) => i.id === id));
  if (selected.length < 2 || !t.items.some((i) => i.id === selected[0])) return t;
  const home = parents.get(selected[0]!) ?? null;
  const group = selected.filter((id) => (parents.get(id) ?? null) === home && t.items.find((i) => i.id === id)!.kind !== "listbox");
  if (group.length < 2) return t;
  let next = t;
  const frame = (id: string) => next.items.find((i) => i.id === id)!.frame;
  if (mode === "spaceH" || mode === "spaceV") {
    if (group.length < 3) return t;
    const horizontal = mode === "spaceH";
    const ordered = [...group].sort((a, b) => (horizontal ? frame(a).x - frame(b).x : frame(a).y - frame(b).y));
    const first = frame(ordered[0]!);
    const last = frame(ordered[ordered.length - 1]!);
    const used = ordered.slice(1, -1).reduce((sum, id) => sum + (horizontal ? frame(id).w : frame(id).h), 0);
    const span = horizontal ? last.x - (first.x + first.w) : last.y - (first.y + first.h);
    const gap = Math.floor((span - used) / (ordered.length - 1));
    let pos = (horizontal ? first.x + first.w : first.y + first.h) + gap;
    for (const id of ordered.slice(1, -1)) {
      const f = frame(id);
      next = setFrame(next, id, horizontal ? { ...f, x: pos } : { ...f, y: pos });
      pos += (horizontal ? f.w : f.h) + gap;
    }
    return next;
  }
  const frames = group.map(frame);
  const minX = Math.min(...frames.map((f) => f.x));
  const maxX = Math.max(...frames.map((f) => f.x + f.w));
  const minY = Math.min(...frames.map((f) => f.y));
  const maxY = Math.max(...frames.map((f) => f.y + f.h));
  const ref = frame(group[group.length - 1]!);
  for (const id of group) {
    const f = frame(id);
    const nf = { ...f };
    if (mode === "left") nf.x = minX;
    else if (mode === "right") nf.x = maxX - f.w;
    else if (mode === "hcenter") nf.x = Math.round((minX + maxX - f.w) / 2);
    else if (mode === "top") nf.y = minY;
    else if (mode === "bottom") nf.y = maxY - f.h;
    else if (mode === "vmiddle") nf.y = Math.round((minY + maxY - f.h) / 2);
    else if (mode === "sameW") nf.w = ref.w;
    else if (mode === "sameH") nf.h = ref.h;
    if (nf.x !== f.x || nf.y !== f.y || nf.w !== f.w || nf.h !== f.h) next = setFrame(next, id, nf);
  }
  return next;
}

const channel = (v: number) => {
  const n = v / 255;
  return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
};
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
  };
  const la = lum(a);
  const lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
// Live advice for the buyer: words that are hard to read on their fill, and long unbroken words
// that may spill past a piece's edge. It never blocks a change.
export function designAdvice(t: TemplateSpec): string[] {
  const out: string[] = [];
  const parents = parentsOf(t.items);
  const col = colPx(t.kind);
  const checkPair = (what: string, fg: Role, bgs: Role[], size: number, bold: boolean) => {
    const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    let low = { ratio: 99, bg: bgs[0] ?? "bg" };
    for (const bg of bgs) {
      const ratio = contrast(t.look.colors[fg], t.look.colors[bg]);
      if (ratio < low.ratio) low = { ratio, bg };
    }
    if (low.ratio < need) out.push(`${what}: words and fill are too close (${low.ratio.toFixed(1)}:1). Aim for ${need}:1.`);
  };
  // When the main background is see-through or a picture, words that sit straight on it
  // have no known fill to check, so contrast advice skips them.
  const mainBox = t.look.main;
  const mainFill = mainBox?.fill ?? "bg";
  const mainBg: Role | null = mainBox?.picture || mainFill === "none" ? null : mainFill;
  const mainGrad: Role | null = mainBg && mainBox?.gradTo ? mainBox.gradTo : null;
  for (const i of t.items) {
    if (isBox(i)) continue;
    const k = PIECES[i.kind]!;
    if (k.holds === "none" && !BUTTON_KINDS.has(i.kind)) continue;
    if (k.holds === "picture" || k.holds === "none") continue;
    const st = { ...(k.st ?? {}), ...(i.st ?? {}) };
    if (BUTTON_KINDS.has(i.kind)) {
      const fill = i.box?.fill ?? "accent";
      if (fill !== "none") {
        const bgs: Role[] = [fill, ...(i.box?.gradTo ? [i.box.gradTo] : [])];
        const size = st.size ?? t.look.size;
        checkPair(`${k.label} button`, st.color ?? "panel", bgs, size, st.bold !== false);
        if (i.st?.hoverBg && i.st.hoverBg !== "none") checkPair(`${k.label} button on hover`, i.st.hoverColor ?? st.color ?? "panel", [i.st.hoverBg], size, st.bold !== false);
      }
      continue;
    }
    const parent = parents.get(i.id) ? t.items.find((x) => x.id === parents.get(i.id)) : undefined;
    const box = parent?.box;
    const ownBg = st.bg && st.bg !== "none" ? st.bg : null;
    const boxFill: Role | null = box ? (box.fill === "none" ? mainBg : (box.fill ?? "bg")) : mainBg;
    const bg: Role | null = ownBg ?? boxFill;
    const bgs: Role[] = [];
    if (bg) {
      bgs.push(bg);
      if (ownBg && st.gradTo) bgs.push(st.gradTo);
      else if (!ownBg && box?.gradTo && box.fill && box.fill !== "none") bgs.push(box.gradTo);
      else if (!ownBg && (!box || box.fill === "none") && mainGrad) bgs.push(mainGrad);
    }
    const size = st.size ?? (i.kind === "bars" ? 12 : t.look.size);
    if (bg && i.kind === "bars") checkPair(`${k.label} labels`, st.color ?? "muted", bgs, size, !!st.bold);
    else if (bg) {
      checkPair(k.label, st.color ?? "text", bgs, size, !!st.bold);
      if (i.kind === "facts") checkPair(`${k.label} labels`, st.labelColor ?? "muted", bgs, size, !!st.bold);
    }
    if (k.holds === "words" || k.holds === "lines") {
      const room = Math.max(1, i.frame.w * col - 2 * (st.pad ?? 0));
      const longest = (i.text ?? k.text ?? "").replace(/\*/g, "").split(/\s+/).reduce((a, w) => (w.length > a.length ? w : a), "");
      if (longest.length > 12 && longest.length * size * 0.55 > room) out.push(`${k.label}: the long word "${longest.slice(0, 24)}${longest.length > 24 ? "..." : ""}" will break across lines. Add a space or a shorter word.`);
    }
  }
  // Placeholders to fill before pasting: a Profile or Message button with no member number,
  // or a Link button with no address, prints href="#". A button inside a member list row
  // needs none: Member List Row prints Jcink's id and pm macros for each listed member.
  const memberLists = memberListBoxIds(t);
  for (const i of t.items) {
    const k = PIECES[i.kind]!;
    const opens = i.kind === "profilebtn" ? "profile" : "message form";
    if (i.kind === "button" && !(i.href ?? "").trim()) out.push("Link button: add a link address so the button goes somewhere.");
    if (k.holds !== "member") continue;
    if (parents.has(i.id)) {
      const holder = t.items.find((x) => x.id === parents.get(i.id));
      if (holder && memberLists.has(holder.id)) continue;
      if (holder?.repeat && !holder.repeat.entries.some((e) => (e.mid ?? "").trim())) out.push(`${k.label}: add a member number in the list table so the button opens the ${opens}.`);
    } else if (!(i.member ?? "").trim()) out.push(`${k.label}: add a member number so the button opens the ${opens}.`);
  }
  for (const i of t.items) {
    if (i.kind === "framer" && !(i.frameSrc ?? "").trim()) out.push("Framed picture: add a frame image address so the frame shows over the picture.");
  }
  // Too many fonts slow a template down, since each one loads from Google Fonts.
  const fonts = usedFonts(t).length;
  if (fonts > 4) out.push(`This template uses ${fonts} fonts. Each font adds load time. Try 4 or fewer.`);
  return [...new Set(out)];
}

// Display-only entries for the long-words test switch. It fills each list with three sample
// entries, long enough to show wrapping. The buyer's saved draft never changes.
export function withTestEntries(t: TemplateSpec): TemplateSpec {
  const parents = parentsOf(t.items);
  const names = ["Alexandria Montgomery-Vale", "Bartholomew Featherstonehaugh", "Christopher Ashworth-Longbottom"];
  const faces = ["Anya Taylor-Joy", "Benedict Cumberbatch", "Florence Pugh"];
  const groups = ["Witches", "Hunters", "Scholars"];
  return {
    ...t,
    items: t.items.map((i) => {
      if (i.kind !== "listbox") return i;
      const cols = listColumns(t, i.id);
      if (!cols.length) return i;
      const entries = names.map((name, n) => {
        const e: Record<string, string> = {};
        for (const c of cols) {
          const base = c.key.includes(".") ? c.key.split(".")[0]! : c.key;
          const kind = base === "mid" ? "" : t.items.find((x) => x.id === base)?.kind ?? "";
          const holds = PIECES[kind]?.holds;
          if (c.key === "mid") e.mid = "12";
          else if (c.key.endsWith(".src")) continue;
          else if (c.key.endsWith(".href")) e[c.key] = "#";
          else if (kind === "name") e[c.key] = name;
          else if (kind === "faceclaim") e[c.key] = faces[n]!;
          else if (kind === "group") e[c.key] = groups[n]!;
          else if (kind === "chips") e[c.key] = "Long Location Name, Late Evening, With A Friend";
          else if (holds === "lines" && kind === "facts") e[c.key] = "Played by: A writer with a longer name\nHome: Somewhere far away\nAge: 27";
          else if (holds === "lines") e[c.key] = "A first line with enough words to show wrapping\nA second line\nA third line";
          else e[c.key] = "A longer line of words to show how this entry wraps inside its space.";
        }
        return e;
      });
      return { ...i, repeat: { cols: i.repeat?.cols ?? 1, entries } };
    }),
  };
}


// Match my skin (TM6): the look from a Skin Builder spec, in the theme it opens with. Colors and
// fonts the maker can't use are kept as they are. Returns null when it holds nothing usable.
export function lookFromSkin(skin: unknown, now: Look, fonts: Set<string>): Look | null {
  const t = (skin as { tokens?: { themes?: Record<string, unknown> & { defaultTheme?: string }; typography?: Record<string, unknown> } })?.tokens;
  const theme = t?.themes?.[t.themes.defaultTheme === "dark" ? "dark" : "light"] as Record<string, unknown> | undefined;
  if (!theme) return null;
  const pick = (k: string, fall: string) => (typeof theme[k] === "string" && HEX.test(theme[k] as string) ? (theme[k] as string).toLowerCase() : fall);
  const c = now.colors;
  const font = (v: unknown, fall: string) => (typeof v === "string" && fonts.has(v) ? v : fall);
  const size = t?.typography?.baseSizePx;
  return {
    ...now,
    colors: { bg: pick("background", c.bg), panel: pick("surface", c.panel), text: pick("text", c.text), muted: pick("textMuted", c.muted), accent: pick("accent", c.accent), line: pick("border", c.line) },
    head: font(t?.typography?.headingFont, now.head),
    body: font(t?.typography?.bodyFont, now.body),
    size: typeof size === "number" ? Math.max(13, Math.min(18, Math.round(size))) : now.size,
  };
}

// Starting layouts (TM1, first step): one per template type, built from the maker's own pieces.
// Starting from the free templates themselves waits for their split into pieces.
// Seeds are written in design columns (24 across); frames store fine columns (MAKER_COLS).
type Seed = [kind: string, x: number, y: number, w: number, h: number, extra?: Partial<Item>];
const seedItems = (seeds: Seed[]): Item[] => seeds.map(([kind, x, y, w, h, extra], n) => ({ id: `i${n + 1}`, kind, frame: { x: x * FINE, y, w: w * FINE, h }, ...(extra ?? {}) }));
const listOf = (cols: number, n: number): Item["repeat"] => ({ cols, entries: Array.from({ length: n }, () => ({})) });
export interface Starter {
  label: string;
  kind: "post" | "page";
  items: () => Item[];
  look?: Look; // a free template's own colors and fonts
  free?: boolean; // listed under "Start from a free template"
}
export const STARTERS: Record<string, Starter> = {
  post: {
    label: "Post with a portrait and facts",
    kind: "post",
    items: () => seedItems([["heading", 9, 0, 15, 6, { text: "Character Name" }], ["subheading", 9, 6, 15, 4, { text: "Thread title" }], ["picture", 0, 0, 8, 26], ["facts", 9, 11, 15, 10], ["chips", 9, 22, 15, 4], ["divider", 0, 28, 24, 2], ["posttext", 0, 31, 24, 16]]),
  },
  faceclaims: {
    label: "Face claim list",
    kind: "page",
    items: () => seedItems([["heading", 0, 0, 24, 6, { text: "Face claims", st: { align: "center" } }], ["search", 6, 7, 12, 5], ["groupbuttons", 0, 13, 24, 5], ["listbox", 0, 19, 24, 14, { repeat: listOf(3, 3), box: { fill: "panel" } }], ["avatar", 0, 19, 8, 14, { memberPic: true }], ["faceclaim", 9, 20, 15, 4, { st: { font: "head", size: 18 } }], ["name", 9, 24, 15, 4, { st: { size: 14 } }], ["group", 9, 28, 8, 4]]),
  },
  directory: {
    label: "Member directory",
    kind: "page",
    items: () => seedItems([["heading", 0, 0, 24, 6, { text: "Members", st: { align: "center" } }], ["search", 6, 7, 12, 5], ["listbox", 0, 13, 24, 22, { repeat: listOf(2, 2), box: { fill: "panel", line: "line" } }], ["avatar", 1, 14, 6, 18, { memberPic: true }], ["name", 8, 14, 15, 5], ["occupation", 8, 19, 15, 3], ["facts", 8, 22, 15, 8], ["profilebtn", 8, 30, 7, 4], ["messagebtn", 16, 30, 7, 4]]),
  },
  guidebook: {
    label: "Guidebook",
    kind: "page",
    items: () => seedItems([["heading", 0, 0, 24, 6, { text: "Guidebook", st: { align: "center" } }], ["text", 4, 7, 16, 8], ["box", 0, 16, 12, 22, { box: { fill: "panel" } }], ["subheading", 1, 17, 10, 4, { text: "The world" }], ["text", 1, 21, 10, 16], ["box", 12, 16, 12, 22, { box: { fill: "panel" } }], ["subheading", 13, 17, 10, 4, { text: "Groups" }], ["bullets", 13, 21, 10, 16]]),
  },
  rules: {
    label: "Rules",
    kind: "page",
    items: () => seedItems([["heading", 0, 0, 24, 6, { text: "Rules", st: { align: "center" } }], ["text", 4, 7, 16, 6], ["box", 2, 14, 20, 26, { box: { fill: "panel" } }], ["rules", 3, 15, 18, 24]]),
  },
  portrait: {
    label: "Framed portrait post",
    kind: "post",
    items: () => seedItems([["framer", 3, 0, 18, 24], ["heading", 0, 26, 24, 6, { text: "Character Name" }], ["posttext", 0, 32, 24, 14]]),
  },
};
// The free post templates as starts (TM1, 2026-12-10): each keeps its template's colors and fonts
// (from its variable block and lite.json) and its layout, built from the maker's own pieces.
// Fredoka (Jinglehoof's names) is not in library/fonts.json, so its start uses Nunito.
const lookOf = (c: [string, string, string, string, string, string], head: string, body: string, radius: number, size = 15): Look => ({
  colors: { bg: c[0], panel: c[1], text: c[2], muted: c[3], accent: c[4], line: c[5] },
  head,
  body,
  size,
  radius,
});
const CENTER: PieceStyle = { align: "center" };
const FREE: Record<string, Starter> = {
  mistletoe: {
    label: "Mistletoe",
    kind: "post",
    free: true,
    look: lookOf(["#f8f0e6", "#ecd9d2", "#3a2a2c", "#6b5456", "#6e1f33", "#b8955a"], "Pinyon Script", "Libre Baskerville", 6),
    items: () => seedItems([["picture", 4, 0, 7, 22], ["picture", 13, 0, 7, 22], ["heading", 0, 23, 24, 7, { text: "Character Name", st: { align: "center", size: 40, color: "accent" } }], ["divider", 6, 30, 12, 2], ["chips", 2, 33, 20, 4, { st: CENTER }], ["box", 2, 38, 20, 10, { box: { fill: "panel" } }], ["quote", 3, 40, 18, 6], ["posttext", 0, 49, 24, 16], ["label", 0, 66, 24, 3, { st: { size: 12, color: "muted", align: "center" } }]]),
  },
  jinglehoof: {
    label: "Jinglehoof",
    kind: "post",
    free: true,
    look: lookOf(["#fff7ea", "#f1e2cc", "#4a2e22", "#6e5444", "#c32f38", "#2f6b4f"], "Nunito", "Nunito", 16),
    items: () => seedItems([["box", 0, 0, 24, 2, { box: { fill: "accent" } }], ["picture", 8, 3, 8, 18], ["heading", 0, 22, 24, 6, { text: "Character Name", st: { align: "center", size: 32, bold: true, color: "accent" } }], ["chips", 3, 28, 18, 4, { st: CENTER }], ["box", 4, 33, 16, 10, { box: { fill: "panel" } }], ["bars", 5, 34, 14, 8, { text: "Meter: 70" }], ["posttext", 0, 44, 24, 16], ["label", 0, 61, 24, 3, { st: { size: 12, color: "muted", align: "center" } }]]),
  },
  hearthside: {
    label: "Hearthside",
    kind: "post",
    free: true,
    look: lookOf(["#fbf6ec", "#e9dfcc", "#2a2622", "#5f5649", "#9d2235", "#c9a25a"], "Fraunces", "Karla", 10),
    items: () => seedItems([["picture", 0, 0, 24, 20], ["heading", 0, 21, 15, 6, { text: "Character Name", st: { size: 32 } }], ["box", 16, 21, 8, 8, { box: { fill: "panel", line: "line" } }], ["label", 17, 22, 6, 3, { text: "Label" }], ["subheading", 17, 25, 6, 3, { text: "Name", st: { size: 14, color: "accent" } }], ["divider", 0, 30, 24, 2], ["chips", 0, 33, 24, 4], ["posttext", 0, 38, 24, 16], ["label", 0, 55, 24, 3, { st: { size: 12, color: "muted", align: "center" } }]]),
  },
  afterhours: {
    label: "Afterhours",
    kind: "post",
    free: true,
    look: lookOf(["#121015", "#1c1820", "#e9e4ec", "#aca3b5", "#ff5fae", "#7fd6ff"], "Bebas Neue", "Lora", 0),
    items: () => seedItems([["picture", 0, 0, 24, 22], ["heading", 0, 23, 24, 7, { text: "Character Name", st: { size: 46, upper: true, color: "accent" } }], ["divider", 0, 30, 24, 2], ["subheading", 0, 33, 24, 4, { text: "Mood line" }], ["chips", 0, 37, 24, 4], ["posttext", 0, 42, 24, 16], ["box", 0, 59, 24, 5, { box: { fill: "panel" } }], ["label", 1, 60, 22, 3, { st: { size: 12, color: "muted" } }]]),
  },
  fieldlog: {
    label: "Field Log",
    kind: "post",
    free: true,
    look: lookOf(["#ebe2cc", "#f7f3ea", "#2a2620", "#5a5040", "#9e4520", "#2a2620"], "Special Elite", "Courier Prime", 0, 14),
    items: () => seedItems([["box", 0, 0, 24, 2, { box: { fill: "line" } }], ["box", 0, 3, 9, 26, { box: { fill: "panel", shadow: true } }], ["picture", 1, 4, 7, 24], ["label", 10, 3, 14, 3, { text: "Entry 001" }], ["heading", 10, 6, 14, 6, { text: "Character Name", st: { size: 26 } }], ["facts", 10, 12, 14, 9], ["bars", 10, 21, 14, 8], ["posttext", 0, 31, 24, 16], ["label", 18, 48, 6, 4, { text: "Stamp", st: { size: 14, upper: true, color: "accent", align: "center", font: "head" } }]]),
  },
  parlour: {
    label: "Parlour",
    kind: "post",
    free: true,
    look: lookOf(["#f8f2e4", "#e8dcc4", "#2e2520", "#6a5a4c", "#7b2335", "#a8874f"], "Playfair Display", "EB Garamond", 4, 16),
    items: () => seedItems([["picture", 8, 0, 8, 26], ["heading", 0, 27, 24, 6, { text: "Character Name", st: { align: "center", size: 34, italic: true } }], ["divider", 8, 33, 8, 2], ["chips", 2, 36, 20, 4, { st: CENTER }], ["posttext", 0, 41, 24, 16], ["group", 10, 58, 4, 4, { text: "P", st: { align: "center" } }]]),
  },
  // Free page templates as starts (2026-12-20). Colors and layouts follow the live templates,
  // built from the maker's own pieces. Fonts missing from library/fonts.json use the closest one.
  evergreen: {
    label: "Evergreen",
    kind: "page",
    free: true,
    look: lookOf(["#f3f5f2", "#ffffff", "#1f2a24", "#56625a", "#3d6b55", "#dde3de"], "Fraunces", "Outfit", 16),
    items: () => seedItems([
      ["label", 0, 0, 24, 4, { text: "A face claim list", st: { align: "center", track: 2 } }],
      ["heading", 0, 4, 24, 8, { text: "Face Claims", st: { align: "center", size: 44 } }],
      ["text", 4, 12, 16, 4, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: CENTER }],
      ["search", 6, 17, 12, 3],
      ["groupbuttons", 0, 20, 24, 3],
      ["listbox", 0, 24, 24, 20, { repeat: listOf(3, 3), box: { fill: "panel", line: "line" } }],
      ["avatar", 0, 24, 5, 12, { memberPic: true }],
      ["faceclaim", 6, 24, 18, 4, { st: { color: "accent", font: "head", size: 18 } }],
      ["name", 6, 28, 18, 4, { st: { size: 14 } }],
      ["group", 6, 32, 10, 4],
    ]),
  },
  gaslight: {
    label: "Gaslight",
    kind: "page",
    free: true,
    look: lookOf(["#1d2a23", "#f4ecd8", "#2b2118", "#6b4f2e", "#7a2631", "#d2b375"], "Cormorant Garamond", "Libre Baskerville", 2),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Lorem ipsum", st: { align: "center", color: "line", track: 2 } }],
      ["heading", 0, 3, 24, 8, { text: "Face Claims", st: { align: "center", size: 42, color: "line" } }],
      ["text", 4, 11, 16, 6, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: { align: "center", color: "panel" } }],
      ["search", 6, 18, 12, 4],
      ["listbox", 0, 23, 24, 18, { repeat: listOf(2, 3), box: { fill: "panel", line: "line", lineW: 2 } }],
      ["avatar", 0, 23, 5, 12, { memberPic: true }],
      ["faceclaim", 6, 23, 18, 4, { st: { color: "accent", font: "head", size: 18 } }],
      ["name", 6, 27, 18, 4, { st: { size: 14 } }],
      ["group", 6, 31, 10, 4],
    ]),
  },
  headliner: {
    label: "Headliner",
    kind: "page",
    free: true,
    look: lookOf(["#f6f3ee", "#ffffff", "#1a1a1a", "#5c5650", "#b3261e", "#d4cdc2"], "Bodoni Moda", "Work Sans", 0),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Lorem ipsum", st: { align: "center", track: 2 } }],
      ["heading", 0, 3, 24, 8, { text: "Face Claims", st: { align: "center", size: 44 } }],
      ["text", 4, 11, 16, 4, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: CENTER }],
      ["search", 6, 15, 12, 3],
      ["divider", 0, 19, 24, 1],
      ["listbox", 0, 20, 24, 16, { repeat: listOf(2, 3), box: { fill: "panel", line: "line" } }],
      ["avatar", 0, 20, 4, 10, { memberPic: true }],
      ["faceclaim", 5, 20, 19, 4, { st: { color: "accent", font: "head", size: 18 } }],
      ["name", 5, 24, 19, 4, { st: { size: 14 } }],
      ["group", 5, 28, 10, 4],
    ]),
  },
  nightbloom: {
    label: "Nightbloom",
    kind: "page",
    free: true,
    look: lookOf(["#14111c", "#1e1929", "#ebe5f5", "#b6abcb", "#6fe3c8", "#3a3150"], "Syne", "Manrope", 12),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Lorem ipsum", st: { align: "center", track: 2 } }],
      ["heading", 0, 3, 24, 8, { text: "Face Claims", st: { align: "center", size: 42, color: "accent" } }],
      ["text", 4, 11, 16, 4, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: CENTER }],
      ["search", 6, 16, 12, 3],
      ["groupbuttons", 0, 19, 24, 3],
      ["listbox", 0, 23, 24, 20, { repeat: listOf(3, 3), box: { fill: "panel", line: "line" } }],
      ["avatar", 0, 23, 5, 12, { memberPic: true }],
      ["faceclaim", 6, 23, 18, 4, { st: { color: "accent", font: "head", size: 18 } }],
      ["name", 6, 27, 18, 4, { st: { size: 14 } }],
      ["group", 6, 31, 10, 4],
    ]),
  },
  manifest: {
    label: "Manifest",
    kind: "page",
    free: true,
    look: lookOf(["#0b1220", "#121c2e", "#dce6f2", "#9fb0c6", "#5ce1e6", "#26364f"], "Oxanium", "IBM Plex Sans", 4),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Crew manifest", st: { track: 2 } }],
      ["heading", 0, 3, 24, 6, { text: "Lorem", st: { size: 34, color: "accent" } }],
      ["text", 0, 9, 24, 4, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }],
      ["search", 0, 14, 12, 3],
      ["listbox", 0, 18, 24, 26, { repeat: listOf(2, 2), box: { fill: "panel", line: "line" } }],
      ["avatar", 0, 18, 6, 16, { memberPic: true }],
      ["name", 7, 18, 16, 4, { st: { size: 18, font: "head" } }],
      ["occupation", 7, 22, 16, 3, { st: { color: "accent" } }],
      ["facts", 7, 25, 16, 8],
      ["profilebtn", 7, 33, 7, 4],
      ["messagebtn", 15, 33, 7, 4],
    ]),
  },
  neighborhood: {
    label: "Neighborhood",
    kind: "page",
    free: true,
    look: lookOf(["#f4f1ea", "#ffffff", "#23241f", "#5f6157", "#4d6b57", "#e2ddd1"], "DM Serif Display", "Karla", 12),
    items: () => seedItems([
      ["heading", 0, 0, 24, 7, { text: "Lorem", st: { size: 40 } }],
      ["text", 0, 7, 24, 5, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }],
      ["search", 0, 13, 12, 3],
      ["listbox", 0, 17, 24, 28, { repeat: listOf(2, 2), box: { fill: "panel", line: "line" } }],
      ["avatar", 0, 17, 6, 14, { memberPic: true }],
      ["name", 7, 17, 16, 4, { st: { size: 18, font: "head" } }],
      ["group", 7, 21, 8, 4],
      ["occupation", 7, 25, 16, 3],
      ["facts", 7, 28, 16, 8],
      ["profilebtn", 7, 37, 7, 4],
      ["messagebtn", 15, 37, 7, 4],
    ]),
  },
  wayfarer: {
    label: "Wayfarer",
    kind: "page",
    free: true,
    look: lookOf(["#efe6d2", "#faf5ea", "#2a241a", "#5e5240", "#7a5c17", "#e3d6b8"], "Cinzel", "Alegreya", 6, 16),
    items: () => seedItems([
      ["heading", 0, 0, 24, 7, { text: "Wayfarer", st: { align: "center", size: 40 } }],
      ["text", 4, 7, 16, 4, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: CENTER }],
      ["search", 6, 12, 12, 3],
      ["listbox", 0, 16, 24, 30, { repeat: listOf(3, 3), box: { fill: "panel", line: "line" } }],
      ["group", 0, 16, 24, 3, { st: { align: "center", bg: "accent", color: "panel", font: "head" } }],
      ["avatar", 0, 19, 24, 18, { memberPic: true }],
      ["name", 0, 37, 24, 4, { st: { align: "center", size: 18, font: "head" } }],
      ["occupation", 0, 41, 24, 3, { st: { align: "center", size: 13 } }],
      ["facts", 0, 44, 24, 2],
    ]),
  },
  almanac: {
    label: "Almanac",
    kind: "page",
    free: true,
    look: lookOf(["#2b2a26", "#d9cfb8", "#23211c", "#574f40", "#8e3a1a", "#bfb397"], "Bebas Neue", "Work Sans", 2, 16),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Survival guide", st: { color: "panel", track: 2 } }],
      ["heading", 0, 3, 24, 7, { text: "Lorem ipsum", st: { color: "panel", size: 42 } }],
      ["text", 0, 10, 24, 5, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: { color: "panel" } }],
      ["box", 0, 16, 12, 22, { box: { fill: "panel", line: "line", shadow: true } }],
      ["subheading", 1, 17, 10, 4, { text: "Lorem ipsum", st: { color: "accent" } }],
      ["text", 1, 21, 10, 16, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }],
      ["box", 12, 16, 12, 22, { box: { fill: "panel", line: "line", shadow: true } }],
      ["subheading", 13, 17, 10, 4, { text: "Factions", st: { color: "accent" } }],
      ["bullets", 13, 21, 10, 16, { text: "Lorem ipsum\nDolor sit amet\nConsectetur adipiscing" }],
    ]),
  },
  atlas: {
    label: "Atlas",
    kind: "page",
    free: true,
    look: lookOf(["#173235", "#f7f1e3", "#f7f1e3", "#c9a45c", "#1f6a68", "#c9a45c"], "Crimson Pro", "Work Sans", 6, 17),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Lorem ipsum", st: { color: "muted", track: 2 } }],
      ["heading", 0, 3, 24, 7, { text: "Atlas", st: { color: "panel", size: 42 } }],
      ["text", 0, 10, 24, 5, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: { color: "panel" } }],
      ["box", 0, 16, 12, 24, { box: { fill: "panel", line: "line" } }],
      ["subheading", 1, 17, 10, 4, { text: "The world", st: { color: "accent" } }],
      ["text", 1, 21, 10, 17, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: { color: "bg" } }],
      ["box", 12, 16, 12, 24, { box: { fill: "panel", line: "line" } }],
      ["subheading", 13, 17, 10, 4, { text: "Groups", st: { color: "accent" } }],
      ["bullets", 13, 21, 10, 17, { text: "Lorem ipsum\nDolor sit amet\nConsectetur adipiscing", st: { color: "bg" } }],
    ]),
  },
  veilbound: {
    label: "Veilbound",
    kind: "page",
    free: true,
    look: lookOf(["#0f1424", "#171d33", "#e4e8f2", "#a9b2ca", "#e8c872", "#323c5e"], "Cinzel", "Karla", 10, 16),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Lorem ipsum", st: { align: "center", track: 2 } }],
      ["heading", 0, 3, 24, 8, { text: "Guidebook", st: { align: "center", size: 42, color: "accent" } }],
      ["text", 4, 11, 16, 5, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: CENTER }],
      ["tabs", 0, 17, 24, 4],
      ["listbox", 0, 22, 24, 22, { repeat: listOf(1, 3), box: { fill: "panel", line: "line" } }],
      ["heading", 1, 22, 22, 5, { text: "Lorem ipsum", st: { color: "accent", size: 22, font: "head" } }],
      ["text", 1, 27, 22, 12, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }],
      ["label", 1, 40, 22, 2, { text: "Lorem ipsum", st: { color: "muted" } }],
    ]),
  },
  codex: {
    label: "Codex",
    kind: "page",
    free: true,
    look: lookOf(["#2a1d16", "#f1e7cf", "#f1e7cf", "#9b7a3a", "#8a2a1c", "#9b7a3a"], "Cinzel Decorative", "EB Garamond", 2, 17),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Lorem ipsum", st: { align: "center", color: "line", track: 2 } }],
      ["heading", 0, 3, 24, 8, { text: "Codex", st: { align: "center", size: 40, color: "panel" } }],
      ["text", 4, 11, 16, 5, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", st: { align: "center", color: "muted" } }],
      ["box", 2, 17, 20, 28, { box: { fill: "panel", line: "line", lineW: 2, shadow: true } }],
      ["label", 4, 18, 16, 3, { text: "Chapter I", st: { align: "center", color: "accent", track: 1 } }],
      ["heading", 4, 21, 16, 5, { text: "Lorem ipsum", st: { align: "center", size: 24, color: "bg" } }],
      ["rules", 4, 27, 16, 15, { text: "Lorem ipsum\nSed do eiusmod tempor incididunt ut labore et dolore.\nUt enim ad minim veniam, quis nostrud exercitation.", st: { color: "bg" } }],
      ["label", 4, 43, 16, 2, { text: "Lorem", st: { align: "center", color: "accent" } }],
    ]),
  },
  fineprint: {
    label: "Fine Print",
    kind: "page",
    free: true,
    look: lookOf(["#f5f6fa", "#ffffff", "#1d2030", "#575c70", "#3f4fb8", "#dfe1ea"], "Work Sans", "Open Sans", 10),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Lorem ipsum", st: { track: 1 } }],
      ["heading", 0, 3, 24, 7, { text: "Lorem ipsum", st: { size: 40 } }],
      ["text", 0, 10, 24, 5, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }],
      ["box", 0, 16, 14, 26, { box: { fill: "panel", line: "line" } }],
      ["subheading", 1, 17, 12, 4, { text: "At a glance", st: { color: "accent", size: 14, upper: true, bold: true } }],
      ["bullets", 1, 21, 12, 19, { text: "Lorem ipsum\nDolor sit amet\nConsectetur adipiscing" }],
      ["box", 14, 16, 10, 26, { box: { fill: "panel", line: "line" } }],
      ["subheading", 15, 17, 8, 4, { text: "The rules", st: { color: "accent", size: 14, upper: true, bold: true } }],
      ["rules", 15, 21, 8, 19, { text: "Lorem ipsum\nSed do eiusmod tempor incididunt ut labore et dolore.\nUt enim ad minim veniam, quis nostrud exercitation." }],
    ]),
  },
  protocol: {
    label: "Protocol",
    kind: "page",
    free: true,
    look: lookOf(["#07090d", "#0d1218", "#d5dee8", "#8d9bab", "#5df28f", "#243040"], "Space Mono", "IBM Plex Sans", 8),
    items: () => seedItems([
      ["label", 0, 0, 24, 3, { text: "Lorem", st: { color: "accent" } }],
      ["heading", 0, 3, 24, 7, { text: "Protocol", st: { size: 38, color: "accent" } }],
      ["text", 0, 10, 24, 4, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }],
      ["box", 0, 16, 24, 8, { box: { fill: "panel", line: "line" } }],
      ["subheading", 1, 17, 22, 3, { text: "Warning", st: { color: "accent", size: 12, bold: true } }],
      ["text", 1, 20, 22, 3, { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }],
      ["box", 0, 26, 24, 26, { box: { fill: "panel", line: "line" } }],
      ["subheading", 1, 27, 22, 3, { text: "Rules", st: { color: "accent", size: 12, bold: true } }],
      ["rules", 1, 31, 22, 19, { text: "Lorem ipsum\nSed do eiusmod tempor incididunt ut labore et dolore.\nUt enim ad minim veniam, quis nostrud exercitation." }],
    ]),
  },
};
Object.assign(STARTERS, FREE);
export function starterTemplate(key: string, name = ""): TemplateSpec | null {
  const s = STARTERS[key];
  if (!s) return null;
  const t = emptyTemplate(s.kind, name);
  return { ...t, look: s.look ? structuredClone(s.look) : t.look, items: s.items() };
}
