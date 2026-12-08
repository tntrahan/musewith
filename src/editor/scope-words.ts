// Plain words for why a piece can't go somewhere (free placement plan 5.3). The frame's red
// refusal tag and refused edits use these. Runs in the browser: no zod, no Node imports.
import { kindOf, misfit, pieceBlock, type LibraryIndex, type Piece, type SlotDef } from "../spec/arrangement";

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

// Null when the piece fits the slot. Otherwise one short sentence for the buyer.
export function refusal(lib: LibraryIndex, def: SlotDef, p: Piece, homeBlock?: string): string | null {
  if (!misfit(lib, def, p)) return null;
  const block = homeBlock ?? pieceBlock(def, p);
  const s = block ? lib.scope?.[block] : undefined;
  if (!s) return "Can't go here. This spot does not take this piece.";
  if (s.fields.length && !FIELD_PLACES.includes(def.template)) return "Can't go here. Profile fields only show in posts, profiles, the member list and the page frame.";
  if (s.macros.some((m) => m.startsWith("<%"))) return "Can't go here. This piece only works in the page frame.";
  const home = s.fits.find((t) => t !== def.template) ?? s.fits[0];
  const words = home ? TEMPLATE_WORDS[home] : undefined;
  return words ? `Can't go here. This piece shows ${words}.` : `Can't go here. ${kindOf(p.entry)} does not fit this spot.`;
}
