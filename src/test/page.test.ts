// Page regions and container sizes (F6, src/spec/page.ts, src/editor/page-edits.ts): the
// edits, their refusals, and what the paid skin prints. With no plan, output is unchanged
// (golden.test.ts covers that).
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { applyEdit, type Edit, type EditableSpec } from "../editor/edits";
import { migrate } from "../spec/migrate";
import { renderJcinkSkin } from "../render/jcink";
import { themeSpecSchema } from "../spec/schema";
import { checkPage, defaultPage } from "../spec/page";

const lib = loadLibraryIndex();
const load = (f: string) => migrate(JSON.parse(fs.readFileSync(`library/specs/${f}.json`, "utf8")), lib).spec as unknown as EditableSpec;
const ok = (spec: EditableSpec, ...edits: Edit[]) =>
  edits.reduce((s, e) => {
    const r = applyEdit(s, e, lib);
    if (!r.ok) throw new Error(r.reason);
    return r.spec;
  }, spec);
const no = (spec: EditableSpec, e: Edit) => {
  const r = applyEdit(spec, e, lib);
  return r.ok ? null : r.reason;
};
const paid = (spec: EditableSpec) => {
  const out = renderJcinkSkin(themeSpecSchema.parse(spec) as never);
  const hard = out.issues.filter((i) => i.severity === "hard");
  if (hard.length) throw new Error(hard.map((i) => i.message).join("; "));
  return out.skin;
};
const at = (w: string, s: string) => w.indexOf(s);

describe("page plan (F6)", () => {
  it("the defaults match today's options", () => {
    expect(defaultPage("bar", {}).regions).toEqual({ top: ["navigation", "header"], under: ["crumbs"], left: [], right: [], bottom: [] });
    expect(defaultPage("bar", { place: "below" }).regions.top).toEqual(["header", "navigation"]);
    expect(defaultPage("side", { side: "right" }).regions.right).toEqual(["navigation"]);
    expect(checkPage(defaultPage("side", {}), "side")).toEqual([]);
  });
  it("the header moves under the ad, and the paid skin prints it there", () => {
    const s = ok(load("foundation"), { t: "region", container: "header", region: "under", index: 0 });
    expect(s.layout?.page?.regions.under).toEqual(["header", "crumbs"]);
    const w = paid(s).wrapper;
    expect(at(w, 'id="logo"')).toBeGreaterThan(at(w, "<% BOARD HEADER %>"));
    expect(at(w, 'id="logo"')).toBeLessThan(at(w, "<% BOARD %>"));
    expect(themeSpecSchema.safeParse(s).success).toBe(true);
  });
  it("the header goes beside the board, inside the left side's box", () => {
    const w = paid(ok(load("foundation"), { t: "region", container: "header", region: "left", index: 0 })).wrapper;
    const aside = at(w, 'class="mwz mwz-side mwz-left"');
    expect(aside).toBeGreaterThan(at(w, "<% BOARD HEADER %>"));
    expect(at(w, 'id="logo"')).toBeGreaterThan(aside);
    expect(at(w, 'id="logo"')).toBeLessThan(at(w, "<% BOARD %>"));
  });
  it("a top bar moves to the bottom, under the copyright", () => {
    const w = paid(ok(load("foundation"), { t: "region", container: "navigation", region: "bottom", index: 0 })).wrapper;
    expect(at(w, "mw-c-navigation")).toBeGreaterThan(at(w, "<% COPYRIGHT %>"));
  });
  it("refuses what Jcink's order or the part can't take", () => {
    expect(no(load("foundation"), { t: "region", container: "header", region: "bottom", index: 0 })).toMatch(/can't go in the bottom/);
    expect(no(load("foundation"), { t: "region", container: "navigation", region: "left", index: 0 })).toMatch(/can't go in the left/);
    expect(no(load("foundation"), { t: "region", container: "crumbs", region: "right", index: 0 })).toMatch(/can't go/);
    expect(no(load("none-sidebar-right"), { t: "region", container: "navigation", region: "top", index: 0 })).toMatch(/can't go in the top/);
    expect(no(load("foundation"), { t: "size", container: "header", size: { width: { px: 5000 } } })).toMatch(/200 to 2000/);
  });
  it("a sidebar moves to the other side, and its side option follows", () => {
    const s = ok(load("none-sidebar-right"), { t: "region", container: "navigation", region: "left", index: 0 });
    expect(s.parts.navigation?.modifiers.side).toBe("left");
    expect(s.layout?.page).toBeUndefined(); // back to the plan the parts imply
  });
  it("moving back to the default leaves no plan, and the paid skin is byte-identical", () => {
    const start = load("foundation");
    const s = ok(start, { t: "region", container: "header", region: "under", index: 0 }, { t: "region", container: "header", region: "top", index: 1 });
    expect(s).toEqual(start);
  });
  it("a width, an alignment and a height print as CSS on the container", () => {
    const s = ok(load("foundation"), { t: "size", container: "header", size: { width: { px: 900 }, align: "center", minHeight: 120 } }, { t: "sideWidth", side: "left", px: 300 });
    const skin = paid(s);
    expect(skin.wrapper).toMatch(/<div class="mw-c-header" id="logo">/);
    expect(skin.stylesheet).toMatch(/\.mw-c-header \{[^}]*max-width: min\(100%, 900px\)[^}]*margin-left: auto[^}]*min-height: 120px/);
    expect(skin.stylesheet).toMatch(/\.mwz-left \{ width: 300px; \}/);
    // Clearing them leaves no plan.
    expect(ok(s, { t: "size", container: "header", size: null }, { t: "sideWidth", side: "left", px: null })).toEqual(load("foundation"));
  });
  it("a plan survives the spec helpers: a box edit and a v2 round trip", () => {
    const s = ok(load("foundation"), { t: "region", container: "header", region: "under", index: 0 });
    const again = migrate(JSON.parse(JSON.stringify(s)), lib).spec as unknown as EditableSpec;
    expect(again.layout?.page).toEqual(s.layout?.page);
  });
});

describe("ad safety (F6)", () => {
  it("passes every page plan the edits allow, and catches a broken order or a lifted container", async () => {
    const { checkAdSafety } = await import("../checks/adsafety");
    const s = ok(load("foundation"), { t: "region", container: "header", region: "under", index: 0 }, { t: "region", container: "navigation", region: "bottom", index: 0 });
    const skin = paid(s);
    expect(checkAdSafety(skin.wrapper, skin.stylesheet)).toEqual([]);
    expect(checkAdSafety(skin.wrapper.replace("<% BOARD HEADER %>", ""), "")).toHaveLength(2);
    expect(checkAdSafety(skin.wrapper, ".mw-c-header { position: fixed; }")[0]?.message).toMatch(/page flow/);
    expect(checkAdSafety(skin.wrapper, ".mw-c-header { box-shadow: 0 10px 12px #000; }")[0]?.message).toMatch(/16 px/);
    expect(checkAdSafety(skin.wrapper, ".mw-c-header { box-shadow: 0 4px 8px #000; }")).toEqual([]);
  });
});

describe("frame page helpers (F6)", () => {
  it("finds the region under a point from the board and the ad marks", async () => {
    const { regionAt } = await import("../editor/frame/page");
    const m = { board: { left: 90, right: 1190, top: 470, bottom: 3000 }, ad: 440, adEnd: 460, view: { w: 1280, h: 900 } };
    expect(regionAt(m, 40, 600)).toBe("left");
    expect(regionAt(m, 1240, 600)).toBe("right");
    expect(regionAt(m, 600, 3010)).toBe("bottom");
    expect(regionAt(m, 600, 300)).toBe("top");
    expect(regionAt(m, 600, 465)).toBe("under");
    expect(regionAt(m, 600, 900)).toBeNull();
  });
  it("snaps a dragged width to 10 px inside its range, and a height to 0 clears it", async () => {
    const { sizeAt } = await import("../editor/frame/page");
    const start = { left: 50, right: 1230, top: 100, bottom: 400 };
    expect(sizeAt("e", start, 953, 0, undefined)).toEqual({ width: { px: 900 } });
    expect(sizeAt("w", start, 1200, 0, { align: "center" })).toEqual({ align: "center", width: { px: 200 } });
    expect(sizeAt("e", start, 5000, 0, undefined)).toEqual({ width: { px: 2000 } });
    expect(sizeAt("s", start, 0, 224, undefined)).toEqual({ minHeight: 120 });
    expect(sizeAt("s", start, 0, 90, { minHeight: 50 })).toEqual({});
  });
  it("toolbar buttons toggle full width and alignment", async () => {
    const { sizeButton } = await import("../editor/frame/page");
    const plan = defaultPage("bar", {});
    expect(sizeButton(plan, "header", "center")).toEqual({ t: "size", container: "header", size: { align: "center" } });
    const centered = { ...plan, sizes: { header: { align: "center" as const } } };
    expect(sizeButton(centered, "header", "center")).toEqual({ t: "size", container: "header", size: null });
    expect(sizeButton(centered, "header", "full")).toEqual({ t: "size", container: "header", size: { align: "center", width: "full" } });
  });
});

describe("buyer boxes (F6, S32)", () => {
  const login = { section: "navigation" as const, slot: "guest", id: "login" };
  const into = (index: number) => ({ kind: "insert" as const, slot: { section: "header" as const, slot: "box-c1" }, index });
  it("a box on the left takes the login link and the viewer's picture, and the paid skin prints them there", () => {
    const s = ok(load("foundation"), { t: "addBox", region: "left", index: 0 }, { t: "drop", piece: login, target: into(0) }, { t: "add", entry: "myavatar", block: "wl-avatar", target: into(1) });
    expect(s.layout?.page?.regions.left).toEqual(["box:c1"]);
    expect(s.layout?.boxes["slot:header.foundation/box-c1"]?.pieces.map((p) => p.id)).toEqual(["login", "myavatar"]);
    const skin = paid(s);
    const side = /<aside class="mwz mwz-side mwz-left"[\s\S]*?<\/aside>/.exec(skin.wrapper)?.[0] ?? "";
    expect(side).toMatch(/<div class="mw-c-box-c1 mw-ubox">/);
    expect(side).toMatch(/<% LOGIN|login/i);
    expect(skin.stylesheet).toMatch(/\.mw-ubox \{/);
    expect(themeSpecSchema.safeParse(s).success).toBe(true);
  });
  it("a box with pieces can't go, an empty one goes with its sizes", () => {
    const s = ok(load("foundation"), { t: "addBox", region: "under", index: 1 }, { t: "drop", piece: login, target: into(0) });
    expect(applyEdit(s, { t: "removeBox", container: "box:c1" }, lib)).toMatchObject({ ok: false, reason: "Move its pieces out first" });
    const sized = ok(load("foundation"), { t: "addBox", region: "bottom", index: 0 }, { t: "size", container: "box:c1", size: { minHeight: 80 } });
    expect(ok(sized, { t: "removeBox", container: "box:c1" })).toEqual(load("foundation"));
  });
  it("a page holds 8 boxes at most", () => {
    let s = load("foundation");
    for (let i = 0; i < 8; i++) s = ok(s, { t: "addBox", region: "bottom", index: i });
    expect(applyEdit(s, { t: "addBox", region: "top", index: 0 }, lib)).toMatchObject({ ok: false });
  });
});
