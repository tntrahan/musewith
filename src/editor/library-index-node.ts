// Node only: the library index read from library/ (tests, build scripts).
import fs from "node:fs";
import path from "node:path";
import { loadPart } from "../render/jcink";
import { listPartIds } from "../preview/pack";
import type { LibraryIndex, Migration } from "../spec/arrangement";
import { buildLibraryIndex } from "./library-index";
import type { Layouts } from "../spec/layouts";

export function loadLibraryIndex(libraryDir = "library"): LibraryIndex {
  const migrations = JSON.parse(fs.readFileSync(path.join(libraryDir, "migrations.json"), "utf8")) as Migration[];
  const file = path.join(libraryDir, "layouts.json");
  const layouts = fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as Layouts) : {};
  return buildLibraryIndex(listPartIds(libraryDir).map((id) => loadPart(libraryDir, id).manifest), migrations, layouts);
}
