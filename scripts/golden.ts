// Golden fingerprints for every spec in library/specs (editor rebuild, M0).
// Check: npx tsx scripts/golden.ts          (lists specs whose output changed, exits 1)
// Save:  npx tsx scripts/golden.ts --write  (only when a change to the output is intended)
// The test src/test/golden.test.ts runs the same check.
import fs from "node:fs";
import { GOLDEN_DIR, goldenOf, goldenPath, specFiles } from "../src/test/golden-hash";

const write = process.argv.includes("--write");
fs.mkdirSync(GOLDEN_DIR, { recursive: true });
let changed = 0;
for (const file of specFiles()) {
  const now = goldenOf(file);
  const text = JSON.stringify(now, null, 2) + "\n";
  const old = fs.existsSync(goldenPath(file)) ? fs.readFileSync(goldenPath(file), "utf8") : "";
  if (old === text) continue;
  changed++;
  if (write) fs.writeFileSync(goldenPath(file), text);
  console.log(`${write ? "wrote" : "changed"} ${file}`);
}
console.log(`${changed} of ${specFiles().length} specs ${write ? "written" : "changed"}.`);
if (!write && changed) process.exit(1);
