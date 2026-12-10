// Editor rebuild M2: applyEdit is the only way a layout changes, and it never breaks a rule.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { applyEdit, type DropTarget, type Edit, type EditableSpec, type SlotRef } from "../editor/edits";
import { History } from "../editor/history";
import { migrate } from "../spec/migrate";
import { arrangementOf, checkLayout, dropUnpicked, hiddenPieces, shownPieces, type Piece, type SlotArrangement } from "../spec/arrangement";
import { themeSpecSchema } from "../spec/schema";
import { LAYOUT_SECTIONS, type GridCell, type LayoutSection, type SlotEntry } from "../spec/sections";

const lib = loadLibraryIndex();
type Spec = EditableSpec & Record<string, unknown>;
const load = (f: string, dir = "library/specs"): Spec => migrate(JSON.parse(fs.readFileSync(`${dir}/${f}`, "utf8")), lib).spec as Spec;
const withPart = (spec: Spec, section: LayoutSection, part: string): Spec => ({ ...spec, parts: { ...spec.parts, [section]: { part, modifiers: {} } } });
const slot = (spec: Spec, section: LayoutSection, name: string): SlotArrangement => {
  const pick = spec.parts[section]!;
  return arrangementOf(spec, section, lib.parts[pick.part]!.slots[name]!, name);
};
const ids = (spec: Spec, section: LayoutSection, name: string) => slot(spec, section, name).pieces.map((p) => p.id);
const ref = (section: LayoutSection, s: string): SlotRef => ({ section, slot: s });
const ok = (spec: Spec, edit: Edit) => {
  const r = applyEdit(spec, edit, lib);
  if (!r.ok) throw new Error(`refused: ${r.reason}`);
  expect(checkLayout(r.spec, lib)).toEqual([]);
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
    expect(back.spec.layout).toBeUndefined();
    expect(back.spec).toEqual(foundation);
  });
  it("refuses a template the piece's macros do not reach, and the wrong kind of target", () => {
    const stats = { kind: "insert" as const, slot: ref("boardStats", "blocks"), index: 0 };
    expect(no(foundation, { t: "drop", piece: { ...ref("index", "row"), id: "forumtitle" }, target: stats })).toBe("Can't go here. This piece shows forum details.");
    expect(no(foundation, { t: "drop", piece: { ...ref("index", "head"), id: "cattitle" }, target: { kind: "insert", slot: ref("index", "row"), index: 0 } })).toBe("Can't go here. This piece shows category details.");
    const lined = ok(foundation, { t: "lineUp", slot: ref("header", "info") }).spec as Spec;
    expect(no(lined, { t: "drop", piece: { ...ref("header", "branding"), id: "search" }, target: { kind: "cell", slot: ref("header", "info"), cell: { c: 1, w: 2, r: 1, h: 1 } } })).toMatch(/Place freely/);
    expect(no(hero, { t: "drop", piece: { ...ref("header", "plate"), id: "search" }, target: { kind: "insert", slot: ref("header", "hero"), index: 0 } })).toMatch(/cells/);
    expect(no(foundation, { t: "drop", piece: { ...ref("header", "branding"), id: "nope" }, target: { kind: "insert", slot: ref("header", "info"), index: 0 } })).toMatch(/not in this spot/);
  });
  it("a drop over taken cells overlaps, the newcomer one layer above", () => {
    const r = ok(hero, { t: "drop", piece: { ...ref("header", "plate"), id: "search" }, target: { kind: "cell", slot: ref("header", "hero"), cell: { c: 5, w: 2, r: 1, h: 1 } } });
    const h = slot(r.spec as Spec, "header", "hero");
    expect(shownPieces(h).map((p) => [p.id, p.layer])).toEqual([["namepanel", undefined], ["search", 1]]);
    expect(hiddenPieces(h)).toEqual([]);
    expect(r.notes).toEqual([]);
    expect(no(hero, { t: "drop", piece: { ...ref("header", "plate"), id: "search" }, target: { kind: "cell", slot: ref("header", "hero"), cell: { c: 11, w: 4, r: 1, h: 1 } } })).toMatch(/outside/);
  });
});

describe("library elements (F5c)", () => {
  const at = (section: LayoutSection, s: string, index = 0): DropTarget => ({ kind: "insert", slot: ref(section, s), index });
  // The Foundation post is a card (L2): its spots are zones. The side post keeps slots.
  const side = withPart(foundation, "postRow", "postRow.side");
  const avatar = "mwp-names@0.1";
  it("an element moves from the post row into the mini profile, then back, and Undo-equal specs come back", () => {
    const r = ok(side, { t: "dropEl", el: avatar, target: at("postRow", "details") });
    expect(ids(r.spec as Spec, "postRow", "details")[0]).toBe(`el:${avatar}`);
    // Once in a spot it is a piece: it moves like one.
    const back = ok(r.spec as Spec, { t: "dropEl", el: avatar, target: at("postRow", "head", 1) });
    expect(ids(back.spec as Spec, "postRow", "details")).not.toContain(`el:${avatar}`);
    expect(ids(back.spec as Spec, "postRow", "head")).toContain(`el:${avatar}`);
  });
  it("refuses an element whose macros do not work there, a spot inside it, and other templates", () => {
    expect(no(side, { t: "dropEl", el: "mwp-date@0", target: at("postRow", "details") })).toMatch(/Can't go here/);
    expect(no(side, { t: "dropEl", el: "postRow.side/post_row@0.1", target: at("postRow", "head") })).toMatch(/inside it/);
    expect(no(side, { t: "dropEl", el: avatar, target: at("header", "branding") })).toMatch(/Can't go here/);
  });
  it("hides an element where it sits and shows it again. A moved element hides in its spot. Delete hides", () => {
    const date = "postRow.side/post_row@0.1";
    const hidden = ok(side, { t: "hideEl", el: date });
    expect((hidden.spec as Spec).layout?.boxes["el:postRow.side/post_row@0"]).toEqual({ pieces: [{ id: `el:${date}`, entry: "el", hidden: true }] });
    expect(ok(hidden.spec as Spec, { t: "showEl", el: date }).spec).toEqual(side);
    const moved = ok(side, { t: "dropEl", el: avatar, target: at("postRow", "details") }).spec as Spec;
    const gone = ok(moved, { t: "remove", piece: { ...ref("postRow", "details"), id: `el:${avatar}` } }).spec as Spec;
    expect(slot(gone, "postRow", "details").pieces.find((p) => p.id === `el:${avatar}`)?.hidden).toBe(true);
    expect(ok(gone, { t: "showEl", el: avatar }).spec).toEqual(moved);
  });
  it("a part switch takes the old part's elements out of every box", () => {
    const hidden = ok(foundation, { t: "hideEl", el: "postRow.foundation/post_row@0.1.1.0" }).spec as Spec;
    // The header's info box goes into the top bar, which stays when the header changes.
    const moved = ok(hidden, { t: "dropEl", el: "header.foundation/wrapper@0.0.1", target: at("navigation", "links") }).spec as Spec;
    const switched = structuredClone(withPart(withPart(moved, "postRow", "postRow.side"), "header", "header.hero"));
    dropUnpicked(switched);
    const left = Object.entries(switched.layout?.boxes ?? {});
    expect(left.map(([k]) => k)).toEqual(["slot:navigation.foundation/links"]);
    expect(left[0]![1].pieces.some((p) => p.id.startsWith("el:"))).toBe(false);
  });
  it("a saved element move passes the spec schema", () => {
    const r = ok(withPart(foundation, "postRow", "postRow.side"), { t: "dropEl", el: "mwp-names@0.1", target: at("postRow", "details") });
    expect(themeSpecSchema.safeParse(r.spec).success).toBe(true);
  });
});

describe("scope and copies (F4)", () => {
  const at = (section: LayoutSection, s: string, index = 0): DropTarget => ({ kind: "insert", slot: ref(section, s), index });
  it("a piece moves into a part that has no block for it and keeps its own block", () => {
    const r = ok(foundation, { t: "drop", piece: { ...ref("navigation", "guest"), id: "login" }, target: at("header", "branding") });
    expect(slot(r.spec as Spec, "header", "branding").pieces[0]).toEqual({ id: "login", entry: "login", block: "fub-login" });
    // Back home it takes its part's block again, so the block is not stored.
    const back = ok(r.spec as Spec, { t: "drop", piece: { ...ref("header", "branding"), id: "login" }, target: at("navigation", "guest") });
    expect(back.spec).toEqual(foundation);
  });
  it("the login link sits in the header, the top bar and the left zone at once (S21)", () => {
    let spec = foundation;
    spec = ok(spec, { t: "add", entry: "login", block: "fub-login", target: at("header", "branding") }).spec as Spec;
    spec = ok(spec, { t: "add", entry: "login", block: "fub-login", target: at("header", "left") }).spec as Spec;
    expect(ids(spec, "header", "branding")[0]).toBe("login~2");
    expect(ids(spec, "header", "left")).toEqual(["login~3"]);
    expect(ids(spec, "navigation", "guest")).toEqual(["login", "register"]);
  });
  it("the poster's name moves from the mini profile into the post header (S24)", () => {
    const post = withPart(foundation, "postRow", "postRow.side");
    const r = ok(post, { t: "add", entry: "name", target: at("postRow", "picture") });
    const moved = ok(r.spec as Spec, { t: "drop", piece: { ...ref("postRow", "picture"), id: "name" }, target: at("postRow", "head") });
    // The post header's part has its own name block, so the piece takes it. The post row
    // already shows a name, so this one is a copy.
    expect(slot(moved.spec as Spec, "postRow", "head").pieces[0]).toEqual({ id: "name~2", entry: "name" });
  });
  it("refuses a field piece outside the field templates and a piece with a spot of its own as a copy", () => {
    expect(no(foundation, { t: "add", entry: "fields", block: "mwm-fields", target: at("index", "row") })).toMatch(/Profile fields only show/);
    expect(no(foundation, { t: "copy", piece: { ...ref("header", "info"), id: "quicklinks" } })).toMatch(/can't be copied/);
  });
  it("copies next to the piece in a flow, beside it in a grid, up to 19", () => {
    const flow = ok(foundation, { t: "copy", piece: { ...ref("header", "branding"), id: "tagline" } });
    expect(ids(flow.spec as Spec, "header", "branding")).toEqual(["boardname", "tagline", "tagline~2", "search"]);
    const free = ok(foundation, { t: "freeUp", slot: ref("header", "branding") }).spec as Spec;
    const grid = ok(free, { t: "copy", piece: { ...ref("header", "branding"), id: "search" } });
    const plate = slot(grid.spec as Spec, "header", "branding").pieces;
    const src = plate.find((p) => p.id === "search")!.cell!;
    const copy = plate.find((p) => p.id === "search~2")!.cell!;
    expect(copy.w).toBe(src.w);
    expect(copy.c === src.c + src.w || copy.r > src.r).toBe(true);
    let spec = foundation;
    for (let n = 2; n <= 19; n++) spec = ok(spec, { t: "copy", piece: { ...ref("header", "branding"), id: "tagline" } }).spec as Spec;
    expect(no(spec, { t: "copy", piece: { ...ref("header", "branding"), id: "tagline" } })).toMatch(/as many times/);
  });
  it("copies print unique ids in the paid skin", async () => {
    const { renderJcinkSkin } = await import("../render/jcink");
    let spec = foundation;
    spec = ok(spec, { t: "copy", piece: { ...ref("header", "branding"), id: "search" } }).spec as Spec;
    spec = ok(spec, { t: "add", entry: "login", block: "fub-login", target: at("header", "left") }).spec as Spec;
    const r = renderJcinkSkin(themeSpecSchema.parse(spec));
    expect(r.issues.filter((i) => i.severity === "hard")).toEqual([]);
    const ids = [...r.skin.wrapper.matchAll(/\sid="([^"<]+)"/g)].map((m) => m[1]!);
    expect(ids.filter((x, i) => ids.indexOf(x) !== i)).toEqual([]);
  });
});

describe("add", () => {
  it("gives buyer-made pieces c1, c2 across the component", () => {
    const a = ok(foundation, { t: "add", entry: link("One"), target: { kind: "insert", slot: ref("header", "links"), index: 0 } });
    const b = ok(a.spec as Spec, { t: "add", entry: link("One"), target: { kind: "insert", slot: ref("navigation", "links"), index: 0 } });
    expect(ids(b.spec as Spec, "header", "links")).toEqual(["c1"]);
    expect(ids(b.spec as Spec, "navigation", "links")).toEqual(["c2"]);
  });
  it("an own kind the component already shows comes in as a copy, and unsafe words are refused", () => {
    const a = ok(foundation, { t: "add", entry: "search", target: { kind: "insert", slot: ref("header", "info"), index: 0 } });
    expect(ids(a.spec as Spec, "header", "info")).toEqual(["search~2", "quicklinks", "staff"]);
    const b = ok(a.spec as Spec, { t: "add", entry: "search", target: { kind: "insert", slot: ref("header", "branding"), index: 0 } });
    expect(ids(b.spec as Spec, "header", "branding")).toEqual(["search~3", "boardname", "tagline", "search"]);
    expect(no(foundation, { t: "add", entry: { kind: "link", label: "<b>", href: "https://x.com" }, target: { kind: "insert", slot: ref("header", "links"), index: 0 } })).toMatch(/words/);
    expect(no(foundation, { t: "add", entry: { kind: "link", label: "Hi", href: "javascript:x" }, target: { kind: "insert", slot: ref("header", "links"), index: 0 } })).toMatch(/words/);
  });
});

describe("grid edits", () => {
  const branding = () => lib.parts["header.foundation"]!.slots.branding!;
  const free = ok(foundation, { t: "freeUp", slot: ref("header", "branding") }).spec as Spec;
  const lined = ok(foundation, { t: "lineUp", slot: ref("header", "branding") }).spec as Spec;
  const search = { ...ref("header", "branding"), id: "search" };
  it("freeUp starts from the library's layout, in the slot's own order", () => {
    const cells = branding().layout!.cells;
    expect(slot(free, "header", "branding").pieces.map((p) => [p.id, p.cell])).toEqual(["boardname", "tagline", "search"].map((id) => [id, cells[id]]));
    expect(no(free, { t: "freeUp", slot: ref("header", "branding") })).toMatch(/already/);
  });
  it("freeUp on a reordered flow lays it out along the slot's axis", () => {
    const moved = ok(foundation, { t: "drop", piece: search, target: { kind: "insert", slot: ref("header", "branding"), index: 0 } }).spec as Spec;
    const f = ok(moved, { t: "freeUp", slot: ref("header", "branding") }).spec as Spec;
    expect(slot(f, "header", "branding").pieces.map((p) => [p.id, p.cell!.r])).toEqual([["search", 1], ["boardname", 2], ["tagline", 3]]);
  });
  it("freeUp on a part's own grid uses its authored cells, lineUp then freeUp comes back", () => {
    const off = ok(hero, { t: "lineUp", slot: ref("header", "hero") }).spec as Spec;
    expect(slot(off, "header", "hero").grid).toBeUndefined();
    expect(slot(off, "header", "hero").lined).toBe(true);
    const on = ok(off, { t: "freeUp", slot: ref("header", "hero") }).spec as Spec;
    expect(on).toEqual(hero);
  });
  it("the first cell drop into an unlined flow makes its starting grid, a lined flow refuses", () => {
    const r = ok(foundation, { t: "drop", piece: search, target: { kind: "cell", slot: ref("header", "branding"), cell: { c: 7, w: 6, r: 1, h: 1 } } }).spec as Spec;
    const a = slot(r, "header", "branding");
    expect(a.grid?.cols).toBe(12);
    expect(a.pieces.find((p) => p.id === "search")!.cell).toEqual({ c: 7, w: 6, r: 1, h: 1 });
    expect(a.pieces.find((p) => p.id === "boardname")!.cell).toEqual(branding().layout!.cells.boardname);
    expect(no(lined, { t: "drop", piece: search, target: { kind: "cell", slot: ref("header", "branding"), cell: { c: 1, w: 2, r: 1, h: 1 } } })).toMatch(/Place freely/);
  });
  it("a drop over other pieces overlaps them, one layer above", () => {
    const r = ok(free, { t: "drop", piece: search, target: { kind: "cell", slot: ref("header", "branding"), cell: { c: 1, w: 4, r: 1, h: 1 } } });
    const a = slot(r.spec as Spec, "header", "branding");
    expect(a.pieces.find((p) => p.id === "search")).toMatchObject({ cell: { c: 1, w: 4, r: 1, h: 1 }, layer: 1 });
    expect(a.pieces.find((p) => p.id === "boardname")!.layer).toBeUndefined();
    expect(r.notes).toEqual([]);
  });
  it("resize may overlap, and stays inside the grid", () => {
    const r = ok(free, { t: "resize", piece: search, w: 6, h: 2 });
    expect(slot(r.spec as Spec, "header", "branding").pieces.find((p) => p.id === "search")!.cell).toMatchObject({ w: 6, h: 2 });
    expect(no(free, { t: "resize", piece: search, w: 13, h: 1 })).toMatch(/fit/);
    expect(ok(foundation, { t: "resize", piece: search, w: 4, h: 1 }).spec.layout).toBeDefined();
    expect(no(lined, { t: "resize", piece: search, w: 2, h: 1 })).toMatch(/Place freely/);
  });
  it("align sets and clears line-up", () => {
    const a = ok(free, { t: "align", piece: search, x: "end", y: "center" }).spec as Spec;
    expect(slot(a, "header", "branding").pieces[2]!.cell).toMatchObject({ x: "end", y: "center" });
    const b = ok(a, { t: "align", piece: search, x: undefined }).spec as Spec;
    expect(slot(b, "header", "branding").pieces[2]!.cell!.x).toBeUndefined();
  });
  it("remove takes a piece out, in a grid and in a flow", () => {
    const r = ok(free, { t: "remove", piece: { ...ref("header", "branding"), id: "tagline" } });
    expect(ids(r.spec as Spec, "header", "branding")).toEqual(["boardname", "search"]);
    const f = ok(foundation, { t: "remove", piece: { ...ref("header", "info"), id: "staff" } });
    expect(ids(f.spec as Spec, "header", "info")).toEqual(["quicklinks"]);
  });
  it("hide keeps a piece's cell, show brings it back where it was", () => {
    const tag = { ...ref("header", "branding"), id: "tagline" };
    const h = ok(free, { t: "hide", piece: tag }).spec as Spec;
    expect(hiddenPieces(slot(h, "header", "branding")).map((p) => p.id)).toEqual(["tagline"]);
    expect(no(h, { t: "hide", piece: tag })).toMatch(/hidden already/);
    expect(ok(h, { t: "show", piece: tag }).spec).toEqual(free);
    const fh = ok(foundation, { t: "hide", piece: tag }).spec as Spec;
    expect(shownPieces(slot(fh, "header", "branding")).map((p) => p.id)).toEqual(["boardname", "search"]);
    expect(ok(fh, { t: "show", piece: tag }).spec).toEqual(foundation);
  });
  it("layer moves a grid piece forward and back, within range", () => {
    const f = ok(free, { t: "layer", piece: search, to: "forward" }).spec as Spec;
    expect(slot(f, "header", "branding").pieces[2]!.layer).toBe(1);
    const b = ok(f, { t: "layer", piece: search, to: "backward" }).spec as Spec;
    expect(b).toEqual(free);
    const back = ok(free, { t: "layer", piece: search, to: "back" }).spec as Spec;
    expect(slot(back, "header", "branding").pieces[2]!.layer).toBe(-1);
    expect(no(f, { t: "layer", piece: search, to: "front" })).toMatch(/on top/);
    expect(no(foundation, { t: "layer", piece: search, to: "forward" })).toMatch(/placed freely/);
  });
  it("finer doubles the columns and keeps every piece where it was", () => {
    const f = ok(free, { t: "finer", slot: ref("header", "branding") }).spec as Spec;
    const a = slot(f, "header", "branding");
    expect(a.grid!.cols).toBe(24);
    const before = slot(free, "header", "branding").pieces;
    expect(a.pieces.map((p) => p.cell)).toEqual(before.map((p) => ({ ...p.cell!, c: p.cell!.c * 2 - 1, w: p.cell!.w * 2 })));
    expect(no(f, { t: "finer", slot: ref("header", "branding") })).toMatch(/fine/);
    expect(no(foundation, { t: "finer", slot: ref("header", "branding") })).toMatch(/Place freely/);
  });
  it("lineUp keeps reading order, hidden pieces last, and marks the spot lined", () => {
    let s = ok(free, { t: "add", entry: { kind: "text", text: "Hello" }, target: { kind: "cell", slot: ref("header", "branding"), cell: { c: 1, w: 3, r: 4, h: 1 } } }).spec as Spec;
    s = ok(s, { t: "hide", piece: { ...ref("header", "branding"), id: "tagline" } }).spec as Spec;
    const r = ok(s, { t: "lineUp", slot: ref("header", "branding") });
    expect(slot(r.spec as Spec, "header", "branding")).toEqual({
      pieces: [{ id: "boardname", entry: "boardname" }, { id: "search", entry: "search" }, { id: "c1", entry: { kind: "text", text: "Hello" } }, { id: "tagline", entry: "tagline", hidden: true }],
      lined: true,
    });
    expect(no(lined, { t: "lineUp", slot: ref("header", "branding") })).toMatch(/already/);
  });
  it("box changes settings, rescales columns and refuses out of range", () => {
    const r = ok(free, { t: "box", slot: ref("header", "branding"), box: { cols: 6, gapX: 20 } }).spec as Spec;
    const a = slot(r, "header", "branding");
    expect(a.grid).toMatchObject({ cols: 6, gapX: 20 });
    for (const p of a.pieces) expect(p.cell!.c + p.cell!.w - 1).toBeLessThanOrEqual(6);
    expect(no(free, { t: "box", slot: ref("header", "branding"), box: { cols: 25 } })).toMatch(/range/);
    expect(no(lined, { t: "box", slot: ref("header", "branding"), box: { gapX: 4 } })).toMatch(/Place freely/);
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
    const side = withPart(foundation, "postRow", "postRow.side");
    const s = ok(side, { t: "settings", piece: { ...ref("postRow", "details"), id: "fields" }, settings: { hide: ["age"] } }).spec as Spec;
    expect(slot(s, "postRow", "details").pieces[1]!.settings).toEqual({ hide: ["age"] });
    expect(ok(s, { t: "settings", piece: { ...ref("postRow", "details"), id: "fields" }, settings: null }).spec).toEqual(side);
    expect(no(s, { t: "settings", piece: { ...ref("postRow", "details"), id: "fields" }, settings: { labels: { age: "<x>" } } })).toMatch(/label/);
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
    const p = spec.parts[section]!;
    for (const [name, def] of Object.entries(lib.parts[p.part]!.slots)) slots.push({ ref: ref(section, name), a: arrangementOf(spec, section, def, name), kinds: def.kinds });
  }
  const withPieces = slots.filter((s) => s.a.pieces.length);
  const from = pick(withPieces.length ? withPieces : slots);
  const piece: Piece | undefined = pick(from.a.pieces);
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
      return r() < 0.5 ? { t: "hide", piece: pref } : r() < 0.5 ? { t: "show", piece: { ...from.ref, id: hiddenPieces(from.a)[0]?.id ?? pref.id } } : { t: "layer", piece: pref, to: pick(["front", "back", "forward", "backward"] as const) };
    case 8:
      return r() < 0.4 ? { t: "freeUp", slot: from.ref } : r() < 0.6 ? { t: "finer", slot: from.ref } : { t: "lineUp", slot: from.ref };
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
        const errs = checkLayout(res.spec, lib);
        expect(errs, `step ${step} ${JSON.stringify(edit)}`).toEqual([]);
        if (step % 100 === 0) {
          const parsed = themeSpecSchema.safeParse(res.spec);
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

describe("fine rows (true drag and drop T2)", () => {
  const search = { ...ref("header", "branding"), id: "search" };
  const box = (s: Spec) => slot(s, "header", "branding");
  it("the first drop turns the box fine with the measured cells, then places the piece, as one edit", () => {
    const fine = { rows: 12, cells: [{ id: "boardname", cell: { c: 1, w: 6, r: 1, h: 6 } }, { id: "tagline", cell: { c: 1, w: 6, r: 7, h: 4 } }] };
    const r = ok(foundation, { t: "drop", piece: search, target: { kind: "cell", slot: ref("header", "branding"), cell: { c: 7, w: 6, r: 9, h: 5 }, fine } });
    const a = box(r.spec as Spec);
    expect(a.grid).toMatchObject({ fine: true, rows: 12 });
    expect(a.pieces.find((p) => p.id === "boardname")!.cell).toMatchObject({ r: 1, h: 6 });
    expect(a.pieces.find((p) => p.id === "tagline")!.cell).toMatchObject({ r: 7, h: 4 });
    expect(a.pieces.find((p) => p.id === "search")!.cell).toEqual({ c: 7, w: 6, r: 9, h: 5 });
    expect(checkLayout(r.spec as Spec, lib)).toEqual([]);
    expect(themeSpecSchema.safeParse(r.spec).success).toBe(true);
    // A box already fine ignores a second measurement.
    const again = ok(r.spec as Spec, { t: "resize", piece: search, w: 6, h: 9, fine: { rows: 3, cells: [{ id: "boardname", cell: { c: 1, w: 6, r: 2, h: 1 } }] } });
    expect(box(again.spec as Spec).pieces.find((p) => p.id === "boardname")!.cell).toMatchObject({ r: 1, h: 6 });
    expect(box(again.spec as Spec).grid!.rows).toBe(12);
  });
  it("a resize can carry the measurement too, and rows past the limit refuse", () => {
    const fine = { rows: 10, cells: [{ id: "search", cell: { c: 7, w: 6, r: 1, h: 5 } }] };
    const r = ok(foundation, { t: "resize", piece: search, w: 6, h: 8, fine });
    expect(box(r.spec as Spec).grid!.fine).toBe(true);
    expect(no(foundation, { t: "resize", piece: search, w: 6, h: 8, fine: { rows: 401, cells: [] } })).toMatch(/outside/);
  });
});
