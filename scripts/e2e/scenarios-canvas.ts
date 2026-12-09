// Acceptance scenarios C1 to C11 for the canvas editor (docs/editor-plan-canvas.md), written
// before the code (K0). They fail until K1 to K3 land. C1 to C7 come from Tracey's video
// (2026-12-09, Arched window header), C8 to C11 from the council (docs/council/canvas.md).
//
// A header is one canvas: key "<part id>/main" in spec.layout.canvases, pieces at
// "header/main/<id>" on the page, the canvas element marked data-mw-canvas="header/main".
// Frames are 0-based, in 48 columns and 8 px rows.

import { readFileSync } from "node:fs";
import { renderJcinkSkin } from "../../src/render/jcink";
import { parseThemeSpec } from "../../src/spec/schema";
import { ARCH, HERO, expectEqual, onCanvas, type Builder, type Canvas, type Scenario, type Spec } from "./harness";

type R = { x: number; y: number; w: number; h: number };
const mid = (r: R) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
const near = (a: number, b: number, by: number) => Math.abs(a - b) <= by;

// Move a piece by its move grip so that its middle ends at `to` (page pixels).
async function dragTo(b: Builder, address: string, to: { x: number; y: number }): Promise<void> {
  const r = await b.rectOf(address);
  const at = await b.grab(address, "move");
  const m = mid(r);
  await b.page.mouse.move(at.x + (to.x - m.x), at.y + (to.y - m.y), { steps: 12 });
  await b.page.mouse.up();
  await b.settle();
}

// Pull one of the selection's handles by (dx, dy) page pixels.
async function pull(b: Builder, address: string, handle: "se" | "e" | "s" | "w" | "n" | "nw" | "ne" | "sw", dx: number, dy: number): Promise<void> {
  const at = await b.grab(address, `h-${handle}`);
  await b.page.mouse.move(at.x + dx, at.y + dy, { steps: 12 });
  await b.page.mouse.up();
  await b.settle();
}

// How many lines the piece's words take: the distinct line boxes of its text.
async function lines(b: Builder, address: string): Promise<number> {
  const { frame } = await b.frame();
  return frame.evaluate((a) => {
    const el = document.querySelector(`[data-mw-piece="${a}"]`)!;
    const range = document.createRange();
    range.selectNodeContents(el);
    const tops = [...range.getClientRects()].filter((r) => r.width > 0 && r.height > 0).map((r) => Math.round(r.top));
    return new Set(tops.map((t) => Math.round(t / 4))).size;
  }, address);
}

// The size the words draw at (their line boxes), not the box around them: a canvas frame snaps
// to columns and keeps a little room spare, so the box may differ by a column.
async function wordsSize(b: Builder, address: string): Promise<{ w: number; h: number }> {
  const { frame, scale } = await b.frame();
  const r = await frame.evaluate((a) => {
    const range = document.createRange();
    range.selectNodeContents(document.querySelector(`[data-mw-piece="${a}"]`)!);
    const rs = [...range.getClientRects()].filter((x) => x.width > 0 && x.height > 0);
    return { w: Math.max(...rs.map((x) => x.right)) - Math.min(...rs.map((x) => x.left)), h: Math.max(...rs.map((x) => x.bottom)) - Math.min(...rs.map((x) => x.top)) };
  }, address);
  return { w: r.w * scale, h: r.h * scale };
}

// The arch header as a version 5 canvas, with frames the scenario controls (C8, C11).
function archWith(pieces: Canvas["pieces"]): Spec {
  const s = structuredClone(ARCH) as Spec & { layout: NonNullable<Spec["layout"]> };
  s.specVersion = 5;
  s.layout = { boxes: { ...(s.layout?.boxes ?? {}) }, canvases: { "header.arch/main": { pieces: pieces.map((p) => ({ entry: p.id, ...p })) } } };
  return s;
}

// The Hero header already a canvas, from the library's starting frames (C9). The first edit on a
// header snaps every piece to the 48 columns, up to half a column, so C9 starts after it: it
// tests what a panel carries, not that snap.
const HERO_CANVAS: Spec = (() => {
  const s = structuredClone(HERO) as Spec & { layout: NonNullable<Spec["layout"]> };
  const start = (JSON.parse(readFileSync("library/canvases.json", "utf8")) as Record<string, Canvas>)["header.hero/main"]!;
  s.specVersion = 5;
  s.layout = { boxes: { ...(s.layout?.boxes ?? {}) }, canvases: { "header.hero/main": start } };
  return s;
})();

const C8_SEED = archWith([
  { id: "plate", frame: { x: 26, y: 22, w: 20, h: 20 }, layer: -1 },
  { id: "image", frame: { x: 2, y: 4, w: 6, h: 20 } },
  { id: "tagline", frame: { x: 9, y: 4, w: 10, h: 3 } },
  { id: "search", frame: { x: 9, y: 12, w: 10, h: 5 } },
  { id: "boardname", frame: { x: 28, y: 24, w: 16, h: 6 } },
  { id: "divider", frame: { x: 28, y: 31, w: 16, h: 1 } },
  { id: "toggle", frame: { x: 42, y: 4, w: 3, h: 4 } },
]);

const C11_SEED = archWith([
  { id: "plate", frame: { x: 14, y: 2, w: 20, h: 22 }, layer: -1 },
  { id: "image", frame: { x: 2, y: 2, w: 8, h: 26 } },
  { id: "boardname", frame: { x: 16, y: 4, w: 16, h: 6 } },
  { id: "tagline", frame: { x: 16, y: 11, w: 16, h: 3 } },
  { id: "welcome", block: "mnb-welcome", frame: { x: 36, y: 4, w: 10, h: 3 } },
  { id: "account", block: "mnb-account", frame: { x: 40, y: 22, w: 7, h: 5 } },
]);

const LONG = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.";

async function setTagline(b: Builder, words: string): Promise<void> {
  await b.page.locator("#tune-tab-whole").evaluate((t) => (t as HTMLElement).click()).catch(() => {});
  const input = b.page.locator('.tune-row:has-text("Tagline") input[type="text"]').first();
  await input.fill(words);
  await b.settle();
}

export const CANVAS: Scenario[] = [
  {
    id: "C1",
    name: "The arch frame dragged to the right half lands where it shows and keeps its size and shape",
    seed: ARCH,
    async run(b) {
      const before = await b.rectOf("header/main/image");
      const head = await b.rectOf("canvas:header/main");
      await dragTo(b, "header/main/image", { x: head.x + head.w * 0.75, y: mid(before).y });
      const after = await b.rectOf("header/main/image");
      if (!near(after.w, before.w, 2) || !near(after.h, before.h, 2)) throw new Error(`the frame was ${before.w}x${before.h}, now ${after.w}x${after.h}`);
      if (!(mid(after).x > head.x + head.w / 2)) throw new Error("the frame is not in the right half");
      const s = await b.spec();
      expectEqual("spec version", s.specVersion, 5);
      if (!onCanvas(s, "header", "image")) throw new Error("no image piece on the header canvas");
      await b.undoAll(1);
    },
  },
  {
    id: "C2",
    name: "The frame's corner handle grows it, and stops at the canvas edge",
    seed: ARCH,
    async run(b) {
      const before = await b.rectOf("header/main/image");
      await pull(b, "header/main/image", "se", 80, 60);
      const grown = await b.rectOf("header/main/image");
      if (!(grown.w > before.w + 40 && grown.h > before.h + 30)) throw new Error(`the frame was ${before.w}x${before.h}, now ${grown.w}x${grown.h}`);
      await pull(b, "header/main/image", "e", 3000, 0);
      const head = await b.rectOf("canvas:header/main");
      const wide = await b.rectOf("header/main/image");
      if (wide.x + wide.w > head.x + head.w + 1) throw new Error("the frame runs past the canvas edge");
      const f = onCanvas(await b.spec(), "header", "image")!.frame;
      if (f.x + f.w > 48) throw new Error(`frame ${JSON.stringify(f)} runs past column 48`);
      await b.undoAll(2);
    },
  },
  {
    id: "C3",
    name: "The board name dragged to the left stays on one line at the same size",
    seed: ARCH,
    async run(b) {
      const box = await b.rectOf("header/main/boardname");
      const before = await wordsSize(b, "header/main/boardname");
      const head = await b.rectOf("canvas:header/main");
      expectEqual("lines before", await lines(b, "header/main/boardname"), 1);
      await dragTo(b, "header/main/boardname", { x: head.x + box.w / 2 + 8, y: mid(box).y });
      const after = await wordsSize(b, "header/main/boardname");
      if (!((await b.rectOf("header/main/boardname")).x < head.x + head.w / 4)) throw new Error("the name did not go left");
      expectEqual("lines after", await lines(b, "header/main/boardname"), 1);
      if (!near(after.w, before.w, 2) || !near(after.h, before.h, 2)) throw new Error(`the name was ${before.w}x${before.h}, now ${after.w}x${after.h}`);
      await b.undoAll(1);
    },
  },
  {
    id: "C4",
    name: "The board name dragged off the panel and back on shows over it, and Undo puts everything back",
    seed: ARCH,
    async run(b) {
      const name = await b.rectOf("header/main/boardname");
      const head = await b.rectOf("canvas:header/main");
      await dragTo(b, "header/main/boardname", { x: head.x + name.w / 2 + 8, y: mid(name).y });
      const panel = await b.rectOf("header/main/plate");
      await dragTo(b, "header/main/boardname", mid(panel));
      const { frame } = await b.frame();
      const onTop = await frame.evaluate(() => {
        const e = document.querySelector('[data-mw-piece="header/main/boardname"]')!;
        const r = e.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return !!hit && e.contains(hit);
      });
      expectEqual("the name shows over the panel", onTop, true);
      await b.undoAll(2);
    },
  },
  {
    id: "C5",
    name: "Every point in the header is a valid spot for the frame",
    seed: ARCH,
    async run(b) {
      const head = await b.rectOf("canvas:header/main");
      const spots = [
        { x: head.x + 30, y: head.y + 30 },
        { x: head.x + head.w - 30, y: head.y + 30 },
        { x: head.x + head.w / 2, y: head.y + head.h / 2 },
        { x: head.x + 30, y: head.y + head.h - 30 },
        { x: head.x + head.w - 30, y: head.y + head.h - 30 },
      ];
      for (const to of spots) {
        const was = JSON.stringify(onCanvas(await b.spec(), "header", "image")?.frame ?? null);
        await dragTo(b, "header/main/image", to);
        const now = onCanvas(await b.spec(), "header", "image")?.frame;
        if (!now || JSON.stringify(now) === was) throw new Error(`the frame did not land at ${JSON.stringify(to)}`);
        const r = await b.rectOf("header/main/image");
        // Lands as close to the pointer as the canvas allows: inside the header, nearest to the spot.
        if (r.x < head.x - 1 || r.x + r.w > head.x + head.w + 1) throw new Error("the frame left the header");
        await b.undoAll(1);
      }
    },
  },
  {
    id: "C6",
    name: "Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen",
    seed: ARCH,
    async run(b) {
      const desk = await b.rectOf("header/main/image");
      const head = await b.rectOf("canvas:header/main");
      await dragTo(b, "header/main/image", { x: head.x + head.w * 0.75, y: mid(desk).y });
      await b.page.locator('[data-width="phone"]').first().evaluate((x) => (x as HTMLElement).click());
      await b.settle();
      const { frame } = await b.frame();
      const out = await frame.evaluate(() => {
        const all = [...document.querySelectorAll('[data-mw-piece^="header/main/"]')].filter((e) => e.getBoundingClientRect().height > 0);
        const rs = all.map((e) => ({ id: e.getAttribute("data-mw-piece")!, r: e.getBoundingClientRect() }));
        const img = rs.find((x) => x.id === "header/main/image")!.r;
        const panel = rs.find((x) => x.id === "header/main/plate");
        // Pieces that are not the panel stack: no two share rows.
        const solid = rs.filter((x) => x !== panel).sort((a, b) => a.r.top - b.r.top);
        const overlap = solid.some((x, i) => i > 0 && x.r.top < solid[i - 1]!.r.bottom - 1);
        return { ratio: img.width / img.height, wide: rs.some((x) => x.r.right > innerWidth + 1 || x.r.left < -1), overlap, page: document.documentElement.scrollWidth > innerWidth + 1 };
      });
      if (!near(out.ratio, desk.w / desk.h, 0.03)) throw new Error(`the frame's shape went from ${desk.w / desk.h} to ${out.ratio}`);
      expectEqual("runs off the screen", out.wide || out.page, false);
      expectEqual("pieces overlap on a phone", out.overlap, false);
    },
  },
  {
    id: "C7",
    name: "The paid skin from a changed header passes every hard check and prints the same frames as the preview",
    seed: ARCH,
    async run(b) {
      const before = await b.rectOf("header/main/image");
      const head = await b.rectOf("canvas:header/main");
      await dragTo(b, "header/main/image", { x: head.x + head.w * 0.75, y: mid(before).y });
      const s = await b.spec();
      const out = renderJcinkSkin(parseThemeSpec(s));
      expectEqual("hard issues", out.issues.filter((i) => i.severity === "hard").map((i) => i.message), []);
      const { frame } = await b.frame();
      const area = await frame.evaluate(() => getComputedStyle(document.querySelector('[data-mw-piece="header/main/image"]')!).gridArea);
      const f = onCanvas(s, "header", "image")!.frame;
      expectEqual("preview grid area", area.replace(/\s+/g, " "), `${f.y + 1} / ${f.x + 1} / span ${f.h} / span ${f.w}`);
      const paid = out.skin.wrapper + out.skin.stylesheet;
      if (!paid.includes(`grid-area: ${f.y + 1} / ${f.x + 1} / span ${f.h} / span ${f.w}`)) throw new Error("the paid skin prints a different frame");
    },
  },
  {
    id: "C8",
    name: "Words beside a square picture: longer words grow the words piece, push the piece under it down, and leave the picture alone",
    seed: C8_SEED,
    async run(b) {
      const img = await b.rectOf("header/main/image");
      const search0 = onCanvas(await b.spec(), "header", "search")!.frame;
      const tag0 = onCanvas(await b.spec(), "header", "tagline")!.frame;
      await setTagline(b, LONG);
      const s = await b.spec();
      const tag = onCanvas(s, "header", "tagline")!.frame;
      const search = onCanvas(s, "header", "search")!.frame;
      const image = onCanvas(s, "header", "image")!.frame;
      if (!(tag.h > tag0.h)) throw new Error(`the tagline stayed ${tag.h} rows`);
      expectEqual("picture frame", image, { x: 2, y: 4, w: 6, h: 20 });
      expectEqual("the search moved down by the growth", search.y, search0.y + (tag.h - tag0.h));
      expectEqual("the toggle stays (no shared column)", onCanvas(s, "header", "toggle")!.frame, { x: 42, y: 4, w: 3, h: 4 });
      const t = await b.rectOf("header/main/tagline");
      const sr = await b.rectOf("header/main/search");
      if (t.y + t.h > sr.y + 1) throw new Error("the words run over the search");
      const img2 = await b.rectOf("header/main/image");
      if (!near(img2.w, img.w, 1) || !near(img2.h, img.h, 1)) throw new Error("the picture changed size");
      await b.undoAll(1);
    },
  },
  {
    id: "C9",
    name: "The Hero's name panel carries the name and tagline, the name leaves alone, and the panel stops shrinking at the tagline",
    seed: HERO_CANVAS,
    async run(b) {
      const { scale } = await b.frame();
      const name0 = await b.rectOf("header/main/boardname");
      const tag0 = await b.rectOf("header/main/tagline");
      const panel0 = await b.rectOf("header/main/namepanel");
      await dragTo(b, "header/main/namepanel", { x: mid(panel0).x + 60 * scale, y: mid(panel0).y + 40 * scale });
      const panel1 = await b.rectOf("header/main/namepanel");
      const name1 = await b.rectOf("header/main/boardname");
      const tag1 = await b.rectOf("header/main/tagline");
      const dx = panel1.x - panel0.x, dy = panel1.y - panel0.y;
      if (!(dx > 0 && dy > 0)) throw new Error("the panel did not move");
      if (!near(name1.x - name0.x, dx, 2) || !near(name1.y - name0.y, dy, 2)) throw new Error("the name did not move with the panel");
      if (!near(tag1.x - tag0.x, dx, 2) || !near(tag1.y - tag0.y, dy, 2)) throw new Error("the tagline did not move with the panel");
      // The name alone, off the panel.
      const head = await b.rectOf("canvas:header/main");
      await dragTo(b, "header/main/boardname", { x: head.x + name1.w / 2 + 8, y: head.y + head.h - name1.h });
      const tag2 = await b.rectOf("header/main/tagline");
      const panel2 = await b.rectOf("header/main/namepanel");
      expectEqual("the tagline stays", [Math.round(tag2.x), Math.round(tag2.y)], [Math.round(tag1.x), Math.round(tag1.y)]);
      expectEqual("the panel stays", [Math.round(panel2.x), Math.round(panel2.y)], [Math.round(panel1.x), Math.round(panel1.y)]);
      // Shrink the panel from its right edge far past the tagline: it stops at the tagline. A
      // panel that already ends there does not change, so there is no step to undo.
      const was = JSON.stringify(await b.spec());
      await pull(b, "header/main/namepanel", "e", -3000, 0);
      const steps = JSON.stringify(await b.spec()) === was ? 2 : 3;
      const panel3 = await b.rectOf("header/main/namepanel");
      const tag3 = await b.rectOf("header/main/tagline");
      if (panel3.x + panel3.w < tag3.x + tag3.w - 1) throw new Error("the panel shrank past the tagline");
      if (!near(tag3.w, tag2.w, 1)) throw new Error("the tagline scaled with the panel");
      await b.undoAll(steps);
    },
  },
  {
    id: "C10",
    name: "A square picture stays square at 1280, 800 and phone width, and nothing overlaps it",
    seed: ARCH,
    async run(b) {
      await b.select("header/main/image");
      await b.card('button[data-ratio="1"]');
      const check = async (where: string) => {
        const { frame } = await b.frame();
        const r = await frame.evaluate(() => {
          const e = document.querySelector('[data-mw-piece="header/main/image"]')!.getBoundingClientRect();
          const others = [...document.querySelectorAll('[data-mw-piece^="header/main/"]')].filter((x) => x.getAttribute("data-mw-piece") !== "header/main/image" && x.getAttribute("data-mw-piece") !== "header/main/plate");
          const hit = others.some((x) => {
            const o = x.getBoundingClientRect();
            return o.height > 0 && o.left < e.right - 1 && e.left < o.right - 1 && o.top < e.bottom - 1 && e.top < o.bottom - 1;
          });
          return { w: e.width, h: e.height, hit };
        });
        if (!near(r.w, r.h, 1)) throw new Error(`at ${where} the picture is ${r.w}x${r.h}`);
        expectEqual(`something overlaps the picture at ${where}`, r.hit, false);
      };
      await check("1280");
      await b.page.setViewportSize({ width: 800, height: 900 });
      await b.page.locator('[data-width="desktop"]').first().evaluate((x) => (x as HTMLElement).click());
      await b.settle();
      await check("800");
      await b.page.locator('[data-width="phone"]').first().evaluate((x) => (x as HTMLElement).click());
      await b.settle();
      await check("phone");
    },
  },
  {
    id: "C11",
    name: "The account menu at the canvas's bottom right opens whole above the board, and a long live name clamps to its room",
    seed: C11_SEED,
    async run(b) {
      const { frame } = await b.frame();
      const out = await frame.evaluate(() => {
        const canvas = document.querySelector('[data-mw-canvas="header/main"]')!;
        const btn = document.querySelector<HTMLElement>('[data-mw-piece="header/main/account"] summary')!;
        btn.click();
        const panel = btn.parentElement!.querySelector(":scope > div")!.getBoundingClientRect();
        // Every corner and the middle of the open menu is the menu itself, not the board over it.
        const pts = [[panel.left + 4, panel.top + 4], [panel.right - 4, panel.top + 4], [panel.left + 4, panel.bottom - 4], [panel.right - 4, panel.bottom - 4], [panel.left + panel.width / 2, panel.top + panel.height / 2]];
        scrollTo(0, Math.max(0, panel.top + scrollY - 40));
        const top = btn.parentElement!.querySelector(":scope > div")!.getBoundingClientRect();
        const shift = top.top - panel.top;
        const whole = pts.every(([x, y]) => {
          const hit = document.elementFromPoint(x!, y! + shift);
          return !!hit && btn.parentElement!.contains(hit);
        });
        // A long name in the live welcome line.
        const w = document.querySelector<HTMLElement>('[data-mw-piece="header/main/welcome"]')!;
        const name = w.querySelector<HTMLElement>(".mnt-username") ?? w;
        name.textContent = "Bartholomewmaximilianwolfgangsonvanderbeek";
        const cs = getComputedStyle(name.closest("[data-mw-room]") ?? w);
        const wr = w.getBoundingClientRect();
        const below = [...document.querySelectorAll('[data-mw-piece^="header/main/"]')].filter((x) => x !== w && x.getBoundingClientRect().top >= wr.top);
        const over = below.some((x) => {
          const o = x.getBoundingClientRect();
          return o.height > 0 && o.left < wr.right - 1 && wr.left < o.right - 1 && o.top < wr.bottom - 1;
        });
        return { overflow: getComputedStyle(canvas).overflow, isolation: getComputedStyle(canvas).isolation, whole, clamp: cs.webkitLineClamp, room: (name.closest("[data-mw-room]") ?? w).getAttribute("data-mw-room"), over };
      });
      expectEqual("canvas overflow", out.overflow, "visible");
      expectEqual("canvas isolation", out.isolation, "isolate");
      expectEqual("the whole menu shows", out.whole, true);
      expectEqual("the welcome line clamps to its room", out.clamp, out.room);
      expectEqual("the long name runs over another piece", out.over, false);
    },
  },
];
