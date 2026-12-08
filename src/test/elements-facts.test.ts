import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { buildElements, ELEMENTS_FILE, elementsText } from "../spec/elements-node";

describe("library/elements.json (F5c)", () => {
  const facts = buildElements();
  it("is up to date (npx tsx scripts/build-scope.ts)", () => {
    expect(fs.readFileSync(ELEMENTS_FILE, "utf8")).toBe(elementsText(facts));
  });
  it("knows where elements fit, what holds slots, and what a script keeps in place", () => {
    // The post date prints post row macros only.
    expect(facts["postRow.foundation/post_row@0.1.1.0"]!.fits).toEqual(["post_row"]);
    // The small picture block's avatar works in the post row and the mini profile.
    expect(facts["foundation-head-avatar@0"]!.fits).toEqual(expect.arrayContaining(["post_row", "mini_profile"]));
    expect(facts["postRow.foundation/post_row@0.1"]!.inner).toEqual(["postRow.foundation/head"]);
    expect(facts["postRow.foundation/post_row@0.1"]!.hold).toBe(true);
    // A forum image frame is found from the row around it, so it stays in that row's slots.
    expect(facts["index.cards/forum_row@0.0"]!.stay).toEqual(["index.cards/main", "index.cards/side"]);
    // A hook whose root sits in another source (a block's card in a part template) is the
    // frame's to check, on the live page.
    expect(facts["fmc-name@0"]?.stay).toBeUndefined();
  });
});
