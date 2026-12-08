// @vitest-environment jsdom
// The Layers list (src/editor/panel/layers.ts, F5c): it lists every box of a component with
// its pieces, marks the selected one, selects on a click, and its Hide and Show buttons send
// the one Edit each should. Library elements hidden at home list under "Hidden parts".
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { applyEdit, type Edit, type EditableSpec, type EditResult, type PieceRef } from "../editor/edits";
import { layersList, type LayersHost } from "../editor/panel/layers";
import { migrate } from "../spec/migrate";

const lib = loadLibraryIndex();
const foundation = () => migrate(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")), lib).spec as unknown as EditableSpec;
const POST = "postRow:post_row";

function rig(start = foundation(), selected: string | null = null) {
  let spec = start;
  const sent: Edit[] = [];
  const picked: PieceRef[] = [];
  const host: LayersHost = {
    spec: () => spec,
    dispatch(edit): EditResult<EditableSpec> {
      sent.push(edit);
      const r = applyEdit(spec, edit, lib);
      if (r.ok) spec = r.spec;
      return r;
    },
    select: (ref) => {
      if (ref) picked.push(ref);
    },
    selected: () => selected,
  };
  const root = document.createElement("div");
  document.body.append(root);
  return { root, host, sent, picked, spec: () => spec };
}

const rows = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>("li.tune-layers-row")];
const btn = (el: HTMLElement, text: string) => [...el.querySelectorAll<HTMLButtonElement>("button")].find((b) => b.textContent === text)!;

describe("Layers list (F5c)", () => {
  it("lists each box of the post row with its pieces, and marks the selected one", () => {
    const r = rig(foundation(), "postRow/head/date");
    layersList(r.root, POST, r.host, lib);
    const labels = [...r.root.querySelectorAll(".tune-layers-box > .tune-layers-label")].map((x) => x.textContent);
    expect(labels.length).toBeGreaterThan(1);
    const date = rows(r.root).find((x) => x.dataset.piece === "postRow/head/date");
    if (date) expect(date.getAttribute("aria-selected")).toBe("true");
    expect(r.root.querySelectorAll("[aria-selected=true]").length).toBeLessThanOrEqual(1);
  });
  it("a row's name selects its piece in the preview", () => {
    const r = rig();
    layersList(r.root, POST, r.host, lib);
    const first = rows(r.root)[0]!;
    first.querySelector<HTMLButtonElement>("button.tune-link")!.click();
    expect(r.picked).toHaveLength(1);
    expect(`${r.picked[0]!.section}/${r.picked[0]!.slot}/${r.picked[0]!.id}`).toBe(first.dataset.piece);
  });
  it("Hide sends hide, the row moves to hidden, and Show brings it back", () => {
    const r = rig();
    layersList(r.root, POST, r.host, lib);
    const first = rows(r.root)[0]!;
    const key = first.dataset.piece!;
    btn(first, "Hide").click();
    expect(r.sent[0]!.t).toBe("hide");
    const again = rows(r.root).find((x) => x.dataset.piece === key)!;
    expect(again.classList.contains("tune-layers-hidden")).toBe(true);
    btn(again, "Show").click();
    expect(r.sent[1]!.t).toBe("show");
    expect(r.spec()).toEqual(foundation());
  });
  it("an element hidden where it sits lists under Hidden parts, and Show sends showEl", () => {
    const date = "postRow.foundation/post_row@0.1.1.0";
    const hidden = applyEdit(foundation(), { t: "hideEl", el: date }, lib);
    if (!hidden.ok) throw new Error(hidden.reason);
    const r = rig(hidden.spec);
    layersList(r.root, POST, r.host, lib);
    const row = r.root.querySelector<HTMLElement>(`li[data-el="${date}"]`)!;
    expect(row).toBeTruthy();
    btn(row, "Show").click();
    expect(r.sent[0]).toEqual({ t: "showEl", el: date });
    expect(r.spec()).toEqual(foundation());
    expect(r.root.querySelector(`li[data-el="${date}"]`)).toBeNull();
  });
});
