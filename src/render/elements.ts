// Every element inside a part or piece, addressed (Tracey, 2026-12-06: "Each element/div
// inside of a container/part/component should be customizable AND moveable").
//
// Address: "<source>@<path>". The source is a block id ("mi-lastpost") or a part template
// ("postRow.top/mini_profile", "header.hero/wrapper"). The path counts element children from
// the top of the source file: "0" is the first top-level element, "0.2" its third child.
// Children inside {{#if}} blocks count whether or not the block is kept, so an address never
// moves when the buyer maps a field. A library change that adds or removes elements before an
// element shifts its address, so keep element order stable inside blocks and templates.
//
// markElements gives every element data-mw-el="<address>" when the library is loaded.
// keepMarks then drops every mark the buyer did not use, so the paid skin carries only the
// addresses its own styles and moves read. The preview keeps them all while the buyer picks
// elements (ComposeOptions.inspect), and keeps only the used ones otherwise, so the preview
// and the paid skin stay identical.
//
// Never marked: Jcink's required pieces (the permalink anchor and the quick-edit block, which
// must stay exact), scripts and styles, the inside of an SVG, line breaks and our own
// <mw-...> markers. No zod and no Node imports: the browser runs this.

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const RAW = new Set(["script", "style", "textarea", "title"]);
const NEVER = new Set(["script", "style", "textarea", "title", "br", "wbr", "html", "head", "body", "meta", "link", "base", "template", "noscript", "option", "source", "track", "param"]);

// Jcink's required pieces stay exactly as Jcink writes them.
const LOCKED = (tag: string) => /\bid=["']pid_/.test(tag) || /^<a\s+name=['"]entry/.test(tag);

function skipTo(html: string, i: number, end: string): number {
  const j = html.indexOf(end, i);
  return j < 0 ? html.length : j + end.length;
}

// The end of an opening tag that starts at i, skipping quoted values and macros inside it.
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

export interface ElementVisit {
  address: string;
  tag: string;
  // Position of the opening tag in the source.
  start: number;
  end: number;
}

// Walks the elements of a source in order, with their addresses. markElements and the tests use it.
export function walkElements(html: string, source: string, visit: (e: ElementVisit) => void): void {
  const counters: number[] = [0];
  const stack: { tag: string; path: string; locked: boolean }[] = [];
  let i = 0;
  while (i < html.length) {
    if (html.startsWith("<!--", i)) {
      i = skipTo(html, i + 4, "-->");
      continue;
    }
    if (html.startsWith("<%", i)) {
      i = skipTo(html, i + 2, "%>");
      continue;
    }
    if (html.startsWith("{{", i)) {
      i = skipTo(html, i + 2, "}}");
      continue;
    }
    if (html[i] !== "<") {
      i++;
      continue;
    }
    const close = /^<\/([a-zA-Z][\w:-]*)\s*>/.exec(html.slice(i, i + 80));
    if (close) {
      const name = close[1]!.toLowerCase();
      const at = stack.map((s) => s.tag).lastIndexOf(name);
      if (at >= 0) {
        stack.length = at;
        counters.length = at + 1;
      }
      i += close[0].length;
      continue;
    }
    const open = /^<([a-zA-Z][\w:-]*)/.exec(html.slice(i, i + 80));
    if (!open) {
      i++;
      continue;
    }
    const tag = open[1]!.toLowerCase();
    const end = tagEnd(html, i);
    const text = html.slice(i, end + 1);
    const selfClosing = VOID.has(tag) || /\/\s*>$/.test(text);
    const parent = stack[stack.length - 1];
    const depth = stack.length;
    const index = counters[depth]!;
    counters[depth] = index + 1;
    const path = parent ? `${parent.path}.${index}` : String(index);
    const locked = (parent?.locked ?? false) || LOCKED(text);
    if (!locked && !NEVER.has(tag) && !tag.startsWith("mw-") && !(parent && parent.tag === "svg")) visit({ address: `${source}@${path}`, tag, start: i, end });
    i = end + 1;
    if (RAW.has(tag)) {
      i = skipTo(html, i, `</${tag}`);
      i = skipTo(html, i, ">");
      counters.length = depth + 1;
      continue;
    }
    if (tag === "svg") {
      // An SVG is one element: what is inside it is drawing, not page structure.
      i = skipTo(html, i, "</svg>");
      continue;
    }
    if (!selfClosing) {
      stack.push({ tag, path, locked });
      counters.length = depth + 2;
      counters[depth + 1] = 0;
    }
  }
}

// Gives every element its address.
export function markElements(html: string, source: string): string {
  const at: { end: number; address: string }[] = [];
  walkElements(html, source, (e) => at.push({ end: e.end, address: e.address }));
  let out = html;
  for (let k = at.length - 1; k >= 0; k--) {
    const { end, address } = at[k]!;
    // Before "/>" on a self-closing tag, else before ">".
    const slash = out[end - 1] === "/" ? end - 1 : end;
    const pad = out[slash - 1] === " " ? "" : " ";
    out = `${out.slice(0, slash)}${pad}data-mw-el="${address}"${slash < end ? " " : ""}${out.slice(slash)}`;
  }
  return out;
}

// A mark always sits last in its opening tag, so this never touches a stylesheet's
// [data-mw-el="..."] selectors.
const MARK = / ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;

// Drops every mark except the addresses in keep. keep "all" leaves them as they are.
export function keepMarks(html: string, keep: Set<string> | "all"): string {
  if (keep === "all") return html;
  return html.replace(MARK, (m, address: string) => (keep.has(address) ? m : ""));
}

// Where the element whose opening tag starts at i ends (after its closing tag).
function elementEnd(html: string, i: number): number {
  const name = /^<([a-zA-Z][\w:-]*)/.exec(html.slice(i, i + 80))![1]!.toLowerCase();
  const open = tagEnd(html, i);
  if (VOID.has(name) || html[open - 1] === "/") return open + 1;
  let depth = 1;
  let k = open + 1;
  while (k < html.length) {
    if (html.startsWith("<!--", k)) k = skipTo(html, k + 4, "-->");
    else if (html.startsWith("{{", k)) k = skipTo(html, k + 2, "}}");
    else if (html[k] === "<") {
      const m = /^<(\/?)([a-zA-Z][\w:-]*)/.exec(html.slice(k, k + 80));
      if (!m || m[2]!.toLowerCase() !== name) {
        k = m && !m[1] ? tagEnd(html, k) + 1 : k + 1;
        continue;
      }
      if (m[1]) {
        depth -= 1;
        const e = skipTo(html, k, ">");
        if (depth === 0) return e;
        k = e;
      } else {
        const e = tagEnd(html, k);
        if (html[e - 1] !== "/") depth += 1;
        k = e + 1;
      }
    } else k++;
  }
  return html.length;
}

// Puts the marked children of each reordered element in the buyer's order (spec.moves[...].order,
// a list of child numbers, the last part of each child's address). Children left out of the
// list keep their places after the listed ones. Text between children stays where it is.
export function applyOrders(html: string, orders: Record<string, number[]>): string {
  let out = html;
  for (const [parent, order] of Object.entries(orders)) {
    if (!order.length) continue;
    const tag = `data-mw-el="${parent}"`;
    let from = 0;
    for (;;) {
      const at = out.indexOf(tag, from);
      if (at < 0) break;
      // The opening tag that holds this mark: the nearest "<" before it that starts a tag
      // (macros inside the tag start with "<!--", so they are passed over).
      let s = out.lastIndexOf("<", at);
      while (s > 0 && !/^<[a-zA-Z]/.test(out.slice(s, s + 2))) s = out.lastIndexOf("<", s - 1);
      const open = tagEnd(out, s);
      const end = elementEnd(out, s);
      // Direct marked children: walk the inside, one element at a time.
      const kids: { start: number; end: number; n: number }[] = [];
      let k = open + 1;
      const close = out.lastIndexOf("</", end - 1);
      while (k < close) {
        if (out.startsWith("<!--", k)) k = skipTo(out, k + 4, "-->");
        else if (out.startsWith("{{", k)) k = skipTo(out, k + 2, "}}");
        else if (/^<[a-zA-Z]/.test(out.slice(k, k + 2))) {
          const e = elementEnd(out, k);
          const t = out.slice(k, tagEnd(out, k) + 1);
          const m = new RegExp(`data-mw-el="${parent.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}\\.(\\d+)"`).exec(t);
          if (m) kids.push({ start: k, end: e, n: Number(m[1]) });
          k = e;
        } else k++;
      }
      const rank = (n: number) => {
        const r = order.indexOf(n);
        return r < 0 ? order.length + n : r;
      };
      const sorted = [...kids].sort((a, b) => rank(a.n) - rank(b.n));
      let rebuilt = out.slice(0, kids[0]?.start ?? end);
      if (kids.length > 1) {
        kids.forEach((slot, i) => {
          rebuilt += out.slice(sorted[i]!.start, sorted[i]!.end);
          rebuilt += out.slice(slot.end, kids[i + 1]?.start ?? slot.end);
        });
        rebuilt += out.slice(kids[kids.length - 1]!.end);
        out = rebuilt;
      }
      from = at + tag.length;
    }
  }
  return out;
}
