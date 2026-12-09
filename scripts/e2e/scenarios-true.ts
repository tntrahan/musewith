// Acceptance scenarios for true drag and drop (docs/editor-plan-true-drag.md, Tracey 2026-12-09).
// S36 (T1): the piece itself follows the pointer, the landing outline sits where the piece
// shows, and after the drop the piece is on the page and in front, never lost. Moved onto the
// header canvas in K3 (2026-12-09).

import { expectEqual, onCanvas, type Scenario } from "./harness";

export const TRUE: Scenario[] = [
  {
    id: "S36",
    name: "Quick Links follows the pointer, lands where it shows one step lower, and stays in view",
    async run(b) {
      const before = await b.rectOf("header/main/quicklinks");
      await b.select("header/main/quicklinks");
      const move = await b.tool("move");
      if (!move) throw new Error("no move button on Quick Links");
      await b.page.mouse.move(move.x, move.y);
      await b.page.mouse.down();
      // Down by a little more than its own height.
      const dy = before.h + 20;
      await b.page.mouse.move(move.x, move.y + dy, { steps: 12 });
      const { frame, scale } = await b.frame();
      // The piece itself moved with the pointer, as it looks.
      const lifted = await frame.evaluate(`(() => { const e = document.querySelector('[data-mw-piece="header/main/quicklinks"]'); return getComputedStyle(e).translate; })()`);
      const ty = parseFloat(String(lifted).split(" ")[1] ?? "0");
      if (!(Math.abs(ty * scale - dy) < 2)) throw new Error(`the piece moved ${ty * scale} px, the pointer ${dy}`);
      // The outline shows where it lands: its top within one row of the piece's top.
      const fb = await b.feedback();
      if (!fb.box) throw new Error("no landing outline");
      const top = await frame.evaluate(`document.querySelector('[data-mw-piece="header/main/quicklinks"]').getBoundingClientRect().top`);
      if (!(Math.abs(fb.box.top - (top as number)) < 60)) throw new Error(`the outline sits at ${fb.box.top}, the piece at ${top}`);
      await b.page.mouse.up();
      await b.settle();
      const s = await b.spec();
      const ql = onCanvas(s, "header", "quicklinks");
      if (!ql || ql.hidden) throw new Error(`Quick Links is ${JSON.stringify(ql)}`);
      // On the page, below where it was, and nothing covers its middle.
      const after = await b.rectOf("header/main/quicklinks");
      expectEqual("lower than before", after.y > before.y, true);
      const { frame: f2 } = await b.frame();
      const onTop = await f2.evaluate(`(() => { const e = document.querySelector('[data-mw-piece="header/main/quicklinks"]'); const r = e.getBoundingClientRect(); const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!hit && e.contains(hit); })()`);
      expectEqual("in view and in front", onTop, true);
      await b.undoAll(1);
    },
  },
  {
    id: "S37",
    name: "Quick Links goes 16 px lower and lands 16 px lower, nothing else moves (fine rows)",
    async run(b) {
      const before = await b.rectOf("header/main/quicklinks");
      const staff = await b.rectOf("header/main/staff");
      const { scale } = await b.frame();
      await b.select("header/main/quicklinks");
      const move = await b.tool("move");
      if (!move) throw new Error("no move button on Quick Links");
      await b.page.mouse.move(move.x, move.y);
      await b.page.mouse.down();
      await b.page.mouse.move(move.x, move.y + 16 * scale, { steps: 8 });
      await b.page.mouse.up();
      await b.settle();
      const s = await b.spec();
      expectEqual("on the header canvas", !!onCanvas(s, "header", "quicklinks"), true);
      const after = await b.rectOf("header/main/quicklinks");
      const moved = (after.y - before.y) / scale;
      if (!(Math.abs(moved - 16) <= 4)) throw new Error(`Quick Links moved ${moved} px, not 16`);
      const staff2 = await b.rectOf("header/main/staff");
      // The first edit on a header snaps every piece onto the canvas's 48 columns: up to half a
      // column, never more (K3, docs/decisions-log.md).
      const half = (await b.rectOf("canvas:header/main")).w / 48 / 2 + 1;
      if (Math.abs(staff2.y - staff.y) > 2 || Math.abs(staff2.x - staff.x) > half) throw new Error(`Staff moved from ${JSON.stringify(staff)} to ${JSON.stringify(staff2)}`);
      await b.undoAll(1);
    },
  },
];
