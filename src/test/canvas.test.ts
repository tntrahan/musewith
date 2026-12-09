// The canvas rules (src/spec/canvas.ts, docs/editor-plan-canvas.md).

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderJcinkSkin } from "../render/jcink";
import { canvasRows, carried, cleanFrame, layerOf, phoneOrder, printOrder, pushDown, type Canvas, type CanvasPiece } from "../spec/canvas";
import { themeSpecSchema } from "../spec/schema";
import { migrate } from "../spec/migrate";
import { loadLibraryIndex } from "../editor/library-index-node";
import { sampleSpec as makeSample } from "./fixtures";

const sampleSpec = makeSample();

const p = (id: string, x: number, y: number, w: number, h: number, extra: Partial<CanvasPiece> = {}): CanvasPiece => ({ id, entry: id, frame: { x, y, w, h }, ...extra });

describe("cleanFrame", () => {
  it("keeps a frame whole and on the canvas", () => {
    expect(cleanFrame({ x: 45.4, y: -3, w: 10, h: 0 })).toEqual({ x: 38, y: 0, w: 10, h: 1 });
    expect(cleanFrame({ x: -5, y: 2, w: 60, h: 4 })).toEqual({ x: 0, y: 2, w: 48, h: 4 });
  });
});

describe("panels", () => {
  const c: Canvas = { pieces: [p("plate", 10, 10, 20, 20), p("boardname", 12, 12, 10, 4), p("tagline", 12, 28, 10, 4), p("search", 40, 0, 6, 4)] };
  it("carry only what lies wholly inside", () => {
    expect(carried(c, "plate")).toEqual(["boardname"]);
    expect(carried(c, "boardname")).toEqual([]);
  });
  it("draw under everything and print first on the same layer", () => {
    expect(layerOf(c.pieces[0]!)).toBe(-1);
    expect(layerOf(c.pieces[1]!)).toBe(0);
    const same = [p("boardname", 0, 0, 1, 1, { layer: -1 }), p("plate", 0, 0, 4, 4)];
    expect(printOrder(same).map((x) => x.id)).toEqual(["plate", "boardname"]);
  });
});

describe("pushDown", () => {
  it("moves pieces under a growing piece by its growth, cascading, and leaves the rest", () => {
    const was = { x: 9, y: 4, w: 10, h: 3 };
    const pieces = [p("image", 2, 4, 6, 20), p("tagline", 9, 4, 10, 7), p("search", 9, 12, 10, 5), p("under", 12, 20, 4, 2), p("toggle", 42, 4, 3, 4)];
    const out = pushDown(pieces, "tagline", was);
    const at = (id: string) => out.find((x) => x.id === id)!.frame;
    expect(at("search").y).toBe(16);
    expect(at("under").y).toBe(24);
    expect(at("image")).toEqual({ x: 2, y: 4, w: 6, h: 20 });
    expect(at("toggle")).toEqual({ x: 42, y: 4, w: 3, h: 4 });
    // The input is untouched.
    expect(pieces[2]!.frame.y).toBe(12);
  });
  it("never pulls anything up when a piece shrinks", () => {
    const pieces = [p("tagline", 0, 0, 10, 2), p("search", 0, 6, 10, 2)];
    expect(pushDown(pieces, "tagline", { x: 0, y: 0, w: 10, h: 5 })).toBe(pieces);
  });
  it("takes a pushed panel's pieces along", () => {
    const pieces = [p("tagline", 0, 0, 4, 6), p("plate", 2, 4, 20, 10), p("boardname", 10, 6, 6, 3)];
    const out = pushDown(pieces, "tagline", { x: 0, y: 0, w: 4, h: 2 });
    expect(out.find((x) => x.id === "plate")!.frame.y).toBe(8);
    expect(out.find((x) => x.id === "boardname")!.frame.y).toBe(10);
  });
});

describe("phoneOrder", () => {
  it("puts a panel, then what it carries, then the rest by top then left", () => {
    const c: Canvas = { pieces: [p("search", 40, 0, 6, 4), p("plate", 10, 10, 20, 20), p("tagline", 12, 20, 10, 3), p("boardname", 12, 12, 10, 4), p("image", 0, 30, 8, 8), p("gone", 0, 0, 2, 2, { hidden: true })] };
    expect(phoneOrder(c)).toEqual(["search", "plate", "boardname", "tagline", "image"]);
  });
  it("gives a piece inside two panels to the smaller", () => {
    const c: Canvas = { pieces: [p("plate", 0, 0, 40, 40), p("namepanel", 5, 5, 10, 10), p("boardname", 6, 6, 2, 2)] };
    expect(phoneOrder(c)).toEqual(["plate", "namepanel", "boardname"]);
  });
});

describe("canvasRows", () => {
  it("is the lowest bottom or the buyer's height", () => {
    expect(canvasRows({ pieces: [p("a", 0, 2, 1, 5), p("b", 0, 30, 1, 5, { hidden: true })] })).toBe(7);
    expect(canvasRows({ pieces: [p("a", 0, 2, 1, 5)], height: 20 })).toBe(20);
  });
});

describe("spec version 5", () => {
  const lib = loadLibraryIndex();
  it("migrates a version 4 skin by its number only", () => {
    const v4 = { ...structuredClone(sampleSpec), specVersion: 4 };
    const { spec, notes } = migrate(v4, lib);
    expect(spec.specVersion).toBe(5);
    expect(notes).toEqual([]);
    expect({ ...spec, specVersion: 4 }).toEqual(v4);
  });
  it("keeps a canvas through migrate and the schema", () => {
    const s = structuredClone(sampleSpec) as Record<string, unknown> & typeof sampleSpec;
    const part = s.parts.header.part;
    s.layout = { boxes: {}, canvases: { [`${part}/main`]: { pieces: [{ id: "boardname", entry: "boardname", frame: { x: 0, y: 0, w: 20, h: 6 } }] } } };
    const { spec } = migrate(s, lib);
    expect(themeSpecSchema.parse(spec).layout?.canvases?.[`${part}/main`]?.pieces[0]?.frame).toEqual({ x: 0, y: 0, w: 20, h: 6 });
  });
  it("drops a canvas when its part is no longer picked", () => {
    const s = structuredClone(sampleSpec) as Record<string, unknown> & typeof sampleSpec;
    s.layout = { boxes: {}, canvases: { "header.gone/main": { pieces: [] } } };
    expect(migrate(s, lib).spec.layout).toBeUndefined();
  });
  it("refuses a frame off the canvas and two pieces with one id", () => {
    const bad = (pieces: unknown[]) => themeSpecSchema.safeParse({ ...sampleSpec, layout: { boxes: {}, canvases: { "header.arch/main": { pieces } } } }).success;
    expect(bad([{ id: "a", entry: "a", frame: { x: 40, y: 0, w: 10, h: 1 } }])).toBe(false);
    expect(bad([{ id: "a", entry: "a", frame: { x: 0, y: 0, w: 1, h: 1 } }, { id: "a", entry: "a", frame: { x: 2, y: 0, w: 1, h: 1 } }])).toBe(false);
    expect(bad([{ id: "a", entry: "a", frame: { x: 0, y: 0, w: 1, h: 1 } }])).toBe(true);
  });
});

describe("phone rows", () => {
  it("give each piece a row, and a panel the rows of what it carries", async () => {
    const { phoneRows } = await import("../render/canvas");
    const c: Canvas = { pieces: [p("image", 0, 0, 8, 8), p("plate", 10, 10, 20, 20), p("boardname", 12, 12, 10, 4), p("tagline", 12, 20, 10, 3), p("search", 40, 40, 6, 4)] };
    expect(Object.fromEntries(phoneRows(c))).toEqual({
      image: { row: 1, span: 1 },
      plate: { row: 2, span: 2 },
      boardname: { row: 2, span: 1 },
      tagline: { row: 3, span: 1 },
      search: { row: 4, span: 1 },
    });
  });
});

describe("library/canvases.json", () => {
  const lib = loadLibraryIndex();
  const canvases = JSON.parse(readFileSync("library/canvases.json", "utf8")) as Record<string, Canvas>;
  it("has a canvas for every header part with slots, holding its default pieces", () => {
    for (const [id, part] of Object.entries(lib.parts)) {
      if (!id.startsWith("header.") || !Object.values(part.slots).some((d) => d.default.length)) continue;
      const c = canvases[`${id}/main`];
      expect(c, id).toBeDefined();
      const ids = new Set(c!.pieces.map((x) => x.id));
      for (const def of Object.values(part.slots)) for (const kind of def.default) expect(ids.has(kind), `${id} ${kind}`).toBe(true);
    }
  });
  it("renders every header from its starting canvas with no hard issue", () => {
    const base = JSON.parse(readFileSync("library/specs/foundation.json", "utf8")) as ReturnType<typeof makeSample>;
    for (const [key, c] of Object.entries(canvases)) {
      const part = key.slice(0, -"/main".length);
      const spec = { ...structuredClone(base), parts: { ...base.parts, header: { part, modifiers: {} } }, layout: { boxes: {}, canvases: { [key]: c } } };
      const out = renderJcinkSkin(themeSpecSchema.parse(spec));
      expect(out.issues.filter((i) => i.severity === "hard"), key).toEqual([]);
      expect(out.skin.wrapper, key).toContain('class="mw-canvas"');
    }
  });
});
