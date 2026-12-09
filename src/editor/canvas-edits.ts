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
import { arrangementOf, isElId, isOwn, misfit, slotKey, type LayoutSpec, type LibraryIndex, type Piece, type SlotDef } from "../spec/arrangement";
import { bandLayer, bottom, canvasKey, CANVAS_NAME, carried, cleanFrame, inside, isPanel, layerOf, pushDown, type Canvas, type CanvasFrame, type CanvasPiece } from "../spec/canvas";
import type { DropTarget, Edit, Fine, PieceRef, SlotRef } from "./edits";

export class CanvasRefused extends Error {}
const refuse = (reason: string): never => {
  throw new CanvasRefused(reason);
};

const onCanvas = (r: SlotRef | undefined): boolean => r?.slot === CANVAS_NAME;
const COPY_MAX = 19;
// One column's width at the design width, for a picture's height from its ratio.
const COL_PX = CANVAS_DESIGN_WIDTH / CANVAS_COLS;

// The section's own wrapper slots: what its canvas replaces. Buyer boxes (S32) stay slots.
export function canvasSlots(lib: LibraryIndex, part: string): [string, SlotDef][] {
  return Object.entries(lib.parts[part]?.slots ?? {}).filter(([n, d]) => d.template === "wrapper" && !/^box-/.test(n));
}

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
  if (!base) return refuse("This header can't be placed freely yet");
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
      });
    }
  }
  // Panels the part draws around a slot (the Arched window's plate) are no slot's pieces.
  for (const p of start.pieces) if (isPanel(p) && lib.parts[part]?.slots[p.id] && !out.some((q) => q.id === p.id)) out.push(structuredClone(p));
  // The slots' own boxes give way to the canvas.
  for (const [name] of canvasSlots(lib, part)) delete spec.layout?.boxes[slotKey(part, name)];
  return { pieces: out };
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
  if (isPanel(p) && lib.parts[part]?.slots[p.id]) return null;
  const why = canvasSlots(lib, part).map(([, d]) => misfit(lib, d, p as unknown as Piece));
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
}

const idsOf = (o: Open) => new Set(o.canvas.pieces.map((p) => p.id));

// A new piece's id: its kind for the library's own (a copy kind~2 and on), c1 and on for the
// buyer's own pieces.
function newId(o: Open, entry: SlotEntry): string {
  const taken = idsOf(o);
  if (isOwn(entry)) {
    if (!taken.has(entry)) return entry;
    for (let n = 2; n <= COPY_MAX; n++) if (!taken.has(`${entry}~${n}`)) return `${entry}~${n}`;
    return refuse("The header has this piece as many times as it can");
  }
  for (let n = 1; n <= CANVAS_PIECES_MAX; n++) if (!taken.has(`c${n}`)) return `c${n}`;
  return refuse("The header holds as many pieces as it can");
}

function put(o: Open, lib: LibraryIndex, p: CanvasPiece, target: DropTarget): void {
  if (target.kind !== "cell") refuse("Drop it on the header where it shows");
  const why = fitsCanvas(lib, o.part, p);
  if (why) refuse(`The header ${why}`);
  if (o.canvas.pieces.length >= CANVAS_PIECES_MAX) refuse("The header holds as many pieces as it can");
  const c = (target as Extract<DropTarget, { kind: "cell" }>).cell;
  p.frame = cleanFrame({ x: c.c - 1, y: c.r - 1, w: c.w, h: ratioRows(p, c.w) ?? c.h });
  p.layer = bandLayer(p, Math.max(-1, ...o.canvas.pieces.filter((q) => !q.hidden && !isPanel(q) && overlap(q.frame, p.frame)).map(layerOf)) + 1);
  if (p.layer === 0 || (isPanel(p) && p.layer === -1)) delete p.layer;
  o.canvas.pieces.push(p);
}

const overlap = (a: CanvasFrame, b: CanvasFrame) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

// What a piece in a slot is, for a drop from elsewhere onto a canvas.
export type SlotPieceOf = (ref: PieceRef) => Piece | null;

// True when the edit belongs to a canvas (and was applied to spec). run: applyEdit's own step,
// for the half of a move that lands in or leaves a slot.
export function canvasEdit(spec: LayoutSpec, edit: Edit, lib: LibraryIndex, run: (e: Edit) => void, slotPiece: SlotPieceOf): boolean {
  const piece = "piece" in edit ? edit.piece : undefined;
  const target = "target" in edit ? edit.target : undefined;
  if (!onCanvas(piece) && !onCanvas(target?.slot) && !(edit.t === "reset" && onCanvas(edit.slot)) && edit.t !== "fit") return false;
  switch (edit.t) {
    case "drop": {
      if (onCanvas(piece) && onCanvas(target!.slot)) {
        if (piece!.section !== target!.slot.section) refuse("It stays in its own header");
        if (target!.kind !== "cell") refuse("Drop it on the header where it shows");
        const t = target as Extract<DropTarget, { kind: "cell" }>;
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
        const p: CanvasPiece = { id: newId(o, from!.entry), entry: structuredClone(from!.entry), frame: { x: 0, y: 0, w: 1, h: 1 }, ...(from!.block ? { block: from!.block } : {}), ...(from!.settings ? { settings: structuredClone(from!.settings) } : {}) };
        put(o, lib, p, target!);
        store(spec, o);
        run({ t: "remove", piece: edit.piece });
        return true;
      }
      // Off the canvas into a slot: it leaves the canvas.
      const o = open(spec, piece!.section, lib);
      const p = find(o, piece!.id);
      if (isPanel(p) && lib.parts[o.part]?.slots[p.id]) refuse("This panel belongs to the header");
      o.canvas.pieces = o.canvas.pieces.filter((q) => q !== p);
      store(spec, o);
      run({ t: "add", entry: p.entry, ...(p.block ? { block: p.block } : {}), target: target! });
      return true;
    }
    case "add": {
      const o = open(spec, edit.target.slot.section, lib, edit.target.kind === "cell" ? edit.target.fine : undefined);
      const entry = structuredClone(edit.entry);
      put(o, lib, { id: newId(o, entry), entry, frame: { x: 0, y: 0, w: 1, h: 1 }, ...(edit.block ? { block: edit.block } : {}) }, edit.target);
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
    case "remove": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      o.canvas.pieces = o.canvas.pieces.filter((q) => q !== p);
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
      const to = edit.to === "front" ? Math.max(now, ...band) + 1 : edit.to === "back" ? Math.min(now, ...band) - 1 : edit.to === "forward" ? now + 1 : now - 1;
      p.layer = bandLayer(p, Math.max(-LAYER_MAX, Math.min(LAYER_MAX, to)));
      store(spec, o);
      return true;
    }
    case "copy": {
      const o = open(spec, edit.piece.section, lib);
      const p = find(o, edit.piece.id);
      if (isPanel(p) && lib.parts[o.part]?.slots[p.id]) refuse("This panel belongs to the header, so it can't be copied");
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
      return refuse("The header places its pieces freely already");
  }
}


