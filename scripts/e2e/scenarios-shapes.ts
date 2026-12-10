// Acceptance scenarios SH-E1 to SH-E3: the shape creator (docs/template-maker-plan.md, SH2 and SH3).
// A drawn shape piece on a header canvas takes a starting shape, an outline and point edits from
// its card, and the preview masks it to the drawing.

import fs from "node:fs";
import path from "node:path";
import { BASE, expectEqual, onCanvas, type Builder, type Scenario, type Spec } from "./harness";

const WITH_SHAPE: Spec = (() => {
  const s = structuredClone(BASE.spec) as Spec & { layout?: { boxes?: object; canvases?: Record<string, { pieces: unknown[] }> } };
  s.parts.header = { part: "header.custom", modifiers: {} } as Spec["parts"][string];
  const lib = JSON.parse(fs.readFileSync(path.resolve("library/canvases.json"), "utf8")) as Record<string, { pieces: unknown[] }>;
  const c = structuredClone(lib["header.custom/main"]!);
  c.pieces.push({ id: "shapecustom", entry: "shapecustom", block: "sh-custom", frame: { x: 2, y: 1, w: 6, h: 6 } });
  s.layout = { ...(s.layout ?? {}), boxes: s.layout?.boxes ?? {}, canvases: { ...(s.layout?.canvases ?? {}), "header.custom/main": c } };
  return s;
})();

// How the shape piece draws in the frame: its key and how many mask layers it and its outline use.
async function drawn(b: Builder): Promise<{ key: string; mask: boolean; line: boolean; w: number }> {
  const { frame } = await b.frame();
  return frame.evaluate(() => {
    const p = document.querySelector('[data-mw-piece="header/main/shapecustom"]') as HTMLElement;
    const e = (p.matches("[data-mw-shape]") ? p : p.querySelector("[data-mw-shape]")) as HTMLElement;
    const cs = getComputedStyle(e);
    const after = getComputedStyle(e, "::after");
    const mask = /url\(/.test(cs.maskImage || cs.getPropertyValue("-webkit-mask-image"));
    const line = /url\(/.test(after.maskImage || after.getPropertyValue("-webkit-mask-image"));
    return { key: e.dataset.mwShape ?? "", mask, line, w: e.getBoundingClientRect().width };
  });
}

export const SHAPES: Scenario[] = [
  {
    id: "SH-E1",
    name: "A drawn shape takes the star start, an outline, and loses a point, all masked in the preview and undone",
    seed: WITH_SHAPE,
    async run(b) {
      const plain = await drawn(b);
      expectEqual("a plain box at first", { key: plain.key, mask: plain.mask }, { key: "", mask: false });
      if (plain.w < 20) throw new Error(`the shape is ${Math.round(plain.w)} px wide`);
      await b.select("header/main/shapecustom");
      await b.page.selectOption(".tune-shape-start select", "star");
      await b.settle();
      expectEqual("star points", onCanvas(await b.spec(), "header", "shapecustom")?.settings?.shape?.points.length, 10);
      const star = await drawn(b);
      if (!star.key || !star.mask || star.line) throw new Error(`star not masked: ${JSON.stringify(star)}`);
      await b.page.selectOption(".tune-shape-line select >> nth=0", "3");
      await b.settle();
      expectEqual("outline", onCanvas(await b.spec(), "header", "shapecustom")?.settings?.shape?.line, { w: 3, color: "border" });
      if (!(await drawn(b)).line) throw new Error("no outline drawn");
      await b.page.click(".tune-shape-remove");
      await b.settle();
      expectEqual("a point removed", onCanvas(await b.spec(), "header", "shapecustom")?.settings?.shape?.points.length, 9);
      await b.undoAll(3);
      expectEqual("back to plain", onCanvas(await b.spec(), "header", "shapecustom")?.settings, undefined);
    },
  },
  {
    id: "SH-E2",
    name: "Dragging a point on the drawing board moves it, snapped to 5%",
    seed: WITH_SHAPE,
    async run(b) {
      await b.select("header/main/shapecustom");
      const board = await b.page.locator(".tune-shape-board").boundingBox();
      if (!board) throw new Error("no drawing board");
      // The board shows -40 to 1040, so point 0 (0, 0) sits 40/1080 in from the corner.
      const px = (v: number) => ((v + 40) / 1080) * board.width;
      await b.page.mouse.move(board.x + px(0), board.y + px(0));
      await b.page.mouse.down();
      await b.page.mouse.move(board.x + px(140), board.y + px(260), { steps: 4 });
      await b.page.mouse.up();
      await b.settle();
      expectEqual("moved and snapped", onCanvas(await b.spec(), "header", "shapecustom")?.settings?.shape?.points[0], { x: 150, y: 250 });
    },
  },
  {
    id: "SH-E3",
    name: "Any box takes a custom shape: the post box draws its own, starts as an arch and is masked to it",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await b.page.click('.pv-framebar button[data-page="topic"], .pv-tools button[data-page="topic"]');
      await b.settle();
      const { frame, x, y, scale } = await b.frame();
      const at = await frame.evaluate(() => {
        const edit = document.querySelector('[id^="pid_"]');
        if (!edit) return null;
        edit.scrollIntoView({ block: "center" });
        const r = edit.getBoundingClientRect();
        return { x: r.left + Math.min(20, r.width / 2), y: r.top + Math.min(10, r.height / 2) };
      });
      if (!at) throw new Error("no post on the topic page");
      await b.page.waitForTimeout(150);
      await b.page.mouse.click(x + at.x * scale, y + at.y * scale);
      await b.page.waitForTimeout(150);
      const ref = await b.selRef();
      if (!ref.startsWith("a:")) throw new Error(`the click selected no element (${ref})`);
      const address = ref.slice(2);
      await b.page.click("#tune-tab-style");
      await b.page.locator('.tune-inspect .tune-row[data-find="Draw my own shape"] wa-switch').first().evaluate((c) => {
        const sw = c as HTMLElement & { checked: boolean };
        sw.checked = true;
        sw.dispatchEvent(new Event("change", { bubbles: true }));
      });
      await b.settle();
      const n = await b.page.locator(".tune-inspect .tune-shape-start select").count();
      if (!n) throw new Error(`no shape editor; shape set: ${JSON.stringify(((await b.spec()) as unknown as { tokens: { elements?: Record<string, { shape?: unknown }> } }).tokens.elements?.[address]?.shape ?? null)}`);
      await b.page.locator(".tune-inspect .tune-shape-start select").first().evaluate((sel) => {
        (sel as HTMLSelectElement).value = "arch";
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      });
      await b.settle();
      const mine = (await b.spec()) as unknown as { tokens: { elements?: Record<string, { shape?: { points: unknown[] } }> } };
      expectEqual("arch points", mine.tokens.elements?.[address]?.shape?.points.length, 5);
      if ((await b.frame()).frame === null) throw new Error("no frame");
      const masked = await (await b.frame()).frame.evaluate(() => {
        const e = document.querySelector('[id^="pid_"]') as HTMLElement;
        for (let n: HTMLElement | null = e; n; n = n.parentElement) {
          const c = getComputedStyle(n);
          if (/url\(/.test(c.maskImage || c.getPropertyValue("-webkit-mask-image"))) return true;
        }
        return false;
      });
      if (!masked) throw new Error("the post box is not masked");
      await b.undoAll(2);
    },
  },
];
