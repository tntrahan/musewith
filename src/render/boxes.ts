// Elements that move (free placement plan, F5b). A library element the buyer moved is an
// "el:<address>" piece in another box's arrangement: a part's slot ("slot:...") or an element
// that holds others ("el:<address>" box). applyBoxes lifts each moved element out of its home
// and prints it in its target, in every tree of one family together (header and navigation
// share the wrapper. Every other template is a family of its own for now).
//
// It runs after the slots expand (expandSlots in the paid skin, pickSlots in the preview) and
// before fillTemplate, so the {{#if}} blocks are still there. A moved element prints inside:
//   - the {{#if}} blocks that held it at home, so it shows exactly when it showed at home
//   - "carry" wrappers: one display: contents box per home ancestor the target lacks, from the
//     lowest shared ancestor down, with that ancestor's classes and nothing else. Its block and
//     part CSS keeps matching. Never ids, links or data-mw-* attributes.
// A slot holds a moved element as a placeholder (<mw-elp a="<address>">) that expandSlots and
// pickSlots print. Its grid cell, layer and editor marks move onto the element itself.
//
// With no "el:" entries, the trees come back unchanged, byte for byte.
// No zod and no Node imports: the browser runs this.

import { parseTree, printTree, type ElNode, type TNode } from "./tree";
import { bottom, gridOpen, phoneAttrs, pieceAttrs, rowsOfBox, type GridView } from "./grid";
import { isElId, type BoxArrangement, type Piece } from "../spec/arrangement";

export { isElId };
export const elPlaceholder = (address: string): string => `<mw-elp a="${address}"></mw-elp>`;

const INLINE = new Set(["a", "abbr", "b", "bdi", "bdo", "cite", "code", "em", "i", "img", "kbd", "label", "mark", "q", "s", "small", "span", "strong", "sub", "sup", "time", "u", "var", "svg", "button", "input", "select"]);

// Elements that can hold others as an "el:" box: not void, not locked (Jcink's pieces, scripts,
// text boxes, an {{#if}} that crosses it), not drawing inside an SVG, and not one of the
// elements whose children HTML fixes or that would turn a box into a link or a heading.
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const NOT_BOX = new Set(["a", "button", "label", "select", "table", "thead", "tbody", "tr", "ul", "ol", "p", "h1", "h2", "h3", "h4", "h5", "h6", "svg"]);
export const canHold = (n: ElNode): boolean => !!n.addr && !n.locked && !VOID.has(n.tag) && !NOT_BOX.has(n.tag) && !/\/\s*>$/.test(n.open);

// The boxes applyBoxes reads, with each canvas's moved elements as one more box (K3): their
// placeholders print where the canvas puts them, and they leave home like any moved element.
export function boxesWithCanvases(layout: { boxes?: Record<string, BoxArrangement>; canvases?: Record<string, { pieces: { id: string; hidden?: true }[] }> } | undefined): Record<string, BoxArrangement> {
  const boxes = layout?.boxes ?? {};
  const extra = Object.entries(layout?.canvases ?? {})
    .map(([key, c]) => [`canvas:${key}`, { pieces: c.pieces.filter((p) => isElId(p.id)).map((p) => ({ id: p.id, entry: "el", ...(p.hidden ? { hidden: true as const } : {}) })) }] as const)
    .filter(([, a]) => a.pieces.length);
  return extra.length ? { ...boxes, ...Object.fromEntries(extra) } : boxes;
}

// Every address a box names as a piece, hidden ones included: they leave home and never print.
export function movedAddresses(boxes: Record<string, BoxArrangement>): Set<string> {
  const out = new Set<string>();
  for (const a of Object.values(boxes)) for (const p of a.pieces) if (isElId(p.id)) out.add(p.id.slice(3));
  return out;
}

type IfNode = Extract<TNode, { t: "if" }>;
type Container = ElNode | IfNode;
interface Found {
  tree: string;
  node: ElNode;
  chain: Container[]; // ancestors, outermost first
  siblings: TNode[]; // the list that holds node
  // The part template it belongs to ("postRow.foundation/mini_profile"), and where in chain that
  // template's own ancestors start. The preview prints a post's mini profile inside its post
  // row, the paid skin keeps them apart, so carry boxes only ever copy the home template's own.
  tpl: string;
  tplStart: number;
}

// The part template an address belongs to: "<part>/<template>" for part elements. Block
// elements ("fh-search@0") belong to the template around them.
const tplOf = (address: string | undefined, around: string): string => (address && address.split("@")[0]!.includes("/") ? address.split("@")[0]! : around);

const attr = (open: string, name: string): string | undefined => new RegExp(`\\s${name}="([^"]*)"`).exec(open)?.[1];

function index(tree: string, nodes: TNode[], chain: Container[], tpls: string[], around: string, byAddr: Map<string, Found>, holders: Map<string, Found>): void {
  const startOf = (tpl: string) => {
    let k = tpls.length;
    while (k > 0 && tpls[k - 1] === tpl) k--;
    return k;
  };
  for (const n of nodes) {
    if (n.t === "el") {
      if (n.tag === "mw-elp") {
        const a = attr(n.open, "a");
        if (a) holders.set(a, { tree, node: n, chain, siblings: nodes, tpl: around, tplStart: startOf(around) });
        continue;
      }
      const a = attr(n.open, "data-mw-el");
      const tpl = tplOf(a, around);
      if (a && !byAddr.has(a)) byAddr.set(a, { tree, node: n, chain, siblings: nodes, tpl, tplStart: startOf(tpl) });
      index(tree, n.kids, [...chain, n], [...tpls, tpl], tpl, byAddr, holders);
    } else if (n.t === "if") index(tree, n.kids, [...chain, n], [...tpls, around], around, byAddr, holders);
  }
}

// Extra attributes and style join the element's own opening tag. The style goes first, so the
// element's own style still wins where both set something.
function withAttrs(open: string, attrs: string, style: string): string {
  if (!attrs && !style) return open;
  const m = /^<([a-zA-Z][\w:-]*)/.exec(open)!;
  let rest = open.slice(m[0].length);
  if (style) {
    const own = /\sstyle="([^"]*)"/.exec(rest);
    if (own) rest = rest.replace(own[0], ` style="${style};${own[1]}"`);
    else attrs = `${attrs} style="${style}"`.trim();
  }
  return `<${m[1]}${attrs ? ` ${attrs}` : ""}${rest}`;
}

// What a placeholder carries for the element: every attribute but "a", and its style.
function holderAttrs(open: string): { attrs: string; style: string } {
  const body = open.replace(/^<mw-elp/, "").replace(/\/?>$/, "");
  const style = /\sstyle="([^"]*)"/.exec(body)?.[1] ?? "";
  const attrs = body.replace(/\sa="[^"]*"/, "").replace(/\sstyle="[^"]*"/, "").trim();
  return { attrs, style };
}

// The element as it prints in its target: its home {{#if}} blocks and carry wrappers around it.
// Built as nodes that share the element's children, so whatever else moves in or out of it
// shows when the trees print at the end.
function carried(home: Found, target: { tree: string; tpl: string; chain: Container[] }, attrs: string, style: string): TNode {
  let shared = home.tplStart;
  if (home.tree === target.tree && home.tpl === target.tpl) {
    shared = 0;
    while (shared < home.chain.length && shared < target.chain.length && home.chain[shared] === target.chain[shared]) shared++;
  }
  let node: TNode = { ...home.node, open: withAttrs(home.node.open, attrs, style) };
  const wrap = INLINE.has(home.node.tag) ? "span" : "div";
  for (let k = home.chain.length - 1; k >= shared; k--) {
    const c = home.chain[k]!;
    if (c.t === "if") node = { t: "if", open: c.open, close: c.close, kids: [node] };
    else {
      const cls = /\sclass=(["'])([\s\S]*?)\1/.exec(c.open)?.[2]?.trim();
      if (cls) node = { t: "el", tag: wrap, open: `<${wrap} class="${cls}" style="display:contents">`, close: `</${wrap}>`, kids: [node], addr: null, locked: null };
    }
  }
  return node;
}

// An {{#if}} block left holding only whitespace after a cut goes too.
function prune(nodes: TNode[], emptied: Set<TNode>): void {
  for (let k = nodes.length - 1; k >= 0; k--) {
    const n = nodes[k]!;
    if (n.t !== "el" && n.t !== "if") continue;
    prune(n.kids, emptied);
    if (n.t === "if" && emptied.has(n) && n.kids.every((x) => x.t === "text" && !x.raw.trim())) nodes.splice(k, 1);
  }
}

const cut = (f: Found) => {
  const at = f.siblings.indexOf(f.node);
  if (at >= 0) f.siblings.splice(at, 1);
};

export function applyBoxes(trees: Record<string, string>, boxes: Record<string, BoxArrangement>): Record<string, string> {
  const moved = movedAddresses(boxes);
  const elBoxes = Object.entries(boxes).filter(([k]) => k.startsWith("el:"));
  if (!moved.size && !elBoxes.length) return trees;
  const parsed: Record<string, TNode[]> = {};
  const byAddr = new Map<string, Found>();
  const holders = new Map<string, Found>();
  for (const [name, html] of Object.entries(trees)) {
    if (!html.includes("data-mw-el=") && !html.includes("<mw-elp")) continue;
    parsed[name] = parseTree(html, name);
    index(name, parsed[name], [], [], "", byAddr, holders);
  }
  if (!Object.keys(parsed).length) return trees;
  // A piece never moves inside itself. The editor refuses it, so this only guards a bad spec.
  for (const address of moved) {
    const home = byAddr.get(address);
    if (!home) continue;
    const targets = [holders.get(address), ...elBoxes.filter(([, a]) => a.pieces.some((p) => p.id === `el:${address}`)).map(([k]) => byAddr.get(k.slice(3)))];
    for (const t of targets) if (t && (t.node === home.node || t.chain.includes(home.node))) throw new Error(`${address} cannot move inside itself`);
  }
  // Element boxes: the listed pieces print where the first own listed child sat, or at the end.
  const puts: { into: TNode[]; at: TNode; node: () => TNode }[] = [];
  for (const [key, a] of elBoxes) {
    const box = byAddr.get(key.slice(3));
    if (!box) continue;
    const shown = a.pieces.filter((p) => !p.hidden && isElId(p.id) && byAddr.has(p.id.slice(3)));
    // A box that only keeps hidden elements prints nothing new, so any element may keep them.
    if (shown.length && (box.node.locked || VOID.has(box.node.tag) || NOT_BOX.has(box.node.tag))) throw new Error(`${key} cannot hold other elements`);
    const anchor: TNode = { t: "raw", raw: "" }; // raw, so prune never drops a block that holds it
    const own = box.node.kids.findIndex((k) => k.t === "el" && a.pieces.some((p) => p.id === `el:${attr(k.open, "data-mw-el")}`));
    box.node.kids.splice(own >= 0 ? own : box.node.kids.length, 0, anchor);
    const inside = { tree: box.tree, tpl: box.tpl, chain: [...box.chain, box.node] };
    puts.push({ into: box.node.kids, at: anchor, node: () => elBoxNode(a, shown, (p, attrs, style) => carried(byAddr.get(p.id.slice(3))!, inside, attrs, style)) });
  }
  // Placeholders in slots.
  for (const [address, holder] of holders) {
    const home = byAddr.get(address);
    const { attrs, style } = holderAttrs(holder.node.open);
    puts.push({ into: holder.siblings, at: holder.node, node: () => (home ? carried(home, holder, attrs, style) : { t: "text", raw: "" }) });
  }
  // Cut every moved element from home, then put each in its target. Nothing prints until the end.
  const emptied = new Set<TNode>();
  for (const address of moved) {
    const home = byAddr.get(address);
    if (!home) continue;
    cut(home);
    for (const c of home.chain) if (c.t === "if") emptied.add(c);
  }
  for (const nodes of Object.values(parsed)) prune(nodes, emptied);
  for (const p of puts) {
    const at = p.into.indexOf(p.at);
    if (at >= 0) p.into.splice(at, 1, p.node());
  }
  const out = { ...trees };
  for (const [name, nodes] of Object.entries(parsed)) out[name] = printTree(nodes);
  return out;
}

function elBoxNode(a: BoxArrangement, shown: Piece[], put: (p: Piece, attrs: string, style: string) => TNode): TNode {
  const nl = (): TNode => ({ t: "text", raw: "\n" });
  const kids = (list: TNode[]) => list.flatMap((n, i) => (i ? [nl(), n] : [n]));
  if (!a.grid) return { t: "if", open: "", close: "", kids: kids(shown.map((p) => { const { attrs, style } = phoneAttrs(p.phone); return put(p, attrs, style); })) };
  const cells = shown.map((p) => p.cell!).filter(Boolean);
  const view: GridView = { cols: a.grid.cols, rows: Math.max(a.grid.rows ?? 1, bottom(cells)), fill: false, gapX: a.grid.gapX, ...rowsOfBox(a.grid), cells };
  const pieces = shown.map((p) => {
    const { attrs, style } = pieceAttrs(p);
    return put(p, attrs, style);
  });
  return { t: "el", tag: "div", open: gridOpen(view, undefined, true), close: "</div>", kids: [nl(), ...kids(pieces), nl()], addr: null, locked: null };
}
