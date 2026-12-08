// The uniqueness score compares layouts by boxes and regions (free placement F10). A section's
// layout counts its slot boxes, the library elements moved or hidden in its templates, and where
// its containers sit on the page. The weights stay as CLAUDE.md section 13 sets them.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { applyEdit, type Edit, type EditableSpec } from "../editor/edits";
import { migrate } from "../spec/migrate";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";
import { compareSpecs } from "../uniqueness/score";

const lib = loadLibraryIndex();
const foundation = () => migrate(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")), lib).spec as unknown as EditableSpec;
const edited = (e: Edit): ThemeSpec => {
  const r = applyEdit(foundation(), e, lib);
  if (!r.ok) throw new Error(r.reason);
  return parseThemeSpec(r.spec);
};
const changed = (r: ReturnType<typeof compareSpecs>) => Object.entries(r.layout).filter(([, v]) => v > 0).map(([k]) => k);

describe("uniqueness by boxes and regions (F10)", () => {
  it("the same skin scores 0", () => {
    expect(compareSpecs(parseThemeSpec(foundation()), parseThemeSpec(foundation())).total).toBe(0);
  });
  it("a library element hidden in the post row counts for the post row only", () => {
    const r = compareSpecs(parseThemeSpec(foundation()), edited({ t: "hideEl", el: "postRow.foundation/post_row@0.1.1.0" }));
    expect(changed(r)).toEqual(["postRow"]);
  });
  it("the header moved to another region counts for the header", () => {
    const r = compareSpecs(parseThemeSpec(foundation()), edited({ t: "region", container: "header", region: "under", index: 0 }));
    expect(changed(r)).toContain("header");
    expect(changed(r)).not.toContain("postRow");
  });
  it("a phone rule counts as a box change", () => {
    const start = foundation();
    const head = lib.parts[start.parts.postRow!.part]!.slots.head!.default[0]!;
    const r = compareSpecs(parseThemeSpec(start), edited({ t: "phoneHide", piece: { section: "postRow", slot: "head", id: head }, hide: true }));
    expect(changed(r)).toEqual(["postRow"]);
  });
});
