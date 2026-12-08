// Keeping the buyer's place across redraws. The frame reports a ScrollAnchor: the piece or
// element nearest the top of the screen and how far from the top it sat. The next page puts
// that same element back at that spot before it is shown, whichever box scrolls (many skins
// scroll an inner box, not the window). Never a path of child positions, which a change shifts.
// An address shows many times (every post's date), so the value carries which copy: "#n".

import type { ScrollAnchor } from "../protocol";

const ATTRS = ["data-mw-piece", "data-mw-el"] as const;

function fixedish(win: Window, el: Element): boolean {
  for (let e: Element | null = el; e; e = e.parentElement) {
    const p = win.getComputedStyle(e).position;
    if (p === "fixed" || p === "sticky") return true;
  }
  return false;
}

function copyIndex(doc: Document, attr: string, value: string, el: Element): number {
  let n = 0;
  for (const x of doc.querySelectorAll(`[${attr}]`)) {
    if (x === el) return n;
    if (x.getAttribute(attr) === value) n++;
  }
  return 0;
}

export function anchorOf(doc: Document): ScrollAnchor {
  const win = doc.defaultView!;
  const top = win.scrollY;
  for (const f of [0.15, 0.3, 0.5]) {
    let el = doc.elementFromPoint(win.innerWidth / 2, win.innerHeight * f);
    while (el && !ATTRS.some((a) => el!.hasAttribute(a))) el = el.parentElement;
    if (!el || fixedish(win, el)) continue;
    const attr = ATTRS.find((a) => el!.hasAttribute(a))!;
    const value = el.getAttribute(attr)!;
    return { value: `${attr === "data-mw-piece" ? "p" : "e"}:${value}#${copyIndex(doc, attr, value, el)}`, offset: el.getBoundingClientRect().top, top };
  }
  return { value: null, offset: 0, top };
}

function scrollBox(win: Window, el: Element): Element | null {
  for (let e = el.parentElement; e && e !== e.ownerDocument.body && e !== e.ownerDocument.documentElement; e = e.parentElement) {
    const o = win.getComputedStyle(e).overflowY;
    if ((o === "auto" || o === "scroll") && e.scrollHeight > e.clientHeight) return e;
  }
  return null;
}

export function restoreAnchor(doc: Document, a: ScrollAnchor | null): void {
  if (!a) return;
  const win = doc.defaultView!;
  const m = a.value && /^([pe]):(.+)#(\d+)$/.exec(a.value);
  if (m) {
    const attr = m[1] === "p" ? "data-mw-piece" : "data-mw-el";
    const el = [...doc.querySelectorAll(`[${attr}]`)].filter((x) => x.getAttribute(attr) === m[2])[Number(m[3])];
    if (el) {
      const delta = el.getBoundingClientRect().top - a.offset;
      const box = scrollBox(win, el);
      if (box) box.scrollTop += delta;
      else win.scrollBy(0, delta);
      return;
    }
  }
  win.scrollTo(0, a.top);
}

// Reports the anchor 100 ms after scrolling stops.
export function watchScroll(doc: Document, send: (a: ScrollAnchor) => void): void {
  let t: ReturnType<typeof setTimeout> | undefined;
  doc.addEventListener(
    "scroll",
    () => {
      clearTimeout(t);
      t = setTimeout(() => send(anchorOf(doc)), 100);
    },
    true,
  );
}
