// Writes the capture skin for the test board. See src/mock/capture-skin.ts.
// Run: npx tsx scripts/build-capture-skin.ts samples/musewith-capture.xml
import fs from "node:fs";
import { buildCaptureSkinXml } from "../src/mock/capture-skin";

const out = process.argv[2] ?? "samples/musewith-capture.xml";
fs.writeFileSync(out, buildCaptureSkinXml());
console.log(`Wrote ${out}`);
