// The preview's promise: what the buyer previews is exactly what they get.
// For every example spec and every preview page, the browser-built preview must match the
// paid skin installed on the mock board (src/mock/assemble.ts), element for element.

import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { JSDOM, VirtualConsole } from "jsdom";
import { renderJcinkSkin } from "../render/jcink";
import { assemblePage } from "../mock/assemble";
import { buildPack, PREVIEW_PAGES, SAMPLE_FIELDS, type PreviewPage } from "../preview/pack";
import { composePreview } from "../preview/compose";
import type { ThemeSpec } from "../spec/schema";

const quiet = new VirtualConsole();
// Parsing both sides the same way makes harmless differences in how HTML was written
// (quotes, spacing inside tags) disappear. What is left is a real difference.
const normal = (html: string) => new JSDOM(html, { virtualConsole: quiet }).window.document.documentElement.outerHTML;

const pack = buildPack();
const specs = fs.readdirSync("library/specs").filter((f) => f.endsWith(".json"));

describe("live preview matches the paid skin", () => {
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
          const preview = normal(composePreview(mapped, { base: pack.base, page: pack.pages[page], parts: pack.parts }, page, { theme }).html);
          expect(preview, `${file} ${page} ${theme}`).toBe(paid);
        }
      }
    });
  }
});
