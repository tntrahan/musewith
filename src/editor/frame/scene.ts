// Builds the drop scene from the page on screen (editor rebuild, plan section 3). Every spot the
// preview marks becomes one SlotScene entry:
// - a flow with pieces: the comment pair <!--mw-slot section/slot--> ... <!--/mw-slot-->
// - a grid: the box marked data-mw-grid="section/slot"
// - an empty flow: the <mw-drop data-mw-slot="section/slot"> marker, with a 48 px drop area
// A flow that is not lined also gets its starting grid's tracks over its box (F3 rule 4): the
// first drop snaps to them and applyEdit turns the flow into that grid.
// A spot that repeats (a mini profile slot in every post) gives one entry per copy. Pieces
// with no size (hidden by empty fields) are left out. The page's measurements live only here,
// for feedback and finding the target. They are never sent or saved.

import { DROP_AREA, type Rect, type SlotScene } from "../drop";
import type { FrameBoot, SlotMeta } from "../protocol";
import { FINE_ROW, GRID_ROWS_MAX, type GridCell, type LayoutSection } from "../../spec/sections";

export const EMPTY_SPOT = { w: 160, wMax: 480 }; // an empty box's drop area: at least, and at most, this wide
export const SPARE_ROW = 40; // the height of each spare grid row (EMPTY_ROW_PX in the renderer)
export const SPARE_FINE = 12; // spare fine rows under the last (96 px)

// Fine rows (true drag and drop T2). Every box with tracks gets FINE_ROW px rows, so a piece can
// land at any height. A box already fine keeps the rows the browser drew (they grow with words)
// plus spare ones. Any other box is measured: where each piece's cells sit now becomes its fine
// cell, sent with the drop (s.fine), so applyEdit turns the box fine and nothing jumps.
// spare: how many of ys are spare rows now.
function fineUp(s: SlotScene, meta: SlotMeta, spare: number): void {
  if (!s.ys || !s.ys.length) return;
  const real = s.ys.slice(0, s.ys.length - spare);
  const T = s.ys[0]![0];
  const end = (real[real.length - 1] ?? s.ys[0]!)[1];
  const rows: [number, number][] = meta.fine ? real : [];
  if (!meta.fine) {
    const n = Math.max(1, Math.round((end - T) / FINE_ROW));
    if (n + SPARE_FINE > GRID_ROWS_MAX) return; // too tall to measure: keeps its rows
    for (let i = 0; i < n; i++) rows.push([T + i * FINE_ROW, T + (i + 1) * FINE_ROW]);
    const cells = (s.cells ?? []).map(({ id, cell }) => {
      const a = real[Math.min(real.length, cell.r) - 1] ?? s.ys![0]!;
      const b = real[Math.min(real.length, cell.r + cell.h - 1) - 1] ?? a;
      const r = Math.max(1, Math.min(n, Math.round((a[0] - T) / FINE_ROW) + 1));
      const h = Math.max(1, Math.min(GRID_ROWS_MAX - r + 1, Math.round((b[1] - a[0]) / FINE_ROW)));
      return { id, cell: { ...cell, r, h } };
    });
    s.cells = cells;
    s.fine = { rows: n, cells };
  }
  const last = rows[rows.length - 1]![1];
  for (let i = 0; i < SPARE_FINE; i++) rows.push([last + i * FINE_ROW, last + (i + 1) * FINE_ROW]);
  s.ys = rows;
  s.spare = SPARE_FINE;
  s.fineRows = true;
  s.rect = { ...s.rect, bottom: Math.max(s.rect.bottom, last + SPARE_FINE * FINE_ROW) };
}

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
    template: meta.template,
    ...(meta.part ? { part: meta.part } : {}),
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
  s.base = rect;
  s.pieces = pieceList([...el.children], key).map(({ id, rect }) => ({ id, rect }));
  s.xs = xs;
  s.ys = ys;
  s.cells = meta.cells ?? [];
  fineUp(s, meta, 2);
  return s;
}

// Equal tracks across a box: a flow's starting grid, laid over the flow before its first drop.
function equal(start: number, end: number, n: number, gap: number): [number, number][] {
  const size = Math.max(1, (end - start - gap * (n - 1)) / n);
  return Array.from({ length: n }, (_v, i) => [start + i * (size + gap), start + i * (size + gap) + size] as [number, number]);
}

// A flow that is not lined: its starting grid over its rect, plus two spare rows below. Columns
// are equal. Rows follow the pieces as they sit now, so a drop on a piece snaps to that piece's
// row: each row runs from the top of the pieces that start in it to the bottom of those that end
// in it. A row no piece marks shares the room between its neighbors.
function startTracks(s: SlotScene, meta: SlotMeta): void {
  if (meta.mode !== "flow" || meta.lined || !meta.cells || !meta.cols) return;
  const rows = meta.cells.reduce((m, c) => Math.max(m, c.cell.r + c.cell.h - 1), 1);
  s.xs = equal(s.rect.left, s.rect.right, meta.cols, 8);
  s.ys = rowsOf(s, meta.cells, rows);
  for (let i = 0; i < 2; i++) {
    const end = s.ys[s.ys.length - 1]![1];
    s.ys.push([end + 6, end + 6 + SPARE_ROW]);
  }
  // The box reaches over its spare rows, as a grid's does, so a piece can go below the others.
  s.base = s.rect;
  s.rect = { ...s.rect, bottom: Math.max(s.rect.bottom, s.ys[s.ys.length - 1]![1]) };
  s.cells = meta.cells;
  fineUp(s, meta, 2);
}

function rowsOf(s: SlotScene, cells: { id: string; cell: GridCell }[], rows: number): [number, number][] {
  const tops: (number | undefined)[] = Array(rows + 2).fill(undefined);
  const bottoms: (number | undefined)[] = Array(rows + 2).fill(undefined);
  for (const p of s.pieces) {
    const c = cells.find((x) => x.id === p.id)?.cell;
    if (!c) continue;
    tops[c.r] = Math.min(tops[c.r] ?? Infinity, p.rect.top);
    const end = c.r + c.h - 1;
    bottoms[end] = Math.max(bottoms[end] ?? -Infinity, p.rect.bottom);
  }
  const even = equal(s.rect.top, s.rect.bottom, rows, 6);
  const out: [number, number][] = [];
  for (let r = 1; r <= rows; r++) {
    const prev = out[r - 2]?.[1] ?? s.rect.top - 6;
    const top = Math.max(tops[r] ?? even[r - 1]![0], prev + 1);
    let bottom = bottoms[r] ?? (tops[r + 1] !== undefined ? tops[r + 1]! - 6 : even[r - 1]![1]);
    if (bottom <= top) bottom = top + 8;
    out.push([top, bottom]);
  }
  return out;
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
    startTracks(s, meta);
    out.push(s);
  }
  for (const el of doc.querySelectorAll<HTMLElement>("[data-mw-grid]")) {
    const key = el.getAttribute("data-mw-grid")!;
    const meta = boot.slots[key];
    const s = meta && gridScene(el, key, meta, boot);
    if (s) out.push(s);
  }
  // Empty boxes: a 48 px drop area at the marker, as wide as the box around it allows (rule 6).
  // The overlay draws it while dragging. The page itself never moves.
  for (const el of doc.querySelectorAll("mw-drop[data-mw-slot]")) {
    const key = el.getAttribute("data-mw-slot")!;
    const meta = boot.slots[key];
    if (!meta) continue;
    const r = el.getBoundingClientRect();
    if (!r.left && !r.top && !r.width && !r.height && !(el as HTMLElement).offsetParent) continue; // not shown
    let parent = el.parentElement;
    while (parent && doc.defaultView!.getComputedStyle(parent).display === "contents") parent = parent.parentElement;
    const room = parent ? parent.getBoundingClientRect().right - r.left : EMPTY_SPOT.w;
    const w = Math.max(EMPTY_SPOT.w, Math.min(EMPTY_SPOT.wMax, room));
    const s = base(key, meta, boot, { left: r.left, top: r.top, right: r.left + w, bottom: r.top + DROP_AREA }, depthOf(el));
    if (meta.mode === "flow" && !meta.lined && meta.cols) {
      s.xs = equal(s.rect.left, s.rect.right, meta.cols, 8);
      s.ys = [[s.rect.top, s.rect.bottom]];
      s.cells = [];
      const area = s.rect;
      fineUp(s, meta, 0);
      s.rect = area; // an empty box keeps its 48 px drop area
    }
    s.empty = true;
    out.push(s);
  }
  shareSpots(out.filter((s) => s.empty));
  return out;
}

// Empty boxes print only a marker, so two of them can sit at one point (the Arched window's
// side boxes). Their drop areas then share the width in page order, so each is reachable and
// the first one in the page is on the left.
function shareSpots(empties: SlotScene[]): void {
  const done = new Set<SlotScene>();
  for (const s of empties) {
    if (done.has(s)) continue;
    const group = empties.filter((o) => Math.abs(o.rect.left - s.rect.left) < 1 && Math.abs(o.rect.top - s.rect.top) < 1);
    group.forEach((o) => done.add(o));
    if (group.length < 2) continue;
    const { left, right } = s.rect;
    const w = (right - left - 4 * (group.length - 1)) / group.length;
    group.forEach((o, i) => {
      o.rect = { ...o.rect, left: left + i * (w + 4), right: left + i * (w + 4) + w };
      if (o.xs) o.xs = equal(o.rect.left, o.rect.right, o.xs.length, 8);
    });
  }
}
