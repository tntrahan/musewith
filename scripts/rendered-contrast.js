// Runs inside the rendered page (Playwright). Finds visible text whose real, computed
// color fails WCAG contrast against the real background behind it.
// Text over a background image is reported separately: it needs a person to look.
() => {
  function rgba(str) {
    const m = str.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lin(c) {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  function lum(c) {
    return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  }
  function over(top, under) {
    const a = top.a;
    return { r: top.r * a + under.r * (1 - a), g: top.g * a + under.g * (1 - a), b: top.b * a + under.b * (1 - a), a: 1 };
  }
  // Composite every background layer from the page root down to the element.
  function backgroundOf(el) {
    const chain = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) chain.unshift(n);
    let color = { r: 255, g: 255, b: 255, a: 1 };
    let image = false;
    for (const n of chain) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== "none" && !cs.backgroundImage.startsWith("linear-gradient(rgba(0, 0, 0, 0)")) image = true;
      const bg = rgba(cs.backgroundColor);
      if (bg && bg.a > 0) {
        color = over(bg, color);
        if (bg.a >= 0.95) image = false;
      }
    }
    // Fixed full-page photo layers sit behind everything (Foundation uses body::before).
    const before = getComputedStyle(document.body, "::before");
    if (before.backgroundImage && before.backgroundImage !== "none") {
      let solid = false;
      for (const n of chain) {
        const bg = rgba(getComputedStyle(n).backgroundColor);
        if (bg && bg.a >= 0.95) solid = true;
      }
      if (!solid) image = true;
    }
    return { color, image };
  }
  const out = [];
  const seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) === 0) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    // Skip decoration, the mock ad, and post bodies: posts hold member-written HTML, not the skin.
    // Post bodies are .postcolor on topics, and the second td.post1 of each search result.
    if (el.closest("[aria-hidden='true'], .mw-mock-ad, .postcolor, .tablebasic td.post1 + td.post1")) continue;
    const fg = rgba(cs.color);
    if (!fg) continue;
    const { color: bg, image } = backgroundOf(el);
    const fgOnBg = over(fg, bg);
    const l1 = lum(fgOnBg), l2 = lum(bg);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const size = parseFloat(cs.fontSize);
    const bold = Number(cs.fontWeight) >= 700;
    const large = size >= 24 || (bold && size >= 18.66);
    const need = large ? 3 : 4.5;
    // Effective opacity through ancestors.
    let opacity = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
    if (ratio < need || opacity < 0.6) {
      const id = el.id ? "#" + el.id : "";
      const cls = typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).join(".") : "";
      out.push({
        selector: el.tagName.toLowerCase() + id + cls,
        text: t.textContent.trim().slice(0, 40),
        ratio: Math.round(ratio * 100) / 100,
        need,
        overImage: image,
        faded: opacity < 0.6,
      });
    }
  }
  return out;
}
