// Builds the live preview for musewith.app/skin-builder/preview/.
// Run: npx tsx scripts/build-preview.ts   (then rebuild the site and commit site/)
// Writes site/skin-builder/preview/:
//   pack/base.json            shared stylesheets and scripts
//   pack/pages/<page>.json    each sample page, with Jcink's own parts already filled in
//   pack/parts/<id>.json      each library part, filled with the sample board's content
//   pack/specs.json           the base skins buyers start from (library/bases.json)
//   pack/parts.json           every part's id, section, name and options, for the fine-tune menus
//   pack/fonts.json           the fonts buyers can pick (library/fonts.json)
//   pack/library.json         the library index (every slot, the migrations) for migrate
//   preview.js                the page's script (src/preview/client.ts), bundled, with the frame
//                             runtime (src/editor/frame/) inside it as __MW_FRAME__
// Also writes site/skin-builder/brief/brief.js, the brief page's script (src/brief/client.ts).
// The page itself comes from scripts/site-pages/preview.html (scripts/build-site.ts).
// Rerun after any library or capture change. src/test/preview.test.ts proves the preview
// matches the paid skin.
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { buildPack } from "../src/preview/pack.ts";
import type { PartManifest } from "../src/render/frame.ts";
import { parseThemeSpec } from "../src/spec/schema.ts";
import { migrate } from "../src/spec/migrate.ts";
import { loadLibraryIndex } from "../src/editor/library-index-node.ts";
import { buildFrame } from "./frame-bundle.ts";

const out = path.join("site", "skin-builder", "preview");
const packDir = path.join(out, "pack");
fs.rmSync(packDir, { recursive: true, force: true });
fs.mkdirSync(path.join(packDir, "pages"), { recursive: true });
fs.mkdirSync(path.join(packDir, "parts"), { recursive: true });

const pack = buildPack();
// What the panel needs about each slot: its label, the pieces it allows, and where it starts.
// facts: per kind of piece, the facts it offers settings for (which show, their words).
const slotEntries = (slots: NonNullable<PartManifest["slots"]>, blocks: (typeof pack.parts)[string]["blocks"]) =>
  Object.fromEntries(
    Object.entries(slots).map(([n, i]) => {
      const facts = Object.fromEntries(Object.entries(i.blocks).flatMap(([kind, id]) => (blocks[id!]?.facts ? [[kind, blocks[id!]!.facts]] : [])));
      return [n, { label: i.label, kinds: Object.keys(i.blocks), default: i.default, ...(Object.keys(facts).length ? { facts } : {}), ...(i.grid ? { grid: i.grid } : {}), ...(i.from ? { from: i.from } : {}) }];
    }),
  );
const write = (file: string, data: unknown) => fs.writeFileSync(path.join(packDir, file), JSON.stringify(data));
write("base.json", pack.base);
write("blocks.json", pack.blocks);
for (const [id, page] of Object.entries(pack.pages)) write(`pages/${id}.json`, page);
for (const [id, part] of Object.entries(pack.parts)) write(`parts/${id}.json`, part);
write(
  "parts.json",
  Object.values(pack.parts)
    .map(({ manifest: m, blocks }) => ({ id: m.id, section: m.section, name: m.name, ...(m.modifiers ? { modifiers: m.modifiers } : {}), ...(m.zones ? { zones: true } : {}), ...(m.slots ? { slots: slotEntries(m.slots, blocks) } : {}) }))
    .sort((a, b) => (a.id.endsWith(".foundation") ? -1 : b.id.endsWith(".foundation") ? 1 : a.name.localeCompare(b.name))),
);
const fonts = JSON.parse(fs.readFileSync("library/fonts.json", "utf8"));
write("fonts.json", { groups: fonts.groups });

// The library index: every part's slots and the migrations. The browser and the Worker run
// migrate with it on every spec they read (src/spec/migrate.ts).
const library = loadLibraryIndex();
write("library.json", library);

// Base skins buyers start from (library/bases.json). Test skins in library/specs/ stay out.
const bases = JSON.parse(fs.readFileSync("library/bases.json", "utf8")).bases as { spec: string; name: string }[];
write(
  "specs.json",
  bases.map(({ spec: id, name }) => {
    // Upgraded and parsed here so the browser never needs the schema library.
    const spec = parseThemeSpec(migrate(JSON.parse(fs.readFileSync(path.join("library/specs", `${id}.json`), "utf8")), library).spec);
    return { id, name, spec };
  }),
);

// The frame runtime first (src/editor/frame/), handed to the page bundle as text.
const frame = await buildFrame();
// A stamp of the pack's contents. The page asks for pack files with it, so a browser never
// mixes an old cached pack with a new builder (Tracey, 2026-12-09: a stale page failed to load).
const packHash = createHash("sha256");
const packFiles = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? packFiles(path.join(dir, d.name)) : [path.join(dir, d.name)]));
for (const f of packFiles(packDir).sort()) packHash.update(f).update(fs.readFileSync(f));
await build({
  entryPoints: ["src/preview/client.ts"],
  define: { __MW_FRAME__: JSON.stringify(frame), __MW_PACK__: JSON.stringify(packHash.digest("hex").slice(0, 12)) },
  bundle: true,
  minify: true,
  format: "iife",
  // Web Awesome (src/preview/wa.ts) needs class fields and other 2022 features.
  target: "es2022",
  // Phosphor icons are bundled as text.
  loader: { ".svg": "text" },
  // Web Awesome's license comments stay in the file.
  legalComments: "inline",
  outfile: path.join(out, "preview.js"),
  logLevel: "warning",
});

// Web Awesome's theme (its color, size and font settings), bundled into one local file. The
// builder's own colors for it live in site/style.css (.pv-tune).
await build({
  entryPoints: ["node_modules/@awesome.me/webawesome/dist/styles/themes/default.css"],
  bundle: true,
  minify: true,
  outfile: path.join(out, "wa.css"),
  logLevel: "warning",
});

// The brief page's script (src/brief/client.ts). Its page source is scripts/site-pages/brief.html.
await build({
  entryPoints: ["src/brief/client.ts"],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2019",
  outfile: "site/skin-builder/brief/brief.js",
  logLevel: "warning",
});

const kb = (d: string): number => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? kb(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0);
console.log(`Preview written to ${out} (${Math.round(kb(out) / 1024)} KB)`);
