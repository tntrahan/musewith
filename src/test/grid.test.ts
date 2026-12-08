// Placement grids (src/render/grid.ts): cells, the held list and the pilot parts.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { gridOpen, addToGrid, alignInGrid, carryCells, gridState, gridView, moveInGrid, placeHeld, rescale, resizeInGrid, writeGrid, type GridInfo } from "../render/grid";
import { setSlotRows, slotRows, upgradePick } from "../render/blocks";
import { loadPart } from "../render/jcink";
import { renderJcinkSkin } from "../render/jcink";
import { parseThemeSpec } from "../spec/schema";
import type { SlotEntry } from "../spec/sections";

const info: GridInfo = { cols: 12, place: { a: { c: 1, w: 12, r: 1, h: 1 }, b: { c: 1, w: 12, r: 2, h: 1 }, c: { c: 1, w: 12, r: 3, h: 1 } } };
const spec = () => parseThemeSpec(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")));

describe("placement grids", () => {
  it("places pieces by the part's own spots, then stacks the rest under them", () => {
    const v = gridView(info, ["a", "b", "c", "d"], undefined);
    expect(v.items.map((i) => [i.entry, i.cell.r, i.cell.w])).toEqual([
      ["a", 1, 12],
      ["b", 2, 12],
      ["c", 3, 12],
      ["d", 4, 12],
    ]);
  });

  it("keeps the height of empty rows above a dropped piece, and adds nothing otherwise", () => {
    const far = gridView(info, ["a", "b"], { cells: [{ c: 1, w: 12, r: 1, h: 1 }, { c: 7, w: 6, r: 4, h: 1 }] });
    expect(gridOpen(far)).toContain(";--mw-trows:minmax(var(--mw-rmin, 0px), auto) 40px 40px minmax(var(--mw-rmin, 0px), auto)");
    expect(gridOpen(gridView(info, ["a", "b"], undefined))).not.toContain("--mw-trows");
  });

  it("never lets two pieces share a cell, even from a stale spec", () => {
    const v = gridView(info, ["a", "b"], { cells: [{ c: 1, w: 6, r: 1, h: 1 }, { c: 3, w: 6, r: 1, h: 1 }] });
    expect(v.items[1]!.cell).toEqual({ c: 1, w: 12, r: 2, h: 1 });
    // Cells past the edge are trimmed to fit.
    expect(gridView(info, ["a"], { cells: [{ c: 10, w: 9, r: 1, h: 1 }] }).items[0]!.cell).toEqual({ c: 10, w: 3, r: 1, h: 1 });
  });

  it("splits a row in half, Tracey's forum example", () => {
    let st = gridState(info, ["a", "b", "c"], undefined);
    st = moveInGrid(st, 2, { c: 7, w: 6, r: 2, h: 1 }, 12);
    // c covered half of b's row, so b waits in the held list, offered c's old spot.
    expect(st.list).toEqual(["a", "c"]);
    expect(st.held).toEqual([{ entry: "b", spot: { c: 1, w: 12, r: 3, h: 1 }, by: "c" }]);
    st = placeHeld(st, 0, { c: 1, w: 6, r: 2, h: 1 }, 12);
    expect(st.list).toEqual(["a", "b", "c"]);
    expect(st.cells[1]).toEqual({ c: 1, w: 6, r: 2, h: 1 });
    expect(st.held).toEqual([]);
  });

  it("keeps the list in reading order, the order phones stack in", () => {
    let st = gridState(info, ["a", "b", "c"], undefined);
    st = moveInGrid(st, 0, { c: 1, w: 12, r: 5, h: 1 }, 12);
    expect(st.list).toEqual(["b", "c", "a"]);
  });

  it("grows a piece only into free cells", () => {
    let st = gridState(info, ["a", "b"], { cells: [{ c: 1, w: 4, r: 1, h: 1 }, { c: 9, w: 4, r: 1, h: 1 }] });
    st = resizeInGrid(st, 0, 12, 1, 12);
    expect(st.cells[0]).toEqual({ c: 1, w: 8, r: 1, h: 1 });
    st = resizeInGrid(st, 0, 8, 3, 12);
    expect(st.cells[0]!.h).toBe(3);
  });

  it("lines a piece up inside its cells, and keeps that when it moves", () => {
    let st = gridState(info, ["a", "b"], undefined);
    st = alignInGrid(st, 0, "end", "center");
    st = moveInGrid(st, 0, { c: 1, w: 4, r: 4, h: 1 }, 12);
    expect(st.cells[1]).toEqual({ c: 1, w: 4, r: 4, h: 1, x: "end", y: "center" });
  });

  it("keeps shares of the width when the column count changes", () => {
    const st = rescale(gridState(info, ["a", "b"], { cells: [{ c: 1, w: 6, r: 1, h: 1 }, { c: 7, w: 6, r: 1, h: 1 }] }), 12, 4);
    expect(st.cells).toEqual([
      { c: 1, w: 2, r: 1, h: 1 },
      { c: 3, w: 2, r: 1, h: 1 },
    ]);
  });

  it("adds a piece from elsewhere, sending what it covers to the held list", () => {
    const st = addToGrid(gridState(info, ["a", "b"], undefined), "x", { c: 1, w: 3, r: 1, h: 1 }, 12);
    expect(st.list).toEqual(["x", "b"]);
    expect(st.held.map((h) => h.entry)).toEqual(["a"]);
  });

  it("carries cells through the panel's list changes", () => {
    const link: SlotEntry = { kind: "link", label: "Old", href: "/x" };
    const edited: SlotEntry = { kind: "link", label: "New", href: "/x" };
    const cells = [{ c: 1, w: 6, r: 1, h: 1 }, { c: 7, w: 6, r: 1, h: 1 }];
    expect(carryCells(["a", link], cells, [link, "a"])).toEqual([cells[1], cells[0]]);
    expect(carryCells(["a", link], cells, ["a", edited])).toEqual(cells);
    expect(carryCells(["a", link], cells, ["a", "b"])).toEqual([cells[0], null]);
    // setSlotRows keeps the cells of a grid slot.
    const pick: Parameters<typeof setSlotRows>[0] = { part: "x", slots: { s: ["a", "b"] }, grid: { s: { cells } } };
    setSlotRows(pick, "s", slotRows(["b"], undefined), ["a", "b"]);
    expect(pick.grid!.s!.cells).toEqual([cells[1]]);
    expect(pick.layout).toBeUndefined();
  });

  it("stores the grid with the part pick, held pieces included", () => {
    const pick: Parameters<typeof writeGrid>[0] = {};
    writeGrid(pick, "row", moveInGrid(gridState(info, ["a", "b", "c"], undefined), 2, { c: 7, w: 6, r: 2, h: 1 }, 12), { gapX: 20 });
    expect(pick.slots).toEqual({ row: ["a", "c"] });
    expect(pick.grid!.row).toMatchObject({ gapX: 20, held: [{ entry: "b" }] });
  });
});

describe("the grid pilot parts", () => {
  it("Foundation's forum row is one grid, image included, and draws in reading order", () => {
    const part = loadPart("library", "index.foundation");
    expect(part.manifest.slots!.row!.grid).toBeTruthy();
    const s = spec();
    const html = renderJcinkSkin(s).skin.templates.find(([k]) => k === "forum_row")![1];
    expect(html).toContain('class="mw-grid"');
    const at = (k: string) => html.indexOf(k);
    expect(at("ff-title")).toBeLessThan(at("class=\"mw-frame\""));
    expect(at("class=\"mw-frame\"")).toBeLessThan(at("ff-desc"));
    expect(at("ff-desc")).toBeLessThan(at("ff-lastpost"));
    // Tracey's example: image on top, the name, then last post and counts side by side.
    s.parts.index.slots = { row: ["forumimage", "forumtitle", "lastpost", "forumstats"] };
    s.parts.index.grid = { row: { cells: [{ c: 1, w: 12, r: 1, h: 1 }, { c: 1, w: 12, r: 2, h: 1 }, { c: 1, w: 6, r: 3, h: 1 }, { c: 7, w: 6, r: 3, h: 1 }] } };
    const split = renderJcinkSkin(s).skin.templates.find(([k]) => k === "forum_row")![1];
    expect(split).toMatch(/class="ff-lastpost[^"]*"[^>]*--mw-c:1;--mw-w:6;--mw-r:3|data-mw-cell[^>]*--mw-c:1;--mw-w:6;--mw-r:3/);
    expect(split.indexOf("ff-lastpost")).toBeLessThan(split.indexOf("ff-stats"));
  });

  it("old Foundation forum rows move into the grid, with the image added", () => {
    const pick: Parameters<typeof upgradePick>[1] = { part: "index.foundation", slots: { meta: ["lastpost"], top: ["forumtitle", "subforums"] } };
    upgradePick(loadPart("library", "index.foundation").manifest, pick);
    expect(pick.slots).toEqual({ row: ["forumtitle", "forumimage", "subforums", "description", "lastpost"] });
  });

  it("the hero header is a grid holding the name panel, and the panel holds its pieces", () => {
    const s = spec();
    s.parts.header = { part: "header.hero", modifiers: {} };
    const w = renderJcinkSkin(s).skin.wrapper;
    expect(w.indexOf("mw-grid")).toBeLessThan(w.indexOf("mhh-plate"));
    expect(w.indexOf("mhh-plate")).toBeLessThan(w.indexOf("mhh-name"));
    // Tracey's example: the tagline leaves the panel for the bottom left corner.
    s.parts.header.slots = { hero: ["namepanel", "tagline"], plate: ["boardname", "divider", "search"] };
    s.parts.header.grid = { hero: { cells: [{ c: 4, w: 6, r: 1, h: 3, x: "center", y: "center" }, { c: 1, w: 3, r: 3, h: 1, x: "start", y: "end" }] } };
    const moved = renderJcinkSkin(s).skin.wrapper;
    expect(moved).toMatch(/data-mw-x="start" data-mw-y="end" style="--mw-c:1;--mw-w:3;--mw-r:3;--mw-h:1"/);
  });

  it("any spot becomes a grid once the spec gives it cells, and stays as it was without them", () => {
    const s = spec();
    s.parts.postRow = { part: "postRow.foundation", modifiers: {} };
    const plain = renderJcinkSkin(s).skin.templates.find(([k]) => k === "mini_profile" || k === "post_row")!;
    expect(plain[1]).not.toContain("mw-grid-plain");
    s.parts.postRow.slots = { mini: ["portrait", "fields", "links", "stats"] };
    s.parts.postRow.grid = { mini: { cells: [{ c: 1, w: 12, r: 1, h: 1 }, { c: 1, w: 6, r: 2, h: 1 }, { c: 7, w: 6, r: 2, h: 1, x: "start", y: "center" }, null] } };
    const r = renderJcinkSkin(s);
    const all = [...r.skin.templates.map(([, v]) => v), r.skin.wrapper].join("\n");
    expect(all).toContain('class="mw-grid mw-grid-plain"');
    expect(all).toMatch(/data-mw-x="start" data-mw-y="center" style="--mw-c:7;--mw-w:6;--mw-r:2;--mw-h:1"/);
    expect(r.issues.filter((i) => i.severity === "hard")).toEqual([]);
  });
});
