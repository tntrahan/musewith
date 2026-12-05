import { describe, expect, it } from "vitest";
import { parseThemeSpec } from "../spec/schema";
import { compareSpecs, checkUniqueness, LAYOUT_WEIGHTS, TOKEN_WEIGHTS } from "../uniqueness/score";
import { contrastRatio, nudgeToward } from "../color/color";
import { checkCssBraces, checkHtmlComments } from "../checks/balance";
import { checkContrast, checkFontFloor, checkMaturePrefix } from "../checks/tokens";
import { sampleSpec } from "./fixtures";

describe("theme spec", () => {
  it("accepts a valid spec", () => {
    expect(() => parseThemeSpec(sampleSpec())).not.toThrow();
  });

  it("rejects a bad hex color", () => {
    const s = sampleSpec();
    s.tokens.themes.dark!.text = "white";
    expect(() => parseThemeSpec(s)).toThrow();
  });

  it("rejects a default theme that is not defined", () => {
    const s = sampleSpec();
    delete s.tokens.themes.light;
    s.tokens.themes.defaultTheme = "light";
    expect(() => parseThemeSpec(s)).toThrow();
  });
});

describe("uniqueness weights", () => {
  it("add up to 100%", () => {
    const layout = Object.values(LAYOUT_WEIGHTS).reduce((a, b) => a + b, 0);
    const tokens = Object.values(TOKEN_WEIGHTS).reduce((a, b) => a + b, 0);
    expect(layout).toBeCloseTo(0.4);
    expect(layout + tokens).toBeCloseTo(1);
  });
});

describe("uniqueness score", () => {
  it("scores identical skins as 0% different", () => {
    const r = compareSpecs(sampleSpec(), sampleSpec());
    expect(r.total).toBe(0);
    expect(r.passes).toBe(false);
  });

  it("passes the same layout with new colors, fonts and ornament (the CLAUDE.md example)", () => {
    const a = sampleSpec();
    const b = sampleSpec();
    b.tokens.themes.dark = {
      background: "#f0e6d8",
      surface: "#2a6f97",
      surfaceAlt: "#a4161a",
      text: "#003049",
      textMuted: "#6a994e",
      accent: "#3a86ff",
      onAccent: "#ffbe0b",
      link: "#8338ec",
      border: "#fb5607",
    };
    b.tokens.themes.light = {
      background: "#0b090a",
      surface: "#2b2d42",
      surfaceAlt: "#6a040f",
      text: "#ffd60a",
      textMuted: "#2ec4b6",
      accent: "#e71d36",
      onAccent: "#011627",
      link: "#00f5d4",
      border: "#9b5de5",
    };
    b.tokens.typography.headingFont = "Playfair Display";
    b.tokens.typography.bodyFont = "Lora";
    b.tokens.ornament.family = "botanical";
    const r = compareSpecs(a, b);
    expect(r.layout.postRow).toBe(0);
    expect(r.total).toBeGreaterThanOrEqual(0.4);
    expect(r.passes).toBe(true);
  });

  it("counts ornament spots in the ornament difference", async () => {
    const { ornamentDifference } = await import("../uniqueness/score");
    const base = { family: "deco", amount: 0.9, seed: 1 };
    expect(ornamentDifference(base, { ...base })).toBe(0);
    const fewer = {
      ...base,
      places: { header: true, headings: true, posts: true, marks: true, corners: ["posts" as const] },
    };
    // Heavy preset has 10 spots. Five corners dropped: 5 of 10 differ.
    expect(ornamentDifference(base, fewer)).toBeCloseTo(0.5);
  });

  it("fails a skin that only swaps the header and post row", () => {
    const a = sampleSpec();
    const b = sampleSpec();
    b.parts.header.part = "header.hero";
    b.parts.postRow.part = "postRow.portrait-top";
    const r = compareSpecs(a, b);
    expect(r.total).toBeCloseTo(0.16);
    expect(r.passes).toBe(false);
  });

  it("finds the closest existing skin", () => {
    const candidate = sampleSpec();
    const far = sampleSpec();
    far.parts.header.part = "header.hero";
    const result = checkUniqueness(candidate, [
      { id: "far", spec: far },
      { id: "same", spec: sampleSpec() },
    ]);
    expect(result.passes).toBe(false);
    expect(result.closest?.id).toBe("same");
  });

  it("passes when there are no existing skins", () => {
    expect(checkUniqueness(sampleSpec(), []).passes).toBe(true);
  });
});

describe("contrast", () => {
  it("matches known WCAG values", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
    expect(contrastRatio("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  });

  it("passes the sample spec in both themes", () => {
    expect(checkContrast(sampleSpec())).toEqual([]);
  });

  it("flags low-contrast text and group colors", () => {
    const s = sampleSpec();
    s.tokens.themes.dark!.textMuted = "#3a3a3a";
    s.tokens.groupColors["4"] = "#222222";
    const issues = checkContrast(s);
    expect(issues.some((i) => i.message.includes("textMuted"))).toBe(true);
    expect(issues.some((i) => i.message.includes("group 4"))).toBe(true);
    // A recommendation for the buyer, never a hard fail (Tracey, 2026-12-04).
    expect(issues.every((i) => i.severity === "advice")).toBe(true);
  });

  it("offers fixes in both directions that keep the hue", () => {
    const dark = nudgeToward("#888888", ["#ffffff"], "#000000");
    expect(dark && contrastRatio(dark, "#ffffff")).toBeGreaterThanOrEqual(4.5);
    expect(nudgeToward("#888888", ["#ffffff"], "#ffffff")).toBeNull();
    const clear = nudgeToward("#888888", ["#ffffff"], "#000000", 7);
    expect(clear && contrastRatio(clear, "#ffffff")).toBeGreaterThanOrEqual(7);
  });
});

describe("font floor", () => {
  it("passes when the smallest step is at least 12px", () => {
    expect(checkFontFloor(sampleSpec())).toEqual([]);
  });

  it("fails when the smallest step drops under 12px", () => {
    const s = sampleSpec();
    s.tokens.typography.baseSizePx = 13;
    s.tokens.typography.scaleRatio = 1.25;
    expect(checkFontFloor(s)).toHaveLength(1);
  });
});

describe("mature prefix", () => {
  it("soft-flags a Mature prefix on a free board", () => {
    const s = sampleSpec();
    s.tokens.prefixes.push({ label: "Mature", color: "#e3c766" });
    const issues = checkMaturePrefix(s);
    expect(issues).toHaveLength(1);
    expect(issues[0]!.severity).toBe("soft");
  });

  it("allows it on a Premium board", () => {
    const s = sampleSpec();
    s.boardPremium = true;
    s.tokens.prefixes.push({ label: "Mature", color: "#e3c766" });
    expect(checkMaturePrefix(s)).toEqual([]);
  });
});

describe("balance checks", () => {
  it("passes balanced CSS with braces in comments and strings", () => {
    const css = `/* { */ .a { content: "}"; } @media (max-width: 600px) { .b { color: red; } }`;
    expect(checkCssBraces(css)).toEqual([]);
  });

  it("finds unclosed and extra braces with line numbers", () => {
    expect(checkCssBraces(".a {\n color: red;\n")[0]).toMatchObject({ line: 1 });
    expect(checkCssBraces(".a { }\n}")[0]).toMatchObject({ message: "Extra closing brace", line: 2 });
  });

  it("passes Jcink macro comments", () => {
    expect(checkHtmlComments("<div><!-- |name| --> <!-- |field_1| --></div>")).toEqual([]);
  });

  it("accepts Jcink's required quick-edit block, which nests a macro in a comment", () => {
    const quickEdit = `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`;
    expect(checkHtmlComments(quickEdit)).toEqual([]);
  });

  it("finds nested and unclosed comments", () => {
    expect(checkHtmlComments("<!-- a <!-- b --> -->")[0]!.message).toContain("inside another");
    expect(checkHtmlComments("<div><!-- open")[0]!.message).toBe("Comment never closed");
  });
});

describe("template placeholders", async () => {
  const { fillTemplate } = await import("../render/template");
  it("handles nested and either-or blocks", () => {
    const s = sampleSpec();
    s.fields = { age: 4 };
    const t = "{{#if field:age|field:pronouns}}<box>{{#if field:pronouns}}P{{/if}}{{#if field:age}}A{{field:age}}{{/if}}</box>{{/if}}";
    // A kept field block's first element is marked as a group, and the value is wrapped, so
    // the base script can hide the block when the member left the field blank.
    expect(fillTemplate(t, s)).toBe('<box data-mw-empty-group>A<span class="mw-fv" data-mw-empty><!-- |field_4| --></span></box>');
    s.fields = {};
    expect(fillTemplate(t, s)).toBe("");
  });
});
