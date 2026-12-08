// Every spec's paid skin and preview must match its saved fingerprints (editor rebuild, M0).
// A failure means output changed. If the change is intended, save new hashes with
// `npx tsx scripts/golden.ts --write` and say in the commit which specs changed and why.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { goldenOf, goldenPath, specFiles } from "./golden-hash";

describe("golden fingerprints", () => {
  for (const file of specFiles()) {
    it(file, () => {
      expect(fs.existsSync(goldenPath(file)), `no fingerprints saved for ${file}`).toBe(true);
      const saved = JSON.parse(fs.readFileSync(goldenPath(file), "utf8"));
      expect(goldenOf(file)).toEqual(saved);
    }, 60000);
  }
});
