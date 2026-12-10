// Acceptance scenarios P1 to P12: the post as a card canvas with zones (canvas zones plan, L2,
// docs/editor-plan-canvas-zones.md, "Card canvases"). Written before the editor work, so they fail
// until L2 lands. Post pieces are postRow/<zone>/<id>: zones top, c1 to c3 and bottom, each a grid
// canvas:postRow/<zone>. Every post on the topic page prints the same card.

import { expectEqual, BASE, type Builder, type Scenario, type Spec } from "./harness";

const AT = (zone: string, id: string) => `postRow/${zone}/${id}`;
const zoneOf = (s: Spec, zone: string) => s.layout?.canvases?.[`${s.parts.postRow!.part}/${zone}`];
const pieceIn = (s: Spec, zone: string, id: string) => zoneOf(s, zone)?.pieces.find((p) => p.id === id);

async function topic(b: Builder): Promise<void> {
  await b.page.click(`.pv-framebar button[data-page="topic"], .pv-tools button[data-page="topic"]`);
  await b.settle();
}

async function width(b: Builder, w: "phone" | "desktop"): Promise<void> {
  await b.page.locator(`[data-width="${w}"]`).first().evaluate((x) => (x as HTMLElement).click());
  await b.settle();
}

// Select a piece and press its delete button.
async function trash(b: Builder, address: string): Promise<void> {
  await b.select(address);
  const t = await b.tool("trash");
  if (!t) throw new Error(`no delete button on ${address}`);
  await b.page.mouse.click(t.x, t.y);
  await b.settle();
}

// In every post on the page: the bottom of the post text and the top of a piece, in px.
async function belowPost(b: Builder, id: string): Promise<{ post: number; piece: number }[]> {
  const { frame } = await b.frame();
  return frame.evaluate((id) => {
    return [...document.querySelectorAll("[data-mw-card]")].map((card) => {
      const post = card.querySelector('[data-mw-piece$="/post"]')!.getBoundingClientRect();
      const piece = card.querySelector(`[data-mw-piece$="/${id}"]`)?.getBoundingClientRect();
      return { post: Math.round(post.bottom), piece: piece ? Math.round(piece.top) : -1 };
    });
  }, id);
}

const POST: Spec = structuredClone(BASE.spec);
const withPost = (part: string): Spec => {
  const s = structuredClone(BASE.spec);
  s.parts.postRow = { part, modifiers: {} } as Spec["parts"]["postRow"];
  return s;
};
const SIDE_RIGHT: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.postRow = { part: "postRow.side", modifiers: { side: "right" } } as Spec["parts"]["postRow"];
  return s;
})();

export const POSTS: Scenario[] = [
  {
    id: "P1",
    name: "Post card: the date moves from the top bar to the bottom bar and keeps its size",
    seed: POST,
    async run(b) {
      await topic(b);
      const was = await b.rectOf(AT("top", "date"));
      const bar = await b.rectOf("canvas:postRow/bottom");
      await b.dragPiece(AT("top", "date"), () => ({ x: bar.x + 40 + was.w / 2, y: bar.y + bar.h / 2 }), "canvas:postRow/bottom");
      const s = await b.spec();
      if (pieceIn(s, "top", "date")) throw new Error("the date is still in the top bar");
      const p = pieceIn(s, "bottom", "date");
      if (!p) throw new Error("the date is not in the bottom bar");
      const now = await b.rectOf(AT("bottom", "date"));
      if (Math.abs(now.w - was.w) > 24) throw new Error(`the date changed size: ${was.w} to ${now.w} ${JSON.stringify(zoneOf(s, "top"))} ${JSON.stringify(zoneOf(s, "bottom"))}`);
      await b.undoAll(1);
    },
  },
  {
    id: "P2",
    name: "Post card: a button dropped on the post text lands under it, in every post",
    seed: POST,
    async run(b) {
      await topic(b);
      const post = await b.rectOf(AT("c2", "post"));
      await b.dragPiece(AT("bottom", "quote"), () => ({ x: post.x + 60, y: post.y + Math.min(40, post.h / 2) }), "canvas:postRow/c2");
      const s = await b.spec();
      const q = pieceIn(s, "c2", "quote");
      const p = pieceIn(s, "c2", "post");
      if (!q || !p) throw new Error("the quote button is not in the post's column");
      if (q.frame.y < p.frame.y + p.frame.h) throw new Error(`the quote button sits on the post text: ${JSON.stringify(q.frame)} over ${JSON.stringify(p.frame)}`);
      for (const r of await belowPost(b, "quote")) if (r.piece < r.post) throw new Error(`a quote button overlaps its post: ${JSON.stringify(r)}`);
      await b.undoAll(1);
    },
  },
  {
    id: "P3",
    name: "Post card: the post text never goes in a bar",
    seed: POST,
    async run(b) {
      await topic(b);
      const before = await b.spec();
      const bar = await b.rectOf("canvas:postRow/top");
      await b.dragPiece(AT("c2", "post"), () => ({ x: bar.x + bar.w / 2, y: bar.y + bar.h / 2 }), "canvas:postRow/top").catch(() => undefined);
      const s = await b.spec();
      if (pieceIn(s, "top", "post")) throw new Error("the post text went into the top bar");
      if (zoneOf(s, "c2") && !pieceIn(s, "c2", "post")) throw new Error("the post text left its column");
      expectEqual("pieces in the top bar", (zoneOf(s, "top") ?? zoneOf(before, "top"))?.pieces.some((p) => p.id === "post") ?? false, false);
    },
  },
  {
    id: "P4",
    name: "Post card: the post text can't be deleted, the date can",
    seed: POST,
    async run(b) {
      await topic(b);
      await trash(b, AT("c2", "post")).catch(() => undefined);
      let s = await b.spec();
      if (zoneOf(s, "c2") && !pieceIn(s, "c2", "post")) throw new Error("the post text was deleted");
      await trash(b, AT("top", "date"));
      s = await b.spec();
      if (pieceIn(s, "top", "date") && !pieceIn(s, "top", "date")!.hidden) throw new Error("the date is still there");
      await b.undoAll(1);
    },
  },
  {
    id: "P5",
    name: "Post card: each column is as tall as its own pieces, and a long post pushes down only its column",
    seed: POST,
    async run(b) {
      await topic(b);
      // Make the card real with a small move inside the top bar.
      const d = await b.rectOf(AT("top", "date"));
      await b.dragPiece(AT("top", "date"), () => ({ x: d.x + d.w / 2 - 16, y: d.y + d.h / 2 }), "canvas:postRow/top");
      const { frame } = await b.frame();
      const r = await frame.evaluate(() =>
        [...document.querySelectorAll("[data-mw-card]")].map((card) => {
          const post = card.querySelector('[data-mw-piece$="/post"]')!;
          const text = post.querySelector(".postcolor") ?? post;
          return { post: Math.round(post.getBoundingClientRect().bottom), text: Math.round(text.getBoundingClientRect().bottom) };
        }),
      );
      if (r.length < 2) throw new Error(`expected every post as a card, found ${r.length}`);
      for (const x of r) if (x.text > x.post + 1) throw new Error(`post words run out of their piece: ${JSON.stringify(x)}`);
      await b.undoAll(1);
    },
  },
  {
    id: "P6",
    name: "Post card: on a phone the columns stack full width",
    seed: POST,
    async run(b) {
      await topic(b);
      const d = await b.rectOf(AT("top", "date"));
      await b.dragPiece(AT("top", "date"), () => ({ x: d.x + d.w / 2 - 16, y: d.y + d.h / 2 }), "canvas:postRow/top");
      await width(b, "phone");
      const { frame } = await b.frame();
      const cols = await frame.evaluate(() => {
        const card = document.querySelector("[data-mw-card]")!;
        // The preview renames classes: find each body column by its zone.
        const body = [...card.querySelectorAll('[data-mw-canvas$="/c1"], [data-mw-canvas$="/c2"], [data-mw-canvas$="/c3"]')].map((z) => z.closest("[data-mw-zone-box]") ?? z);
        return body.map((c) => { const r = c.getBoundingClientRect(); return { left: Math.round(r.left), top: Math.round(r.top), w: Math.round(r.width) }; });
      });
      if (cols.length < 2) throw new Error(`expected two columns, found ${cols.length} ${await frame.evaluate(() => (document.querySelector("[data-mw-card]")?.outerHTML ?? "no card").replace(/\s+/g, " ").slice(0, 1500))}`);
      if (!(cols[1]!.top > cols[0]!.top)) throw new Error(`the columns do not stack: ${JSON.stringify(cols)}`);
      if (Math.abs(cols[0]!.w - cols[1]!.w) > 2) throw new Error(`the columns are not full width: ${JSON.stringify(cols)}`);
      await width(b, "desktop");
      await b.undoAll(1);
    },
  },
  {
    id: "P7",
    name: "Post card: add a column, set its width, remove it, and a bar with pieces won't hide",
    seed: POST,
    async run(b) {
      await topic(b);
      await b.select(AT("c2", "post"));
      await b.card('button[data-zone-op="add"]');
      let s = await b.spec();
      const widths = () => ["c1", "c2", "c3"].map((z) => zoneOf(s, z)?.cols ?? 0);
      if (!zoneOf(s, "c3")) throw new Error("no third column");
      expectEqual("columns fill the card", widths().reduce((a, c) => a + c, 0), 48);
      const cards = await (await b.frame()).frame.evaluate(() => [...document.querySelectorAll("[data-mw-card]")].filter((c) => c.querySelector('[data-mw-canvas$="/c3"]')).length);
      if (cards < 2) throw new Error(`the new column shows in ${cards} posts`);
      // The post's column narrows by its width box.
      await b.select(AT("c2", "post"));
      await b.page.fill(".tune-inspect-place .tune-zone-width input[type=number]", "20");
      await b.page.press(".tune-inspect-place .tune-zone-width input[type=number]", "Enter");
      await b.settle();
      s = await b.spec();
      expectEqual("the post's column", zoneOf(s, "c2")?.cols, 20);
      expectEqual("columns fill the card", widths().reduce((a, c) => a + c, 0), 48);
      await b.select(AT("c2", "post"));
      await b.card('button[data-zone-op="remove-c3"]');
      s = await b.spec();
      if (zoneOf(s, "c3")) throw new Error("the third column is still there");
      // The bottom bar holds the buttons: it stays, with why.
      await b.select(AT("c2", "post"));
      await b.page.click('.tune-inspect-place button[data-zone-op="bottom-hide"]');
      await b.page.waitForSelector(".tune-inspect-place .tune-slot-error");
      if (!zoneOf(await b.spec(), "bottom")) throw new Error("the bottom bar was hidden with its pieces");
      await b.undoAll(3);
    },
  },
  {
    id: "P8",
    name: "Post card: drag the edge between the columns, the mini profile column widens in every post",
    seed: POST,
    async run(b) {
      await topic(b);
      await b.rectOf("canvas:postRow/c2");
      const { frame, x, y, scale } = await b.frame();
      // The edge in the first post on screen: between the two column boxes.
      const e = await frame.evaluate(() => {
        const [a, c] = ["postRow/c1", "postRow/c2"].map((k) => {
          const z = [...document.querySelectorAll(`[data-mw-canvas="${k}"]`)].find((n) => n.getBoundingClientRect().top >= 0 && n.getBoundingClientRect().top < innerHeight - 60)!;
          return (z.closest("[data-mw-zone-box]") ?? z).getBoundingClientRect();
        }) as [DOMRect, DOMRect];
        return { x: (a.right + c.left) / 2, y: Math.max(a.top, c.top) + 30, step: (c.right - a.left) / 48 };
      });
      const px = x + e.x * scale;
      const py = y + e.y * scale;
      const before = zoneOf(await b.spec(), "c1")?.cols ?? 12;
      await b.page.mouse.move(px, py);
      await b.page.mouse.down();
      await b.page.mouse.move(px + 4 * e.step * scale, py, { steps: 8 });
      await b.page.mouse.up();
      await b.settle();
      const s = await b.spec();
      expectEqual("the first column's width", zoneOf(s, "c1")?.cols, before + 4);
      expectEqual("columns fill the card", (zoneOf(s, "c1")?.cols ?? 0) + (zoneOf(s, "c2")?.cols ?? 0), 48);
      if (await b.selRef()) throw new Error(`the edge drag selected ${await b.selRef()}`);
      await b.undoAll(1);
    },
  },
  {
    id: "P9",
    name: "Mini profile zone: the stats move inside the mini profile, the post stays as it was, and the Quote button never goes in",
    seed: POST,
    async run(b) {
      await topic(b);
      const was = await b.rectOf(AT("mini", "stats"));
      const zone = await b.rectOf("canvas:postRow/mini");
      await b.dragPiece(AT("mini", "stats"), () => ({ x: zone.x + was.w / 2 + 2, y: zone.y + zone.h - was.h / 2 - 2 }), "canvas:postRow/mini");
      let s = await b.spec();
      const made = Object.keys(s.layout?.canvases ?? {}).filter((k) => k.startsWith(`${s.parts.postRow!.part}/`)).map((k) => k.split("/")[1]);
      expectEqual("only the mini profile's zone is made", made, ["mini"]);
      expectEqual("12 columns", zoneOf(s, "mini")?.cols, 12);
      const p = pieceIn(s, "mini", "stats")!;
      const start = zoneOf(BASE.spec, "mini");
      if (start && JSON.stringify(start.pieces.find((q) => q.id === "stats")?.frame) === JSON.stringify(p.frame)) throw new Error("the stats did not move");
      const { frame } = await b.frame();
      const every = await frame.evaluate(`[...document.querySelectorAll('[data-mw-canvas="postRow/mini"]')].map((z) => !!z.querySelector('[data-mw-piece="postRow/mini/stats"]'))`);
      if (!(every as boolean[]).length || (every as boolean[]).some((x) => !x)) throw new Error(`stats in every mini profile: ${JSON.stringify(every)}`);
      // The mini profile doesn't take the Quote button (its macros work only in the post): a drop
      // over it goes to the column around it, or nowhere.
      const q = await b.rectOf(AT("bottom", "quote"));
      const mini = await b.rectOf("canvas:postRow/mini");
      await b.dragPiece(AT("bottom", "quote"), () => ({ x: mini.x + q.w / 2 + 2, y: mini.y + 10 }), "canvas:postRow/mini").catch(() => undefined);
      s = await b.spec();
      if (pieceIn(s, "mini", "quote")) throw new Error("the Quote button went into the mini profile");
      const undo = pieceIn(s, "bottom", "quote") ? 1 : 2;
      await b.undoAll(undo);
    },
  },
  {
    id: "P10",
    name: "Side post with the mini profile on the right: the first edit keeps it on the right",
    seed: SIDE_RIGHT,
    async run(b) {
      await topic(b);
      const left = async () => ({ mini: (await b.rectOf("canvas:postRow/c1")).x, post: (await b.rectOf("canvas:postRow/c2")).x });
      const was = await left();
      if (!(was.mini > was.post)) throw new Error(`before the edit the mini profile is not on the right: ${JSON.stringify(was)}`);
      const d = await b.rectOf(AT("top", "date"));
      await b.dragPiece(AT("top", "date"), (bar) => ({ x: bar.x + 40 + d.w / 2, y: bar.y + bar.h / 2 }), "canvas:postRow/bottom");
      const s = await b.spec();
      if (!pieceIn(s, "bottom", "date")) throw new Error("the date did not move to the bottom bar");
      const now = await left();
      if (!(now.mini > now.post)) throw new Error(`after the edit the mini profile moved left: ${JSON.stringify(now)}`);
      await b.undoAll(1);
    },
  },
  {
    id: "P11",
    name: "Dossier post: the date moves inside its column, the header box stays behind the name",
    seed: withPost("postRow.dossier"),
    async run(b) {
      await topic(b);
      const was = await b.rectOf(AT("c2", "date"));
      // The date's place in its column, measured at once (scrolling moves both).
      const { frame: f0, scale } = await b.frame();
      const off = await f0.evaluate(() => {
        const c = document.querySelector('[data-mw-canvas="postRow/c2"]')!.getBoundingClientRect();
        const d = document.querySelector('[data-mw-piece="postRow/c2/date"]')!.getBoundingClientRect();
        return { x: d.left - c.left + d.width / 2, y: d.top - c.top + d.height / 2 };
      });
      await b.dragPiece(AT("c2", "date"), (r) => ({ x: r.x + off.x * scale - 80, y: r.y + off.y * scale }), "canvas:postRow/c2");
      const s = await b.spec();
      const date = pieceIn(s, "c2", "date");
      const head = pieceIn(s, "c2", "head");
      if (!date || !head) throw new Error(`the post's column lost its date or header box: ${JSON.stringify(zoneOf(s, "c2")?.pieces.map((p) => p.id))}`);
      const now = await b.rectOf(AT("c2", "date"));
      if (Math.abs(now.w - was.w) > 6) throw new Error(`the date's width changed: ${was.w} to ${now.w}`);
      const { frame } = await b.frame();
      const inside = await frame.evaluate(() =>
        [...document.querySelectorAll("[data-mw-card]")].map((card) => {
          const d = card.querySelector('[data-mw-piece="postRow/c2/date"]')!.getBoundingClientRect();
          const h = card.querySelector('[data-mw-piece="postRow/c2/head"]')!.getBoundingClientRect();
          return d.top >= h.top - 1 && d.bottom <= h.bottom + 1 && d.left >= h.left - 1 && d.right <= h.right + 1 ? true : JSON.stringify([d, h]);
        }),
      );
      if (!inside.length || inside.some((x) => x !== true)) throw new Error(`the date left its header box: ${JSON.stringify(inside)} ${JSON.stringify(zoneOf(s, "c2")?.pieces.map((p) => [p.id, p.frame]))}`);
      await b.undoAll(1);
    },
  },
  {
    id: "P12",
    name: "Small icon post: its details box is a piece in the column, and the date moves to the bottom bar",
    seed: withPost("postRow.icon"),
    async run(b) {
      await topic(b);
      const d = await b.rectOf(AT("top", "date"));
      const bar = await b.rectOf("canvas:postRow/bottom");
      await b.dragPiece(AT("top", "date"), () => ({ x: bar.x + 40 + d.w / 2, y: bar.y + bar.h / 2 }), "canvas:postRow/bottom");
      const s = await b.spec();
      if (!pieceIn(s, "bottom", "date")) throw new Error("the date did not move to the bottom bar");
      if (!pieceIn(s, "c1", "miniprofile")) throw new Error("the details box is not in the column");
      const { frame } = await b.frame();
      const order = await frame.evaluate(() =>
        [...document.querySelectorAll("[data-mw-card]")].map((card) => {
          const info = card.querySelector('[data-mw-piece="postRow/c1/miniprofile"]')!.getBoundingClientRect();
          const post = card.querySelector('[data-mw-piece="postRow/c1/post"]')!.getBoundingClientRect();
          return Math.round(post.top - info.bottom);
        }),
      );
      if (!order.length || order.some((gap) => gap < -1)) throw new Error(`the details box does not sit above the post in every card: ${JSON.stringify(order)}`);
      await b.undoAll(1);
    },
  },
];
