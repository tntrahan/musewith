// @vitest-environment jsdom
// The shape creator's model (SH1, src/shapes/shape.ts): checks, paths, flips and starting points.

import { describe, expect, it } from "vitest";
import { SHAPE_MAX_POINTS, SHAPE_STARTS, checkShape, flipShape, shapeCss, shapeLineMask, turnedPoints, shapeKey, shapeClip, shapePath, shapeSvg, type Shape } from "../shapes/shape";
import { readFileSync } from "node:fs";
import { renderJcinkSkin } from "../render/jcink";
import { themeSpecSchema } from "../spec/schema";
import type { Canvas } from "../spec/canvas";
import { addPoint, movePoint, removePoint, shapeEditor, toggleCurve } from "../editor/panel/shape-editor";
import { cleanSettings } from "../editor/settings";

const square: Shape = SHAPE_STARTS.square!.shape;

describe("shape model (SH1)", () => {
  it("accepts every starting shape", () => {
    for (const [name, s] of Object.entries(SHAPE_STARTS)) expect(checkShape(s.shape), name).toBeNull();
  });

  it("includes circle, triangle and line starts, and the manila folder without the folder tab", () => {
    const circle = SHAPE_STARTS.circle!.shape;
    expect(circle.points).toHaveLength(8);
    expect(circle.points.every((p) => !!p.c)).toBe(true);
    expect(shapePath(circle)).toContain("Q");
    expect(SHAPE_STARTS.triangle!.shape.points).toEqual([{ x: 500, y: 0 }, { x: 1000, y: 1000 }, { x: 0, y: 1000 }]);
    const line = SHAPE_STARTS.line!.shape;
    expect(line.points).toEqual([{ x: 0, y: 450 }, { x: 1000, y: 450 }, { x: 1000, y: 550 }, { x: 0, y: 550 }]);
    // The manila folder keeps a wide body under its tab. Folder tab was removed (Tracey, 2026-12-23).
    expect(SHAPE_STARTS.folder!.shape.points).toHaveLength(7);
    expect(SHAPE_STARTS.tab).toBeUndefined();
    expect(Object.values(SHAPE_STARTS).some((s) => s.label === "Folder tab")).toBe(false);
  });

  it("includes the 14 decorative and useful starts", () => {
    const labels: Record<string, string> = {
      scallopCircle: "Scalloped circle",
      scallopSquare: "Scalloped square",
      postageStamp: "Postage stamp",
      heart: "Heart",
      leaf: "Leaf",
      cloud: "Cloud",
      flower: "Flower",
      blob: "Blob",
      sparkle: "Sparkle",
      shield: "Shield",
      chevron: "Chevron",
      softBox: "Soft box",
      pill: "Pill",
      diamond: "Diamond",
    };
    for (const [name, label] of Object.entries(labels)) expect(SHAPE_STARTS[name]?.label, name).toBe(label);
    const points = (name: string) => SHAPE_STARTS[name]!.shape.points;
    expect(points("scallopCircle")).toHaveLength(12);
    expect(points("scallopCircle").every((p) => !!p.c)).toBe(true);
    expect(points("scallopSquare")).toHaveLength(16);
    expect(points("scallopSquare").every((p) => !!p.c)).toBe(true);
    // A postage stamp: four square corners and five round perforations down each side.
    expect(points("postageStamp")).toHaveLength(44);
    expect(points("postageStamp").filter((p) => !p.c && [0, 1000].includes(p.x) && [0, 1000].includes(p.y))).toHaveLength(4);
    expect(points("postageStamp").filter((p) => !!p.c)).toHaveLength(20);
    expect(shapePath(SHAPE_STARTS.postageStamp!.shape).match(/Q/g)).toHaveLength(20);
    expect(points("heart")).toHaveLength(8);
    expect(points("heart").every((p) => !!p.c)).toBe(true);
    expect(points("leaf")).toHaveLength(4);
    expect(points("leaf").every((p) => !!p.c)).toBe(true);
    expect(points("cloud")).toHaveLength(6);
    expect(points("cloud").every((p, i) => i === 0 || !!p.c)).toBe(true);
    expect(points("flower")).toHaveLength(12);
    expect(points("flower").every((p) => !!p.c)).toBe(true);
    expect(points("blob")).toHaveLength(6);
    expect(points("blob").every((p) => !!p.c)).toBe(true);
    expect(points("sparkle")).toHaveLength(8);
    expect(points("sparkle").every((p) => !!p.c)).toBe(true);
    expect(points("shield")).toHaveLength(7);
    expect(points("chevron")).toHaveLength(6);
    expect(points("chevron").every((p) => !p.c && !p.r)).toBe(true);
    expect(points("softBox").every((p) => p.r === 160)).toBe(true);
    expect(points("pill").every((p) => p.r === 250)).toBe(true);
    expect(points("diamond").every((p) => p.r === 70)).toBe(true);
    // Every start is a different drawing, so the menu never shows two the same.
    expect(new Set(Object.keys(SHAPE_STARTS).map((k) => shapeKey(SHAPE_STARTS[k]!.shape))).size).toBe(Object.keys(SHAPE_STARTS).length);
  });

  it("offers every start in the shared Start from menu, for Your own frame too", () => {
    const sent: Shape[] = [];
    const editor = shapeEditor("frame-test", SHAPE_STARTS.arch!.shape, (next) => next && sent.push(next));
    const pick = editor.querySelector<HTMLSelectElement>(".tune-shape-start select")!;
    expect([...pick.options].slice(1).map((o) => o.textContent)).toEqual(Object.values(SHAPE_STARTS).map((s) => s.label));
    expect([...pick.options].some((o) => o.textContent === "Folder tab")).toBe(false);
    pick.value = "heart";
    pick.dispatchEvent(new Event("change"));
    expect(sent.at(-1)?.points).toEqual(SHAPE_STARTS.heart!.shape.points);
  });

  it("refuses anything but whole numbers inside the box", () => {
    expect(checkShape({ points: [{ x: 0, y: 0 }, { x: 10, y: 0 }] })).toMatch(/at least/);
    expect(checkShape({ points: Array.from({ length: SHAPE_MAX_POINTS + 1 }, (_, i) => ({ x: i, y: 0 })) })).toMatch(/at most/);
    expect(checkShape({ points: [{ x: 0, y: 0 }, { x: 1001, y: 0 }, { x: 0, y: 5 }] })).toMatch(/inside the box/);
    expect(checkShape({ points: [{ x: 0, y: 0 }, { x: 1.5, y: 0 }, { x: 0, y: 5 }] })).toMatch(/inside the box/);
    expect(checkShape({ points: [{ x: 0, y: 0, d: "M0 0" }, { x: 1, y: 0 }, { x: 0, y: 5 }] })).toMatch(/unknown setting/);
    expect(checkShape({ points: [{ x: 0, y: 0, r: 501 }, { x: 1, y: 0 }, { x: 0, y: 5 }] })).toMatch(/roundness/);
    expect(checkShape({ points: [{ x: 0, y: 0, c: { x: 5, y: "9" } }, { x: 1, y: 0 }, { x: 0, y: 5 }] })).toMatch(/curve handle/);
    expect(checkShape({ points: square.points, svg: "<script>" })).toMatch(/only its points/);
    expect(checkShape("M0 0 L10 10")).toMatch(/object/);
  });

  it("draws straight lines, scaled to the box", () => {
    expect(shapePath(square)).toBe("M0 0L1000 0L1000 1000L0 1000L0 0Z");
    expect(shapePath(square, 200, 100)).toBe("M0 0L200 0L200 100L0 100L0 0Z");
  });

  it("rounds a corner by cutting back both lines, never past half of either", () => {
    const s: Shape = { points: [{ x: 0, y: 0, r: 100 }, { x: 1000, y: 0 }, { x: 1000, y: 1000 }, { x: 0, y: 1000 }] };
    expect(shapePath(s)).toBe("M100 0L1000 0L1000 1000L0 1000L0 100Q0 0 100 0Z");
    const tiny: Shape = { points: [{ x: 0, y: 0, r: 500 }, { x: 100, y: 0 }, { x: 100, y: 100 }] };
    expect(shapePath(tiny).startsWith("M50 0")).toBe(true);
  });

  it("curves a line with its handle, and keeps a corner beside a curve sharp", () => {
    const s: Shape = { points: [{ x: 0, y: 1000 }, { x: 0, y: 500, c: { x: 0, y: 0 }, r: 200 }, { x: 500, y: 0 }] };
    expect(shapePath(s)).toBe("M0 1000L0 500Q0 0 500 0L0 1000Z");
  });

  it("flips a shape and flips it back", () => {
    for (const [name, s] of Object.entries(SHAPE_STARTS)) {
      for (const axis of ["x", "y"] as const) {
        const f = flipShape(s.shape, axis);
        expect(checkShape(f), name).toBeNull();
        expect(flipShape(f, axis), `${name} ${axis}`).toEqual(s.shape);
      }
    }
    const banner = flipShape(SHAPE_STARTS.banner!.shape, "x");
    expect(banner.points.some((p) => p.x === 120 && p.y === 500)).toBe(true);
  });

  it("draws a piece as an SVG that stretches, and a box clip in 0 to 1 units", () => {
    const svg = shapeSvg(square);
    expect(svg).toContain('preserveAspectRatio="none"');
    expect(svg).toContain('vector-effect="non-scaling-stroke"');
    const clip = shapeClip(square, "mw-sh-1");
    expect(clip.svg).toContain('clipPathUnits="objectBoundingBox"');
    expect(clip.svg).toContain('d="M0 0L1 0L1 1L0 1L0 0Z"');
    expect(clip.css).toBe("clip-path: url(#mw-sh-1)");
    expect(() => shapeClip(square, '"><script>')).toThrow();
  });
});

describe("drawn shape piece in a skin (SH2)", () => {
  const base = JSON.parse(readFileSync("library/specs/foundation.json", "utf8")) as Record<string, unknown>;
  const canvases = JSON.parse(readFileSync("library/canvases.json", "utf8")) as Record<string, Canvas>;
  const key = "navigation.foundation/main";
  const spec = (pieces: Canvas["pieces"]) => {
    const c = structuredClone(canvases[key]!);
    c.pieces.push(...pieces);
    return { ...structuredClone(base), layout: { boxes: {}, canvases: { [key]: c } } };
  };
  const at = { x: 0, y: 40, w: 10, h: 3 };
  const star: Shape = { ...SHAPE_STARTS.star!.shape, line: { w: 2, color: "border" } };

  it("masks the piece to the buyer's drawing, and leaves a plain box without settings", () => {
    const out = renderJcinkSkin(themeSpecSchema.parse(spec([{ id: "shapecustom", entry: "shapecustom", block: "sh-custom", frame: at, settings: { shape: star } }] as Canvas["pieces"]))).skin;
    expect(out.wrapper).toContain(`data-mw-shape="${shapeKey(star)}"`);
    expect(out.stylesheet).toContain(shapeCss([star]));
    expect(shapeCss([star])).toContain("::after");
    const plain = renderJcinkSkin(themeSpecSchema.parse(spec([{ id: "shapecustom", entry: "shapecustom", block: "sh-custom", frame: at }] as Canvas["pieces"]))).skin;
    expect(plain.wrapper).toContain('data-mw-shape=""');
    expect(plain.stylesheet).not.toContain(".mwb-shape-custom[data-mw-shape=");
  });

  it("refuses shape settings on another piece and bad points", () => {
    expect(() => renderJcinkSkin(themeSpecSchema.parse(spec([{ id: "shaperect", entry: "shaperect", block: "sh-rect", frame: at, settings: { shape: star } }] as Canvas["pieces"])))).toThrow(/shape/);
    expect(checkShape({ ...star, line: { w: 2, color: "red;}" } })).toMatch(/color/);
    const bad = { points: [{ x: 0, y: 0 }, { x: 5000, y: 0 }, { x: 0, y: 9 }] };
    expect(() => themeSpecSchema.parse(spec([{ id: "shapecustom", entry: "shapecustom", block: "sh-custom", frame: at, settings: { shape: bad } }] as Canvas["pieces"]))).toThrow();
  });
});

describe("shape point editor (SH3)", () => {
  const sq = SHAPE_STARTS.square!.shape;
  it("adds a point on the nearest line, and keeps at least three", () => {
    const { shape, index } = addPoint(sq, { x: 500, y: 10 });
    expect(index).toBe(1);
    expect(shape.points[1]).toEqual({ x: 500, y: 10 });
    const tri = { points: sq.points.slice(0, 3) };
    expect(removePoint(tri, 0)).toBe(tri);
    expect(removePoint(sq, 0).points).toHaveLength(3);
  });
  it("moves the mirror point, curves a line, and the settings check holds", () => {
    const moved = movePoint(sq, 0, { x: 100, y: 50 }, true);
    expect(moved.points[1]).toEqual({ x: 900, y: 50 });
    expect(toggleCurve(sq, 0).points[0]!.c).toBeDefined();
    expect(toggleCurve(toggleCurve(sq, 0), 0).points[0]!.c).toBeUndefined();
    const refuse = (why: string): never => {
      throw new Error(why);
    };
    expect(cleanSettings({ shape: sq }, "shapecustom~2", refuse)).toEqual({ shape: sq });
    expect(() => cleanSettings({ shape: sq }, "shaperect", refuse)).toThrow(/drawn shape/);
  });
});

describe("outline styles and turn (Tracey, 2026-12-10)", () => {
  it("checks outline styles, dashes, strength and turn", () => {
    const pts = square.points;
    expect(checkShape({ points: pts, rot: 45, line: { w: 4, color: "border", style: "dashed", dash: 10, opacity: 60 } })).toBeNull();
    expect(checkShape({ points: pts, rot: 360 })).toMatch(/turns/);
    expect(checkShape({ points: pts, line: { w: 2, color: "border", style: "double" } })).toMatch(/double/);
    expect(checkShape({ points: pts, line: { w: 2, color: "border", dash: 10 } })).toMatch(/dash/);
    expect(checkShape({ points: pts, line: { w: 2, color: "border", style: "wavy" } })).toMatch(/solid, dashed/);
    expect(checkShape({ points: pts, line: { w: 2, color: "accent" } }, ["accent", "line"])).toBeNull();
    expect(checkShape({ points: pts, line: { w: 2, color: "border" } }, ["accent", "line"])).toMatch(/listed colors/);
  });
  it("turns a shape inside its box, shrinking only as needed", () => {
    const turned = turnedPoints({ points: square.points, rot: 45 });
    for (const p of turned) {
      expect(p.x).toBeGreaterThanOrEqual(-0.01);
      expect(p.x).toBeLessThanOrEqual(1000.01);
    }
    // A square turned 45 degrees is a diamond touching every side.
    expect(Math.min(...turned.map((p) => p.y))).toBeCloseTo(0, 1);
    expect(turnedPoints({ points: square.points })).toBe(square.points);
    expect(shapePath({ points: square.points, rot: 90 })).not.toBe(shapePath(square));
    expect(shapeKey({ points: square.points, rot: 90 })).not.toBe(shapeKey(square));
  });
  it("draws each outline style in the mask", () => {
    const m = (style?: "dashed" | "dotted" | "double") => decodeURIComponent(shapeLineMask({ points: square.points, line: { w: 4, color: "border", ...(style ? { style } : {}) } })[0]!.match(/data:image\/svg\+xml,([^"]+)/)![1]!);
    expect(m()).toContain('stroke-width="8"');
    expect(m("dashed")).toContain('stroke-dasharray="12 12"');
    expect(m("dotted")).toContain('stroke-linecap="round"');
    expect(m("double")).toContain("<mask");
    expect(shapeLineMask(square)).toEqual([]);
  });
  it("the template maker prints a turned shape with a dashed outline in its own colors", async () => {
    const { emptyTemplate, printTemplate, checkTemplate } = await import("../maker/spec");
    const fonts = new Set(["Playfair Display", "Lora"]);
    const t = emptyTemplate("post", "Shapes");
    t.items.push({ id: "i1", kind: "shape", frame: { x: 0, y: 0, w: 6, h: 10 }, shape: { points: square.points, rot: 30, line: { w: 3, color: "accent", style: "dashed", opacity: 50 } } });
    expect(checkTemplate(t, fonts)).toBeNull();
    const css = printTemplate(t).css;
    expect(css).toMatch(/-i1::after \{[^}]*opacity: 0\.5/);
    expect(css).toContain("var(--mwt-shapes-accent)");
  });
});
