// The preview frame's drag state machine (src/editor/frame/drag.ts), driven with made-up
// pointer events in jsdom: the threshold, every way a drag is lost, a second pointer, and that
// a release over nothing sends nothing. Also the scene the frame builds from marked HTML.
import { describe, expect, it } from "vitest";
import { JSDOM, type DOMWindow } from "jsdom";
import { DragMachine, THRESHOLD, resizeCell, type Feedback, type Grab, type Sent, guidesFor } from "../editor/frame/drag";
import { buildScene } from "../editor/frame/scene";
import type { SlotScene } from "../editor/drop";
import type { FrameBoot } from "../editor/protocol";

const slot = { section: "header" as const, slot: "branding" };
// One flow spot, a column: name (0 to 40), search (50 to 90).
const SCENE: SlotScene[] = [
  {
    slot,
    component: "wrapper",
    rect: { left: 0, top: 0, right: 200, bottom: 90 },
    depth: 0,
    takes: ["name", "search", "staff", "fact"],
    template: "wrapper",
    mode: "flow",
    axis: "column",
    pieces: [
      { id: "name", rect: { left: 0, top: 0, right: 200, bottom: 40 } },
      { id: "search", rect: { left: 0, top: 50, right: 200, bottom: 90 } },
    ],
  },
];
const MOVE_NAME: Grab = { kind: "move", piece: { ...slot, id: "name" }, info: { piece: { ...slot, id: "name" }, component: "wrapper", kind: "name", own: true } };

function rig() {
  const sent: Sent[] = [];
  const drawn: (Feedback | null)[] = [];
  const m = new DragMachine({ scene: () => SCENE, send: (x) => sent.push(x), draw: (f) => drawn.push(f) });
  return { m, sent, drawn };
}

const ptr = (win: DOMWindow, type: string, id: number, x: number, y: number) => win.dispatchEvent(new win.PointerEvent(type, { pointerId: id, clientX: x, clientY: y, bubbles: true }));

describe("drag state machine", () => {
  it("starts only after the pointer moves 4 px", () => {
    const { m, drawn } = rig();
    m.press(1, 100, 10, MOVE_NAME);
    m.move(1, 100 + THRESHOLD - 1, 10);
    expect(m.state).toBe("pressed");
    expect(drawn).toEqual([]);
    m.move(1, 100, 10 + THRESHOLD);
    expect(m.state).toBe("dragging");
    expect(drawn.at(-1)?.target).toEqual({ kind: "insert", slot, index: 0 });
  });

  it("sends on release the same target it drew", () => {
    const { m, sent, drawn } = rig();
    m.press(1, 100, 10, MOVE_NAME);
    m.move(1, 100, 85); // past the middle of search
    const shown = drawn.at(-1)!.target;
    expect(shown).toEqual({ kind: "insert", slot, index: 1 });
    expect(drawn.at(-1)!.bar).toBeDefined();
    m.release(1, 100, 85);
    expect(sent).toEqual([{ t: "drop", piece: MOVE_NAME.kind === "move" ? MOVE_NAME.piece : null, target: shown }]);
    expect(m.state).toBe("idle");
    expect(drawn.at(-1)).toBeNull();
  });

  it("sends nothing on a release over nothing", () => {
    const { m, sent } = rig();
    m.press(1, 100, 10, MOVE_NAME);
    m.move(1, 600, 600);
    m.release(1, 600, 600);
    expect(sent).toEqual([]);
    expect(m.state).toBe("idle");
  });

  it("sends nothing on a release before the threshold (a click)", () => {
    const { m, sent } = rig();
    m.press(1, 100, 10, MOVE_NAME);
    m.release(1, 101, 10);
    expect(sent).toEqual([]);
    expect(m.state).toBe("idle");
  });

  it("ignores a second pointer", () => {
    const { m, sent } = rig();
    m.press(1, 100, 10, MOVE_NAME);
    expect(m.press(2, 100, 60, MOVE_NAME)).toBe(false);
    m.move(1, 100, 85);
    m.move(2, 600, 600);
    m.release(2, 600, 600);
    expect(m.state).toBe("dragging");
    m.release(1, 100, 85);
    expect(sent).toHaveLength(1);
  });

  for (const [what, act] of [
    ["pointercancel", (w: DOMWindow) => ptr(w, "pointercancel", 1, 100, 85)],
    ["Escape", (w: DOMWindow) => w.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }))],
    ["the window losing focus", (w: DOMWindow) => w.dispatchEvent(new w.FocusEvent("blur"))],
  ] as const) {
    it(`cancels on ${what}`, () => {
      const { window: win } = new JSDOM("<!doctype html><body></body>");
      const { m, sent, drawn } = rig();
      m.listen(win as unknown as Window);
      m.press(1, 100, 10, MOVE_NAME);
      ptr(win, "pointermove", 1, 100, 85);
      expect(m.state).toBe("dragging");
      act(win);
      expect(m.state).toBe("idle");
      expect(drawn.at(-1)).toBeNull();
      ptr(win, "pointerup", 1, 100, 85);
      expect(sent).toEqual([]);
    });
  }

  it("cancels when the grip loses its pointer capture", () => {
    const { m, sent } = rig();
    m.press(7, 100, 10, MOVE_NAME);
    m.move(7, 100, 85);
    m.lost(3); // another pointer: no effect
    expect(m.state).toBe("dragging");
    m.lost(7);
    expect(m.state).toBe("idle");
    m.release(7, 100, 85);
    expect(sent).toEqual([]);
  });

  it("runs window pointer events through the same machine", () => {
    const { window: win } = new JSDOM("<!doctype html><body></body>");
    const { m, sent } = rig();
    m.listen(win as unknown as Window);
    m.press(1, 100, 10, MOVE_NAME);
    ptr(win, "pointermove", 1, 100, 85);
    ptr(win, "pointerup", 1, 100, 85);
    expect(sent).toEqual([{ t: "drop", piece: { ...slot, id: "name" }, target: { kind: "insert", slot, index: 1 } }]);
  });

  it("an armed chip starts dragging at once and sends add", () => {
    const { m, sent } = rig();
    m.press(-2, 100, 45, { kind: "add", info: { kind: "fact", own: false } }, true);
    expect(m.state).toBe("dragging");
    m.release(-2, 100, 45);
    expect(sent).toEqual([{ t: "add", target: { kind: "insert", slot, index: 1 } }]);
  });

  it("resizes from any edge: the opposite sides stay put", () => {
    const c = { c: 3, w: 2, r: 2, h: 2 };
    expect(resizeCell(c, "w", 1, 1, 12, 6)).toEqual({ c: 1, w: 4, r: 2, h: 2 });
    expect(resizeCell(c, "n", 1, 1, 12, 6)).toEqual({ c: 3, w: 2, r: 1, h: 3 });
    expect(resizeCell(c, "nw", 9, 9, 12, 6)).toEqual({ c: 4, w: 1, r: 3, h: 1 });
    expect(resizeCell(c, "se", 20, 20, 12, 6)).toEqual({ c: 3, w: 10, r: 2, h: 5 });
    expect(resizeCell(c, "e", 1, 1, 12, 6)).toEqual({ c: 3, w: 1, r: 2, h: 2 });
  });

  it("resizes by cells and sends only a real change", () => {
    const xs: [number, number][] = [0, 1, 2, 3].map((i) => [i * 50, i * 50 + 40]);
    const ys: [number, number][] = [
      [0, 30],
      [40, 70],
    ];
    const grab: Grab = { kind: "resize", piece: { ...slot, id: "name" }, cell: { c: 1, w: 1, r: 1, h: 1 }, edge: "se", xs, ys };
    const { m, sent, drawn } = rig();
    m.press(1, 40, 30, grab);
    m.move(1, 145, 60);
    expect(drawn.at(-1)?.size).toEqual({ c: 1, r: 1, w: 3, h: 2 });
    m.release(1, 145, 60);
    expect(sent).toEqual([{ t: "resize", piece: { ...slot, id: "name" }, c: 1, r: 1, w: 3, h: 2 }]);
    m.press(1, 40, 30, grab);
    m.move(1, 30, 20);
    m.release(1, 30, 20);
    expect(sent).toHaveLength(1);
  });
});

describe("frame scene", () => {
  const boot: FrameBoot = {
    gen: 1,
    mode: "edit",
    slots: {
      "header/branding": { component: "wrapper", takes: ["name", "search"], template: "wrapper", mode: "flow", axis: "column" },
      "header/info": { component: "wrapper", takes: ["search", "staff"], template: "wrapper", mode: "flow", axis: "column" },
    },
    scope: {},
    names: {},
    selected: null,
    scroll: null,
  };
  it("gives one entry per marked spot copy and skips pieces with no size", () => {
    const { window: win } = new JSDOM(
      `<!doctype html><body>
      <div><!--mw-slot header/branding--><h1 data-mw-piece="header/branding/name">N</h1><form data-mw-piece="header/branding/search"></form><!--/mw-slot--></div>
      <div><!--mw-slot header/info--><div data-mw-piece="header/info/staff">S</div><!--/mw-slot--></div>
      <div><!--mw-slot header/info--><div data-mw-piece="header/info/staff">S</div><!--/mw-slot--></div>
      </body>`,
    );
    // jsdom lays nothing out: give every piece a box, except the search form.
    let y = 0;
    for (const el of win.document.querySelectorAll("[data-mw-piece]")) {
      const top = (y += 50);
      const hidden = el.tagName === "FORM";
      (el as HTMLElement).getBoundingClientRect = () => ({ left: 0, top, right: hidden ? 0 : 100, bottom: hidden ? top : top + 40, width: hidden ? 0 : 100, height: hidden ? 0 : 40, x: 0, y: top, toJSON() {} }) as DOMRect;
    }
    const scene = buildScene(win.document, boot);
    expect(scene.map((s) => s.slot.slot)).toEqual(["branding", "info", "info"]);
    expect(scene[0]!.pieces.map((p) => p.id)).toEqual(["name"]);
    expect(scene[1]!.rect.top).not.toBe(scene[2]!.rect.top);
    expect(scene[0]!.template).toBe("wrapper");
  });
});

describe("smart guides (T3)", () => {
  const R = (left: number, top: number, right: number, bottom: number) => ({ left, top, right, bottom });
  it("a landing whose left and top line up with another piece shows both pink lines, nothing for a near miss", () => {
    const g = guidesFor(R(100, 50, 200, 90), R(0, 0, 600, 300), [R(100, 50, 160, 70), R(305, 200, 400, 260)]);
    expect(g.some((l) => l.right - l.left === 2 && l.left === 99)).toBe(true);
    expect(g.some((l) => l.bottom - l.top === 2 && l.top === 49)).toBe(true);
    expect(g.every((l) => l.left < 300)).toBe(true);
  });
  it("the box's middle and edges and the box's own edges count, both ways", () => {
    expect(guidesFor(R(250, 10, 350, 40), R(0, 0, 600, 300), [])).toEqual([R(299, 0, 301, 300)]);
    const g = guidesFor(R(0, 0, 300, 150), R(0, 0, 600, 300), []);
    expect(g).toContainEqual(R(-1, 0, 1, 300));
    expect(g).toContainEqual(R(299, 0, 301, 300));
    expect(g).toContainEqual(R(0, -1, 600, 1));
    expect(g).toContainEqual(R(0, 149, 600, 151));
  });
});
