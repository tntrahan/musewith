// Rendered ornament check: runs inside the page, after layout.
// 1. Card corners (the ::before and ::after flourishes) must not touch any text.
// 2. Dividers (.mw-orn) must sit centered in their box, never stranded to one side.
// Returns a list of plain-language problems.
() => {
  const found = [];
  function name(el) {
    const cls = el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/)[0] : "";
    return el.tagName.toLowerCase() + (el.id ? "#" + el.id : cls);
  }
  function visible(el) {
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) < 0.05) return false;
    }
    return true;
  }
  function textRects(root) {
    const rects = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent.trim()) continue;
      const parent = node.parentElement;
      if (!parent || parent.closest("[aria-hidden='true'], script, style, option") || !visible(parent)) continue;
      // Lines cut off by a box with hidden overflow (a faded, clamped description) cannot be
      // seen, so only the part inside every clipping box counts.
      const clips = [];
      for (let e = parent; e && e !== root.parentElement; e = e.parentElement) {
        const o = getComputedStyle(e);
        if (/hidden|clip/.test(o.overflowX + o.overflowY)) clips.push(e.getBoundingClientRect());
      }
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const raw of range.getClientRects()) {
        let r = { left: raw.left, top: raw.top, right: raw.right, bottom: raw.bottom };
        for (const c of clips) r = { left: Math.max(r.left, c.left), top: Math.max(r.top, c.top), right: Math.min(r.right, c.right), bottom: Math.min(r.bottom, c.bottom) };
        if (r.right - r.left > 1 && r.bottom - r.top > 1) rects.push({ r, text: node.textContent.trim().slice(0, 30) });
      }
    }
    return rects;
  }
  const px = (v) => (v === "auto" ? null : parseFloat(v));

  // 1. Corners.
  for (const el of document.body.querySelectorAll("*")) {
    for (const pseudo of ["::before", "::after"]) {
      const cs = getComputedStyle(el, pseudo);
      if (cs.content === "none" || cs.position !== "absolute" || cs.display === "none") continue;
      const mask = cs.maskImage || cs.webkitMaskImage || "";
      if (!mask.includes("svg")) continue;
      if (!visible(el)) continue;
      const box = el.getBoundingClientRect();
      const w = px(cs.width), h = px(cs.height);
      if (!w || !h) continue;
      const left = px(cs.left) !== null ? box.left + px(cs.left) : box.right - px(cs.right) - w;
      const top = px(cs.top) !== null ? box.top + px(cs.top) : box.bottom - px(cs.bottom) - h;
      const corner = { left: left + 2, top: top + 2, right: left + w - 2, bottom: top + h - 2 };
      for (const { r, text } of textRects(el)) {
        if (r.left < corner.right && r.right > corner.left && r.top < corner.bottom && r.bottom > corner.top) {
          found.push(`Ornament corner touches text in ${name(el)} ("${text}")`);
          break;
        }
      }
    }
  }

  // 2. Dividers centered in their box.
  for (const orn of document.querySelectorAll(".mw-orn")) {
    if (!visible(orn)) continue;
    const r = orn.getBoundingClientRect();
    if (r.width < 4) continue;
    if (parseFloat(getComputedStyle(orn).flexGrow) > 0) continue; // fills a gap in a row on purpose
    const parent = orn.parentElement;
    const p = parent.getBoundingClientRect();
    const ps = getComputedStyle(parent);
    const inner = { left: p.left + parseFloat(ps.paddingLeft) + parseFloat(ps.borderLeftWidth), right: p.right - parseFloat(ps.paddingRight) - parseFloat(ps.borderRightWidth) };
    if (Math.abs((r.left - inner.left) - (inner.right - r.right)) > 8) {
      found.push(`Ornament divider sits off center in ${name(parent)}`);
    }
  }
  return found;
}
