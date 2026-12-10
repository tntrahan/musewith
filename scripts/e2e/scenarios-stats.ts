// Acceptance scenarios B1 and B2: the board stats as a card canvas (canvas zones plan, L7,
// docs/editor-plan-canvas-zones.md). One zone, boardStats/c1, on the index page.

import { BASE, type Builder, type Scenario, type Spec } from "./harness";

const AT = (id: string) => `boardStats/c1/${id}`;
const pieceIn = (s: Spec, id: string) => s.layout?.canvases?.[`${s.parts.boardStats!.part}/c1`]?.pieces.find((p) => p.id === id);

const seed = (part: string): Spec => {
  const s = structuredClone(BASE.spec);
  s.parts.boardStats = { part, modifiers: {} } as Spec["parts"]["boardStats"];
  return s;
};

async function tops(b: Builder, ids: string[]): Promise<Record<string, [number, number]>> {
  const { frame } = await b.frame();
  return frame.evaluate((ids) => Object.fromEntries(ids.map((id) => {
    const r = document.querySelector(`[data-mw-piece="boardStats/c1/${id}"]`)?.getBoundingClientRect();
    return [id, r && r.height > 0 ? [Math.round(r.top), Math.round(r.bottom)] : [-1, -1]];
  })), ids) as Promise<Record<string, [number, number]>>;
}

export const STATS: Scenario[] = [
  {
    id: "B1",
    name: "Board stats card: the newest member moves under the links and the counts stay",
    seed: seed("boardStats.strip"),
    async run(b) {
      const n = await b.rectOf(AT("newest"));
      const l = await b.rectOf(AT("listlinks"));
      await b.dragPiece(AT("newest"), () => ({ x: n.x + n.w / 2, y: l.y + l.h + n.h / 2 + 12 }), AT("newest"));
      const s = await b.spec();
      const p = pieceIn(s, "newest");
      const links = pieceIn(s, "listlinks");
      if (!p || !links) throw new Error("the board stats have no card");
      if (p.frame.y < links.frame.y + links.frame.h) throw new Error(`the newest member is not under the links: ${JSON.stringify(p.frame)}`);
      for (const id of ["totalposts", "totaltopics", "totalmembers", "onlinecount"]) if (!pieceIn(s, id)) throw new Error(`the card lost ${id}`);
      await b.undoAll(1);
    },
  },
  {
    id: "B2",
    name: "Board stats card: the list of who is online pushes down what sits under it",
    seed: seed("boardStats.medallions"),
    async run(b) {
      const t = await b.rectOf(AT("statstitle"));
      await b.dragPiece(AT("statstitle"), () => ({ x: t.x + t.w / 2 + 16, y: t.y + t.h / 2 }), AT("statstitle"));
      if (!pieceIn(await b.spec(), "onlinelist")) throw new Error("the board stats have no card");
      const r = await tops(b, ["onlinelist", "newest", "listlinks"]);
      if (r.onlinelist![0] < 0) throw new Error(`who is online is not shown: ${JSON.stringify(r)}`);
      if (r.newest![0] >= 0 && r.newest![0] < r.onlinelist![1] - 1) throw new Error(`the newest member overlaps the online list: ${JSON.stringify(r)}`);
      if (r.listlinks![0] < r.onlinelist![1] - 1) throw new Error(`the links overlap the online list: ${JSON.stringify(r)}`);
      await b.undoAll(1);
    },
  },
];
