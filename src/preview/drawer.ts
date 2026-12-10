// The Add pieces drawer (editor rebuild M6). It lies over the top of the preview and lists, for
// each component on the sample page:
// 1. hidden pieces, to drag back onto the page,
// 2. the layout's own pieces: those the component doesn't show, then one more of those it does
//    (a copy, F4),
// 3. pieces from the other picked parts whose macros fit the component's template (F4), and
// 4. the buyer's own pieces (link, fact, words) where the component takes them. These open a
//    short form first, since they need the buyer's words.
// Dragging a chip sends armAdd to the frame, then every pointer position in frame pixels. The
// frame draws the target as for any drag and answers `add` (a new piece) or `drop` (a hidden
// one). Desktop and Tablet only.

import { BLOCK_KINDS, BORROW_BLOCKS, CUSTOM_KINDS, SHAPE_BLOCKS, STAMP_BLOCKS, STAMP_FAMILIES, STAMP_FAMILY_WORDS, type PieceSettings, type StampSettings, isSafeHref, isSafeLabel, isSafeText, TEXT_MAX, type LayoutSection, type SlotEntry } from "../spec/sections";
import { allPieces, componentSlots, hiddenPieces, isOwn, kindOf, pieceBlock, type LibraryIndex } from "../spec/arrangement";
import { pieceName, type PieceRef } from "../editor/edits";
import type { ThemeSpec } from "../spec/schema";
import type { PreviewPage } from "./pack";
import type { Stage } from "./stage";

// The components each sample page shows. Header and menu show on all of them.
const PAGE_SECTIONS: Record<PreviewPage, LayoutSection[]> = {
  index: ["header", "navigation", "index", "boardStats"],
  forum: ["header", "navigation", "topicList"],
  topic: ["header", "navigation", "postRow"],
  profile: ["header", "navigation", "profile"],
  members: ["header", "navigation", "memberList"],
};

const OWN_WORDS: Record<string, string> = { link: "Your own link", fact: "Your own fact", text: "Your own words" };

export interface DrawerHost {
  spec(): ThemeSpec;
  lib(): LibraryIndex;
  page(): PreviewPage;
  phone(): boolean;
  stage(): Stage;
  componentName(key: string, section: LayoutSection): string;
  // A chip picked up: the new piece the frame's `add` answer places (null for a hidden piece,
  // which the frame moves with `drop`).
  // block: the block it prints with, for a piece from another part (F4).
  // settings: an ornament stamp's own drawing (R12).
  arm(entry: SlotEntry | null, block?: string, settings?: PieceSettings): void;
}

const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};

export class Drawer {
  private note: HTMLElement | null = null;
  private noteTimer: ReturnType<typeof setTimeout> | undefined;
  open = false;
  private form: { key: string; kind: string } | null = null;
  private made = new Map<string, SlotEntry>(); // per component and kind, an own piece ready to drag
  private stampFamily = ""; // the ornament style new stamps take: "" is the skin's own (R12)

  constructor(
    private button: HTMLButtonElement,
    private box: HTMLElement,
    private host: DrawerHost,
  ) {
    button.addEventListener("click", () => this.toggle(!this.open));
  }

  toggle(on: boolean): void {
    this.open = on;
    this.draw();
  }

  draw(): void {
    const { button, box } = this;
    box.hidden = !this.open;
    button.setAttribute("aria-pressed", String(this.open));
    button.textContent = this.open ? "Close pieces" : "Add pieces";
    if (!this.open) return;
    box.replaceChildren();
    const close = h("button", { type: "button", class: "pv-btn tune-small pv-drawer-close", "aria-label": "Close the pieces drawer" }, "Close");
    close.addEventListener("click", () => {
      this.toggle(false);
      button.focus();
    });
    box.append(close);
    if (this.host.phone()) {
      box.append(h("p", { class: "small pv-drawer-note" }, "Switch to Desktop or Tablet to add pieces. Phones get the look settings."));
      return;
    }
    this.note = h("p", { class: "small pv-drawer-note", role: "status" }, "Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop.");
    box.append(this.note);
    const spec = this.host.spec();
    const lib = this.host.lib();
    const shown = new Set(PAGE_SECTIONS[this.host.page()]);
    const groups: HTMLElement[] = [];
    for (const [key, places] of componentSlots(spec, lib)) {
      const here = places.filter((p) => shown.has(p.section));
      if (!here.length) continue;
      const section = here[0]!.section;
      const group = h("div", { class: "pv-drawer-group" }, h("h3", {}, this.host.componentName(key, section)));
      // 1. Hidden pieces first.
      for (const p of here)
        for (const piece of hiddenPieces(p.arrangement)) {
          const chip = this.chip(`↩ ${pieceName(piece)}`, "pv-chip pv-chip-back");
          const ref: PieceRef = { section: p.section, slot: p.slot, id: piece.id };
          this.drag(chip, () => ({ entry: null, kind: kindOf(piece.entry), own: isOwn(piece.entry), piece: ref }));
          group.append(chip);
        }
      // 2. The layout's own pieces: those the component lacks, then one more of those it shows.
      const has = new Set(allPieces(places).filter((p) => isOwn(p.entry)).map((p) => kindOf(p.entry)));
      const takes = [...new Set(here.flatMap((p) => p.def.kinds))];
      const words = (kind: string) => (BLOCK_KINDS as Record<string, string>)[kind] ?? kind;
      const copyable = (kind: string) => here.some((p) => lib.scope?.[p.def.blocks[kind] ?? ""]?.copyable !== false);
      const own = takes.filter((k) => !(CUSTOM_KINDS as readonly string[]).includes(k));
      for (const kind of [...own.filter((k) => !has.has(k)), ...own.filter((k) => has.has(k) && copyable(k))]) {
        const chip = this.chip(has.has(kind) ? `${words(kind)} (another)` : words(kind), "pv-chip");
        chip.dataset.kind = kind;
        // The block a spot of this component uses for it: spots whose part has none borrow it.
        const block = here.map((p) => p.def.blocks[kind]).find((b) => b);
        this.drag(chip, () => ({ entry: kind, kind, own: true, ...(block ? { block } : {}) }));
        group.append(chip);
      }
      // 3. Pieces from the other picked parts that fit this component's template, with their block.
      const template = here[0]!.def.template;
      const foreign = new Map<string, string>();
      for (const [, others] of componentSlots(spec, lib))
        for (const o of others)
          for (const p of o.arrangement.pieces) {
            const kind = kindOf(p.entry);
            const block = BORROW_BLOCKS[kind] ?? pieceBlock(o.def, p);
            const sc = block ? lib.scope?.[block] : undefined;
            if (!block || !sc || !isOwn(p.entry) || takes.includes(kind) || foreign.has(kind) || !sc.copyable || !(sc.fits as string[]).includes(template)) continue;
            foreign.set(kind, block);
          }
      for (const [kind, block] of foreign) {
        const chip = this.chip(words(kind), "pv-chip");
        chip.dataset.kind = kind;
        chip.dataset.block = block;
        this.drag(chip, () => ({ entry: kind, kind, own: true, block }));
        group.append(chip);
      }
      // 3b. Plain shapes, colored in Style, wherever their block fits (Tracey, 2026-12-09).
      for (const [kind, block] of Object.entries(SHAPE_BLOCKS)) {
        const sc = lib.scope?.[block];
        if (!sc || takes.includes(kind) || !(sc.fits as string[]).includes(template)) continue;
        const chip = this.chip(words(kind), "pv-chip pv-chip-shape");
        chip.dataset.kind = kind;
        chip.dataset.block = block;
        this.drag(chip, () => ({ entry: kind, kind, own: true, block }));
        group.append(chip);
      }
      // 3c. Ornament stamps (R12): each part of an ornament, in the skin's own style or another.
      const stamps = Object.entries(STAMP_BLOCKS).filter(([kind, block]) => !takes.includes(kind) && (lib.scope?.[block]?.fits as string[] | undefined)?.includes(template));
      if (stamps.length) {
        const pick = h("select", { class: "pv-stamp-family", "aria-label": "Ornament style for new stamps" });
        for (const [v, words] of [["", "Ornaments: the skin's own"], ...STAMP_FAMILIES.map((f) => [f, `Ornaments: ${STAMP_FAMILY_WORDS[f]}`])] as const) {
          const o = h("option", { value: v }, words);
          if (v === this.stampFamily) o.selected = true;
          pick.append(o);
        }
        pick.addEventListener("change", () => (this.stampFamily = pick.value));
        group.append(pick);
        for (const [kind, block] of stamps) {
          const chip = this.chip(words(kind), "pv-chip pv-chip-shape pv-chip-stamp");
          chip.dataset.kind = kind;
          chip.dataset.block = block;
          this.drag(chip, () => ({ entry: kind, kind, own: true, block, ...(this.stampFamily ? { settings: { stamp: { family: this.stampFamily as StampSettings["family"] } } } : {}) }));
          group.append(chip);
        }
      }
      // 4. The buyer's own pieces.
      for (const kind of CUSTOM_KINDS) {
        if (!takes.includes(kind)) continue;
        const ready = this.made.get(`${key}:${kind}`);
        if (ready) {
          const chip = this.chip(`${pieceName({ entry: ready })}`, "pv-chip pv-chip-own");
          this.drag(chip, () => ({ entry: ready, kind, own: false }));
          group.append(chip);
        }
        const open = h("button", { type: "button", class: "pv-chip pv-chip-own", "aria-expanded": String(this.form?.key === key && this.form.kind === kind) }, `${OWN_WORDS[kind]}…`);
        open.addEventListener("click", () => {
          this.form = this.form?.key === key && this.form.kind === kind ? null : { key, kind };
          this.draw();
        });
        group.append(open);
        if (this.form?.key === key && this.form.kind === kind) group.append(this.ownForm(key, kind));
      }
      if (group.children.length > 1) groups.push(group);
    }
    if (!groups.length) box.append(h("p", { class: "small" }, "Every piece on this page is in place."));
    box.append(...groups);
  }

  // The note at the top tells how to add the chip just tapped, and stands out for a moment.
  private tapped(chip: HTMLElement): void {
    const note = this.note;
    if (!note) return;
    note.textContent = `To add "${chip.textContent ?? ""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`;
    note.classList.add("pv-drawer-held");
    note.scrollIntoView({ block: "nearest" });
    clearTimeout(this.noteTimer);
    this.noteTimer = setTimeout(() => note.classList.remove("pv-drawer-held"), 2500);
  }

  private chip(text: string, cls: string): HTMLButtonElement {
    return h("button", { type: "button", class: cls }, text);
  }

  // The words a buyer's own piece needs, checked as the edit checks them.
  private ownForm(key: string, kind: string): HTMLElement {
    const form = h("form", { class: "pv-drawer-form" });
    const msg = h("p", { class: "tune-note tune-slot-error", role: "alert" });
    const field = (label: string, attrs: Record<string, string>) => {
      const input = h("input", attrs);
      form.append(h("label", { class: "tune-row" }, label, input));
      return input;
    };
    let read: () => SlotEntry | string;
    if (kind === "link") {
      const label = field("Words", { type: "text", maxlength: "40", name: "label", required: "" });
      const href = field("Address", { type: "text", name: "href", placeholder: "https://… or index.php?…", required: "" });
      read = () => (!isSafeLabel(label.value.trim()) ? "Type 1 to 40 characters, with no < or >." : !isSafeHref(href.value.trim()) ? "Start the address with https://, /, index.php or ?, with no spaces or quotes." : { kind: "link", label: label.value.trim(), href: href.value.trim() });
    } else if (kind === "fact") {
      const label = field("Words beside it", { type: "text", maxlength: "40", name: "label", required: "" });
      const num = field("Custom field number", { type: "number", min: "1", step: "1", name: "field", required: "" });
      read = () => (!isSafeLabel(label.value.trim()) ? "Type 1 to 40 characters, with no < or >." : !(Number.isInteger(Number(num.value)) && Number(num.value) > 0) ? "Type the field's number from your Admin CP." : { kind: "fact", label: label.value.trim(), field: Number(num.value) });
    } else {
      const text = h("textarea", { name: "text", maxlength: String(TEXT_MAX), rows: "3", required: "" });
      form.append(h("label", { class: "tune-row" }, "Your words", text));
      read = () => (!isSafeText(text.value.trim()) ? `Type up to ${TEXT_MAX} characters, with no < or >.` : { kind: "text", text: text.value.trim() });
    }
    form.append(h("button", { type: "submit", class: "pv-btn" }, "Make the piece"), msg);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const r = read();
      if (typeof r === "string") return void (msg.textContent = r);
      this.made.set(`${key}:${kind}`, r);
      this.form = null;
      this.draw();
    });
    return form;
  }

  // A chip drags once the pointer moves 4 px. Positions go to the frame in its own pixels.
  private drag(chip: HTMLElement, what: () => { entry: SlotEntry | null; kind: string; own: boolean; block?: string; piece?: PieceRef; settings?: PieceSettings }): void {
    chip.style.touchAction = "none";
    chip.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const id = e.pointerId;
      const sx = e.clientX;
      const sy = e.clientY;
      let ghost: HTMLElement | null = null;
      try {
        chip.setPointerCapture(id);
      } catch {
        /* nothing to capture */
      }
      const stage = this.host.stage();
      const fit = stage.shownFrame().parentElement!;
      const at = (x: number, y: number) => {
        const b = fit.getBoundingClientRect();
        if (x < b.left || x > b.right || y < b.top || y > b.bottom) return { x: -1e5, y: -1e5 }; // off the preview: no target
        return stage.toFrame(x, y);
      };
      const move = (ev: PointerEvent) => {
        if (ev.pointerId !== id) return;
        if (!ghost) {
          if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 4) return;
          const w = what();
          this.host.arm(w.entry, w.block, w.settings);
          stage.post({ t: "armAdd", kind: w.kind, own: w.own, ...(w.block ? { block: w.block } : {}), ...(w.piece ? { piece: w.piece } : {}) });
          ghost = h("div", { class: "pv-ghost" }, chip.textContent ?? "");
          document.body.append(ghost);
          // The drawer steps out of the way while the piece is carried (Tracey, 2026-12-10: it
          // covered the spot she wanted). It folds to nothing but stays in the page, so the chip
          // keeps the pointer.
          this.box.classList.add("pv-drawer-away");
        }
        ghost.style.left = `${ev.clientX}px`;
        ghost.style.top = `${ev.clientY}px`;
        stage.post({ t: "pointer", phase: "move", ...at(ev.clientX, ev.clientY) });
      };
      const end = (ev: PointerEvent | null) => {
        chip.removeEventListener("pointermove", move);
        chip.removeEventListener("pointerup", up);
        chip.removeEventListener("pointercancel", cancel);
        removeEventListener("keydown", esc, true);
        removeEventListener("blur", blurred);
        if (!ghost) {
          // A tap places nothing: say how to add it (Tracey, 2026-12-09: a tap on a chip seemed broken).
          if (ev) this.tapped(chip);
          return;
        }
        ghost.remove();
        if (ev) {
          stage.post({ t: "pointer", phase: "up", ...at(ev.clientX, ev.clientY) });
          // Placed or let go: the drawer stays closed. Add pieces opens it again.
          this.box.classList.remove("pv-drawer-away");
          this.toggle(false);
        } else {
          this.host.arm(null);
          stage.post({ t: "pointer", phase: "cancel", x: 0, y: 0 });
          this.box.classList.remove("pv-drawer-away"); // Escape: the drawer comes back
        }
      };
      const up = (ev: PointerEvent) => ev.pointerId === id && end(ev);
      const cancel = (ev: PointerEvent) => ev.pointerId === id && end(null);
      const esc = (ev: KeyboardEvent) => {
        if (ev.key === "Escape" && ghost) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          end(null);
        }
      };
      const blurred = () => end(null);
      chip.addEventListener("pointermove", move);
      chip.addEventListener("pointerup", up);
      chip.addEventListener("pointercancel", cancel);
      addEventListener("keydown", esc, true);
      addEventListener("blur", blurred);
    });
  }
}
