// The e2e harness for the editor's acceptance scenarios (scripts/e2e-editor.ts): the site
// server, the seeds, the Builder that drives the page like a buyer, and small helpers.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import type { Frame, Page } from "playwright";

// Playwright is preinstalled in cloud sessions (same loader as scripts/gallery.ts).
const require = createRequire(import.meta.url);
export function loadPlaywright(): typeof import("playwright") {
  try {
    return require("playwright");
  } catch {
    return require("/opt/node-tools/node_modules/playwright");
  }
}

export const ROOT = path.resolve("site");
export const TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2" };

export function serve(): Promise<http.Server> {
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

export type Cell = { c: number; w: number; r: number; h: number };
export type Rect = { left: number; top: number; right: number; bottom: number };
export type Box = { pieces: { id: string; entry?: unknown; cell?: Cell; hidden?: true; layer?: number }[]; grid?: unknown; lined?: true };
// A canvas (canvas plan, spec version 5): pieces with frames in 48 columns and 8 px rows.
export type Frame48 = { x: number; y: number; w: number; h: number };
export type CanvasPiece = { id: string; entry?: unknown; block?: string; frame: Frame48; layer?: number; hidden?: true; phone?: unknown; who?: "member" | "guest" };
export type Canvas = { pieces: CanvasPiece[]; height?: number };
export type Spec = { specVersion?: number; parts: Record<string, { part: string }>; layout?: { boxes: Record<string, Box>; canvases?: Record<string, Canvas> } };
// A slot's stored box (spec version 3), and its pieces on the page or hidden.
export const boxOf = (s: Spec, section: string, slot: string): Box | undefined => (s.parts[section] ? s.layout?.boxes[`slot:${s.parts[section]!.part}/${slot}`] : undefined);
// A section's canvas (key "<part id>/main"), and one piece on it. On the page a canvas piece's
// address is "<section>/main/<id>", and the canvas itself carries data-mw-canvas="<section>/main".
export const canvasOf = (s: Spec, section: string): Canvas | undefined => (s.parts[section] ? s.layout?.canvases?.[`${s.parts[section]!.part}/main`] : undefined);
export const onCanvas = (s: Spec, section: string, id: string): CanvasPiece | undefined => canvasOf(s, section)?.pieces.find((p) => p.id === id);
export const shownOf = (s: Spec, section: string, slot: string) => boxOf(s, section, slot)?.pieces.filter((p) => !p.hidden);

// The base skin buyers start from, as the page has it.
export const BASE = (JSON.parse(fs.readFileSync(path.join(ROOT, "skin-builder/preview/pack/specs.json"), "utf8")) as { id: string; spec: Spec }[]).find((x) => x.id === "foundation")!;

// The same skin with the Hero header, for the scenarios the Hero needs. It goes in as a draft,
// which the page reads (and migrates) the way it reads a buyer's.
export const HERO: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.header = { part: "header.hero", modifiers: {} } as Spec["parts"][string];
  return s;
})();

// The same skin with the Arched window header (S13).
export const ARCH: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.header = { part: "header.arch", modifiers: { frame: "arch" } } as Spec["parts"][string];
  return s;
})();

// A version 2 skin with two pieces in Waiting (S20): the base skin as the builder saved it in
// version 2, with the Hero header from the test fixtures (two links placed, Board links and your
// own words waiting).
export const V2_HELD: Spec = (() => {
  const fixture = JSON.parse(fs.readFileSync("src/test/fixtures/v2/hand-grid-held.json", "utf8")) as Spec;
  const s = structuredClone(BASE.spec);
  delete s.layout;
  s.specVersion = 2;
  s.parts.header = fixture.parts.header!;
  return s;
})();

// JSON with sorted keys, so two specs compare by content.
export const canon = (x: unknown): string =>
  JSON.stringify(x, (_k, v: unknown) => (v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v));

// The selection's controls (free placement plan 5.5): the toolbar's buttons and the 8 handles.
export type Tool = "move" | "name" | "parent" | "settings" | "trash" | "forward" | "backward" | "full" | "al-start" | "al-center" | "al-end" | "add-box" | `h-${"n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw"}`;

// ---------- Helpers ----------

export class Builder {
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
    // Let the first load finish its requests, so the reload below never cuts one off.
    await this.page.waitForLoadState("networkidle");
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

  // What the frame has selected: "p:<section>/<slot>/<id>" for a piece, "a:<address>" for an
  // element, "" for nothing.
  async selRef(): Promise<string> {
    const { frame } = await this.frame();
    return frame.evaluate(() => {
      const s = document.querySelector("mw-overlay")?.shadowRoot?.getElementById("sel");
      return s && getComputedStyle(s).display !== "none" ? (s.dataset.ref ?? "") : "";
    });
  }

  // Click a piece, then step out with Escape until the piece itself is selected (a click lands
  // on the deepest thing under the pointer, often an element inside the piece).
  async select(address: string, at?: (r: { x: number; y: number; w: number; h: number }) => { x: number; y: number }): Promise<void> {
    const r = await this.rectOf(address);
    const p = at ? at(r) : await this.hitPoint(address);
    await this.page.mouse.click(p.x, p.y);
    for (let i = 0; i < 8; i++) {
      await this.page.waitForTimeout(80);
      const now = await this.selRef();
      if (now === `p:${address}`) return;
      if (!now) break;
      await this.page.keyboard.press("Escape");
    }
    throw new Error(`could not select ${address} (selected: ${await this.selRef()})`);
  }

  // A point on the element where a click lands inside it (something may lie over its middle),
  // in page pixels. Falls back to the middle.
  async hitPoint(address: string, tries = 2): Promise<{ x: number; y: number }> {
    const r = await this.rectOf(address);
    const { frame, x, y, scale } = await this.frame();
    const p = await frame.evaluate(([a, last]) => {
      const [attr, v] = a.startsWith("el:") ? ["data-mw-el", a.slice(3)] : ["data-mw-piece", a];
      const el = [...document.querySelectorAll(`[${attr}]`)].filter((e) => e.getAttribute(attr) === v).find((e) => e.getBoundingClientRect().width > 0);
      if (!el) return null;
      const b = el.getBoundingClientRect();
      // The usual click first: the middle, near the top.
      const first = document.elementFromPoint(b.left + b.width / 2, b.top + Math.min(b.height / 2, 12));
      if (first && el.contains(first)) return { x: b.left + b.width / 2, y: b.top + Math.min(b.height / 2, 12) };
      for (const fy of [0.5, 0.25, 0.75, 0.1, 0.9]) for (const fx of [0.5, 0.2, 0.8, 0.05, 0.95]) {
        const px = b.left + b.width * fx, py = b.top + b.height * fy;
        const at = document.elementFromPoint(px, py);
        if (at && el.contains(at)) return { x: px, y: py };
      }
      // Covered (a sticky bar over it): bring it to the middle and look again.
      if (!last) el.scrollIntoView({ block: "center" });
      return null;
    }, [address, tries <= 1] as const);
    if (!p && tries > 1) {
      await this.page.waitForTimeout(150);
      return this.hitPoint(address, tries - 1);
    }
    return p ? { x: x + p.x * scale, y: y + p.y * scale } : { x: r.x + r.w / 2, y: r.y + r.h / 2 };
  }

  // Click a library element (address "el:<address>" for rectOf), then step out with Escape until
  // the element itself is selected (F5c).
  async selectEl(address: string): Promise<void> {
    const p = await this.hitPoint(`el:${address}`);
    await this.page.mouse.click(p.x, p.y);
    for (let i = 0; i < 8; i++) {
      await this.page.waitForTimeout(80);
      const now = await this.selRef();
      if (now === `a:${address}`) return;
      if (!now) break;
      await this.page.keyboard.press("Escape");
    }
    throw new Error(`could not select ${address} (selected: ${await this.selRef()})`);
  }

  // Select a library element, press its move button and move in 12 steps to `to` (page pixels
  // from the target piece's box), then release.
  async dragEl(address: string, toPiece: string, to: (r: { x: number; y: number; w: number; h: number }) => { x: number; y: number }): Promise<void> {
    await this.rectOf(toPiece);
    await this.selectEl(address);
    const move = await this.tool("move");
    if (!move) throw new Error(`no move button on ${address}`);
    const target = to(await this.rectOf(toPiece));
    const now = (await this.tool("move")) ?? move;
    const off = await this.offset(`el:${address}`, now);
    await this.page.mouse.move(now.x, now.y);
    await this.page.mouse.down();
    await this.page.mouse.move(target.x - off.x, target.y - off.y, { steps: 12 });
    await this.page.mouse.up();    // The piece waits where it was let go until the new page shows: measure nothing before.
    await this.settle();
  }

  // The dragged piece follows the pointer and its middle picks where it lands (true drag and
  // drop, 2026-12-09). A scenario names where the piece's middle goes: this is how far that
  // middle sits from the grip, in page pixels, so the pointer aims at target minus it.
  async offset(address: string, grip: { x: number; y: number }): Promise<{ x: number; y: number }> {
    const { frame, x, y, scale } = await this.frame();
    const r = await frame.evaluate((a) => {
      const [attr, v] = a.startsWith("el:") ? ["data-mw-el", a.slice(3)] : ["data-mw-piece", a];
      const all = [...document.querySelectorAll(`[${attr}]`)].filter((e) => e.getAttribute(attr) === v);
      const el = all.find((e) => e.getBoundingClientRect().width > 0) ?? all[0];
      const b = el?.getBoundingClientRect();
      return b ? { x: b.left + b.width / 2, y: b.top + b.height / 2 } : null;
    }, address);
    if (!r) return { x: 0, y: 0 };
    return { x: x + r.x * scale - grip.x, y: y + r.y * scale - grip.y };
  }

  // The center of one of the selection's controls, in page pixels, or null when hidden.
  async tool(id: Tool): Promise<{ x: number; y: number } | null> {
    const { frame, x, y, scale } = await this.frame();
    const g = await frame.evaluate((i) => {
      const b = document.querySelector("mw-overlay")?.shadowRoot?.getElementById(i);
      if (!b || !b.getClientRects().length) return null;
      const r = b.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }, id);
    return g && { x: x + g.x * scale, y: y + g.y * scale };
  }

  // Select `hover`, then press one of its controls. Returns where the pointer is, in page
  // pixels. The caller moves and releases.
  async grab(hover: string, tool: Tool = "move"): Promise<{ x: number; y: number }> {
    await this.select(hover);
    const at = await this.tool(tool);
    if (!at) throw new Error(`no ${tool} on ${hover}`);
    await this.page.mouse.move(at.x, at.y);
    await this.page.mouse.down();
    return at;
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
  async chip(text: string | RegExp, to: () => Promise<{ x: number; y: number }>): Promise<void> {
    if (!(await this.page.isVisible("#pv-drawer"))) await this.page.click("#pv-add");
    const chip = this.page.locator("#pv-drawer .pv-chip", { hasText: text }).first();
    // A chip low in the drawer may sit below the drawer's own scroll: scroll the drawer only, as a
    // buyer would, so the page and the preview stay where they are.
    await chip.evaluate((el) => {
      const box = el.closest("#pv-drawer") as HTMLElement | null;
      if (!box) return;
      const c = el.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      if (c.bottom > b.bottom) box.scrollTop += c.bottom - b.bottom + 8;
      else if (c.top < b.top) box.scrollTop -= b.top - c.top + 8;
    });
    const c = (await chip.boundingBox())!;
    await this.page.mouse.move(c.x + c.width / 2, c.y + c.height / 2);
    await this.page.mouse.down();
    await this.page.mouse.move(c.x + c.width / 2 + 12, c.y + c.height / 2 + 12, { steps: 3 });
    // Measure the target once the chip is held and the drawer has closed: measuring may scroll
    // the builder page, and the drawer moved the page while it was open.
    await this.page.waitForTimeout(150);
    const target = await to();
    await this.page.mouse.move(target.x, target.y, { steps: 12 });
    await this.page.mouse.up();
    await this.settle();
  }

  // Drag a chip from Add pieces into an empty box: to its marker, then to the middle of the drop
  // area the overlay draws for that box, and release.
  async chipToSpot(text: string, slot: string): Promise<void> {
    if (!(await this.page.isVisible("#pv-drawer"))) await this.page.click("#pv-add");
    const marker = await this.dropArea(slot);
    const chip = this.page.locator("#pv-drawer .pv-chip", { hasText: text }).first();
    const c = (await chip.boundingBox())!;
    await this.page.mouse.move(c.x + c.width / 2, c.y + c.height / 2);
    await this.page.mouse.down();
    await this.page.mouse.move(marker.x + 4, marker.y + 4, { steps: 12 });
    const { frame, x, y, scale } = await this.frame();
    const area = await frame.evaluate((k) => {
      const d = document.querySelector("mw-overlay")!.shadowRoot!.querySelector(`#spots > div[data-slot="${k}"]`);
      const b = d?.getBoundingClientRect();
      return b ? { x: b.left + b.width / 2, y: b.top + b.height / 2 } : null;
    }, slot);
    if (!area) {
      await this.page.mouse.up();
      throw new Error(`no drop area shown for ${slot}`);
    }
    await this.page.mouse.move(x + area.x * scale, y + area.y * scale, { steps: 6 });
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
      const [attr, v] = a.startsWith("grid:") ? ["data-mw-grid", a.slice(5)] : a.startsWith("canvas:") ? ["data-mw-canvas", a.slice(7)] : a.startsWith("el:") ? ["data-mw-el", a.slice(3)] : ["data-mw-piece", a];
      const all = [...document.querySelectorAll(`[${attr}]`)].filter((e) => e.getAttribute(attr) === v);
      // The first one that shows (a forum with no description has an empty one).
      const el = all.find((e) => e.getBoundingClientRect().width > 0) ?? all[0];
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
      const [attr, v] = a.startsWith("grid:") ? ["data-mw-grid", a.slice(5)] : a.startsWith("canvas:") ? ["data-mw-canvas", a.slice(7)] : a.startsWith("el:") ? ["data-mw-el", a.slice(3)] : ["data-mw-piece", a];
      const all = [...document.querySelectorAll(`[${attr}]`)].filter((e) => e.getAttribute(attr) === v);
      const el = all.find((e) => e.getBoundingClientRect().width > 0) ?? all[0]!;
      const b = el.getBoundingClientRect();
      return { x: b.left, y: b.top, w: b.width, h: b.height };
    }, address);
    const out = { x: x + again.x * scale, y: y + again.y * scale, w: again.w * scale, h: again.h * scale };
    // The frame may run past the bottom of the builder's window (a note above it pushes it down):
    // scroll the builder page so the element shows, then measure once more.
    const vh = this.page.viewportSize()?.height ?? 900;
    if (out.y + Math.min(out.h, 120) > vh - 8 || out.y < 0) {
      const by = Math.round(out.y + Math.min(out.h, 120) / 2 - vh / 2);
      const moved = await this.page.evaluate((d) => {
        const was = scrollY;
        scrollBy(0, d);
        return scrollY !== was;
      }, by);
      if (moved) {
        await this.page.waitForTimeout(150);
        return this.rectOf(address);
      }
    }
    return out;
  }

  // Select the piece, press its toolbar's move button and move in 12 steps to `to` (page
  // pixels from the target piece's box), then release.
  async dragPiece(address: string, to: (r: { x: number; y: number; w: number; h: number }) => { x: number; y: number }, toPiece: string, before?: () => Promise<void>): Promise<void> {
    // Measure the target first: bringing it into view may scroll.
    await this.rectOf(toPiece);
    await this.select(address);
    const move = await this.tool("move");
    if (!move) throw new Error(`no move button on ${address}`);
    const target = to(await this.rectOf(toPiece));
    // Bringing the target into view may have scrolled: the toolbar follows, so measure again.
    const now = (await this.tool("move")) ?? move;
    const off = await this.offset(address, now);
    await this.page.mouse.move(now.x, now.y);
    await this.page.mouse.down();
    await this.page.mouse.move(target.x - off.x, target.y - off.y, { steps: 12 });
    if (before) await before();
    await this.page.mouse.up();    // The piece waits where it was let go until the new page shows: measure nothing before.
    await this.settle();
  }

  // An empty spot's marker (<mw-drop>) in page pixels, scrolled into view. Its drop area is 48 px
  // tall from its top while a drag is on.
  async dropArea(slot: string): Promise<{ x: number; y: number }> {
    const { frame } = await this.frame();
    const ok = await frame.evaluate((k) => {
      const el = document.querySelector(`mw-drop[data-mw-slot="${k}"]`);
      if (!el) return false;
      el.scrollIntoView({ block: "center" });
      return true;
    }, slot);
    if (!ok) throw new Error(`no empty spot ${slot} on the page`);
    await this.page.waitForTimeout(150);
    const f = await this.frame();
    const r = await f.frame.evaluate((k) => {
      const b = document.querySelector(`mw-drop[data-mw-slot="${k}"]`)!.getBoundingClientRect();
      return { x: b.left, y: b.top };
    }, slot);
    return { x: f.x + r.x * f.scale, y: f.y + r.y * f.scale };
  }

  // Drag a piece into an empty box: press its move button, go to the box's marker, then to the
  // middle of the drop area the overlay draws for that box, and release.
  async dragToSpot(address: string, slot: string, before?: () => Promise<void>): Promise<void> {
    const marker = await this.dropArea(slot);
    await this.select(address);
    const move = await this.tool("move");
    if (!move) throw new Error(`no move button on ${address}`);
    const off = await this.offset(address, move);
    await this.page.mouse.move(move.x, move.y);
    await this.page.mouse.down();
    await this.page.mouse.move(marker.x + 4 - off.x, marker.y + 4 - off.y, { steps: 12 });
    const { frame, x, y, scale } = await this.frame();
    const area = await frame.evaluate((k) => {
      const d = document.querySelector("mw-overlay")!.shadowRoot!.querySelector(`#spots > div[data-slot="${k}"]`);
      const b = d?.getBoundingClientRect();
      return b ? { x: b.left + b.width / 2, y: b.top + b.height / 2 } : null;
    }, slot);
    if (!area) {
      await this.page.mouse.up();
      throw new Error(`no drop area shown for ${slot}`);
    }
    await this.page.mouse.move(x + area.x * scale - off.x, y + area.y * scale - off.y, { steps: 6 });
    if (before) await before();
    await this.page.mouse.up();
    // The piece waits where it was let go until the new page shows: measure nothing before.
    await this.settle();
  }

  // What the overlay shows for the drag in progress, in frame pixels: the snapped box, the
  // insertion bar, the empty spots' drop areas and the faint starting grid's columns.
  async feedback(): Promise<{ box: Rect | null; bar: Rect | null; spots: Rect[]; grid: Rect[] }> {
    const { frame } = await this.frame();
    // (No named functions inside evaluate: tsx wraps them in a helper the page lacks.)
    const got = await frame.evaluate(() => {
      const root = document.querySelector("mw-overlay")!.shadowRoot!;
      return ["box", "bar"]
        .map((id) => root.getElementById(id))
        .map((e): Element | null => (e && getComputedStyle(e).display !== "none" ? e : null))
        .concat([...root.querySelectorAll("#spots > div")], [null], [...root.querySelectorAll("#grid > div")])
        .map((e) => (e ? [e.getBoundingClientRect().left, e.getBoundingClientRect().top, e.getBoundingClientRect().right, e.getBoundingClientRect().bottom] : null));
    });
    const toRect = (x: number[] | null): Rect | null => (x ? { left: x[0]!, top: x[1]!, right: x[2]!, bottom: x[3]! } : null);
    const split = got.indexOf(null, 2);
    return { box: toRect(got[0]!), bar: toRect(got[1]!), spots: got.slice(2, split).map((x) => toRect(x)!), grid: got.slice(split + 1).map((x) => toRect(x)!) };
  }

  // A piece's or the page's layout, in frame pixels, to tell whether it moved.
  async layoutOf(addresses: string[]): Promise<string> {
    const { frame } = await this.frame();
    return frame.evaluate(
      (as) =>
        JSON.stringify(
          as
            .map((a) => [...document.querySelectorAll("[data-mw-piece]")].find((e) => e.getAttribute("data-mw-piece") === a)?.getBoundingClientRect())
            .map((b) => (b ? [Math.round(b.left), Math.round(b.top + scrollY), Math.round(b.width), Math.round(b.height)] : null)),
        ),
      addresses,
    );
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

export const ids = (s: Spec, section: string, slot: string) => shownOf(s, section, slot)?.map((p) => p.id) ?? null;

// The first place two specs differ, for a failure message.
export function diff(a: unknown, b: unknown, at = "spec"): string {
  if (canon(a) === canon(b)) return "";
  if (a && b && typeof a === "object" && typeof b === "object") {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const d = diff((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], `${at}.${k}`);
      if (d) return d;
    }
  }
  return `${at}: ${JSON.stringify(a)} vs ${JSON.stringify(b)}`;
}

export const pieceOf = (s: Spec, section: string, slot: string, id: string) => shownOf(s, section, slot)?.find((p) => p.id === id);

export function expectEqual(what: string, got: unknown, want: unknown): void {
  if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
}


export type Scenario = { id: string; name: string; seed?: Spec; run: (b: Builder) => Promise<void> };

