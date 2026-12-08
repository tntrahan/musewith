// Spec version 2 arrangements (editor rebuild, docs/editor-rebuild-plan.md section 3).
//
// One layout model. Each slot of a part is either a flow (the part's own CSS, pieces in list
// order) or a grid (each piece fills a rectangle of cells). Nothing else stores position.
// A slot left out of spec.parts[section].slots uses the part's default, so library updates
// still reach it.
//
// Ids: a piece of the layout's own has its kind as its id ("search"). A buyer-made piece
// (fact, link, words) gets c1, c2 and so on. Ids never depend on position.
//
// Components: pieces trade places only inside one component. A component is one Jcink template
// of one part, since macros only resolve in their own template. Header and navigation share
// the wrapper, so their wrapper slots form one component.
//
// Runs in the browser: no zod, no Node imports.

import { CUSTOM_KINDS, GRID_COLS_MAX, GRID_GAP_MAX, GRID_ROW_MIN_MAX, GRID_ROWS_MAX, LAYOUT_SECTIONS, SLOT_MAX, type CellAlign, type GridCell, type LayoutSection, type PieceSettings, type SlotEntry } from "./sections";
import { cleanCell, overlaps, type GridInfo } from "../render/grid";

export type { CellAlign, GridCell, PieceSettings };

export type PieceId = string;
export const OWN_ID = /^[a-z][a-z0-9-]{0,31}$/;
export const CUSTOM_ID = /^c\d+$/;

export interface Piece {
  id: PieceId;
  entry: SlotEntry;
  settings?: PieceSettings;
  cell?: GridCell; // grid mode only
}

export interface GridBox {
  cols: number;
  rows?: number;
  gapX: number;
  gapY: number;
  rowMin: number;
}

export interface SlotArrangement {
  pieces: Piece[]; // reading order, which is the order phones stack in
  grid?: GridBox; // present: grid mode
  held?: Piece[]; // grid mode only: waiting to be placed, never printed
}

export interface PartPickV2 {
  part: string;
  modifiers: Record<string, unknown>;
  slots?: Record<string, SlotArrangement>;
}

export interface SlotDef {
  label: string;
  template: string; // a Jcink template name, or "wrapper"
  kinds: string[];
  blocks: Record<string, string>;
  default: string[];
  axis: "row" | "column";
  grid?: GridInfo; // authored default cells
}

export interface PartDef {
  section: LayoutSection;
  slots: Record<string, SlotDef>;
}

export interface Migration {
  version: number;
  // Old slot name to new slot name, per part id.
  slotRenames: Record<string, Record<string, string>>;
  // The old slots' default pieces, so a saved skin that changed only some of them keeps the rest.
  oldDefaults: Record<string, Record<string, string[]>>;
  // Retired part options: a saved false takes that kind of piece out.
  retired: Record<string, Record<string, string>>;
  addressRenames: Record<string, string>;
}

export interface LibraryIndex {
  version: number;
  parts: Record<string, PartDef>;
  migrations: Migration[];
}

export const kindOf = (e: SlotEntry): string => (typeof e === "string" ? e : e.kind);
export const isOwn = (e: SlotEntry): e is string => typeof e === "string";
const isCustomKind = (k: string) => (CUSTOM_KINDS as readonly string[]).includes(k);

export function componentOf(section: LayoutSection, template: string): string {
  return template === "wrapper" && (section === "header" || section === "navigation") ? "wrapper" : `${section}:${template}`;
}

// ---------- Grid helpers ----------

export const readingOrder = (a: GridCell, b: GridCell) => a.r - b.r || a.c - b.c;
const bottom = (cells: GridCell[]) => cells.reduce((m, x) => Math.max(m, x.r + x.h - 1), 0);

// The part's own box settings, filled in.
export function boxOf(info: GridInfo): GridBox {
  const box: GridBox = { cols: info.cols, gapX: info.gapX ?? 12, gapY: info.gapY ?? 8, rowMin: info.rowMin ?? 0 };
  if (info.rows) box.rows = info.rows;
  return box;
}

// Gives every piece a usable cell, as the renderer always has: the piece's own cell, else the
// part's spot for its kind. A piece with none, or one that would overlap, gets a new full-width
// row under the others. Returns the pieces in reading order.
export function placeCells(pieces: Piece[], cols: number, place: Record<string, GridCell>, wanted: (p: Piece, i: number) => GridCell | null | undefined = (p) => p.cell): Piece[] {
  const placed: Piece[] = [];
  const later: Piece[] = [];
  pieces.forEach((p, i) => {
    const mine = wanted(p, i);
    const cell = cleanCell(mine !== undefined ? mine : place[kindOf(p.entry)], cols);
    if (cell && !placed.some((q) => overlaps(q.cell!, cell))) placed.push({ ...p, cell });
    else later.push(p);
  });
  for (const p of later) {
    const r = bottom(placed.map((q) => q.cell!)) + 1;
    if (r > GRID_ROWS_MAX) continue;
    placed.push({ ...p, cell: { c: 1, w: cols, r, h: 1 } });
  }
  return placed.sort((a, b) => readingOrder(a.cell!, b.cell!));
}

// The slot as the part draws it when the buyer has not touched it.
export function defaultArrangement(def: SlotDef): SlotArrangement {
  const pieces: Piece[] = def.default.map((k) => ({ id: k, entry: k }));
  if (!def.grid) return { pieces };
  return { pieces: placeCells(pieces, def.grid.cols, def.grid.place, () => undefined), grid: boxOf(def.grid) };
}

export function arrangementOf(pick: PartPickV2, def: SlotDef, slot: string): SlotArrangement {
  return pick.slots?.[slot] ?? defaultArrangement(def);
}

// ---------- Components ----------

export interface SlotPlace {
  section: LayoutSection;
  slot: string;
  def: SlotDef;
  arrangement: SlotArrangement;
}

// Every slot of every component in the spec, with what it holds now.
export function componentSlots(parts: Partial<Record<LayoutSection, PartPickV2>>, lib: LibraryIndex): Map<string, SlotPlace[]> {
  const out = new Map<string, SlotPlace[]>();
  for (const section of LAYOUT_SECTIONS) {
    const pick = parts[section];
    const part = pick && lib.parts[pick.part];
    if (!pick || !part) continue;
    for (const [slot, def] of Object.entries(part.slots)) {
      const key = componentOf(section, def.template);
      const list = out.get(key) ?? [];
      list.push({ section, slot, def, arrangement: arrangementOf(pick, def, slot) });
      out.set(key, list);
    }
  }
  return out;
}

// How many times an own kind may appear in a component: once, or as often as the parts'
// defaults already show it (the sidebar menu's two headings).
function allowance(places: SlotPlace[]): Map<string, number> {
  const n = new Map<string, number>();
  for (const p of places) for (const k of p.def.default) n.set(k, (n.get(k) ?? 0) + 1);
  return n;
}

export function nextCustomId(pieces: Piece[]): PieceId {
  let max = 0;
  for (const p of pieces) {
    const m = /^c(\d+)$/.exec(p.id);
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `c${max + 1}`;
}

export const allPieces = (places: SlotPlace[]): Piece[] => places.flatMap((p) => [...p.arrangement.pieces, ...(p.arrangement.held ?? [])]);

// ---------- The rules every arrangement keeps ----------

// Empty when every rule holds for every component. Each message names the spot.
export function checkArrangement(parts: Partial<Record<LayoutSection, PartPickV2>>, lib: LibraryIndex, only?: Set<string>): string[] {
  const errors: string[] = [];
  for (const section of LAYOUT_SECTIONS) {
    const pick = parts[section];
    if (!pick) continue;
    const part = lib.parts[pick.part];
    if (!part) {
      errors.push(`${section}: unknown part ${pick.part}`);
      continue;
    }
    if (part.section !== section) errors.push(`${section}: ${pick.part} is a ${part.section} part`);
    for (const slot of Object.keys(pick.slots ?? {})) if (!part.slots[slot]) errors.push(`${pick.part} has no slot "${slot}"`);
  }
  for (const [key, places] of componentSlots(parts, lib)) {
    if (only && !only.has(key)) continue;
    errors.push(...checkComponent(key, places));
  }
  return errors;
}

export function checkComponent(key: string, places: SlotPlace[]): string[] {
  const errors: string[] = [];
  const allowed = allowance(places);
  const ownCount = new Map<string, number>();
  const customIds = new Set<string>();
  for (const { section, slot, def, arrangement: a } of places) {
    const where = `${section}/${slot}`;
    const held = a.held ?? [];
    const all = [...a.pieces, ...held];
    if (all.length > SLOT_MAX) errors.push(`${where}: more than ${SLOT_MAX} pieces`);
    const ids = new Set<string>();
    for (const p of all) {
      const kind = kindOf(p.entry);
      // Rule 1: the slot takes the kind.
      if (!def.kinds.includes(kind)) errors.push(`${where}: does not take "${kind}"`);
      // Rule 6: ids.
      if (isOwn(p.entry)) {
        if (isCustomKind(kind)) errors.push(`${where}: "${kind}" needs its settings`);
        if (p.id !== kind || !OWN_ID.test(p.id)) errors.push(`${where}: piece "${kind}" has id "${p.id}"`);
        ownCount.set(kind, (ownCount.get(kind) ?? 0) + 1);
      } else {
        if (!CUSTOM_ID.test(p.id)) errors.push(`${where}: buyer-made piece has id "${p.id}"`);
        if (customIds.has(p.id)) errors.push(`${key}: id "${p.id}" is used twice`);
        customIds.add(p.id);
        if (p.settings) errors.push(`${where}: "${p.id}" takes no settings`);
      }
      // Rule 2: ids unique in the slot.
      if (ids.has(p.id)) errors.push(`${where}: id "${p.id}" is used twice`);
      ids.add(p.id);
    }
    // Rule 4: grid or flow.
    if (a.grid) {
      const box = a.grid;
      if (!(box.cols >= 1 && box.cols <= GRID_COLS_MAX)) errors.push(`${where}: ${box.cols} columns`);
      if (box.rows !== undefined && !(box.rows >= 1 && box.rows <= GRID_ROWS_MAX)) errors.push(`${where}: ${box.rows} rows`);
      if (!(box.gapX >= 0 && box.gapX <= GRID_GAP_MAX && box.gapY >= 0 && box.gapY <= GRID_GAP_MAX)) errors.push(`${where}: gaps out of range`);
      if (!(box.rowMin >= 0 && box.rowMin <= GRID_ROW_MIN_MAX)) errors.push(`${where}: row height out of range`);
      a.pieces.forEach((p, i) => {
        const c = p.cell;
        if (!c) return errors.push(`${where}: "${p.id}" has no cell`);
        if (c.c < 1 || c.w < 1 || c.c + c.w - 1 > box.cols || c.r < 1 || c.h < 1 || c.r + c.h - 1 > GRID_ROWS_MAX) errors.push(`${where}: "${p.id}" sits outside the grid`);
        a.pieces.slice(0, i).forEach((q) => {
          if (q.cell && overlaps(q.cell, c)) errors.push(`${where}: "${q.id}" and "${p.id}" overlap`);
        });
        const prev = a.pieces[i - 1]?.cell;
        if (prev && readingOrder(prev, c) > 0) errors.push(`${where}: pieces are not in reading order`);
      });
      for (const p of held) if (p.cell) errors.push(`${where}: waiting piece "${p.id}" has a cell`);
    } else {
      for (const p of a.pieces) if (p.cell) errors.push(`${where}: "${p.id}" has a cell in a flow spot`);
      if (a.held) errors.push(`${where}: a flow spot has waiting pieces`);
    }
  }
  // Rule 3: an own kind at most once per component (or as often as the defaults show it).
  for (const [kind, n] of ownCount) if (n > Math.max(1, allowed.get(kind) ?? 0)) errors.push(`${key}: "${kind}" shows ${n} times`);
  return errors;
}
