// The address lock (editor rebuild, plan M8). Buyers style elements by address
// ("<source>@<path>", src/render/elements.ts), and saved skins keep those addresses in
// tokens.elements. A library edit that adds or removes an element before another shifts its
// address, and the buyer's style would land on the wrong element or vanish.
//
// library/addresses.lock.json records every address with a fingerprint: the tag plus the
// first class written in the source ("div.mh-panel", or "span" with no class). The test in
// src/test/addresses.test.ts fails when a locked address disappears or its fingerprint
// changes, unless library/migrations.json renames it (addressRenames, old to new) to an
// address with the same fingerprint. New addresses may only be added:
// npx tsx scripts/address-lock.ts --write appends them.
//
// Node only (reads the library from disk).

import fs from "node:fs";
import path from "node:path";
import { walkElements } from "./elements";

export type AddressLock = Record<string, string>;

// The first class in an opening tag, skipping macros and placeholders ("{{...}}", "<!-- -->").
function fingerprint(tag: string, text: string): string {
  const m = /\sclass\s*=\s*(["'])([\s\S]*?)\1/i.exec(text);
  const first = m?.[2]!
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/\{\{[\s\S]*?\}\}/g, " ")
    .trim()
    .split(/\s+/)[0];
  return first ? `${tag}.${first}` : tag;
}

function addSource(out: AddressLock, html: string, source: string): void {
  walkElements(html, source, (e) => {
    out[e.address] = fingerprint(e.tag, html.slice(e.start, e.end + 1));
  });
}

// Every library source the editor addresses: blocks, part templates, wrappers and crumbs, and
// the zones wrapper. Same sources and same trimming as loadBlock and loadPart in src/render/jcink.ts.
export function librarySources(libraryDir: string): { source: string; html: string }[] {
  const out: { source: string; html: string }[] = [];
  const read = (f: string) => fs.readFileSync(f, "utf8");
  const blocks = path.join(libraryDir, "blocks");
  for (const id of fs.readdirSync(blocks).sort()) {
    const file = path.join(blocks, id, "block.html");
    if (fs.existsSync(file)) out.push({ source: id, html: read(file).trim() });
  }
  const parts = path.join(libraryDir, "parts");
  for (const section of fs.readdirSync(parts).sort()) {
    for (const name of fs.readdirSync(path.join(parts, section)).sort()) {
      const dir = path.join(parts, section, name);
      const manifestFile = path.join(dir, "part.json");
      if (!fs.existsSync(manifestFile)) continue;
      const { id, templates } = JSON.parse(read(manifestFile)) as { id: string; templates: string[] };
      for (const t of templates) out.push({ source: `${id}/${t}`, html: read(path.join(dir, `${t}.html`)) });
      for (const extra of ["wrapper", "crumbs"]) {
        const file = path.join(dir, `${extra}.html`);
        if (fs.existsSync(file)) out.push({ source: `${id}/${extra}`, html: read(file) });
      }
    }
  }
  out.push({ source: "zones/wrapper", html: read(path.join(libraryDir, "base", "zones", "wrapper.html")) });
  return out;
}

// Every address the library gives an element, with its fingerprint.
export function libraryAddresses(libraryDir: string): AddressLock {
  const out: AddressLock = {};
  for (const { source, html } of librarySources(libraryDir)) addSource(out, html, source);
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => (a < b ? -1 : 1)));
}

// What breaks the lock: locked addresses that are gone or changed, with no rename to an
// address of the same fingerprint.
export function lockProblems(lock: AddressLock, now: AddressLock, renames: Record<string, string>): string[] {
  const problems: string[] = [];
  for (const [address, print] of Object.entries(lock)) {
    if (now[address] === print) continue;
    const to = renames[address];
    if (to !== undefined) {
      if (now[to] === print) continue;
      problems.push(`${address} (${print}) is renamed to ${to}, which is ${now[to] ?? "missing"}`);
    } else if (now[address] === undefined) problems.push(`${address} (${print}) is gone. Put the element back, or add a rename in library/migrations.json`);
    else problems.push(`${address} was ${print} and is now ${now[address]}. Keep element order stable, or add a rename in library/migrations.json`);
  }
  return problems;
}

// Every rename across the library's migrations, oldest first, so chains resolve.
export function addressRenames(libraryDir: string): Record<string, string> {
  const migrations = JSON.parse(fs.readFileSync(path.join(libraryDir, "migrations.json"), "utf8")) as { version: number; addressRenames?: Record<string, string> }[];
  const all: Record<string, string> = {};
  for (const m of [...migrations].sort((a, b) => a.version - b.version)) {
    for (const [from, to] of Object.entries(m.addressRenames ?? {})) {
      for (const k of Object.keys(all)) if (all[k] === from) all[k] = to;
      all[from] = to;
    }
  }
  return all;
}
