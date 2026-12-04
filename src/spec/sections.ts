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
