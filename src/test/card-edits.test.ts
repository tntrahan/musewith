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
const cell = (z: string, c: number, r: number) => ({ kind: "cell" as const, slot: zone(z), cell: { c, r, w: 1, h: 1 } });

describe.skipIf(!cardReady("postRow.foundation"))("card canvases (L2)", () => {
  it("has starting zones in the library", () => {
    for (const z of ["top", "c1", "c2", "bottom"]) expect(lib.canvases?.[`${PART}/${z}`], z).toBeTruthy();
    const widths = ["c1", "c2"].map((z) => lib.canvases![`${PART}/${z}`]!.cols!);
    expect(widths.reduce((a, b) => a + b, 0)).toBe(48);
  });

  it("makes every zone on the first edit and moves a piece between zones, keeping its size", () => {
    const s0 = base();
    const was = lib.canvases![`${PART}/top`]!.pieces.find((p) => p.id === "date")!.frame;
    const s1 = ok(s0, { t: "drop", piece: { ...zone("top"), id: "date" }, target: cell("bottom", 3, 1) });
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
});
