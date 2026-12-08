// Measures how each slot's default pieces sit, once, at build time (editor rebuild M2), and
// writes "axis" into every slot of every part.json (and library/base/zones/zones.json).
//   "row":    two visible default pieces share a line (more than half the smaller height overlaps)
//   "column": otherwise
// Run: npx tsx scripts/slot-axis.ts
// For each part it composes the Foundation spec with that part picked, on every sample page, at
// 1280px, as a guest and as a member, and measures the first copy of the slot that shows two or more pieces. Slots it cannot
// measure (not on a sample page, or fewer than two pieces showing) get "column" and are listed
// for review. The result is committed and checked by src/test/axis.test.ts. It is library data,
// never a buyer's saved layout.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { buildPack, listPartIds, PREVIEW_PAGES, type PreviewPage } from "../src/preview/pack";
import { composePreview } from "../src/preview/compose";
import { parseThemeSpec, type ThemeSpec } from "../src/spec/schema";
import type { LayoutSection } from "../src/spec/sections";

const require = createRequire(import.meta.url);
function loadPlaywright(): typeof import("playwright") {
  try {
    return require("playwright");
  } catch {
    return require("/opt/node-tools/node_modules/playwright");
  }
}
const { chromium } = loadPlaywright();

const pack = buildPack();
const foundation = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")) as ThemeSpec;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
// Nothing from outside: fonts and pictures don't change which pieces share a line.
await page.route("**/*", (r) => (r.request().url().startsWith("data:") ? r.continue() : r.abort()));

// The preview's member view (asMember in src/preview/client.ts): sample pages are a guest's, so
// member-only pieces (post buttons, account menus) only show with these classes swapped.
function asMember(html: string): string {
  const swap: Record<string, string> = { "m-2": "m-4", "g-2": "g-4", "acp-0": "acp-1", "mcp-0": "mcp-1", "group-2": "group-4" };
  return html.replace(/\bclass=(["'])([^"']*)\1/g, (_m, q: string, v: string) => `class=${q}${v.split(/(\s+)/).map((t) => swap[t] ?? t).join("")}${q}`);
}

type Axis = "row" | "column";
const found = new Map<string, Axis>(); // "<part id>/<slot>" or "zones/<slot>"
const review: string[] = [];

// Per slot mark: groups of piece rects, one group per copy of the slot (pieces sharing a parent).
// Empty pieces (an ornament divider with ornaments off, a prefix on a topic with none) get a few
// letters of text, and pieces hidden by their own rule show with the browser's own display for
// their tag, so their place in the flow can be measured. Hidden menus stay closed.
const REVEAL = `(() => {
  for (const el of document.querySelectorAll("[data-mw-piece]")) {
    if (getComputedStyle(el).display === "none") el.style.setProperty("display", "revert", "important");
    const r = el.getBoundingClientRect();
    if (getComputedStyle(el).display !== "contents" && (r.width < 2 || r.height < 2)) {
      const t = document.createElement("span");
      t.textContent = "Mw";
      el.append(t);
    }
  }
})()`;

const MEASURE = `(() => {
  const out = {};
  const groups = new Map();
  for (const el of document.querySelectorAll("[data-mw-piece]")) {
    const id = el.getAttribute("data-mw-piece");
    const slot = id.slice(0, id.lastIndexOf("."));
    const range = document.createRange();
    range.selectNodeContents(el);
    const own = el.getBoundingClientRect();
    const r = own.width && own.height ? own : range.getBoundingClientRect();
    const visible = r.width > 1 && r.height > 1 && getComputedStyle(el).visibility !== "hidden";
    let parent = el.parentElement;
    while (parent && getComputedStyle(parent).display === "contents") parent = parent.parentElement;
    if (!groups.has(parent)) groups.set(parent, {});
    const g = groups.get(parent);
    (g[slot] ??= []).push(visible ? { top: r.top, bottom: r.bottom, left: r.left } : null);
  }
  for (const g of groups.values()) for (const [slot, rects] of Object.entries(g)) (out[slot] ??= []).push(rects);
  return out;
})()`;

const shareLine = (a: { top: number; bottom: number }, b: { top: number; bottom: number }) => {
  const overlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
  return overlap > Math.min(a.bottom - a.top, b.bottom - b.top) / 2;
};

for (const id of listPartIds("library")) {
  const part = pack.parts[id];
  if (!part) continue;
  const section = part.manifest.section as LayoutSection;
  const slots = Object.keys(part.manifest.slots ?? {});
  if (!slots.length) continue;
  const spec = parseThemeSpec({ ...foundation, parts: { ...foundation.parts, [section]: { part: id, modifiers: {} } } });
  const todo = new Set(slots);
  for (const pageId of Object.keys(PREVIEW_PAGES) as PreviewPage[]) {
    if (!todo.size) break;
    const guest = composePreview(spec, { base: pack.base, page: pack.pages[pageId], parts: pack.parts }, pageId, { markPieces: true }).html;
    for (const html of [guest, asMember(guest)]) {
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    await page.evaluate(REVEAL);
    const groups = (await page.evaluate(MEASURE)) as Record<string, ({ top: number; bottom: number } | null)[][]>;
    for (const name of [...todo]) {
      const copies = groups[`${section}.${name}`] ?? [];
      const copy = copies.find((rects) => rects.filter(Boolean).length >= 2);
      if (!copy) continue;
      const shown = copy.filter((r): r is { top: number; bottom: number } => !!r);
      const row = shown.some((a, i) => shown.slice(i + 1).some((b) => shareLine(a, b)));
      found.set(`${id}/${name}`, row ? "row" : "column");
      todo.delete(name);
    }
    }
  }
  for (const name of todo) review.push(`${id}/${name}`);
}
await browser.close();

// Writes "axis" after "default", keeping every other key where it was.
function withAxis(slot: Record<string, unknown>, axis: Axis): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(slot)) {
    if (k === "axis") continue;
    out[k] = v;
    if (k === "default") out.axis = axis;
  }
  if (!("axis" in out)) out.axis = axis;
  return out;
}

let changed = 0;
for (const id of listPartIds("library")) {
  const [section, name] = id.split(".");
  const file = path.join("library", "parts", section!, name!, "part.json");
  const text = fs.readFileSync(file, "utf8");
  const manifest = JSON.parse(text);
  for (const slot of Object.keys(manifest.slots ?? {})) manifest.slots[slot] = withAxis(manifest.slots[slot], found.get(`${id}/${slot}`) ?? "column");
  const next = JSON.stringify(manifest, null, 2) + "\n";
  if (next !== text) (fs.writeFileSync(file, next), changed++);
}
// The page zones every header brings: measured on any header, the same in all.
const zoneFile = "library/base/zones/zones.json";
const zones = JSON.parse(fs.readFileSync(zoneFile, "utf8"));
for (const slot of Object.keys(zones)) {
  const seen = [...found].filter(([k]) => k.startsWith("header.") && k.endsWith(`/${slot}`)).map(([, v]) => v);
  zones[slot] = withAxis(zones[slot], seen.includes("row") ? "row" : "column");
}
fs.writeFileSync(zoneFile, JSON.stringify(zones, null, 2) + "\n");

const unique = [...new Set(review.map((r) => (/\/(above|under|left|right|footer)$/.test(r) && r.startsWith("header.") ? `zones/${r.split("/")[1]}` : r)))];
console.log(`Measured ${found.size} slots (${[...found.values()].filter((a) => a === "row").length} row). ${changed} part files changed.`);
console.log(`Not measured, set to "column", waiting for review (${unique.length}):`);
for (const r of unique.sort()) console.log(`  ${r}`);
