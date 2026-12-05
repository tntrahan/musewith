// The field sheet (CLAUDE.md section 13, package contents): what each custom profile field the
// skin uses is for, what kind of answer it holds, and which field number on the buyer's board
// fills it. Built from the picked parts' field roles (partFields), so it always matches the skin.
// The paid package and the builder's "Download field sheet" button use the same code.
// Jcink's own names for field types are not in our saved wiki pages, so the sheet describes the
// answer in plain words instead of guessing them. Browser safe: no zod, no Node.

import type { FieldInfo } from "./frame";

export interface FieldSheetRow {
  role: string;
  name: string;
  about: string; // the rest of the label, when it says more than the name
  answer: string; // the kind of answer, in plain words
  field: number | null; // the board's field number, or null when the buyer still has to make it
}

const ANSWERS: Record<FieldInfo["kind"], string> = {
  text: "A short answer, one line",
  long: "Long text, several paragraphs",
  url: "A full web address, starting with https://",
};

export function fieldSheetRows(roles: Record<string, FieldInfo>, mapping: Record<string, number>): FieldSheetRow[] {
  return Object.entries(roles).map(([role, info]) => {
    const custom = role.match(/^field_(\d+)$/);
    // A buyer's own fact: its label reads "Eyes (field 15)".
    const name = custom ? info.label.replace(/\s*\(field \d+\)$/, "") : info.label.split(/[:(]/)[0]!.trim();
    // Only a note after a colon describes the field. Notes in brackets repeat the kind of answer.
    const colon = info.label.indexOf(":");
    const rest = custom || colon < 0 ? "" : info.label.slice(colon + 1).trim();
    return {
      role,
      name,
      about: rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : "",
      answer: ANSWERS[info.kind],
      field: custom ? Number(custom[1]) : (mapping[role] ?? null),
    };
  });
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// A plain page the buyer can open, print or keep. No scripts, no outside files.
export function fieldSheetHtml(skinName: string, rows: FieldSheetRow[]): string {
  const ready = rows.filter((r) => r.field !== null);
  const todo = rows.filter((r) => r.field === null);
  const item = (r: FieldSheetRow) =>
    `<li><h3>${esc(r.name)}${r.field !== null ? ` <span class="num">field ${r.field}</span>` : ""}</h3>${r.about ? `<p>${esc(r.about)}</p>` : ""}<p class="kind">${esc(r.answer)}</p></li>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(skinName)}: field sheet</title>
<style>
body { margin: 0 auto; max-width: 720px; padding: 24px 16px; font: 16px/1.55 system-ui, sans-serif; color: #1f2328; background: #fff; }
h1 { font-size: 1.6rem; margin: 0 0 8px; }
h2 { font-size: 1.2rem; margin: 28px 0 8px; }
h3 { font-size: 1.05rem; margin: 0 0 4px; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
li { border: 1px solid #d0d7de; border-radius: 8px; padding: 12px 14px; }
li p { margin: 0 0 4px; }
.num { font-weight: 400; color: #57606a; }
.kind { color: #57606a; }
.lead { color: #57606a; }
</style>
</head>
<body>
<h1>${esc(skinName)}: field sheet</h1>
<p class="lead">The custom profile fields this skin uses. Every field is optional: a field a member leaves blank hides on the board. Set up fields in your Admin CP, under Custom Profile Fields.</p>
${todo.length ? `<h2>Fields to make</h2>\n<p>Your board has no field for these yet. Make each one, then put its number into the skin builder.</p>\n<ul>\n${todo.map(item).join("\n")}\n</ul>` : ""}
${ready.length ? `<h2>Fields already on your board</h2>\n<p>The skin reads these field numbers.</p>\n<ul>\n${ready.map(item).join("\n")}\n</ul>` : ""}
${rows.length ? "" : "<p>This skin uses no custom profile fields.</p>"}
</body>
</html>
`;
}
