// Every element, styled and moved (CLAUDE.md section 13, "Every element").
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { JSDOM, VirtualConsole } from "jsdom";
import { applyOrders, keepMarks, markElements, walkElements } from "../render/elements";
import { renderJcinkSkin } from "../render/jcink";
import { tokensToCss } from "../render/tokens";
import { assemblePage } from "../mock/assemble";
import { buildPack, PREVIEW_PAGES, SAMPLE_FIELDS, type PreviewPage } from "../preview/pack";
import { composePreview } from "../preview/compose";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";
import { checkContrast, elementReading } from "../checks/tokens";

const foundation = () => JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")) as ThemeSpec;

describe("element addresses", () => {
  it("numbers every element by its place, through macros and conditions", () => {
    const html = `<div class="a group-<!-- |g_id| -->"><span>{{field:x}}</span>{{#if field:y}}<b>y</b>{{/if}}<img src="<!-- |avatar_url| -->"><em>z</em></div>`;
    const marked = markElements(html, "blk");
    expect(marked).toBe(
      `<div class="a group-<!-- |g_id| -->" data-mw-el="blk@0"><span data-mw-el="blk@0.0">{{field:x}}</span>{{#if field:y}}<b data-mw-el="blk@0.1">y</b>{{/if}}<img src="<!-- |avatar_url| -->" data-mw-el="blk@0.2"><em data-mw-el="blk@0.3">z</em></div>`,
    );
    expect(keepMarks(marked, new Set())).toBe(html);
    expect(keepMarks(marked, new Set(["blk@0.3"]))).toContain(`<em data-mw-el="blk@0.3">`);
  });

  it("never marks Jcink's required pieces, scripts, SVG insides or our markers", () => {
    const html = `<a name='entry<!-- |pid| -->'></a><div id="pid_<!-- |pid| -->"><div class='postcolor'>x</div></div><script>var a="<b>";</script><svg><path d="M0"/></svg><mw-f k="a"></mw-f><br>`;
    const seen: string[] = [];
    walkElements(html, "p", (e) => seen.push(`${e.tag} ${e.address}`));
    expect(seen).toEqual(["svg p@3"]);
  });

  it("leaves a stylesheet's selectors alone when dropping marks", () => {
    const html = `<style>[data-mw-el="a@0"] { color: red }</style><p data-mw-el="a@0">x</p>`;
    expect(keepMarks(html, new Set())).toBe(`<style>[data-mw-el="a@0"] { color: red }</style><p>x</p>`);
  });

  it("marks every library file and gives it back exactly when the marks are dropped", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const f of fs.readdirSync(dir)) {
        const p = path.join(dir, f);
        if (fs.statSync(p).isDirectory()) walk(p);
        else if (f.endsWith(".html")) files.push(p);
      }
    };
    walk("library/parts");
    walk("library/blocks");
    for (const f of files) {
      const html = fs.readFileSync(f, "utf8");
      const marked = markElements(html, "x");
      expect(keepMarks(marked, new Set()), f).toBe(html);
      // Every address is unique within its file.
      const all = [...marked.matchAll(/data-mw-el="([^"]+)"/g)].map((m) => m[1]);
      expect(new Set(all).size, f).toBe(all.length);
    }
  });

  it("puts children in the buyer's order, with text between them kept in place", () => {
    const html = `<ul data-mw-el="l@0"> <li data-mw-el="l@0.0">a</li>, <li data-mw-el="l@0.1">b<i data-mw-el="l@0.1.0">!</i></li>, <li data-mw-el="l@0.2">c</li> </ul>`;
    expect(applyOrders(html, { "l@0": [2, 0] })).toBe(`<ul data-mw-el="l@0"> <li data-mw-el="l@0.2">c</li>, <li data-mw-el="l@0.0">a</li>, <li data-mw-el="l@0.1">b<i data-mw-el="l@0.1.0">!</i></li> </ul>`);
    // Two copies of the parent (every post) both change.
    expect(applyOrders(html + html, { "l@0": [1] }).match(/l@0\.1">b/g)!.length).toBe(2);
  });
});

describe("element styles and moves", () => {
  const styled = (): ThemeSpec => {
    const s = foundation();
    s.tokens.elements = {
      "ff-forumtitle@0.0": { size: 30, color: "accent", case: "upper", border: { width: 2, style: "dashed", color: { light: "#112233", dark: "#ddeeff" }, sides: "bottom" } },
      "index.foundation/cat_head@0.0": { background: { light: "#ffeedd", dark: "#221100" }, padY: 6 },
    };
    s.moves = { "ff-forumtitle@0.0": { nudge: [10, -4] } };
    return s;
  };

  it("writes CSS only for what the buyer set, per theme", () => {
    const css = tokensToCss(parseThemeSpec(styled()));
    expect(css).toContain('[data-mw-el="ff-forumtitle@0.0"] {\n  font-size: 30px !important;');
    expect(css).toContain("color: var(--color-primary) !important;");
    expect(css).toContain("border-bottom: 2px dashed #112233 !important;");
    expect(css).toContain(':root[data-theme="dark"] [data-mw-el="ff-forumtitle@0.0"] {\n  color: var(--color-primary) !important;\n  border-bottom: 2px dashed #ddeeff !important;');
    expect(css).toMatch(/@media \(min-width: 601px\)[^}]*\[data-mw-el="ff-forumtitle@0\.0"\] \{\n    translate: 10px -4px !important;/);
    expect(tokensToCss(parseThemeSpec(foundation()))).not.toContain("data-mw-el");
  });

  it("keeps the marks it needs in the paid skin and passes every check", () => {
    const r = renderJcinkSkin(styled());
    const all = [...Object.values(Object.fromEntries(r.skin.templates)), r.skin.wrapper].join("\n");
    expect(all).toContain('data-mw-el="ff-forumtitle@0.0"');
    expect(all).toContain('data-mw-el="index.foundation/cat_head@0.0"');
    expect([...all.matchAll(/data-mw-el="([^"]+)"/g)].map((m) => m[1]).every((a) => a === "ff-forumtitle@0.0" || a === "index.foundation/cat_head@0.0")).toBe(true);
    expect(r.issues.filter((i) => i.severity !== "soft" && i.severity !== "advice")).toEqual([]);
  });

  it("gives a picture box its shape, width and focus, and trims the picture inside to fit", () => {
    const s = foundation();
    s.tokens.elements = { "ff-forumtitle@0.0": { ratio: "circle", width: 120, focus: "top" } };
    const css = tokensToCss(parseThemeSpec(s));
    expect(css).toContain("width: 120px !important;\n  max-width: 100% !important;\n  aspect-ratio: 1 / 1 !important;");
    expect(css).toContain("border-radius: 50% !important;");
    expect(css).toContain("border-radius: inherit !important;");
    expect(css).toContain('[data-mw-el="ff-forumtitle@0.0"] img {\n  width: 100% !important;\n  height: 100% !important;');
    expect(css).toContain("object-position: top !important;");
    expect(() => parseThemeSpec({ ...s, tokens: { ...s.tokens, elements: { "a@0": { width: 5 } } } })).toThrow();
  });

  it("offers gradient letters, an outline and a text shadow, off until set", () => {
    const s = foundation();
    const g = { from: "#aa3366", to: "#eeddcc", angle: 90, shape: "linear" as const };
    s.tokens.elements = {
      "a@0": { textGradient: g, textShadow: "glow" },
      "b@0": { textGradient: g, background: { light: "#fff8f0", dark: "#101010" } },
      "c@0": { stroke: { width: 1.5, color: "accent" }, textShadow: "offset" },
    };
    const css = tokensToCss(parseThemeSpec(s));
    expect(css).toContain("-webkit-background-clip: text, padding-box !important;");
    expect(css).toContain("-webkit-text-fill-color: transparent !important;");
    // A text shadow would paint over gradient letters, so they take a drop shadow.
    expect(css).toMatch(/\[data-mw-el="a@0"\] \{[^}]*filter: drop-shadow/);
    // A box fill sits under the gradient letters as a second layer.
    expect(css).toContain("background-clip: text, padding-box !important;");
    expect(css).toContain("background-color: #fff8f0 !important;");
    expect(css).toContain("-webkit-text-stroke: 3px var(--color-primary) !important;");
    expect(css).toContain("text-shadow: 2px 2px 0 var(--color-primary) !important;");
    expect(tokensToCss(parseThemeSpec(foundation()))).not.toContain("background-clip: text");
    expect(() => parseThemeSpec({ ...s, tokens: { ...s.tokens, elements: { "a@0": { stroke: { width: 9, color: "text" } } } } })).toThrow();
    // Gradient letters: the hardest gradient color counts for readability.
    const r = elementReading(parseThemeSpec(s), "b@0", "light")!;
    expect(r.letters).toBe(true);
    expect(r.fg).toBe("#eeddcc");
  });

  it("shapes a box's edge and lays a texture over its fill, off until set", () => {
    const s = foundation();
    s.tokens.elements = {
      "a@0": { edge: { shape: "wave", side: "bottom", size: 12 }, background: "surface" },
      "b@0": { edge: { shape: "zigzag", side: "both", size: 8 }, padY: 4 },
      "c@0": { texture: { kind: "grid", strength: 0.2 }, gradient: { from: "#112233", to: "#445566", angle: 90, shape: "linear" } },
      "d@0": { texture: { kind: "grain", strength: 0.1 } },
    };
    const css = tokensToCss(parseThemeSpec(s));
    const block = (a: string) => css.slice(css.indexOf(`[data-mw-el="${a}"] {`)).split("}\n")[0]!;
    expect(block("a@0")).toContain("mask: url(\"data:image/svg+xml,%3Csvg");
    expect(block("a@0")).toContain("bottom center / 24px 12px repeat-x");
    expect(block("a@0")).toContain("padding-bottom: 18px !important;");
    expect(block("a@0")).not.toContain("padding-top");
    expect(block("b@0")).toContain("top center / 16px 8px repeat-x");
    expect(block("b@0")).toContain("calc(100% - 14px)");
    expect(block("b@0")).toContain("padding-top: 12px !important;");
    // The texture lies over the box's own gradient, sized per layer.
    expect(block("c@0")).toMatch(/background-image: linear-gradient\(color-mix\(in srgb, var\(--color-text\) 20%, transparent\) 1px, transparent 1px\), linear-gradient\(90deg, [^;]+, linear-gradient\(90deg, #112233/);
    expect(block("c@0")).toContain("background-size: 16px 16px, 16px 16px, auto !important;");
    // Grain flips to light specks in the dark theme.
    expect(css).toMatch(/:root\[data-theme="dark"\] \[data-mw-el="d@0"\] \{[^}]*0 0 0 0 1 0 0 0 0 1/);
    expect(tokensToCss(parseThemeSpec(foundation()))).not.toMatch(/mask:|feTurbulence/);
    const bad = (e: unknown) => () => parseThemeSpec({ ...s, tokens: { ...s.tokens, elements: { "a@0": e } } });
    expect(bad({ edge: { shape: "wave", side: "bottom", size: 100 } })).toThrow();
    expect(bad({ texture: { kind: "plaid", strength: 0.1 } })).toThrow();
  });

  it("refuses bad values", () => {
    const bad = (e: unknown) => () => parseThemeSpec({ ...foundation(), tokens: { ...foundation().tokens, elements: e } });
    expect(bad({ "x@0": { size: 8 } })).toThrow();
    expect(bad({ "x@0": { font: "Lora'; }" } })).toThrow();
    expect(bad({ "not an address": { size: 14 } })).toThrow();
    expect(bad({ "x@0": { color: "red" } })).toThrow();
  });

  it("looks the same in the preview as in the paid skin", () => {
    const quiet = new VirtualConsole();
    const normal = (html: string) => {
      const w = new JSDOM(html, { virtualConsole: quiet }).window;
      const out = w.document.documentElement.outerHTML;
      w.close();
      return out;
    };
    const pack = buildPack();
    const spec = styled();
    // Move the forum row's details (Foundation's forum row: top, main, meta) around too.
    spec.moves!["index.foundation/forum_row@0"] = { order: [1, 0] };
    const mapped = { ...spec, fields: Object.fromEntries(Object.keys(spec.fields ?? {}).map((r) => [r, SAMPLE_FIELDS[r] ?? 99])) } as ThemeSpec;
    const skin = renderJcinkSkin(mapped).skin;
    for (const page of ["index", "topic"] as PreviewPage[]) {
      const capture = fs.readFileSync(`reference/captures/${PREVIEW_PAGES[page].capture}`, "utf8");
      const paid = normal(assemblePage(capture, skin, { theme: "light" }));
      const preview = normal(composePreview(parseThemeSpec(mapped), { base: pack.base, page: pack.pages[page], parts: pack.parts }, page, { theme: "light" }).html);
      expect(preview, page).toBe(paid);
    }
  }, 60000);

  it("warns when an element's own text and fill are hard to read, as advice", () => {
    const s = foundation();
    s.tokens.elements = {
      // Dark fill under the skin's usual (dark) text in light, a clear pair in dark.
      "a@0": { background: { light: "#222222", dark: "#000000" } },
      // A gradient: every color in it counts.
      "b@0": { color: { light: "#ffffff", dark: "#ffffff" }, gradient: { from: "#000000", to: "#ffffff", angle: 90, shape: "linear" } },
      // Text color alone: what sits behind it is unknown without the preview.
      "c@0": { color: { light: "#eeeeee", dark: "#eeeeee" } },
      "d@0": { hide: true, background: "text" },
    };
    const spec = parseThemeSpec(s);
    const issues = checkContrast(spec).filter((i) => i.message.includes("element"));
    expect(issues.map((i) => i.message.split(" text")[0])).toEqual(["light theme: element a@0", "light theme: element b@0", "dark theme: element b@0"]);
    expect(issues.every((i) => i.severity === "advice")).toBe(true);
    expect(elementReading(spec, "c@0", "light")).toBeNull();
    // With what the preview measured behind it, the text color alone gets a reading.
    expect(elementReading(spec, "c@0", "light", { behind: "#ffffff" })!.ratio).toBeLessThan(1.2);
    expect(elementReading(spec, "a@0", "dark")!.ratio).toBeGreaterThan(4.5);
  });
});
