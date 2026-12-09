// The dragged piece follows the pointer (Tracey, 2026-12-09: true drag and drop, the way Wix and
// Squarespace's editors move the real element). The piece itself moves with a CSS translate, so
// it looks exactly as it does on the page. Boxes around it that clip their contents let it out
// while it drags. Everything goes back as it was when the drag ends, unless a drop was sent: then
// the piece waits where it was let go until the next render replaces the page.

const KEEP_MS = 1500; // a drop that never renders still puts the piece back

interface Saved {
  el: HTMLElement;
  style: string | null;
}

export interface Lift {
  follow(el: HTMLElement, dx: number, dy: number): void;
  end(kept: boolean): void;
  // Runs fn with the piece back in its place, for measuring.
  without<T>(fn: () => T): T;
}

export function startLift(doc: Document): Lift {
  let node: HTMLElement | null = null;
  let saved: Saved[] = [];
  let now = { dx: 0, dy: 0 };
  let timer: ReturnType<typeof setTimeout> | undefined;

  const keep = (el: HTMLElement) => saved.push({ el, style: el.getAttribute("style") });
  const restore = () => {
    for (const s of saved.reverse()) {
      if (s.style === null) s.el.removeAttribute("style");
      else s.el.setAttribute("style", s.style);
    }
    saved = [];
    node = null;
  };
  const place = () => {
    if (node) node.style.setProperty("translate", `${now.dx}px ${now.dy}px`, "important");
  };

  return {
    follow(el, dx, dy) {
      if (node !== el) {
        clearTimeout(timer);
        restore();
        node = el;
        keep(el);
        const win = doc.defaultView!;
        // Let it out of every box that clips, up to the page itself.
        for (let p = el.parentElement; p && p !== doc.body && p !== doc.documentElement; p = p.parentElement) {
          const cs = win.getComputedStyle(p);
          if (cs.overflow !== "visible" || cs.overflowX !== "visible" || cs.overflowY !== "visible" || cs.contain.includes("paint")) {
            keep(p);
            p.style.setProperty("overflow", "visible", "important");
            p.style.setProperty("contain", "none", "important");
          }
        }
        const s = el.style;
        if (win.getComputedStyle(el).position === "static") s.setProperty("position", "relative", "important");
        s.setProperty("z-index", "2147483000", "important");
        s.setProperty("pointer-events", "none", "important");
        s.setProperty("opacity", "0.88", "important");
        s.setProperty("box-shadow", "0 12px 32px rgba(0,0,0,.35)", "important");
        s.setProperty("cursor", "grabbing", "important");
        s.setProperty("transition", "none", "important");
      }
      now = { dx, dy };
      place();
    },
    end(kept) {
      clearTimeout(timer);
      if (!node) return;
      if (kept) timer = setTimeout(restore, KEEP_MS);
      else restore();
    },
    without(fn) {
      if (!node) return fn();
      node.style.removeProperty("translate");
      try {
        return fn();
      } finally {
        place();
      }
    },
  };
}
