// Part and block rules that depend on where an element sits among its siblings (free
// placement plan, F5b): "+", "~", :first-child, :last-child, :nth-child and the like. When the
// buyer moves an element, such a rule follows the new order, or stops matching inside a carry
// box (src/render/boxes.ts). library/css-audit.json records why each one is safe.
// src/test/css-audit.test.ts fails on a rule it does not list. Print them with
// npx tsx scripts/css-audit.ts.
//
// Node only (reads the library from disk).

import fs from "node:fs";
import path from "node:path";

export interface PositionRule {
  file: string;
  selector: string;
}

const POSITION = /(?:^|[\s)\]\w-])[+~]\s*[.#a-z[*:]|:(?:first|last|nth|nth-last|only)-(?:child|of-type)/;

// A selector list split at its top-level commas (not the ones inside :is() or :has()).
function splitList(list: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (const c of list) {
    if (c === "(") depth++;
    if (c === ")") depth--;
    if (c === "," && depth === 0) {
      out.push(cur);
      cur = "";
    } else cur += c;
  }
  return [...out, cur];
}

// Every selector in the library's part and block stylesheets that reads sibling position.
export function positionRules(libraryDir: string): PositionRule[] {
  const out: PositionRule[] = [];
  const files: string[] = [];
  for (const section of fs.readdirSync(path.join(libraryDir, "parts")).sort())
    for (const name of fs.readdirSync(path.join(libraryDir, "parts", section)).sort()) files.push(path.join("parts", section, name, "style.css"));
  for (const id of fs.readdirSync(path.join(libraryDir, "blocks")).sort()) files.push(path.join("blocks", id, "style.css"));
  for (const file of files) {
    const full = path.join(libraryDir, file);
    if (!fs.existsSync(full)) continue;
    const css = fs.readFileSync(full, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    // Selectors are what comes before "{", outside declarations.
    for (const m of css.matchAll(/([^{};]+)\{/g)) {
      const list = m[1]!.trim();
      if (list.startsWith("@")) continue;
      for (const sel of splitList(list)) {
        const s = sel.trim().replace(/\s+/g, " ");
        const rule = { file: file.split(path.sep).join("/"), selector: s };
        if (POSITION.test(s) && !out.some((r) => r.file === rule.file && r.selector === s)) out.push(rule);
      }
    }
  }
  return out;
}

export interface AuditNote extends PositionRule {
  why: string;
}

export function loadAudit(libraryDir: string): AuditNote[] {
  return JSON.parse(fs.readFileSync(path.join(libraryDir, "css-audit.json"), "utf8")) as AuditNote[];
}
