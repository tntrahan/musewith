// The address lock (src/render/address-lock.ts, editor rebuild plan M8).
// Run: npx tsx scripts/address-lock.ts           checks the library against the lock
//      npx tsx scripts/address-lock.ts --write   also appends new addresses to the lock
// It never rewrites or removes a locked address. A renamed element needs a rename in
// library/migrations.json (addressRenames).

import fs from "node:fs";
import { addressRenames, libraryAddresses, lockProblems, type AddressLock } from "../src/render/address-lock";

const LIB = "library";
const FILE = "library/addresses.lock.json";

const lock: AddressLock = fs.existsSync(FILE) ? (JSON.parse(fs.readFileSync(FILE, "utf8")) as AddressLock) : {};
const now = libraryAddresses(LIB);
const problems = lockProblems(lock, now, addressRenames(LIB));
const added = Object.keys(now).filter((a) => !(a in lock));

for (const p of problems) console.log(`LOCK ${p}`);
if (process.argv.includes("--write")) {
  if (problems.length) {
    console.log("Fix the problems above first. The lock was not written.");
    process.exit(1);
  }
  const next = { ...lock };
  for (const a of added) next[a] = now[a]!;
  const sorted = Object.fromEntries(Object.entries(next).sort(([a], [b]) => (a < b ? -1 : 1)));
  fs.writeFileSync(FILE, JSON.stringify(sorted, null, 1) + "\n");
  console.log(`Added ${added.length} addresses. The lock holds ${Object.keys(sorted).length}.`);
} else {
  console.log(`${Object.keys(lock).length} locked, ${added.length} new, ${problems.length} problems.`);
}
process.exit(problems.length ? 1 : 0);
