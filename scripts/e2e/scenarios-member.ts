// Acceptance scenarios M1 to M3: the member list row as a card canvas (canvas zones plan, L6,
// docs/editor-plan-canvas-zones.md). Each member is one card. Foundation's has a header (the top
// bar) and a body column; Portraits and Playbill have one zone. Pieces are memberList/<zone>/<id>.

import { expectEqual, BASE, type Builder, type Scenario, type Spec } from "./harness";

const AT = (zone: string, id: string) => `memberList/${zone}/${id}`;
const zoneOf = (s: Spec, zone: string) => s.layout?.canvases?.[`${s.parts.memberList!.part}/${zone}`];
const pieceIn = (s: Spec, zone: string, id: string) => zoneOf(s, zone)?.pieces.find((p) => p.id === id);

async function members(b: Builder): Promise<void> {
  await b.page.click(`.pv-framebar button[data-page="members"], .pv-tools button[data-page="members"]`);
  await b.settle();
}

const seed = (part: string): Spec => {
  const s = structuredClone(BASE.spec);
  s.parts.memberList = { part, modifiers: {} } as Spec["parts"]["memberList"];
  return s;
};

export const MEMBERS: Scenario[] = [
  {
    id: "M1",
    name: "Member card: the group tag moves across the header and the header keeps its other pieces",
    seed: seed("memberList.foundation"),
    async run(b) {
      await members(b);
      const g = await b.rectOf(AT("top", "group"));
      await b.dragPiece(AT("top", "group"), () => ({ x: g.x + g.w / 2 + 60, y: g.y + g.h / 2 }), "canvas:memberList/top");
      const s = await b.spec();
      const p = pieceIn(s, "top", "group");
      if (!p) throw new Error("the group tag left the header");
      if (p.frame.x <= 2) throw new Error(`the group tag did not move right: ${JSON.stringify(p.frame)}`);
      for (const id of ["portrait", "name"]) if (!pieceIn(s, "top", id)) throw new Error(`the header lost its ${id}`);
      await b.undoAll(1);
    },
  },
  {
    id: "M2",
    name: "Portraits: the name moves under the stats, in every member's card",
    seed: seed("memberList.portraits"),
    async run(b) {
      await members(b);
      const st = await b.rectOf(AT("c1", "stats"));
      const n = await b.rectOf(AT("c1", "name"));
      await b.dragPiece(AT("c1", "name"), () => ({ x: n.x + n.w / 2, y: st.y + st.h + n.h / 2 + 12 }), AT("c1", "name"));
      const s = await b.spec();
      const name = pieceIn(s, "c1", "name");
      const stats = pieceIn(s, "c1", "stats");
      if (!name || !stats) throw new Error("the member row has no card");
      if (name.frame.y < stats.frame.y + stats.frame.h) throw new Error(`the name is not under the stats: ${JSON.stringify(name.frame)} stats ${JSON.stringify(stats.frame)}`);
      const { frame } = await b.frame();
      const cards = (await frame.evaluate(`[...document.querySelectorAll("[data-mw-card]")].map((c) => ["name", "stats"].map((id) => {
        const el = c.querySelector('[data-mw-piece="memberList/c1/' + id + '"]');
        return el ? el.getBoundingClientRect().top : -1;
      }))`)) as number[][];
      if (cards.length < 2) throw new Error(`expected several member cards, found ${cards.length}`);
      for (const [nm, sts] of cards) if (!(nm! > sts!)) throw new Error(`a card did not follow: ${JSON.stringify(cards)}`);
      await b.undoAll(1);
    },
  },
  {
    id: "M3",
    name: "Member card: the profile fields never go in the header",
    seed: seed("memberList.foundation"),
    async run(b) {
      await members(b);
      await b.dragPiece(AT("c1", "fields"), (bar) => ({ x: bar.x + 40, y: bar.y + 20 }), "canvas:memberList/top").catch(() => undefined);
      const s = await b.spec();
      expectEqual("fields in the header", !!pieceIn(s, "top", "fields"), false);
    },
  },
];
