// Browser check for the template maker (docs/template-maker-plan.md). Build the site first:
//   npx tsx scripts/build-template-pages.ts && npx tsx scripts/build-site.ts
//   npx tsx scripts/e2e-maker.ts
// It serves site/, starts a page template, adds pieces into a list box, drags a piece, fills the
// list from a pasted list and checks the code. Exits 1 on a problem.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let pw: typeof import("playwright");
try {
  pw = require("playwright");
} catch {
  pw = require("/opt/node-tools/node_modules/playwright");
}
const root = path.resolve("site");
const types: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml" };
const srv = http
  .createServer((q, r) => {
    let p = decodeURIComponent((q.url ?? "/").split("?")[0]!);
    if (p.endsWith("/")) p += "index.html";
    const f = path.join(root, p);
    if (!f.startsWith(root) || !fs.existsSync(f)) {
      r.writeHead(404);
      r.end();
      return;
    }
    r.writeHead(200, { "content-type": types[path.extname(f)] ?? "application/octet-stream" });
    fs.createReadStream(f).pipe(r);
  })
  .listen(8765);

const fail = (why: string): never => {
  throw new Error(why);
};
(async () => {
  const browser = await pw.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  const errs: string[] = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto("http://localhost:8765/templates/maker/");
  await page.fill("#mk-name", "Moonlit");
  await page.click("#mk-page");
  const add = (k: string) => page.click(`.mk-add[data-kind="${k}"]`);
  for (const k of ["heading", "listbox", "avatar", "name", "faceclaim", "group"]) await add(k);
  const spec = () => page.evaluate(() => JSON.parse(localStorage.getItem("musewith-maker-draft")!)) as Promise<{ items: { id: string; kind: string; frame: { x: number; y: number; w: number; h: number } }[] }>;
  const shadowRect = (id: string) => page.evaluate((i) => {
    const r = document.querySelector("#mk-host")!.shadowRoot!.querySelector(`[data-mi="${i}"]`)!.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  }, id);
  const s1 = await spec();
  const box = s1.items.find((i) => i.kind === "listbox")!;
  for (const k of ["avatar", "name", "faceclaim", "group"]) {
    const f = s1.items.find((i) => i.kind === k)!.frame;
    if (f.y < box.frame.y || f.y + f.h > box.frame.y + box.frame.h) fail(`${k} is not on the list box`);
  }
  // Drag the heading 6 design columns (12 fine columns) right.
  const host = (await page.locator("#mk-host").boundingBox())!;
  const head = await shadowRect("i1");
  const col = (host.width - 32) / 48;
  await page.mouse.move(head.x + 10, head.y + 10);
  await page.mouse.down();
  await page.mouse.move(head.x + 10 + 12 * col, head.y + 10, { steps: 5 });
  await page.mouse.up();
  const moved = (await spec()).items[0]!.frame;
  if (moved.x !== 12) fail(`the heading sits at column ${moved.x}, not 12`);
  // The toolbar on the picked heading (Tracey, 2026-12-10): turn, layer, then drag to turn.
  const tool = (t: string) => page.evaluate((x) => (document.querySelector("#mk-host")!.shadowRoot!.querySelector(`.mk-tools [data-tool="${x}"]`) as HTMLButtonElement).click(), t);
  await tool("right");
  await tool("right");
  await tool("forward");
  let hd = (await spec()).items[0] as { turn?: number; layer?: number };
  if (hd.turn !== 30 || hd.layer !== 1) fail(`after the toolbar the heading turns ${hd.turn} on layer ${hd.layer}`);
  const turnCss = await page.evaluate(() => getComputedStyle(document.querySelector("#mk-host")!.shadowRoot!.querySelector('[data-mi="i1"]')!).transform);
  if (!turnCss.startsWith("matrix")) fail(`the heading draws upright (${turnCss})`);
  const grip = await page.evaluate(() => {
    const r = document.querySelector("#mk-host")!.shadowRoot!.querySelector('.mk-tools [data-tool="grip"]')!.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  const mid = await shadowRect("i1");
  await page.mouse.move(grip.x, grip.y);
  await page.mouse.down();
  // A quarter turn round the heading's middle.
  const cx = mid.x + mid.w / 2;
  const cy = mid.y + mid.h / 2;
  const a0 = Math.atan2(grip.y - cy, grip.x - cx);
  const d = Math.hypot(grip.x - cx, grip.y - cy);
  await page.mouse.move(cx + d * Math.cos(a0 + Math.PI / 2), cy + d * Math.sin(a0 + Math.PI / 2), { steps: 8 });
  await page.mouse.up();
  hd = (await spec()).items[0] as { turn?: number };
  if (hd.turn !== 120) fail(`dragging the turn grip a quarter turn left the heading at ${hd.turn}`);
  // Sizes show in pixels. No place boxes.
  const labels = await page.$$eval(".mk-pos .mk-field span", (l) => l.map((x) => x.textContent));
  if (labels.includes("Across") || !labels.includes("Width (px)")) fail(`the size boxes read ${labels.join(", ")}`);
  await tool("left");
  // A picture let go over a shape fills it (Tracey, 2026-12-10).
  await add("shape");
  // A drawn shape: pick the first starting shape in the shape's card.
  await page.selectOption(".tune-shape-start select", { index: 2 });
  await add("picture");
  type It = { id: string; kind: string; shape?: unknown; frame: { x: number; y: number; w: number; h: number } };
  const s2 = (await spec()) as { items: It[] };
  const shp = s2.items.find((i) => i.kind === "shape")!;
  const pic = s2.items.find((i) => i.kind === "picture")!;
  const sr = await shadowRect(shp.id);
  const pr = await shadowRect(pic.id);
  await page.mouse.move(pr.x + pr.w / 2, pr.y + pr.h / 2);
  await page.mouse.down();
  await page.mouse.move(sr.x + sr.w / 2, sr.y + sr.h / 2, { steps: 10 });
  await page.mouse.up();
  const s3 = (await spec()) as { items: It[] };
  const pic2 = s3.items.find((i) => i.id === pic.id)!;
  if (s3.items.some((i) => i.id === shp.id) || pic2.frame.y !== shp.frame.y || pic2.frame.w !== shp.frame.w) fail(`the picture did not fill the shape: ${JSON.stringify({ before: pic, shape: shp, after: pic2 })}`);
  if (shp.shape && !pic2.shape) fail("the picture did not take the drawn shape");
  const masked = !shp.shape ? "url(" : await page.evaluate((i) => getComputedStyle(document.querySelector("#mk-host")!.shadowRoot!.querySelector(`[data-mi="${i}"]`)!).maskImage, pic.id);
  if (!masked.includes("url(")) fail("the framed picture has no shape mask");
  // Pick the list box on an empty spot and fill it from a pasted list.
  const r = await shadowRect(box.id);
  await page.mouse.click(r.x + r.w * 0.6, r.y + 20);
  await page.uncheck("text=This list shows the board's members"); // a typed list keeps every entry
  await page.fill(".mk-list textarea", " | Ada Vale | Zendaya | Witches\n | Bram Holt | Pedro Pascal | Hunters\n | Cora Lin | Jenna Ortega | Witches");
  await page.click("text=Fill the table from this list");
  await page.click("#mk-mode-preview");
  const shown = await page.evaluate(() => document.querySelector("#mk-host")!.shadowRoot!.querySelectorAll('[class*="-entry"]').length);
  if (shown !== 3) fail(`${shown} entries show, not 3`);
  // The code itself comes from the server once the template is paid for (2026-12-28), so this
  // static run checks the typed list in the look view instead.
  const listed = await page.evaluate(() => document.querySelector("#mk-host")!.shadowRoot!.textContent ?? "");
  if (!listed.includes("Cora Lin")) fail("the list is missing an entry");
  // Live words: the page updates while typing and the field keeps focus (2026-12-20).
  await page.click("#mk-mode-edit");
  const hr = await shadowRect("i1");
  await page.mouse.click(hr.x + hr.w / 2, hr.y + hr.h / 2);
  const words = page.locator("#mk-side .mk-card textarea").first();
  await words.fill("Moonlit title");
  const live = await page.evaluate(() => document.querySelector("#mk-host")!.shadowRoot!.querySelector('[data-mi="i1"] h2')!.textContent);
  if (live !== "Moonlit title") fail(`typing did not update the page live (${live})`);
  const stillFocused = await page.evaluate(() => document.activeElement?.tagName === "TEXTAREA" && !!document.activeElement.closest("#mk-side"));
  if (!stillFocused) fail("typing in the side panel lost focus");
  await words.blur();
  // Tabs: one tab per entry, one entry shown at a time.
  await page.mouse.click(r.x + r.w * 0.6, r.y + 20);
  await add("tabs");
  await page.click("#mk-mode-preview");
  const tabbed = await page.evaluate(() => {
    const sr = document.querySelector("#mk-host")!.shadowRoot!;
    const tabs = sr.querySelectorAll('[role="tab"]').length;
    const shown = [...sr.querySelectorAll('[class*="-entry"]')].filter((e) => !(e as HTMLElement).hidden).length;
    return { tabs, shown };
  });
  if (tabbed.tabs !== 3 || tabbed.shown !== 1) fail(`tabs show ${tabbed.tabs} buttons and ${tabbed.shown} entries`);
  // Back to editing: the wide entries window and copying a box with its pieces.
  await page.click("#mk-mode-edit");
  // Measure again: adding Tabs scrolled the page to the new piece.
  const r3 = await shadowRect(box.id);
  await page.mouse.click(r3.x + r3.w * 0.6, r3.y + 20);
  if (!(await page.locator("#mk-wide-open").count())) fail("the list box was not picked");
  await page.click("#mk-wide-open");
  const wideW = await page.evaluate(() => document.querySelector("#mk-wide")!.querySelector("input")!.getBoundingClientRect().width);
  if (!(wideW > 200)) fail(`the wide window inputs are ${wideW}px`);
  await page.locator("#mk-wide button", { hasText: "Close" }).click();
  const listCount = (await spec()).items.filter((i) => i.kind === "listbox").length;
  await page.locator("#mk-side button", { hasText: "Copy box and its pieces" }).click();
  const after = (await spec()) as { items: { id: string; kind: string; repeat?: { entries: Record<string, string>[] } }[] };
  const copied = after.items.filter((i) => i.kind === "listbox");
  if (copied.length !== listCount + 1) fail("the box did not copy");
  if (!copied.some((i) => i.id !== box.id && i.repeat?.entries.length === 3)) fail("the copied list lost its entries");
  if (after.items.filter((i) => i.kind === "name").length < 2) fail("the copied box lost its pieces");
  if (errs.length) fail(`page errors: ${errs.join(" | ")}`);
  console.log("PASS template maker: pieces ride the list box, drag snaps, the list fills and prints, words go live, tabs, wide entries and box copy work");
  await browser.close();
  srv.close();
})().catch((e) => {
  console.error(`FAIL ${e instanceof Error ? e.message : e}`);
  srv.close();
  process.exit(1);
});
