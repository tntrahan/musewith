import { describe, expect, it } from "vitest";
import { diffPage, diffShots } from "../../scripts/visual-diff";

describe("visual diff against the last good run (soft flag)", () => {
  const before = { a: { file: "img/a.jpg", hash: "1" }, b: { file: "img/b.jpg", hash: "2" }, c: { file: "img/c.jpg", hash: "3" } };
  const after = { a: { file: "img/a.jpg", hash: "1" }, b: { file: "img/a.jpg", hash: "9" }, d: { file: "img/d.jpg", hash: "4" } };

  it("lists changed, new and gone shots by name", () => {
    expect(diffShots(before, after)).toEqual({ changed: ["b"], added: ["d"], gone: ["c"] });
  });

  it("shows the old picture beside the new one, even when the new one is a shared copy", () => {
    const html = diffPage(diffShots(before, after), after);
    expect(html).toContain('src="before/b.jpg"');
    expect(html).toContain('src="img/a.jpg" alt="Now"');
    expect(html).toContain("New shots (1)");
  });
});
