// Measures each header part's default layout as a canvas, once, at library build time (canvas
// plan K1, docs/editor-plan-canvas.md), and writes library/canvases.json:
//   { "<part id>/main": { "pieces": [{ id, entry, frame: {x,y,w,h}, ratio? }], "height"? } }
// The first drag on a header with no canvas in the spec starts from this, so the page looks the
// same right after the drag. Never measured in the buyer's browser.
//
// For each header part it composes the Foundation spec with that part picked, on the index page,
// at 1280 px, as a guest, with the skin's own fonts, and measures every piece the part shows by default against the part's
// outer element (inside its padding, at most CANVAS_DESIGN_WIDTH wide, centered): x and w in
// CANVAS_COLS columns, y and h in CANVAS_ROW px rows (h rounded up). Pictures keep their shape
// (ratio). Panels (PANELS below) are measured from the element that holds their slot.
//
// Run: npx tsx scripts/canvas-layout.ts [--write]. Without --write it prints and checks only.
import fs from "node:fs";
import { createRequire } from "node:module";
import { buildPack, listPartIds } from "../src/preview/pack";
import { composePreview } from "../src/preview/compose";
import { parseThemeSpec, type ThemeSpec } from "../src/spec/schema";
import { CANVAS_COLS, CANVAS_DESIGN_WIDTH, CANVAS_ROW } from "../src/spec/sections";
import { FIT_SLACK, WORD_KINDS, WORD_SPARE, cleanFrame, pushDown, type Canvas, type CanvasPiece } from "../src/spec/canvas";

const require = createRequire(import.meta.url);
function loadPlaywright(): typeof import("playwright") {
  try {
    return require("playwright");
  } catch {
    return require("/opt/node-tools/node_modules/playwright");
  }
}

// Slots whose holding element draws a box of its own (a background, border or arch): it becomes
// a panel piece named after the slot. A block that holds a slot (the Hero's name panel) is a
// piece already and needs no entry here.
export const PANELS: Record<string, string[]> = {
  "header.arch": ["plate"],
  "header.split": ["plate"],
};
// Kinds that are pictures: they keep their shape.
const PICTURES = new Set(["image", "cover", "badge"]);

const write = process.argv.includes("--write");
const pack = buildPack();
const foundation = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")) as ThemeSpec;
const browser = await loadPlaywright().chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
// Only the skin's own fonts load: the builder shows them, so frames measured with a stand-in font
// would not fit the buyer's words. Nothing else leaves the page.
const FONT_HOSTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
await page.route("**/*", (r) => (r.request().url().startsWith("data:") || FONT_HOSTS.test(r.request().url()) ? r.continue() : r.abort()));
const settle = async () => {
  await page.waitForTimeout(100);
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 4000))]));
};

type Box = { left: number; top: number; width: number; height: number };
type Measured = { root: Box; pieces: { id: string; slot: string; kind: string; box: Box }[]; panels: { id: string; box: Box }[] };

// Pieces that draw nothing by default (the theme switch in a one-theme skin, a divider with no
// ornament, a picture with no image) show and get a few letters, so their place can be measured,
// as scripts/slot-layout.ts does.
const REVEAL = `(() => {
  for (const el of document.querySelectorAll('[data-mw-canvas="header/main"] [data-mw-piece]')) {
    if (getComputedStyle(el).display === "none") el.style.setProperty("display", "revert", "important");
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) {
      const t = document.createElement("span");
      t.textContent = "Mw";
      el.append(t);
    }
  }
})()`;

const MEASURE = (panelSelectors: [string, string][]) => `(() => {
  // The element the canvas prints in (the part's outer element), as the preview marks it.
  const root = document.querySelector('[data-mw-canvas="header/main"]');
  if (!root) return null;
  const cs = getComputedStyle(root);
  const r = root.getBoundingClientRect();
  const pl = parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), pr = parseFloat(cs.paddingRight) + parseFloat(cs.borderRightWidth);
  const pt = parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth), pb = parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth);
  const inner = { left: r.left + pl, top: r.top + pt, width: r.width - pl - pr, height: r.height - pt - pb };
  const box = (e) => { const b = e.getBoundingClientRect(); return { left: b.left, top: b.top, width: b.width, height: b.height }; };
  const pieces = [];
  for (const el of root.querySelectorAll('[data-mw-piece^="header/"]')) {
    const b = el.getBoundingClientRect();
    if (getComputedStyle(el).display === "none" || b.width < 1 || b.height < 1) continue;
    const [, slot, id] = el.getAttribute("data-mw-piece").split("/");
    pieces.push({ id, slot, kind: el.getAttribute("data-mw-kind") || id, box: box(el) });
  }
  const panels = [];
  for (const [id, sel] of ${JSON.stringify(panelSelectors)}) {
    const el = root.querySelector(sel);
    if (el) panels.push({ id, box: box(el) });
  }
  return { root: inner, pieces, panels };
})()`;

// Words that need more rows than their frame spans (the editor's wordsRoom, src/editor/frame/canvas.ts).
const NEED = `(() => {
  const out = [];
  for (const el of document.querySelectorAll('[data-mw-words][data-mw-piece^="header/main/"]')) {
    const box = el.getBoundingClientRect();
    if (!box.height) continue;
    const range = document.createRange();
    range.selectNodeContents(el);
    let low = box.bottom;
    for (const r of range.getClientRects()) if (r.height > 0) low = Math.max(low, r.bottom);
    const need = Math.ceil((low - box.top - ${FIT_SLACK}) / ${CANVAS_ROW});
    const span = /span\\s+(\\d+)/.exec(getComputedStyle(el).gridRowEnd);
    const has = span ? Number(span[1]) : Math.round(box.height / ${CANVAS_ROW});
    if (need > has) out.push({ id: el.getAttribute("data-mw-piece").slice(12), h: need });
  }
  return out;
})()`;

const out: Record<string, Canvas> = {};
const problems: string[] = [];
for (const id of listPartIds("library").filter((x) => x.startsWith("header."))) {
  const part = pack.parts[id];
  if (!part || !part.manifest.slots || !Object.keys(part.manifest.slots).length) continue;
  const spec = parseThemeSpec({ ...foundation, parts: { ...foundation.parts, header: { part: id, modifiers: {} } } });
  const html = composePreview(spec, { base: pack.base, page: pack.pages.index, parts: pack.parts }, "index", { markPieces: true }).html;
  await page.setContent(html, { waitUntil: "load" });
  await settle();
  await page.evaluate(REVEAL);
  // A panel is the element holding its slot's pieces: the nearest one with a class.
  const wrapper = fs.readFileSync(`library/parts/header/${id.slice("header.".length)}/wrapper.html`, "utf8");
  const sels: [string, string][] = (PANELS[id] ?? []).map((slot) => {
    const m = new RegExp(`<\\w+[^>]*class="([^"]+)"[^>]*>\\s*\\{\\{slot:${slot}\\}\\}`).exec(wrapper);
    if (!m) throw new Error(`${id}: no element holds {{slot:${slot}}}`);
    return [slot, `.${m[1]!.split(/\s+/)[0]}`];
  });
  const m = (await page.evaluate(MEASURE(sels))) as Measured | null;
  if (!m) {
    problems.push(`${id}: no header on the page`);
    continue;
  }
  const width = Math.min(m.root.width, CANVAS_DESIGN_WIDTH);
  const left = m.root.left + (m.root.width - width) / 2;
  const col = width / CANVAS_COLS;
  // Words never get narrower than they were: one pixel less can wrap a board name.
  const frame = (b: Box, words = false) =>
    cleanFrame({ x: Math.round((b.left - left) / col), y: Math.round((b.top - m.root.top) / CANVAS_ROW), w: Math.max(1, words ? Math.ceil((b.width + WORD_SPARE) / col) : Math.round(b.width / col)), h: Math.max(1, Math.ceil(b.height / CANVAS_ROW)) });
  const pieces: CanvasPiece[] = [];
  for (const p of m.panels) pieces.push({ id: p.id, entry: p.id, frame: frame(p.box) });
  const seen = new Set<string>();
  for (const p of m.pieces) {
    if (seen.has(p.id) || m.panels.some((q) => q.id === p.id)) continue;
    seen.add(p.id);
    const piece: CanvasPiece = { id: p.id, entry: p.kind, frame: frame(p.box, WORD_KINDS.includes(p.kind)) };
    if (PICTURES.has(p.kind) && p.box.height > 0) piece.ratio = Math.round((p.box.width / p.box.height) * 1000) / 1000;
    pieces.push(piece);
  }
  // Every default piece of every slot should be on the canvas.
  // One that never shows here (the Slim header's picture needs an image) goes full width under
  // the rest, so the first drag never loses it. Listed for review.
  let low = Math.max(0, ...pieces.map((p) => p.frame.y + p.frame.h));
  for (const [slot, info] of Object.entries(part.manifest.slots))
    for (const kind of info.default) {
      if (seen.has(kind) || (PANELS[id] ?? []).includes(slot)) continue;
      seen.add(kind);
      pieces.push({ id: kind, entry: kind, frame: cleanFrame({ x: 0, y: low, w: CANVAS_COLS, h: 8 }) });
      low += 8;
      problems.push(`${id}: ${slot}/${kind} did not show, placed under the rest`);
    }
  const rows = Math.ceil(m.root.height / CANVAS_ROW);
  const canvas: Canvas = rows > low ? { pieces, height: rows } : { pieces };
  // Printed as a canvas, words may need a row or two more than they took in the slots: they
  // grow and push down what lies under them, as the editor does (canvas plan, push down).
  for (let round = 0; round < 4; round++) {
    const asCanvas = parseThemeSpec({ ...spec, specVersion: 5, layout: { boxes: {}, canvases: { [`${id}/main`]: canvas } } });
    await page.setContent(composePreview(asCanvas, { base: pack.base, page: pack.pages.index, parts: pack.parts }, "index", { markPieces: true }).html, { waitUntil: "load" });
    await settle();
    await page.evaluate(REVEAL);
    const grow = (await page.evaluate(NEED)) as { id: string; h: number }[];
    if (!grow.length) break;
    for (const g of grow) {
      const p = canvas.pieces.find((q) => q.id === g.id);
      if (!p || g.h <= p.frame.h) continue;
      const was = p.frame;
      p.frame = cleanFrame({ ...was, h: g.h });
      canvas.pieces = pushDown(canvas.pieces, p.id, was);
    }
  }
  out[`${id}/main`] = canvas;
}
await browser.close();

for (const [k, c] of Object.entries(out)) console.log(`${k}: ${c.pieces.map((p) => `${p.id} ${p.frame.x},${p.frame.y} ${p.frame.w}x${p.frame.h}${p.ratio ? ` r${p.ratio}` : ""}`).join(" | ")}${c.height ? ` | height ${c.height}` : ""}`);
if (problems.length) console.log(`\nTo review:\n${problems.join("\n")}`);
if (write) {
  fs.writeFileSync("library/canvases.json", `${JSON.stringify(out, null, 2)}\n`);
  console.log(`\nWrote library/canvases.json (${Object.keys(out).length} headers).`);
}
