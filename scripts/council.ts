// The council (Tracey, 2026-12-09): Claude Code asks Gemini to review a plan before building.
// Gemini only consults and catches issues. Claude Code writes the code.
//
// Run: npx tsx scripts/council.ts <question.md> [--out docs/council/<name>.md] [--model <id>]
//   question.md: the plan or question, with whatever project notes Gemini needs. {{file:<path>}}
//   in it pulls in that file.
//   The answer prints, and is added to the --out file (the discussion log) when given.
//   Round two and later: put the earlier discussion and Claude's revised plan in question.md.
//
// The key: Tracey stores a Gemini API key from Google AI Studio in the cloud environment, as a
// network secret for generativelanguage.googleapis.com (header x-goog-api-key), or as the
// environment variable GEMINI_API_KEY. It never goes in this repo or in the chat.
// Needs NODE_USE_ENV_PROXY=1 in cloud sessions (CLAUDE.md, section 12).

import fs from "node:fs";
import path from "node:path";

const HOST = "https://generativelanguage.googleapis.com/v1beta";
const ROLE = `You are a senior front-end engineer reviewing a plan by another AI (Claude Code) for MuseWith, a skin builder for Jcink roleplay forums. Your job is to consult and catch problems, not to write the code.
Be concrete and blunt. For each problem: what goes wrong, in which case, and what to do instead.
End with exactly one line: "VERDICT: AGREE" if the plan should be built as written, or "VERDICT: CHANGES" followed by the changes you need before you would agree.`;

function headers(): Record<string, string> {
  const h: Record<string, string> = { "content-type": "application/json" };
  if (process.env.GEMINI_API_KEY) h["x-goog-api-key"] = process.env.GEMINI_API_KEY;
  return h;
}

async function call(url: string, init?: RequestInit): Promise<unknown> {
  const r = await fetch(url, { ...init, headers: headers() });
  const text = await r.text();
  if (!r.ok) throw new Error(`Gemini said ${r.status}: ${text.slice(0, 400)}`);
  return JSON.parse(text);
}

// The newest Pro model the key can use, else the newest Flash.
async function pickModel(): Promise<string> {
  const list = (await call(`${HOST}/models?pageSize=200`)) as { models?: { name: string; supportedGenerationMethods?: string[] }[] };
  const names = (list.models ?? []).filter((m) => m.supportedGenerationMethods?.includes("generateContent")).map((m) => m.name.replace(/^models\//, ""));
  const version = (n: string) => parseFloat(/gemini-(\d+(?:\.\d+)?)/.exec(n)?.[1] ?? "0");
  const plain = (kind: string) => names.filter((n) => new RegExp(`^gemini-[\\d.]+-${kind}$`).test(n)).sort((a, b) => version(b) - version(a));
  const pick = plain("pro")[0] ?? plain("flash")[0] ?? names.find((n) => n.startsWith("gemini"));
  if (!pick) throw new Error(`no Gemini model found. The key sees: ${names.join(", ")}`);
  return pick;
}

async function ask(model: string, question: string): Promise<string> {
  const body = { systemInstruction: { parts: [{ text: ROLE }] }, contents: [{ role: "user", parts: [{ text: question }] }] };
  const r = (await call(`${HOST}/models/${model}:generateContent`, { method: "POST", body: JSON.stringify(body) })) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  return (r.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("").trim();
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const file = args.find((a) => !a.startsWith("--") && !args[args.indexOf(a) - 1]?.startsWith("--"));
  if (!file) throw new Error("usage: npx tsx scripts/council.ts <question.md> [--out file] [--model id]");
  const flag = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
  // {{file:<path>}} pulls in another file, so a question can include the plan it asks about.
  const question = fs.readFileSync(file, "utf8").replace(/\{\{file:([^}]+)\}\}/g, (_m, p: string) => fs.readFileSync(p.trim(), "utf8"));
  let model = flag("--model") ?? (await pickModel());
  let answer: string;
  try {
    answer = await ask(model, question);
  } catch (e) {
    // A free key may not reach Pro: fall back to Flash once.
    if (flag("--model") || !/429|403/.test(String(e))) throw e;
    model = model.replace(/-pro$/, "-flash");
    answer = await ask(model, question);
  }
  console.log(`[${model}]\n${answer}`);
  const out = flag("--out");
  if (out) {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const when = new Date().toISOString().slice(0, 16).replace("T", " ");
    fs.appendFileSync(out, `\n## Claude Code asked (${when})\n\n${question.trim()}\n\n## Gemini answered (${model})\n\n${answer}\n`);
  }
}

main().catch((e) => {
  console.error(String(e instanceof Error ? e.message : e));
  process.exit(1);
});
