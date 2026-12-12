// The card for a piece on a canvas (K3): what "Where it sits" shows when the picked piece lives
// on a header or menu bar canvas, not in a slot. A picture gets its shape (square, wide and the rest, or the
// frame's own), and every piece gets Bring forward and Send back. Moving and resizing happen on
// the preview itself. Every control sends one Edit, like the arrangement card.
//
// Plain DOM (no Web Awesome), so it runs in jsdom tests.

import { isPictureKind } from "../../spec/canvas";
import { canvasKey, isPanel, type CanvasPiece } from "../../spec/canvas";
import { STAMP_BLOCKS, STAMP_FAMILIES, STAMP_FAMILY_WORDS, STAMP_SEED_MAX, type LayoutSection, type StampSettings } from "../../spec/sections";
import { arrangementOf, hiddenPieces, type LibraryIndex } from "../../spec/arrangement";
import { canvasSlots, placeName } from "../canvas-edits";
import type { CardHost } from "./arrangement";
import { pieceName, type Edit, type PieceRef } from "../edits";
import { elementName } from "./layers";
import { shapeEditor } from "./shape-editor";
import { BODY_ZONES, CARD_COLS, cardZones, columnWidths, isZone, ZONE_MIN_COLS, ZONE_NAMES, type BodyZone } from "../../spec/card";

// Kinds that show a picture.
const PICTURE = { test: isPictureKind };

// The shapes offered, width over height. Their words match the Style card's picture shapes.
export const CANVAS_SHAPES: { ratio: number | null; label: string }[] = [
  { ratio: null, label: "Its own shape" },
  { ratio: 1, label: "Square" },
  { ratio: 3 / 4, label: "Tall (3 by 4)" },
  { ratio: 2 / 3, label: "Taller (2 by 3)" },
  { ratio: 4 / 3, label: "Wide (4 by 3)" },
  { ratio: 16 / 9, label: "Wider (16 by 9)" },
  { ratio: 3, label: "Banner (3 by 1)" },
];

const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};

// The piece as the canvas holds it now: the buyer's canvas, else the library's starting one.
export function canvasPiece(spec: ReturnType<CardHost["spec"]>, lib: LibraryIndex, section: LayoutSection, id: string, zone = "main"): CanvasPiece | null {
  const part = spec.parts[section]?.part;
  if (!part) return null;
  // A card's zone (L2), or the header's one canvas.
  const key = `${part}/${zone}`;
  const canvas = spec.layout?.canvases?.[key] ?? lib.canvases?.[key];
  return canvas?.pieces.find((p) => p.id === id) ?? null;
}

// The words-over-a-picture shade (plan 5.7), the same as the slot card's.
export interface CanvasCardOptions {
  // The header image's address (spec.images.header): the Header image piece's own picture. set
  // returns why an address won't work, or null when it was kept.
  headerImage?: { get(): string; set(v: string): string | null };
  shade?: (address: string) => void;
  shaded?: (address: string) => boolean;
}

const kindOf = (p: CanvasPiece): string => (typeof p.entry === "string" ? p.entry : p.entry.kind);
const overlap = (a: CanvasPiece["frame"], b: CanvasPiece["frame"]) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

// The block a kind prints with on this header: the piece's own, else the first slot's.
function blockOf(lib: LibraryIndex, part: string, p: CanvasPiece): string | null {
  if (p.block) return p.block;
  for (const def of Object.values(lib.parts[part]?.slots ?? {})) if (def.blocks[kindOf(p)]) return def.blocks[kindOf(p)]!;
  return null;
}

export function canvasCard(root: HTMLElement, ref: PieceRef, host: CardHost, lib: LibraryIndex, opts: CanvasCardOptions = {}): void {
  const card = h("div", { class: "tune-slot tune-canvas-card" });
  root.append(card);
  const draw = () => {
    card.replaceChildren();
    const p = canvasPiece(host.spec(), lib, ref.section as LayoutSection, ref.id, ref.slot);
    const kind = p ? (typeof p.entry === "string" ? p.entry : p.entry.kind) : ref.id;
    const place = placeName(ref.section as LayoutSection);
    card.append(h("p", { class: "tune-note" }, `Drag it anywhere in the ${place}. Drag a handle to resize it.`));
    const send = (edit: Edit, near: HTMLElement) => {
      const r = host.dispatch(edit);
      if (!r.ok) {
        let msg = near.querySelector<HTMLElement>(":scope > .tune-slot-error");
        if (!msg) near.append((msg = h("p", { class: "tune-note tune-slot-error", role: "alert" })));
        msg.textContent = r.reason;
        return;
      }
      if (card.isConnected) draw();
    };
    if (PICTURE.test(kind) && !(p && isPanel(p))) {
      const row = h("div", { class: "tune-row tune-canvas-shape", role: "group", "aria-label": "Shape" });
      row.append(h("span", { class: "tune-slot-name" }, "Shape"));
      for (const s of CANVAS_SHAPES) {
        const on = s.ratio === null ? !p?.ratio : !!p?.ratio && Math.abs(p.ratio - s.ratio) < 0.001;
        const b = h("button", { type: "button", class: "pv-btn tune-small", "data-ratio": s.ratio === null ? "own" : String(+s.ratio.toFixed(4)), "aria-pressed": String(on) }, s.label);
        b.addEventListener("click", () => send({ t: "ratio", piece: ref, ratio: s.ratio }, row));
        row.append(b);
      }
      card.append(row);
    }
    if (p && kind in STAMP_BLOCKS) card.append(stampSettings(p, kind, ref, send));
    if (p && kind.replace(/~\d+$/, "") === "shapecustom") card.append(shapeSettings(p, ref, send));
    // A picture framed by a drawn shape (dropped on it, Tracey 2026-12-10) keeps the shape editor.
    else if (p?.settings?.shape && isPictureKind(kind)) card.append(h("p", { class: "tune-note" }, "Your drawn shape frames this picture. Remove the shape to show the whole picture."), shapeSettings(p, ref, send));
    // The header image piece shows the skin's header image: its address lives here, so a buyer who
    // adds one can give it a picture (Tracey's video, 2026-12-09: it showed only a blank box).
    if (kind === "image" && ref.section === "header" && opts.headerImage) {
      const hi = opts.headerImage;
      const tip = "Upload it to your board's File Manager, then paste its address.";
      const input = h("input", { type: "text", inputmode: "url", placeholder: "https://", spellcheck: "false", "aria-label": "Header image address", class: "tune-canvas-pic" }) as HTMLInputElement;
      input.value = hi.get();
      const note = h("p", { class: "tune-note" }, hi.get() ? tip : `No picture yet. ${tip}`);
      input.addEventListener("change", () => {
        const why = hi.set(input.value.trim());
        note.textContent = why ?? tip;
      });
      const row = h("div", { class: "tune-row" }, h("span", { class: "tune-slot-name" }, "Picture"), input);
      card.append(row, note);
    }
    // Words over a picture: check it reads well, or add a shade behind the words.
    const part = host.spec().parts[ref.section]?.part;
    const key = part ? `${part}/${ref.slot}` : "";
    const all = part ? (host.spec().layout?.canvases?.[key] ?? lib.canvases?.[key])?.pieces ?? [] : [];
    if (p && part && !PICTURE.test(kind) && !isPanel(p) && all.some((o) => o !== p && !o.hidden && PICTURE.test(kindOf(o)) && !isPanel(o) && overlap(o.frame, p.frame))) {
      const advice = h("div", { class: "tune-slot-advice", role: "note" }, h("p", { class: "tune-note" }, "Words over a picture can be hard to read. Check them in light and dark."));
      const block = blockOf(lib, part, p);
      if (block && opts.shade) {
        const address = `${block}@0`;
        const done = opts.shaded?.(address) ?? false;
        const b = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": "Add a shade behind the words" }, done ? "Shade added" : "Add a shade behind the words");
        b.disabled = done;
        b.addEventListener("click", () => {
          opts.shade!(address);
          if (card.isConnected) draw();
        });
        advice.append(b);
      }
      card.append(advice);
    }
    // Who sees it (L1): Jcink shows members and guests different pieces in the same spot.
    if (p && !isPanel(p)) {
      const row = h("div", { class: "tune-row tune-canvas-who", role: "group", "aria-label": "Shows to" });
      row.append(h("span", { class: "tune-slot-name" }, "Shows to"));
      for (const [who, label] of [[null, "Everyone"], ["member", "Members"], ["guest", "Guests"]] as const) {
        const b = h("button", { type: "button", class: "pv-btn tune-small", "data-who": who ?? "all", "aria-pressed": String((p.who ?? null) === who) }, label);
        b.addEventListener("click", () => send({ t: "who", piece: ref, who }, row));
        row.append(b);
      }
      card.append(row);
    }
    // The card's zones (L2c): columns and bars change only here, never by a drop.
    if (part && isZone(ref.slot) && lib.parts[part]?.card) zoneControls(card, host, lib, ref.section as LayoutSection, part, ref.slot, send);
    const layer = h("div", { class: "tune-row tune-canvas-layer" });
    const fwd = h("button", { type: "button", class: "pv-btn tune-small" }, "Bring forward");
    const back = h("button", { type: "button", class: "pv-btn tune-small" }, "Send back");
    fwd.addEventListener("click", () => send({ t: "layer", piece: ref, to: "forward" }, layer));
    back.addEventListener("click", () => send({ t: "layer", piece: ref, to: "backward" }, layer));
    layer.append(fwd, back);
    card.append(layer);
    // Pieces taken off the header, each with Show (the slot card's hidden list).
    // Before the first edit the header still keeps them in its old slots.
    const made = !!(part && host.spec().layout?.canvases?.[key]);
    const held: { id: string; entry: CanvasPiece["entry"] }[] = made || !part ? all.filter((o) => o.hidden) : canvasSlots(lib, part, ref.slot).flatMap(([name, def]) => hiddenPieces(arrangementOf(host.spec(), ref.section as LayoutSection, def, name)));
    if (held.length) {
      const list = h("ul", { class: "tune-slot-held" });
      for (const o of held) {
        // A library element by its name in words, as the Layers list names it (Tracey, 2026-12-09:
        // the list showed "el").
        const k = o.id.startsWith("el:") ? elementName(lib, o.id.slice(3)) : pieceName({ entry: o.entry });
        const li = h("li", { "data-piece": o.id }, h("span", { class: "tune-slot-name" }, k));
        const show = h("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Show ${k}` }, "Show");
        show.addEventListener("click", () => send({ t: "show", piece: { section: ref.section, slot: ref.slot, id: o.id } }, li));
        li.append(show);
        list.append(li);
      }
      card.append(h("p", { class: "tune-slot-title" }, `Taken off the ${place}`), list);
    }
  };
  draw();
}

// The card's columns and bars: the buyer's zones, else the library's starting ones.
function zoneControls(card: HTMLElement, host: CardHost, lib: LibraryIndex, section: LayoutSection, part: string, zone: string, send: (edit: Edit, near: HTMLElement) => void): void {
  const own = host.spec().layout?.canvases;
  const canvases = cardZones(own, part).length ? own : lib.canvases;
  const shown = cardZones(canvases, part);
  const cols = BODY_ZONES.filter((z) => shown.includes(z));
  const widths = columnWidths(canvases, part);
  const op = (o: Extract<Edit, { t: "zone" }>["op"]): Edit => ({ t: "zone", section, op: o });
  const box = h("div", { class: "tune-canvas-zones", role: "group", "aria-label": "Columns and bars" });
  box.append(h("p", { class: "tune-slot-title" }, "Columns and bars"));
  const i = cols.indexOf(zone as BodyZone);
  if (i >= 0 && cols.length > 1) {
    const row = h("div", { class: "tune-row tune-zone-width" });
    const label = `Width of the ${ZONE_NAMES[zone as BodyZone].toLowerCase()}`;
    const max = CARD_COLS - ZONE_MIN_COLS * (cols.length - 1);
    const range = h("input", { type: "range", min: String(ZONE_MIN_COLS), max: String(max), step: "1", "aria-label": label }) as HTMLInputElement;
    const num = h("input", { type: "number", min: String(ZONE_MIN_COLS), max: String(max), step: "1", "aria-label": `${label}, of ${CARD_COLS}`, class: "tune-num" }) as HTMLInputElement;
    range.value = num.value = String(widths[i]);
    const set = (v: number) => send(op({ op: "width", zone, cols: Math.max(ZONE_MIN_COLS, Math.min(max, Math.round(v))) }), row);
    range.addEventListener("input", () => (num.value = range.value));
    range.addEventListener("change", () => set(Number(range.value)));
    num.addEventListener("change", () => set(Number(num.value)));
    row.append(h("span", { class: "tune-slot-name" }, "Width"), range, num, h("span", { class: "tune-note" }, `of ${CARD_COLS}`));
    box.append(row);
  }
  const buttons = h("div", { class: "tune-row" });
  if (cols.length < BODY_ZONES.length) {
    const add = h("button", { type: "button", class: "pv-btn tune-small", "data-zone-op": "add" }, "Add a column");
    add.addEventListener("click", () => send(op({ op: "addColumn" }), box));
    buttons.append(add);
  }
  // Every column can go, an empty one too (nothing in it to pick). Its pieces move beside it.
  if (cols.length > 1)
    for (const z of cols) {
      const rm = h("button", { type: "button", class: "pv-btn tune-small", "data-zone-op": `remove-${z}` }, `Remove the ${ZONE_NAMES[z].toLowerCase()}`);
      rm.addEventListener("click", () => send(op({ op: "removeColumn", zone: z }), box));
      buttons.append(rm);
    }
  for (const bar of ["top", "bottom"] as const) {
    const on = shown.includes(bar);
    const name = ZONE_NAMES[bar].toLowerCase();
    const b = h("button", { type: "button", class: "pv-btn tune-small", "data-zone-op": `${bar}-${on ? "hide" : "show"}` }, on ? `Hide the ${name}` : `Show the ${name}`);
    b.addEventListener("click", () => send(op({ op: "bar", bar, show: !on }), box));
    buttons.append(b);
  }
  box.append(buttons);
  if (shown.some((z) => z === "top" || z === "bottom")) box.append(h("p", { class: "tune-note" }, "Only an empty bar can be hidden."));
  card.append(box);
}

// The stamp settings alone, for phones (R8: phones restyle, they never move or resize). Nothing
// for a piece that is not a stamp.
export function stampCard(root: HTMLElement, ref: PieceRef, host: CardHost, lib: LibraryIndex): void {
  const card = h("div", { class: "tune-slot tune-stamp-card" });
  const draw = () => {
    card.replaceChildren();
    const p = canvasPiece(host.spec(), lib, ref.section as LayoutSection, ref.id, ref.slot);
    const kind = p ? (typeof p.entry === "string" ? p.entry : p.entry.kind) : "";
    if (!p || !(kind in STAMP_BLOCKS)) return;
    card.append(
      stampSettings(p, kind, ref, (edit, near) => {
        const r = host.dispatch(edit);
        if (!r.ok) near.append(h("p", { class: "tune-note tune-slot-error", role: "alert" }, r.reason));
        else if (card.isConnected) draw();
      }),
    );
  };
  draw();
  if (card.childElementCount) root.prepend(card);
}

// An ornament stamp's own drawing (R12): its style, design, detail and which way it points. Each
// control sends one settings Edit. Its color is the Fill color in Style.
const DETAILS: { v: number | null; label: string }[] = [
  { v: null, label: "The skin's own" },
  { v: 0, label: "Plain" },
  { v: 0.35, label: "Light" },
  { v: 0.7, label: "Rich" },
  { v: 1, label: "Full" },
];
const TURNS: Record<string, { v: number | undefined; label: string }[]> = {
  ornline: [
    { v: undefined, label: "Points right" },
    { v: 1, label: "Points left" },
  ],
  orncorner: [
    { v: undefined, label: "Top left" },
    { v: 1, label: "Top right" },
    { v: 2, label: "Bottom right" },
    { v: 3, label: "Bottom left" },
  ],
};
// A drawn shape's points and outline (SH3): the point editor, one settings Edit per change.
function shapeSettings(p: CanvasPiece, ref: PieceRef, send: (e: Edit, near: HTMLElement) => void): HTMLElement {
  return shapeEditor(`${ref.section}/${ref.slot ?? ""}/${p.id}`, p.settings?.shape, (next, near) => {
    const rest = { ...(p.settings ?? {}) };
    delete rest.shape;
    const set = next ? { ...rest, shape: next } : rest;
    send({ t: "settings", piece: ref, settings: Object.keys(set).length ? set : null }, near);
  });
}
function stampSettings(p: CanvasPiece, kind: string, ref: PieceRef, send: (e: Edit, near: HTMLElement) => void): HTMLElement {
  const box = h("div", { class: "tune-stamp", role: "group", "aria-label": "Ornament" });
  const now: StampSettings = { ...(p.settings?.stamp ?? {}) };
  const put = (next: StampSettings, near: HTMLElement) => {
    const clean = Object.fromEntries(Object.entries(next).filter(([, v]) => v !== undefined)) as StampSettings;
    const rest = { ...(p.settings ?? {}) };
    delete rest.stamp;
    const set = Object.keys(clean).length ? { ...rest, stamp: clean } : rest;
    send({ t: "settings", piece: ref, settings: Object.keys(set).length ? set : null }, near);
  };
  const select = (label: string, cls: string, options: [string, string][], value: string, change: (v: string, near: HTMLElement) => void) => {
    const row = h("label", { class: `tune-row ${cls}` }, h("span", { class: "tune-slot-name" }, label));
    const sel = h("select", {});
    for (const [v, words] of options) {
      const o = h("option", { value: v }, words);
      if (v === value) o.selected = true;
      sel.append(o);
    }
    sel.addEventListener("change", () => change(sel.value, row));
    row.append(sel);
    return row;
  };
  box.append(
    select("Style", "tune-stamp-family", [["", "The skin's own"], ...STAMP_FAMILIES.map((f) => [f, STAMP_FAMILY_WORDS[f]] as [string, string])], now.family ?? "", (v, near) => put({ ...now, family: (v || undefined) as StampSettings["family"] }, near)),
    select("Detail", "tune-stamp-detail", DETAILS.map((d) => [d.v === null ? "" : String(d.v), d.label]), now.ornate === undefined ? "" : String(DETAILS.find((d) => d.v === now.ornate)?.v ?? ""), (v, near) => put({ ...now, ornate: v === "" ? undefined : Number(v) }, near)),
  );
  const design = h("div", { class: "tune-row tune-stamp-design" }, h("span", { class: "tune-slot-name" }, "Design"));
  const another = h("button", { type: "button", class: "pv-btn tune-small" }, "Another design");
  another.addEventListener("click", () => put({ ...now, seed: Math.floor(Math.random() * STAMP_SEED_MAX) }, design));
  design.append(another);
  if (now.seed !== undefined) {
    const own = h("button", { type: "button", class: "pv-btn tune-small" }, "The skin's own");
    own.addEventListener("click", () => put({ ...now, seed: undefined }, design));
    design.append(own);
  }
  box.append(design);
  const turns = TURNS[kind];
  if (turns) {
    const row = h("div", { class: "tune-row tune-stamp-turn", role: "group", "aria-label": kind === "ornline" ? "Which way it points" : "Which corner" });
    row.append(h("span", { class: "tune-slot-name" }, kind === "ornline" ? "Points" : "Corner"));
    for (const t of turns) {
      const b = h("button", { type: "button", class: "pv-btn tune-small", "data-turn": String(t.v ?? 0), "aria-pressed": String(now.turn === t.v) }, t.label);
      b.addEventListener("click", () => put({ ...now, turn: t.v }, row));
      row.append(b);
    }
    box.append(row);
  }
  box.append(h("p", { class: "tune-note" }, "Its color is the Fill color in Style."));
  return box;
}
