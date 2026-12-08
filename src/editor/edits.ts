// The one function that changes a spec's layout (editor rebuild, plan section 3 "Edits").
//
// applyEdit is pure: it copies the spec, fills in a slot's default pieces the first time an
// edit touches it, applies the edit, then checks every rule (src/spec/arrangement.ts) on each
// component it touched. Any break refuses the whole edit, and the input stays as it was.
// A slot that ends up equal to the part's default is left out again, so library updates reach it.
//
// Runs in the browser: no zod, no Node imports.

import { BLOCK_KINDS, CELL_ALIGNS, GRID_COLS_MAX, GRID_GAP_MAX, GRID_ROW_MIN_MAX, GRID_ROWS_MAX, SPLITS, isSafeHref, isSafeLabel, isSafeText, type CellAlign, type GridCell, type LayoutSection, type PieceSettings, type SlotEntry } from "../spec/sections";
import { cleanCell, overlaps, PLAIN_GRID } from "../render/grid";
import {
  allPieces,
  arrangementOf,
  boxOf,
  checkArrangement,
  componentOf,
  componentSlots,
  defaultArrangement,
  isOwn,
  kindOf,
  nextCustomId,
  placeCells,
  readingOrder,
  type GridBox,
  type LibraryIndex,
  type PartPickV2,
  type Piece,
  type PieceId,
  type SlotArrangement,
  type SlotDef,
} from "../spec/arrangement";

export interface SlotRef {
  section: LayoutSection;
  slot: string;
}
export interface PieceRef extends SlotRef {
  id: PieceId;
}
export type DropTarget = { kind: "insert"; slot: SlotRef; index: number } | { kind: "cell"; slot: SlotRef; cell: GridCell };

export type Edit =
  | { t: "drop"; piece: PieceRef; target: DropTarget }
  | { t: "add"; entry: SlotEntry; target: DropTarget }
  | { t: "resize"; piece: PieceRef; w: number; h: number; c?: number; r?: number }
  | { t: "align"; piece: PieceRef; x?: CellAlign; y?: CellAlign }
  | { t: "remove"; piece: PieceRef }
  | { t: "unhold"; piece: PieceRef; cell: GridCell }
  | { t: "freeOn"; slot: SlotRef }
  | { t: "freeOff"; slot: SlotRef }
  | { t: "split"; piece: PieceRef }
  | { t: "settings"; piece: PieceRef; settings: PieceSettings | null }
  | { t: "box"; slot: SlotRef; box: Partial<GridBox> }
  | { t: "reset"; slot: SlotRef };

export interface EditableSpec {
  parts: Partial<Record<LayoutSection, PartPickV2>>;
}
export type EditResult<S extends EditableSpec = EditableSpec> = { ok: true; spec: S; notes: string[] } | { ok: false; reason: string };

class Refused extends Error {}
const refuse = (reason: string): never => {
  throw new Refused(reason);
};

// A piece's name in plain words, for notes ("Search went to Waiting").
export function pieceName(p: { entry: SlotEntry }): string {
  const e = p.entry;
  if (typeof e === "string") return (BLOCK_KINDS as Record<string, string>)[e] ?? e;
  if (e.kind === "link") return `Link "${e.label}"`;
  if (e.kind === "fact") return `Fact "${e.label}"`;
  return "Your words";
}

export function applyEdit<S extends EditableSpec>(spec: S, edit: Edit, lib: LibraryIndex): EditResult<S> {
  const next = structuredClone(spec);
  const notes: string[] = [];
  const touched = new Set<string>();
  try {
    run(next, edit, lib, notes, touched);
  } catch (e) {
    if (e instanceof Refused) return { ok: false, reason: e.message };
    throw e;
  }
  const errors = checkArrangement(next.parts, lib, touched);
  if (errors.length) return { ok: false, reason: errors[0]! };
  return { ok: true, spec: next, notes };
}

// ---------- Slots ----------

interface Open {
  ref: SlotRef;
  pick: PartPickV2;
  def: SlotDef;
  a: SlotArrangement;
  component: string;
}

function open(spec: EditableSpec, ref: SlotRef, lib: LibraryIndex, touched: Set<string>): Open {
  const pick = spec.parts[ref.section];
  const def = pick && lib.parts[pick.part]?.slots[ref.slot];
  if (!pick || !def) return refuse(`There is no spot "${ref.slot}" here`);
  const component = componentOf(ref.section, def.template);
  touched.add(component);
  return { ref, pick, def, a: structuredClone(arrangementOf(pick, def, ref.slot)), component };
}

function save(s: Open): void {
  const a = s.a;
  if (a.held && !a.held.length) delete a.held;
  if (a.grid) a.pieces.sort((x, y) => readingOrder(x.cell!, y.cell!));
  if (JSON.stringify(a) === JSON.stringify(defaultArrangement(s.def))) {
    delete s.pick.slots?.[s.ref.slot];
    if (s.pick.slots && !Object.keys(s.pick.slots).length) delete s.pick.slots;
  } else (s.pick.slots ??= {})[s.ref.slot] = a;
}

const sameSlot = (a: SlotRef, b: SlotRef) => a.section === b.section && a.slot === b.slot;

function find(s: Open, id: PieceId): { list: "pieces" | "held"; i: number; piece: Piece } {
  let i = s.a.pieces.findIndex((p) => p.id === id);
  if (i >= 0) return { list: "pieces", i, piece: s.a.pieces[i]! };
  i = s.a.held?.findIndex((p) => p.id === id) ?? -1;
  if (i >= 0) return { list: "held", i, piece: s.a.held![i]! };
  return refuse(`That piece is not in this spot`);
}

function take(s: Open, id: PieceId): Piece {
  const at = find(s, id);
  (at.list === "pieces" ? s.a.pieces : s.a.held!).splice(at.i, 1);
  const { cell: _cell, ...piece } = at.piece;
  return piece;
}

// Puts a piece at a target. Grid: pieces under its cells go to Waiting.
function put(s: Open, piece: Piece, target: DropTarget, notes: string[]): void {
  if (s.a.pieces.some((p) => p.id === piece.id) || s.a.held?.some((p) => p.id === piece.id)) refuse(`${pieceName(piece)} is already in this spot`);
  if (!s.def.kinds.includes(kindOf(piece.entry))) refuse(`This spot does not take ${pieceName(piece)}`);
  if (target.kind === "insert") {
    if (s.a.grid) refuse("This spot places pieces freely. Drop it on the cells.");
    const index = Math.max(0, Math.min(s.a.pieces.length, Math.round(target.index)));
    s.a.pieces.splice(index, 0, piece);
    return;
  }
  if (!s.a.grid) refuse("This spot keeps its pieces in order. Turn on Place freely first.");
  const cell = cleanCell(target.cell, s.a.grid!.cols);
  const t = target.cell;
  if (!cell || cell.c !== t.c || cell.w !== t.w || cell.r !== t.r || cell.h !== t.h || cell.r + cell.h - 1 > GRID_ROWS_MAX) return refuse("That place is outside the grid");
  cover(s, cell, notes);
  s.a.pieces.push({ ...piece, cell });
}

function cover(s: Open, cell: GridCell, notes: string[]): void {
  const under = s.a.pieces.filter((p) => p.cell && overlaps(p.cell, cell));
  if (!under.length) return;
  s.a.pieces = s.a.pieces.filter((p) => !under.includes(p));
  s.a.held = [...(s.a.held ?? []), ...under.map(({ cell: _c, ...p }) => p)];
  for (const p of under) notes.push(`${pieceName(p)} went to Waiting`);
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
  switch (edit.t) {
    case "drop": {
      const from = open(spec, edit.piece, lib, touched);
      const same = sameSlot(edit.piece, edit.target.slot);
      const to = same ? from : open(spec, edit.target.slot, lib, touched);
      if (to.component !== from.component) refuse("Pieces stay in their own part of the skin");
      const piece = take(from, edit.piece.id);
      put(to, piece, edit.target, notes);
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
      const places = componentSlots(spec.parts, lib).get(to.component) ?? [];
      const id = isOwn(entry) ? entry : nextCustomId(allPieces(places));
      put(to, { id, entry }, edit.target, notes);
      save(to);
      return;
    }
    case "resize": {
      const s = open(spec, edit.piece, lib, touched);
      if (!s.a.grid) return refuse("Only pieces placed freely change size");
      const at = find(s, edit.piece.id);
      if (at.list !== "pieces") refuse("Place it first");
      const old = at.piece.cell!;
      // A handle on the top or left edge moves that side, so the cell's start moves too.
      const cell: GridCell = { ...old, c: Math.round(edit.c ?? old.c), r: Math.round(edit.r ?? old.r), w: Math.round(edit.w), h: Math.round(edit.h) };
      if (cell.c < 1 || cell.r < 1) refuse("It does not fit there");
      if (cell.w < 1 || cell.h < 1 || cell.c + cell.w - 1 > s.a.grid!.cols || cell.r + cell.h - 1 > GRID_ROWS_MAX) refuse("It does not fit there");
      if (s.a.pieces.some((p) => p.id !== at.piece.id && overlaps(p.cell!, cell))) refuse("Not enough free room");
      at.piece.cell = cell;
      save(s);
      return;
    }
    case "align": {
      const s = open(spec, edit.piece, lib, touched);
      if (!s.a.grid) return refuse("Only pieces placed freely line up in their cells");
      const at = find(s, edit.piece.id);
      if (at.list !== "pieces") refuse("Place it first");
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
      const at = find(s, edit.piece.id);
      const piece = take(s, edit.piece.id);
      if (s.a.grid && at.list === "pieces") {
        s.a.held = [...(s.a.held ?? []), piece];
        notes.push(`${pieceName(piece)} went to Waiting`);
      }
      save(s);
      return;
    }
    case "unhold": {
      const s = open(spec, edit.piece, lib, touched);
      if (find(s, edit.piece.id).list !== "held") refuse("That piece is not waiting");
      const piece = take(s, edit.piece.id);
      put(s, piece, { kind: "cell", slot: edit.piece, cell: edit.cell }, notes);
      save(s);
      return;
    }
    case "freeOn": {
      const s = open(spec, edit.slot, lib, touched);
      if (s.a.grid) return refuse("This spot already places pieces freely");
      const pieces = s.a.pieces;
      if (s.def.grid) {
        s.a = { pieces: placeCells(pieces, s.def.grid.cols, s.def.grid.place, () => undefined), grid: boxOf(s.def.grid) };
      } else {
        const box = boxOf(PLAIN_GRID);
        const placed: Piece[] = [];
        if (s.def.axis === "column") pieces.forEach((p, i) => placed.push({ ...p, cell: { c: 1, w: box.cols, r: i + 1, h: 1 } }));
        else
          for (let start = 0, r = 1; start < pieces.length; start += box.cols, r++) {
            const chunk = pieces.slice(start, start + box.cols);
            share(chunk.length, box.cols, r, "start", "center").forEach((cell, i) => placed.push({ ...chunk[i]!, cell }));
          }
        s.a = { pieces: placed, grid: box };
      }
      save(s);
      return;
    }
    case "freeOff": {
      const s = open(spec, edit.slot, lib, touched);
      if (!s.a.grid) return refuse("This spot already keeps its pieces in order");
      const pieces = s.a.pieces.map(({ cell: _c, ...p }) => p);
      for (const p of s.a.held ?? []) {
        if (isOwn(p.entry)) notes.push(`${pieceName(p)} went back to Add pieces`);
        else pieces.push(p);
      }
      s.a = { pieces };
      save(s);
      return;
    }
    case "split": {
      const s = open(spec, edit.piece, lib, touched);
      const at = find(s, edit.piece.id);
      if (at.list !== "pieces") refuse("Place it first");
      const kind = kindOf(at.piece.entry);
      const parts = (SPLITS as Record<string, string[]>)[kind];
      if (!parts) return refuse(`${pieceName(at.piece)} does not split`);
      const places = componentSlots(spec.parts, lib).get(s.component) ?? [];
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
        s.a.pieces = placeCells(s.a.pieces, to, {}, (p) => scaled(p.cell!));
      }
      s.a.grid = box;
      save(s);
      return;
    }
    case "reset": {
      const s = open(spec, edit.slot, lib, touched);
      // The part's own pieces, less any own piece that sits in another spot of the component now
      // beyond what the defaults allow (it stays where the buyer put it).
      const places = (componentSlots(spec.parts, lib).get(s.component) ?? []).filter((p) => !sameSlot(p, edit.slot));
      const allowed = new Map<string, number>();
      for (const p of componentSlots(spec.parts, lib).get(s.component) ?? []) for (const k of p.def.default) allowed.set(k, (allowed.get(k) ?? 0) + 1);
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
