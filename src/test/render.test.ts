import { describe, expect, it } from "vitest";
import { pickWith } from "./fixtures";
import { renderPick } from "../spec/arrangement";
import fs from "node:fs";
import { renderJcinkSkin } from "../render/jcink";
import { partFields } from "../render/blocks";
import { parseSkinXml } from "../jcink/xml";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";
import { AVATAR_SPOTS, COVER_PARTS, BOX_KINDS, FONT_SPOTS, FONT_SPOT_SELECTORS, type PieceSettings, type SlotEntry } from "../spec/sections";
import type { SlotArrangement } from "../spec/arrangement";
import { googleFontsHref, tokensToCss } from "../render/tokens";
import { toggleConfig } from "../render/frame";
import { checkContrast } from "../checks/tokens";

// Every template file in the library: parts, and the blocks that fill their slots.
const libraryHtml = () =>
  ["library/parts", "library/blocks"]
    .flatMap((dir) =>
      fs
        .readdirSync(dir, { recursive: true })
        .map(String)
        .filter((f) => f.endsWith(".html"))
        .map((f) => fs.readFileSync(`${dir}/${f}`, "utf8")),
    )
    .join("\n");

const foundation = () => JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")) as ThemeSpec;

describe("Jcink renderer with the Foundation parts", () => {
  it("builds a skin that passes every hard check", () => {
    const r = renderJcinkSkin(foundation(), { date: new Date(Date.UTC(2026, 10, 29)) });
    // Advice (contrast) counts here too: our own library skins stay easy to read.
    const hard = r.issues.filter((i) => i.severity !== "soft");
    if (process.env.SHOW_ISSUES) fs.writeFileSync(process.env.SHOW_ISSUES, r.issues.map((i) => `[${i.check}] ${i.message}`).join("\n") + "\n");
    expect(hard).toEqual([]);
  });

  it("produces XML that parses back to all 12 templates", () => {
    const r = renderJcinkSkin(foundation());
    const back = parseSkinXml(r.xml);
    expect(back.templates).toHaveLength(12);
    expect(back.skinName).toBe("Foundation");
    expect(back.wrapper).toContain("<% COPYRIGHT %>");
  });

  it("keeps hardcoded board details out and puts the buyer's name in", () => {
    const spec = foundation();
    spec.board = { name: "Tidewater & Co", tagline: "" };
    spec.images = {};
    const r = renderJcinkSkin(spec);
    expect(r.xml).not.toMatch(/parrishrepository|Parrish Repository|placeholder\.com/i);
    expect(r.skin.wrapper).toContain("Tidewater &amp; Co");
    expect(r.skin.wrapper).not.toContain("fh-tagline");
  });

  it("only includes mapped custom fields", () => {
    const spec = foundation();
    spec.fields = { pronouns: 7, tracker: 9 };
    const r = renderJcinkSkin(spec);
    const mini = r.skin.templates.find(([n]) => n === "mini_profile")![1];
    expect(mini).toContain("<!-- |field_7| -->");
    expect(mini).toContain('<span class="mw-link-src" data-mw-empty hidden><!-- |field_9| --></span>');
    expect(mini).not.toContain(">Age<");
  });

  it("writes the license comment when a buyer id is given", () => {
    const r = renderJcinkSkin(foundation(), { buyerId: "abc123" });
    expect(r.skin.wrapper).toContain("<!-- Musewith license abc123 -->");
  });
});

describe("stylesheet variables", () => {
  it("defines every CSS variable the skin uses", () => {
    const r = renderJcinkSkin(foundation());
    const all = r.skin.stylesheet + r.skin.wrapper + r.skin.templates.map(([, h]) => h).join("");
    const used = new Set([...all.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1]));
    const defined = new Set([...all.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
    expect([...used].filter((v) => !defined.has(v))).toEqual([]);
  });

  it("dims the background image per theme", () => {
    const css = renderJcinkSkin(foundation()).skin.stylesheet;
    expect(css).toMatch(/:root\[data-theme="dark"\] \{\n  --bg-filter: brightness\(0\.25\) saturate\(0\.4\);/);
    expect(css).toMatch(/:root\[data-theme="light"\] \{\n  --bg-filter: brightness\(1\) saturate\(1\);/);
  });
});

describe("mini profile", () => {
  it("leaves out the field box when no field in it is mapped", () => {
    const spec = foundation();
    spec.fields = {};
    const mini = renderJcinkSkin(spec).skin.templates.find(([n]) => n === "mini_profile")![1];
    expect(mini).not.toContain("mp-card");
  });
});

describe("post row name backdrop", () => {
  const postRow = (fields: Record<string, number>) => {
    const spec = foundation();
    spec.fields = fields;
    return renderJcinkSkin(spec).skin.templates.find(([n]) => n === "post_row")![1];
  };
  it("falls back to the character name so the layered effect always shows", () => {
    expect(postRow({})).toContain('<div class="post-user-group" aria-hidden="true"><!-- |author_name| --></div>');
  });
  it("uses the mapped field when there is one", () => {
    expect(postRow({ writerAlias: 1 })).toContain('<div class="post-user-group" aria-hidden="true"><span class="mw-fv" data-mw-empty><!-- |field_1| --></span></div>');
  });
});

describe("part options", () => {
  const withNav = (part: string, modifiers: Record<string, string | boolean>) => {
    const spec = foundation();
    spec.parts.navigation = { part, modifiers };
    return spec;
  };

  it("puts each option on <body> as a class, with defaults filled in", () => {
    const r = renderJcinkSkin(withNav("navigation.foundation", {}));
    expect(r.skin.wrapper).toMatch(/<body class="[^"]*\bmw-navigation-sticky-true\b/);
    expect(renderJcinkSkin(withNav("navigation.foundation", { sticky: false })).skin.wrapper).toContain("mw-navigation-sticky-false");
  });

  it("rejects an option the part does not have, or a value it does not allow", () => {
    expect(() => renderJcinkSkin(withNav("navigation.foundation", { side: "left" }))).toThrow(/no option "side"/);
    expect(() => renderJcinkSkin(withNav("navigation.sidebar", { side: "top" }))).toThrow(/must be one of left, right/);
  });
});

describe("sidebar navigation", () => {
  for (const side of ["left", "right"]) {
    it(`builds a ${side} sidebar skin that passes every hard check`, () => {
      const spec = foundation();
      spec.parts.navigation = { part: "navigation.sidebar", modifiers: { side } };
      const r = renderJcinkSkin(spec);
      expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
      expect(r.skin.wrapper).toContain(`mw-shell-sidebar mw-navigation-side-${side}`);
      // The breadcrumb moves under Jcink's board header, which stays in the board column.
      const w = r.skin.wrapper;
      expect(w.indexOf("<% BOARD HEADER %>")).toBeLessThan(w.indexOf('id="mw-crumbs"'));
      expect(w.indexOf('id="mw-sidebar"')).toBeLessThan(w.indexOf('id="wrapper"'));
    });
  }
});

describe("header parts", () => {
  const withHeader = (part: string, modifiers: Record<string, string | boolean> = {}, image = false) => {
    const spec = foundation();
    spec.parts.header = { part, modifiers };
    spec.images = image ? { header: "https://files.jcink.net/uploads2/test/header.jpg" } : {};
    return spec;
  };

  for (const part of ["header.none", "header.slim", "header.hero"]) {
    it(`${part} passes every hard check`, () => {
      const r = renderJcinkSkin(withHeader(part, {}, true));
      expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
    });
  }

  it("shows the slim banner's image strip only when there is a header image", () => {
    expect(renderJcinkSkin(withHeader("header.slim", {}, true)).skin.wrapper).toContain("mhs-strip");
    expect(renderJcinkSkin(withHeader("header.slim")).skin.wrapper).not.toContain("mhs-strip");
  });

  it("puts the hero's options on <body>", () => {
    const w = renderJcinkSkin(withHeader("header.hero", { align: "left" })).skin.wrapper;
    expect(w).toContain("mw-header-align-left");
  });

});

describe("index parts", () => {
  for (const part of ["index.rows", "index.cards", "index.grid"]) {
    for (const modifiers of [{ category: "banner", subforums: "inline" }, { category: "line", subforums: "list" }]) {
      it(`${part} with ${modifiers.category} and ${modifiers.subforums} passes every hard check`, () => {
        const spec = foundation();
        spec.parts.index = { part, modifiers };
        const r = renderJcinkSkin(spec);
        expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
        expect(r.skin.wrapper).toContain(`mw-index-category-${modifiers.category} mw-index-subforums-${modifiers.subforums}`);
        // Jcink's name macro is already a link. Nesting it in another link breaks the page.
        const row = r.skin.templates.find(([n]) => n === "forum_row")![1];
        expect(row).not.toContain("<!-- |name| -->");
      });
    }
  }
});

describe("post row parts", () => {
  const combos: [string, Record<string, string | boolean>][] = [
    ["postRow.side", { side: "left", header: "layered", info: "list", signature: "show" }],
    ["postRow.side", { side: "right", header: "plain", info: "chips", signature: "hide" }],
    ["postRow.side", { side: "left", alternate: true, reveal: "hover" }],
    ["postRow.top", { header: "plain", info: "chips" }],
    ["postRow.icon", { header: "layered", info: "list", signature: "hide" }],
    ["postRow.editorial", { side: "right", dropcap: "on", info: "list", signature: "show" }],
    ["postRow.editorial", { side: "left", dropcap: "off", info: "chips", signature: "hide" }],
    ["postRow.dossier", { side: "left", photo: "tall", info: "list", signature: "show" }],
    ["postRow.dossier", { side: "right", photo: "round", info: "chips", signature: "hide" }],
  ];
  for (const [part, modifiers] of combos) {
    it(`${part} ${Object.values(modifiers).join(" ")} passes every hard check`, () => {
      const spec = foundation();
      spec.parts.postRow = { part, modifiers };
      const r = renderJcinkSkin(spec);
      expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
    });
  }

  it("shows 'written by' only when the writer's alias field is mapped", () => {
    const spec = foundation();
    spec.parts.postRow = { part: "postRow.side", modifiers: {} };
    const row = () => renderJcinkSkin(spec).skin.templates.find(([n]) => n === "post_row")![1];
    expect(row()).toContain('written by <span class="mw-fv" data-mw-empty><!-- |field_1| --></span>');
    delete spec.fields.writerAlias;
    expect(row()).not.toContain("written by");
    // The faded name still shows, using the character's name.
    expect(row()).toContain('<div class="mwp-layer" aria-hidden="true"><!-- |author_name| --></div>');
  });
});

describe("profile parts", () => {
  for (const part of ["profile.single", "profile.tabbed", "profile.split"]) {
    for (const header of ["portrait", "banner"]) {
      it(`${part} with a ${header} header passes every hard check`, () => {
        const spec = foundation();
        spec.parts.profile = { part, modifiers: { header } };
        const r = renderJcinkSkin(spec);
        expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
        // "Played by" hides itself on accounts with no OOC parent (parent_id 0).
        const html = r.skin.templates.find(([n]) => n === "profile")![1];
        expect(html).toContain('class="mwpf-item mwpf-parent-<!-- |parent_id| -->"');
      });
    }
  }
});

describe("stylistic profile parts", () => {
  const picks: [string, Record<string, string>][] = [
    ["profile.cover", { side: "right", dropcap: "on" }],
    ["profile.cover", { side: "left", dropcap: "off" }],
    ["profile.dossier", { side: "left", photo: "tall" }],
    ["profile.dossier", { side: "right", photo: "round" }],
  ];
  for (const [part, modifiers] of picks) {
    it(`${part} ${Object.values(modifiers).join(" ")} passes every hard check`, () => {
      const spec = foundation();
      spec.parts.profile = { part, modifiers };
      const r = renderJcinkSkin(spec);
      expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
      const html = r.skin.templates.find(([n]) => n === "profile")![1];
      expect(html).toContain('class="mwpf-item mwpf-parent-<!-- |parent_id| -->"');
    });
  }
});

describe("stylistic header parts", () => {
  const picks: [string, Record<string, string | boolean>][] = [
    ["header.split", { side: "right", name: "capitals" }],
    ["header.split", { side: "left", name: "script" }],
    ["header.arch", { frame: "circle" }],
    ["header.arch", { frame: "oval" }],
  ];
  for (const [part, modifiers] of picks) {
    it(`${part} ${Object.values(modifiers).join(" ")} passes every hard check`, () => {
      const spec = foundation();
      spec.parts.header = { part, modifiers } as ThemeSpec["parts"]["header"];
      const r = renderJcinkSkin(spec);
      expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
      expect(r.skin.wrapper).toContain('class="mhh ');
      expect(r.skin.wrapper).toContain("<% BOARD HEADER %>");
    });
  }
});

describe("stylistic navigation parts", () => {
  const picks: [string, Record<string, string>][] = [
    ["navigation.rail", { side: "right", name: "hidden" }],
    ["navigation.rail", { side: "left", name: "sideways" }],
    ["navigation.ribbons", { end: "point", length: "short" }],
    ["navigation.ribbons", { end: "flat", length: "long" }],
  ];
  for (const [part, modifiers] of picks) {
    it(`${part} ${Object.values(modifiers).join(" ")} passes every hard check`, () => {
      const spec = foundation();
      spec.parts.navigation = { part, modifiers } as ThemeSpec["parts"]["navigation"];
      const r = renderJcinkSkin(spec);
      expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
      expect(r.skin.wrapper).toContain("data-mw-switcher");
      expect(r.skin.wrapper).toContain('<nav id="mw-crumbs"');
      for (const [k, v] of Object.entries(modifiers)) expect(r.skin.wrapper).toContain(`mw-navigation-${k}-${v}`);
    });
  }
});

describe("stylistic index parts", () => {
  const picks: [string, Record<string, string>][] = [
    ["index.contents", { numbering: "roman", leader: "dots", subforums: "inline" }],
    ["index.contents", { numbering: "none", leader: "rule", subforums: "list" }],
    ["index.feature", { side: "alternate", category: "masthead", subforums: "list" }],
    ["index.feature", { side: "right", category: "banner", subforums: "inline" }],
  ];
  for (const [part, modifiers] of picks) {
    it(`${part} ${Object.values(modifiers).join(" ")} passes every hard check`, () => {
      const spec = foundation();
      spec.parts.index = { part, modifiers };
      const r = renderJcinkSkin(spec);
      expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
      for (const [k, v] of Object.entries(modifiers)) expect(r.skin.wrapper).toContain(`mw-index-${k}-${v}`);
      const row = r.skin.templates.find(([n]) => n === "forum_row")![1];
      expect(row).toContain("data-mw-frame-source");
    });
  }
});

describe("topic list, member list and board stats parts", () => {
  const picks: [keyof ThemeSpec["parts"], string, Record<string, string>][] = [
    ["topicList", "topicList.compact", { prefix: "pill" }],
    ["topicList", "topicList.compact", { prefix: "bracket" }],
    ["topicList", "topicList.cards", { prefix: "pill", columns: "3", ruled: "on" }],
    ["topicList", "topicList.timeline", { prefix: "bracket", line: "dashed", marker: "dot" }],
    ["memberList", "memberList.table", {}],
    ["memberList", "memberList.portraits", { shape: "round", size: "small" }],
    ["memberList", "memberList.playbill", { columns: "1", avatar: "off" }],
    ["boardStats", "boardStats.strip", {}],
    ["boardStats", "boardStats.gazette", { rules: "single" }],
    ["boardStats", "boardStats.medallions", { shape: "circle" }],
  ];
  for (const [section, part, modifiers] of picks) {
    it(`${part} ${Object.values(modifiers).join(" ")} passes every hard check`, () => {
      const spec = foundation();
      spec.parts[section] = { part, modifiers };
      expect(renderJcinkSkin(spec).issues.filter((i) => i.severity !== "soft")).toEqual([]);
    });
  }
});

describe("JS layer", () => {
  it("ships in every wrapper and passes the banned-scripts check", () => {
    const r = renderJcinkSkin(foundation());
    expect(r.skin.wrapper).toContain("Account switcher. Jcink prints it inside #userlinks");
    expect(r.skin.stylesheet).toContain("The JS layer's styles");
    expect(r.issues.filter((i) => i.check === "scripts")).toEqual([]);
  });

  it("gives every navigation part a spot for the account switcher", () => {
    for (const part of ["navigation.foundation", "navigation.sidebar"]) {
      const spec = foundation();
      spec.parts.navigation = { part, modifiers: {} };
      expect(renderJcinkSkin(spec).skin.wrapper).toContain("data-mw-switcher");
    }
  });
});

describe("scroll buttons", () => {
  it("ship in every wrapper, outside the board, with labels", () => {
    const w = renderJcinkSkin(foundation()).skin.wrapper;
    expect(w).toContain('data-mw-scroll="top" aria-label="Back to top"');
    expect(w).toContain('data-mw-scroll="bottom" aria-label="Go to bottom"');
    expect(w.indexOf('class="mw-scroll"')).toBeGreaterThan(w.indexOf("<% COPYRIGHT %>"));
  });
});

describe("stock page styles", () => {
  it("ship in every stylesheet, after the base styles", () => {
    const css = renderJcinkSkin(foundation()).skin.stylesheet;
    expect(css).toContain("Stock pages: Jcink's own pages");
    // Hardcoded base colors must be overridden later in the sheet.
    expect(css.lastIndexOf(".searchlite {")).toBeGreaterThan(css.indexOf("background-color: #FF0;"));
    expect(css.lastIndexOf(".dlight {")).toBeGreaterThan(css.indexOf("background-color: #EFEFEF;"));
  });
});

describe("ornaments", async () => {
  const { buildOrnaments, checkOrnamentSvg, ornamentLevel } = await import("../render/ornaments");

  it("builds valid motifs for every family, seed and detail level", () => {
    for (const family of ["botanical", "celestial", "deco", "minimal"]) {
      for (let seed = 0; seed < 12; seed++) {
        for (const ornate of [0, 0.5, 1]) {
          const set = buildOrnaments({ family, amount: 1, seed, ornate })!;
          for (const [name, markup] of Object.entries(set)) expect(checkOrnamentSvg(name, markup)).toBeNull();
        }
      }
    }
  });

  it("gives different motifs for different seeds, and the same for the same seed", () => {
    const a = buildOrnaments({ family: "celestial", amount: 1, seed: 1 })!;
    const b = buildOrnaments({ family: "celestial", amount: 1, seed: 2 })!;
    expect(buildOrnaments({ family: "celestial", amount: 1, seed: 1 })).toEqual(a);
    expect(a.divider === b.divider && a.mark === b.mark).toBe(false);
  });

  it("rejects an unknown family and draws nothing for none", () => {
    expect(() => buildOrnaments({ family: "filigree", amount: 1, seed: 0 })).toThrow(/Unknown ornament family/);
    expect(buildOrnaments({ family: "none", amount: 1, seed: 0 })).toBeNull();
    expect(ornamentLevel(0.2)).toBe("light");
    expect(ornamentLevel(0.5)).toBe("medium");
    expect(ornamentLevel(0.9)).toBe("heavy");
  });

  it("puts the motifs and level on the skin", () => {
    const spec = foundation();
    spec.tokens.ornament = { family: "deco", amount: 0.9, ornate: 0.7, seed: 5 };
    const r = renderJcinkSkin(spec);
    expect(r.issues.filter((i) => i.severity !== "soft")).toEqual([]);
    expect(r.skin.wrapper).toContain(
      "mw-ornament-deco mw-orn-header mw-orn-headings mw-orn-posts mw-orn-marks mw-orn-corners mw-orn-corners-forums",
    );
    expect(r.skin.stylesheet).toContain("--orn-divider: url(\"data:image/svg+xml,");
    const plain = renderJcinkSkin(foundation());
    expect(plain.skin.wrapper).not.toContain("mw-orn-");
    expect(plain.skin.stylesheet).toContain("--orn-divider: none;");
  });

  it("uses the amount preset until the buyer picks spots", async () => {
    const { ornamentPlaces } = await import("../render/ornaments");
    expect(ornamentPlaces({ family: "deco", amount: 0.2, seed: 1 })).toEqual({
      header: true, headings: true, posts: true, marks: false, corners: [],
    });
    expect(ornamentPlaces({ family: "deco", amount: 0.5, seed: 1 }).marks).toBe(true);
    expect(ornamentPlaces({ family: "deco", amount: 0.9, seed: 1 }).corners).toHaveLength(6);
    expect(ornamentPlaces({ family: "none", amount: 0.9, seed: 1 }).corners).toEqual([]);
  });

  it("places forum images where the buyer picks, or in the layout's own spot", () => {
    const spec = foundation();
    const body = (index: string, place: string) => {
      spec.parts.index = { part: index, modifiers: {} };
      spec.tokens.forumImages = { style: "auto", shape: "auto", focus: "center", place: place as never };
      return renderJcinkSkin(spec).skin.wrapper.match(/<body class="([^"]*)"/)![1]!;
    };
    expect(body("index.cards", "auto")).toContain("mw-forumimg-place-left");
    expect(body("index.cards", "auto")).toContain("mw-forumimg-shape-landscape");
    expect(body("index.grid", "auto")).toContain("mw-forumimg-place-behind");
    expect(body("index.rows", "auto")).toContain("mw-forumimg-place-auto");
    expect(body("index.grid", "alternate")).toContain("mw-forumimg-place-alternate");
    // Every index part wraps the words beside its image frame. Foundation's forum row is a
    // placement grid instead (src/render/grid.ts): the image is a piece the buyer places.
    expect(fs.readFileSync("library/parts/index/foundation/redirect_row.html", "utf8")).toContain('class="mw-frame-body"');
    for (const p of ["rows", "cards", "grid", "feature", "contents"]) {
      for (const t of ["forum_row", "redirect_row"]) {
        expect(fs.readFileSync(`library/parts/index/${p}/${t}.html`, "utf8"), `${p} ${t}`).toContain('class="mw-frame-body"');
      }
    }
  });

  it("shows picked spots even when the skin started at amount 0", () => {
    // Foundation starts with no ornaments (amount 0). A buyer who picks a style and spots
    // must see them (Tracey, 2026-12-05: Celestial with marks showed nothing).
    const spec = foundation();
    spec.tokens.ornament = {
      family: "celestial", amount: 0, seed: 2, ornate: 0.9,
      places: { header: false, headings: true, posts: false, marks: true, corners: [] },
    };
    const w = renderJcinkSkin(spec).skin.wrapper;
    expect(w).toContain("mw-ornament-celestial");
    expect(w).toMatch(/mw-orn-headings\b/);
    expect(w).toMatch(/mw-orn-marks\b/);
  });

  it("shows ornaments only in the spots the buyer picked", () => {
    const spec = foundation();
    spec.tokens.ornament = {
      family: "botanical", amount: 0.5, seed: 3,
      places: { header: false, headings: false, posts: true, marks: false, corners: ["posts", "profile"] },
    };
    const w = renderJcinkSkin(spec).skin.wrapper;
    expect(w).toContain("mw-orn-posts mw-orn-corners mw-orn-corners-posts mw-orn-corners-profile");
    expect(w).not.toMatch(/mw-orn-(header|headings|marks|corners-forums)\b/);
  });
});

describe("forum image frames", () => {
  it("uses each index part's own style on auto, and the buyer's pick otherwise", () => {
    const pick = (part: string, style?: string) => {
      const spec = foundation();
      spec.parts.index = { part, modifiers: {} };
      if (style) spec.tokens.forumImages = { style: style as "none", shape: "wide", focus: "top", place: "auto" };
      return renderJcinkSkin(spec).skin.wrapper;
    };
    expect(pick("index.rows")).toContain("mw-forumimg-thumbnail mw-forumimg-shape-square mw-forumimg-focus-center");
    expect(pick("index.foundation")).toContain("mw-forumimg-banner mw-forumimg-shape-wide");
    expect(pick("index.cards")).toContain("mw-forumimg-banner");
    expect(pick("index.grid")).toContain("mw-forumimg-tile");
    expect(pick("index.rows", "none")).toContain("mw-forumimg-none mw-forumimg-shape-wide mw-forumimg-focus-top");
  });

  it("gives every index part a frame, a source and a scope in its forum rows", () => {
    for (const part of ["index.rows", "index.cards", "index.grid", "index.foundation"]) {
      const spec = foundation();
      spec.parts.index = { part, modifiers: {} };
      const t = renderJcinkSkin(spec).skin.templates;
      for (const name of ["forum_row", "redirect_row"]) {
        const html = t.find(([n]) => n === name)![1];
        expect(html).toContain("data-mw-frame-scope");
        expect(html).toContain("data-mw-frame-source");
        expect(html).toContain("data-mw-frame hidden");
      }
    }
  });
});

// Fonts per spot (FONT_SPOTS, Tracey 2026-12-04).
describe("spot fonts", () => {
  const base = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));

  it("every spot is marked in at least one part", () => {
    const html = libraryHtml();
    for (const spot of Object.keys(FONT_SPOTS)) {
      if (spot === "posttext") expect(html).toContain("class='postcolor'");
      else expect(html, spot).toMatch(new RegExp(`class=["'][^"']*\\bmw-f-${spot}\\b`));
    }
  });

  it("writes a rule and loads the font only for spots the buyer set", () => {
    const spec = parseThemeSpec({ ...base, tokens: { ...base.tokens, typography: { ...base.tokens.typography, spotFonts: { forum: "Orbitron" } } } });
    const css = tokensToCss(spec);
    expect(css).toContain(`${FONT_SPOT_SELECTORS.forum} {\n  font-family: Orbitron`);
    expect(css).not.toContain(FONT_SPOT_SELECTORS.topic);
    expect(googleFontsHref(spec)).toContain("family=Orbitron");
  });

  it("refuses a spot that does not exist", () => {
    expect(() => parseThemeSpec({ ...base, tokens: { ...base.tokens, typography: { ...base.tokens.typography, spotFonts: { sidebar: "Orbitron" } } } })).toThrow();
  });
});

// Corners per kind of box (BOX_KINDS, Tracey 2026-12-04).
describe("box corners", () => {
  const base = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));
  const withCorners = (corners: unknown) => ({ ...base, tokens: { ...base.tokens, shape: { ...base.tokens.shape, corners } } });

  it("every kind of box is marked in at least one part", () => {
    const html = libraryHtml();
    for (const kind of Object.keys(BOX_KINDS)) expect(html, kind).toMatch(new RegExp(`class=["'][^"']*\\bmw-box-${kind}\\b`));
  });

  it("sets only the corners the buyer moved, and never clips header or navigation", () => {
    const css = tokensToCss(parseThemeSpec(withCorners({ post: { topLeft: 40 }, header: { bottomRight: 20 } })));
    expect(css).toContain(".mw-box-post {\n  border-top-left-radius: 40px !important;\n  overflow: clip;\n}");
    expect(css).toContain(".mw-box-header {\n  border-bottom-right-radius: 20px !important;\n}");
    expect(css).not.toContain("border-top-right-radius: 40px");
  });

  it("refuses unknown boxes and corners past the limit", () => {
    expect(() => parseThemeSpec(withCorners({ sidebar: { topLeft: 4 } }))).toThrow();
    expect(() => parseThemeSpec(withCorners({ post: { topLeft: 500 } }))).toThrow();
  });
});

// Movable boxes retired with the editor rebuild (decision D1): grid cells place things now.
describe("no movable boxes", () => {
  it("no part lists movable boxes and no template marks one", () => {
    for (const sec of fs.readdirSync("library/parts")) {
      for (const part of fs.readdirSync(`library/parts/${sec}`)) {
        const dir = `library/parts/${sec}/${part}`;
        const manifest = JSON.parse(fs.readFileSync(`${dir}/part.json`, "utf8"));
        expect(manifest, manifest.id).not.toHaveProperty("movable");
        const html = fs.readdirSync(dir).filter((f) => f.endsWith(".html")).map((f) => fs.readFileSync(`${dir}/${f}`, "utf8")).join("\n");
        expect(html, manifest.id).not.toContain("data-mw-move");
      }
    }
  });
});

describe("subforum styles", () => {
  const dir = "library/parts/index";
  const parts = fs.readdirSync(dir).filter((p) => fs.existsSync(`${dir}/${p}/part.json`));

  it("every index part offers tags and tiles and marks its subforum box", () => {
    for (const p of parts) {
      const manifest = JSON.parse(fs.readFileSync(`${dir}/${p}/part.json`, "utf8"));
      const values: string[] = manifest.modifiers?.subforums?.values ?? [];
      expect(values, p).toEqual(expect.arrayContaining(["tags", "tiles"]));
      // The subforum box may be a piece of a slot: read the template with its starting pieces.
      let html = fs.readFileSync(`${dir}/${p}/forum_row.html`, "utf8");
      for (const info of Object.values(manifest.slots ?? {}) as { template: string; blocks: Record<string, string>; default: string[] }[]) {
        if (info.template === "forum_row") for (const k of info.default) html += fs.readFileSync(`library/blocks/${info.blocks[k]}/block.html`, "utf8");
      }
      expect(html, p).toMatch(/class=["'][^"']*\bmw-subs\b/);
    }
  });

  it("ships the shared subforum styles in every skin", () => {
    const css = renderJcinkSkin(foundation()).skin.stylesheet;
    expect(css).toContain(".mw-index-subforums-tiles .mw-subs .subforums a");
  });
});

describe("mini profile on a toggle (part 8)", () => {
  const dir = "library/parts/postRow";
  const parts = fs.readdirSync(dir).filter((p) => fs.existsSync(`${dir}/${p}/part.json`));
  const withMini = (value: string) => {
    const s = foundation();
    return { ...s, parts: { ...s.parts, postRow: { ...s.parts.postRow, modifiers: { ...s.parts.postRow.modifiers, miniprofile: value } } } };
  };

  it("every post row part offers it and marks its mini profile box", () => {
    for (const p of parts) {
      const manifest = JSON.parse(fs.readFileSync(`${dir}/${p}/part.json`, "utf8"));
      expect(manifest.modifiers?.miniprofile?.values, p).toEqual(["shown", "collapsible", "toggle"]);
      expect(fs.readFileSync(`${dir}/${p}/mini_profile.html`, "utf8"), p).toMatch(/class=["'][^"']*\bmw-box-miniprofile\b/);
    }
  });

  it("prints its CSS only when picked", () => {
    expect(renderJcinkSkin(foundation()).skin.stylesheet).not.toContain(".mw-mp-toggle");
    for (const v of ["collapsible", "toggle"]) {
      const r = renderJcinkSkin(withMini(v));
      expect(r.skin.stylesheet, v).toContain(".mw-box-miniprofile.mw-mp-shut > :not(.mw-mp-toggle)");
      expect(r.skin.wrapper, v).toContain(`mw-postrow-miniprofile-${v}`);
    }
  });
});

describe("tabbed or folding categories (part 7)", () => {
  const dir = "library/parts/index";
  const parts = fs.readdirSync(dir).filter((p) => fs.existsSync(`${dir}/${p}/part.json`));
  const withCats = (value: string) => {
    const s = foundation();
    return { ...s, parts: { ...s.parts, index: { ...s.parts.index, modifiers: { ...s.parts.index.modifiers, categories: value } } } };
  };

  it("every index part offers it and marks its category box and forums", () => {
    for (const p of parts) {
      const manifest = JSON.parse(fs.readFileSync(`${dir}/${p}/part.json`, "utf8"));
      expect(manifest.modifiers?.categories?.values, p).toEqual(["all", "tabs", "fold"]);
      const head = fs.readFileSync(`${dir}/${p}/cat_head.html`, "utf8");
      expect(head, p).toMatch(/class=["'][^"']*\bmw-cat\b/);
      expect(head, p).toMatch(/class=["'][^"']*\bmw-cat-forums\b/);
    }
  });

  it("prints its CSS only when picked", () => {
    const plain = renderJcinkSkin(foundation()).skin.stylesheet;
    expect(plain).not.toContain(".mw-cat-tab");
    expect(plain).not.toContain(".mw-cat-fold");
    const tabs = renderJcinkSkin(withCats("tabs"));
    expect(tabs.skin.stylesheet).toContain(".mw-cat.mw-cat-off");
    expect(tabs.skin.stylesheet).not.toContain(".mw-cat-fold");
    expect(tabs.skin.wrapper).toContain("mw-index-categories-tabs");
    const fold = renderJcinkSkin(withCats("fold"));
    expect(fold.skin.stylesheet).toContain(".mw-cat.mw-cat-shut .mw-cat-forums");
    expect(fold.skin.stylesheet).not.toContain(".mw-cat-tab");
  });
});

describe("extra themes (part 11)", () => {
  const withExtras = () => JSON.parse(fs.readFileSync("library/specs/themes-extra.json", "utf8")) as ThemeSpec;

  it("prints nothing new for a skin without extra themes", () => {
    const r = renderJcinkSkin(foundation()).skin;
    expect(r.stylesheet).not.toContain("data-mw-theme");
    expect(r.wrapper).not.toContain('localStorage.getItem("mw-theme-x")');
    expect(toggleConfig(foundation())).not.toContain("extras");
  });

  it("prints each extra theme's colors, restores it before the page draws, and tells the switch", () => {
    const spec = withExtras();
    const r = renderJcinkSkin(spec).skin;
    expect(r.stylesheet).toContain(':root[data-mw-theme="x1"]');
    expect(r.stylesheet).toContain(':root[data-mw-theme="x2"]');
    expect(r.stylesheet).toContain("#F3EAD8");
    expect(r.wrapper).toContain('localStorage.getItem("mw-theme-x")');
    expect(r.wrapper).toContain('{"x1":"light","x2":"dark"}');
    const cfg = JSON.parse(JSON.parse(`"${toggleConfig(spec)}"`));
    expect(cfg.extras).toEqual([
      { id: "x1", name: "Sepia", base: "light" },
      { id: "x2", name: "Midnight", base: "dark" },
    ]);
  });

  it("keeps a switch on a one-theme skin that has extras", () => {
    const spec = withExtras();
    delete spec.tokens.themes.dark;
    expect(renderJcinkSkin(spec).skin.wrapper).toContain('id="darkmode"');
  });

  it("checks each extra theme's contrast under its own name", () => {
    const spec = withExtras();
    spec.tokens.themes.extra![0]!.colors.text = "#F0E8D8";
    expect(checkContrast(spec).some((i) => i.message.startsWith("Sepia theme: text on background"))).toBe(true);
  });

  it("allows at most three, with safe names", () => {
    const spec = withExtras();
    const x = spec.tokens.themes.extra![0]!;
    expect(() => parseThemeSpec({ ...spec, tokens: { ...spec.tokens, themes: { ...spec.tokens.themes, extra: [x, x, x, x] } } })).toThrow();
    expect(() => parseThemeSpec({ ...spec, tokens: { ...spec.tokens, themes: { ...spec.tokens.themes, extra: [{ ...x, name: "<b>" }] } } })).toThrow();
    expect(() => parseThemeSpec(spec)).not.toThrow();
  });
});

describe("page width (part 1)", () => {
  it("keeps boxed as before and widens the page on request", () => {
    const css = (w?: string) => {
      const s = foundation();
      if (w) (s.tokens.shape as Record<string, unknown>).pageWidth = w;
      return renderJcinkSkin(s).skin.stylesheet;
    };
    expect(css()).toContain("--width-wrapper: 1200px;");
    expect(css("boxed")).toBe(css());
    expect(css("wide")).toContain("--width-wrapper: 1600px;");
    expect(css("full")).toContain("--width-wrapper: 100%;");
    expect(css("full")).toContain("--width-inner: none;");
  });
});

describe("member pictures", () => {
  const base = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));
  const withAvatars = (avatars: unknown) => ({ ...base, tokens: { ...base.tokens, avatars } });
  const html = () =>
    libraryHtml();

  it("every picture spot is marked in at least one part, and blurred copies never are", () => {
    const all = html();
    for (const spot of Object.keys(AVATAR_SPOTS)) expect(all, spot).toMatch(new RegExp(`class=["'][^"']*\\bmw-av-${spot}\\b`));
    expect(all).not.toMatch(/class="[^"]*blur[^"]*mw-av-/);
  });

  it("styles only the spots the buyer set", () => {
    const css = tokensToCss(parseThemeSpec(withAvatars({ post: { shape: "circle", frame: "thick", frameColor: "accent" } })));
    expect(css).toContain('.mw-av-post img:not([aria-hidden="true"] img) {');
    expect(css).toContain("border-radius: 50% !important;");
    expect(css).toContain("border: 5px solid var(--color-accent) !important;");
    expect(css).not.toContain(".mw-av-profile");
  });

  it("refuses unknown spots and values", () => {
    expect(() => parseThemeSpec(withAvatars({ banner: { shape: "circle" } }))).toThrow();
    expect(() => parseThemeSpec(withAvatars({ post: { shape: "star" } }))).toThrow();
  });
});

describe("backdrop", () => {
  const base = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));
  const withBackdrop = (backdrop: unknown) => parseThemeSpec({ ...base, tokens: { ...base.tokens, backdrop } });
  const grad = { from: "#f1f2f4", to: "#f5dbcb", angle: 180, shape: "linear" };

  it("a gradient replaces the photo, undimmed, per theme", () => {
    const css = tokensToCss(withBackdrop({ kind: "gradient", gradient: { light: grad, dark: { ...grad, from: "#101418", to: "#2a1a20", shape: "radial" } } }));
    expect(css).toContain("--bg-image: linear-gradient(180deg, #f1f2f4 0%, #f5dbcb 100%);");
    expect(css).toContain("--bg-image: radial-gradient(circle at 50% 50%, #101418 0%, #2a1a20 100%);");
    expect(css).toContain("--bg-filter: none;");
  });

  it("draws up to five colors in a line, a circle or a sweep", () => {
    const stops = [
      { color: "#111111", at: 0 },
      { color: "#ff0000", at: 30 },
      { color: "#00ff00", at: 60 },
      { color: "#0000ff", at: 100 },
    ];
    const conic = { ...grad, shape: "conic", angle: 90, x: 20, y: 80, stops };
    const css = tokensToCss(withBackdrop({ kind: "gradient", gradient: { light: conic, dark: { ...conic, shape: "radial" } } }));
    expect(css).toContain("conic-gradient(from 90deg at 20% 80%, #111111 0%, #ff0000 30%, #00ff00 60%, #0000ff 100%)");
    expect(css).toContain("radial-gradient(circle at 20% 80%, #111111 0%");
    expect(() => withBackdrop({ kind: "gradient", gradient: { light: { ...grad, stops: [...stops, ...stops] }, dark: grad } })).toThrow();
  });

  it("lays a color or a gradient over the photo, per theme", () => {
    const css = tokensToCss(
      withBackdrop({
        kind: "photo",
        overlay: { light: { color: "#000000", strength: 0.4 }, dark: { color: "#000000", strength: 0.5, gradient: { ...grad, from: "#000000", to: "#334455" } } },
      }),
    );
    expect(css).toMatch(/--bg-image: linear-gradient\(color-mix\(in srgb, #000000 40%, transparent\), color-mix\(in srgb, #000000 40%, transparent\)\), url\("/);
    expect(css).toContain("linear-gradient(180deg, color-mix(in srgb, #000000 50%, transparent) 0%, color-mix(in srgb, #334455 50%, transparent) 100%), url(");
  });

  it("plain drops the photo", () => {
    const css = tokensToCss(withBackdrop({ kind: "plain" }));
    expect(css).not.toContain("--bg-image: url(");
  });

  it("refuses a gradient shape it does not know", () => {
    expect(() => withBackdrop({ kind: "gradient", gradient: { light: { ...grad, shape: "spiral" } } })).toThrow();
  });
});

describe("cover backs", () => {
  const base = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));
  const withCovers = (covers: unknown, parts: Record<string, unknown> = {}) =>
    parseThemeSpec({ ...base, parts: { ...base.parts, ...parts }, tokens: { ...base.tokens, covers } });

  it("lists exactly the parts that draw each cover", () => {
    for (const [spot, { section, parts }] of Object.entries(COVER_PARTS)) {
      const dir = `library/parts/${section}`;
      const marker = spot === "header" ? "mw-box-header" : `mw-cover-${spot}`;
      const found = fs
        .readdirSync(dir)
        .filter((p) => {
          // A part draws a cover in its own templates or in a piece its slots start with.
          const own = fs.readdirSync(`${dir}/${p}`).some((f) => f.endsWith(".html") && fs.readFileSync(`${dir}/${p}/${f}`, "utf8").includes(marker));
          const slots = JSON.parse(fs.readFileSync(`${dir}/${p}/part.json`, "utf8")).slots ?? {};
          const pieces = Object.values(slots as Record<string, { blocks: Record<string, string>; default: string[] }>).flatMap((s) => s.default.map((k) => s.blocks[k]));
          return own || pieces.some((b) => b && fs.readFileSync(`library/blocks/${b}/block.html`, "utf8").includes(marker));
        })
        .map((p) => `${section}.${p}`)
        .sort();
      expect(found).toEqual([...parts].sort());
    }
  });

  it("paints a picture, color, gradient or group color behind the portrait, apart from the framed one", () => {
    const css = tokensToCss(
      withCovers({
        post: { fill: "image", image: "https://example.com/a.png", blur: 4 },
        profile: { fill: "group" },
        header: { fill: "gradient", gradient: { from: "#112233", to: "#445566", angle: 90, shape: "linear" } },
      }),
    );
    expect(css).toContain(".mw-cover-post .mw-cover-back img {\n  display: none !important;");
    expect(css).toContain('background: url("https://example.com/a.png") center / cover no-repeat;');
    expect(css).toContain("filter: blur(4px)");
    expect(css).toMatch(/\.mw-cover-profile \.mw-cover-back \{\n  background: currentColor;/);
    expect(css).toContain("#logo .mw-box-header {\n  background: linear-gradient(90deg");
    expect(() => withCovers({ post: { fill: "image", image: "javascript:alert(1)" } })).toThrow();
  });

  it("asks for the cover field only when a cover reads it", () => {
    const parts = { postRow: { part: "postRow.top", modifiers: {} } };
    expect(renderJcinkSkin(withCovers(undefined, parts)).fieldRoles.cover).toBeUndefined();
    const r = renderJcinkSkin(withCovers({ post: { fill: "field" } }, parts));
    expect(r.fieldRoles.cover).toBeDefined();
    expect(r.skin.stylesheet).toContain(".mw-cover-post.mw-cover-has .mw-cover-back {\n  background: var(--mw-cover-img)");
  });
});

describe("navigation spots", () => {
  const base = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));
  const wrapperFor = (navigation: unknown) => renderJcinkSkin(parseThemeSpec({ ...base, parts: { ...base.parts, navigation } })).skin.wrapper;

  it("puts a top bar above the header by default and under it when picked", () => {
    const above = wrapperFor({ part: "navigation.centered", modifiers: {} });
    expect(above.indexOf('id="mw-centered"')).toBeLessThan(above.indexOf('id="logo"'));
    const below = wrapperFor({ part: "navigation.centered", modifiers: { place: "below" } });
    expect(below.indexOf('id="mw-centered"')).toBeGreaterThan(below.indexOf('id="logo"'));
    expect(below.indexOf('id="mw-centered"')).toBeLessThan(below.indexOf("<% BOARD HEADER %>"));
  });

  it("adds the phone bottom bar only when picked, on any navigation", () => {
    expect(wrapperFor({ part: "navigation.tworows", modifiers: {} })).not.toContain("mw-phonebar");
    expect(wrapperFor({ part: "navigation.tworows", modifiers: { phonebar: true } })).toContain('class="mw-phonebar');
    expect(wrapperFor({ part: "navigation.none", modifiers: { phonebar: true } })).toContain('class="mw-phonebar');
  });
});

describe("light and dark switch", () => {
  const base = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));
  const withToggle = (toggle: unknown) => parseThemeSpec({ ...base, tokens: { ...base.tokens, toggle } });

  it("passes the buyer's pick to the switch script, safe inside a script tag", () => {
    const spec = withToggle({ spot: "header", look: "custom", custom: { light: "🌒" } });
    spec.tokens.toggle!.custom!.light = "x</script>";
    const cfg = toggleConfig(spec);
    expect(cfg).not.toContain("<");
    expect(JSON.parse(JSON.parse(`"${cfg}"`)).light).toBe("x</script>");
    const skin = renderJcinkSkin(withToggle({ spot: "nav", look: "words" })).skin.wrapper;
    expect(skin).toContain('JSON.parse("{\\"spot\\":\\"nav\\",\\"look\\":\\"words\\"');
  });

  it("the skin's scripts parse for every toggle look", () => {
    for (const look of ["icon", "words", "both", "switch", "custom"]) {
      const wrapper = renderJcinkSkin(withToggle({ spot: "nav", look, custom: { light: "Night" } })).skin.wrapper;
      for (const [, src] of wrapper.matchAll(/<script>([\s\S]*?)<\/script>/g)) expect(() => new Function(src!), look).not.toThrow();
    }
  });

  it("refuses faces that could break out of their spot", () => {
    expect(() => withToggle({ spot: "corner", look: "custom", custom: { light: '"><img src=x>' } })).toThrow();
    expect(() => withToggle({ spot: "corner", look: "custom", custom: { dark: "http://example.com/a.png" } })).toThrow();
    expect(() => withToggle({ spot: "corner", look: "custom", custom: { light: "🌒", dark: "Lights on" } })).not.toThrow();
  });

  it("every header but none and every navigation part marks a spot for it", () => {
    for (const dir of ["header", "navigation"]) {
      for (const part of fs.readdirSync(`library/parts/${dir}`)) {
        if (dir === "header" && part === "none") continue;
        // Headers made of pieces carry the switch in a piece of their own: read the wrapper with
        // the pieces each slot starts with.
        const root = `library/parts/${dir}/${part}`;
        const manifest = JSON.parse(fs.readFileSync(`${root}/part.json`, "utf8"));
        let html = fs.readFileSync(`${root}/wrapper.html`, "utf8");
        for (const info of Object.values(manifest.slots ?? {}) as { blocks: Record<string, string>; default: string[] }[]) {
          for (const kind of info.default) html += fs.readFileSync(`library/blocks/${info.blocks[kind]}/block.html`, "utf8");
        }
        expect(html, `${dir}.${part}`).toContain(`data-mw-toggle-spot="${dir === "header" ? "header" : "nav"}"`);
      }
    }
  });
});

// Spec version 2 arrangements from plain piece lists: a kind is its own id, a buyer-made
// piece gets c1, c2 and so on.
// Like arrangements, with ids unique across all the slots (one component): repeats become
// copies, and a piece that holds a spot of its own (not copyable) shows once.
function uniqueArrangements(slots: Record<string, SlotEntry[]>, once: Set<string>): Record<string, SlotArrangement> {
  let n = 0;
  const seen = new Map<string, number>();
  const id = (entry: SlotEntry) => {
    if (typeof entry !== "string") return `c${++n}`;
    const k = (seen.get(entry) ?? 0) + 1;
    seen.set(entry, k);
    return k === 1 ? entry : once.has(entry) ? null : `${entry}~${k}`;
  };
  return Object.fromEntries(
    Object.entries(slots).map(([name, entries]) => [name, { pieces: entries.flatMap((entry) => { const i = id(entry); return i ? [{ id: i, entry }] : []; }) }]),
  );
}
function arrangements(slots: Record<string, SlotEntry[]>): Record<string, SlotArrangement> {
  return Object.fromEntries(
    Object.entries(slots).map(([name, entries]) => {
      let n = 0;
      return [name, { pieces: entries.map((entry) => ({ id: typeof entry === "string" ? entry : `c${++n}`, entry })) }];
    }),
  );
}
// postRow.side with its own default pieces, one of them carrying settings.
function withSettings(slot: string, kind: string, settings: PieceSettings): Record<string, SlotArrangement> {
  const manifest = JSON.parse(fs.readFileSync("library/parts/postRow/side/part.json", "utf8"));
  const a = arrangements({ [slot]: [...manifest.slots[slot].default, ...(manifest.slots[slot].default.includes(kind) ? [] : [kind])] });
  for (const p of a[slot]!.pieces) if (p.id === kind) p.settings = settings;
  return a;
}

// Block editor (Tracey, 2026-12-05): parts are layout starting points, slots hold pieces the
// buyer reorders, adds and removes. src/render/blocks.ts.
describe("slots and blocks", () => {
  const mini = (spec: ThemeSpec) => renderJcinkSkin(spec).skin.templates.find(([n]) => n === "mini_profile")![1];
  const withSlots = (part: string, slots: Record<string, SlotEntry[]>) => {
    const spec = foundation();
    pickWith(spec, "postRow", part, arrangements(slots));
    return spec;
  };

  it("puts the pieces in the buyer's order", () => {
    const html = mini(withSlots("postRow.foundation", { mini: ["stats", "name", "portrait"] }));
    const at = (s: string) => html.indexOf(s);
    expect(at("post-user-stats")).toBeGreaterThan(-1);
    expect(at("post-user-stats")).toBeLessThan(at("mwb-name"));
    expect(at("mwb-name")).toBeLessThan(at("mp-avatar"));
    expect(html).not.toContain("mp-actions");
    expect(html).not.toContain("mp-card");
  });

  it("arranges the post header too", () => {
    const row = renderJcinkSkin(withSlots("postRow.side", { head: ["date", "group", "name"] })).skin.templates.find(([n]) => n === "post_row")![1];
    const at = (s: string) => row.indexOf(s);
    expect(at("mwp-date")).toBeGreaterThan(-1);
    expect(at("mwp-date")).toBeLessThan(at("mwb-group"));
    expect(at("mwb-group")).toBeLessThan(at("mwp-names"));
    // Jcink's required pieces stay outside every slot.
    expect(row).toContain("<a name='entry<!-- |pid| -->'></a>");
  });

  it("arranges profile sections", () => {
    const spec = foundation();
    pickWith(spec, "profile", "profile.single", arrangements({ body: ["history", "fields"] }));
    const html = renderJcinkSkin(spec).skin.templates.find(([n]) => n === "profile")![1];
    expect(html.indexOf("<h2>History</h2>")).toBeLessThan(html.indexOf("mwpf-facts"));
    expect(html).not.toContain("<h2>About</h2>");
    expect(html).not.toContain("mwpf-posts");
  });

  it("adds a piece's styles and fields only when it is used", () => {
    const plain = renderJcinkSkin(foundation());
    expect(plain.skin.stylesheet).not.toContain(".mwb-alias");
    const r = renderJcinkSkin(withSlots("postRow.side", { details: ["alias", "fields"] }));
    expect(r.skin.stylesheet).toContain(".mwb-alias");
    expect(r.fieldRoles).toHaveProperty("writerAlias");
    expect(r.fieldRoles).toHaveProperty("faceClaim");
    expect(r.fieldRoles).not.toHaveProperty("tracker");
  });

  it("refuses pieces the slot does not allow", () => {
    expect(() => renderJcinkSkin(withSlots("postRow.foundation", { details: ["name"] }))).toThrow(/no slot/);
    expect(() => renderJcinkSkin(withSlots("postRow.side", { details: ["boardname"] }))).toThrow(/cannot hold/);
    expect(() => renderJcinkSkin(withSlots("postRow.side", { details: ["name", "name"] }))).toThrow(/twice/);
    expect(() => renderJcinkSkin(withSlots("postRow.side", { details: ["nope"] }))).toThrow(/Unknown piece/);
  });

  it("adds the buyer's own facts and links, as many as they like", () => {
    const r = renderJcinkSkin(
      withSlots("postRow.side", {
        details: [
          { kind: "fact", field: 7, label: "Home & <town>".replace(/[<>]/g, "") },
          { kind: "fact", field: 12, label: "Eyes" },
          { kind: "link", label: "Discord", href: "https://discord.com/x?a=1&b=2" },
          { kind: "link", label: "Plots", href: "index.php?showforum=2" },
        ],
      }),
    );
    const html = r.skin.templates.find(([n]) => n === "mini_profile")![1];
    expect(html).toContain("<dt>Home &amp; town</dt>");
    expect(html).toContain('<span class="mw-fv" data-mw-empty><!-- |field_7| --></span>');
    expect(html).toContain("<!-- |field_12| -->");
    expect(html).toContain('href="https://discord.com/x?a=1&amp;b=2"');
    expect(html).toContain('href="index.php?showforum=2"');
    expect(r.fieldRoles).toHaveProperty("field_7");
    expect(r.issues.filter((i) => i.severity === "hard")).toEqual([]);
  });

  it("gives a buyer's piece the style they pick, in the shared block", () => {
    const r = renderJcinkSkin(
      withSlots("postRow.side", {
        details: [
          { kind: "fact", field: 7, label: "Eyes", style: "pill" },
          { kind: "fact", field: 8, label: "Home" },
          { kind: "link", label: "Discord", href: "https://discord.com", style: "button" },
        ],
      }),
    );
    const html = r.skin.templates.find(([n]) => n === "mini_profile")![1];
    expect(html).toContain('<div class="mwb-fact mwb-s-pill" data-mw-empty-group><span class="mwb-fact-label">Eyes</span>');
    expect(html).toContain("<dt>Home</dt>");
    expect(html).toContain('<a class="mwb-link mwb-s-button" href="https://discord.com">Discord</a>');
    expect(r.skin.stylesheet).toContain(".mwb-fact.mwb-s-pill");
    expect(r.skin.stylesheet).toContain(".mwb-link.mwb-s-button");
    expect(r.issues.filter((i) => i.severity === "hard")).toEqual([]);
  });

  it("styles a buyer's link in a header or menu", () => {
    const spec = foundation();
    pickWith(spec, "navigation", "navigation.foundation", arrangements({ links: [{ kind: "link", label: "Claims", href: "/claims", style: "pill" }] }));
    const r = renderJcinkSkin(spec);
    expect(r.skin.wrapper).toContain('<a class="mwb-link mwb-s-pill" href="/claims">Claims</a>');
  });

  it("hides facts and changes their words per piece", () => {
    const spec = foundation();
    spec.fields = { ...spec.fields, pronouns: 3, age: 4, species: 5 };
    pickWith(spec, "postRow", "postRow.side", withSettings("details", "fields", { hide: ["age"], labels: { pronouns: "Pronoun & more" } }));
    const r = renderJcinkSkin(spec);
    const html = r.skin.templates.find(([n]) => n === "mini_profile")![1];
    expect(html).toContain("<dt>Pronoun &amp; more</dt>");
    expect(html).not.toContain("<dt>Age</dt>");
    expect(html).toContain("<dt>Species</dt>");
    expect(html).not.toMatch(/\{\{label:|<mw-[fl]/);
    // The piece's own field list leaves out what it hides and uses the buyer's words.
    const manifest = JSON.parse(fs.readFileSync("library/parts/postRow/side/part.json", "utf8"));
    const blockFields = (id: string) => JSON.parse(fs.readFileSync(`library/blocks/${id}/block.json`, "utf8")).fields;
    const own = partFields(manifest, renderPick(spec, "postRow"), blockFields);
    expect(own).not.toHaveProperty("age");
    expect(own.pronouns?.label).toBe("Pronoun & more");
  });

  it("refuses piece settings that do not fit", () => {
    const bad = (kind: string, settings: unknown) => () => {
      const spec = foundation();
      pickWith(spec, "postRow", "postRow.side", withSettings("details", kind, settings as PieceSettings));
      return renderJcinkSkin(parseThemeSpec(spec));
    };
    expect(bad("fields", { hide: ["nope"] })).toThrow();
    expect(bad("portrait", { hide: ["age"] })).toThrow();
    expect(bad("fields", { hide: ["pronouns", "age", "species", "occupation", "location", "faceClaim"] })).toThrow();
    expect(bad("fields", { labels: { age: "<b>" } })).toThrow();
  });

  it("refuses unsafe or broken buyer pieces", () => {
    const bad = (e: unknown) => () => renderJcinkSkin(withSlots("postRow.side", { details: [e as string] }));
    expect(bad({ kind: "link", label: "x", href: "javascript:alert(1)" })).toThrow();
    expect(bad({ kind: "link", label: "x", href: 'https://a.com/" onclick="x' })).toThrow();
    expect(bad({ kind: "link", label: "<b>", href: "https://a.com" })).toThrow();
    expect(bad({ kind: "fact", field: 0, label: "x" })).toThrow();
    expect(bad({ kind: "fact", field: 2.5, label: "x" })).toThrow();
    expect(bad("fact")).toThrow();
    expect(bad({ kind: "name", label: "x" })).toThrow();
    expect(bad({ kind: "fact", field: 3, label: "x", style: "button" })).toThrow();
    expect(bad({ kind: "link", label: "x", href: "/a", style: '" onclick="x' })).toThrow();
    expect(() => parseThemeSpec({ ...foundation(), parts: { ...foundation().parts, postRow: { part: "postRow.side", modifiers: {}, slots: arrangements({ details: [{ kind: "link", label: "x", href: "data:text/html,hi" }] }) } } })).toThrow();
  });

  it("every part with slots passes the checks with every piece in", () => {
    for (const section of fs.readdirSync("library/parts")) {
      for (const name of fs.readdirSync(`library/parts/${section}`)) {
        const manifest = JSON.parse(fs.readFileSync(`library/parts/${section}/${name}/part.json`, "utf8"));
        if (!manifest.slots) continue;
        const own = (k: string) => (k === "fact" ? { kind: "fact" as const, field: 15, label: "Eyes" } : k === "link" ? { kind: "link" as const, label: "Claims", href: "https://example.com" } : k === "text" ? { kind: "text" as const, text: "Our own words & more" } : k);
        const slots = Object.fromEntries(Object.entries(manifest.slots as Record<string, { blocks: object }>).map(([n, i]) => [n, [...Object.keys(i.blocks).map(own), ...Object.keys(i.blocks).filter((k) => k === "fact" || k === "link").map((k) => ({ ...(own(k) as object), style: k === "fact" ? "box" : "button" }) as SlotEntry)]]));
        const spec = foundation();
        const scope = JSON.parse(fs.readFileSync("library/scope.json", "utf8")) as Record<string, { copyable: boolean }>;
        const once = new Set(Object.values(manifest.slots as Record<string, { blocks: Record<string, string> }>).flatMap((i) => Object.entries(i.blocks).filter(([, b]) => scope[b]?.copyable === false).map(([k]) => k)));
        pickWith(spec, section as keyof ThemeSpec["parts"], manifest.id, uniqueArrangements(slots, once));
        const r = renderJcinkSkin(spec);
        expect(r.issues.filter((i) => i.severity === "hard"), manifest.id).toEqual([]);
        for (const [t, html] of r.skin.templates) expect(html, `${manifest.id} ${t}`).not.toMatch(/\{\{|mw-slotset|<mw-b/);
      }
    }
  });

  it("every block file is valid and named for its folder", () => {
    for (const id of fs.readdirSync("library/blocks")) {
      const m = JSON.parse(fs.readFileSync(`library/blocks/${id}/block.json`, "utf8"));
      expect(m.id).toBe(id);
      expect(m.templates.length).toBeGreaterThan(0);
      // Every custom field a block uses is declared with it, for the buyer's field sheet.
      const used = new Set([...fs.readFileSync(`library/blocks/${id}/block.html`, "utf8").matchAll(/field(?:link)?:([\w-]+)/g)].map((x) => x[1]!));
      for (const f of used) expect(m.fields ?? {}, `${id} uses ${f}`).toHaveProperty(f);
      // Each fact's words sit inside that fact's own {{#if field:role}}, so hiding it takes the whole fact.
      const html = fs.readFileSync(`library/blocks/${id}/block.html`, "utf8");
      for (const m of html.matchAll(/\{\{label:(\w+)\|/g)) {
        expect(html, `${id} ${m[1]}`).toMatch(new RegExp(`\\{\\{#if field:${m[1]}\\}\\}(?:(?!\\{\\{#if|\\{\\{/if\\}\\})[\\s\\S])*\\{\\{label:${m[1]}\\|`));
      }
      // Only a wrapper piece may hold a slot (Foundation's Quick Links box holds the buyer's
      // links). Template slots come from the preview pack's markers, which cannot nest.
      if (!m.templates.every((t: string) => t === "wrapper")) expect(fs.readFileSync(`library/blocks/${id}/block.html`, "utf8")).not.toContain("{{slot:");
    }
  });
});

describe("text size button for readers (extras.fontSizeToggle)", () => {
  const withSize = () => JSON.parse(fs.readFileSync("library/specs/text-size.json", "utf8")) as ThemeSpec;

  it("prints nothing for a skin without it", () => {
    const r = renderJcinkSkin(foundation()).skin;
    expect(r.stylesheet).not.toContain("data-mw-size");
    expect(r.wrapper).not.toContain("mw-size");
  });

  it("scales every size, restores the pick before the page draws, and adds the button", () => {
    const spec = withSize();
    const r = renderJcinkSkin(spec).skin;
    expect(r.stylesheet).toContain(':root[data-mw-size="1"] {\n  font-size: 112.5%;');
    expect(r.stylesheet).toContain(':root[data-mw-size="2"] {\n  font-size: 125%;');
    expect(r.wrapper).toContain('localStorage.getItem("mw-size")');
    expect(r.wrapper).toContain("mw-size-btn");
    expect(r.wrapper).not.toContain("{{raw:size-spot}}");
  });

  it("never shrinks text, so the 12px floor holds", () => {
    const r = renderJcinkSkin(withSize()).skin;
    const sizes = [...r.stylesheet.matchAll(/:root\[data-mw-size="\d"\] \{[^}]*\}/g)].flatMap((m) => [...m[0].matchAll(/--font-size-\w+: ([\d.]+)px/g)].map((x) => Number(x[1])));
    expect(sizes.length).toBe(8);
    for (const n of sizes) expect(n).toBeGreaterThanOrEqual(12);
  });
});
