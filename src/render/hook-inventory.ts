// Every place a skin script finds an element (free placement plan, F5a). Moving an element
// out from under the element a script finds it from would break the script, so
// library/hooks.json lists each selector a script uses with the root it must stay inside
// (null: anywhere on the page). src/test/hooks.test.ts fails when a script uses a selector
// hooks.json does not cover. Print the list with npx tsx scripts/hook-inventory.ts.
//
// Node only (reads the library from disk).

import fs from "node:fs";
import path from "node:path";

export interface HookUse {
  file: string;
  line: number;
  call: string;
  selector: string;
}

export interface Hook {
  selector: string;
  root: string | null;
  why?: string;
}

const CALL = /\b(querySelectorAll|querySelector|closest|getElementById|getElementsByClassName|each)\(\s*(["'])((?:(?!\2).)*)\2/g;

function scanJs(file: string, js: string, firstLine: number, out: HookUse[]): void {
  js.split("\n").forEach((text, k) => {
    for (const m of text.matchAll(CALL)) {
      const call = m[1]!;
      let selector = m[3]!;
      if (call === "getElementById") selector = `#${selector}`;
      if (call === "getElementsByClassName") selector = `.${selector}`;
      out.push({ file, line: firstLine + k, call, selector });
    }
  });
}

// The library's scripts: base.js, native.js, textsize.js and every <script> in a part, block or base file.
export function hookInventory(libraryDir: string): HookUse[] {
  const out: HookUse[] = [];
  const rel = (f: string) => path.relative(path.dirname(libraryDir), f);
  for (const name of ["base.js", "native.js", "textsize.js"]) {
    const file = path.join(libraryDir, "base", name);
    scanJs(rel(file), fs.readFileSync(file, "utf8"), 1, out);
  }
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : d.name.endsWith(".html") ? [path.join(dir, d.name)] : []));
  for (const file of [...walk(path.join(libraryDir, "parts")), ...walk(path.join(libraryDir, "blocks")), ...walk(path.join(libraryDir, "base"))].sort()) {
    const html = fs.readFileSync(file, "utf8");
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      const line = html.slice(0, m.index).split("\n").length;
      scanJs(rel(file), m[1]!, line, out);
    }
  }
  return out;
}

export function loadHooks(libraryDir: string): Hook[] {
  return JSON.parse(fs.readFileSync(path.join(libraryDir, "hooks.json"), "utf8")) as Hook[];
}
