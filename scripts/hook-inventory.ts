// Lists every place a skin script finds an element. See src/render/hook-inventory.ts.
import path from "node:path";
import { hookInventory } from "../src/render/hook-inventory";

for (const u of hookInventory(path.resolve("library"))) console.log(`${u.file}:${u.line}  ${u.call}  ${u.selector}`);
