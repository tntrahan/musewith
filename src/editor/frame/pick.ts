// Hover and naming. Every element carries its address (data-mw-el). Hovering outlines the
// element under the pointer and a small tag names it. Clicks select (select.ts, main.ts), and
// chainOf gives the panel the selected element and each marked element around it (address,
// tag, the start of its words, its text color and the fills behind it). Outlines use
// attributes, never class names.

import type { ChainItem, FrameBoot } from "../protocol";
import type { PieceRef } from "../edits";
import type { LayoutSection } from "../../spec/sections";
import type { Overlay } from "./overlay";

// A header image piece that prints nothing yet (no picture) shows as a striped box in the
// editor only, so the buyer sees what it is. The paid skin and a plain preview stay as they are.
// A piece that draws its picture as a background (the Split Cover's image half) is marked
// data-mw-pic before these rules load, so the stripes never cover a real picture.
const RULES = `[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]):not([data-mw-pic]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}[data-mw-card] [data-mw-canvas]{outline:1px dashed rgba(255,46,136,.28);outline-offset:-1px}`;
// The last rule shows a card's zone edges faintly while editing (L2c).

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
  const m = a && /^(\w+)\/([\w-]+)\/(el:[\w.\/~@-]+|[\w-]+(?:~\d{1,2})?)$/.exec(a);
  return m ? { section: m[1] as LayoutSection, slot: m[2]!, id: m[3]! } : null;
}

function what(el: Element): string {
  const t = el.tagName.toLowerCase();
  if (t === "a") return "Link";
  if (t === "img") return "Picture";
  if (/^h[1-6]$/.test(t)) return "Heading";
  if (t === "button") return "Button";
  if (t === "input" || t === "select" || t === "textarea") return "Box to type in";
  if (["p", "span", "b", "i", "em", "strong"].includes(t)) return (el.textContent ?? "").trim() ? "Words" : "Box";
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
  hover(t: EventTarget | null, x: number, y: number): void;
}

// What the panel needs about a selected element and each marked element around it.
export function chainOf(win: Window, el: Element): ChainItem[] {
  const doc = win.document;
  const chain: ChainItem[] = [];
  for (let x: Element | null = marked(el); x; x = marked(x.parentElement)) {
    chain.push({ a: x.getAttribute("data-mw-el")!, tag: x.tagName.toLowerCase(), text: (x.textContent ?? "").trim().slice(0, 60), fg: win.getComputedStyle(x).color, bg: behind(win, x) });
    if (chain.length > 12) break;
  }
  if (!chain.length) return chain;
  const at = marked(el)!;
  const cs = win.getComputedStyle(at);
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
    width: Math.round(at.getBoundingClientRect().width),
    pic: at.tagName === "IMG" || at.querySelector("img") || cs.backgroundImage.includes("url(") ? 1 : 0,
    // It holds Jcink's ad or copyright (the editor's markers around them): the Style card
    // greys out what could hide, fade, blur, tilt or cut them.
    // It shows words (or takes typing): ornaments, pictures and shapes get no Words settings.
    words: (at.textContent ?? "").trim() || at.matches("input, textarea, select") || at.querySelector("input, textarea, select") ? 1 : 0,
    guard: at.querySelector('mw-mark[data-k="ad"], mw-mark[data-k="cr"]') ? 1 : 0,
    // A canvas piece, or its block's own box: its frame on the canvas sets its size.
    // A header not yet edited is still drawn from its part, marked as a canvas to be.
    framed: at.matches("[data-mw-cp], [data-mw-cp] > *") || (at.hasAttribute("data-mw-piece") && !!at.closest("[data-mw-canvas]")) ? 1 : 0,
  };
  return chain;
}

// Hover: a dashed outline and a name tag, nothing else (R7). Forms never submit.
export function startPick(doc: Document, boot: FrameBoot, overlay: Overlay, busy: () => boolean): Picker {
  const win = doc.defaultView!;
  const style = doc.createElement("style");
  style.setAttribute("data-mw-frame", "");
  style.textContent = RULES;
  for (const e of doc.querySelectorAll('[data-mw-piece][data-mw-kind="image"]:empty'))
    if (win.getComputedStyle(e).backgroundImage.includes("url(")) e.setAttribute("data-mw-pic", "");
  doc.head.append(style);
  let cur: Element | null = null;

  const hover = (t: EventTarget | null, x: number, y: number) => {
    if (t === overlay.host) {
      overlay.showTag(null);
      return;
    }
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
    "submit",
    (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );
  return { hover };
}
