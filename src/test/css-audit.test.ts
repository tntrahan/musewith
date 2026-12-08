import { describe, expect, it } from "vitest";
import path from "node:path";
import { loadAudit, positionRules } from "../render/css-audit";

const LIB = path.join(__dirname, "..", "..", "library");

describe("position rules (F5b)", () => {
  it("library/css-audit.json says why every sibling or position rule is safe when elements move", () => {
    const notes = loadAudit(LIB);
    const key = (r: { file: string; selector: string }) => `${r.file}  ${r.selector}`;
    const known = new Set(notes.map(key));
    expect(positionRules(LIB).map(key).filter((k) => !known.has(k)), "Rewrite with classes, or add a note to library/css-audit.json").toEqual([]);
    const now = new Set(positionRules(LIB).map(key));
    expect(notes.map(key).filter((k) => !now.has(k)), "Remove notes for rules that are gone").toEqual([]);
    for (const n of notes) expect(n.why.length, key(n)).toBeGreaterThan(20);
  });
});
