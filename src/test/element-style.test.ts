// The full style set (free placement F7, spec version 4): what each new field prints.
// Old fields are covered in elements.test.ts, through the version 3 to 4 migration.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { tokensToCss } from "../render/tokens";
import { shadowCss } from "../render/element-style";
import { parseThemeSpec, type ElementStyle, type ThemeSpec } from "../spec/schema";
import { renderJcinkSkin } from "../render/jcink";
import { SHADOW_PRESETS } from "../spec/style-v4";
import { checkElementGuard, guardedElements } from "../checks/adsafety";
import { SHAPE_STARTS } from "../shapes/shape";

const foundation = () => JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")) as ThemeSpec;
const cssOf = (els: Record<string, ElementStyle>) => {
  const s = foundation();
  s.tokens.elements = els;
  return tokensToCss(parseThemeSpec(s));
};
const block = (css: string, sel: string) => css.slice(css.indexOf(`${sel} {`)).split("}\n")[0]!;
const G = { from: "#112233", to: "#445566", angle: 90, shape: "linear" as const };

describe("the full style set", () => {
  it("draws a border on one side only, each corner on its own, and a shadow at an angle", () => {
    const css = cssOf({
      "a@0": {
        borders: { left: { width: 3, style: "dashed", color: "accent" } },
        corners: { tl: 24, tr: 0, br: 24, bl: 0 },
        shadows: [{ angle: 135, distance: 8, blur: 12, spread: 0, color: "text", strength: 0.4 }],
      },
    });
    const a = block(css, '[data-mw-el="a@0"]');
    expect(a).toContain("border-left: 3px dashed var(--color-primary) !important;");
    expect(a).not.toMatch(/border: /);
    expect(a).toContain("border-top-left-radius: 24px !important;");
    expect(a).toContain("border-top-right-radius: 0px !important;");
    expect(a).toContain("box-shadow: -5.66px 5.66px 12px color-mix(in srgb, var(--color-text) 40%, transparent) !important;");
  });

  it("prints the old shadow presets exactly as before", () => {
    expect(shadowCss(SHADOW_PRESETS.soft as never, "light")).toBe("0 2px 8px rgba(0, 0, 0, 0.12)");
    expect(shadowCss(SHADOW_PRESETS.strong as never, "light")).toBe("0 6px 18px rgba(0, 0, 0, 0.3)");
    expect(shadowCss(SHADOW_PRESETS.glow as never, "light")).toBe("0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)");
    expect(shadowCss(SHADOW_PRESETS.inset as never, "light")).toBe("inset 0 2px 6px rgba(0, 0, 0, 0.25)");
    expect(shadowCss([], "light")).toBe("none");
  });

  it("gives a shadow its own color per theme when the buyer picked one", () => {
    const css = cssOf({ "a@0": { shadows: [{ angle: 90, distance: 4, blur: 10, spread: 2, color: { light: "#102030", dark: "#ffeedd" }, strength: 0.5, inset: true }] } });
    expect(css).toContain("box-shadow: inset 0 4px 10px 2px rgba(16, 32, 48, 0.5) !important;");
    expect(css).toContain("box-shadow: inset 0 4px 10px 2px rgba(255, 238, 221, 0.5) !important;");
  });

  it("lays a gradient over a picture over the fill color, each placed on its own", () => {
    const css = cssOf({
      "a@0": {
        fill: {
          color: "surface",
          layers: [
            { kind: "gradient", gradient: G },
            { kind: "image", url: "https://files.jcink.net/uploads/a.png", size: "cover", x: 50, y: 20, repeat: "none", fixed: true, strength: 0.75 },
          ],
        },
      },
    });
    const a = block(css, '[data-mw-el="a@0"]');
    expect(a).toContain("background-color: var(--color-white) !important;");
    expect(a).toMatch(/background-image: linear-gradient\([^;]*\), linear-gradient\(color-mix\(in srgb, var\(--color-white\) 25%, transparent\)[^;]*url\("https:\/\/files\.jcink\.net\/uploads\/a\.png"\) !important;/);
    expect(a).toContain("background-size: auto, auto, cover !important;");
    expect(a).toContain("background-repeat: repeat, repeat, no-repeat !important;");
    expect(a).toContain("background-position: 0 0, 0 0, 50% 20% !important;");
    expect(a).toContain("background-attachment: scroll, scroll, fixed !important;");
  });

  it("gives a picture element its own frame shape as a mask", () => {
    const css = cssOf({ "img@0": { shape: SHAPE_STARTS.heart!.shape } });
    const img = block(css, '[data-mw-el="img@0"]');
    expect(img).toContain("-webkit-mask: url(");
    expect(img).toContain("mask: url(");
  });

  it("refuses a picture address that is not plain https", () => {
    const s = foundation();
    for (const url of ["http://a.com/x.png", "https://a.com/x.png\") ; }", "javascript:alert(1)", "https://a.com/a b.png", "https://a.com/(x).png"]) {
      s.tokens.elements = { "a@0": { fill: { layers: [{ kind: "image", url, size: "cover", x: 0, y: 0, repeat: "none" }] } } };
      expect(() => parseThemeSpec(s), url).toThrow();
    }
  });

  it("sets room inside and outside, size, an outline and effects", () => {
    const css = cssOf({
      "a@0": {
        padding: { all: 10, l: 20 },
        margin: { t: 4, b: 8 },
        box: { w: { pct: 50 }, h: { px: 120 }, minH: 40, maxW: 600 },
        outline: { width: 2, style: "dotted", color: "accent", offset: 3 },
        effects: { blur: 2, brightness: 110, rotate: -5, backdropBlur: 6 },
        textGradient: G,
        textShadow: "soft",
      },
    });
    const a = block(css, '[data-mw-el="a@0"]');
    expect(a.indexOf("padding: 10px")).toBeLessThan(a.indexOf("padding-left: 20px"));
    expect(a).toContain("margin-top: 4px !important;");
    expect(a).toContain("margin-bottom: 8px !important;");
    expect(a).toContain("width: 50% !important;");
    expect(a).toContain("max-width: min(600px, 100%) !important;");
    expect(a).toContain("height: 120px !important;");
    expect(a).toContain("min-height: 40px !important;");
    expect(a).toContain("outline: 2px dotted var(--color-primary) !important;");
    expect(a).toContain("outline-offset: 3px !important;");
    // Gradient letters keep their drop shadow in the same filter as the effects.
    expect(a).toContain("filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35)) blur(2px) brightness(110%) !important;");
    expect(a).toContain("backdrop-filter: blur(6px) !important;");
    expect(a).toContain("rotate: -5deg !important;");
  });

  it("refuses values outside the ranges", () => {
    const s = foundation();
    for (const bad of [
      { effects: { rotate: 40 } }, // only shape pieces turn past a tilt
      { shadows: Array.from({ length: 5 }, () => SHADOW_PRESETS.soft![0]) },
      { corners: { tl: -1 } },
      { borders: { top: { width: 30, style: "solid", color: "text" } } },
      { fill: { layers: [] } },
      { padding: { x: 4 } },
    ]) {
      s.tokens.elements = { "a@0": bad as ElementStyle };
      expect(() => parseThemeSpec(s), JSON.stringify(bad)).toThrow();
    }
  });

  it("a paid skin with the new fields passes every hard check", () => {
    const s = foundation();
    s.tokens.elements = {
      "ff-forumtitle@0.0": { borders: { left: { width: 3, style: "dashed", color: "accent" } }, corners: { tl: 24, tr: 0 }, shadows: [{ angle: 135, distance: 8, blur: 12, spread: 0, color: "text", strength: 0.3 }] },
    };
    const r = renderJcinkSkin(s);
    expect(r.issues.filter((i) => i.severity === "hard")).toEqual([]);
    expect(r.skin.stylesheet).toContain("border-left: 3px dashed");
  });

  it("never lets a style hide, fade, blur, tilt or cut what holds the ad or copyright", () => {
    const w = '<div data-mw-el="w@0"><img src="x.png"><div data-mw-el="w@0.1"><% BOARD HEADER %></div><p data-mw-el="w@0.2">Hi</p></div><footer data-mw-el="w@1"><!-- <% BOARD HEADER %> --><% COPYRIGHT %></footer><nav data-mw-el="w@2"></nav>';
    expect([...guardedElements(w)].sort()).toEqual(["w@0", "w@0.1", "w@1"]);
    const issues = checkElementGuard(w, { "w@0.1": { hide: true }, "w@1": { opacity: 0.5, effects: { rotate: 3 } }, "w@0": { box: { h: { px: 40 } } }, "w@2": { hide: true }, "w@0.2": { hide: true } });
    expect(issues.map((i) => i.message)).toEqual([
      "w@0 holds Jcink's ad or copyright, so it can't be given a fixed height",
      "w@0.1 holds Jcink's ad or copyright, so it can't be hidden",
      "w@1 holds Jcink's ad or copyright, so it can't be faded, tilted",
    ]);
    expect(issues.every((i) => i.severity === "hard")).toBe(true);
    // Colors, borders and room stay free.
    expect(checkElementGuard(w, { "w@1": { fill: { color: "surface" }, padding: { all: 8 } } as never })).toEqual([]);
  });
});

describe("shape pieces turn all the way round (Tracey, 2026-12-10)", () => {
  it("lets a shape piece turn 120 degrees and keeps other elements to a tilt", () => {
    const s = foundation();
    s.tokens.elements = { "sh-rect@0": { effects: { rotate: 120 } } };
    expect(() => parseThemeSpec(s)).not.toThrow();
    s.tokens.elements = { "a@0": { effects: { rotate: 120 } } };
    expect(() => parseThemeSpec(s)).toThrow();
  });
});
