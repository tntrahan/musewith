// Where a piece may go (free placement plan 5.3, F4). Pure: scripts/build-scope.ts runs it over
// every block at library build time and writes library/scope.json. The editor and checkLayout
// only read that file. No zod and no Node imports here: the preview runs this code.
//
// A piece fits its home templates (block.json "templates"), plus every template where each
// Jcink macro it prints means the same thing (library/jcink/meanings.json):
//   - <!-- |x| --> macros: each must sit in one meanings group with a home template.
//   - <% X %> board tags work in the wrapper only.
//   - <{X}> skin macros work in every template.
//   - Custom fields ({{field:role}} and friends) print field_#, and also need a template where
//     Jcink resolves fields (FIELD_SCOPES).
//   - A macro the catalog does not list for any home template keeps the piece home, and goes in
//     "unknown" for Tracey to check. Never guess a macro.
// A piece that prints no macros fits every template: plain links and words work anywhere.
// A block holding a spot of its own ({{slot:x}}) stays home and is not copied: what sits in its
// spot belongs to its home template.

export const SCOPE_TEMPLATES = [
  "wrapper",
  "cat_head",
  "subf_head",
  "forum_row",
  "redirect_row",
  "topic_list_head",
  "topic_row",
  "board_stats",
  "profile",
  "memberlist_head",
  "memberlist_row",
  "mini_profile",
  "post_row",
] as const;
export type ScopeTemplate = (typeof SCOPE_TEMPLATES)[number];

// Where Jcink resolves custom profile fields (src/checks/macros.ts FIELD_SCOPES, per its wiki).
const FIELD_TEMPLATES: ScopeTemplate[] = ["wrapper", "profile", "memberlist_row", "mini_profile", "post_row"];

export interface MeaningGroup {
  id: string;
  templates: string[];
  macros: string[];
}

// The macro catalog as scope needs it: per template, the macro names Jcink documents there.
export type Catalog = Record<string, string[]>;

export interface BlockScope {
  kind: string; // the block's kind (block.json), what a piece of it is called
  fits: ScopeTemplate[];
  macros: string[]; // |x| macros (field_N as field_#), <% X %> tags, <{X}> skin macros, sorted
  fields: string[]; // custom field roles it prints
  copyable: boolean;
  unknown: string[]; // macros the catalog does not list for any home template
  who?: "member" | "guest"; // its outer element shows only to members (m-<group>) or guests (g-<group>)
}

export type Scope = Record<string, BlockScope>;

const MACRO = /<!--\s*\|([\w#]+)\|\s*-->/g;
const TAG = /<%\s*([A-Z_]+)\s*%>/g;
const SKIN = /<\{([A-Za-z_]+)\}>/g;
const FIELD = /\{\{(?:#if |#unless )?(?:field|fieldlink):([\w|:]+)\}\}/g;

// Who sees a block: Jcink prints the viewer's group in its outer element's class, m-<group> for
// members' pieces and g-<group> for guests' (L1). Used when a piece of it lands on a canvas.
function whoOf(html: string): { who?: "member" | "guest" } {
  const cls = /^\s*<\w+\b[^>]*?\bclass="([^"]*)"/.exec(html)?.[1] ?? "";
  if (/(?:^|\s)m-<!-- \|g_id\| -->(?=\s|$)/.test(cls)) return { who: "member" };
  if (/(?:^|\s)g-<!-- \|g_id\| -->(?=\s|$)/.test(cls)) return { who: "guest" };
  return {};
}

// What one block prints and where it fits.
export function scopeOf(kind: string, html: string, home: string[], catalog: Catalog, meanings: MeaningGroup[]): BlockScope {
  const macros = new Set<string>();
  for (const m of html.matchAll(MACRO)) macros.add(/^field_\d+$/.test(m[1]!) ? "field_#" : m[1]!);
  const tags = new Set([...html.matchAll(TAG)].map((m) => m[1]!));
  const skin = new Set([...html.matchAll(SKIN)].map((m) => m[1]!));
  const fields = new Set<string>();
  for (const m of html.matchAll(FIELD))
    for (const part of m[1]!.split("|")) {
      const role = part.replace(/^(field|fieldlink):/, "");
      if (role) fields.add(role);
    }
  const nested = /\{\{slot:/.test(html);
  const homes = home.filter((t): t is ScopeTemplate => (SCOPE_TEMPLATES as readonly string[]).includes(t));
  const unknown = [...macros].filter((m) => !homes.some((h) => catalog[h]?.includes(m))).sort();

  // Every macro the piece prints, as the groups see it: fields print field_#.
  const printed = [...macros, ...(fields.size ? ["field_#"] : [])];
  const fits = SCOPE_TEMPLATES.filter((t) => {
    if (homes.includes(t)) return true;
    if (nested || unknown.length) return false;
    if (tags.size && t !== "wrapper") return false;
    if (fields.size && !FIELD_TEMPLATES.includes(t)) return false;
    // Some home template shares a meaning with t for every macro printed.
    return homes.some((h) => printed.every((m) => meanings.some((g) => g.templates.includes(h) && g.templates.includes(t) && g.macros.includes(m))));
  });
  return {
    kind,
    fits,
    macros: [...printed.filter((m, i) => printed.indexOf(m) === i), ...[...tags].map((t) => `<% ${t} %>`), ...[...skin].map((s) => `<{${s}}>`)].sort(),
    fields: [...fields].sort(),
    copyable: !nested,
    unknown,
    ...whoOf(html),
  };
}

// Whether a block may sit in a template (scope.json's answer). A block scope.json does not list
// (a block added since it was built) stays in its home templates.
export function fits(scope: Scope, block: string, template: string, home: string[] = []): boolean {
  const s = scope[block];
  return s ? (s.fits as string[]).includes(template) : home.includes(template);
}
