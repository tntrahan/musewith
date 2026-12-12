// Editor rebuild M3: hand-built scenes for every drop rule. A drop that feels wrong gets a
// scenario here first, then a change to resolveDrop (plan section 6, rule 5).
import { describe, expect, it } from "vitest";
import { covered, refusalAt, refusalUnder, resolveDrop, type DragInfo, type Rect, type SlotScene } from "../editor/drop";
import type { LayoutSection } from "../spec/sections";

const R = (left: number, top: number, right: number, bottom: number): Rect => ({ left, top, right, bottom });
const ref = (section: LayoutSection, slot: string) => ({ section, slot });

// Foundation's top bar menu: six links in a row, 80 px apart.
const menu: SlotScene = {
  slot: ref("navigation", "menu"),
  component: "wrapper",
  rect: R(100, 10, 580, 40),
  depth: 1,
  takes: ["home", "members", "searchlink", "active", "newposts", "help", "link"],
  template: "wrapper",
  mode: "flow",
  axis: "row",
  pieces: ["home", "members", "searchlink", "active", "newposts", "help"].map((id, i) => ({ id, rect: R(100 + i * 80, 10, 170 + i * 80, 40) })),
};
// A mini profile: four pieces stacked.
const mini: SlotScene = {
  slot: ref("postRow", "mini"),
  component: "postRow:mini_profile",
  rect: R(0, 100, 200, 500),
  depth: 1,
  takes: ["portrait", "fields", "links", "stats", "name"],
  template: "mini_profile",
  mode: "flow",
  axis: "column",
  pieces: ["portrait", "fields", "links", "stats"].map((id, i) => ({ id, rect: R(0, 100 + i * 100, 200, 190 + i * 100) })),
};
const link: DragInfo = { kind: "link", own: false };

describe("flow", () => {
  it("a row: between links 2 and 3 gives index 2", () => {
    expect(resolveDrop([menu], { x: 260, y: 25 }, link)).toEqual({ kind: "insert", slot: menu.slot, index: 2 });
  });
  it("a column: below the last piece gives the end", () => {
    expect(resolveDrop([mini], { x: 100, y: 505 }, { kind: "name", own: true })).toEqual({ kind: "insert", slot: mini.slot, index: 4 });
  });
  it("moving inside one flow slot allows for the piece's own removal, forward and back", () => {
    const drag: DragInfo = { piece: { ...mini.slot, id: "portrait" }, component: mini.component, kind: "portrait", own: true };
    // Portrait (index 0) dropped below Links (index 2): fields and links come before it.
    expect(resolveDrop([mini], { x: 100, y: 360 }, drag)).toEqual({ kind: "insert", slot: mini.slot, index: 2 });
    const back: DragInfo = { piece: { ...mini.slot, id: "stats" }, component: mini.component, kind: "stats", own: true };
    // Stats (index 3) dropped above Fields: only Portrait comes before it.
    expect(resolveDrop([mini], { x: 100, y: 160 }, back)).toEqual({ kind: "insert", slot: mini.slot, index: 1 });
  });
  it("a row that wraps: a piece on the line above comes before", () => {
    const wrapped: SlotScene = { ...menu, rect: R(100, 10, 340, 80), pieces: menu.pieces.map((p, i) => ({ id: p.id, rect: R(100 + (i % 3) * 80, i < 3 ? 10 : 45, 170 + (i % 3) * 80, i < 3 ? 40 : 75) })) };
    expect(resolveDrop([wrapped], { x: 110, y: 60 }, link)).toEqual({ kind: "insert", slot: menu.slot, index: 3 });
  });
});

// The Hero header: a 12 by 3 grid, 40 px columns, 50 px rows, the name panel at c4 w6 r1 h3.
const xs: [number, number][] = Array.from({ length: 12 }, (_v, i) => [i * 50, i * 50 + 40]);
const ys: [number, number][] = Array.from({ length: 5 }, (_v, i) => [i * 60, i * 60 + 50]);
const heroGrid: SlotScene = {
  slot: ref("header", "hero"),
  component: "wrapper",
  rect: R(0, 0, 590, 290),
  depth: 1,
  takes: ["namepanel", "search", "link", "image", "quicklinks", "boardname"],
  template: "wrapper",
  mode: "grid",
  axis: "column",
  pieces: [{ id: "namepanel", rect: R(150, 0, 440, 170) }],
  xs,
  ys,
  cells: [
    { id: "namepanel", cell: { c: 4, w: 6, r: 1, h: 3 } },
    { id: "c1", cell: { c: 1, w: 2, r: 1, h: 1 } },
  ],
  sizes: { image: { w: 3, h: 2 } },
};
const plate: SlotScene = {
  slot: ref("header", "plate"),
  component: "wrapper",
  rect: R(150, 0, 440, 170),
  depth: 2,
  takes: ["boardname", "search", "link", "divider"],
  template: "wrapper",
  mode: "flow",
  axis: "column",
  pieces: [
    { id: "boardname", rect: R(160, 10, 430, 60) },
    { id: "search", rect: R(160, 70, 430, 110) },
  ],
};

describe("grid", () => {
  it("snaps a moving piece with its size and the cell it was grabbed by", () => {
    const drag: DragInfo = { piece: { ...heroGrid.slot, id: "namepanel" }, component: "wrapper", kind: "namepanel", own: true, size: { w: 6, h: 3 }, grab: [2, 1], self: [R(150, 0, 440, 170)] };
    // Pointer over column 5 (x 220), row 2 (y 80): grabbed at its third column and second row.
    expect(resolveDrop([heroGrid], { x: 220, y: 80 }, drag)).toEqual({ kind: "cell", slot: heroGrid.slot, cell: { c: 3, w: 6, r: 1, h: 3 } });
    // Far right: it stays inside the 12 columns.
    expect(resolveDrop([heroGrid], { x: 585, y: 80 }, drag)).toEqual({ kind: "cell", slot: heroGrid.slot, cell: { c: 7, w: 6, r: 1, h: 3 } });
  });
  it("a piece from elsewhere takes the part's size and shrinks into free cells", () => {
    const from: DragInfo = { kind: "image", own: true };
    // Column 10, row 1: free. Its cells center on the point (true drag and drop, 2026-12-09):
    // 3 wide would start at column 9, which is taken, so it shrinks to 2 (10 and 11).
    expect(resolveDrop([heroGrid], { x: 470, y: 20 }, from)).toEqual({ kind: "cell", slot: heroGrid.slot, cell: { c: 10, w: 2, r: 1, h: 2 } });
    // Column 3, row 1: free, but the name panel starts at column 4, so it shrinks to 1 wide.
    expect(resolveDrop([heroGrid], { x: 120, y: 20 }, from)).toEqual({ kind: "cell", slot: heroGrid.slot, cell: { c: 3, w: 1, r: 1, h: 2 } });
    // No size for links: 4 by 1, in the spare row under the grid.
    expect(resolveDrop([heroGrid], { x: 20, y: 200 }, link)).toEqual({ kind: "cell", slot: heroGrid.slot, cell: { c: 1, w: 4, r: 4, h: 1 } });
  });
  it("over taken cells it keeps its size and covers them", () => {
    const target = resolveDrop([heroGrid], { x: 20, y: 20 }, link);
    expect(target).toEqual({ kind: "cell", slot: heroGrid.slot, cell: { c: 1, w: 4, r: 1, h: 1 } });
    expect(covered(heroGrid, (target as { cell: { c: number; w: number; r: number; h: number } }).cell)).toEqual(["namepanel", "c1"]);
  });
  it("an unlined flow with its starting grid snaps like a grid (rule 2)", () => {
    const start: SlotScene = { ...mini, xs: Array.from({ length: 12 }, (_v, i) => [i * 16, i * 16 + 12] as [number, number]), ys: [100, 200, 300, 400, 500, 560].map((t) => [t, t + 90] as [number, number]), cells: ["portrait", "fields", "links", "stats"].map((id, i) => ({ id, cell: { c: 1, w: 12, r: i + 1, h: 1 } })) };
    expect(resolveDrop([start], { x: 100, y: 120 }, { kind: "name", own: true })).toMatchObject({ kind: "cell", slot: mini.slot, cell: { r: 1 } });
    // A lined flow (no starting grid) still inserts.
    expect(resolveDrop([mini], { x: 100, y: 505 }, { kind: "name", own: true })).toEqual({ kind: "insert", slot: mini.slot, index: 4 });
  });
  it("an empty box's 48 px drop area takes a drop (rule 6)", () => {
    const empty: SlotScene = { ...mini, slot: ref("postRow", "side"), rect: R(0, 600, 160, 648), pieces: [], empty: true, xs: Array.from({ length: 12 }, (_v, i) => [i * 13, i * 13 + 10] as [number, number]), ys: [[600, 648]], cells: [] };
    // Centered on the point, held at the box's first column.
    expect(resolveDrop([empty], { x: 20, y: 640 }, { kind: "name", own: true })).toMatchObject({ kind: "cell", slot: empty.slot, cell: { c: 1, r: 1 } });
    expect(resolveDrop([empty], { x: 20, y: 700 }, { kind: "name", own: true })).toBeNull();
  });
  it("an empty box's drop area never takes a drop on a neighbor box's pieces (the Jcink bar)", () => {
    // The empty box's marker sits just left of where the links start. Its area spreads over them.
    const empty: SlotScene = { ...mini, slot: ref("postRow", "side"), rect: R(20, 600, 300, 648), pieces: [], empty: true };
    const links: SlotScene = { ...mini, axis: "row", rect: R(24, 600, 200, 612), pieces: [{ id: "a", rect: R(24, 600, 60, 612) }, { id: "b", rect: R(80, 600, 120, 612) }] };
    expect(resolveDrop([empty, links], { x: 100, y: 606 }, { kind: "name", own: true })).toMatchObject({ kind: "insert", slot: links.slot });
    // Under the links, where only the empty box reaches, it still takes the drop.
    expect(resolveDrop([empty, links], { x: 100, y: 640 }, { kind: "name", own: true })).toMatchObject({ slot: empty.slot });
  });
  it("an empty box's drop area wins over a box stacked under its marker (the sidebar)", () => {
    const empty: SlotScene = { ...mini, slot: ref("postRow", "side"), rect: R(20, 600, 300, 648), pieces: [], empty: true };
    const below: SlotScene = { ...mini, rect: R(20, 600, 300, 660), pieces: [{ id: "a", rect: R(20, 604, 300, 640) }] };
    expect(resolveDrop([empty, below], { x: 100, y: 624 }, { kind: "name", own: true })).toMatchObject({ slot: empty.slot });
  });
  it("an empty page zone gives way to a box with pieces under the point, at any depth (the board under the header)", () => {
    const zone: SlotScene = { ...mini, slot: ref("postRow", "side"), rect: R(20, 600, 300, 648), pieces: [], empty: true, depth: 3, page: true };
    const below: SlotScene = { ...mini, rect: R(20, 600, 300, 640), pieces: [{ id: "a", rect: R(20, 604, 300, 636) }] };
    expect(resolveDrop([zone, below], { x: 100, y: 624 }, { kind: "name", own: true })).toMatchObject({ slot: below.slot });
    // Where no box with pieces is under the point, the zone still takes the drop.
    expect(resolveDrop([zone, below], { x: 100, y: 644 }, { kind: "name", own: true })).toMatchObject({ slot: zone.slot });
  });
});

describe("nesting, ownership and components", () => {
  it("the inner slot wins over the grid around it", () => {
    expect(resolveDrop([heroGrid, plate], { x: 300, y: 115 }, link)).toEqual({ kind: "insert", slot: plate.slot, index: 2 });
  });
  it("a piece dragged over its own inner slot has no target there", () => {
    const drag: DragInfo = { piece: { ...heroGrid.slot, id: "namepanel" }, component: "wrapper", kind: "namepanel", own: true, size: { w: 6, h: 3 }, grab: [0, 0], self: [R(150, 0, 440, 170)] };
    const t = resolveDrop([heroGrid, { ...plate, takes: [...plate.takes, "namepanel"] }], { x: 300, y: 80 }, drag);
    expect(t?.slot).toEqual(heroGrid.slot);
  });
  it("an own kind already shown lands too: the edit makes it a copy (F4)", () => {
    expect(resolveDrop([{ ...menu, takes: [...menu.takes, "search"] }], { x: 260, y: 25 }, { kind: "search", own: true })).toEqual({ kind: "insert", slot: menu.slot, index: 2 });
    expect(resolveDrop([plate], { x: 300, y: 115 }, { piece: { ...ref("header", "branding"), id: "boardname" }, component: "wrapper", kind: "boardname", own: true })?.slot).toEqual(plate.slot);
  });
  it("a piece the box's part has no block for lands when its own block fits the template (F4)", () => {
    const scope = { "fub-login": { fits: ["wrapper"] }, "ff-forumtitle": { fits: ["forum_row"] }, "mwm-fields": { fits: ["mini_profile", "post_row"], fields: true as const } };
    const login: DragInfo = { piece: { ...ref("navigation", "guest"), id: "login" }, kind: "login", own: true, block: "fub-login" };
    expect(resolveDrop([menu], { x: 260, y: 25 }, login, scope)).toEqual({ kind: "insert", slot: menu.slot, index: 2 });
    const title: DragInfo = { piece: { ...ref("index", "row"), id: "forumtitle" }, kind: "forumtitle", own: true, block: "ff-forumtitle" };
    expect(resolveDrop([menu], { x: 260, y: 25 }, title, scope)).toBeNull();
    expect(refusalUnder([menu], { x: 260, y: 25 }, title, scope)).toEqual({ at: menu, reason: "Can't go here. This piece shows forum details." });
    expect(refusalAt({ ...menu, template: "topic_row" }, { kind: "fields", own: true, block: "mwm-fields" }, scope)).toMatch(/Profile fields only show/);
    // Over a box that takes it, no refusal.
    expect(refusalUnder([menu], { x: 260, y: 25 }, login, scope)).toBeNull();
  });
  it("header to navigation is allowed, post row to profile is refused", () => {
    const drag: DragInfo = { piece: { ...ref("header", "links"), id: "c3" }, component: "wrapper", kind: "link", own: false };
    expect(resolveDrop([menu], { x: 260, y: 25 }, drag)).toEqual({ kind: "insert", slot: menu.slot, index: 2 });
    const profile: SlotScene = { ...mini, slot: ref("profile", "facts"), component: "profile:profile", template: "profile", takes: ["portrait"] };
    const scope = { "mwm-fields": { fits: ["mini_profile", "post_row"], fields: true as const } };
    expect(resolveDrop([profile], { x: 100, y: 300 }, { piece: { ...mini.slot, id: "fields" }, component: mini.component, kind: "fields", own: true, block: "mwm-fields" }, scope)).toBeNull();
  });
  it("an empty slot, a thin rect, still catches within the 24 px minimum", () => {
    const empty: SlotScene = { ...menu, slot: ref("header", "links"), rect: R(100, 200, 400, 200), pieces: [] };
    expect(resolveDrop([empty], { x: 200, y: 210 }, link)).toEqual({ kind: "insert", slot: empty.slot, index: 0 });
    expect(resolveDrop([empty], { x: 200, y: 214 }, link)).toBeNull();
  });
  it("the pointer outside every slot gives null", () => {
    expect(resolveDrop([menu, mini, heroGrid], { x: 900, y: 900 }, link)).toBeNull();
  });
  it("a tie in depth goes to the smaller slot", () => {
    const big = { ...menu, slot: ref("navigation", "links"), rect: R(0, 0, 800, 100), pieces: [] };
    expect(resolveDrop([big, menu], { x: 260, y: 25 }, link)?.slot).toEqual(menu.slot);
  });
});

describe("library elements (F5c)", () => {
  const el = (over: Partial<NonNullable<DragInfo["el"]>> = {}): DragInfo => ({ kind: "el", own: true, el: { address: "postRow.foundation/post_row@0.1.1.0", fits: ["post_row", "mini_profile"], from: "post_row", ...over } });
  const miniIn = { ...mini, part: "postRow.foundation" };
  it("goes where its macros work, within its template's family", () => {
    expect(refusalAt(miniIn, el())).toBeNull();
    expect(refusalAt({ ...menu, part: "navigation.foundation" }, el())).toMatch(/Can't go here/);
    expect(refusalAt(miniIn, el({ from: "topic_row", fits: ["topic_row", "mini_profile"] }))).toMatch(/stays with the rest/);
  });
  it("never into a spot inside itself, and stays where a script reads it", () => {
    expect(refusalAt(miniIn, el({ inner: ["postRow.foundation/mini"] }))).toMatch(/inside it/);
    expect(refusalAt(miniIn, el({ stay: ["postRow.foundation/head"] }))).toMatch(/script/);
    expect(refusalAt(miniIn, el({ stay: ["postRow.foundation/mini"] }))).toBeNull();
  });
});

describe("fine rows (T2)", () => {
  // A 12-column box with 8 px rows from y 0, two pieces measured into fine cells.
  const fxs: [number, number][] = Array.from({ length: 12 }, (_v, i) => [i * 50, i * 50 + 40]);
  const fys: [number, number][] = Array.from({ length: 30 }, (_v, i) => [i * 8, i * 8 + 8]);
  const cells = [
    { id: "a", cell: { c: 1, w: 6, r: 1, h: 5 } },
    { id: "b", cell: { c: 1, w: 6, r: 6, h: 5 } },
  ];
  const box: SlotScene = {
    slot: ref("header", "branding"),
    component: "wrapper",
    rect: R(0, 0, 590, 240),
    depth: 1,
    takes: ["a", "b", "link"],
    template: "wrapper",
    mode: "grid",
    axis: "column",
    pieces: [{ id: "a", rect: R(0, 0, 290, 40) }, { id: "b", rect: R(0, 40, 290, 80) }],
    xs: fxs,
    ys: fys,
    cells,
    fineRows: true,
    fine: { rows: 18, cells },
    spare: 12,
  };
  it("a piece moved one notch lower lands 8 px lower, and the drop carries the measurement", () => {
    const drag: DragInfo = { piece: { ...box.slot, id: "a" }, component: "wrapper", kind: "a", own: true, size: { w: 6, h: 5 }, grab: [0, 0], corner: { x: 0, y: 9 }, self: [R(0, 9, 290, 49)] };
    const t = resolveDrop([box], { x: 145, y: 29 }, drag);
    expect(t).toMatchObject({ kind: "cell", cell: { c: 1, w: 6, r: 2, h: 5 } });
    expect(t && t.kind === "cell" && t.fine).toEqual(box.fine);
  });
  it("only a piece already in the box reaches its spare rows", () => {
    const spared: SlotScene = { ...box, base: R(0, 0, 590, 100) };
    const own: DragInfo = { piece: { ...box.slot, id: "a" }, component: "wrapper", kind: "a", own: true, size: { w: 6, h: 5 }, grab: [0, 0], corner: { x: 0, y: 160 } };
    expect(resolveDrop([spared], { x: 145, y: 180 }, own)).toMatchObject({ kind: "cell" });
    const other: DragInfo = { piece: { ...ref("header", "info"), id: "link" }, component: "wrapper", kind: "link", own: false, self: [R(0, 0, 100, 32)] };
    expect(resolveDrop([spared], { x: 145, y: 180 }, other)).toBeNull();
  });
  it("a piece from elsewhere keeps its height in fine rows, and does not shrink in height", () => {
    const drag: DragInfo = { piece: { ...ref("header", "info"), id: "link" }, component: "wrapper", kind: "link", own: false, self: [R(0, 0, 100, 32)] };
    const t = resolveDrop([box], { x: 400, y: 100 }, drag);
    expect(t).toMatchObject({ kind: "cell", cell: { h: 4 } });
  });
});

describe("spare rows never reach over a box that refuses (S23)", () => {
  // A category head with two spare rows under it, reaching over the forum row below.
  const head: SlotScene = {
    slot: ref("index", "head"),
    component: "index:cat_head",
    rect: R(0, 0, 600, 140),
    base: R(0, 0, 600, 60),
    depth: 2,
    takes: ["cattitle", "divider"],
    template: "cat_head",
    mode: "grid",
    axis: "row",
    pieces: [{ id: "cattitle", rect: R(0, 0, 600, 60) }],
    xs: [[0, 600]],
    ys: [[0, 60], [66, 100], [106, 140]],
    cells: [{ id: "cattitle", cell: { c: 1, w: 1, r: 1, h: 1 } }],
  };
  const row: SlotScene = { slot: ref("index", "row"), component: "index:forum_row", rect: R(0, 70, 600, 130), depth: 2, takes: ["forumtitle"], template: "forum_row", mode: "flow", axis: "column", pieces: [{ id: "forumtitle", rect: R(0, 70, 600, 130) }] };
  const drag: DragInfo = { piece: { ...head.slot, id: "cattitle" }, component: head.component, kind: "cattitle", own: true };
  it("over the forum row: no drop, and the row says why", () => {
    expect(resolveDrop([head, row], { x: 300, y: 100 }, drag)).toBeNull();
    expect(refusalUnder([head, row], { x: 300, y: 100 }, drag)?.at).toBe(row);
  });
  it("inside its own box: it still lands", () => {
    expect(resolveDrop([head, row], { x: 300, y: 30 }, drag)?.slot).toEqual(head.slot);
  });
});
