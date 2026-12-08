// Picking (port of the old pickJs). Every element carries its address (data-mw-el). Hovering
// outlines the element under the pointer and a small tag names it. A click picks it instead of
// following a link, and the frame sends the element, each marked element around it (address,
// tag, the start of its words, its text color and the fills behind it) and the piece it sits
// in, so the panel can name it, step out to a parent and show its layout. The picked element
// stays outlined after a redraw. Outlines use attributes, never class names.

import type { ChainItem, FrameBoot } from "../protocol";
import type { PieceRef } from "../edits";
import type { LayoutSection } from "../../spec/sections";
import type { Overlay } from "./overlay";

const RULES = `[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}`;
const pickedRule = (a: string) => `[data-mw-el="${a.replace(/["\\]/g, "")}"]{outline:3px solid #ff2e88!important;outline-offset:2px!important}`;

function alpha(c: string): number {
  if (c === "transparent") return 0;
  const i = c.indexOf("/");
  if (i >= 0) return parseFloat(c.slice(i + 1));
  if (c.startsWith("rgba(")) return parseFloat(c.slice(5, -1).split(",")[3]!);
  return 1;
}

// The fills behind an element, from its own out to the first solid one.
function behind(win: Window, x: Element | null): string[] {
  const l: string[] = [];
  for (; x; x = x.parentElement) {
    const c = win.getComputedStyle(x).backgroundColor;
    const a = alpha(c);
    if (a > 0) l.push(c);
    if (a >= 1) return l;
  }
  l.push("rgb(255, 255, 255)");
  return l;
}

export const marked = (t: EventTarget | null): Element | null => {
  let e = t as Element | null;
  while (e && e.nodeType === 1 && !e.hasAttribute("data-mw-el")) e = e.parentElement;
  return e && e.nodeType === 1 ? e : null;
};

export function pieceRefOf(el: Element | null): PieceRef | null {
  const a = el?.getAttribute("data-mw-piece");
  const m = a && /^(\w+)\/([\w-]+)\/([\w-]+)$/.exec(a);
  return m ? { section: m[1] as LayoutSection, slot: m[2]!, id: m[3]! } : null;
}

function what(el: Element): string {
  const t = el.tagName.toLowerCase();
  if (t === "a") return "Link";
  if (t === "img") return "Picture";
  if (/^h[1-6]$/.test(t)) return "Heading";
  if (t === "button") return "Button";
  if (t === "input" || t === "select" || t === "textarea") return "Box to type in";
  if (["p", "span", "b", "i", "em", "strong"].includes(t)) return "Words";
  if (t === "ul" || t === "ol") return "List";
  if (t === "li") return "List item";
  return "Box";
}

export function nameIt(el: Element, names: Record<string, string>): string {
  const p = el.closest("[data-mw-piece]");
  const k = p && names[p.getAttribute("data-mw-kind") ?? ""];
  if (p === el && k) return k;
  return what(el) + (k ? ` in ${k}` : "");
}

export interface Picker {
  select(address: string | null): void;
  hover(t: EventTarget | null, x: number, y: number): void;
}

export function startPick(doc: Document, boot: FrameBoot, overlay: Overlay, send: (chain: ChainItem[], piece: PieceRef | null) => void, busy: () => boolean): Picker {
  const win = doc.defaultView!;
  const style = doc.createElement("style");
  style.setAttribute("data-mw-frame", "");
  const picked = doc.createElement("style");
  picked.setAttribute("data-mw-frame", "");
  style.textContent = RULES;
  doc.head.append(style, picked);
  let cur: Element | null = null;
  const select = (a: string | null) => (picked.textContent = a ? pickedRule(a) : "");
  select(boot.picked);

  const hover = (t: EventTarget | null, x: number, y: number) => {
    if (t === overlay.host) return;
    const el = busy() ? null : marked(t);
    if (el !== cur) {
      cur?.removeAttribute("data-mw-hover");
      cur = el;
      cur?.setAttribute("data-mw-hover", "");
    }
    overlay.showTag(el ? nameIt(el, boot.names) : null, x, y);
  };
  doc.addEventListener("mouseleave", () => hover(null, 0, 0));

  win.addEventListener(
    "click",
    (e) => {
      if (e.target === overlay.host) return; // a grip or the trash can
      const el = marked(e.target);
      if (!el || busy()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const chain: ChainItem[] = [];
      for (let x: Element | null = el; x; x = marked(x.parentElement)) {
        chain.push({ a: x.getAttribute("data-mw-el")!, tag: x.tagName.toLowerCase(), text: (x.textContent ?? "").trim().slice(0, 60), fg: win.getComputedStyle(x).color, bg: behind(win, x) });
        if (chain.length > 12) break;
      }
      const cs = win.getComputedStyle(el);
      const n = (v: string) => parseFloat(v) || 0;
      chain[0]!.theme = doc.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      chain[0]!.now = {
        size: n(cs.fontSize),
        weight: n(cs.fontWeight),
        spacing: n(cs.letterSpacing),
        lineHeight: cs.lineHeight === "normal" ? 1.3 : n(cs.lineHeight) / (n(cs.fontSize) || 16),
        padX: n(cs.paddingLeft),
        padY: n(cs.paddingTop),
        radius: n(cs.borderTopLeftRadius),
        opacity: n(cs.opacity),
        color: cs.color,
        background: cs.backgroundColor,
        width: Math.round(el.getBoundingClientRect().width),
        pic: el.tagName === "IMG" || el.querySelector("img") || cs.backgroundImage.includes("url(") ? 1 : 0,
      };
      select(chain[0]!.a);
      send(chain, pieceRefOf(el.closest("[data-mw-piece]")));
    },
    true,
  );
  win.addEventListener(
    "submit",
    (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );
  return { select, hover };
}
