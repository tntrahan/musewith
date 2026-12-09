// Upgrades a saved spec to version 3, once, at the door (editor rebuild plan M1, free placement
// plan F2). Saved skins, drafts and the Worker run this when a spec loads, never while rendering.
//
// From version 2 (free placement plan 5.2):
// - parts[s].slots[name] moves to layout.boxes["slot:<part>/<name>"].
// - Waiting (held) pieces become hidden pieces at the end of the box. In a grid each gets a
//   full-width cell in a new row below the others, while rows last. They never printed, so the
//   output stays the same.
// - Boxes of parts that are not picked go.
//
// From version 1:
// - A slot with no rows, no grid and no settings stays out (the part's default).
// - Rows of one piece each with no alignment become a flow. Rows of two or more pieces, or any
//   alignment, become a 12 column grid: row k is grid row k + 1, the pieces of a row share the
//   columns, and the row's alignment lines each piece up.
// - A saved grid keeps its cells and waiting pieces, with ids added.
// - Settings per kind go on every piece of that kind in that slot.
// - Nudges, element order and movable boxes are dropped, with one note each (decision D1).
// - library/migrations.json renames and retired options apply in version order.
// Upgrading twice gives the same result as once. A newer version than this code knows is refused.
//
// Runs in the browser: no zod, no Node imports. The caller checks the result with the schema
// where zod is available (Node, the Worker).

import { CELL_ALIGNS, CUSTOM_KINDS, LAYOUT_SECTIONS, SLOT_MAX, type CellAlign, type GridCell, type LayoutSection, type PieceSettings, type SlotEntry } from "./sections";
import { PLAIN_GRID, type GridInfo } from "../render/grid";
import {
  boxOf,
  defaultArrangement,
  dropUnpicked,
  slotKey,
  isOwn,
  kindOf,
  placeCells,
  type GridBox,
  type LibraryIndex,
  type PartDef,
  type PartPickV2,
  type Piece,
  type SlotArrangement,
  type SlotArrangementV2,
  type SlotDef,
} from "./arrangement";
import { GRID_ROWS_MAX } from "./sections";
import { elementsToV4 } from "./style-v4";

export const SPEC_VERSION_2 = 2;
export const SPEC_VERSION_3 = 3;
export const SPEC_VERSION_4 = 4;
// Version 5 added canvases (docs/editor-plan-canvas.md). Older layouts stay as they are.
export const SPEC_VERSION_5 = 5;

export const MIGRATE_NOTES = {
  nudges: "Small nudges on pieces were removed. Pieces now line up on a grid instead.",
  order: "Element order inside pieces was reset. Move whole pieces instead.",
  elementNudges: "Small nudges on elements were removed.",
  positions: "Moved boxes went back to their layout's own place.",
  dropped: "Some pieces no longer fit their spot and were taken out.",
  retired: "A retired option was turned into its piece.",
} as const;

export class MigrateError extends Error {}

type V1Layout = { row?: number[]; align?: Record<string, string>; nudge?: Record<string, [number, number]> };
type V1Grid = { cols?: number; rows?: number; gapX?: number; gapY?: number; rowMin?: number; cells?: (GridCell | null)[]; held?: { entry: SlotEntry }[] };
type V1Pick = {
  part: string;
  modifiers?: Record<string, unknown>;
  slots?: Record<string, SlotEntry[]>;
  pieces?: Record<string, Record<string, PieceSettings>>;
  layout?: Record<string, V1Layout>;
  grid?: Record<string, V1Grid>;
};

const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const isCustomKind = (k: string) => (CUSTOM_KINDS as readonly string[]).includes(k);
const align = (v: unknown): CellAlign | undefined => ((CELL_ALIGNS as readonly unknown[]).includes(v) ? (v as CellAlign) : undefined);

export function migrate(raw: unknown, lib: LibraryIndex): { spec: Record<string, unknown>; notes: string[] } {
  if (!obj(raw)) throw new MigrateError("This is not a saved skin.");
  const version = raw.specVersion ?? 1;
  if (version !== 1 && version !== 2 && version !== 3 && version !== 4 && version !== 5) {
    if (typeof version === "number" && version > SPEC_VERSION_5) throw new MigrateError(`This skin was saved by a newer MuseWith (version ${version}). Reload the page and try again.`);
    throw new MigrateError(`Unknown skin version: ${String(version)}`);
  }
  const spec = structuredClone(raw) as Record<string, unknown>;
  const notes = new Set<string>();
  const done = (out: Record<string, unknown>) => {
    // Version 4 changed only the element styles (style-v4.ts).
    if (version !== 4 && version !== 5) elementsToV4(out);
    out.specVersion = SPEC_VERSION_5;
    return { spec: out, notes: [...notes] };
  };
  if (version === 3 || version === 4 || version === 5) {
    // Later library migrations are written against version 2's slots: step down only when one
    // is due, then back up. Canvases stand aside meanwhile, since version 2 has none.
    if (laterDue(spec, lib)) {
      const layout = obj(spec.layout) ? spec.layout : null;
      const canvases = layout?.canvases;
      if (layout) delete layout.canvases;
      toV2(spec);
      applyLaterMigrations(spec, lib, notes);
      toV3(spec);
      if (canvases !== undefined && obj(spec.layout)) spec.layout.canvases = canvases;
    }
    dropUnpicked(spec as never);
    return done(spec);
  }
  if (version === 2) {
    applyLaterMigrations(spec, lib, notes);
    toV3(spec);
    return done(order(spec));
  }

  const parts = (obj(spec.parts) ? spec.parts : {}) as Record<string, V1Pick>;
  const v2: Partial<Record<LayoutSection, PartPickV2>> = {};
  const passed = lib.migrations.filter((m) => m.version <= SPEC_VERSION_2);
  for (const section of LAYOUT_SECTIONS) {
    const pick = parts[section];
    if (!obj(pick)) continue;
    const part = lib.parts[pick.part];
    for (const m of passed) renameSlots(pick, m.slotRenames[pick.part] ?? {}, m.oldDefaults[pick.part] ?? {}, part, notes);
    v2[section] = convertPick(pick, part, notes);
  }

  // Buyer-made pieces get ids per component: c1, c2, in slot order.
  for (const places of placesV2(v2, lib).values()) {
    let n = 0;
    for (const p of places) {
      const stored = v2[p.section]?.slots?.[p.slot];
      if (!stored) continue;
      for (const piece of [...stored.pieces, ...(stored.held ?? [])]) if (!isOwn(piece.entry)) piece.id = `c${++n}`;
    }
  }

  for (const m of passed) {
    for (const section of LAYOUT_SECTIONS) {
      const pick = v2[section];
      if (!pick) continue;
      for (const [option, kind] of Object.entries(m.retired[pick.part] ?? {})) {
        if (!(option in pick.modifiers)) continue;
        if (pick.modifiers[option] === false) {
          const part = lib.parts[pick.part];
          for (const [slot, def] of Object.entries(part?.slots ?? {})) {
            const a: SlotArrangementV2 = pick.slots?.[slot] ?? defaultArrangement(def);
            if (!a.pieces.some((p) => p.id === kind) && !a.held?.some((p) => p.id === kind)) continue;
            const next = { ...a, pieces: a.pieces.filter((p) => p.id !== kind) };
            if (a.held) next.held = a.held.filter((p) => p.id !== kind);
            store(pick, slot, def, next);
          }
          notes.add(MIGRATE_NOTES.retired);
        }
        delete pick.modifiers[option];
      }
    }
    renameAddresses(spec, m.addressRenames);
  }

  // An own kind at most once per component (or as often as the defaults show it).
  for (const places of placesV2(v2, lib).values()) {
    const allowed = new Map<string, number>();
    for (const p of places) for (const k of p.def.default) allowed.set(k, (allowed.get(k) ?? 0) + 1);
    const seen = new Map<string, number>();
    for (const p of places) {
      const pick = v2[p.section]!;
      const keep = (x: Piece) => {
        if (!isOwn(x.entry)) return true;
        const n = (seen.get(x.id) ?? 0) + 1;
        seen.set(x.id, n);
        if (n <= Math.max(1, allowed.get(x.id) ?? 0)) return true;
        notes.add(MIGRATE_NOTES.dropped);
        return false;
      };
      const a = p.arrangement;
      const pieces = a.pieces.filter(keep);
      const held = a.held?.filter(keep);
      if (pieces.length !== a.pieces.length || held?.length !== a.held?.length) store(pick, p.slot, p.def, { ...a, pieces, ...(held ? { held } : {}) });
    }
  }

  for (const section of LAYOUT_SECTIONS) if (v2[section]) parts[section] = v2[section] as unknown as V1Pick;

  // Version 1 fields that retired (decision D1): element moves and movable box positions.
  // migrate is the only code that still reads them, to say once what went.
  const moves = spec["moves"];
  if (obj(moves)) {
    for (const m of Object.values(moves)) {
      if (obj(m) && Array.isArray(m.order)) notes.add(MIGRATE_NOTES.order);
      if (obj(m) && Array.isArray(m.nudge) && (m.nudge[0] || m.nudge[1])) notes.add(MIGRATE_NOTES.elementNudges);
    }
  }
  delete spec["moves"];
  const tokens = spec.tokens;
  if (obj(tokens) && "positions" in tokens) {
    const placed = tokens["positions"];
    if (obj(placed) && Object.keys(placed).length) notes.add(MIGRATE_NOTES.positions);
    delete tokens["positions"];
  }
  spec.specVersion = SPEC_VERSION_2;
  spec.libraryVersion = lib.version;
  toV3(spec);
  return done(order(spec));
}

// ---------- Version 2 and 3 ----------

interface PlaceV2 {
  section: LayoutSection;
  slot: string;
  def: SlotDef;
  arrangement: SlotArrangementV2;
}

// Every slot of every component, read from version 2 picks (componentSlots for version 2).
function placesV2(parts: Partial<Record<LayoutSection, PartPickV2>>, lib: LibraryIndex): Map<string, PlaceV2[]> {
  const out = new Map<string, PlaceV2[]>();
  for (const section of LAYOUT_SECTIONS) {
    const pick = parts[section];
    const part = pick && lib.parts[pick.part];
    if (!pick || !part) continue;
    for (const [slot, def] of Object.entries(part.slots)) {
      const key = def.template === "wrapper" && (section === "header" || section === "navigation") ? "wrapper" : `${section}:${def.template}`;
      const list = out.get(key) ?? [];
      list.push({ section, slot, def, arrangement: pick.slots?.[slot] ?? defaultArrangement(def) });
      out.set(key, list);
    }
  }
  return out;
}

// Version 2 slots to version 3 boxes. Waiting pieces become hidden pieces at the end, each with
// a full-width cell in a new row below the grid's pieces while rows last.
function toV3(spec: Record<string, unknown>): void {
  const parts = (obj(spec.parts) ? spec.parts : {}) as Record<string, PartPickV2>;
  const boxes: Record<string, SlotArrangement> = obj(spec.layout) && obj(spec.layout.boxes) ? (spec.layout.boxes as Record<string, SlotArrangement>) : {};
  for (const pick of Object.values(parts)) {
    if (!obj(pick)) continue;
    for (const [slot, a] of Object.entries(pick.slots ?? {})) {
      const held = a.held ?? [];
      let r = a.grid ? a.pieces.reduce((m, p) => Math.max(m, p.cell ? p.cell.r + p.cell.h - 1 : 0), 0) : 0;
      const hidden: Piece[] = held.map(({ cell: _c, ...p }) => {
        const out: Piece = { ...p, hidden: true };
        if (a.grid && r < GRID_ROWS_MAX) out.cell = { c: 1, w: a.grid.cols, r: ++r, h: 1 };
        return out;
      });
      const { held: _h, ...rest } = a;
      boxes[slotKey(pick.part, slot)] = { ...rest, pieces: [...a.pieces, ...hidden] };
    }
    delete pick.slots;
  }
  // A page plan (F6) carries over untouched.
  const page = obj(spec.layout) ? spec.layout.page : undefined;
  if (Object.keys(boxes).length || page) spec.layout = { boxes, ...(page ? { page } : {}) };
  else delete spec.layout;
  spec.specVersion = SPEC_VERSION_3;
}

// Version 3 boxes back to version 2 slots, for a later library migration written against them.
function toV2(spec: Record<string, unknown>): void {
  const parts = (obj(spec.parts) ? spec.parts : {}) as Record<string, PartPickV2>;
  const boxes = obj(spec.layout) && obj(spec.layout.boxes) ? (spec.layout.boxes as Record<string, SlotArrangement>) : {};
  for (const pick of Object.values(parts)) {
    if (!obj(pick)) continue;
    const head = `slot:${pick.part}/`;
    for (const [k, a] of Object.entries(boxes)) {
      if (!k.startsWith(head)) continue;
      const held = a.pieces.filter((p) => p.hidden).map(({ cell: _c, hidden: _h, ...p }) => p);
      (pick.slots ??= {})[k.slice(head.length)] = { ...a, pieces: a.pieces.filter((p) => !p.hidden), ...(held.length ? { held } : {}) };
    }
  }
  // Only the page plan stays, for toV3 to put back.
  const page = obj(spec.layout) ? spec.layout.page : undefined;
  if (page) spec.layout = { boxes: {}, page };
  else delete spec.layout;
  spec.specVersion = SPEC_VERSION_2;
}

function laterDue(spec: Record<string, unknown>, lib: LibraryIndex): boolean {
  const have = typeof spec.libraryVersion === "number" ? spec.libraryVersion : SPEC_VERSION_2;
  return lib.migrations.some((m) => m.version > have);
}

// Keeps the spec's keys in a steady order, so the same skin always saves the same text.
function order(spec: Record<string, unknown>): Record<string, unknown> {
  const { specVersion, libraryVersion, ...rest } = spec;
  return { specVersion, libraryVersion, ...rest };
}

// ---------- Version 1 slot renames ----------

// Old slots merged into a new one (part.json "from"): the new slot's list is the old slots'
// pieces in order (each old slot's saved list, or its old default), then the new slot's own
// default pieces that no old slot had, at their place. Settings carry over.
function renameSlots(pick: V1Pick, renames: Record<string, string>, oldDefaults: Record<string, string[]>, part: PartDef | undefined, notes: Set<string>): void {
  const targets = new Map<string, string[]>();
  for (const [o, n] of Object.entries(renames)) targets.set(n, [...(targets.get(n) ?? []), o]);
  for (const [name, olds] of targets) {
    const touched = olds.filter((o) => pick.slots?.[o] || pick.layout?.[o] || pick.grid?.[o] || pick.pieces?.[o]);
    if (!touched.length) continue;
    if (olds.some((o) => pick.slots?.[o])) {
      const list: SlotEntry[] = [...(pick.slots?.[name] ?? [])];
      const add = (e: SlotEntry) => {
        if (isOwn(e) && list.includes(e)) return notes.add(MIGRATE_NOTES.dropped);
        list.push(e);
      };
      for (const o of olds) for (const e of pick.slots?.[o] ?? oldDefaults[o] ?? []) add(e);
      if (!pick.slots?.[name]) {
        const old = new Set(olds.flatMap((o) => oldDefaults[o] ?? []));
        (part?.slots[name]?.default ?? []).forEach((k, i) => {
          if (!old.has(k) && !list.includes(k)) list.splice(Math.min(i, list.length), 0, k);
        });
      }
      (pick.slots ??= {})[name] = list.slice(0, SLOT_MAX);
    }
    for (const o of olds) {
      if (pick.pieces?.[o]) pick.pieces[name] = { ...pick.pieces[o], ...(pick.pieces[name] ?? {}) };
      if (pick.layout?.[o]?.nudge && Object.keys(pick.layout[o]!.nudge!).length) notes.add(MIGRATE_NOTES.nudges);
      delete pick.slots?.[o];
      delete pick.layout?.[o];
      delete pick.grid?.[o];
      delete pick.pieces?.[o];
    }
  }
}

// ---------- Version 1 pick to version 2 ----------

function convertPick(pick: V1Pick, part: PartDef | undefined, notes: Set<string>): PartPickV2 {
  const out: PartPickV2 = { part: pick.part, modifiers: { ...(obj(pick.modifiers) ? pick.modifiers : {}) } };
  const named = new Set([...Object.keys(pick.slots ?? {}), ...Object.keys(pick.layout ?? {}), ...Object.keys(pick.grid ?? {}), ...Object.keys(pick.pieces ?? {})]);
  for (const slot of named) {
    const def = part?.slots[slot];
    if (!def) {
      if (pick.slots?.[slot]?.length || pick.grid?.[slot]?.held?.length) notes.add(MIGRATE_NOTES.dropped);
      continue;
    }
    store(out, slot, def, convertSlot(def, pick.slots?.[slot], pick.layout?.[slot], pick.grid?.[slot], pick.pieces?.[slot], notes));
  }
  return out;
}

// Keeps a slot's arrangement only when it differs from the part's default.
function store(pick: PartPickV2, slot: string, def: SlotDef, a: SlotArrangementV2): void {
  if (same(a, defaultArrangement(def))) {
    delete pick.slots?.[slot];
    if (pick.slots && !Object.keys(pick.slots).length) delete pick.slots;
    return;
  }
  (pick.slots ??= {})[slot] = a;
}

function convertSlot(def: SlotDef, list: SlotEntry[] | undefined, layout: V1Layout | undefined, grid: V1Grid | undefined, settings: Record<string, PieceSettings> | undefined, notes: Set<string>): SlotArrangementV2 {
  // The pieces the slot still takes, each own kind once, with their place in the old list.
  const kept: { piece: Piece; index: number }[] = [];
  const seen = new Set<string>();
  (list ?? def.default).forEach((entry, index) => {
    const kind = kindOf(entry);
    const ok = def.kinds.includes(kind) && (isOwn(entry) ? !isCustomKind(kind) && !seen.has(kind) : isCustomKind(kind));
    if (!ok) return notes.add(MIGRATE_NOTES.dropped);
    if (isOwn(entry)) seen.add(kind);
    kept.push({ piece: withSettings({ id: isOwn(entry) ? kind : "c0", entry: structuredClone(entry) }, settings), index });
  });
  const nudged = layout?.nudge && Object.values(layout.nudge).some((n) => Array.isArray(n) && (n[0] || n[1]));
  if (nudged) notes.add(MIGRATE_NOTES.nudges);
  const pieces = kept.slice(0, SLOT_MAX);
  const heldIn = (grid?.held ?? [])
    .map((h) => h.entry)
    .filter((e) => {
      const ok = e !== undefined && def.kinds.includes(kindOf(e)) && (!isOwn(e) || !seen.has(e));
      if (!ok) notes.add(MIGRATE_NOTES.dropped);
      else if (isOwn(e)) seen.add(e);
      return ok;
    })
    .map((e) => withSettings({ id: isOwn(e) ? e : "c0", entry: structuredClone(e) }, settings))
    .slice(0, Math.max(0, SLOT_MAX - pieces.length));

  // A grid: the part's own, or a spot the buyer turned into one.
  const info: GridInfo | undefined = def.grid ?? (grid ? PLAIN_GRID : undefined);
  if (info) {
    const box: GridBox = { ...boxOf(info) };
    if (grid) {
      if (grid.cols) box.cols = grid.cols;
      if (grid.rows) box.rows = grid.rows;
      if (grid.gapX !== undefined) box.gapX = grid.gapX;
      if (grid.gapY !== undefined) box.gapY = grid.gapY;
      if (grid.rowMin !== undefined) box.rowMin = grid.rowMin;
    }
    const placed = placeCells(
      pieces.map((k) => k.piece),
      box.cols,
      info.place,
      (_p, i) => grid?.cells?.[pieces[i]!.index],
    );
    return { pieces: placed, grid: box, ...(heldIn.length ? { held: heldIn } : {}) };
  }
  if (heldIn.length) notes.add(MIGRATE_NOTES.dropped);

  // Rows: a flow when every row holds one piece and none is lined up.
  const rows = rowsOf(pieces, layout);
  if (rows.every((r) => r.items.length === 1 && !r.align)) return { pieces: pieces.map((k) => k.piece) };
  const cells: Piece[] = [];
  let r = 0;
  for (const row of rows) {
    for (let start = 0; start < row.items.length; start += 12) {
      const chunk = row.items.slice(start, start + 12);
      r += 1;
      const n = chunk.length;
      const w = Math.floor(12 / n);
      let c = 1;
      chunk.forEach((piece, i) => {
        const width = i === n - 1 ? 13 - c : w;
        const cell: GridCell = { c, w: width, r, h: 1 };
        const x = row.align === "between" ? (i === 0 ? "start" : i === n - 1 ? "end" : "center") : align(row.align);
        if (x) cell.x = x;
        cells.push({ ...piece, cell });
        c += width;
      });
    }
  }
  return { pieces: cells, grid: boxOf(PLAIN_GRID) };
}

function withSettings(p: Piece, settings: Record<string, PieceSettings> | undefined): Piece {
  const s = isOwn(p.entry) ? settings?.[p.entry] : undefined;
  if (s && (s.hide?.length || (s.labels && Object.keys(s.labels).length))) p.settings = structuredClone(s);
  return p;
}

// The renderer's rows: a piece with no row number, or a higher one, starts a new row.
function rowsOf(pieces: { piece: Piece; index: number }[], layout: V1Layout | undefined): { items: Piece[]; align?: string }[] {
  const rows: { items: Piece[]; align?: string }[] = [];
  let r = 0;
  pieces.forEach(({ piece, index }, i) => {
    const want = layout?.row?.[index];
    if (i > 0 && (want === undefined || want > r)) r += 1;
    while (rows.length <= r) rows.push({ items: [] });
    rows[r]!.items.push(piece);
  });
  rows.forEach((row, k) => {
    const a = layout?.align?.[String(k)];
    if (a === "between" || align(a)) row.align = a;
  });
  return rows.filter((row) => row.items.length);
}

// ---------- Later migrations ----------

function renameAddresses(spec: Record<string, unknown>, renames: Record<string, string>): void {
  const tokens = spec.tokens;
  if (!obj(tokens) || !obj(tokens.elements) || !Object.keys(renames).length) return;
  const els = tokens.elements;
  tokens.elements = Object.fromEntries(Object.entries(els).map(([k, v]) => [renames[k] ?? k, v]));
}

// Library changes after version 2: slot renames move a stored arrangement to its new name.
function applyLaterMigrations(spec: Record<string, unknown>, lib: LibraryIndex, notes: Set<string>): void {
  const have = typeof spec.libraryVersion === "number" ? spec.libraryVersion : SPEC_VERSION_2;
  const later = lib.migrations.filter((m) => m.version > have);
  if (!later.length) return;
  const parts = (obj(spec.parts) ? spec.parts : {}) as Record<string, PartPickV2>;
  for (const m of later) {
    for (const pick of Object.values(parts)) {
      if (!obj(pick)) continue;
      for (const [o, n] of Object.entries(m.slotRenames[pick.part] ?? {})) {
        const a = pick.slots?.[o];
        if (!a) continue;
        delete pick.slots![o];
        if (pick.slots![n]) {
          const into = pick.slots![n]!;
          const ids = new Set([...into.pieces, ...(into.held ?? [])].map((p) => p.id));
          const extra = [...a.pieces, ...(a.held ?? [])].filter((p) => !ids.has(p.id)).map(({ cell: _c, ...p }) => p);
          if (extra.length < a.pieces.length + (a.held?.length ?? 0)) notes.add(MIGRATE_NOTES.dropped);
          if (into.grid) into.held = [...(into.held ?? []), ...extra].slice(0, SLOT_MAX);
          else into.pieces = [...into.pieces, ...extra].slice(0, SLOT_MAX);
        } else pick.slots![n] = a;
      }
      for (const [option, kind] of Object.entries(m.retired[pick.part] ?? {})) {
        if (!obj(pick.modifiers) || !(option in pick.modifiers)) continue;
        if (pick.modifiers[option] === false)
          for (const a of Object.values(pick.slots ?? {})) {
            a.pieces = a.pieces.filter((p) => p.id !== kind);
            if (a.held) a.held = a.held.filter((p) => p.id !== kind);
          }
        delete pick.modifiers[option];
      }
    }
    renameAddresses(spec, m.addressRenames);
  }
  spec.libraryVersion = lib.version;
}
