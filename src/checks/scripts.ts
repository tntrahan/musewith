// Hard check: no script may poll the board, fetch pages or scrape (CLAUDE.md sections 10 and 14).
// Jcink bans "highly active scripts". Foundation's original Recent Posts code is the example
// this catches: a hidden iframe running a search, checked every half second.

import type { CheckIssue } from "./balance";

const BANNED: [RegExp, string][] = [
  [/\bfetch\s*\(/, "fetch() requests pages from the board"],
  [/XMLHttpRequest/, "XMLHttpRequest requests pages from the board"],
  [/\$\.(get|post|ajax|getJSON)\s*\(|\.load\s*\(\s*['"]/, "jQuery page requests"],
  [/createElement\(\s*['"]iframe['"]\s*\)/, "hidden iframes load extra pages"],
  [/setInterval\s*\(/, "setInterval repeats work forever"],
];

export function checkScripts(html: string): CheckIssue[] {
  const issues: CheckIssue[] = [];
  for (const block of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    for (const [pattern, why] of BANNED) {
      if (pattern.test(block[1]!)) {
        const line = html.slice(0, block.index!).split("\n").length;
        issues.push({ check: "scripts", message: `Script not allowed: ${why}`, line });
      }
    }
  }
  return issues;
}
