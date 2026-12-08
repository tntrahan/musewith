// Show a color (port of the old FIND_JS): the panel opens a color, and the frame finds what is
// drawn in it (text in it, boxes filled with it, or lines in it), scrolls the first one into
// view and flashes them for 3 seconds. It answers with the count, so the page can try another
// sample page when the color isn't on this one. Marks use an attribute, never a class.

const CSS = `@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}`;

export function findColor(doc: Document, hex: string, kind: "text" | "fill" | "line"): number {
  const win = doc.defaultView!;
  if (!doc.querySelector("style[data-mw-find]")) {
    const st = doc.createElement("style");
    st.setAttribute("data-mw-find", "");
    st.textContent = CSS;
    doc.head.appendChild(st);
  }
  for (const x of doc.querySelectorAll("[data-mw-found]")) x.removeAttribute("data-mw-found");
  const n = parseInt(hex.slice(1), 16);
  const want = `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
  const hits: Element[] = [];
  const all = doc.body.getElementsByTagName("*");
  for (let i = 0; i < all.length && hits.length < 60; i++) {
    const el = all[i]!;
    const cs = win.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    let ok = false;
    if (kind === "text") ok = cs.color === want && [...el.childNodes].some((c) => c.nodeType === 3 && !!c.textContent?.trim());
    else if (kind === "line") ok = (["Top", "Right", "Bottom", "Left"] as const).some((s) => parseFloat(cs.getPropertyValue(`border-${s.toLowerCase()}-width`)) > 0 && cs.getPropertyValue(`border-${s.toLowerCase()}-color`) === want);
    else ok = cs.backgroundColor === want && !hits.some((h) => h.contains(el));
    if (ok) hits.push(el);
  }
  for (const h of hits) h.setAttribute("data-mw-found", "");
  hits[0]?.scrollIntoView({ block: "center", behavior: "smooth" });
  setTimeout(() => hits.forEach((h) => h.removeAttribute("data-mw-found")), 3000);
  return hits.length;
}
