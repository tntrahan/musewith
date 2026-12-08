// Plain words for why a piece can't go somewhere (free placement plan 5.3). The frame's red
// refusal tag and refused edits use these. Runs in the browser: no zod, no Node imports.
import type { BlockScope } from "../spec/scope";

// What a piece from each template shows, finishing "This piece shows ...".
export const TEMPLATE_WORDS: Record<string, string> = {
  wrapper: "details for the whole page",
  cat_head: "category details",
  subf_head: "subforum details",
  forum_row: "forum details",
  redirect_row: "redirect forum details",
  topic_list_head: "topic list details",
  topic_row: "topic details",
  post_row: "post details",
  mini_profile: "the poster's details",
  profile: "profile details",
  memberlist_head: "member list details",
  memberlist_row: "member details",
  board_stats: "board stats",
};

const FIELD_PLACES = ["wrapper", "profile", "memberlist_row", "mini_profile", "post_row"];
export const CANT = "Can't go here.";

// What the frame knows about a block's scope: where it fits, whether it prints profile fields,
// and whether it holds Jcink tags that only work in the page frame.
export interface ScopeBrief {
  fits: string[];
  fields?: true;
  frame?: true;
}
export type ScopeBriefs = Record<string, ScopeBrief>;

export function briefOf(s: BlockScope): ScopeBrief {
  return { fits: [...s.fits], ...(s.fields.length ? { fields: true as const } : {}), ...(s.macros.some((m) => m.startsWith("<%")) ? { frame: true as const } : {}) };
}

// One short sentence for a block that does not fit a template.
export function reasonFor(b: ScopeBrief, template: string): string {
  if (b.fields && !FIELD_PLACES.includes(template)) return `${CANT} Profile fields only show in posts, profiles, the member list and the page frame.`;
  if (b.frame) return `${CANT} This piece only works in the page frame.`;
  const home = b.fits.find((t) => t !== template) ?? b.fits[0];
  const words = home ? TEMPLATE_WORDS[home] : undefined;
  return words ? `${CANT} This piece shows ${words}.` : `${CANT} This spot does not take this piece.`;
}
