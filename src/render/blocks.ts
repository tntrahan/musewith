// Slots and blocks: the block editor's engine (CLAUDE.md section 13, "Slots and blocks").
//
// A part's template marks a slot with {{slot:name}}. part.json says what the slot may hold:
//   "slots": { "details": { "label": "...", "template": "mini_profile",
//              "blocks": { "<kind>": "<block id>" }, "default": ["<kind>", ...] } }
// A block is library code in library/blocks/<id>/: block.html (same placeholder language as
// parts, Jcink macros included), block.json (kind, templates, fields) and an optional
// style.css. The buyer's arrangement is stored with the part pick, spec.parts[section].slots,
// as a list of kinds per slot. It is a layout setting (the paid kind of change).
//
// The paid skin expands slots before filling placeholders (expandSlots). The preview pack
// cannot know the buyer's arrangement at build time, so it keeps every allowed block, marked
// (slotChoices), and the browser picks and orders them (pickSlots). Both end in the same HTML.
// No zod and no Node imports here: the preview runs this code in the browser.

import { BLOCK_KINDS, CUSTOM_KINDS, FACT_STYLES, FIELD_NUMBER_MAX, LINK_STYLES, isSafeHref, isSafeLabel, isSafeText, NUDGE_MAX, ROW_ALIGNS, SLOT_MAX, type BlockKind, type PieceSettings, type RowAlign, type SlotEntry, type SlotLayout, type GridLayout } from "../spec/sections";
import { escapeHtml } from "./template";
import { markIcon } from "./menu-icons";
import { carryCells, cellAttrs, gridInfoOf, gridOpen, gridView, type GridInfo } from "./grid";
import type { MacroScope } from "../checks/macros";
import type { FieldInfo, PartManifest } from "./frame";

// A slot sits in one of the part's templates, or in its wrapper block ("wrapper", for header
// and navigation parts). Wrapper blocks hold no Jcink macros, so the preview fills those slots
// in the browser with expandSlots, like the paid skin. "wrap" goes around the pieces only when
// the slot holds any, so an empty slot leaves no trace.
export interface SlotInfo {
  label: string;
  template: MacroScope;
  blocks: Partial<Record<BlockKind, string>>;
  default: BlockKind[];
  wrap?: [string, string];
  // A placement grid (src/render/grid.ts): the box is cut into cells and each piece fills a
  // rectangle of them.
  grid?: GridInfo;
  // Slots this one replaced, with their old default pieces. Saved skins that still name them
  // have their pieces moved here (in that order, each in a row of its own) when they render.
  from?: Record<string, string[]>;
}

const wrapped = (info: SlotInfo, pieces: string[]): string =>
  pieces.length && info.wrap ? `${info.wrap[0]}${pieces.join("\n")}${info.wrap[1]}` : pieces.join("\n");

export interface BlockManifest {
  id: string;
  kind: BlockKind;
  templates: MacroScope[];
  fields?: Record<string, FieldInfo>;
}

export interface LoadedBlock {
  manifest: BlockManifest;
  html: string;
  css: string;
}

type Pick = { part: string; slots?: Record<string, SlotEntry[]>; pieces?: Record<string, Record<string, PieceSettings>>; layout?: Record<string, SlotLayout>; grid?: Record<string, GridLayout> };

// ---------- Rows and nudges (Tracey, 2026-12-05) ----------
// Pieces in a slot sit in rows, in list order. spec.parts[section].layout[slot] holds:
//   row:   the row number of each piece (0, then the same or one more at each step)
//   align: per row, start, center, end or between (spread out)
//   nudge: per piece, [x, y] in px, up to NUDGE_MAX each way. Wide screens only.
// A row is drawn as <div class="mw-row mw-row-<align>"> only when it holds two or more pieces
// or has an alignment. So a slot with no layout keeps the part's own output exactly.
// A nudge goes on the piece's root element (every block has exactly one, a test checks) as
// data-mw-nudge with CSS variables. library/base/extra.css reads both.
// Stale settings never break a skin: numbers past the end of the list are ignored.

export interface LayoutRow {
  align?: RowAlign;
  items: { entry: SlotEntry; nudge?: [number, number] }[];
}

// The rows of a slot, from its list and layout. Tolerant of stale or missing settings.
export function slotRows(list: SlotEntry[], layout: SlotLayout | undefined): LayoutRow[] {
  const rows: LayoutRow[] = [];
  let r = 0;
  list.forEach((entry, i) => {
    // No row number (no layout, or a piece added later): a row of its own.
    const want = layout?.row?.[i];
    if (i > 0 && (want === undefined || want > r)) r += 1;
    while (rows.length <= r) rows.push({ items: [] });
    const n = layout?.nudge?.[String(i)];
    rows[r]!.items.push({ entry, ...(n && (n[0] || n[1]) ? { nudge: [clampNudge(n[0]), clampNudge(n[1])] as [number, number] } : {}) });
  });
  rows.forEach((row, k) => {
    const a = layout?.align?.[String(k)];
    if (a && Object.hasOwn(ROW_ALIGNS, a)) row.align = a;
  });
  return rows.filter((row) => row.items.length);
}

const clampNudge = (v: number) => Math.max(-NUDGE_MAX, Math.min(NUDGE_MAX, Math.round(Number(v) || 0)));

// Back to a list and a layout. The layout is left out when it changes nothing.
export function rowsToSlot(rows: LayoutRow[]): { list: SlotEntry[]; layout?: SlotLayout } {
  const list: SlotEntry[] = [];
  const row: number[] = [];
  const align: Record<string, RowAlign> = {};
  const nudge: Record<string, [number, number]> = {};
  rows.filter((x) => x.items.length).forEach((x, k) => {
    if (x.align) align[String(k)] = x.align;
    for (const it of x.items) {
      if (it.nudge && (it.nudge[0] || it.nudge[1])) nudge[String(list.length)] = [clampNudge(it.nudge[0]), clampNudge(it.nudge[1])];
      list.push(it.entry);
      row.push(k);
    }
  });
  const stacked = row.every((v, i) => v === i);
  const layout: SlotLayout = {
    ...(stacked ? {} : { row }),
    ...(Object.keys(align).length ? { align } : {}),
    ...(Object.keys(nudge).length ? { nudge } : {}),
  };
  return Object.keys(layout).length ? { list, layout } : { list };
}

// Moves for the panel and for dragging in the preview. Each returns new rows.
export type PieceMove = "up" | "down" | "left" | "right";
export function movePiece(rows: LayoutRow[], r: number, c: number, move: PieceMove): LayoutRow[] {
  const out = rows.map((x) => ({ ...x, items: x.items.slice() }));
  const row = out[r];
  if (!row || !row.items[c]) return out;
  if (move === "left" || move === "right") {
    const to = move === "left" ? c - 1 : c + 1;
    if (to < 0 || to >= row.items.length) return out;
    [row.items[c], row.items[to]] = [row.items[to]!, row.items[c]!];
    return out;
  }
  const [item] = row.items.splice(c, 1);
  if (row.items.length) {
    // A piece that shares its row gets a row of its own, just above or below.
    out.splice(move === "up" ? r : r + 1, 0, { items: [item!] });
  } else {
    // A piece alone joins the row next to it: the end of the row above, the start of the one below.
    const next = move === "up" ? r - 1 : r + 1;
    if (next < 0 || next >= out.length) {
      row.items.push(item!);
      return out;
    }
    if (move === "up") out[next]!.items.push(item!);
    else out[next]!.items.unshift(item!);
    out.splice(r, 1);
  }
  return out.filter((x) => x.items.length);
}

// Drops piece (r, c) next to piece (tr, tc): beside it in its row, or in a new row above or below.
export function dropPiece(rows: LayoutRow[], r: number, c: number, tr: number, tc: number, where: "before" | "after" | "above" | "below"): LayoutRow[] {
  if (r === tr && c === tc) return rows;
  const out = rows.map((x) => ({ ...x, items: x.items.slice() }));
  const target = out[tr]?.items[tc];
  const [item] = out[r]?.items.splice(c, 1) ?? [];
  if (!item || !target) return rows;
  const at = out.findIndex((x) => x.items.includes(target));
  if (where === "above" || where === "below") out.splice(where === "above" ? at : at + 1, 0, { items: [item] });
  else {
    const i = out[at]!.items.indexOf(target);
    out[at]!.items.splice(where === "before" ? i : i + 1, 0, item);
  }
  return out.filter((x) => x.items.length);
}

// Writes a slot's rows back into a part pick. The list is left out when it matches the part's
// own order, and the layout when it changes nothing. Settings for pieces taken out go with them.
export function setSlotRows(pick: Pick, name: string, rows: LayoutRow[], dflt: readonly SlotEntry[]): void {
  const { list, layout } = rowsToSlot(rows);
  // A grid slot keeps each piece's cell, and rows mean nothing there.
  const g = pick.grid?.[name];
  if (g) {
    g.cells = carryCells(pick.slots?.[name] ?? dflt.slice(), g.cells ?? [], list);
    (pick.slots ??= {})[name] = list;
    delete pick.layout?.[name];
    if (pick.layout && !Object.keys(pick.layout).length) delete pick.layout;
    return;
  }
  const same = list.length === dflt.length && list.every((k, i) => k === dflt[i]);
  if (same) delete pick.slots?.[name];
  else (pick.slots ??= {})[name] = list;
  if (pick.slots && !Object.keys(pick.slots).length) delete pick.slots;
  if (layout) (pick.layout ??= {})[name] = layout;
  else delete pick.layout?.[name];
  if (pick.layout && !Object.keys(pick.layout).length) delete pick.layout;
  const mine = pick.pieces?.[name];
  if (mine) for (const kind of Object.keys(mine)) if (!list.includes(kind)) delete mine[kind];
  if (mine && !Object.keys(mine).length) delete pick.pieces![name];
  if (pick.pieces && !Object.keys(pick.pieces).length) delete pick.pieces;
}

// Page zones: moves piece number i of one slot into another slot. With a target (piece number
// j there and where to drop it, as dropPiece), it lands beside that piece. Otherwise it starts
// a new last row. Its nudge stays behind, since the new spot is somewhere else.
export function moveToSlot(
  pick: Pick,
  from: string,
  fromDefault: SlotEntry[],
  i: number,
  to: string,
  toDefault: SlotEntry[],
  target?: { index: number; where: "before" | "after" | "above" | "below" },
): void {
  if (from === to) return;
  moveAcross(pick, from, fromDefault, i, pick, to, toDefault, target);
}

// The same, between two parts that share the board wrapper (the header with its page zones,
// and the menu): a piece of one may go to a spot of the other (Tracey, 2026-12-07: pieces
// drop anywhere on the page). The caller checks that the spot takes that kind of piece.
export function moveAcross(
  pick: Pick,
  from: string,
  fromDefault: SlotEntry[],
  i: number,
  toPick: Pick,
  to: string,
  toDefault: SlotEntry[],
  target?: { index: number; where: "before" | "after" | "above" | "below" },
): void {
  const src = slotRows(pick.slots?.[from] ?? fromDefault, pick.layout?.[from]);
  const at = pieceAt(src, i);
  if (!at) return;
  const dst = slotRows(toPick.slots?.[to] ?? toDefault, toPick.layout?.[to]);
  const there = target ? pieceAt(dst, target.index) : null;
  if (target && !there) return;
  const [item] = src[at[0]]!.items.splice(at[1], 1);
  const moved = { entry: item!.entry };
  if (!there) dst.push({ items: [moved] });
  else if (target!.where === "above" || target!.where === "below") dst.splice(target!.where === "above" ? there[0] : there[0] + 1, 0, { items: [moved] });
  else dst[there[0]]!.items.splice(target!.where === "before" ? there[1] : there[1] + 1, 0, moved);
  setSlotRows(pick, from, src.filter((r) => r.items.length), fromDefault);
  setSlotRows(toPick, to, dst, toDefault);
}

// Where piece number i sits: its row and its place in the row.
export function pieceAt(rows: LayoutRow[], i: number): [number, number] | null {
  let n = 0;
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r]!.items.length; c++) if (n++ === i) return [r, c];
  }
  return null;
}

const kindOf = (e: SlotEntry) => (typeof e === "string" ? e : e.kind);

// The first tag of a piece's HTML gets extra attributes.
function onRoot(html: string, attrs: string): string {
  return html.replace(/<([a-zA-Z][\w-]*)/, (m) => `${m} ${attrs}`);
}

// Pieces in rows, with nudges. mark adds data-mw-piece for dragging in the preview.
function arrange(info: SlotInfo, rows: LayoutRow[], html: (e: SlotEntry) => string, mark?: string): string {
  // An empty spot in the preview's drag modes leaves a marker where it sits, so the frame can
  // show it as a place to drop pieces (never in the paid skin, which never marks).
  if (mark && !rows.some((r) => r.items.length)) return `<mw-drop data-mw-slot="${mark}"></mw-drop>`;
  let n = 0;
  const parts = rows.map((row) => {
    const pieces = row.items.map((it) => {
      let h = html(it.entry);
      if (info.template === "wrapper") h = markIcon(h, kindOf(it.entry));
      if (it.nudge) h = onRoot(h, `data-mw-nudge style="--mw-nx:${it.nudge[0]}px;--mw-ny:${it.nudge[1]}px"`);
      if (mark) h = onRoot(h, `data-mw-piece="${mark}.${n}" data-mw-kind="${typeof it.entry === "string" ? it.entry : it.entry.kind}"`);
      n++;
      return h;
    });
    return pieces.length > 1 || row.align ? `<div class="mw-row mw-row-${row.align ?? "start"}">${pieces.join("\n")}</div>` : pieces[0]!;
  });
  // In the preview, comments mark where the spot's pieces start and end, so the frame can turn
  // the spot into a grid in place when the buyer first drags a piece in it. Comments change
  // nothing on screen, and the paid skin never has them.
  return wrapped(info, mark && parts.length ? [`<!--mw-slot ${mark}-->`, ...parts, "<!--/mw-slot-->"] : parts);
}

// A grid slot: the pieces in reading order, each placed in its cells (src/render/grid.ts).
// An empty grid prints nothing in the paid skin. In the preview it stays as a drop target.
function arrangeGrid(info: SlotInfo, list: SlotEntry[], layout: GridLayout | undefined, html: (e: SlotEntry) => string, mark?: string): string {
  const view = gridView(gridInfoOf(info, layout)!, list, layout);
  if (!view.items.length && !mark) return "";
  const pieces = view.items.map((it) => {
    const { attrs, style } = cellAttrs(it.cell);
    let h = html(it.entry);
    if (info.template === "wrapper") h = markIcon(h, kindOf(it.entry));
    h = onRootStyle(h, attrs, style);
    if (mark) h = onRoot(h, `data-mw-piece="${mark}.${it.index}" data-mw-kind="${typeof it.entry === "string" ? it.entry : it.entry.kind}"`);
    return h;
  });
  return wrapped(info, [`${gridOpen(view, mark, !info.grid)}\n${pieces.join("\n")}\n</div>`]);
}
// Like onRoot, but a style joins the root's own style attribute when it has one.
function onRootStyle(html: string, attrs: string, style: string): string {
  const m = /<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(html);
  if (!m) return html;
  const own = /\sstyle="([^"]*)"/.exec(m[2]!);
  const rest = own ? m[2]!.replace(own[0], "") : m[2]!;
  const css = own ? `${style};${own[1]}` : style;
  return html.slice(0, m.index) + `<${m[1]} ${attrs} style="${css}"${rest}${m[3]}>` + html.slice(m.index + m[0].length);
}

// Settings per piece (Tracey, 2026-12-05). A block marks each fact's words as
// {{label:role|Default words}}, inside the fact's own {{#if field:role}} ... {{/if}}.
// The buyer can hide a fact (its whole {{#if}} block goes) or give it new words.
// The preview pack keeps every fact, marked <mw-f k="role">, with its words in <mw-l k="role">.
const LABEL = /\{\{label:(\w+)\|([^}]*)\}\}/g;
const FACT_IF = /\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;
export interface BlockFact {
  role: string;
  label: string;
}
// The facts a block offers settings for, with their default words.
export function blockFacts(html: string): BlockFact[] {
  return [...html.matchAll(LABEL)].map((m) => ({ role: m[1]!, label: m[2]! }));
}
function checkPiece(where: string, facts: BlockFact[], set: PieceSettings): void {
  const roles = new Set(facts.map((f) => f.role));
  for (const r of [...(set.hide ?? []), ...Object.keys(set.labels ?? {})]) if (!roles.has(r)) throw new Error(`${where} has no fact "${r}"`);
  for (const l of Object.values(set.labels ?? {})) if (!isSafeLabel(l)) throw new Error(`${where}: bad words for a fact`);
  if (facts.length && facts.every((f) => set.hide?.includes(f.role))) throw new Error(`${where} hides every fact. Take the piece out instead.`);
}
// Paid skin, before placeholders are filled.
function applyPiece(html: string, set: PieceSettings | undefined): string {
  const hide = new Set(set?.hide ?? []);
  return html
    .replace(FACT_IF, (m, role: string) => (hide.has(role) && m.includes(`{{label:${role}|`) ? "" : m))
    .replace(LABEL, (_m, role: string, dflt: string) => (set?.labels?.[role] !== undefined ? escapeHtml(set.labels[role]!) : dflt));
}
// Preview pack: every fact stays, marked.
function markFacts(html: string): string {
  return html
    .replace(FACT_IF, (m, role: string) => (m.includes(`{{label:${role}|`) ? `<mw-f k="${role}">${m}</mw-f>` : m))
    .replace(LABEL, (_m, role: string, dflt: string) => `<mw-l k="${role}">${dflt}</mw-l>`);
}
// Browser: drops hidden facts and puts in the buyer's words.
function pickFacts(html: string, set: PieceSettings | undefined): string {
  const hide = new Set(set?.hide ?? []);
  return html
    .replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g, (_m, role: string, body: string) => (hide.has(role) ? "" : body))
    .replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g, (_m, role: string, dflt: string) => (set?.labels?.[role] !== undefined ? escapeHtml(set.labels[role]!) : dflt));
}
// The settings for one piece in one slot, checked: the piece must be in the slot.
function pieceSettings(manifest: PartManifest, pick: Pick, arrangement: Record<string, SlotEntry[]>): (slot: string, kind: string) => PieceSettings | undefined {
  for (const [slot, kinds] of Object.entries(pick.pieces ?? {})) {
    for (const kind of Object.keys(kinds)) {
      if (!arrangement[slot]?.includes(kind)) throw new Error(`${manifest.id} slot "${slot}" has no "${kind}" piece to set`);
    }
  }
  return (slot, kind) => pick.pieces?.[slot]?.[kind];
}

// A piece in a slot: a kind name, or a piece the buyer made (CUSTOM_KINDS) with its settings.
// Custom pieces use a template from the part's block for that kind, with these placeholders:
//   {{custom:label}}  the buyer's words, escaped
//   {{custom:href}}   the buyer's link address, checked and escaped
//   {{custom:value}}  the custom field's value, wrapped so it hides when blank
//   {{custom:style}}  " mwb-s-<style>" when the buyer picked a style, else nothing
//   {{custom:text}}   the buyer's own words (a "text" piece), escaped, line breaks kept
// A piece with a style uses the shared block (STYLED) instead of the part's own, so one set of
// pill, box and button looks serves every layout.
// Give a fact's outer element data-mw-empty-group so the whole fact hides when its field is blank.
export const entryKind = (e: SlotEntry): string => (typeof e === "string" ? e : e.kind);
const isCustom = (k: string) => (CUSTOM_KINDS as readonly string[]).includes(k);
export const STYLED: Record<string, string> = { fact: "fact", link: "link" };
const styleOf = (e: SlotEntry): string | undefined => (typeof e === "string" || e.kind === "text" ? undefined : e.style);

// The block a piece uses in a slot.
export function blockFor(info: SlotInfo, e: SlotEntry): string {
  const kind = entryKind(e);
  return styleOf(e) ? STYLED[kind]! : info.blocks[kind as BlockKind]!;
}
// The preview pack marks each choice; a styled piece's shared block gets its own mark.
const choiceKey = (e: SlotEntry): string => (styleOf(e) ? `${entryKind(e)}-styled` : entryKind(e));

function checkCustom(e: SlotEntry): void {
  if (typeof e === "string") throw new Error(`"${e}" needs its settings`);
  if (e.kind === "text") {
    if (!isSafeText(e.text)) throw new Error("Bad words for a text piece");
    return;
  }
  if (!isSafeLabel(e.label)) throw new Error(`Bad label for a ${e.kind}`);
  if (e.kind === "fact" && !(Number.isInteger(e.field) && e.field >= 1 && e.field <= FIELD_NUMBER_MAX)) throw new Error(`Bad field number ${String(e.field)}`);
  if (e.kind === "link" && !isSafeHref(e.href)) throw new Error(`Bad link address`);
  const styles: Record<string, string> = e.kind === "fact" ? FACT_STYLES : LINK_STYLES;
  if (e.style !== undefined && !Object.hasOwn(styles, e.style)) throw new Error(`Bad style for a ${e.kind}`);
}

export function customHtml(template: string, e: SlotEntry, value: (field: number) => string): string {
  if (typeof e === "string") return template;
  // The preview pack carries the placeholders as <mw-cv k="..."></mw-cv>, since the library's
  // template filler rejects placeholders it does not know.
  return template.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g, (_m, a: string | undefined, b: string | undefined) => {
    const key = (a ?? b)!;
    if (e.kind === "text") {
      if (key === "text") return escapeHtml(e.text).replace(/\r?\n/g, "<br>");
      throw new Error(`{{custom:${key}}} does not fit a text piece`);
    }
    if (key === "label") return escapeHtml(e.label);
    // Checked against FACT_STYLES or LINK_STYLES, so only word characters reach the class.
    if (key === "style") return e.style ? ` mwb-s-${e.style}` : "";
    if (key === "href" && e.kind === "link") return escapeHtml(e.href);
    if (key === "value" && e.kind === "fact") return `<span class="mw-fv" data-mw-empty>${value(e.field)}</span>`;
    throw new Error(`{{custom:${key}}} does not fit a ${e.kind}`);
  });
}

const SLOT = /\{\{slot:([\w-]+)\}\}/g;
// Where the pack puts the sample field values, as JSON with "<" escaped (see pack.ts).
export const FIELD_VALUES = "<mw-fieldvals></mw-fieldvals>";
// The sample board's custom field values by number, as JSON safe to sit inside HTML.
export function fieldValuesJson(values: Map<string, string>): string {
  const out: Record<string, string> = {};
  for (const [k, v] of values) {
    const m = /^field_(\d+)$/.exec(k);
    if (m) out[m[1]!] = v;
  }
  return JSON.stringify(out).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

// The buyer's arrangement for every slot of the part, with the part's defaults filled in.
// Throws on anything the part does not allow, so a bad spec fails loudly.
export function slotArrangement(manifest: PartManifest, pick: Pick): Record<string, SlotEntry[]> {
  upgradePick(manifest, pick);
  const slots = manifest.slots ?? {};
  const chosen = pick.slots ?? {};
  for (const name of [...Object.keys(chosen), ...Object.keys(pick.layout ?? {})]) {
    if (!(name in slots)) throw new Error(`${manifest.id} has no slot "${name}"`);
  }
  const out: Record<string, SlotEntry[]> = {};
  for (const [name, info] of Object.entries(slots)) {
    const list = chosen[name] ?? info.default;
    if (list.length > SLOT_MAX) throw new Error(`${manifest.id} slot "${name}" holds more than ${SLOT_MAX} pieces`);
    const seen = new Set<string>();
    for (const entry of list) {
      const kind = entryKind(entry);
      if (!(kind in BLOCK_KINDS)) throw new Error(`Unknown piece "${kind}"`);
      if (!info.blocks[kind as BlockKind]) throw new Error(`${manifest.id} slot "${name}" cannot hold "${kind}"`);
      if (isCustom(kind)) {
        checkCustom(entry);
        continue;
      }
      if (typeof entry !== "string") throw new Error(`"${kind}" takes no settings`);
      if (seen.has(kind)) throw new Error(`${manifest.id} slot "${name}" holds "${kind}" twice`);
      seen.add(kind);
    }
    out[name] = list;
  }
  return out;
}

// Saved skins from before a part's slots were merged (a slot's "from"): their pieces join the
// new slot, after its own, each in a row of its own. Changes the pick in place, once.
export function upgradePick(manifest: { retired?: Record<string, string>; slots?: Record<string, { from?: Record<string, string[]>; default: readonly string[] }> }, pick: Pick): void {
  // A retired option (the headers' "Search box in the header", 2026-12-07): a saved pick of
  // false takes its piece out of the spot that holds it, the same as Remove.
  for (const [key, kind] of Object.entries(manifest.retired ?? {})) {
    const mods = (pick as { modifiers?: Record<string, unknown> }).modifiers;
    if (!mods || !(key in mods)) continue;
    if (mods[key] === false)
      for (const [name, info] of Object.entries(manifest.slots ?? {})) {
        const list = (pick.slots?.[name] ?? info.default) as SlotEntry[];
        const i = list.indexOf(kind);
        if (i < 0) continue;
        const rows = slotRows(list, pick.layout?.[name]);
        const at = pieceAt(rows, i)!;
        if (pick.grid?.[name]) {
          (pick.slots ??= {})[name] = list.filter((_x, j) => j !== i);
          pick.grid[name]!.cells = pick.grid[name]!.cells?.filter((_x, j) => j !== i);
        } else setSlotRows(pick, name, rows.map((x, k) => (k === at[0] ? { ...x, items: x.items.filter((_y, j) => j !== at[1]) } : x)), info.default as SlotEntry[]);
      }
    delete mods[key];
  }
  for (const [name, info] of Object.entries(manifest.slots ?? {})) {
    const from = Object.keys(info.from ?? {});
    if (!from.some((o) => pick.slots?.[o] || pick.layout?.[o] || pick.grid?.[o] || pick.pieces?.[o])) continue;
    if (from.some((o) => pick.slots?.[o])) {
      const list: SlotEntry[] = [];
      for (const o of from) for (const e of (pick.slots?.[o] ?? info.from![o]!) as SlotEntry[]) if (typeof e !== "string" || !list.includes(e)) list.push(e);
      // Pieces new to this slot (none of the old slots had them) keep their place in its default.
      const old = new Set(from.flatMap((o) => info.from![o]!));
      info.default.forEach((k, i) => {
        if (!old.has(k) && !list.includes(k)) list.splice(Math.min(i, list.length), 0, k);
      });
      (pick.slots ??= {})[name] = list.slice(0, SLOT_MAX);
    }
    for (const o of from) {
      if (pick.pieces?.[o]) pick.pieces[name] = { ...pick.pieces[o], ...(pick.pieces[name] ?? {}) };
      delete pick.slots?.[o];
      delete pick.layout?.[o];
      delete pick.grid?.[o];
      delete pick.pieces?.[o];
    }
    for (const k of ["slots", "layout", "grid", "pieces"] as const) if (pick[k] && !Object.keys(pick[k]!).length) delete pick[k];
  }
}

// Every block id a slot of this part can use.
export function slotBlockIds(manifest: PartManifest): string[] {
  const ids = new Set<string>();
  for (const info of Object.values(manifest.slots ?? {})) {
    for (const id of Object.values(info.blocks)) ids.add(id!);
    for (const kind of CUSTOM_KINDS) if (info.blocks[kind] && STYLED[kind]) ids.add(STYLED[kind]);
  }
  return [...ids];
}

function slotFor(manifest: PartManifest, name: string, template: string): SlotInfo {
  const info = manifest.slots?.[name];
  if (!info) throw new Error(`${manifest.id} uses {{slot:${name}}} but part.json has no such slot`);
  if (info.template !== template) throw new Error(`${manifest.id} slot "${name}" sits in ${template}, not ${info.template}`);
  return info;
}

// Paid skin: swaps each {{slot:x}} in one template for the buyer's blocks, in order.
// mark: the preview's move mode marks each piece for dragging (never in the paid skin).
export function expandSlots(source: string, template: string, manifest: PartManifest, pick: Pick, blockHtml: (id: string) => string, mark = false): string {
  const arrangement = slotArrangement(manifest, pick);
  const settings = pieceSettings(manifest, pick, arrangement);
  // A wrapper piece may hold a slot of its own (Foundation's Quick Links box holds the buyer's
  // links), so slots expand until none are left. Each slot expands once.
  let out = source;
  const done = new Set<string>();
  while (/\{\{slot:/.test(out)) {
    out = out.replace(SLOT, (_m, name: string) => {
      if (done.has(name) && template !== "wrapper") throw new Error(`${manifest.id} slot "${name}" shows twice`);
      done.add(name);
      return expandOne(name);
    });
    if (done.size > Object.keys(manifest.slots ?? {}).length + 1) throw new Error(`${manifest.id}: slots inside slots go too deep`);
  }
  return out;
  function expandOne(name: string): string {
    const info = slotFor(manifest, name, template);
    return (gridInfoOf(info, pick.grid?.[name]) ? (f: (e: SlotEntry) => string, m?: string) => arrangeGrid(info, arrangement[name]!, pick.grid?.[name], f, m) : (f: (e: SlotEntry) => string, m?: string) => arrange(info, slotRows(arrangement[name]!, pick.layout?.[name]), f, m))(
      (e) => {
        const html = blockHtml(blockFor(info, e));
        if (typeof e !== "string") return customHtml(html, e, (n) => `<!-- |field_${n}| -->`);
        const set = settings(name, e);
        if (set) checkPiece(`${manifest.id} slot "${name}" ${e}`, blockFacts(html), set);
        return applyPiece(html, set);
      },
      mark ? `${manifest.section}.${name}` : undefined,
    );
  }
}

// Preview pack: keeps every block a slot allows, each marked with its kind.
export function slotChoices(source: string, template: string, manifest: PartManifest, blockHtml: (id: string) => string): string {
  return source.replace(SLOT, (_m, name: string) => {
    const info = slotFor(manifest, name, template);
    const mark = (key: string, id: string) => `<mw-b k="${key}">${markFacts(blockHtml(id)).replace(/\{\{custom:(\w+)\}\}/g, '<mw-cv k="$1"></mw-cv>')}</mw-b>`;
    const choices = Object.entries(info.blocks).map(([kind, id]) => mark(kind, id!));
    for (const kind of CUSTOM_KINDS) if (info.blocks[kind] && STYLED[kind]) choices.push(mark(`${kind}-styled`, STYLED[kind]));
    // A slot that takes facts carries the sample board's field values, filled in by the pack.
    const vals = info.blocks.fact ? FIELD_VALUES : "";
    return `<mw-slotset n="${name}">${choices.join("")}${vals}</mw-slotset>`;
  });
}

// Browser: keeps the buyer's blocks from each marked slot, in their order. Blocks never hold
// slots, so a slot's markers do not nest.
export function pickSlots(html: string, manifest: PartManifest, pick: Pick, mark = false): string {
  if (!html.includes("<mw-slotset")) return html;
  const arrangement = slotArrangement(manifest, pick);
  const settings = pieceSettings(manifest, pick, arrangement);
  return html.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g, (_m, name: string, body: string) => {
    const found = new Map<string, string>();
    for (const b of body.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g)) found.set(b[1]!, b[2]!);
    const json = /<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(body)?.[1];
    const vals = (json ? JSON.parse(json) : {}) as Record<string, string>;
    const list = arrangement[name];
    if (!list) throw new Error(`${manifest.id} has no slot "${name}"`);
    const info = manifest.slots![name]!;
    return (gridInfoOf(info, pick.grid?.[name]) ? (f: (e: SlotEntry) => string, m?: string) => arrangeGrid(info, list, pick.grid?.[name], f, m) : (f: (e: SlotEntry) => string, m?: string) => arrange(info, slotRows(list, pick.layout?.[name]), f, m))(
      (e) => {
        const block = found.get(choiceKey(e)) ?? "";
        if (typeof e !== "string") return customHtml(block, e, (n) => vals[n] ?? "");
        const set = settings(name, e);
        if (set) checkPiece(`${manifest.id} slot "${name}" ${e}`, [...block.matchAll(/<mw-f k="(\w+)">/g)].map((m) => ({ role: m[1]!, label: "" })), set);
        return pickFacts(block, set);
      },
      mark ? `${manifest.section}.${name}` : undefined,
    );
  });
}

// The stylesheet a part brings: its own CSS, then the CSS of each block the buyer uses,
// each once, in a fixed order so the paid skin and the preview match.
export function partCss(manifest: PartManifest, css: string, pick: Pick, blockCss: (id: string) => string): string {
  if (!manifest.slots) return css;
  const arrangement = slotArrangement(manifest, pick);
  const ids = new Set<string>();
  for (const [name, list] of Object.entries(arrangement)) for (const e of list) ids.add(blockFor(manifest.slots[name]!, e));
  const extra = [...ids].sort().map(blockCss).filter((c) => c.trim());
  return extra.length ? [css, ...extra].join("\n") : css;
}

// Custom field roles the part uses with the buyer's arrangement.
export function partFields(manifest: PartManifest, pick: Pick, blockFields: (id: string) => Record<string, FieldInfo> | undefined): Record<string, FieldInfo> {
  const out = { ...manifest.fields };
  if (!manifest.slots) return out;
  const arrangement = slotArrangement(manifest, pick);
  for (const [name, list] of Object.entries(arrangement)) {
    for (const e of list) {
      // A fact the buyer hid in this piece needs no field, unless another piece shows it.
      const set = typeof e === "string" ? pick.pieces?.[name]?.[e] : undefined;
      for (const [role, info] of Object.entries(blockFields(blockFor(manifest.slots[name]!, e)) ?? {})) {
        if (set?.hide?.includes(role)) continue;
        out[role] = set?.labels?.[role] ? { ...info, label: set.labels[role]! } : info;
      }
      // A buyer's own fact names its field by number, so the field sheet lists it that way.
      if (typeof e !== "string" && e.kind === "fact") out[`field_${e.field}`] = { label: `${e.label} (field ${e.field})`, kind: "text" };
    }
  }
  return out;
}

// True when a cover reads its picture from each character's profile field ("cover" role).
export function usesCoverField(tokens: { covers?: Partial<Record<string, { fill: string }>> }): boolean {
  return Object.values(tokens.covers ?? {}).some((c) => c?.fill === "field");
}
