// Every saved spec upgrades once, at the door, to version 4 (editor rebuild M1, free placement F2 and F7).
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { MIGRATE_NOTES, MigrateError, migrate } from "../spec/migrate";
import { checkLayout, storedSlots, type LayoutSpec, type SlotArrangement } from "../spec/arrangement";
import { themeSpecSchema } from "../spec/schema";
import type { LayoutSection } from "../spec/sections";

const lib = loadLibraryIndex();
const DIR = "src/test/fixtures/v1";
const read = (f: string) => JSON.parse(fs.readFileSync(`${DIR}/${f}`, "utf8"));
const up = (raw: unknown) => migrate(raw, lib);
const V2 = "src/test/fixtures/v2";
const readV2 = (f: string) => JSON.parse(fs.readFileSync(`${V2}/${f}`, "utf8"));
const lay = (s: Record<string, unknown>) => s as unknown as LayoutSpec;
// The boxes one section's part holds, by slot name.
const slots = (s: Record<string, unknown>, section: LayoutSection) => storedSlots(lay(s), section);
const box = (s: Record<string, unknown>, key: string): SlotArrangement => lay(s).layout!.boxes[key]!;
const setBoxes = (s: Record<string, unknown>, boxes: Record<string, SlotArrangement>) => {
  s.layout = { boxes };
};
const link = (label: string, href: string) => ({ kind: "link", label, href });

describe("every version 1 fixture upgrades", () => {
  for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith(".json")).sort()) {
    it(f, () => {
      const { spec } = up(read(f));
      const parsed = themeSpecSchema.safeParse(spec);
      expect(parsed.success, parsed.success ? "" : JSON.stringify(parsed.error.issues.slice(0, 3))).toBe(true);
      expect(checkLayout(lay(spec), lib)).toEqual([]);
      expect(spec.specVersion).toBe(4);
      expect(spec).not.toHaveProperty("moves");
      expect(spec.tokens).not.toHaveProperty("positions");
      // Upgrading twice gives the same result as once.
      const again = up(spec);
      expect(again.spec).toEqual(spec);
      expect(again.notes).toEqual([]);
    });
  }

  it("never changes its input", () => {
    const raw = read("hand-rows.json");
    const before = JSON.stringify(raw);
    up(raw);
    expect(JSON.stringify(raw)).toBe(before);
  });

  it("leaves a spec with no layout alone apart from the version", () => {
    const raw = read("foundation.json");
    const { spec, notes } = up(raw);
    expect(notes).toEqual([]);
    expect({ ...spec, specVersion: 1, libraryVersion: undefined }).toEqual({ ...raw, libraryVersion: undefined });
  });
});

describe("the six hand-made fixtures", () => {
  it("rows of two and three pieces become grid rows, single rows stay a flow", () => {
    const { spec, notes } = up(read("hand-rows.json"));
    expect(slots(spec, "header")).toEqual({
      branding: {
        pieces: [
          { id: "boardname", entry: "boardname", cell: { c: 1, w: 6, r: 1, h: 1, x: "start" } },
          { id: "tagline", entry: "tagline", cell: { c: 7, w: 6, r: 1, h: 1, x: "end" } },
          { id: "search", entry: "search", cell: { c: 1, w: 12, r: 2, h: 1 } },
        ],
        grid: { cols: 12, gapX: 8, gapY: 6, rowMin: 0 },
      },
    });
    expect(slots(spec, "navigation").menu!.pieces.map((x) => [x.id, x.cell])).toEqual([
      ["home", { c: 1, w: 6, r: 1, h: 1 }],
      ["members", { c: 7, w: 6, r: 1, h: 1 }],
      ["searchlink", { c: 1, w: 4, r: 2, h: 1, x: "center" }],
      ["active", { c: 5, w: 4, r: 2, h: 1, x: "center" }],
      ["newposts", { c: 9, w: 4, r: 2, h: 1, x: "center" }],
      ["help", { c: 1, w: 12, r: 3, h: 1 }],
    ]);
    // One piece per row and no alignment: a flow, which equals the default, so it is left out.
    expect(slots(spec, "postRow")).toEqual({});
    expect(notes).toEqual([MIGRATE_NOTES.nudges]);
  });

  it("a grid keeps its cells, waiting pieces become hidden ones below, and two identical links get different ids", () => {
    const { spec, notes } = up(read("hand-grid-held.json"));
    expect(slots(spec, "header")).toEqual({ hero: GRID_HELD });
    expect(notes).toEqual([]);
  });

  it("element order, element nudges and moved boxes are dropped with one note each", () => {
    const raw = read("hand-moves.json");
    const { spec, notes } = up(raw);
    expect(spec).not.toHaveProperty("moves");
    expect(spec.tokens).not.toHaveProperty("positions");
    expect(spec.parts).toEqual(raw.parts);
    expect(spec).not.toHaveProperty("layout");
    expect(notes).toEqual([MIGRATE_NOTES.order, MIGRATE_NOTES.elementNudges, MIGRATE_NOTES.positions]);
  });

  it("the retired search option set to false takes the search piece out", () => {
    const { spec, notes } = up(read("hand-retired-search.json"));
    expect(lay(spec).parts.header!.modifiers).toEqual({});
    expect(slots(spec, "header").plate!.pieces.map((x) => x.id)).toEqual(["image", "boardname", "divider", "tagline", "toggle"]);
    expect(notes).toEqual([MIGRATE_NOTES.retired]);
  });

  it("old hero side spots move into the hero grid, after the name panel", () => {
    const { spec, notes } = up(read("hand-hero-sides.json"));
    expect(slots(spec, "header")).toEqual({
      hero: {
        pieces: [
          { id: "namepanel", entry: "namepanel", cell: { c: 4, w: 6, r: 1, h: 3, x: "center", y: "center" } },
          { id: "c1", entry: link("Rules", "index.php?act=Pages&pid=2"), cell: { c: 1, w: 12, r: 4, h: 1 } },
          { id: "quicklinks", entry: "quicklinks", cell: { c: 1, w: 12, r: 5, h: 1 } },
        ],
        grid: { cols: 12, rows: 3, gapX: 16, gapY: 12, rowMin: 0 },
      },
    });
    expect(notes).toEqual([]);
  });

  it("piece settings go on the piece", () => {
    const { spec, notes } = up(read("hand-piece-settings.json"));
    expect(slots(spec, "postRow")).toEqual({
      mini: {
        pieces: [
          { id: "portrait", entry: "portrait" },
          { id: "fields", entry: "fields", settings: { hide: ["age"], labels: { pronouns: "Pronoun", location: "Home" } } },
          { id: "links", entry: "links" },
          { id: "stats", entry: "stats" },
        ],
      },
    });
    expect(notes).toEqual([]);
  });
});

describe("edge cases", () => {
  it("a rename into a slot that already holds that kind keeps the first and notes the drop", () => {
    const raw = read("foundation.json");
    raw.parts.header = { part: "header.hero", modifiers: {}, slots: { hero: ["namepanel", "quicklinks"], sideend: ["quicklinks"] } };
    const { spec, notes } = up(raw);
    expect(slots(spec, "header").hero!.pieces.map((x) => x.id)).toEqual(["namepanel", "quicklinks"]);
    expect(notes).toEqual([MIGRATE_NOTES.dropped]);
  });

  it("a newer version is refused, never guessed at", () => {
    expect(() => up({ ...read("foundation.json"), specVersion: 5 })).toThrow(/newer MuseWith/);
    expect(() => up({ ...read("foundation.json"), specVersion: "x" })).toThrow(MigrateError);
    expect(() => up("nope")).toThrow(MigrateError);
  });

  it("a later library migration renames a stored version 2 slot", () => {
    const { spec } = up(read("hand-piece-settings.json"));
    const later = { ...lib, version: 3, migrations: [...lib.migrations, { version: 3, slotRenames: { "postRow.foundation": { mini: "mini2" } }, oldDefaults: {}, retired: {}, addressRenames: { "a@0": "b@0" } }] };
    const withEl = { ...spec, tokens: { ...(spec.tokens as object), elements: { "a@0": { hide: true } } } };
    const out = migrate(withEl, later).spec;
    expect(Object.keys(slots(out, "postRow"))).toEqual(["mini2"]);
    expect(out.libraryVersion).toBe(3);
    expect((out.tokens as { elements: object }).elements).toEqual({ "b@0": { hide: true } });
    expect(migrate(out, later).spec).toEqual(out);
  });
});

describe("checkLayout", () => {
  const base = () => up(read("hand-grid-held.json")).spec;
  const HERO = "slot:header.hero/hero";
  it("allows overlaps, catches layers out of range, bad ids, reading order and kinds a slot does not take", () => {
    const s = base();
    box(s, HERO).pieces[1]!.cell = { ...box(s, HERO).pieces[0]!.cell! };
    expect(checkLayout(lay(s), lib)).toEqual([]);
    box(s, HERO).pieces[1]!.layer = 11;
    expect(checkLayout(lay(s), lib).join("\n")).toMatch(/layer/);
    const t = base();
    box(t, HERO).pieces[0]!.id = "c2";
    expect(checkLayout(lay(t), lib).join("\n")).toMatch(/used twice/);
    const u = base();
    box(u, HERO).pieces.splice(0, 3, ...box(u, HERO).pieces.slice(0, 3).reverse());
    expect(checkLayout(lay(u), lib).join("\n")).toMatch(/reading order/);
    const v = base();
    box(v, HERO).pieces.push({ id: "fields", entry: "fields", hidden: true });
    expect(checkLayout(lay(v), lib).join("\n")).toMatch(/does not take "fields"/);
    const w = base();
    box(w, HERO).pieces.unshift({ ...box(w, HERO).pieces.pop()! });
    expect(checkLayout(lay(w), lib).join("\n")).toMatch(/hidden pieces come last/);
  });

  it("an own kind shows once per component, header and navigation together", () => {
    const s = up(read("foundation.json")).spec;
    // Foundation's header and navigation both show the board name by default: allowed.
    expect(checkLayout(lay(s), lib)).toEqual([]);
    setBoxes(s, { "slot:header.foundation/info": { pieces: ["quicklinks", "staff", "search"].map((k) => ({ id: k, entry: k })) } });
    expect(checkLayout(lay(s), lib).join("\n")).toMatch(/"search" shows 2 times/);
  });

  it("flow spots have no cells", () => {
    const s = up(read("foundation.json")).spec;
    setBoxes(s, { "slot:header.foundation/info": { pieces: [{ id: "staff", entry: "staff", cell: { c: 1, w: 1, r: 1, h: 1 } }] } });
    expect(checkLayout(lay(s), lib).join("\n")).toMatch(/has a cell in a flow spot/);
  });

  it("box keys name a picked part and one of its slots", () => {
    const s = up(read("foundation.json")).spec;
    setBoxes(s, { "slot:header.hero/hero": { pieces: [] }, "slot:header.foundation/nope": { pieces: [] }, "row:x": { pieces: [] } });
    const errs = checkLayout(lay(s), lib).join("\n");
    expect(errs).toMatch(/header.hero is not picked/);
    expect(errs).toMatch(/has no slot "nope"/);
    expect(errs).toMatch(/unknown box "row:x"/);
  });
});

const GRID_HELD = {
  pieces: [
    { id: "c1", entry: link("Discord", "https://discord.com"), cell: { c: 1, w: 3, r: 1, h: 1 } },
    { id: "namepanel", entry: "namepanel", cell: { c: 4, w: 6, r: 1, h: 3, x: "center", y: "center" } },
    { id: "c2", entry: link("Discord", "https://discord.com"), cell: { c: 10, w: 3, r: 1, h: 1, x: "end" } },
    { id: "quicklinks", entry: "quicklinks", hidden: true, cell: { c: 1, w: 12, r: 4, h: 1 } },
    { id: "c3", entry: { kind: "text", text: "Welcome home" }, hidden: true, cell: { c: 1, w: 12, r: 5, h: 1 } },
  ],
  grid: { cols: 12, rows: 3, gapX: 16, gapY: 12, rowMin: 0 },
};

describe("version 2 to 3", () => {
  for (const f of fs.readdirSync(V2).filter((x) => x.endsWith(".json")).sort()) {
    it(f, () => {
      const raw = readV2(f);
      const before = JSON.stringify(raw);
      const { spec, notes } = up(raw);
      expect(JSON.stringify(raw)).toBe(before);
      expect(notes).toEqual([]);
      expect(spec.specVersion).toBe(4);
      const parsed = themeSpecSchema.safeParse(spec);
      expect(parsed.success, parsed.success ? "" : JSON.stringify(parsed.error.issues.slice(0, 3))).toBe(true);
      expect(checkLayout(lay(spec), lib)).toEqual([]);
      for (const p of Object.values(lay(spec).parts)) expect(p).not.toHaveProperty("slots");
      // Every stored slot moved to its box, nothing else changed.
      for (const [section, pick] of Object.entries(raw.parts as Record<string, { slots?: Record<string, { pieces: unknown[]; held?: unknown[] }> }>))
        for (const [name, a] of Object.entries(pick.slots ?? {})) expect(slots(spec, section as LayoutSection)[name]!.pieces).toHaveLength(a.pieces.length + (a.held?.length ?? 0));
      // Upgrading twice gives the same result as once.
      const again = up(spec);
      expect(again.spec).toEqual(spec);
      expect(again.notes).toEqual([]);
    });
  }

  it("waiting pieces become hidden pieces, last, with a row each below the others", () => {
    const { spec } = up(readV2("hand-grid-held.json"));
    expect(box(spec, "slot:header.hero/hero")).toEqual(GRID_HELD);
  });

  it("a version 3 spec loses the boxes of parts it no longer picks", () => {
    const { spec } = up(readV2("hand-grid-held.json"));
    lay(spec).parts.header = { part: "header.foundation", modifiers: {} };
    const out = up(spec).spec;
    expect(out).not.toHaveProperty("layout");
  });
});

describe("version 3 to 4", () => {
  const base = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));
  const v3 = (elements: Record<string, unknown>) => ({ ...base, specVersion: 3, tokens: { ...base.tokens, elements } });
  it("moves the old box fields to the full style set", () => {
    const { spec } = up(
      v3({
        "a@0": { background: "surface", padX: 8, padY: 4, radius: 6, width: 200, shadow: "glow", border: { width: 2, style: "dashed", color: "border", sides: "left" } },
        "b@0": { background: "surface", gradient: { from: "#112233", to: "#445566", angle: 90, shape: "linear" } },
        "c@0": { shadow: "none", size: 20 },
      }),
    );
    expect(spec.specVersion).toBe(4);
    const els = (spec.tokens as { elements: Record<string, unknown> }).elements;
    expect(els["a@0"]).toEqual({
      fill: { color: "surface" },
      padding: { l: 8, r: 8, t: 4, b: 4 },
      corners: { all: 6 },
      box: { w: { px: 200 } },
      shadows: [{ angle: 0, distance: 0, blur: 12, spread: 0, color: "accent", strength: 0.6 }],
      borders: { left: { width: 2, style: "dashed", color: "border" } },
    });
    // A gradient always covered the plain fill, so only the gradient stays.
    expect(els["b@0"]).toEqual({ fill: { layers: [{ kind: "gradient", gradient: { from: "#112233", to: "#445566", angle: 90, shape: "linear" } }] } });
    expect(els["c@0"]).toEqual({ shadows: [], size: 20 });
    expect(themeSpecSchema.safeParse(spec).success).toBe(true);
    // Version 4 stays as it is.
    expect(up(spec).spec).toEqual(spec);
  });
});
