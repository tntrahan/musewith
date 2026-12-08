// Acceptance scenarios S30 and S31 (free placement plan, section 7): page containers move between
// the five page regions and size by their sides, and Jcink's ad never changes (F6, R5).

import { expectEqual, type Builder, type Scenario } from "./harness";

type Plan = { regions: Record<string, string[]>; sizes?: Record<string, { width?: "full" | { px: number }; align?: string; minHeight?: number }> };
const planOf = async (b: Builder): Promise<Plan | undefined> => ((await b.spec()).layout as { page?: Plan } | undefined)?.page;

// The fixed points, in frame pixels: the board and the two marks around the ad.
async function marks(b: Builder): Promise<{ board: { l: number; t: number; r: number; b: number }; ad: number; adEnd: number; vh: number }> {
  const { frame } = await b.frame();
  return frame.evaluate(() => {
    const w = document.getElementById("innerwrapper")!.getBoundingClientRect();
    const ad = document.querySelector('mw-mark[data-k="ad"]')!.getBoundingClientRect().top;
    const adEnd = document.querySelector('mw-mark[data-k="adend"]')!.getBoundingClientRect().top;
    return { board: { l: w.left, t: w.top, r: w.right, b: w.bottom }, ad, adEnd, vh: innerHeight };
  });
}

// A mock ad (728 by 90, as Jcink's free boards show) laid between the ad marks, then measured:
// its size, its left edge, and whether anything covers its middle.
async function adAt(b: Builder, width: "desktop" | "tablet" | "phone"): Promise<string> {
  await b.page.click(`button[data-width="${width}"]`);
  await b.settle();
  const { frame } = await b.frame();
  return frame.evaluate(() => {
    const m = document.querySelector('mw-mark[data-k="ad"]')!;
    const ad = document.createElement("div");
    ad.id = "mw-mock-ad";
    ad.style.cssText = "width:728px;max-width:100%;height:90px;margin:0 auto;background:#ccc";
    m.after(ad);
    ad.scrollIntoView({ block: "center" });
    const r = ad.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    ad.remove();
    return `${Math.round(r.width)}x${Math.round(r.height)} at ${Math.round(r.left)}${hit === ad ? "" : " covered"}`;
  });
}

const ads = async (b: Builder) => {
  const out = [await adAt(b, "phone"), await adAt(b, "tablet"), await adAt(b, "desktop")];
  return out.join(", ");
};

// Click the header box, then step out with Escape until the box itself is selected.
async function selectBox(b: Builder, c: string): Promise<void> {
  const address = `page.${c}@0`;
  await b.settle();
  const { frame } = await b.frame();
  await frame.evaluate(() => scrollTo(0, 0));
  await b.page.waitForTimeout(150);
  const p = await b.hitPoint(`el:${address}`);
  await b.page.mouse.click(p.x, p.y);
  for (let i = 0; i < 8; i++) {
    await b.page.waitForTimeout(80);
    const now = await b.selRef();
    if (now === `a:${address}`) return;
    if (!now) break;
    await b.page.keyboard.press("Escape");
  }
  throw new Error(`could not select the ${c} box (selected: ${await b.selRef()})`);
}

// Frame pixels to page pixels.
async function toPage(b: Builder, fx: number, fy: number): Promise<{ x: number; y: number }> {
  const { x, y, scale } = await b.frame();
  return { x: x + fx * scale, y: y + fy * scale };
}

// Take the box by its move button, then go to a frame point and release. `scroll` scrolls the
// frame to its end first (the page's bottom region lies far below).
async function moveBox(b: Builder, c: string, to: (m: Awaited<ReturnType<typeof marks>>) => { x: number; y: number }, scroll = false): Promise<string> {
  await selectBox(b, c);
  const move = await b.tool("move");
  if (!move) throw new Error(`no move button on the ${c} box`);
  await b.page.mouse.move(move.x, move.y);
  await b.page.mouse.down();
  await b.page.mouse.move(move.x + 20, move.y + 20, { steps: 4 });
  if (scroll) {
    const { frame } = await b.frame();
    // Whatever scrolls the page (the frame's body may), bring the board's end into view.
    await frame.evaluate(() => {
      for (let e: Element | null = document.getElementById("innerwrapper"); e; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 4) e.scrollTop = e.scrollHeight;
      scrollTo(0, document.documentElement.scrollHeight);
    });
    await b.page.waitForTimeout(200);
  }
  const m = await marks(b);
  const f = to(m);
  const p = await toPage(b, f.x, f.y);
  await b.page.mouse.move(p.x, p.y, { steps: 12 });
  const { frame } = await b.frame();
  const refused = await frame.evaluate(() => {
    const r = document.querySelector("mw-overlay")!.shadowRoot!.getElementById("refused")!;
    return getComputedStyle(r).display !== "none" ? r.textContent ?? "" : "";
  });
  await b.page.mouse.up();
  await b.settle();
  return refused;
}

export const PAGE: Scenario[] = [
  {
    id: "S30",
    name: "The header moves under the ad and to the left side, never to the bottom, and the ad stays the same",
    async run(b) {
      const before = await ads(b);
      await moveBox(b, "header", (m) => ({ x: (m.board.l + m.board.r) / 2, y: (m.adEnd + m.board.t) / 2 }));
      expectEqual("header region", (await planOf(b))?.regions.under?.includes("header"), true);
      expectEqual("ad under a moved header", await ads(b), before);
      await moveBox(b, "header", (m) => ({ x: m.board.l / 2, y: Math.min(m.vh - 40, m.board.t + 120) }));
      expectEqual("header region", (await planOf(b))?.regions.left?.includes("header"), true);
      expectEqual("ad with the header on the left", await ads(b), before);
      const said = await moveBox(b, "header", (m) => ({ x: (m.board.l + m.board.r) / 2, y: Math.min(m.vh - 2, m.board.b + 12) }), true);
      if (!/can't go in the bottom/.test(said)) throw new Error(`the bottom should refuse the header, said: "${said}"`);
      expectEqual("header still on the left", (await planOf(b))?.regions.left?.includes("header"), true);
      await b.undoAll(2);
    },
  },
  {
    id: "S31",
    name: "The header's right side drags to 900 px wide, Center centers it",
    async run(b) {
      await selectBox(b, "header");
      const h = await b.tool("h-e");
      if (!h) throw new Error("no right side handle on the header box");
      const { frame } = await b.frame();
      const left = await frame.evaluate(() => document.querySelector('[data-mw-container="header"]')!.getBoundingClientRect().left);
      await b.page.mouse.move(h.x, h.y);
      await b.page.mouse.down();
      const to = await toPage(b, left + 903, 0);
      await b.page.mouse.move(to.x, h.y, { steps: 12 });
      const label = await frame.evaluate(() => document.querySelector("mw-overlay")!.shadowRoot!.getElementById("boxwords")!.textContent);
      expectEqual("size shown while dragging", label, "900 px wide");
      await b.page.mouse.up();
      await b.settle();
      expectEqual("header width", JSON.stringify((await planOf(b))?.sizes?.header?.width), JSON.stringify({ px: 900 }));
      await selectBox(b, "header");
      const center = await b.tool("al-center");
      if (!center) throw new Error("no Center button on the header box");
      await b.page.mouse.click(center.x, center.y);
      await b.settle();
      expectEqual("header align", (await planOf(b))?.sizes?.header?.align, "center");
      const { frame: f2 } = await b.frame();
      const box = await f2.evaluate(() => {
        const e = document.querySelector('[data-mw-container="header"]')!;
        const r = e.getBoundingClientRect();
        const p = e.parentElement!.getBoundingClientRect();
        return { w: Math.round(r.width), gap: Math.abs(r.left - p.left - (p.right - r.right)) };
      });
      expectEqual("header width on the page", box.w, 900);
      if (box.gap > 2) throw new Error(`header not centered: the sides differ by ${box.gap} px`);
      await b.undoAll(2);
    },
  },
];
