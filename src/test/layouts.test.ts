// library/layouts.json (free placement F3): every slot's starting grid, measured at library build
// time by scripts/slot-layout.ts. The first drop into a flow box turns it into this grid.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { defaultArrangement, startGrid } from "../spec/arrangement";
import { layoutKey, type Layouts } from "../spec/layouts";
import { GRID_COLS_MAX, GRID_ROWS_MAX } from "../spec/sections";

const lib = loadLibraryIndex();
const layouts = JSON.parse(fs.readFileSync("library/layouts.json", "utf8")) as Layouts;

describe("library/layouts.json", () => {
  const slots = Object.entries(lib.parts).flatMap(([id, part]) => Object.entries(part.slots).map(([name, def]) => ({ key: layoutKey(id, name), def })));

  it("has an entry for every slot of every part, and nothing else", () => {
    const missing = slots.filter((s) => !layouts[s.key]).map((s) => s.key);
    expect(missing).toEqual([]);
    expect(Object.keys(layouts).sort()).toEqual(slots.map((s) => s.key).sort());
  });

  it("keeps every cell inside its grid and gives every default piece a cell", () => {
    const bad: string[] = [];
    for (const { key, def } of slots) {
      const l = layouts[key]!;
      if (!(l.cols >= 1 && l.cols <= GRID_COLS_MAX)) bad.push(`${key}: ${l.cols} columns`);
      for (const [kind, c] of Object.entries(l.cells))
        if (c.c < 1 || c.w < 1 || c.c + c.w - 1 > l.cols || c.r < 1 || c.h < 1 || c.r + c.h - 1 > GRID_ROWS_MAX) bad.push(`${key}: ${kind} sits outside`);
      for (const kind of def.default) if (!l.cells[kind]) bad.push(`${key}: no cell for ${kind}`);
    }
    expect(bad).toEqual([]);
  });

  it("reaches the library index, and a flow's starting grid uses it", () => {
    const def = lib.parts["header.foundation"]!.slots.branding!;
    expect(def.layout).toEqual(layouts["header.foundation/branding"]);
    const a = startGrid(defaultArrangement(def), def);
    expect(a.grid?.cols).toBe(12);
    expect(Object.fromEntries(a.pieces.map((p) => [p.id, p.cell]))).toEqual(def.layout!.cells);
  });

  it("a reordered flow lays out along its axis instead, in the buyer's order", () => {
    const def = lib.parts["header.foundation"]!.slots.branding!;
    const a = startGrid({ pieces: [...defaultArrangement(def).pieces].reverse() }, def);
    expect(a.pieces.map((p) => [p.id, p.cell!.r])).toEqual([
      ["search", 1],
      ["tagline", 2],
      ["boardname", 3],
    ]);
  });
});
