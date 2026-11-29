// Compares an original skin with its library port, element by element.
// Renders both on the same captured page, then lists every element whose computed colors,
// borders or fonts differ. Used to check ports against Tracey's originals.
// Run: npx tsx scripts/compare-original.ts <original.xml> <port-spec.json> <capture.html>
import fs from "node:fs";
import { createRequire } from "node:module";
import { parseSkinXml } from "../src/jcink/xml";
import { renderJcinkSkin } from "../src/render/jcink";
import { assemblePage } from "../src/mock/assemble";

const [originalFile, specFile, captureFile] = process.argv.slice(2);
if (!originalFile || !specFile || !captureFile) {
  console.error("Usage: npx tsx scripts/compare-original.ts <original.xml> <port-spec.json> <capture.html>");
  process.exit(1);
}

const require = createRequire(import.meta.url);
function loadPlaywright(): typeof import("playwright") {
  try {
    return require("playwright");
  } catch {
    return require("/opt/node-tools/node_modules/playwright");
  }
}
const { chromium } = loadPlaywright();

const capture = fs.readFileSync(captureFile, "utf8");
const original = parseSkinXml(fs.readFileSync(originalFile, "utf8"));
const port = renderJcinkSkin(JSON.parse(fs.readFileSync(specFile, "utf8"))).skin;

const PROPS = ["color", "background-color", "border-top-color", "border-left-color", "border-bottom-color", "font-family", "font-size", "opacity"];

// The style collector runs in the page. See scripts/collect-styles.js.
const collectSource = fs.readFileSync(new URL("./collect-styles.js", import.meta.url), "utf8").replace(/^\/\/.*\n/gm, "").trim();
const collect = `(${collectSource})(${JSON.stringify(PROPS)})`;

const browser = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
for (const theme of ["light", "dark"] as const) {
  const results: Record<string, Record<string, string>>[] = [];
  for (const [name, skin] of [["original", original], ["port", port]] as const) {
    const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 900 } });
    // Foundation's original switches themes from localStorage after load.
    await context.addInitScript((dark) => {
      try {
        localStorage.setItem("foundationDarkMode", dark ? "true" : "false");
        localStorage.setItem("mw-theme", dark ? "dark" : "light");
      } catch {}
    }, theme === "dark");
    const page = await context.newPage();
    const html = assemblePage(capture, skin, name === "port" ? { theme } : {});
    // Serve from a pretend address so the page has working storage (needed by theme switches).
    await page.route("https://mock.musewith.test/**", (route) => route.fulfill({ contentType: "text/html", body: html }));
    await page.goto("https://mock.musewith.test/", { waitUntil: "load", timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(400);
    results.push((await page.evaluate(collect)) as Record<string, Record<string, string>>);
    await context.close();
  }
  const [a, b] = results as [Record<string, Record<string, string>>, Record<string, Record<string, string>>];
  console.log(`\n=== ${theme} theme: elements that differ (original -> port) ===`);
  let n = 0;
  for (const key of Object.keys(a)) {
    if (!b[key]) continue;
    const diffs = PROPS.filter((p) => a[key]![p] !== undefined && b[key]![p] !== undefined && a[key]![p] !== b[key]![p]).filter(
      (p) => p !== "font-size", // sizes changed on purpose for the 12px floor
    );
    if (!diffs.length) continue;
    n++;
    console.log(key.replace(/#\d+$/, ""));
    for (const p of diffs) console.log(`    ${p}: ${a[key]![p]}  ->  ${b[key]![p]}`);
  }
  console.log(`(${n} elements differ)`);
}
await browser.close();
