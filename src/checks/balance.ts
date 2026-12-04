// Hard checks: CSS brace balance and HTML comment nesting (CLAUDE.md section 14).
// Jcink macros like <!-- |name| --> are HTML comments, so a stray or nested
// comment can silently swallow part of a template.

export interface CheckIssue {
  check: string;
  message: string;
  // Hard issues block release. Soft issues go to Tracey's QA queue. Advice is shown to the
  // buyer, who confirms it once at checkout (contrast, Tracey 2026-12-04). Default is hard.
  severity?: "hard" | "soft" | "advice";
  // 1-based line where the problem was found, when known.
  line?: number;
}

function lineAt(text: string, index: number): number {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i++) if (text[i] === "\n") line++;
  return line;
}

// Counts { and } outside CSS comments and strings.
export function checkCssBraces(css: string): CheckIssue[] {
  const issues: CheckIssue[] = [];
  const open: number[] = [];
  let i = 0;
  while (i < css.length) {
    const ch = css[i];
    if (ch === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end === -1) {
        issues.push({ check: "css-braces", message: "Unclosed CSS comment", line: lineAt(css, i) });
        return issues;
      }
      i = end + 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < css.length && css[j] !== ch && css[j] !== "\n") {
        if (css[j] === "\\") j++;
        j++;
      }
      i = j + 1;
      continue;
    }
    if (ch === "{") open.push(i);
    else if (ch === "}") {
      if (open.length === 0) {
        issues.push({ check: "css-braces", message: "Extra closing brace", line: lineAt(css, i) });
      } else open.pop();
    }
    i++;
  }
  for (const idx of open) {
    issues.push({ check: "css-braces", message: "Unclosed opening brace", line: lineAt(css, idx) });
  }
  return issues;
}

// Jcink macros look like comments (<!-- |name| -->) but Jcink replaces them with
// values before the page reaches the browser. Jcink's required quick-edit block even
// nests one inside a real comment. So macros are swapped for plain text first.
const MACRO = /<!-- \|[a-zA-Z0-9_#]+\| -->/g;

// Every <!-- must close with --> before the next <!-- opens.
export function checkHtmlComments(rawHtml: string): CheckIssue[] {
  // Same length replacement keeps line numbers right.
  const html = rawHtml.replace(MACRO, (m) => "M".repeat(m.length));
  const issues: CheckIssue[] = [];
  let i = 0;
  let openAt = -1;
  while (i < html.length) {
    if (html.startsWith("<!--", i)) {
      if (openAt !== -1) {
        issues.push({
          check: "html-comments",
          message: "Comment opened inside another comment",
          line: lineAt(html, i),
        });
      }
      openAt = i;
      i += 4;
      continue;
    }
    if (html.startsWith("-->", i)) {
      if (openAt === -1) {
        issues.push({ check: "html-comments", message: "Comment closed but never opened", line: lineAt(html, i) });
      }
      openAt = -1;
      i += 3;
      continue;
    }
    i++;
  }
  if (openAt !== -1) {
    issues.push({ check: "html-comments", message: "Comment never closed", line: lineAt(html, openAt) });
  }
  return issues;
}
