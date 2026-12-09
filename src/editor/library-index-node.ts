// Node only: the library index read from library/ (tests, build scripts).
import fs from "node:fs";
import path from "node:path";
import { loadPart } from "../render/jcink";
import { listPartIds } from "../preview/pack";
import type { ElementFacts, LibraryIndex, Migration } from "../spec/arrangement";
import { buildLibraryIndex } from "./library-index";
import type { Layouts } from "../spec/layouts";
import type { Scope } from "../spec/scope";
import type { Canvas } from "../spec/canvas";

const cache = new Map<string, LibraryIndex>();

// Read once per library folder. Callers must not change it.
export function loadLibraryIndex(libraryDir = "library"): LibraryIndex {
  const hit = cache.get(libraryDir);
  if (hit) return hit;
  const lib = readLibraryIndex(libraryDir);
  cache.set(libraryDir, lib);
  return lib;
}

function readLibraryIndex(libraryDir: string): LibraryIndex {
  const migrations = JSON.parse(fs.readFileSync(path.join(libraryDir, "migrations.json"), "utf8")) as Migration[];
  const file = path.join(libraryDir, "layouts.json");
  const layouts = fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as Layouts) : {};
  const scopeFile = path.join(libraryDir, "scope.json");
  const scope = fs.existsSync(scopeFile) ? (JSON.parse(fs.readFileSync(scopeFile, "utf8")) as Scope) : undefined;
  const elementsFile = path.join(libraryDir, "elements.json");
  const elements = fs.existsSync(elementsFile) ? (JSON.parse(fs.readFileSync(elementsFile, "utf8")) as Record<string, ElementFacts>) : undefined;
  const lib = buildLibraryIndex(listPartIds(libraryDir).map((id) => loadPart(libraryDir, id).manifest), migrations, layouts, scope, elements);
  const canvasFile = path.join(libraryDir, "canvases.json");
  if (fs.existsSync(canvasFile)) lib.canvases = JSON.parse(fs.readFileSync(canvasFile, "utf8")) as Record<string, Canvas>;
  return lib;
}
