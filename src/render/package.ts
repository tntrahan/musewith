// The download package (CLAUDE.md section 13, "Package contents"): every file a buyer gets,
// built from the skin's own parts. Checkout wires it up later (Phase 4). The same files go to
// the archive of sold skins, written once.
//
// Files:
//   skin.xml                 the full skin, Jcink's export format
//   skin-templates-only.xml  the 12 templates alone, for imports that drop them
//   install-guide.html       how to put the skin on a board, from Jcink's wiki
//   field-sheet.html         the custom profile fields the skin reads (src/render/fieldsheet.ts)
//   image-guide.html         every image spot the picked parts have, with sizes
//
// Every page is plain HTML with no scripts and no outside files, so a buyer can open, print or
// keep it. Words come from the library (part.json "images") and this file, never from the AI.
import type { LayoutSection, ThemeSpec } from "../spec/schema";
import { parseThemeSpec } from "../spec/schema";
import { LAYOUT_SECTIONS } from "../spec/sections";
import { buildTemplatesXml } from "../jcink/xml";
import { fieldSheetHtml, fieldSheetRows } from "./fieldsheet";
import { loadPart, renderJcinkSkin, type RenderOptions } from "./jcink";
import { backdropKind } from "./tokens";
import type { CheckIssue } from "../checks/balance";

export const PACKAGE_FILES = ["skin.xml", "skin-templates-only.xml", "install-guide.html", "field-sheet.html", "image-guide.html"] as const;

export interface SkinPackage {
  files: Record<(typeof PACKAGE_FILES)[number], string>;
  issues: CheckIssue[];
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function page(title: string, body: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
body { margin: 0 auto; max-width: 720px; padding: 24px 16px; font: 16px/1.55 system-ui, sans-serif; color: #1f2328; background: #fff; }
h1 { font-size: 1.6rem; margin: 0 0 8px; }
h2 { font-size: 1.2rem; margin: 28px 0 8px; }
ol, ul { padding-left: 1.3em; }
li { margin-bottom: 8px; }
code { background: #f3f4f6; padding: 1px 4px; border-radius: 4px; }
.spot { border: 1px solid #d0d7de; border-radius: 8px; padding: 12px 14px; margin-bottom: 12px; }
.spot h3 { margin: 0 0 4px; font-size: 1.05rem; }
.spot p { margin: 0 0 4px; }
.lead, .now { color: #57606a; }
</style>
</head>
<body>
${body}
</body>
</html>
`;
}

// Install steps. Every Admin CP place named here comes from Jcink's wiki
// (reference/jcink-wiki/jfb-skinning-importing-exporting.txt). Never add a step from memory.
export function installGuideHtml(skinName: string): string {
  return page(
    `${skinName}: install guide`,
    `<h1>${esc(skinName)}: install guide</h1>
<p class="lead">Your skin comes as one file. Importing it takes one upload.</p>
<h2>Put the skin on your board</h2>
<ol>
<li>In your Admin CP, open <b>Skins and Templates</b>, then <b>Manage Skin Sets</b>.</li>
<li>At the bottom, under <b>Create new skin set</b>, upload <code>skin.xml</code>.</li>
<li>Pick the new skin with the skin selector at the bottom of your board and look it over.</li>
<li>Check that the HTML templates came through. If they did not, upload <code>skin-templates-only.xml</code> in the upload box at the bottom of the templates section. Every section of Skins and Templates has one.</li>
</ol>
<h2>Then</h2>
<ol>
<li>Open <code>field-sheet.html</code> and set up the custom profile fields it lists.</li>
<li>Open <code>image-guide.html</code> and upload an image for each spot you want filled.</li>
</ol>
<h2>Keep in place</h2>
<p>Jcink's ad and its copyright notice at the bottom of the page stay where the skin puts them. Jcink's terms require both.</p>`,
  );
}

// Every image spot the skin's picked parts have, in section order, plus the page background
// (base.css draws it fixed, cover, from the top center).
export function imageGuideHtml(spec: ThemeSpec, libraryDir = "library"): string {
  const spots: string[] = [];
  const now = (url: string | undefined) => (url ? `<p class="now">Your skin uses: <code>${esc(url)}</code></p>` : "");
  const seen = new Set<string>();
  for (const section of LAYOUT_SECTIONS as readonly LayoutSection[]) {
    const images = loadPart(libraryDir, spec.parts[section].part).manifest.images ?? {};
    for (const [key, text] of Object.entries(images)) {
      if (key === "forum" && spec.tokens.forumImages.style === "none") continue;
      if (seen.has(text)) continue;
      seen.add(text);
      const title = key === "header" ? "Header image" : key === "forum" ? "Forum images" : key[0]!.toUpperCase() + key.slice(1);
      spots.push(`<div class="spot"><h3>${esc(title)}</h3><p>${esc(text)}</p>${key === "header" ? now(spec.images.header) : ""}</div>`);
    }
  }
  if (backdropKind(spec) === "photo") {
    spots.push(
      `<div class="spot"><h3>Page background</h3><p>A photo behind the whole page. It fills the window and is trimmed to fit from the top center. 1920 × 1080 px, landscape, covers wide screens without blurring.</p>${now(spec.images.background)}</div>`,
    );
  }
  const body = spots.length ? spots.join("\n") : "<p>This skin has no image spots.</p>";
  return page(
    `${spec.skinName}: image guide`,
    `<h1>${esc(spec.skinName)}: image guide</h1>
<p class="lead">Every image spot in your skin, with the size to upload. Upload images to your board's File Manager, which Jcink recommends, or to an image host Jcink allows.</p>
${body}`,
  );
}

export function buildPackage(input: ThemeSpec, options: RenderOptions = {}): SkinPackage {
  const spec = parseThemeSpec(input);
  const r = renderJcinkSkin(spec, options);
  return {
    files: {
      "skin.xml": r.xml,
      "skin-templates-only.xml": buildTemplatesXml(r.skin.skinName, r.skin.templates),
      "install-guide.html": installGuideHtml(spec.skinName),
      "field-sheet.html": fieldSheetHtml(spec.skinName, fieldSheetRows(r.fieldRoles, spec.fields)),
      "image-guide.html": imageGuideHtml(spec, options.libraryDir),
    },
    issues: r.issues,
  };
}
