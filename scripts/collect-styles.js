// Runs inside the rendered page (Playwright). Collects computed colors, borders and fonts for
// every element with a class, keyed by tag and classes. Colors are normalized to rgba() so
// rgb(), rgba(), hex and color(srgb ...) compare as equal.
(props) => {
  const ctx = document.createElement("canvas").getContext("2d");
  const norm = (v) => {
    if (!/rgb|color\(|#/.test(v)) return v;
    const m = v.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/);
    if (m) {
      const a = m[4] === undefined ? 1 : Math.round(parseFloat(m[4]) * 100) / 100;
      return "rgba(" + [m[1], m[2], m[3]].map((x) => Math.round(parseFloat(x) * 255)).join(", ") + ", " + a + ")";
    }
    ctx.fillStyle = "#000";
    ctx.fillStyle = v;
    const f = ctx.fillStyle;
    if (f.startsWith("#")) return "rgba(" + parseInt(f.slice(1, 3), 16) + ", " + parseInt(f.slice(3, 5), 16) + ", " + parseInt(f.slice(5, 7), 16) + ", 1)";
    const r = f.match(/^rgba\(([^)]+)\)$/);
    if (r) {
      const p = r[1].split(/,\s*/);
      return "rgba(" + p.slice(0, 3).join(", ") + ", " + Math.round(parseFloat(p[3]) * 100) / 100 + ")";
    }
    return f;
  };
  const out = {};
  const counts = {};
  for (const el of document.querySelectorAll("body [class]")) {
    if (el.closest("script, style, .mw-mock-ad")) continue;
    const key = el.tagName.toLowerCase() + "." + el.className.trim().split(/\s+/).sort().join(".");
    counts[key] = (counts[key] || 0) + 1;
    const cs = getComputedStyle(el);
    const values = {};
    for (const p of props) values[p] = norm(cs.getPropertyValue(p));
    const hasBorder = parseFloat(cs.borderTopWidth) || parseFloat(cs.borderLeftWidth) || parseFloat(cs.borderBottomWidth);
    if (!hasBorder) {
      delete values["border-top-color"];
      delete values["border-left-color"];
      delete values["border-bottom-color"];
    }
    out[key + "#" + counts[key]] = values;
  }
  return out;
}
