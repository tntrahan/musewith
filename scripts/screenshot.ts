// Screenshots a skin on captured pages, at 375, 768 and 1280px, in both themes.
// Run: npx tsx scripts/screenshot.ts <spec.json> <capture.html> [out-dir] [--ads]
// Example: npx tsx scripts/screenshot.ts library/specs/foundation.json reference/captures/topic.html shots
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { renderJcinkSkin } from "../src/render/jcink";
import { assemblePage } from "../src/mock/assemble";

const args = process.argv.slice(2);
const ads = args.includes("--ads");
const [specFile, captureFile, outDir = "shots"] = args.filter((a) => !a.startsWith("--"));
if (!specFile || !captureFile) {
  console.error("Usage: npx tsx scripts/screenshot.ts <spec.json> <capture.html> [out-dir] [--ads]");
  process.exit(1);
}

// Playwright comes preinstalled in Claude Code cloud sessions, outside this project.
// Elsewhere (GitHub Actions, a laptop) install it normally and the first require works.
const require = createRequire(import.meta.url);
function loadPlaywright(): typeof import("playwright") {
  try {
    return require("playwright");
  } catch {
    return require("/opt/node-tools/node_modules/playwright");
  }
}
const { chromium } = loadPlaywright();

const skin = renderJcinkSkin(JSON.parse(fs.readFileSync(specFile, "utf8"))).skin;
const capture = fs.readFileSync(captureFile, "utf8");
const page = path.basename(captureFile, ".html");
fs.mkdirSync(outDir, { recursive: true });

// Go through the session's HTTPS proxy when there is one, so fonts and images can load.
const proxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy;
const browser = await chromium.launch(proxyUrl ? { proxy: { server: proxyUrl } } : {});
const context = await browser.newContext({ ignoreHTTPSErrors: true });
for (const theme of ["light", "dark"] as const) {
  const html = assemblePage(capture, skin, { theme, ads });
  const tab = await context.newPage();
  for (const width of [375, 768, 1280]) {
    await tab.setViewportSize({ width, height: 900 });
    await tab.setContent(html, { waitUntil: "load", timeout: 30000 }).catch(() => {});
    // Skins that set the page to full-window height scroll inside the body, which a
    // full-page shot misses. Grow the window to the content's height instead.
    const height = await tab.evaluate(() =>
      Math.max(document.body.scrollHeight, document.documentElement.scrollHeight, ...Array.from(document.querySelectorAll("#wrapper, #innerwrapper")).map((e) => (e as HTMLElement).scrollHeight + (e as HTMLElement).offsetTop)),
    );
    await tab.setViewportSize({ width, height: Math.min(Math.max(height, 900), 8000) });
    await tab.waitForTimeout(300);
    const file = path.join(outDir, `${page}-${theme}-${width}${ads ? "-ads" : ""}.png`);
    await tab.screenshot({ path: file, fullPage: true });
    console.log(`Saved ${file}`);
  }
  await tab.close();
}
await browser.close();
