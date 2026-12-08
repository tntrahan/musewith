// Slot arrangements in the skin (src/render/blocks.ts): flows, grids, held pieces, zones and
// the preview marks. Spec version 2 (docs/editor-rebuild-plan.md, M4).
import { describe, expect, it } from "vitest";
import { pickWith } from "./fixtures";
import fs from "node:fs";
import { expandSlots } from "../render/blocks";
import { loadPart, renderJcinkSkin } from "../render/jcink";
import { splitZones } from "../render/frame";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";
import type { GridCell, SlotEntry } from "../spec/sections";
import type { Piece, SlotArrangement } from "../spec/arrangement";

const read = (name: string) => parseThemeSpec(JSON.parse(fs.readFileSync(`library/specs/${name}.json`, "utf8")));
const spec = () => read("foundation");
const BOX = { cols: 12, gapX: 12, gapY: 8, rowMin: 0 };

// Pieces from entries: a kind is its own id, a buyer-made piece gets c1, c2 and so on.
function pieces(entries: SlotEntry[], cells?: (GridCell | undefined)[]): Piece[] {
  let n = 0;
  return entries.map((entry, i) => {
    const p: Piece = { id: typeof entry === "string" ? entry : `c${++n}`, entry };
    if (cells?.[i]) p.cell = cells[i];
    return p;
  });
}
const flow = (...entries: SlotEntry[]): SlotArrangement => ({ pieces: pieces(entries) });
const hide = (list: Piece[]): Piece[] => list.map((p) => ({ ...p, hidden: true }));
const grid = (entries: SlotEntry[], cells: GridCell[], held: SlotEntry[] = []): SlotArrangement => ({ pieces: [...pieces(entries, cells), ...hide(pieces(held))], grid: BOX });
const all = (s: ThemeSpec) => {
  const r = renderJcinkSkin(s).skin;
  return [...r.templates.map(([, v]) => v), r.wrapper].join("\n");
};

describe("arrangements in the skin", () => {
  it("never marks pieces for the editor in the paid skin", () => {
    for (const name of ["foundation", "blocks-custom", "header-custom"]) {
      const html = all(read(name));
      expect(html, name).not.toContain("data-mw-piece");
      expect(html, name).not.toContain("<mw-drop");
      expect(html, name).not.toContain("mw-slot");
    }
  });

  it("finds exactly one root element in every block, so marks and cells have a home", () => {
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

  it("prints a flow in its order, and a held piece never", () => {
    const s = spec();
    pickWith(s, "postRow", "postRow.foundation", { mini: { pieces: [...pieces(["links", "portrait"]), ...hide(pieces(["stats"]))] } });
    const html = all(s);
    expect(html.indexOf("mp-actions")).toBeGreaterThan(-1);
    expect(html.indexOf("mp-actions")).toBeLessThan(html.indexOf("mp-avatar"));
    expect(html).not.toContain("post-user-stats");
  });

  it("any spot is a grid once its arrangement has one, with each piece in its cells", () => {
    const s = spec();
    s.parts.postRow = { part: "postRow.foundation", modifiers: {} };
    expect(all(s)).not.toContain("mw-grid-plain");
    pickWith(s, "postRow", "postRow.foundation", {
      mini: grid(["portrait", "fields", "links"], [{ c: 1, w: 12, r: 1, h: 1 }, { c: 1, w: 6, r: 2, h: 1 }, { c: 7, w: 6, r: 2, h: 1, x: "start", y: "center" }], ["stats"]),
    });
    const r = renderJcinkSkin(s);
    const html = [...r.skin.templates.map(([, v]) => v), r.skin.wrapper].join("\n");
    expect(html).toContain('class="mw-grid mw-grid-plain"');
    expect(html).toMatch(/data-mw-x="start" data-mw-y="center" style="--mw-c:7;--mw-w:6;--mw-r:2;--mw-h:1"/);
    expect(r.issues.filter((i) => i.severity === "hard")).toEqual([]);
  });

  it("refuses a piece the slot does not take, and a kind twice in one slot", () => {
    const s = spec();
    pickWith(s, "postRow", "postRow.foundation", { mini: flow("portrait", "portrait") });
    expect(() => renderJcinkSkin(s)).toThrow(/twice/);
    pickWith(s, "postRow", "postRow.foundation", { nope: flow("portrait") });
    expect(() => renderJcinkSkin(s)).toThrow(/no slot/);
  });
});

describe("preview marks", () => {
  const part = loadPart("library", "postRow.foundation");
  const tpl = Object.entries(part.templates).find(([, v]) => v.includes("{{slot:mini}}"))!;
  const html = (a: SlotArrangement, mark: boolean) =>
    expandSlots(tpl[1], tpl[0], part.manifest, { part: "postRow.foundation", slots: { mini: a } }, (id) => `<div class="b-${id}">x</div>`, mark);

  it("marks every piece with its address and kind, and wraps a flow in slot comments", () => {
    const out = html(flow("portrait", { kind: "link", label: "Lorem", href: "/x" }), true);
    expect(out).toContain('data-mw-piece="postRow/mini/portrait" data-mw-kind="portrait"');
    expect(out).toContain('data-mw-piece="postRow/mini/c1" data-mw-kind="link"');
    expect(out).toMatch(/<!--mw-slot postRow\/mini-->[\s\S]*<!--\/mw-slot-->/);
  });

  it("prints a drop marker for an empty slot in the preview only", () => {
    expect(html(flow(), true)).toContain('<mw-drop data-mw-slot="postRow/mini"></mw-drop>');
    expect(html(flow(), false)).not.toContain("mw-drop");
  });

  it("marks a grid with its slot address", () => {
    expect(html(grid(["portrait"], [{ c: 1, w: 12, r: 1, h: 1 }]), true)).toContain('data-mw-grid="postRow/mini"');
  });
});

describe("the grid parts", () => {
  it("Foundation's forum row is one grid, image included, and draws in reading order", () => {
    expect(loadPart("library", "index.foundation").manifest.slots!.row!.grid).toBeTruthy();
    const s = spec();
    const html = renderJcinkSkin(s).skin.templates.find(([k]) => k === "forum_row")![1];
    expect(html).toContain('class="mw-grid"');
    const at = (k: string) => html.indexOf(k);
    expect(at("ff-title")).toBeLessThan(at('class="mw-frame"'));
    expect(at('class="mw-frame"')).toBeLessThan(at("ff-desc"));
    expect(at("ff-desc")).toBeLessThan(at("ff-lastpost"));
    // Tracey's example: image on top, the name, then last post and counts side by side.
    pickWith(s, "index", s.parts.index.part, {
      row: grid(["forumimage", "forumtitle", "lastpost", "forumstats"], [{ c: 1, w: 12, r: 1, h: 1 }, { c: 1, w: 12, r: 2, h: 1 }, { c: 1, w: 6, r: 3, h: 1 }, { c: 7, w: 6, r: 3, h: 1 }]),
    }, s.parts.index.modifiers);
    const split = renderJcinkSkin(s).skin.templates.find(([k]) => k === "forum_row")![1];
    expect(split).toMatch(/--mw-c:1;--mw-w:6;--mw-r:3/);
    expect(split.indexOf("ff-lastpost")).toBeLessThan(split.indexOf("ff-stats"));
  });

  it("the hero header is a grid holding the name panel, and the panel holds its pieces", () => {
    const s = spec();
    s.parts.header = { part: "header.hero", modifiers: {} };
    const w = renderJcinkSkin(s).skin.wrapper;
    expect(w).toContain('class="mw-grid mw-grid-fill"');
    expect(w.indexOf("mw-grid")).toBeLessThan(w.indexOf("mhh-plate"));
    expect(w.indexOf("mhh-plate")).toBeLessThan(w.indexOf("mhh-name"));
    expect(w).not.toContain("mw-drop");
    // Tracey's example: the tagline leaves the panel for the bottom left corner.
    pickWith(s, "header", "header.hero", {
      hero: grid(["namepanel", "tagline"], [{ c: 4, w: 6, r: 1, h: 3, x: "center", y: "center" }, { c: 1, w: 3, r: 3, h: 1, x: "start", y: "end" }]),
      plate: flow("boardname", "divider", "search"),
    });
    expect(renderJcinkSkin(s).skin.wrapper).toMatch(/data-mw-x="start" data-mw-y="end" style="--mw-c:1;--mw-w:3;--mw-r:3;--mw-h:1"/);
  });
});

// Page zones (Tracey, 2026-12-05 and 2026-12-06). The ad and copyright never move.
describe("page zones", () => {
  it("puts her example together: image, words and links in the header, search above the board", () => {
    const w = renderJcinkSkin(read("header-custom")).skin.wrapper;
    const header = w.slice(w.indexOf('<header class="mwz mwz-header'), w.indexOf("</header>"));
    expect(header).toMatch(/mwz-image[\s\S]*mwz-text[\s\S]*Rules[\s\S]*Claims/);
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
    expect(renderJcinkSkin(spec()).skin.wrapper).not.toContain('class="mwz');
  });

  it("gives every header the same zones", () => {
    for (const name of fs.readdirSync("library/parts/header")) {
      const s = spec();
      pickWith(s, "header", `header.${name}`, { left: { pieces: [{ id: "c1", entry: { kind: "text", text: "Lorem ipsum" } }] }, footer: flow("quicklinks") });
      const w = renderJcinkSkin(s).skin.wrapper;
      const ad = w.indexOf("<% BOARD HEADER %>");
      const left = w.indexOf('class="mwz mwz-side mwz-left"');
      expect(left, name).toBeGreaterThan(ad);
      expect(w.indexOf('id="innerwrapper"'), name).toBeGreaterThan(left);
      expect(w.indexOf('class="mwz mwz-footer"'), name).toBeGreaterThan(w.indexOf("<% COPYRIGHT %>"));
      expect(w, name).not.toContain("mw-zone");
    }
  });

  it("splits every header into pieces the buyer can rearrange", () => {
    const s = spec();
    // Hero: the tagline above the name, the search moved out to the right side.
    pickWith(s, "header", "header.hero", { plate: flow("tagline", "boardname", "divider", "toggle"), right: flow("search") });
    let w = renderJcinkSkin(s).skin.wrapper;
    expect(w.indexOf('class="mhh-name')).toBeGreaterThan(w.indexOf('class="mhh-tagline'));
    expect(w.indexOf("mhh-tagline")).toBeGreaterThan(w.indexOf("mhh-plate"));
    expect(w.indexOf("mh-search")).toBeGreaterThan(w.indexOf("mwz-right"));
    // Foundation: Quick Links moved to the left column still holds the buyer's links.
    pickWith(s, "header", "header.foundation", { branding: flow("boardname", "quicklinks"), info: flow("staff", "search"), links: flow({ kind: "link", label: "Lorem", href: "index.php" }) });
    w = renderJcinkSkin(s).skin.wrapper;
    const links = w.indexOf("fh-links-grid");
    expect(links).toBeGreaterThan(w.indexOf("fh-branding"));
    expect(links).toBeLessThan(w.indexOf("fh-info"));
    expect(w.indexOf(">Lorem<") > links || w.indexOf(" Lorem</a>") > links).toBe(true);
    expect(w).not.toContain("{{slot:");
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
    const w = renderJcinkSkin(read("header-custom")).skin.wrapper;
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
    expect(w).not.toContain("mwz-left");
  });

  it("the words piece refuses markup", () => {
    const s = spec();
    expect(() => parseThemeSpec({ ...s, parts: { ...s.parts, header: { part: "header.custom", modifiers: {}, slots: { header: { pieces: [{ id: "c1", entry: { kind: "text", text: "<b>hi</b>" } }] } } } } })).toThrow();
  });
});
