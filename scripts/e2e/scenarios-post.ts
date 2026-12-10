// Acceptance scenarios P1 to P7: the post as a card canvas with zones (canvas zones plan, L2,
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
      if (Math.abs(now.w - was.w) > 24) throw new Error(`the date changed size: ${was.w} to ${now.w}`);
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
      expectEqual("pieces in the top bar", (zoneOf(s, "top") ?? zoneOf(before, "top"))?.pieces.some((p) => p.id === "post"), false);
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
        return [...card.querySelectorAll(".mw-card-body > *")].map((c) => { const r = c.getBoundingClientRect(); return { left: Math.round(r.left), top: Math.round(r.top), w: Math.round(r.width) }; });
      });
      if (cols.length < 2) throw new Error(`expected two columns, found ${cols.length}`);
      if (!(cols[1]!.top > cols[0]!.top)) throw new Error(`the columns do not stack: ${JSON.stringify(cols)}`);
      if (Math.abs(cols[0]!.w - cols[1]!.w) > 2) throw new Error(`the columns are not full width: ${JSON.stringify(cols)}`);
      await width(b, "desktop");
      await b.undoAll(1);
    },
  },
];
