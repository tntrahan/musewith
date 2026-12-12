// Acceptance scenarios C12 to C17: Tracey's first test of the canvas header on the live builder
// (2026-12-09, Build your own header). The Welcome piece, the ornament divider and plain shapes
// from Add pieces, and toolbar buttons that would do nothing. C16 and C17 come from her next
// note: Your picture (menu) dropped on the header showed an empty box, and a tap on a chip did
// nothing.

import fs from "node:fs";
import path from "node:path";
import { BASE, ROOT, boxOf, expectEqual, onCanvas, shownOf, type Builder, type Scenario, type Spec } from "./harness";

// Build your own header, with an ornament style picked (Celestial) and no ornament spot on.
const CUSTOM: Spec = (() => {
  const s = structuredClone(BASE.spec) as Spec & { tokens: { ornament: { family: string } } };
  s.parts.header = { part: "header.custom", modifiers: {} } as Spec["parts"][string];
  s.tokens.ornament.family = "celestial";
  return s;
})();

const JCINK = (JSON.parse(fs.readFileSync(path.join(ROOT, "skin-builder/preview/pack/specs.json"), "utf8")) as { id: string; spec: Spec }[]).find((x) => x.id === "jcink-default")!.spec;

// Split cover (Tracey, 2026-12-10: a picture address on its image half showed no picture).
const SPLIT: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.header = { part: "header.split", modifiers: {} } as Spec["parts"][string];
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
  {
    id: "C18",
    name: "Jcink Default: a Settings link added to the header moves inside the header",
    seed: JCINK,
    async run(b) {
      const name = await b.rectOf("header/main/boardname");
      await b.chip(/^Settings link/, async () => ({ x: name.x + name.w + 200, y: name.y + name.h / 2 }));
      await closeDrawer(b);
      const s = await b.spec();
      const p = (s.layout?.canvases?.["header.jcink/main"]?.pieces ?? []).find((q) => /^settings/.test(q.id));
      if (!p) throw new Error("the Settings link is not on the header");
      const at = `header/main/${p.id}`;
      const before = p.frame;
      await b.dragPiece(at, (r) => ({ x: r.x - 120, y: r.y + r.h / 2 }), at);
      const moved = (await b.spec()).layout?.canvases?.["header.jcink/main"]?.pieces.find((q) => q.id === p.id);
      if (!moved || moved.frame.x >= before.x) throw new Error(`the link did not move: ${JSON.stringify(moved?.frame)} from ${JSON.stringify(before)}`);
      await b.undoAll(2);
    },
  },
  {
    id: "C19",
    name: "Jcink Default: a header image added to the header shows a picture, and taking it off brings the name back up",
    seed: JCINK,
    async run(b) {
      const name0 = await b.rectOf("header/main/boardname");
      await b.chip(/^Header image/, async () => ({ x: name0.x + 40, y: name0.y + 4 }));
      await closeDrawer(b);
      const s = await b.spec();
      const p = (s.layout?.canvases?.["header.jcink/main"]?.pieces ?? []).find((q) => /^image/.test(q.id));
      if (!p) throw new Error("the header image is not on the header");
      // No picture yet: the editor shows a striped box. The card takes the picture's address.
      await b.select(`header/main/${p.id}`);
      await b.page.fill(".tune-canvas-pic", "https://files.jcink.net/uploads/sample/paper.png");
      await b.page.press(".tune-canvas-pic", "Enter");
      await b.page.locator(".tune-canvas-pic").evaluate((e) => e.dispatchEvent(new Event("change")));
      await b.settle();
      const look = await (await b.frame()).frame.evaluate((k) => {
        const e = document.querySelector(`[data-mw-piece="${k}"]`) as HTMLElement | null;
        const inner = (e?.querySelector('[role="img"], .mhs-strip') as HTMLElement | null) ?? e;
        const cs = inner ? getComputedStyle(inner) : null;
        return { piece: !!e, w: e?.offsetWidth ?? 0, h: e?.offsetHeight ?? 0, bg: cs?.backgroundImage ?? "", html: e?.innerHTML.slice(0, 300) ?? "" };
      }, `header/main/${p.id}`);
      if (!/url\(/.test(look.bg)) throw new Error(`the header image shows no picture: ${JSON.stringify(look)}`);
      // Taking it off brings the board name back where it was.
      await b.select(`header/main/${p.id}`);
      const t = await b.tool("trash");
      if (!t) throw new Error("no trash button");
      await b.page.mouse.click(t.x, t.y);
      await b.settle();
      const name1 = await b.rectOf("header/main/boardname");
      if (Math.abs(name1.y - name0.y) > 4) throw new Error(`the name stayed down: ${name0.y} then ${name1.y}`);
      await b.undoAll(3);
    },
  },
  {
    id: "C20",
    name: "Add pieces folds away while a chip is carried and stays closed after the drop",
    seed: CUSTOM,
    async run(b) {
      if (!(await b.page.isVisible("#pv-drawer"))) await b.page.click("#pv-add");
      const chip = b.page.locator("#pv-drawer .pv-chip", { hasText: "Box shape" }).first();
      const c = (await chip.boundingBox())!;
      const target = await besideTagline(b, 150, 10)();
      await b.page.mouse.move(c.x + c.width / 2, c.y + c.height / 2);
      await b.page.mouse.down();
      await b.page.mouse.move(target.x, target.y, { steps: 12 });
      const during = await b.page.evaluate(() => {
        const d = document.querySelector("#pv-drawer") as HTMLElement;
        return { h: d.getBoundingClientRect().height, seen: getComputedStyle(d).visibility };
      });
      await b.page.mouse.up();
      await b.settle();
      if (during.h > 1 || during.seen !== "hidden") throw new Error(`the drawer stayed open while carrying: ${JSON.stringify(during)}`);
      expectEqual("closed after the drop", await b.page.isVisible("#pv-drawer"), false);
      const s = await b.spec();
      if (!onCanvas(s, "header", "shaperect")) throw new Error("the box shape did not land");
      await b.undoAll(1);
    },
  },
  {
    id: "C21",
    name: "A piece on the canvas gets no size settings in Style: its frame sets its size",
    seed: CUSTOM,
    async run(b) {
      await b.select("header/main/image");
      if (await b.page.isVisible("#tune-tab-style")) await b.page.click("#tune-tab-style");
      await b.page.waitForTimeout(150);
      const size = await b.page.evaluate(() => {
        const g = [...document.querySelectorAll(".tune-inspect-group")].find((d) => d.getAttribute("summary") === "Size");
        return { found: !!g, text: g?.textContent ?? "" };
      });
      if (!size.found) throw new Error("no Size group");
      if (/Least height|Most width|Width in pixels/.test(size.text) || !/Drag a handle/.test(size.text)) throw new Error(`Size still offers sizes: ${size.text.slice(0, 200)}`);
    },
  },
  {
    id: "C22",
    name: "Split cover: a picture address on the image half shows the picture",
    seed: SPLIT,
    async run(b) {
      await b.select("header/main/image");
      await b.page.fill(".tune-canvas-pic", "https://picsum.photos/200/300");
      await b.page.locator(".tune-canvas-pic").evaluate((e) => e.dispatchEvent(new Event("change")));
      await b.settle();
      const look = await (await b.frame()).frame.evaluate(() => {
        const e = document.querySelector('[data-mw-piece="header/main/image"]') as HTMLElement | null;
        const all = e ? [e, ...e.querySelectorAll<HTMLElement>("*")] : [];
        return { piece: !!e, w: e?.offsetWidth ?? 0, h: e?.offsetHeight ?? 0, bgs: all.map((x) => getComputedStyle(x).backgroundImage).filter((x) => x !== "none"), html: e?.outerHTML.slice(0, 300) ?? "" };
      });
      if (!look.bgs.some((x) => x.includes("picsum.photos"))) throw new Error(`the image half shows no picture: ${JSON.stringify(look)}`);
    },
  },
  {
    id: "C23",
    name: "Page zones: the search bar leaves the header for the right side, and a link goes under the header",
    async run(b) {
      // Tracey, 2026-12-10: the header canvas had taken in the page zones, so nothing could sit
      // beside the board or between the header and the board.
      await b.dragToSpot("header/main/search", "header/right");
      let s = await b.spec();
      if (!shownOf(s, "header", "right")?.some((p) => p.id === "search")) throw new Error(`the right side holds ${JSON.stringify(boxOf(s, "header", "right"))}`);
      if (onCanvas(s, "header", "search")) throw new Error("the search bar is still on the header canvas");
      // Classes are scrambled in the preview: find the piece by its address.
      const w = await (await b.frame()).frame.evaluate(() => (document.querySelector('[data-mw-piece="header/right/search"]') as HTMLElement | null)?.offsetWidth ?? 0);
      if (w < 150) throw new Error(`the search bar in the right side is ${w}px wide`);
      await b.dragToSpot("header/main/boardname", "header/under");
      s = await b.spec();
      // The menu has its own board name, so the moved one takes a new id (boardname~2).
      if (!shownOf(s, "header", "under")?.some((p) => p.entry === "boardname")) throw new Error(`the zone under the header holds ${JSON.stringify(boxOf(s, "header", "under"))}`);
    },
  },
  {
    id: "C24",
    name: "The header image let go over a drawn shape fills it, and the drawing frames it",
    seed: CUSTOM,
    async run(b) {
      // Tracey, 2026-12-10: a picture dragged into a custom shape means the shape is its frame.
      await b.chip("Your own shape", besideTagline(b, 200, -60));
      await closeDrawer(b);
      // Draw it: an arch from the shape's starting shapes.
      await b.select("header/main/shapecustom");
      await b.page.selectOption(".tune-shape-start select", "arch");
      await b.settle();
      const shape = onCanvas(await b.spec(), "header", "shapecustom");
      if (!shape?.settings) throw new Error("no drawn shape on the header");
      await b.dragPiece("header/main/image", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), "header/main/shapecustom");
      const s = await b.spec();
      if (onCanvas(s, "header", "shapecustom")) throw new Error("the drawn shape is still on the header");
      const img = onCanvas(s, "header", "image");
      expectEqual("the picture takes the shape's frame", img?.frame, shape.frame);
      const mask = await (await b.frame()).frame.evaluate(() => {
        const e = document.querySelector('[data-mw-piece="header/main/image"]');
        const el = e?.matches("[data-mw-shape]") ? e : e?.querySelector("[data-mw-shape]");
        return el ? getComputedStyle(el).maskImage || getComputedStyle(el).webkitMaskImage : "";
      });
      if (!mask.includes("url(")) throw new Error(`the framed picture has no mask (${mask})`);
      expectEqual("the picture keeps the drawing", JSON.stringify(img?.settings?.shape), JSON.stringify(shape.settings.shape));
    },
  },
];

