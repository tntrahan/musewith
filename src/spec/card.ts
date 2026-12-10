// Card canvases (canvas zones plan, docs/editor-plan-canvas-zones.md, "Card canvases", L2).
//
// A card template (post_row first) holds live words of unknown length, so it is not one grid.
// It is one card cut into zones, in a fixed order: a top bar, a body of one to three columns side
// by side, a bottom bar. Each zone is a canvas of its own, keyed "<part>/<zone>" in
// spec.layout.canvases, with its own 8 px rows. The bars span the card's CARD_COLS columns. A body
// column's canvas has its share of them as its cols, so a column's width is its cols. A zone is
// shown when its canvas exists. A drop never changes zones: only the buyer's zone edits do.
//
// Live pieces (the post text, the mini profile) grow with their words: in a zone, each live
// piece's last row is the zone's only growing row. No other piece overlaps a live piece or shares
// its last row.
//
// Pure, so the editor, the renderer and the tests share it. Runs in the browser: no zod.

import { CANVAS_COLS } from "./sections";
import { bottom, cleanFrame, colsOf, together, type Canvas, type CanvasFrame, type CanvasPiece } from "./canvas";

export const CARD_COLS = CANVAS_COLS;
export const BAR_ZONES = ["top", "bottom"] as const;
export const BODY_ZONES = ["c1", "c2", "c3"] as const;
export type BodyZone = (typeof BODY_ZONES)[number];
// "mini": a card of its own in another template, the mini profile (L2d). It is one zone, as wide
// as its box, MINI_COLS columns.
export type Zone = "top" | BodyZone | "bottom" | "mini";
// Print order: the top bar, the body columns left to right, the bottom bar.
export const ZONES: readonly Zone[] = ["top", "c1", "c2", "c3", "bottom", "mini"];
export const ZONE_NAMES: Record<Zone, string> = { top: "Top bar", c1: "First column", c2: "Second column", c3: "Third column", bottom: "Bottom bar", mini: "Mini profile" };
export const MINI_COLS = 12;
// The template a zone fills: the mini profile's own, else the card's. A zone converts with the
// other zones of its template, all at once.
export const zoneTemplate = (cardTemplate: string, zone: string): string => (zone === "mini" ? "mini_profile" : cardTemplate);
export const sameTemplate = (a: string, b: string): boolean => (a === "mini") === (b === "mini");
// A body column is never narrower than this many columns.
export const ZONE_MIN_COLS = 8;

// The template each card section's zones fill (L2 on). A part's card.template says the same.
export const CARD_TEMPLATE: Readonly<Record<string, string>> = { postRow: "post_row", profile: "profile", index: "forum_row", topicList: "topic_row", memberList: "memberlist_row", boardStats: "board_stats" };

// Parts whose card is placed freely (L2). Each needs its starting frames in library/canvases.json.
export const CARD_CANVAS_PARTS: readonly string[] = ["postRow.foundation", "postRow.side", "postRow.top", "postRow.editorial", "postRow.dossier", "postRow.icon", "profile.single", "profile.split", "profile.cover", "profile.dossier", "profile.foundation", "profile.tabbed", "profile.application", "index.foundation", "index.cards", "index.contents", "index.feature", "index.grid", "index.rows", "topicList.cards", "topicList.compact", "topicList.foundation", "topicList.timeline", "memberList.foundation", "memberList.playbill", "memberList.portraits", "boardStats.gazette", "boardStats.medallions", "boardStats.strip", "boardStats.widget", "boardStats.foundation"];
export const cardReady = (part: string): boolean => CARD_CANVAS_PARTS.includes(part);

export const isZone = (name: string): name is Zone => (ZONES as readonly string[]).includes(name);
export const zoneKey = (part: string, zone: Zone): string => `${part}/${zone}`;

// Kinds that print live words of any length: they sit only in body columns and grow. The
// profile's (L3): its fields, the about and history text, the writer's notes and facts. The
// forum row's (L4): its description and subforum list. The board stats' (L7): the lists of names.
export const LIVE_CARD_KINDS: readonly string[] = ["post", "miniprofile", "fields", "about", "history", "writer", "oocnotes", "accountfacts", "description", "subforums", "onlinelist", "onlinetoday", "birthdays"];
const kindOf = (p: CanvasPiece): string => (typeof p.entry === "string" ? p.entry : p.entry.kind);
export const isLive = (p: CanvasPiece): boolean => LIVE_CARD_KINDS.includes(kindOf(p));

// The zones a part's card shows, in print order.
export function cardZones(canvases: Record<string, Canvas> | undefined, part: string): Zone[] {
  return ZONES.filter((z) => !!canvases?.[zoneKey(part, z)]);
}

// Every part with a card zone among these canvases.
export function cardParts(canvases: Record<string, Canvas> | undefined): string[] {
  return [...new Set(Object.keys(canvases ?? {}).flatMap((k) => { const m = /^(.+)\/(top|c[123]|bottom|mini)$/.exec(k); return m ? [m[1]!] : []; }))];
}

// The body columns' widths, left to right.
export function columnWidths(canvases: Record<string, Canvas> | undefined, part: string): number[] {
  return BODY_ZONES.flatMap((z) => {
    const c = canvases?.[zoneKey(part, z)];
    return c ? [colsOf(c)] : [];
  });
}

// Widths that fill the card: whole, each at least ZONE_MIN_COLS, summing to CARD_COLS. The last
// column takes what rounding leaves.
export function fitWidths(widths: number[]): number[] {
  const n = widths.length;
  if (n === 0) return [];
  if (n * ZONE_MIN_COLS > CARD_COLS) throw new Error(`${n} columns do not fit`);
  const sum = widths.reduce((a, b) => a + Math.max(1, b), 0);
  const out = widths.map((w) => Math.max(ZONE_MIN_COLS, Math.round((Math.max(1, w) * CARD_COLS) / sum)));
  // Take any extra from the widest columns, add any lack to the last.
  let extra = out.reduce((a, b) => a + b, 0) - CARD_COLS;
  while (extra > 0) {
    const i = out.indexOf(Math.max(...out));
    const give = Math.min(extra, out[i]! - ZONE_MIN_COLS);
    out[i]! -= give;
    extra -= give;
  }
  out[n - 1]! -= extra;
  return out;
}

// One more column: the widest column gives half its width to a new column beside it.
export function addColumn(widths: number[]): number[] {
  if (widths.length >= BODY_ZONES.length) throw new Error(`A card has at most ${BODY_ZONES.length} columns`);
  if (!widths.length) return [CARD_COLS];
  const i = widths.indexOf(Math.max(...widths));
  const half = Math.floor(widths[i]! / 2);
  if (half < ZONE_MIN_COLS) throw new Error("No column is wide enough to share");
  return [...widths.slice(0, i), widths[i]! - half, half, ...widths.slice(i + 1)];
}

// The edge between column i and column i + 1 moves by `by` columns, held so both keep
// ZONE_MIN_COLS.
export function moveEdge(widths: number[], i: number, by: number): number[] {
  if (i < 0 || i >= widths.length - 1) return widths;
  const a = widths[i]!;
  const b = widths[i + 1]!;
  const d = Math.max(ZONE_MIN_COLS - a, Math.min(b - ZONE_MIN_COLS, Math.round(by)));
  const out = [...widths];
  out[i] = a + d;
  out[i + 1] = b - d;
  return out;
}

// A zone's pieces held inside its columns (after a width change): each keeps its width when it
// fits, else takes the whole zone.
export function holdIn(canvas: Canvas, cols: number): Canvas {
  return { ...canvas, cols, pieces: canvas.pieces.map((p) => ({ ...p, frame: cleanFrame(p.frame, cols) })) };
}

// Rows a live piece fills: from its top to its last row. Its last row grows.
const rowsOf = (f: CanvasFrame): [number, number] => [f.y, bottom(f) - 1];

// Where a piece may sit in a zone beside its live pieces (plan item 5): never overlapping one and
// never on a live piece's last row. A frame that would is moved to the first row below that live
// piece. Two live pieces may share a column only one above the other, so a live piece is placed
// by the same rule. Returns the frame, moved or not, and whether it moved.
export function clearOfLive(canvas: Canvas, id: string, frame: CanvasFrame, live = false): { frame: CanvasFrame; moved: boolean } {
  let f = { ...frame };
  let moved = false;
  const me = canvas.pieces.find((p) => p.id === id);
  for (let round = 0; round < 20; round++) {
    const hit = canvas.pieces.find((q) => {
      if (q.id === id || q.hidden || !isLive(q)) return false;
      if (me && !together(me, q)) return false;
      const sharesCols = f.x < q.frame.x + q.frame.w && q.frame.x < f.x + f.w;
      const [top, last] = rowsOf(q.frame);
      const overlapsRows = f.y <= last && top < bottom(f);
      // A live piece beside another would share its growing row: refuse that too.
      return overlapsRows && (sharesCols || live);
    });
    if (!hit) break;
    f = { ...f, y: bottom(hit.frame) };
    moved = true;
  }
  return { frame: f, moved };
}

// A zone's rows for CSS: 8 px each, but each live piece's last row grows (minmax(8px, auto)).
// Rows are 1-based in CSS. Returns undefined when nothing in the zone grows.
export function zoneRows(canvas: Canvas, rows: number, row: number): string | undefined {
  const grow = new Set(canvas.pieces.filter((p) => !p.hidden && isLive(p)).map((p) => bottom(p.frame)));
  if (!grow.size) return undefined;
  const out: string[] = [];
  let run = 0;
  const flush = () => {
    if (run) out.push(run === 1 ? `${row}px` : `repeat(${run}, ${row}px)`);
    run = 0;
  };
  for (let r = 1; r <= rows; r++) {
    if (grow.has(r)) {
      flush();
      out.push(`minmax(${row}px, auto)`);
    } else run++;
  }
  flush();
  return out.join(" ");
}
