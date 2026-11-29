// Builds a Jcink skin XML from a theme spec and prints its check results.
// Run: npx tsx scripts/build-skin.ts library/specs/foundation.json samples/foundation-port.xml
import fs from "node:fs";
import path from "node:path";
import { renderJcinkSkin } from "../src/render/jcink";

const [specFile, outFile] = process.argv.slice(2);
if (!specFile || !outFile) {
  console.error("Usage: npx tsx scripts/build-skin.ts <spec.json> <out.xml>");
  process.exit(1);
}
const result = renderJcinkSkin(JSON.parse(fs.readFileSync(specFile, "utf8")));
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, result.xml);
const hard = result.issues.filter((i) => i.severity !== "soft");
const soft = result.issues.filter((i) => i.severity === "soft");
console.log(`Wrote ${outFile} (${Math.round(result.xml.length / 1024)} KB)`);
console.log(`Hard issues: ${hard.length}. Soft flags: ${soft.length}.`);
for (const i of result.issues) console.log(`  [${i.severity ?? "hard"}] [${i.check}] ${i.message}`);
if (hard.length) process.exit(2);
