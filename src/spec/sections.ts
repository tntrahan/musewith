import type { Shape } from "../shapes/shape";
// The major sections of a skin. Each one carries its own share of the
// layout weight in the uniqueness score (CLAUDE.md section 13).
// Kept apart from schema.ts so browser code (the live preview) can use it without zod.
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

// Spots a buyer can give their own font (Tracey, 2026-12-04). Parts mark each spot in their
// templates with the class mw-f-<spot>. Post text uses Jcink's own .postcolor box instead,
// since the quick-edit block must stay exactly as Jcink writes it. A spot with no font of its
// own keeps the font the part already gives it.
export const FONT_SPOTS = {
  board: "Board name",
  nav: "Navigation",
  category: "Category headers",
  forum: "Forum titles",
  topic: "Topic titles",
  postname: "Names on posts",
  posttext: "Post text",
  profilename: "Profile names",
  membername: "Member list names",
} as const;
export type FontSpot = keyof typeof FONT_SPOTS;
export const FONT_SPOT_SELECTORS: Record<FontSpot, string> = {
  board: ".mw-f-board, .mw-f-board a",
  nav: ".mw-f-nav, .mw-f-nav a",
  category: ".mw-f-category, .mw-f-category span",
  forum: ".mw-f-forum, .mw-f-forum a",
  topic: ".mw-f-topic, .mw-f-topic a",
  postname: ".mw-f-postname, .mw-f-postname a",
  posttext: ".postcolor",
  profilename: ".mw-f-profilename",
  membername: ".mw-f-membername, .mw-f-membername a",
};

// Kinds of box a buyer can give their own corner shapes (Tracey, 2026-12-04). Parts mark each
// box's outer element with the class mw-box-<kind>. A corner left unset keeps the part's own
// roundness, so one sharp corner on a post leaves the other three as they were.
export const BOX_KINDS = {
  header: "Header",
  navigation: "Navigation and sidebar",
  category: "Category headers",
  forum: "Forums",
  topic: "Topics in a forum",
  post: "Posts",
  miniprofile: "Mini profiles on posts",
  profile: "Profiles",
  member: "Member list entries",
  stats: "Board stats",
} as const;
export type BoxKind = keyof typeof BOX_KINDS;
export const CORNERS = ["topLeft", "topRight", "bottomRight", "bottomLeft"] as const;
export type Corner = (typeof CORNERS)[number];
export const CORNER_LABELS: Record<Corner, string> = {
  topLeft: "Top left",
  topRight: "Top right",
  bottomRight: "Bottom right",
  bottomLeft: "Bottom left",
};
// Largest corner a slider allows, in px.
export const CORNER_MAX_PX = 120;

// Page width (library part 1, 2026-12-09), a look setting. Boxed keeps the page at 1200 px on
// a card, as every skin was before. Wide and full let the board use more of the screen.
export const PAGE_WIDTHS = ["boxed", "wide", "full"] as const;
export type PageWidth = (typeof PAGE_WIDTHS)[number];
export const PAGE_WIDTH_LABELS: Record<PageWidth, string> = { boxed: "Boxed", wide: "Wide", full: "Full screen" };
// Outer and inner width per choice. Boxed is the base stylesheet's own.
export const PAGE_WIDTH_CSS: Record<PageWidth, [string, string]> = { boxed: ["1200px", "1100px"], wide: ["1600px", "1500px"], full: ["100%", "none"] };

// Size of Jcink's copyright notice (Tracey, 2026-12-09: keep Jcink's size, let buyers make it
// larger). A look setting. Jcink's own is 7.5pt (10px). Smaller is never offered.
export const COPYRIGHT_SIZES = ["jcink", "larger", "largest"] as const;
export type CopyrightSize = (typeof COPYRIGHT_SIZES)[number];
export const COPYRIGHT_SIZE_LABELS: Record<CopyrightSize, string> = { jcink: "Jcink's size", larger: "Larger", largest: "Largest" };
export const COPYRIGHT_SIZE_PX: Record<Exclude<CopyrightSize, "jcink">, number> = { larger: 12, largest: 14 };

// Spots where member pictures show (Tracey, 2026-12-04: avatar settings). Parts mark the
// element around each picture with the class mw-av-<spot>. A spot the buyer leaves alone keeps
// the part's own look. Decorative blurred copies of a picture are never marked.
export const AVATAR_SPOTS = {
  post: "Pictures on posts",
  profile: "Profile pictures",
  member: "Member list pictures",
  small: "Small pictures (menu, last post, topic starter)",
} as const;
export type AvatarSpot = keyof typeof AVATAR_SPOTS;
export const AVATAR_SHAPES = {
  square: "Square corners",
  rounded: "Rounded corners",
  circle: "Circle",
  arch: "Arch (rounded top)",
} as const;
export const AVATAR_FRAMES = {
  none: "No frame",
  thin: "Thin line",
  thick: "Thick line",
  double: "Double line",
  floating: "Floating line",
} as const;
// Frame colors come from the skin's own colors, so they follow every theme.
export const AVATAR_FRAME_COLORS = {
  border: "Strong lines",
  accent: "Accent",
  link: "Links",
  text: "Text",
} as const;
export const AVATAR_FOCUS = { top: "Top", center: "Center", bottom: "Bottom" } as const;


// The light and dark switch: where it sits and what it shows (see toggleSchema).
export const TOGGLE_SPOTS = ["corner", "nav", "header", "footer"] as const;
// Menu icons (Tracey, 2026-12-08: icon buttons with badges are "a preferred stylistic choice on
// many boards"). A look setting for every menu and header link: icons beside the words or icons
// alone, on a tile or not. Left out, menus show words only, as their layout made them.
export const MENU_ICON_SHOWS = { both: "Icons and words", icons: "Icons only" } as const;
export const MENU_ICON_TILES = { none: "No tile", round: "Round tile", soft: "Rounded square", square: "Square tile" } as const;
export const MENU_ICON_SIZE = [14, 32] as const;
export const TOGGLE_LOOKS = ["icon", "words", "both", "switch", "custom"] as const;
// Extra themes (library part 11, 2026-12-09): up to this many named
// themes beyond light and dark. Each is built on light or dark and keeps that theme's
// background, photo, gradient and group colors. Only its colors are its own.
export const EXTRA_THEMES_MAX = 3;
export const EXTRA_THEME_NAME_MAX = 24;
export function isToggleFace(v: string): boolean {
  return /^https:\/\/[^\s"'<>()\\]+$/.test(v) || (v.length <= 12 && !/[<>"'&\\`]/.test(v));
}

// Jcink's buttons (Tracey, 2026-11-30): every button a skin macro prints can show words, an
// emoji, or both, picked per button. A look setting. Words default to Jcink's own labels.
// Emoji come from the buyer, never the AI. "macros" are the skin macros that print the button.
export const BUTTONS = {
  newTopic: { label: "New Topic", macros: ["A_POST"], size: "large" },
  reply: { label: "Add Reply", macros: ["A_REPLY"], size: "large" },
  poll: { label: "New Poll", macros: ["A_POLL"], size: "large" },
  closed: { label: "Closed", macros: ["A_LOCKED_B", "A_POLLONLY_B"], size: "large" },
  fastReply: { label: "Fast Reply", macros: ["T_QREPLY"], size: "large" },
  topicOptions: { label: "Topic Options", macros: ["T_OPTS"], size: "large" },
  addEvent: { label: "Add Event", macros: ["CAL_NEWEVENT"], size: "large" },
  quote: { label: "Quote", macros: ["P_QUOTE"], size: "small" },
  edit: { label: "Edit", macros: ["P_EDIT"], size: "small" },
  delete: { label: "Delete", macros: ["P_DELETE"], size: "small" },
  report: { label: "Report", macros: ["P_REPORT"], size: "small" },
  pm: { label: "PM", macros: ["P_MSG"], size: "small" },
  email: { label: "Email", macros: ["P_EMAIL"], size: "small" },
  website: { label: "Website", macros: ["P_WEBSITE"], size: "small" },
  card: { label: "Card", macros: ["ADDRESS_CARD"], size: "small" },
} as const;
export type ButtonId = keyof typeof BUTTONS;
export const BUTTON_IDS = Object.keys(BUTTONS) as ButtonId[];
export const BUTTON_SHOWS = { words: "Words", emoji: "Emoji", both: "Emoji and words" } as const;
export type ButtonShow = keyof typeof BUTTON_SHOWS;
export const BUTTON_WORDS_MAX = 30;
// An emoji or a few characters: no markup characters.
export function isButtonEmoji(v: string): boolean {
  return v.length >= 1 && v.length <= 12 && !/[<>"'&\\`\s]/.test(v);
}

// Pieces a buyer arranges inside a part's slots (block editor, Tracey 2026-12-05). The part is
// the layout starting point. Each slot holds pieces the buyer can reorder, add and remove.
// A kind can look different from part to part: the part's slot names the block that draws it.
export const BLOCK_KINDS = {
  portrait: "Portrait",
  name: "Character name",
  alias: "Writer's alias",
  group: "Member group",
  fields: "Character facts",
  stats: "Post count",
  date: "Post date",
  links: "Links",
  about: "About",
  history: "History",
  writer: "The writer (OOC)",
  allposts: "All posts link",
  fact: "Your own fact",
  link: "Your own link",
  // Page zones (Tracey, 2026-12-05): pieces of the header and the zones around it.
  image: "Header image",
  boardname: "Board name",
  tagline: "Tagline",
  text: "Your own words",
  quicklinks: "Board links",
  search: "Search bar",
  toggle: "Light and dark switch",
  divider: "Ornament divider",
  // Plain shapes (Tracey, 2026-12-09): colored by Style, placed anywhere the wrapper reaches.
  shaperect: "Box shape",
  shapecircle: "Circle shape",
  shapeline: "Line",
  shapecustom: "Your own shape",
  // Ornament stamps (R12, Tracey 2026-12-10): one part of an ornament each, any family.
  ornline: "Ornament line",
  orncenter: "Ornament centerpiece",
  ornmark: "Ornament mark",
  orncorner: "Ornament corner",
  cattitle: "Category name",
  staff: "Staff team",
  // Menu pieces (Tracey, 2026-12-06): every link and box of a navigation bar.
  heading: "Heading",
  home: "Home link",
  active: "Active topics link",
  newposts: "New posts link",
  members: "Member list link",
  statslink: "Stats link",
  help: "Help link",
  searchlink: "Search page link",
  account: "Account menu",
  settings: "Settings link",
  messages: "Messages link",
  admincp: "Admin CP link",
  modcp: "Mod CP link",
  switcher: "Account switcher",
  logout: "Log out link",
  login: "Log in link",
  register: "Register link",
  // Forum row pieces (2026-12-06).
  forumtitle: "Forum name",
  forumimage: "Forum image",
  namepanel: "Name panel",
  description: "Forum description",
  subforums: "Subforums",
  forumstats: "Topic and reply counts",
  lastpost: "Last post",
  // The last post's bits as pieces of their own (Tracey, 2026-12-07: they couldn't break free
  // from the Last post box). Shared blocks lp-*, in forum rows and topic rows.
  lastavatar: "Last poster's picture",
  lasttopic: "Last post's topic",
  lastby: "Last poster's name",
  lastdate: "Last post's date",
  leader: "Dotted leader line",
  // Topic row pieces (2026-12-06).
  topictitle: "Topic title",
  prefix: "Prefix",
  newmark: "New posts mark",
  modbox: "Moderator checkbox",
  pages: "Page links",
  topicdesc: "Topic description",
  starter: "Started by",
  topicstats: "Reply and view counts",
  replies: "Reply count",
  views: "View count",
  // Board stats pieces (2026-12-06).
  statstitle: "Stats title",
  activity: "Activity box",
  statlinks: "Stats links",
  totalposts: "Total posts",
  totaltopics: "Total topics",
  totalmembers: "Total members",
  onlinecount: "Online now count",
  recordonline: "Most online record",
  onlinelist: "Who is online",
  onlinetoday: "Online today",
  birthdays: "Birthdays",
  newest: "Newest member",
  listlinks: "Online list links",
  stafflink: "Staff list link",
  // Post buttons (2026-12-07): each of Jcink's post buttons is its own piece.
  report: "Report link",
  delete: "Delete button",
  edit: "Edit button",
  quote: "Quote button",
  // Profile header pieces (2026-12-07).
  quoteline: "Quote under the name",
  status: "Online status",
  pm: "Message link",
  filetab: "File tab (group and number)",
  // Topic list and member list headings (2026-12-07).
  listtitle: "Forum title",
  activeusers: "Who is reading",
  sort: "Sort options",
  mltitle: "Directory title",
  mlsearch: "Search form",
  pagestop: "Page links (top)",
  pagesbottom: "Page links (bottom)",
  welcome: "Welcome and picture",
  hits: "Visit count",
  subtitle: "Subforums heading",
  entrytab: "Entry number tab",
  iclabel: "In character label",
  ooclabel: "Out of character label",
  accountfacts: "Played by, joined and last active",
  oocnotes: "Out of character notes",
  linked: "Linked accounts",
  // Bundles split into pieces of their own (2026-12-07 sweep): Started by, forum counts,
  // account facts, the menu welcome. Shared blocks st-*, fr-*, ac-*, wl-*.
  starteravatar: "Topic starter's picture",
  startername: "Topic starter's name",
  startdate: "Date the topic started",
  topiccount: "Topic count",
  forumposts: "Post count (forum)",
  viewing: "Who is viewing count",
  playedby: "Played by",
  joined: "Joined date",
  lastactive: "Last active",
  myavatar: "Your picture (menu)",
  myname: "Welcome with your name",
} as const;

// Bundles a buyer can split in one click (Tracey, 2026-12-08: "still can't separate the Last
// post pieces out of the box from one another"). Each lists its parts in reading order. Only the
// parts the spot takes, and its component doesn't hold yet, are put in its place.
export const SPLITS: Partial<Record<BlockKind, BlockKind[]>> = {
  lastpost: ["lastavatar", "lasttopic", "lastby", "lastdate"],
  starter: ["starteravatar", "startername", "startdate"],
  forumstats: ["topiccount", "forumposts", "viewing"],
  accountfacts: ["playedby", "joined", "lastactive"],
  welcome: ["myavatar", "myname"],
  activity: ["totalposts", "totaltopics", "totalmembers", "newest"],
};
export type BlockKind = keyof typeof BLOCK_KINDS;
// Pieces the buyer makes: a fact shows any custom field under the buyer's own label, a link
// goes where the buyer says with the buyer's words. Each can sit in a slot more than once.
// "text" is a short note in the buyer's own words (a blurb beside the header image, say).
// Plain shapes in Add pieces (Tracey, 2026-12-09), each with its library block.
export const SHAPE_BLOCKS: Readonly<Record<string, string>> = { shaperect: "sh-rect", shapecircle: "sh-circle", shapeline: "sh-line", shapecustom: "sh-custom" };
// Ornament stamps in Add pieces (R12, docs/editor-plan-stamps.md), each with its library block.
export const STAMP_BLOCKS: Readonly<Record<string, string>> = { ornline: "orn-line", orncenter: "orn-center", ornmark: "orn-mark", orncorner: "orn-corner" };
// A stamp's own drawing: another family, design (seed) or detail than the skin's ornaments, and
// which way it points (turn: a line arm flipped is 1, a corner turned 1 to 3 times clockwise).
// Left out, each takes the skin's own.
export const STAMP_FAMILIES = ["botanical", "celestial", "deco", "minimal"] as const;
export const STAMP_FAMILY_WORDS: Record<(typeof STAMP_FAMILIES)[number], string> = { botanical: "Botanical", celestial: "Celestial", deco: "Art Deco", minimal: "Minimal line" };
export const STAMP_SEED_MAX = 999999;
export interface StampSettings {
  family?: (typeof STAMP_FAMILIES)[number];
  seed?: number;
  ornate?: number;
  turn?: number;
}
// A kind that Add pieces borrows from another part always comes as this block: the ornament
// divider as the plain motif, never a part's own line (Tracey, 2026-12-09: it showed no ornament).
export const BORROW_BLOCKS: Readonly<Record<string, string>> = { divider: "hd-divider" };

export const CUSTOM_KINDS = ["fact", "link", "text"] as const;
export type CustomKind = (typeof CUSTOM_KINDS)[number];
// How a buyer's piece looks. Left out, it takes the layout's own style (the part's fact or
// link block). A style swaps in the shared block (library/blocks/fact or link) with that look.
export const FACT_STYLES = { pill: "Pill", box: "Box", line: "Plain line" } as const;
export const LINK_STYLES = { pill: "Pill", button: "Button", text: "Plain text link" } as const;
export type FactStyle = keyof typeof FACT_STYLES;
export type LinkStyle = keyof typeof LINK_STYLES;
export type SlotEntry =
  | string
  | { kind: "fact"; field: number; label: string; style?: FactStyle }
  | { kind: "link"; label: string; href: string; style?: LinkStyle }
  | { kind: "text"; text: string };
export const CUSTOM_LABEL_MAX = 40;
export const FIELD_NUMBER_MAX = 999;
// A link may go to a full https address or a page on the same board.
export function isSafeHref(v: string): boolean {
  return v.length <= 300 && /^(https:\/\/|\/|index\.php|\?)/.test(v) && !/["'<>\s\\`]/.test(v);
}
// The buyer's own words: plain text, no markup. Line breaks stay as typed.
export const TEXT_MAX = 400;
export function isSafeText(v: string): boolean {
  return v.trim().length > 0 && v.length <= TEXT_MAX && !/[<>]/.test(v);
}
export function isSafeLabel(v: string): boolean {
  return v.trim().length > 0 && v.length <= CUSTOM_LABEL_MAX && !/[<>]/.test(v);
}
// Settings for one piece of the layout's own (Tracey, 2026-12-05): which of its facts show,
// and the words beside each. Facts are named by role, as the block marks them ({{label:role|...}}).
export interface PieceSettings {
  hide?: string[];
  labels?: Record<string, string>;
  stamp?: StampSettings; // ornament stamps only
  shape?: Shape; // drawn shapes only (SH2)
}
// Most pieces one slot may hold.
export const SLOT_MAX = 24;
// Colors in one gradient (the backdrop editor).
export const GRADIENT_STOPS_MAX = 5;
// Cover backs: where they are and what can fill them (tokens.covers, src/spec/schema.ts).
export const COVER_SPOTS = ["post", "profile", "header"] as const;
export type CoverSpot = (typeof COVER_SPOTS)[number];
export const COVER_FILLS = ["blur", "field", "image", "color", "gradient", "group"] as const;
export type CoverFill = (typeof COVER_FILLS)[number];
export const COVER_LABELS: Record<CoverSpot, string> = { post: "Behind the portrait on posts", profile: "Behind the portrait on profiles", header: "Behind the header" };
export const COVER_FILL_LABELS: Record<CoverFill, string> = {
  blur: "The portrait again, blurred",
  field: "A picture from each character's profile",
  image: "One picture for everyone",
  color: "A color",
  gradient: "A gradient",
  group: "The member's group color",
};
// The parts that draw each cover back (a test checks the templates match).
export const COVER_PARTS: Record<CoverSpot, { section: "postRow" | "profile" | "header"; parts: string[] }> = {
  post: { section: "postRow", parts: ["postRow.icon", "postRow.jcink", "postRow.side", "postRow.top"] },
  profile: { section: "profile", parts: ["profile.application", "profile.cover", "profile.jcink", "profile.single", "profile.split", "profile.tabbed"] },
  header: { section: "header", parts: ["header.arch", "header.custom", "header.foundation", "header.jcink", "header.hero", "header.overlay", "header.slim", "header.split", "header.tiny", "header.words"] },
};
// The header has no portrait or member, so it takes these only.
export const HEADER_COVER_FILLS: CoverFill[] = ["image", "color", "gradient"];

// ---------- Placement grids (Tracey, 2026-12-07) ----------
// A slot can be a grid: the box is cut into columns and rows, and each piece fills a rectangle
// of cells (src/render/grid.ts). Rows grow with their content, so longer words push things
// down. Phones stack the pieces in reading order. Pieces may overlap: the one with the higher
// layer draws on top (free placement F3). A layout setting.
export const GRID_COLS_MAX = 24; // 12 to start, "Finer grid" doubles it
export const LAYER_MAX = 10; // layers run from -LAYER_MAX to LAYER_MAX, default 0
// Phone order (F9): a place from 0 to PHONE_ORDER_MAX among the box's pieces on phones.
export const PHONE_ORDER_MAX = 99;
// Fine rows (true drag and drop T2, 2026-12-09): a box the buyer dragged in has rows FINE_ROW px
// tall with no gap between them, so a piece can sit at any height, 8 px at a time.
export const GRID_ROWS_MAX = 400;
export const FINE_ROW = 8;
export const GRID_GAP_MAX = 64;
// Canvases (canvas plan, docs/editor-plan-canvas.md, 2026-12-09): one area of one template is one
// canvas. Every piece has its own frame in CANVAS_COLS columns and CANVAS_ROW px rows, so its size
// travels with it. Panels (decorative boxes) take layers below 0, other pieces 0 and up.
// Navigation parts placed freely on a canvas (canvas zones plan, L1a). Every header part is.
// Each needs its starting frames in library/canvases.json (scripts/canvas-layout.ts).
export const NAV_CANVAS_PARTS: readonly string[] = ["navigation.foundation", "navigation.jcink", "navigation.none", "navigation.centered", "navigation.tworows", "navigation.ribbons", "navigation.dropdown", "navigation.tabbed", "navigation.sidebar", "navigation.rail"];
export const canvasReady = (section: string, part: string): boolean => section === "header" || (section === "navigation" && NAV_CANVAS_PARTS.includes(part));
// Names for pieces a part draws itself (menus that open, L1a-3, and a card's own elements, L2).
export const OWN_PIECE_NAMES: Readonly<Record<string, string>> = { post: "Post text and signature", miniprofile: "Mini profile", boardmenu: "Board menu", moremenu: "More menu", tabs: "Tabs", closebutton: "Close button", guestbuttons: "Guest buttons", switchspot: "Account switcher", statsspot: "Stats" };
export const CANVAS_COLS = 48;
export const CANVAS_ROW = FINE_ROW;
export const CANVAS_ROWS_MAX = GRID_ROWS_MAX;
export const CANVAS_PIECES_MAX = 60;
export const CANVAS_DESIGN_WIDTH = 1280;
// A sidebar or the icon rail is a canvas of SIDE_CANVAS_COLS columns (L1b), measured at
// SIDE_DESIGN_WIDTH px. A piece moving between a 48 column canvas and a 12 column one scales.
export const SIDE_CANVAS_COLS = 12;
export const SIDE_DESIGN_WIDTH = 280;
// The design width of a canvas with this many columns.
export const canvasWidth = (cols: number): number => (cols === CANVAS_COLS ? CANVAS_DESIGN_WIDTH : SIDE_DESIGN_WIDTH);
export const PANEL_LAYER = -1;
export const LIVE_ROOM_MAX = 6;
export const GRID_ROW_MIN_MAX = 400;
export const CELL_ALIGNS = ["start", "center", "end"] as const;
export type CellAlign = (typeof CELL_ALIGNS)[number];
export const CELL_X: Record<CellAlign, string> = { start: "Left", center: "Center", end: "Right" };
export const CELL_Y: Record<CellAlign, string> = { start: "Top", center: "Middle", end: "Bottom" };
export interface GridCell {
  c: number; // first column, from 1
  w: number; // columns it spans
  r: number; // first row, from 1
  h: number; // rows it spans
  x?: CellAlign; // where it sits across its cells; left out, it fills them
  y?: CellAlign; // where it sits up and down; left out, it fills them
}

// ---------- Every element, styled (Tracey, 2026-12-06) ----------
// Elements are addressed by src/render/elements.ts. tokens.elements holds each element's look
// (free to change after purchase). Moving elements retired with the editor rebuild (D1).
// <source>@<path>. A copy of a piece (F4) has the source "<block>~n": a style keyed by the plain
// address applies to every copy, one keyed with ~n to that copy only.
export const ELEMENT_ADDRESS = /^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;
export const ELEMENTS_MAX = 600;
// Skin colors an element can use, so it follows the theme. Or a color of its own per theme.
export const ELEMENT_COLORS = {
  text: { label: "Text", css: "var(--color-text)" },
  textMuted: { label: "Quiet text", css: "var(--color-text-light)" },
  accent: { label: "Accent", css: "var(--color-primary)" },
  onAccent: { label: "Text on accent", css: "var(--color-on-primary)" },
  link: { label: "Links", css: "var(--color-link)" },
  background: { label: "Page background", css: "var(--color-bg)" },
  surface: { label: "Panels", css: "var(--color-white)" },
  surfaceAlt: { label: "Boxes", css: "var(--color-accent)" },
  card: { label: "Cards", css: "var(--color-card-bg)" },
  border: { label: "Borders", css: "var(--color-border)" },
  borderStrong: { label: "Strong lines", css: "var(--color-border-dark)" },
  transparent: { label: "See-through", css: "transparent" },
} as const;
export type ElementColorRole = keyof typeof ELEMENT_COLORS;
export const ELEMENT_CASES = { none: "As written", upper: "CAPITALS", lower: "lower case", title: "Each Word Capped", small: "Small capitals" } as const;
export const ELEMENT_ALIGNS = { left: "Left", center: "Center", right: "Right", justify: "Both edges" } as const;
// Every CSS border style (R6, F7). "none" takes away a border the layout has.
export const ELEMENT_BORDERS = { solid: "Solid", dashed: "Dashed", dotted: "Dotted", double: "Double", groove: "Grooved", ridge: "Ridged", inset: "Pressed in", outset: "Raised", none: "No border" } as const;
// Text effects (Tracey, 2026-12-08: an option on any title, never forced). Each is a look
// setting on tokens.elements: a gradient through the letters, an outline and a shadow.
export const ELEMENT_TEXT_SHADOWS = { soft: "Soft", glow: "Glow", offset: "Offset in the accent color", lift: "Lifted" } as const;
export const ELEMENT_STROKE_MAX = 4;
// Shaped edges and textures (Tracey, 2026-12-08: "shaping and texture are some of the ways
// that skins stand out from the crowd"). Our own shapes and patterns, drawn in
// src/render/element-style.ts. A look setting, off until the buyer sets it.
export const ELEMENT_EDGES = { wave: "Waves", scallop: "Scallops", zigzag: "Zigzag", torn: "Torn paper", steps: "Notches", drip: "Drips" } as const;
export const ELEMENT_EDGE_SIDES = { bottom: "Bottom", top: "Top", both: "Top and bottom" } as const;
export const ELEMENT_EDGE_SIZE = [4, 48] as const;
export const ELEMENT_TEXTURES = { dots: "Dots", lines: "Fine lines", stripes: "Wide stripes", grid: "Grid", crosshatch: "Crosshatch", grain: "Paper grain" } as const;
export const ELEMENT_SIDES = ["all", "top", "right", "bottom", "left"] as const;
export const ELEMENT_SIZE = [12, 120] as const;
// Pictures (Tracey, 2026-12-07: "edit the shape and size of images"). Any element that shows a
// picture (an img, a box holding one, or a background image) can take a shape, a width and
// what stays in view. A look setting, free after purchase.
export const ELEMENT_RATIOS = { square: "Square", portrait: "Tall (3 by 4)", tall: "Taller (2 by 3)", landscape: "Wide (4 by 3)", wide: "Wider (16 by 9)", banner: "Banner (3 by 1)", circle: "Circle", free: "Its own shape" } as const;
export const ELEMENT_WIDTH = [24, 1200] as const;
export const ELEMENT_FOCUS = { top: "Top", center: "Middle", bottom: "Bottom", left: "Left", right: "Right" } as const;
export const ELEMENT_PAD_MAX = 80;
export const ELEMENT_BORDER_MAX = 20;
// The full style set (free placement plan 5.7, spec version 4).
export const ELEMENT_SHADOWS_MAX = 4;
export const ELEMENT_LAYERS_MAX = 3;
export const ELEMENT_MARGIN_MAX = 80;
export const ELEMENT_BOX_MAX = 2000;
export const ELEMENT_IMAGE_SIZES = { cover: "Fill the box", contain: "Show it whole", auto: "Its own size" } as const;
export const ELEMENT_REPEATS = { none: "Once", both: "Tiled", x: "Across", y: "Down" } as const;
export const ELEMENT_EFFECTS = {
  blur: { label: "Blur", min: 0, max: 20, unit: "px" },
  backdropBlur: { label: "Blur behind it", min: 0, max: 30, unit: "px" },
  // Shape pieces turn all the way round (Tracey, 2026-12-10). The Style card keeps every other
  // element to TILT_MAX.
  rotate: { label: "Tilt", min: -180, max: 180, unit: "°" },
  brightness: { label: "Brightness", min: 50, max: 150, unit: "%" },
  contrast: { label: "Contrast", min: 50, max: 150, unit: "%" },
  saturate: { label: "Color strength", min: 0, max: 200, unit: "%" },
  grayscale: { label: "Gray", min: 0, max: 100, unit: "%" },
  sepia: { label: "Sepia", min: 0, max: 100, unit: "%" },
} as const;
export type ElementEffect = keyof typeof ELEMENT_EFFECTS;
export const TILT_MAX = 15;
// An image layer's address: https only.
export function isSafeImageUrl(v: string): boolean {
  return v.length <= 500 && /^https:\/\/[^\s]+$/.test(v) && !/["'<>\\`()]/.test(v);
}
export const ELEMENT_RADIUS_MAX = 200;
