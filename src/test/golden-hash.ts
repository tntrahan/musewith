// Golden fingerprints (editor rebuild, M0). For one spec, a SHA-256 of every paid template,
// the wrapper and the stylesheet, plus each preview page in both themes. The preview is hashed
// before scrambling, so random class names never change a hash. Later work that changes output
// shows up as a changed hash. Saved by `npx tsx scripts/golden.ts --write`.
import crypto from "node:crypto";
import fs from "node:fs";
import { renderJcinkSkin } from "../render/jcink";
import { buildPack, PREVIEW_PAGES, type PreviewPage } from "../preview/pack";
import { composePreview } from "../preview/compose";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";

export const GOLDEN_DIR = "src/test/fixtures/golden";
export const SPEC_DIR = "library/specs";

export interface Golden {
  wrapper: string;
  stylesheet: string;
  templates: Record<string, string>;
  preview: Record<string, string>;
}

const sha = (text: string) => crypto.createHash("sha256").update(text).digest("hex");

let pack: ReturnType<typeof buildPack> | undefined;

export function specFiles(): string[] {
  return fs.readdirSync(SPEC_DIR).filter((f) => f.endsWith(".json")).sort();
}

export function goldenOf(file: string): Golden {
  pack ??= buildPack();
  const raw = JSON.parse(fs.readFileSync(`${SPEC_DIR}/${file}`, "utf8")) as ThemeSpec;
  const skin = renderJcinkSkin(raw, { date: new Date(0) }).skin;
  const spec = parseThemeSpec(raw);
  const preview: Record<string, string> = {};
  for (const page of Object.keys(PREVIEW_PAGES) as PreviewPage[]) {
    for (const theme of ["light", "dark"] as const) {
      const html = composePreview(spec, { base: pack.base, page: pack.pages[page], parts: pack.parts }, page, { theme, markPieces: false, inspect: false }).html;
      preview[`${page}/${theme}`] = sha(html);
    }
  }
  return {
    wrapper: sha(skin.wrapper),
    stylesheet: sha(skin.stylesheet),
    templates: Object.fromEntries(skin.templates.map(([name, html]) => [name, sha(html)])),
    preview,
  };
}

export const goldenPath = (file: string) => `${GOLDEN_DIR}/${file}`;
