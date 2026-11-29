// Builds library/jcink/macros.json from Jcink's own wiki pages in reference/jcink-wiki/.
// Never add a macro by hand that the wiki does not document (CLAUDE.md: never guess a macro name).
// Run: node scripts/build-macro-catalog.mjs

import fs from "node:fs";

const SECTION_TO_TEMPLATE = {
  "Category Headers": "cat_head",
  "Subforum Headers": "subf_head",
  "Forum Rows": "forum_row",
  "Redirect Rows": "redirect_row",
  "Topic List Headers": "topic_list_head",
  "Topic Rows": "topic_row",
  "Board Statistics": "board_stats",
  "Main Profiles": "profile",
  "Member List Headers": "memberlist_head",
  "Member List Rows": "memberlist_row",
  "Mini Profiles": "mini_profile",
  "Post Rows": "post_row",
};

const ROW = /^\|\s*<code>\s*<!-- \|([a-zA-Z0-9_#]+)\| -->\s*<\/code>\s*\|(.*)\|\s*$/;
const CORE = /^\|\s*<code>\s*<% ([A-Z_ ]+) %>\s*<\/code>\s*\|(.*)\|\s*$/;

function parseTemplates(text) {
  const out = {};
  let current = null;
  for (const raw of text.split("\n")) {
    const line = raw.replace(/<\/code>\s*\t/g, "</code> ");
    const head = /^=+\s*(.+?)\s*=+\s*$/.exec(line.trim());
    if (head) {
      const t = SECTION_TO_TEMPLATE[head[1]];
      if (t) current = t;
      continue;
    }
    if (!current) continue;
    out[current] ??= { macros: {}, core: {} };
    const m = ROW.exec(line.trim());
    if (m) {
      const [, name, desc] = m;
      if (name !== "field_1") out[current].macros[name] = desc.trim();
      continue;
    }
    const c = CORE.exec(line.trim());
    if (c) out[current].core[c[1]] = c[2].trim();
  }
  // Some descriptions name an alias, like "(g_title also works)".
  for (const t of Object.values(out)) {
    for (const [name, desc] of Object.entries(t.macros)) {
      const alias = /\((\w+) also works\)/.exec(desc);
      if (alias && !(alias[1] in t.macros)) t.macros[alias[1]] = `Alias of ${name}. ${desc}`;
    }
  }
  // Redirect rows share the forum row macros, per the wiki.
  if (out.redirect_row && out.forum_row) {
    out.redirect_row.macros = { ...out.forum_row.macros, ...out.redirect_row.macros };
  }
  return out;
}

function parseWrapper(text) {
  const macros = {};
  for (const raw of text.split("\n")) {
    const m = ROW.exec(raw.trim());
    if (m && m[1] !== "field_1") macros[m[1]] = m[2].trim();
  }
  return macros;
}

// Which macros may appear inside an HTML attribute (CLAUDE.md section 13).
// Jcink generates these values itself: numbers, true/false flags, class names, style
// values and Jcink URLs. Member-typed text and custom fields never qualify.
function attrClass(name, desc) {
  const d = desc.toLowerCase();
  if (name === "field_#") return null;
  if (/class|css/.test(d) && !/link|image|tag/.test(d)) return "class";
  if (name === "type") return "class";
  if (name.endsWith("_style")) return "style";
  if (/boolean/.test(d)) return "flag";
  // Member-typed text, even when it is a URL.
  if (name === "website_url") return null;
  if (name.endsWith("_url") || name === "permalink" || name === "g_icon") return "url";
  if ((name === "pm" || name === "email") && /full url/.test(d)) return "url";
  if (name === "id" || name.endsWith("_id") || name === "pid" || name === "tid") return "number";
  if (/\b(link|tag|html|list|button|macro|image|string|json|name|text)\b/.test(d)) return null;
  if (/\b(number|count|total)\b/.test(d) && !/date/.test(d)) return "number";
  return null;
}

const templatesText = fs.readFileSync("reference/jcink-wiki/jfh-html-templates.txt", "utf8");
const wrapperText = fs.readFileSync("reference/jcink-wiki/jfb-skinning-board-wrappers-advanced.txt", "utf8");

const templates = parseTemplates(templatesText);

// Macros missing from Jcink's wiki but confirmed working on a real board. Each needs evidence.
const OBSERVED = {
  board_stats: {
    total_topics: [
      "number",
      "Total topics forum-wide. Not in Jcink's wiki. Confirmed on the test board 2026-11-29: Foundation's board stats showed \"9 posts in 5 topics\" with no script involved.",
    ],
  },
};
for (const [t, list] of Object.entries(OBSERVED)) {
  for (const [name, [, desc]] of Object.entries(list)) templates[t].macros[name] = desc;
}
const wrapperMacros = parseWrapper(wrapperText);
// The wrapper's g_* permission variables are documented as booleans or numbers.
const WRAPPER_FLAGS = /^g_(?!title|icon|id)/;

const catalog = { source: "reference/jcink-wiki (Jcink wiki raw exports)", templates: {}, wrapper: {} };
for (const [t, { macros, core }] of Object.entries(templates)) {
  catalog.templates[t] = { core: Object.keys(core), macros: {} };
  for (const [name, desc] of Object.entries(macros)) {
    const observed = OBSERVED[t]?.[name];
    catalog.templates[t].macros[name] = { attr: observed ? observed[0] : attrClass(name, desc), desc, ...(observed ? { observed: true } : {}) };
  }
}
for (const [name, desc] of Object.entries(wrapperMacros)) {
  let attr = attrClass(name, desc);
  if (!attr && WRAPPER_FLAGS.test(name)) attr = "flag";
  if (name === "new_msg" || name === "msg_total" || name === "new_alerts" || name === "posts" || name === "modcp_issues") attr = "number";
  catalog.wrapper[name] = { attr, desc };
}

fs.mkdirSync("library/jcink", { recursive: true });
fs.writeFileSync("library/jcink/macros.json", JSON.stringify(catalog, null, 2) + "\n");

const counts = Object.fromEntries(Object.entries(catalog.templates).map(([t, v]) => [t, Object.keys(v.macros).length]));
console.log({ ...counts, wrapper: Object.keys(catalog.wrapper).length });
