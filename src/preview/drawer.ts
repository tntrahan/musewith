// The Add pieces drawer (editor rebuild M6). It lies over the top of the preview and lists, for
// each component on the sample page:
// 1. pieces waiting to be placed (a grid's covered or taken-out pieces),
// 2. the layout's own pieces the component doesn't show, and
// 3. the buyer's own pieces (link, fact, words) where the component takes them. These open a
//    short form first, since they need the buyer's words.
// Dragging a chip sends armAdd to the frame, then every pointer position in frame pixels. The
// frame draws the target as for any drag and answers `add` (a new piece) or `drop` (a waiting
// one). Desktop and Tablet only.

import { BLOCK_KINDS, CUSTOM_KINDS, isSafeHref, isSafeLabel, isSafeText, TEXT_MAX, type LayoutSection, type SlotEntry } from "../spec/sections";
import { allPieces, componentSlots, hiddenPieces, isOwn, kindOf, type LibraryIndex } from "../spec/arrangement";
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
  // A chip picked up: the new piece the frame's `add` answer places (null for a waiting piece,
  // which the frame moves with `drop`).
  arm(entry: SlotEntry | null): void;
}

const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};

export class Drawer {
  open = false;
  private form: { key: string; kind: string } | null = null;
  private made = new Map<string, SlotEntry>(); // per component and kind, an own piece ready to drag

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
    box.append(h("p", { class: "small pv-drawer-note" }, "Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."));
    const spec = this.host.spec();
    const lib = this.host.lib();
    const shown = new Set(PAGE_SECTIONS[this.host.page()]);
    const groups: HTMLElement[] = [];
    for (const [key, places] of componentSlots(spec, lib)) {
      const here = places.filter((p) => shown.has(p.section));
      if (!here.length) continue;
      const section = here[0]!.section;
      const group = h("div", { class: "pv-drawer-group" }, h("h3", {}, this.host.componentName(key, section)));
      // 1. Waiting pieces first.
      for (const p of here)
        for (const piece of hiddenPieces(p.arrangement)) {
          const chip = this.chip(`↩ ${pieceName(piece)}`, "pv-chip pv-chip-back");
          const ref: PieceRef = { section: p.section, slot: p.slot, id: piece.id };
          this.drag(chip, () => ({ entry: null, kind: kindOf(piece.entry), own: isOwn(piece.entry), piece: ref }));
          group.append(chip);
        }
      // 2. The layout's own pieces the component lacks.
      const has = new Set(allPieces(places).filter((p) => isOwn(p.entry)).map((p) => kindOf(p.entry)));
      const takes = [...new Set(here.flatMap((p) => p.def.kinds))];
      for (const kind of takes) {
        if ((CUSTOM_KINDS as readonly string[]).includes(kind) || has.has(kind)) continue;
        const chip = this.chip((BLOCK_KINDS as Record<string, string>)[kind] ?? kind, "pv-chip");
        this.drag(chip, () => ({ entry: kind, kind, own: true }));
        group.append(chip);
      }
      // 3. The buyer's own pieces.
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
  private drag(chip: HTMLElement, what: () => { entry: SlotEntry | null; kind: string; own: boolean; piece?: PieceRef }): void {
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
          this.host.arm(w.entry);
          stage.post({ t: "armAdd", kind: w.kind, own: w.own, ...(w.piece ? { piece: w.piece } : {}) });
          ghost = h("div", { class: "pv-ghost" }, chip.textContent ?? "");
          document.body.append(ghost);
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
        if (!ghost) return;
        ghost.remove();
        if (ev) stage.post({ t: "pointer", phase: "up", ...at(ev.clientX, ev.clientY) });
        else {
          this.host.arm(null);
          stage.post({ t: "pointer", phase: "cancel", x: 0, y: 0 });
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
