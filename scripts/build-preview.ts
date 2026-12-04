// Builds the live preview for musewith.app/skin-builder/preview/.
// Run: npx tsx scripts/build-preview.ts   (then rebuild the site and commit site/)
// Writes site/skin-builder/preview/:
//   pack/base.json            shared stylesheets and scripts
//   pack/pages/<page>.json    each sample page, with Jcink's own parts already filled in
//   pack/parts/<id>.json      each library part, filled with the sample board's content
//   pack/specs.json           the example skins to pick from (library/specs/)
//   preview.js                the page's script (src/preview/client.ts), bundled
// The page itself comes from scripts/site-pages/preview.html (scripts/build-site.ts).
// Rerun after any library or capture change. src/test/preview.test.ts proves the preview
// matches the paid skin.
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import { buildPack } from "../src/preview/pack.ts";
import { parseThemeSpec } from "../src/spec/schema.ts";

const out = path.join("site", "skin-builder", "preview");
const packDir = path.join(out, "pack");
fs.rmSync(packDir, { recursive: true, force: true });
fs.mkdirSync(path.join(packDir, "pages"), { recursive: true });
fs.mkdirSync(path.join(packDir, "parts"), { recursive: true });

const pack = buildPack();
const write = (file: string, data: unknown) => fs.writeFileSync(path.join(packDir, file), JSON.stringify(data));
write("base.json", pack.base);
for (const [id, page] of Object.entries(pack.pages)) write(`pages/${id}.json`, page);
for (const [id, part] of Object.entries(pack.parts)) write(`parts/${id}.json`, part);

// Example skins, Foundation first. Names come from the spec's own skin name.
const specFiles = fs.readdirSync("library/specs").filter((f) => f.endsWith(".json")).sort((a, b) => (a === "foundation.json" ? -1 : b === "foundation.json" ? 1 : a.localeCompare(b)));
write(
  "specs.json",
  specFiles.map((f) => {
    // Parsed here so the browser never needs the schema library.
    const spec = parseThemeSpec(JSON.parse(fs.readFileSync(path.join("library/specs", f), "utf8")));
    return { id: f.replace(/\.json$/, ""), name: `${f.replace(/\.json$/, "")}`, spec };
  }),
);

await build({
  entryPoints: ["src/preview/client.ts"],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2019",
  outfile: path.join(out, "preview.js"),
  logLevel: "warning",
});

const kb = (d: string): number => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? kb(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0);
console.log(`Preview written to ${out} (${Math.round(kb(out) / 1024)} KB)`);
