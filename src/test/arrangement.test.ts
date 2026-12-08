// @vitest-environment jsdom
// The arrangement card (src/editor/panel/arrangement.ts): each control sends the one Edit it
// should, the card draws again from the spec after a change, and a refused edit shows its reason
// beside the control that sent it.
import fs from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";
import { loadLibraryIndex } from "../editor/library-index-node";
import { applyEdit, type Edit, type EditableSpec, type EditResult } from "../editor/edits";
import { arrangementCard, type CardHost } from "../editor/panel/arrangement";
import { migrate } from "../spec/migrate";
import { storedSlots } from "../spec/arrangement";

const lib = loadLibraryIndex();
const foundation = () => migrate(JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")), lib).spec as unknown as EditableSpec;
const branding = { section: "header" as const, slot: "branding" };

// A host on the real edit function, keeping every edit it was sent.
function rig(start = foundation()) {
  let spec = start;
  const sent: Edit[] = [];
  const host: CardHost = {
    spec: () => spec,
    dispatch(edit): EditResult<EditableSpec> {
      sent.push(edit);
      const r = applyEdit(spec, edit, lib);
      if (r.ok) spec = r.spec;
      return r;
    },
  };
  const root = document.createElement("div");
  document.body.append(root);
  return { root, host, sent, spec: () => spec };
}

const piece = (root: HTMLElement, id: string) => [...root.querySelectorAll<HTMLElement>("li[data-piece]")].find((li) => li.dataset.piece === id)!;
const btn = (el: HTMLElement, label: string) => {
  const b = [...el.querySelectorAll<HTMLButtonElement>("button")].find((x) => x.getAttribute("aria-label") === label || x.textContent === label);
  if (!b) throw new Error(`no button ${label}`);
  return b;
};
const ids = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>(".tune-slot > ol > li")].map((li) => li.dataset.piece);
const key = (el: HTMLElement, k: string) => el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }));

beforeEach(() => document.body.replaceChildren());

describe("arrangement card, pieces in order", () => {
  it("lists the spot's pieces and marks the picked one", () => {
    const { root, host } = rig();
    arrangementCard(root, { ...branding, id: "search" }, host, lib);
    expect(ids(root)).toEqual(["boardname", "tagline", "search"]);
    expect(piece(root, "search").classList.contains("tune-slot-focus")).toBe(true);
  });

  it("Up sends one drop, and the card draws the new order", () => {
    const { root, host, sent } = rig();
    arrangementCard(root, { ...branding, id: "search" }, host, lib);
    expect(btn(piece(root, "search"), "Move Search bar down").disabled).toBe(true);
    btn(piece(root, "search"), "Move Search bar up").click();
    expect(sent).toEqual([{ t: "drop", piece: { ...branding, id: "search" }, target: { kind: "insert", slot: branding, index: 1 } }]);
    expect(ids(root)).toEqual(["boardname", "search", "tagline"]);
  });

  it("the arrow keys move the focused piece and keep the focus on it", () => {
    const { root, host, sent } = rig();
    arrangementCard(root, branding, host, lib);
    key(piece(root, "boardname"), "ArrowDown");
    expect(sent).toEqual([{ t: "drop", piece: { ...branding, id: "boardname" }, target: { kind: "insert", slot: branding, index: 1 } }]);
    expect(ids(root)).toEqual(["tagline", "boardname", "search"]);
    expect(document.activeElement).toBe(piece(root, "boardname"));
  });

  it("Take out sends remove, and Back to the layout's own pieces sends reset", () => {
    const { root, host, sent } = rig();
    arrangementCard(root, branding, host, lib);
    btn(piece(root, "tagline"), "Take out Tagline").click();
    expect(sent.at(-1)).toEqual({ t: "remove", piece: { ...branding, id: "tagline" } });
    expect(ids(root)).toEqual(["boardname", "search"]);
    btn(root, "Back to the layout's own pieces").click();
    expect(sent.at(-1)).toEqual({ t: "reset", slot: branding });
    expect(ids(root)).toEqual(["boardname", "tagline", "search"]);
  });

  it("Place freely sends freeUp, and off again sends lineUp", () => {
    const { root, host, sent } = rig();
    arrangementCard(root, branding, host, lib);
    const box = () => root.querySelector<HTMLInputElement>(".tune-slot-free input")!;
    box().checked = true;
    box().dispatchEvent(new Event("change"));
    expect(sent.at(-1)).toEqual({ t: "freeUp", slot: branding });
    expect(box().checked).toBe(true);
    expect(root.querySelector(".tune-slot")!.classList.contains("tune-grid")).toBe(true);
    box().checked = false;
    box().dispatchEvent(new Event("change"));
    expect(sent.at(-1)).toEqual({ t: "lineUp", slot: branding });
  });

  it("a refused edit shows its reason beside the control and changes nothing", () => {
    const { root, spec } = rig();
    const before = JSON.stringify(spec());
    const host: CardHost = { spec, dispatch: () => ({ ok: false, reason: "Not here" }) };
    arrangementCard(root, branding, host, lib);
    btn(piece(root, "tagline"), "Take out Tagline").click();
    expect(piece(root, "tagline").querySelector(".tune-slot-error")?.textContent).toBe("Not here");
    expect(JSON.stringify(spec())).toBe(before);
  });
});

describe("arrangement card, placed freely", () => {
  const free = () => {
    const r = applyEdit(foundation(), { t: "freeUp", slot: branding }, lib);
    if (!r.ok) throw new Error(r.reason);
    return r.spec;
  };

  it("steppers send drop and resize for the chosen piece", () => {
    const { root, host, sent, spec } = rig(free());
    arrangementCard(root, { ...branding, id: "search" }, host, lib);
    const li = () => piece(root, "search");
    btn(li(), "Width down").click();
    expect(sent.at(-1)).toEqual({ t: "resize", piece: { ...branding, id: "search" }, w: 7, h: 1 });
    const s = storedSlots(spec(), "header").branding!.pieces.find((p) => p.id === "search")!.cell!;
    expect(s).toMatchObject({ c: 3, w: 7 });
    btn(li(), "Column up").click();
    expect(sent.at(-1)).toEqual({ t: "drop", piece: { ...branding, id: "search" }, target: { kind: "cell", slot: branding, cell: { ...s, c: s.c + 1 } } });
    btn(li(), "Row up").click();
    expect((sent.at(-1) as Extract<Edit, { t: "drop" }>).target).toMatchObject({ kind: "cell", cell: { r: 4 } });
  });

  it("the line-up picks send align", () => {
    const { root, host, sent } = rig(free());
    arrangementCard(root, { ...branding, id: "search" }, host, lib);
    const sel = piece(root, "search").querySelector<HTMLSelectElement>('select[aria-label="Line up across"]')!;
    sel.value = "center";
    sel.dispatchEvent(new Event("change"));
    expect(sent.at(-1)).toEqual({ t: "align", piece: { ...branding, id: "search" }, x: "center" });
  });

  it("arrow keys move a piece by one cell", () => {
    const { root, host, sent } = rig(free());
    arrangementCard(root, { ...branding, id: "tagline" }, host, lib);
    key(piece(root, "tagline"), "ArrowDown");
    expect((sent.at(-1) as Extract<Edit, { t: "drop" }>).target).toMatchObject({ kind: "cell", cell: { r: 3 } });
  });

  it("a hidden piece lists under Hidden, and Enter shows it again", () => {
    const { root, host, sent } = rig(free());
    arrangementCard(root, branding, host, lib);
    btn(piece(root, "tagline"), "Hide Tagline").click();
    expect(sent.at(-1)).toEqual({ t: "hide", piece: { ...branding, id: "tagline" } });
    const hidden = root.querySelector<HTMLElement>(".tune-slot-held li")!;
    expect(hidden.dataset.piece).toBe("tagline");
    key(hidden, "Enter");
    expect(sent.at(-1)).toEqual({ t: "show", piece: { ...branding, id: "tagline" } });
    expect(root.querySelector(".tune-slot-held")).toBeNull();
  });

  it("the chosen piece's layer row sends layer edits", () => {
    const { root, host, sent } = rig(free());
    arrangementCard(root, { ...branding, id: "search" }, host, lib);
    piece(root, "search").querySelector<HTMLButtonElement>('button[aria-label^="Bring forward"]')!.click();
    expect(sent.at(-1)).toEqual({ t: "layer", piece: { ...branding, id: "search" }, to: "forward" });
    expect(piece(root, "search").textContent).toContain("Layer 1");
  });
});

describe("arrangement card, words over a picture", () => {
  const plate = { section: "header" as const, slot: "plate" };
  const arch = () => {
    const s = foundation();
    const start = { ...s, parts: { ...s.parts, header: { part: "header.arch", modifiers: { frame: "arch" } } } } as EditableSpec;
    const img = lib.parts["header.arch"]!.slots.plate!.layout!.cells.image!;
    const r = applyEdit(start, { t: "drop", piece: { ...plate, id: "tagline" }, target: { kind: "cell", slot: plate, cell: { ...img, w: Math.min(img.w, 4) } } }, lib);
    if (!r.ok) throw new Error(r.reason);
    return r.spec;
  };

  it("advises on the words, and Add a shade sends the words' address", () => {
    const { root, host } = rig(arch());
    const shaded: string[] = [];
    arrangementCard(root, { ...plate, id: "tagline" }, host, lib, { shade: (a) => shaded.push(a), shaded: (a) => shaded.includes(a) });
    const advice = piece(root, "tagline").querySelector(".tune-slot-advice")!;
    expect(advice.textContent).toMatch(/hard to read/);
    btn(advice as HTMLElement, "Add a shade behind the words").click();
    expect(shaded).toEqual([`${lib.parts["header.arch"]!.slots.plate!.blocks.tagline}@0`]);
    expect(btn(piece(root, "tagline"), "Add a shade behind the words").disabled).toBe(true);
  });

  it("gives no advice on the picture itself or on words over words", () => {
    const { root, host } = rig(arch());
    arrangementCard(root, { ...plate, id: "image" }, host, lib, { shade: () => {} });
    expect(root.querySelector(".tune-slot-advice")).toBeNull();
    root.replaceChildren();
    arrangementCard(root, { ...plate, id: "boardname" }, host, lib, { shade: () => {} });
    expect(root.querySelector(".tune-slot-advice")).toBeNull();
  });
});
