// Acceptance scenarios for the drag and drop editor (editor rebuild, plan sections 4 and M7).
// Serves site/ on a free port, opens the builder at 1440 by 900 in Playwright and drags pieces
// the way a buyer does: hover a piece, take the grip from the overlay's shadow root, move in 12
// steps, release. Each scenario checks the saved draft spec, not pixels, and ends with Undo,
// which must put the spec back as it was.
//
// Run: npm run build:site, then npx tsx scripts/e2e-editor.ts [--only S1,S2]
// Prints PASS or FAIL per scenario. Exits 1 on any failure.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import type { AddressInfo } from "node:net";
import { createRequire } from "node:module";
import type { Browser, Frame, Page } from "playwright";

// Playwright is preinstalled in cloud sessions (same loader as scripts/gallery.ts).
const require = createRequire(import.meta.url);
function loadPlaywright(): typeof import("playwright") {
  try {
    return require("playwright");
  } catch {
    return require("/opt/node-tools/node_modules/playwright");
  }
}

const ROOT = path.resolve("site");
const TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2" };

function serve(): Promise<http.Server> {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://x");
    // The Worker's routes: a visitor with no account.
    if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth/")) {
      res.writeHead(401, { "content-type": "application/json" }).end('{"error":"not logged in"}');
      return;
    }
    let file = path.join(ROOT, decodeURIComponent(url.pathname));
    if (!file.startsWith(ROOT)) return void res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) return void res.writeHead(404).end();
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

type Spec = { parts: Record<string, { part: string; slots?: Record<string, { pieces: { id: string; cell?: { c: number; w: number; r: number; h: number } }[]; grid?: unknown }> }> };

// ---------- Helpers ----------

class Builder {
  constructor(
    readonly page: Page,
    readonly base: string,
  ) {}

  // The frame on screen (the stage keeps a hidden one for the next render).
  async frame(): Promise<{ frame: Frame; x: number; y: number; scale: number }> {
    const handle = await this.page.waitForSelector('.pv-fit > iframe:not([style*="visibility: hidden"])');
    const box = (await handle.boundingBox())!;
    const width = await handle.evaluate((f) => (f as HTMLIFrameElement).offsetWidth);
    const frame = (await handle.contentFrame())!;
    return { frame, x: box.x, y: box.y, scale: box.width / width };
  }

  // Waits until the shown frame is a fresh one whose runtime is up.
  async settle(): Promise<void> {
    await this.page.waitForTimeout(300);
    for (let i = 0; i < 50; i++) {
      const { frame } = await this.frame();
      if (await frame.evaluate(() => !!document.querySelector("mw-overlay")).catch(() => false)) return;
      await this.page.waitForTimeout(100);
    }
    throw new Error("the preview never showed");
  }

  async open(): Promise<void> {
    await this.page.goto(`${this.base}/skin-builder/preview/`);
    await this.page.evaluate(() => localStorage.setItem("musewith-preview-tips", "seen"));
    await this.page.reload();
    await this.settle();
  }

  // A piece's box in page pixels, scrolled into view first.
  async rectOf(address: string): Promise<{ x: number; y: number; w: number; h: number }> {
    const r = await (await this.frame()).frame.evaluate((a) => {
      const [attr, v] = a.startsWith("grid:") ? ["data-mw-grid", a.slice(5)] : ["data-mw-piece", a];
      const el = [...document.querySelectorAll(`[${attr}]`)].find((e) => e.getAttribute(attr) === v);
      if (!el) return null;
      const now = el.getBoundingClientRect();
      if (now.top < 0 || now.bottom > innerHeight) el.scrollIntoView({ block: "center" });
      const b = el.getBoundingClientRect();
      return { x: b.left, y: b.top, w: b.width, h: b.height };
    }, address);
    if (!r) throw new Error(`no piece ${address} on the page`);
    await this.page.waitForTimeout(150);
    // Scrolling inside the frame can scroll the builder page too, so measure the frame again.
    const { frame, x, y, scale } = await this.frame();
    const again = await frame.evaluate((a) => {
      const [attr, v] = a.startsWith("grid:") ? ["data-mw-grid", a.slice(5)] : ["data-mw-piece", a];
      const el = [...document.querySelectorAll(`[${attr}]`)].find((e) => e.getAttribute(attr) === v)!;
      const b = el.getBoundingClientRect();
      return { x: b.left, y: b.top, w: b.width, h: b.height };
    }, address);
    return { x: x + again.x * scale, y: y + again.y * scale, w: again.w * scale, h: again.h * scale };
  }

  // Hover the piece, take its grip and move in 12 steps to `to` (page pixels from the target
  // piece's box), then release.
  async dragPiece(address: string, to: (r: { x: number; y: number; w: number; h: number }) => { x: number; y: number }, toPiece: string): Promise<void> {
    // Measure the target first: bringing it into view may scroll.
    await this.rectOf(toPiece);
    const r = await this.rectOf(address);
    await this.page.mouse.move(r.x + r.w / 2, r.y + Math.min(r.h / 2, 12));
    await this.page.waitForTimeout(100);
    const { frame, x, y, scale } = await this.frame();
    const grip = await frame.evaluate(() => {
      const b = document.querySelector("mw-overlay")?.shadowRoot?.getElementById("grip");
      if (!b || getComputedStyle(b).display === "none") return null;
      const g = b.getBoundingClientRect();
      return { x: g.left + g.width / 2, y: g.top + g.height / 2 };
    });
    if (!grip) throw new Error(`no grip on ${address}`);
    const target = to(await this.rectOf(toPiece));
    await this.page.mouse.move(x + grip.x * scale, y + grip.y * scale);
    await this.page.mouse.down();
    await this.page.mouse.move(target.x, target.y, { steps: 12 });
    await this.page.mouse.up();
  }

  // Click a piece in the preview: its card opens in the panel.
  async pick(address: string): Promise<void> {
    const r = await this.rectOf(address);
    await this.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2);
    await this.page.waitForSelector(".tune-inspect-place .tune-slot");
  }

  // A control in the picked piece's arrangement card, then wait for the new frame.
  async card(selector: string): Promise<void> {
    await this.page.click(`.tune-inspect-place ${selector}`);
    await this.settle();
  }

  async draft(): Promise<string | null> {
    await this.page.waitForTimeout(500);
    return this.page.evaluate(() => localStorage.getItem("musewith-preview-draft"));
  }

  // The draft the builder keeps 400 ms after a change.
  async spec(): Promise<Spec> {
    await this.page.waitForTimeout(500);
    const d = await this.page.evaluate(() => localStorage.getItem("musewith-preview-draft"));
    if (!d) throw new Error("no draft saved");
    return JSON.parse(d).spec as Spec;
  }

  async undo(): Promise<void> {
    await this.page.click("#pv-undo");
    await this.settle();
  }
}

const ids = (s: Spec, section: string, slot: string) => s.parts[section]?.slots?.[slot]?.pieces.map((p) => p.id) ?? null;

function expectEqual(what: string, got: unknown, want: unknown): void {
  if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
}

// ---------- Scenarios ----------

// S1, second half: with Place freely on in branding, Staff team shares the search bar's row.
async function s1Free(b: Builder): Promise<void> {
  await b.pick("header/branding/search");
  await b.card(".tune-slot-free input");
  for (let i = 0; i < 6; i++) await b.card('button[aria-label="Width down"]');
  // The right half of the search bar's row.
  const grid = await b.rectOf("grid:header/branding");
  await b.dragPiece("header/info/staff", (r) => ({ x: grid.x + grid.w * 0.8, y: r.y + r.h / 2 }), "header/branding/search");
  const s = await b.spec();
  const cells = s.parts.header!.slots!.branding!.pieces;
  const search = cells.find((p) => p.id === "search")?.cell;
  const staff = cells.find((p) => p.id === "staff")?.cell;
  if (!search || !staff) throw new Error(`branding holds ${JSON.stringify(cells.map((p) => p.id))}`);
  expectEqual("same row", staff.r, search.r);
  expectEqual("staff after search", staff.c > search.c + search.w - 1, true);
  expectEqual("info", ids(s, "header", "info"), ["quicklinks"]);
  await b.undo();
  const back = await b.spec();
  expectEqual("after Undo, info", ids(back, "header", "info") ?? ["quicklinks", "staff"], ["quicklinks", "staff"]);
  expectEqual("after Undo, branding", ids(back, "header", "branding"), ["boardname", "tagline", "search"]);
}

type Scenario = { id: string; name: string; run: (b: Builder) => Promise<void> };

const SCENARIOS: Scenario[] = [
  {
    id: "S1",
    name: "Foundation header: Staff team beside the search bar, in order and placed freely",
    async run(b) {
      await b.dragPiece("header/info/staff", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h * 0.8 }), "header/branding/search");
      const s = await b.spec();
      expectEqual("branding", ids(s, "header", "branding"), ["boardname", "tagline", "search", "staff"]);
      expectEqual("info", ids(s, "header", "info"), ["quicklinks"]);
      await b.undo();
      const back = await b.spec();
      expectEqual("after Undo, branding", ids(back, "header", "branding") ?? ["boardname", "tagline", "search"], ["boardname", "tagline", "search"]);
      expectEqual("after Undo, info", ids(back, "header", "info") ?? ["quicklinks", "staff"], ["quicklinks", "staff"]);
      await s1Free(b);
    },
  },
  {
    id: "S2",
    name: "Foundation header: the search bar under Quick Links",
    async run(b) {
      await b.dragPiece("header/branding/search", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h + 4 }), "header/info/quicklinks");
      const s = await b.spec();
      expectEqual("info", ids(s, "header", "info"), ["quicklinks", "search", "staff"]);
      expectEqual("branding", ids(s, "header", "branding"), ["boardname", "tagline"]);
      await b.undo();
      const back = await b.spec();
      expectEqual("after Undo, branding", ids(back, "header", "branding") ?? ["boardname", "tagline", "search"], ["boardname", "tagline", "search"]);
      expectEqual("after Undo, info", ids(back, "header", "info") ?? ["quicklinks", "staff"], ["quicklinks", "staff"]);
    },
  },
  {
    id: "S8",
    name: "Release a piece over empty page background",
    async run(b) {
      // The far left edge of the page, beside the forum list: no spot there.
      const fit = (await b.page.locator("#pv-fit").boundingBox())!;
      await b.dragPiece("header/info/staff", () => ({ x: fit.x + 3, y: fit.y + fit.height - 20 }), "header/info/staff");
      expectEqual("draft", await b.draft(), null);
      expectEqual("Undo disabled", await b.page.isDisabled("#pv-undo"), true);
    },
  },
];

async function main(): Promise<void> {
  const only = process.argv.includes("--only") ? new Set(process.argv[process.argv.indexOf("--only") + 1]!.split(",")) : null;
  const list = SCENARIOS.filter((s) => !only || only.has(s.id));
  if (only) for (const id of only) if (!SCENARIOS.some((s) => s.id === id)) throw new Error(`no scenario ${id}`);
  const server = await serve();
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  let browser: Browser | null = null;
  let failed = 0;
  try {
    browser = await loadPlaywright().chromium.launch();
    for (const sc of list) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      try {
        const b = new Builder(page, base);
        await b.open();
        await sc.run(b);
        if (errors.length) throw new Error(`page errors: ${errors.join(" | ")}`);
        console.log(`PASS ${sc.id} ${sc.name}`);
      } catch (e) {
        failed++;
        console.log(`FAIL ${sc.id} ${sc.name}: ${(e as Error).message}`);
      } finally {
        await ctx.close();
      }
    }
  } finally {
    await browser?.close();
    server.close();
  }
  process.exit(failed ? 1 : 0);
}

void main();
