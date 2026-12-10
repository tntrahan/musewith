// The edges between a card's body columns (canvas zones plan, L2c): while editing, the pointer
// near an edge shows a resize cursor, and a drag moves the edge. A line follows the pointer,
// snapped to the card's 48 columns, and the release sends the left column's new width. The
// panel's width box does the same. Stacked columns (phones) have no edge.
// Runs in the browser: no zod, no Node imports.

import { CARD_COLS, ZONE_MIN_COLS } from "../../spec/card";

const GRIP = 5; // px each side of an edge
const RULES = `html[data-mw-edge],html[data-mw-edge] *{cursor:col-resize!important}`;

type Column = { box: Element; zone: "c1" | "c2" | "c3"; section: string; r: DOMRect };
type Edge = { left: Column; right: Column; first: number; total: number; cols: number };

export type EdgeOut = { t: "colWidth"; section: string; zone: "c1" | "c2" | "c3"; cols: number };

// A card's body columns, left to right, or [] when they stack.
function columnsOf(card: Element): Column[] {
  const out: Column[] = [];
  for (const z of card.querySelectorAll("[data-mw-canvas]")) {
    const m = /^(\w+)\/(c[123])$/.exec(z.getAttribute("data-mw-canvas") ?? "");
    if (!m) continue;
    const box = z.closest("[data-mw-zone-box]") ?? z;
    out.push({ box, zone: m[2] as Column["zone"], section: m[1]!, r: box.getBoundingClientRect() });
  }
  out.sort((a, b) => a.r.left - b.r.left);
  for (let i = 1; i < out.length; i++) if (out[i]!.r.left < out[i - 1]!.r.right - 2) return [];
  return out;
}

function edgeAt(doc: Document, x: number, y: number): Edge | null {
  for (const card of doc.querySelectorAll("[data-mw-card], [data-mw-canvas-pre][data-mw-canvas$='/c1']")) {
    const host = card.hasAttribute("data-mw-card") ? card : card.parentElement;
    if (!host) continue;
    const cols = columnsOf(host);
    if (cols.length < 2) continue;
    const first = cols[0]!.r.left;
    const total = cols[cols.length - 1]!.r.right - first;
    for (let i = 0; i < cols.length - 1; i++) {
      const a = cols[i]!;
      const b = cols[i + 1]!;
      const ex = (a.r.right + b.r.left) / 2;
      const top = Math.max(a.r.top, b.r.top);
      const bottom = Math.max(a.r.bottom, b.r.bottom);
      if (Math.abs(x - ex) <= GRIP && y >= top && y <= bottom && total > 0) return { left: a, right: b, first: a.r.left, total, cols: Math.round(((a.r.right - first) / total) * CARD_COLS) - Math.round(((a.r.left - first) / total) * CARD_COLS) };
    }
  }
  return null;
}

export function startEdges(doc: Document, on: () => boolean, send: (m: EdgeOut) => void): void {
  const win = doc.defaultView!;
  const style = doc.createElement("style");
  style.textContent = RULES;
  doc.head.append(style);
  let drag: (Edge & { span: number; line: HTMLElement; now: number }) | null = null;
  let swallow = false;
  win.addEventListener(
    "pointermove",
    (e) => {
      if (drag) {
        // Snap to the card's columns, each column keeping its least width.
        const step = drag.total / CARD_COLS;
        const want = Math.round((e.clientX - drag.left.r.left) / step);
        drag.now = Math.max(ZONE_MIN_COLS, Math.min(drag.span - ZONE_MIN_COLS, want));
        drag.line.style.left = `${drag.left.r.left + drag.now * step - 1}px`;
        e.preventDefault();
        return;
      }
      const near = on() && e.buttons === 0 ? edgeAt(doc, e.clientX, e.clientY) : null;
      if (near) doc.documentElement.setAttribute("data-mw-edge", "");
      else doc.documentElement.removeAttribute("data-mw-edge");
    },
    true,
  );
  win.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button !== 0 || !on()) return;
      const edge = edgeAt(doc, e.clientX, e.clientY);
      if (!edge) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const step = edge.total / CARD_COLS;
      const span = Math.round((edge.right.r.right - edge.left.r.left) / step);
      const line = doc.createElement("mw-edge");
      const top = Math.min(edge.left.r.top, edge.right.r.top);
      const bottom = Math.max(edge.left.r.bottom, edge.right.r.bottom);
      line.setAttribute("style", `position:fixed;z-index:2147483646;width:2px;background:#ff2e88;pointer-events:none;top:${top}px;height:${bottom - top}px;left:${edge.left.r.right - 1}px`);
      doc.body.append(line);
      drag = { ...edge, span, line, now: edge.cols };
      (e.target as Element | null)?.setPointerCapture?.(e.pointerId);
    },
    true,
  );
  const end = (e: Event, keep: boolean) => {
    if (!drag) return;
    const d = drag;
    drag = null;
    d.line.remove();
    doc.documentElement.removeAttribute("data-mw-edge");
    e.preventDefault();
    e.stopImmediatePropagation();
    swallow = true;
    setTimeout(() => (swallow = false), 0);
    if (keep && d.now !== d.cols) send({ t: "colWidth", section: d.left.section, zone: d.left.zone, cols: d.now });
  };
  win.addEventListener("pointerup", (e) => end(e, true), true);
  win.addEventListener("pointercancel", (e) => end(e, false), true);
  win.addEventListener(
    "click",
    (e) => {
      if (!swallow) return;
      swallow = false;
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );
}
