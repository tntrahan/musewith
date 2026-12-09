// Builds a skin's download package into a folder and prints its check results (CLAUDE.md
// section 13, "Package contents"). A skin with a hard issue is not written.
// Run: npx tsx scripts/build-package.ts library/specs/foundation.json <out dir>
import fs from "node:fs";
import path from "node:path";
import { buildPackage } from "../src/render/package";

const [specFile, outDir] = process.argv.slice(2);
if (!specFile || !outDir) {
  console.error("Usage: npx tsx scripts/build-package.ts <spec.json> <out dir>");
  process.exit(1);
}
const pkg = buildPackage(JSON.parse(fs.readFileSync(specFile, "utf8")));
const hard = pkg.issues.filter((i) => !i.severity || i.severity === "hard");
for (const i of pkg.issues) console.log(`  [${i.severity ?? "hard"}] [${i.check}] ${i.message}`);
if (hard.length) {
  console.error(`Not written: ${hard.length} hard issue(s).`);
  process.exit(2);
}
fs.mkdirSync(outDir, { recursive: true });
for (const [name, body] of Object.entries(pkg.files)) fs.writeFileSync(path.join(outDir, name), body);
console.log(`Wrote ${Object.keys(pkg.files).length} files to ${outDir}`);
