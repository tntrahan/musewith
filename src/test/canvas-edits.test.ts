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
  it("give a picture a shape: its rows follow its width, the pieces under it move down", () => {
    const s0 = base("header.arch");
    const s1 = ok(s0, { t: "ratio", piece: { ...main, id: "image" }, ratio: 1 });
    const f = frame(s1, "header.arch/main", "image")!;
    expect(f.h).toBe(Math.max(1, Math.round((f.w * 1280) / 48 / 8)));
    expect(s1.layout?.canvases?.["header.arch/main"]?.pieces.find((p) => p.id === "image")?.ratio).toBe(1);
    const pieces = s1.layout!.canvases!["header.arch/main"]!.pieces;
    const under = pieces.filter((p) => p.id !== "image" && p.id !== "plate" && p.frame.x < f.x + f.w && f.x < p.frame.x + p.frame.w && p.frame.y > f.y);
    for (const p of under) expect(p.frame.y).toBeGreaterThanOrEqual(f.y + f.h);
    const s2 = ok(s1, { t: "ratio", piece: { ...main, id: "image" }, ratio: null });
    expect(s2.layout?.canvases?.["header.arch/main"]?.pieces.find((p) => p.id === "image")?.ratio).toBeUndefined();
    expect(applyEdit(s0, { t: "ratio", piece: { ...main, id: "image" }, ratio: 9 }, lib).ok).toBe(false);
    expect(applyEdit(s0, { t: "ratio", piece: { ...main, id: "plate" }, ratio: 1 }, lib).ok).toBe(false);
  });
  it("take a piece from another box with its own block, and the paid skin prints it on the header", () => {
    const s0 = base("header.foundation");
    const s1 = ok(s0, { t: "drop", piece: { section: "navigation", slot: "guest", id: "login" }, target: { kind: "cell", slot: main, cell: { c: 5, r: 3, w: 4, h: 3 } } });
    const p = s1.layout!.canvases!["header.foundation/main"]!.pieces.find((q) => q.entry === "login")!;
    expect(p.block).toBeTruthy();
    const out = renderJcinkSkin(s1);
    expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
    expect(out.skin.wrapper).toContain("act=Login&CODE=00");
  });

  it("move a library element onto the header, hide it, and move it back out", () => {
    const s0 = base("header.foundation");
    const addr = "fh-quicklinks@0.1.0";
    const s1 = ok(s0, { t: "dropEl", el: addr, target: { kind: "cell", slot: main, cell: { c: 5, r: 3, w: 4, h: 3 } } } as Edit);
    expect(s1.layout!.canvases!["header.foundation/main"]!.pieces.some((q) => q.id === `el:${addr}`)).toBe(true);
    const wrapper = renderJcinkSkin(s1).skin.wrapper;
    // The element prints once, on its own frame.
    expect(wrapper.split(`data-mw-el="${addr}"`).length - 1).toBeLessThanOrEqual(1);
    expect(wrapper).toContain("grid-area: 3 / 5 / span 3 / span 4");
    const s2 = ok(s1, { t: "remove", piece: { ...main, id: `el:${addr}` } });
    expect(s2.layout!.canvases!["header.foundation/main"]!.pieces.find((q) => q.id === `el:${addr}`)?.hidden).toBe(true);
    const s3 = ok(s1, { t: "dropEl", el: addr, target: { kind: "insert", slot: { section: "navigation", slot: "links" }, index: 0 } } as Edit);
    expect(s3.layout!.canvases!["header.foundation/main"]!.pieces.some((q) => q.id === `el:${addr}`)).toBe(false);
    expect(s3.layout!.boxes["slot:navigation.foundation/links"]?.pieces.some((q) => q.id === `el:${addr}`)).toBe(true);
  });
});

// The menu bar as a canvas (canvas zones plan, L1).
describe("menu bar canvas", () => {
  const nav = { section: "navigation" as const, slot: "main" };
  const K = "navigation.foundation/main";
  const s0 = base("header.custom");
  it("starts with who sees each piece, and a piece changes who sees it", () => {
    const s1 = ok(s0, { t: "drop", piece: { ...nav, id: "boardname" }, target: { kind: "cell", slot: nav, cell: { c: 30, r: 1, w: 1, h: 1 } } });
    const c = s1.layout!.canvases![K]!;
    expect(c.pieces.find((p) => p.id === "login")?.who).toBe("guest");
    expect(c.pieces.find((p) => p.id === "settings")?.who).toBe("member");
    const s2 = ok(s1, { t: "who", piece: { ...nav, id: "settings" }, who: null });
    expect(s2.layout!.canvases![K]!.pieces.find((p) => p.id === "settings")?.who).toBeUndefined();
    expect(applyEdit(s2, { t: "who", piece: { ...nav, id: "settings" }, who: null }, lib).ok).toBe(false);
  });
  it("moves a piece onto the header and back, keeping its id and who sees it", () => {
    const head = { section: "header" as const, slot: "main" };
    const s1 = ok(s0, { t: "drop", piece: { ...nav, id: "logout" }, target: { kind: "cell", slot: head, cell: { c: 2, r: 2, w: 1, h: 1 } } });
    const on = s1.layout!.canvases!["header.custom/main"]!.pieces.find((p) => p.id === "logout");
    expect(on?.who).toBe("member");
    expect(s1.layout!.canvases![K]!.pieces.some((p) => p.id === "logout")).toBe(false);
    const s2 = ok(s1, { t: "drop", piece: { ...head, id: "logout" }, target: { kind: "cell", slot: nav, cell: { c: 40, r: 1, w: 1, h: 1 } } });
    expect(s2.layout!.canvases![K]!.pieces.find((p) => p.id === "logout")?.who).toBe("member");
    expect(renderJcinkSkin(s2).issues.filter((i) => i.severity === "hard")).toEqual([]);
  });
  it("lays a guest piece over a member piece without raising its layer", () => {
    const c = lib.canvases![K]!;
    const settings = c.pieces.find((p) => p.id === "settings")!.frame;
    const s1 = ok(s0, { t: "drop", piece: { ...nav, id: "login" }, target: { kind: "cell", slot: nav, cell: { c: settings.x + 1, r: settings.y + 1, w: 1, h: 1 } } });
    expect(s1.layout!.canvases![K]!.pieces.find((p) => p.id === "login")?.layer).toBeUndefined();
  });
});

// Ornament stamps (R12): added with their own drawing, restyled, turned, and checked.
describe("ornament stamps on a canvas", () => {
  const at = { kind: "cell" as const, slot: main, cell: { c: 1, r: 20, w: 12, h: 3 } };
  it("add with a family, then restyle and turn", () => {
    const s1 = ok(base("header.arch"), { t: "add", entry: "ornline", block: "orn-line", settings: { stamp: { family: "deco" } }, target: at });
    const p = () => s1.layout!.canvases!["header.arch/main"]!.pieces.find((x) => x.id === "ornline")!;
    expect(p().settings).toEqual({ stamp: { family: "deco" } });
    const s2 = ok(s1, { t: "settings", piece: { ...main, id: "ornline" }, settings: { stamp: { family: "botanical", seed: 12, ornate: 0.354, turn: 1 } } });
    expect(s2.layout!.canvases!["header.arch/main"]!.pieces.find((x) => x.id === "ornline")!.settings).toEqual({ stamp: { family: "botanical", seed: 12, ornate: 0.35, turn: 1 } });
    expect(renderJcinkSkin(s2).skin.wrapper).toContain('data-mw-stamp="botanical-12-35" data-mw-turn="1"');
    const s3 = ok(s2, { t: "settings", piece: { ...main, id: "ornline" }, settings: null });
    expect(s3.layout!.canvases!["header.arch/main"]!.pieces.find((x) => x.id === "ornline")!.settings).toBeUndefined();
  });
  it("refuse a line turned to a corner, stamp settings on another piece, and an unknown style", () => {
    const s1 = ok(base("header.arch"), { t: "add", entry: "ornline", block: "orn-line", target: at });
    expect(applyEdit(s1, { t: "settings", piece: { ...main, id: "ornline" }, settings: { stamp: { turn: 2 } } }, lib).ok).toBe(false);
    expect(applyEdit(s1, { t: "settings", piece: { ...main, id: "boardname" }, settings: { stamp: { family: "deco" } } }, lib).ok).toBe(false);
    expect(applyEdit(s1, { t: "settings", piece: { ...main, id: "ornline" }, settings: { stamp: { family: "gothic" as never } } }, lib).ok).toBe(false);
  });

  it("a picture let go over a drawn shape fills it, framed by the drawing (Tracey, 2026-12-10)", () => {
    const s0 = base("header.arch");
    const key = "header.arch/main";
    const s1 = structuredClone(ok(s0, { t: "drop", piece: { ...main, id: "image" }, target: { kind: "cell", slot: main, cell: { c: 1, r: 1, w: 3, h: 3 } } }));
    const star = { points: [{ x: 500, y: 0 }, { x: 1000, y: 1000 }, { x: 0, y: 1000 }], line: { w: 2, color: "border" } };
    s1.layout!.canvases![key]!.pieces.push({ id: "shapecustom", entry: "shapecustom", block: "sh-custom", frame: { x: 30, y: 4, w: 12, h: 44 }, layer: 2, settings: { shape: star } } as never);
    const s2 = parseThemeSpec(s1);
    const img = s2.layout!.canvases![key]!.pieces.find((p) => p.id === "image")!;
    const c = 35 - Math.floor(img.frame.w / 2) + 1;
    const r = 1;
    const s3 = ok(s2, { t: "drop", piece: { ...main, id: "image" }, target: { kind: "cell", slot: main, cell: { c, r, w: img.frame.w, h: img.frame.h } } });
    const pieces = s3.layout!.canvases![key]!.pieces;
    expect(pieces.some((p) => p.id === "shapecustom")).toBe(false);
    const framed = pieces.find((p) => p.id === "image")!;
    expect(framed.frame).toEqual({ x: 30, y: 4, w: 12, h: 44 });
    expect(framed.settings?.shape).toEqual(star);
    const out = renderJcinkSkin(s3);
    expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
    const key2 = /data-mw-shape="([^"]+)" class="mha-window"/.exec(out.skin.wrapper)?.[1];
    expect(key2).toBeTruthy();
    expect(out.skin.wrapper + out.skin.stylesheet).toContain(`[data-mw-shape="${key2}"]`);
  });
});
