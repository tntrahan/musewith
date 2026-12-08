// Builds the drop scene from the page on screen (editor rebuild, plan section 3). Every spot the
// preview marks becomes one SlotScene entry:
// - a flow with pieces: the comment pair <!--mw-slot section/slot--> ... <!--/mw-slot-->
// - a grid: the box marked data-mw-grid="section/slot"
// - an empty flow: the <mw-drop data-mw-slot="section/slot"> marker
// A spot that repeats (a mini profile slot in every post) gives one entry per copy. Pieces
// with no size (hidden by empty fields) are left out. The page's measurements live only here,
// for feedback and finding the target. They are never sent or saved.

import type { Rect, SlotScene } from "../drop";
import type { FrameBoot, SlotMeta } from "../protocol";
import type { LayoutSection } from "../../spec/sections";

export const EMPTY_SPOT = { w: 64, h: 28 }; // an empty spot's catch box, from its marker
export const SPARE_ROW = 40; // the height of each spare grid row (EMPTY_ROW_PX in the renderer)

const PIECE = "data-mw-piece";

export function rectOf(el: Element): Rect | null {
  const r = el.getBoundingClientRect();
  if (r.width <= 0 && r.height <= 0) return null;
  return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
}

const union = (list: Rect[]): Rect | null =>
  list.length
    ? list.reduce((a, b) => ({ left: Math.min(a.left, b.left), top: Math.min(a.top, b.top), right: Math.max(a.right, b.right), bottom: Math.max(a.bottom, b.bottom) }))
    : null;

// How many pieces hold this node: a spot inside a piece (the hero's name panel) is deeper.
function depthOf(node: Node): number {
  let n = 0;
  for (let e = node.parentElement; e; e = e.parentElement) if (e.hasAttribute(PIECE)) n++;
  return n;
}

function slotRef(key: string): { section: LayoutSection; slot: string } {
  const [section, slot] = key.split("/") as [LayoutSection, string];
  return { section, slot };
}

function pieceList(els: Element[], key: string): { id: string; rect: Rect; el: Element }[] {
  const out: { id: string; rect: Rect; el: Element }[] = [];
  for (const el of els) {
    const a = el.getAttribute(PIECE);
    if (!a || !a.startsWith(key + "/")) continue;
    const rect = rectOf(el);
    if (rect) out.push({ id: a.slice(key.length + 1), rect, el });
  }
  return out;
}

function base(key: string, meta: SlotMeta, boot: FrameBoot, rect: Rect, depth: number): SlotScene {
  return {
    slot: slotRef(key),
    component: meta.component,
    rect,
    depth,
    takes: meta.takes,
    ownInComponent: boot.own[meta.component] ?? [],
    mode: meta.mode,
    axis: meta.axis,
    pieces: [],
    ...(meta.sizes ? { sizes: meta.sizes } : {}),
  };
}

// Track edges from a computed grid template ("120px 120px ..."), or equal shares when the
// browser gives none.
function tracks(template: string, start: number, size: number, gap: number, fallback: number): [number, number][] {
  const list = template && template !== "none" ? template.split(/\s+/).map((v) => parseFloat(v)).filter((v) => Number.isFinite(v)) : [];
  const sizes = list.length ? list : Array.from({ length: Math.max(1, fallback) }, () => (size - gap * (fallback - 1)) / Math.max(1, fallback));
  let x = start;
  return sizes.map((w) => {
    const t: [number, number] = [x, x + w];
    x += w + gap;
    return t;
  });
}

export function gridScene(el: HTMLElement, key: string, meta: SlotMeta, boot: FrameBoot): SlotScene | null {
  const rect = rectOf(el);
  if (!rect) return null;
  const cs = el.ownerDocument.defaultView!.getComputedStyle(el);
  const px = (v: string) => parseFloat(v) || 0;
  const left = rect.left + px(cs.paddingLeft) + px(cs.borderLeftWidth);
  const top = rect.top + px(cs.paddingTop) + px(cs.borderTopWidth);
  const width = rect.right - rect.left - px(cs.paddingLeft) - px(cs.paddingRight);
  const height = rect.bottom - rect.top - px(cs.paddingTop) - px(cs.paddingBottom);
  const gapX = px(cs.columnGap);
  const gapY = px(cs.rowGap);
  const rows = (meta.cells ?? []).reduce((m, c) => Math.max(m, c.cell.r + c.cell.h - 1), 1);
  const xs = tracks(cs.gridTemplateColumns, left, width, gapX, meta.cols ?? 12);
  const ys = tracks(cs.gridTemplateRows, top, height, gapY, rows);
  // Two spare rows under the last, so a piece can go below the others.
  for (let i = 0; i < 2; i++) {
    const end = ys[ys.length - 1]![1];
    ys.push([end + gapY, end + gapY + SPARE_ROW]);
  }
  const s = base(key, meta, boot, { ...rect, bottom: Math.max(rect.bottom, ys[ys.length - 1]![1]) }, depthOf(el));
  s.pieces = pieceList([...el.children], key).map(({ id, rect }) => ({ id, rect }));
  s.xs = xs;
  s.ys = ys;
  s.cells = meta.cells ?? [];
  return s;
}

// The scene for the whole page. Unknown spots (not in the boot data) are skipped.
export function buildScene(doc: Document, boot: FrameBoot): SlotScene[] {
  const out: SlotScene[] = [];
  // Flows: each comment pair, its pieces the elements between.
  const walker = doc.createTreeWalker(doc.body ?? doc.documentElement, 128 /* NodeFilter.SHOW_COMMENT */);
  for (let c = walker.nextNode() as Comment | null; c; c = walker.nextNode() as Comment | null) {
    const m = /^mw-slot (\w+\/[\w-]+)$/.exec(c.data.trim());
    const meta = m && boot.slots[m[1]!];
    if (!m || !meta) continue;
    const key = m[1]!;
    const els: Element[] = [];
    for (let n = c.nextSibling; n; n = n.nextSibling) {
      if (n.nodeType === 8 && (n as Comment).data.trim() === "/mw-slot") break;
      if (n.nodeType === 1) els.push(n as Element);
    }
    const pieces = pieceList(els, key);
    const rect = union(pieces.map((p) => p.rect));
    if (!rect) continue;
    const s = base(key, meta, boot, rect, depthOf(c));
    s.pieces = pieces.map(({ id, rect }) => ({ id, rect }));
    out.push(s);
  }
  for (const el of doc.querySelectorAll<HTMLElement>("[data-mw-grid]")) {
    const key = el.getAttribute("data-mw-grid")!;
    const meta = boot.slots[key];
    const s = meta && gridScene(el, key, meta, boot);
    if (s) out.push(s);
  }
  // Empty spots: a small box at the marker.
  for (const el of doc.querySelectorAll("mw-drop[data-mw-slot]")) {
    const key = el.getAttribute("data-mw-slot")!;
    const meta = boot.slots[key];
    if (!meta) continue;
    const r = el.getBoundingClientRect();
    if (!r.left && !r.top && !r.width && !r.height && !(el as HTMLElement).offsetParent) continue; // not shown
    out.push(base(key, meta, boot, { left: r.left, top: r.top, right: r.left + EMPTY_SPOT.w, bottom: r.top + EMPTY_SPOT.h }, depthOf(el)));
  }
  return out;
}
