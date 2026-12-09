// Visual diff against the last good render (CLAUDE.md section 14, a soft flag for Tracey's QA
// queue). Compares two gallery folders by their shots.json lists (written by scripts/gallery.ts)
// and writes <new>/diff.html: every shot that changed, with the old picture beside the new one,
// plus shots that are new or gone. It never fails a run: a change may be on purpose, and a
// person decides.
//
// Run: npx tsx scripts/visual-diff.ts <last good gallery> <new gallery>
// In CI the last good gallery is the newest passing run's "review-gallery" download.
import fs from "node:fs";
import path from "node:path";

type Shots = Record<string, { file: string; hash: string }>;

export interface ShotDiff {
  changed: string[];
  added: string[];
  gone: string[];
}

export function diffShots(before: Shots, after: Shots): ShotDiff {
  const changed: string[] = [];
  const added: string[] = [];
  for (const name of Object.keys(after).sort()) {
    const was = before[name];
    if (!was) added.push(name);
    else if (was.hash !== after[name]!.hash) changed.push(name);
  }
  const gone = Object.keys(before)
    .filter((n) => !after[n])
    .sort();
  return { changed, added, gone };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function diffPage(d: ShotDiff, after: Shots): string {
  const row = (name: string) =>
    `<section><h3>${esc(name)}</h3><div class="pair"><figure><img src="before/${esc(name)}.jpg" alt="Before"><figcaption>Last good run</figcaption></figure><figure><img src="${esc(after[name]!.file)}" alt="Now"><figcaption>This run</figcaption></figure></div></section>`;
  const list = (title: string, names: string[]) => (names.length ? `<h2>${title} (${names.length})</h2><ul>${names.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Visual changes</title>
<style>
  body { font: 15px/1.5 system-ui, sans-serif; margin: 16px; background: #fafafa; color: #222; }
  .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  figure { margin: 0; }
  img { width: 100%; border: 1px solid #ccc; }
  figcaption { font-size: 13px; color: #555; }
  section { margin-bottom: 32px; }
</style>
</head>
<body>
<h1>Visual changes since the last good run</h1>
<p>A soft flag: a person checks each change. Changes on purpose need nothing.</p>
${d.changed.length ? `<h2>Changed (${d.changed.length})</h2>${d.changed.map(row).join("\n")}` : "<p>No shot changed.</p>"}
${list("New shots", d.added)}
${list("Shots no longer taken", d.gone)}
</body>
</html>
`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const [beforeDir, afterDir] = process.argv.slice(2);
  if (!beforeDir || !afterDir) {
    console.error("Usage: npx tsx scripts/visual-diff.ts <last good gallery> <new gallery>");
    process.exit(2);
  }
  const read = (dir: string): Shots | null => {
    const f = path.join(dir, "shots.json");
    return fs.existsSync(f) ? (JSON.parse(fs.readFileSync(f, "utf8")) as Shots) : null;
  };
  const before = read(beforeDir);
  const after = read(afterDir);
  if (!before || !after) {
    console.log("No shots.json to compare against. Skipping the visual diff.");
    process.exit(0);
  }
  const d = diffShots(before, after);
  fs.mkdirSync(path.join(afterDir, "before"), { recursive: true });
  for (const name of d.changed) fs.copyFileSync(path.join(beforeDir, before[name]!.file), path.join(afterDir, "before", `${name}.jpg`));
  fs.writeFileSync(path.join(afterDir, "diff.html"), diffPage(d, after));
  const summary = `Visual diff: ${d.changed.length} changed, ${d.added.length} new, ${d.gone.length} gone. See diff.html in the review-gallery download.`;
  console.log(summary);
  for (const n of d.changed) console.log(`  changed: ${n}`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${summary}\n\n${d.changed.map((n) => `- ${n}`).join("\n")}\n`);
  }
}
