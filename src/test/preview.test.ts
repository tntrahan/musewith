// The preview's promise: what the buyer previews is exactly what they get.
// For every example spec and every preview page, the browser-built preview must match the
// paid skin installed on the mock board (src/mock/assemble.ts), element for element.

import type { SlotEntry } from "../spec/sections";
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { pickWith } from "./fixtures";
import { JSDOM, VirtualConsole } from "jsdom";
import { renderJcinkSkin } from "../render/jcink";
import { assemblePage } from "../mock/assemble";
import { buildPack, PREVIEW_PAGES, SAMPLE_FIELDS, type PreviewPage } from "../preview/pack";
import { composePreview } from "../preview/compose";
import { compactStyles, scrambleClasses } from "../preview/scramble";
import { protect } from "../preview/frame-script";
import { buildFrame } from "../../scripts/frame-bundle";
import type { FrameBoot } from "../editor/protocol";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";

const quiet = new VirtualConsole();
// Parsing both sides the same way makes harmless differences in how HTML was written
// (quotes, spacing inside tags) disappear. What is left is a real difference.
// Each window is closed once read, or the suite runs out of memory in CI.
// The pack marks where the viewer's own picture prints (<!--mw:me-->). The page swaps it for a
// sample picture for members and drops it for guests, so the comparison drops it too.
const normal = (html: string) => {
  html = html.replaceAll("<!--mw:me-->", "");
  const w = new JSDOM(html, { virtualConsole: quiet }).window;
  const out = w.document.documentElement.outerHTML;
  w.close();
  return out;
};

const pack = buildPack();
const specs = fs.readdirSync("library/specs").filter((f) => f.endsWith(".json"));

describe("live preview matches the paid skin", () => {
  it("holds no Jcink macros or template tags", () => {
    const text = JSON.stringify(pack);
    expect(text.match(/<!--\s*\|\w+\|\s*-->|&lt;!--\s*\|\w+\||<%[^%]*%>/g) ?? []).toEqual([]);
  });

  for (const file of specs) {
    it(file, () => {
      const spec = JSON.parse(fs.readFileSync(`library/specs/${file}`, "utf8")) as ThemeSpec;
      // The preview shows sample field values from the test board, so map fields the way the
      // test board numbers them. Then the paid skin on the mock board shows the same values.
      const mapped = { ...spec, fields: Object.fromEntries(Object.keys(spec.fields ?? {}).map((r) => [r, SAMPLE_FIELDS[r] ?? 99])) } as ThemeSpec;
      const skin = renderJcinkSkin(mapped).skin;
      for (const page of Object.keys(PREVIEW_PAGES) as PreviewPage[]) {
        const capture = fs.readFileSync(`reference/captures/${PREVIEW_PAGES[page].capture}`, "utf8");
        for (const theme of ["light", "dark"] as const) {
          const paid = normal(assemblePage(capture, skin, { theme }));
          const preview = normal(composePreview(parseThemeSpec(mapped), { base: pack.base, page: pack.pages[page], parts: pack.parts, blocks: pack.blocks }, page, { theme }).html);
          expect(preview, `${file} ${page} ${theme}`).toBe(paid);
        }
      }
    });
  }

  // Canvases (docs/editor-plan-canvas.md): the Arched window with its panel, and the Hero with
  // its name panel block, every piece at its own frame.
  const CANVASES: Record<string, { file: string; pieces: unknown[] }> = {
    arch: {
      file: "header-arch.json",
      pieces: [
        { id: "plate", entry: "plate", frame: { x: 14, y: 2, w: 20, h: 22 } },
        { id: "image", entry: "image", frame: { x: 2, y: 2, w: 8, h: 26 }, ratio: 0.8 },
        { id: "boardname", entry: "boardname", frame: { x: 16, y: 4, w: 16, h: 6 } },
        { id: "tagline", entry: "tagline", frame: { x: 16, y: 11, w: 16, h: 3 } },
        { id: "search", entry: "search", frame: { x: 36, y: 20, w: 10, h: 5 }, layer: 2 },
        { id: "toggle", entry: "toggle", frame: { x: 44, y: 2, w: 3, h: 4 }, phone: { hide: true } },
      ],
    },
    hero: {
      file: "hero-topbar.json",
      pieces: [
        { id: "namepanel", entry: "namepanel", frame: { x: 12, y: 4, w: 24, h: 24 } },
        { id: "boardname", entry: "boardname", frame: { x: 14, y: 6, w: 20, h: 6 } },
        { id: "tagline", entry: "tagline", frame: { x: 14, y: 14, w: 20, h: 3 } },
        { id: "c1", entry: { kind: "text", text: "Open for applications" }, frame: { x: 2, y: 30, w: 12, h: 3 } },
      ],
    },
  };
  for (const [name, c] of Object.entries(CANVASES)) {
    it(`a ${name} canvas matches too`, () => {
      const spec = JSON.parse(fs.readFileSync(`library/specs/${c.file}`, "utf8")) as ThemeSpec;
      spec.layout = { ...(spec.layout ?? { boxes: {} }), canvases: { [`${spec.parts.header.part}/main`]: { pieces: c.pieces } } } as ThemeSpec["layout"];
      const parsed = parseThemeSpec(spec);
      const out = renderJcinkSkin(parsed);
      expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
      expect(out.skin.wrapper).toContain('class="mw-canvas"');
      const capture = fs.readFileSync(`reference/captures/${PREVIEW_PAGES.index.capture}`, "utf8");
      for (const theme of ["light", "dark"] as const) {
        const paid = normal(assemblePage(capture, out.skin, { theme }));
        const preview = normal(composePreview(parsed, { base: pack.base, page: pack.pages.index, parts: pack.parts, blocks: pack.blocks }, "index", { theme }).html);
        expect(preview, `${name} ${theme}`).toBe(paid);
      }
    });
  }

  it("moved and copied pieces match too (F4)", async () => {
    const { applyEdit } = await import("../editor/edits");
    const { loadLibraryIndex } = await import("../editor/library-index-node");
    const { migrate } = await import("../spec/migrate");
    const lib = loadLibraryIndex();
    let spec = migrate(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")), lib).spec as ThemeSpec;
    spec = { ...spec, parts: { ...spec.parts, postRow: { part: "postRow.side", modifiers: {} } } };
    const at = (section: string, slot: string) => ({ kind: "insert" as const, slot: { section: section as "header", slot }, index: 0 });
    const edits = [
      { t: "add", entry: "login", block: "fub-login", target: at("header", "branding") },
      { t: "add", entry: "login", block: "fub-login", target: at("header", "left") },
      { t: "copy", piece: { section: "header", slot: "branding", id: "search" } },
      { t: "drop", piece: { section: "postRow", slot: "details", id: "fields" }, target: at("postRow", "head") },
      { t: "add", entry: "divider", block: "fc-divider", target: { kind: "cell", slot: { section: "index", slot: "row" }, cell: { c: 1, w: 2, r: 1, h: 1 } } },
    ];
    for (const e of edits) {
      const r = applyEdit(spec, e as never, lib);
      if (!r.ok) throw new Error(`${e.t}: ${r.reason}`);
      spec = r.spec;
    }
    const mapped = { ...spec, fields: Object.fromEntries(Object.keys(spec.fields ?? {}).map((r) => [r, SAMPLE_FIELDS[r] ?? 99])) } as ThemeSpec;
    const skin = renderJcinkSkin(mapped).skin;
    for (const page of ["index", "topic"] as const) {
      const capture = fs.readFileSync(`reference/captures/${PREVIEW_PAGES[page].capture}`, "utf8");
      const paid = normal(assemblePage(capture, skin, { theme: "light" }));
      const preview = normal(composePreview(parseThemeSpec(mapped), { base: pack.base, page: pack.pages[page], parts: pack.parts, blocks: pack.blocks }, page, { theme: "light" }).html);
      expect(preview, page).toBe(paid);
      const inspect = composePreview(parseThemeSpec(mapped), { base: pack.base, page: pack.pages[page], parts: pack.parts, blocks: pack.blocks }, page, { inspect: true }).html;
      expect(inspect).toContain('data-mw-el="fh-search~2@');
      expect(inspect).toContain('data-mw-el="fub-login~3@');
    }
  });

  it("moved elements match too, nested and in an element box (F5)", async () => {
    const { loadLibraryIndex } = await import("../editor/library-index-node");
    const { migrate } = await import("../spec/migrate");
    const { defaultArrangement } = await import("../spec/arrangement");
    const lib = loadLibraryIndex();
    const spec = migrate(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")), lib).spec as ThemeSpec;
    const src = "postRow.foundation/post_row";
    const head = defaultArrangement(lib.parts["postRow.foundation"]!.slots.head!);
    const el = (a: string) => ({ id: `el:${src}@${a}`, entry: "el" });
    // The date leaves the right side of the post header for the head slot. The right side,
    // now without its date, moves into the footer ahead of the post actions.
    spec.layout = {
      boxes: {
        "slot:postRow.foundation/head": { pieces: [...head.pieces, el("0.1.1.0")] },
        [`el:${src}@0.3`]: { pieces: [el("0.1.1"), el("0.3.0")] },
      },
    };
    const skin = renderJcinkSkin(spec).skin;
    const capture = fs.readFileSync(`reference/captures/${PREVIEW_PAGES.topic.capture}`, "utf8");
    const paid = normal(assemblePage(capture, skin, { theme: "light" }));
    const preview = normal(composePreview(parseThemeSpec(spec), { base: pack.base, page: pack.pages.topic, parts: pack.parts, blocks: pack.blocks }, "topic", { theme: "light" }).html);
    expect(preview).toBe(paid);
    // The date sits in the left side of the header now, inside carry boxes for its old classes.
    const post = /<div class="foundation-post[\s\S]*?<footer class="post-footer"[\s\S]*?<\/footer>/.exec(paid)![0];
    const left = post.indexOf("post-header-left");
    const date = post.indexOf('class="post-date');
    const footer = post.indexOf("post-footer");
    expect(left).toBeGreaterThan(-1);
    expect(date).toBeGreaterThan(left);
    expect(date).toBeLessThan(post.indexOf("post-content"));
    // Its old side's classes ride along. The header itself is shared, so it needs no carry box.
    expect(post).toContain('<div class="post-header-right" style="display:contents"><div class="post-date">');
    expect(post).toContain('<div class="post-header" style="display:contents"><div class="post-header-right">');
    // The right side prints in the footer, before the actions, and no longer holds the date.
    const right = post.indexOf('style="display:contents"><div class="post-header-right">');
    expect(right).toBeGreaterThan(footer);
    expect(right).toBeLessThan(post.indexOf('class="post-actions'));
  });

  it("a post row element moved into the mini profile matches too (F5, S26)", async () => {
    const { loadLibraryIndex } = await import("../editor/library-index-node");
    const { migrate } = await import("../spec/migrate");
    const { defaultArrangement } = await import("../spec/arrangement");
    const lib = loadLibraryIndex();
    const spec = migrate(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")), lib).spec as ThemeSpec;
    const mini = defaultArrangement(lib.parts["postRow.foundation"]!.slots.mini!);
    // The post header's small picture (a block element, its avatar macro works in both) moves to
    // the top of the mini profile.
    spec.layout = { boxes: { "slot:postRow.foundation/mini": { pieces: [{ id: "el:foundation-head-avatar@0", entry: "el" }, ...mini.pieces] } } };
    const skin = renderJcinkSkin(spec);
    const miniTpl = /<item name='mini_profile'>([\s\S]*?)<\/item>/.exec(skin.xml)![1]!;
    // Every post row ancestor's classes ride along, since the mini profile is another template.
    expect(miniTpl).toContain('<div class="foundation-post mw-box-post" style="display:contents"><div class="post-header" style="display:contents"><div class="post-header-left" style="display:contents"><div class="post-user-avatar mw-av-small">');
    expect(/<item name='post_row'>([\s\S]*?)<\/item>/.exec(skin.xml)![1]).not.toContain("post-user-avatar");
    const capture = fs.readFileSync(`reference/captures/${PREVIEW_PAGES.topic.capture}`, "utf8");
    const paid = normal(assemblePage(capture, skin.skin, { theme: "light" }));
    const preview = normal(composePreview(parseThemeSpec(spec), { base: pack.base, page: pack.pages.topic, parts: pack.parts, blocks: pack.blocks }, "topic", { theme: "light" }).html);
    expect(preview).toBe(paid);
  });

  it("shows the buyer's buttons on both", () => {
    const spec = parseThemeSpec(JSON.parse(fs.readFileSync("library/specs/blocks-custom.json", "utf8")));
    const capture = fs.readFileSync(`reference/captures/${PREVIEW_PAGES.topic.capture}`, "utf8");
    const paid = assemblePage(capture, renderJcinkSkin(spec).skin);
    const preview = composePreview(spec, { base: pack.base, page: pack.pages.topic, parts: pack.parts, blocks: pack.blocks }, "topic").html;
    for (const html of [paid, preview]) {
      expect(html).toContain("data-mw-btn='reply'");
      expect(html).toContain("<span class='mw-btn-sr'>New Topic</span>");
      expect(html).toContain("data-mw-btn='quote'>Cite</span>");
    }
  });
});

// Scrambled class names must not change the look: every stylesheet rule must match the same
// elements before and after, and renaming back must give the page back exactly.
describe("scrambled class names keep the page the same", () => {
  const seeded = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const rules = (doc: Document) =>
    [...doc.querySelectorAll("style")].flatMap((s) =>
      (s.textContent ?? "")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .split("}")
        .map((r) => r.split("{")[0]!.trim())
        .filter((r) => r && !r.startsWith("@") && !/^(from|to|\d)/.test(r)),
    );
  const count = (doc: Document, selector: string) => {
    try {
      return doc.querySelectorAll(selector.replace(/::?(before|after|placeholder|marker|selection|-webkit-[\w-]+|-moz-[\w-]+)/g, "")).length;
    } catch {
      return -1;
    }
  };
  for (const file of ["foundation.json", "nav-rail.json", "post-dossier.json", "header-arch.json"]) {
    it(file, () => {
      const spec = parseThemeSpec(JSON.parse(fs.readFileSync(`library/specs/${file}`, "utf8")));
      for (const page of Object.keys(PREVIEW_PAGES) as PreviewPage[]) {
        const html = composePreview(spec, { base: pack.base, page: pack.pages[page], parts: pack.parts, blocks: pack.blocks }, page, { theme: "light" }).html;
        const { html: scrambled, map } = scrambleClasses(html, seeded(7));
        expect(Object.keys(map).length, `${file} ${page} renamed classes`).toBeGreaterThan(20);
        let back = scrambled;
        for (const [fresh, name] of Object.entries(map)) back = back.replace(new RegExp(`(?<![\\w-])${fresh}(?![\\w-])`, "g"), name);
        expect(back === html, `${file} ${page} renames back exactly`).toBe(true);
        const a = new JSDOM(html, { virtualConsole: quiet }).window.document;
        const b = new JSDOM(compactStyles(scrambled), { virtualConsole: quiet }).window.document;
        const ra = rules(a);
        const rb = rules(b);
        expect(rb.length).toBe(ra.length);
        for (let i = 0; i < ra.length; i++) expect(count(b, rb[i]!), `${file} ${page}: ${ra[i]}`).toBe(count(a, ra[i]!));
        a.defaultView?.close();
        b.defaultView?.close();
      }
      // Every page of a skin through JSDOM twice: slow on CI runners.
    }, 30000);
  }
});

// The fine-tune panel lets a buyer pick any part in any section, with any option. Every one
// must put a page together without errors on every preview page.
describe("every part and option works in the preview", () => {
  const foundation = parseThemeSpec(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")));
  for (const part of Object.values(pack.parts)) {
    it(part.manifest.id, () => {
      const choices: Record<string, string | boolean>[] = [{}];
      for (const [key, mod] of Object.entries(part.manifest.modifiers ?? {})) for (const v of mod.values) choices.push({ [key]: v });
      for (const modifiers of choices) {
        const spec = structuredClone(foundation);
        spec.parts[part.manifest.section] = { part: part.manifest.id, modifiers };
        for (const page of Object.keys(PREVIEW_PAGES) as PreviewPage[]) {
          const { html } = composePreview(spec, { base: pack.base, page: pack.pages[page], parts: pack.parts, blocks: pack.blocks }, page, { theme: "light" });
          expect(html, `${part.manifest.id} ${JSON.stringify(modifiers)} ${page}`).toContain("</html>");
        }
      }
      // Block editor: every piece a slot allows, in reverse order, still composes.
      if (part.manifest.slots) {
        const spec = structuredClone(foundation);
        // The buyer's own pieces go in too, once in the layout's style and once as a pill.
        const own = (k: string) => (k === "fact" ? { kind: "fact" as const, field: 15, label: "Eyes" } : k === "link" ? { kind: "link" as const, label: "Claims", href: "https://example.com" } : k === "text" ? { kind: "text" as const, text: "Our own words & more" } : k);
        const slots = Object.fromEntries(
          Object.entries(part.manifest.slots).map(([n, info]) => [n, [...Object.keys(info.blocks).reverse().map(own), ...Object.keys(info.blocks).filter((k) => k === "fact" || k === "link").map((k) => ({ ...(own(k) as object), style: "pill" }) as SlotEntry)]]),
        );
        const ids = (entries: SlotEntry[]) => {
          let n = 0;
          return { pieces: entries.map((entry) => ({ id: typeof entry === "string" ? entry : `c${++n}`, entry })) };
        };
        pickWith(spec, part.manifest.section, part.manifest.id, Object.fromEntries(Object.entries(slots).map(([n, e]) => [n, ids(e)])));
        for (const page of Object.keys(PREVIEW_PAGES) as PreviewPage[]) {
          const { html } = composePreview(spec, { base: pack.base, page: pack.pages[page], parts: pack.parts, blocks: pack.blocks }, page, { theme: "light" });
          expect(html).not.toMatch(/mw-slotset|<mw-b|<mw-cv|mw-fieldvals|\{\{custom:/);
        }
      }
    });
  }
});

// The frame runtime is bundled TypeScript (src/editor/frame/), baked into each page after its
// boot data. A slip in how it is put in the page breaks every link and the copy block with no
// visible error, so parse both scripts here.
describe("preview frame script", () => {
  it("is valid JavaScript with its boot data", async () => {
    const code = await buildFrame();
    const boot: FrameBoot = { gen: 3, mode: "edit", slots: {}, scope: {}, names: { search: "Search </script>" }, selected: null, scroll: null };
    const html = protect("<html><head></head><body></body></html>", boot, code);
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]!);
    expect(scripts.length).toBe(2);
    for (const c of scripts) expect(() => new Function(c)).not.toThrow();
    const w: { __MW?: FrameBoot } = {};
    new Function("window", scripts[0]!)(w);
    expect(w.__MW).toEqual(boot);
    expect(html).toContain(encodeURIComponent("MuseWith preview"));
    // The old string scripts and their messages are gone.
    for (const gone of ["mwPick", "mwMove", "mwPiece", "mwGrid", "mwAdd", "mwRemove", "mwScroll"]) expect(scripts[1]).not.toContain(gone);
  });
});
