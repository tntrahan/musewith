// Acceptance scenarios SH-E1 to SH-E2: the shape creator (docs/template-maker-plan.md, SH2 and SH3).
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
];
