// Canvas rendering (canvas plan, docs/editor-plan-canvas.md, "Rendering").
//
// A header with a canvas in the spec prints as one CSS grid: CANVAS_COLS columns, CANVAS_ROW px
// rows, no gaps, never wider than its design width. Each piece sits at
//   grid-area: y+1 / x+1 / span h / span w
// so its size travels with it. The part's own outer element stays (its background, border and
// padding). Everything the part's wrapper put between it and the slots is gone, except:
//   - panels: an element that holds a slot (the Arched window's .mhh-plate) or a block that holds
//     one (the Hero's name panel) prints empty, as a piece of its own, under the rest
//   - carry wrappers: each piece prints inside display: contents copies of the elements that held
//     its slot at home, classes only, so the part's CSS still finds it (boxes.ts does the same)
// Nothing on the canvas clips. isolation keeps its layers inside it. Phones stack the pieces in
// phone order (src/spec/canvas.ts), a panel under the pieces it carries.
//
// The paid skin and the preview both come through expandSlots (src/render/blocks.ts), so they
// print the same thing. No zod and no Node imports: the browser runs this.

import { parseTree, printTree, type ElNode, type TNode } from "./tree";
import { phoneAttrs } from "./grid";
import { WORD_KINDS, carried, colsOf, isPanel, layerOf, phoneOrder, printOrder, canvasRows, type Canvas, type CanvasPiece } from "../spec/canvas";
import { BODY_ZONES, isLive, zoneRows, type Zone } from "../spec/card";
import { CANVAS_COLS, CANVAS_DESIGN_WIDTH, CANVAS_ROW, LIVE_ROOM_MAX } from "../spec/sections";

// Where one slot sits: the elements between the part's outer element and the slot, outermost first.
export type SlotChain = ElNode[];

export interface CanvasSource {
  // The part's outer element, as written, and what comes before and after it.
  open: string;
  close: string;
  before: string;
  after: string;
  // Every slot the source or a block in it holds, with its chain.
  chains: Map<string, SlotChain>;
  // Elements under the outer element that hold a Jcink page macro and no slot (the breadcrumb,
  // <% NAVIGATION %>), and openers marked after (tab panels): never pieces, they print whole
  // after the canvas (L1).
  kept: string[];
  // Elements a card prints whole after its zones (card.rest).
  tail: string[];
  // Menus that open, written in the wrapper (L1a-3): each one piece, printed whole with its list
  // slots, with the chain of elements around it.
  openers: Map<string, { html: string; open: string; chain: SlotChain }>;
  // The outer element's children, after the openers came out (a card finds its zone boxes here).
  kids: TNode[];
}

const SLOT_RE = /\{\{slot:([\w-]+)\}\}/;

// The outer element and the chain to each slot. blockSlots: for a block that holds a slot (the
// Hero's name panel), the slot it holds and the block's own chain to it, found the same way.
export function canvasSource(source: string, id: string, blockSlots: { slot: string; holds: string; html: string }[], openerDefs: Record<string, { class: string; after?: true; tail?: true }> = {}, rootClass?: string): CanvasSource {
  const nodes = parseTree(source, id);
  // The canvas's element: the first, or the one with the part's root class (the sidebar's aside,
  // after its phone bar).
  const i = nodes.findIndex((n) => n.t === "el" && (!rootClass || (classOf(n.open) ?? "").split(/\s+/).includes(rootClass)));
  if (i < 0) throw new Error(`${id}: the wrapper has no outer element`);
  const root = nodes[i] as ElNode;
  // Openers come out of the tree first, so their list slots get no chain.
  const openers = new Map<string, { html: string; open: string; chain: SlotChain }>();
  const after: string[] = [];
  const tail: string[] = [];
  for (const [name, def] of Object.entries(openerDefs)) {
    if (def.tail) {
      const hit = takeByClass(root.kids, def.class, []);
      if (!hit) throw new Error(`${id}: no element of class ${def.class} for "${name}"`);
      tail.push(printTree([hit.el]));
      continue;
    }
    for (;;) {
      const hit = takeByClass(root.kids, def.class, []);
      if (!hit) break;
      if (def.after) after.push(printTree([hit.el]));
      else openers.set(name, { html: printTree([hit.el]), open: hit.el.open, chain: hit.chain });
      if (!def.after) break;
    }
    if (!def.after && !openers.has(name)) throw new Error(`${id}: no element of class ${def.class} for "${name}"`);
  }
  const chains = new Map<string, SlotChain>();
  walk(root.kids, [], chains);
  const kept: string[] = [];
  keep(root.kids, kept);
  kept.push(...after);
  // Slots inside blocks, as deep as they go.
  for (let round = 0; round < 4; round++) {
    for (const b of blockSlots) {
      const home = chains.get(b.slot);
      if (!home || chains.has(b.holds)) continue;
      const inner = new Map<string, SlotChain>();
      walk(parseTree(b.html, `${id} block`), [], inner);
      const tail = inner.get(b.holds);
      if (tail) chains.set(b.holds, [...home, ...tail]);
    }
  }
  return { open: root.open, close: root.close, before: printTree(nodes.slice(0, i)), after: printTree(nodes.slice(i + 1)), chains, kept, tail, openers, kids: root.kids };
}

// The first element with this class, left in the tree.
export function findByClass(list: TNode[], cls: string): ElNode | null {
  for (const n of list) {
    if (n.t === "el") {
      if ((classOf(n.open) ?? "").split(/\s+/).includes(cls)) return n;
      const hit = findByClass(n.kids, cls);
      if (hit) return hit;
    } else if (n.t === "if") {
      const hit = findByClass(n.kids, cls);
      if (hit) return hit;
    }
  }
  return null;
}

// The first element with this class, taken out of the tree, with the elements around it.
function takeByClass(list: TNode[], cls: string, chain: ElNode[]): { el: ElNode; chain: SlotChain } | null {
  for (let k = 0; k < list.length; k++) {
    const n = list[k]!;
    if (n.t === "el") {
      if ((classOf(n.open) ?? "").split(/\s+/).includes(cls)) {
        list.splice(k, 1);
        return { el: n, chain };
      }
      const hit = takeByClass(n.kids, cls, [...chain, n]);
      if (hit) return hit;
    } else if (n.t === "if") {
      const hit = takeByClass(n.kids, cls, chain);
      if (hit) return hit;
    }
  }
  return null;
}

const hasSlot = (list: TNode[]): boolean => list.some((n) => n.t === "slot" || ((n.t === "el" || n.t === "if") && hasSlot(n.kids)));
function keep(list: TNode[], out: string[]): void {
  for (const n of list) {
    if (n.t !== "el") continue;
    if (hasSlot(n.kids)) keep(n.kids, out);
    // A Jcink page macro, or the preview's stand-in for one ({{raw:core-NAVIGATION}}).
    else if (/<%\s*[A-Z]|\{\{raw:core-/.test(printTree(n.kids))) out.push(printTree([n]));
    // Jcink's permalink anchor on a post (L2): it stays, at the top of the card.
    else if (/\sname=(["'])entry/.test(n.open)) out.push(printTree([n]));
  }
}

function walk(list: TNode[], chain: ElNode[], out: Map<string, SlotChain>): void {
  for (const n of list) {
    if (n.t === "slot") out.set(n.name, chain);
    else if (n.t === "el") walk(n.kids, [...chain, n], out);
    else if (n.t === "if") walk(n.kids, chain, out);
  }
}

const classOf = (open: string): string | undefined => /\sclass=(["'])([\s\S]*?)\1/.exec(open)?.[2]?.trim() || undefined;
const INLINE = new Set(["a", "span", "strong", "em", "b", "i", "small", "label"]);

// Jcink's viewer classes (members, guests, staff): a piece's who wrapper does their job (L1), so
// copies of the elements around a slot never carry them. Each holds a macro, spaces and all.
// The preview's pack has filled the macro already (m-2), the paid skin keeps it.
const VIEWER_CLASS = /(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g;
const dropViewer = (cls: string | undefined): string | undefined => cls?.replace(VIEWER_CLASS, " ").replace(/\s+/g, " ").trim() || undefined;

// display: contents copies of a chain, classes only. Never ids, links or data attributes.
function carry(chain: SlotChain, inner: string): string {
  let out = inner;
  for (let k = chain.length - 1; k >= 0; k--) {
    const cls = dropViewer(classOf(chain[k]!.open));
    if (!cls) continue;
    const tag = INLINE.has(chain[k]!.tag) ? "span" : "div";
    out = `<${tag} class="${cls}" style="display:contents">${out}</${tag}>`;
  }
  return out;
}

// Extra attributes and style on a piece's first tag.
function onRoot(html: string, attrs: string, style: string): string {
  const m = /<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(html);
  if (!m) return html;
  const own = /\sstyle="([^"]*)"/.exec(m[2]!);
  const rest = own ? m[2]!.replace(own[0], "") : m[2]!;
  const css = own ? `${style};${own[1]}` : style;
  return html.slice(0, m.index) + `<${m[1]} ${attrs} style="${css}"${rest}${m[3]}>` + html.slice(m.index + m[0].length);
}

// Kinds that print words the board fills in live (a member's name): they never grow their frame.
export const LIVE_KINDS: readonly string[] = ["welcome"];
// A live piece's room: one line per LIVE_LINE px of its frame, 1 to LIVE_ROOM_MAX.
const LIVE_LINE = 24;
export const liveRoom = (h: number): number => Math.max(1, Math.min(LIVE_ROOM_MAX, Math.floor((h * CANVAS_ROW) / LIVE_LINE)));

export interface CanvasPrint {
  // The piece's HTML and the chain of the slot it lives in at home.
  html: string;
  chain: SlotChain;
}

// Each piece's place on phones: one row each in phone order, a panel spanning the rows of the
// pieces it carries.
export function phoneRows(canvas: Canvas): Map<string, { row: number; span: number }> {
  const order = phoneOrder(canvas);
  const out = new Map<string, { row: number; span: number }>();
  const kids = new Map<string, string[]>();
  for (const p of canvas.pieces) if (isPanel(p) && !p.hidden) kids.set(p.id, carried(canvas, p.id));
  let row = 1;
  for (const id of order) {
    if (out.has(id)) continue;
    const mine = kids.get(id)?.filter((k) => order.includes(k)) ?? [];
    if (mine.length) {
      out.set(id, { row, span: mine.length });
      continue; // its pieces take the rows it spans, next in phone order
    }
    out.set(id, { row, span: 1 });
    row++;
  }
  return out;
}

// The canvas, printed. print(p) gives a piece's HTML and its home chain. mark: the preview's
// "<section>/main" for the editor's data attributes. The paid skin never marks.
export function printCanvas(src: CanvasSource, canvas: Canvas, print: (p: CanvasPiece) => CanvasPrint, mark?: string): string {
  const open = src.open.replace(/^<([a-zA-Z][\w-]*)/, (m) => `${m} data-mw-canvas-root`);
  const kept = src.kept.length ? `\n${src.kept.join("\n")}` : "";
  return `${src.before}${open}\n${printGrid(canvas, print, mark)}${kept}\n${src.close}${src.after}`;
}

// One canvas's grid and its pieces. rows: a card zone's own row sizes (its live pieces grow, L2).
// extra: more of the grid's style (a body column's share of the card).
export function printGrid(canvas: Canvas, print: (p: CanvasPiece) => CanvasPrint, mark?: string, opts: { rows?: string; extra?: string; cls?: string } = {}): string {
  const shown = canvas.pieces.filter((p) => !p.hidden);
  const rows = phoneRows(canvas);
  const pieces = printOrder(shown).map((p) => {
    const { html, chain } = print(p);
    const f = p.frame;
    const style = [`grid-area: ${f.y + 1} / ${f.x + 1} / span ${f.h} / span ${f.w}`, `z-index: ${layerOf(p)}`];
    if (p.ratio) style.push(`aspect-ratio: ${p.ratio}`);
    const r = rows.get(p.id);
    if (r) style.push(`--mw-pr: ${r.row}`, `--mw-ps: ${r.span}`);
    const ph = phoneAttrs(p.phone ? { hide: p.phone.hide } : undefined);
    const kind = typeof p.entry === "string" ? p.entry : p.entry.kind;
    // Live words (a member's name) get a room of whole lines and clamp to it (council round 1).
    const room = LIVE_KINDS.includes(kind) ? liveRoom(f.h) : 0;
    const clamp = room ? [`display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: ${room}`, `overflow: hidden`, `overflow-wrap: anywhere`] : [];
    // A viewer box must keep Jcink's display: none, so the clamp goes on the piece inside it.
    if (!p.who) style.push(...clamp);
    const attrs = [`data-mw-cp`, isPanel(p) ? "data-mw-panel" : "", WORD_KINDS.includes(kind) ? "data-mw-words" : "", isLive(p) ? "data-mw-live" : "", room ? `data-mw-room="${room}"` : "", ph.attrs, mark ? `data-mw-piece="${mark}/${p.id}" data-mw-kind="${kind}"` : ""].filter(Boolean).join(" ");
    // A piece one viewer sees (L1) sits in a grid item that carries Jcink's viewer class, so
    // `.g-2 { display: block !important }` never touches the piece's own display (council).
    if (p.who) {
      const who = p.who === "member" ? `m-<!-- |g_id| -->` : `g-<!-- |g_id| -->`;
      const hide = p.who === "guest" ? "display: none; " : "";
      const inner = clamp.length ? onRoot(html, "", clamp.join("; ")) : html;
      return carry(chain, `<div class="mw-cv-who ${who}" ${attrs} style="${hide}${style.join("; ")}">${inner}</div>`);
    }
    return carry(chain, onRoot(html, attrs, style.join("; ")));
  });
  // With pieces for one viewer, the canvas is as tall as what each viewer sees: Jcink's group
  // number says who is looking (2 is a guest), and the CSS picks the guest's rows.
  const split = canvas.pieces.some((p) => p.who && !p.hidden);
  const height = split ? `--mw-rows: ${canvasRows(canvas, "member")}; --mw-rows-g: ${canvasRows(canvas, "guest")}` : `--mw-rows: ${canvasRows(canvas)}`;
  const cols = canvas.cols ? `; --mw-cols: ${canvas.cols}` : "";
  const tracks = opts.rows ? `; grid-template-rows: ${opts.rows}` : "";
  const extra = opts.extra ? `; ${opts.extra}` : "";
  const canvasOpen = `<div class="mw-canvas${opts.cls ? ` ${opts.cls}` : ""}"${split ? ` data-mw-g="<!-- |g_id| -->"` : ""}${mark ? ` data-mw-canvas="${mark}"` : ""} style="${height}${cols}${tracks}${extra}">`;
  return `${canvasOpen}\n${pieces.join("\n")}\n</div>`;
}

// A card (L2): the part's outer element, what it keeps (the permalink anchor), then its zones in
// order: the top bar, the body's columns side by side, the bottom bar. zones: each zone's canvas.
// mark: the preview's "<section>" for the editor's data attributes.
// boxes: a zone's own element from the part (the post header's bar), whose look it keeps: its
// background, border and padding draw around the zone's grid.
// One zone's grid: its own rows (a live piece's last row grows), a body column's share of the card.
function printZone(c: Canvas, z: Zone, print: (p: CanvasPiece) => CanvasPrint, mark?: string, share = false): string {
  return printGrid(c, print, mark ? `${mark}/${z}` : undefined, { rows: zoneRows(c, canvasRows(c), CANVAS_ROW), cls: `mw-zone mw-zone-${z}`, ...(share ? { extra: `--mw-share: ${colsOf(c)}` } : {}) });
}

export function printCard(src: CanvasSource, zones: Partial<Record<Zone, Canvas>>, print: (p: CanvasPiece) => CanvasPrint, mark?: string, boxes: Partial<Record<Zone, ElNode>> = {}): string {
  const grid = (z: Zone) => {
    const c = zones[z]!;
    const body = (BODY_ZONES as readonly string[]).includes(z);
    const g = printZone(c, z, print, mark, body && !boxes[z]);
    const box = boxes[z];
    if (!box) return g;
    const open = box.open.replace(/^<([a-zA-Z][\w-]*)/, (m) => `${m} data-mw-zone-box${body ? ` style="--mw-share: ${colsOf(c)}"` : ""}`);
    // An ornament divider in the zone's own element (the Editorial header's) stays, after the grid.
    const orn = box.kids.filter((k): k is ElNode => k.t === "el" && /(^|\s)mw-orn(\s|$)/.test(classOf(k.open) ?? ""));
    return `${open}\n${g}\n${orn.length ? `${printTree(orn)}\n` : ""}${box.close || `</${box.tag}>`}`;
  };
  const has = (z: Zone) => !!zones[z];
  const out: string[] = [];
  // A box frame's own element (data-mw-frame, hidden until a frame is picked) stays first.
  const frames = src.kids.filter((k): k is ElNode => k.t === "el" && /\sdata-mw-frame(\s|>|=)/.test(k.open));
  if (frames.length) out.push(printTree(frames));
  if (src.kept.length) out.push(src.kept.join("\n"));
  if (has("top")) out.push(grid("top"));
  const cols = BODY_ZONES.filter(has);
  // In a forum row (L4) the body is also the frame's words box, so base/frames.css places it
  // beside, over or under the forum image as it placed the old .mw-frame-body.
  const words = /\sdata-mw-frame-scope(\s|>|=)/.test(src.open) ? " mw-frame-body" : "";
  if (cols.length) out.push(`<div class="mw-card-body${words}">\n${cols.map(grid).join("\n")}\n</div>`);
  if (has("bottom")) out.push(grid("bottom"));
  // The mini profile's one zone (L2d), in its own template.
  if (has("mini")) out.push(grid("mini"));
  if (src.tail.length) out.push(src.tail.join("\n"));
  const open = src.open.replace(/^<([a-zA-Z][\w-]*)/, (m) => `${m} data-mw-card`);
  return `${src.before}${open}\n${out.join("\n")}\n${src.close}${src.after}`;
}

// Printed once in a skin that has a canvas. The renderer sets each piece's grid-area inline.
export const CANVAS_CSS = `/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${CANVAS_COLS}), minmax(0, 1fr));
  grid-auto-rows: ${CANVAS_ROW}px;
  min-height: calc(var(--mw-rows) * ${CANVAS_ROW}px);
  max-width: ${CANVAS_DESIGN_WIDTH}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

.mw-canvas[data-mw-g='2'] {
  min-height: calc(var(--mw-rows-g) * ${CANVAS_ROW}px);
}

/* Cards (L2): zones in normal flow, the body's columns side by side, each as tall as its own
   pieces. A live piece's last row grows with its words (grid-template-rows on the zone). */
[data-mw-card]:not([data-mw-frame-scope]) {
  display: block !important;
}

/* A forum row (L4) keeps its own layout: its image frame and the card's body sit where the
   part puts the frame and the words. */
[data-mw-frame-scope][data-mw-card] > .mw-card-body {
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
}

/* Words over the forum image: the body keeps to its words, so the photo shows above them. */
.mw-forumimg-place-behind [data-mw-frame-scope][data-mw-card] > .mw-card-body {
  flex-grow: 0;
}

.mw-zone {
  max-width: none;
}

.mw-card-body {
  display: flex;
  align-items: flex-start;
}

.mw-card-body > .mw-zone,
.mw-card-body > [data-mw-zone-box] {
  flex: var(--mw-share) 1 0%;
  min-width: 0;
}

[data-mw-zone-box] {
  display: block !important;
  width: auto !important;
  box-sizing: border-box;
}

@media (max-width: 767px), (max-device-width: 767px) {
  .mw-card-body {
    flex-direction: column;
    align-items: stretch;
  }

  .mw-card-body > .mw-zone,
  .mw-card-body > [data-mw-zone-box] {
    flex: none;
    width: 100% !important;
  }
}

[data-mw-cp] {
  min-width: 0;
  width: auto !important;
  max-width: none !important;
  height: auto !important;
  margin: 0 !important;
  box-sizing: border-box;
  position: relative;
}

/* A menu that opens (L1a-3) draws over the rest of the bar and the page under it while open. */
details[data-mw-cp][open],
[data-mw-cp]:has(details[open]) {
  z-index: 1000 !important;
}

.mw-canvas:has(details[open]) {
  z-index: 1000;
}

/* A line (Foundation's divider) keeps its own thickness, centered in its rows. */
[data-mw-cp].fc-divider {
  height: 2px !important;
  align-self: center;
}

/* A panel fills its frame, whatever its own element's alignment (the Cover profile's name box). */
[data-mw-panel] {
  align-self: stretch !important;
  justify-self: stretch !important;
}

/* Words sit at the top of their rows at their own height. Their rows grow to fit them. */
[data-mw-words] {
  align-self: start;
}

[data-mw-cp][style*="aspect-ratio"] {
  height: auto;
  align-self: start;
}

@media (max-width: 600px), (max-device-width: 600px) {
  .mw-canvas {
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: auto;
    min-height: 0;
  }

  .mw-zone {
    grid-template-rows: none !important;
  }

  [data-mw-cp] {
    grid-area: auto !important;
    grid-row: var(--mw-pr) / span var(--mw-ps, 1) !important;
    grid-column: 1 / -1 !important;
  }

  [data-mw-cp]:not([data-mw-panel]) {
    margin-block: 4px !important;
  }

  [data-mw-phone~="hide"][data-mw-cp] {
    display: none !important;
  }
}
`;

export function usesCanvas(spec: { layout?: { canvases?: Record<string, unknown> } }): boolean {
  return !!spec.layout?.canvases && Object.keys(spec.layout.canvases).length > 0;
}

export { SLOT_RE };
