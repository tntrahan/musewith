// The page's selectable things as a SelectTree (free placement plan, section 5.5). Selectable:
// every element with an address (data-mw-el) and every piece root (data-mw-piece). A piece root
// is selected as a piece, anything else by its address. An element in a repeated template (a
// post) shares its address with its copies: findAll returns every copy, the frame draws the one
// the buyer clicked and outlines the others faintly. Measurements stay in the frame.

import type { Rect } from "../drop";
import type { PieceRef } from "../edits";
import type { LayoutSection } from "../../spec/sections";
import type { SelectRef, SelectTree } from "./select";

const SEL = "[data-mw-el],[data-mw-piece]";

export function pieceOfAttr(a: string | null): PieceRef | null {
  const m = a && /^(\w+)\/([\w-]+)\/(el:[\w.\/~@-]+|[\w-]+(?:~\d{1,2})?)$/.exec(a);
  return m ? { section: m[1] as LayoutSection, slot: m[2]!, id: m[3]! } : null;
}

export const pieceText = (p: PieceRef) => `${p.section}/${p.slot}/${p.id}`;

// The selectable element at or around a node.
export function selectableOf(node: EventTarget | null): Element | null {
  const el = node && (node as Node).nodeType === 1 ? (node as Element) : ((node as Node | null)?.parentElement ?? null);
  return el?.closest?.(SEL) ?? null;
}

export function refOf(el: Element): SelectRef {
  const p = pieceOfAttr(el.getAttribute("data-mw-piece"));
  return p ? { piece: p } : { address: el.getAttribute("data-mw-el")! };
}

export function findAll(doc: Document, ref: SelectRef): Element[] {
  const [attr, v] = "piece" in ref ? ["data-mw-piece", pieceText(ref.piece)] : ["data-mw-el", ref.address];
  return [...doc.querySelectorAll(`[${attr}]`)].filter((e) => e.getAttribute(attr) === v && !("address" in ref && e.hasAttribute("data-mw-piece")));
}

// An element's box. A display:contents wrapper has none of its own, so its children's union.
export function boxOf(el: Element): Rect | null {
  const r = el.getBoundingClientRect();
  if (r.width > 0 || r.height > 0) return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
  let out: Rect | null = null;
  for (const c of el.children) {
    const b = boxOf(c);
    if (b) out = out ? { left: Math.min(out.left, b.left), top: Math.min(out.top, b.top), right: Math.max(out.right, b.right), bottom: Math.max(out.bottom, b.bottom) } : b;
  }
  return out;
}

// The copy nearest the screen: the first one in view, else the first.
export function pickCopy(win: Window, list: Element[]): Element | null {
  return list.find((e) => {
    const b = boxOf(e);
    return b && b.bottom > 0 && b.top < win.innerHeight;
  }) ?? list[0] ?? null;
}

export function parentEl(el: Element): Element | null {
  return el.parentElement?.closest(SEL) ?? null;
}

// Jcink's required pieces are never selected (S28 adds more with F5).
export const isLocked = (el: Element) => el.hasAttribute("data-mw-lock");

// The tree around the element the buyer is working in. Questions about a ref answer for the
// copy in `focus` when it is one, so Tab in one post stays in that post.
export function domTree(doc: Document, focus: () => Element | null): SelectTree {
  const win = doc.defaultView!;
  const elOf = (r: SelectRef): Element | null => {
    const all = findAll(doc, r);
    const f = focus();
    if (f) {
      const near = all.find((e) => e === f || e.contains(f) || f.contains(e));
      if (near) return near;
    }
    return pickCopy(win, all);
  };
  const kids = (root: Element | null): SelectRef[] => {
    const scope = root ?? doc.body;
    if (!scope) return [];
    return [...scope.querySelectorAll(SEL)].filter((e) => parentEl(e) === root && boxOf(e)).map(refOf);
  };
  return {
    parent: (r) => {
      const el = elOf(r);
      const p = el && parentEl(el);
      return p ? refOf(p) : null;
    },
    children: (r) => kids(r ? elOf(r) : null),
    exists: (r) => {
      const el = elOf(r);
      return !!el && !!boxOf(el);
    },
    locked: (r) => {
      const el = elOf(r);
      return !el || isLocked(el);
    },
  };
}
