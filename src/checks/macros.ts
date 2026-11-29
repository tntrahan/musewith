// Hard checks on Jcink templates and wrappers (CLAUDE.md section 14):
// - macro whitelist: every <!-- |name| --> must be documented for that template
// - custom field scope: field_# only where Jcink resolves it
// - attribute safety: only number, flag, class, style and Jcink URL macros inside attributes
// - required pieces Jcink documents as mandatory
// The catalog comes from Jcink's wiki (scripts/build-macro-catalog.mjs).

import catalog from "../../library/jcink/macros.json";
import type { CheckIssue } from "./balance";

export const JCINK_TEMPLATES = [
  "cat_head",
  "subf_head",
  "forum_row",
  "redirect_row",
  "topic_list_head",
  "topic_row",
  "post_row",
  "mini_profile",
  "profile",
  "memberlist_head",
  "memberlist_row",
  "board_stats",
] as const;
export type JcinkTemplate = (typeof JCINK_TEMPLATES)[number];
export type MacroScope = JcinkTemplate | "wrapper";

// Where Jcink resolves custom profile fields, per its wiki.
export const FIELD_SCOPES: MacroScope[] = ["wrapper", "profile", "memberlist_row", "mini_profile", "post_row"];

interface MacroInfo {
  attr: string | null;
  desc: string;
}

function macrosFor(scope: MacroScope): Record<string, MacroInfo> {
  if (scope === "wrapper") return catalog.wrapper as Record<string, MacroInfo>;
  return (catalog.templates as Record<string, { macros: Record<string, MacroInfo> }>)[scope]!.macros;
}

const MACRO = /<!-- \|([a-zA-Z0-9_#]+)\| -->/g;
const FIELD = /^field_(\d+)$/;

function lineAt(text: string, index: number): number {
  return text.slice(0, index).split("\n").length;
}

export function checkMacroWhitelist(scope: MacroScope, html: string): CheckIssue[] {
  const known = macrosFor(scope);
  const issues: CheckIssue[] = [];
  for (const m of html.matchAll(MACRO)) {
    const name = m[1]!;
    const line = lineAt(html, m.index!);
    if (FIELD.test(name)) {
      if (!FIELD_SCOPES.includes(scope)) {
        issues.push({ check: "field-scope", message: `${name} does not resolve in ${scope}`, line });
      }
      continue;
    }
    if (name === "field_#") {
      issues.push({ check: "macro-whitelist", message: "Unfilled field placeholder field_#", line });
      continue;
    }
    if (!(name in known)) {
      issues.push({ check: "macro-whitelist", message: `${name} is not a documented ${scope} macro`, line });
    }
  }
  return issues;
}

// Swap macros for tokens without < or > so tags can be scanned safely.
function tokenize(html: string): string {
  return html.replace(MACRO, (_m, name: string) => `\u0001${name}\u0002`);
}

export function checkAttributeSafety(scope: MacroScope, html: string): CheckIssue[] {
  const known = macrosFor(scope);
  const text = tokenize(html);
  const issues: CheckIssue[] = [];
  const tag = /<([a-zA-Z][\w-]*)([^<>]*)>/g;
  const attr = /([\w:.-]+)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/g;
  for (const t of text.matchAll(tag)) {
    for (const a of t[2]!.matchAll(attr)) {
      for (const tok of a[2]!.matchAll(/\u0001([a-zA-Z0-9_#]+)\u0002/g)) {
        const name = tok[1]!;
        const info = known[name];
        if (FIELD.test(name) || name === "field_#" || !info || !info.attr) {
          issues.push({
            check: "attribute-safety",
            message: `${name} is inside the ${a[1]} attribute of <${t[1]}>. Only number, flag, class, style and Jcink URL macros may go in attributes.`,
            line: lineAt(text, t.index!),
          });
        }
      }
    }
  }
  return issues;
}

// Pieces Jcink's wiki marks as required.
const REQUIRED: Partial<Record<MacroScope, { text: string; why: string }[]>> = {
  wrapper: [
    { text: "<% CSS %>", why: "the skin's stylesheet does not load without it" },
    { text: "<% BOARD %>", why: "the board itself does not display without it" },
    { text: "<% BOARD HEADER %>", why: "Jcink's ads live here and must not be removed (Free ToS III.h)" },
    { text: "<% COPYRIGHT %>", why: "Jcink's copyright notice must stay (ToS III.f)" },
  ],
  cat_head: [{ text: "<% FORUM_ROWS %>", why: "no forum rows display without it" }],
  subf_head: [{ text: "<% FORUM_ROWS %>", why: "no subforum rows display without it" }],
  topic_list_head: [{ text: "<% TOPIC_ROWS %>", why: "no topic rows display without it" }],
  memberlist_head: [{ text: "<% MEMBERLIST_ROWS %>", why: "no members display without it" }],
  post_row: [
    { text: "<a name='entry<!-- |pid| -->'></a>", why: "links to a single post do not jump to it without this anchor" },
    {
      text: `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
      why: "quick-edit only works with this exact block",
    },
  ],
};

export function checkRequired(scope: MacroScope, html: string): CheckIssue[] {
  const issues: CheckIssue[] = [];
  for (const r of REQUIRED[scope] ?? []) {
    if (!html.includes(r.text)) {
      issues.push({ check: "required", message: `${scope} is missing ${r.text}: ${r.why}` });
    }
  }
  if (scope === "post_row") {
    const count = html.split('id="pid_<!-- |pid| -->"').length - 1;
    if (count > 1) issues.push({ check: "required", message: 'post_row uses id="pid_..." more than once, which breaks quick-edit' });
  }
  return issues;
}

export function checkTemplate(scope: MacroScope, html: string): CheckIssue[] {
  return [...checkMacroWhitelist(scope, html), ...checkAttributeSafety(scope, html), ...checkRequired(scope, html)];
}
