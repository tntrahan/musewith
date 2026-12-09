// Acceptance scenarios S1 to S12 (editor rebuild, plan section 4): drags, drops, adds, Undo,
// phones and reload, on the Foundation, Hero and Arched window headers.

import { boxOf, Builder, canon, Cell, expectEqual, HERO, ids, pieceOf, Scenario, shownOf } from "./harness";


// S1, second half: with Place freely on in branding, Staff team shares the search bar's row.
async function s1Free(b: Builder): Promise<void> {
  await s1Layout(b);
  const s = await b.spec();
  const cells = shownOf(s, "header", "branding")!;
  const search = cells.find((p) => p.id === "search")?.cell;
  const staff = cells.find((p) => p.id === "staff")?.cell;
  if (!search || !staff) throw new Error(`branding holds ${JSON.stringify(cells.map((p) => p.id))}`);
  // Fine rows (T2): beside means their rows overlap. Its middle sits on the search bar's middle.
  expectEqual("beside it", staff.r < search.r + search.h && search.r < staff.r + staff.h, true);
  expectEqual("staff after search", staff.c > search.c + search.w - 1, true);
  expectEqual("info", ids(s, "header", "info"), ["quicklinks"]);
  await b.undoAll(8);
}

// Place freely on in branding, the search bar 6 columns narrower, Staff team in the free half
// of its row: 8 edits.
async function s1Layout(b: Builder): Promise<void> {
  await b.pick("header/branding/search");
  await b.card(".tune-slot-free input");
  for (let i = 0; i < 6; i++) await b.card('button[aria-label="Width down"]');
  // The right half of the search bar's row.
  const grid = await b.rectOf("grid:header/branding");
  await b.dragPiece("header/info/staff", (r) => ({ x: grid.x + grid.w * 0.8, y: r.y + r.h / 2 }), "header/branding/search");
  await b.settle();
}

export const REBUILD: Scenario[] = [
  {
    id: "S1",
    name: "Foundation header: Staff team beside the search bar, in order and placed freely",
    async run(b) {
      // The piece lands where it shows: Staff team's top just under the search bar.
      const st = await b.rectOf("header/info/staff");
      await b.dragPiece("header/info/staff", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h + st.h / 2 + 6 }), "header/branding/search");
      const s = await b.spec();
      expectEqual("branding", ids(s, "header", "branding"), ["boardname", "tagline", "search", "staff"]);
      expectEqual("info", ids(s, "header", "info"), ["quicklinks"]);
      await b.undoAll(1);
      await s1Free(b);
    },
  },
  {
    id: "S2",
    name: "Foundation header: the search bar under Quick Links, the spot becomes a grid",
    async run(b) {
      await b.dragPiece("header/branding/search", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), "header/info/staff");
      const s = await b.spec();
      // The first drop makes the spot a grid (R1): the search bar lands in the row under Quick
      // Links, over Staff team, one layer above it (R2).
      const info = shownOf(s, "header", "info")!;
      expectEqual("info holds", info.map((p) => p.id).sort(), ["quicklinks", "search", "staff"]);
      const cell = (id: string) => info.find((p) => p.id === id)!.cell!;
      expectEqual("a grid now", !!boxOf(s, "header", "info")?.grid, true);
      expectEqual("search under quick links", cell("search").r > cell("quicklinks").r, true);
      expectEqual("branding", ids(s, "header", "branding"), ["boardname", "tagline"]);
      await b.undoAll(1);
    },
  },
  {
    id: "S3",
    name: "Hero: the name panel to the left cells, then the right",
    seed: HERO,
    async run(b) {
      for (const [to, want] of [[1, "left"], [7, "right"]] as const) {
        const g = await b.grid("header/hero");
        const before = await b.cellNow("header/hero", "namepanel");
        // The pieces inside cover the panel: select it (Escape steps out), then its move button.
        const at = await b.grab("header/hero/namepanel");
        const col = Math.floor((at.x - g.x) / g.col) + 1; // the column under the pointer
        // The panel follows the pointer and its corner snaps: move it by whole columns.
        void col;
        await b.page.mouse.move(at.x + (to - before.c) * g.col, at.y, { steps: 12 });
        await b.page.mouse.up();
        await b.settle();
        const cell = pieceOf(await b.spec(), "header", "hero", "namepanel")!.cell!;
        expectEqual(`${want}: column`, cell.c, to);
        expectEqual(`${want}: width`, cell.w, before.w);
      }
      await b.undoAll(2);
    },
  },
  {
    id: "S4",
    name: "Hero: the header image 2 cells wider",
    seed: HERO,
    async run(b) {
      // The image isn't placed by default: add it from the drawer into the first spare row.
      const g = await b.grid("header/hero");
      await b.chip("Header image", async () => ({ x: g.x + g.col / 2, y: g.y + g.h + 30 * ((await b.frame()).scale) }));
      const added = pieceOf(await b.spec(), "header", "hero", "image")?.cell;
      if (!added) throw new Error("the image was not added");
      const wide = (await b.rectOf("header/hero/image")).w;
      const g2 = await b.grid("header/hero");
      const at = await b.grab("header/hero/image", "h-e");
      await b.page.mouse.move(at.x + 2 * g2.col, at.y, { steps: 12 });
      await b.page.mouse.up();
      await b.settle();
      const cell = pieceOf(await b.spec(), "header", "hero", "image")!.cell!;
      expectEqual("width in cells", cell.w, added.w + 2);
      expectEqual("same column", cell.c, added.c);
      const now = (await b.rectOf("header/hero/image")).w;
      if (!(now > wide + g2.col)) throw new Error(`drawn width went from ${wide} to ${now}`);
      await b.undoAll(2);
    },
  },
  {
    id: "S5",
    name: "Foundation forum row: split Last post, its picture to the first row",
    async run(b) {
      await b.pick("index/row/lastpost");
      await b.page.click('.tune-inspect-place button:has-text("Split into pieces")');
      await b.settle();
      const split = await b.spec();
      if (!pieceOf(split, "index", "row", "lastavatar")) throw new Error(`the row holds ${JSON.stringify(ids(split, "index", "row"))}`);
      await b.dragPiece("index/row/lastavatar", (r) => ({ x: r.x + 20, y: r.y + r.h / 2 }), "index/row/forumtitle");
      await b.settle();
      expectEqual("picture row", pieceOf(await b.spec(), "index", "row", "lastavatar")?.cell?.r, 1);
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
      const [, slot] = menu.split("/");
      const link = pieceOf(s, "navigation", slot!, "c1");
      if (!link) throw new Error(`navigation ${slot} holds ${JSON.stringify(ids(s, "navigation", slot!))}`);
      expectEqual("the link", link.entry, { kind: "link", label: "Rules", href: "index.php?act=rules" });
      await b.undoAll(1);
    },
  },
  {
    id: "S7",
    name: "A piece dropped onto two others: all three print, the newcomer on top (R2)",
    async run(b) {
      await b.pick("header/branding/search");
      await b.card(".tune-slot-free input");
      await b.card('button[aria-label="Height up"]');
      const free = await b.spec();
      const search = shownOf(free, "header", "branding")!.find((p) => p.id === "search")!.cell!;
      expectEqual("search 2 rows tall", search.h, 2);
      // Grabbed by its first cell, dropped on the board name's first cell: it covers the board
      // name's row and the tagline's.
      // The piece follows the pointer: its top left goes to the board name's top left.
      const sr = await b.rectOf("header/branding/search");
      await b.dragPiece("header/branding/search", (r) => ({ x: r.x + 2 + sr.w / 2, y: r.y + 2 + sr.h / 2 }), "header/branding/boardname");
      await b.settle();
      const s = await b.spec();
      const box = boxOf(s, "header", "branding")!;
      expectEqual("nothing hidden", box.pieces.filter((p) => p.hidden).length, 0);
      const moved = box.pieces.find((p) => p.id === "search") as { cell?: Cell; layer?: number };
      // Fine rows (T2): the box turned fine, and search starts at the top row.
      expectEqual("search starts at the top", moved.cell?.r, 1);
      expectEqual("the box has fine rows", box.grid?.fine, true);
      expectEqual("search on top", moved.layer, 1);
      const on = await b.pieces("header/branding/");
      expectEqual("all three print", ["boardname", "tagline", "search"].every((id) => on.includes(`header/branding/${id}`)), true);
      await b.undoAll(3);
    },
  },
  {
    id: "S8",
    name: "Release a piece over empty page background",
    async run(b) {
      // The far left edge of the page, beside the forum list: no spot there.
      const fit = (await b.page.locator("#pv-fit").boundingBox())!;
      await b.dragPiece("header/info/staff", () => ({ x: fit.x + 3, y: fit.y + fit.height - 20 }), "header/info/staff");
      expectEqual("draft", await b.draft(), null);
      expectEqual("Undo disabled", await b.page.isDisabled("#pv-undo"), true);
    },
  },
  {
    id: "S9",
    name: "Two drops within 100 ms: both land or the second is ignored",
    async run(b) {
      // Measure both drags first, then run them back to back with no waiting.
      const staff = await b.rectOf("header/info/staff");
      const search = await b.rectOf("header/branding/search");
      const ql = await b.rectOf("header/info/quicklinks");
      const tag = await b.rectOf("header/branding/tagline");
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
      await m.move(search.x + search.w / 2 - o1.x, search.y + search.h + staff.h / 2 + 6 - o1.y, { steps: 12 });
      const sent: Promise<void>[] = [m.up()];
      const first = Date.now();
      const to = { x: tag.x + tag.w / 2 - o2.x, y: tag.y + tag.h + ql.h / 2 + 2 - o2.y };
      sent.push(m.move(ql.x + 14 * scale, ql.y + 14 * scale), m.down());
      for (let i = 1; i <= 6; i++) sent.push(m.move(ql.x + 14 * scale + ((to.x - ql.x - 14 * scale) * i) / 6, ql.y + 14 * scale + ((to.y - ql.y - 14 * scale) * i) / 6));
      sent.push(m.up());
      const second = Date.now();
      await Promise.all(sent);
      if (second - first > 100) throw new Error(`the drops were ${second - first} ms apart`);
      await b.settle();
      const s = await b.spec();
      const now = { branding: ids(s, "header", "branding"), info: ids(s, "header", "info") ?? [] };
      const ok = [
        { branding: ["boardname", "tagline", "search", "staff"], info: ["quicklinks"] },
        { branding: ["boardname", "tagline", "quicklinks", "search", "staff"], info: [] },
      ];
      if (!ok.some((o) => canon(o) === canon(now))) throw new Error(`got ${JSON.stringify(now)}`);
      await b.undoAll(canon(now) === canon(ok[0]) ? 1 : 2);
    },
  },
  {
    id: "S10",
    name: "Escape, then switching windows, mid-drag: no change",
    async run(b) {
      const target = await b.rectOf("header/branding/search");
      await b.grab("header/info/staff");
      await b.page.mouse.move(target.x + target.w / 2, target.y + target.h * 0.8, { steps: 12 });
      await b.page.keyboard.press("Escape");
      await b.page.mouse.up();
      expectEqual("after Escape, draft", await b.draft(), null);
      await b.grab("header/info/staff");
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
    name: "Phone view: no controls, a desktop grid stacks in reading order",
    async run(b) {
      await s1Layout(b);
      const order = ids(await b.spec(), "header", "branding")!;
      await b.page.click('button[data-width="phone"]');
      await b.settle();
      await b.page.mouse.move(0, 0);
      const r = await b.rectOf("header/branding/search");
      await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2);
      await b.page.waitForTimeout(150);
      const { frame } = await b.frame();
      const seen = await frame.evaluate(() => {
        const tools = [...(document.querySelector("mw-overlay")?.shadowRoot?.querySelectorAll("#tools button, #sel, #tb") ?? [])];
        const grid = [...document.querySelectorAll("[data-mw-grid]")].find((e) => e.getAttribute("data-mw-grid") === "header/branding")!;
        return {
          width: innerWidth,
          // A button in a hidden toolbar keeps its own display, so ask for boxes on screen.
          tools: tools.filter((t) => t.getClientRects().length > 0).map((t) => t.id),
          stack: [...grid.children].filter((c) => c.hasAttribute("data-mw-piece")).map((c) => ({ id: c.getAttribute("data-mw-piece")!.split("/")[2]!, top: c.getBoundingClientRect().top, bottom: c.getBoundingClientRect().bottom })),
        };
      });
      expectEqual("frame width", seen.width, 375);
      expectEqual("tools shown", seen.tools, []);
      const byTop = [...seen.stack].sort((x, y) => x.top - y.top);
      expectEqual("stack order", byTop.map((p) => p.id), order);
      for (let i = 1; i < byTop.length; i++) if (byTop[i]!.top < byTop[i - 1]!.bottom - 1) throw new Error(`${byTop[i]!.id} overlaps ${byTop[i - 1]!.id}`);
      await b.page.click('button[data-width="desktop"]');
      await b.settle();
      await b.undoAll(8);
    },
  },
  {
    id: "S12",
    name: "Reload: the draft comes back as version 4 with the same layout",
    async run(b) {
      await b.dragPiece("header/branding/search", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), "header/info/staff");
      const moved = await b.spec();
      await b.undoAll(1);
      await b.page.click("#pv-redo");
      await b.settle();
      expectEqual("after Redo", canon(await b.spec()), canon(moved));
      await b.page.reload();
      await b.settle();
      const back = await b.spec();
      expectEqual("version", back.specVersion, 4);
      expectEqual("same layout", canon(back), canon(moved));
      expectEqual("search shows in info", (await b.pieces("header/info/")).includes("header/info/search"), true);
    },
  },
];
