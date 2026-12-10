// The canvas rules (src/spec/canvas.ts, docs/editor-plan-canvas.md).

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderJcinkSkin } from "../render/jcink";
import { canvasRows, carried, cleanFrame, layerOf, phoneOrder, printOrder, pushDown, type Canvas, type CanvasPiece } from "../spec/canvas";
import { themeSpecSchema } from "../spec/schema";
import { migrate } from "../spec/migrate";
import { loadLibraryIndex } from "../editor/library-index-node";
import { NAV_CANVAS_PARTS } from "../spec/sections";
import { sampleSpec as makeSample } from "./fixtures";

const sampleSpec = makeSample();

const p = (id: string, x: number, y: number, w: number, h: number, extra: Partial<CanvasPiece> = {}): CanvasPiece => ({ id, entry: id, frame: { x, y, w, h }, ...extra });

describe("cleanFrame", () => {
  it("keeps a frame whole and on the canvas", () => {
    expect(cleanFrame({ x: 45.4, y: -3, w: 10, h: 0 })).toEqual({ x: 38, y: 0, w: 10, h: 1 });
    expect(cleanFrame({ x: -5, y: 2, w: 60, h: 4 })).toEqual({ x: 0, y: 2, w: 48, h: 4 });
  });
});

describe("panels", () => {
  const c: Canvas = { pieces: [p("plate", 10, 10, 20, 20), p("boardname", 12, 12, 10, 4), p("tagline", 12, 28, 10, 4), p("search", 40, 0, 6, 4)] };
  it("carry only what lies wholly inside", () => {
    expect(carried(c, "plate")).toEqual(["boardname"]);
    expect(carried(c, "boardname")).toEqual([]);
  });
  it("draw under everything and print first on the same layer", () => {
    expect(layerOf(c.pieces[0]!)).toBe(-1);
    expect(layerOf(c.pieces[1]!)).toBe(0);
    const same = [p("boardname", 0, 0, 1, 1, { layer: -1 }), p("plate", 0, 0, 4, 4)];
    expect(printOrder(same).map((x) => x.id)).toEqual(["plate", "boardname"]);
  });
});

describe("pushDown", () => {
  it("moves pieces under a growing piece by its growth, cascading, and leaves the rest", () => {
    const was = { x: 9, y: 4, w: 10, h: 3 };
    const pieces = [p("image", 2, 4, 6, 20), p("tagline", 9, 4, 10, 7), p("search", 9, 12, 10, 5), p("under", 12, 20, 4, 2), p("toggle", 42, 4, 3, 4)];
    const out = pushDown(pieces, "tagline", was);
    const at = (id: string) => out.find((x) => x.id === id)!.frame;
    expect(at("search").y).toBe(16);
    expect(at("under").y).toBe(24);
    expect(at("image")).toEqual({ x: 2, y: 4, w: 6, h: 20 });
    expect(at("toggle")).toEqual({ x: 42, y: 4, w: 3, h: 4 });
    // The input is untouched.
    expect(pieces[2]!.frame.y).toBe(12);
  });
  it("never pulls anything up when a piece shrinks", () => {
    const pieces = [p("tagline", 0, 0, 10, 2), p("search", 0, 6, 10, 2)];
    expect(pushDown(pieces, "tagline", { x: 0, y: 0, w: 10, h: 5 })).toBe(pieces);
  });
  it("takes a pushed panel's pieces along", () => {
    const pieces = [p("tagline", 0, 0, 4, 6), p("plate", 2, 4, 20, 10), p("boardname", 10, 6, 6, 3)];
    const out = pushDown(pieces, "tagline", { x: 0, y: 0, w: 4, h: 2 });
    expect(out.find((x) => x.id === "plate")!.frame.y).toBe(8);
    expect(out.find((x) => x.id === "boardname")!.frame.y).toBe(10);
  });
});

describe("phoneOrder", () => {
  it("puts a panel, then what it carries, then the rest by top then left", () => {
    const c: Canvas = { pieces: [p("search", 40, 0, 6, 4), p("plate", 10, 10, 20, 20), p("tagline", 12, 20, 10, 3), p("boardname", 12, 12, 10, 4), p("image", 0, 30, 8, 8), p("gone", 0, 0, 2, 2, { hidden: true })] };
    expect(phoneOrder(c)).toEqual(["search", "plate", "boardname", "tagline", "image"]);
  });
  it("gives a piece inside two panels to the smaller", () => {
    const c: Canvas = { pieces: [p("plate", 0, 0, 40, 40), p("namepanel", 5, 5, 10, 10), p("boardname", 6, 6, 2, 2)] };
    expect(phoneOrder(c)).toEqual(["plate", "namepanel", "boardname"]);
  });
});

describe("canvasRows", () => {
  it("is the lowest bottom or the buyer's height", () => {
    expect(canvasRows({ pieces: [p("a", 0, 2, 1, 5), p("b", 0, 30, 1, 5, { hidden: true })] })).toBe(7);
    expect(canvasRows({ pieces: [p("a", 0, 2, 1, 5)], height: 20 })).toBe(20);
  });
});

describe("spec version 5", () => {
  const lib = loadLibraryIndex();
  it("migrates a version 4 skin by its number only", () => {
    const v4 = { ...structuredClone(sampleSpec), specVersion: 4 };
    const { spec, notes } = migrate(v4, lib);
    expect(spec.specVersion).toBe(5);
    expect(notes).toEqual([]);
    expect({ ...spec, specVersion: 4 }).toEqual(v4);
  });
  it("keeps a canvas through migrate and the schema", () => {
    const s = structuredClone(sampleSpec) as Record<string, unknown> & typeof sampleSpec;
    const part = s.parts.header.part;
    s.layout = { boxes: {}, canvases: { [`${part}/main`]: { pieces: [{ id: "boardname", entry: "boardname", frame: { x: 0, y: 0, w: 20, h: 6 } }] } } };
    const { spec } = migrate(s, lib);
    expect(themeSpecSchema.parse(spec).layout?.canvases?.[`${part}/main`]?.pieces[0]?.frame).toEqual({ x: 0, y: 0, w: 20, h: 6 });
  });
  it("drops a canvas when its part is no longer picked", () => {
    const s = structuredClone(sampleSpec) as Record<string, unknown> & typeof sampleSpec;
    s.layout = { boxes: {}, canvases: { "header.gone/main": { pieces: [] } } };
    expect(migrate(s, lib).spec.layout).toBeUndefined();
  });
  it("refuses a frame off the canvas and two pieces with one id", () => {
    const bad = (pieces: unknown[]) => themeSpecSchema.safeParse({ ...sampleSpec, layout: { boxes: {}, canvases: { "header.arch/main": { pieces } } } }).success;
    expect(bad([{ id: "a", entry: "a", frame: { x: 40, y: 0, w: 10, h: 1 } }])).toBe(false);
    expect(bad([{ id: "a", entry: "a", frame: { x: 0, y: 0, w: 1, h: 1 } }, { id: "a", entry: "a", frame: { x: 2, y: 0, w: 1, h: 1 } }])).toBe(false);
    expect(bad([{ id: "a", entry: "a", frame: { x: 0, y: 0, w: 1, h: 1 } }])).toBe(true);
  });
});

describe("phone rows", () => {
  it("give each piece a row, and a panel the rows of what it carries", async () => {
    const { phoneRows } = await import("../render/canvas");
    const c: Canvas = { pieces: [p("image", 0, 0, 8, 8), p("plate", 10, 10, 20, 20), p("boardname", 12, 12, 10, 4), p("tagline", 12, 20, 10, 3), p("search", 40, 40, 6, 4)] };
    expect(Object.fromEntries(phoneRows(c))).toEqual({
      image: { row: 1, span: 1 },
      plate: { row: 2, span: 2 },
      boardname: { row: 2, span: 1 },
      tagline: { row: 3, span: 1 },
      search: { row: 4, span: 1 },
    });
  });
});

describe("library/canvases.json", () => {
  const lib = loadLibraryIndex();
  const canvases = JSON.parse(readFileSync("library/canvases.json", "utf8")) as Record<string, Canvas>;
  it("has a canvas for every header part with slots, holding its default pieces", () => {
    for (const [id, part] of Object.entries(lib.parts)) {
      if (!id.startsWith("header.") || !Object.values(part.slots).some((d) => d.default.length)) continue;
      const c = canvases[`${id}/main`];
      expect(c, id).toBeDefined();
      const ids = new Set(c!.pieces.map((x) => x.id));
      for (const def of Object.values(part.slots)) for (const kind of def.default) expect(ids.has(kind), `${id} ${kind}`).toBe(true);
    }
  });
  it("renders every canvas from its starting frames with no hard issue", () => {
    const base = JSON.parse(readFileSync("library/specs/foundation.json", "utf8")) as ReturnType<typeof makeSample>;
    for (const [key, c] of Object.entries(canvases)) {
      if (!key.endsWith("/main")) continue;
      const part = key.slice(0, -"/main".length);
      const section = part.split(".")[0]!;
      const spec = { ...structuredClone(base), parts: { ...base.parts, [section]: { part, modifiers: {} } }, layout: { boxes: {}, canvases: { [key]: c } } };
      const out = renderJcinkSkin(themeSpecSchema.parse(spec));
      expect(out.issues.filter((i) => i.severity === "hard"), key).toEqual([]);
      expect(out.skin.wrapper, key).toContain('class="mw-canvas"');
    }
    // A card's zones render together (L2).
    const cards = new Set(Object.keys(canvases).filter((k) => !k.endsWith("/main")).map((k) => k.slice(0, k.lastIndexOf("/"))));
    for (const part of cards) {
      const section = part.split(".")[0]!;
      const zones = Object.fromEntries(Object.entries(canvases).filter(([k]) => k.startsWith(`${part}/`)));
      const spec = { ...structuredClone(base), parts: { ...base.parts, [section]: { part, modifiers: {} } }, layout: { boxes: {}, canvases: zones } };
      const out = renderJcinkSkin(themeSpecSchema.parse(spec));
      expect(out.issues.filter((i) => i.severity === "hard"), part).toEqual([]);
      expect(Object.values(out.skin.templates).join(""), part).toContain("data-mw-card");
    }
  });
});

// The navigation bar as a canvas (canvas zones plan, L1).
describe("navigation canvas", () => {
  const lib = loadLibraryIndex();
  const base = JSON.parse(readFileSync("library/specs/foundation.json", "utf8")) as ReturnType<typeof makeSample>;
  const canvases = JSON.parse(readFileSync("library/canvases.json", "utf8")) as Record<string, Canvas>;
  const key = "navigation.foundation/main";
  const paid = (c: Canvas) => renderJcinkSkin(themeSpecSchema.parse({ ...structuredClone(base), layout: { boxes: {}, canvases: { [key]: c } } }));

  it("starts with member and guest pieces marked by their slot", () => {
    const c = canvases[key]!;
    expect(c.pieces.find((x) => x.id === "login")?.who).toBe("guest");
    expect(c.pieces.find((x) => x.id === "logout")?.who).toBe("member");
    expect(c.pieces.find((x) => x.id === "boardname")?.who).toBeUndefined();
  });

  it("puts Jcink's viewer class on a wrapper, never on the piece, and keeps the breadcrumb under the bar", () => {
    const w = paid(canvases[key]!).skin.wrapper;
    const bar = w.slice(w.indexOf('id="foundation-userbar"'), w.indexOf('id="sticky-menu-toggle"'));
    expect(bar).toMatch(/<div class="mw-cv-who g-<!-- \|g_id\| -->" data-mw-cp[^>]*style="display: none; grid-area/);
    expect(bar).toMatch(/<div class="mw-cv-who m-<!-- \|g_id\| -->" data-mw-cp/);
    // No carried copy of the member box: the who wrapper does its job.
    expect(bar).not.toMatch(/class="m-<!-- \|g_id\| -->" style="display:contents"/);
    expect(bar.indexOf("<% NAVIGATION %>")).toBeGreaterThan(bar.lastIndexOf("data-mw-cp"));
    expect(bar).toContain('data-mw-g="<!-- |g_id| -->"');
  });

  it("gives guests their own height", () => {
    const c = structuredClone(canvases[key]!);
    c.pieces.find((x) => x.id === "settings")!.frame.y = 30;
    expect(canvasRows(c, "member")).toBeGreaterThan(canvasRows(c, "guest"));
    const w = paid(c).skin.wrapper;
    expect(w).toContain(`--mw-rows: ${canvasRows(c, "member")}; --mw-rows-g: ${canvasRows(c, "guest")}`);
  });

  it("fills the phone menu from the canvas: a removed link leaves it, members' and guests' links keep their box", () => {
    const c = structuredClone(canvases[key]!);
    c.pieces.find((x) => x.id === "active")!.hidden = true;
    const w = paid(c).skin.wrapper;
    const menu = w.slice(w.indexOf("data-mw-phonemenu"), w.indexOf('id="sticky-sidebar-overlay"'));
    expect(menu).not.toContain("CODE=getactive");
    expect(menu).toContain("CODE=getnew");
    expect(menu).toMatch(/<div class="g-<!-- \|g_id\| -->" style="display: none;"><a[^>]*act=Login&(?:amp;)?CODE=00/);
    // The welcome and search boxes stay as written.
    expect(menu).toContain("mw-menu-search");
  });

  it("every slot inside a member or guest box says so in part.json", () => {
    for (const [id, part] of Object.entries(lib.parts)) {
      if (part.section !== "navigation") continue;
      const html = readFileSync(`library/parts/navigation/${id.slice("navigation.".length)}/wrapper.html`, "utf8");
      for (const [name, def] of Object.entries(part.slots)) {
        if (!NAV_CANVAS_PARTS.includes(id)) continue;
        // Each place the slot prints: the nearest open m- or g- box before it that is not closed
        // before it. A slot printed in both boxes (the Jcink bar's links) shows to everyone.
        const wants = new Set<string | undefined>();
        for (let at = html.indexOf(`{{slot:${name}}}`); at >= 0; at = html.indexOf(`{{slot:${name}}}`, at + 1)) {
          const before = html.slice(0, at);
          // Any element may be the box (the sidebar's Account nav), so open and close tags count by its tag.
          const opens = [...before.matchAll(/<(\w+) class="([^"]*\b[mg]-<!-- \|g_id\| -->[^"]*)"/g)];
          const last = opens.at(-1);
          const tag = last?.[1];
          const open = last && before.slice(last.index!).split(`<${tag}`).length - 1 > before.slice(last.index!).split(`</${tag}>`).length - 1;
          wants.add(open ? (/\bm-</.test(last![2]!) ? "member" : "guest") : undefined);
        }
        if (!wants.size) continue;
        const want = wants.size === 1 ? [...wants][0] : undefined;
        expect(def.who, `${id} ${name}`).toBe(want);
      }
    }
  });
});

describe("pull up (Tracey's video, 2026-12-09)", () => {
  it("a piece taken off lets the pieces under it rise into the gap, never onto another", async () => {
    const { pullUp } = await import("../spec/canvas");
    const gone = { id: "image", entry: "image", frame: { x: 0, y: 0, w: 12, h: 20 } } as const;
    const name = { id: "boardname", entry: "boardname", frame: { x: 0, y: 20, w: 10, h: 5 } } as const;
    const search = { id: "search", entry: "search", frame: { x: 35, y: 21, w: 11, h: 4 } } as const;
    const block = { id: "tagline", entry: "tagline", frame: { x: 8, y: 5, w: 6, h: 3 } } as const;
    const out = pullUp([name, search, block].map((p) => structuredClone(p)) as never, gone as never);
    const y = (id: string) => out.find((p) => p.id === id)!.frame.y;
    expect(y("search")).toBe(21); // shares no column with the gone piece
    expect(y("boardname")).toBe(8); // stops under the tagline it would land on
  });
});
