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
  // Drag the heading 6 columns right.
  const host = (await page.locator("#mk-host").boundingBox())!;
  const head = await shadowRect("i1");
  const col = (host.width - 32) / 24;
  await page.mouse.move(head.x + 10, head.y + 10);
  await page.mouse.down();
  await page.mouse.move(head.x + 10 + 6 * col, head.y + 10, { steps: 5 });
  await page.mouse.up();
  const moved = (await spec()).items[0]!.frame;
  if (moved.x !== 6) fail(`the heading sits at column ${moved.x}, not 6`);
  // Pick the list box on an empty spot and fill it from a pasted list.
  const r = await shadowRect(box.id);
  await page.mouse.click(r.x + r.w * 0.6, r.y + 20);
  await page.fill(".mk-list textarea", " | Ada Vale | Zendaya | Witches\n | Bram Holt | Pedro Pascal | Hunters\n | Cora Lin | Jenna Ortega | Witches");
  await page.click("text=Fill the table from this list");
  await page.click("#mk-view");
  const shown = await page.evaluate(() => document.querySelector("#mk-host")!.shadowRoot!.querySelectorAll('[class*="-entry"]').length);
  if (shown !== 3) fail(`${shown} entries show, not 3`);
  await page.click("#mk-get");
  const code = await page.inputValue("#mk-code-out");
  if (!code.includes("Cora Lin") || !code.startsWith("<style>")) fail("the code is missing the list");
  if (errs.length) fail(`page errors: ${errs.join(" | ")}`);
  console.log("PASS template maker: pieces ride the list box, drag snaps, the list fills and prints");
  await browser.close();
  srv.close();
})().catch((e) => {
  console.error(`FAIL ${e instanceof Error ? e.message : e}`);
  srv.close();
  process.exit(1);
});
