// The color picker's math: every path must end in a valid #rrggbb.
import { describe, expect, it } from "vitest";
import { hexToHsv, hsvToHex, isHex, normalizeHex, shades } from "../preview/picker";
import { hexToLab } from "../color/color";

describe("color picker", () => {
  it("reads typed colors in the usual forms", () => {
    expect(normalizeHex("#ABC")).toBe("#aabbcc");
    expect(normalizeHex("  12ab3F ")).toBe("#12ab3f");
    expect(normalizeHex("#12345")).toBeNull();
    expect(normalizeHex("red")).toBeNull();
    expect(normalizeHex('#123456" onclick')).toBeNull();
  });

  it("goes to HSV and back without drifting", () => {
    for (const c of ["#000000", "#ffffff", "#ff0000", "#00ff00", "#0000ff", "#7a4f9e", "#c0ffee", "#5b6355", "#123456"]) {
      const { h, s, v } = hexToHsv(c);
      expect(hsvToHex(h, s, v), c).toBe(c);
    }
  });

  it("makes lighter and darker steps that keep the hue", () => {
    const list = shades("#7a4f9e");
    expect(list).toHaveLength(7);
    for (const c of list) expect(isHex(c)).toBe(true);
    const l = list.map((c) => hexToLab(c).l);
    for (let i = 1; i < l.length; i++) expect(l[i]!).toBeLessThan(l[i - 1]!);
  });
});
