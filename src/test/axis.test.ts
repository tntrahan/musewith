// Editor rebuild M2: every slot says how its default pieces sit (scripts/slot-axis.ts measured
// them once, at build time). "Place freely" starts a spot's grid from it.
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { buildLibraryIndex, type ManifestLike } from "../editor/library-index";

const files = fs
  .readdirSync("library/parts")
  .flatMap((s) => fs.readdirSync(path.join("library/parts", s)).map((n) => path.join("library/parts", s, n, "part.json")))
  .filter((f) => fs.existsSync(f));

describe("slot axis", () => {
  it("every slot in library/parts has one", () => {
    const missing: string[] = [];
    for (const f of files) {
      const m = JSON.parse(fs.readFileSync(f, "utf8"));
      for (const [name, slot] of Object.entries(m.slots ?? {}) as [string, { axis?: string }][]) if (slot.axis !== "row" && slot.axis !== "column") missing.push(`${m.id}/${name}`);
    }
    expect(missing).toEqual([]);
  });
  it("every page zone has one", () => {
    const zones = JSON.parse(fs.readFileSync("library/base/zones/zones.json", "utf8")) as Record<string, { axis?: string }>;
    for (const [name, z] of Object.entries(zones)) expect([name, z.axis === "row" || z.axis === "column"]).toEqual([name, true]);
  });
  it("reaches the library index", () => {
    const lib = loadLibraryIndex();
    expect(lib.parts["postRow.foundation"]!.slots.foot!.axis).toBe("row");
    expect(lib.parts["postRow.foundation"]!.slots.mini!.axis).toBe("column");
    expect(lib.parts["header.hero"]!.slots.above!.axis).toMatch(/row|column/);
  });
  it("the browser builds the same index from the preview pack", () => {
    const dir = "site/skin-builder/preview/pack/parts";
    const manifests = fs.readdirSync(dir).map((f) => (JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as { manifest: ManifestLike }).manifest);
    const lib = loadLibraryIndex();
    const layouts = JSON.parse(fs.readFileSync("library/layouts.json", "utf8"));
    const canvases = JSON.parse(fs.readFileSync("library/canvases.json", "utf8"));
    expect({ ...buildLibraryIndex(manifests, lib.migrations, layouts, lib.scope, lib.elements), canvases }).toEqual(lib);
  });
});
