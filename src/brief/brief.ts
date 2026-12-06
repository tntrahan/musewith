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
  board: BoardSetup;
};

// Board setup (buyer flow step 3). All optional, all the buyer's own words.
export type BoardSetup = {
  // Whether the board will have mature content. Null: not said. Jcink allows mature content only
  // on Premium boards (CLAUDE.md section 10). We ask about the content, not the plan, since a
  // plan can lapse after the sale. Every skin keeps room for Jcink's ads whatever the answer.
  mature: boolean | null;
  // Member groups by their number in the Jcink Admin CP, with the buyer's name for each.
  groups: { id: number; name: string }[];
  // Categories and the forums in each, as the buyer names them.
  categories: { name: string; forums: string[] }[];
  // Topic prefixes. Starts with the neutral defaults. The buyer renames or adds.
  prefixes: string[];
  stats: boolean; // the board shows character stats or ranks
  // The board's custom profile fields, by their number in the Admin CP, with the buyer's names.
  fields: { id: number; name: string }[];
};

export const DEFAULT_PREFIXES = ["Open", "Closed", "Private"];
export const isMature = (p: string) => /^mature$/i.test(p.trim());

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
  groups: 20,
  groupName: 40,
  groupId: 999,
  categories: 12,
  categoryName: 60,
  forums: 30,
  forumName: 60,
  prefixes: 12,
  prefix: 20,
  fields: 60,
  fieldName: 60,
} as const;

export function emptyBoard(): BoardSetup {
  return { mature: null, groups: [], categories: [], prefixes: [...DEFAULT_PREFIXES], stats: false, fields: [] };
}

export function emptyBrief(): Brief {
  return { version: 1, skinName: "", boardName: "", genre: "", vibe: [], palette: [], moodColors: [], references: [], fonts: [], themes: "both-light", notes: "", board: emptyBoard() };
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
    board: cleanBoard(r.board),
  };
}

// No markup characters in names: they reach the builder and, later, the install guide.
const name = (v: unknown, max: number) => text(v, max).replace(/[<>]/g, "");

export function cleanBoard(raw: unknown): BoardSetup {
  if (!raw || typeof raw !== "object") return emptyBoard();
  const r = raw as Record<string, unknown>;
  // Numbered names: groups and custom fields. Sorted by number, no repeats.
  const numbered = (v: unknown, max: number, nameMax: number) => {
    const ids = new Set<number>();
    return list(v, max, (x) => {
      const g = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
      const id = Number(g.id);
      if (!Number.isInteger(id) || id < 1 || id > LIMITS.groupId || ids.has(id)) return null;
      ids.add(id);
      return { id, name: name(g.name, nameMax) };
    }).sort((a, b) => a.id - b.id);
  };
  const groups = numbered(r.groups, LIMITS.groups, LIMITS.groupName);
  const categories = list(r.categories, LIMITS.categories, (x) => {
    const c = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
    const forums = list(c.forums, LIMITS.forums, (f) => name(f, LIMITS.forumName) || null);
    const n = name(c.name, LIMITS.categoryName);
    return n || forums.length ? { name: n, forums } : null;
  });
  // Prefixes compare without case, so "open" and "Open" are one prefix.
  const seen = new Set<string>();
  const prefixes = list(r.prefixes, LIMITS.prefixes, (x) => {
    const p = name(x, LIMITS.prefix);
    if (!p || seen.has(p.toLowerCase())) return null;
    seen.add(p.toLowerCase());
    return p;
  });
  return {
    mature: r.mature === true ? true : r.mature === false ? false : null,
    groups,
    categories,
    prefixes: Array.isArray(r.prefixes) ? prefixes : [...DEFAULT_PREFIXES],
    stats: r.stats === true,
    fields: numbered(r.fields, LIMITS.fields, LIMITS.fieldName),
  };
}

// A pasted list of custom fields, one per line: "3 Age", "3. Age", "field_3: Age", "#3 - Age".
// Lines with no number are skipped and counted, so the page can say so.
export function parseFieldList(textIn: string): { fields: { id: number; name: string }[]; skipped: number } {
  const fields: { id: number; name: string }[] = [];
  let skipped = 0;
  for (const line of textIn.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const m = line.match(/^\s*(?:field[\s_-]*|#)?(\d{1,3})\s*[.:)\-\u2013|=]?\s*(.*)$/i);
    const id = m ? Number(m[1]) : 0;
    if (!m || id < 1) {
      skipped++;
      continue;
    }
    fields.push({ id, name: name(m[2], LIMITS.fieldName) });
  }
  return { fields, skipped };
}

// What still stops the brief from going ahead. Empty when it is ready.
export function briefProblems(b: Brief): string[] {
  const out: string[] = [];
  if (!b.genre) out.push("Add your board's genre.");
  if (!b.vibe.length) out.push("Add at least one vibe word.");
  return out;
}

// Things worth a second look, but never blocking. Mature content on a free Jcink board breaks
// Jcink's rules (CLAUDE.md section 10), and a Premium plan can lapse.
export const MATURE_NOTE = "Jcink allows mature content only on Premium boards. If your Premium plan lapses, the mature content and the Mature section have to come down.";
export function briefNotes(b: Brief): string[] {
  const out: string[] = [];
  if (b.board.mature === true || b.board.prefixes.some(isMature)) out.push(MATURE_NOTE);
  return out;
}
