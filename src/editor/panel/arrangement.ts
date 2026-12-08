// The arrangement card (editor rebuild M6): the spot a picked piece sits in, in the settings
// panel's Layout tab. It shows the spot's pieces in reading order (the order phones stack in),
// Hide and Take out, the "Place freely" switch (off: Line up), Finer grid, and for a piece placed
// freely: steppers for its column, width, row and height, its two line-up picks, and Bring
// forward and Send back. Then the hidden pieces with Show, and Back to the layout's own pieces.
//
// Every control sends one Edit (src/editor/edits.ts) and nothing else changes the spec. The
// card always draws from host.spec(), never a copy of its own, and draws again after each
// change. A refused edit shows its reason beside the control that sent it.
//
// Keyboard: each piece in the list takes focus. In a spot that keeps its order, Up and Down
// move it. Placed freely, the arrow keys move it by one cell. Enter on a hidden piece shows it.
//
// Plain DOM (no Web Awesome), so src/test/arrangement.test.ts runs it in jsdom.

import { CELL_ALIGNS, GRID_COLS_MAX, type CellAlign, type GridCell, type LayoutSection, type PieceSettings } from "../../spec/sections";
import { arrangementOf, hiddenPieces, kindOf, shownPieces, slotKey, type LibraryIndex } from "../../spec/arrangement";
import { overlaps } from "../../render/grid";
import { pieceName, type Edit, type EditableSpec, type EditResult, type PieceRef, type SlotRef } from "../edits";

export interface CardHost {
  spec(): EditableSpec;
  dispatch(edit: Edit): EditResult<EditableSpec>;
}

export interface CardOptions {
  label?: string; // the spot's name ("Left column")
  facts?: Record<string, { role: string; label: string }[]>; // per kind, the facts it offers settings for
  // Words over a picture (plan 5.7): a one-tap shade behind a piece's words, by its element
  // address, and whether it has one already.
  shade?: (address: string) => void;
  shaded?: (address: string) => boolean;
}

// Kinds that show a picture. Words laid over one get the readability advice.
const PICTURE = /image|portrait|avatar|picture|photo/;

const ALIGN_WORDS: Record<CellAlign, string> = { start: "Start", center: "Middle", end: "End" };

// The piece to focus once the card draws again (a key moved it, so the old list is gone).
let focusNext: string | null = null;

const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};

function button(text: string, label: string, disabled = false): HTMLButtonElement {
  const b = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": label }, text);
  b.disabled = disabled;
  return b;
}


export function arrangementCard(root: HTMLElement, ref: PieceRef | SlotRef, host: CardHost, lib: LibraryIndex, opts: CardOptions = {}): void {
  const card = h("div", { class: "tune-slot" });
  root.append(card);
  let chosen = "id" in ref ? ref.id : null;
  const draw = () => {
    card.replaceChildren();
    const pick = host.spec().parts[ref.section];
    const def = pick && lib.parts[pick.part]?.slots[ref.slot];
    if (!pick || !def) return;
    const slot: SlotRef = { section: ref.section as LayoutSection, slot: ref.slot };
    const a = arrangementOf(host.spec(), ref.section as LayoutSection, def, ref.slot);
    const key = `${slot.section}/${slot.slot}`;
    const label = opts.label ?? def.label;
    card.classList.toggle("tune-grid", !!a.grid);

    // Sends one edit. A refusal shows beside `near`. A change draws the card again.
    const send = (edit: Edit, near: HTMLElement, focus?: string) => {
      const r = host.dispatch(edit);
      if (!r.ok) {
        let msg = near.querySelector<HTMLElement>(":scope > .tune-slot-error");
        if (!msg) near.append((msg = h("p", { class: "tune-note tune-slot-error", role: "alert" })));
        msg.textContent = r.reason;
        return;
      }
      if (focus) focusNext = `${key}/${focus}`;
      if (card.isConnected) draw();
    };

    card.append(h("p", { class: "tune-slot-title" }, `${label}: ${a.grid ? "pieces placed freely" : "pieces in order"}`));

    // Place freely: the spot becomes a grid of cells. Off: Line up, pieces in a line.
    const freeRow = h("div", { class: "tune-row tune-slot-free" });
    const free = h("input", { type: "checkbox", id: `free-${key.replace("/", "-")}` });
    free.checked = !!a.grid;
    free.addEventListener("change", () => send(free.checked ? { t: "freeUp", slot } : { t: "lineUp", slot }, freeRow));
    freeRow.append(free, h("label", { for: free.id }, "Place freely"));
    if (a.grid && a.grid.cols * 2 <= GRID_COLS_MAX) {
      const finer = button("Finer grid", `Finer grid: ${a.grid.cols * 2} columns`);
      finer.addEventListener("click", () => send({ t: "finer", slot }, freeRow));
      freeRow.append(finer);
    }
    card.append(freeRow);
    if (!a.grid && !a.lined) card.append(h("p", { class: "tune-note" }, "Drop a piece anywhere in this spot to place it freely."));

    const ol = h("ol", { class: "tune-slot-list" });
    const pieces = shownPieces(a);
    const held = hiddenPieces(a);
    if (!chosen || !pieces.some((p) => p.id === chosen)) chosen = pieces[0]?.id ?? null;
    pieces.forEach((piece, i) => {
      const me: PieceRef = { ...slot, id: piece.id };
      const name = pieceName(piece);
      const li = h("li", { tabindex: "0", "data-piece": piece.id, "aria-label": name });
      if ("id" in ref && piece.id === ref.id) li.classList.add("tune-slot-focus");
      li.append(h("span", { class: "tune-slot-name" }, name));
      const tools = h("div", { class: "tune-piece-tools" });
      if (!a.grid) {
        const up = button("↑", `Move ${name} up`, i === 0);
        const down = button("↓", `Move ${name} down`, i === pieces.length - 1);
        up.addEventListener("click", () => send({ t: "drop", piece: me, target: { kind: "insert", slot, index: i - 1 } }, li));
        down.addEventListener("click", () => send({ t: "drop", piece: me, target: { kind: "insert", slot, index: i + 1 } }, li));
        tools.append(up, down);
      } else if (piece.id !== chosen) {
        const place = button("Place", `Place ${name}`);
        place.addEventListener("click", () => {
          chosen = piece.id;
          focusNext = `${key}/${piece.id}`;
          draw();
        });
        tools.append(place);
      }
      const hide = button("Hide", `Hide ${name}`);
      hide.addEventListener("click", () => send({ t: "hide", piece: me }, li));
      const out = button("Take out", `Take out ${name}`);
      out.addEventListener("click", () => send({ t: "remove", piece: me }, li));
      tools.append(hide, out);
      li.append(tools);

      li.addEventListener("keydown", (e) => {
        if (e.target !== li) return;
        const c = piece.cell;
        let edit: Edit | null = null;
        if (!a.grid) {
          if (e.key === "ArrowUp" && i > 0) edit = { t: "drop", piece: me, target: { kind: "insert", slot, index: i - 1 } };
          if (e.key === "ArrowDown" && i < pieces.length - 1) edit = { t: "drop", piece: me, target: { kind: "insert", slot, index: i + 1 } };
        } else if (c) {
          const step: Record<string, Partial<GridCell>> = { ArrowLeft: { c: c.c - 1 }, ArrowRight: { c: c.c + 1 }, ArrowUp: { r: c.r - 1 }, ArrowDown: { r: c.r + 1 } };
          const to = step[e.key];
          if (to) edit = { t: "drop", piece: me, target: { kind: "cell", slot, cell: { ...c, ...to } } };
        }
        if (!edit) return;
        e.preventDefault();
        send(edit, li, piece.id);
      });

      // Placed freely: where the chosen piece sits, in cells, and how it lines up in them.
      if (a.grid && piece.cell && piece.id === chosen) {
        li.append(cellControls(me, piece.cell, a.grid.cols, send));
        // Where pieces overlap, the one with the higher layer draws on top.
        const stack = h("div", { class: "tune-row tune-slot-layer" }, h("span", {}, `Layer ${piece.layer ?? 0}`));
        for (const [to, text] of [
          ["forward", "Bring forward"],
          ["backward", "Send back"],
        ] as const) {
          const b = button(text, `${text}: ${name}`);
          b.addEventListener("click", () => send({ t: "layer", piece: me, to }, stack, me.id));
          stack.append(b);
        }
        li.append(stack);
        // Words over a picture: check it reads well, or add a shade behind the words.
        const kind = kindOf(piece.entry);
        const over = pieces.filter((o) => o !== piece && o.cell && overlaps(o.cell, piece.cell!)).map((o) => kindOf(o.entry));
        const words = PICTURE.test(kind) ? null : over.some((k) => PICTURE.test(k)) ? piece : null;
        if (words) {
          const advice = h("div", { class: "tune-slot-advice", role: "note" }, h("p", { class: "tune-note" }, "Words over a picture can be hard to read. Check them in light and dark."));
          const address = def.blocks[kind] ? `${def.blocks[kind]}@0` : null;
          if (address && opts.shade) {
            const done = opts.shaded?.(address) ?? false;
            const b = button(done ? "Shade added" : "Add a shade behind the words", "Add a shade behind the words", done);
            b.addEventListener("click", () => {
              opts.shade!(address);
              focusNext = `${key}/${piece.id}`;
              draw();
            });
            advice.append(b);
          }
          li.append(advice);
        }
      }
      const facts = typeof piece.entry === "string" ? opts.facts?.[kindOf(piece.entry)] : undefined;
      if (facts) li.append(factSettings(me, piece.settings ?? {}, facts, send));
      ol.append(li);
    });
    card.append(ol);
    if (!pieces.length) card.append(h("p", { class: "tune-note" }, "This spot is empty. Drag a piece here from Add pieces."));

    // Hidden pieces print nothing. Show puts one back where it was.
    if (held.length) {
      const wait = h("div", { class: "tune-slot-held" }, h("p", { class: "tune-slot-title" }, "Hidden"));
      const list = h("ul", { class: "tune-slot-list" });
      for (const piece of held) {
        const me: PieceRef = { ...slot, id: piece.id };
        const name = pieceName(piece);
        const li = h("li", { tabindex: "0", "data-piece": piece.id, "aria-label": `${name}, hidden. Press Enter to show it.` });
        const show = () => send({ t: "show", piece: me }, li, piece.id);
        const b = button("Show", `Show ${name}`);
        b.addEventListener("click", show);
        li.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && e.target === li) {
            e.preventDefault();
            show();
          }
        });
        li.append(h("span", { class: "tune-slot-name" }, name), h("div", { class: "tune-piece-tools" }, b));
        list.append(li);
      }
      wait.append(list);
      card.append(wait);
    }

    if (host.spec().layout?.boxes[slotKey(pick.part, ref.slot)]) {
      const reset = h("button", { type: "button", class: "tune-slot-reset" }, "Back to the layout's own pieces");
      const box = h("div", {}, reset);
      reset.addEventListener("click", () => send({ t: "reset", slot }, box));
      card.append(box);
    }

    if (focusNext?.startsWith(`${key}/`)) {
      const id = focusNext.slice(key.length + 1);
      focusNext = null;
      [...card.querySelectorAll<HTMLElement>("li[data-piece]")].find((li) => li.dataset.piece === id)?.focus();
    }
  };
  draw();
}

// Column, width, row and height steppers and the two line-up picks for one grid piece.
function cellControls(me: PieceRef, c: GridCell, cols: number, send: (edit: Edit, near: HTMLElement, focus?: string) => void): HTMLElement {
  const box = h("div", { class: "tune-cell" });
  const slot: SlotRef = { section: me.section, slot: me.slot };
  const move = (to: Partial<GridCell>): Edit => ({ t: "drop", piece: me, target: { kind: "cell", slot, cell: { ...c, ...to } } });
  const steps: [string, number, number, number, (v: number) => Edit][] = [
    ["Column", c.c, 1, cols - c.w + 1, (v) => move({ c: v })],
    ["Width", c.w, 1, cols - c.c + 1, (v) => ({ t: "resize", piece: me, w: v, h: c.h })],
    ["Row", c.r, 1, Infinity, (v) => move({ r: v })],
    ["Height", c.h, 1, Infinity, (v) => ({ t: "resize", piece: me, w: c.w, h: v })],
  ];
  for (const [label, now, lo, hi, edit] of steps) {
    const row = h("div", { class: "tune-row tune-stepper" }, h("span", {}, label));
    const less = button("−", `${label} down`, now <= lo);
    const more = button("+", `${label} up`, now >= hi);
    less.addEventListener("click", () => send(edit(now - 1), row, me.id));
    more.addEventListener("click", () => send(edit(now + 1), row, me.id));
    row.append(less, h("output", { "aria-label": label }, String(now)), more);
    box.append(row);
  }
  for (const [axis, label] of [
    ["x", "Line up across"],
    ["y", "Line up top to bottom"],
  ] as const) {
    const row = h("div", { class: "tune-row" });
    const sel = h("select", { "aria-label": label });
    sel.append(h("option", { value: "" }, "Fill its cells"), ...CELL_ALIGNS.map((v) => h("option", { value: v }, ALIGN_WORDS[v])));
    sel.value = c[axis] ?? "";
    sel.addEventListener("change", () => send({ t: "align", piece: me, [axis]: (sel.value || undefined) as CellAlign | undefined }, row, me.id));
    row.append(h("label", {}, label), sel);
    box.append(row);
  }
  return box;
}

// Which facts a piece shows and the words beside each (Tracey, 2026-12-05). One settings Edit
// per change.
function factSettings(me: PieceRef, now: PieceSettings, facts: { role: string; label: string }[], send: (edit: Edit, near: HTMLElement, focus?: string) => void): HTMLElement {
  const box = h("details", { class: "tune-slot-piece" }, h("summary", {}, "Which facts show, and their words"));
  const edit = (fn: (set: PieceSettings) => void) => {
    const set: PieceSettings = structuredClone(now);
    fn(set);
    if (set.hide && !set.hide.length) delete set.hide;
    if (set.labels && !Object.keys(set.labels).length) delete set.labels;
    send({ t: "settings", piece: me, settings: set.hide || set.labels ? set : null }, box);
  };
  for (const f of facts) {
    const line = h("div", { class: "tune-slot-fact" });
    const show = h("input", { type: "checkbox", "aria-label": `Show ${f.label}` });
    show.checked = !now.hide?.includes(f.role);
    show.addEventListener("change", () => {
      const hidden = new Set(now.hide ?? []);
      if (show.checked) hidden.delete(f.role);
      else hidden.add(f.role);
      if (facts.every((x) => hidden.has(x.role))) {
        show.checked = true;
        let msg = box.querySelector<HTMLElement>(":scope > .tune-slot-error");
        if (!msg) box.append((msg = h("p", { class: "tune-note tune-slot-error", role: "alert" })));
        msg.textContent = "Keep at least one fact. To show none, take the piece out.";
        return;
      }
      edit((set) => (set.hide = facts.map((x) => x.role).filter((r) => hidden.has(r))));
    });
    const words = h("input", { type: "text", maxlength: "40", placeholder: f.label, "aria-label": `Words for ${f.label}` });
    words.value = now.labels?.[f.role] ?? "";
    words.addEventListener("change", () => {
      const v = words.value.trim();
      edit((set) => {
        const labels = { ...(set.labels ?? {}) };
        if (v && v !== f.label) labels[f.role] = v;
        else delete labels[f.role];
        set.labels = labels;
      });
    });
    line.append(show, words);
    box.append(line);
  }
  box.append(h("p", { class: "tune-note" }, "Leave the words blank to keep the layout's own."));
  return box;
}
