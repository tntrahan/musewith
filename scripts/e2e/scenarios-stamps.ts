// Acceptance scenarios O1 to O3: ornament stamps (R12, docs/editor-plan-stamps.md). Each part of
// an ornament is its own piece: picked in any style from Add pieces, placed on any canvas,
// restyled and turned in its card, and restyled on phones.

import fs from "node:fs";
import path from "node:path";
import { BASE, expectEqual, onCanvas, type Builder, type Scenario, type Spec } from "./harness";

// Build your own header with Celestial ornaments, and a Celestial line stamp already on it.
const HEADER: Spec = (() => {
  const s = structuredClone(BASE.spec) as Spec & { tokens: { ornament: { family: string } } };
  s.parts.header = { part: "header.custom", modifiers: {} } as Spec["parts"][string];
  s.tokens.ornament.family = "celestial";
  return s;
})();
const WITH_STAMP: Spec = (() => {
  const s = structuredClone(HEADER) as Spec & { layout?: { boxes?: object; canvases?: Record<string, { pieces: unknown[] }> } };
  const lib = JSON.parse(fs.readFileSync(path.resolve("library/canvases.json"), "utf8")) as Record<string, { pieces: unknown[] }>;
  const c = structuredClone(lib["header.custom/main"]!);
  c.pieces.push({ id: "ornmark", entry: "ornmark", block: "orn-mark", frame: { x: 2, y: 1, w: 3, h: 4 } });
  s.layout = { ...(s.layout ?? {}), boxes: s.layout?.boxes ?? {}, canvases: { ...(s.layout?.canvases ?? {}), "header.custom/main": c } };
  return s;
})();

const closeDrawer = async (b: Builder) => {
  if (await b.page.isVisible("#pv-drawer")) await b.page.click("#pv-add");
  await b.page.waitForTimeout(200);
};

// How a stamp draws in the frame: its key and turn, mask layers and transform.
async function stamp(b: Builder, address: string): Promise<{ key: string; turn: string; masks: number; transform: string; w: number }[]> {
  const { frame } = await b.frame();
  return frame.evaluate((a) => {
    return [...document.querySelectorAll(`[data-mw-piece="${a}"]`)].map((p) => {
      const e = (p.matches("[data-mw-stamp]") ? p : p.querySelector("[data-mw-stamp]")) as HTMLElement;
      const cs = getComputedStyle(e);
      const mask = cs.maskImage || cs.getPropertyValue("-webkit-mask-image");
      return { key: e.dataset.mwStamp ?? "", turn: e.dataset.mwTurn ?? "", masks: (mask.match(/url\(/g) ?? []).length, transform: cs.transform, w: e.getBoundingClientRect().width };
    });
  }, address);
}

const pick = async (b: Builder, sel: string, value: string) => {
  await b.page.selectOption(sel, value);
  await b.settle();
};

export const STAMPS: Scenario[] = [
  {
    id: "O1",
    name: "An Art Deco line stamp from Add pieces lands on a Celestial header, draws with its line, turns left and changes to Botanical",
    seed: HEADER,
    async run(b) {
      await b.page.click("#pv-add");
      await b.page.selectOption("#pv-drawer .pv-stamp-family >> nth=0", "deco");
      await b.chip("Ornament line", async () => {
        const t = await b.rectOf("header/main/tagline");
        return { x: t.x + t.w + 120, y: t.y + 20 };
      });
      await closeDrawer(b);
      const p = onCanvas(await b.spec(), "header", "ornline");
      if (!p) throw new Error(`no line stamp on the header: ${JSON.stringify(Object.keys((await b.spec()).layout?.canvases ?? {}))} ${await b.page.evaluate(() => [...document.querySelectorAll(".pv-note, [role=alert], .pv-toast")].map((e) => e.textContent).join(" | "))}`);
      expectEqual("its own style", p.settings, { stamp: { family: "deco" } });
      const [d] = await stamp(b, "header/main/ornline");
      expectEqual("key and layers", { key: d?.key, masks: d?.masks }, { key: "deco-x-x", masks: 3 });
      if ((d?.w ?? 0) < 60) throw new Error(`the line is ${Math.round(d?.w ?? 0)} px wide`);
      // It draws in the skin's accent role, not a pale fill.
      const colors = await (await b.frame()).frame.evaluate(() => {
        const e = document.querySelector('[data-mw-piece="header/main/ornline"]') as HTMLElement;
        const probe = document.createElement("i");
        probe.style.color = "var(--color-primary)";
        document.body.append(probe);
        const want = getComputedStyle(probe).color;
        probe.remove();
        return { bg: getComputedStyle(e).backgroundColor, want };
      });
      expectEqual("drawn in the accent role", colors.bg, colors.want);
      await b.select("header/main/ornline");
      await b.page.click('.tune-stamp-turn button[data-turn="1"]');
      await b.settle();
      expectEqual("turned", onCanvas(await b.spec(), "header", "ornline")?.settings?.stamp?.turn, 1);
      const [t] = await stamp(b, "header/main/ornline");
      if (!t || t.turn !== "1" || !/matrix\(-1/.test(t.transform)) throw new Error(`not flipped: ${JSON.stringify(t)}`);
      await pick(b, ".tune-stamp-family select", "botanical");
      const [f] = await stamp(b, "header/main/ornline");
      expectEqual("restyled", f?.key, "botanical-x-x");
      await b.undoAll(3);
    },
  },
  {
    id: "O2",
    name: "A corner stamp dropped on a post card shows on every post and turns to the bottom right",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await b.page.click(`.pv-framebar button[data-page="topic"], .pv-tools button[data-page="topic"]`);
      await b.settle();
      await b.chip("Ornament corner", async () => {
        const bar = await b.rectOf("canvas:postRow/top");
        return { x: bar.x + bar.w - 30, y: bar.y + bar.h / 2 };
      });
      await closeDrawer(b);
      const s = await b.spec();
      const zone = Object.entries(s.layout?.canvases ?? {}).find(([k, c]) => k.startsWith(`${s.parts.postRow!.part}/`) && c.pieces.some((x) => x.id === "orncorner"));
      if (!zone) throw new Error("no corner stamp on the post card");
      const address = `postRow/${zone[0].split("/")[1]}/orncorner`;
      const all = await stamp(b, address);
      if (all.length < 2 || all.some((x) => x.masks !== 1)) throw new Error(`the corner does not show on every post: ${JSON.stringify(all)}`);
      await b.select(address);
      await b.page.click('.tune-stamp-turn button[data-turn="2"]');
      await b.settle();
      const turned = await stamp(b, address);
      if (turned.some((x) => x.turn !== "2" || !/matrix\(-1, 0, 0, -1/.test(x.transform))) throw new Error(`not turned: ${JSON.stringify(turned)}`);
      await b.undoAll(2);
    },
  },
  {
    id: "O3",
    name: "At 375 px a tap selects a stamp, and its card changes its style. Nothing drags",
    seed: WITH_STAMP,
    async run(b) {
      await b.page.setViewportSize({ width: 375, height: 812 });
      await b.open(structuredClone(WITH_STAMP));
      await b.page.evaluate(() => document.querySelector(".pv-fit")!.scrollIntoView({ block: "start" }));
      await b.page.waitForTimeout(300);
      const r = await b.rectOf("header/main/ornmark");
      await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2);
      await b.page.waitForTimeout(300);
      expectEqual("selected", await b.selRef(), "p:header/main/ornmark");
      if (!(await b.page.isVisible(".tune-stamp-card .tune-stamp-family select"))) throw new Error("no stamp card on the phone");
      await pick(b, ".tune-stamp-card .tune-stamp-family select", "minimal");
      expectEqual("restyled", onCanvas(await b.spec(), "header", "ornmark")?.settings, { stamp: { family: "minimal" } });
      const [m] = await stamp(b, "header/main/ornmark");
      expectEqual("key", m?.key, "minimal-x-x");
    },
  },
];
