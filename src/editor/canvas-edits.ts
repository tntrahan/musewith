// Edits on a canvas (canvas plan, docs/editor-plan-canvas.md, "Edits"). applyEdit hands every
// edit that names a "<section>/main" spot here first.
//
// The first edit on a header with no canvas turns its wrapper slots into one canvas from the
// library's starting frames (library/canvases.json), keeping each piece's own settings, then
// applies the edit, so one Undo brings the slots back. After that:
// - drop on the canvas places the piece: its corner moves, its size stays. A panel takes the
//   pieces wholly inside it, by the same amount.
// - resize sets the frame from any handle, kept on the canvas. A panel never shrinks past what it
//   carries. A picture's height follows its width (ratio).
// - fit grows text pieces whose words need more rows and pushes down what lies under them.
// - remove, hide, show, layer, copy, settings and phoneHide work as they do in a slot.
// - a piece dropped from elsewhere leaves its old spot. A canvas piece dropped elsewhere leaves
//   the canvas.
//
// Runs in the browser: no zod, no Node imports.

import { CANVAS_COLS, CANVAS_DESIGN_WIDTH, CANVAS_ROW, CANVAS_PIECES_MAX, LAYER_MAX, isSafeLabel, type LayoutSection, type PieceSettings, type SlotEntry } from "../spec/sections";
import { arrangementOf, EL_ENTRY, elementBox, elementMisfit, isElId, isOwn, misfit, slotKey, type LayoutSpec, type LibraryIndex, type Piece, type SlotDef } from "../spec/arrangement";
import { bandLayer, bottom, PICTURE_START, canvasKey, CANVAS_NAME, carried, cleanFrame, inside, isPanel, layerOf, pullUp, pushDown, together, type Canvas, type CanvasFrame, type CanvasPiece } from "../spec/canvas";
import type { DropTarget, Edit, Fine, PieceRef, SlotRef } from "./edits";

export class CanvasRefused extends Error {}
const refuse = (reason: string): never => {
  throw new CanvasRefused(reason);
};

const onCanvas = (r: SlotRef | undefined): boolean => r?.slot === CANVAS_NAME;
// What the buyer calls a canvas in a note.
export const placeName = (section: LayoutSection): string => (section === "navigation" ? "menu bar" : "header");
const COPY_MAX = 19;
// A picture's shape, width over height, stays between a tall strip and a wide banner.
export const RATIO_MIN = 0.25;
export const RATIO_MAX = 4;

// One column's width at the design width, for a picture's height from its ratio.
const COL_PX = CANVAS_DESIGN_WIDTH / CANVAS_COLS;

// The section's own wrapper slots: what its canvas replaces. Buyer boxes (S32) stay slots.
export function canvasSlots(lib: LibraryIndex, part: string): [string, SlotDef][] {
  return Object.entries(lib.parts[part]?.slots ?? {}).filter(([n, d]) => d.template === "wrapper" && !/^box-/.test(n) && !d.list);
}
// A piece the part itself draws: a panel named by its slot, or a menu that opens (L1a-3). It
// belongs to its own canvas: it never moves to another place or copies.
function ownDrawn(lib: LibraryIndex, part: string, p: CanvasPiece): "panel" | "menu" | null {
  if (isPanel(p) && lib.parts[part]?.slots[p.id]) return "panel";
  if (lib.parts[part]?.openers?.includes(p.id) && (typeof p.entry === "string" ? p.entry : p.entry.kind) === p.id) return "menu";
  return null;
}

// Slots whose pieces may sit on the canvas: its own, and the lists its menus open (L1a-3).
const fitSlots = (lib: LibraryIndex, part: string): [string, SlotDef][] => Object.entries(lib.parts[part]?.slots ?? {}).filter(([n, d]) => d.template === "wrapper" && !/^box-/.test(n));

interface Open {
  key: string;
  part: string;
  section: LayoutSection;
  canvas: Canvas;
}

// The canvas a section shows, made from its slots when it has none yet.
function open(spec: LayoutSpec, section: LayoutSection, lib: LibraryIndex, seen?: Fine): Open {
  const part = spec.parts[section]?.part;
  if (!part) return refuse("There is no part here");
  const key = canvasKey(part);
  const have = spec.layout?.canvases?.[key];
  return { key, part, section, canvas: structuredClone(have ?? convert(spec, section, part, key, lib, seen)) };
}

// Slots to canvas: every piece takes the cells the frame measured where it sits now (seen), else its
// starting frame from the library. A piece with neither (a copy, the buyer's own words, hidden)
// goes under the rest, a quarter of the width wide.
function convert(spec: LayoutSpec, section: LayoutSection, part: string, key: string, lib: LibraryIndex, seen?: Fine): Canvas {
  const base = lib.canvases?.[key];
  if (!base) return refuse(`This ${placeName(section)} can't be placed freely yet`);
  const start: Canvas = structuredClone(base);
  for (const m of seen?.cells ?? []) {
    const p = start.pieces.find((q) => q.id === m.id);
    const frame = cleanFrame({ x: m.cell.c - 1, y: m.cell.r - 1, w: m.cell.w, h: m.cell.h });
    if (p) p.frame = frame;
    else start.pieces.push({ id: m.id, entry: m.id, frame });
  }
  const frames = new Map(start.pieces.map((p) => [p.id, p]));
  const out: CanvasPiece[] = [];
  let low = Math.max(0, ...start.pieces.map((p) => bottom(p.frame)));
  for (const [name, def] of canvasSlots(lib, part)) {
    for (const p of arrangementOf(spec, section, def, name).pieces) {
      if (isElId(p.id) || out.some((q) => q.id === p.id)) continue;
      const st = frames.get(p.id);
      const frame = st ? { ...st.frame } : { x: 0, y: low, w: 12, h: 4 };
      if (!st) low += 4;
      out.push({
        id: p.id,
        entry: structuredClone(p.entry),
        frame,
        ...(st?.ratio ? { ratio: st.ratio } : {}),
        ...(p.block ? { block: p.block } : {}),
        ...(p.settings ? { settings: structuredClone(p.settings) } : {}),
        ...(p.hidden ? { hidden: true as const } : {}),
        ...(p.phone ? { phone: { ...p.phone } } : {}),
        ...(p.layer ? { layer: p.layer } : {}),
        // Shown only to members or guests where the part's own markup does so (L1).
        ...(def.who ? { who: def.who } : st?.who ? { who: st.who } : {}),
      });
    }
  }
  // Panels the part draws around a slot (the Arched window's plate) are no slot's pieces.
  // Nor are the menus the part writes in its wrapper (L1a-3).
  for (const p of start.pieces) if (ownDrawn(lib, part, p) && !out.some((q) => q.id === p.id)) out.push(structuredClone(p));
  // The slots' own boxes give way to the canvas.
  for (const [name] of canvasSlots(lib, part)) delete spec.layout?.boxes[slotKey(part, name)];
  return { pieces: out };
}

function removeFrom(spec: LayoutSpec, key: string, id: string): void {
  const c = spec.layout?.canvases?.[key];
  if (c) c.pieces = c.pieces.filter((p) => p.id !== id);
}

function store(spec: LayoutSpec, o: Open): void {
  spec.layout ??= { boxes: {} };
  spec.layout.canvases ??= {};
  spec.layout.canvases[o.key] = o.canvas;
}

function find(o: Open, id: string): CanvasPiece {
  return o.canvas.pieces.find((p) => p.id === id) ?? refuse("That piece is gone");
}

// Why a piece may not sit on this canvas, or null. A panel named by its slot always may.
function fitsCanvas(lib: LibraryIndex, part: string, p: CanvasPiece): string | null {
  if (ownDrawn(lib, part, p)) return null;
  const why = fitSlots(lib, part).map(([, d]) => misfit(lib, d, p as unknown as Piece));
  return why.includes(null) ? null : (why[0] ?? "does not take it");
}

// A picture's rows from its columns, at the design width.
const ratioRows = (p: CanvasPiece, w: number) => (p.ratio ? Math.max(1, Math.round((w * COL_PX) / p.ratio / CANVAS_ROW)) : undefined);

// Moves a piece's corner, keeping its size. A panel takes what it carried before the move.
function place(o: Open, id: string, x: number, y: number): void {
  const p = find(o, id);
  const kids = isPanel(p) ? carried(o.canvas, id) : [];
  const was = p.frame;
  p.frame = cleanFrame({ ...was, x, y });
  const dx = p.frame.x - was.x;
  const dy = p.frame.y - was.y;
  for (const k of kids) {
    const c = find(o, k);
    c.frame = cleanFrame({ ...c.frame, x: c.frame.x + dx, y: c.frame.y + dy });
  }
  // A piece dropped over others goes on top of them, in its own band (R2).
  const under = o.canvas.pieces.filter((q) => q !== p && !q.hidden && !kids.includes(q.id) && isPanel(q) === isPanel(p) && together(q, p) && overlap(q.frame, p.frame)).map(layerOf);
  if (under.length && Math.max(...under) >= layerOf(p)) {
    p.layer = bandLayer(p, Math.max(...under) + 1);
    if (p.layer === 0 || (isPanel(p) && p.layer === -1)) delete p.layer;
  }
}

const idsOf = (o: Open) => new Set(o.canvas.pieces.map((p) => p.id));

// A new piece's id: its kind for the library's own (a copy kind~2 and on), c1 and on for the
// buyer's own pieces.
function newId(o: Open, entry: SlotEntry): string {
  const taken = idsOf(o);
  if (isOwn(entry)) {
    if (!taken.has(entry)) return entry;
    for (let n = 2; n <= COPY_MAX; n++) if (!taken.has(`${entry}~${n}`)) return `${entry}~${n}`;
    return refuse(`The ${placeName(o.section)} has this piece as many times as it can`);
  }
  for (let n = 1; n <= CANVAS_PIECES_MAX; n++) if (!taken.has(`c${n}`)) return `c${n}`;
  return refuse(`The ${placeName(o.section)} holds as many pieces as it can`);
}

function put(o: Open, lib: LibraryIndex, p: CanvasPiece, target: DropTarget): void {
  if (target.kind !== "cell") refuse(`Drop it on the ${placeName(o.section)} where it shows`);
  const why = fitsCanvas(lib, o.part, p);
  if (why) refuse(`The ${placeName(o.section)} ${why}`);
  if (o.canvas.pieces.length >= CANVAS_PIECES_MAX) refuse(`The ${placeName(o.section)} holds as many pieces as it can`);
  const c = (target as Extract<DropTarget, { kind: "cell" }>).cell;
  p.frame = cleanFrame({ x: c.c - 1, y: c.r - 1, w: c.w, h: ratioRows(p, c.w) ?? c.h });
  p.layer = bandLayer(p, Math.max(-1, ...o.canvas.pieces.filter((q) => !q.hidden && !isPanel(q) && together(q, p) && overlap(q.frame, p.frame)).map(layerOf)) + 1);
  if (p.layer === 0 || (isPanel(p) && p.layer === -1)) delete p.layer;
  o.canvas.pieces.push(p);
}

const overlap = (a: CanvasFrame, b: CanvasFrame) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

// What a piece in a slot is, for a drop from elsewhere onto a canvas.
export type SlotPieceOf = (ref: PieceRef) => Piece | null;

// The header canvas holding a library element, if any: its section, key and the piece.
function elementOnCanvas(spec: LayoutSpec, address: string): { section: LayoutSection; key: string; piece: CanvasPiece } | null {
  for (const [section, pick] of Object.entries(spec.parts) as [LayoutSection, { part: string }][]) {
    if (!pick) continue;
    const key = canvasKey(pick.part);
    const piece = spec.layout?.canvases?.[key]?.pieces.find((p) => p.id === `el:${address}`);
    if (piece) return { section, key, piece };
  }
  return null;
}

// Why a library element can't go on this header, or null when it can: it must fit one of the
// header's spots by its macros, and never hold one of them (it would move inside itself).
function elementCanvasMisfit(spec: LayoutSpec, lib: LibraryIndex, address: string, part: string): string | null {
  const slots = canvasSlots(lib, part);
  const facts = lib.elements?.[address.replace(/~\d{1,2}@/, "@")];
  if (slots.some(([n]) => facts?.inner?.includes(`${part}/${n}`))) return "That spot is inside it";
  const why = slots.map(([n, d]) => elementMisfit(spec, lib, address, part, n, d));
  if (why.includes(null)) return null;
  const first = why[0] ?? "";
  if (first.startsWith("stays in")) return "It stays with the rest of its template";
  if (first.startsWith("is read by a script")) return "The skin's script looks for it where it is";
  return "This part stays where it is";
}

// Takes a library element out of the slot box it was moved into (it moves on, never in two places).
function leaveBox(spec: LayoutSpec, address: string): void {
  const where = elementBox(spec, address);
  if (!where || !spec.layout) return;
  const box = spec.layout.boxes[where.key]!;
  box.pieces = box.pieces.filter((p) => p.id !== `el:${address}`);
  if (where.key.startsWith("el:") && !box.pieces.length) delete spec.layout.boxes[where.key];
}

// True when the edit belongs to a canvas (and was applied to spec). run: applyEdit's own step,
// for the half of a move that lands in or leaves a slot.
export function canvasEdit(spec: LayoutSpec, edit: Edit, lib: LibraryIndex, run: (e: Edit) => void, slotPiece: SlotPieceOf): boolean {
  const piece = "piece" in edit ? edit.piece : undefined;
  const target = "target" in edit ? edit.target : undefined;
  // A library element on a canvas, moved, hidden or shown from outside it (F5c, K3).
  if (edit.t === "dropEl" || edit.t === "hideEl" || edit.t === "showEl") {
    const on = elementOnCanvas(spec, edit.el);
    if (edit.t === "dropEl" && onCanvas(edit.target.slot)) {
      if (edit.target.kind !== "cell") refuse(`Drop it on the ${placeName(edit.target.slot.section)} where it shows`);
      const t = edit.target as Extract<DropTarget, { kind: "cell" }>;
      const o = open(spec, t.slot.section, lib, t.fine);
      if (on && on.key === o.key) {
        place(o, `el:${edit.el}`, t.cell.c - 1, t.cell.r - 1);
        store(spec, o);
        return true;
      }
      if (!lib.elements) refuse("This library cannot move elements");
      const why = elementCanvasMisfit(spec, lib, edit.el, o.part);
      if (why) refuse(why);
      if (o.canvas.pieces.length >= CANVAS_PIECES_MAX) refuse(`The ${placeName(o.section)} holds as many pieces as it can`);
      if (on) removeFrom(spec, on.key, `el:${edit.el}`);
      leaveBox(spec, edit.el);
      const p: CanvasPiece = { id: `el:${edit.el}`, entry: EL_ENTRY, frame: cleanFrame({ x: t.cell.c - 1, y: t.cell.r - 1, w: t.cell.w, h: t.cell.h }) };
      p.layer = bandLayer(p, Math.max(-1, ...o.canvas.pieces.filter((q) => !q.hidden && !isPanel(q) && overlap(q.frame, p.frame)).map(layerOf)) + 1);
      if (p.layer === 0) delete p.layer;
      o.canvas.pieces.push(p);
      store(spec, o);
      return true;
    }
    if (!on) return false;
    if (edit.t === "dropEl") {
      // Off the canvas into a slot: run places it there, as from home.
      removeFrom(spec, on.key, `el:${edit.el}`);
      return false;
    }
    if (edit.t === "hideEl" ? on.piece.hidden : !on.piece.hidden) refuse(edit.t === "hideEl" ? "It is hidden already" : "It shows already");
    if (edit.t === "hideEl") on.piece.hidden = true;
    else delete on.piece.hidden;
    return true;
  }
  if (!onCanvas(piece) && !onCanvas(target?.slot) && !(edit.t === "reset" && onCanvas(edit.slot)) && edit.t !== "fit") return false;
  switch (edit.t) {
    case "drop": {
      if (onCanvas(piece) && onCanvas(target!.slot)) {
        if (target!.kind !== "cell") refuse(`Drop it on the ${placeName(target!.slot.section)} where it shows`);
        const t = target as Extract<DropTarget, { kind: "cell" }>;
        if (piece!.section !== target!.slot.section) {
          // From one canvas onto another (the menu bar and the header, L1): it keeps its id when
          // the new canvas has none like it, and who sees it.
          const from = open(spec, piece!.section, lib);
          const p = find(from, piece!.id);
          if (ownDrawn(lib, from.part, p)) refuse(`This ${ownDrawn(lib, from.part, p)} belongs to the ${placeName(from.section)}`);
          const o = open(spec, target!.slot.section, lib, t.fine);
          const id = idsOf(o).has(p.id) ? newId(o, p.entry) : p.id;
          // A piece keeps its own block on a canvas without one for its kind (F4).
          const kind = typeof p.entry === "string" ? p.entry : p.entry.kind;
          const own = canvasSlots(lib, o.part).some(([, d]) => d.blocks[kind as keyof typeof d.blocks]);
          const home = canvasSlots(lib, from.part).find(([, d]) => d.blocks[kind as keyof typeof d.blocks])?.[1];
          const block = p.block ?? (own ? undefined : home?.blocks[kind as keyof typeof home.blocks]);
          const moved: CanvasPiece = { ...structuredClone(p), id, ...(block ? { block } : {}) };
          delete moved.layer;
          delete moved.phone;
          from.canvas.pieces = from.canvas.pieces.filter((q) => q !== p);
          put(o, lib, moved, target!);
          store(spec, from);
          store(spec, o);
          return true;
        }
        const o = open(spec, piece!.section, lib, t.fine);
        place(o, piece!.id, t.cell.c - 1, t.cell.r - 1);
        store(spec, o);
        return true;
      }
      if (onCanvas(target!.slot)) {
        // From a slot elsewhere onto the canvas: it leaves its old spot.
        const from = slotPiece(edit.piece);
        if (!from) refuse("That piece is gone");
        const o = open(spec, target!.slot.section, lib, target!.kind === "cell" ? target!.fine : undefined);
        // A piece keeps its own block on a header without one for its kind (as in slots, F4).
        const kind = typeof from!.entry === "string" ? from!.entry : from!.entry.kind;
        const home = lib.parts[spec.parts[edit.piece.section]?.part ?? ""]?.slots[edit.piece.slot];
        const own = canvasSlots(lib, o.part).some(([, d]) => d.blocks[kind as keyof typeof d.blocks]);
        const block = from!.block ?? (own ? undefined : home?.blocks[kind as keyof typeof home.blocks]);
        const p: CanvasPiece = { id: newId(o, from!.entry), entry: structuredClone(from!.entry), frame: { x: 0, y: 0, w: 1, h: 1 }, ...(block ? { block } : {}), ...(from!.settings ? { settings: structuredClone(from!.settings) } : {}), ...(home?.who ? { who: home.who } : {}) };
        put(o, lib, p, target!);
        store(spec, o);
        run({ t: "remove", piece: edit.piece });
        return true;
      }
      // Off the canvas into a slot: it leaves the canvas.
      const o = open(spec, piece!.section, lib);
      const p = find(o, piece!.id);
      if (isElId(p.id)) {
        o.canvas.pieces = o.canvas.pieces.filter((q) => q !== p);
        store(spec, o);
        run({ t: "dropEl", el: p.id.slice(3), target: target! });
        return true;
      }
      if (ownDrawn(lib, o.part, p)) refuse(`This ${ownDrawn(lib, o.part, p)} belongs to the ${placeName(o.section)}`);
      o.canvas.pieces = o.canvas.pieces.filter((q) => q !== p);
      store(spec, o);
      run({ t: "add", entry: p.entry, ...(p.block ? { block: p.block } : {}), target: target! });
      return true;
    }
    case "add": {
      const o = open(spec, edit.target.slot.section, lib, edit.target.kind === "cell" ? edit.target.fine : undefined);
      const entry = structuredClone(edit.entry);
      const kind = typeof entry === "string" ? entry : entry.kind;
      const start = PICTURE_START[kind];
      // A block that shows only to members or guests keeps that on the canvas (L1).
      const who = lib.scope?.[edit.block ?? ""]?.who;
      put(o, lib, { id: newId(o, entry), entry, frame: { x: 0, y: 0, w: 1, h: 1 }, ...(edit.block ? { block: edit.block } : {}), ...(start ? { ratio: start.ratio } : {}), ...(who ? { who } : {}) }, edit.target);
      store(spec, o);
      return true;
    }
    case "resize": {
      const o = open(spec, edit.piece.section, lib, edit.fine);
      const p = find(o, edit.piece.id);
      const c = edit.c ?? p.frame.x + 1;
      const r = edit.r ?? p.frame.y + 1;
      let f = cleanFrame({ x: c - 1, y: r - 1, w: edit.w, h: edit.h });
      const rows = ratioRows(p, f.w);
      if (rows) f = cleanFrame({ ...f, h: rows });
      // A panel stops at the pieces it carries.
      if (isPanel(p)) {
        const kids = carried(o.canvas, p.id).map((k) => find(o, k).frame);
        if (kids.length && !kids.every((k) => inside(k, f))) {
          const x0 = Math.min(f.x, ...kids.map((k) => k.x));
          const y0 = Math.min(f.y, ...kids.map((k) => k.y));
          const x1 = Math.max(f.x + f.w, ...kids.map((k) => k.x + k.w));
          const y1 = Math.max(f.y + f.h, ...kids.map((k) => k.y + k.h));
          f = cleanFrame({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 });
        }
      }
      p.frame = f;
      store(spec, o);
      return true;
    }
    case "fit": {
      const pick = spec.parts[edit.section]?.part;
      if (!pick || !spec.layout?.canvases?.[canvasKey(pick)]) return true; // nothing to fit
      const o = open(spec, edit.section, lib);
      let pieces = o.canvas.pieces;
      for (const { id, h } of edit.sizes) {
        const p = pieces.find((q) => q.id === id);
        if (!p || !Number.isInteger(h) || h <= p.frame.h) continue;
        const was = p.frame;
        pieces = pieces.map((q) => (q === p ? { ...q, frame: cleanFrame({ ...was, h }) } : q));
        pieces = pushDown(pieces, id, was);
      }
      o.canvas.pieces = pieces.map((q) => ({ ...q, frame: cleanFrame(q.frame) }));
      store(spec, o);
      return true;
    }
    case "who": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      if (isPanel(p)) refuse("A panel shows to everyone");
      if ((p.who ?? null) === edit.who) refuse("It shows to them already");
      if (edit.who) p.who = edit.who;
      else delete p.who;
      store(spec, o);
      return true;
    }
    case "ratio": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      if (isPanel(p)) refuse("A panel takes its shape from its frame");
      const was = p.frame;
      if (edit.ratio === null) delete p.ratio;
      else if (!(edit.ratio >= RATIO_MIN && edit.ratio <= RATIO_MAX)) refuse("That shape is too narrow or too wide");
      else p.ratio = edit.ratio;
      const rows = ratioRows(p, was.w);
      if (rows) {
        p.frame = cleanFrame({ ...was, h: rows });
        o.canvas.pieces = pushDown(o.canvas.pieces, p.id, was).map((q) => ({ ...q, frame: cleanFrame(q.frame) }));
      }
      store(spec, o);
      return true;
    }
    case "remove": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      // A library element is never deleted: it hides, and Layers can show it again (F5c). So does
      // a menu the part writes (L1a-3).
      if (isElId(p.id) || ownDrawn(lib, o.part, p) === "menu") p.hidden = true;
      else o.canvas.pieces = o.canvas.pieces.filter((q) => q !== p);
      // The pieces under it rise into the gap it leaves.
      if (!isPanel(p)) o.canvas.pieces = pullUp(o.canvas.pieces, p);
      store(spec, o);
      return true;
    }
    case "hide":
    case "show": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      if (edit.t === "hide") p.hidden = true;
      else delete p.hidden;
      store(spec, o);
      return true;
    }
    case "layer": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      const band = o.canvas.pieces.filter((q) => q !== p && !q.hidden && isPanel(q) === isPanel(p)).map(layerOf);
      const now = layerOf(p);
      // Forward and back step past the next piece it overlaps (Tracey, 2026-12-09: a press that
      // changes nothing on screen is a broken button), so one press always shows.
      const touching = o.canvas.pieces.filter((q) => q !== p && !q.hidden && isPanel(q) === isPanel(p) && together(q, p) && overlap(q.frame, p.frame)).map(layerOf);
      const above = touching.filter((l) => l >= now);
      const below = touching.filter((l) => l <= now);
      if (edit.to === "forward" && !above.length) refuse("Nothing it overlaps is in front of it");
      if (edit.to === "backward" && !below.length) refuse("Nothing it overlaps is behind it");
      const to = edit.to === "front" ? Math.max(now, ...band) + 1 : edit.to === "back" ? Math.min(now, ...band) - 1 : edit.to === "forward" ? Math.min(...above) + 1 : Math.max(...below) - 1;
      p.layer = bandLayer(p, Math.max(-LAYER_MAX, Math.min(LAYER_MAX, to)));
      store(spec, o);
      return true;
    }
    case "copy": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      if (ownDrawn(lib, o.part, p)) refuse(`This ${ownDrawn(lib, o.part, p)} belongs to the ${placeName(o.section)}, so it can't be copied`);
      const id = newId(o, p.entry);
      o.canvas.pieces.push({ ...structuredClone(p), id, frame: cleanFrame({ ...p.frame, x: p.frame.x + 2, y: p.frame.y + 2 }) });
      store(spec, o);
      return true;
    }
    case "settings": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      if (!isOwn(p.entry)) refuse("Edit this piece's words instead");
      const set = edit.settings;
      if (!set || (!set.hide?.length && !(set.labels && Object.keys(set.labels).length))) delete p.settings;
      else {
        if (set.hide && !set.hide.every((r) => /^\w+$/.test(r))) refuse("Unknown fact");
        if (set.labels && !Object.entries(set.labels).every(([r, w]) => /^\w+$/.test(r) && isSafeLabel(w))) refuse("A label needs 1 to 40 characters, with no < or >");
        const clean: PieceSettings = {};
        if (set.hide?.length) clean.hide = [...set.hide];
        if (set.labels && Object.keys(set.labels).length) clean.labels = { ...set.labels };
        p.settings = clean;
      }
      store(spec, o);
      return true;
    }
    case "phoneHide": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      if (edit.hide) p.phone = { ...p.phone, hide: true };
      else if (p.phone) {
        delete p.phone.hide;
        if (!Object.keys(p.phone).length) delete p.phone;
      }
      store(spec, o);
      return true;
    }
    case "reset": {
      const part = spec.parts[edit.slot.section]?.part;
      if (part) delete spec.layout?.canvases?.[canvasKey(part)];
      if (spec.layout?.canvases && !Object.keys(spec.layout.canvases).length) delete spec.layout.canvases;
      return true;
    }
    default:
      return refuse("It places its pieces freely already");
  }
}


