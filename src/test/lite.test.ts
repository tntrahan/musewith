// Free Lite Edits (src/lite/edit.ts): every edit map matches its template, every edit
// keeps the code whole, and nothing an edit produces trips Jcink's post changes.

import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { applyEdits, emptyState, jcinkProblems, pieceRange, readColors, readImage, stripNotes, type LiteMap } from "../lite/edit";

const root = path.resolve(__dirname, "../..");
const dirs = fs
  .readdirSync(path.join(root, "templates"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== "tools")
  .flatMap((d) => fs.readdirSync(path.join(root, "templates", d.name)).map((n) => path.join(root, "templates", d.name, n)))
  .filter((d) => fs.existsSync(path.join(d, "lite.json")));

// Tags opened and closed, ignoring void tags, style and script contents.
function balanced(html: string): boolean {
  const body = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "");
  const stack: string[] = [];
  const voids = new Set(["img", "br", "hr", "input", "meta", "link", "source", "wbr", "path", "ellipse", "circle", "line", "rect", "polygon", "polyline"]);
  for (const m of body.matchAll(/<(\/?)([a-zA-Z][\w-]*)[^>]*?(\/?)>/g)) {
    const name = m[2]!.toLowerCase();
    if (m[3] || voids.has(name)) continue;
    if (!m[1]) stack.push(name);
    else if (stack.pop() !== name) return false;
  }
  return stack.length === 0;
}

it("has edit maps for the post templates", () => {
  expect(dirs.length).toBeGreaterThanOrEqual(6);
});

for (const dir of dirs) {
  const name = path.basename(dir);
  const src = fs.readFileSync(path.join(dir, "template.html"), "utf8");
  const map = JSON.parse(fs.readFileSync(path.join(dir, "lite.json"), "utf8")) as LiteMap;

  describe(`Lite edits: ${name}`, () => {
    it("changes nothing with no choices, except notes when asked", () => {
      expect(applyEdits(src, map, { ...emptyState(), stripNotes: false })).toBe(src);
      const stripped = applyEdits(src, map, emptyState());
      expect(stripped).not.toMatch(/<!--|\/\*/);
      expect(stripped).toBe(stripNotes(src));
      expect(stripped).toContain("[dohtml]");
      expect(stripped).toContain('href="https://musewith.app"');
    });

    it("reads every color, font and image frame", () => {
      expect(readColors(src).length).toBeGreaterThan(3);
      for (const f of map.fonts) expect(src, f.family).toContain(`'${f.family}'`);
      for (const img of map.images) {
        const now = readImage(src, img);
        expect(now.height, img.label).not.toBeNull();
        if (img.width) expect(now.width, img.label).not.toBeNull();
      }
    });

    it("finds every piece, and deleting any one keeps the code whole and the credit in", () => {
      map.pieces.forEach((p, i) => {
        expect(pieceRange(src, p), p.label).not.toBeNull();
        const out = applyEdits(src, map, { ...emptyState(), deleted: [i], stripNotes: false });
        expect(out.length, p.label).toBeLessThan(src.length);
        expect(balanced(out), p.label).toBe(true);
        expect(out).toContain('href="https://musewith.app"');
      });
      const all = applyEdits(src, map, { ...emptyState(), deleted: map.pieces.map((_, i) => i) });
      expect(balanced(all)).toBe(true);
      expect(all).toContain('href="https://musewith.app"');
    });

    it("applies colors, fonts and sizes, and stays safe for Jcink posts", () => {
      const colors = readColors(src);
      const state = emptyState();
      state.colors[colors[0]!.name] = "#123456";
      state.fonts[map.fonts[0]!.family] = "Josefin Sans";
      map.images.forEach((img, i) => {
        state.images[i] = { height: img.height[1], width: img.width?.[0], focus: "top" };
      });
      const out = applyEdits(src, map, state);
      expect(out).toContain(`${colors[0]!.name}: #123456`);
      expect(out).toContain("'Josefin Sans'");
      expect(out).not.toContain(`'${map.fonts[0]!.family}'`);
      expect(out).toMatch(/family=Josefin\+Sans[&']/);
      expect(out).toContain("object-position: center top");
      expect(out).toContain(`height: ${map.images[0]!.height[1]}px`);
      expect(jcinkProblems(out)).toEqual([]);
      expect(balanced(out)).toBe(true);
    });
  });
}
