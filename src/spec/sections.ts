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
