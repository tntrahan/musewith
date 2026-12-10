// Acceptance scenarios T1 to T3: the topic row as a card canvas (canvas zones plan, L5,
// docs/editor-plan-canvas-zones.md). Each topic row is one card with one zone, topicList/c1,
// shown on the forum page. Every topic row prints the same card.

import { BASE, type Builder, type Scenario, type Spec } from "./harness";

const AT = (id: string) => `topicList/c1/${id}`;
const pieceIn = (s: Spec, id: string) => s.layout?.canvases?.[`${s.parts.topicList!.part}/c1`]?.pieces.find((p) => p.id === id);

async function forum(b: Builder): Promise<void> {
  await b.page.click(`.pv-framebar button[data-page="forum"], .pv-tools button[data-page="forum"]`);
  await b.settle();
}

const seed = (part: string): Spec => {
  const s = structuredClone(BASE.spec);
  s.parts.topicList = { part, modifiers: {} } as Spec["parts"]["topicList"];
  return s;
};

export const TOPICS: Scenario[] = [
  {
    id: "T1",
    name: "Topic row card: the reply count moves left in the compact row and the title stays",
    seed: seed("topicList.compact"),
    async run(b) {
      await forum(b);
      const r = await b.rectOf(AT("replies"));
      await b.dragPiece(AT("replies"), () => ({ x: r.x + r.w / 2 - 60, y: r.y + r.h / 2 }), AT("replies"));
      const s = await b.spec();
      const p = pieceIn(s, "replies");
      const t = pieceIn(s, "topictitle");
      if (!p || !t) throw new Error("the topic row has no card");
      if (p.frame.x >= 32) throw new Error(`the reply count did not move left: ${JSON.stringify(p.frame)}`);
      if (t.frame.y !== 0 || t.frame.x !== 0) throw new Error(`the title moved: ${JSON.stringify(t.frame)}`);
      await b.undoAll(1);
    },
  },
  {
    id: "T2",
    name: "Timeline topic card: the avatar marker stays left of the title after the first edit",
    seed: seed("topicList.timeline"),
    async run(b) {
      await forum(b);
      await b.pick(AT("replies"));
      const r = await b.rectOf(AT("replies"));
      await b.dragPiece(AT("replies"), () => ({ x: r.x + r.w / 2 + 60, y: r.y + r.h / 2 }), AT("replies"));
      const s = await b.spec();
      if (!pieceIn(s, "replies")) throw new Error("the topic row has no card");
      const { frame } = await b.frame();
      const [marker, title] = (await frame.evaluate(`(() => {
        const piece = document.querySelector('[data-mw-piece="topicList/c1/topictitle"]');
        const card = piece && piece.closest("[data-mw-card]");
        return [card && card.querySelector(':scope > [aria-hidden="true"]'), card && card.querySelector('[data-mw-piece="topicList/c1/topictitle"]')].map((el) => {
          const q = el && el.getBoundingClientRect();
          return q && q.width > 0 ? [Math.round(q.left), Math.round(q.right)] : [-1, -1];
        });
      })()`)) as number[][];
      if (marker![0] < 0) throw new Error("the avatar marker is gone");
      if (marker![1] > title![0]) throw new Error(`the marker is not left of the title: marker ${JSON.stringify(marker)} title ${JSON.stringify(title)}`);
      await b.undoAll(1);
    },
  },
  {
    id: "T3",
    name: "Topic row card: Last post splits into its parts on the card",
    seed: seed("topicList.cards"),
    async run(b) {
      await forum(b);
      await b.pick(AT("lastpost"));
      await b.page.click('.tune-inspect-place button:has-text("Split into pieces")');
      await b.settle();
      const s = await b.spec();
      if (pieceIn(s, "lastpost")) throw new Error("Last post is still one piece");
      const parts = s.layout!.canvases![`${s.parts.topicList!.part}/c1`]!.pieces.map((p) => p.id).filter((id) => id.startsWith("last"));
      if (parts.length < 2) throw new Error(`Last post split into ${JSON.stringify(parts)}`);
      await b.undoAll(1);
    },
  },
];
