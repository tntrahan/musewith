// Canvas helpers that measure the page (canvas plan, K2). Measurements stay in the frame: they
// size a resize's limits and ask for room for words. They are never saved as they are.

import { CANVAS_ROW } from "../../spec/sections";
import { FIT_SLACK } from "../../spec/canvas";

// The widest word in an element, in page pixels. A word broken over two lines counts whole.
export function longestWord(el: Element, max = 400): number {
  const doc = el.ownerDocument;
  const walker = doc.createTreeWalker(el, 4 /* NodeFilter.SHOW_TEXT */);
  const range = doc.createRange();
  let best = 0;
  let seen = 0;
  for (let n = walker.nextNode(); n && seen < max; n = walker.nextNode()) {
    const text = n.textContent ?? "";
    for (const m of text.matchAll(/\S+/g)) {
      if (++seen > max) break;
      range.setStart(n, m.index!);
      range.setEnd(n, m.index! + m[0].length);
      let w = 0;
      for (const r of range.getClientRects()) w += r.width;
      best = Math.max(best, w);
    }
  }
  return best;
}

// Pieces whose words need more rows than their frame gives: each one's rows from what it draws.
// Only words (kinds in `words`) grow. A picture keeps its shape, a panel its size.
export function wordsRoom(canvas: Element, key: string, words: readonly string[]): { id: string; h: number }[] {
  const out: { id: string; h: number }[] = [];
  for (const el of canvas.querySelectorAll<HTMLElement>(`[data-mw-piece^="${key}/"]`)) {
    if (!words.includes(el.getAttribute("data-mw-kind") ?? "")) continue;
    const box = el.getBoundingClientRect();
    if (!box.height) continue;
    // What the words draw (the piece sits at the top of its rows at its own height), against the
    // rows its frame spans.
    const range = el.ownerDocument.createRange();
    range.selectNodeContents(el);
    const low = [...range.getClientRects()].reduce((m, r) => (r.height > 0 ? Math.max(m, r.bottom) : m), box.bottom);
    const need = Math.ceil((low - box.top - FIT_SLACK) / CANVAS_ROW);
    const span = /span\s+(\d+)/.exec(el.ownerDocument.defaultView!.getComputedStyle(el).gridRowEnd);
    const has = span ? Number(span[1]) : Math.round(box.height / CANVAS_ROW);
    if (need > has) out.push({ id: el.getAttribute("data-mw-piece")!.slice(key.length + 1), h: need });
  }
  return out;
}
