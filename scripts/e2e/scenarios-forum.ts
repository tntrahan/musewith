// Acceptance scenarios I1 to I3: the forum row as a card canvas (canvas zones plan, L4,
// docs/editor-plan-canvas-zones.md). Each forum row is one card with one zone, index/c1, inside
// its category. Every forum row on the index prints the same card.

import { BASE, type Builder, type Scenario, type Spec } from "./harness";

const AT = (id: string) => `index/c1/${id}`;
const pieceIn = (s: Spec, id: string) => s.layout?.canvases?.[`${s.parts.index!.part}/c1`]?.pieces.find((p) => p.id === id);

// In every forum row: the top and bottom of each listed piece, in page pixels (-1: not shown).
async function rows(b: Builder, ids: string[]): Promise<Record<string, [number, number]>[]> {
  const { frame } = await b.frame();
  return frame.evaluate((ids) => {
    return [...document.querySelectorAll("[data-mw-card]")].filter((c) => c.querySelector('[data-mw-piece^="index/c1/"]')).map((card) =>
      Object.fromEntries(
        ids.map((id) => {
          const r = card.querySelector(`[data-mw-piece="index/c1/${id}"]`)?.getBoundingClientRect();
          return [id, r && r.height > 0 ? [Math.round(r.top), Math.round(r.bottom)] : [-1, -1]];
        }),
      ),
    );
  }, ids) as Promise<Record<string, [number, number]>[]>;
}

const seed = (part: string): Spec => {
  const s = structuredClone(BASE.spec);
  s.parts.index = { part, modifiers: {} } as Spec["parts"]["index"];
  return s;
};

export const FORUMS: Scenario[] = [
  {
    id: "I1",
    name: "Forum row card: the forum stats move down in their column, in every forum row",
    seed: seed("index.rows"),
    async run(b) {
      const st = await b.rectOf(AT("forumstats"));
      await b.dragPiece(AT("forumstats"), () => ({ x: st.x + st.w / 2, y: st.y + st.h / 2 + 48 }), AT("forumstats"));
      const s = await b.spec();
      const p = pieceIn(s, "forumstats");
      const title = pieceIn(s, "forumtitle");
      if (!p || !title) throw new Error("the forum row has no card");
      if (p.frame.y < title.frame.y + 4) throw new Error(`the stats did not move down: ${JSON.stringify(p.frame)} title ${JSON.stringify(title.frame)}`);
      const all = (await rows(b, ["forumtitle", "forumstats"])).filter((r) => r.forumstats![0] >= 0);
      if (all.length < 2) throw new Error(`expected several forum rows, found ${all.length}`);
      // Under the title in every row. How far under depends on each forum's description, whose
      // last row grows (plan item 5).
      for (const r of all) if (r.forumstats![0] < r.forumtitle![1]) throw new Error(`a forum row did not follow: ${JSON.stringify(all)}`);
      await b.undoAll(1);
    },
  },
  {
    id: "I2",
    name: "Forum row card: a long description pushes down only what sits under it",
    seed: seed("index.foundation"),
    async run(b) {
      const st = await b.rectOf(AT("forumstats"));
      await b.dragPiece(AT("forumstats"), () => ({ x: st.x + st.w / 2, y: st.y + st.h / 2 + 10 }), AT("forumstats"));
      const s = await b.spec();
      if (!pieceIn(s, "description")) throw new Error("the forum row has no card");
      const all = await rows(b, ["forumtitle", "description", "subforums"]);
      const shown = all.filter((r) => r.description![0] >= 0 && r.subforums![0] >= 0);
      if (!shown.length) throw new Error(`no forum row shows its description and subforums: ${JSON.stringify(all)}`);
      for (const r of shown) {
        if (r.subforums![0] < r.description![1] - 1) throw new Error(`the subforums overlap the description: ${JSON.stringify(r)}`);
        if (r.forumtitle![1] > r.description![0] + 1) throw new Error(`the title overlaps the description: ${JSON.stringify(r)}`);
      }
      await b.undoAll(1);
    },
  },
  {
    id: "I3",
    name: "Forum row card: Last post splits into its parts on the card",
    seed: seed("index.rows"),
    async run(b) {
      await b.pick(AT("lastpost"));
      await b.page.click('.tune-inspect-place button:has-text("Split into pieces")');
      await b.settle();
      const s = await b.spec();
      if (pieceIn(s, "lastpost")) throw new Error("Last post is still one piece");
      const parts = s.layout!.canvases![`${s.parts.index!.part}/c1`]!.pieces.map((p) => p.id).filter((id) => id.startsWith("last"));
      if (parts.length < 2) throw new Error(`Last post split into ${JSON.stringify(parts)}`);
      await b.undoAll(1);
    },
  },
];
