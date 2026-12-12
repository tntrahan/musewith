// Spec version 3 layout (free placement plan, docs/editor-plan-free-placement.md section 5.2).
//
// One place stores every arrangement: spec.layout.boxes, keyed by box. A part's slot is the box
// "slot:<part id>/<slot>" (e.g. "slot:header.arch/plate"). Each box is either a flow (the part's
// own CSS, pieces in list order) or a grid (each piece fills a rectangle of cells). Nothing else
// stores position. A box left out uses the part's default, so library updates still reach it.
// A hidden piece prints nothing and stays in the box (it replaces version 2's Waiting list).
//
// Ids: a piece of the layout's own has its kind as its id ("search"), a copy of it "search~2"
// (2 to 19). A buyer-made piece (fact, link, words) gets c1, c2 and so on. Ids never depend on
// position. Ids are unique in a component (one Jcink template of one part; header and
// navigation share the wrapper), so a copy's element ids never clash on the page.
//
// Scope (F4, plan 5.3): a piece may sit in any box whose template its block fits, by
// library/scope.json, built from the macros the block prints. A piece prints with its box
// part's block for its kind, or its own block (Piece.block) when that part has none.
//
// Runs in the browser: no zod, no Node imports.

import { BOX_SLOT, boxesOf, boxSlot, checkPage, defaultPage, type NavKind, type PagePlan } from "./page";
import { CUSTOM_KINDS, GRID_COLS_MAX, LAYER_MAX, PHONE_ORDER_MAX, GRID_GAP_MAX, GRID_ROW_MIN_MAX, GRID_ROWS_MAX, LAYOUT_SECTIONS, SLOT_MAX, type CellAlign, type GridCell, type LayoutSection, type PieceSettings, type SlotEntry } from "./sections";
import { cleanCell, overlaps, PLAIN_GRID, type GridInfo } from "../render/grid";
import { axisLayout, type SlotLayout } from "./layouts";
import { fits, type Scope } from "./scope";
import type { Canvas } from "./canvas";
import { CARD_TEMPLATE, zoneTemplate, ZONES, type Zone } from "./card";

export type { CellAlign, GridCell, PieceSettings };

export type PieceId = string;
export const OWN_ID = /^[a-z][a-z0-9-]{0,31}$/;
export const CUSTOM_ID = /^c\d+$/;
export const COPY_MAX = 19;
// "search~2": a copy of the piece "search".
export const COPY_ID = /^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;
// The kind an own piece's id names: "search" for "search" and "search~2".
export const baseId = (id: PieceId): string => COPY_ID.exec(id)?.[1] ?? id;
// "el:<address>": a library element moved out of its own place (F5). Its entry is "el".
export const EL_ADDRESS = /^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/;
export const isElId = (id: string): boolean => id.startsWith("el:") && EL_ADDRESS.test(id.slice(3));
export const EL_ENTRY = "el";

export interface Piece {
  id: PieceId;
  entry: SlotEntry;
  block?: string; // the block it prints with, when its box's part has another or none for its kind (F4)
  settings?: PieceSettings;
  cell?: GridCell; // grid mode only
  layer?: number; // grid mode: higher draws on top, -LAYER_MAX to LAYER_MAX, default 0 (F3)
  hidden?: true; // prints nothing, stays in the box (version 2's Waiting)
  phone?: PhoneRule; // phones only (F9)
}
// Phones only (F9): hide: not shown on phones. order: its place in the box's stack on phones
// (CSS order, so screen readers keep the reading order).
export interface PhoneRule {
  hide?: true;
  order?: number;
}

export interface GridBox {
  cols: number;
  rows?: number;
  gapX: number;
  gapY: number;
  rowMin: number;
  // Fine rows (T2): rows FINE_ROW px tall that grow with their content, no gap between them.
  fine?: true;
}

export interface SlotArrangement {
  pieces: Piece[]; // reading order, which is the order phones stack in. Hidden ones last.
  grid?: GridBox; // present: grid mode
  lined?: true; // the buyer chose Line up: drops insert in a line instead of making a grid (F3)
}
export type BoxArrangement = SlotArrangement;

export type BoxKey = string;
export const slotKey = (part: string, slot: string): BoxKey => `slot:${part}/${slot}`;
export const BOX_KEY = /^(slot:[a-zA-Z]+\.[\w-]+\/[\w-]+|el:[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15})$/;

export interface PartPick {
  part: string;
  modifiers: Record<string, unknown>;
}
export interface Layout {
  boxes: Record<BoxKey, BoxArrangement>; // only boxes the buyer changed
  page?: PagePlan; // regions and container sizes (F6). Left out: the plan the parts imply.
  canvases?: Record<string, Canvas>; // canvases the buyer changed (spec version 5, ./canvas.ts)
}
// What the layout code reads from a spec.
export interface LayoutSpec {
  parts: Partial<Record<LayoutSection, PartPick>>;
  layout?: Layout;
}

// A version 2 part pick, as saved skins held it (src/spec/migrate.ts reads these).
export interface PartPickV2 extends PartPick {
  slots?: Record<string, SlotArrangementV2>;
}
export interface SlotArrangementV2 {
  pieces: Piece[];
  grid?: GridBox;
  held?: Piece[];
}

export const shownPieces = (a: SlotArrangement): Piece[] => a.pieces.filter((p) => !p.hidden);
export const hiddenPieces = (a: SlotArrangement): Piece[] => a.pieces.filter((p) => p.hidden);
// What prints: the arrangement with its hidden pieces left out.
export const shown = (a: SlotArrangement): SlotArrangement => (a.pieces.some((p) => p.hidden) ? { ...a, pieces: shownPieces(a) } : a);

export interface SlotDef {
  label: string;
  template: string; // a Jcink template name, or "wrapper"
  kinds: string[];
  blocks: Record<string, string>;
  default: string[];
  axis: "row" | "column";
  grid?: GridInfo; // authored default cells
  layout?: SlotLayout; // the starting grid, from library/layouts.json (F3)
  who?: "member" | "guest"; // shown only to members or guests in the part's own markup (L1)
  list?: true; // a list a menu opens: stays a list box on a canvas (L1a-3)
  page?: true; // a page zone (above, under, left, right, footer): stays a slot beside a canvas
}

export interface PartDef {
  section: LayoutSection;
  slots: Record<string, SlotDef>;
  options?: string[]; // its option names ("side" makes a navigation part a side column, F6)
  openers?: string[]; // menus that open, written in its wrapper: canvas pieces of its own (L1a-3)
  card?: string; // the template its card zones fill (L2)
  // Bars where live words may sit (the Cover profile's header holds its fields, 2026-12-10).
  growBars?: string[];
  // Slots inside the elements a card prints whole after its zones (the Tabbed profile's tab
  // panels): they stay slots, never zone pieces.
  restSlots?: string[];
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

// What the editor knows about one library element (library/elements.json, F5c).
export interface ElementFacts {
  home: string | null; // its part template ("post_row", "wrapper"), or null inside a block
  fits: string[]; // the templates its macros work in
  tag: string;
  cls?: string; // its first class, for its name in the Layers list
  movable: boolean; // false for Jcink's pieces, scripts and elements an {{#if}} crosses
  hold: boolean; // it can hold other elements (canHold)
  inner?: string[]; // slots inside it ("<part>/<slot>"): it never moves into one of them
  stay?: string[]; // a script finds it from an element around it: only these slots keep it there
}

export interface LibraryIndex {
  version: number;
  parts: Record<string, PartDef>;
  migrations: Migration[];
  scope?: Scope; // library/scope.json. Without it, a slot's own kind list decides (old rule).
  elements?: Record<string, ElementFacts>; // library/elements.json (F5c)
  canvases?: Record<string, Canvas>; // library/canvases.json: each header's starting canvas (K2)
}

export const kindOf = (e: SlotEntry): string => (typeof e === "string" ? e : e.kind);
export const isOwn = (e: SlotEntry): e is string => typeof e === "string";
const isCustomKind = (k: string) => (CUSTOM_KINDS as readonly string[]).includes(k);

// The block a piece prints with in a slot, or undefined when there is none.
export const pieceBlock = (def: SlotDef, p: Piece): string | undefined => p.block ?? def.blocks[kindOf(p.entry)];

// Why a piece cannot sit in a slot, or null when it can.
export function misfit(lib: LibraryIndex, def: SlotDef, p: Piece): string | null {
  const kind = kindOf(p.entry);
  const block = pieceBlock(def, p);
  if (!block) return `does not take "${kind}"`;
  if (!lib.scope) return def.kinds.includes(kind) && !p.block ? null : `does not take "${kind}"`;
  const s = lib.scope[block];
  if (!s) return `has no block "${block}"`;
  if (s.kind !== kind) return `block "${block}" is not a ${kind}`;
  if (!fits(lib.scope, block, def.template)) return `"${kind}" cannot go in ${def.template}`;
  return null;
}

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

// The starting grid of a flow box (R1): the library's measured layout (library/layouts.json),
// so the page looks the same right after the first drop. When the buyer reordered the flow, or
// a kind has no measured cell, the slot's axis lays the pieces out instead. Hidden pieces stay
// hidden, with no cell. A slot with authored cells (part.json "grid") uses them.
export function startGrid(a: SlotArrangement, def: SlotDef): SlotArrangement {
  const seen = shownPieces(a).map(({ cell: _c, layer: _l, ...p }) => p);
  const hidden = hiddenPieces(a).map(({ cell: _c, layer: _l, ...p }) => p);
  if (def.grid) return { pieces: [...placeCells(seen, def.grid.cols, def.grid.place, () => undefined), ...hidden], grid: boxOf(def.grid) };
  const layout = def.layout ?? axisLayout(def.default, def.axis);
  const own = seen.filter((p) => isOwn(p.entry)).map((p) => p.id);
  const order = def.default.filter((k) => own.includes(k));
  const measured = own.every((k, i) => k === order[i] && layout.cells[k]);
  const use = measured ? layout : axisLayout(seen.map((p) => p.id), def.axis, layout.cols);
  let bottom = seen.reduce((m, p) => (use.cells[p.id] ? Math.max(m, use.cells[p.id]!.r + use.cells[p.id]!.h - 1) : m), 0);
  const placed = seen.map((p) => ({ ...p, cell: { ...(use.cells[p.id] ?? { c: 1, w: layout.cols, r: ++bottom, h: 1 }) } }));
  placed.sort((x, y) => readingOrder(x.cell, y.cell));
  return { pieces: [...placed, ...hidden], grid: { ...boxOf(PLAIN_GRID), cols: layout.cols } };
}

// The slot as the part draws it when the buyer has not touched it.
export function defaultArrangement(def: SlotDef): SlotArrangement {
  const pieces: Piece[] = def.default.map((k) => ({ id: k, entry: k }));
  if (!def.grid) return { pieces };
  return { pieces: placeCells(pieces, def.grid.cols, def.grid.place, () => undefined), grid: boxOf(def.grid) };
}

export function arrangementOf(spec: LayoutSpec, section: LayoutSection, def: SlotDef, slot: string): SlotArrangement {
  const pick = spec.parts[section];
  return (pick && spec.layout?.boxes[slotKey(pick.part, slot)]) ?? defaultArrangement(def);
}

// The boxes the buyer changed in one section's picked part, by slot name.
export function storedSlots(spec: LayoutSpec, section: LayoutSection): Record<string, SlotArrangement> {
  const pick = spec.parts[section];
  const out: Record<string, SlotArrangement> = {};
  if (!pick) return out;
  const head = `slot:${pick.part}/`;
  for (const [k, a] of Object.entries(spec.layout?.boxes ?? {})) if (k.startsWith(head)) out[k.slice(head.length)] = a;
  return out;
}

// The part pick as the renderer reads it: the stored slots, hidden pieces left out.
export function renderPick(spec: LayoutSpec, section: LayoutSection): PartPick & { slots?: Record<string, SlotArrangement>; canvas?: Canvas; zones?: Partial<Record<Zone, Canvas>> } {
  const pick = spec.parts[section]!;
  const slots = Object.fromEntries(Object.entries(storedSlots(spec, section)).map(([k, a]) => [k, shown(a)]));
  // A canvas (spec version 5) replaces the part's slots where it has one.
  const canvas = spec.layout?.canvases?.[`${pick.part}/main`];
  const out = Object.keys(slots).length ? { ...pick, slots } : pick;
  // A card's zones (L2) replace its template's slots.
  const zones = Object.fromEntries(ZONES.flatMap((z) => { const c = spec.layout?.canvases?.[`${pick.part}/${z}`]; return c ? [[z, c]] : []; })) as Partial<Record<Zone, Canvas>>;
  const withZones = Object.keys(zones).length ? { ...out, zones } : out;
  return canvas ? { ...withZones, canvas } : withZones;
}

// Stores a box, or leaves it out when it equals the part's default.
export function storeBox(spec: LayoutSpec, key: BoxKey, a: SlotArrangement | null): void {
  if (a) {
    spec.layout ??= { boxes: {} };
    spec.layout.boxes[key] = a;
    return;
  }
  if (!spec.layout) return;
  delete spec.layout.boxes[key];
  if (layoutEmpty(spec.layout)) delete spec.layout;
}

// A layout holding nothing the buyer changed.
export const layoutEmpty = (l: Layout): boolean => !Object.keys(l.boxes).length && !l.page && !Object.keys(l.canvases ?? {}).length;

// Boxes of parts that are not picked go (the part edit and loading do this).
export function dropUnpicked(spec: LayoutSpec): void {
  const picked = new Set(Object.values(spec.parts).map((p) => p?.part));
  // A part's own element (its address names the part) goes with it, from any box (F5c).
  const gone = (address: string) => {
    const part = /^([\w-]+\.[\w-]+)\//.exec(address)?.[1];
    return !!part && !picked.has(part);
  };
  for (const k of Object.keys(spec.layout?.boxes ?? {})) {
    const m = /^slot:([^/]+)\//.exec(k);
    if ((m && !picked.has(m[1]!)) || (k.startsWith("el:") && gone(k.slice(3)))) {
      storeBox(spec, k, null);
      continue;
    }
    const a = spec.layout!.boxes[k]!;
    if (a.pieces.some((p) => isElId(p.id) && gone(p.id.slice(3)))) storeBox(spec, k, { ...a, pieces: a.pieces.filter((p) => !(isElId(p.id) && gone(p.id.slice(3)))) });
  }
  // A canvas goes with its part.
  const canvases = spec.layout?.canvases;
  if (canvases) {
    for (const k of Object.keys(canvases)) if (!picked.has(k.slice(0, k.lastIndexOf("/")))) delete canvases[k];
    if (!Object.keys(canvases).length) delete spec.layout!.canvases;
    if (layoutEmpty(spec.layout!)) delete spec.layout;
  }
}

// ---------- Components ----------

export interface SlotPlace {
  section: LayoutSection;
  slot: string;
  def: SlotDef;
  arrangement: SlotArrangement;
}

// Every slot of every component in the spec, with what it holds now.
// The library with the spec's buyer boxes as slots of its header pick (S32). The same index
// when the page has no boxes.
export function withBuyerBoxes(spec: LayoutSpec, lib: LibraryIndex): LibraryIndex {
  const ids = boxesOf(spec.layout?.page);
  const head = spec.parts.header?.part;
  const part = head ? lib.parts[head] : undefined;
  if (!ids.length || !head || !part || ids.every((b) => part.slots[boxSlot(b)])) return lib;
  const slots = { ...part.slots };
  for (const b of ids) slots[boxSlot(b)] = { ...BOX_SLOT, kinds: [], blocks: {}, default: [] };
  return { ...lib, parts: { ...lib.parts, [head]: { ...part, slots } } };
}

export function componentSlots(spec: LayoutSpec, index: LibraryIndex): Map<string, SlotPlace[]> {
  const lib = withBuyerBoxes(spec, index);
  const out = new Map<string, SlotPlace[]>();
  for (const section of LAYOUT_SECTIONS) {
    const pick = spec.parts[section];
    const part = pick && lib.parts[pick.part];
    if (!pick || !part) continue;
    for (const [slot, def] of Object.entries(part.slots)) {
      const key = componentOf(section, def.template);
      const list = out.get(key) ?? [];
      list.push({ section, slot, def, arrangement: arrangementOf(spec, section, def, slot) });
      out.set(key, list);
    }
  }
  return out;
}

// How many times an own id may appear in a component: once, or as often as the parts' defaults
// already show it (the sidebar menu's two headings). Copies have ids of their own.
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

// The next free id for one more piece of a kind in a component: the kind itself, then kind~2
// up to kind~19. Null when every one is taken.
export function nextOwnId(pieces: Piece[], kind: string): PieceId | null {
  const taken = new Set(pieces.map((p) => p.id));
  if (!taken.has(kind)) return kind;
  for (let n = 2; n <= COPY_MAX; n++) if (!taken.has(`${kind}~${n}`)) return `${kind}~${n}`;
  return null;
}

export const allPieces = (places: SlotPlace[]): Piece[] => places.flatMap((p) => p.arrangement.pieces);

// ---------- Moved elements (F5c) ----------

// Templates an element may travel between: header and navigation share the wrapper, a post row
// holds its mini profile. Every other template keeps its elements.
export const familyOf = (t: string): string[] => (t === "post_row" || t === "mini_profile" ? ["post_row", "mini_profile"] : [t]);

// An element's facts, by its address. A copy's elements ("fh-search~2@0") share the block's.
export const factsOf = (lib: LibraryIndex, address: string): ElementFacts | undefined => lib.elements?.[address.replace(/~\d{1,2}@/, "@")];

// The template a block's piece prints in now, for an element inside it (null when it is in none).
export function blockTemplate(spec: LayoutSpec, lib: LibraryIndex, address: string): string | null {
  const source = address.split("@")[0]!;
  const block = source.replace(/~\d{1,2}$/, "");
  const copy = /~(\d{1,2})$/.exec(source)?.[1];
  for (const [, places] of componentSlots(spec, lib))
    for (const { def, arrangement } of places)
      for (const p of arrangement.pieces) if (pieceBlock(def, p) === block && (copy ? p.id.endsWith(`~${copy}`) : !COPY_ID.test(p.id))) return def.template;
  return null;
}

// Why an element cannot go into a part's slot, or null when it can.
export function elementMisfit(spec: LayoutSpec, lib: LibraryIndex, address: string, part: string, slot: string, def: SlotDef): string | null {
  const f = factsOf(lib, address);
  if (!f) return `has no element ${address}`;
  if (!f.movable) return "stays where it is";
  if (!f.fits.includes(def.template)) return `cannot go in ${def.template}`;
  const from = f.home ?? blockTemplate(spec, lib, address);
  if (from && !familyOf(from).includes(def.template)) return `stays in ${from}`;
  if (f.inner?.includes(`${part}/${slot}`) || (f.home === null && f.inner?.includes(slot))) return "cannot move inside itself";
  if (f.stay && !f.stay.includes(`${part}/${slot}`)) return "is read by a script where it is";
  return null;
}

// Where an element piece sits now: the box key and the piece, or null when it is at home.
export function elementBox(spec: LayoutSpec, address: string): { key: BoxKey; piece: Piece } | null {
  for (const [key, a] of Object.entries(spec.layout?.boxes ?? {})) {
    const piece = a.pieces.find((p) => p.id === `el:${address}`);
    if (piece) return { key, piece };
  }
  return null;
}

// ---------- The rules every arrangement keeps ----------

// Empty when every rule holds for every component. Each message names the spot.
export function checkLayout(spec: LayoutSpec, index: LibraryIndex, only?: Set<string>): string[] {
  const lib = withBuyerBoxes(spec, index);
  const errors: string[] = [];
  const picked = new Map<string, LayoutSection>();
  for (const section of LAYOUT_SECTIONS) {
    const pick = spec.parts[section];
    if (!pick) continue;
    const part = lib.parts[pick.part];
    if (!part) {
      errors.push(`${section}: unknown part ${pick.part}`);
      continue;
    }
    if (part.section !== section) errors.push(`${section}: ${pick.part} is a ${part.section} part`);
    picked.set(pick.part, section);
  }
  for (const key of Object.keys(spec.layout?.boxes ?? {})) {
    // Element boxes (F5): the address must exist in the picked parts. The editor checks that.
    if (key.startsWith("el:")) {
      if (!isElId(key)) errors.push(`unknown box "${key}"`);
      continue;
    }
    const m = /^slot:([^/]+)\/([\w-]+)$/.exec(key);
    if (!m) errors.push(`unknown box "${key}"`);
    else if (!picked.has(m[1]!)) errors.push(`box "${key}": ${m[1]} is not picked`);
    else if (!lib.parts[m[1]!]?.slots[m[2]!]) errors.push(`${m[1]} has no slot "${m[2]}"`);
  }
  for (const [key, places] of componentSlots(spec, lib)) {
    if (only && !only.has(key)) continue;
    const { kept } = splitDrawn(spec, places);
    errors.push(...checkComponent(key, kept, lib, places));
  }
  // Moved elements (F5c): each sits in one box at most, and only where it fits.
  const seen = new Set<string>();
  for (const [key, a] of Object.entries(spec.layout?.boxes ?? {})) {
    const m = /^slot:([^/]+)\/([\w-]+)$/.exec(key);
    for (const p of a.pieces) {
      if (!isElId(p.id)) continue;
      if (seen.has(p.id)) errors.push(`"${p.id}" sits in two boxes`);
      seen.add(p.id);
      const def = m ? lib.parts[m[1]!]?.slots[m[2]!] : undefined;
      if (m && def && lib.elements) {
        const why = elementMisfit(spec, lib, p.id.slice(3), m[1]!, m[2]!, def);
        if (why) errors.push(`${key}: ${p.id} ${why}`);
      }
      if (!m && !p.hidden) errors.push(`${key}: elements only rest hidden here`);
    }
  }
  // A library element moved onto a header canvas (K3) sits there alone, like in a box.
  for (const [key, c] of Object.entries(spec.layout?.canvases ?? {}))
    for (const p of c.pieces) {
      if (!isElId(p.id)) continue;
      if (seen.has(p.id)) errors.push(`"${p.id}" sits in two boxes`);
      seen.add(p.id);
      if (lib.elements && !lib.elements[p.id.slice(3).replace(/~\d{1,2}@/, "@")]) errors.push(`canvas ${key}: ${p.id} is no element`);
    }
  // The page plan (F6) fits the navigation part's kind.
  const page = spec.layout?.page;
  if (page) errors.push(...checkPage(page, pageNavKind(spec, lib)));
  return errors;
}

// A side column (Sidebar, Icon rail) or a top bar, from the navigation part's options (F6).
export function pageNavKind(spec: LayoutSpec, lib: LibraryIndex): NavKind {
  const pick = spec.parts.navigation;
  return pick && lib.parts[pick.part]?.options?.includes("side") ? "side" : "bar";
}

// A part switch can leave the page plan wrong for the new navigation (a top bar's regions for
// a sidebar). The plan then starts again from the parts, keeping its sizes.
export function fitPage(spec: LayoutSpec, lib: LibraryIndex): void {
  const page = spec.layout?.page;
  if (!page || !checkPage(page, pageNavKind(spec, lib)).length) return;
  const mods = spec.parts.navigation?.modifiers ?? {};
  page.regions = defaultPage(pageNavKind(spec, lib), { place: mods.place, side: mods.side }).regions;
}

// A section drawn as a canvas (spec version 5) holds the pieces of its wrapper slots in the
// canvas, not in the slots, and its buyer boxes (box-c<n>) stay slots. It keeps the slots that
// still hold pieces and lists the canvas pieces' ids. Each canvas names its own pieces, so the
// once-per-component rule counts only the slots kept (a menu canvas's old default list never
// clashes with a link moved into a header box).
export function splitDrawn(spec: LayoutSpec, places: SlotPlace[]): { kept: SlotPlace[]; drawn: string[] } {
  const canvasOf = (section: LayoutSection) => spec.layout?.canvases?.[`${spec.parts[section]?.part}/main`];
  // A card's zones (L2) hold the pieces of its template's slots.
  const zonesOf = (section: LayoutSection) => ZONES.flatMap((z) => spec.layout?.canvases?.[`${spec.parts[section]?.part}/${z}`] ?? []);
  // A slot is drawn by the zones of its template (the mini profile's zone holds the mini slot).
  const zoned = (p: SlotPlace) => !!CARD_TEMPLATE[p.section] && ZONES.some((z) => !!spec.layout?.canvases?.[`${spec.parts[p.section]?.part}/${z}`] && zoneTemplate(CARD_TEMPLATE[p.section]!, z) === p.def.template);
  const drawnSlot = (p: SlotPlace) => zoned(p) || (!!canvasOf(p.section) && p.def.template === "wrapper" && !/^box-/.test(p.slot) && !p.def.page && !p.def.list);
  const sections = [...new Set(places.filter(drawnSlot).map((p) => p.section))];
  return { kept: places.filter((p) => !drawnSlot(p)), drawn: sections.flatMap((sec) => [...(canvasOf(sec)?.pieces ?? []), ...zonesOf(sec).flatMap((c) => c.pieces)].map((q) => q.id)) };
}

export function checkComponent(key: string, places: SlotPlace[], lib: LibraryIndex, allowFrom: SlotPlace[] = places): string[] {
  const errors: string[] = [];
  const allowed = allowance(allowFrom);
  const ownCount = new Map<string, number>();
  const customIds = new Set<string>();
  for (const { section, slot, def, arrangement: a } of places) {
    const where = `${section}/${slot}`;
    const all = a.pieces;
    if (all.length > SLOT_MAX) errors.push(`${where}: more than ${SLOT_MAX} pieces`);
    const ids = new Set<string>();
    for (const p of all) {
      const kind = kindOf(p.entry);
      if (isElId(p.id) || kind === EL_ENTRY) {
        if (!isElId(p.id) || kind !== EL_ENTRY) errors.push(`${where}: element piece "${p.id}" is malformed`);
        if (ids.has(p.id)) errors.push(`${where}: id "${p.id}" is used twice`);
        ids.add(p.id);
        continue;
      }
      // Rule 1: the piece fits the slot's template (scope), and prints with a block.
      const bad = misfit(lib, def, p);
      if (bad) errors.push(`${where}: ${bad}`);
      if (p.block && p.block === def.blocks[kind]) errors.push(`${where}: "${p.id}" names the block it has anyway`);
      // Rule 6: ids.
      if (isOwn(p.entry)) {
        if (isCustomKind(kind)) errors.push(`${where}: "${kind}" needs its settings`);
        if (baseId(p.id) !== kind || !(OWN_ID.test(p.id) || COPY_ID.test(p.id))) errors.push(`${where}: piece "${kind}" has id "${p.id}"`);
        if (p.id !== kind && lib.scope?.[pieceBlock(def, p) ?? ""]?.copyable === false) errors.push(`${where}: "${kind}" cannot be copied`);
        ownCount.set(p.id, (ownCount.get(p.id) ?? 0) + 1);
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
    // Phone rules (F9): a hide or a place in the phone stack, nothing empty.
    for (const p of a.pieces) {
      const ph = p.phone;
      if (!ph) continue;
      if (!ph.hide && ph.order === undefined) errors.push(`${where}: "${p.id}" has an empty phone rule`);
      if (ph.order !== undefined && !(Number.isInteger(ph.order) && ph.order >= 0 && ph.order <= PHONE_ORDER_MAX)) errors.push(`${where}: "${p.id}" has phone order ${ph.order}`);
    }
    // Rule 4: grid or flow.
    if (a.grid) {
      const box = a.grid;
      if (!(box.cols >= 1 && box.cols <= GRID_COLS_MAX)) errors.push(`${where}: ${box.cols} columns`);
      if (box.rows !== undefined && !(box.rows >= 1 && box.rows <= GRID_ROWS_MAX)) errors.push(`${where}: ${box.rows} rows`);
      if (!(box.gapX >= 0 && box.gapX <= GRID_GAP_MAX && box.gapY >= 0 && box.gapY <= GRID_GAP_MAX)) errors.push(`${where}: gaps out of range`);
      if (!(box.rowMin >= 0 && box.rowMin <= GRID_ROW_MIN_MAX)) errors.push(`${where}: row height out of range`);
      if (a.lined) errors.push(`${where}: a grid cannot be lined up`);
      const seen = shownPieces(a);
      // Pieces may overlap (F3): their layers decide which draws on top.
      seen.forEach((p, i) => {
        const c = p.cell;
        if (!c) return errors.push(`${where}: "${p.id}" has no cell`);
        if (c.c < 1 || c.w < 1 || c.c + c.w - 1 > box.cols || c.r < 1 || c.h < 1 || c.r + c.h - 1 > GRID_ROWS_MAX) errors.push(`${where}: "${p.id}" sits outside the grid`);
        const prev = seen[i - 1]?.cell;
        if (prev && readingOrder(prev, c) > 0) errors.push(`${where}: pieces are not in reading order`);
      });
      // Hidden pieces keep a cell when the grid had room for one (below the others).
      for (const p of hiddenPieces(a)) {
        const c = p.cell;
        if (c && (c.c < 1 || c.w < 1 || c.c + c.w - 1 > box.cols || c.r < 1 || c.h < 1 || c.r + c.h - 1 > GRID_ROWS_MAX)) errors.push(`${where}: "${p.id}" sits outside the grid`);
      }
      for (const p of a.pieces) if (p.layer !== undefined && !(Number.isInteger(p.layer) && Math.abs(p.layer) <= LAYER_MAX)) errors.push(`${where}: "${p.id}" has layer ${p.layer}`);
      const firstHidden = a.pieces.findIndex((p) => p.hidden);
      if (firstHidden >= 0 && a.pieces.slice(firstHidden).some((p) => !p.hidden)) errors.push(`${where}: hidden pieces come last`);
    } else {
      for (const p of a.pieces) if (p.cell) errors.push(`${where}: "${p.id}" has a cell in a flow spot`);
      for (const p of a.pieces) if (p.layer !== undefined) errors.push(`${where}: "${p.id}" has a layer in a flow spot`);
    }
  }
  // Rule 3: an own id at most once per component (or as often as the defaults show it).
  for (const [id, n] of ownCount) if (n > Math.max(1, allowed.get(id) ?? 0)) errors.push(`${key}: "${id}" shows ${n} times`);
  return errors;
}
