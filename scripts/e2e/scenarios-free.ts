// Acceptance scenarios S13 to S20 (free placement plan, section 7): selection (F1), then drop
// anywhere, empty boxes, layers and hidden pieces (F3).

import { loadLibraryIndex } from "../../src/editor/library-index-node";
import { renderJcinkSkin } from "../../src/render/jcink";
import { migrate } from "../../src/spec/migrate";
import { themeSpecSchema } from "../../src/spec/schema";
import { ARCH, Box, boxOf, canon, diff, expectEqual, ids, pieceOf, Rect, Scenario, Spec, V2_HELD } from "./harness";

export const FREE: Scenario[] = [
  {
    id: "S13",
    name: "Arched window: the frame's toolbar stays put while the pointer crosses the header, then moves it",
    seed: ARCH,
    async run(b) {
      await b.select("header/plate/image");
      const move = await b.tool("move");
      if (!move) throw new Error("no move button on the frame");
      // Slowly across the name panel and the header, then onto the move button.
      const name = await b.rectOf("header/plate/boardname");
      const img = await b.rectOf("header/plate/image");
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
        expectEqual("still selected", await b.selRef(), "p:header/plate/image");
      }
      // Press, drag below the board name, drop: the frame moved.
      const off = await b.offset("header/plate/image", move);
      await b.page.mouse.down();
      // Its top just under the board name (fine rows, T2: it lands where it shows).
      await b.page.mouse.move(name.x + name.w / 2 - off.x, name.y + name.h + 4 + img.h / 2 - off.y, { steps: 12 });
      await b.page.mouse.up();
      const s = await b.spec();
      const plate = ids(s, "header", "plate")!;
      if (!(plate.indexOf("image") > plate.indexOf("boardname"))) throw new Error(`the plate holds ${JSON.stringify(plate)}`);
      expectEqual("the moved piece stays selected", await b.selRef(), "p:header/plate/image");
      await b.undoAll(1);
    },
  },
  {
    id: "S14",
    name: "A forum title: click selects it, Escape steps out a level at a time, a click on empty page clears",
    async run(b) {
      const r = await b.rectOf("index/row/forumtitle");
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
      await b.select("header/branding/boardname");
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
      expectEqual("still selected after the redraw", await b.selRef(), "p:header/branding/boardname");
      const after = await b.tool("move");
      if (!before || !after) throw new Error("the toolbar is gone after the redraw");
      if (Math.abs(after.y - before.y) > 2) throw new Error(`the toolbar moved from ${before.y} to ${after.y}`);
    },
  },
  {
    id: "S16",
    name: "Arched window: the frame to the right half of the name panel, then the side box, then the zone under the ad",
    seed: ARCH,
    async run(b) {
      const shown: (Rect | null)[] = [];
      const look = async () => {
        const f = await b.feedback();
        shown.push(f.box ?? f.bar);
      };
      // 1. The right half of the name panel, at the board name's row. The first drop makes the
      // panel a grid, started from the library's layout.
      await b.dragPiece("header/plate/image", (r) => ({ x: r.x + r.w * 0.9, y: r.y + r.h / 2 }), "header/plate/boardname", look);
      let s = await b.spec();
      expectEqual("the panel is a grid", !!boxOf(s, "header", "plate")?.grid, true);
      const cell = pieceOf(s, "header", "plate", "image")!.cell!;
      if (!(cell.c + cell.w / 2 > 6.5)) throw new Error(`the frame sits at ${JSON.stringify(cell)}, not the right half`);
      // 2. The header's empty box right of the panel: its 48 px drop area.
      await b.dragToSpot("header/plate/image", "header/sideend", look);
      s = await b.spec();
      expectEqual("in the side box", ids(s, "header", "sideend"), ["image"]);
      // 3. The zone under the ad, above the board.
      await b.dragToSpot("header/sideend/image", "header/under", look);
      s = await b.spec();
      expectEqual("in the zone under the ad", ids(s, "header", "under"), ["image"]);
      expectEqual("each drop showed where it lands", shown.map((x) => !!x), [true, true, true]);
      await b.undoAll(3);
    },
  },
  {
    id: "S17",
    name: "The first drop into a flow box makes it a grid, one Undo brings the flow back, Line up makes it a flow",
    async run(b) {
      const drop = () => b.dragPiece("header/branding/search", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), "header/info/staff");
      await drop();
      let s = await b.spec();
      expectEqual("info is a grid", !!boxOf(s, "header", "info")?.grid, true);
      await b.undo();
      s = await b.spec();
      if (canon(s) !== canon(b.start)) throw new Error(`one Undo left ${diff(s, b.start)}`);
      await drop();
      // Staff team's card (Quick Links holds a spot of its own, with its own card).
      await b.pick("header/info/staff");
      const titles = await b.page.locator(".tune-inspect-place .tune-slot-title").allTextContents();
      await b.card(".tune-slot-free input");
      s = await b.spec();
      const info = boxOf(s, "header", "info")!;
      if (info.grid) throw new Error(`still a grid. Cards: ${JSON.stringify(titles)}. Box: ${JSON.stringify(info)}. Others: ${JSON.stringify(Object.keys(s.layout?.boxes ?? {}))}`);
      expectEqual("a flow again", [!!info.grid, info.lined], [false, true]);
      expectEqual("no cells", info.pieces.some((p) => p.cell), false);
      expectEqual("reading order", info.pieces.map((p) => p.id)[0], "quicklinks");
      await b.undoAll(2);
    },
  },
  {
    id: "S18",
    name: "An empty side box shows a 48 px drop area while dragging and takes the piece, the page never shifts",
    seed: ARCH,
    async run(b) {
      const watch = ["header/plate/boardname", "header/plate/image", "header/plate/search"];
      await b.dropArea("header/sidestart");
      const before = await b.layoutOf(watch);
      let during = "";
      let spots: Rect[] = [];
      await b.dragToSpot("header/plate/tagline", "header/sidestart", async () => {
        during = await b.layoutOf(watch);
        spots = (await b.feedback()).spots;
      });
      expectEqual("the page did not shift while dragging", during, before);
      if (!spots.some((r) => Math.abs(r.bottom - r.top - 48) < 1)) throw new Error(`drop areas ${JSON.stringify(spots)}`);
      const s = await b.spec();
      expectEqual("in the side box", ids(s, "header", "sidestart"), ["tagline"]);
      await b.undoAll(1);
    },
  },
  {
    id: "S19",
    name: "A tagline over the frame: both print, Send back and Bring forward swap them, the readability advice shows",
    seed: ARCH,
    async run(b) {
      await b.dragPiece("header/plate/tagline", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), "header/plate/image");
      let s = await b.spec();
      const on = await b.pieces("header/plate/");
      expectEqual("both print", on.includes("header/plate/tagline") && on.includes("header/plate/image"), true);
      const layer = () => (pieceOf(s, "header", "plate", "tagline") as { layer?: number } | undefined)?.layer ?? 0;
      const tag = pieceOf(s, "header", "plate", "tagline")!.cell!;
      const img = pieceOf(s, "header", "plate", "image")!.cell!;
      const over = tag.c < img.c + img.w && img.c < tag.c + tag.w && tag.r < img.r + img.h && img.r < tag.r + tag.h;
      if (!over) throw new Error(`the tagline ${JSON.stringify(tag)} does not cover the frame ${JSON.stringify(img)}`);
      expectEqual("the tagline on top", layer(), 1);
      // Which draws on top, as the page has it: the piece at the middle of where they overlap.
      const top = async () => {
        const t = await b.rectOf("header/plate/tagline");
        const i = await b.rectOf("header/plate/image");
        const left = Math.max(t.x, i.x);
        const right = Math.min(t.x + t.w, i.x + i.w);
        const up = Math.max(t.y, i.y);
        const down = Math.min(t.y + t.h, i.y + i.h);
        if (right <= left || down <= up) throw new Error(`the tagline ${JSON.stringify(t)} and the frame ${JSON.stringify(i)} do not overlap on the page`);
        const { frame, x, y, scale } = await b.frame();
        return frame.evaluate((p) => document.elementFromPoint(p.x, p.y)?.closest("[data-mw-piece]")?.getAttribute("data-mw-piece") ?? "", { x: ((left + right) / 2 - x) / scale, y: ((up + down) / 2 - y) / scale });
      };
      expectEqual("on top on the page", await top(), "header/plate/tagline");
      // Send back twice: under the frame.
      await b.select("header/plate/tagline");
      for (let i = 0; i < 2; i++) {
        const back = await b.tool("backward");
        if (!back) throw new Error("no Send back on the tagline");
        await b.page.mouse.click(back.x, back.y);
        await b.settle();
      }
      s = await b.spec();
      expectEqual("the tagline behind", layer(), -1);
      expectEqual("the frame on top on the page", await top(), "header/plate/image");
      await b.select("header/plate/tagline");
      for (let i = 0; i < 2; i++) {
        await b.page.mouse.click((await b.tool("forward"))!.x, (await b.tool("forward"))!.y);
        await b.settle();
      }
      s = await b.spec();
      expectEqual("in front again", layer(), 1);
      // The panel's card for the tagline: the advice and its one-tap shade.
      await b.pick("header/plate/tagline");
      await b.page.waitForSelector(".tune-inspect-place .tune-slot-advice");
      await b.card('.tune-slot-advice button[aria-label="Add a shade behind the words"]');
      s = await b.spec();
      const el = (s as unknown as { tokens: { elements?: Record<string, { fill?: { color?: string } }> } }).tokens.elements ?? {};
      expectEqual("a shade behind the words", Object.values(el).some((x) => x.fill?.color === "surface"), true);
      await b.undoAll(6);
    },
  },
  {
    id: "S20",
    name: "A version 2 skin with Waiting pieces opens with them hidden, Show prints them, its paid skin is unchanged",
    seed: V2_HELD,
    async run(b) {
      const on = await b.pieces("header/hero/");
      expectEqual("hidden on the page", on.filter((a) => /\/(quicklinks|c3)$/.test(a)), []);
      // The paid skin of the opened skin equals the version 2 skin's, where Waiting never printed.
      const lib = loadLibraryIndex();
      const v3 = migrate(structuredClone(V2_HELD), lib).spec as Spec;
      const without = structuredClone(v3);
      for (const box of Object.values(without.layout?.boxes ?? {})) box.pieces = box.pieces.filter((p) => !p.hidden);
      const xml = (x: Spec) => renderJcinkSkin(themeSpecSchema.parse(x)).xml;
      expectEqual("paid skin unchanged", xml(v3) === xml(without), true);
      // A placed link's card (the name panel opens its own spot's card).
      await b.pick("header/hero/c1");
      const hidden = await b.page.locator(".tune-inspect-place .tune-slot-held li").evaluateAll((li) => li.map((x) => (x as HTMLElement).dataset.piece));
      expectEqual("listed as hidden", hidden.sort(), ["c3", "quicklinks"]);
      await b.card('.tune-slot-held li[data-piece="c3"] button');
      expectEqual("Show prints it", (await b.pieces("header/hero/")).includes("header/hero/c3"), true);
      // Undo goes back to the skin as opened: version 3, the same pieces hidden.
      b.start = v3;
      await b.undoAll(1);
    },
  },
];
