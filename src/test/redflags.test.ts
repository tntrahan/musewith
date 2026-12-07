// Checks every stylesheet for a design pattern Tracey bans (reference/notes/ai-red-flags.md):
// a thick stripe down one side of a rounded box. Color a box with a thin border all round,
// a tint or its heading instead.
import { expect, it as test } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function cssFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "node_modules" ? [] : cssFiles(path);
    return name.endsWith(".css") ? [path] : [];
  });
}

/** Rules that round a box and give only one side a border of 3px or more. */
function sideStripes(css: string): string[] {
  const found: string[] = [];
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const m of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const body = m[2] ?? "";
    const radius = /border-radius\s*:\s*(?!0[;\s]|0$)[^;]+/.test(body);
    const side = /border-(left|right|top|bottom|inline-start|inline-end)\s*:\s*([3-9]|\d{2,})px\s+(solid|double)/.test(body)
      || /border-(left|right|top|bottom|inline-start|inline-end)-width\s*:\s*([3-9]|\d{2,})px/.test(body);
    if (radius && side) found.push((m[1] ?? "").trim());
  }
  return found;
}

test("no thick stripe down one side of a rounded box", () => {
  const files = ["site", "scripts", "library", "templates"].flatMap((d) => cssFiles(d));
  const hits = files.flatMap((f) => sideStripes(readFileSync(f, "utf8")).map((sel) => `${f}: ${sel}`));
  expect(hits, "One-sided stripe on a rounded box (ai-red-flags.md):\n" + hits.join("\n")).toEqual([]);
});

test("the stripe check catches the banned pattern", () => {
  expect(sideStripes(".a { border-left: 4px solid red; border-radius: 6px; }").length).toBe(1);
  expect(sideStripes(".a { border: 1px solid red; border-radius: 6px; }").length).toBe(0);
  expect(sideStripes(".a { border-bottom: 3px solid red; }").length).toBe(0);
});
