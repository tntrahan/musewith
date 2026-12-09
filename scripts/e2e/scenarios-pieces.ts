// Acceptance scenarios C12 to C17: Tracey's first test of the canvas header on the live builder
// (2026-12-09, Build your own header). The Welcome piece, the ornament divider and plain shapes
// from Add pieces, and toolbar buttons that would do nothing. C16 and C17 come from her next
// note: Your picture (menu) dropped on the header showed an empty box, and a tap on a chip did
// nothing.

import { BASE, expectEqual, onCanvas, type Builder, type Scenario, type Spec } from "./harness";

// Build your own header, with an ornament style picked (Celestial) and no ornament spot on.
const CUSTOM: Spec = (() => {
  const s = structuredClone(BASE.spec) as Spec & { tokens: { ornament: { family: string } } };
  s.parts.header = { part: "header.custom", modifiers: {} } as Spec["parts"][string];
  s.tokens.ornament.family = "celestial";
  return s;
})();

const closeDrawer = async (b: Builder) => {
  if (await b.page.isVisible("#pv-drawer")) await b.page.click("#pv-add");
  await b.page.waitForTimeout(200);
};

// A point beside the tagline, `dx` pixels to its right (negative: left of it) and `dy` below.
const besideTagline = (b: Builder, dx: number, dy: number) => async () => {
  const t = await b.rectOf("header/main/tagline");
  return { x: (dx < 0 ? t.x : t.x + t.w) + dx, y: t.y + dy };
};

// How a piece draws, read in the frame.
async function look(b: Builder, id: string): Promise<{ text: string; bg: string; mask: string; w: number; h: number }> {
  const { frame } = await b.frame();
  return frame.evaluate((a) => {
    const e = document.querySelector(`[data-mw-piece="${a}"]`) as HTMLElement;
    const cs = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    return { text: (e.textContent ?? "").replace(/\s+/g, " ").trim(), bg: cs.backgroundColor, mask: cs.maskImage || cs.getPropertyValue("-webkit-mask-image"), w: r.width, h: r.height };
  }, `header/main/${id}`);
}

const tools = async (b: Builder) =>
  (await b.frame()).frame.evaluate(() => {
    const r = document.querySelector("mw-overlay")!.shadowRoot!;
    return { forward: (r.getElementById("forward") as HTMLButtonElement).disabled, backward: (r.getElementById("backward") as HTMLButtonElement).disabled };
  });

export const PIECES: Scenario[] = [
  {
    id: "C12",
    name: "The Welcome piece on the header shows a member's name and moves anywhere in the header",
    seed: CUSTOM,
    async run(b) {
      await b.chip("Welcome with your name", besideTagline(b, 200, 10));
      await closeDrawer(b);
      const w = await look(b, "myname");
      expectEqual("Welcome words", w.text, "Welcome, Member Name");
      const at = (await b.spec()).layout!.canvases!["header.custom/main"]!.pieces.find((p) => p.id === "myname")!;
      const img = await b.rectOf("header/main/image");
      await b.dragPiece("header/main/myname", () => ({ x: img.x - 150, y: img.y + 30 }), "header/main/image");
      const now = onCanvas(await b.spec(), "header", "myname");
      if (!now) throw new Error("the Welcome left the header");
      if (now.frame.x >= at.frame.x) throw new Error(`the Welcome did not move left: ${JSON.stringify(at.frame)} to ${JSON.stringify(now.frame)}`);
      // On one line: its words fit the width it starts with.
      const one = await look(b, "myname");
      if (one.h > 40) throw new Error(`the Welcome wraps (${Math.round(one.h)} px tall)`);
      await b.undoAll(2);
    },
  },
  {
    id: "C13",
    name: "An ornament divider from Add pieces shows the skin's motif on the header",
    seed: CUSTOM,
    async run(b) {
      await b.chip("Ornament divider", besideTagline(b, -250, 10));
      await closeDrawer(b);
      const d = onCanvas(await b.spec(), "header", "divider");
      expectEqual("divider block", d?.block, "hd-divider");
      const l = await look(b, "divider");
      if (!/url\(/.test(l.mask)) throw new Error(`the divider has no motif: ${l.mask.slice(0, 80)}`);
      if (l.w < 60) throw new Error(`the divider is ${Math.round(l.w)} px wide`);
      await b.undoAll(1);
    },
  },
  {
    id: "C14",
    name: "A box, a circle and a line from Add pieces land on the header, filled, with no Words settings",
    seed: CUSTOM,
    async run(b) {
      await b.chip("Box shape", besideTagline(b, -250, -120));
      await b.chip("Circle shape", besideTagline(b, 150, -120));
      await b.chip(/^Line$/, besideTagline(b, 150, 40));
      await closeDrawer(b);
      for (const id of ["shaperect", "shapecircle", "shapeline"]) {
        if (!onCanvas(await b.spec(), "header", id)) throw new Error(`no ${id} on the header`);
        const l = await look(b, id);
        if (l.bg === "rgba(0, 0, 0, 0)") throw new Error(`${id} has no fill`);
      }
      await b.select("header/main/shapecircle");
      const words = await b.page.evaluate(() => [...document.querySelectorAll(".tune-inspect-group")].some((d) => !(d as HTMLElement).hidden && /^Words/.test(d.querySelector("summary")?.textContent ?? "")));
      expectEqual("a Words group shows for a shape", words, false);
      await b.undoAll(3);
    },
  },
  {
    id: "C15",
    name: "Bring forward and Send back dim when they would change nothing",
    seed: CUSTOM,
    async run(b) {
      await b.select("header/main/boardname");
      expectEqual("alone: forward and back dimmed", await tools(b), { forward: true, backward: true });
      await b.chip("Box shape", async () => {
        const r = await b.rectOf("header/main/image");
        return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
      });
      await closeDrawer(b);
      await b.select("header/main/shaperect");
      expectEqual("on top of the picture", await tools(b), { forward: true, backward: false });
      await b.page.click("#pv-undo");
      await b.settle();
      await b.undoAll(0);
    },
  },
  {
    id: "C16",
    name: "Your picture (menu) lands on the header small and round, shows a picture to members and nothing to guests",
    seed: CUSTOM,
    async run(b) {
      await b.chip(/^Your picture \(menu\)/, besideTagline(b, 150, 10));
      await closeDrawer(b);
      const p = onCanvas(await b.spec(), "header", "myavatar");
      if (!p) throw new Error("the picture is not on the header");
      expectEqual("members only, square", { who: p.who, ratio: p.ratio }, { who: "member", ratio: 1 });
      const seen = async () =>
        (await b.frame()).frame.evaluate(() => {
          const e = document.querySelector('[data-mw-piece="header/main/myavatar"]') as HTMLElement | null;
          const img = e?.querySelector("img");
          const r = e?.getBoundingClientRect();
          return { img: !!img && img.naturalWidth > 0, w: Math.round(r?.width ?? 0), h: Math.round(r?.height ?? 0), shown: !!e && e.offsetWidth > 0 };
        });
      const m = await seen();
      if (!m.img) throw new Error(`members see no picture: ${JSON.stringify(m)}`);
      if (m.w > 80 || Math.abs(m.w - m.h) > 2) throw new Error(`the picture is not small and round: ${JSON.stringify(m)}`);
      await b.page.click('button[data-viewer="guest"]');
      await b.settle();
      const g = await seen();
      if (g.shown) throw new Error(`guests see the member picture box: ${JSON.stringify(g)}`);
      await b.page.click('button[data-viewer="member"]');
      await b.settle();
      await b.undoAll(1);
    },
  },
  {
    id: "C17",
    name: "A tap on a chip in Add pieces says to drag it",
    seed: CUSTOM,
    async run(b) {
      if (!(await b.page.isVisible("#pv-drawer"))) await b.page.click("#pv-add");
      await b.page.locator("#pv-drawer .pv-chip", { hasText: "Box shape" }).first().click();
      const note = (await b.page.locator("#pv-drawer .pv-drawer-note").textContent()) ?? "";
      if (!/drag it onto the page/i.test(note) || !/Box shape/.test(note)) throw new Error(`the note does not say how: ${note}`);
      await closeDrawer(b);
    },
  },
];
