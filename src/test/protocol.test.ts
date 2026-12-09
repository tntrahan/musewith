// Editor rebuild M3: every message from the frame is checked field by field.
import { describe, expect, it } from "vitest";
import { PREVIEW_PAGE_IDS, readFromFrame, type FromFrame } from "../editor/protocol";
import { PREVIEW_PAGES } from "../preview/pack";

const piece = { section: "header", slot: "branding", id: "search" };
const good: FromFrame[] = [
  { t: "ready", gen: 3 },
  { t: "drop", gen: 3, piece: { section: "header", slot: "branding", id: "search" }, target: { kind: "insert", slot: { section: "header", slot: "info" }, index: 1 } },
  { t: "drop", gen: 3, piece: { section: "header", slot: "hero", id: "c2" }, target: { kind: "cell", slot: { section: "header", slot: "hero" }, cell: { c: 2, w: 3, r: 1, h: 2, x: "start", y: "center" } } },
  { t: "add", gen: 3, target: null },
  { t: "add", gen: 3, target: { kind: "insert", slot: { section: "navigation", slot: "links" }, index: 0 } },
  { t: "resize", gen: 3, piece: { section: "header", slot: "hero", id: "image" }, c: 1, r: 1, w: 5, h: 2 },
  { t: "remove", gen: 3, piece: { section: "postRow", slot: "mini", id: "stats" } },
  { t: "select", gen: 3, ref: { address: "postRow.foundation/post_row@0.1" }, chain: [{ a: "postRow.foundation/post_row@0.1", tag: "div", text: "Hi", fg: "rgb(0, 0, 0)", bg: ["rgb(255, 255, 255)"], theme: "light", now: { size: 14, color: "rgb(0, 0, 0)" } }, { a: "blk@0", tag: "section" }] },
  { t: "select", gen: 3, ref: { piece: { section: "postRow", slot: "mini", id: "fields" } }, chain: [{ a: "blk@0", tag: "p" }], piece: { section: "postRow", slot: "mini", id: "fields" }, open: true },
  { t: "select", gen: 3, ref: null, chain: [] },
  { t: "scroll", gen: 3, anchor: { value: "header/branding/search", offset: 12.5, top: 400 } },
  { t: "scroll", gen: 3, anchor: { value: null, offset: 0, top: 0 } },
  { t: "key", gen: 3, key: "z", ctrl: true, meta: false, shift: false },
  { t: "found", gen: 3, count: 4 },
  { t: "lost", gen: 3, piece: { section: "header", slot: "info", id: "quicklinks" } },
  { t: "drop", gen: 3, piece: { section: "header", slot: "info", id: "staff" }, target: { kind: "cell", slot: { section: "header", slot: "info" }, cell: { c: 1, w: 6, r: 30, h: 5 }, fine: { rows: 40, cells: [{ id: "quicklinks", cell: { c: 1, w: 6, r: 1, h: 12 } }] } } },
  { t: "resize", gen: 3, piece: { section: "header", slot: "info", id: "staff" }, c: 1, r: 1, w: 6, h: 9, fine: { rows: 40, cells: [] } },
  { t: "go", gen: 3, page: "profile" },
  { t: "dropEl", gen: 3, el: "postRow.foundation/post_row@0.1.1.0", target: { kind: "insert", slot: { section: "postRow", slot: "mini" }, index: 0 } },
  { t: "hideEl", gen: 3, el: "foundation-head-avatar@0" },
  { t: "remove", gen: 3, piece: { section: "postRow", slot: "mini", id: "el:foundation-head-avatar@0" } },
];

describe("readFromFrame", () => {
  it("passes every message kind unchanged", () => {
    for (const m of good) expect(readFromFrame(JSON.parse(JSON.stringify(m)))).toEqual(m);
  });

  it("knows every sample page", () => {
    expect([...PREVIEW_PAGE_IDS].sort()).toEqual(Object.keys(PREVIEW_PAGES).sort());
  });

  it("drops fields it does not know", () => {
    expect(readFromFrame({ t: "ready", gen: 1, evil: "<script>" })).toEqual({ t: "ready", gen: 1 });
    expect(readFromFrame({ t: "remove", gen: 1, piece: { ...piece, extra: 1 } })).toEqual({ t: "remove", gen: 1, piece });
  });

  const wrong: [string, unknown][] = [
    ["an element that is no address", { t: "hideEl", gen: 1, el: "<b>" }],
    ["an element drop with no target", { t: "dropEl", gen: 1, el: "foundation-head-avatar@0" }],
    ["not an object", "ready"],
    ["an array", [1]],
    ["no kind", { gen: 1 }],
    ["unknown kind", { t: "explode", gen: 1 }],
    ["no gen", { t: "ready" }],
    ["negative gen", { t: "ready", gen: -1 }],
    ["fraction gen", { t: "ready", gen: 1.5 }],
    ["unknown section", { t: "remove", gen: 1, piece: { ...piece, section: "footer" } }],
    ["bad slot name", { t: "remove", gen: 1, piece: { ...piece, slot: "a b" } }],
    ["bad id", { t: "remove", gen: 1, piece: { ...piece, id: "Search" } }],
    ["id with a quote", { t: "remove", gen: 1, piece: { ...piece, id: 'x"' } }],
    ["unknown target", { t: "drop", gen: 1, piece, target: { kind: "box", slot: { section: "header", slot: "x" } } }],
    ["index too big", { t: "drop", gen: 1, piece, target: { kind: "insert", slot: { section: "header", slot: "x" }, index: 99 } }],
    ["cell out of range", { t: "drop", gen: 1, piece, target: { kind: "cell", slot: { section: "header", slot: "x" }, cell: { c: 25, w: 1, r: 1, h: 1 } } }],
    ["bad line-up", { t: "drop", gen: 1, piece, target: { kind: "cell", slot: { section: "header", slot: "x" }, cell: { c: 1, w: 1, r: 1, h: 1, x: "left" } } }],
    ["add without target", { t: "add", gen: 1 }],
    ["resize zero", { t: "resize", gen: 1, piece, c: 1, r: 1, w: 0, h: 1 }],
    ["resize text", { t: "resize", gen: 1, piece, w: "2", h: 1 }],
    ["empty chain", { t: "select", gen: 1, ref: { address: "blk@0" }, chain: [] }],
    ["chain with no selection", { t: "select", gen: 1, ref: null, chain: [{ a: "blk@0", tag: "div" }] }],
    ["bad ref", { t: "select", gen: 1, ref: { address: "<x>" }, chain: [{ a: "blk@0", tag: "div" }] }],
    ["bad address", { t: "select", gen: 1, ref: { address: "blk@0" }, chain: [{ a: "<x>", tag: "div" }] }],
    ["bad theme", { t: "select", gen: 1, ref: { address: "blk@0" }, chain: [{ a: "blk@0", tag: "div", theme: "blue" }] }],
    ["object in now", { t: "select", gen: 1, ref: { address: "blk@0" }, chain: [{ a: "blk@0", tag: "div", now: { a: {} } }] }],
    ["resize with no corner", { t: "resize", gen: 1, piece, w: 2, h: 1 }],
    ["scroll without numbers", { t: "scroll", gen: 1, anchor: { value: null, offset: "1", top: 0 } }],
    ["scroll infinity", { t: "scroll", gen: 1, anchor: { value: null, offset: Infinity, top: 0 } }],
    ["key without flags", { t: "key", gen: 1, key: "z" }],
    ["found negative", { t: "found", gen: 1, count: -2 }],
    ["fine rows past the limit", { t: "resize", gen: 1, piece: { section: "header", slot: "info", id: "staff" }, c: 1, r: 1, w: 6, h: 9, fine: { rows: 401, cells: [] } }],
    ["fine cell with a bad id", { t: "resize", gen: 1, piece: { section: "header", slot: "info", id: "staff" }, c: 1, r: 1, w: 6, h: 9, fine: { rows: 4, cells: [{ id: "<b>", cell: { c: 1, w: 1, r: 1, h: 1 } }] } }],
    ["unknown page", { t: "go", gen: 1, page: "admin" }],
  ];
  for (const [name, msg] of wrong) it(`refuses ${name}`, () => expect(readFromFrame(msg)).toBeNull());
});
