// Builds and reads library/scope.json in Node (free placement plan 5.3). The pure rules are in
// scope.ts. scripts/build-scope.ts writes the file. src/test/scope.test.ts checks it is current.
import fs from "node:fs";
import path from "node:path";
import { scopeOf, type Catalog, type MeaningGroup, type Scope } from "./scope";

export const SCOPE_FILE = "library/scope.json";

export function loadCatalog(root = "library"): Catalog {
  const raw = JSON.parse(fs.readFileSync(path.join(root, "jcink/macros.json"), "utf8")) as {
    wrapper: Record<string, unknown>;
    templates: Record<string, { macros: Record<string, unknown> }>;
  };
  const out: Catalog = { wrapper: Object.keys(raw.wrapper) };
  for (const [t, v] of Object.entries(raw.templates)) out[t] = Object.keys(v.macros);
  return out;
}

export function loadMeanings(root = "library"): MeaningGroup[] {
  return (JSON.parse(fs.readFileSync(path.join(root, "jcink/meanings.json"), "utf8")) as { groups: MeaningGroup[] }).groups;
}

// Every block's scope, keyed by block id, in id order.
export function buildScope(root = "library"): Scope {
  const catalog = loadCatalog(root);
  const meanings = loadMeanings(root);
  const dir = path.join(root, "blocks");
  const out: Scope = {};
  for (const id of fs.readdirSync(dir).sort()) {
    const json = path.join(dir, id, "block.json");
    if (!fs.existsSync(json)) continue;
    const manifest = JSON.parse(fs.readFileSync(json, "utf8")) as { kind: string; templates: string[] };
    const html = fs.readFileSync(path.join(dir, id, "block.html"), "utf8");
    out[id] = scopeOf(manifest.kind, html, manifest.templates, catalog, meanings);
  }
  return out;
}

export const scopeText = (scope: Scope): string => `${JSON.stringify(scope, null, 1)}\n`;

export function loadScope(root = "library"): Scope {
  return JSON.parse(fs.readFileSync(path.join(root, "scope.json"), "utf8")) as Scope;
}
