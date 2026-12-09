import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { buildPackage, PACKAGE_FILES } from "../render/package";
import { parseSkinXml } from "../jcink/xml";
import { parseThemeSpec } from "../spec/schema";

const load = (f: string) => JSON.parse(fs.readFileSync(`library/specs/${f}`, "utf8"));

describe("download package", () => {
  it("builds every file for every library skin, with no scripts in the guides", () => {
    for (const f of fs.readdirSync("library/specs").filter((x) => x.endsWith(".json"))) {
      const pkg = buildPackage(load(f));
      expect(Object.keys(pkg.files).sort(), f).toEqual([...PACKAGE_FILES].sort());
      for (const name of PACKAGE_FILES.filter((n) => n.endsWith(".html"))) {
        expect(pkg.files[name], `${f} ${name}`).not.toMatch(/<script|<link |@import|https?:\/\/[^"<\s]*\.(js|css)\b/);
      }
    }
  });

  it("puts the full skin's 12 templates, unchanged, in the templates-only file", () => {
    const pkg = buildPackage(load("foundation.json"));
    const full = parseSkinXml(pkg.files["skin.xml"]);
    const only = pkg.files["skin-templates-only.xml"];
    expect(full.templates.length).toBe(12);
    for (const [name, html] of full.templates) expect(only).toContain(`<item name='${name}'>${html}</item>`);
    expect(only).not.toContain("<stylesheet>");
    expect(only).not.toContain("<wrappers>");
  });

  it("lists the picked header's image spot and the background photo in the image guide", () => {
    const spec = load("foundation.json");
    spec.parts.header = { part: "header.hero", modifiers: {} };
    const guide = buildPackage(spec).files["image-guide.html"];
    expect(guide).toContain("Header image");
    expect(guide).toContain("1600 × 600 px");
    expect(guide).toContain("Page background");
  });

  it("leaves forum images out when the skin shows none", () => {
    const spec = parseThemeSpec(load("foundation.json"));
    spec.tokens.forumImages.style = "none";
    expect(buildPackage(spec).files["image-guide.html"]).not.toContain("Forum images");
  });

  it("names only Admin CP places from Jcink's wiki in the install guide", () => {
    const guide = buildPackage(load("foundation.json")).files["install-guide.html"];
    const wiki = fs.readFileSync("reference/jcink-wiki/jfb-skinning-importing-exporting.txt", "utf8");
    for (const place of [...guide.matchAll(/<b>([^<]+)<\/b>/g)].map((m) => m[1]!)) {
      expect(wiki.toLowerCase(), place).toContain(place.toLowerCase());
    }
  });
});
