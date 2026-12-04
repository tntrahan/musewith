// Free templates checker.
// Usage: node templates/tools/check.mjs templates/<type>/<name>/template.html [more files...]
// For each template it:
//   1. renders it at desktop (1280px) and phone (375px) width
//   2. runs the repo's rendered contrast check (scripts/rendered-contrast.js)
//   3. checks the 12px font floor and sideways scrolling at phone width
//   4. writes preview.png next to the template: desktop on the left, phone on the right
//   5. looks for smiley codes and (c), (r), (tm). Jcink turns them into <img> tags inside posts, even
//      inside <style> and <script>, in any letter case. One broken `b)` stops a script.
//   6. fails on any backslash (Jcink posts turn \ into &#092;) and on characters outside
//      plain ASCII inside <style> or <script> (Jcink may turn them into &#183; style codes,
//      which CSS and JS show as literal text). Plain page text may use them.
// Exit code 1 if any template fails a check.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require("playwright"); } catch { playwright = require("/opt/node-tools/node_modules/playwright"); }

const root = resolve(dirname(new URL(import.meta.url).pathname), "../..");
const contrastFn = readFileSync(join(root, "scripts/rendered-contrast.js"), "utf8");

// Every visible text element must compute to 12px or more.
const fontFloor = () => {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (el.closest("[aria-hidden='true']")) continue;
    if (parseFloat(cs.fontSize) < 12) out.push({ text: t.textContent.trim().slice(0, 30), size: cs.fontSize });
  }
  // Inputs and their placeholders count too.
  for (const i of document.querySelectorAll("input, select, button")) {
    const cs = getComputedStyle(i);
    if (parseFloat(cs.fontSize) < 12) out.push({ text: "<" + i.tagName.toLowerCase() + ">", size: cs.fontSize });
  }
  return out;
};

const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
// Smiley codes from the test board's legend (act=legends&CODE=emoticons, 2026-12-04),
// plus 8) from Jcink's older default set. A code counts when no letter or digit sits
// right before or after it, which matches what the board converted.
const SMILEY_CODES = ["<_<", "-_-", ":(", ":)", ":D", ":P", ":o", ";)", "B)", "8)", "^_^",
  ":angry:", ":blink:", ":huh:", ":lol:", ":mellow:", ":ph34r:", ":rolleyes:", ":unsure:", ":wacko:", ":wub:"];
// Jcink also turns (c), (r) and (tm) into the symbols, in any letter case and anywhere.
const SYMBOL_CODES = ["(c)", "(r)", "(tm)"];
function findSmilies(text) {
  const hits = [];
  text.split("\n").forEach((line, i) => {
    for (const code of SMILEY_CODES) {
      const esc = code.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`, "i");
      if (re.test(line)) hits.push(`line ${i + 1}: ${code}`);
    }
  });
  text.split("\n").forEach((line, i) => {
    for (const code of SYMBOL_CODES) if (line.toLowerCase().includes(code)) hits.push(`line ${i + 1}: ${code}`);
  });
  return hits;
}

const browser = await playwright.chromium.launch(proxy ? { proxy: { server: proxy } } : {});
let failed = false;

for (const file of process.argv.slice(2)) {
  const path = resolve(file);
  // Post templates carry [dohtml] tags and no <html>. Strip the tags and show the
  // template on a plain grey page, the way it sits inside a skin's post area.
  let html = readFileSync(path, "utf8").replace(/\[\/?dohtml\]/gi, "");
  if (!/<html/i.test(html)) {
    html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;padding:24px 10px;background:#d9d9d9">${html}</body></html>`;
  }
  const shots = {};
  const report = [];
  const smilies = findSmilies(readFileSync(path, "utf8"));
  const raw = readFileSync(path, "utf8");
  const bad = [];
  raw.split("\n").forEach((line, i) => { if (line.includes("\\")) bad.push(`line ${i + 1}: backslash`); });
  for (const m of raw.matchAll(/<(style|script)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const start = raw.slice(0, m.index).split("\n").length;
    m[2].split("\n").forEach((line, i) => { if (/[^\x00-\x7F]/.test(line)) bad.push(`line ${start + i}: non-ASCII in <${m[1]}>`); });
  }
  if (bad.length) { failed = true; report.push(`JCINK POST FAIL (changed when posted) ${JSON.stringify(bad)}`); }
  if (smilies.length) { failed = true; report.push(`SMILEY CODE FAIL (Jcink turns these into images) ${JSON.stringify(smilies)}`); }
  for (const [label, width] of [["desktop", 1280], ["phone", 375]]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const contrast = await page.evaluate(`(${contrastFn})()`);
    const floor = await page.evaluate(fontFloor);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const fails = contrast.filter((c) => !c.overImage);
    const look = contrast.filter((c) => c.overImage);
    if (fails.length) { failed = true; report.push(`${label}: CONTRAST FAIL ${JSON.stringify(fails)}`); }
    if (look.length) report.push(`${label}: check by eye (text over image) ${JSON.stringify(look)}`);
    if (floor.length) { failed = true; report.push(`${label}: FONT FLOOR FAIL ${JSON.stringify(floor)}`); }
    if (overflow > 0) { failed = true; report.push(`${label}: SIDEWAYS SCROLL by ${overflow}px`); }
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    const buf = await page.screenshot({ clip: { x: 0, y: 0, width, height: Math.min(h, label === "desktop" ? 1500 : 2400) } });
    shots[label] = buf.toString("base64");
    await page.close();
  }
  // Compose the preview: desktop left, phone right.
  const tmp = mkdtempSync(join(tmpdir(), "tpl-"));
  const compose = join(tmp, "c.html");
  writeFileSync(compose, `<!doctype html><body style="margin:0;background:#1e1e22;font:14px sans-serif;color:#eee">
<div style="display:flex;gap:24px;padding:24px;align-items:flex-start">
<figure style="margin:0"><figcaption style="margin-bottom:8px">Desktop 1280px</figcaption><img style="width:900px;display:block" src="data:image/png;base64,${shots.desktop}"></figure>
<figure style="margin:0"><figcaption style="margin-bottom:8px">Phone 375px</figcaption><img style="width:375px;display:block" src="data:image/png;base64,${shots.phone}"></figure>
</div></body>`);
  const page = await browser.newPage({ viewport: { width: 1348, height: 800 }, deviceScaleFactor: 1 });
  await page.goto("file://" + compose);
  await page.screenshot({ path: join(dirname(path), "preview.png"), fullPage: true });
  await page.close();
  console.log(`\n${file}\n  ${report.length ? report.join("\n  ") : "all checks passed"}`);
}
await browser.close();
process.exit(failed ? 1 : 0);
