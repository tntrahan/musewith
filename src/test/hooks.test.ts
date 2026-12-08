import { describe, expect, it } from "vitest";
import path from "node:path";
import { hookInventory, loadHooks } from "../render/hook-inventory";

const LIB = path.join(__dirname, "..", "..", "library");

describe("script hooks (F5a)", () => {
  it("library/hooks.json covers every selector a skin script uses", () => {
    const listed = new Set(loadHooks(LIB).map((h) => h.selector));
    const missing = hookInventory(LIB).filter((u) => !listed.has(u.selector)).map((u) => `${u.file}:${u.line} ${u.call}(${u.selector})`);
    expect(missing, "Add these to library/hooks.json with the root they must stay inside").toEqual([]);
  });

  it("lists no selector twice and nothing no script uses", () => {
    const used = new Set(hookInventory(LIB).map((u) => u.selector));
    const hooks = loadHooks(LIB).map((h) => h.selector);
    expect(hooks.length).toBe(new Set(hooks).size);
    expect(hooks.filter((s) => !used.has(s))).toEqual([]);
  });
});
