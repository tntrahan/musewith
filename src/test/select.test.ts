import { describe, expect, it } from "vitest";
import { nextSelection, refKey, type SelectRef, type SelectTree } from "../editor/frame/select";

// A small page: header › panel › (frame, name), header › search, and a locked quick-edit block.
const A = (address: string): SelectRef => ({ address });
const P = (id: string): SelectRef => ({ piece: { section: "header", slot: "plate", id } });
const parents: Record<string, SelectRef | null> = {
  [refKey(A("header@0"))]: null,
  [refKey(P("panel"))]: A("header@0"),
  [refKey(P("frame"))]: P("panel"),
  [refKey(P("name"))]: P("panel"),
  [refKey(A("header@0.1"))]: A("header@0"),
  [refKey(A("post@qe"))]: null,
};
function tree(gone: string[] = [], locked: string[] = [refKey(A("post@qe"))]): SelectTree {
  return {
    parent: (r) => parents[refKey(r)] ?? null,
    children: (r) => Object.entries(parents).filter(([k, p]) => refKey(p) === refKey(r) && !gone.includes(k)).map(([k]) => (k.startsWith("a:") ? A(k.slice(2)) : P(k.split("/")[2]!))),
    exists: (r) => refKey(r) in parents && !gone.includes(refKey(r)),
    locked: (r) => locked.includes(refKey(r)),
  };
}

describe("selection", () => {
  it("a click selects, a click on empty page clears", () => {
    const s = nextSelection({ selected: null }, { t: "click", target: P("frame") }, tree());
    expect(s.selected).toEqual(P("frame"));
    expect(nextSelection(s, { t: "click", target: null }, tree()).selected).toBeNull();
    expect(nextSelection(s, { t: "background" }, tree()).selected).toBeNull();
  });

  it("Escape steps out one level at a time, then clears", () => {
    let s = { selected: P("frame") as SelectRef | null };
    s = nextSelection(s, { t: "escape" }, tree());
    expect(s.selected).toEqual(P("panel"));
    s = nextSelection(s, { t: "escape" }, tree());
    expect(s.selected).toEqual(A("header@0"));
    s = nextSelection(s, { t: "escape" }, tree());
    expect(s.selected).toBeNull();
  });

  it("Tab and Shift Tab step through siblings and wrap, Enter goes in", () => {
    const t = tree();
    expect(nextSelection({ selected: P("frame") }, { t: "tab" }, t).selected).toEqual(P("name"));
    expect(nextSelection({ selected: P("name") }, { t: "tab" }, t).selected).toEqual(P("frame"));
    expect(nextSelection({ selected: P("frame") }, { t: "shiftTab" }, t).selected).toEqual(P("name"));
    expect(nextSelection({ selected: P("panel") }, { t: "enter" }, t).selected).toEqual(P("frame"));
    expect(nextSelection({ selected: P("frame") }, { t: "enter" }, t).selected).toEqual(P("frame"));
  });

  it("locked things are never selected: a click on one selects around it", () => {
    expect(nextSelection({ selected: null }, { t: "click", target: A("post@qe") }, tree()).selected).toBeNull();
    const t = tree([], [refKey(P("frame"))]);
    expect(nextSelection({ selected: null }, { t: "click", target: P("frame") }, t).selected).toEqual(P("panel"));
    expect(nextSelection({ selected: P("name") }, { t: "tab" }, t).selected).toEqual(P("name"));
  });

  it("a redraw keeps the selection while it exists, and clears it when it is gone", () => {
    expect(nextSelection({ selected: P("name") }, { t: "redraw" }, tree()).selected).toEqual(P("name"));
    expect(nextSelection({ selected: P("name") }, { t: "redraw" }, tree([refKey(P("name"))])).selected).toBeNull();
  });
});
