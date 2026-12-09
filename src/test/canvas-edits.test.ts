// Canvas edits (src/editor/canvas-edits.ts, canvas plan K2): the first edit makes the canvas,
// drops keep size, panels carry and hold, words push down, reset brings the slots back.

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applyEdit, type Edit } from "../editor/edits";
import { loadLibraryIndex } from "../editor/library-index-node";
import { migrate } from "../spec/migrate";
import { parseThemeSpec } from "../spec/schema";
import { renderJcinkSkin } from "../render/jcink";
import type { ThemeSpec } from "../spec/schema";

const lib = loadLibraryIndex();
const base = (part: string): ThemeSpec => {
  const raw = JSON.parse(readFileSync("library/specs/foundation.json", "utf8"));
  raw.parts.header = { part, modifiers: {} };
  return parseThemeSpec(migrate(raw, lib).spec);
};
const ok = (spec: ThemeSpec, edit: Edit): ThemeSpec => {
  const r = applyEdit(spec, edit, lib);
  if (!r.ok) throw new Error(r.reason);
  return r.spec;
};
const frame = (s: ThemeSpec, key: string, id: string) => s.layout?.canvases?.[key]?.pieces.find((p) => p.id === id)?.frame;
const main = { section: "header" as const, slot: "main" };

describe("canvas edits", () => {
  it("make the canvas on the first drop and keep the piece's size", () => {
    const s0 = base("header.arch");
    const start = lib.canvases!["header.arch/main"]!.pieces.find((p) => p.id === "image")!.frame;
    const s1 = ok(s0, { t: "drop", piece: { ...main, id: "image" }, target: { kind: "cell", slot: main, cell: { c: 33, r: 5, w: 3, h: 3 } } });
    expect(frame(s1, "header.arch/main", "image")).toEqual({ x: 32, y: 4, w: start.w, h: start.h });
    expect(frame(s1, "header.arch/main", "plate")).toBeTruthy();
    expect(s0.layout?.canvases).toBeUndefined();
    const out = renderJcinkSkin(s1);
    expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
    expect(out.skin.wrapper).toContain(`grid-area: 5 / 33 / span ${start.h} / span ${start.w}`);
  });

  it("take the frames the page measured, so nothing jumps", () => {
    const fine = { rows: 70, cells: [{ id: "boardname", cell: { c: 14, r: 40, w: 12, h: 6 } }] };
    const s = ok(base("header.arch"), { t: "drop", piece: { ...main, id: "image" }, target: { kind: "cell", slot: main, cell: { c: 1, r: 1, w: 1, h: 1 }, fine } });
    expect(frame(s, "header.arch/main", "boardname")).toEqual({ x: 13, y: 39, w: 12, h: 6 });
  });

  it("carry a panel's pieces with it, and stop its shrinking at them", () => {
    const s0 = ok(base("header.hero"), { t: "hide", piece: { ...main, id: "search" } });
    const k = "header.hero/main";
    const p0 = frame(s0, k, "namepanel")!;
    const n0 = frame(s0, k, "boardname")!;
    const s1 = ok(s0, { t: "drop", piece: { ...main, id: "namepanel" }, target: { kind: "cell", slot: main, cell: { c: p0.x + 4, r: p0.y + 3, w: p0.w, h: p0.h } } });
    expect(frame(s1, k, "boardname")).toEqual({ ...n0, x: n0.x + 3, y: n0.y + 2 });
    const p1 = frame(s1, k, "namepanel")!;
    const s2 = ok(s1, { t: "resize", piece: { ...main, id: "namepanel" }, c: p1.x + 1, r: p1.y + 1, w: 1, h: 1 });
    const p2 = frame(s2, k, "namepanel")!;
    const t = frame(s2, k, "tagline")!;
    expect(p2.x + p2.w).toBeGreaterThanOrEqual(t.x + t.w);
    expect(p2.y + p2.h).toBeGreaterThanOrEqual(t.y + t.h);
  });

  it("grow words and push down what lies under them, and nothing else", () => {
    const s0 = ok(base("header.arch"), { t: "hide", piece: { ...main, id: "toggle" } });
    const k = "header.arch/main";
    const tag = frame(s0, k, "tagline")!;
    const search = frame(s0, k, "search")!;
    const image = frame(s0, k, "image")!;
    const s1 = ok(s0, { t: "fit", section: "header", sizes: [{ id: "tagline", h: tag.h + 4 }] });
    expect(frame(s1, k, "tagline")!.h).toBe(tag.h + 4);
    expect(frame(s1, k, "search")!.y).toBe(search.y + 4);
    expect(frame(s1, k, "image")).toEqual(image);
  });

  it("refuse a kind the header has no block for, and reset brings the slots back", () => {
    const s0 = ok(base("header.arch"), { t: "hide", piece: { ...main, id: "toggle" } });
    const r = applyEdit(s0, { t: "add", entry: "postcount", target: { kind: "cell", slot: main, cell: { c: 1, r: 1, w: 4, h: 2 } } } as Edit, lib);
    expect(r.ok).toBe(false);
    const s1 = ok(s0, { t: "reset", slot: main });
    expect(s1.layout?.canvases).toBeUndefined();
  });
});
