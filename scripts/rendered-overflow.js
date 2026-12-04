// Rendered overflow check: runs inside the page, after layout. Finds anything that runs past
// the side of the screen, and anything trapped in a sideways-scrolling box (people on phones
// rarely notice those scrollbars). Reports the outermost element only, so one wide table is
// one problem, not fifty.
// Skipped on purpose: hidden or decorative elements, things fixed to the screen (scroll
// buttons, menus that slide in), the mock ad, and boxes clipped on purpose (overflow hidden).
() => {
  const skipSelector = "[aria-hidden='true'], .mw-mock-ad, script, style, noscript, template, option";
  const width = document.documentElement.clientWidth;
  const found = [];
  const reported = [];
  function name(el) {
    const cls = el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/)[0] : "";
    return el.tagName.toLowerCase() + (el.id ? "#" + el.id : cls);
  }
  function hidden(el) {
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) < 0.05) return true;
      if (cs.position === "fixed") return true;
    }
    return false;
  }
  // The nearest ancestor that clips or scrolls sideways, if any.
  function clipper(el) {
    for (let e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      const ox = getComputedStyle(e).overflowX;
      if (ox !== "visible") return { el: e, scrolls: ox === "auto" || ox === "scroll" };
    }
    return null;
  }
  const all = document.body.querySelectorAll("*");
  for (const el of all) {
    if (el.closest(skipSelector)) continue;
    if (reported.some((r) => r.contains(el))) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) continue;
    const clip = clipper(el);
    let problem = null;
    if (clip && clip.scrolls) {
      const box = clip.el.getBoundingClientRect();
      if (r.right > box.right + 2 && clip.el.scrollWidth > clip.el.clientWidth + 2) {
        problem = `${name(el)} is wider than ${name(clip.el)} and needs a sideways scroll`;
      }
    } else if (!clip) {
      if (r.right > width + 2 || r.left < -2) problem = `${name(el)} runs past the edge of the screen (${Math.round(r.left)} to ${Math.round(r.right)}px of ${width}px)`;
    }
    if (problem && !hidden(el)) {
      reported.push(clip && clip.scrolls ? clip.el : el);
      found.push(problem);
    }
  }
  return found;
}
