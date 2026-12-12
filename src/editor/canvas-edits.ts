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

import { CANVAS_ROW, canvasWidth, CANVAS_PIECES_MAX, LAYER_MAX, SPLITS, isSafeLabel, type LayoutSection, type PieceSettings, type SlotEntry } from "../spec/sections";
import { arrangementOf, EL_ENTRY, elementBox, elementMisfit, isElId, isOwn, misfit, slotKey, type LayoutSpec, type LibraryIndex, type Piece, type SlotDef } from "../spec/arrangement";
import { bandLayer, bottom, isPictureKind, PICTURE_START, canvasKey, CANVAS_NAME, isCanvasName, carried, cleanFrame, colsOf, inside, isPanel, layerOf, phoneOrder, pullUp, pushDown, together, type Canvas, type CanvasFrame, type CanvasPiece } from "../spec/canvas";
import { fits } from "../spec/scope";
import { CANT } from "./scope-words";
import { cleanSettings } from "./settings";
import type { DropTarget, Edit, Fine, PieceRef, SlotRef, ZoneOp } from "./edits";
import { sameTemplate, zoneTemplate, BODY_ZONES, CARD_COLS, cardZones, clearOfLive, columnWidths, holdIn, isLive, moveEdge, ZONE_MIN_COLS, ZONE_NAMES, ZONES, type BodyZone, type Zone } from "../spec/card";

export class CanvasRefused extends Error {}
const refuse = (reason: string): never => {
  throw new CanvasRefused(reason);
};

// A ref is on a canvas when its name is a canvas name and the part has that canvas, the buyer's
// or the library's. Slots of other parts share some of those names (an index part's "main", the
// post row's "mini" before L2d), so the name alone never decides.
const canvasOn = (spec: LayoutSpec, lib: LibraryIndex) => (r: SlotRef | undefined): boolean => {
  if (!r || !isCanvasName(r.slot)) return false;
  const part = spec.parts[r.section]?.part;
  return !!part && (!!spec.layout?.canvases?.[`${part}/${r.slot}`] || !!lib.canvases?.[`${part}/${r.slot}`]);
};
// What the buyer calls a canvas in a note.
export const placeName = (section: LayoutSection): string => (section === "navigation" ? "menu bar" : section === "header" ? "header" : section === "postRow" ? "post" : section === "index" ? "forum row" : section === "profile" ? "profile" : section === "topicList" ? "topic row" : section === "memberList" ? "member row" : section === "boardStats" ? "board stats" : "card");
const COPY_MAX = 19;
// A picture's shape, width over height, stays between a tall strip and a wide banner.
export const RATIO_MIN = 0.25;
export const RATIO_MAX = 4;

// One column's width at the design width, for a picture's height from its ratio.
// A column in px at the canvas's design width.
const colPx = (c: Canvas): number => canvasWidth(colsOf(c)) / colsOf(c);

// The section's own wrapper slots: what its canvas replaces. Buyer boxes (S32) stay slots.
// A card's zones (L2) replace the slots of its card template.
export function canvasSlots(lib: LibraryIndex, part: string, zone: string = CANVAS_NAME): [string, SlotDef][] {
  const card = lib.parts[part]?.card;
  const template = zone === CANVAS_NAME ? "wrapper" : card ? zoneTemplate(card, zone) : undefined;
  const rest = zone === CANVAS_NAME ? [] : (lib.parts[part]?.restSlots ?? []);
  return Object.entries(lib.parts[part]?.slots ?? {}).filter(([n, d]) => d.template === template && !/^box-/.test(n) && !d.page && !d.list && !rest.includes(n));
}
// A piece the part itself draws: a panel named by its slot, or a menu that opens (L1a-3). It
// belongs to its own canvas: it never moves to another place or copies.
function ownDrawn(lib: LibraryIndex, part: string, p: CanvasPiece): "panel" | "menu" | null {
  if (isPanel(p) && lib.parts[part]?.slots[p.id]) return "panel";
  if (lib.parts[part]?.openers?.includes(p.id) && (typeof p.entry === "string" ? p.entry : p.entry.kind) === p.id) return "menu";
  return null;
}

// Slots whose pieces may sit on the canvas: its own, and the lists its menus open (L1a-3).
const fitSlots = (lib: LibraryIndex, part: string, zone: string = CANVAS_NAME): [string, SlotDef][] =>
  zone === CANVAS_NAME ? Object.entries(lib.parts[part]?.slots ?? {}).filter(([n, d]) => d.template === "wrapper" && !/^box-/.test(n) && !d.page) : canvasSlots(lib, part, zone);

interface Open {
  key: string;
  part: string;
  section: LayoutSection;
  // "main", or a card's zone (L2).
  zone: string;
  canvas: Canvas;
}

// The canvas a section shows, made from its slots when it has none yet.
function open(spec: LayoutSpec, section: LayoutSection, lib: LibraryIndex, seen?: Fine, zone: string = CANVAS_NAME): Open {
  const part = spec.parts[section]?.part;
  if (!part) return refuse("There is no part here");
  const key = `${part}/${zone}`;
  const have = spec.layout?.canvases?.[key];
  if (!have && zone !== CANVAS_NAME && cardZones(spec.layout?.canvases, part).some((z) => sameTemplate(z, zone))) refuse(`The ${placeName(section)} has no ${ZONE_NAMES[zone as Zone]?.toLowerCase() ?? "such zone"}`);
  const made = have ?? (zone === CANVAS_NAME ? convert(spec, section, part, key, lib, seen) : convertCard(spec, section, part, zone, lib, seen));
  return { key, part, section, zone, canvas: structuredClone(made) };
}
// The canvas a piece ref or a target names.
const openRef = (spec: LayoutSpec, r: SlotRef, lib: LibraryIndex, seen?: Fine): Open => open(spec, r.section, lib, seen, r.slot);

// A card's slots to its zones (L2), all at once: every zone in the library's starting frames
// becomes a canvas. A slot piece goes to the zone the library starts it in, else to the zone of
// the first piece of its slot there, else the first zone. seen: the measured cells of the zone the
// first edit is in. Returns that zone's canvas; the others are stored.
function convertCard(spec: LayoutSpec, section: LayoutSection, part: string, zone: string, lib: LibraryIndex, seen?: Fine): Canvas {
  const zones = ZONES.filter((z) => lib.canvases?.[`${part}/${z}`] && sameTemplate(z, zone));
  if (!zones.length || !lib.parts[part]?.card) return refuse(`This ${placeName(section)} can't be placed freely yet`);
  if (!zones.includes(zone as Zone)) return refuse(`The ${placeName(section)} has no such zone`);
  const start = Object.fromEntries(zones.map((z) => [z, structuredClone(lib.canvases![`${part}/${z}`]!)])) as Record<Zone, Canvas>;
  // A zone with a panel (the Dossier post's header box) keeps the library's frames: the frame
  // can't measure a panel before the first edit, so measured pieces would leave their panel.
  const panelled = start[zone as Zone]?.pieces.some(isPanel);
  for (const m of panelled ? [] : (seen?.cells ?? [])) {
    const c = start[zone as Zone];
    const p = c.pieces.find((q) => q.id === m.id);
    const frame = cleanFrame({ x: m.cell.c - 1, y: m.cell.r - 1, w: m.cell.w, h: m.cell.h }, colsOf(c));
    if (p) p.frame = { ...frame, ...(isLive(p) ? { h: p.frame.h } : {}) };
  }
  const zoneOfPiece = (id: string) => zones.find((z) => start[z].pieces.some((p) => p.id === id));
  const out = Object.fromEntries(zones.map((z) => [z, [] as CanvasPiece[]])) as Record<Zone, CanvasPiece[]>;
  for (const [name, def] of canvasSlots(lib, part, zone)) {
    const pieces = arrangementOf(spec, section, def, name).pieces;
    const home = pieces.map((p) => zoneOfPiece(p.id)).find(Boolean) ?? def.default.map(zoneOfPiece).find(Boolean) ?? zones[0]!;
    for (const p of pieces) {
      if (isElId(p.id) || zones.some((z) => out[z].some((q) => q.id === p.id))) continue;
      const z = zoneOfPiece(p.id) ?? home;
      const st = start[z].pieces.find((q) => q.id === p.id);
      const low = Math.max(0, ...start[z].pieces.map((q) => bottom(q.frame)), ...out[z].map((q) => bottom(q.frame)));
      out[z].push({
        id: p.id,
        entry: structuredClone(p.entry),
        frame: st ? { ...st.frame } : cleanFrame({ x: 0, y: low, w: 12, h: 4 }, colsOf(start[z])),
        ...(st?.ratio ? { ratio: st.ratio } : {}),
        ...(p.block ? { block: p.block } : {}),
        ...(p.settings ? { settings: structuredClone(p.settings) } : {}),
        ...(p.hidden ? { hidden: true as const } : {}),
        ...(p.phone ? { phone: { ...p.phone } } : {}),
        ...(p.layer ? { layer: p.layer } : {}),
      });
    }
  }
  // The card's own elements (the date, the mini profile, the post text).
  for (const z of zones) for (const p of start[z].pieces) if (ownDrawn(lib, part, p) && !out[z].some((q) => q.id === p.id)) out[z].push(structuredClone(p));
  // A copy the library starts on the card stands for an element the part draws outside its slots
  // (Foundation board stats' line under its box): it comes along, so nothing drops away.
  for (const z of zones) for (const p of start[z].pieces) if (p.id.includes("~") && !zones.some((y) => out[y].some((q) => q.id === p.id))) out[z].push(structuredClone(p));
  for (const [name] of canvasSlots(lib, part, zone)) delete spec.layout?.boxes[slotKey(part, name)];
  spec.layout ??= { boxes: {} };
  spec.layout.canvases ??= {};
  for (const z of zones) if (z !== zone) spec.layout.canvases[`${part}/${z}`] = { pieces: out[z], ...(start[z].cols ? { cols: start[z].cols } : {}) };
  return { pieces: out[zone as Zone], ...(start[zone as Zone].cols ? { cols: start[zone as Zone].cols } : {}) };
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
    const frame = cleanFrame({ x: m.cell.c - 1, y: m.cell.r - 1, w: m.cell.w, h: m.cell.h }, colsOf(start));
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
  return { pieces: out, ...(start.cols ? { cols: start.cols } : {}) };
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
function fitsCanvas(lib: LibraryIndex, part: string, p: CanvasPiece, zone: string = CANVAS_NAME): string | null {
  if (ownDrawn(lib, part, p)) return null;
  const why = fitSlots(lib, part, zone).map(([, d]) => misfit(lib, d, p as unknown as Piece));
  return why.includes(null) ? null : (why[0] ?? "does not take it");
}

// A picture's rows from its columns, at the design width.
const ratioRows = (p: CanvasPiece, w: number, c: Canvas) => (p.ratio ? Math.max(1, Math.round((w * colPx(c)) / p.ratio / CANVAS_ROW)) : undefined);

// Moves a piece's corner, keeping its size. A panel takes what it carried before the move.
function place(o: Open, id: string, x: number, y: number): void {
  const p = find(o, id);
  const kids = isPanel(p) ? carried(o.canvas, id) : [];
  const was = p.frame;
  p.frame = cleanFrame({ ...was, x, y }, colsOf(o.canvas));
  // Never over a live piece or on its growing row (L2): it moves to the first row below.
  if (!kids.length) p.frame = clearOfLive(o.canvas, p.id, p.frame, isLive(p)).frame;
  const dx = p.frame.x - was.x;
  const dy = p.frame.y - was.y;
  for (const k of kids) {
    const c = find(o, k);
    c.frame = cleanFrame({ ...c.frame, x: c.frame.x + dx, y: c.frame.y + dy }, colsOf(o.canvas));
  }
  // A piece dropped over others goes on top of them, in its own band (R2).
  const under = o.canvas.pieces.filter((q) => q !== p && !q.hidden && !kids.includes(q.id) && isPanel(q) === isPanel(p) && together(q, p) && overlap(q.frame, p.frame)).map(layerOf);
  if (under.length && Math.max(...under) >= layerOf(p)) {
    p.layer = bandLayer(p, Math.max(...under) + 1);
    if (p.layer === 0 || (isPanel(p) && p.layer === -1)) delete p.layer;
  }
}

// A picture let go over a drawn shape fills it (Tracey, 2026-12-10): the picture takes the
// shape's frame and layer, the drawing becomes its frame, and the shape piece goes. The
// picture's own ratio gives way to the shape's.
function framedBy(o: Open, id: string): void {
  const p = find(o, id);
  const kind = typeof p.entry === "string" ? p.entry : p.entry.kind;
  if (!isPictureKind(kind) || isPanel(p)) return;
  const cx = p.frame.x + p.frame.w / 2;
  const cy = p.frame.y + p.frame.h / 2;
  const sh = o.canvas.pieces
    .filter((q) => q !== p && !q.hidden && (typeof q.entry === "string" ? q.entry : q.entry.kind).replace(/~\d+$/, "") === "shapecustom")
    .filter((q) => cx >= q.frame.x && cx <= q.frame.x + q.frame.w && cy >= q.frame.y && cy <= q.frame.y + q.frame.h)
    .sort((a, b) => layerOf(b) - layerOf(a))[0];
  if (!sh) return;
  p.frame = { ...sh.frame };
  delete p.ratio;
  if (sh.layer) p.layer = sh.layer;
  else delete p.layer;
  const rest = { ...(p.settings ?? {}) };
  delete rest.shape;
  const set = sh.settings?.shape ? { ...rest, shape: structuredClone(sh.settings.shape) } : rest;
  if (Object.keys(set).length) p.settings = set;
  else delete p.settings;
  o.canvas.pieces = o.canvas.pieces.filter((q) => q !== sh);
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
  const why = fitsCanvas(lib, o.part, p, o.zone);
  if (why) refuse(`The ${placeName(o.section)} ${why}`);
  if (o.canvas.pieces.length >= CANVAS_PIECES_MAX) refuse(`The ${placeName(o.section)} holds as many pieces as it can`);
  // Live words (the post text, the mini profile) sit only in a card's body columns (L2).
  if (isLive(p) && (o.zone === "top" || o.zone === "bottom") && !lib.parts[o.part]?.growBars?.includes(o.zone)) refuse(`The ${ZONE_NAMES[o.zone as Zone].toLowerCase()} is for short pieces. Put this in a column.`);
  const c = (target as Extract<DropTarget, { kind: "cell" }>).cell;
  p.frame = cleanFrame({ x: c.c - 1, y: c.r - 1, w: c.w, h: ratioRows(p, c.w, o.canvas) ?? c.h }, colsOf(o.canvas));
  p.frame = clearOfLive(o.canvas, p.id, p.frame, isLive(p)).frame;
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
    for (const name of [CANVAS_NAME, ...ZONES]) {
      const key = `${pick.part}/${name}`;
      const piece = spec.layout?.canvases?.[key]?.pieces.find((p) => p.id === `el:${address}`);
      if (piece) return { section, key, piece };
    }
  }
  return null;
}

// Why a library element can't go on this header, or null when it can: it must fit one of the
// header's spots by its macros, and never hold one of them (it would move inside itself).
function elementCanvasMisfit(spec: LayoutSpec, lib: LibraryIndex, address: string, part: string, zone: string = CANVAS_NAME): string | null {
  const slots = canvasSlots(lib, part, zone);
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
  const onCanvas = canvasOn(spec, lib);
  const piece = "piece" in edit ? edit.piece : undefined;
  const target = "target" in edit ? edit.target : undefined;
  // A library element on a canvas, moved, hidden or shown from outside it (F5c, K3).
  if (edit.t === "dropEl" || edit.t === "hideEl" || edit.t === "showEl") {
    const on = elementOnCanvas(spec, edit.el);
    if (edit.t === "dropEl" && onCanvas(edit.target.slot)) {
      if (edit.target.kind !== "cell") refuse(`Drop it on the ${placeName(edit.target.slot.section)} where it shows`);
      const t = edit.target as Extract<DropTarget, { kind: "cell" }>;
      const o = openRef(spec, t.slot, lib, t.fine);
      if (on && on.key === o.key) {
        place(o, `el:${edit.el}`, t.cell.c - 1, t.cell.r - 1);
        store(spec, o);
        return true;
      }
      if (!lib.elements) refuse("This library cannot move elements");
      const why = elementCanvasMisfit(spec, lib, edit.el, o.part, o.zone);
      if (why) refuse(why);
      if (o.canvas.pieces.length >= CANVAS_PIECES_MAX) refuse(`The ${placeName(o.section)} holds as many pieces as it can`);
      if (on) removeFrom(spec, on.key, `el:${edit.el}`);
      leaveBox(spec, edit.el);
      const p: CanvasPiece = { id: `el:${edit.el}`, entry: EL_ENTRY, frame: cleanFrame({ x: t.cell.c - 1, y: t.cell.r - 1, w: t.cell.w, h: t.cell.h }, colsOf(o.canvas)) };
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
  if (!onCanvas(piece) && !onCanvas(target?.slot) && !(edit.t === "reset" && onCanvas(edit.slot)) && edit.t !== "fit" && edit.t !== "zone") return false;
  switch (edit.t) {
    case "drop": {
      if (onCanvas(piece) && onCanvas(target!.slot)) {
        if (target!.kind !== "cell") refuse(`Drop it on the ${placeName(target!.slot.section)} where it shows`);
        const t = target as Extract<DropTarget, { kind: "cell" }>;
        if (piece!.section !== target!.slot.section || piece!.slot !== target!.slot.slot) {
          // From one canvas onto another (the menu bar and the header, L1, or one zone of a card
          // to another, L2): it keeps its id when the new canvas has none like it, and who sees it.
          const from = openRef(spec, piece!, lib);
          const p = find(from, piece!.id);
          const sameCard = piece!.section === target!.slot.section && sameTemplate(piece!.slot, target!.slot.slot);
          if (ownDrawn(lib, from.part, p) && !sameCard) refuse(`This ${ownDrawn(lib, from.part, p)} belongs to the ${placeName(from.section)}`);
          const o = openRef(spec, target!.slot, lib, t.fine);
          const id = idsOf(o).has(p.id) ? newId(o, p.entry) : p.id;
          // A piece keeps its own block on a canvas without one for its kind (F4).
          const kind = typeof p.entry === "string" ? p.entry : p.entry.kind;
          const own = canvasSlots(lib, o.part, o.zone).some(([, d]) => d.blocks[kind as keyof typeof d.blocks]);
          const home = canvasSlots(lib, from.part, from.zone).find(([, d]) => d.blocks[kind as keyof typeof d.blocks])?.[1];
          const block = p.block ?? (own ? undefined : home?.blocks[kind as keyof typeof home.blocks]);
          // Into another template (the mini profile's zone, L2d): its macros must work there.
          const toT = canvasSlots(lib, o.part, o.zone)[0]?.[1].template;
          const fromT = home?.template;
          if (block && toT && fromT && toT !== fromT && !isElId(p.id) && !fits(lib.scope ?? {}, block, toT, [fromT])) refuse(CANT);
          const moved: CanvasPiece = { ...structuredClone(p), id, ...(block ? { block } : {}) };
          delete moved.layer;
          delete moved.phone;
          from.canvas.pieces = from.canvas.pieces.filter((q) => q !== p);
          put(o, lib, moved, target!);
          store(spec, from);
          store(spec, o);
          return true;
        }
        const o = openRef(spec, piece!, lib, t.fine);
        place(o, piece!.id, t.cell.c - 1, t.cell.r - 1);
        framedBy(o, piece!.id);
        store(spec, o);
        return true;
      }
      if (onCanvas(target!.slot)) {
        // From a slot elsewhere onto the canvas: it leaves its old spot.
        const from = slotPiece(edit.piece);
        if (!from) refuse("That piece is gone");
        const o = openRef(spec, target!.slot, lib, target!.kind === "cell" ? target!.fine : undefined);
        // A piece keeps its own block on a header without one for its kind (as in slots, F4).
        const kind = typeof from!.entry === "string" ? from!.entry : from!.entry.kind;
        const home = lib.parts[spec.parts[edit.piece.section]?.part ?? ""]?.slots[edit.piece.slot];
        const own = canvasSlots(lib, o.part, o.zone).some(([, d]) => d.blocks[kind as keyof typeof d.blocks]);
        const block = from!.block ?? (own ? undefined : home?.blocks[kind as keyof typeof home.blocks]);
        const p: CanvasPiece = { id: newId(o, from!.entry), entry: structuredClone(from!.entry), frame: { x: 0, y: 0, w: 1, h: 1 }, ...(block ? { block } : {}), ...(from!.settings ? { settings: structuredClone(from!.settings) } : {}), ...(home?.who ? { who: home.who } : {}) };
        put(o, lib, p, target!);
        store(spec, o);
        run({ t: "remove", piece: edit.piece });
        return true;
      }
      // Off the canvas into a slot: it leaves the canvas.
      const o = openRef(spec, piece!, lib);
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
      const o = openRef(spec, edit.target.slot, lib, edit.target.kind === "cell" ? edit.target.fine : undefined);
      const entry = structuredClone(edit.entry);
      const kind = typeof entry === "string" ? entry : entry.kind;
      const start = PICTURE_START[kind];
      // A block that shows only to members or guests keeps that on the canvas (L1).
      const who = lib.scope?.[edit.block ?? ""]?.who;
      const settings = edit.settings ? cleanSettings(edit.settings, kind, refuse) : undefined;
      put(o, lib, { id: newId(o, entry), entry, frame: { x: 0, y: 0, w: 1, h: 1 }, ...(edit.block ? { block: edit.block } : {}), ...(settings ? { settings } : {}), ...(start ? { ratio: start.ratio } : {}), ...(who ? { who } : {}) }, edit.target);
      store(spec, o);
      return true;
    }
    case "resize": {
      const o = openRef(spec, edit.piece, lib, edit.fine);
      const p = find(o, edit.piece.id);
      const c = edit.c ?? p.frame.x + 1;
      const r = edit.r ?? p.frame.y + 1;
      let f = cleanFrame({ x: c - 1, y: r - 1, w: edit.w, h: edit.h }, colsOf(o.canvas));
      const rows = ratioRows(p, f.w, o.canvas);
      if (rows) f = cleanFrame({ ...f, h: rows }, colsOf(o.canvas));
      // A panel stops at the pieces it carries.
      if (isPanel(p)) {
        const kids = carried(o.canvas, p.id).map((k) => find(o, k).frame);
        if (kids.length && !kids.every((k) => inside(k, f))) {
          const x0 = Math.min(f.x, ...kids.map((k) => k.x));
          const y0 = Math.min(f.y, ...kids.map((k) => k.y));
          const x1 = Math.max(f.x + f.w, ...kids.map((k) => k.x + k.w));
          const y1 = Math.max(f.y + f.h, ...kids.map((k) => k.y + k.h));
          f = cleanFrame({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, colsOf(o.canvas));
        }
      }
      p.frame = f;
      store(spec, o);
      return true;
    }
    case "fit": {
      const pick = spec.parts[edit.section]?.part;
      if (!pick) return true;
      // The header's canvas, or each zone of a card that holds a piece to fit (L2).
      for (const name of [CANVAS_NAME, ...ZONES]) {
        if (!spec.layout?.canvases?.[`${pick}/${name}`]) continue; // nothing to fit
        const o = open(spec, edit.section, lib, undefined, name);
        let pieces = o.canvas.pieces;
        for (const { id, h } of edit.sizes) {
          const p = pieces.find((q) => q.id === id);
          // A live piece grows by itself, row and all.
          if (!p || isLive(p) || !Number.isInteger(h) || h <= p.frame.h) continue;
          const was = p.frame;
          pieces = pieces.map((q) => (q === p ? { ...q, frame: cleanFrame({ ...was, h }, colsOf(o.canvas)) } : q));
          pieces = pushDown(pieces, id, was);
        }
        o.canvas.pieces = pieces.map((q) => ({ ...q, frame: cleanFrame(q.frame, colsOf(o.canvas)) }));
        store(spec, o);
      }
      return true;
    }
    case "who": {
      const o = openRef(spec, edit.piece, lib);
      const p = find(o, edit.piece.id);
      if (isPanel(p)) refuse("A panel shows to everyone");
      if ((p.who ?? null) === edit.who) refuse("It shows to them already");
      if (edit.who) p.who = edit.who;
      else delete p.who;
      store(spec, o);
      return true;
    }
    case "ratio": {
      const o = openRef(spec, edit.piece, lib);
      const p = find(o, edit.piece.id);
      if (isPanel(p)) refuse("A panel takes its shape from its frame");
      const was = p.frame;
      if (edit.ratio === null) delete p.ratio;
      else if (!(edit.ratio >= RATIO_MIN && edit.ratio <= RATIO_MAX)) refuse("That shape is too narrow or too wide");
      else p.ratio = edit.ratio;
      const rows = ratioRows(p, was.w, o.canvas);
      if (rows) {
        p.frame = cleanFrame({ ...was, h: rows }, colsOf(o.canvas));
        o.canvas.pieces = pushDown(o.canvas.pieces, p.id, was).map((q) => ({ ...q, frame: cleanFrame(q.frame, colsOf(o.canvas)) }));
      }
      store(spec, o);
      return true;
    }
    case "remove": {
      const o = openRef(spec, edit.piece, lib);
      const p = find(o, edit.piece.id);
      // Jcink needs the post text and signature on every post (plan item 6).
      if (p.id === "post" && o.zone !== CANVAS_NAME) refuse("Jcink needs the post text on every post, so it stays");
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
      const o = openRef(spec, edit.piece, lib);
      const p = find(o, edit.piece.id);
      if (edit.t === "hide") p.hidden = true;
      else delete p.hidden;
      store(spec, o);
      return true;
    }
    case "layer": {
      const o = openRef(spec, edit.piece, lib);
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
      const o = openRef(spec, edit.piece, lib);
      const p = find(o, edit.piece.id);
      if (ownDrawn(lib, o.part, p)) refuse(`This ${ownDrawn(lib, o.part, p)} belongs to the ${placeName(o.section)}, so it can't be copied`);
      const id = newId(o, p.entry);
      o.canvas.pieces.push({ ...structuredClone(p), id, frame: cleanFrame({ ...p.frame, x: p.frame.x + 2, y: p.frame.y + 2 }, colsOf(o.canvas)) });
      store(spec, o);
      return true;
    }
    case "settings": {
      const o = openRef(spec, edit.piece, lib);
      const p = find(o, edit.piece.id);
      if (!isOwn(p.entry)) refuse("Edit this piece's words instead");
      const clean = cleanSettings(edit.settings, typeof p.entry === "string" ? p.entry : p.entry.kind, refuse);
      if (clean) p.settings = clean;
      else delete p.settings;
      store(spec, o);
      return true;
    }
    case "phoneHide": {
      const o = openRef(spec, edit.piece, lib);
      const p = find(o, edit.piece.id);
      if (edit.hide) p.phone = { ...p.phone, hide: true };
      else if (p.phone) {
        delete p.phone.hide;
        if (!Object.keys(p.phone).length) delete p.phone;
      }
      store(spec, o);
      return true;
    }
    case "phoneOrder": {
      // A canvas's phone stack is its reading order (phoneOrder), and a piece's own place on
      // top (phone.order), as a slot's (F9).
      const o = openRef(spec, edit.piece, lib);
      const p = find(o, edit.piece.id);
      if (p.phone?.hide) refuse("It does not show on phones");
      const byId = new Map(o.canvas.pieces.map((q) => [q.id, q]));
      const stack = phoneOrder(o.canvas).filter((id) => !byId.get(id)!.phone?.hide);
      const i = stack.indexOf(p.id);
      const j = edit.dir === "up" ? i - 1 : i + 1;
      if (j < 0 || j >= stack.length) refuse(edit.dir === "up" ? "It is first on phones already" : "It is last on phones already");
      [stack[i], stack[j]] = [stack[j]!, stack[i]!];
      const plainCanvas = { ...o.canvas, pieces: o.canvas.pieces.map((q) => ({ ...q, ...(q.phone ? { phone: { ...(q.phone.hide ? { hide: true as const } : {}) } } : {}) })) };
      const plain = phoneOrder(plainCanvas).filter((id) => !byId.get(id)!.phone?.hide);
      const same = plain.every((id, k) => stack[k] === id);
      for (const q of o.canvas.pieces) {
        const at = stack.indexOf(q.id);
        const rule = { ...(q.phone?.hide ? { hide: true as const } : {}), ...(!same && at >= 0 ? { order: at } : {}) };
        if (rule.hide || rule.order !== undefined) q.phone = rule;
        else delete q.phone;
      }
      store(spec, o);
      return true;
    }
    case "split": {
      // A bundle piece (Last post) splits into its parts side by side in its own cells.
      const o = openRef(spec, edit.piece, lib);
      const p = find(o, edit.piece.id);
      const parts = typeof p.entry === "string" ? (SPLITS as Record<string, string[]>)[p.entry] : undefined;
      if (!parts) refuse("This piece does not split");
      const takes = new Set(canvasSlots(lib, o.part, o.zone).flatMap(([, d]) => d.kinds as string[]));
      const held = idsOf(o);
      const fresh = parts!.filter((k) => takes.has(k) && !held.has(k));
      if (!fresh.length) refuse("Nothing to split into here");
      if (p.frame.w < fresh.length) refuse(`Make it at least ${fresh.length} columns wide first`);
      const w = Math.floor(p.frame.w / fresh.length);
      const made: CanvasPiece[] = fresh.map((k, n) => ({
        id: k,
        entry: k as SlotEntry,
        frame: { ...p.frame, x: p.frame.x + n * w, w: n === fresh.length - 1 ? p.frame.w - n * w : w },
        ...(p.layer ? { layer: p.layer } : {}),
        ...(p.phone?.hide ? { phone: { hide: true as const } } : {}),
      }));
      o.canvas.pieces.splice(o.canvas.pieces.indexOf(p), 1, ...made);
      store(spec, o);
      return true;
    }
    case "zone":
      zoneEdit(spec, edit.section, edit.op, lib);
      return true;
    case "reset": {
      const part = spec.parts[edit.slot.section]?.part;
      if (part) for (const name of [CANVAS_NAME, ...ZONES]) delete spec.layout?.canvases?.[`${part}/${name}`];
      if (spec.layout?.canvases && !Object.keys(spec.layout.canvases).length) delete spec.layout.canvases;
      return true;
    }
    default:
      return refuse("It places its pieces freely already");
  }
}



// A card's zones (L2c). The card is converted first when it is not yet. Body columns keep their
// names (a zone's box in the template stays with its pieces), print in name order and fill the
// card's 48 columns.
const NEW_ZONE_ROWS = 5;
function zoneEdit(spec: LayoutSpec, section: LayoutSection, op: ZoneOp, lib: LibraryIndex): void {
  const part = spec.parts[section]?.part;
  if (!part || !lib.parts[part]?.card) return refuse(`This ${placeName(section)} has no zones`);
  if (!cardZones(spec.layout?.canvases, part).some((z) => z !== "mini")) {
    const first = ZONES.find((z) => z !== "mini" && lib.canvases?.[`${part}/${z}`]);
    if (!first) return refuse(`This ${placeName(section)} can't be placed freely yet`);
    store(spec, open(spec, section, lib, undefined, first));
  }
  const all = spec.layout!.canvases!;
  const key = (z: Zone) => `${part}/${z}`;
  const cols = BODY_ZONES.filter((z) => all[key(z)]);
  const widths = columnWidths(all, part);
  const setWidths = (names: BodyZone[], w: number[]) => names.forEach((z, i) => (all[key(z)] = holdIn(all[key(z)]!, w[i]!)));
  switch (op.op) {
    case "addColumn": {
      if (cols.length >= BODY_ZONES.length) return refuse(`A ${placeName(section)} has at most ${BODY_ZONES.length} columns`);
      const widest = widths.indexOf(Math.max(...widths));
      const half = Math.floor(widths[widest]! / 2);
      if (half < ZONE_MIN_COLS) return refuse("No column is wide enough to share");
      const free = BODY_ZONES.filter((z) => !all[key(z)]);
      // After the last column when a name is free there, else before the first.
      const last = cols[cols.length - 1];
      const name = free.find((z) => !last || z > last) ?? free[0]!;
      all[key(name)] = { pieces: [], height: NEW_ZONE_ROWS };
      const names = BODY_ZONES.filter((z) => all[key(z)]);
      const w = names.map((z) => (z === name ? half : z === cols[widest] ? widths[widest]! - half : widths[cols.indexOf(z)]!));
      setWidths(names, w);
      return;
    }
    case "removeColumn": {
      const i = cols.indexOf(op.zone as BodyZone);
      if (i < 0) return refuse("That column is gone");
      if (cols.length === 1) return refuse(`A ${placeName(section)} needs at least one column`);
      // Its pieces go to the column beside it (the one before, or the next for the first), under
      // what is there.
      const to = cols[i > 0 ? i - 1 : 1]!;
      const from = all[key(cols[i]!)]!;
      const into = all[key(to)]!;
      if (from.pieces.some((p) => into.pieces.some((q) => q.id === p.id))) return refuse("The column beside it holds the same piece");
      const low = Math.max(0, ...into.pieces.map((q) => bottom(q.frame)));
      const top = Math.min(...from.pieces.map((p) => p.frame.y), Infinity);
      into.pieces = [...into.pieces, ...from.pieces.map((p) => ({ ...p, frame: { ...p.frame, y: p.frame.y - (Number.isFinite(top) ? top : 0) + low } }))];
      delete all[key(cols[i]!)];
      const names = cols.filter((_z, k) => k !== i);
      setWidths(names, names.map((z) => widths[cols.indexOf(z)]! + (z === to ? widths[i]! : 0)));
      return;
    }
    case "width": {
      const i = cols.indexOf(op.zone as BodyZone);
      if (i < 0) return refuse("That column is gone");
      if (cols.length === 1) return refuse(`One column fills the ${placeName(section)}`);
      const by = Math.round(op.cols) - widths[i]!;
      // The edge on its right moves, or on its left for the last column.
      const w = i < cols.length - 1 ? moveEdge(widths, i, by) : moveEdge(widths, i - 1, -by);
      if (w.every((x, k) => x === widths[k])) return refuse(`Each column is at least ${ZONE_MIN_COLS} of ${CARD_COLS} wide`);
      setWidths(cols, w);
      return;
    }
    case "bar": {
      const k = key(op.bar);
      if (op.show) {
        if (all[k]) return refuse("It shows already");
        all[k] = { pieces: [], height: NEW_ZONE_ROWS };
        return;
      }
      const bar = all[k];
      if (!bar) return refuse("It is hidden already");
      if (bar.pieces.some((p) => !p.hidden)) return refuse(`Move its pieces out first: only an empty ${ZONE_NAMES[op.bar].toLowerCase()} can be hidden`);
      delete all[k];
      return;
    }
  }
}
