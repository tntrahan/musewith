import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { buildSkinXml, buildTemplatesXml, jcinkDate, parseSkinXml } from "../jcink/xml";

const EXPORTS = [
  "reference/foundation/Foundation-Full.xml",
  "reference/sunshine-summertime/Sunshine &amp; Summertime-Full.xml",
];

describe("Jcink skin XML", () => {
  for (const file of EXPORTS) {
    it(`rebuilds ${file.split("/")[1]} byte for byte`, () => {
      const original = fs.readFileSync(file, "utf8");
      const skin = parseSkinXml(original);
      expect(skin.templates.length).toBeGreaterThan(0);
      expect(buildSkinXml(skin)).toBe(original);
    });
  }

  it("reads Foundation's sections", () => {
    const skin = parseSkinXml(fs.readFileSync(EXPORTS[0]!, "utf8"));
    expect(skin.skinName).toBe("Foundation");
    expect(skin.templates.map(([n]) => n).sort()).toEqual(
      ["board_stats", "cat_head", "forum_row", "memberlist_head", "memberlist_row", "mini_profile", "post_row", "profile", "redirect_row", "subf_head", "topic_list_head", "topic_row"],
    );
    expect(skin.macros.length).toBe(58);
    expect(skin.wrapper).toContain("<% BOARD HEADER %>");
  });

  it("refuses content that would break the XML", () => {
    const skin = parseSkinXml(fs.readFileSync(EXPORTS[0]!, "utf8"));
    skin.templates[0]![1] += "</item>";
    expect(() => buildSkinXml(skin)).toThrow();
  });

  it("formats dates the way Jcink does", () => {
    expect(jcinkDate(new Date(Date.UTC(2026, 10, 28, 20, 22, 18)))).toBe("Saturday 28th of November 2026 08:22:18 PM");
    expect(jcinkDate(new Date(Date.UTC(2026, 10, 1, 0, 5, 0)))).toBe("Sunday 1st of November 2026 12:05:00 AM");
  });
});

describe("templates-only skin XML", () => {
  it("matches Jcink's own templates-only file byte for byte", () => {
    const real = fs.readFileSync("reference/jcink-default/default-templates-1.0.1.xml", "utf8");
    const name = /<skinname>([\s\S]*?)<\/skinname>/.exec(real)![1]!;
    const items = [...real.matchAll(/<item name='([^']*)'>([\s\S]*?)<\/item>/g)].map((m) => [m[1]!, m[2]!] as [string, string]);
    expect(items.length).toBe(9);
    expect(buildTemplatesXml(name, items)).toBe(real);
  });
});
