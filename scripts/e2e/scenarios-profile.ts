// Acceptance scenarios R1 to R8: the profile as a card canvas with zones (canvas zones plan, L3,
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
  {
    id: "R5",
    name: "Cover profile: the name card moves and carries the name, group and fields with it",
    seed: seed("profile.cover"),
    async run(b) {
      await profile(b);
      const p = await b.rectOf(AT("top", "id"));
      await b.dragPiece(AT("top", "id"), () => ({ x: p.x + p.w / 2 + 60, y: p.y + p.h / 2 }), "canvas:profile/top");
      const s = await b.spec();
      const panel = pieceIn(s, "top", "id");
      if (!panel) throw new Error("the name card left the header");
      for (const id of ["name", "group", "fields"]) {
        const q = pieceIn(s, "top", id);
        if (!q) throw new Error(`the header lost its ${id}`);
        const inside = q.frame.x >= panel.frame.x && q.frame.x + q.frame.w <= panel.frame.x + panel.frame.w && q.frame.y >= panel.frame.y && q.frame.y + q.frame.h <= panel.frame.y + panel.frame.h;
        if (!inside) throw new Error(`${id} did not ride on the name card: ${JSON.stringify({ panel: panel.frame, [id]: q.frame })}`);
      }
      if (panel.frame.x <= 1) throw new Error(`the name card did not move: ${JSON.stringify(panel.frame)}`);
      await b.undoAll(1);
    },
  },
  {
    id: "R6",
    name: "Dossier profile: the message button moves in the side card and the side card stays full height",
    seed: seed("profile.dossier"),
    async run(b) {
      await profile(b);
      const m = await b.rectOf(AT("c1", "pm"));
      await b.dragPiece(AT("c1", "pm"), (col) => ({ x: col.x + m.w / 2 + 2, y: m.y + m.h / 2 }), "canvas:profile/c1");
      const s = await b.spec();
      const pm = pieceIn(s, "c1", "pm");
      if (!pm || pm.frame.x > 2) throw new Error(`the message button did not move left: ${JSON.stringify(pm?.frame)}`);
      const { frame } = await b.frame();
      const h = await frame.evaluate(() => {
        const [side, file] = ["c1", "c2"].map((z) => { const c = document.querySelector(`[data-mw-canvas$="/${z}"]`)!; return (c.closest("[data-mw-zone-box]") ?? c).getBoundingClientRect(); }) as [DOMRect, DOMRect];
        return { side: Math.round(side.height), file: Math.round(file.height) };
      });
      if (Math.abs(h.side - h.file) > 4) throw new Error(`the side card is not full height: ${JSON.stringify(h)}`);
      await b.undoAll(1);
    },
  },
  {
    id: "R7",
    name: "Foundation profile: the history moves up under the fields and keeps its width",
    seed: seed("profile.foundation"),
    async run(b) {
      await profile(b);
      const w = await b.rectOf(AT("c1", "history"));
      const a = await b.rectOf(AT("c1", "about"));
      await b.dragPiece(AT("c1", "history"), () => ({ x: w.x + w.w / 2, y: a.y - 4 }), "canvas:profile/c1");
      const s = await b.spec();
      const p = pieceIn(s, "c1", "history");
      if (!p) throw new Error("the history left the card");
      if (p.frame.y >= 50) throw new Error(`the history did not move up: ${JSON.stringify(p.frame)}`);
      expectEqual("history width", p.frame.w, 48);
      await b.undoAll(1);
    },
  },
  {
    id: "R8",
    name: "Tabbed profile: the group tag moves in the header, the tabs and their pieces stay as they were",
    seed: seed("profile.tabbed"),
    async run(b) {
      await profile(b);
      const g = await b.rectOf(AT("top", "group"));
      await b.dragPiece(AT("top", "group"), (bar) => ({ x: bar.x + bar.w - 20 - g.w / 2, y: g.y + g.h / 2 }), "canvas:profile/top");
      const s = await b.spec();
      if (!pieceIn(s, "top", "group")) throw new Error("the group tag left the header");
      if (Object.keys(s.layout?.canvases ?? {}).some((k) => k.startsWith("profile.tabbed/") && k !== "profile.tabbed/top")) throw new Error("the tab panels became zones");
      const { frame } = await b.frame();
      const tabs = await frame.evaluate(() => {
        const about = document.querySelector('[data-mw-piece="profile/character/about"]');
        const list = document.querySelector('[role="tablist"]');
        const panels = [...document.querySelectorAll('[role="tabpanel"]')] as HTMLElement[];
        return { about: !!about, shown: panels.length >= 2 && !panels[0]!.hidden && panels.slice(1).every((x) => x.hidden), after: !!list && !!document.querySelector('[data-mw-canvas$="/top"]') && (document.querySelector('[data-mw-canvas$="/top"]')!.compareDocumentPosition(list) & 4) === 4 };
      });
      if (!tabs.about) throw new Error("the about text is no longer a piece in the character tab");
      if (!tabs.shown) throw new Error("the tab panels lost their shown and hidden states");
      if (!tabs.after) throw new Error("the tabs are not under the header");
      await b.undoAll(1);
    },
  },
];
