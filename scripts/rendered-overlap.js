// Rendered overlap check: runs inside the page, after layout. Finds lines of text that sit on
// top of other lines of text, like a description spilling over the counts below it.
// It measures each visible line of text where the browser actually drew it, and reports pairs
// from different elements that cover each other by more than a quarter of the smaller line.
// Skipped on purpose: hidden or decorative text (aria-hidden, faded layers), text fixed or
// stuck to the screen (scroll buttons, sticky bars pass over content by design), the mock ad,
// and text that is invisible (opacity 0, like hover panels before they open).
() => {
  const skipSelector = "[aria-hidden='true'], .mw-mock-ad, script, style, noscript, template";
  const lines = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const fixedCache = new Map();
  function isFixed(el) {
    if (fixedCache.has(el)) return fixedCache.get(el);
    let found = false;
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.position === "fixed" || cs.position === "sticky") { found = true; break; }
    }
    fixedCache.set(el, found);
    return found;
  }
  function invisible(el) {
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) < 0.05) return true;
    }
    return false;
  }
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent.trim()) continue;
    const el = node.parentElement;
    if (!el || el.closest(skipSelector) || isFixed(el) || invisible(el)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const r of range.getClientRects()) {
      if (r.width < 2 || r.height < 2) continue;
      lines.push({ el, node, left: r.left + scrollX, right: r.right + scrollX, top: r.top + scrollY, bottom: r.bottom + scrollY });
    }
  }
  lines.sort((a, b) => a.top - b.top);
  const found = [];
  const seen = new Set();
  for (let i = 0; i < lines.length; i++) {
    const a = lines[i];
    for (let j = i + 1; j < lines.length && lines[j].top < a.bottom; j++) {
      const b = lines[j];
      if (a.node === b.node || a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w <= 0 || h <= 0) continue;
      const smaller = Math.min((a.right - a.left) * (a.bottom - a.top), (b.right - b.left) * (b.bottom - b.top));
      if (w * h < smaller * 0.25) continue;
      const name = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/)[0] : "");
      const key = [name(a.el), name(b.el)].sort().join("|");
      if (seen.has(key)) continue;
      seen.add(key);
      found.push({
        first: name(a.el),
        second: name(b.el),
        text: (a.node.textContent.trim().slice(0, 30) + " / " + b.node.textContent.trim().slice(0, 30)),
      });
    }
  }
  return found;
}
