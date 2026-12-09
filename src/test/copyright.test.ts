import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";
import { renderJcinkSkin } from "../render/jcink";
import { tokensToCss } from "../render/tokens";
import { checkCopyrightColors, checkCopyrightCss, checkCopyrightElements } from "../checks/copyright";

const spec = (): ThemeSpec => parseThemeSpec(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")));
const plain = (): ThemeSpec => {
  const s = spec();
  s.images.background = undefined;
  s.tokens.backdrop = { kind: "plain" } as ThemeSpec["tokens"]["backdrop"];
  return s;
};

describe("Jcink's copyright notice stays readable", () => {
  it("passes every library skin with no hard issue", () => {
    for (const f of fs.readdirSync("library/specs").filter((x) => x.endsWith(".json"))) {
      const r = renderJcinkSkin(JSON.parse(fs.readFileSync(`library/specs/${f}`, "utf8")));
      expect(r.issues.filter((i) => i.check === "copyright" && i.severity === "hard"), f).toEqual([]);
    }
  });

  it("fails links that vanish into the page panel, in that theme", () => {
    const s = plain();
    s.tokens.themes.light!.link = s.tokens.themes.light!.panel ?? s.tokens.themes.light!.surface;
    const issues = checkCopyrightColors(s);
    expect(issues.length).toBe(1);
    expect(issues[0]!.severity).toBe("hard");
    expect(issues[0]!.message).toMatch(/^light theme: Jcink's copyright links on the page panel/);
  });

  it("checks each extra theme under its own name", () => {
    const s = plain();
    s.tokens.themes.extra = [{ name: "Fog", base: "light", colors: { ...s.tokens.themes.light!, text: "#EEEEEE" } }];
    expect(checkCopyrightColors(s).map((i) => i.message)).toEqual([expect.stringMatching(/^Fog theme: Jcink's copyright words/)]);
  });

  it("checks every color of a gradient", () => {
    const s = plain();
    s.tokens.panelOpacity.light.panel = 0;
    s.tokens.backdrop = { kind: "gradient", gradient: { light: { from: "#FFFFFF", to: "#111111", angle: 180 } } } as unknown as ThemeSpec["tokens"]["backdrop"];
    const msgs = checkCopyrightColors(s).map((i) => i.message);
    expect(msgs.some((m) => m.includes("over the gradient's end"))).toBe(true);
    expect(msgs.some((m) => m.includes("over the gradient's start"))).toBe(false);
  });

  it("only flags a photo for a person to check, never blocks", () => {
    const s = spec();
    s.tokens.panelOpacity.light.panel = 0.2;
    const issues = checkCopyrightColors(s);
    expect(issues.length).toBeGreaterThan(0);
    expect(issues.every((i) => i.severity === "soft" && i.message.endsWith("Check it over the real photo"))).toBe(true);
  });

  it("refuses rules that hide, fade, move or shrink it", () => {
    const bad = [".copyright { display: none }", "div.copyright{opacity:.5}", ".row4 .copyright { font-size: 7px }", ".copyright { position: absolute; left: -999px }", ".copyright { color: transparent }"];
    for (const css of bad) expect(checkCopyrightCss(css).length, css).toBe(1);
    expect(checkCopyrightCss(".copyright { font-size: 12px; line-height: 1.4; display: block }")).toEqual([]);
    expect(checkCopyrightCss("/* .copyright { display: none } */ .copyrights-page { display: none }")).toEqual([]);
  });

  it("checks a styled element that holds it, not one that holds only the ad", () => {
    const s = plain();
    const w = '<div data-mw-el="w@0"><% BOARD HEADER %></div><footer data-mw-el="w@1"><% COPYRIGHT %></footer>';
    const dark = { fill: { color: { light: "#222222", dark: "#222222" } } };
    s.tokens.elements = { "w@0": dark, "w@1": dark } as unknown as ThemeSpec["tokens"]["elements"];
    const msgs = checkCopyrightElements(s, w).map((i) => i.message);
    expect(msgs.length).toBeGreaterThan(0);
    expect(msgs.every((m) => m.includes("w@1 holds Jcink's copyright"))).toBe(true);
    s.tokens.elements = { "w@1": { fill: { color: { light: "#FFFFFF", dark: "#FFFFFF" } }, color: { light: "#111111", dark: "#111111" } } } as unknown as ThemeSpec["tokens"]["elements"];
    expect(checkCopyrightElements(s, w)).toEqual([]);
  });

  it("keeps Jcink's size unless the buyer picks Larger or Largest", () => {
    const s = spec();
    expect(tokensToCss(s)).not.toMatch(/\.copyright\s*\{/);
    s.tokens.typography.copyrightSize = "jcink";
    expect(tokensToCss(s)).not.toMatch(/\.copyright\s*\{/);
    for (const [size, px] of [["larger", 12], ["largest", 14]] as const) {
      s.tokens.typography.copyrightSize = size;
      const css = tokensToCss(s);
      expect(css).toContain(`.copyright {\n  font-size: ${px}px;`);
      expect(checkCopyrightCss(css)).toEqual([]);
      const r = renderJcinkSkin(s);
      expect(r.issues.filter((i) => i.check === "copyright" && i.severity === "hard")).toEqual([]);
    }
  });
});
