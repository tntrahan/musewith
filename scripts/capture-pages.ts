// Downloads a handful of test board pages while the capture skin is the board default.
// Saves them to reference/captures/ for the mock renderer. Guest view only.
// Run: npx tsx scripts/capture-pages.ts
// Keeps load light (Jcink Free ToS IV): one page at a time, a pause between, about 8 pages.
import fs from "node:fs";

const BOARD = "https://parrishrepository.jcink.net";
const OUT = "reference/captures";
const PAUSE_MS = 1500;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function get(url: string): Promise<string> {
  const res = await fetch(url, { headers: { "User-Agent": "Musewith skin capture (test board owner's tool)" } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

function isCapture(html: string): boolean {
  return html.includes('<mw-slot n="board">');
}

function firstId(html: string, param: string): string | undefined {
  return new RegExp(`${param}=(\\d+)`).exec(html)?.[1];
}

fs.mkdirSync(OUT, { recursive: true });
const saved: string[] = [];
async function save(name: string, url: string) {
  const html = await get(url);
  if (!isCapture(html)) throw new Error(`${name}: the capture skin is not active. Make it the board default first.`);
  fs.writeFileSync(`${OUT}/${name}.html`, html);
  saved.push(`${name} <- ${url}`);
  await sleep(PAUSE_MS);
  return html;
}

const index = await save("index", `${BOARD}/index.php`);
const forumId = firstId(index, "showforum");
if (forumId) {
  const forum = await save("forum", `${BOARD}/index.php?showforum=${forumId}`);
  const topicId = firstId(forum, "showtopic") ?? firstId(index, "showtopic");
  if (topicId) await save("topic", `${BOARD}/index.php?showtopic=${topicId}`);
}
const userIds = [...new Set([...index.matchAll(/showuser=(\d+)/g)].map((m) => m[1]!))].slice(0, 2);
for (const [i, id] of userIds.entries()) await save(`profile-${i + 1}`, `${BOARD}/index.php?showuser=${id}`);
await save("members", `${BOARD}/index.php?act=Members`);

console.log(`Saved ${saved.length} pages:\n  ${saved.join("\n  ")}`);
