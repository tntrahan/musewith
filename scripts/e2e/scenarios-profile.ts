// Acceptance scenarios R1 to R4: the profile as a card canvas with zones (canvas zones plan, L3,
// docs/editor-plan-canvas-zones.md). The profile header is the top bar, the body's columns are
// zones. Profile pieces are profile/<zone>/<id>, each zone a canvas:profile/<zone>.

import { expectEqual, BASE, type Builder, type Scenario, type Spec } from "./harness";

const AT = (zone: string, id: string) => `profile/${zone}/${id}`;
const zoneOf = (s: Spec, zone: string) => s.layout?.canvases?.[`${s.parts.profile!.part}/${zone}`];
const pieceIn = (s: Spec, zone: string, id: string) => zoneOf(s, zone)?.pieces.find((p) => p.id === id);

async function profile(b: Builder): Promise<void> {
  await b.page.click(`.pv-framebar button[data-page="profile"], .pv-tools button[data-page="profile"]`);
  await b.settle();
}

async function width(b: Builder, w: "phone" | "desktop"): Promise<void> {
  await b.page.locator(`[data-width="${w}"]`).first().evaluate((x) => (x as HTMLElement).click());
  await b.settle();
}

const seed = (part: string): Spec => {
  const s = structuredClone(BASE.spec);
  s.parts.profile = { part, modifiers: {} } as Spec["parts"]["profile"];
  return s;
};

export const PROFILES: Scenario[] = [
  {
    id: "R1",
    name: "Profile card: the group tag moves across the header and the header keeps its other pieces",
    seed: seed("profile.single"),
    async run(b) {
      await profile(b);
      const g = await b.rectOf(AT("top", "group"));
      await b.dragPiece(AT("top", "group"), (bar) => ({ x: bar.x + bar.w - 20 - g.w / 2, y: g.y + g.h / 2 }), "canvas:profile/top");
      const s = await b.spec();
      const p = pieceIn(s, "top", "group");
      if (!p) throw new Error("the group tag left the header");
      if (p.frame.x < 30) throw new Error(`the group tag did not move right: ${JSON.stringify(p.frame)}`);
      for (const id of ["portrait", "name", "status"]) if (!pieceIn(s, "top", id)) throw new Error(`the header lost its ${id}`);
      await b.undoAll(1);
    },
  },
  {
    id: "R2",
    name: "Split profile: the about text moves from the character's column to the writer's",
    seed: seed("profile.split"),
    async run(b) {
      await profile(b);
      const a = await b.rectOf(AT("c1", "about"));
      await b.dragPiece(AT("c1", "about"), (col) => ({ x: col.x + a.w / 2 + 4, y: col.y + col.h - 10 }), "canvas:profile/c2");
      const s = await b.spec();
      if (!pieceIn(s, "c2", "about")) throw new Error("the about text is not in the writer's column");
      if (pieceIn(s, "c1", "about")) throw new Error("the about text is still in the character's column");
      await b.undoAll(1);
    },
  },
  {
    id: "R3",
    name: "Profile card: the about text never goes in the header",
    seed: seed("profile.single"),
    async run(b) {
      await profile(b);
      await b.dragPiece(AT("c1", "about"), (bar) => ({ x: bar.x + bar.w - 120, y: bar.y + 20 }), "canvas:profile/top").catch(() => undefined);
      const s = await b.spec();
      expectEqual("about text in the header", !!pieceIn(s, "top", "about"), false);
    },
  },
  {
    id: "R4",
    name: "Split profile: on a phone the two columns stack full width",
    seed: seed("profile.split"),
    async run(b) {
      await profile(b);
      const g = await b.rectOf(AT("top", "group"));
      await b.dragPiece(AT("top", "group"), () => ({ x: g.x + g.w / 2 + 24, y: g.y + g.h / 2 }), "canvas:profile/top");
      await width(b, "phone");
      const { frame } = await b.frame();
      const cols = await frame.evaluate(() => {
        const card = document.querySelector("[data-mw-card]")!;
        const body = [...card.querySelectorAll('[data-mw-canvas$="/c1"], [data-mw-canvas$="/c2"]')].map((z) => z.closest("[data-mw-zone-box]") ?? z);
        return body.map((c) => { const r = c.getBoundingClientRect(); return { top: Math.round(r.top), w: Math.round(r.width) }; });
      });
      if (cols.length < 2) throw new Error(`expected two columns, found ${cols.length}`);
      if (!(cols[1]!.top > cols[0]!.top)) throw new Error(`the columns do not stack: ${JSON.stringify(cols)}`);
      if (Math.abs(cols[0]!.w - cols[1]!.w) > 2) throw new Error(`the columns are not full width: ${JSON.stringify(cols)}`);
      await width(b, "desktop");
      await b.undoAll(1);
    },
  },
];
