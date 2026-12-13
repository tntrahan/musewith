// Review gallery: photographs test skins on captured pages, checks them, and writes one page
// to scroll through, so most testing happens here instead of importing every skin.
//
// For each skin and page: desktop (1280px) and phone (390px), light and dark, with the mock ad.
// Each shot runs the rendered contrast check, an overlap check (text drawn on top of text) and an ad check (the mock ad must be fully
// visible, not covered, and keep its size). Problems are listed at the top of the page.
//
// Run:  npx tsx scripts/gallery.ts [spec.json ...] [--pages index,topic] [--out gallery]
// With no specs it uses every spec in library/specs/. Exits with code 1 when a hard check
// fails, so GitHub Actions can flag the change.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { renderJcinkSkin } from "../src/render/jcink";
import { assemblePage } from "../src/mock/assemble";

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const specFiles = args.filter((a, i) => a.endsWith(".json") && !args[i - 1]?.startsWith("--"));
const specs = specFiles.length
  ? specFiles
  : fs.readdirSync("library/specs").filter((f) => f.endsWith(".json")).sort().map((f) => path.join("library/specs", f));
const pages = (flag("pages") ?? "index,forum,topic,profile-1,members").split(",");
// Jcink's stock pages (User CP, messages, search, calendar) are styled by the shared base, not
// by parts, so two skins cover them: one with the top bar and one with the sidebar.
const stockPages = flag("pages") ? [] : ["usercp", "pm-inbox", "pm-read", "search-form", "search", "search-topics", "calendar"];
const stockSkins = ["foundation", "slim-sidebar-left"];
const outDir = flag("out") ?? "gallery";
const shotHeight = 1500;

const require = createRequire(import.meta.url);
function loadPlaywright(): typeof import("playwright") {
  try {
    return require("playwright");
  } catch {
    return require("/opt/node-tools/node_modules/playwright");
  }
}
const { chromium } = loadPlaywright();
const contrastScript = fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), "rendered-contrast.js"), "utf8").trim().replace(/^\/\/.*\n/gm, "");
const overlapScript = fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), "rendered-overlap.js"), "utf8").trim().replace(/^\/\/.*\n/gm, "");
const overflowScript = fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), "rendered-overflow.js"), "utf8").trim().replace(/^\/\/.*\n/gm, "");
const ornamentScript = fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), "rendered-ornament.js"), "utf8").trim().replace(/^\/\/.*\n/gm, "");

type Fail = { selector: string; text: string; ratio: number; need: number; overImage: boolean; faded: boolean };
type Problem = { skin: string; page: string; view: string; what: string };
const problems: Problem[] = [];
const sections: string[] = [];

fs.mkdirSync(path.join(outDir, "img"), { recursive: true });
const proxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy;
const browser = await chromium.launch(proxyUrl ? { proxy: { server: proxyUrl } } : {});
const context = await browser.newContext({ ignoreHTTPSErrors: true });

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Each test skin is photographed only on the pages its own part changes (Tracey, 2026-12-04:
// a post row change needs topic shots, not the index). A skin that differs from Foundation in
// its colors, fonts or ornaments changes every page, so it gets them all. The header and
// navigation look the same on every page, so the index and a topic show them in full.
const base = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));
const sectionPages: Record<string, string[]> = {
  index: ["index", "forum"],
  topicList: ["forum"],
  postRow: ["topic"],
  profile: ["profile"],
  memberList: ["members"],
  boardStats: ["index"],
  header: ["index", "topic"],
  navigation: ["index", "topic"],
};
const everyPage = new Set([...pages, ...stockPages].map((p) => p.replace(/-\d+$/, "")));
function pagesFor(spec: { parts: Record<string, unknown>; [k: string]: unknown }): Set<string> {
  if (args.includes("--all") || flag("pages")) return everyPage;
  const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
  // Forum image settings only show on the index and forum pages, so they count as an index change.
  const tokens = { ...(spec.tokens as object), forumImages: undefined };
  const baseTokens = { ...base.tokens, forumImages: undefined };
  // Ornament-only skins: the index, a topic and a profile show every ornament spot.
  const ornamentOnly =
    !same(spec.tokens.ornament, base.tokens.ornament) &&
    same({ ...tokens, ornament: undefined }, { ...baseTokens, ornament: undefined }) &&
    ["images", "board", "boardPremium"].every((k) => same(spec[k], base[k])) &&
    Object.keys(spec.parts).every((k) => same(spec.parts[k], base.parts[k]));
  if (ornamentOnly) return new Set(["index", "topic", "profile"]);
  const lookChanged = !same(tokens, baseTokens) || ["images", "board", "boardPremium"].some((k) => !same(spec[k], base[k]));
  const changed = Object.keys(spec.parts).filter((k) => !same(spec.parts[k], base.parts[k]));
  if (lookChanged || changed.length === 0 || changed.some((k) => !(k in sectionPages))) return everyPage;
  return new Set(changed.flatMap((k) => sectionPages[k]));
}

// Known advice on golden test skins, which must stay byte for byte the same (2026-12-13).
// themes-extra tests the extra theme mechanics. Its Midnight colors were never tuned for reading.
const KNOWN_ADVICE = new Set([
  "themes-extra: Midnight theme: textMuted on background is 4.43:1, needs 4.5:1",
  "themes-extra: Midnight theme: textMuted on surface is 3.99:1, needs 4.5:1",
  "themes-extra: Midnight theme: group 4 color on surface is 4.06:1, needs 4.5:1",
]);

for (const specFile of specs) {
  const spec = JSON.parse(fs.readFileSync(specFile, "utf8"));
  const id = path.basename(specFile, ".json");
  let skin;
  try {
    skin = renderJcinkSkin(spec);
  } catch (e) {
    problems.push({ skin: id, page: "-", view: "-", what: `Skin does not build: ${(e as Error).message}` });
    continue;
  }
  // Advice (contrast) counts as a problem here: the library's own skins stay easy to read.
  for (const i of skin.issues.filter((x) => x.severity !== "soft" && !KNOWN_ADVICE.has(`${id}: ${x.message}`))) problems.push({ skin: id, page: "-", view: "build", what: i.message });
  const parts = Object.entries(spec.parts as Record<string, { part: string; modifiers: Record<string, unknown> }>)
    .map(([, p]) => p.part + (Object.keys(p.modifiers).length ? ` (${Object.entries(p.modifiers).map(([k, v]) => `${k}: ${v}`).join(", ")})` : ""))
    .join(" · ");
  const rows: string[] = [];
  const skinPages = (stockSkins.includes(id) ? [...pages, ...stockPages] : pages).filter((pg) => stockSkins.includes(id) || pagesFor(spec).has(pg.replace(/-\d+$/, "")));
  for (const page of skinPages) {
    const capture = path.join("reference/captures", `${page}.html`);
    if (!fs.existsSync(capture)) continue;
    const cells: string[] = [];
    for (const [width, label] of [[1280, "desktop"], [390, "phone"]] as const) {
      for (const theme of ["light", "dark"] as const) {
        const view = `${label} ${theme}`;
        const tab = await context.newPage();
        await tab.setViewportSize({ width, height: 900 });
        await tab.setContent(assemblePage(fs.readFileSync(capture, "utf8"), skin.skin, { theme, ads: true }), { waitUntil: "load", timeout: 30000 }).catch(() => {});
        const height = await tab.evaluate(() =>
          Math.max(document.body.scrollHeight, ...Array.from(document.querySelectorAll("#wrapper, #innerwrapper")).map((e) => (e as HTMLElement).scrollHeight + (e as HTMLElement).offsetTop)),
        );
        await tab.setViewportSize({ width, height: Math.min(Math.max(height, 900), 8000) });
        await tab.waitForTimeout(250);

        // The mock ad must be fully visible and keep its size (Jcink ToS: never cover or resize the ad).
        const ad = await tab.evaluate(() => {
          const box = document.querySelector(".mw-mock-ad") as HTMLElement | null;
          if (!box) return "none";
          const r = box.getBoundingClientRect();
          // Jcink's ad is 728 x 90, or the full width of the space it sits in when that is narrower.
          const parent = box.parentElement!;
          const ps = getComputedStyle(parent);
          const room = parent.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
          if (r.width < Math.min(728, room) - 2 || r.height < 88) return `ad is ${Math.round(r.width)}x${Math.round(r.height)}, smaller than Jcink's`;
          for (const [fx, fy] of [[0.1, 0.5], [0.5, 0.5], [0.9, 0.5], [0.5, 0.1], [0.5, 0.9]]) {
            const hit = document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy);
            if (hit && hit !== box && !box.contains(hit)) return `ad is covered by ${hit.tagName.toLowerCase()}${hit.id ? "#" + hit.id : ""}${hit.className && typeof hit.className === "string" ? "." + hit.className.split(" ")[0] : ""}`;
          }
          return "ok";
        });
        if (ad !== "ok" && ad !== "none") problems.push({ skin: id, page, view, what: ad });

        const fails = (await tab.evaluate(`(${contrastScript})()`)) as Fail[];
        for (const f of fails.filter((x) => !x.overImage && !x.faded)) {
          problems.push({ skin: id, page, view, what: `Contrast ${f.ratio}:1, needs ${f.need}: ${f.selector} "${f.text}"` });
        }

        // Text drawn on top of other text, like a description spilling over the counts.
        const overlaps = (await tab.evaluate(`(${overlapScript})()`)) as { first: string; second: string; text: string }[];
        for (const o of overlaps) problems.push({ skin: id, page, view, what: `Text overlaps text: ${o.first} and ${o.second} ("${o.text}")` });
        const overflows = (await tab.evaluate(`(${overflowScript})()`)) as string[];
        for (const o of overflows) problems.push({ skin: id, page, view, what: `Too wide: ${o}` });
        const ornaments = (await tab.evaluate(`(${ornamentScript})()`)) as string[];
        for (const o of ornaments) problems.push({ skin: id, page, view, what: o });

        const file = `img/${id}-${page}-${label}-${theme}.jpg`;
        await tab.screenshot({ path: path.join(outDir, file), type: "jpeg", quality: 70, clip: { x: 0, y: 0, width, height: Math.min(shotHeight, height) } });
        cells.push(`<figure><a href="${file}"><img src="${file}" alt="${esc(`${id} ${page} ${view}`)}" loading="lazy" width="${label === "phone" ? 130 : 300}"></a><figcaption>${view}</figcaption></figure>`);

        // Topic pages: a second shot at the end of the first post, where its buttons and the
        // divider between posts sit. Sample posts run far past the first shot.
        if (page.startsWith("topic")) {
          await tab.setViewportSize({ width, height: 900 });
          const found = await tab.evaluate(() => {
            const posts = document.querySelectorAll(".mwp, .mwp-foot");
            const end = document.querySelector(".mw-orn-post") ?? posts[posts.length - 1];
            if (!end) return false;
            end.scrollIntoView({ block: "center" });
            return true;
          });
          if (found) {
            await tab.waitForTimeout(250);
            const endFile = `img/${id}-${page}-end-${label}-${theme}.jpg`;
            await tab.screenshot({ path: path.join(outDir, endFile), type: "jpeg", quality: 70 });
            cells.push(`<figure><a href="${endFile}"><img src="${endFile}" alt="${esc(`${id} ${page} end of post ${view}`)}" loading="lazy" width="${label === "phone" ? 130 : 300}"></a><figcaption>${view}, end of post</figcaption></figure>`);
          }
        }
        // Board stats sit below the first shot on the index. Skins that change the board stats
        // part get a second shot with the stats block in view.
        if (page === "index" && JSON.stringify(spec.parts.boardStats) !== JSON.stringify(base.parts.boardStats)) {
          await tab.setViewportSize({ width, height: 900 });
          const found = await tab.evaluate(() => {
            const stats = document.querySelector(".mbs");
            if (!stats) return false;
            stats.scrollIntoView({ block: "center" });
            return true;
          });
          if (found) {
            await tab.waitForTimeout(250);
            const statsFile = `img/${id}-${page}-stats-${label}-${theme}.jpg`;
            await tab.screenshot({ path: path.join(outDir, statsFile), type: "jpeg", quality: 70 });
            cells.push(`<figure><a href="${statsFile}"><img src="${statsFile}" alt="${esc(`${id} ${page} board stats ${view}`)}" loading="lazy" width="${label === "phone" ? 130 : 300}"></a><figcaption>${view}, board stats</figcaption></figure>`);
          }
        }
        await tab.close();
      }
    }
    rows.push(`<div class="page"><h3>${esc(page)}</h3><div class="shots">${cells.join("")}</div></div>`);
  }
  sections.push(`<section id="${esc(id)}"><h2>${esc(spec.skinName)} <span>${esc(id)}.json</span></h2><p class="parts">${esc(parts)}</p>${rows.join("")}</section>`);
  console.log(`Done ${id}`);
}
await browser.close();

const when = new Date().toLocaleString("en-US", { timeZone: "America/Chicago", dateStyle: "medium", timeStyle: "short" });
const problemList = problems.length
  ? `<ul class="problems">${problems.map((p) => `<li><strong>${esc(p.skin)}</strong> · ${esc(p.page)} · ${esc(p.view)}: ${esc(p.what)}</li>`).join("")}</ul>`
  : `<p class="ok">No problems found. Every shot passed the contrast and ad checks.</p>`;
let html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Skin Review Gallery</title>
<style>
:root { --bg: #f5f8fa; --card: #ffffff; --text: #1d1b18; --muted: #55504a; --line: #cadbe1; --bad: #b3261e; --good: #1e6b3a; }
@media (prefers-color-scheme: dark) { :root { --bg: #0b1c20; --card: #13252a; --text: #f5f1ea; --muted: #c4bdb2; --line: #24434a; --bad: #ff8a80; --good: #8fd6a6; } }
* { box-sizing: border-box; }
body { margin: 0; padding: 16px; background: var(--bg); color: var(--text); font: 15px/1.5 system-ui, sans-serif; }
header, section { max-width: 1400px; margin: 0 auto 16px; padding: 16px; background: var(--card); border: 1px solid var(--line); border-radius: 8px; }
h1 { margin: 0 0 4px; font-size: 1.5rem; }
h2 { margin: 0; font-size: 1.2rem; }
h2 span, .parts, figcaption, .meta { color: var(--muted); font-size: 0.85rem; font-weight: normal; }
h3 { margin: 12px 0 6px; font-size: 1rem; }
nav { display: flex; flex-wrap: wrap; gap: 6px 12px; margin-top: 8px; }
a { color: inherit; }
.problems { color: var(--bad); padding-left: 20px; }
.ok { color: var(--good); font-weight: 600; }
.shots { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 6px; }
figure { margin: 0; flex-shrink: 0; }
figure img { display: block; height: auto; border: 1px solid var(--line); border-radius: 4px; background: #fff; }
</style>
</head>
<body>
<header>
<h1>Skin review gallery</h1>
<p class="meta">Built ${esc(when)} · ${specs.length} skins · ${pages.length} pages each${stockPages.length ? `, plus Jcink's stock pages on ${stockSkins.join(" and ")}` : ""} · desktop and phone, light and dark, with the mock ad. Checks contrast, text overlapping text, anything too wide for the screen, and the ad. Text over photos is not checked, so look at it yourself.</p>
<h2>Problems</h2>
${problemList}
<nav>${sections.length ? specs.map((s) => `<a href="#${esc(path.basename(s, ".json"))}">${esc(path.basename(s, ".json"))}</a>`).join("") : ""}</nav>
</header>
${sections.join("\n")}
${fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), "gallery-viewer.html"), "utf8")}
</body>
</html>
`;
// Many shots are byte-for-byte the same (a post row skin's index page matches Foundation's).
// Keep one file per picture and point every copy at it, so the shared gallery stays small.
// shots.json lists every shot by name with its picture's hash, before copies are dropped, so
// scripts/visual-diff.ts can tell which shots changed since the last good run.
const firstByHash = new Map<string, string>();
const shots: Record<string, { file: string; hash: string }> = {};
for (const name of fs.readdirSync(path.join(outDir, "img")).sort()) {
  const file = `img/${name}`;
  const hash = createHash("sha256").update(fs.readFileSync(path.join(outDir, file))).digest("hex");
  shots[name.replace(/\.jpg$/, "")] = { file: firstByHash.get(hash) ?? file, hash };
  const first = firstByHash.get(hash);
  if (!first) {
    firstByHash.set(hash, file);
    continue;
  }
  if (html.includes(`"${file}"`)) {
    html = html.split(`"${file}"`).join(`"${first}"`);
    fs.rmSync(path.join(outDir, file));
  }
}
fs.writeFileSync(path.join(outDir, "index.html"), html);
fs.writeFileSync(path.join(outDir, "shots.json"), JSON.stringify(shots, null, 1) + "\n");

// The same page in the shape claude.ai artifacts expect (no html, head or body tags, colors as
// tokens for the viewer's light and dark settings), for sharing the gallery as a private page.
const body = html.slice(html.indexOf("<body>") + 6, html.indexOf("</body>"));
const artifact = `<title>Skin Review Gallery</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
:root { --bg: #f5f8fa; --card: #ffffff; --text: #1d1b18; --muted: #55504a; --line: #cadbe1; --bad: #b3261e; --good: #1e6b3a; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --bg: #0b1c20; --card: #13252a; --text: #f5f1ea; --muted: #c4bdb2; --line: #24434a; --bad: #ff8a80; --good: #8fd6a6; color-scheme: dark; } }
:root[data-theme="dark"] { --bg: #0b1c20; --card: #13252a; --text: #f5f1ea; --muted: #c4bdb2; --line: #24434a; --bad: #ff8a80; --good: #8fd6a6; color-scheme: dark; }
* { box-sizing: border-box; }
body { background: var(--bg); color: var(--text); font: 15px/1.5 system-ui, sans-serif; padding-block: 16px; padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); }
header, section { max-width: 1400px; margin: 0 auto 16px; padding: 16px; background: var(--card); border: 1px solid var(--line); border-radius: 8px; min-width: 0; }
h1 { margin: 0 0 4px; font-size: 1.5rem; text-wrap: balance; }
h2 { margin: 0; font-size: 1.2rem; text-wrap: balance; }
h2 span, .parts, figcaption, .meta { color: var(--muted); font-size: 0.85rem; font-weight: normal; }
h3 { margin: 12px 0 6px; font-size: 1rem; }
nav { display: flex; flex-wrap: wrap; gap: 6px 12px; margin-top: 8px; }
a { color: inherit; }
a:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.problems { color: var(--bad); padding-left: 20px; }
.ok { color: var(--good); font-weight: 600; }
.shots { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 6px; }
figure { margin: 0; flex-shrink: 0; }
figure img { display: block; height: auto; max-width: none; border: 1px solid var(--line); border-radius: 4px; }
</style>
${body}`;
fs.writeFileSync(path.join(outDir, "artifact.html"), artifact);
console.log(`\nWrote ${path.join(outDir, "index.html")}: ${problems.length} problems.`);
for (const p of problems) console.log(`  ${p.skin} · ${p.page} · ${p.view}: ${p.what}`);
process.exit(problems.length ? 1 : 0);
