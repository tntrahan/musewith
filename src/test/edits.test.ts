// Editor rebuild M2: applyEdit is the only way a layout changes, and it never breaks a rule.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { applyEdit, type DropTarget, type Edit, type EditableSpec, type SlotRef } from "../editor/edits";
import { History } from "../editor/history";
import { migrate } from "../spec/migrate";
import { arrangementOf, checkArrangement, type PartPickV2, type Piece, type SlotArrangement } from "../spec/arrangement";
import { themeSpecSchemaV2 } from "../spec/schema";
import { LAYOUT_SECTIONS, type GridCell, type LayoutSection, type SlotEntry } from "../spec/sections";

const lib = loadLibraryIndex();
type Spec = EditableSpec & Record<string, unknown>;
const load = (f: string, dir = "library/specs"): Spec => migrate(JSON.parse(fs.readFileSync(`${dir}/${f}`, "utf8")), lib).spec as Spec;
const withPart = (spec: Spec, section: LayoutSection, part: string): Spec => ({ ...spec, parts: { ...spec.parts, [section]: { part, modifiers: {} } } });
const slot = (spec: Spec, section: LayoutSection, name: string): SlotArrangement => {
  const pick = spec.parts[section]!;
  return arrangementOf(pick, lib.parts[pick.part]!.slots[name]!, name);
};
const ids = (spec: Spec, section: LayoutSection, name: string) => slot(spec, section, name).pieces.map((p) => p.id);
const ref = (section: LayoutSection, s: string): SlotRef => ({ section, slot: s });
const ok = (spec: Spec, edit: Edit) => {
  const r = applyEdit(spec, edit, lib);
  if (!r.ok) throw new Error(`refused: ${r.reason}`);
  expect(checkArrangement(r.spec.parts, lib)).toEqual([]);
  return r;
};
const no = (spec: Spec, edit: Edit) => {
  const before = JSON.stringify(spec);
  const r = applyEdit(spec, edit, lib);
  expect(r.ok).toBe(false);
  expect(JSON.stringify(spec)).toBe(before);
  return r.ok ? "" : r.reason;
};
const link = (label: string): SlotEntry => ({ kind: "link", label, href: "https://example.com" });

const foundation = load("foundation.json");
const hero = load("hero-topbar.json");

describe("drop", () => {
  it("moves a piece between flow spots of one component", () => {
    const { spec } = ok(foundation, { t: "drop", piece: { ...ref("header", "info"), id: "staff" }, target: { kind: "insert", slot: ref("header", "branding"), index: 1 } });
    expect(ids(spec, "header", "branding")).toEqual(["boardname", "staff", "tagline", "search"]);
    expect(ids(spec, "header", "info")).toEqual(["quicklinks"]);
  });
  it("reorders inside one flow spot, the index counted after taking the piece out", () => {
    const { spec } = ok(foundation, { t: "drop", piece: { ...ref("header", "branding"), id: "search" }, target: { kind: "insert", slot: ref("header", "branding"), index: 0 } });
    expect(ids(spec, "header", "branding")).toEqual(["search", "boardname", "tagline"]);
    const back = ok(spec, { t: "drop", piece: { ...ref("header", "branding"), id: "search" }, target: { kind: "insert", slot: ref("header", "branding"), index: 2 } });
    // Back where it started: equal to the default, so the slot is left out again.
    expect(back.spec.parts.header!.slots).toBeUndefined();
    expect(back.spec).toEqual(foundation);
  });
  it("refuses another component, a spot that does not take the kind, and the wrong kind of target", () => {
    expect(no(foundation, { t: "drop", piece: { ...ref("postRow", "mini"), id: "portrait" }, target: { kind: "insert", slot: ref("profile", "picture"), index: 0 } })).toMatch(/own part/);
    expect(no(foundation, { t: "drop", piece: { ...ref("header", "branding"), id: "search" }, target: { kind: "insert", slot: ref("navigation", "menu"), index: 0 } })).toMatch(/does not take/);
    expect(no(foundation, { t: "drop", piece: { ...ref("header", "branding"), id: "search" }, target: { kind: "cell", slot: ref("header", "info"), cell: { c: 1, w: 2, r: 1, h: 1 } } })).toMatch(/Place freely/);
    expect(no(hero, { t: "drop", piece: { ...ref("header", "plate"), id: "search" }, target: { kind: "insert", slot: ref("header", "hero"), index: 0 } })).toMatch(/cells/);
    expect(no(foundation, { t: "drop", piece: { ...ref("header", "branding"), id: "nope" }, target: { kind: "insert", slot: ref("header", "info"), index: 0 } })).toMatch(/not in this spot/);
  });
  it("covering taken cells sends those pieces to Waiting", () => {
    const r = ok(hero, { t: "drop", piece: { ...ref("header", "plate"), id: "search" }, target: { kind: "cell", slot: ref("header", "hero"), cell: { c: 5, w: 2, r: 1, h: 1 } } });
    const h = slot(r.spec as Spec, "header", "hero");
    expect(h.pieces.map((p) => [p.id, p.cell])).toEqual([["search", { c: 5, w: 2, r: 1, h: 1 }]]);
    expect(h.held!.map((p) => p.id)).toEqual(["namepanel"]);
    expect(r.notes).toHaveLength(1);
    expect(r.notes[0]).toMatch(/went to Waiting$/);
    expect(no(hero, { t: "drop", piece: { ...ref("header", "plate"), id: "search" }, target: { kind: "cell", slot: ref("header", "hero"), cell: { c: 11, w: 4, r: 1, h: 1 } } })).toMatch(/outside/);
  });
});

describe("add", () => {
  it("gives buyer-made pieces c1, c2 across the component", () => {
    const a = ok(foundation, { t: "add", entry: link("One"), target: { kind: "insert", slot: ref("header", "links"), index: 0 } });
    const b = ok(a.spec as Spec, { t: "add", entry: link("One"), target: { kind: "insert", slot: ref("navigation", "links"), index: 0 } });
    expect(ids(b.spec as Spec, "header", "links")).toEqual(["c1"]);
    expect(ids(b.spec as Spec, "navigation", "links")).toEqual(["c2"]);
  });
  it("refuses an own kind the component already shows, and unsafe words", () => {
    expect(no(foundation, { t: "add", entry: "search", target: { kind: "insert", slot: ref("header", "info"), index: 0 } })).toMatch(/"search" shows 2 times/);
    expect(no(foundation, { t: "add", entry: "search", target: { kind: "insert", slot: ref("header", "branding"), index: 0 } })).toMatch(/already in this spot/);
    expect(no(foundation, { t: "add", entry: { kind: "link", label: "<b>", href: "https://x.com" }, target: { kind: "insert", slot: ref("header", "links"), index: 0 } })).toMatch(/words/);
    expect(no(foundation, { t: "add", entry: { kind: "link", label: "Hi", href: "javascript:x" }, target: { kind: "insert", slot: ref("header", "links"), index: 0 } })).toMatch(/words/);
  });
});

describe("grid edits", () => {
  const free = ok(foundation, { t: "freeOn", slot: ref("header", "branding") }).spec as Spec;
  it("freeOn: a column spot stacks full-width rows, a row spot shares one row", () => {
    expect(slot(free, "header", "branding").pieces.map((p) => p.cell)).toEqual([
      { c: 1, w: 12, r: 1, h: 1 },
      { c: 1, w: 12, r: 2, h: 1 },
      { c: 1, w: 12, r: 3, h: 1 },
    ]);
    const foot = ok(foundation, { t: "freeOn", slot: ref("postRow", "foot") }).spec as Spec;
    expect(lib.parts["postRow.foundation"]!.slots.foot!.axis).toBe("row");
    expect(slot(foot, "postRow", "foot").pieces.map((p) => p.cell)).toEqual([1, 4, 7, 10].map((c) => ({ c, w: 3, r: 1, h: 1, x: "start", y: "center" })));
    expect(no(free, { t: "freeOn", slot: ref("header", "branding") })).toMatch(/already/);
  });
  it("freeOn on a part's own grid uses its authored cells", () => {
    const off = ok(hero, { t: "freeOff", slot: ref("header", "hero") }).spec as Spec;
    expect(slot(off, "header", "hero").grid).toBeUndefined();
    const on = ok(off, { t: "freeOn", slot: ref("header", "hero") }).spec as Spec;
    expect(on).toEqual(hero);
  });
  it("resize grows into free cells only", () => {
    const r = ok(free, { t: "resize", piece: { ...ref("header", "branding"), id: "search" }, w: 6, h: 2 });
    expect(slot(r.spec as Spec, "header", "branding").pieces[2]!.cell).toEqual({ c: 1, w: 6, r: 3, h: 2 });
    const small = ok(free, { t: "resize", piece: { ...ref("header", "branding"), id: "boardname" }, w: 4, h: 1 }).spec as Spec;
    expect(no(small, { t: "resize", piece: { ...ref("header", "branding"), id: "boardname" }, w: 4, h: 2 })).toMatch(/free room/);
    expect(no(free, { t: "resize", piece: { ...ref("header", "branding"), id: "search" }, w: 13, h: 1 })).toMatch(/fit/);
    expect(no(foundation, { t: "resize", piece: { ...ref("header", "branding"), id: "search" }, w: 2, h: 1 })).toMatch(/placed freely/);
  });
  it("align sets and clears line-up", () => {
    const a = ok(free, { t: "align", piece: { ...ref("header", "branding"), id: "search" }, x: "end", y: "center" }).spec as Spec;
    expect(slot(a, "header", "branding").pieces[2]!.cell).toEqual({ c: 1, w: 12, r: 3, h: 1, x: "end", y: "center" });
    const b = ok(a, { t: "align", piece: { ...ref("header", "branding"), id: "search" }, x: undefined }).spec as Spec;
    expect(slot(b, "header", "branding").pieces[2]!.cell).toEqual({ c: 1, w: 12, r: 3, h: 1, y: "center" });
  });
  it("remove sends a grid piece to Waiting, unhold places it again", () => {
    const r = ok(free, { t: "remove", piece: { ...ref("header", "branding"), id: "tagline" } });
    expect(r.notes).toHaveLength(1);
    expect(r.notes[0]).toMatch(/went to Waiting$/);
    const a = slot(r.spec as Spec, "header", "branding");
    expect(a.held!.map((p) => p.id)).toEqual(["tagline"]);
    expect(no(r.spec as Spec, { t: "unhold", piece: { ...ref("header", "branding"), id: "search" }, cell: { c: 1, w: 1, r: 5, h: 1 } })).toMatch(/not waiting/);
    const u = ok(r.spec as Spec, { t: "unhold", piece: { ...ref("header", "branding"), id: "tagline" }, cell: { c: 1, w: 12, r: 2, h: 1 } }).spec as Spec;
    expect(u).toEqual(free);
  });
  it("remove in a flow spot takes the piece out", () => {
    const r = ok(foundation, { t: "remove", piece: { ...ref("header", "info"), id: "staff" } });
    expect(ids(r.spec as Spec, "header", "info")).toEqual(["quicklinks"]);
  });
  it("freeOff keeps reading order, own waiting pieces go back to Add pieces, typed ones stay", () => {
    let s = ok(free, { t: "add", entry: { kind: "text", text: "Hello" }, target: { kind: "cell", slot: ref("header", "branding"), cell: { c: 1, w: 3, r: 4, h: 1 } } }).spec as Spec;
    s = ok(s, { t: "remove", piece: { ...ref("header", "branding"), id: "c1" } }).spec as Spec;
    s = ok(s, { t: "remove", piece: { ...ref("header", "branding"), id: "tagline" } }).spec as Spec;
    const r = ok(s, { t: "freeOff", slot: ref("header", "branding") });
    expect(slot(r.spec as Spec, "header", "branding")).toEqual({ pieces: [{ id: "boardname", entry: "boardname" }, { id: "search", entry: "search" }, { id: "c1", entry: { kind: "text", text: "Hello" } }] });
    expect(r.notes.length).toBe(1);
    expect(no(foundation, { t: "freeOff", slot: ref("header", "branding") })).toMatch(/already/);
  });
  it("box changes settings, rescales columns and refuses out of range", () => {
    const r = ok(free, { t: "box", slot: ref("header", "branding"), box: { cols: 6, gapX: 20 } }).spec as Spec;
    const a = slot(r, "header", "branding");
    expect(a.grid).toEqual({ cols: 6, gapX: 20, gapY: 6, rowMin: 0 });
    expect(a.pieces.map((p) => p.cell)).toEqual([1, 2, 3].map((r) => ({ c: 1, w: 6, r, h: 1 })));
    expect(no(free, { t: "box", slot: ref("header", "branding"), box: { cols: 13 } })).toMatch(/range/);
    expect(no(foundation, { t: "box", slot: ref("header", "branding"), box: { gapX: 4 } })).toMatch(/Place freely/);
  });
});

describe("split, settings and reset", () => {
  it("split replaces a bundle in place, in a flow and in a grid", () => {
    const rows = withPart(foundation, "index", "index.rows");
    const r = ok(rows, { t: "split", piece: { ...ref("index", "side"), id: "lastpost" } }).spec as Spec;
    const parts = ids(r, "index", "side");
    expect(parts[0]).toBe("forumstats");
    expect(parts.slice(1).length).toBeGreaterThan(1);
    expect(parts).not.toContain("lastpost");
    const g = slot(foundation, "index", "row");
    const lp = g.pieces.find((p) => p.id === "lastpost")!;
    const res = applyEdit(foundation, { t: "split", piece: { ...ref("index", "row"), id: "lastpost" } }, lib);
    if (res.ok) {
      const after = slot(res.spec as Spec, "index", "row").pieces.filter((p) => p.cell!.r === lp.cell!.r && p.cell!.c >= lp.cell!.c && p.cell!.c < lp.cell!.c + lp.cell!.w);
      expect(after.every((p) => p.cell!.x === "start")).toBe(true);
      expect(after.reduce((n, p) => n + p.cell!.w, 0)).toBe(lp.cell!.w);
    } else expect(res.reason).toMatch(/columns wide/);
    expect(no(foundation, { t: "split", piece: { ...ref("header", "branding"), id: "search" } })).toMatch(/does not split/);
  });
  it("settings go on own pieces only", () => {
    const s = ok(foundation, { t: "settings", piece: { ...ref("postRow", "mini"), id: "fields" }, settings: { hide: ["age"] } }).spec as Spec;
    expect(slot(s, "postRow", "mini").pieces[1]!.settings).toEqual({ hide: ["age"] });
    expect(ok(s, { t: "settings", piece: { ...ref("postRow", "mini"), id: "fields" }, settings: null }).spec).toEqual(foundation);
    expect(no(s, { t: "settings", piece: { ...ref("postRow", "mini"), id: "fields" }, settings: { labels: { age: "<x>" } } })).toMatch(/label/);
    const withLink = ok(foundation, { t: "add", entry: link("L"), target: { kind: "insert", slot: ref("header", "links"), index: 0 } }).spec as Spec;
    expect(no(withLink, { t: "settings", piece: { ...ref("header", "links"), id: "c1" }, settings: { hide: ["x"] } })).toMatch(/words/);
  });
  it("reset puts the default back, except own pieces now sitting elsewhere", () => {
    const moved = ok(foundation, { t: "drop", piece: { ...ref("header", "branding"), id: "search" }, target: { kind: "insert", slot: ref("header", "info"), index: 1 } }).spec as Spec;
    const r = ok(moved, { t: "reset", slot: ref("header", "branding") });
    expect(ids(r.spec as Spec, "header", "branding")).toEqual(["boardname", "tagline"]);
    expect(r.notes.length).toBe(1);
    // Resetting the spot it moved to takes it out. It waits in Add pieces, never jumps back.
    const back = ok(moved, { t: "reset", slot: ref("header", "info") }).spec as Spec;
    expect(ids(back, "header", "info")).toEqual(["quicklinks", "staff"]);
    expect(ids(back, "header", "branding")).toEqual(["boardname", "tagline"]);
  });
});

// ---------- Random edits ----------

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

function randomEdit(spec: Spec, r: () => number): Edit {
  const pick = <T,>(xs: T[]): T => xs[Math.floor(r() * xs.length)]!;
  const slots: { ref: SlotRef; a: SlotArrangement; kinds: string[] }[] = [];
  for (const section of LAYOUT_SECTIONS) {
    const p = spec.parts[section] as PartPickV2;
    for (const [name, def] of Object.entries(lib.parts[p.part]!.slots)) slots.push({ ref: ref(section, name), a: arrangementOf(p, def, name), kinds: def.kinds });
  }
  const withPieces = slots.filter((s) => s.a.pieces.length || s.a.held?.length);
  const from = pick(withPieces.length ? withPieces : slots);
  const piece: Piece | undefined = pick([...from.a.pieces, ...(from.a.held ?? [])]);
  // Most targets stay near the source (same section), so many edits succeed.
  const near = slots.filter((s) => s.ref.section === from.ref.section || r() < 0.1);
  const to = pick(near);
  const cell = (): GridCell => {
    const cols = to.a.grid?.cols ?? 12;
    const w = 1 + Math.floor(r() * Math.min(4, cols));
    return { c: 1 + Math.floor(r() * (cols - w + 1)) + (r() < 0.05 ? cols : 0), w, r: 1 + Math.floor(r() * 6), h: 1 + Math.floor(r() * 2) };
  };
  const target = (): DropTarget => (to.a.grid || r() < 0.1 ? { kind: "cell", slot: to.ref, cell: cell() } : { kind: "insert", slot: to.ref, index: Math.floor(r() * (to.a.pieces.length + 2)) });
  const pref = { ...from.ref, id: piece?.id ?? "x" };
  switch (Math.floor(r() * 12)) {
    case 0:
    case 1:
    case 2:
      return { t: "drop", piece: pref, target: target() };
    case 3: {
      const kind = pick(to.kinds);
      const entry: SlotEntry = kind === "link" ? link(`L${Math.floor(r() * 9)}`) : kind === "text" ? { kind: "text", text: "Words" } : kind === "fact" ? { kind: "fact", field: 3, label: "Age" } : kind;
      return { t: "add", entry, target: target() };
    }
    case 4:
      return { t: "resize", piece: pref, w: 1 + Math.floor(r() * 6), h: 1 + Math.floor(r() * 3) };
    case 5:
      return { t: "align", piece: pref, x: pick(["start", "center", "end", undefined] as const), y: pick(["start", "center", "end"] as const) };
    case 6:
      return { t: "remove", piece: pref };
    case 7:
      return { t: "unhold", piece: { ...from.ref, id: from.a.held?.[0]?.id ?? pref.id }, cell: cell() };
    case 8:
      return r() < 0.5 ? { t: "freeOn", slot: from.ref } : { t: "freeOff", slot: from.ref };
    case 9:
      return r() < 0.5 ? { t: "split", piece: pref } : { t: "settings", piece: pref, settings: r() < 0.5 ? null : { hide: ["age"], labels: { pronouns: "Words" } } };
    case 10:
      return { t: "box", slot: from.ref, box: pick([{ cols: 1 + Math.floor(r() * 12) }, { gapX: Math.floor(r() * 70) }, { rows: 1 + Math.floor(r() * 4) }, { rowMin: Math.floor(r() * 50) }]) };
    default:
      return { t: "reset", slot: from.ref };
  }
}

describe("2,000 random edits per seed never break a rule", () => {
  const starts = ["foundation.json", "hero-topbar.json", "blocks-custom.json", "header-custom.json", "index-rows.json"];
  for (const [n, seed] of [11, 22, 33, 44, 55].entries()) {
    it(`seed ${seed}`, () => {
      const r = rng(seed);
      let spec = load(starts[n]!);
      if (n === 0) spec = load("hand-grid-held.json", "src/test/fixtures/v1");
      const history = new History<Spec>();
      let done = 0;
      for (let step = 0; step < 2000; step++) {
        const edit = randomEdit(spec, r);
        const before = JSON.stringify(spec);
        const res = applyEdit(spec, edit, lib);
        expect(JSON.stringify(spec), `step ${step} changed its input`).toBe(before);
        if (!res.ok) continue;
        done++;
        const errs = checkArrangement(res.spec.parts, lib);
        expect(errs, `step ${step} ${JSON.stringify(edit)}`).toEqual([]);
        if (step % 100 === 0) {
          const parsed = themeSpecSchemaV2.safeParse(res.spec);
          expect(parsed.success, `step ${step} ${parsed.success ? "" : JSON.stringify(parsed.error.issues[0])}`).toBe(true);
        }
        // Undo gives back exactly the spec before the edit, and redo the one after.
        history.record(spec);
        const after = res.spec as Spec;
        const undone = history.undo(after)!;
        expect(JSON.stringify(undone)).toBe(before);
        const redone = history.redo(undone)!;
        expect(redone).toEqual(after);
        spec = redone;
      }
      expect(done).toBeGreaterThan(300);
    }, 60000);
  }
});

describe("history", () => {
  it("keeps at most 60 steps, merges quick steps from one control, and clears redo on a new change", () => {
    const h = new History<{ n: number }>();
    for (let i = 0; i < 70; i++) h.record({ n: i }, undefined, i * 1000);
    let cur = { n: 70 };
    let count = 0;
    while (h.canUndo()) {
      cur = h.undo(cur)!;
      count++;
    }
    expect(count).toBe(60);
    expect(cur).toEqual({ n: 10 });
    const m = new History<{ n: number }>();
    m.record({ n: 0 }, "color", 0);
    m.record({ n: 1 }, "color", 300);
    m.record({ n: 2 }, "color", 1500);
    expect(m.undo({ n: 3 })).toEqual({ n: 2 });
    expect(m.undo({ n: 2 })).toEqual({ n: 0 });
    expect(m.canUndo()).toBe(false);
    m.record({ n: 0 }, undefined, 2000);
    expect(m.canRedo()).toBe(false);
  });
});
