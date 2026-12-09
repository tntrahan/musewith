// Measures where each slot's default pieces sit, once, at library build time (free placement F3),
// and writes library/layouts.json:
//   { "<part id>/<slot>": { "cols": 12, "rows": n, "cells": { "<kind>": GridCell } } }
// The first drop into a flow box turns it into a grid that starts from this layout (R1), so the
// page looks the same right after the drop. Run: npx tsx scripts/slot-layout.ts
//
// For each part it composes the Foundation spec with that part picked, on every sample page, at
// 1280px, as a guest and as a member, and measures the first copy of each slot that shows a
// piece. Each piece's left and right edges snap to 12 columns of the slot's box. Pieces that share
// a line share a row. Slots that already place freely (part.json "grid") copy their own places.
// Slots it cannot measure get a layout from their axis (side by side, or one per row) and are
// listed for review. Never a buyer's saved layout: library data, committed, checked by
// src/test/layouts.test.ts.
import fs from "node:fs";
import { createRequire } from "node:module";
import { buildPack, listPartIds, PREVIEW_PAGES, type PreviewPage } from "../src/preview/pack";
import { composePreview } from "../src/preview/compose";
import { parseThemeSpec, type ThemeSpec } from "../src/spec/schema";
import type { GridCell, LayoutSection } from "../src/spec/sections";
import { axisLayout, type SlotLayout } from "../src/spec/layouts";

const require = createRequire(import.meta.url);
function loadPlaywright(): typeof import("playwright") {
  try {
    return require("playwright");
  } catch {
    return require("/opt/node-tools/node_modules/playwright");
  }
}
const { chromium } = loadPlaywright();

const COLS = 12;
const pack = buildPack();
const foundation = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")) as ThemeSpec;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.route("**/*", (r) => (r.request().url().startsWith("data:") ? r.continue() : r.abort()));

function asMember(html: string): string {
  const swap: Record<string, string> = { "m-2": "m-4", "g-2": "g-4", "acp-0": "acp-1", "mcp-0": "mcp-1", "group-2": "group-4" };
  return html.replace(/\bclass=(["'])([^"']*)\1/g, (_m, q: string, v: string) => `class=${q}${v.split(/(\s+)/).map((t) => swap[t] ?? t).join("")}${q}`);
}

// Empty pieces get a few letters so their place can be measured (as scripts/slot-axis.ts).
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

// Per slot ("section/slot"): its copies, each { box, pieces: [{ id, left, right, top, bottom }] }.
// The box is the nearest parent that is not display: contents.
const MEASURE = `(() => {
  const out = {};
  const groups = new Map();
  for (const el of document.querySelectorAll("[data-mw-piece]")) {
    const a = el.getAttribute("data-mw-piece");
    const cut = a.lastIndexOf("/");
    const slot = a.slice(0, cut);
    const id = a.slice(cut + 1);
    const range = document.createRange();
    range.selectNodeContents(el);
    const own = el.getBoundingClientRect();
    const r = own.width && own.height ? own : range.getBoundingClientRect();
    if (!(r.width > 1 && r.height > 1 && getComputedStyle(el).visibility !== "hidden")) continue;
    let parent = el.parentElement;
    while (parent && getComputedStyle(parent).display === "contents") parent = parent.parentElement;
    if (!groups.has(parent)) groups.set(parent, {});
    const g = groups.get(parent);
    (g[slot] ??= []).push({ id, left: r.left, right: r.right, top: r.top, bottom: r.bottom });
  }
  for (const [parent, g] of groups) {
    const b = parent.getBoundingClientRect();
    for (const [slot, pieces] of Object.entries(g)) (out[slot] ??= []).push({ box: { left: b.left, right: b.right }, pieces });
  }
  return out;
})()`;

type Measured = { id: string; left: number; right: number; top: number; bottom: number };
type Copy = { box: { left: number; right: number }; pieces: Measured[] };

// Snaps measured pieces to a 12 column grid. Rows: a piece starts a new row when it sits below
// every piece of the row so far.
function snap(copy: Copy): SlotLayout {
  const L = Math.min(copy.box.left, ...copy.pieces.map((p) => p.left));
  const R = Math.max(copy.box.right, ...copy.pieces.map((p) => p.right));
  const W = Math.max(1, R - L);
  const sorted = [...copy.pieces].sort((a, b) => a.top - b.top || a.left - b.left);
  const rows: Measured[][] = [];
  for (const p of sorted) {
    const row = rows[rows.length - 1];
    const mid = (p.top + p.bottom) / 2;
    if (row && row.some((q) => mid < q.bottom && mid > q.top - 1)) row.push(p);
    else rows.push([p]);
  }
  const cells: Record<string, GridCell> = {};
  rows.forEach((row, i) => {
    let next = 1;
    for (const p of row.sort((a, b) => a.left - b.left)) {
      let c = Math.max(next, Math.min(COLS, Math.round(((p.left - L) / W) * COLS) + 1));
      let end = Math.max(c, Math.min(COLS, Math.round(((p.right - L) / W) * COLS)));
      if (c > COLS) c = COLS;
      if (end < c) end = c;
      cells[p.id] = { c, w: end - c + 1, r: i + 1, h: 1 };
      next = end + 1;
    }
  });
  // A row that ran out of columns: give its last pieces a row of their own below.
  let r = rows.length;
  for (const [id, cell] of Object.entries(cells)) if (cell.c > COLS || cell.c + cell.w - 1 > COLS) cells[id] = { c: 1, w: COLS, r: ++r, h: 1 };
  return { cols: COLS, rows: Math.max(1, r), cells };
}

const out: Record<string, SlotLayout> = {};
// Headers place their pieces on a canvas (library/canvases.json), and the
// preview marks them as canvases, so measuring them here would churn. Keep
// their old entries as they are.
const kept = JSON.parse(fs.readFileSync("library/layouts.json", "utf8")) as Record<string, SlotLayout>;
for (const [key, layout] of Object.entries(kept)) if (key.startsWith("header.")) out[key] = layout;
const review: string[] = [];
const partly: string[] = [];
for (const id of listPartIds("library")) {
  const part = pack.parts[id];
  if (!part || id.startsWith("header.")) continue;
  const section = part.manifest.section as LayoutSection;
  const slots = part.manifest.slots ?? {};
  const todo = new Set<string>();
  for (const [name, info] of Object.entries(slots)) {
    if (info.grid) out[`${id}/${name}`] = { cols: info.grid.cols, rows: Math.max(info.grid.rows ?? 1, ...Object.values(info.grid.place).map((c) => c.r + c.h - 1)), cells: { ...info.grid.place } };
    else if (!info.default.length) out[`${id}/${name}`] = { cols: COLS, rows: 1, cells: {} };
    else todo.add(name);
  }
  if (!todo.size) continue;
  const best = new Map<string, Copy>();
  const spec = parseThemeSpec({ ...foundation, parts: { ...foundation.parts, [section]: { part: id, modifiers: {} } } });
  for (const pageId of Object.keys(PREVIEW_PAGES) as PreviewPage[]) {
    if (!todo.size) break;
    const guest = composePreview(spec, { base: pack.base, page: pack.pages[pageId], parts: pack.parts }, pageId, { markPieces: true }).html;
    for (const html of [guest, asMember(guest)]) {
      if (!todo.size) break;
      await page.setContent(html, { waitUntil: "domcontentloaded" });
      await page.evaluate(REVEAL);
      const groups = (await page.evaluate(MEASURE)) as Record<string, Copy[]>;
      for (const name of [...todo]) {
        const want = slots[name]!.default;
        // The copy that shows the most default pieces. All of them: done. Some: kept as the best
        // so far, in case another page or the member view shows more.
        const copies = (groups[`${section}/${name}`] ?? []).map((c) => ({ ...c, pieces: c.pieces.filter((p) => want.includes(p.id)) }));
        const copy = copies.sort((a, b) => b.pieces.length - a.pieces.length)[0];
        if (!copy?.pieces.length) continue;
        if ((best.get(name)?.pieces.length ?? 0) < copy.pieces.length) best.set(name, copy);
        if (copy.pieces.length === want.length) todo.delete(name);
      }
    }
  }
  for (const [name, copy] of best) {
    if (!todo.has(name)) {
      out[`${id}/${name}`] = snap(copy);
      continue;
    }
    // Pieces no sample page shows get a full-width row each, below the measured ones.
    const got = snap(copy);
    let r = got.rows;
    for (const k of slots[name]!.default) if (!got.cells[k]) got.cells[k] = { c: 1, w: COLS, r: ++r, h: 1 };
    got.rows = r;
    out[`${id}/${name}`] = got;
    partly.push(`${id}/${name} (${slots[name]!.default.filter((k) => !copy.pieces.some((p) => p.id === k)).join(", ")})`);
    todo.delete(name);
  }
  for (const name of todo) {
    out[`${id}/${name}`] = axisLayout(slots[name]!.default, slots[name]!.axis ?? "column");
    review.push(`${id}/${name}`);
  }
}
await browser.close();

const sorted = Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]]));
fs.writeFileSync("library/layouts.json", JSON.stringify(sorted, null, 1) + "\n");
console.log(`Wrote ${Object.keys(sorted).length} slot layouts to library/layouts.json.`);
console.log(`Measured in part, the rest one row each below (${partly.length}):`);
for (const r of partly.sort()) console.log(`  ${r}`);
console.log(`Not measured, laid out from the axis, waiting for review (${review.length}):`);
for (const r of review.sort()) console.log(`  ${r}`);
