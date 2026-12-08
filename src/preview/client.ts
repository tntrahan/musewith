// The live preview page in the buyer's browser: /skin-builder/preview/
// Loads the preview pack (built by scripts/build-preview.ts), puts the page together with
// composePreview, and shows it in a locked-down frame. The fine-tune panel (tune.ts) edits a
// copy of the picked skin, and the frame redraws after each change. Bundled to
// site/skin-builder/preview/preview.js by scripts/build-preview.ts.
//
// Protection (CLAUDE.md section 7): the pack holds no Jcink templates, macros or wrapper.
// Class names are scrambled fresh on every render and stylesheet comments dropped (scramble.ts). The frame adds
// a watermark built into the page's styles and blocks right-click and copying
// as a speed bump. It never blocks dev tools. The frame runs without the site's origin, so
// skin scripts can't read the visitor's MuseWith login.

import { mix } from "../color/color";
import "./wa";
import type { ThemeSpec } from "../spec/schema";
import type { Pack, PackPage, PackPart, PreviewPage } from "./pack";
import { composePreview } from "./compose";
import { compactStyles, scrambleClasses } from "./scramble";
import { buildTuner, PHONE_QUERY, SECTION_LABELS, type FontGroup, type PartEntry, type PickedElement, type Seen } from "./tune";

// Phones get the free changes and a small preview that stays in view (Tracey, 2026-12-05).
const onPhone = matchMedia(PHONE_QUERY);
import { dropPiece, entryKind, upgradePick, moveAcross, movePiece, moveToSlot, partFields, pieceAt, setSlotRows, slotRows, usesCoverField } from "../render/blocks";
import type { FieldInfo } from "../render/frame";
import { BLOCK_KINDS, CUSTOM_KINDS, LAYOUT_SECTIONS, SPLITS, type CustomKind, NUDGE_MAX, type BlockKind, type LayoutSection, type SlotEntry } from "../spec/sections";
import { type EmptySlot, protect, type ScrollMark } from "./frame-script";
import { addToGrid, dropHeld, gridInfoOf, gridState, gridView, moveInGrid, placeHeld, removeFromGrid, resizeInGrid, writeGrid, type GridState } from "../render/grid";
import type { GridCell } from "../spec/sections";
import { clearDraft, deleteSkin, getSkin, hasDevicePicture, listSkins, loggedIn, readDraft, saveSkin, writeDraft, type SkinSummary } from "./saved";

interface SpecEntry {
  id: string;
  name: string;
  spec: ThemeSpec;
}

const ROOT = "/skin-builder/preview/pack/";
const cache = new Map<string, Promise<unknown>>();
function load<T>(file: string): Promise<T> {
  if (!cache.has(file)) {
    cache.set(
      file,
      fetch(ROOT + file).then((r) => {
        if (!r.ok) throw new Error(`Could not load ${file}`);
        return r.json();
      }),
    );
  }
  return cache.get(file) as Promise<T>;
}

const state = {
  spec: "",
  page: "index" as PreviewPage,
  theme: "light" as "light" | "dark",
  // Who looks at the board (Tracey, 2026-12-07: account links were hidden, so they couldn't
  // move). The sample pages are a guest's. Member turns on what members see.
  viewer: "member" as "member" | "guest",
  // Phones open in the Phone view (approved 2026-12-07).
  width: (matchMedia("(max-width: 699px)").matches ? "phone" : "desktop") as View,
  // Zoom in: show a shrunk view at full size, with scrolling.
  zoom: false,
  scroll: null as ScrollMark | null,
  // Move mode: boxes a part marks as movable can be dragged in the preview.
  move: false,
  // Clicking any element in the preview opens its settings (picked), except in Move things.
  picked: null as PickedElement | null,
};
// The buyer's edited copy of each example skin, kept while they switch between skins.
const edited = new Map<string, ThemeSpec>();
let original: SpecEntry[] = [];

// The page as a logged-in admin sees it. Jcink prints the viewer's group in class names
// (m-<group> shows member parts, g-<group> guest parts, acp- and mcp- the staff links), and
// the sample pages are a guest's (group 2). Only whole class names change.
function asMember(html: string): string {
  const swap: Record<string, string> = { "m-2": "m-4", "g-2": "g-4", "acp-0": "acp-1", "mcp-0": "mcp-1", "group-2": "group-4" };
  // The guest's welcome has no name. Members see a sample one, like the sample staff names.
  html = html.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g, "$1Member Name$2");
  return html.replace(/\bclass=(["'])([^"']*)\1/g, (_m, q: string, v: string) => `class=${q}${v.split(/(\s+)/).map((t) => swap[t] ?? t).join("")}${q}`);
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const current = (): ThemeSpec => {
  if (!edited.has(state.spec)) edited.set(state.spec, structuredClone((original.find((s) => s.id === state.spec) ?? original[0]!).spec));
  return edited.get(state.spec)!;
};

addEventListener("message", (e) => {
  const frame = $<HTMLIFrameElement>("pv-frame");
  if (e.source !== frame.contentWindow) return;
  if (typeof e.data?.mwScroll?.top === "number") state.scroll = e.data.mwScroll;
  // A box the buyer dragged in move mode: save its place and redraw from the spec.
  const mv = e.data?.mwMove;
  if (mv && typeof mv.id === "string" && typeof mv.x === "number" && typeof mv.y === "number") {
    const spec = current();
    (spec.tokens.positions ??= {})[mv.id] = { x: Math.min(1, Math.max(0, mv.x)), y: Math.min(1, Math.max(0, mv.y)) };
    onMoved?.();
    void render();
  }
  // A piece the buyer dragged or moved with the keys in move mode (src/render/blocks.ts).
  const pc = e.data?.mwPiece;
  if (pc && typeof pc.id === "string") {
    // A drop that changes nothing (onto a spot that doesn't take the piece) still redraws, so
    // the piece goes back where it was.
    if (applyPieceMove(pc)) onMoved?.();
    void render();
  }
  // A piece dropped on a placement grid's cells, or resized by its corner grip.
  const gd = e.data?.mwGrid;
  if (gd && typeof gd.id === "string" && typeof gd.grid === "string") {
    if (applyGridMove(gd.id, gd.grid, gd.cell, gd.init)) onMoved?.();
    void render();
  }
  // A drag that turned a spot into a grid but landed nowhere: draw the page as it was.
  if (e.data?.mwRedraw) void render();
  // The trash can on a piece in the preview: take it out (it waits in Add pieces).
  const rm = e.data?.mwRemove;
  if (rm && typeof rm.id === "string") {
    if (applyRemove(rm.id)) {
      state.picked = null;
      onMoved?.();
    }
    void render();
  }
  const gs = e.data?.mwGridSize;
  if (gs && typeof gs.id === "string") {
    if (applyGridSize(gs.id, Number(gs.w), Number(gs.h))) onMoved?.();
    void render();
  }
  // Where a piece from the drawer landed (null: nowhere, or Escape).
  if (placing && "mwAdd" in (e.data ?? {})) {
    const m = e.data.mwAdd;
    const { entry, held } = placing;
    stopPlacing(false);
    if (m && applyAdd(entry, m, held)) onMoved?.();
    void render();
  }
  // Escape in the preview: put the picked element down.
  if (e.data?.mwUnpick && state.picked) {
    state.picked = null;
    tunerRedraw?.();
  }
  // An element the buyer picked in Style things mode.
  const pk = e.data?.mwPick;
  if (!state.move && Array.isArray(pk?.chain) && pk.chain.length && typeof pk.chain[0].a === "string") {
    state.picked = pickedFrom(pk.chain, typeof pk.piece === "string" && /^\w+\.\w+\.\d+$/.test(pk.piece) ? pk.piece : undefined);
    onPicked?.();
  }
  // Where a color is used: none on this page, so try the next sample page.
  if (typeof e.data?.mwFound === "number" && finding) {
    const next = e.data.mwFound === 0 ? finding.pages.shift() : undefined;
    if (next) {
      state.page = next;
      state.scroll = null;
      void render();
    } else finding = null;
  }
  // A sample link inside the preview: show that sample page.
  const go = e.data?.mwGo;
  if (go === "index" || go === "forum" || go === "topic" || go === "profile" || go === "members") {
    state.page = go;
    state.scroll = null;
    void render();
  }
});

// ---------- Saving (src/preview/saved.ts) ----------

// The saved skin on screen, if any, and its last saved spec (Undo all changes goes back to it).
const saved = { id: "", spec: null as ThemeSpec | null, list: [] as SkinSummary[], max: 25, member: false };
const saveStatus = (text: string) => ($("pv-save-status").textContent = text);

// ---------- Undo and Redo (usability pass, 2026-12-07) ----------
// Every change ends in keepDraft, so that is where the history notes it: the spec as it was
// before goes on the Undo list. Changes less than 700ms apart (a slider, typing) count as one.
// Each base skin keeps its own lists. Opening a saved skin starts them fresh.
const HISTORY_MAX = 60;
const hist = new Map<string, { undo: string[]; redo: string[]; last: string; at: number }>();
function histFor(): { undo: string[]; redo: string[]; last: string; at: number } {
  let h = hist.get(state.spec);
  if (!h) hist.set(state.spec, (h = { undo: [], redo: [], last: JSON.stringify(current()), at: 0 }));
  return h;
}
function noteChange(): void {
  const h = histFor();
  const now = JSON.stringify(current());
  if (now === h.last) return;
  const t = Date.now();
  if (t - h.at > 700 || !h.undo.length) {
    h.undo.push(h.last);
    if (h.undo.length > HISTORY_MAX) h.undo.shift();
  }
  h.at = t;
  h.last = now;
  h.redo = [];
  drawHistory();
}
function freshHistory(): void {
  hist.delete(state.spec);
  drawHistory();
}
function stepHistory(back: boolean): void {
  const h = histFor();
  const from = back ? h.undo : h.redo;
  const to = back ? h.redo : h.undo;
  const spec = from.pop();
  if (spec === undefined) return;
  to.push(JSON.stringify(current()));
  edited.set(state.spec, JSON.parse(spec) as ThemeSpec);
  h.last = spec;
  h.at = 0;
  state.picked = null;
  writeDraft({ base: state.spec, ...(saved.id ? { savedId: saved.id } : {}), name: $<HTMLInputElement>("pv-name").value, spec: current() });
  tunerRedraw?.();
  drawHistory();
  void render();
}
function drawHistory(): void {
  const h = hist.get(state.spec);
  $<HTMLButtonElement>("pv-undo").disabled = !h?.undo.length;
  $<HTMLButtonElement>("pv-redo").disabled = !h?.redo.length;
}

let draftTimer: ReturnType<typeof setTimeout> | undefined;
function keepDraft(): void {
  noteChange();
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => writeDraft({ base: state.spec, ...(saved.id ? { savedId: saved.id } : {}), name: $<HTMLInputElement>("pv-name").value, spec: current() }), 400);
}

// Back to the saved version when a saved skin is open, else to the base skin. Undo brings the
// changes back.
let tunerCtxReset: () => void = () => {};

function drawSaveRow(): void {
  // "Back to saved" sits with the saving (approved 2026-12-07). With nothing saved it starts over.
  $("pv-back").textContent = saved.id ? "Back to saved" : "Start over";
  $("pv-login").hidden = saved.member;
  $("pv-save-tools").hidden = !saved.member;
  if (!saved.member) return;
  $("pv-save").textContent = saved.id ? "Save changes" : "Save";
  $("pv-save-new").hidden = !saved.id;
  $("pv-delete").hidden = !saved.id;
  const pick = $<HTMLSelectElement>("pv-saved");
  pick.replaceChildren(
    Object.assign(document.createElement("option"), { value: "", textContent: saved.list.length ? `Your saved skins (${saved.list.length} of ${saved.max})` : "No saved skins yet" }),
    ...saved.list.map((s) => Object.assign(document.createElement("option"), { value: s.id, textContent: s.name })),
  );
  pick.value = saved.id;
  pick.disabled = !saved.list.length;
}

async function refreshList(): Promise<void> {
  const r = await listSkins();
  saved.list = r.skins;
  saved.max = r.max;
}

// A skin saved before a part's spots changed may name a spot the part no longer has. Drop
// those arrangements, so the skin opens with the part's own order there.
function tidySlots(spec: ThemeSpec): ThemeSpec {
  for (const section of LAYOUT_SECTIONS) {
    const pick = spec.parts[section];
    const part = loadedParts.find((p) => p.id === pick.part);
    const have = part?.slots ?? {};
    // Spots that were merged into one (a placement grid) hand their pieces over first.
    if (part) upgradePick(part, pick);
    for (const key of ["slots", "layout", "pieces", "grid"] as const) {
      const map = pick[key] as Record<string, unknown> | undefined;
      if (!map) continue;
      for (const name of Object.keys(map)) if (!(name in have)) delete map[name];
      if (!Object.keys(map).length) delete pick[key];
    }
  }
  return spec;
}

async function openSaved(id: string, redraw: () => void): Promise<void> {
  saveStatus("Opening…");
  try {
    const s = await getSkin(id);
    saved.id = s.id;
    saved.spec = structuredClone(s.spec);
    edited.set(state.spec, tidySlots(s.spec));
    freshHistory();
    $<HTMLInputElement>("pv-name").value = s.name;
    history.replaceState(null, "", `?skin=${encodeURIComponent(s.id)}`);
    clearDraft();
    saveStatus(`Opened ${s.name}.`);
  } catch (e) {
    saveStatus((e as Error).message);
  }
  drawSaveRow();
  redraw();
  void render();
}

async function save(asNew: boolean): Promise<void> {
  const nameIn = $<HTMLInputElement>("pv-name");
  const name = nameIn.value.trim() || current().board.name;
  nameIn.value = name;
  const spec = current();
  saveStatus("Saving…");
  try {
    const r = await saveSkin(name, spec, asNew ? undefined : saved.id || undefined);
    saved.id = r.id;
    saved.spec = structuredClone(spec);
    history.replaceState(null, "", `?skin=${encodeURIComponent(r.id)}`);
    await refreshList();
    clearDraft();
    saveStatus(`Saved ${r.name}.${hasDevicePicture(spec) ? " The picture from this device stays here only. Paste its address from your board's File Manager to keep it." : ""}`);
  } catch (e) {
    saveStatus((e as Error).message);
  }
  drawSaveRow();
}

// A color the buyer opened in the panel, while the preview looks for where it shows.
let finding: { hex: string; kind: "text" | "fill" | "line"; pages: PreviewPage[] } | null = null;
function sendFind(): void {
  if (finding) $<HTMLIFrameElement>("pv-frame").contentWindow?.postMessage({ mwFind: { hex: finding.hex, kind: finding.kind } }, "*");
}

// Set by start(): lets the panel's position sliders follow a drag.
let onMoved: (() => void) | undefined;
let onPicked: (() => void) | undefined;
// The kind of each block the loaded parts use, by block id, to name a picked element.
const blockKinds = new Map<string, string>();

// ---------- Pieces drawer (Tracey, 2026-12-07: "drag new elements onto the page") ----------
// The drawer above the preview lists, for each component on the page, the pieces the buyer can
// add: the layout's own pieces not placed yet (each shows once per component) and the buyer's
// own link, fact or words. Drag one onto the page, or tap it and then tap where it goes. The
// frame lights up every spot that takes it (PLACE_JS in frame-script.ts) and answers where it
// landed. Desktop and Tablet only, like every layout change.
const SLOT_FULL = 12;
const OWN_WORDS: Record<CustomKind, string> = { link: "Your own link", fact: "Your own fact", text: "Your own words" };
// held: a piece from a grid's "Waiting to be placed" list, which leaves that list once placed.
let placing: { entry: SlotEntry; chip: HTMLElement | null; held?: HeldRef } | null = null;
interface HeldRef {
  section: LayoutSection;
  slot: string;
  h: number;
}
let drawerOpen = false;
// How many pieces wait to be placed on this page, to open the drawer when a drop adds one.
let heldSeen = 0;
let pageSections: LayoutSection[] = [];
let customPiece: ((form: HTMLElement, kind: CustomKind, done: (e: SlotEntry) => void, cancel: () => void) => void) | undefined;

const frameWin = () => $<HTMLIFrameElement>("pv-frame").contentWindow;

// What a component can still take: the layout's own kinds it doesn't hold, and the buyer's own.
function addable(section: LayoutSection): { own: string[]; custom: CustomKind[] } {
  const pick = current().parts[section];
  const slots = Object.entries(loadedParts.find((p) => p.id === pick.part)?.slots ?? {});
  const room = slots.filter(([n, i]) => ((pick.slots?.[n] ?? i.default) as SlotEntry[]).length < SLOT_FULL);
  const held = new Set(slots.flatMap(([n, i]) => [...((pick.slots?.[n] ?? i.default) as SlotEntry[]), ...(pick.grid?.[n]?.held ?? []).map((h) => h.entry)].filter((e): e is string => typeof e === "string")));
  const kinds = [...new Set(room.flatMap(([, i]) => i.kinds))];
  const custom = (CUSTOM_KINDS as readonly string[]) as CustomKind[];
  return { own: kinds.filter((k) => !custom.includes(k as CustomKind) && !held.has(k)), custom: custom.filter((k) => kinds.includes(k)) };
}

// A piece's name for the buyer: its kind, or the buyer's own words for their own pieces.
function pieceName(e: SlotEntry): string {
  if (typeof e === "string") return BLOCK_KINDS[e as BlockKind] ?? e;
  const own = e as { kind: CustomKind; label?: string; text?: string };
  return own.label ? `${OWN_WORDS[own.kind]}: ${own.label}` : own.text ? `${OWN_WORDS[own.kind]}: ${own.text.slice(0, 24)}` : OWN_WORDS[own.kind];
}
const slotInfo = (section: LayoutSection, slot: string) => loadedParts.find((p) => p.id === current().parts[section].part)?.slots?.[slot];
// True when a component already has this piece of the layout's own, placed or waiting.
function sectionHolds(section: LayoutSection, kind: string): boolean {
  const pick = current().parts[section];
  return Object.entries(loadedParts.find((p) => p.id === pick.part)?.slots ?? {}).some(
    ([n, i]) => ((pick.slots?.[n] ?? i.default) as SlotEntry[]).includes(kind) || (pick.grid?.[n]?.held ?? []).some((h) => h.entry === kind),
  );
}
const isCell = (c: unknown): c is GridCell =>
  !!c && typeof c === "object" && ["c", "w", "r", "h"].every((k) => Number.isInteger((c as Record<string, unknown>)[k]));
// The grid state of a slot, with its column count, or null when the slot has no grid.
function gridOf(section: LayoutSection, slot: string): { st: GridState; cols: number } | null {
  const pick = current().parts[section];
  const info = slotInfo(section, slot);
  const g = info && gridInfoOf(info, pick.grid?.[slot]);
  if (!info || !g) return null;
  const list = (pick.slots?.[slot] ?? info.default) as SlotEntry[];
  return { st: gridState(g, list, pick.grid?.[slot]), cols: gridView(g, list, pick.grid?.[slot]).cols };
}

// A piece dropped on grid cells. Within its own grid it moves there. From another spot of the
// component (or across header and menu) it moves into the grid first, then to the cells.
// Pieces it covers wait in the grid's held list.
function applyGridMove(id: string, grid: string, cell: unknown, init?: unknown): boolean {
  if (!isCell(cell)) return false;
  const [section, slot, num] = id.split(".");
  const [gsec, gslot] = grid.split(".");
  if (!section || !slot || !gsec || !gslot) return false;
  if (!(LAYOUT_SECTIONS as readonly string[]).includes(gsec)) return false;
  // A spot without a grid became one in the frame when the drag began (the dragged piece's own
  // spot, or another spot of the same component): init holds the cells the frame measured for
  // its pieces, in list order. Store them first, then move.
  if (Array.isArray(init)) {
    const ip = current().parts[gsec as LayoutSection];
    const iinfo = slotInfo(gsec as LayoutSection, gslot);
    const list = iinfo ? ((ip.slots?.[gslot] ?? iinfo.default) as SlotEntry[]) : [];
    if (iinfo && !iinfo.grid && !ip.grid?.[gslot] && init.length === list.length && init.every((c) => c === null || isCell(c))) {
      writeGrid(ip, gslot, { list: list.slice(), cells: [], held: [] });
      ip.grid![gslot]!.cells = init as (GridCell | null)[];
    }
  }
  const g = gridOf(gsec as LayoutSection, gslot);
  if (!g) return false;
  const gp = current().parts[gsec as LayoutSection];
  if (section === gsec && slot === gslot) {
    const i = Number(num);
    if (!g.st.list[i]) return false;
    writeGrid(gp, gslot, moveInGrid(g.st, i, cell, g.cols));
    keepDraft();
    return true;
  }
  // The piece, before it leaves its spot.
  const src = current().parts[section as LayoutSection];
  const sinfo = slotInfo(section as LayoutSection, slot);
  const entry = sinfo ? ((src.slots?.[slot] ?? sinfo.default) as SlotEntry[])[Number(num)] : undefined;
  if (entry === undefined) return false;
  const before = structuredClone(current().parts);
  if (!applyPieceMove({ id, toSlot: grid })) return false;
  const after = gridOf(gsec as LayoutSection, gslot);
  const key = JSON.stringify(entry);
  const at = after ? after.st.list.map((e) => JSON.stringify(e)).lastIndexOf(key) : -1;
  if (!after || at < 0) {
    current().parts = before;
    return false;
  }
  writeGrid(gp, gslot, moveInGrid(after.st, at, cell, after.cols));
  keepDraft();
  return true;
}

function applyGridSize(id: string, w: number, h: number): boolean {
  const [section, slot, num] = id.split(".");
  if (!section || !slot || !(LAYOUT_SECTIONS as readonly string[]).includes(section)) return false;
  const g = gridOf(section as LayoutSection, slot);
  const i = Number(num);
  if (!g || !g.st.list[i]) return false;
  const next = resizeInGrid(g.st, i, w, h, g.cols);
  if (next === g.st) return false;
  writeGrid(current().parts[section as LayoutSection], slot, next);
  keepDraft();
  return true;
}

// Takes piece number i out of its spot, from the trash can on the piece (Tracey, 2026-12-07).
// The same change as the panel's Remove: the piece then shows in Add pieces.
function applyRemove(id: string): boolean {
  const [section, slot, num] = id.split(".");
  if (!section || !slot || !(LAYOUT_SECTIONS as readonly string[]).includes(section)) return false;
  const i = Number(num);
  const g = gridOf(section as LayoutSection, slot);
  const pick = current().parts[section as LayoutSection];
  if (g) {
    if (!g.st.list[i]) return false;
    writeGrid(pick, slot, removeFromGrid(g.st, i));
  } else {
    const info = slotInfo(section as LayoutSection, slot);
    if (!info) return false;
    const rows = slotRows((pick.slots?.[slot] ?? info.default) as SlotEntry[], pick.layout?.[slot]);
    const at = pieceAt(rows, i);
    if (!at) return false;
    setSlotRows(pick, slot, rows.map((x, k) => (k === at[0] ? { ...x, items: x.items.filter((_y, j) => j !== at[1]) } : x)), info.default as SlotEntry[]);
  }
  keepDraft();
  return true;
}

// The parts a bundle piece splits into here: its SPLITS parts that its spot takes and its
// component doesn't hold yet. Empty when it can't split.
function splitParts(id: string): BlockKind[] {
  const [section, slot, num] = id.split(".");
  if (!section || !slot || !(LAYOUT_SECTIONS as readonly string[]).includes(section)) return [];
  const info = slotInfo(section as LayoutSection, slot);
  const pick = current().parts[section as LayoutSection];
  const entry = info ? ((pick.slots?.[slot] ?? info.default) as SlotEntry[])[Number(num)] : undefined;
  if (typeof entry !== "string") return [];
  return (SPLITS[entry as BlockKind] ?? []).filter((k) => info!.kinds.includes(k) && !sectionHolds(section as LayoutSection, k));
}

// Splits a bundle (Last post, Started by and the rest) into its parts, in its place
// (Tracey, 2026-12-08). In rows, the parts share the bundle's row. In a grid, they share its
// cells side by side, each lined up at the start so it keeps its own size, or take new rows
// under the grid when the cells are too narrow.
function applySplit(id: string): boolean {
  const parts = splitParts(id);
  if (!parts.length) return false;
  const [section, slot, num] = id.split(".") as [LayoutSection, string, string];
  const i = Number(num);
  const pick = current().parts[section];
  const info = slotInfo(section, slot)!;
  const g = gridOf(section, slot);
  if (g) {
    const cell = g.st.cells[i];
    if (!cell || g.st.list.length - 1 + parts.length > SLOT_FULL) return false;
    let st = removeFromGrid(g.st, i);
    const n = parts.length;
    const low = Math.max(0, ...g.st.cells.map((c) => c.r + c.h - 1));
    parts.forEach((k, j) => {
      const w = Math.floor(cell.w / n);
      const c: GridCell = cell.w >= n
        ? { c: cell.c + j * w, w: j === n - 1 ? cell.w - w * (n - 1) : w, r: cell.r, h: cell.h, x: "start", y: "center" }
        : { c: cell.c, w: cell.w, r: j === 0 ? cell.r : low + j, h: j === 0 ? cell.h : 1, x: "start", y: "center" };
      st = addToGrid(st, k, c, g.cols);
    });
    writeGrid(pick, slot, st);
  } else {
    const list = (pick.slots?.[slot] ?? info.default) as SlotEntry[];
    if (list.length - 1 + parts.length > SLOT_FULL) return false;
    const rows = slotRows(list, pick.layout?.[slot]);
    const at = pieceAt(rows, i);
    if (!at) return false;
    setSlotRows(pick, slot, rows.map((x, r) => (r === at[0] ? { ...x, items: [...x.items.slice(0, at[1]), ...parts.map((k) => ({ entry: k as SlotEntry })), ...x.items.slice(at[1] + 1)] } : x)), info.default as SlotEntry[]);
  }
  keepDraft();
  return true;
}

// Adds a piece where the frame said: beside, above or below a piece, or into an empty spot.
function applyAdd(entry: SlotEntry, m: { to?: unknown; where?: unknown; toSlot?: unknown; grid?: unknown; cell?: unknown }, held?: HeldRef): boolean {
  // A waiting piece leaves its list first, so the checks below see it as not placed.
  if (held) {
    const hp = current().parts[held.section];
    const hinfo = slotInfo(held.section, held.slot);
    const hg = hinfo && gridInfoOf(hinfo, hp.grid?.[held.slot]);
    if (!hinfo || !hg) return false;
    const st = gridState(hg, (hp.slots?.[held.slot] ?? hinfo.default) as SlotEntry[], hp.grid?.[held.slot]);
    if (!st.held[held.h] || JSON.stringify(st.held[held.h]!.entry) !== JSON.stringify(entry)) return false;
    if (typeof m.grid === "string" && m.grid === `${held.section}.${held.slot}` && isCell(m.cell)) {
      writeGrid(hp, held.slot, placeHeld(st, held.h, m.cell, gridView(hg, st.list, hp.grid?.[held.slot]).cols));
      keepDraft();
      return true;
    }
    const before = structuredClone(hp);
    writeGrid(hp, held.slot, dropHeld(st, held.h));
    if (applyAdd(entry, m)) return true;
    current().parts[held.section] = before;
    return false;
  }
  if (typeof m.grid === "string" && isCell(m.cell)) {
    const [gsec, gslot] = m.grid.split(".");
    if (!gsec || !gslot || !(LAYOUT_SECTIONS as readonly string[]).includes(gsec)) return false;
    const gp = current().parts[gsec as LayoutSection];
    const ginfo = slotInfo(gsec as LayoutSection, gslot);
    const gg = ginfo && gridInfoOf(ginfo, gp.grid?.[gslot]);
    if (!ginfo || !gg || !ginfo.kinds.includes(entryKind(entry))) return false;
    if (typeof entry === "string" && sectionHolds(gsec as LayoutSection, entry)) return false;
    const st = gridState(gg, (gp.slots?.[gslot] ?? ginfo.default) as SlotEntry[], gp.grid?.[gslot]);
    if (st.list.length >= SLOT_FULL) return false;
    // A new piece keeps its own size in its cells until the buyer resizes it (a small picture
    // stretched over a whole forum row otherwise).
    const cell: GridCell = { ...m.cell, x: m.cell.x ?? "start", y: m.cell.y ?? "center" };
    writeGrid(gp, gslot, addToGrid(st, entry, cell, gridView(gg, st.list, gp.grid?.[gslot]).cols));
    keepDraft();
    return true;
  }
  const target = typeof m.to === "string" ? m.to : typeof m.toSlot === "string" ? m.toSlot : "";
  const [section, slot, num] = target.split(".");
  if (!section || !slot || !(LAYOUT_SECTIONS as readonly string[]).includes(section)) return false;
  const pick = current().parts[section as LayoutSection];
  const slots = loadedParts.find((p) => p.id === pick.part)?.slots ?? {};
  const info = slots[slot];
  const kind = entryKind(entry);
  if (!info || !info.kinds.includes(kind)) return false;
  if (typeof entry === "string" && sectionHolds(section as LayoutSection, entry)) return false;
  const list = (pick.slots?.[slot] ?? info.default) as SlotEntry[];
  if (list.length >= SLOT_FULL) return false;
  let rows = [...slotRows(list, pick.layout?.[slot]), { items: [{ entry }] }];
  const where = m.where;
  if (typeof m.to === "string" && (where === "before" || where === "after" || where === "above" || where === "below")) {
    const at = pieceAt(rows, Number(num));
    if (at) rows = dropPiece(rows, rows.length - 1, 0, at[0], at[1], where);
  }
  setSlotRows(pick, slot, rows, info.default as SlotEntry[]);
  keepDraft();
  return true;
}

function startPlacing(entry: SlotEntry, chip: HTMLElement | null, held?: HeldRef): void {
  stopPlacing(true);
  placing = { entry, chip, ...(held ? { held } : {}) };
  chip?.setAttribute("aria-pressed", "true");
  // A waiting piece is not on the page, so its own component may take it again.
  frameWin()?.postMessage({ mwPlace: { kind: entryKind(entry), own: typeof entry === "string" && !held } }, "*");
  drawerNote("Now click or tap where it goes in the preview. Spots that take it are outlined. Press Escape or tap the piece again to stop.");
}

function stopPlacing(tellFrame: boolean): void {
  if (!placing) return;
  placing.chip?.setAttribute("aria-pressed", "false");
  placing = null;
  if (tellFrame) frameWin()?.postMessage({ mwPlaceEnd: true }, "*");
  drawerNote();
}

function drawerNote(text?: string): void {
  const n = document.querySelector<HTMLElement>("#pv-drawer .pv-drawer-note");
  if (n) n.textContent = text ?? "Drag a piece onto the page, or tap it and then tap where it goes. Spots that take it light up.";
}

// The pointer over the preview, in the frame's own pixels (the frame may be shrunk to fit).
function inFrame(x: number, y: number): { x: number; y: number } | null {
  const frame = $<HTMLIFrameElement>("pv-frame");
  const box = $("pv-fit").getBoundingClientRect();
  if (x < box.left || x > box.right || y < box.top || y > box.bottom) return null;
  const r = frame.getBoundingClientRect();
  const scale = r.width / (frame.offsetWidth || 1);
  return { x: (x - r.left) / scale, y: (y - r.top) / scale };
}

// A chip drags when the pointer moves a little, and is a tap otherwise.
function chipDrag(chip: HTMLElement, entry: () => SlotEntry | null, tap: () => void, held?: HeldRef): void {
  chip.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    const sx = e.clientX;
    const sy = e.clientY;
    let ghost: HTMLElement | null = null;
    let dragged: SlotEntry | null = null;
    chip.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      if (!ghost) {
        if (Math.abs(ev.clientX - sx) < 6 && Math.abs(ev.clientY - sy) < 6) return;
        dragged = entry();
        if (!dragged) return;
        stopPlacing(true);
        ghost = document.createElement("div");
        ghost.className = "pv-ghost";
        ghost.textContent = chip.textContent;
        document.body.append(ghost);
        frameWin()?.postMessage({ mwPlace: { kind: entryKind(dragged), own: typeof dragged === "string" && !held } }, "*");
        placing = { entry: dragged, chip: null, ...(held ? { held } : {}) };
      }
      ghost.style.left = `${ev.clientX}px`;
      ghost.style.top = `${ev.clientY}px`;
      const at = inFrame(ev.clientX, ev.clientY);
      if (at) frameWin()?.postMessage({ mwPlaceAt: at }, "*");
    };
    const up = (ev: PointerEvent) => {
      chip.removeEventListener("pointermove", move);
      chip.removeEventListener("pointerup", up);
      chip.removeEventListener("pointercancel", up);
      if (!ghost) {
        if (ev.type === "pointerup") tap();
        return;
      }
      ghost.remove();
      const at = ev.type === "pointerup" ? inFrame(ev.clientX, ev.clientY) : null;
      if (at) frameWin()?.postMessage({ mwPlaceDrop: at }, "*");
      else stopPlacing(true);
    };
    chip.addEventListener("pointermove", move);
    chip.addEventListener("pointerup", up);
    chip.addEventListener("pointercancel", up);
  });
  // Keyboard: Enter or Space picks the piece, then a click in the preview places it.
  chip.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      tap();
    }
  });
}

function buildDrawer(): void {
  const box = $("pv-drawer");
  box.hidden = !drawerOpen;
  const add = $("pv-add");
  add.setAttribute("aria-pressed", String(drawerOpen));
  // The button says what a press does (Tracey, 2026-12-07: it wasn't clear it also closes).
  add.textContent = drawerOpen ? "Close pieces" : "Add pieces";
  if (!drawerOpen) return;
  box.replaceChildren();
  const close = document.createElement("button");
  close.type = "button";
  close.className = "pv-btn tune-small pv-drawer-close";
  close.textContent = "Close";
  close.setAttribute("aria-label", "Close the pieces drawer");
  close.addEventListener("click", () => {
    drawerOpen = false;
    stopPlacing(true);
    buildDrawer();
    add.focus();
  });
  box.append(close);
  const note = document.createElement("p");
  note.className = "small pv-drawer-note";
  box.append(note);
  if (state.width === "phone" || onPhone.matches) {
    note.textContent = "Switch to Desktop or Tablet to add pieces. Phones get the look settings.";
    return;
  }
  drawerNote();
  const form = document.createElement("div");
  form.className = "pv-drawer-form";
  form.hidden = true;
  let any = false;
  const group = (title: string) => {
    const g = document.createElement("div");
    g.className = "pv-drawer-group";
    g.setAttribute("role", "group");
    g.setAttribute("aria-label", title);
    const h = document.createElement("h3");
    h.textContent = title;
    g.append(h);
    box.append(g);
    return g;
  };
  const chip = (g: HTMLElement, text: string, cls: string) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `pv-chip ${cls}`;
    b.textContent = text;
    b.setAttribute("aria-pressed", "false");
    g.append(b);
    return b;
  };
  // Pieces a grid drop pushed out (src/render/grid.ts), first, so none gets lost. Each can go
  // back where the piece that pushed it came from, or anywhere its component takes it.
  for (const section of pageSections) {
    const pick = current().parts[section];
    for (const [slot, info] of Object.entries(loadedParts.find((p) => p.id === pick.part)?.slots ?? {})) {
      const g = gridOf(section, slot);
      if (!g?.st.held.length) continue;
      any = true;
      const grp = group(`Waiting to be placed: ${SECTION_LABELS[section]}`);
      grp.classList.add("pv-drawer-held");
      g.st.held.forEach((hp, h) => {
        const name = pieceName(hp.entry);
        const ref: HeldRef = { section, slot, h };
        const b = chip(grp, name, "pv-chip-own");
        chipDrag(b, () => hp.entry, () => (placing?.chip === b ? stopPlacing(true) : startPlacing(hp.entry, b, ref)), ref);
        if (hp.spot) {
          const back = document.createElement("button");
          back.type = "button";
          back.className = "pv-chip pv-chip-back";
          back.textContent = `Put it where ${hp.by ? (BLOCK_KINDS[hp.by as BlockKind] ?? hp.by) : "the other piece"} was`;
          back.setAttribute("aria-label", `Put ${name} where ${back.textContent.slice(14)}`);
          back.addEventListener("click", () => {
            const now = gridOf(section, slot);
            if (!now?.st.held[h]) return;
            writeGrid(current().parts[section], slot, placeHeld(now.st, h, hp.spot!, now.cols));
            keepDraft();
            onMoved?.();
            void render();
          });
          grp.append(back);
        }
      });
    }
  }
  // The layout's own pieces, by component. Each goes only into its own component.
  const mine = new Set<CustomKind>();
  for (const section of pageSections) {
    const { own, custom } = addable(section);
    for (const k of custom) mine.add(k);
    if (!own.length) continue;
    any = true;
    // Named so buyers know these are spares, not pieces held for placing (Tracey, 2026-12-07).
    if (!box.querySelector(".pv-drawer-spares")) {
      const p = document.createElement("p");
      p.className = "small pv-drawer-spares";
      p.innerHTML = "<strong>Template pieces.</strong> Pieces this layout comes with that aren't on the page now. Take one out and it shows here, ready to add back.";
      box.append(p);
    }
    const g = group(`Template pieces: ${SECTION_LABELS[section]}`);
    for (const k of own) {
      const b = chip(g, BLOCK_KINDS[k as BlockKind] ?? k, "pv-chip-own");
      chipDrag(b, () => k, () => (placing?.chip === b ? stopPlacing(true) : startPlacing(k, b)));
    }
  }
  // The buyer's own pieces fit any component that takes them. They need their words first, so
  // a tap opens the form and the finished piece is then placed. They don't drag from here.
  if (mine.size) {
    any = true;
    const g = group("Your own pieces");
    for (const k of CUSTOM_KINDS as readonly CustomKind[]) {
      if (!mine.has(k)) continue;
      const b = chip(g, `${OWN_WORDS[k]}…`, "pv-chip-mine");
      b.addEventListener("click", () => {
        stopPlacing(true);
        drawerNote(`${OWN_WORDS[k]}: fill this in, then click or tap where it goes in the preview.`);
        queueMicrotask(() => form.querySelector<HTMLElement>("input, textarea")?.focus());
        customPiece?.(
          form,
          k,
          (entry) => {
            form.hidden = true;
            form.replaceChildren();
            startPlacing(entry, b);
          },
          () => {
            form.hidden = true;
            form.replaceChildren();
            drawerNote();
          },
        );
      });
    }
  }
  box.append(form);
  if (!any) note.textContent = "Every piece the components on this page can take is already in place. Try another page, or take a piece out in the panel.";
}

// ---------- Style things: naming what the buyer picked ----------
const TEMPLATE_WORDS: Record<string, string> = {
  mini_profile: "Mini profile",
  post_row: "Post",
  profile: "Profile",
  forum_row: "Forum row",
  cat_head: "Category",
  topic_row: "Topic row",
  topic_list_head: "Topic list",
  board_stats: "Board stats",
  memberlist_row: "Member list entry",
  memberlist_head: "Member list",
  subf_head: "Subforums",
  redirect_row: "Link forum",
  crumbs: "Breadcrumb",
};
const TAG_WORDS: Record<string, string> = {
  a: "link",
  img: "picture",
  p: "words",
  ul: "list",
  ol: "list",
  li: "line in a list",
  button: "button",
  input: "box to type in",
  form: "form",
  nav: "menu",
  span: "words",
  strong: "bold words",
  b: "bold words",
  em: "words",
  i: "words",
  time: "date",
  table: "table",
  tr: "table row",
  td: "table cell",
  th: "table cell",
  label: "label",
  svg: "drawing",
  details: "drop-down",
  summary: "drop-down title",
  select: "menu",
  h1: "heading",
  h2: "heading",
  h3: "heading",
  h4: "heading",
  h5: "heading",
  h6: "heading",
};
function sourceWords(address: string): string {
  const source = address.split("@")[0]!;
  if (source === "zones/wrapper") return "Page zone";
  if (source.includes("/")) {
    const [part, tpl] = source.split("/") as [string, string];
    if (tpl === "wrapper") return SECTION_WORDS[part.split(".")[0]!] ?? "Page";
    return TEMPLATE_WORDS[tpl] ?? "Page";
  }
  const kind = blockKinds.get(source);
  return kind ? (BLOCK_KINDS[kind as BlockKind] ?? "Piece") : "Piece";
}
const SECTION_WORDS: Record<string, string> = { header: "Header", navigation: "Menu" };
function nameOf(x: { a: string; tag: string; text?: string }): string {
  const words = (x.text ?? "").replace(/\s+/g, " ").trim();
  const short = words.length > 28 ? `${words.slice(0, 26)}…` : words;
  return `${sourceWords(x.a)}: ${TAG_WORDS[x.tag] ?? "box"}${short ? ` "${short}"` : ""}`;
}
// A computed color as hex: "rgb(...)", "rgba(...)" or "color(srgb r g b / a)" (color-mix
// results). See-through colors give "".
function parseColor(rgb: string): { hex: string; alpha: number } | null {
  const hex = (v: number[]) => "#" + v.map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join("");
  const srgb = /^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(rgb ?? "");
  if (srgb) return { hex: hex([srgb[1], srgb[2], srgb[3]].map((v) => Number(v) * 255)), alpha: srgb[4] === undefined ? 1 : Number(srgb[4]) };
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(rgb ?? "");
  return m ? { hex: hex([m[1], m[2], m[3]].map(Number)), alpha: m[4] === undefined ? 1 : Number(m[4]) } : null;
}
const toHex = (rgb: string) => {
  const c = parseColor(rgb);
  return c && c.alpha > 0 ? c.hex : "";
};
// The color the eye sees behind an element: its fills from the outermost solid one in,
// each see-through tint blended over what is under it.
function composite(layers: unknown): string {
  if (!Array.isArray(layers)) return "";
  const list = layers.map((l) => parseColor(String(l))).filter((c): c is { hex: string; alpha: number } => !!c && c.alpha > 0);
  if (!list.length) return "";
  let out = list[list.length - 1]!.hex;
  for (let i = list.length - 2; i >= 0; i--) out = mix(out, list[i]!.hex, Math.min(1, list[i]!.alpha));
  return out;
}
type ChainItem = { a: string; tag: string; text?: string; fg?: string; bg?: string[]; theme?: string; now?: Record<string, unknown>; kids?: number[]; me?: number };
function seenOf(x: ChainItem, theme: string | undefined): Seen | undefined {
  const color = toHex(String(x.fg ?? ""));
  const behind = composite(x.bg);
  return color && behind && (theme === "light" || theme === "dark") ? { theme, color, behind } : undefined;
}
function pickedFrom(chain: ChainItem[], piece?: string): PickedElement {
  const first = chain[0]!;
  const now = (first.now ?? {}) as Record<string, number | string>;
  const num = (k: string) => (typeof now[k] === "number" && Number.isFinite(now[k]) ? (now[k] as number) : 0);
  return {
    address: first.a,
    name: nameOf(first),
    parents: chain.slice(1).map((c) => ({ address: c.a, name: nameOf(c), seen: seenOf(c, first.theme) })),
    seen: seenOf(first, first.theme),
    now: { size: num("size"), weight: num("weight"), spacing: num("spacing"), lineHeight: Math.round(num("lineHeight") * 20) / 20, padX: num("padX"), padY: num("padY"), radius: num("radius"), opacity: num("opacity"), color: toHex(String(now.color ?? "")), background: toHex(String(now.background ?? "")), width: num("width"), pic: now.pic === 1 },
    ...(Array.isArray(first.kids) && typeof first.me === "number" ? { kids: first.kids.filter((n) => Number.isInteger(n)), me: first.me } : {}),
    phone: state.width === "phone",
    ...(piece ? { piece } : {}),
  };
}
let loadedParts: PartEntry[] = [];

// "<section>.<slot>.<number>" from the frame. Returns true when the spec changed.
function applyPieceMove(m: { id: string; to?: unknown; where?: unknown; move?: unknown; dx?: unknown; dy?: unknown; toSlot?: unknown; side?: unknown }): boolean {
  const [section, slot, num] = m.id.split(".");
  const spec = current();
  if (!section || !slot || !(LAYOUT_SECTIONS as readonly string[]).includes(section)) return false;
  const pick = spec.parts[section as LayoutSection];
  const dflt = loadedParts.find((p) => p.id === pick.part)?.slots?.[slot]?.default;
  if (!dflt) return false;
  const list = (pick.slots?.[slot] ?? dflt) as SlotEntry[];
  let rows = slotRows(list, pick.layout?.[slot]);
  const at = pieceAt(rows, Number(num));
  if (!at) return false;
  // Another spot of the same component (a page zone, a column, the other side of a post): the
  // piece moves there when that spot takes it and doesn't hold one already.
  const takes = (slot2: string) => {
    const there = loadedParts.find((p) => p.id === pick.part)?.slots?.[slot2];
    const entry = rows[at[0]]!.items[at[1]]!.entry;
    const kind = typeof entry === "string" ? entry : entry.kind;
    if (!there || !there.kinds.includes(kind)) return null;
    const holds = (pick.slots?.[slot2] ?? there.default) as SlotEntry[];
    if (typeof entry === "string" && holds.some((e) => e === kind)) return null;
    return there;
  };
  // Into the other wrapper part: header (with its page zones) to menu, or menu to header.
  const across = (toSection: string, slot2: string, target?: { index: number; where: "before" | "after" | "above" | "below" }): boolean => {
    const wrap = ["header", "navigation"];
    if (!wrap.includes(section) || !wrap.includes(toSection) || toSection === section) return false;
    const toPick = spec.parts[toSection as LayoutSection];
    const there = loadedParts.find((p) => p.id === toPick.part)?.slots?.[slot2];
    const entry = rows[at[0]]!.items[at[1]]!.entry;
    const kind = typeof entry === "string" ? entry : entry.kind;
    if (!there || !there.kinds.includes(kind)) return false;
    const holds = (toPick.slots?.[slot2] ?? there.default) as SlotEntry[];
    if (typeof entry === "string" && holds.some((e) => e === kind)) return false;
    moveAcross(pick, slot, dflt as SlotEntry[], Number(num), toPick, slot2, there.default as SlotEntry[], target);
    keepDraft();
    return true;
  };
  if (typeof m.toSlot === "string") {
    const [s2, slot2] = m.toSlot.split(".");
    if (s2 && slot2 && s2 !== section) return across(s2, slot2);
    const there = s2 === section && slot2 && slot2 !== slot ? takes(slot2) : null;
    if (!there) return false;
    moveToSlot(pick, slot, dflt as SlotEntry[], Number(num), slot2!, there.default as SlotEntry[]);
    keepDraft();
    return true;
  }
  if (typeof m.to === "string" && ["before", "after", "above", "below"].includes(m.where as string)) {
    const [s2, slot2, num2] = m.to.split(".");
    if (s2 && slot2 && s2 !== section) return across(s2, slot2, { index: Number(num2), where: m.where as "before" });
    if (s2 === section && slot2 && slot2 !== slot) {
      const there = takes(slot2);
      if (!there) return false;
      moveToSlot(pick, slot, dflt as SlotEntry[], Number(num), slot2, there.default as SlotEntry[], { index: Number(num2), where: m.where as "before" });
      keepDraft();
      return true;
    }
    const to = s2 === section && slot2 === slot ? pieceAt(rows, Number(num2)) : null;
    if (!to) return false;
    rows = dropPiece(rows, at[0], at[1], to[0], to[1], m.where as "before");
  } else if (m.side === "start" || m.side === "center" || m.side === "end") {
    // Dropped on empty room in its own box: the piece lines up there, on a row of its own so
    // its neighbors stay put, and loses any nudge so it lands where it was dropped.
    rows = rows.map((x) => ({ ...x, items: x.items.slice() }));
    const row = rows[at[0]]!;
    const [item] = row.items.splice(at[1], 1);
    delete item!.nudge;
    if (row.items.length) rows.splice(at[0] + (at[1] === 0 ? 0 : 1), 0, { align: m.side, items: [item!] });
    else rows[at[0]] = { align: m.side, items: [item!] };
  } else if (m.move === "up" || m.move === "down" || m.move === "left" || m.move === "right") {
    rows = movePiece(rows, at[0], at[1], m.move);
  } else if (typeof m.dx === "number" && typeof m.dy === "number") {
    const it = rows[at[0]]!.items[at[1]]!;
    const was = it.nudge ?? [0, 0];
    it.nudge = [Math.max(-NUDGE_MAX, Math.min(NUDGE_MAX, Math.round(was[0] + m.dx))), Math.max(-NUDGE_MAX, Math.min(NUDGE_MAX, Math.round(was[1] + m.dy)))];
  } else return false;
  setSlotRows(pick, slot, rows, dflt as SlotEntry[]);
  keepDraft();
  return true;
}

let drawing = 0;
let fieldRoles: Record<string, FieldInfo> = {};
let tunerRedraw: (() => void) | null = null;
async function render(): Promise<void> {
  const mine = ++drawing;
  const status = $("pv-status");
  status.textContent = "Loading…";
  try {
    const spec = current();
    // The history's starting point for this skin, before any change to it.
    histFor();
    drawHistory();
    const [base, page] = await Promise.all([load<Pack["base"]>("base.json"), load<PackPage>(`pages/${state.page}.json`)]);
    const ids = Object.values(spec.parts).map((p) => p.part);
    const parts: Record<string, PackPart> = {};
    await Promise.all(ids.map(async (id) => (parts[id] = await load<PackPart>(`parts/${id}.json`))));
    for (const part of Object.values(parts)) for (const info of Object.values(part.manifest.slots ?? {})) for (const [kind, id] of Object.entries(info.blocks)) if (id) blockKinds.set(id, kind);
    // A newer change started while this one loaded. Let it draw instead.
    if (mine !== drawing) return;
    // The custom field spots the picked parts use, for the panel's field matching.
    const roles: Record<string, FieldInfo> = {};
    for (const section of LAYOUT_SECTIONS) {
      const part = parts[spec.parts[section].part]!;
      Object.assign(roles, partFields(part.manifest, spec.parts[section], (id) => part.blocks[id]?.fields));
    }
    if (!usesCoverField(spec.tokens)) delete roles.cover;
    if (JSON.stringify(roles) !== JSON.stringify(fieldRoles)) {
      fieldRoles = roles;
      tunerRedraw?.();
    }

    // Themes this skin has. A one-theme skin hides the other.
    const themes = spec.tokens.themes;
    const hasLight = !!themes.light;
    const hasDark = !!themes.dark;
    if (state.theme === "dark" && !hasDark) state.theme = "light";
    if (state.theme === "light" && !hasLight) state.theme = "dark";
    for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]")) {
      const t = b.dataset.themePick as "light" | "dark";
      b.hidden = t === "dark" ? !hasDark : !hasLight;
    }

    // Positions and nudges apply on wide screens only, so moving is for Desktop and Tablet.
    // Drag handles show on wide views whenever Move things is off.
    const moving = state.move && state.width !== "phone";
    const styling = !moving;
    const handles = !moving && state.width !== "phone" && !onPhone.matches;
    const composed = composePreview(spec, { base, page, parts }, state.page, { theme: state.theme, markPieces: moving || handles || styling, inspect: styling }).html;
    const html = state.viewer === "member" ? asMember(composed) : composed;
    const frame = $<HTMLIFrameElement>("pv-frame");
    // Every spot of every component: the empty ones show while a piece drags, and the frame
    // checks what a spot takes before it offers a drop across the header and menu.
    const empty: EmptySlot[] = [];
    if (moving || handles) {
      for (const section of LAYOUT_SECTIONS) {
        const pick = spec.parts[section];
        for (const [name, info] of Object.entries(loadedParts.find((p) => p.id === pick.part)?.slots ?? {})) {
          const holds = (pick.slots?.[name] ?? info.default) as SlotEntry[];
          const waiting = (pick.grid?.[name]?.held ?? []).map((h) => h.entry);
          empty.push({ id: `${section}.${name}`, label: info.label, kinds: info.kinds, empty: !holds.length, held: [...holds, ...waiting].filter((e): e is string => typeof e === "string") });
        }
      }
    }
    pageSections = LAYOUT_SECTIONS.filter((sec) => html.includes(`data-mw-piece="${sec}.`) || html.includes(`data-mw-slot="${sec}.`));
    stopPlacing(false);
    // A drop that sent pieces to "Waiting to be placed" opens the drawer, so none gets lost.
    const waiting = pageSections.reduce((n, sec) => n + Object.values(spec.parts[sec].grid ?? {}).reduce((m, g) => m + (g.held?.length ?? 0), 0), 0);
    if (waiting > heldSeen && (moving || handles)) drawerOpen = true;
    heldSeen = waiting;
    buildDrawer();
    frame.srcdoc = protect(compactStyles(scrambleClasses(html).html), state.scroll, moving ? "move" : handles ? "edit" : "pick", empty, state.picked?.address ?? null);
    $("pv-style-note").hidden = moving;
    const note = $("pv-move-note");
    note.hidden = !state.move;
    note.textContent = state.width === "phone" ? "Switch to Desktop or Tablet to move things. On phones, boxes stack in their usual place." : html.includes("data-mw-move") || html.includes("data-mw-piece") ? "Drag a dashed box to move it. Drop a piece on another piece to put it beside, above or below it. Drop it anywhere else to nudge it a little. Arrow keys work too." : "Nothing on this page can move yet. Try the Hero image header on the Index.";
    fit();
    status.textContent = "";
  } catch (e) {
    console.error(e);
    status.textContent = "The preview didn't load. Please refresh the page and try again.";
  }
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-page]")) b.setAttribute("aria-pressed", String(b.dataset.page === state.page));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]")) b.setAttribute("aria-pressed", String(b.dataset.themePick === state.theme));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-viewer]")) b.setAttribute("aria-pressed", String(b.dataset.viewer === state.viewer));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-width]")) b.setAttribute("aria-pressed", String(b.dataset.width === state.width));
  $("pv-move").setAttribute("aria-pressed", String(state.move));
}

// The real page width of each view. Desktop is at least 1280px, wider when the stage is.
type View = "desktop" | "tablet" | "phone";
const VIEW_WIDTH: Record<View, number> = { desktop: 1280, tablet: 768, phone: 375 };

// Draws the page at the view's real width, then shrinks it to fit a narrower stage, so a
// phone can show the true desktop layout. The frame keeps 80% of the screen's height on
// screen, and shows more of the page the more it shrinks.
function fit(): void {
  const box = $("pv-fit");
  const frame = $<HTMLIFrameElement>("pv-frame");
  const zoom = $<HTMLButtonElement>("pv-zoom");
  const stage = box.parentElement!;
  const pad = parseFloat(getComputedStyle(stage).paddingLeft) + parseFloat(getComputedStyle(stage).paddingRight);
  const avail = Math.max(200, stage.clientWidth - pad);
  const width = state.width === "desktop" ? Math.max(avail, VIEW_WIDTH.desktop) : VIEW_WIDTH[state.width];
  const shrunk = avail < width;
  const scale = shrunk && !state.zoom ? avail / width : 1;
  const tall = Math.round(innerHeight * (onPhone.matches ? 0.42 : 0.8));
  frame.style.width = `${width}px`;
  frame.style.height = `${Math.round(tall / scale)}px`;
  frame.style.transform = scale < 1 ? `scale(${scale})` : "";
  box.style.width = `${Math.min(avail, width * scale)}px`;
  box.style.height = `${tall}px`;
  box.classList.toggle("pv-zoomed", shrunk && state.zoom);
  zoom.hidden = !shrunk;
  zoom.setAttribute("aria-pressed", String(state.zoom));
  zoom.textContent = state.zoom ? "Fit to screen" : "Zoom in";
}

// Sliders and color pickers fire many times a second. Redraw once they settle.
let timer: ReturnType<typeof setTimeout> | undefined;
const renderSoon = () => {
  clearTimeout(timer);
  timer = setTimeout(() => void render(), 180);
};

async function start(): Promise<void> {
  const [specs, partList, fonts] = await Promise.all([load<SpecEntry[]>("specs.json"), load<PartEntry[]>("parts.json"), load<{ groups: FontGroup[] }>("fonts.json")]);
  loadedParts = partList;
  original = specs;
  // A color search that moved to another sample page carries on once that page loads.
  $<HTMLIFrameElement>("pv-frame").addEventListener("load", sendFind);
  const select = $<HTMLSelectElement>("pv-spec");
  for (const s of specs) select.append(Object.assign(document.createElement("option"), { value: s.id, textContent: s.name }));
  // One base skin: show its name, not a menu with one choice.
  if (specs.length === 1) {
    select.hidden = true;
    select.previousElementSibling?.removeAttribute("for");
    Object.assign($("pv-base"), { hidden: false, textContent: specs[0]!.name });
  }
  state.spec = specs[0]!.id;
  if (specs[0]!.spec.tokens.themes.defaultTheme === "dark") state.theme = "dark";

  const tuner = buildTuner($("pv-tune"), {
    parts: partList,
    fonts: fonts.groups,
    spec: current,
    // The theme on screen, moved to the other one when the skin no longer has it.
    theme: () => {
      const has = current().tokens.themes;
      if (!has[state.theme]) state.theme = has.light ? "light" : "dark";
      return state.theme;
    },
    change(edit, rebuild) {
      finding = null;
      edit(current());
      if (rebuild) tuner.redraw();
      else tuner.refresh();
      renderSoon();
      keepDraft();
    },
    fieldRoles: () => fieldRoles,
    picked: () => state.picked,
    splitParts: (id: string) => splitParts(id).map((k) => BLOCK_KINDS[k]),
    splitPiece: (id: string) => {
      if (!applySplit(id)) return;
      // The picked piece is gone, so the card closes.
      state.picked = null;
      $<HTMLIFrameElement>("pv-frame").contentWindow?.postMessage({ mwSelect: null }, "*");
      render();
      tuner.redraw();
    },
    pick(address) {
      if (!address) {
        state.picked = null;
        $<HTMLIFrameElement>("pv-frame").contentWindow?.postMessage({ mwSelect: null }, "*");
        tuner.redraw();
        return;
      }
      // Stepping out to a box around the picked element. Sliders start from the layout's
      // usual values, since the frame measured only the element first picked.
      const p = state.picked;
      if (p?.address === address) {
        tuner.redraw();
        return;
      }
      const at = p ? p.parents.findIndex((x) => x.address === address) : -1;
      if (p && at >= 0) state.picked = { address, name: p.parents[at]!.name, parents: p.parents.slice(at + 1), now: { ...p.now, padX: 0, padY: 0, radius: 0, color: "", background: "" }, seen: p.parents[at]!.seen, phone: p.phone };
      else {
        // An element named by a readability warning: pick it fresh, leaving Move things.
        state.picked = { address, name: sourceWords(address), parents: [], now: { size: 0, weight: 0, spacing: 0, lineHeight: 0, padX: 0, padY: 0, radius: 0, opacity: 0, color: "", background: "", width: 0 }, phone: state.width === "phone" };
        if (state.move) {
          state.move = false;
          tuner.redraw();
          void render();
          return;
        }
      }
      $<HTMLIFrameElement>("pv-frame").contentWindow?.postMessage({ mwSelect: address }, "*");
      tuner.redraw();
    },
    showColor(hex, kind) {
      // Try the page on screen first, then the other sample pages.
      finding = { hex, kind, pages: (["index", "topic", "profile", "forum", "members"] as const).filter((p) => p !== state.page) };
      sendFind();
    },
    showPage(page) {
      if (state.page === page) return;
      state.page = page;
      state.scroll = null;
      void render();
    },
    reset() {
      tunerCtxReset();
    },
  });
  tunerRedraw = () => tuner.redraw();
  tunerCtxReset = () => {
    if (saved.spec) edited.set(state.spec, structuredClone(saved.spec));
    else edited.delete(state.spec);
    noteChange();
    clearDraft();
    tuner.redraw();
    void render();
  };
  $("pv-back").addEventListener("click", () => tunerCtxReset());

  onMoved = () => {
    tuner.redraw();
    keepDraft();
  };
  customPiece = tuner.customPiece;
  $("pv-add").addEventListener("click", () => {
    drawerOpen = !drawerOpen;
    if (drawerOpen && state.move) {
      state.move = false;
      void render();
    }
    stopPlacing(true);
    buildDrawer();
  });
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (placing) stopPlacing(true);
    else if (state.picked && !(e.target as HTMLElement | null)?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")) {
      state.picked = null;
      frameWin()?.postMessage({ mwSelect: null }, "*");
      tuner.redraw();
    }
  });

  // Saving: members see the save tools, visitors a login link. A draft in this browser
  // brings back unsaved changes after a login or a refresh.
  const redraw = () => tuner.redraw();
  saved.member = await loggedIn();
  const wanted = new URLSearchParams(location.search).get("skin");
  const draft = readDraft();
  if (saved.member) {
    await refreshList().catch(() => {});
    const id = wanted ?? draft?.savedId;
    if (id && saved.list.some((x) => x.id === id)) {
      await openSaved(id, redraw);
      // Unsaved changes to that skin come back on top of the saved version.
      if (draft && draft.savedId === id) {
        edited.set(state.spec, tidySlots(draft.spec));
        $<HTMLInputElement>("pv-name").value = draft.name;
        writeDraft(draft);
        saveStatus("Your unsaved changes are back. Press Save changes to keep them.");
      }
    }
  }
  if (!saved.id && draft && !draft.savedId && original.some((x) => x.id === draft.base)) {
    state.spec = draft.base;
    select.value = draft.base;
    edited.set(state.spec, tidySlots(draft.spec));
    $<HTMLInputElement>("pv-name").value = draft.name;
    writeDraft(draft);
    saveStatus(saved.member ? "Your unsaved changes are back. Press Save to keep them." : "Your changes from last time are back.");
  }
  drawSaveRow();
  $("pv-name").addEventListener("input", keepDraft);
  $("pv-save").addEventListener("click", () => void save(false));
  $("pv-save-new").addEventListener("click", () => void save(true));
  $<HTMLSelectElement>("pv-saved").addEventListener("change", (e) => {
    const id = (e.target as HTMLSelectElement).value;
    if (id) void openSaved(id, redraw);
  });
  $("pv-delete").addEventListener("click", async () => {
    const name = $<HTMLInputElement>("pv-name").value || "this skin";
    if (!saved.id || !confirm(`Delete ${name}? This can't be undone.`)) return;
    try {
      await deleteSkin(saved.id);
      saved.id = "";
      saved.spec = null;
      history.replaceState(null, "", location.pathname);
      await refreshList();
      keepDraft();
      saveStatus(`Deleted ${name}. What's on screen stays until you leave or press Undo all changes.`);
    } catch (e) {
      saveStatus((e as Error).message);
    }
    drawSaveRow();
  });
  $("pv-zoom").addEventListener("click", () => {
    state.zoom = !state.zoom;
    fit();
  });
  // Turning the phone or resizing the window changes how much the page shrinks.
  new ResizeObserver(() => fit()).observe($("pv-fit").parentElement!);
  // Moving things is for tablets and computers. On a phone the button hides and moving stops.
  const phoneMode = () => {
    $("pv-move").hidden = onPhone.matches;
    $("pv-add").hidden = onPhone.matches;
    if (onPhone.matches && state.move) {
      state.move = false;
      void render();
    }
    fit();
  };
  onPhone.addEventListener("change", phoneMode);
  phoneMode();
  // First-visit tips: shown until the buyer presses Got it. Storage may be blocked, so a
  // failure just shows them again next time.
  // Accessibility menu (approved 2026-12-07): keyboard mode, larger controls, less motion.
  // Each is a class on <body>, kept in this browser. Less motion starts on when the system asks.
  const A11Y_KEY = "musewith-preview-a11y";
  let a11y: Record<string, boolean> = {};
  try {
    a11y = JSON.parse(localStorage.getItem(A11Y_KEY) ?? "{}") ?? {};
  } catch {
    a11y = {};
  }
  if (a11y.calm === undefined && matchMedia("(prefers-reduced-motion: reduce)").matches) a11y.calm = true;
  const a11yBtn = $("pv-a11y-btn");
  const a11yMenu = $("pv-a11y-menu");
  for (const box of a11yMenu.querySelectorAll<HTMLInputElement>("input[data-a11y]")) {
    const key = box.dataset.a11y!;
    box.checked = !!a11y[key];
    document.body.classList.toggle(`pv-${key}`, box.checked);
    box.addEventListener("change", () => {
      a11y[key] = box.checked;
      document.body.classList.toggle(`pv-${key}`, box.checked);
      try {
        localStorage.setItem(A11Y_KEY, JSON.stringify(a11y));
      } catch {
        /* kept for this visit only */
      }
    });
  }
  const a11yShow = (on: boolean) => {
    a11yMenu.hidden = !on;
    a11yBtn.setAttribute("aria-expanded", String(on));
  };
  a11yBtn.addEventListener("click", () => {
    a11yShow(a11yMenu.hasAttribute("hidden"));
    if (!a11yMenu.hidden) a11yMenu.querySelector<HTMLElement>("input")?.focus();
  });
  a11yMenu.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    a11yShow(false);
    a11yBtn.focus();
  });
  addEventListener("pointerdown", (e) => {
    if (!a11yMenu.hidden && !(e.target as HTMLElement).closest?.(".pv-a11y")) a11yShow(false);
  });

  const TIPS_KEY = "musewith-preview-tips";
  try {
    $("pv-tips").hidden = localStorage.getItem(TIPS_KEY) === "seen";
  } catch {
    $("pv-tips").hidden = false;
  }
  $("pv-tips-ok").addEventListener("click", () => {
    $("pv-tips").hidden = true;
    try {
      localStorage.setItem(TIPS_KEY, "seen");
    } catch {
      /* the tips come back next visit */
    }
  });
  $("pv-undo").addEventListener("click", () => stepHistory(true));
  $("pv-redo").addEventListener("click", () => stepHistory(false));
  // Ctrl or Cmd with Z, Shift for Redo, or Ctrl+Y. Text boxes keep their own undo.
  const historyKey = (e: { key: string; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean }): boolean => {
    if (!(e.ctrlKey || e.metaKey)) return false;
    const k = e.key.toLowerCase();
    if (k === "z") stepHistory(!e.shiftKey);
    else if (k === "y") stepHistory(false);
    else return false;
    return true;
  };
  addEventListener("keydown", (e) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.closest("input, textarea, [contenteditable]") || t.tagName === "WA-INPUT")) return;
    if (historyKey(e)) e.preventDefault();
  });
  addEventListener("message", (e) => {
    if (e.source === $<HTMLIFrameElement>("pv-frame").contentWindow && e.data?.mwKey) historyKey(e.data.mwKey);
  });
  drawHistory();
  $("pv-move").addEventListener("click", () => {
    state.move = !state.move;
    if (state.move) {
      state.picked = null;
      tuner.redraw();
    }
    void render();
  });
  onPicked = () => {
    tuner.redraw();
    // The settings open at the top of the panel. On a phone the panel sits under the preview.
    $("pv-tune").scrollTo({ top: 0 });
    // Keyboard mode: the keys move to the picked element's settings.
    if (document.body.classList.contains("pv-keys")) {
      const h = document.querySelector<HTMLElement>(".tune-inspect h3");
      if (h) {
        h.tabIndex = -1;
        h.focus();
      }
    }
  };
  select.addEventListener("change", () => {
    state.spec = select.value;
    state.scroll = null;
    tuner.redraw();
    void render();
  });
  document.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>(".pv-tools button, .pv-framebar button");
    if (!b) return;
    if (b.dataset.page) {
      state.page = b.dataset.page as PreviewPage;
      state.scroll = null;
    } else if (b.dataset.themePick) state.theme = b.dataset.themePick as "light" | "dark";
    else if (b.dataset.viewer) state.viewer = b.dataset.viewer as "member" | "guest";
    else if (b.dataset.width) {
      state.width = b.dataset.width as View;
      state.zoom = false;
    }
    else return;
    // Colors edit the theme on screen, so the panel follows the theme.
    tuner.redraw();
    void render();
  });
  await render();
  tuner.redraw();
}

void start();
