// Writes the capture skin for the test board. See src/mock/capture-skin.ts.
// Run: npx tsx scripts/build-capture-skin.ts samples/musewith-capture.xml [base.xml]
// With a base skin that already imports on Jcink, the capture skin reuses its stylesheet and macros.
import fs from "node:fs";
import { buildCaptureSkinFrom, buildCaptureSkinXml } from "../src/mock/capture-skin";
import { buildSkinXml, parseSkinXml } from "../src/jcink/xml";

const out = process.argv[2] ?? "samples/musewith-capture.xml";
const base = process.argv[3];
const xml = base ? buildSkinXml(buildCaptureSkinFrom(parseSkinXml(fs.readFileSync(base, "utf8")))) : buildCaptureSkinXml();
fs.writeFileSync(out, xml);
console.log(`Wrote ${out}${base ? ` (built on ${base})` : ""}`);
