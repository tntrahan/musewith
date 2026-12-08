// The element tree of a library source (free placement plan, F5a). A part template, a wrapper
// or a block parsed into nodes, so the renderer can lift an element out of its home and print
// it in another box (F5b) while everything else prints byte for byte as written.
//
//   el    an element: its opening tag as written, its children, its closing tag ("" when the
//         source leaves it to close itself, as HTML allows). addr is the element's address,
//         exactly as markElements in src/render/elements.ts gives it, or null when it gets none.
//   text  words, macros, plain comments and whitespace
//   if    a {{#if}} or {{#unless}} block that opens and closes inside the same element
//   slot  {{slot:name}}
//   raw   the inside of a script, style, textarea, title or SVG, and <% %> tags
//
// printTree(parseTree(s)) === s for every library source. src/test/tree.test.ts proves it.
//
// locked says why an element must stay where it is:
//   jcink    Jcink's required pieces (the permalink anchor, the quick-edit block) and their insides
//   script   a script, style, textarea or title
//   if-span  an {{#if}} opens inside it and closes outside it, or the other way round. Moving it
//            would cut the block in two. Its {{#if}} and {{/if}} stay as text.
//   text-box it holds words or macros directly. It moves as one, its children stay inside it.
//
// No zod and no Node imports: the browser runs this.

export type LockReason = "jcink" | "script" | "if-span" | "text-box";

export type TNode =
  | { t: "el"; tag: string; open: string; close: string; kids: TNode[]; addr: string | null; locked: LockReason | null }
  | { t: "text"; raw: string }
  | { t: "if"; open: string; close: string; kids: TNode[] }
  | { t: "slot"; name: string }
  | { t: "raw"; raw: string };

export type ElNode = Extract<TNode, { t: "el" }>;

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const RAW = new Set(["script", "style", "textarea", "title"]);
const NEVER = new Set(["script", "style", "textarea", "title", "br", "wbr", "html", "head", "body", "meta", "link", "base", "template", "noscript", "option", "source", "track", "param"]);
const JCINK = (tag: string) => /\bid=["']pid_/.test(tag) || /^<a\s+name=['"]entry/.test(tag);

function skipTo(html: string, i: number, end: string): number {
  const j = html.indexOf(end, i);
  return j < 0 ? html.length : j + end.length;
}

// Same as tagEnd in elements.ts: the ">" of an opening tag, skipping quotes, macros and placeholders.
function tagEnd(html: string, i: number): number {
  let k = i + 1;
  while (k < html.length) {
    const c = html[k]!;
    if (html.startsWith("<!--", k)) k = skipTo(html, k + 4, "-->");
    else if (html.startsWith("{{", k)) k = skipTo(html, k + 2, "}}");
    else if (c === '"' || c === "'") {
      let q = k + 1;
      while (q < html.length && html[q] !== c) q = html.startsWith("<!--", q) ? skipTo(html, q + 4, "-->") : q + 1;
      k = q + 1;
    } else if (c === ">") return k;
    else k++;
  }
  return html.length - 1;
}

type Tok =
  | { k: "text"; s: string }
  | { k: "raw"; s: string }
  | { k: "slot"; name: string }
  | { k: "ifo"; s: string; kind: string }
  | { k: "ifc"; s: string; kind: string }
  | { k: "open"; s: string; tag: string; self: boolean; inner?: string; close?: string; addr: string | null; jcink: boolean }
  | { k: "close"; s: string; tag: string };

// Pass 1: tokens, with every element's address worked out exactly as walkElements does.
function tokenize(html: string, source: string): { toks: Tok[]; closes: Map<number, number>; elStack: number[][] } {
  const toks: Tok[] = [];
  const closes = new Map<number, number>(); // open token -> its explicit close token
  const elStack: number[][] = []; // open elements before each token
  const counters: number[] = [0];
  const stack: { tag: string; path: string; locked: boolean; tok: number }[] = [];
  let text = "";
  const push = (t: Tok) => {
    if (text) {
      toks.push({ k: "text", s: text });
      elStack.push(stack.map((s) => s.tok));
      text = "";
    }
    elStack.push(stack.map((s) => s.tok));
    toks.push(t);
  };
  let i = 0;
  while (i < html.length) {
    if (html.startsWith("<!--", i)) {
      const j = skipTo(html, i + 4, "-->");
      text += html.slice(i, j);
      i = j;
      continue;
    }
    if (html.startsWith("<%", i)) {
      const j = skipTo(html, i + 2, "%>");
      push({ k: "raw", s: html.slice(i, j) });
      i = j;
      continue;
    }
    if (html.startsWith("{{", i)) {
      const j = skipTo(html, i + 2, "}}");
      const s = html.slice(i, j);
      const slot = /^\{\{slot:([\w-]+)\}\}$/.exec(s);
      const ifo = /^\{\{#(if|unless) /.exec(s);
      const ifc = /^\{\{\/(if|unless)\}\}$/.exec(s);
      if (slot) push({ k: "slot", name: slot[1]! });
      else if (ifo) push({ k: "ifo", s, kind: ifo[1]! });
      else if (ifc) push({ k: "ifc", s, kind: ifc[1]! });
      else text += s;
      i = j;
      continue;
    }
    if (html[i] !== "<") {
      text += html[i];
      i++;
      continue;
    }
    const close = /^<\/([a-zA-Z][\w:-]*)\s*>/.exec(html.slice(i, i + 80));
    if (close) {
      const name = close[1]!.toLowerCase();
      const at = stack.map((s) => s.tag).lastIndexOf(name);
      if (at >= 0) {
        push({ k: "close", s: close[0], tag: name });
        closes.set(stack[at]!.tok, toks.length - 1);
        stack.length = at;
        counters.length = at + 1;
      } else text += close[0];
      i += close[0].length;
      continue;
    }
    const open = /^<([a-zA-Z][\w:-]*)/.exec(html.slice(i, i + 80));
    if (!open) {
      text += html[i];
      i++;
      continue;
    }
    const tag = open[1]!.toLowerCase();
    const end = tagEnd(html, i);
    const s = html.slice(i, end + 1);
    const self = VOID.has(tag) || /\/\s*>$/.test(s);
    const parent = stack[stack.length - 1];
    const depth = stack.length;
    const index = counters[depth]!;
    counters[depth] = index + 1;
    const path = parent ? `${parent.path}.${index}` : String(index);
    const locked = (parent?.locked ?? false) || JCINK(s);
    const addr = !locked && !NEVER.has(tag) && !tag.startsWith("mw-") && !(parent && parent.tag === "svg") ? `${source}@${path}` : null;
    i = end + 1;
    if (RAW.has(tag) || tag === "svg") {
      // walkElements skips a raw element's insides. The tree keeps them as one raw node.
      const endTag = tag === "svg" ? "</svg>" : `</${tag}`;
      const j = html.indexOf(endTag, i);
      const innerEnd = j < 0 ? html.length : j;
      const closeEnd = j < 0 ? html.length : tag === "svg" ? j + 6 : skipTo(html, j, ">");
      push({ k: "open", s, tag, self: false, inner: html.slice(i, innerEnd), close: html.slice(innerEnd, closeEnd), addr, jcink: locked });
      if (RAW.has(tag)) counters.length = depth + 1;
      i = closeEnd;
      continue;
    }
    push({ k: "open", s, tag, self, addr, jcink: locked });
    if (!self) {
      stack.push({ tag, path, locked, tok: toks.length - 1 });
      counters.length = depth + 2;
      counters[depth + 1] = 0;
    }
  }
  push({ k: "text", s: "" });
  return { toks, closes, elStack };
}

const same = (a: number[], b: number[]) => a.length === b.length && a.every((x, k) => x === b[k]);

// Macros (<!-- |x| -->) and placeholders count as words. Plain comments and whitespace do not.
function hasWords(raw: string): boolean {
  return raw.replace(/<!--(?!\s*\|)[\s\S]*?-->/g, "").trim() !== "";
}

// Words that sit right inside an element, also inside its {{#if}} blocks.
function directWords(kids: TNode[]): boolean {
  return kids.some((k) => (k.t === "text" && hasWords(k.raw)) || (k.t === "if" && directWords(k.kids)));
}

export function parseTree(src: string, source: string): TNode[] {
  const { toks, closes, elStack } = tokenize(src, source);
  // Pair {{#if}} with {{/if}}. A pair is a block node only when both ends sit among the same
  // open elements. Otherwise both ends stay text and the elements that hold one end lock.
  const proper = new Set<number>();
  const spanLocked = new Set<number>();
  const ifs: { tok: number; kind: string }[] = [];
  toks.forEach((t, n) => {
    if (t.k === "ifo") ifs.push({ tok: n, kind: t.kind });
    else if (t.k === "ifc") {
      const at = ifs.map((f) => f.kind).lastIndexOf(t.kind);
      if (at < 0) return;
      const o = ifs[at]!.tok;
      ifs.length = at;
      const a = elStack[o]!;
      const b = elStack[n]!;
      if (same(a, b)) {
        proper.add(o);
        proper.add(n);
      } else for (const e of [...a.filter((x) => !b.includes(x)), ...b.filter((x) => !a.includes(x))]) spanLocked.add(e);
    }
  });

  const root: TNode[] = [];
  type Frame = { node: ElNode | Extract<TNode, { t: "if" }>; tok: number };
  const frames: Frame[] = [];
  const kids = () => (frames.length ? frames[frames.length - 1]!.node.kids : root);
  const addText = (s: string) => {
    if (!s) return;
    const list = kids();
    const last = list[list.length - 1];
    if (last?.t === "text") last.raw += s;
    else list.push({ t: "text", raw: s });
  };
  const els: { node: ElNode; tok: number }[] = [];
  toks.forEach((t, n) => {
    switch (t.k) {
      case "text":
        addText(t.s);
        break;
      case "raw":
        kids().push({ t: "raw", raw: t.s });
        break;
      case "slot":
        kids().push({ t: "slot", name: t.name });
        break;
      case "ifo":
        if (!proper.has(n)) addText(t.s);
        else {
          const node: TNode = { t: "if", open: t.s, close: "", kids: [] };
          kids().push(node);
          frames.push({ node, tok: n });
        }
        break;
      case "ifc":
        if (!proper.has(n)) addText(t.s);
        else {
          while (frames.length && frames[frames.length - 1]!.node.t !== "if") frames.pop();
          const f = frames.pop()!;
          f.node.close = t.s;
        }
        break;
      case "open": {
        const node: ElNode = { t: "el", tag: t.tag, open: t.s, close: "", kids: [], addr: t.addr, locked: t.jcink ? "jcink" : null };
        kids().push(node);
        els.push({ node, tok: n });
        if (t.inner !== undefined) {
          if (t.inner) node.kids.push({ t: "raw", raw: t.inner });
          node.close = t.close ?? "";
          if (RAW.has(t.tag) && !node.locked) node.locked = "script";
        } else if (!t.self) frames.push({ node, tok: n });
        break;
      }
      case "close": {
        // Pop to the element this closes. Elements above it close themselves ("").
        let f = frames.pop();
        while (f && !(f.node.t === "el" && closes.get(f.tok) === n)) f = frames.pop();
        if (f) f.node.close = t.s;
        break;
      }
    }
  });
  for (const { node, tok } of els) {
    if (node.locked) continue;
    if (spanLocked.has(tok)) node.locked = "if-span";
    else if (directWords(node.kids)) node.locked = "text-box";
  }
  return root;
}

export function printTree(nodes: TNode[]): string {
  let out = "";
  for (const n of nodes) {
    if (n.t === "text" || n.t === "raw") out += n.raw;
    else if (n.t === "slot") out += `{{slot:${n.name}}}`;
    else out += n.open + printTree(n.kids) + n.close;
  }
  return out;
}

// Every element node, in source order.
export function treeElements(nodes: TNode[], out: ElNode[] = []): ElNode[] {
  for (const n of nodes) {
    if (n.t === "el") out.push(n);
    if (n.t === "el" || n.t === "if") treeElements(n.kids, out);
  }
  return out;
}
