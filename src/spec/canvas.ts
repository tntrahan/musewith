// Canvases (canvas plan, docs/editor-plan-canvas.md, agreed with the council 2026-12-09).
//
// One area of one Jcink template is one canvas: key "<part id>/main" in spec.layout.canvases.
// Every piece sits directly on it with its own frame: x and w in CANVAS_COLS columns, y and h in
// CANVAS_ROW px rows, all 0-based from the canvas's top left. The frame belongs to the piece, so
// moving it keeps its size. Panels (the name panel and other decorative boxes) are pieces too,
// drawn under the rest. Nothing is stored inside a panel: what a panel carries is worked out from
// the frames when it moves.
//
// The rules here are pure, so the editor, the renderer and the tests share them.
// Runs in the browser: no zod, no Node imports.

import { CANVAS_COLS, CANVAS_ROWS_MAX, LAYER_MAX, PANEL_LAYER, type PieceSettings, type SlotEntry } from "./sections";
import type { PhoneRule } from "./arrangement";

export const CANVAS_NAME = "main";
export const canvasKey = (part: string): string => `${part}/${CANVAS_NAME}`;
// A card's zones are canvases too (L2): "<part>/top", "<part>/c1" to "c3", "<part>/bottom".
export const CANVAS_KEY = /^[a-zA-Z]+\.[\w-]+\/(?:main|top|c[123]|bottom|mini)$/;
// The spot names a canvas answers to in an edit's slot ref.
export const isCanvasName = (slot: string | undefined): boolean => !!slot && /^(?:main|top|c[123]|bottom|mini)$/.test(slot);

export interface CanvasFrame {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CanvasPiece {
  id: string;
  entry: SlotEntry;
  block?: string;
  settings?: PieceSettings;
  frame: CanvasFrame;
  // A picture's width over its height. Its height follows its width (aspect-ratio).
  ratio?: number;
  layer?: number;
  hidden?: true;
  phone?: PhoneRule;
  // Who sees it (L1, navigation): members only or guests only. Unset: everyone.
  who?: Who;
}

export type Who = "member" | "guest";
export const WHO: readonly Who[] = ["member", "guest"];
// Whether a viewer sees a piece. No viewer: every piece counts.
export const seenBy = (p: CanvasPiece, viewer?: Who): boolean => !viewer || !p.who || p.who === viewer;
// Two pieces some viewer sees together: only those overlap, push down or stack.
export const together = (a: CanvasPiece, b: CanvasPiece): boolean => !a.who || !b.who || a.who === b.who;

export interface Canvas {
  pieces: CanvasPiece[];
  // Rows the buyer gave the canvas beyond its lowest piece (a dragged bottom edge).
  height?: number;
  // Columns, when not CANVAS_COLS: a sidebar's 12 (L1b).
  cols?: number;
}

export const colsOf = (c: Canvas): number => c.cols ?? CANVAS_COLS;

// Kinds that are panels: boxes that only draw a background under other pieces.
// Pictures that start small and keep their shape when added to a canvas: columns wide and width
// over height (Tracey, 2026-12-09: Your picture (menu) started 12 columns wide, stretched).
// A picture piece, by kind (a header image, a portrait, an avatar). A drawn shape frames it.
export const isPictureKind = (kind: string): boolean => /image|portrait|avatar|picture|photo/.test(kind.replace(/~\d+$/, ""));
export const PICTURE_START: Readonly<Record<string, { w: number; ratio: number }>> = { myavatar: { w: 2, ratio: 1 } };

// "blocks": Foundation board stats' box around its stat blocks, a panel on its card (Tracey,
// 2026-12-10: the buyer may leave it empty or take it off).
// "head", "foot": a card's header and footer box where they sit inside a column (the Dossier
// post's, 2026-12-10), so the dashed rule and padding stay once its pieces move freely.
// "id": the Cover profile's name box over its cover (2026-12-10).
export const PANEL_KINDS: readonly string[] = ["plate", "namepanel", "blocks", "head", "foot", "id"];
const kindOf = (p: CanvasPiece): string => (typeof p.entry === "string" ? p.entry : p.entry.kind);
export const isPanel = (p: CanvasPiece): boolean => PANEL_KINDS.includes(kindOf(p));
// Kinds whose words decide their height: they grow, and push down, when the words need more rows.
// Words grow only when they run more than FIT_SLACK px past their rows: a line's own spacing
// above and below its letters covers that much, and screens differ by a pixel or two.
export const FIT_SLACK = 4;
// Words measured into columns keep at least this many px spare, so a name a pixel from wrapping
// on one screen never wraps on another.
export const WORD_SPARE = 6;
export const WORD_KINDS: readonly string[] = ["boardname", "tagline", "text", "link", "fact", "quicklinks", "staff", "myname"];

// Panels default to PANEL_LAYER, everything else to 0.
export const layerOf = (p: CanvasPiece): number => p.layer ?? (isPanel(p) ? PANEL_LAYER : 0);

// A frame kept whole and on the canvas: whole numbers, at least one column and row, inside the
// columns, below row 0.
export function cleanFrame(f: CanvasFrame, cols = CANVAS_COLS): CanvasFrame {
  const w = Math.max(1, Math.min(cols, Math.round(f.w)));
  const h = Math.max(1, Math.min(CANVAS_ROWS_MAX, Math.round(f.h)));
  const x = Math.max(0, Math.min(cols - w, Math.round(f.x)));
  const y = Math.max(0, Math.min(CANVAS_ROWS_MAX - h, Math.round(f.y)));
  return { x, y, w, h };
}

export const sharesColumns = (a: CanvasFrame, b: CanvasFrame): boolean => a.x < b.x + b.w && b.x < a.x + a.w;
export const inside = (a: CanvasFrame, b: CanvasFrame): boolean => a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h;
export const bottom = (f: CanvasFrame): number => f.y + f.h;

// What a panel carries: every shown piece wholly inside its frame, worked out from the frames as
// they are now (the start of a drag).
export function carried(canvas: Canvas, panelId: string): string[] {
  const panel = canvas.pieces.find((p) => p.id === panelId);
  if (!panel || !isPanel(panel)) return [];
  return canvas.pieces.filter((p) => p.id !== panelId && !p.hidden && inside(p.frame, panel.frame)).map((p) => p.id);
}

// Push down (council round 3): `id` grew from `was` to its frame now. Every shown piece that starts
// at or below the old bottom and shares a column moves down by the growth, and the rule runs again
// for each piece that moved. A panel that moves takes what it carried. Shrinking never pulls
// anything up. Returns a new list.
export function pushDown(pieces: CanvasPiece[], id: string, was: CanvasFrame): CanvasPiece[] {
  const grown = pieces.find((p) => p.id === id);
  if (!grown) return pieces;
  const by = bottom(grown.frame) - bottom(was);
  if (by <= 0) return pieces;
  const out = pieces.map((p) => ({ ...p, frame: { ...p.frame } }));
  const start = new Map(pieces.map((p) => [p.id, p.frame]));
  const moved = new Set<string>([id]);
  // Each entry: a frame (as it was) whose old bottom pushes what lies under it.
  const queue: CanvasFrame[] = [{ ...was, x: grown.frame.x, w: grown.frame.w }];
  const move = (p: CanvasPiece) => {
    moved.add(p.id);
    queue.push(start.get(p.id)!);
    p.frame.y += by;
  };
  while (queue.length) {
    const above = queue.shift()!;
    for (const p of out) {
      if (moved.has(p.id) || p.hidden || !together(p, grown)) continue;
      const f = start.get(p.id)!;
      if (f.y < bottom(above) || !sharesColumns(f, above)) continue;
      move(p);
      if (isPanel(p)) for (const c of carried({ pieces }, p.id)) {
        const child = out.find((q) => q.id === c)!;
        if (!moved.has(c)) move(child);
      }
    }
  }
  return out;
}

// Pull up (Tracey's video, 2026-12-09): taking a piece off closes the gap it leaves. Each shown
// piece under the gone one's bottom that shares a column rises by up to the gone piece's height,
// as far as it can without landing on another piece a viewer sees with it. Top to bottom, so a
// stack rises together. Panels and what they carry stay. Growing still pushes down, and a
// shrink still pulls nothing up. Returns a new list.
export function pullUp(pieces: CanvasPiece[], gone: CanvasPiece): CanvasPiece[] {
  const out = pieces.map((p) => ({ ...p, frame: { ...p.frame } }));
  const held = new Set(out.filter(isPanel).flatMap((p) => [p.id, ...carried({ pieces: out }, p.id)]));
  const hit = (f: CanvasFrame, p: CanvasPiece) =>
    out.some((q) => q !== p && !q.hidden && together(q, p) && q.frame.x < f.x + f.w && f.x < q.frame.x + q.frame.w && q.frame.y < f.y + f.h && f.y < q.frame.y + q.frame.h);
  const under = out
    .filter((p) => !p.hidden && !held.has(p.id) && together(p, gone) && p.frame.y >= bottom(gone.frame) && sharesColumns(p.frame, gone.frame))
    .sort((a, b) => a.frame.y - b.frame.y || a.frame.x - b.frame.x);
  for (const p of under) {
    let rise = 0;
    for (let r = 1; r <= gone.frame.h && p.frame.y - r >= 0; r++) {
      if (hit({ ...p.frame, y: p.frame.y - r }, p)) break;
      rise = r;
    }
    p.frame.y -= rise;
  }
  return out;
}

// The order pieces print in: by layer, and on the same layer panels first, then the list order.
export function printOrder(pieces: CanvasPiece[]): CanvasPiece[] {
  return pieces
    .map((p, i) => ({ p, i }))
    .sort((a, b) => layerOf(a.p) - layerOf(b.p) || Number(isPanel(b.p)) - Number(isPanel(a.p)) || a.i - b.i)
    .map((x) => x.p);
}

// Phone order (council round 1): a panel, then the pieces it carries in reading order, then the
// next piece or panel by its top, then its left. Hidden pieces are left out. A piece's own phone
// order (F9) goes on top.
export function phoneOrder(canvas: Canvas): string[] {
  const shown = canvas.pieces.filter((p) => !p.hidden);
  const reading = (a: CanvasPiece, b: CanvasPiece) => a.frame.y - b.frame.y || a.frame.x - b.frame.x;
  const owner = new Map<string, string>();
  // A piece inside two panels belongs to the smaller one.
  const panels = shown.filter(isPanel).sort((a, b) => b.frame.w * b.frame.h - a.frame.w * a.frame.h);
  for (const panel of panels) for (const id of carried(canvas, panel.id)) owner.set(id, panel.id);
  const out: string[] = [];
  const place = (p: CanvasPiece) => {
    out.push(p.id);
    for (const c of shown.filter((q) => owner.get(q.id) === p.id).sort(reading)) place(c);
  };
  for (const p of shown.filter((q) => !owner.has(q.id)).sort(reading)) place(p);
  // A piece's own phone place (F9, on a card from L4) goes on top of the reading order.
  const at = new Map(shown.map((p) => [p.id, p.phone?.order]));
  if (![...at.values()].some((v) => v !== undefined)) return out;
  return out.map((id, i) => ({ id, k: at.get(id) ?? i, i })).sort((a, b) => a.k - b.k || a.i - b.i).map((x) => x.id);
}

// The canvas's height in rows: its lowest piece's bottom, or the buyer's height when larger.
// viewer: only what that viewer sees (L1: a guest's bar is no taller than its guest pieces).
export function canvasRows(canvas: Canvas, viewer?: Who): number {
  const low = Math.max(0, ...canvas.pieces.filter((p) => !p.hidden && seenBy(p, viewer)).map((p) => bottom(p.frame)));
  return Math.max(low, canvas.height ?? 0);
}

// A layer inside its band: panels -LAYER_MAX to -1, other pieces 0 to LAYER_MAX.
export function bandLayer(p: CanvasPiece, layer: number): number {
  return isPanel(p) ? Math.max(-LAYER_MAX, Math.min(-1, layer)) : Math.max(0, Math.min(LAYER_MAX, layer));
}
