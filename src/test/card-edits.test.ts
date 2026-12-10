// Card canvases (L2, src/spec/card.ts, src/editor/canvas-edits.ts): a post's zones are made on
// the first edit, pieces move between zones, live words stay in columns and clear of other
// pieces, Jcink's post text stays, and the paid skin prints the card with Jcink's pieces.

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applyEdit, type Edit } from "../editor/edits";
import { loadLibraryIndex } from "../editor/library-index-node";
import { migrate } from "../spec/migrate";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";
import { renderJcinkSkin } from "../render/jcink";
import { cardReady } from "../spec/card";
import { carried, isPanel } from "../spec/canvas";
import { buildPack } from "../preview/pack";
import { composePreview } from "../preview/compose";
import { parseTree, printTree } from "../render/tree";
import { findByClass } from "../render/canvas";

const lib = loadLibraryIndex();
const PART = "postRow.foundation";
const base = (): ThemeSpec => {
  const raw = JSON.parse(readFileSync("library/specs/foundation.json", "utf8"));
  raw.parts.postRow = { part: PART, modifiers: {} };
  return parseThemeSpec(migrate(raw, lib).spec);
};
const run = (spec: ThemeSpec, edit: Edit) => applyEdit(spec, edit, lib);
const ok = (spec: ThemeSpec, edit: Edit): ThemeSpec => {
  const r = run(spec, edit);
  if (!r.ok) throw new Error(r.reason);
  return r.spec;
};
const zone = (z: string) => ({ section: "postRow" as const, slot: z });
const pieceIn = (s: ThemeSpec, z: string, id: string) => s.layout?.canvases?.[`${PART}/${z}`]?.pieces.find((p) => p.id === id);
// The frame sends the dragged piece's own size with the spot.
const cell = (z: string, c: number, r: number, w = 1, h = 1) => ({ kind: "cell" as const, slot: zone(z), cell: { c, r, w, h } });

describe.skipIf(!cardReady("postRow.foundation"))("card canvases (L2)", () => {
  it("has starting zones in the library", () => {
    for (const z of ["top", "c1", "c2", "bottom"]) expect(lib.canvases?.[`${PART}/${z}`], z).toBeTruthy();
    const widths = ["c1", "c2"].map((z) => lib.canvases![`${PART}/${z}`]!.cols!);
    expect(widths.reduce((a, b) => a + b, 0)).toBe(48);
  });

  it("makes every zone on the first edit and moves a piece between zones, keeping its size", () => {
    const s0 = base();
    const was = lib.canvases![`${PART}/top`]!.pieces.find((p) => p.id === "date")!.frame;
    const s1 = ok(s0, { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 3, 1, was.w, was.h) });
    expect(pieceIn(s1, "top", "date")).toBeUndefined();
    expect(pieceIn(s1, "bottom", "date")?.frame).toMatchObject({ x: 2, w: was.w, h: was.h });
    for (const z of ["top", "c1", "c2", "bottom"]) expect(s1.layout?.canvases?.[`${PART}/${z}`], z).toBeTruthy();
    expect(s1.layout?.boxes[`slot:${PART}/head`]).toBeUndefined();
    const out = renderJcinkSkin(s1);
    expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
    const row = Object.fromEntries(out.skin.templates).post_row!;
    expect(row).toContain("data-mw-card");
    expect(row.match(/id="pid_/g)?.length).toBe(1);
    expect(row).toContain("<a name='entry<!-- |pid| -->'></a>");
    expect(row.indexOf("<a name='entry")).toBeLessThan(row.indexOf('id="pid_'));
  });

  it("keeps live words out of the bars", () => {
    const r = run(base(), { t: "drop", piece: { ...zone("c2"), id: "post" }, target: cell("top", 1, 1) });
    expect(r.ok).toBe(false);
  });

  it("never deletes the post text", () => {
    const r = run(base(), { t: "remove", piece: { ...zone("c2"), id: "post" } });
    expect(r.ok).toBe(false);
  });

  it("moves a drop on the post text to the first row below it", () => {
    const s = ok(base(), { t: "drop", piece: { ...zone("bottom"), id: "quote" }, target: cell("c2", 2, 1) });
    const post = pieceIn(s, "c2", "post")!.frame;
    expect(pieceIn(s, "c2", "quote")!.frame.y).toBe(post.y + post.h);
  });

  it("prints the post text's last row as the only growing row in its column", () => {
    const s = ok(base(), { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 3, 1) });
    const row = Object.fromEntries(renderJcinkSkin(s).skin.templates).post_row!;
    expect(row).toMatch(/mw-zone-c2[^>]*grid-template-rows:[^;"]*minmax\(8px, auto\)/);
    expect(row).not.toMatch(/mw-zone-top[^>]*grid-template-rows/);
  });

  it("brings the slots back on reset", () => {
    const s1 = ok(base(), { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 3, 1) });
    const s2 = ok(s1, { t: "reset", slot: zone("top") });
    expect(Object.keys(s2.layout?.canvases ?? {}).filter((k) => k.startsWith(PART))).toEqual([]);
  });

  // L2c: zones change only on purpose.
  const zones = (s: ThemeSpec) => Object.keys(s.layout?.canvases ?? {}).filter((k) => k.startsWith(`${PART}/`)).map((k) => k.slice(PART.length + 1)).sort();
  const widthOf = (s: ThemeSpec, z: string) => s.layout!.canvases![`${PART}/${z}`]!.cols ?? 48;
  const zoneOp = (op: Extract<Edit, { t: "zone" }>["op"]): Edit => ({ t: "zone", section: "postRow", op });

  it("adds a column that shares the widest one, up to three, and the paid skin prints it", () => {
    const s1 = ok(base(), zoneOp({ op: "addColumn" }));
    expect(zones(s1)).toEqual(["bottom", "c1", "c2", "c3", "top"]);
    expect(widthOf(s1, "c1") + widthOf(s1, "c2") + widthOf(s1, "c3")).toBe(48);
    expect(widthOf(s1, "c3")).toBeGreaterThanOrEqual(8);
    const row = Object.fromEntries(renderJcinkSkin(s1).skin.templates).post_row!;
    expect(row).toContain("mw-zone-c3");
    expect(run(s1, zoneOp({ op: "addColumn" })).ok).toBe(false);
  });

  it("removes a column, its pieces move to the one beside it", () => {
    const s1 = ok(base(), zoneOp({ op: "removeColumn", zone: "c1" }));
    expect(zones(s1)).toEqual(["bottom", "c2", "top"]);
    expect(widthOf(s1, "c2")).toBe(48);
    const post = pieceIn(s1, "c2", "post")!;
    const mini = pieceIn(s1, "c2", "miniprofile")!;
    expect(mini.frame.y).toBeGreaterThanOrEqual(post.frame.y + post.frame.h);
    expect(run(s1, zoneOp({ op: "removeColumn", zone: "c2" })).ok).toBe(false);
  });

  it("moves the edge between columns, each keeps at least 8 of 48", () => {
    const s0 = ok(base(), zoneOp({ op: "width", zone: "c1", cols: 16 }));
    expect([widthOf(s0, "c1"), widthOf(s0, "c2")]).toEqual([16, 32]);
    const s1 = ok(s0, zoneOp({ op: "width", zone: "c2", cols: 44 }));
    expect([widthOf(s1, "c1"), widthOf(s1, "c2")]).toEqual([8, 40]);
    for (const p of s1.layout!.canvases![`${PART}/c1`]!.pieces) expect(p.frame.x + p.frame.w).toBeLessThanOrEqual(8);
  });

  it("hides only an empty bar and shows it again", () => {
    expect(run(base(), zoneOp({ op: "bar", bar: "top", show: false })).ok).toBe(false);
    let s = base();
    for (const id of ["name", "portrait", "date"]) {
      const r = run(s, { t: "drop", piece: { ...zone("top"), id }, target: cell("bottom", 1, 20, 4, 2) });
      if (r.ok) s = r.spec;
      else s = ok(s, { t: "hide", piece: { ...zone("top"), id } });
    }
    const hidden = ok(s, zoneOp({ op: "bar", bar: "top", show: false }));
    expect(zones(hidden)).not.toContain("top");
    const back = ok(hidden, zoneOp({ op: "bar", bar: "top", show: true }));
    expect(zones(back)).toContain("top");
    expect(renderJcinkSkin(back).issues.filter((i) => i.severity === "hard")).toEqual([]);
  });
});

// L2d: the mini profile is its own zone, in its own template, 12 columns, made on its own first edit.
describe.skipIf(!cardReady("postRow.foundation"))("the mini profile zone (L2d)", () => {
  const zones = (s: ThemeSpec) => Object.keys(s.layout?.canvases ?? {}).filter((k) => k.startsWith(`${PART}/`)).map((k) => k.slice(PART.length + 1)).sort();
  it("has a 12 column starting zone with the portrait on top", () => {
    const m = lib.canvases?.[`${PART}/mini`];
    expect(m?.cols).toBe(12);
    expect(m?.pieces[0]).toMatchObject({ id: "portrait", frame: { x: 0, y: 0, w: 12 } });
  });
  it("converts alone: a post edit leaves the mini profile as it was, and a mini edit leaves the post", () => {
    const post = ok(base(), { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 3, 1) });
    expect(post.layout?.canvases?.[`${PART}/mini`]).toBeUndefined();
    const was = lib.canvases![`${PART}/mini`]!.pieces.find((p) => p.id === "stats")!.frame;
    const mini = ok(base(), { t: "drop", piece: { ...zone("mini"), id: "stats" }, target: cell("mini", 1, 1, was.w, was.h) });
    expect(zones(mini)).toEqual(["mini"]);
    expect(pieceIn(mini, "mini", "stats")?.frame).toMatchObject({ x: 0, y: 0, w: was.w, h: was.h });
    expect(mini.layout?.canvases?.[`${PART}/mini`]?.cols).toBe(12);
    const both = ok(mini, { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 3, 1) });
    expect(zones(both)).toEqual(["bottom", "c1", "c2", "mini", "top"]);
    expect(pieceIn(both, "mini", "stats")?.frame).toMatchObject({ x: 0, y: 0 });
  });
  it("the paid skin prints the mini profile's zone in its own template, the post untouched", () => {
    const s = ok(base(), { t: "drop", piece: { ...zone("mini"), id: "stats" }, target: cell("mini", 1, 1) });
    const out = renderJcinkSkin(s);
    expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
    const t = Object.fromEntries(out.skin.templates);
    expect(t.mini_profile).toContain("mw-zone-mini");
    expect(t.mini_profile).toContain("<!-- |avatar| -->");
    expect(t.post_row).not.toContain("mw-zone-");
    const plain = Object.fromEntries(renderJcinkSkin(base()).skin.templates);
    expect(t.post_row).toBe(plain.post_row);
  });
  it("the preview prints the mini profile's zone in every post, with the post's slots as they were", () => {
    const s = ok(base(), { t: "drop", piece: { ...zone("mini"), id: "stats" }, target: cell("mini", 1, 1) });
    const pack = buildPack();
    const html = composePreview(s, { base: pack.base, page: pack.pages.topic, parts: pack.parts }, "topic", { markPieces: true }).html;
    const posts = html.match(/<a name='entry/g)?.length ?? html.match(/data-mw-piece="postRow\/c2\/post"|data-mw-kind="post"/g)?.length ?? 0;
    const minis = html.match(/data-mw-canvas="postRow\/mini"/g)?.length ?? 0;
    expect(minis).toBeGreaterThan(1);
    expect(html.match(/data-mw-piece="postRow\/mini\/stats"/g)?.length).toBe(minis);
    expect(html).not.toContain("<mw-slotset");
    expect(posts).toBeGreaterThan(0);
  }, 60_000);
  it("moves a piece between the post and the mini profile only where its macros work", () => {
    // Profile fields work in both templates. The Quote button works only in the post.
    const r = run(base(), { t: "drop", piece: { ...zone("bottom"), id: "quote" }, target: cell("mini", 1, 1) });
    expect(r.ok ? "" : r.reason).toMatch(/Can't go here/);
    const s = ok(base(), { t: "drop", piece: { ...zone("mini"), id: "fields" }, target: cell("c2", 1, 20, 36, 4) });
    expect(pieceIn(s, "c2", "fields")).toBeTruthy();
    expect(pieceIn(s, "mini", "fields")).toBeUndefined();
    expect(renderJcinkSkin(s).issues.filter((i) => i.severity === "hard")).toEqual([]);
  });
});

// The other post row parts as cards: Side, Top and Editorial keep their header, body and footer
// as zones. Their side options reorder the mini profile's column in CSS that prints only once the
// buyer's zones exist.
describe("other post row cards", () => {
  const of = (part: string, modifiers: Record<string, unknown> = {}): ThemeSpec => {
    const raw = JSON.parse(readFileSync("library/specs/foundation.json", "utf8"));
    raw.parts.postRow = { part, modifiers };
    return parseThemeSpec(migrate(raw, lib).spec);
  };
  const date = (part: string) => lib.canvases![`${part}/top`]!.pieces.find((p) => p.id === "date")!.frame;
  for (const part of ["postRow.side", "postRow.top", "postRow.editorial"]) {
    it(`${part}: the first edit makes its zones, and the paid skin prints the post text once`, () => {
      expect(cardReady(part)).toBe(true);
      const d = date(part);
      const s = ok(of(part), { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 1, 1, d.w, d.h) });
      const made = Object.keys(s.layout?.canvases ?? {}).filter((k) => k.startsWith(`${part}/`)).map((k) => k.slice(part.length + 1)).sort();
      expect(made).not.toContain("mini");
      expect(made).toEqual(expect.arrayContaining(["bottom", "c1", "top"]));
      const out = renderJcinkSkin(s);
      expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
      const row = Object.fromEntries(out.skin.templates).post_row!;
      expect(row.match(/id="pid_/g)?.length).toBe(1);
      expect(row).toContain("<a name='entry<!-- |pid| -->'></a>");
      const m = ok(s, { t: "drop", piece: { ...zone("mini"), id: "stats" }, target: cell("mini", 1, 1, 12, 2) });
      expect(Object.fromEntries(renderJcinkSkin(m).skin.templates).mini_profile).toContain("mw-zone-mini");
    });
  }
  it("prints the side option's column order only once the post has zones", () => {
    const plain = of("postRow.side", { side: "right" });
    expect(renderJcinkSkin(plain).skin.stylesheet).not.toContain("mw-zone-c1");
    const d = date("postRow.side");
    const s = ok(plain, { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 1, 1, d.w, d.h) });
    const css = renderJcinkSkin(s).skin.stylesheet;
    expect(css).toContain(".mw-postrow-side-right .mwp > .mw-card-body > .mw-zone-c1");
    expect(css).not.toContain("mw:card-zones");
  });
  it("postRow.icon: its details box sits in the column, and the first edit makes its zones", () => {
    const d = date("postRow.icon");
    const s = ok(of("postRow.icon"), { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 1, 1, d.w, d.h) });
    expect(s.layout!.canvases!["postRow.icon/c1"]!.pieces.map((p) => p.id).sort()).toEqual(["miniprofile", "post"]);
    const out = renderJcinkSkin(s);
    expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
    const row = Object.fromEntries(out.skin.templates).post_row!;
    expect(row.match(/id="pid_/g)?.length).toBe(1);
    expect(row.match(/<!-- \|mini_profile\| -->/g)?.length).toBe(1);
    expect(row).toContain("<summary>Character info</summary>");
  });
  it("postRow.dossier: its header and footer are panels in the post's column, and stay on its card", () => {
    expect(cardReady("postRow.dossier")).toBe(true);
    const c2 = lib.canvases!["postRow.dossier/c2"]!;
    expect(isPanel(c2.pieces.find((p) => p.id === "head")!)).toBe(true);
    expect(carried(c2, "head").sort()).toEqual(["date", "entrytab", "name"]);
    expect(carried(c2, "foot").sort()).toEqual(["delete", "edit", "quote", "report"]);
    const f = c2.pieces.find((p) => p.id === "date")!.frame;
    const s = ok(of("postRow.dossier", { side: "right" }), { t: "drop", piece: { ...zone("c2"), id: "date" }, target: cell("c2", f.x + 1, f.y + 1, f.w, f.h) });
    const out = renderJcinkSkin(s);
    expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
    const row = Object.fromEntries(out.skin.templates).post_row!;
    expect(row.match(/id="pid_/g)?.length).toBe(1);
    expect(row).toMatch(/<header data-mw-cp data-mw-panel [^>]*class="mwp-head"><\/header>/);
    expect(out.skin.stylesheet).toContain(".mw-postrow-side-right .mwd > .mw-card-body > .mw-zone-c1");
  });
  it("keeps the Editorial header's ornament divider", () => {
    const d = date("postRow.editorial");
    const s = ok(of("postRow.editorial"), { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 1, 1, d.w, d.h) });
    const row = Object.fromEntries(renderJcinkSkin(s).skin.templates).post_row!;
    const head = row.slice(row.indexOf('class="mwe-head"'), row.indexOf("</header>"));
    expect(head).toContain('class="mw-orn"');
  });
});

// A slot named like a canvas (an index part's "main") is still a slot: only the part's own
// canvases make a name a canvas (found while adding the mini profile's zone, L2d).
describe("slots named like canvases", () => {
  it("moves a piece inside the Rows index part's main slot", () => {
    const raw = JSON.parse(readFileSync("library/specs/foundation.json", "utf8"));
    raw.parts.index = { part: "index.rows", modifiers: {} };
    const s = parseThemeSpec(migrate(raw, lib).spec);
    const r = applyEdit(s, { t: "drop", piece: { section: "index", slot: "main", id: "forumtitle" }, target: { kind: "insert", slot: { section: "index", slot: "main" }, index: 2 } }, lib);
    if (!r.ok) throw new Error(r.reason);
    expect(r.spec.layout?.boxes["slot:index.rows/main"]?.pieces.map((p) => p.id)).toEqual(["description", "subforums", "forumtitle"]);
    expect(r.spec.layout?.canvases?.["index.rows/main"]).toBeUndefined();
  });
});

// The profile as a card (L3): the header is the top bar, the body's columns are zones, the
// profile's long words grow in their columns.
describe("profile cards (L3)", () => {
  const of = (part: string, modifiers: Record<string, unknown> = {}): ThemeSpec => {
    const raw = JSON.parse(readFileSync("library/specs/foundation.json", "utf8"));
    raw.parts.profile = { part, modifiers };
    return parseThemeSpec(migrate(raw, lib).spec);
  };
  const at = (z: string) => ({ section: "profile" as const, slot: z });
  const on = (z: string, c: number, r: number, w = 1, h = 1) => ({ kind: "cell" as const, slot: at(z), cell: { c, r, w, h } });
  const has = (s: ThemeSpec, part: string, z: string, id: string) => s.layout?.canvases?.[`${part}/${z}`]?.pieces.some((p) => p.id === id);
  for (const part of ["profile.single", "profile.split"]) {
    it(`${part}: the first edit makes its zones and the skin prints them`, () => {
      expect(cardReady(part)).toBe(true);
      const g = lib.canvases![`${part}/top`]!.pieces.find((p) => p.id === "group")!.frame;
      const s = ok(of(part), { t: "drop", piece: { ...at("top"), id: "group" }, target: on("top", 40, 1, g.w, g.h) });
      expect(has(s, part, "top", "group")).toBe(true);
      expect(s.layout!.canvases![`${part}/top`]!.pieces.find((p) => p.id === "group")!.frame.x).toBe(39);
      const out = renderJcinkSkin(s);
      expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
      const profile = Object.fromEntries(out.skin.templates).profile!;
      expect(profile).toContain("data-mw-card");
      expect(profile).toContain("mw-zone-c1");
      expect(profile.match(/<!-- \|avatar\| -->/g)?.length).toBeGreaterThan(0);
    });
  }
  for (const [part, z, id] of [["profile.cover", "c2", "pm"], ["profile.dossier", "c1", "pm"], ["profile.foundation", "c1", "pm"]] as const) {
    it(`${part}: the first edit makes its zones and the skin prints them`, () => {
      expect(cardReady(part)).toBe(true);
      const f = lib.canvases![`${part}/${z}`]!.pieces.find((p) => p.id === id)!.frame;
      const s = ok(of(part), { t: "drop", piece: { ...at(z), id }, target: on(z, 0, f.y, f.w, f.h) });
      expect(s.layout!.canvases![`${part}/${z}`]!.pieces.find((p) => p.id === id)!.frame.x).toBe(0);
      const out = renderJcinkSkin(s);
      expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
      const profile = Object.fromEntries(out.skin.templates).profile!;
      expect(profile).toContain("data-mw-card");
      expect(profile).toContain(`mw-zone-${z}`);
    });
  }
  it("profile.cover: its name card is a panel that carries the name, group, fields and quote", () => {
    const s = ok(of("profile.cover"), { t: "drop", piece: { ...at("c2"), id: "pm" }, target: on("c2", 0, 2, 5, 4) });
    const top = s.layout!.canvases!["profile.cover/top"]!;
    expect(isPanel(top.pieces.find((p) => p.id === "id")!)).toBe(true);
    expect(carried(top, "id").sort()).toEqual(["fields", "group", "name", "quoteline"]);
  });
  for (const [part, kept] of [["profile.tabbed", ["mwpf-tablist", "mwpf-body"]], ["profile.application", ["mwpa-wrap"]]] as const) {
    it(`${part}: the header becomes a zone, the tabs and sections stay whole after it with their slots`, () => {
      expect(cardReady(part)).toBe(true);
      const g = lib.canvases![`${part}/top`]!.pieces.find((p) => p.id === "group")!.frame;
      const s = ok(of(part), { t: "drop", piece: { ...at("top"), id: "group" }, target: on("top", 40, 1, g.w, g.h) });
      expect(Object.keys(s.layout!.canvases!).filter((k) => k.startsWith(part))).toEqual([`${part}/top`]);
      expect(has(s, part, "top", "about")).toBeFalsy();
      const out = renderJcinkSkin(s);
      expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
      const html = Object.fromEntries(out.skin.templates).profile!;
      expect(html).toContain("data-mw-card");
      expect(html).not.toContain("{{slot:");
      // The kept elements print after the header's zone, the about text inside them.
      const zone = html.indexOf("mw-zone-top");
      for (const cls of kept) expect(html.indexOf(`class="${cls}`), cls).toBeGreaterThan(zone);
      expect(html.indexOf("mwpf-facts")).toBeGreaterThan(html.indexOf(`class="${kept[0]}`));
    });
  }
  it("lists every slot inside a card's kept elements, and no other", () => {
    for (const id of ["profile.tabbed", "profile.application"]) {
      const m = JSON.parse(readFileSync(`library/parts/profile/${id.split(".")[1]}/part.json`, "utf8"));
      const tree = parseTree(readFileSync(`library/parts/profile/${id.split(".")[1]}/profile.html`, "utf8"), id);
      const inRest = (m.card.rest as string[]).flatMap((c) => [...printTree([findByClass(tree, c)!]).matchAll(/\{\{slot:([\w-]+)\}\}/g)].map((x) => x[1]));
      expect([...inRest].sort(), id).toEqual([...m.card.restSlots].sort());
    }
  });
  it("keeps the profile's long words out of the header", () => {
    const r = run(of("profile.single"), { t: "drop", piece: { ...at("c1"), id: "about" }, target: on("top", 1, 1, 12, 4) });
    expect(r.ok).toBe(false);
  });
  it("moves the about text to the Split profile's second column", () => {
    const s = ok(of("profile.split"), { t: "drop", piece: { ...at("c1"), id: "about" }, target: on("c2", 1, 40, 16, 4) });
    expect(has(s, "profile.split", "c2", "about")).toBe(true);
    expect(has(s, "profile.split", "c1", "about")).toBe(false);
  });
  it("leaves the paid skin as it was before the first edit", () => {
    const html = Object.fromEntries(renderJcinkSkin(of("profile.split")).skin.templates).profile!;
    expect(html).not.toContain("data-mw-card");
  });
  it("shows the profile page's zones in the preview before any edit", () => {
    const pack = buildPack();
    const html = composePreview(of("profile.split"), { base: pack.base, page: pack.pages.profile, parts: pack.parts }, "profile", { markPieces: true }).html;
    for (const z of ["top", "c1", "c2"]) expect(html, z).toContain(`data-mw-canvas="profile/${z}"`);
  }, 60000);
});

// The forum row as a card (L4): one zone, the row's own outer element, inside its category.
describe("forum row cards (L4)", () => {
  const of = (part: string): ThemeSpec => {
    const raw = JSON.parse(readFileSync("library/specs/foundation.json", "utf8"));
    raw.parts.index = { part, modifiers: {} };
    return parseThemeSpec(migrate(raw, lib).spec);
  };
  const at = { section: "index" as const, slot: "c1" };
  const on = (c: number, r: number, w = 1, h = 1) => ({ kind: "cell" as const, slot: at, cell: { c, r, w, h } });
  const zoneOf = (s: ThemeSpec, part: string) => s.layout!.canvases![`${part}/c1`]!;
  for (const part of ["index.foundation", "index.cards", "index.contents", "index.feature", "index.grid", "index.rows"]) {
    it(`${part}: the first edit makes its card, and the skin prints it`, () => {
      expect(cardReady(part)).toBe(true);
      const f = lib.canvases![`${part}/c1`]!.pieces.find((p) => p.id === "lastpost")!.frame;
      const s = ok(of(part), { t: "drop", piece: { ...at, id: "lastpost" }, target: on(f.x + 1, f.y + 30, f.w, f.h) });
      expect(zoneOf(s, part).pieces.find((p) => p.id === "lastpost")!.frame.y).toBeGreaterThan(f.y);
      const out = renderJcinkSkin(s);
      expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
      const row = Object.fromEntries(out.skin.templates).forum_row!;
      expect(row).toContain("data-mw-card");
      expect(row).toContain("mw-zone-c1");
    });
  }
  it("leaves Jcink Default's table row as slots", () => {
    expect(cardReady("index.jcink")).toBe(false);
  });
  it("prints each forum row on the index page as its own card", () => {
    const s = ok(of("index.rows"), { t: "phoneHide", piece: { ...at, id: "lastpost" }, hide: true });
    const pack = buildPack();
    const html = composePreview(s, { base: pack.base, page: pack.pages.index, parts: pack.parts }, "index", { markPieces: true }).html;
    const cards = html.match(/<[a-z]+ data-mw-card/g)?.length ?? 0;
    const titles = html.match(/data-mw-piece="index\/c1\/forumtitle"/g)?.length ?? 0;
    expect(cards).toBeGreaterThan(1);
    expect(cards).toBe(titles);
  }, 60000);
  it("splits Last post into its parts on the card", () => {
    const s = ok(of("index.rows"), { t: "split", piece: { ...at, id: "lastpost" } });
    const ids = zoneOf(s, "index.rows").pieces.map((p) => p.id);
    expect(ids).not.toContain("lastpost");
    expect(ids.filter((id) => id.startsWith("last")).length).toBeGreaterThan(1);
  });
  it("moves a piece up on phones and keeps its desktop place", () => {
    const before = lib.canvases!["index.rows/c1"]!.pieces.find((p) => p.id === "lastpost")!.frame;
    const s = ok(of("index.rows"), { t: "phoneOrder", piece: { ...at, id: "lastpost" }, dir: "up" });
    const p = zoneOf(s, "index.rows").pieces.find((q) => q.id === "lastpost")!;
    expect(p.frame).toEqual(before);
    expect(p.phone?.order).toBeDefined();
    const back = ok(s, { t: "phoneOrder", piece: { ...at, id: "lastpost" }, dir: "down" });
    expect(zoneOf(back, "index.rows").pieces.every((q) => q.phone?.order === undefined)).toBe(true);
  });
});

describe("topic row cards (L5)", () => {
  const of = (part: string): ThemeSpec => {
    const raw = JSON.parse(readFileSync("library/specs/foundation.json", "utf8"));
    raw.parts.topicList = { part, modifiers: {} };
    return parseThemeSpec(migrate(raw, lib).spec);
  };
  const at = { section: "topicList" as const, slot: "c1" };
  const on = (c: number, r: number, w = 1, h = 1) => ({ kind: "cell" as const, slot: at, cell: { c, r, w, h } });
  const zoneOf = (s: ThemeSpec, part: string) => s.layout!.canvases![`${part}/c1`]!;
  for (const part of ["topicList.cards", "topicList.compact", "topicList.foundation", "topicList.timeline"]) {
    it(`${part}: the first edit makes its card, and the skin prints it`, () => {
      expect(cardReady(part)).toBe(true);
      const f = lib.canvases![`${part}/c1`]!.pieces.find((p) => p.id === "lastpost")!.frame;
      const s = ok(of(part), { t: "drop", piece: { ...at, id: "lastpost" }, target: on(f.x, f.y + 30, f.w, f.h) });
      expect(zoneOf(s, part).pieces.find((p) => p.id === "lastpost")!.frame.y).toBeGreaterThan(f.y);
      const out = renderJcinkSkin(s);
      expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
      const row = Object.fromEntries(out.skin.templates).topic_row!;
      expect(row).toContain("data-mw-card");
      expect(row).toContain("mw-zone-c1");
    });
  }
  it("leaves Jcink Default's table row as slots", () => {
    expect(cardReady("topicList.jcink")).toBe(false);
  });
  it("keeps the timeline's avatar marker and moderator box beside the card's body", () => {
    const s = ok(of("topicList.timeline"), { t: "phoneHide", piece: { ...at, id: "lastpost" }, hide: true });
    const row = Object.fromEntries(renderJcinkSkin(s).skin.templates).topic_row!;
    expect(row).toContain("<!-- |last_poster_avatar| -->");
    expect(row).toContain("<!-- |mod_checkbox| -->");
    expect(row.indexOf("mtt-marker")).toBeLessThan(row.indexOf("mw-card-body"));
  });
});

describe("member list cards (L6)", () => {
  const of = (part: string): ThemeSpec => {
    const raw = JSON.parse(readFileSync("library/specs/foundation.json", "utf8"));
    raw.parts.memberList = { part, modifiers: {} };
    return parseThemeSpec(migrate(raw, lib).spec);
  };
  const at = { section: "memberList" as const, slot: "c1" };
  const on = (c: number, r: number, w = 1, h = 1) => ({ kind: "cell" as const, slot: at, cell: { c, r, w, h } });
  for (const part of ["memberList.foundation", "memberList.playbill", "memberList.portraits"]) {
    it(`${part}: the first edit makes its card, and the skin prints it`, () => {
      expect(cardReady(part)).toBe(true);
      const f = lib.canvases![`${part}/c1`]!.pieces.find((p) => p.id === "stats")!.frame;
      const s = ok(of(part), { t: "drop", piece: { ...at, id: "stats" }, target: on(f.x, f.y + 30, f.w, f.h) });
      expect(s.layout!.canvases![`${part}/c1`]!.pieces.find((p) => p.id === "stats")!.frame.y).toBeGreaterThan(f.y);
      const out = renderJcinkSkin(s);
      expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
      const row = Object.fromEntries(out.skin.templates).memberlist_row!;
      expect(row).toContain("data-mw-card");
      expect(row).toContain("mw-zone-c1");
    });
  }
  it("leaves the table rows as slots", () => {
    expect(cardReady("memberList.table")).toBe(false);
    expect(cardReady("memberList.jcink")).toBe(false);
  });
});

describe("board stats cards (L7)", () => {
  const of = (part: string): ThemeSpec => {
    const raw = JSON.parse(readFileSync("library/specs/foundation.json", "utf8"));
    raw.parts.boardStats = { part, modifiers: {} };
    return parseThemeSpec(migrate(raw, lib).spec);
  };
  const at = { section: "boardStats" as const, slot: "c1" };
  for (const part of ["boardStats.gazette", "boardStats.medallions", "boardStats.strip", "boardStats.widget"]) {
    it(`${part}: the first edit makes its card, and the skin prints it`, () => {
      expect(cardReady(part)).toBe(true);
      const s = ok(of(part), { t: "phoneHide", piece: { ...at, id: "newest" }, hide: true });
      expect(s.layout!.canvases![`${part}/c1`]!.pieces.find((p) => p.id === "newest")!.phone?.hide).toBe(true);
      const out = renderJcinkSkin(s);
      expect(out.issues.filter((i) => i.severity === "hard")).toEqual([]);
      const t = Object.fromEntries(out.skin.templates).board_stats!;
      expect(t).toContain("data-mw-card");
      expect(t).toContain("mw-zone-c1");
    });
  }
  it("leaves Jcink Default's board stats as slots", () => {
    expect(cardReady("boardStats.jcink")).toBe(false);
  });

  it("gives Foundation's board stats card its box as a panel the blocks sit on", () => {
    expect(cardReady("boardStats.foundation")).toBe(true);
    const c = lib.canvases!["boardStats.foundation/c1"]!;
    const box = c.pieces.find((p) => p.id === "blocks")!;
    expect(isPanel(box)).toBe(true);
    expect(carried(c, "blocks").sort()).toEqual(["activity", "onlinelist", "onlinetoday", "statlinks"]);
  });
});
