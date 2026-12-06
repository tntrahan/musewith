import { describe, expect, it } from "vitest";
import { briefNotes, briefProblems, cleanBrief, emptyBrief, parseFieldList, MATURE_NOTE } from "../brief/brief";
import { extractPalette } from "../brief/palette";
import { deltaE } from "../color/color";

// RGBA pixels: n of each color.
function pixels(parts: [string, number][]): number[] {
  const out: number[] = [];
  for (const [hex, n] of parts) {
    const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    for (let i = 0; i < n; i++) out.push(v[0]!, v[1]!, v[2]!, 255);
  }
  return out;
}

describe("mood image colors", () => {
  it("finds the main colors, biggest share first", () => {
    const sw = extractPalette(pixels([["#1b2a4a", 600], ["#e8c27a", 300], ["#8a1c2b", 100]]), 6);
    expect(sw).toHaveLength(3);
    expect(deltaE(sw[0]!.hex, "#1b2a4a")).toBeLessThan(2);
    expect(deltaE(sw[1]!.hex, "#e8c27a")).toBeLessThan(2);
    expect(deltaE(sw[2]!.hex, "#8a1c2b")).toBeLessThan(2);
    expect(sw.reduce((s, x) => s + x.share, 0)).toBeCloseTo(1);
  });

  it("merges colors a person could barely tell apart and skips see-through pixels", () => {
    const p = pixels([["#406080", 50], ["#416181", 50]]);
    p.push(255, 0, 0, 0); // fully see-through red
    const sw = extractPalette(p, 4);
    expect(sw).toHaveLength(1);
    expect(extractPalette([], 4)).toEqual([]);
  });

  it("gives the same colors every time", () => {
    const p = pixels([["#112233", 40], ["#aa8844", 30], ["#557766", 30], ["#ddeeff", 20]]);
    expect(extractPalette(p, 3)).toEqual(extractPalette(p, 3));
  });
});

describe("brief", () => {
  it("needs a genre and a vibe word", () => {
    expect(briefProblems(emptyBrief())).toHaveLength(2);
    expect(briefProblems(cleanBrief({ genre: "Gothic", vibe: ["moody"] }))).toEqual([]);
  });

  it("drops broken values and keeps limits", () => {
    const b = cleanBrief(
      {
        genre: "  Space   opera  ",
        vibe: ["Neon", "neon", "", "x".repeat(50), "a", "b", "c", "d", "e", "f", "g"],
        palette: ["#AABBCC", "red", "#12345", "#aabbcc"],
        references: ["https://example.jcink.net/", "javascript:alert(1)", "not a link"],
        fonts: ["Lora", "Comic Sans MS"],
        themes: "purple",
        notes: 5,
      },
      ["Lora"],
    );
    expect(b.genre).toBe("Space opera");
    expect(b.vibe).toHaveLength(8);
    expect(b.vibe[0]).toBe("neon");
    expect(b.vibe[1]!.length).toBe(30);
    expect(b.palette).toEqual(["#aabbcc"]);
    expect(b.references).toEqual(["https://example.jcink.net/"]);
    expect(b.fonts).toEqual(["Lora"]);
    expect(b.themes).toBe("both-light");
    expect(b.notes).toBe("");
  });
});

describe("board setup", () => {
  it("starts with the neutral prefixes and nothing else", () => {
    const b = emptyBrief().board;
    expect(b.prefixes).toEqual(["Open", "Closed", "Private"]);
    expect(b.mature).toBeNull();
    expect(cleanBrief({}).board).toEqual(b);
  });

  it("keeps groups by number, sorted, without repeats or markup", () => {
    const b = cleanBrief({ board: { groups: [{ id: 6, name: "Staff <b>" }, { id: 4, name: "Admin" }, { id: 4, name: "Again" }, { id: 0, name: "No" }, { id: 2.5, name: "No" }, { id: "7", name: "" }] } }).board;
    expect(b.groups).toEqual([
      { id: 4, name: "Admin" },
      { id: 6, name: "Staff b" },
      { id: 7, name: "" },
    ]);
  });

  it("keeps categories with their forums and drops empty ones", () => {
    const b = cleanBrief({ board: { categories: [{ name: "In character", forums: ["The city", " ", "The city", "The woods"] }, { name: "", forums: [] }, "junk"] } }).board;
    expect(b.categories).toEqual([{ name: "In character", forums: ["The city", "The woods"] }]);
  });

  it("lets the buyer rename, add and remove prefixes", () => {
    expect(cleanBrief({ board: { prefixes: [] } }).board.prefixes).toEqual([]);
    expect(cleanBrief({ board: { prefixes: ["Open", "open", "Seeking", "x".repeat(40)] } }).board.prefixes).toEqual(["Open", "Seeking", "x".repeat(20)]);
  });

  it("notes Jcink's mature content rule when the board will have mature content, without blocking", () => {
    const mature = cleanBrief({ genre: "Fantasy", vibe: ["moody"], board: { mature: true, prefixes: ["Open", "Mature"] } });
    expect(briefProblems(mature)).toEqual([]);
    expect(briefNotes(mature)).toEqual([MATURE_NOTE]);
    expect(briefNotes(cleanBrief({ board: { mature: false, prefixes: ["Mature"] } }))).toEqual([MATURE_NOTE]);
    expect(briefNotes(cleanBrief({ board: { mature: false } }))).toEqual([]);
  });
});

describe("custom field list", () => {
  it("reads pasted lists in the usual forms", () => {
    const r = parseFieldList("3 Age\n4. Pronouns\nfield_5: Face claim\n#6 - Writer's alias\nfield 12 = Species\n\nNo number here\n0 Zero");
    expect(r.fields).toEqual([
      { id: 3, name: "Age" },
      { id: 4, name: "Pronouns" },
      { id: 5, name: "Face claim" },
      { id: 6, name: "Writer's alias" },
      { id: 12, name: "Species" },
    ]);
    expect(r.skipped).toBe(2);
  });

  it("keeps fields by number without repeats", () => {
    expect(cleanBrief({ board: { fields: [{ id: 5, name: "B" }, { id: 2, name: "A" }, { id: 5, name: "C" }] } }).board.fields).toEqual([
      { id: 2, name: "A" },
      { id: 5, name: "B" },
    ]);
  });
});
