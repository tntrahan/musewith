// Builds a Jcink skin XML from a theme spec and prints its check results.
// Run: npx tsx scripts/build-skin.ts library/specs/foundation.json samples/foundation-port.xml --test
// --test renames the skin "<name> TEST <date time>" so a test import never looks like the original.
import fs from "node:fs";
import path from "node:path";
import { renderJcinkSkin } from "../src/render/jcink";

const args = process.argv.slice(2);
const test = args.includes("--test");
const [specFile, outFile] = args.filter((a) => !a.startsWith("--"));
if (!specFile || !outFile) {
  console.error("Usage: npx tsx scripts/build-skin.ts <spec.json> <out.xml> [--test]");
  process.exit(1);
}
const spec = JSON.parse(fs.readFileSync(specFile, "utf8"));
if (test) {
  // Central US time, since that is where Tracey tests. Example: "Foundation TEST Nov 29 9:05 PM".
  const stamp = new Date().toLocaleString("en-US", {
    timeZone: "America/Chicago",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  spec.skinName = `${spec.skinName} TEST ${stamp.replace(",", "")}`;
}
const result = renderJcinkSkin(spec);
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, result.xml);
const hard = result.issues.filter((i) => !i.severity || i.severity === "hard");
const soft = result.issues.filter((i) => i.severity === "soft");
const advice = result.issues.filter((i) => i.severity === "advice");
console.log(`Wrote ${outFile} (${Math.round(result.xml.length / 1024)} KB) as skin "${spec.skinName}"`);
console.log(`Hard issues: ${hard.length}. Soft flags: ${soft.length}. Advice for the buyer: ${advice.length}.`);
for (const i of result.issues) console.log(`  [${i.severity ?? "hard"}] [${i.check}] ${i.message}`);
if (hard.length) process.exit(2);
