// Custom field mapping in the builder (CLAUDE.md section 13, buyer flow step 4).
// The skin's parts name the field spots they use (roles, like age or writerAlias). The buyer's
// board numbers its own fields. The buyer confirms which field fills each spot. Matching by
// name here is plain word matching, never AI. Browser safe: no zod.

export interface BoardField {
  id: number;
  name: string;
}

// The short name of a role: its label before any note, like "Writer's alias" or "About".
export function shortLabel(label: string): string {
  return label.split(/[:(]/)[0]!.trim();
}

const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']s\b/g, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !["the", "a", "an", "of", "link", "full", "web", "address", "text", "long"].includes(w));

// How alike a role and a field name are, 0 to 1. Whole-name matches win, then shared words.
function score(role: string, label: string, field: string): number {
  const f = words(field);
  if (!f.length) return 0;
  const names = [words(shortLabel(label)), words(role.replace(/([a-z])([A-Z])/g, "$1 $2"))];
  let best = 0;
  for (const r of names) {
    if (!r.length) continue;
    if (r.join(" ") === f.join(" ")) return 1;
    const shared = r.filter((w) => f.includes(w)).length;
    best = Math.max(best, shared / Math.max(r.length, f.length));
  }
  return best;
}

// Best field for each role, each field used once, only when at least half the words match.
// Roles already mapped keep their field.
export function matchFields(roles: Record<string, { label: string }>, fields: BoardField[], current: Record<string, number> = {}): Record<string, number> {
  const out: Record<string, number> = {};
  const used = new Set<number>();
  for (const [role, id] of Object.entries(current)) {
    if (role in roles) {
      out[role] = id;
      used.add(id);
    }
  }
  const pairs: { role: string; id: number; s: number }[] = [];
  for (const [role, info] of Object.entries(roles)) {
    if (role in out || role.startsWith("field_")) continue;
    for (const f of fields) {
      const s = score(role, info.label, f.name);
      if (s >= 0.5) pairs.push({ role, id: f.id, s });
    }
  }
  pairs.sort((a, b) => b.s - a.s);
  for (const p of pairs) {
    if (p.role in out || used.has(p.id)) continue;
    out[p.role] = p.id;
    used.add(p.id);
  }
  return out;
}

// The buyer's field list from the brief page, kept in this browser.
export function briefFields(): BoardField[] {
  try {
    const raw = JSON.parse(localStorage.getItem("musewith-brief") ?? "{}") as { board?: { fields?: { id?: unknown; name?: unknown }[] } };
    return (raw.board?.fields ?? []).flatMap((f) =>
      Number.isInteger(f.id) && (f.id as number) > 0 && (f.id as number) < 1000 ? [{ id: f.id as number, name: typeof f.name === "string" ? f.name.slice(0, 60) : "" }] : [],
    );
  } catch {
    return [];
  }
}
