// Acceptance scenarios for the drag and drop editor (editor rebuild, plan sections 4 and M7).
// Serves site/ on a free port, opens the builder at 1440 by 900 in Playwright and drags pieces
// the way a buyer does: hover a piece, take the grip from the overlay's shadow root, move in 12
// steps, release. Each scenario checks the saved draft spec, not pixels, and ends with Undo,
// which must put the spec back as it was.
//
// Run: npm run build:site, then npx tsx scripts/e2e-editor.ts [--only S1,S2]. E2E_SLOW=4 slows
// the page down 4 times, to catch timing slips before CI does.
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

type Cell = { c: number; w: number; r: number; h: number };
type Spec = { specVersion?: number; parts: Record<string, { part: string; slots?: Record<string, { pieces: { id: string; entry?: unknown; cell?: Cell }[]; held?: { id: string }[]; grid?: unknown }> }> };

// The base skin buyers start from, as the page has it.
const BASE = (JSON.parse(fs.readFileSync(path.join(ROOT, "skin-builder/preview/pack/specs.json"), "utf8")) as { id: string; spec: Spec }[]).find((x) => x.id === "foundation")!;

// The same skin with the Hero header, for the scenarios the Hero needs. It goes in as a draft,
// which the page reads (and migrates) the way it reads a buyer's.
const HERO: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.header = { part: "header.hero", modifiers: {} } as Spec["parts"][string];
  return s;
})();

// JSON with sorted keys, so two specs compare by content.
const canon = (x: unknown): string =>
  JSON.stringify(x, (_k, v: unknown) => (v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v));

type Tool = "grip" | "tab" | "resize";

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

  // Waits until the shown frame holds the newest render (the stage builds the next one in a
  // hidden frame, so the old frame stays on screen meanwhile) and nothing changes for 400 ms.
  async settle(): Promise<void> {
    await this.page.waitForTimeout(300);
    let last = "";
    let calm = 0;
    for (let i = 0; i < 150; i++) {
      const now = await this.gens().catch(() => "");
      const [shown, newest] = now.split(" ");
      if (now && shown === newest && now === last) calm++;
      else calm = 0;
      if (calm >= 4) return;
      last = now;
      await this.page.waitForTimeout(100);
    }
    throw new Error("the preview never settled");
  }

  // "<shown gen> <newest gen>", from both frames' boot data, once the shown one's runtime is up.
  private async gens(): Promise<string> {
    const { frame } = await this.frame();
    const shown = await frame.evaluate(() => (document.querySelector("mw-overlay") ? ((window as unknown as { __MW?: { gen: number } }).__MW?.gen ?? -1) : -1));
    if (shown < 0) return "";
    let newest = shown;
    for (const f of await this.page.$$(".pv-fit > iframe")) {
      const g = await (await f.contentFrame())?.evaluate(() => (window as unknown as { __MW?: { gen: number } }).__MW?.gen ?? -1).catch(() => -1);
      if (g !== undefined && g > newest) newest = g;
    }
    return `${shown} ${newest}`;
  }

  // The spec the scenario starts from: the base skin, or the draft it seeded.
  start: Spec = BASE.spec;

  async open(seed?: Spec): Promise<void> {
    await this.page.goto(`${this.base}/skin-builder/preview/`);
    await this.page.evaluate((d) => {
      localStorage.setItem("musewith-preview-tips", "seen");
      if (d) localStorage.setItem("musewith-preview-draft", d);
    }, seed ? JSON.stringify({ base: BASE.id, name: "", spec: seed }) : null);
    if (seed) this.start = seed;
    await this.page.reload();
    await this.settle();
  }

  // The addresses of every piece whose address starts with `prefix`, in page order.
  async pieces(prefix: string): Promise<string[]> {
    const { frame } = await this.frame();
    return frame.evaluate((p) => [...new Set([...document.querySelectorAll("[data-mw-piece]")].map((e) => e.getAttribute("data-mw-piece")!).filter((a) => a.startsWith(p)))], prefix);
  }

  // Hover `hover` at `at` (its center by default), then press one of the overlay's tools.
  // Returns where the pointer is, in page pixels. The caller moves and releases.
  async grab(hover: string, tool: Tool = "grip", at?: (r: { x: number; y: number; w: number; h: number }) => { x: number; y: number }): Promise<{ x: number; y: number }> {
    const r = await this.rectOf(hover);
    const p = at ? at(r) : { x: r.x + r.w / 2, y: r.y + r.h / 2 };
    await this.page.mouse.move(p.x, p.y);
    await this.page.mouse.move(p.x + 1, p.y + 1);
    await this.page.waitForTimeout(100);
    const { frame, x, y, scale } = await this.frame();
    const g = await frame.evaluate((id) => {
      const b = document.querySelector("mw-overlay")?.shadowRoot?.getElementById(id);
      if (!b || getComputedStyle(b).display === "none") return null;
      const r = b.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }, tool);
    if (!g) throw new Error(`no ${tool} on ${hover}`);
    const at2 = { x: x + g.x * scale, y: y + g.y * scale };
    await this.page.mouse.move(at2.x, at2.y);
    await this.page.mouse.down();
    return at2;
  }

  // A grid's columns and rows in page pixels (rows as drawn, before a drag adds spare ones).
  async grid(address: string): Promise<{ x: number; y: number; w: number; h: number; col: number; rows: number[] }> {
    const r = await this.rectOf(`grid:${address}`);
    const { frame, scale } = await this.frame();
    const t = await frame.evaluate((a) => {
      const el = [...document.querySelectorAll("[data-mw-grid]")].find((e) => e.getAttribute("data-mw-grid") === a)!;
      const cs = getComputedStyle(el);
      return { cols: cs.gridTemplateColumns.split(" ").map(parseFloat), rows: cs.gridTemplateRows.split(" ").map(parseFloat), gap: parseFloat(cs.columnGap) || 0, rgap: parseFloat(cs.rowGap) || 0 };
    }, address);
    const rows: number[] = [];
    let top = r.y;
    for (const h of t.rows) {
      rows.push(top + (h * scale) / 2);
      top += (h + t.rgap) * scale;
    }
    return { ...r, col: ((t.cols[0] ?? 0) + t.gap) * scale, rows };
  }

  // Drag a chip from the Add pieces drawer to `to` (page pixels).
  async chip(text: string, to: () => Promise<{ x: number; y: number }>): Promise<void> {
    if (!(await this.page.isVisible("#pv-drawer"))) await this.page.click("#pv-add");
    const chip = this.page.locator("#pv-drawer .pv-chip", { hasText: text }).first();
    const target = await to();
    const c = (await chip.boundingBox())!;
    await this.page.mouse.move(c.x + c.width / 2, c.y + c.height / 2);
    await this.page.mouse.down();
    await this.page.mouse.move(target.x, target.y, { steps: 12 });
    await this.page.mouse.up();
    await this.settle();
  }

  // Undo `n` steps, then the spec must equal the one the scenario started from.
  async undoAll(n: number): Promise<void> {
    for (let i = 0; i < n; i++) await this.undo();
    expectEqual("Undo enabled at the start", await this.page.isDisabled("#pv-undo"), true);
    const back = await this.spec();
    if (canon(back) !== canon(this.start)) throw new Error(`after Undo the spec differs from the start: ${diff(back, this.start)}`);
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
  // Waits for the preview to settle first, so the draft holds the last change.
  async spec(): Promise<Spec> {
    await this.settle();
    for (let i = 0; i < 30; i++) {
      const d = await this.page.evaluate(() => localStorage.getItem("musewith-preview-draft"));
      if (d) return JSON.parse(d).spec as Spec;
      await this.page.waitForTimeout(100);
    }
    throw new Error("no draft saved");
  }

  // A grid piece's cell as the frame has it (the library's starting cells when the spec has none).
  async cellNow(slot: string, id: string): Promise<Cell> {
    const { frame } = await this.frame();
    const cell = await frame.evaluate(([s, i]) => (window as unknown as { __MW: { slots: Record<string, { cells?: { id: string; cell: unknown }[] }> } }).__MW.slots[s!]?.cells?.find((c) => c.id === i)?.cell, [slot, id]);
    if (!cell) throw new Error(`no cell for ${slot}/${id}`);
    return cell as Cell;
  }

  async undo(): Promise<void> {
    await this.page.click("#pv-undo");
    await this.settle();
  }
}

const ids = (s: Spec, section: string, slot: string) => s.parts[section]?.slots?.[slot]?.pieces.map((p) => p.id) ?? null;

// The first place two specs differ, for a failure message.
function diff(a: unknown, b: unknown, at = "spec"): string {
  if (canon(a) === canon(b)) return "";
  if (a && b && typeof a === "object" && typeof b === "object") {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const d = diff((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], `${at}.${k}`);
      if (d) return d;
    }
  }
  return `${at}: ${JSON.stringify(a)} vs ${JSON.stringify(b)}`;
}

const pieceOf = (s: Spec, section: string, slot: string, id: string) => s.parts[section]?.slots?.[slot]?.pieces.find((p) => p.id === id);

function expectEqual(what: string, got: unknown, want: unknown): void {
  if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
}

// ---------- Scenarios ----------

// S1, second half: with Place freely on in branding, Staff team shares the search bar's row.
async function s1Free(b: Builder): Promise<void> {
  await s1Layout(b);
  const s = await b.spec();
  const cells = s.parts.header!.slots!.branding!.pieces;
  const search = cells.find((p) => p.id === "search")?.cell;
  const staff = cells.find((p) => p.id === "staff")?.cell;
  if (!search || !staff) throw new Error(`branding holds ${JSON.stringify(cells.map((p) => p.id))}`);
  expectEqual("same row", staff.r, search.r);
  expectEqual("staff after search", staff.c > search.c + search.w - 1, true);
  expectEqual("info", ids(s, "header", "info"), ["quicklinks"]);
  await b.undoAll(8);
}

// Place freely on in branding, the search bar 6 columns narrower, Staff team in the free half
// of its row: 8 edits.
async function s1Layout(b: Builder): Promise<void> {
  await b.pick("header/branding/search");
  await b.card(".tune-slot-free input");
  for (let i = 0; i < 6; i++) await b.card('button[aria-label="Width down"]');
  // The right half of the search bar's row.
  const grid = await b.rectOf("grid:header/branding");
  await b.dragPiece("header/info/staff", (r) => ({ x: grid.x + grid.w * 0.8, y: r.y + r.h / 2 }), "header/branding/search");
  await b.settle();
}

type Scenario = { id: string; name: string; seed?: Spec; run: (b: Builder) => Promise<void> };

const SCENARIOS: Scenario[] = [
  {
    id: "S1",
    name: "Foundation header: Staff team beside the search bar, in order and placed freely",
    async run(b) {
      await b.dragPiece("header/info/staff", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h * 0.8 }), "header/branding/search");
      const s = await b.spec();
      expectEqual("branding", ids(s, "header", "branding"), ["boardname", "tagline", "search", "staff"]);
      expectEqual("info", ids(s, "header", "info"), ["quicklinks"]);
      await b.undoAll(1);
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
      await b.undoAll(1);
    },
  },
  {
    id: "S3",
    name: "Hero: the name panel to the left cells, then the right",
    seed: HERO,
    async run(b) {
      for (const [to, want] of [[1, "left"], [7, "right"]] as const) {
        const g = await b.grid("header/hero");
        const before = await b.cellNow("header/hero", "namepanel");
        // The tab on the panel's top edge moves it: the pieces inside cover it.
        const at = await b.grab("header/plate/boardname", "tab");
        const col = Math.floor((at.x - g.x) / g.col) + 1; // the column under the pointer
        const x = g.x + (col - 1 + (to - before.c) + 0.5) * g.col;
        await b.page.mouse.move(x, g.rows[0]!, { steps: 12 });
        await b.page.mouse.up();
        await b.settle();
        const cell = pieceOf(await b.spec(), "header", "hero", "namepanel")!.cell!;
        expectEqual(`${want}: column`, cell.c, to);
        expectEqual(`${want}: width`, cell.w, before.w);
      }
      await b.undoAll(2);
    },
  },
  {
    id: "S4",
    name: "Hero: the header image 2 cells wider",
    seed: HERO,
    async run(b) {
      // The image isn't placed by default: add it from the drawer into the first spare row.
      const g = await b.grid("header/hero");
      await b.chip("Header image", async () => ({ x: g.x + g.col / 2, y: g.y + g.h + 30 * ((await b.frame()).scale) }));
      const added = pieceOf(await b.spec(), "header", "hero", "image")?.cell;
      if (!added) throw new Error("the image was not added");
      const wide = (await b.rectOf("header/hero/image")).w;
      const g2 = await b.grid("header/hero");
      const at = await b.grab("header/hero/image", "resize");
      await b.page.mouse.move(at.x + 2 * g2.col, at.y, { steps: 12 });
      await b.page.mouse.up();
      await b.settle();
      const cell = pieceOf(await b.spec(), "header", "hero", "image")!.cell!;
      expectEqual("width in cells", cell.w, added.w + 2);
      expectEqual("same column", cell.c, added.c);
      const now = (await b.rectOf("header/hero/image")).w;
      if (!(now > wide + g2.col)) throw new Error(`drawn width went from ${wide} to ${now}`);
      await b.undoAll(2);
    },
  },
  {
    id: "S5",
    name: "Foundation forum row: split Last post, its picture to the first row",
    async run(b) {
      await b.pick("index/row/lastpost");
      await b.page.click('.tune-inspect-place button:has-text("Split into pieces")');
      await b.settle();
      const split = await b.spec();
      if (!pieceOf(split, "index", "row", "lastavatar")) throw new Error(`the row holds ${JSON.stringify(ids(split, "index", "row"))}`);
      await b.dragPiece("index/row/lastavatar", (r) => ({ x: r.x + 20, y: r.y + r.h / 2 }), "index/row/forumtitle");
      await b.settle();
      expectEqual("picture row", pieceOf(await b.spec(), "index", "row", "lastavatar")?.cell?.r, 1);
      await b.undoAll(2);
    },
  },
  {
    id: "S6",
    name: "Add pieces: your own link into the navigation bar",
    async run(b) {
      await b.page.click("#pv-add");
      await b.page.click('#pv-drawer button:has-text("Your own link…")');
      await b.page.fill('#pv-drawer input[name="label"]', "Rules");
      await b.page.fill('#pv-drawer input[name="href"]', "index.php?act=rules");
      await b.page.click('#pv-drawer button:has-text("Make the piece")');
      const menu = (await b.pieces("navigation/"))[0];
      if (!menu) throw new Error("no navigation pieces");
      await b.chip('Link "Rules"', async () => {
        const r = await b.rectOf(menu);
        return { x: r.x + r.w - 2, y: r.y + r.h / 2 };
      });
      const s = await b.spec();
      const [, slot] = menu.split("/");
      const link = pieceOf(s, "navigation", slot!, "c1");
      if (!link) throw new Error(`navigation ${slot} holds ${JSON.stringify(ids(s, "navigation", slot!))}`);
      expectEqual("the link", link.entry, { kind: "link", label: "Rules", href: "index.php?act=rules" });
      await b.undoAll(1);
    },
  },
  {
    id: "S7",
    name: "A piece dropped onto two others: both wait, the drawer opens with them first",
    async run(b) {
      await b.pick("header/branding/search");
      await b.card(".tune-slot-free input");
      await b.card('button[aria-label="Height up"]');
      const free = await b.spec();
      const cells = free.parts.header!.slots!.branding!.pieces;
      const name = cells.find((p) => p.id === "boardname")!.cell!;
      const tag = cells.find((p) => p.id === "tagline")!.cell!;
      const search = cells.find((p) => p.id === "search")!.cell!;
      expectEqual("search 2 rows tall", search.h, 2);
      // Over the board name's first cell: the search bar then covers the board name and tagline.
      if (!(tag.r === name.r + 1 && search.w >= Math.max(name.w, tag.w))) throw new Error(`branding is ${JSON.stringify(cells)}`);
      await b.dragPiece("header/branding/search", (r) => ({ x: r.x + 6, y: r.y + 6 }), "header/branding/boardname");
      await b.settle();
      const s = await b.spec();
      const held = (s.parts.header!.slots!.branding!.held ?? []).map((p) => p.id).sort();
      expectEqual("waiting", held, ["boardname", "tagline"]);
      expectEqual("drawer open", await b.page.isVisible("#pv-drawer"), true);
      const chips = await b.page.locator("#pv-drawer .pv-chip").allTextContents();
      expectEqual("first chips", chips.slice(0, 2).sort(), ["↩ Board name", "↩ Tagline"]);
      await b.undoAll(3);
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
  {
    id: "S9",
    name: "Two drops within 100 ms: both land or the second is ignored",
    async run(b) {
      // Measure both drags first, then run them back to back with no waiting.
      const staff = await b.rectOf("header/info/staff");
      const search = await b.rectOf("header/branding/search");
      const ql = await b.rectOf("header/info/quicklinks");
      const tag = await b.rectOf("header/branding/tagline");
      const { scale } = await b.frame();
      // The first drag the normal way, up to its last move. Then its release and the whole
      // second drag go out at once, the way quick hands send them: the second drop reaches the
      // frame while the first one's preview is still building.
      const m = b.page.mouse;
      await m.move(staff.x + staff.w / 2, staff.y + Math.min(staff.h / 2, 12));
      await b.page.waitForTimeout(100);
      await m.move(staff.x + 14 * scale, staff.y + 14 * scale);
      await m.down();
      await m.move(search.x + search.w / 2, search.y + search.h * 0.8, { steps: 12 });
      const sent: Promise<void>[] = [m.up()];
      const first = Date.now();
      const to = { x: tag.x + tag.w / 2, y: tag.y + tag.h * 0.8 };
      sent.push(m.move(ql.x + ql.w / 2, ql.y + Math.min(ql.h / 2, 12)), m.move(ql.x + 14 * scale, ql.y + 14 * scale), m.down());
      for (let i = 1; i <= 6; i++) sent.push(m.move(ql.x + 14 * scale + ((to.x - ql.x - 14 * scale) * i) / 6, ql.y + 14 * scale + ((to.y - ql.y - 14 * scale) * i) / 6));
      sent.push(m.up());
      const second = Date.now();
      await Promise.all(sent);
      if (second - first > 100) throw new Error(`the drops were ${second - first} ms apart`);
      await b.settle();
      const s = await b.spec();
      const now = { branding: ids(s, "header", "branding"), info: ids(s, "header", "info") ?? [] };
      const ok = [
        { branding: ["boardname", "tagline", "search", "staff"], info: ["quicklinks"] },
        { branding: ["boardname", "tagline", "quicklinks", "search", "staff"], info: [] },
      ];
      if (!ok.some((o) => canon(o) === canon(now))) throw new Error(`got ${JSON.stringify(now)}`);
      await b.undoAll(canon(now) === canon(ok[0]) ? 1 : 2);
    },
  },
  {
    id: "S10",
    name: "Escape, then switching windows, mid-drag: no change",
    async run(b) {
      const target = await b.rectOf("header/branding/search");
      await b.grab("header/info/staff");
      await b.page.mouse.move(target.x + target.w / 2, target.y + target.h * 0.8, { steps: 12 });
      await b.page.keyboard.press("Escape");
      await b.page.mouse.up();
      expectEqual("after Escape, draft", await b.draft(), null);
      await b.grab("header/info/staff");
      await b.page.mouse.move(target.x + target.w / 2, target.y + target.h * 0.8, { steps: 12 });
      const { frame } = await b.frame();
      await frame.evaluate(() => window.dispatchEvent(new Event("blur")));
      await b.page.mouse.up();
      expectEqual("after switching windows, draft", await b.draft(), null);
      expectEqual("Undo disabled", await b.page.isDisabled("#pv-undo"), true);
    },
  },
  {
    id: "S11",
    name: "Phone view: no grips, a desktop grid stacks in reading order",
    async run(b) {
      await s1Layout(b);
      const order = ids(await b.spec(), "header", "branding")!;
      await b.page.click('button[data-width="phone"]');
      await b.settle();
      await b.page.mouse.move(0, 0);
      const r = await b.rectOf("header/branding/search");
      await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2);
      await b.page.waitForTimeout(150);
      const { frame } = await b.frame();
      const seen = await frame.evaluate(() => {
        const tools = [...(document.querySelector("mw-overlay")?.shadowRoot?.querySelectorAll("#tools > *") ?? [])];
        const grid = [...document.querySelectorAll("[data-mw-grid]")].find((e) => e.getAttribute("data-mw-grid") === "header/branding")!;
        return {
          width: innerWidth,
          tools: tools.filter((t) => getComputedStyle(t).display !== "none").map((t) => t.id),
          stack: [...grid.children].filter((c) => c.hasAttribute("data-mw-piece")).map((c) => ({ id: c.getAttribute("data-mw-piece")!.split("/")[2]!, top: c.getBoundingClientRect().top, bottom: c.getBoundingClientRect().bottom })),
        };
      });
      expectEqual("frame width", seen.width, 375);
      expectEqual("tools shown", seen.tools, []);
      const byTop = [...seen.stack].sort((x, y) => x.top - y.top);
      expectEqual("stack order", byTop.map((p) => p.id), order);
      for (let i = 1; i < byTop.length; i++) if (byTop[i]!.top < byTop[i - 1]!.bottom - 1) throw new Error(`${byTop[i]!.id} overlaps ${byTop[i - 1]!.id}`);
      await b.page.click('button[data-width="desktop"]');
      await b.settle();
      await b.undoAll(8);
    },
  },
  {
    id: "S12",
    name: "Reload: the draft comes back as version 2 with the same layout",
    async run(b) {
      await b.dragPiece("header/branding/search", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h + 4 }), "header/info/quicklinks");
      const moved = await b.spec();
      await b.undoAll(1);
      await b.page.click("#pv-redo");
      await b.settle();
      expectEqual("after Redo", canon(await b.spec()), canon(moved));
      await b.page.reload();
      await b.settle();
      const back = await b.spec();
      expectEqual("version", back.specVersion, 2);
      expectEqual("same layout", canon(back), canon(moved));
      expectEqual("search shows in info", (await b.pieces("header/info/")).includes("header/info/search"), true);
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
      // E2E_SLOW=4 runs the page 4 times slower, like a busy CI machine.
      if (process.env.E2E_SLOW) await (await ctx.newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: Number(process.env.E2E_SLOW) });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      try {
        const b = new Builder(page, base);
        await b.open(sc.seed);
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
