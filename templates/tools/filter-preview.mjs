// Skin filter previews.
// Usage: npx tsx scripts/build-template-pages.ts, then
//        node templates/tools/filter-preview.mjs skin-filters/<name> [more...]
// Photographs each filter's sample board (site/templates/<type>/<name>/demo.html) at desktop
// (1280px) and phone (375px) width, while the effect is on screen, and writes preview.png next
// to the filter: desktop on the left, phone on the right, like the other templates' previews.
// It also fails if the page throws an error or scrolls sideways at phone width.
// Then run the site build again so the index cards pick the images up.
import { writeFileSync, mkdtempSync, existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require("playwright"); } catch { playwright = require("/opt/node-tools/node_modules/playwright"); }

const root = resolve(dirname(new URL(import.meta.url).pathname), "../..");
const ids = process.argv.slice(2);
if (!ids.length) { console.error("Name at least one filter, like skin-filters/snowfall"); process.exit(1); }

// Waits until the effect shows: a train with its engine on screen, a peeking piece up, or just
// a moment for falling and still effects.
async function waitForEffect(page) {
  await page.waitForTimeout(2500);
  if (await page.$(".mwfx-train")) {
    await page.waitForFunction(() => {
      const r = document.querySelector(".mwfx-train-engine").getBoundingClientRect();
      return r.right > innerWidth * 0.55 && r.right < innerWidth * 0.9;
    }, null, { timeout: 30000, polling: 50 });
  }
}

const browser = await playwright.chromium.launch();
let failed = false;
for (const id of ids) {
  const demo = join(root, "site", "templates", id, "demo.html");
  if (!existsSync(demo)) { console.error(`${id}: no demo.html. Build the site pages first.`); failed = true; continue; }
  const shots = {};
  const report = [];
  for (const [label, width, height] of [["desktop", 1280, 720], ["phone", 375, 700]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    page.on("pageerror", (e) => report.push(`${label}: script error: ${e.message}`));
    await page.goto("file://" + demo);
    await waitForEffect(page);
    if (label === "phone" && await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) report.push("phone: scrolls sideways");
    shots[label] = (await page.screenshot()).toString("base64");
    await page.close();
  }
  const compose = join(mkdtempSync(join(tmpdir(), "flt-")), "c.html");
  writeFileSync(compose, `<!doctype html><body style="margin:0;background:#1e1e22;font:14px sans-serif;color:#eee">
<div style="display:flex;gap:24px;padding:24px;align-items:flex-start">
<figure style="margin:0"><figcaption style="margin-bottom:8px">Desktop 1280px</figcaption><img style="width:900px;display:block" src="data:image/png;base64,${shots.desktop}"></figure>
<figure style="margin:0"><figcaption style="margin-bottom:8px">Phone 375px</figcaption><img style="width:375px;display:block" src="data:image/png;base64,${shots.phone}"></figure>
</div></body>`);
  const page = await browser.newPage({ viewport: { width: 1348, height: 800 }, deviceScaleFactor: 1 });
  await page.goto("file://" + compose);
  await page.screenshot({ path: join(root, "templates", id, "preview.png"), fullPage: true });
  await page.close();
  if (report.length) failed = true;
  console.log(`${id}: ${report.length ? report.join("; ") : "preview written, no problems"}`);
}
await browser.close();
process.exit(failed ? 1 : 0);
