// Lists the library's rules that read sibling position. See src/render/css-audit.ts.
import path from "node:path";
import { positionRules } from "../src/render/css-audit";

for (const r of positionRules(path.resolve("library"))) console.log(`${r.file}  ${r.selector}`);
