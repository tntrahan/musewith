// The Layers list (F5c): every box of one component as a tree, in reading order. Under each
// box, its pieces, then the ones taken off the page. A row selects its piece in the preview,
// and the preview's selection marks its row. Rows offer Hide or Show, Bring forward and Send
// back for pieces placed freely, and Delete for copies and the buyer's own pieces.
//
// Library elements hidden where they sit (an `el:` box, src/render/boxes.ts) list under
// "Hidden parts" with Show.
//
// Every control sends one Edit (src/editor/edits.ts). The list always draws from host.spec()
// and draws again after each change. Plain DOM, so src/test/layers.test.ts runs it in jsdom.

import { componentSlots, factsOf, hiddenPieces, isElId, readingOrder, shownPieces, CUSTOM_ID, COPY_ID, type LibraryIndex, type Piece } from "../../spec/arrangement";
import { pieceName, type Edit, type EditResult, type EditableSpec, type PieceRef } from "../edits";

export interface LayersHost {
  spec(): EditableSpec;
  dispatch(edit: Edit): EditResult<EditableSpec>;
  // Select a piece in the preview (null: nothing).
  select(ref: PieceRef | null): void;
  // The piece selected now, as "section/slot/id".
  selected(): string | null;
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
        if (a.grid) {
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
  return { draw };
}
