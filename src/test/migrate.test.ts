// Editor rebuild M1: every version 1 spec upgrades once, at the door, to version 2.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { MIGRATE_NOTES, MigrateError, migrate } from "../spec/migrate";
import { checkArrangement, type PartPickV2 } from "../spec/arrangement";
import { themeSpecSchemaV2 } from "../spec/schema";

const lib = loadLibraryIndex();
const DIR = "src/test/fixtures/v1";
const read = (f: string) => JSON.parse(fs.readFileSync(`${DIR}/${f}`, "utf8"));
const up = (raw: unknown) => migrate(raw, lib);
const parts = (s: Record<string, unknown>) => s.parts as Record<string, PartPickV2>;
const link = (label: string, href: string) => ({ kind: "link", label, href });

describe("every version 1 fixture upgrades", () => {
  for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith(".json")).sort()) {
    it(f, () => {
      const { spec } = up(read(f));
      const parsed = themeSpecSchemaV2.safeParse(spec);
      expect(parsed.success, parsed.success ? "" : JSON.stringify(parsed.error.issues.slice(0, 3))).toBe(true);
      expect(checkArrangement(parts(spec), lib)).toEqual([]);
      expect(spec.specVersion).toBe(2);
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
    const p = parts(spec);
    expect(p.header!.slots).toEqual({
      branding: {
        pieces: [
          { id: "boardname", entry: "boardname", cell: { c: 1, w: 6, r: 1, h: 1, x: "start" } },
          { id: "tagline", entry: "tagline", cell: { c: 7, w: 6, r: 1, h: 1, x: "end" } },
          { id: "search", entry: "search", cell: { c: 1, w: 12, r: 2, h: 1 } },
        ],
        grid: { cols: 12, gapX: 8, gapY: 6, rowMin: 0 },
      },
    });
    expect(p.navigation!.slots!.menu!.pieces.map((x) => [x.id, x.cell])).toEqual([
      ["home", { c: 1, w: 6, r: 1, h: 1 }],
      ["members", { c: 7, w: 6, r: 1, h: 1 }],
      ["searchlink", { c: 1, w: 4, r: 2, h: 1, x: "center" }],
      ["active", { c: 5, w: 4, r: 2, h: 1, x: "center" }],
      ["newposts", { c: 9, w: 4, r: 2, h: 1, x: "center" }],
      ["help", { c: 1, w: 12, r: 3, h: 1 }],
    ]);
    // One piece per row and no alignment: a flow, which equals the default, so it is left out.
    expect(p.postRow!.slots).toBeUndefined();
    expect(notes).toEqual([MIGRATE_NOTES.nudges]);
  });

  it("a grid keeps its cells and waiting pieces, and two identical links get different ids", () => {
    const { spec, notes } = up(read("hand-grid-held.json"));
    const discord = link("Discord", "https://discord.com");
    expect(parts(spec).header!.slots).toEqual({
      hero: {
        pieces: [
          { id: "c1", entry: discord, cell: { c: 1, w: 3, r: 1, h: 1 } },
          { id: "namepanel", entry: "namepanel", cell: { c: 4, w: 6, r: 1, h: 3, x: "center", y: "center" } },
          { id: "c2", entry: discord, cell: { c: 10, w: 3, r: 1, h: 1, x: "end" } },
        ],
        grid: { cols: 12, rows: 3, gapX: 16, gapY: 12, rowMin: 0 },
        held: [
          { id: "quicklinks", entry: "quicklinks" },
          { id: "c3", entry: { kind: "text", text: "Welcome home" } },
        ],
      },
    });
    expect(notes).toEqual([]);
  });

  it("element order, element nudges and moved boxes are dropped with one note each", () => {
    const raw = read("hand-moves.json");
    const { spec, notes } = up(raw);
    expect(spec).not.toHaveProperty("moves");
    expect(spec.tokens).not.toHaveProperty("positions");
    expect(spec.parts).toEqual(raw.parts);
    expect(notes).toEqual([MIGRATE_NOTES.order, MIGRATE_NOTES.elementNudges, MIGRATE_NOTES.positions]);
  });

  it("the retired search option set to false takes the search piece out", () => {
    const { spec, notes } = up(read("hand-retired-search.json"));
    const h = parts(spec).header!;
    expect(h.modifiers).toEqual({});
    expect(h.slots!.plate!.pieces.map((x) => x.id)).toEqual(["image", "boardname", "divider", "tagline", "toggle"]);
    expect(notes).toEqual([MIGRATE_NOTES.retired]);
  });

  it("old hero side spots move into the hero grid, after the name panel", () => {
    const { spec, notes } = up(read("hand-hero-sides.json"));
    expect(parts(spec).header!.slots).toEqual({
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
    expect(parts(spec).postRow!.slots).toEqual({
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
    expect(parts(spec).header!.slots!.hero!.pieces.map((x) => x.id)).toEqual(["namepanel", "quicklinks"]);
    expect(notes).toEqual([MIGRATE_NOTES.dropped]);
  });

  it("a newer version is refused, never guessed at", () => {
    expect(() => up({ ...read("foundation.json"), specVersion: 3 })).toThrow(MigrateError);
    expect(() => up({ ...read("foundation.json"), specVersion: "x" })).toThrow(MigrateError);
    expect(() => up("nope")).toThrow(MigrateError);
  });

  it("a later library migration renames a stored version 2 slot", () => {
    const { spec } = up(read("hand-piece-settings.json"));
    const later = { ...lib, version: 3, migrations: [...lib.migrations, { version: 3, slotRenames: { "postRow.foundation": { mini: "mini2" } }, oldDefaults: {}, retired: {}, addressRenames: { "a@0": "b@0" } }] };
    const withEl = { ...spec, tokens: { ...(spec.tokens as object), elements: { "a@0": { hide: true } } } };
    const out = migrate(withEl, later).spec;
    expect(Object.keys(parts(out).postRow!.slots!)).toEqual(["mini2"]);
    expect(out.libraryVersion).toBe(3);
    expect((out.tokens as { elements: object }).elements).toEqual({ "b@0": { hide: true } });
    expect(migrate(out, later).spec).toEqual(out);
  });
});

describe("checkArrangement", () => {
  const base = () => up(read("hand-grid-held.json")).spec;
  it("catches overlaps, bad ids, reading order and kinds a slot does not take", () => {
    const s = base();
    const hero = parts(s).header!.slots!.hero!;
    hero.pieces[2]!.cell = { c: 2, w: 3, r: 1, h: 1 };
    expect(checkArrangement(parts(s), lib).join("\n")).toMatch(/overlap/);
    const t = base();
    parts(t).header!.slots!.hero!.pieces[0]!.id = "c2";
    expect(checkArrangement(parts(t), lib).join("\n")).toMatch(/used twice/);
    const u = base();
    parts(u).header!.slots!.hero!.pieces.reverse();
    expect(checkArrangement(parts(u), lib).join("\n")).toMatch(/reading order/);
    const v = base();
    parts(v).header!.slots!.hero!.held!.push({ id: "fields", entry: "fields" });
    expect(checkArrangement(parts(v), lib).join("\n")).toMatch(/does not take "fields"/);
  });

  it("an own kind shows once per component, header and navigation together", () => {
    const s = up(read("foundation.json")).spec;
    // Foundation's header and navigation both show the board name by default: allowed.
    expect(checkArrangement(parts(s), lib)).toEqual([]);
    parts(s).header!.slots = { info: { pieces: ["quicklinks", "staff", "search"].map((k) => ({ id: k, entry: k })) } };
    expect(checkArrangement(parts(s), lib).join("\n")).toMatch(/"search" shows 2 times/);
  });

  it("flow spots have no cells and no waiting list", () => {
    const s = up(read("foundation.json")).spec;
    parts(s).header!.slots = { info: { pieces: [{ id: "staff", entry: "staff", cell: { c: 1, w: 1, r: 1, h: 1 } }], held: [] } };
    const errs = checkArrangement(parts(s), lib).join("\n");
    expect(errs).toMatch(/has a cell in a flow spot/);
    expect(errs).toMatch(/flow spot has waiting pieces/);
  });
});
