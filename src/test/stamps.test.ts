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
