// @vitest-environment jsdom
// Phone editing (free placement F9, plan 5.8): Hide on phones and the phone stack order are
// edits (src/editor/edits.ts), print as data-mw-phone and --mw-po (src/render/grid.ts), and the
// skin's CSS reads them under the phone breakpoint only. The Layers list offers them.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { applyEdit, type Edit, type EditableSpec, type EditResult, type PieceRef } from "../editor/edits";
import { layersList, type LayersHost } from "../editor/panel/layers";
import { migrate } from "../spec/migrate";
import { arrangementOf, checkLayout } from "../spec/arrangement";
import { parseThemeSpec } from "../spec/schema";
import { renderJcinkSkin } from "../render/jcink";

const lib = loadLibraryIndex();
const foundation = () => migrate(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")), lib).spec as unknown as EditableSpec;
const ok = (r: EditResult<EditableSpec>): EditableSpec => {
  if (!r.ok) throw new Error(r.reason);
  return r.spec;
};
const head = (s: EditableSpec) => arrangementOf(s, "postRow", lib.parts[s.parts.postRow!.part]!.slots.head!, "head").pieces;
const ref = (id: string): PieceRef => ({ section: "postRow", slot: "head", id });
const postRow = (s: EditableSpec) => renderJcinkSkin(parseThemeSpec(s)).skin.templates.find(([t]) => t === "post_row")![1];

describe("phone edits (F9)", () => {
  it("Hide on phones marks the piece, Show on phones takes it back to the start", () => {
    const start = foundation();
    const first = head(start)[0]!.id;
    const hid = ok(applyEdit(start, { t: "phoneHide", piece: ref(first), hide: true }, lib));
    expect(head(hid)[0]!.phone).toEqual({ hide: true });
    expect(postRow(hid)).toContain('data-mw-phone="hide"');
    const back = ok(applyEdit(hid, { t: "phoneHide", piece: ref(first), hide: false }, lib));
    expect(back).toEqual(start);
    expect(applyEdit(back, { t: "phoneHide", piece: ref(first), hide: false }, lib).ok).toBe(false);
  });
  it("Phone ↓ then ↑ swaps two pieces on phones only, and back to the start stores nothing", () => {
    const start = foundation();
    const ids = head(start).map((p) => p.id);
    expect(ids.length).toBeGreaterThan(1);
    const down = ok(applyEdit(start, { t: "phoneOrder", piece: ref(ids[0]!), dir: "down" }, lib));
    expect(head(down).map((p) => p.id)).toEqual(ids); // the reading order stays
    expect(head(down)[0]!.phone?.order).toBe(1);
    expect(head(down)[1]!.phone?.order).toBe(0);
    expect(postRow(down)).toMatch(/data-mw-po[^>]*--mw-po:1/);
    expect(applyEdit(start, { t: "phoneOrder", piece: ref(ids[0]!), dir: "up" }, lib).ok).toBe(false);
    const up = ok(applyEdit(down, { t: "phoneOrder", piece: ref(ids[0]!), dir: "up" }, lib));
    expect(up).toEqual(start);
  });
  it("the phone CSS prints only in a skin with a phone rule, under the phone breakpoint", () => {
    const start = foundation();
    expect(renderJcinkSkin(parseThemeSpec(start)).skin.stylesheet).not.toContain("data-mw-phone");
    const hid = ok(applyEdit(start, { t: "phoneHide", piece: ref(head(start)[0]!.id), hide: true }, lib));
    const css = renderJcinkSkin(parseThemeSpec(hid)).skin.stylesheet;
    expect(css).toMatch(/@media \(max-width: 600px\), \(max-device-width: 600px\) \{\s*\[data-mw-phone~="hide"\][\s\S]*?order: var\(--mw-po\)/);
  });
  it("a phone rule must hold something", () => {
    const s = foundation();
    const bad = structuredClone(s);
    const a = structuredClone(arrangementOf(bad, "postRow", lib.parts[bad.parts.postRow!.part]!.slots.head!, "head"));
    a.pieces[0] = { ...a.pieces[0]!, phone: {} };
    bad.layout = { ...(bad.layout ?? {}), boxes: { ...(bad.layout?.boxes ?? {}), "slot:postRow.foundation/head": a } } as EditableSpec["layout"];
    expect(checkLayout(bad, lib).join(" ")).toContain("empty phone rule");
  });
});

describe("Layers list on phones (F9)", () => {
  function rig(phone: boolean) {
    let spec = foundation();
    const sent: Edit[] = [];
    const host: LayersHost = {
      spec: () => spec,
      dispatch(edit) {
        sent.push(edit);
        const r = applyEdit(spec, edit, lib);
        if (r.ok) spec = r.spec;
        return r;
      },
      select: () => {},
      selected: () => null,
      phone,
    };
    const root = document.createElement("div");
    layersList(root, "postRow:post_row", host, lib);
    return { root, sent, spec: () => spec };
  }
  const btn = (root: HTMLElement, text: string) => [...root.querySelectorAll<HTMLButtonElement>("li.tune-layers-row button")].find((b) => b.textContent === text)!;
  it("offers Hide on phones and phone order, and no layer buttons on a phone", () => {
    const r = rig(true);
    expect(btn(r.root, "Hide on phones")).toBeTruthy();
    expect(btn(r.root, "Phone ↓")).toBeTruthy();
    expect(btn(r.root, "↑")).toBeUndefined();
    btn(r.root, "Hide on phones").click();
    expect(r.sent[0]!.t).toBe("phoneHide");
    expect(btn(r.root, "Show on phones")).toBeTruthy();
  });
  it("adds a piece by name on a phone, at the end of its box", () => {
    const r = rig(true);
    const add = r.root.querySelector<HTMLSelectElement>("select.tune-layers-add")!;
    expect(add).toBeTruthy();
    const before = r.root.querySelectorAll("li.tune-layers-row").length;
    add.value = add.options[1]!.value;
    add.dispatchEvent(new Event("change"));
    expect(r.sent.at(-1)!.t).toBe("add");
    expect(r.root.querySelector(".tune-slot-error")).toBeNull();
    expect(r.root.querySelectorAll("li.tune-layers-row").length).toBe(before + 1);
  });
  it("offers no Add on a computer, where pieces go in by dragging", () => {
    expect(rig(false).root.querySelector("select.tune-layers-add")).toBeNull();
  });
});
