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
import { CANVAS_COLS, CANVAS_DESIGN_WIDTH, CANVAS_ROW, NAV_CANVAS_PARTS } from "../src/spec/sections";
import { FIT_SLACK, WORD_KINDS, WORD_SPARE, cleanFrame, isPanel, pushDown, type Canvas, type CanvasPiece } from "../src/spec/canvas";
import { BODY_ZONES, CARD_CANVAS_PARTS, MINI_COLS, ZONES, fitWidths, isLive, zoneTemplate, type Zone } from "../src/spec/card";
import type { LayoutSection } from "../src/spec/sections";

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
// --only=a,b: measure only these parts, and with --write replace only their canvases, keeping the
// others as they are (some were set by hand from the measured ones).
const onlyArg = process.argv.find((a) => a.startsWith("--only="));
const only = onlyArg ? new Set(onlyArg.slice("--only=".length).split(",").filter(Boolean)) : undefined;
const wanted = (id: string) => !only || only.has(id);
const pack = buildPack();
const foundation = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")) as ThemeSpec;
const browser = await loadPlaywright().chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
// Only the skin's own fonts load: the builder shows them, so frames measured with a stand-in font
// would not fit the buyer's words. Nothing else leaves the page.
const FONT_HOSTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
// The profile cards (L3) are measured with a stand-in portrait, 3 wide by 4 tall, since their
// header sizes itself to the picture, and the forum rows (L4) with a wide one. Other canvases are measured without pictures, as before.
let standIn = "";
let snug = false;
const STAND_IN = (w: number, h: number) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#888"/></svg>`;
await page.route("**/*", (r) => {
  const url = r.request().url();
  if (url.startsWith("data:") || FONT_HOSTS.test(url)) return r.continue();
  if (standIn && r.request().resourceType() === "image") return r.fulfill({ status: 200, contentType: "image/svg+xml", body: standIn });
  return r.abort();
});
const settle = async () => {
  await page.waitForTimeout(100);
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 4000))]));
};

type Box = { left: number; top: number; width: number; height: number };
type Measured = { root: Box; pieces: { id: string; slot: string; kind: string; box: Box }[]; panels: { id: string; box: Box }[] };

// Pieces that draw nothing by default (the theme switch in a one-theme skin, a divider with no
// ornament, a picture with no image) show and get a few letters, so their place can be measured,
// as scripts/slot-layout.ts does.
const REVEAL = (section: string) => `(() => {
  for (const el of document.querySelectorAll('[data-mw-canvas="${section}/main"] [data-mw-piece^="${section}/main/"]')) {
    if (getComputedStyle(el).display === "none") el.style.setProperty("display", "revert", "important");
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) {
      const t = document.createElement("span");
      t.textContent = "Mw";
      el.append(t);
    }
  }
})()`;

const MEASURE = (section: string, panelSelectors: [string, string][]) => `(() => {
  // The element the canvas prints in (the part's outer element), as the preview marks it.
  const root = document.querySelector('[data-mw-canvas="${section}/main"]');
  if (!root) return null;
  const cs = getComputedStyle(root);
  const r = root.getBoundingClientRect();
  const pl = parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), pr = parseFloat(cs.paddingRight) + parseFloat(cs.borderRightWidth);
  const pt = parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth), pb = parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth);
  const inner = { left: r.left + pl, top: r.top + pt, width: r.width - pl - pr, height: r.height - pt - pb };
  const box = (e) => { const b = e.getBoundingClientRect(); return { left: b.left, top: b.top, width: b.width, height: b.height }; };
  const pieces = [];
  // Canvas pieces only: the lists a menu opens stay lists (L1a-3).
  for (const el of root.querySelectorAll('[data-mw-piece^="${section}/main/"]')) {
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
const NEED = (section: string) => `(() => {
  const out = [];
  for (const el of document.querySelectorAll('[data-mw-words][data-mw-piece^="${section}/main/"]')) {
    const box = el.getBoundingClientRect();
    if (!box.height) continue;
    const range = document.createRange();
    range.selectNodeContents(el);
    let low = box.bottom;
    for (const r of range.getClientRects()) if (r.height > 0) low = Math.max(low, r.bottom);
    const need = Math.ceil((low - box.top - ${FIT_SLACK}) / ${CANVAS_ROW});
    const span = /span\\s+(\\d+)/.exec(getComputedStyle(el).gridRowEnd);
    const has = span ? Number(span[1]) : Math.round(box.height / ${CANVAS_ROW});
    if (need > has) out.push({ id: el.getAttribute("data-mw-piece").slice(${section.length + "/main/".length}), h: need });
  }
  return out;
})()`;

const out: Record<string, Canvas> = {};
const problems: string[] = [];
// The member view, as the builder's Member switch shows it (src/preview/client.ts, asMember):
// Jcink's member, guest and staff classes swap to a member's group.
const SWAP: Record<string, string> = { "m-2": "m-4", "g-2": "g-4", "acp-0": "acp-1", "mcp-0": "mcp-1", "group-2": "group-4" };
const asMember = (html: string) =>
  html.replace(/\bdata-mw-g="2"/g, 'data-mw-g="4"').replace(/\bclass=(["'])([^"']*)\1/g, (_m, q: string, v: string) => `class=${q}${v.split(/(\s+)/).map((t) => SWAP[t] ?? t).join("")}${q}`);
// Navigation is measured under a header that hides none of its links (Foundation's header hides
// the top bar's board links, since it shows its own).
const NAV_HEADER = "header.slim";

type Section = "header" | "navigation";
const jobs: [Section, string][] = [
  ...listPartIds("library").filter((x) => x.startsWith("header.")).map((x) => ["header", x] as [Section, string]),
  ...NAV_CANVAS_PARTS.map((x) => ["navigation", x] as [Section, string]),
];
for (const [section, id] of jobs) {
  if (!wanted(id)) continue;
  const part = pack.parts[id];
  if (!part || !part.manifest.slots || !Object.keys(part.manifest.slots).length) continue;
  const parts = { ...foundation.parts, [section]: { part: id, modifiers: {} }, ...(section === "navigation" ? { header: { part: NAV_HEADER, modifiers: {} } } : {}) };
  const spec = parseThemeSpec({ ...foundation, parts });
  // Navigation has pieces only members or only guests see: measured once in each view.
  const views: ("guest" | "member")[] = section === "navigation" ? ["member", "guest"] : ["guest"];
  const show = async (s: ThemeSpec, view: "guest" | "member") => {
    const html = composePreview(s, { base: pack.base, page: pack.pages.index, parts: pack.parts }, "index", { markPieces: true }).html;
    await page.setContent(view === "member" ? asMember(html) : html, { waitUntil: "load" });
    await settle();
    await page.evaluate(REVEAL(section));
  };
  // A panel is the element holding its slot's pieces: the nearest one with a class.
  const wrapper = fs.readFileSync(`library/parts/${section}/${id.slice(section.length + 1)}/wrapper.html`, "utf8");
  const sels: [string, string][] = (PANELS[id] ?? []).map((slot) => {
    const m = new RegExp(`<\\w+[^>]*class="([^"]+)"[^>]*>\\s*\\{\\{slot:${slot}\\}\\}`).exec(wrapper);
    if (!m) throw new Error(`${id}: no element holds {{slot:${slot}}}`);
    return [slot, `.${m[1]!.split(/\s+/)[0]}`];
  });
  // A piece the part writes in its wrapper says who sees it there (the sidebar's guest buttons).
  const whoOf = (kind: string) => part.manifest.openers?.[kind]?.who ?? Object.values(part.manifest.slots!).find((info) => info.default.includes(kind as never))?.who;
  // A sidebar or the rail has 12 columns (L1b).
  const cols = part.manifest.canvasCols ?? CANVAS_COLS;
  const pieces: CanvasPiece[] = [];
  const seen = new Set<string>();
  let rootRows = 0;
  for (const view of views) {
    await show(spec, view);
    const m = (await page.evaluate(MEASURE(section, sels))) as Measured | null;
    if (!m) {
      problems.push(`${id}: no ${section} on the page`);
      break;
    }
    const width = Math.min(m.root.width, CANVAS_DESIGN_WIDTH);
    const left = m.root.left + (m.root.width - width) / 2;
    const col = width / cols;
    // Words never get narrower than they were: one pixel less can wrap a board name.
    const frame = (b: Box, words = false) =>
      cleanFrame({ x: Math.round((b.left - left) / col), y: Math.round((b.top - m.root.top) / CANVAS_ROW), w: Math.max(1, words ? Math.ceil((b.width + WORD_SPARE) / col) : Math.round(b.width / col)), h: Math.max(1, Math.ceil(b.height / CANVAS_ROW)) }, cols);
    if (view === views[0]) for (const p of m.panels) pieces.push({ id: p.id, entry: p.id, frame: frame(p.box) });
    for (const p of m.pieces) {
      if (seen.has(p.id) || m.panels.some((q) => q.id === p.id)) continue;
      const who = whoOf(p.kind);
      // Each viewer's own pieces come from that viewer's view.
      if (who && who !== view) continue;
      seen.add(p.id);
      const piece: CanvasPiece = { id: p.id, entry: p.kind, frame: frame(p.box, WORD_KINDS.includes(p.kind)), ...(who ? { who } : {}) };
      if (PICTURES.has(p.kind) && p.box.height > 0) piece.ratio = Math.round((p.box.width / p.box.height) * 1000) / 1000;
      pieces.push(piece);
    }
    // Panels that print after the canvas (tabs) are no part of its height.
    if (!Object.values(part.manifest.openers ?? {}).some((o) => o.after)) rootRows = Math.max(rootRows, Math.ceil(m.root.height / CANVAS_ROW));
  }
  // Every default piece of every slot should be on the canvas, except the lists a menu opens.
  // One that never shows here (the Slim header's picture needs an image) goes full width under
  // the rest, so the first drag never loses it. Listed for review.
  let low = Math.max(0, ...pieces.map((p) => p.frame.y + p.frame.h));
  for (const [slot, info] of Object.entries(part.manifest.slots))
    for (const kind of info.default) {
      if (seen.has(kind) || (PANELS[id] ?? []).includes(slot) || info.list) continue;
      seen.add(kind);
      pieces.push({ id: kind, entry: kind, frame: cleanFrame({ x: 0, y: low, w: cols, h: 8 }, cols), ...(info.who ? { who: info.who } : {}) });
      low += 8;
      problems.push(`${id}: ${slot}/${kind} did not show, placed under the rest`);
    }
  const canvas: Canvas = { pieces, ...(rootRows > low ? { height: rootRows } : {}), ...(cols !== CANVAS_COLS ? { cols } : {}) };
  // Printed as a canvas, words may need a row or two more than they took in the slots: they
  // grow and push down what lies under them, as the editor does (canvas plan, push down).
  for (let round = 0; round < 4; round++) {
    const asCanvas = parseThemeSpec({ ...spec, specVersion: 5, layout: { boxes: {}, canvases: { [`${id}/main`]: canvas } } });
    const grow: { id: string; h: number }[] = [];
    for (const view of views) {
      await show(asCanvas, view);
      grow.push(...((await page.evaluate(NEED(section))) as { id: string; h: number }[]));
    }
    if (!grow.length) break;
    for (const g of grow) {
      const p = canvas.pieces.find((q) => q.id === g.id);
      if (!p || g.h <= p.frame.h) continue;
      const was = p.frame;
      p.frame = cleanFrame({ ...was, h: g.h }, cols);
      canvas.pieces = pushDown(canvas.pieces, p.id, was);
    }
  }
  out[`${id}/main`] = canvas;
}

// Cards (L2): each card part on the topic page, measured on its first post. Every zone's
// stand-in (the post header, the post body's columns, the footer) is a zone canvas: the bars 48
// columns, the body columns their share of the card. A piece is measured against its zone's
// content box, or fills its zone when it is the stand-in itself (the mini profile's aside).
// A live piece (the post text, the mini profile) starts LIVE_START rows tall: its last row grows
// with its words, so a short post never leaves a gap, and what sat under it rises by the rest.
const LIVE_START = 4;
const ZONE_MEASURE = (section: string, zones: string[], panels: [string, string][] = []) => `(() => {
  const out = {};
  const box = (e) => { const b = e.getBoundingClientRect(); return { left: b.left, top: b.top, width: b.width, height: b.height }; };
  for (const z of ${JSON.stringify(zones)}) {
    const root = document.querySelector('[data-mw-canvas="${section}/' + z + '"]');
    if (!root) continue;
    const cs = getComputedStyle(root);
    const r = root.getBoundingClientRect();
    const pl = parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), pr = parseFloat(cs.paddingRight) + parseFloat(cs.borderRightWidth);
    const pt = parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth), pb = parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth);
    const pieces = [];
    const list = [...(root.matches('[data-mw-piece^="${section}/' + z + '/"]') ? [root] : []), ...root.querySelectorAll('[data-mw-piece^="${section}/' + z + '/"]')];
    for (const el of list) {
      const b = el.getBoundingClientRect();
      if (getComputedStyle(el).display === "none" || b.width < 1 || b.height < 1) continue;
      const id = el.getAttribute("data-mw-piece").split("/")[2];
      pieces.push({ id, kind: el.getAttribute("data-mw-kind") || id, box: box(el), self: el === root });
    }
    // A slot's box inside the zone (the Dossier post's header): a panel piece named after the slot.
    for (const [slot, cls] of ${JSON.stringify(panels)}) {
      const el = root.querySelector("." + cls);
      if (el) pieces.unshift({ id: slot, kind: slot, box: box(el), self: false });
    }
    out[z] = { outer: box(root), inner: { left: r.left + pl, top: r.top + pt, width: r.width - pl - pr, height: r.height - pt - pb }, pieces };
  }
  return out;
})()`;
for (const id of CARD_CANVAS_PARTS) {
  if (!wanted(id)) continue;
  const part = pack.parts[id];
  const card = part?.manifest.card;
  if (!part || !card) {
    problems.push(`${id}: no card in part.json`);
    continue;
  }
  const section = part.manifest.section as LayoutSection;
  const spec = parseThemeSpec({ ...foundation, parts: { ...foundation.parts, [section]: { part: id, modifiers: {} } } });
  const where = section === "profile" ? "profile" : section === "index" || section === "boardStats" ? "index" : section === "topicList" ? "forum" : section === "memberList" ? "members" : "topic";
  // The forum rows (L4) take a wide stand-in, as a forum image is.
  standIn = section === "profile" || section === "memberList" ? STAND_IN(600, 800) : section === "index" ? STAND_IN(1200, 400) : "";
  // The cards after the post (L3 on) round widths up, so a short label never wraps.
  snug = section !== "postRow";
  const html = composePreview(spec, { base: pack.base, page: pack.pages[where], parts: pack.parts }, where, { markPieces: true }).html;
  await page.setContent(html, { waitUntil: "load" });
  await settle();
  type ZoneM = { outer: Box; inner: Box; pieces: { id: string; kind: string; box: Box; self: boolean }[] };
  const m = (await page.evaluate(ZONE_MEASURE(section, Object.keys(card.zones), Object.entries(card.panels ?? {})))) as Record<string, ZoneM>;
  const body = BODY_ZONES.filter((z) => m[z]);
  const widths = fitWidths(body.map((z) => m[z]!.outer.width));
  const seen = new Set<string>();
  for (const z of ZONES) {
    const zm = m[z];
    if (!zm) continue;
    const cols = z === "mini" ? MINI_COLS : (BODY_ZONES as readonly string[]).includes(z) ? widths[body.indexOf(z as never)]! : CANVAS_COLS;
    const col = zm.inner.width / cols;
    const rowsOf = (b: Box) => Math.max(1, Math.ceil(b.height / CANVAS_ROW));
    let pieces: CanvasPiece[] = zm.pieces.map((p) => {
      seen.add(p.id);
      seen.add(`${z}/${p.id}`);
      const frame = p.self
        ? { x: 0, y: 0, w: cols, h: rowsOf(p.box) }
        : cleanFrame({ x: Math.round((p.box.left - zm.inner.left) / col), y: Math.round((p.box.top - zm.inner.top) / CANVAS_ROW), w: Math.max(1, snug && p.kind !== "portrait" && !PICTURES.has(p.kind) ? Math.ceil(p.box.width / col - 0.05) : Math.round(p.box.width / col)), h: rowsOf(p.box) }, cols);
      const piece: CanvasPiece = { id: p.id, entry: p.kind, frame };
      if (PICTURES.has(p.kind) && p.box.height > 0) piece.ratio = Math.round((p.box.width / p.box.height) * 1000) / 1000;
      return piece;
    });
    // Rounded up, a piece may reach the next one on its row: that one moves right.
    if (snug)
      for (const p of [...pieces].sort((a, b) => a.frame.x - b.frame.x))
        for (const q of pieces) {
          // A panel holds pieces on purpose: what sits on it stays.
          if (q === p || isPanel(p) || isPanel(q) || q.frame.x <= p.frame.x || q.frame.y >= p.frame.y + p.frame.h || p.frame.y >= q.frame.y + q.frame.h) continue;
          const over = p.frame.x + p.frame.w - q.frame.x;
          if (over > 0) q.frame = cleanFrame({ ...q.frame, x: q.frame.x + over }, cols);
        }
    // Live pieces start short, and what lay under them rises.
    for (const id of pieces.filter(isLive).map((q) => q.id)) {
      const p = pieces.find((q) => q.id === id)!;
      const by = p.frame.h - LIVE_START;
      if (by <= 0) continue;
      const low = p.frame.y + p.frame.h;
      pieces = pieces.map((q) => (q !== p && q.frame.y >= low && q.frame.x < p.frame.x + p.frame.w && p.frame.x < q.frame.x + q.frame.w ? { ...q, frame: { ...q.frame, y: q.frame.y - by } } : q));
      p.frame = { ...p.frame, h: LIVE_START };
    }
    out[`${id}/${z}`] = { pieces, ...(cols !== CANVAS_COLS || z === "mini" || (BODY_ZONES as readonly string[]).includes(z) ? { cols } : {}) };
  }
  // A default piece that draws nothing for the sample's guest (the post buttons need a member,
  // the portrait an avatar) goes in its slot's zone, in the first free spot along the row its
  // slot's pieces sit in, so the first drag never loses it. Listed for review.
  for (const [slot, info] of Object.entries(part.manifest.slots ?? {})) {
    if (!Object.keys(card.zones).some((z) => zoneTemplate(card.template, z) === info.template)) continue;
    // Slots in the elements kept whole after the zones (the Tabbed profile's panels) stay slots.
    if (card.restSlots?.includes(slot)) continue;
    const mine = (z: Zone) => !!card.zones[z] && zoneTemplate(card.template, z) === info.template;
    // A slot none of whose pieces showed goes in its template's first zone (the mini profile's picture).
    const home = ZONES.find((z) => mine(z) && info.default.some((k) => out[`${id}/${z}`]?.pieces.some((p) => p.id === k))) ?? ZONES.find((z) => mine(z) && out[`${id}/${z}`]);
    const c = home && out[`${id}/${home}`];
    if (!c) continue;
    const cols = c.cols ?? CANVAS_COLS;
    const row = (c.pieces.find((p) => info.default.includes(p.id as never)) ?? c.pieces[0] ?? { frame: { x: 0, y: 0, w: cols, h: 3 } }).frame;
    const hit = (x: number, w: number, y: number, h: number) => c.pieces.some((q) => q.frame.x < x + w && x < q.frame.x + q.frame.w && q.frame.y < y + h && y < q.frame.y + q.frame.h);
    const shown = info.default.filter((k) => seen.has(`${home}/${k}`));
    for (const kind of info.default) {
      if (seen.has(`${home}/${kind}`)) continue;
      seen.add(`${home}/${kind}`);
      // A picture that leads the mini profile (its portrait) goes on top, a square the
      // zone's width, and the rest moves down under it.
      if (home === "mini" && (kind === "portrait" || PICTURES.has(kind)) && (!shown.length || info.default.indexOf(kind) < info.default.indexOf(shown[0]!))) {
        const h = Math.round(m[home]!.inner.width / CANVAS_ROW);
        const top = Math.min(...c.pieces.map((q) => q.frame.y));
        for (const q of c.pieces) q.frame = { ...q.frame, y: q.frame.y - top + h };
        c.pieces.unshift({ id: kind, entry: kind, frame: { x: 0, y: 0, w: cols, h }, ratio: 1 });
        problems.push(`${id}: ${slot}/${kind} did not show, placed on top`);
        continue;
      }
      // A piece of live words takes the row's width and starts LIVE_START rows tall.
      const live = isLive({ id: kind, entry: kind, frame: row });
      // In the cards after the post (L4 on), live words that showed nothing (a forum with no
      // description) start one row tall, right under the piece before them (else where the next
      // one was), and grow from there.
      const before = info.default.slice(0, info.default.indexOf(kind)).reverse().map((k) => c.pieces.find((q) => q.id === k)).find(Boolean);
      const next = info.default.slice(info.default.indexOf(kind) + 1).map((k) => c.pieces.find((q) => q.id === k)).find(Boolean);
      if (live && snug && (before || next)) {
        const f = before ? { x: before.frame.x, y: before.frame.y + before.frame.h, w: before.frame.w, h: 1 } : { x: next!.frame.x, y: next!.frame.y, w: next!.frame.w, h: 1 };
        for (const q of c.pieces) if (q.frame.y >= f.y && q.frame.x < f.x + f.w && f.x < q.frame.x + q.frame.w) q.frame = { ...q.frame, y: q.frame.y + 1 };
        c.pieces.push({ id: kind, entry: kind, frame: f });
        problems.push(`${id}: ${slot}/${kind} did not show, placed ${before ? `under ${before.id}` : `over ${next!.id}`}`);
        continue;
      }
      const w = live ? row.w : Math.min(row.w, 6);
      const h = live ? LIVE_START : Math.min(row.h, 3);
      let x = -1;
      if (!live) for (let at = cols - w; at >= 0 && x < 0; at--) if (!hit(at, w, row.y, h)) x = at;
      // Else under the pieces in the row's own columns (the profile's quote under its name).
      const low = Math.max(0, ...c.pieces.filter((q) => q.frame.x < row.x + w && row.x < q.frame.x + q.frame.w).map((q) => q.frame.y + q.frame.h));
      c.pieces.push({ id: kind, entry: kind, frame: x >= 0 ? { x, y: row.y, w, h } : { x: row.x, y: low, w, h } });
      problems.push(`${id}: ${slot}/${kind} did not show, placed ${x >= 0 ? "beside" : "under"} the rest`);
    }
  }
  for (const name of Object.keys(card.openers)) if (!seen.has(name)) problems.push(`${id}: ${name} did not show`);
}
await browser.close();

for (const [k, c] of Object.entries(out)) console.log(`${k}: ${c.pieces.map((p) => `${p.id} ${p.frame.x},${p.frame.y} ${p.frame.w}x${p.frame.h}${p.ratio ? ` r${p.ratio}` : ""}`).join(" | ")}${c.height ? ` | height ${c.height}` : ""}`);
if (problems.length) console.log(`\nTo review:\n${problems.join("\n")}`);
if (write) {
  let all: Record<string, Canvas> = out;
  if (only) {
    const was = JSON.parse(fs.readFileSync("library/canvases.json", "utf8")) as Record<string, Canvas>;
    const mine = (k: string) => only.has(k.slice(0, k.lastIndexOf("/")));
    all = { ...Object.fromEntries(Object.entries(was).filter(([k]) => !mine(k))), ...out };
  }
  fs.writeFileSync("library/canvases.json", `${JSON.stringify(all, null, 2)}\n`);
  console.log(`\nWrote library/canvases.json (${Object.keys(out).length} canvases).`);
}
