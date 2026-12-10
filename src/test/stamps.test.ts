import { describe, expect, it } from "vitest";
import { buildOrnaments, checkOrnamentSvg, ORNAMENT_FAMILIES, STAMP_PARTS, ornamentPart, stampParts } from "../render/ornaments";

const FAMILIES = ORNAMENT_FAMILIES.filter((f) => f !== "none");

describe("ornament stamps", () => {
  it("gives every family's parts, each inside the shape grammar", () => {
    for (const family of FAMILIES)
      for (const seed of [1, 7, 42])
        for (const ornate of [0, 0.5, 1]) {
          const p = stampParts(family, seed, ornate)!;
          for (const part of STAMP_PARTS) expect(checkOrnamentSvg(`${family} ${part}`, p[part])).toBeNull();
          expect(checkOrnamentSvg(`${family} line`, p.armLine)).toBeNull();
          expect(p.armRatio).toBeGreaterThan(3);
        }
  });

  it("cuts the parts from the same drawings the ornament spots use", () => {
    for (const family of FAMILIES) {
      const set = buildOrnaments({ family, amount: 1, seed: 9, ornate: 0.6 })!;
      expect(ornamentPart(family, 9, 0.6, "mark")).toBe(set.mark);
      expect(ornamentPart(family, 9, 0.6, "corner")).toBe(set.corner);
      const body = (s: string) => s.replace(/viewBox="[^"]*"/, "");
      expect(body(ornamentPart(family, 9, 0.6, "arm")!)).toBe(body(set.divider));
      expect(ornamentPart(family, 9, 0.6, "center")).toContain('viewBox="89 0 22 24"');
    }
  });

  it("draws nothing for no ornaments and refuses an unknown family", () => {
    expect(stampParts("none", 1)).toBeNull();
    expect(() => stampParts("gothic", 1)).toThrow();
  });
});

import { readFileSync } from "node:fs";
import { renderJcinkSkin } from "../render/jcink";
import { themeSpecSchema } from "../spec/schema";
import type { Canvas } from "../spec/canvas";
import { stampKey } from "../render/stamps";

describe("ornament stamps in a skin", () => {
  const base = JSON.parse(readFileSync("library/specs/foundation.json", "utf8")) as Record<string, unknown>;
  const canvases = JSON.parse(readFileSync("library/canvases.json", "utf8")) as Record<string, Canvas>;
  const key = "navigation.foundation/main";
  const paid = (pieces: Canvas["pieces"]) => {
    const c = structuredClone(canvases[key]!);
    c.pieces.push(...pieces);
    return renderJcinkSkin(themeSpecSchema.parse({ ...structuredClone(base), layout: { boxes: {}, canvases: { [key]: c } } }));
  };
  const at = (y: number) => ({ x: 0, y, w: 10, h: 3 });

  it("prints each stamp with its key and turn, and only the drawings it uses", () => {
    const out = paid([
      { id: "ornline", entry: "ornline", block: "orn-line", frame: at(40) },
      { id: "orncorner", entry: "orncorner", block: "orn-corner", frame: at(44), settings: { stamp: { family: "deco", seed: 7, turn: 2 } } },
    ] as Canvas["pieces"]);
    const w = out.skin.wrapper;
    expect(w).toContain('data-mw-stamp="x-x-x"');
    expect(w).toContain('data-mw-stamp="deco-7-x" data-mw-turn="2"');
    const css = out.skin.stylesheet;
    const own = css.slice(css.indexOf('[data-mw-stamp="x-x-x"]'));
    expect(own.slice(0, own.indexOf("}"))).toMatch(/--st-arm: url[\s\S]*--st-arm-r: 3\.\d+;[\s\S]*--st-line: url/);
    const deco = css.slice(css.indexOf('[data-mw-stamp="deco-7-x"]'));
    expect(deco.slice(0, deco.indexOf("}"))).toContain("--st-corner:");
    expect(deco.slice(0, deco.indexOf("}"))).not.toContain("--st-arm");
    expect(css).toContain(".mwb-stamp-corner[data-mw-turn=\"2\"]");
    expect(out.issues.filter((i) => i.check === "ornament")).toEqual([]);
  });

  it("refuses stamp settings on another piece and bad stamp settings", () => {
    expect(() => paid([{ id: "shaperect", entry: "shaperect", block: "sh-rect", frame: at(40), settings: { stamp: { family: "deco" } } }] as Canvas["pieces"])).toThrow(/stamp/);
    expect(() => themeSpecSchema.parse({ ...base, layout: { boxes: {}, canvases: { [key]: { ...canvases[key]!, pieces: [{ id: "ornmark", entry: "ornmark", frame: at(1), settings: { stamp: { family: "gothic" } } }] } } } })).toThrow();
  });

  it("keys only safe words", () => {
    expect(stampKey(undefined)).toBe("x-x-x");
    expect(stampKey({ family: "celestial", seed: 12, ornate: 0.456 })).toBe("celestial-12-46");
    expect(stampKey({ family: "evil\"x" as never })).toBe("x-x-x");
  });
});
