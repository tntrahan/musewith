// Writes library/scope.json: for every block, the Jcink templates it fits, the macros and fields
// it prints, whether it can be copied, and any macro the catalog does not know (free placement
// plan 5.3). Run after changing a block, library/jcink/macros.json or library/jcink/meanings.json:
//   npx tsx scripts/build-scope.ts
// src/test/scope.test.ts fails while the committed file is out of date.
import fs from "node:fs";
import { buildScope, SCOPE_FILE, scopeText } from "../src/spec/scope-node";

const scope = buildScope();
fs.writeFileSync(SCOPE_FILE, scopeText(scope));
const unknown = Object.entries(scope).filter(([, s]) => s.unknown.length);
const moved = Object.values(scope).filter((s) => s.fits.length > 1).length;
console.log(`${Object.keys(scope).length} blocks written to ${SCOPE_FILE}. ${moved} fit more than one template.`);
if (unknown.length) {
  console.log("Macros the catalog does not list for the block's home template (the block stays home, check them):");
  for (const [id, s] of unknown) console.log(`  ${id}: ${s.unknown.join(", ")}`);
}

// library/elements.json: what the editor knows about every library element (F5c).
import { buildElements, ELEMENTS_FILE, elementsText } from "../src/spec/elements-node";
const facts = buildElements();
fs.writeFileSync(ELEMENTS_FILE, elementsText(facts));
const list = Object.values(facts);
console.log(`${list.length} elements written to ${ELEMENTS_FILE}. ${list.filter((f) => f.movable).length} movable, ${list.filter((f) => f.stay).length} held by a script, ${list.filter((f) => f.fits.length > 1).length} fit more than one template.`);
