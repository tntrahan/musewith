// Acceptance scenarios S30 and S31 (free placement plan, section 7): page containers move between
// the five page regions and size by their sides, and Jcink's ad never changes (F6, R5).

import { BASE, expectEqual, ids, type Builder, type Scenario, type Spec } from "./harness";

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
    // The editor's own toolbar may float there: only the page counts.
    const hit = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2).find((e) => e.tagName !== "MW-OVERLAY");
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

// S32 starts with the header on the left side, as a buyer would have it after S30.
const LEFT_HEADER = (() => {
  const sp = structuredClone(BASE.spec) as Spec & { layout?: { page?: Plan } };
  sp.layout = { boxes: sp.layout?.boxes ?? {}, page: { regions: { top: ["navigation"], under: ["crumbs"], left: ["header"], right: [], bottom: [] } } };
  return sp as Spec;
})();

PAGE.push({
  id: "S32",
  name: "Add a box on the left side, then drop the login link and the viewer's picture into it",
  seed: LEFT_HEADER,
  async run(b) {
    // Guests see the login link.
    await b.page.click('button[data-viewer="guest"]');
    await b.settle();
    await selectBox(b, "header");
    const add = await b.tool("add-box");
    if (!add) throw new Error("no Add a box button on the header box");
    await b.page.mouse.click(add.x, add.y);
    await b.settle();
    expectEqual("left side", (await planOf(b))?.regions.left, ["header", "box:c1"]);
    // Both the menu and the box show without scrolling: take the link, go to the box's marker,
    // then into the drop area the overlay draws for it.
    await b.select("navigation/main/login");
    const move = await b.tool("move");
    if (!move) throw new Error("no move button on the login link");
    const off = await b.offset("navigation/main/login", move);
    await b.page.mouse.move(move.x, move.y);
    await b.page.mouse.down();
    const { frame: f0 } = await b.frame();
    const mark = await f0.evaluate(() => {
      const r = document.querySelector('[data-mw-container="box:c1"]')!.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    const at = await toPage(b, mark.x, mark.y);
    await b.page.mouse.move(at.x - off.x, at.y - off.y, { steps: 12 });
    const area = await f0.evaluate(() => {
      const d = document.querySelector("mw-overlay")!.shadowRoot!.querySelector('#spots > div[data-slot="header/box-c1"]');
      const r = d?.getBoundingClientRect();
      return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
    });
    if (!area) {
      await b.page.mouse.up();
      throw new Error("no drop area shown for the box");
    }
    const to = await toPage(b, area.x, area.y);
    await b.page.mouse.move(to.x - off.x, to.y - off.y, { steps: 6 });
    await b.page.mouse.up();
    await b.settle();
    await b.chip("Your picture (menu)", async () => {
      const r = await b.rectOf("header/box-c1/login");
      return { x: r.x + r.w + 6, y: r.y + r.h / 2 };
    });
    await b.settle();
    expectEqual("in the box", ids(await b.spec(), "header", "box-c1").sort(), ["login", "myavatar"]);
    const { frame } = await b.frame();
    const inside = await frame.evaluate(() => {
      const box = document.querySelector('[data-mw-container="box:c1"]');
      const side = box?.closest('aside[aria-label="Left side"]');
      return !!side && !!box!.querySelector('[data-mw-piece="header/box-c1/login"]') && !!box!.querySelector('[data-mw-piece="header/box-c1/myavatar"]');
    });
    expectEqual("both pieces in the box on the left", inside, true);
    await b.undoAll(3);
  },
});
