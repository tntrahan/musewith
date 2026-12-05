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

import { BLOCK_KINDS, CUSTOM_KINDS, FACT_STYLES, FIELD_NUMBER_MAX, LINK_STYLES, isSafeHref, isSafeLabel, SLOT_MAX, type BlockKind, type PieceSettings, type SlotEntry } from "../spec/sections";
import { escapeHtml } from "./template";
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

type Pick = { part: string; slots?: Record<string, SlotEntry[]>; pieces?: Record<string, Record<string, PieceSettings>> };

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
// A piece with a style uses the shared block (STYLED) instead of the part's own, so one set of
// pill, box and button looks serves every layout.
// Give a fact's outer element data-mw-empty-group so the whole fact hides when its field is blank.
export const entryKind = (e: SlotEntry): string => (typeof e === "string" ? e : e.kind);
const isCustom = (k: string) => (CUSTOM_KINDS as readonly string[]).includes(k);
export const STYLED: Record<string, string> = { fact: "fact", link: "link" };
const styleOf = (e: SlotEntry): string | undefined => (typeof e === "string" ? undefined : e.style);

// The block a piece uses in a slot.
export function blockFor(info: SlotInfo, e: SlotEntry): string {
  const kind = entryKind(e);
  return styleOf(e) ? STYLED[kind]! : info.blocks[kind as BlockKind]!;
}
// The preview pack marks each choice; a styled piece's shared block gets its own mark.
const choiceKey = (e: SlotEntry): string => (styleOf(e) ? `${entryKind(e)}-styled` : entryKind(e));

function checkCustom(e: SlotEntry): void {
  if (typeof e === "string") throw new Error(`"${e}" needs its settings`);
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
  const slots = manifest.slots ?? {};
  const chosen = pick.slots ?? {};
  for (const name of Object.keys(chosen)) {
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

// Every block id a slot of this part can use.
export function slotBlockIds(manifest: PartManifest): string[] {
  const ids = new Set<string>();
  for (const info of Object.values(manifest.slots ?? {})) {
    for (const id of Object.values(info.blocks)) ids.add(id!);
    for (const kind of CUSTOM_KINDS) if (info.blocks[kind]) ids.add(STYLED[kind]!);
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
export function expandSlots(source: string, template: string, manifest: PartManifest, pick: Pick, blockHtml: (id: string) => string): string {
  const arrangement = slotArrangement(manifest, pick);
  const settings = pieceSettings(manifest, pick, arrangement);
  return source.replace(SLOT, (_m, name: string) => {
    const info = slotFor(manifest, name, template);
    return wrapped(
      info,
      arrangement[name]!.map((e) => {
        const html = blockHtml(blockFor(info, e));
        if (typeof e !== "string") return customHtml(html, e, (n) => `<!-- |field_${n}| -->`);
        const set = settings(name, e);
        if (set) checkPiece(`${manifest.id} slot "${name}" ${e}`, blockFacts(html), set);
        return applyPiece(html, set);
      }),
    );
  });
}

// Preview pack: keeps every block a slot allows, each marked with its kind.
export function slotChoices(source: string, template: string, manifest: PartManifest, blockHtml: (id: string) => string): string {
  return source.replace(SLOT, (_m, name: string) => {
    const info = slotFor(manifest, name, template);
    const mark = (key: string, id: string) => `<mw-b k="${key}">${markFacts(blockHtml(id)).replace(/\{\{custom:(\w+)\}\}/g, '<mw-cv k="$1"></mw-cv>')}</mw-b>`;
    const choices = Object.entries(info.blocks).map(([kind, id]) => mark(kind, id!));
    for (const kind of CUSTOM_KINDS) if (info.blocks[kind]) choices.push(mark(`${kind}-styled`, STYLED[kind]!));
    // A slot that takes facts carries the sample board's field values, filled in by the pack.
    const vals = info.blocks.fact ? FIELD_VALUES : "";
    return `<mw-slotset n="${name}">${choices.join("")}${vals}</mw-slotset>`;
  });
}

// Browser: keeps the buyer's blocks from each marked slot, in their order. Blocks never hold
// slots, so a slot's markers do not nest.
export function pickSlots(html: string, manifest: PartManifest, pick: Pick): string {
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
    return wrapped(
      manifest.slots![name]!,
      list.map((e) => {
        const block = found.get(choiceKey(e)) ?? "";
        if (typeof e !== "string") return customHtml(block, e, (n) => vals[n] ?? "");
        const set = settings(name, e);
        if (set) checkPiece(`${manifest.id} slot "${name}" ${e}`, [...block.matchAll(/<mw-f k="(\w+)">/g)].map((m) => ({ role: m[1]!, label: "" })), set);
        return pickFacts(block, set);
      }),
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
