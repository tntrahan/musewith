// Adding and taking out themes in the fine-tune panel (CLAUDE.md section 13, design space: themes).
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { deriveTheme } from "../color/derive";
import { contrastRatio, hexToLab, labToHex } from "../color/color";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";
import { renderJcinkSkin } from "../render/jcink";

const specs = fs.readdirSync("library/specs").filter((f) => f.endsWith(".json"));
const load = (f: string) => JSON.parse(fs.readFileSync(`library/specs/${f}`, "utf8")) as ThemeSpec;

describe("theme derivation", () => {
  it("turns Lab back into the same hex", () => {
    for (const hex of ["#000000", "#ffffff", "#6d4c3d", "#678aa1", "#c8a97e"]) expect(labToHex(hexToLab(hex))).toBe(hex);
  });

  for (const f of specs) {
    for (const [from, to] of [["light", "dark"], ["dark", "light"]] as const) {
      it(`${f}: a ${to} theme built from ${from} keeps text readable and stays on the ${to} side`, () => {
        const roles = load(f).tokens.themes[from];
        if (!roles) return;
        const out = deriveTheme(roles, to);
        for (const c of Object.values(out)) expect(c).toMatch(/^#[0-9a-f]{6}$/i);
        const backs = [out.background, out.surface, out.surfaceAlt, out.panel, out.card].filter((c): c is string => !!c);
        for (const bg of backs) {
          expect(contrastRatio(out.text, bg)).toBeGreaterThanOrEqual(7);
          expect(contrastRatio(out.textMuted, bg)).toBeGreaterThanOrEqual(4.5);
          expect(contrastRatio(out.link, bg)).toBeGreaterThanOrEqual(4.5);
        }
        expect(contrastRatio(out.onAccent, out.accent)).toBeGreaterThanOrEqual(4.5);
        const l = hexToLab(out.background).l;
        if (to === "dark") expect(l).toBeLessThan(20);
        else expect(l).toBeGreaterThan(88);
      });
    }
  }
});

describe("one-theme skins", () => {
  for (const keep of ["light", "dark"] as const) {
    it(`a ${keep}-only Foundation has no toggle and passes every hard check`, () => {
      const spec = load("foundation.json");
      const t = spec.tokens.themes;
      delete t[keep === "light" ? "dark" : "light"];
      t.defaultTheme = keep;
      const r = renderJcinkSkin(parseThemeSpec(spec));
      expect(r.xml).not.toContain('id="darkmode"');
      expect(r.issues.filter((i) => !i.severity || i.severity === "hard")).toEqual([]);
    });
  }
});
