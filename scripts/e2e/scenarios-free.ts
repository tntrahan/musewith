// Acceptance scenarios S13 to S20 (free placement plan, section 7): selection (F1), then drop
// anywhere, empty boxes, layers and hidden pieces (F3). Rewritten in K3 (2026-12-09): header
// pieces sit on the header canvas (header/main/<id>). The slot behaviours headers no longer have
// (a flow turning into a grid, Line up, an empty box's drop area) are tested on the navigation
// bar, which keeps its slots.

import { loadLibraryIndex } from "../../src/editor/library-index-node";
import { renderJcinkSkin } from "../../src/render/jcink";
import { migrate } from "../../src/spec/migrate";
import { themeSpecSchema } from "../../src/spec/schema";
import type { Builder } from "./harness";
import { ARCH, BASE, boxOf, canon, diff, expectEqual, ids, onCanvas, Rect, Scenario, Spec, V2_HELD } from "./harness";

// Every menu is a canvas since L1b, so the slot scenarios S17 and S18 run on the post row, which
// keeps its slots until L2: its button bar (a row) and its post header, emptied here so S18 has an
// empty box (its portrait shows on phones only).
// S17 and S18 run on the mini profile, a slot box until the mini profile's own canvas (L2).
// The mini profile became a card zone (L2d), so the flow box scenarios use a topic row's side box.
const ROW_FLOW: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.layout = s.layout ?? ({ boxes: {} } as NonNullable<Spec["layout"]>);
  s.parts.topicList = { part: "topicList.jcink", modifiers: {} } as Spec["parts"][string];
  s.layout.boxes["slot:topicList.jcink/side"] = { pieces: ["starter", "topicstats", "lastpost", "modbox"].map((k) => ({ id: k, entry: k })) } as unknown as NonNullable<Spec["layout"]>["boxes"][string];
  return s;
})();
const SIDE_EMPTY: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.layout = s.layout ?? ({ boxes: {} } as NonNullable<Spec["layout"]>);
  s.parts.topicList = { part: "topicList.jcink", modifiers: {} } as Spec["parts"][string];
  s.layout.boxes["slot:topicList.jcink/side"] = { pieces: [] } as unknown as NonNullable<Spec["layout"]>["boxes"][string];
  return s;
})();

async function forum(b: Builder): Promise<void> {
  await b.page.click(`.pv-framebar button[data-page="forum"], .pv-tools button[data-page="forum"]`);
  await b.settle();
}
async function topic(b: Builder): Promise<void> {
  await b.page.click(`.pv-framebar button[data-page="topic"], .pv-tools button[data-page="topic"]`);
  await b.settle();
}

const meet = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

export const FREE: Scenario[] = [
  {
    id: "S13",
    name: "Arched window: the frame's toolbar stays put while the pointer crosses the header, then moves it",
    seed: ARCH,
    async run(b) {
      await b.select("header/main/image");
      const move = await b.tool("move");
      if (!move) throw new Error("no move button on the frame");
      // Slowly across the name panel and the header, then onto the move button.
      const name = await b.rectOf("header/main/boardname");
      const img = await b.rectOf("header/main/image");
      const path = [
        { x: name.x + name.w / 2, y: name.y + name.h / 2 },
        { x: name.x + name.w + 80, y: name.y + name.h / 2 },
        { x: name.x - 80, y: name.y },
        { x: move.x, y: move.y + 30 },
        move,
      ];
      for (const at of path) {
        await b.page.mouse.move(at.x, at.y, { steps: 8 });
        await b.page.waitForTimeout(120);
        const now = await b.tool("move");
        if (!now || Math.abs(now.x - move.x) > 0.5 || Math.abs(now.y - move.y) > 0.5) throw new Error(`the toolbar moved to ${JSON.stringify(now)} with the pointer at ${JSON.stringify(at)}`);
        expectEqual("still selected", await b.selRef(), "p:header/main/image");
      }
      // Press, drag right of the name panel, drop: the frame moved there.
      const plate = await b.rectOf("header/main/plate");
      const off = await b.offset("header/main/image", move);
      await b.page.mouse.down();
      await b.page.mouse.move(plate.x + plate.w + img.w / 2 + 8 - off.x, img.y + img.h / 2 - off.y, { steps: 12 });
      await b.page.mouse.up();
      await b.settle();
      const s = await b.spec();
      const f = onCanvas(s, "header", "image")!.frame;
      const p = onCanvas(s, "header", "plate")!.frame;
      if (!(f.x >= p.x + p.w - 1)) throw new Error(`the frame sits at ${JSON.stringify(f)}, the panel at ${JSON.stringify(p)}`);
      expectEqual("the moved piece stays selected", await b.selRef(), "p:header/main/image");
      await b.undoAll(1);
    },
  },
  {
    id: "S14",
    name: "A forum title: click selects it, Escape steps out a level at a time, a click on empty page clears",
    async run(b) {
      const r = await b.rectOf("index/c1/forumtitle");
      await b.page.mouse.click(r.x + Math.min(r.w / 2, 30), r.y + r.h / 2);
      await b.page.waitForTimeout(120);
      const first = await b.selRef();
      if (!first) throw new Error("nothing selected");
      // The chain menu names every level around it.
      const name = await b.tool("name");
      await b.page.mouse.click(name!.x, name!.y);
      const { frame } = await b.frame();
      const levels = await frame.evaluate(() => [...(document.querySelector("mw-overlay")?.shadowRoot?.querySelectorAll("#menu button") ?? [])].map((x) => x.textContent ?? ""));
      if (levels.length < 2 || levels.some((x) => !x.trim())) throw new Error(`the chain menu reads ${JSON.stringify(levels)}`);
      await b.page.mouse.click(name!.x, name!.y);
      // Escape twice: each step selects a box around the one before.
      const seen = [first];
      for (let i = 0; i < 2; i++) {
        await b.page.keyboard.press("Escape");
        await b.page.waitForTimeout(120);
        const now = await b.selRef();
        if (!now || seen.includes(now)) throw new Error(`Escape ${i + 1} selected ${JSON.stringify(now)} after ${JSON.stringify(seen)}`);
        // (No named functions inside evaluate: tsx wraps them in a helper the page lacks.)
        const inside = await frame.evaluate((refs) => {
          const [o, n] = refs.map((ref) =>
            ref.startsWith("p:") ? [...document.querySelectorAll("[data-mw-piece]")].find((e) => e.getAttribute("data-mw-piece") === ref.slice(2)) : [...document.querySelectorAll("[data-mw-el]")].find((e) => e.getAttribute("data-mw-el") === ref.slice(2) && !e.hasAttribute("data-mw-piece")),
          );
          return !!o && !!n && o !== n && o.contains(n);
        }, [now, seen[seen.length - 1]!]);
        if (!inside) throw new Error(`${now} is not around ${seen[seen.length - 1]}`);
        seen.push(now);
      }
      // A click where no element is: the page background.
      // Only the part of the frame the builder shows on screen counts.
      const f = await b.frame();
      const fit = (await b.page.locator("#pv-fit").boundingBox())!;
      const lim = { top: Math.max(0, (fit.y - f.y) / f.scale), bottom: (Math.min(fit.y + fit.height, 900) - f.y) / f.scale - 4 };
      const spot = await frame.evaluate((l) => {
        for (let y = Math.ceil(l.top) + 4; y < Math.min(l.bottom, innerHeight); y += 12)
          for (let x = 2; x < innerWidth; x += 12) {
            const e = document.elementFromPoint(x, y);
            if (e && !e.closest("[data-mw-el],[data-mw-piece]") && e.tagName !== "MW-OVERLAY") return { x, y };
          }
        return null;
      }, lim);
      if (!spot) throw new Error("no empty page to click");
      await b.page.mouse.click(f.x + spot.x * f.scale, f.y + spot.y * f.scale);
      await b.page.waitForTimeout(120);
      expectEqual("after a click on empty page", await b.selRef(), "");
      expectEqual("draft", await b.draft(), null);
    },
  },
  {
    id: "S15",
    name: "The board name stays selected, with its controls, after the accent color changes",
    async run(b) {
      await b.select("header/main/boardname");
      const before = await b.tool("move");
      // The Accent color's hex box, in the Whole skin colors.
      await b.page.click('wa-tab[panel="skin"]');
      await b.page.waitForSelector('button.cp-button[aria-label^="Accent:"]', { state: "attached" });
      await b.settle();
      await b.page.evaluate(() => {
        const btn = document.querySelector<HTMLButtonElement>('button.cp-button[aria-label^="Accent:"]');
        if (!btn) throw new Error("no Accent color");
        btn.click();
        const hex = btn.closest(".cp")!.querySelector<HTMLInputElement>(".cp-hex")!;
        hex.value = "#7a1f5c";
        hex.dispatchEvent(new Event("input", { bubbles: true }));
      });
      const s = (await b.spec()) as unknown as { tokens: { themes: { light: { accent: string } } } };
      expectEqual("accent", s.tokens.themes.light.accent, "#7a1f5c");
      expectEqual("still selected after the redraw", await b.selRef(), "p:header/main/boardname");
      const after = await b.tool("move");
      if (!before || !after) throw new Error("the toolbar is gone after the redraw");
      if (Math.abs(after.y - before.y) > 2) throw new Error(`the toolbar moved from ${before.y} to ${after.y}`);
    },
  },
  {
    id: "S16",
    name: "Arched window: the frame to the right half of the name panel, then left of the panel, then the header's bottom right, each drop shown first",
    seed: ARCH,
    async run(b) {
      const shown: (Rect | null)[] = [];
      const look = async () => {
        const f = await b.feedback();
        shown.push(f.box ?? f.bar);
      };
      const head = await b.rectOf("canvas:header/main");
      const img = await b.rectOf("header/main/image");
      // 1. The right half of the name panel, at the board name's row.
      await b.dragPiece("header/main/image", (r) => ({ x: r.x + r.w * 0.8, y: r.y + r.h / 2 }), "header/main/plate", look);
      let s = await b.spec();
      const plate = onCanvas(s, "header", "plate")!.frame;
      let f = onCanvas(s, "header", "image")!.frame;
      if (!(f.x + f.w / 2 > plate.x + plate.w / 2)) throw new Error(`the frame sits at ${JSON.stringify(f)}, not the panel's right half ${JSON.stringify(plate)}`);
      // 2. Left of the panel.
      await b.dragPiece("header/main/image", (r) => ({ x: head.x + img.w / 2 + 4, y: r.y + r.h / 2 }), "header/main/plate", look);
      s = await b.spec();
      f = onCanvas(s, "header", "image")!.frame;
      if (!(f.x + f.w <= plate.x + 1)) throw new Error(`the frame sits at ${JSON.stringify(f)}, not left of the panel`);
      // 3. The header's bottom right corner.
      await b.dragPiece("header/main/image", () => ({ x: head.x + head.w - img.w / 2 - 4, y: head.y + head.h - img.h / 2 - 4 }), "header/main/plate", look);
      s = await b.spec();
      f = onCanvas(s, "header", "image")!.frame;
      if (!(f.x + f.w >= 46)) throw new Error(`the frame sits at ${JSON.stringify(f)}, not at the right edge`);
      expectEqual("each drop showed where it lands", shown.map((x) => !!x), [true, true, true]);
      await b.undoAll(3);
    },
  },
  {
    id: "S17",
    name: "The first drop into a flow box makes it a grid, one Undo brings the flow back, Line up makes it a flow (a topic row's side)",
    seed: ROW_FLOW,
    async run(b) {
      await forum(b);
      const drop = () => b.dragPiece("topicList/side/topicstats", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), "topicList/side/starter");
      await drop();
      let s = await b.spec();
      expectEqual("the box is a grid", !!boxOf(s, "topicList", "side")?.grid, true);
      await b.undo();
      s = await b.spec();
      if (canon(s) !== canon(b.start)) throw new Error(`one Undo left ${diff(s, b.start)}`);
      await drop();
      await b.pick("topicList/side/starter");
      await b.card(".tune-slot-free input");
      s = await b.spec();
      const box = boxOf(s, "topicList", "side")!;
      expectEqual("a flow again", [!!box.grid, box.lined], [false, true]);
      expectEqual("no cells", box.pieces.some((p) => p.cell), false);
      expectEqual("every piece kept", box.pieces.map((p) => p.id).sort(), ["lastpost", "modbox", "starter", "topicstats"]);
      await b.undoAll(2);
    },
  },
  {
    id: "S18",
    name: "An empty box shows a 48 px drop area while dragging and takes the piece, the page never shifts (a topic row's emptied side)",
    seed: SIDE_EMPTY,
    async run(b) {
      await forum(b);
      const watch = ["topicList/listhead/listtitle"];
      await b.dropArea("topicList/side");
      const before = await b.layoutOf(watch);
      let during = "";
      let spots: Rect[] = [];
      await b.dragToSpot("topicList/title/topictitle", "topicList/side", async () => {
        during = await b.layoutOf(watch);
        spots = (await b.feedback()).spots;
      });
      expectEqual("the page did not shift while dragging", during, before);
      if (!spots.some((r) => Math.abs(r.bottom - r.top - 48) < 1)) throw new Error(`drop areas ${JSON.stringify(spots)}`);
      const s = await b.spec();
      expectEqual("in the empty box", ids(s, "topicList", "side"), ["topictitle"]);
      await b.undoAll(1);
    },
  },
  {
    id: "S19",
    name: "A tagline over the frame: both print, Bring forward swaps them, the readability advice shows",
    seed: ARCH,
    async run(b) {
      await b.dragPiece("header/main/tagline", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), "header/main/image");
      let s = await b.spec();
      const on = await b.pieces("header/main/");
      expectEqual("both print", on.includes("header/main/tagline") && on.includes("header/main/image"), true);
      const layer = (id: string) => onCanvas(s, "header", id)?.layer ?? 0;
      if (!meet(onCanvas(s, "header", "tagline")!.frame, onCanvas(s, "header", "image")!.frame)) throw new Error("the tagline does not cover the frame");
      expectEqual("the tagline on top", layer("tagline") > layer("image"), true);
      // Which draws on top, as the page has it: the piece at the middle of where they overlap.
      const top = async () => {
        const t = await b.rectOf("header/main/tagline");
        const i = await b.rectOf("header/main/image");
        const left = Math.max(t.x, i.x);
        const right = Math.min(t.x + t.w, i.x + i.w);
        const up = Math.max(t.y, i.y);
        const down = Math.min(t.y + t.h, i.y + i.h);
        if (right <= left || down <= up) throw new Error(`the tagline ${JSON.stringify(t)} and the frame ${JSON.stringify(i)} do not overlap on the page`);
        const { frame, x, y, scale } = await b.frame();
        return frame.evaluate((p) => document.elementFromPoint(p.x, p.y)?.closest("[data-mw-piece]")?.getAttribute("data-mw-piece") ?? "", { x: ((left + right) / 2 - x) / scale, y: ((up + down) / 2 - y) / scale });
      };
      expectEqual("on top on the page", await top(), "header/main/tagline");
      // Bring the frame forward: one press steps past the tagline (Tracey, 2026-12-09: a press
      // that changes nothing on screen is a broken button).
      const forward = async (address: string) => {
        await b.select(address);
        const f = await b.tool("forward");
        if (!f) throw new Error(`no Bring forward on ${address}`);
        await b.page.mouse.click(f.x, f.y);
        await b.settle();
      };
      await forward("header/main/image");
      s = await b.spec();
      expectEqual("the frame in front", layer("image") > layer("tagline"), true);
      expectEqual("the frame on top on the page", await top(), "header/main/image");
      await forward("header/main/tagline");
      s = await b.spec();
      expectEqual("the tagline in front again", layer("tagline") > layer("image"), true);
      // The panel's card for the tagline: the advice and its one-tap shade.
      await b.pick("header/main/tagline");
      await b.page.waitForSelector(".tune-inspect-place .tune-slot-advice");
      await b.card('.tune-slot-advice button[aria-label="Add a shade behind the words"]');
      s = await b.spec();
      const el = (s as unknown as { tokens: { elements?: Record<string, { fill?: { color?: string } }> } }).tokens.elements ?? {};
      expectEqual("a shade behind the words", Object.values(el).some((x) => x.fill?.color === "surface"), true);
      await b.undoAll(4);
    },
  },
  {
    id: "S20",
    name: "A version 2 skin with Waiting pieces opens with them hidden, Show prints them, its paid skin is unchanged",
    seed: V2_HELD,
    async run(b) {
      const on = await b.pieces("header/main/");
      expectEqual("hidden on the page", on.filter((a) => /\/(quicklinks|c3)$/.test(a)), []);
      // The paid skin of the opened skin equals the version 2 skin's, where Waiting never printed.
      const lib = loadLibraryIndex();
      const v3 = migrate(structuredClone(V2_HELD), lib).spec as Spec;
      const without = structuredClone(v3);
      for (const box of Object.values(without.layout?.boxes ?? {})) box.pieces = box.pieces.filter((p) => !p.hidden);
      const xml = (x: Spec) => renderJcinkSkin(themeSpecSchema.parse(x)).xml;
      expectEqual("paid skin unchanged", xml(v3) === xml(without), true);
      // A placed link's card lists what the header took off, each with Show.
      await b.pick("header/main/c1");
      const hidden = await b.page.locator(".tune-inspect-place .tune-slot-held li").evaluateAll((li) => li.map((x) => (x as HTMLElement).dataset.piece));
      expectEqual("listed as hidden", hidden.sort(), ["c3", "quicklinks"]);
      await b.card('.tune-slot-held li[data-piece="c3"] button');
      expectEqual("Show prints it", (await b.pieces("header/main/")).includes("header/main/c3"), true);
      // Undo goes back to the skin as opened: the same pieces hidden.
      b.start = v3;
      await b.undoAll(1);
    },
  },
];
