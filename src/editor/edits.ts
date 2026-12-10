// The one function that changes a spec's layout (editor rebuild, plan section 3 "Edits").
//
// applyEdit is pure: it copies the spec, fills in a slot's default pieces the first time an
// edit touches it, applies the edit, then checks every rule (src/spec/arrangement.ts) on each
// component it touched. Any break refuses the whole edit, and the input stays as it was.
// A slot that ends up equal to the part's default is left out again, so library updates reach it.
// Boxes live in spec.layout.boxes (spec version 3). Pieces taken off the page stay in their box
// with hidden: true (Hide and Show). Pieces may overlap in a grid: layers decide which draws on
// top (free placement F3). A piece may move to any box whose template its block fits, and be
// copied (F4, plan 5.3): checkLayout holds the scope rules, scope-words.ts says why not.
//
// Runs in the browser: no zod, no Node imports.

import { isPageRefusal, runPage, type PageEdit } from "./page-edits";
import { BLOCK_KINDS, OWN_PIECE_NAMES, CELL_ALIGNS, GRID_COLS_MAX, LAYER_MAX, GRID_GAP_MAX, GRID_ROW_MIN_MAX, GRID_ROWS_MAX, SPLITS, isSafeHref, isSafeLabel, isSafeText, type CellAlign, type GridCell, type LayoutSection, type PieceSettings, type SlotEntry } from "../spec/sections";
import { cleanCell, overlaps, PLAIN_GRID } from "../render/grid";
import {
  allPieces,
  arrangementOf,
  boxOf,
  checkLayout,
  componentOf,
  componentSlots,
  splitDrawn,
  defaultArrangement,
  elementBox,
  elementMisfit,
  EL_ENTRY,
  isElId,
  isOwn,
  kindOf,
  nextCustomId,
  misfit,
  nextOwnId,
  pieceBlock,
  placeCells,
  readingOrder,
  slotKey,
  startGrid,
  storeBox,
  type GridBox,
  type LayoutSpec,
  type LibraryIndex,
  type PartPick,
  type Piece,
  type PieceId,
  type SlotArrangement,
  type SlotDef,
  withBuyerBoxes,
} from "../spec/arrangement";
import { briefOf, CANT, reasonFor } from "./scope-words";
import { canvasEdit, CanvasRefused } from "./canvas-edits";

export interface SlotRef {
  section: LayoutSection;
  slot: string;
}
export interface PieceRef extends SlotRef {
  id: PieceId;
}
// Fine rows (true drag and drop T2): the first drag in a box that has no fine rows yet carries
// where every piece in it sits now, in FINE_ROW px rows, measured by the frame. applyEdit turns
// the box fine with those cells, then places the piece, as one edit, so nothing jumps.
export interface Fine {
  rows: number; // the box's height in fine rows
  cells: { id: PieceId; cell: GridCell }[];
}
export type DropTarget = { kind: "insert"; slot: SlotRef; index: number } | { kind: "cell"; slot: SlotRef; cell: GridCell; fine?: Fine };

export type Edit =
  | { t: "drop"; piece: PieceRef; target: DropTarget }
  | { t: "add"; entry: SlotEntry; block?: string; target: DropTarget }
  | { t: "copy"; piece: PieceRef }
  | { t: "resize"; piece: PieceRef; w: number; h: number; c?: number; r?: number; fine?: Fine }
  | { t: "align"; piece: PieceRef; x?: CellAlign; y?: CellAlign }
  | { t: "remove"; piece: PieceRef }
  | { t: "hide"; piece: PieceRef }
  | { t: "show"; piece: PieceRef }
  | { t: "layer"; piece: PieceRef; to: "front" | "back" | "forward" | "backward" }
  // Phones only (F9): hide a piece there, or move it up or down the phone stack.
  | { t: "phoneHide"; piece: PieceRef; hide: boolean }
  | { t: "phoneOrder"; piece: PieceRef; dir: "up" | "down" }
  | { t: "freeUp"; slot: SlotRef }
  | { t: "lineUp"; slot: SlotRef }
  | { t: "finer"; slot: SlotRef }
  | { t: "split"; piece: PieceRef }
  | { t: "settings"; piece: PieceRef; settings: PieceSettings | null }
  | { t: "box"; slot: SlotRef; box: Partial<GridBox> }
  | { t: "reset"; slot: SlotRef }
  // A library element (F5c): moved into a spot, hidden where it sits, or shown again.
  | { t: "dropEl"; el: string; target: DropTarget }
  // A canvas's text pieces whose words need more rows (canvas plan): measured by the frame.
  | { t: "fit"; section: LayoutSection; sizes: { id: PieceId; h: number }[] }
  // A canvas picture's shape: width over height, or null for the frame's own (K3, C10).
  | { t: "ratio"; piece: PieceRef; ratio: number | null }
  // Who sees a canvas piece (L1): members, guests, or everyone (null).
  | { t: "who"; piece: PieceRef; who: "member" | "guest" | null }
  // A card's zones (L2c): add or remove a body column, set a column's width (its edge with the
  // next column moves), or show or hide a bar.
  | { t: "zone"; section: LayoutSection; op: ZoneOp }
  | { t: "hideEl"; el: string }
  | { t: "showEl"; el: string }
  // The page (F6): src/editor/page-edits.ts.
  | PageEdit;

export type ZoneOp = { op: "addColumn" } | { op: "removeColumn"; zone: string } | { op: "width"; zone: string; cols: number } | { op: "bar"; bar: "top" | "bottom"; show: boolean };

export type EditableSpec = LayoutSpec;
export type EditResult<S extends EditableSpec = EditableSpec> = { ok: true; spec: S; notes: string[] } | { ok: false; reason: string };

class Refused extends Error {}
const refuse = (reason: string): never => {
  throw new Refused(reason);
};

// A piece's name in plain words, for notes and the panel ("Link \"Rules\"").
export function pieceName(p: { entry: SlotEntry }): string {
  const e = p.entry;
  if (typeof e === "string") return (BLOCK_KINDS as Record<string, string>)[e] ?? OWN_PIECE_NAMES[e] ?? e;
  if (e.kind === "link") return `Link "${e.label}"`;
  if (e.kind === "fact") return `Fact "${e.label}"`;
  return "Your words";
}

export function applyEdit<S extends EditableSpec>(spec: S, edit: Edit, lib: LibraryIndex): EditResult<S> {
  const next = structuredClone(spec);
  const notes: string[] = [];
  const touched = new Set<string>();
  try {
    // Buyer boxes are slots of the header pick (S32), so the index holds them too.
    run(next, edit, withBuyerBoxes(next, lib), notes, touched);
  } catch (e) {
    if (e instanceof Refused || e instanceof CanvasRefused || isPageRefusal(e)) return { ok: false, reason: e.message };
    throw e;
  }
  const errors = checkLayout(next, lib, touched);
  if (errors.length) return { ok: false, reason: errors[0]! };
  return { ok: true, spec: next, notes };
}

// ---------- Slots ----------

// The spot a "slot:<part>/<slot>" box key names, or null for other boxes.
function slotRefOf(spec: EditableSpec, lib: LibraryIndex, key: string): SlotRef | null {
  const m = /^slot:([^/]+)\/([\w-]+)$/.exec(key);
  if (!m) return null;
  const section = lib.parts[m[1]!]?.section;
  return section && spec.parts[section]?.part === m[1] ? { section, slot: m[2]! } : null;
}

// Changes the pieces of an element box ("el:<address>"). An empty box goes.
function storeElBox(spec: EditableSpec, key: string, change: (pieces: Piece[]) => Piece[]): void {
  const pieces = change(spec.layout?.boxes[key]?.pieces ?? []);
  storeBox(spec, key, pieces.length ? { pieces } : null);
}

interface Open {
  spec: EditableSpec;
  ref: SlotRef;
  pick: PartPick;
  def: SlotDef;
  a: SlotArrangement;
  component: string;
  lib: LibraryIndex;
}

function open(spec: EditableSpec, ref: SlotRef, lib: LibraryIndex, touched: Set<string>): Open {
  const pick = spec.parts[ref.section];
  const def = pick && lib.parts[pick.part]?.slots[ref.slot];
  if (!pick || !def) return refuse(`There is no spot "${ref.slot}" here`);
  const component = componentOf(ref.section, def.template);
  touched.add(component);
  return { spec, ref, pick, def, a: structuredClone(arrangementOf(spec, ref.section, def, ref.slot)), component, lib };
}

// A grid: visible pieces in reading order, hidden ones last (they keep their cell, so Show puts
// them back where they were). A flow keeps its order, hidden pieces where they stood.
function save(s: Open): void {
  const a = s.a;
  if (a.grid) {
    const seen = a.pieces.filter((p) => !p.hidden).sort((x, y) => readingOrder(x.cell!, y.cell!));
    a.pieces = [...seen, ...a.pieces.filter((p) => p.hidden)];
  }
  for (const p of a.pieces) if (p.layer === 0) delete p.layer;
  storeBox(s.spec, slotKey(s.pick.part, s.ref.slot), JSON.stringify(a) === JSON.stringify(defaultArrangement(s.def)) ? null : a);
}

// The first drop or resize in a flow box that is not lined turns it into a grid from the
// library's layout (R1), as part of the same edit, so one Undo brings the flow back.
function ensureGrid(s: Open): void {
  if (s.a.grid) return;
  if (s.a.lined) refuse("This spot keeps its pieces in a line. Turn on Place freely first.");
  s.a = startGrid(s.a, s.def);
}

// Turns the box's rows fine (T2) with the cells the frame measured. Columns stay. A piece the
// frame did not measure keeps its cell. A box already fine ignores it.
function makeFine(s: Open, fine: Fine | undefined): void {
  const g = s.a.grid;
  if (!fine || !g || g.fine) return;
  if (!(Number.isInteger(fine.rows) && fine.rows >= 1 && fine.rows <= GRID_ROWS_MAX)) refuse("That place is outside the grid");
  for (const p of s.a.pieces) {
    const m = fine.cells.find((x) => x.id === p.id)?.cell;
    if (!p.cell || !m) continue;
    const r = Math.round(m.r);
    const h = Math.round(m.h);
    if (!(r >= 1 && h >= 1 && r + h - 1 <= GRID_ROWS_MAX)) refuse("That place is outside the grid");
    p.cell = { ...p.cell, r, h };
  }
  s.a.grid = { ...g, rows: fine.rows, fine: true };
}

const bottomOf = (pieces: Piece[]) => pieces.reduce((m, p) => (p.cell && !p.hidden ? Math.max(m, p.cell.r + p.cell.h - 1) : m), 0);

const sameSlot = (a: SlotRef, b: SlotRef) => a.section === b.section && a.slot === b.slot;

function find(s: Open, id: PieceId): { list: "pieces" | "held"; i: number; piece: Piece } {
  const i = s.a.pieces.findIndex((p) => p.id === id);
  if (i < 0) return refuse(`That piece is not in this spot`);
  const piece = s.a.pieces[i]!;
  return { list: piece.hidden ? "held" : "pieces", i, piece };
}

// The pieces phones show, in the order they stack there: their phone place, else reading order.
function phoneStack(pieces: Piece[]): Piece[] {
  const shown = pieces.filter((p) => !p.hidden && !p.phone?.hide);
  return shown.map((p, i) => ({ p, k: p.phone?.order ?? i, i })).sort((a, b) => a.k - b.k || a.i - b.i).map((x) => x.p);
}
// Store a phone stack: every piece gets its place, or none when the stack is the reading order.
function setPhoneOrder(pieces: Piece[], stack: Piece[]): void {
  const plain = stack.every((p, i) => p === pieces.filter((x) => !x.hidden && !x.phone?.hide)[i]);
  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i]!;
    const at = stack.indexOf(p);
    const rule = { ...(p.phone?.hide ? { hide: true as const } : {}), ...(!plain && at >= 0 ? { order: at } : {}) };
    const next = { ...p };
    if (rule.hide || rule.order !== undefined) next.phone = rule;
    else delete next.phone;
    pieces[i] = next;
    const k = stack.indexOf(p);
    if (k >= 0) stack[k] = next;
  }
}

function take(s: Open, id: PieceId): Piece {
  const at = find(s, id);
  s.a.pieces.splice(at.i, 1);
  const { cell: _cell, hidden: _h, layer: _l, phone, ...piece } = at.piece;
  // A place in the phone stack belongs to the box it leaves. Hidden on phones stays.
  return phone?.hide ? { ...piece, phone: { hide: true } } : piece;
}

// Puts a piece at a target. Insert: in a flow, before the index-th piece on the page. Cell: in a
// grid (a flow becomes one first). Pieces under it stay, and it draws on top of them.
function put(s: Open, piece: Piece, target: DropTarget): void {
  if (s.a.pieces.some((p) => p.id === piece.id)) refuse(`${pieceName(piece)} is already in this spot`);
  const why = isElId(piece.id) ? elementRefusal(s, piece.id.slice(3)) : refusal(s.lib, s.def, piece);
  if (why) refuse(why);
  if (target.kind === "insert") {
    if (s.a.grid) refuse("This spot places pieces freely. Drop it on the cells.");
    const seen = s.a.pieces.filter((p) => !p.hidden);
    const index = Math.max(0, Math.min(seen.length, Math.round(target.index)));
    const at = index < seen.length ? s.a.pieces.indexOf(seen[index]!) : s.a.pieces.length;
    s.a.pieces.splice(at, 0, piece);
    return;
  }
  ensureGrid(s);
  makeFine(s, target.fine);
  const cell = cleanCell(target.cell, s.a.grid!.cols);
  const t = target.cell;
  if (!cell || cell.c !== t.c || cell.w !== t.w || cell.r !== t.r || cell.h !== t.h || cell.r + cell.h - 1 > GRID_ROWS_MAX) return refuse("That place is outside the grid");
  const layer = coverLayer(s.a.pieces, cell);
  s.a.pieces.push({ ...piece, cell, ...(layer ? { layer } : {}) });
}

// Null when a library element fits the slot. Otherwise one short sentence for the buyer.
function elementRefusal(s: Open, address: string): string | null {
  const why = elementMisfit(s.spec, s.lib, address, s.pick.part, s.ref.slot, s.def);
  if (!why) return null;
  if (why.startsWith("cannot go in")) return reasonFor({ fits: s.lib.elements?.[address.replace(/~\d{1,2}@/, "@")]?.fits ?? [] }, s.def.template);
  if (why.startsWith("stays in")) return `${CANT} It stays with the rest of its template.`;
  if (why === "cannot move inside itself") return `${CANT} That spot is inside it.`;
  if (why.startsWith("is read by a script")) return `${CANT} The skin's script looks for it where it is.`;
  return `${CANT} This part stays where it is.`;
}

// Null when the piece fits the slot. Otherwise one short sentence for the buyer.
export function refusal(lib: LibraryIndex, def: SlotDef, p: Piece): string | null {
  if (!misfit(lib, def, p)) return null;
  const block = pieceBlock(def, p);
  const s = block ? lib.scope?.[block] : undefined;
  if (!s) return `${CANT} This spot does not take ${pieceName(p)}.`;
  return reasonFor(briefOf(s), def.template);
}

// The pieces of a component as the spec holds them now, less one piece being moved.
function componentPieces(s: Open, except?: { slot: SlotRef; id: PieceId }): Piece[] {
  const places = componentSlots(s.spec, s.lib).get(s.component) ?? [];
  return places.flatMap((p) => p.arrangement.pieces.filter((x) => !(except && sameSlot(p, except.slot) && x.id === except.id)));
}

// A piece moving from one slot to another. It prints with the target part's block for its kind
// when there is one, else it keeps the block it had. A new block resets its settings. Its id
// changes when the target component already has one like it (a copy id, or the next c<n>).
function rehome(piece: Piece, from: Open, to: Open, ref: PieceRef, notes: string[]): Piece {
  const kind = kindOf(piece.entry);
  const had = pieceBlock(from.def, piece);
  const { block: _b, ...p } = piece;
  const next: Piece = to.def.blocks[kind] ? p : { ...p, ...(had ? { block: had } : {}) };
  if (pieceBlock(to.def, next) !== had && next.settings) {
    delete next.settings;
    notes.push(`${pieceName(next)} takes this spot's look, so its settings start fresh`);
  }
  const others = componentPieces(to, { slot: ref, id: ref.id });
  if (others.some((x) => x.id === next.id)) {
    const id = isOwn(next.entry) ? nextOwnId(others, kind) : nextCustomId(others);
    if (!id) return refuse(`This part of the skin has ${pieceName(next)} as many times as it can`);
    next.id = id;
  }
  return next;
}

// The first free place for a copy of a cell: beside it on its row, else a new row below all.
function freeCellBeside(a: SlotArrangement, cell: GridCell): GridCell {
  const cols = a.grid!.cols;
  const seen = a.pieces.filter((p) => !p.hidden && p.cell).map((p) => p.cell!);
  const right = { ...cell, c: cell.c + cell.w };
  if (right.c + right.w - 1 <= cols && !seen.some((c) => overlaps(c, right))) return right;
  return { ...cell, r: Math.min(GRID_ROWS_MAX - cell.h + 1, bottomOf(a.pieces) + 1) };
}

// A newcomer over other pieces draws one layer above the highest it covers (at most LAYER_MAX).
// Over nothing it keeps the default layer.
export function coverLayer(pieces: Piece[], cell: GridCell): number {
  const under = pieces.filter((p) => !p.hidden && p.cell && overlaps(p.cell, cell));
  if (!under.length) return 0;
  return Math.min(LAYER_MAX, Math.max(...under.map((p) => p.layer ?? 0)) + 1);
}

// Shares `cols` columns among n pieces: the same width each, the leftover to the last.
function share(n: number, cols: number, r: number, x?: CellAlign, y?: CellAlign): GridCell[] {
  const w = Math.floor(cols / n);
  let c = 1;
  return Array.from({ length: n }, (_v, i) => {
    const width = i === n - 1 ? cols - c + 1 : w;
    const cell: GridCell = { c, w: width, r, h: 1 };
    if (x) cell.x = x;
    if (y) cell.y = y;
    c += width;
    return cell;
  });
}

// ---------- The edits ----------

function run(spec: EditableSpec, edit: Edit, lib: LibraryIndex, notes: string[], touched: Set<string>): void {
  const slotPiece = (ref: PieceRef): Piece | null => {
    const pick = spec.parts[ref.section];
    const def = pick && lib.parts[pick.part]?.slots[ref.slot];
    return def ? (arrangementOf(spec, ref.section, def, ref.slot).pieces.find((p) => p.id === ref.id) ?? null) : null;
  };
  if (canvasEdit(spec, edit, lib, (e) => run(spec, e, lib, notes, touched), slotPiece)) return;
  switch (edit.t) {
    case "ratio":
      return refuse("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");
    case "who":
      return refuse("Only pieces on a canvas pick who sees them");
    case "region":
    case "size":
    case "sideWidth":
    case "addBox":
    case "removeBox":
      return runPage(spec, edit, lib, notes);
    case "drop": {
      const from = open(spec, edit.piece, lib, touched);
      const same = sameSlot(edit.piece, edit.target.slot);
      const to = same ? from : open(spec, edit.target.slot, lib, touched);
      const taken = take(from, edit.piece.id);
      const piece = same || isElId(taken.id) ? taken : rehome(taken, from, to, edit.piece, notes);
      put(to, piece, edit.target);
      save(from);
      if (!same) save(to);
      return;
    }
    case "add": {
      const to = open(spec, edit.target.slot, lib, touched);
      const entry = structuredClone(edit.entry);
      if (!isOwn(entry)) {
        const ok = entry.kind === "link" ? isSafeLabel(entry.label) && isSafeHref(entry.href) : entry.kind === "fact" ? isSafeLabel(entry.label) && Number.isInteger(entry.field) && entry.field > 0 : isSafeText(entry.text);
        if (!ok) refuse("That piece needs its words checked");
      }
      const places = componentSlots(spec, lib).get(to.component) ?? [];
      const kind = kindOf(entry);
      // A section drawn as a canvas holds its pieces there, not in its part's slots: count those.
      const { kept, drawn } = splitDrawn(spec, places);
      const taken = [...allPieces(kept), ...drawn.map((id) => ({ id, entry: id }))] as ReturnType<typeof allPieces>;
      const id = isOwn(entry) ? nextOwnId(taken, kind) : nextCustomId(taken);
      if (!id) return refuse(`This part of the skin has ${pieceName({ entry })} as many times as it can`);
      // The spot's part's own block wins. A kind it has no block for takes the block named, or
      // borrows the one another spot of the component uses.
      const borrowed = to.def.blocks[kind] ? undefined : (edit.block ?? places.map((p) => p.def.blocks[kind]).find((b) => b));
      const block = borrowed ? { block: borrowed } : {};
      put(to, { id, entry, ...block }, edit.target);
      save(to);
      return;
    }
    case "copy": {
      const s = open(spec, edit.piece, lib, touched);
      const at = find(s, edit.piece.id);
      if (at.list !== "pieces") refuse("Show it first");
      const block = pieceBlock(s.def, at.piece);
      if (block && lib.scope?.[block]?.copyable === false) refuse(`${pieceName(at.piece)} holds a spot of its own, so it can't be copied`);
      const others = componentPieces(s);
      const id = isOwn(at.piece.entry) ? nextOwnId(others, kindOf(at.piece.entry)) : nextCustomId(others);
      if (!id) return refuse(`This part of the skin has ${pieceName(at.piece)} as many times as it can`);
      const { cell, layer: _l, hidden: _h, ...rest } = structuredClone(at.piece);
      const copy: Piece = { ...rest, id };
      if (s.a.grid && cell) {
        const place = freeCellBeside(s.a, cell);
        const layer = coverLayer(s.a.pieces, place);
        s.a.pieces.push({ ...copy, cell: place, ...(layer ? { layer } : {}) });
      } else s.a.pieces.splice(at.i + 1, 0, copy);
      notes.push(`${pieceName(copy)} copied`);
      save(s);
      return;
    }
    case "resize": {
      const s = open(spec, edit.piece, lib, touched);
      ensureGrid(s);
      makeFine(s, edit.fine);
      const at = find(s, edit.piece.id);
      if (at.list !== "pieces") refuse("Show it first");
      const old = at.piece.cell!;
      // A handle on the top or left edge moves that side, so the cell's start moves too.
      const cell: GridCell = { ...old, c: Math.round(edit.c ?? old.c), r: Math.round(edit.r ?? old.r), w: Math.round(edit.w), h: Math.round(edit.h) };
      if (cell.c < 1 || cell.r < 1) refuse("It does not fit there");
      if (cell.w < 1 || cell.h < 1 || cell.c + cell.w - 1 > s.a.grid!.cols || cell.r + cell.h - 1 > GRID_ROWS_MAX) refuse("It does not fit there");
      at.piece.cell = cell;
      save(s);
      return;
    }
    case "align": {
      const s = open(spec, edit.piece, lib, touched);
      ensureGrid(s);
      const at = find(s, edit.piece.id);
      if (at.list !== "pieces") refuse("Show it first");
      const cell = { ...at.piece.cell! };
      for (const k of ["x", "y"] as const) {
        if (!(k in edit)) continue;
        const v = edit[k];
        if (v === undefined) delete cell[k];
        else if ((CELL_ALIGNS as readonly string[]).includes(v)) cell[k] = v;
        else refuse("Unknown line-up");
      }
      at.piece.cell = cell;
      save(s);
      return;
    }
    case "remove": {
      const s = open(spec, edit.piece, lib, touched);
      // A library element is never deleted: it hides, and Layers can show it again (F5c).
      if (isElId(edit.piece.id)) {
        const at = find(s, edit.piece.id);
        s.a.pieces[at.i] = { ...at.piece, hidden: true };
      } else take(s, edit.piece.id);
      save(s);
      return;
    }
    case "dropEl": {
      if (!lib.elements) return refuse("This library cannot move elements");
      const where = elementBox(spec, edit.el);
      const ref = where && slotRefOf(spec, lib, where.key);
      if (ref) return run(spec, { t: "drop", piece: { ...ref, id: `el:${edit.el}` }, target: edit.target }, lib, notes, touched);
      if (where) storeElBox(spec, where.key, (a) => a.filter((p) => p.id !== `el:${edit.el}`));
      const to = open(spec, edit.target.slot, lib, touched);
      put(to, { id: `el:${edit.el}`, entry: EL_ENTRY }, edit.target);
      save(to);
      return;
    }
    case "hideEl":
    case "showEl": {
      const where = elementBox(spec, edit.el);
      const ref = where && slotRefOf(spec, lib, where.key);
      if (ref) return run(spec, { t: edit.t === "hideEl" ? "hide" : "show", piece: { ...ref, id: `el:${edit.el}` } }, lib, notes, touched);
      // At home: an element box around it keeps the hidden element (the renderer leaves it out).
      const id = `el:${edit.el}`;
      if (edit.t === "showEl") {
        if (!where) return refuse("It shows already");
        storeElBox(spec, where.key, (a) => a.filter((p) => p.id !== id));
        return;
      }
      if (where) return refuse("It is hidden already");
      if (!lib.elements?.[edit.el.replace(/~\d{1,2}@/, "@")]?.movable) return refuse("This part stays where it is");
      const parent = edit.el.replace(/\.\d+$/, "");
      if (parent === edit.el) return refuse("Hide the whole piece instead");
      storeElBox(spec, `el:${parent}`, (a) => [...a, { id, entry: EL_ENTRY, hidden: true }]);
      return;
    }
    case "hide":
    case "show": {
      const s = open(spec, edit.piece, lib, touched);
      const at = find(s, edit.piece.id);
      if ((at.list === "held") === (edit.t === "hide")) return refuse(edit.t === "hide" ? "It is hidden already" : "It shows already");
      const p = { ...at.piece };
      if (edit.t === "hide") p.hidden = true;
      else {
        delete p.hidden;
        // Shown again where it was, or in a new full-width row under the others.
        if (s.a.grid && (!p.cell || p.cell.c + p.cell.w - 1 > s.a.grid.cols)) p.cell = { c: 1, w: s.a.grid.cols, r: Math.min(GRID_ROWS_MAX, bottomOf(s.a.pieces) + 1), h: 1 };
      }
      s.a.pieces[at.i] = p;
      save(s);
      return;
    }
    case "layer": {
      const s = open(spec, edit.piece, lib, touched);
      if (!s.a.grid) return refuse("Only pieces placed freely stack");
      const at = find(s, edit.piece.id);
      if (at.list !== "pieces") refuse("Show it first");
      const now = at.piece.layer ?? 0;
      const others = s.a.pieces.filter((p) => p !== at.piece && !p.hidden).map((p) => p.layer ?? 0);
      const to = { front: Math.max(now, ...others.map((l) => l + 1)), back: Math.min(now, ...others.map((l) => l - 1)), forward: now + 1, backward: now - 1 }[edit.to];
      const layer = Math.max(-LAYER_MAX, Math.min(LAYER_MAX, to));
      if (layer === now) return refuse(edit.to === "front" || edit.to === "forward" ? "It is on top already" : "It is at the back already");
      at.piece.layer = layer;
      save(s);
      return;
    }
    case "phoneHide": {
      const s = open(spec, edit.piece, lib, touched);
      const at = find(s, edit.piece.id);
      if (at.list === "held") return refuse("It is hidden everywhere already");
      if (!!at.piece.phone?.hide === edit.hide) return refuse(edit.hide ? "It is hidden on phones already" : "It shows on phones already");
      const p = { ...at.piece };
      if (edit.hide) p.phone = { hide: true };
      else delete p.phone;
      s.a.pieces[at.i] = p;
      setPhoneOrder(s.a.pieces, phoneStack(s.a.pieces));
      save(s);
      return;
    }
    case "phoneOrder": {
      const s = open(spec, edit.piece, lib, touched);
      const at = find(s, edit.piece.id);
      if (at.list === "held" || at.piece.phone?.hide) return refuse("It does not show on phones");
      const stack = phoneStack(s.a.pieces);
      const i = stack.indexOf(at.piece);
      const j = edit.dir === "up" ? i - 1 : i + 1;
      if (j < 0 || j >= stack.length) return refuse(edit.dir === "up" ? "It is first on phones already" : "It is last on phones already");
      [stack[i], stack[j]] = [stack[j]!, stack[i]!];
      setPhoneOrder(s.a.pieces, stack);
      save(s);
      return;
    }
    case "freeUp": {
      const s = open(spec, edit.slot, lib, touched);
      if (s.a.grid) return refuse("This spot already places pieces freely");
      const { lined: _l, ...a } = s.a;
      s.a = startGrid(a, s.def);
      save(s);
      return;
    }
    case "lineUp": {
      const s = open(spec, edit.slot, lib, touched);
      if (!s.a.grid && s.a.lined) return refuse("This spot already keeps its pieces in a line");
      // Pieces keep the order phones stack them in. Hidden ones stay hidden, after them.
      const strip = ({ cell: _c, layer: _l, ...p }: Piece): Piece => p;
      const seen = s.a.pieces.filter((p) => !p.hidden);
      if (s.a.grid) seen.sort((x, y) => readingOrder(x.cell!, y.cell!));
      s.a = { pieces: [...seen.map(strip), ...s.a.pieces.filter((p) => p.hidden).map(strip)], lined: true };
      save(s);
      return;
    }
    case "finer": {
      const s = open(spec, edit.slot, lib, touched);
      if (!s.a.grid) return refuse("Turn on Place freely first");
      if (s.a.grid.cols * 2 > GRID_COLS_MAX) return refuse("The grid is as fine as it goes");
      s.a.grid = { ...s.a.grid, cols: s.a.grid.cols * 2 };
      for (const p of s.a.pieces) if (p.cell) p.cell = { ...p.cell, c: p.cell.c * 2 - 1, w: p.cell.w * 2 };
      save(s);
      return;
    }
    case "split": {
      const s = open(spec, edit.piece, lib, touched);
      const at = find(s, edit.piece.id);
      if (at.list !== "pieces") refuse("Show it first");
      const kind = kindOf(at.piece.entry);
      const parts = (SPLITS as Record<string, string[]>)[kind];
      if (!parts) return refuse(`${pieceName(at.piece)} does not split`);
      const places = componentSlots(spec, lib).get(s.component) ?? [];
      const held = new Set(allPieces(places).map((p) => p.id));
      const fresh = parts.filter((k) => s.def.kinds.includes(k) && !held.has(k));
      if (!fresh.length) refuse("Nothing to split into here");
      if (s.a.grid) {
        const cell = at.piece.cell!;
        if (cell.w < fresh.length) refuse(`Make it at least ${fresh.length} columns wide first`);
        const cells = share(fresh.length, cell.w, cell.r, "start").map((c) => ({ ...c, c: c.c + cell.c - 1, h: cell.h }));
        s.a.pieces.splice(at.i, 1, ...fresh.map((k, i) => ({ id: k, entry: k, cell: cells[i]! })));
      } else s.a.pieces.splice(at.i, 1, ...fresh.map((k) => ({ id: k, entry: k })));
      save(s);
      return;
    }
    case "settings": {
      const s = open(spec, edit.piece, lib, touched);
      const at = find(s, edit.piece.id);
      if (!isOwn(at.piece.entry)) refuse("Edit this piece's words instead");
      const set = edit.settings;
      if (!set || (!set.hide?.length && !(set.labels && Object.keys(set.labels).length))) delete at.piece.settings;
      else {
        if (set.hide && !set.hide.every((r) => /^\w+$/.test(r))) refuse("Unknown fact");
        if (set.labels && !Object.entries(set.labels).every(([r, w]) => /^\w+$/.test(r) && isSafeLabel(w))) refuse("A label needs 1 to 40 characters, with no < or >");
        const clean: PieceSettings = {};
        if (set.hide?.length) clean.hide = [...set.hide];
        if (set.labels && Object.keys(set.labels).length) clean.labels = { ...set.labels };
        at.piece.settings = clean;
      }
      save(s);
      return;
    }
    case "box": {
      const s = open(spec, edit.slot, lib, touched);
      if (!s.a.grid) return refuse("Turn on Place freely first");
      const box: GridBox = { ...s.a.grid! };
      const b = edit.box;
      const int = (v: number | undefined, lo: number, hi: number) => v === undefined || (Number.isInteger(v) && v >= lo && v <= hi);
      if (!int(b.cols, 1, GRID_COLS_MAX) || !int(b.rows, 1, GRID_ROWS_MAX) || !int(b.gapX, 0, GRID_GAP_MAX) || !int(b.gapY, 0, GRID_GAP_MAX) || !int(b.rowMin, 0, GRID_ROW_MIN_MAX)) refuse("That setting is out of range");
      if (b.rows !== undefined) box.rows = b.rows;
      if ("rows" in b && b.rows === undefined) delete box.rows;
      if (b.gapX !== undefined) box.gapX = b.gapX;
      if (b.gapY !== undefined) box.gapY = b.gapY;
      if (b.rowMin !== undefined) box.rowMin = b.rowMin;
      if (b.cols !== undefined && b.cols !== box.cols) {
        // Cells keep their share of the width. A piece that would overlap gets a row of its own.
        const from = box.cols;
        const to = b.cols;
        const scaled = (cell: GridCell): GridCell => {
          const c = Math.min(to, Math.floor(((cell.c - 1) * to) / from) + 1);
          const w = Math.max(1, Math.min(to - c + 1, Math.round((cell.w * to) / from)));
          return { ...cell, c, w };
        };
        box.cols = to;
        // Pieces keep their share of the width. Overlap is fine, so nothing moves to a new row.
        for (const p of s.a.pieces) if (p.cell) p.cell = scaled(p.cell);
      }
      s.a.grid = box;
      save(s);
      return;
    }
    case "reset": {
      const s = open(spec, edit.slot, lib, touched);
      // The part's own pieces, less any own piece that sits in another spot of the component now
      // beyond what the defaults allow (it stays where the buyer put it).
      const places = (componentSlots(spec, lib).get(s.component) ?? []).filter((p) => !sameSlot(p, edit.slot));
      const allowed = new Map<string, number>();
      for (const p of componentSlots(spec, lib).get(s.component) ?? []) for (const k of p.def.default) allowed.set(k, (allowed.get(k) ?? 0) + 1);
      const elsewhere = new Map<string, number>();
      for (const p of allPieces(places)) if (isOwn(p.entry)) elsewhere.set(p.id, (elsewhere.get(p.id) ?? 0) + 1);
      const fresh = defaultArrangement(s.def);
      const keep = (p: Piece) => (elsewhere.get(p.id) ?? 0) < Math.max(1, allowed.get(p.id) ?? 0);
      const gone = fresh.pieces.filter((p) => !keep(p));
      for (const p of gone) notes.push(`${pieceName(p)} stays where you put it`);
      s.a = { ...fresh, pieces: fresh.pieces.filter(keep) };
      save(s);
      return;
    }
  }
}
