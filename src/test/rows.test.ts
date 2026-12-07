// Rows and nudges inside a part's spots (src/render/blocks.ts).
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { dropPiece, moveAcross, movePiece, moveToSlot, pieceAt, rowsToSlot, setSlotRows, slotRows, type LayoutRow } from "../render/blocks";
import type { SlotEntry } from "../spec/sections";
import { parseThemeSpec } from "../spec/schema";
import { renderJcinkSkin } from "../render/jcink";
import { splitZones } from "../render/frame";

const names = (rows: LayoutRow[]) => rows.map((r) => r.items.map((i) => i.entry as string));

describe("rows in a spot", () => {
  it("stacks every piece on its own row when there is no layout", () => {
    expect(names(slotRows(["a", "b", "c"], undefined))).toEqual([["a"], ["b"], ["c"]]);
    expect(rowsToSlot(slotRows(["a", "b"], undefined))).toEqual({ list: ["a", "b"] });
  });

  it("reads rows, alignment and nudges, and ignores stale numbers", () => {
    const rows = slotRows(["a", "b", "c", "d"], { row: [0, 1, 1, 9, 9], align: { "1": "center", "7": "end" }, nudge: { "2": [500, -3], "9": [1, 1] } });
    expect(names(rows)).toEqual([["a"], ["b", "c"], ["d"]]);
    expect(rows[1]!.align).toBe("center");
    expect(rows[1]!.items[1]!.nudge).toEqual([80, -3]);
    // A piece added after the layout was saved gets a row of its own.
    expect(names(slotRows(["a", "b", "c"], { row: [0, 0] }))).toEqual([["a", "b"], ["c"]]);
  });

  it("moves pieces up, down, left and right", () => {
    let rows = slotRows(["a", "b", "c"], undefined);
    rows = movePiece(rows, 1, 0, "up"); // b joins the end of a's row
    expect(names(rows)).toEqual([["a", "b"], ["c"]]);
    rows = movePiece(rows, 0, 1, "left");
    expect(names(rows)).toEqual([["b", "a"], ["c"]]);
    rows = movePiece(rows, 0, 0, "down"); // b shares its row, so it gets its own row below
    expect(names(rows)).toEqual([["a"], ["b"], ["c"]]);
    rows = movePiece(rows, 1, 0, "down"); // b alone joins the start of c's row
    expect(names(rows)).toEqual([["a"], ["b", "c"]]);
    expect(names(movePiece(rows, 0, 0, "up"))).toEqual([["a"], ["b", "c"]]);
    expect(rowsToSlot(rows)).toEqual({ list: ["a", "b", "c"], layout: { row: [0, 1, 1] } });
  });

  it("drops a piece beside, above or below another", () => {
    const rows = slotRows(["a", "b", "c"], undefined);
    expect(names(dropPiece(rows, 2, 0, 0, 0, "before"))).toEqual([["c", "a"], ["b"]]);
    expect(names(dropPiece(rows, 0, 0, 2, 0, "after"))).toEqual([["b"], ["c", "a"]]);
    expect(names(dropPiece(rows, 2, 0, 0, 0, "above"))).toEqual([["c"], ["a"], ["b"]]);
    expect(pieceAt(slotRows(["a", "b", "c"], { row: [0, 0, 1] }), 2)).toEqual([1, 0]);
  });

  it("writes back only what changed", () => {
    const pick: { part: string; slots?: Record<string, SlotEntry[]>; layout?: Record<string, object>; pieces?: Record<string, Record<string, object>> } = { part: "x", pieces: { s: { b: { hide: ["age"] } } } };
    setSlotRows(pick, "s", slotRows(["a", "b"], undefined), ["a", "b"]);
    expect(pick).toEqual({ part: "x", pieces: { s: { b: { hide: ["age"] } } } });
    setSlotRows(pick, "s", movePiece(slotRows(["a", "b"], undefined), 1, 0, "up"), ["a", "b"]);
    expect(pick.layout).toEqual({ s: { row: [0, 0] } });
    expect(pick.slots).toBeUndefined();
    setSlotRows(pick, "s", [{ items: [{ entry: "a" }] }], ["a", "b"]);
    expect(pick).toEqual({ part: "x", slots: { s: ["a"] } });
  });
});

describe("rows in the skin", () => {
  const spec = parseThemeSpec(JSON.parse(fs.readFileSync("library/specs/blocks-custom.json", "utf8")));
  const skin = renderJcinkSkin(spec).skin;
  const tpl = new Map(skin.templates);

  it("draws rows with their alignment and nudges on the piece's own root", () => {
    const html = (tpl.get("post_row") ?? "") + (tpl.get("mini_profile") ?? "");
    expect(html).toContain('<div class="mw-row mw-row-center">');
    expect(html).toContain('<div class="mw-row mw-row-between">');
    expect(html).toMatch(/<div data-mw-nudge style="--mw-nx:4px;--mw-ny:0px" class="mwb-name/);
    expect(tpl.get("profile")).toContain('<div class="mw-row mw-row-end">');
  });

  it("never marks pieces for dragging in the paid skin", () => {
    for (const [, t] of skin.templates) expect(t).not.toContain("data-mw-piece");
    expect(skin.wrapper).not.toContain("data-mw-piece");
  });

  it("finds exactly one root element in every block, so nudges and marks have a home", () => {
    for (const dir of fs.readdirSync("library/blocks")) {
      const src = fs.readFileSync(`library/blocks/${dir}/block.html`, "utf8").replace(/<!--[\s\S]*?-->/g, "").replace(/\{\{[^}]*\}\}/g, "");
      let depth = 0;
      let roots = 0;
      for (const m of src.matchAll(/<(\/?)([a-zA-Z][\w-]*)[^>]*?(\/?)>/g)) {
        const voidTag = /^(img|br|hr|input|meta|link|source|wbr)$/i.test(m[2]!) || m[3] === "/";
        if (m[1]) depth--;
        else {
          if (depth === 0) roots++;
          if (!voidTag) depth++;
        }
      }
      expect(roots, dir).toBe(1);
      expect(src.match(/<[a-zA-Z][^>]*>/)?.[0] ?? "", `${dir} root has no inline style`).not.toMatch(/\sstyle=/);
    }
  });
});

// Page zones (Tracey, 2026-12-05): the Build your own header hands pieces to the spot above
// the header and the spot just above the board. The ad and copyright never move.
describe("page zones", () => {
  const spec = () => parseThemeSpec(JSON.parse(fs.readFileSync("library/specs/header-custom.json", "utf8")));

  it("puts her example together: image, words and links in one row, search above the board", () => {
    const w = renderJcinkSkin(spec()).skin.wrapper;
    const header = w.slice(w.indexOf('<header class="mwz mwz-header'), w.indexOf("</header>"));
    expect(header).toMatch(/mw-row-between"><div class="mwz-image"[\s\S]*mwz-text[\s\S]*Rules[\s\S]*Claims/);
    const ad = w.indexOf("<% BOARD HEADER %>");
    const under = w.indexOf('class="mwz mwz-under"');
    const inner = w.indexOf('id="innerwrapper"');
    expect(ad).toBeGreaterThan(-1);
    expect(under).toBeGreaterThan(ad);
    expect(inner).toBeGreaterThan(under);
    expect(w.slice(under, inner)).toContain("mwz-search");
    expect(w.indexOf('class="mwz mwz-above"')).toBeLessThan(w.indexOf('id="logo"'));
    expect(w).not.toContain("mw-zone");
  });

  it("other headers leave the zone spots empty until the buyer adds a piece", () => {
    const w = renderJcinkSkin(parseThemeSpec(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")))).skin.wrapper;
    expect(w).not.toContain('class="mwz');
  });

  // Tracey, 2026-12-06: every header gets the same zones and keeps its own look.
  it("gives every header the same zones", () => {
    for (const name of fs.readdirSync("library/parts/header")) {
      const raw = JSON.parse(fs.readFileSync(`library/specs/foundation.json`, "utf8"));
      raw.parts.header = { part: `header.${name}`, modifiers: {}, slots: { left: [{ kind: "text", text: "Lorem ipsum" }], footer: ["quicklinks"] } };
      const w = renderJcinkSkin(parseThemeSpec(raw)).skin.wrapper;
      const ad = w.indexOf("<% BOARD HEADER %>");
      const left = w.indexOf('class="mwz mwz-side mwz-left"');
      expect(left, name).toBeGreaterThan(ad);
      expect(w.indexOf('id="innerwrapper"'), name).toBeGreaterThan(left);
      expect(w.indexOf('class="mwz mwz-footer"'), name).toBeGreaterThan(w.indexOf("<% COPYRIGHT %>"));
      expect(w, name).not.toContain("mw-zone");
    }
  });

  it("splits every header into pieces the buyer can rearrange", () => {
    const raw = JSON.parse(fs.readFileSync(`library/specs/foundation.json`, "utf8"));
    // Hero: the tagline above the name, the search moved out to the right side.
    raw.parts.header = { part: "header.hero", modifiers: {}, slots: { plate: ["tagline", "boardname", "divider", "toggle"], right: ["search"] } };
    let w = renderJcinkSkin(parseThemeSpec(raw)).skin.wrapper;
    expect(w.indexOf('class="mhh-name')).toBeGreaterThan(w.indexOf('class="mhh-tagline'));
    expect(w.indexOf("mhh-tagline")).toBeGreaterThan(w.indexOf("mhh-plate"));
    expect(w.indexOf("mh-search")).toBeGreaterThan(w.indexOf("mwz-right"));
    // Foundation: Quick Links moved to the left column still holds the buyer's links.
    raw.parts.header = { part: "header.foundation", modifiers: {}, slots: { branding: ["boardname", "quicklinks"], info: ["staff", "search"], links: [{ kind: "link", label: "Lorem", href: "index.php" }] } };
    w = renderJcinkSkin(parseThemeSpec(raw)).skin.wrapper;
    const grid = w.indexOf("fh-links-grid");
    expect(grid).toBeGreaterThan(w.indexOf("fh-branding"));
    expect(grid).toBeLessThan(w.indexOf("fh-info"));
    expect(w.indexOf(">Lorem<") > grid || w.indexOf(" Lorem</a>") > grid).toBe(true);
    expect(w).not.toContain("{{slot:");
  });

  it("moves a piece to another zone and back", () => {
    const pick = spec().parts.header;
    const words = (z: string) => (pick.slots?.[z] ?? []).map((e) => (typeof e === "string" ? e : e.kind));
    moveToSlot(pick, "under", [], 0, "header", ["image"], { index: 0, where: "after" });
    expect(words("under")).toEqual([]);
    expect(words("header").slice(0, 2)).toEqual(["image", "search"]);
    moveToSlot(pick, "header", [], 1, "under", []);
    expect(words("under")).toEqual(["search"]);
    expect(words("header")[1]).toBe("text");
  });

  it("moves a buyer link from the header into the menu", () => {
    const header = { part: "header.hero", modifiers: {}, slots: { plate: ["boardname", { kind: "link", label: "Lorem", href: "/x" }] } } as Parameters<typeof moveAcross>[0];
    const nav = { part: "navigation.foundation", modifiers: {} } as Parameters<typeof moveAcross>[0];
    moveAcross(header, "plate", ["boardname", "tagline"], 1, nav, "menu", ["home", "help"], { index: 0, where: "after" });
    expect(header.slots?.plate).toEqual(["boardname"]);
    expect(nav.slots?.menu).toEqual(["home", { kind: "link", label: "Lorem", href: "/x" }, "help"]);
  });

  it("old hero side spots move into the hero's grid", () => {
    const s = spec();
    s.parts.header = { part: "header.hero", modifiers: {} };
    const plain = renderJcinkSkin(s).skin.wrapper;
    expect(plain).toContain('class="mw-grid mw-grid-fill"');
    expect(plain).toMatch(/class="mhh-plate"[^>]*data-mw-cell|data-mw-cell[^>]*class="mhh-plate"/);
    // A saved skin from before the grid put the tagline left of the panel.
    s.parts.header.slots = { sidestart: ["tagline"], plate: ["boardname", "divider", "search", "toggle"] };
    const w = renderJcinkSkin(s).skin.wrapper;
    expect(w.indexOf("mhh-tagline")).toBeGreaterThan(w.indexOf("mhh-plate"));
    expect(w).not.toContain("mw-drop");
  });

  it("splitZones pulls zone pieces out of the header", () => {
    expect(splitZones("<!--mw-zone:above-->A<!--/mw-zone-->H<!--mw-zone:under-->U<!--/mw-zone--><!--mw-zone:footer-->F<!--/mw-zone-->")).toEqual({
      header: "H",
      "zone-above": "A",
      "zone-under": "U",
      "zone-left": "",
      "zone-right": "",
      "zone-footer": "F",
    });
  });

  it("puts the sides beside the board below the ad, and the footer under the board", () => {
    const w = renderJcinkSkin(spec()).skin.wrapper;
    const ad = w.indexOf("<% BOARD HEADER %>");
    const inner = w.indexOf('id="innerwrapper"');
    const right = w.indexOf('class="mwz mwz-side mwz-right"');
    const footer = w.indexOf('class="mwz mwz-footer"');
    const copyright = w.indexOf("<% COPYRIGHT %>");
    expect(inner).toBeGreaterThan(ad);
    expect(right).toBeGreaterThan(copyright);
    expect(footer).toBeGreaterThan(right);
    expect(w.slice(right, footer)).toContain("mwz-text");
    expect(w.slice(right, footer)).toContain("Wanted");
    expect(w.slice(footer)).toContain("mwz-quicklinks");
    // The empty left side prints nothing.
    expect(w).not.toContain("mwz-left");
  });

  it("the words piece escapes its text", () => {
    expect(() => parseThemeSpec({ ...spec(), parts: { ...spec().parts, header: { part: "header.custom", modifiers: {}, slots: { header: [{ kind: "text", text: "<b>hi</b>" }] } } } })).toThrow();
  });
});
