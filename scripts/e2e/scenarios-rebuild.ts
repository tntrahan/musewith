// Acceptance scenarios S1 to S12 (editor rebuild, plan section 4): drags, drops, adds, Undo,
// phones and reload, on the Foundation, Hero and Arched window headers. Rewritten for the header
// canvas in K3 (2026-12-09, docs/decisions-log.md): header pieces are header/main/<id>, and
// each check reads their frames.

import { readFileSync } from "node:fs";
import { phoneOrder } from "../../src/spec/canvas";
import { Builder, canon, expectEqual, HERO, ids, onCanvas, pieceOf, Scenario, type Canvas, type Spec } from "./harness";


type R = { x: number; y: number; w: number; h: number };
// A piece's starting frame from the library (library/canvases.json).
const START = JSON.parse(readFileSync("library/canvases.json", "utf8")) as Record<string, Canvas>;
const startOf = (key: string, id: string) => START[key]!.pieces.find((p) => p.id === id)!.frame;
const mid = (r: R) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
const at = (s: Spec, id: string) => {
  const p = onCanvas(s, "header", id);
  if (!p) throw new Error(`no ${id} on the header canvas`);
  return p.frame;
};
const rowsMeet = (a: { y: number; h: number }, b: { y: number; h: number }) => a.y < b.y + b.h && b.y < a.y + a.h;

// Staff team's middle to the right of the search bar, on its row (S1, S11).
async function staffBesideSearch(b: Builder): Promise<void> {
  const st = await b.rectOf("header/main/staff");
  await b.dragPiece("header/main/staff", (r) => ({ x: r.x + r.w + st.w / 2 + 12, y: r.y + r.h / 2 }), "header/main/search");
}

export const REBUILD: Scenario[] = [
  {
    id: "S1",
    name: "Foundation header: Staff team beside the search bar, on its rows, to its right",
    async run(b) {
      await staffBesideSearch(b);
      const s = await b.spec();
      const staff = at(s, "staff");
      const search = at(s, "search");
      expectEqual("on the search bar's rows", rowsMeet(staff, search), true);
      expectEqual("right of the search bar", staff.x >= search.x + search.w, true);
      const q = at(s, "quicklinks"), q0 = startOf("header.foundation/main", "quicklinks");
      expectEqual("Quick Links stays", Math.abs(q.x - q0.x) <= 1 && Math.abs(q.y - q0.y) <= 1, true);
      await b.undoAll(1);
    },
  },
  {
    id: "S2",
    name: "Foundation header: the search bar under Quick Links",
    async run(b) {
      const sr = await b.rectOf("header/main/search");
      await b.dragPiece("header/main/search", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h + sr.h / 2 + 4 }), "header/main/quicklinks");
      const s = await b.spec();
      const search = at(s, "search");
      const ql = at(s, "quicklinks");
      expectEqual("under Quick Links", search.y >= ql.y + ql.h, true);
      expectEqual("in Quick Links' columns", search.x < ql.x + ql.w && ql.x < search.x + search.w, true);
      await b.undoAll(1);
    },
  },
  {
    id: "S3",
    name: "Hero: the name panel to the left edge, then the right edge, its size and pieces kept",
    seed: HERO,
    async run(b) {
      for (const want of ["left", "right"] as const) {
        const head = await b.rectOf("canvas:header/main");
        const col = head.w / 48;
        const r = await b.rectOf("header/main/namepanel");
        const name0 = await b.rectOf("header/main/boardname");
        const grip = await b.grab("header/main/namepanel");
        const dx = want === "left" ? head.x - r.x : head.x + head.w - (r.x + r.w);
        await b.page.mouse.move(grip.x + dx + (want === "left" ? -col : col), grip.y, { steps: 12 });
        await b.page.mouse.up();
        await b.settle();
        const s = await b.spec();
        const panel = at(s, "namepanel");
        expectEqual(`${want}: edge`, want === "left" ? panel.x : panel.x + panel.w, want === "left" ? 0 : 48);
        expectEqual(`${want}: width kept`, Math.abs(panel.w - startOf("header.hero/main", "namepanel").w) <= 1, true);
        const name = await b.rectOf("header/main/boardname");
        const moved = (await b.rectOf("header/main/namepanel")).x - r.x;
        if (Math.abs(name.x - name0.x - moved) > col) throw new Error(`the board name moved ${name.x - name0.x}, the panel ${moved}`);
      }
      await b.undoAll(2);
    },
  },
  {
    id: "S4",
    name: "Hero: the name panel 2 columns wider from its right handle",
    seed: HERO,
    async run(b) {
      const head = await b.rectOf("canvas:header/main");
      const col = head.w / 48;
      const wide = (await b.rectOf("header/main/namepanel")).w;
      const grip = await b.grab("header/main/namepanel", "h-e");
      await b.page.mouse.move(grip.x + 2 * col, grip.y, { steps: 12 });
      await b.page.mouse.up();
      await b.settle();
      const s = await b.spec();
      const start = startOf("header.hero/main", "namepanel");
      const panel = at(s, "namepanel");
      if (Math.abs(panel.w - (start.w + 2)) > 1) throw new Error(`the panel is ${panel.w} columns, it was ${start.w}`);
      expectEqual("same left edge", Math.abs(panel.x - start.x) <= 1, true);
      const now = (await b.rectOf("header/main/namepanel")).w;
      if (!(now > wide + col)) throw new Error(`drawn width went from ${wide} to ${now}`);
      await b.undoAll(1);
    },
  },
  {
    id: "S5",
    name: "Foundation forum row: split Last post, its picture to the first row",
    async run(b) {
      const row = (sp: Spec) => sp.layout?.canvases?.[`${sp.parts.index!.part}/c1`];
      await b.pick("index/c1/lastpost");
      await b.page.click('.tune-inspect-place button:has-text("Split into pieces")');
      await b.settle();
      const split = await b.spec();
      if (!row(split)?.pieces.some((p) => p.id === "lastavatar")) throw new Error(`the row holds ${JSON.stringify(row(split)?.pieces.map((p) => p.id))}`);
      await b.dragPiece("index/c1/lastavatar", (r) => ({ x: r.x + 20, y: r.y + 8 }), "index/c1/forumtitle");
      await b.settle();
      const s = row(await b.spec())!;
      const at = (id: string) => s.pieces.find((p) => p.id === id)!.frame;
      expectEqual("picture on the title's row", at("lastavatar").y, at("forumtitle").y);
      await b.undoAll(2);
    },
  },
  {
    id: "S6",
    name: "Add pieces: your own link into the navigation bar",
    async run(b) {
      await b.page.click("#pv-add");
      await b.page.click('#pv-drawer button:has-text("Your own link…")');
      await b.page.fill('#pv-drawer input[name="label"]', "Rules");
      await b.page.fill('#pv-drawer input[name="href"]', "index.php?act=rules");
      await b.page.click('#pv-drawer button:has-text("Make the piece")');
      const menu = (await b.pieces("navigation/"))[0];
      if (!menu) throw new Error("no navigation pieces");
      await b.chip('Link "Rules"', async () => {
        const r = await b.rectOf(menu);
        return { x: r.x + r.w - 2, y: r.y + r.h / 2 };
      });
      const s = await b.spec();
      // Foundation's bar is a canvas (L1): the link is a piece on it.
      const link = onCanvas(s, "navigation", "c1");
      if (!link) throw new Error(`the bar holds ${JSON.stringify(onCanvas(s, "navigation", "c1") ?? null)}`);
      expectEqual("the link", link.entry, { kind: "link", label: "Rules", href: "index.php?act=rules" });
      await b.undoAll(1);
    },
  },
  {
    id: "S7",
    name: "A piece dropped onto another: both print, the newcomer on top (R2)",
    async run(b) {
      await b.dragPiece("header/main/search", (r) => mid(r), "header/main/boardname");
      const s = await b.spec();
      const search = onCanvas(s, "header", "search")!;
      const name = onCanvas(s, "header", "boardname")!;
      const f = search.frame, g = name.frame;
      expectEqual("over the board name", f.x < g.x + g.w && g.x < f.x + f.w && rowsMeet(f, g), true);
      expectEqual("nothing hidden", (s.layout?.canvases?.["header.foundation/main"]?.pieces ?? []).filter((p) => p.hidden).length, 0);
      expectEqual("search on top", (search.layer ?? 0) > (name.layer ?? 0), true);
      const on = await b.pieces("header/main/");
      expectEqual("all three print", ["boardname", "tagline", "search"].every((id) => on.includes(`header/main/${id}`)), true);
      await b.undoAll(1);
    },
  },
  {
    id: "S8",
    name: "Release a piece over empty page background",
    async run(b) {
      // The far left edge of the page, beside the forum list: no spot there.
      const fit = (await b.page.locator("#pv-fit").boundingBox())!;
      await b.dragPiece("header/main/staff", () => ({ x: fit.x + 3, y: fit.y + fit.height - 20 }), "header/main/staff");
      expectEqual("draft", await b.draft(), null);
      expectEqual("Undo disabled", await b.page.isDisabled("#pv-undo"), true);
    },
  },
  {
    id: "S9",
    name: "Two drops within 100 ms: both land or the second is ignored",
    async run(b) {
      // Measure both drags first, then run them back to back with no waiting.
      const staff = await b.rectOf("header/main/staff");
      const search = await b.rectOf("header/main/search");
      const ql = await b.rectOf("header/main/quicklinks");
      const tag = await b.rectOf("header/main/tagline");
      const { scale } = await b.frame();
      // The first drag the normal way, up to its last move. Then its release and the whole
      // second drag go out at once, the way quick hands send them: the second drop reaches the
      // frame while the first one's preview is still building.
      const m = b.page.mouse;
      // A press on a piece's body drags it once the pointer moves 4 px (R7).
      // Each piece follows the pointer and its middle picks the spot: aim the middles.
      const o1 = { x: staff.w / 2 - 14 * scale, y: staff.h / 2 - 14 * scale };
      const o2 = { x: ql.w / 2 - 14 * scale, y: ql.h / 2 - 14 * scale };
      await m.move(staff.x + 14 * scale, staff.y + 14 * scale);
      await m.down();
      await m.move(search.x + search.w + staff.w / 2 + 12 - o1.x, search.y + search.h / 2 - o1.y, { steps: 12 });
      const sent: Promise<void>[] = [m.up()];
      const first = Date.now();
      const to = { x: tag.x + tag.w / 2 - o2.x, y: tag.y + tag.h / 2 - o2.y };
      sent.push(m.move(ql.x + 14 * scale, ql.y + 14 * scale), m.down());
      for (let i = 1; i <= 6; i++) sent.push(m.move(ql.x + 14 * scale + ((to.x - ql.x - 14 * scale) * i) / 6, ql.y + 14 * scale + ((to.y - ql.y - 14 * scale) * i) / 6));
      sent.push(m.up());
      const second = Date.now();
      await Promise.all(sent);
      if (second - first > 100) throw new Error(`the drops were ${second - first} ms apart`);
      await b.settle();
      const s = await b.spec();
      const st = at(s, "staff");
      const sr = at(s, "search");
      expectEqual("Staff team beside the search bar", rowsMeet(st, sr) && st.x >= sr.x + sr.w, true);
      // The second drop either landed or was ignored: Quick Links is where it was, or on the tagline.
      const q = at(s, "quicklinks");
      const t = at(s, "tagline");
      const start = startOf("header.foundation/main", "quicklinks");
      const stayed = Math.abs(q.x - start.x) <= 1 && Math.abs(q.y - start.y) <= 1;
      const landed = q.x < t.x + t.w && t.x < q.x + q.w && rowsMeet(q, t);
      if (!stayed && !landed) throw new Error(`Quick Links ended at ${JSON.stringify(q)}`);
      await b.undoAll(stayed ? 1 : 2);
    },
  },
  {
    id: "S10",
    name: "Escape, then switching windows, mid-drag: no change",
    async run(b) {
      const target = await b.rectOf("header/main/search");
      await b.grab("header/main/staff");
      await b.page.mouse.move(target.x + target.w / 2, target.y + target.h * 0.8, { steps: 12 });
      await b.page.keyboard.press("Escape");
      await b.page.mouse.up();
      expectEqual("after Escape, draft", await b.draft(), null);
      await b.grab("header/main/staff");
      await b.page.mouse.move(target.x + target.w / 2, target.y + target.h * 0.8, { steps: 12 });
      const { frame } = await b.frame();
      await frame.evaluate(() => window.dispatchEvent(new Event("blur")));
      await b.page.mouse.up();
      expectEqual("after switching windows, draft", await b.draft(), null);
      expectEqual("Undo disabled", await b.page.isDisabled("#pv-undo"), true);
    },
  },
  {
    id: "S11",
    name: "Phone view: no controls, the header's pieces stack in phone order",
    async run(b) {
      await staffBesideSearch(b);
      const canvas = (await b.spec()).layout!.canvases!["header.foundation/main"]!;
      const order = phoneOrder(canvas as never);
      await b.page.click('button[data-width="phone"]');
      await b.settle();
      await b.page.mouse.move(0, 0);
      const r = await b.rectOf("header/main/search");
      await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2);
      await b.page.waitForTimeout(150);
      const { frame } = await b.frame();
      const seen = await frame.evaluate(() => {
        const tools = [...(document.querySelector("mw-overlay")?.shadowRoot?.querySelectorAll("#tools button, #sel, #tb") ?? [])];
        return {
          width: innerWidth,
          // A button in a hidden toolbar keeps its own display, so ask for boxes on screen.
          tools: tools.filter((t) => t.getClientRects().length > 0).map((t) => t.id),
          stack: [...document.querySelectorAll('[data-mw-piece^="header/main/"]')].filter((c) => c.getBoundingClientRect().height > 0).map((c) => ({ id: c.getAttribute("data-mw-piece")!.split("/")[2]!, top: c.getBoundingClientRect().top, bottom: c.getBoundingClientRect().bottom })),
        };
      });
      expectEqual("frame width", seen.width, 375);
      expectEqual("tools shown", seen.tools, []);
      const byTop = [...seen.stack].sort((x, y) => x.top - y.top);
      expectEqual("stack order", byTop.map((p) => p.id), order.filter((id) => byTop.some((p) => p.id === id)));
      for (let i = 1; i < byTop.length; i++) if (byTop[i]!.top < byTop[i - 1]!.bottom - 1) throw new Error(`${byTop[i]!.id} overlaps ${byTop[i - 1]!.id}`);
      await b.page.click('button[data-width="desktop"]');
      await b.settle();
      await b.undoAll(1);
    },
  },
  {
    id: "S12",
    name: "Reload: the draft comes back as version 5 with the same layout",
    async run(b) {
      const sr = await b.rectOf("header/main/search");
      await b.dragPiece("header/main/search", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h + sr.h / 2 + 4 }), "header/main/quicklinks");
      const moved = await b.spec();
      await b.undoAll(1);
      await b.page.click("#pv-redo");
      await b.settle();
      expectEqual("after Redo", canon(await b.spec()), canon(moved));
      await b.page.reload();
      await b.settle();
      const back = await b.spec();
      expectEqual("version", back.specVersion, 5);
      expectEqual("same layout", canon(back), canon(moved));
      expectEqual("the search bar on the header", (await b.pieces("header/main/")).includes("header/main/search"), true);
    },
  },
];
