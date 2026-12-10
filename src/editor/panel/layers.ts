// The Layers list (F5c): every box of one component as a tree, in reading order. Under each
// box, its pieces, then the ones taken off the page. A row selects its piece in the preview,
// and the preview's selection marks its row. Rows offer Hide or Show, Bring forward and Send
// back for pieces placed freely, and Delete for copies and the buyer's own pieces.
//
// Library elements hidden where they sit (an `el:` box, src/render/boxes.ts) list under
// "Hidden parts" with Show.
//
// Each piece also has its phone rules (F9): Hide on phones or Show on phones, and Phone ↑ and
// Phone ↓, which move it in the box's phone stack. With phone set (the panel on a phone) the
// list leaves out layers, and adds Copy, so every edit it offers is safe without dragging.
//
// Every control sends one Edit (src/editor/edits.ts). The list always draws from host.spec()
// and draws again after each change. Plain DOM, so src/test/layers.test.ts runs it in jsdom.

import { componentSlots, factsOf, hiddenPieces, isElId, isOwn, readingOrder, shownPieces, CUSTOM_ID, COPY_ID, type LibraryIndex, type Piece } from "../../spec/arrangement";
import { CUSTOM_KINDS, GRID_ROWS_MAX } from "../../spec/sections";
import { phoneOrder } from "../../spec/canvas";
import { pieceName, type DropTarget, type Edit, type EditResult, type EditableSpec, type PieceRef } from "../edits";

export interface LayersHost {
  spec(): EditableSpec;
  dispatch(edit: Edit): EditResult<EditableSpec>;
  // Select a piece in the preview (null: nothing).
  select(ref: PieceRef | null): void;
  // The piece selected now, as "section/slot/id".
  selected(): string | null;
  // The panel runs on a phone (F9): no layers, Copy added.
  phone?: boolean;
}

const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};

const words = (s: string) => s.replace(/^mwb?-/, "").replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase());

// A plain name for a library element: its class in words, or its tag.
export function elementName(lib: LibraryIndex, address: string): string {
  const f = factsOf(lib, address);
  return f?.cls ? words(f.cls.split(/\s+/)[0]!) : f?.tag ? `${f.tag} element` : "Element";
}

const nameOf = (lib: LibraryIndex, p: Piece) => (isElId(p.id) ? elementName(lib, p.id.slice(3)) : pieceName(p));

export interface LayersList {
  draw(): void;
}

export function layersList(root: HTMLElement, component: string, host: LayersHost, lib: LibraryIndex): LayersList {
  const box = h("div", { class: "tune-layers", role: "tree", "aria-label": "Layers" });
  root.append(box);
  const draw = () => {
    box.replaceChildren();
    const places = componentSlots(host.spec(), lib).get(component) ?? [];
    const now = host.selected();
    const send = (edit: Edit, near: HTMLElement) => {
      const r = host.dispatch(edit);
      if (!r.ok) {
        near.append(h("p", { class: "tune-note tune-slot-error", role: "alert" }, r.reason));
        return;
      }
      draw();
    };
    const templates = new Set<string>();
    for (const { section, slot, def, arrangement: a } of places) {
      templates.add(def.template);
      const group = h("li", { role: "treeitem", "aria-expanded": "true", class: "tune-layers-box" }, h("span", { class: "tune-layers-label" }, def.label));
      const list = h("ul", { role: "group" });
      group.append(list);
      // On a phone, a piece goes in by name: a flow takes it at the end, a grid in a new
      // full-width row at the bottom (F9). Pieces that need words come from the computer.
      if (host.phone) {
        const kinds = def.kinds.filter((k) => !(CUSTOM_KINDS as readonly string[]).includes(k));
        if (kinds.length) {
          const pickKind = h("select", { class: "tune-layers-add", "aria-label": `Add a piece to ${def.label}` }, h("option", { value: "" }, "Add a piece…"), ...kinds.map((k) => h("option", { value: k }, pieceName({ entry: k }))));
          pickKind.addEventListener("change", () => {
            const kind = pickKind.value;
            if (!kind) return;
            const shown = shownPieces(a);
            const target: DropTarget = a.grid
              ? { kind: "cell", slot: { section, slot }, cell: { c: 1, w: a.grid.cols, r: Math.min(GRID_ROWS_MAX, shown.reduce((m, p) => Math.max(m, p.cell ? p.cell.r + p.cell.h - 1 : 0), 0) + 1), h: 1 } }
              : { kind: "insert", slot: { section, slot }, index: shown.length };
            send({ t: "add", entry: kind, target }, group);
          });
          group.insertBefore(pickKind, list);
        }
      }
      const seen = shownPieces(a);
      if (a.grid) seen.sort((x, y) => readingOrder(x.cell!, y.cell!));
      for (const p of seen) {
        const ref: PieceRef = { section, slot, id: p.id };
        const key = `${section}/${slot}/${p.id}`;
        const row = h("li", { role: "treeitem", class: "tune-layers-row", "data-piece": key });
        if (now === key) row.setAttribute("aria-selected", "true");
        const pick = h("button", { type: "button", class: "tune-link" }, nameOf(lib, p));
        pick.addEventListener("click", () => host.select(ref));
        const hide = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Hide ${nameOf(lib, p)}` }, "Hide");
        hide.addEventListener("click", () => send(isElId(p.id) ? { t: "hideEl", el: p.id.slice(3) } : { t: "hide", piece: ref }, row));
        row.append(pick, hide);
        if (!isElId(p.id)) {
          const name = nameOf(lib, p);
          const off = !!p.phone?.hide;
          const ph = h("button", { type: "button", class: "pv-btn tune-small", "aria-pressed": String(off), "aria-label": `${off ? "Show" : "Hide"} ${name} on phones` }, off ? "Show on phones" : "Hide on phones");
          ph.addEventListener("click", () => send({ t: "phoneHide", piece: ref, hide: !off }, row));
          row.append(ph);
          if (!off) {
            const pu = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Move ${name} up on phones` }, "Phone ↑");
            pu.addEventListener("click", () => send({ t: "phoneOrder", piece: ref, dir: "up" }, row));
            const pd = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Move ${name} down on phones` }, "Phone ↓");
            pd.addEventListener("click", () => send({ t: "phoneOrder", piece: ref, dir: "down" }, row));
            row.append(pu, pd);
          }
          if (host.phone && (isOwn(p.entry) || COPY_ID.test(p.id))) {
            const copy = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Copy ${name}` }, "Copy");
            copy.addEventListener("click", () => send({ t: "copy", piece: ref }, row));
            row.append(copy);
          }
        }
        if (a.grid && !host.phone) {
          const up = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Bring ${nameOf(lib, p)} forward` }, "↑");
          up.addEventListener("click", () => send({ t: "layer", piece: ref, to: "forward" }, row));
          const down = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Send ${nameOf(lib, p)} back` }, "↓");
          down.addEventListener("click", () => send({ t: "layer", piece: ref, to: "backward" }, row));
          row.append(up, down);
        }
        if (CUSTOM_ID.test(p.id) || COPY_ID.test(p.id)) {
          const del = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Delete ${nameOf(lib, p)}` }, "Delete");
          del.addEventListener("click", () => send({ t: "remove", piece: ref }, row));
          row.append(del);
        }
        list.append(row);
      }
      for (const p of hiddenPieces(a)) {
        const ref: PieceRef = { section, slot, id: p.id };
        const row = h("li", { role: "treeitem", class: "tune-layers-row tune-layers-hidden", "data-piece": `${section}/${slot}/${p.id}` });
        const show = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Show ${nameOf(lib, p)}` }, "Show");
        show.addEventListener("click", () => send(isElId(p.id) ? { t: "showEl", el: p.id.slice(3) } : { t: "show", piece: ref }, row));
        row.append(h("span", {}, `${nameOf(lib, p)} (hidden)`), show);
        list.append(row);
      }
      box.append(group);
    }
    // Library elements hidden where they sit, in this component's templates.
    const hiddenEls: string[] = [];
    for (const [key, a] of Object.entries(host.spec().layout?.boxes ?? {})) {
      if (!key.startsWith("el:")) continue;
      for (const p of hiddenPieces(a)) {
        const f = factsOf(lib, p.id.slice(3));
        if (f && f.fits.some((t) => templates.has(t))) hiddenEls.push(p.id.slice(3));
      }
    }
    if (hiddenEls.length) {
      const group = h("li", { role: "treeitem", "aria-expanded": "true", class: "tune-layers-box" }, h("span", { class: "tune-layers-label" }, "Hidden parts"));
      const list = h("ul", { role: "group" });
      for (const el of hiddenEls) {
        const row = h("li", { role: "treeitem", class: "tune-layers-row tune-layers-hidden", "data-el": el });
        const show = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Show ${elementName(lib, el)}` }, "Show");
        show.addEventListener("click", () => send({ t: "showEl", el }, row));
        row.append(h("span", {}, `${elementName(lib, el)} (hidden)`), show);
        list.append(row);
      }
      group.append(list);
      box.append(group);
    }
  };
  draw();
  root.append(h("p", { class: "tune-note" }, "Phone ↑ and Phone ↓ change what phones show first. Screen readers keep the order the page has on a computer."));
  return { draw };
}

// A canvas zone's pieces on a phone (a card's zone, L4): in phone order, each with Hide on phones
// and Phone ↑ and Phone ↓, the same edits as a box's rows. Before the first edit the pieces are
// the library's starting frames, and the first edit makes the card's zones.
export function canvasPhoneList(root: HTMLElement, ref: { section: PieceRef["section"]; slot: string; part: string }, host: LayersHost, lib: LibraryIndex): void {
  const box = h("div", { class: "tune-layers", role: "tree", "aria-label": "Layers" });
  root.append(box);
  const draw = () => {
    box.replaceChildren();
    const key = `${ref.part}/${ref.slot}`;
    const canvas = host.spec().layout?.canvases?.[key] ?? lib.canvases?.[key];
    if (!canvas) return;
    const list = h("ul", { role: "group" });
    box.append(list);
    const byId = new Map(canvas.pieces.map((p) => [p.id, p]));
    const order = [...phoneOrder(canvas), ...canvas.pieces.filter((p) => !p.hidden && !phoneOrder(canvas).includes(p.id)).map((p) => p.id)];
    const now = host.selected();
    for (const id of order) {
      const p = byId.get(id)!;
      if (isElId(p.id)) continue;
      const pref: PieceRef = { section: ref.section, slot: ref.slot, id };
      const at = `${ref.section}/${ref.slot}/${id}`;
      const name = nameOf(lib, p as unknown as Piece);
      const row = h("li", { role: "treeitem", class: "tune-layers-row", "data-piece": at });
      if (now === at) row.setAttribute("aria-selected", "true");
      const send = (edit: Edit) => {
        const r = host.dispatch(edit);
        if (!r.ok) row.append(h("p", { class: "tune-note tune-slot-error", role: "alert" }, r.reason));
        else draw();
      };
      const pick = h("button", { type: "button", class: "tune-link" }, name);
      pick.addEventListener("click", () => host.select(pref));
      const off = !!p.phone?.hide;
      const ph = h("button", { type: "button", class: "pv-btn tune-small", "aria-pressed": String(off), "aria-label": `${off ? "Show" : "Hide"} ${name} on phones` }, off ? "Show on phones" : "Hide on phones");
      ph.addEventListener("click", () => send({ t: "phoneHide", piece: pref, hide: !off }));
      row.append(pick, ph);
      if (!off) {
        const pu = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Move ${name} up on phones` }, "Phone ↑");
        pu.addEventListener("click", () => send({ t: "phoneOrder", piece: pref, dir: "up" }));
        const pd = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Move ${name} down on phones` }, "Phone ↓");
        pd.addEventListener("click", () => send({ t: "phoneOrder", piece: pref, dir: "down" }));
        row.append(pu, pd);
      }
      list.append(row);
    }
  };
  draw();
}
