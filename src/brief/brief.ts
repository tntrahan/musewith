// The buyer's brief (CLAUDE.md section 13, buyer flow step 2). Only genre and vibe are
// required. Everything here is the buyer's own words or picks: the AI reads the brief later,
// it never writes any of it. Plain TypeScript, no schema library, so the page can use it.

export type ThemeChoice = "light" | "dark" | "both-light" | "both-dark";

export type Brief = {
  version: 1;
  skinName: string;
  boardName: string;
  genre: string;
  vibe: string[]; // vibe words, as the buyer typed them
  palette: string[]; // #rrggbb, the buyer's picks, from images or typed
  moodColors: { image: string; colors: string[] }[]; // colors picked out of each mood image, by file name
  references: string[]; // links to skins they like, for mood only
  fonts: string[]; // font names from library/fonts.json
  themes: ThemeChoice;
  notes: string;
};

export const LIMITS = {
  skinName: 60,
  boardName: 80,
  genre: 80,
  vibeWord: 30,
  vibeWords: 8,
  palette: 8,
  moodImages: 6,
  references: 3,
  fonts: 3,
  notes: 600,
} as const;

export function emptyBrief(): Brief {
  return { version: 1, skinName: "", boardName: "", genre: "", vibe: [], palette: [], moodColors: [], references: [], fonts: [], themes: "both-light", notes: "" };
}

const HEX = /^#[0-9a-f]{6}$/;

function text(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function list<T>(v: unknown, max: number, keep: (x: unknown) => T | null): T[] {
  if (!Array.isArray(v)) return [];
  const out: T[] = [];
  for (const x of v) {
    const k = keep(x);
    if (k !== null && !out.includes(k)) out.push(k);
    if (out.length >= max) break;
  }
  return out;
}

export function isLink(v: string): boolean {
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

// Turns anything (a saved draft, a form) into a valid brief. Unknown or broken values drop out.
export function cleanBrief(raw: unknown, fontNames: string[] = []): Brief {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const hex = (x: unknown) => (typeof x === "string" && HEX.test(x.toLowerCase()) ? x.toLowerCase() : null);
  const themes = (["light", "dark", "both-light", "both-dark"] as const).find((t) => t === r.themes) ?? "both-light";
  return {
    version: 1,
    skinName: text(r.skinName, LIMITS.skinName),
    boardName: text(r.boardName, LIMITS.boardName),
    genre: text(r.genre, LIMITS.genre),
    vibe: list(r.vibe, LIMITS.vibeWords, (x) => text(x, LIMITS.vibeWord).toLowerCase() || null),
    palette: list(r.palette, LIMITS.palette, hex),
    moodColors: list(r.moodColors, LIMITS.moodImages, (x) => {
      const m = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
      const image = text(m.image, 120);
      return image ? { image, colors: list(m.colors, 8, hex) } : null;
    }),
    references: list(r.references, LIMITS.references, (x) => {
      const t = text(x, 300);
      return t && isLink(t) ? t : null;
    }),
    fonts: list(r.fonts, LIMITS.fonts, (x) => {
      const t = text(x, 60);
      return t && (!fontNames.length || fontNames.includes(t)) ? t : null;
    }),
    themes,
    notes: typeof r.notes === "string" ? r.notes.trim().slice(0, LIMITS.notes) : "",
  };
}

// What still stops the brief from going ahead. Empty when it is ready.
export function briefProblems(b: Brief): string[] {
  const out: string[] = [];
  if (!b.genre) out.push("Add your board's genre.");
  if (!b.vibe.length) out.push("Add at least one vibe word.");
  return out;
}
