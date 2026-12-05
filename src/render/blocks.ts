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

import { BLOCK_KINDS, SLOT_MAX, type BlockKind } from "../spec/sections";
import type { JcinkTemplate } from "../checks/macros";
import type { FieldInfo, PartManifest } from "./frame";

export interface SlotInfo {
  label: string;
  template: JcinkTemplate;
  blocks: Partial<Record<BlockKind, string>>;
  default: BlockKind[];
}

export interface BlockManifest {
  id: string;
  kind: BlockKind;
  templates: JcinkTemplate[];
  fields?: Record<string, FieldInfo>;
}

export interface LoadedBlock {
  manifest: BlockManifest;
  html: string;
  css: string;
}

type Pick = { part: string; slots?: Record<string, string[]> };

const SLOT = /\{\{slot:([\w-]+)\}\}/g;

// The buyer's arrangement for every slot of the part, with the part's defaults filled in.
// Throws on anything the part does not allow, so a bad spec fails loudly.
export function slotArrangement(manifest: PartManifest, pick: Pick): Record<string, BlockKind[]> {
  const slots = manifest.slots ?? {};
  const chosen = pick.slots ?? {};
  for (const name of Object.keys(chosen)) {
    if (!(name in slots)) throw new Error(`${manifest.id} has no slot "${name}"`);
  }
  const out: Record<string, BlockKind[]> = {};
  for (const [name, info] of Object.entries(slots)) {
    const list = (chosen[name] ?? info.default) as BlockKind[];
    if (list.length > SLOT_MAX) throw new Error(`${manifest.id} slot "${name}" holds more than ${SLOT_MAX} pieces`);
    const seen = new Set<string>();
    for (const kind of list) {
      if (!(kind in BLOCK_KINDS)) throw new Error(`Unknown piece "${kind}"`);
      if (!info.blocks[kind]) throw new Error(`${manifest.id} slot "${name}" cannot hold "${kind}"`);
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
  for (const info of Object.values(manifest.slots ?? {})) for (const id of Object.values(info.blocks)) ids.add(id!);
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
  return source.replace(SLOT, (_m, name: string) => {
    const info = slotFor(manifest, name, template);
    return arrangement[name]!.map((kind) => blockHtml(info.blocks[kind]!)).join("\n");
  });
}

// Preview pack: keeps every block a slot allows, each marked with its kind.
export function slotChoices(source: string, template: string, manifest: PartManifest, blockHtml: (id: string) => string): string {
  return source.replace(SLOT, (_m, name: string) => {
    const info = slotFor(manifest, name, template);
    const choices = Object.entries(info.blocks).map(([kind, id]) => `<mw-b k="${kind}">${blockHtml(id!)}</mw-b>`);
    return `<mw-slotset n="${name}">${choices.join("")}</mw-slotset>`;
  });
}

// Browser: keeps the buyer's blocks from each marked slot, in their order. Blocks never hold
// slots, so a slot's markers do not nest.
export function pickSlots(html: string, manifest: PartManifest, pick: Pick): string {
  if (!html.includes("<mw-slotset")) return html;
  const arrangement = slotArrangement(manifest, pick);
  return html.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g, (_m, name: string, body: string) => {
    const found = new Map<string, string>();
    for (const b of body.matchAll(/<mw-b k="(\w+)">([\s\S]*?)<\/mw-b>/g)) found.set(b[1]!, b[2]!);
    const list = arrangement[name];
    if (!list) throw new Error(`${manifest.id} has no slot "${name}"`);
    return list.map((kind) => found.get(kind) ?? "").join("\n");
  });
}

// The stylesheet a part brings: its own CSS, then the CSS of each block the buyer uses,
// each once, in a fixed order so the paid skin and the preview match.
export function partCss(manifest: PartManifest, css: string, pick: Pick, blockCss: (id: string) => string): string {
  if (!manifest.slots) return css;
  const arrangement = slotArrangement(manifest, pick);
  const ids = new Set<string>();
  for (const [name, kinds] of Object.entries(arrangement)) for (const k of kinds) ids.add(manifest.slots[name]!.blocks[k]!);
  const extra = [...ids].sort().map(blockCss).filter((c) => c.trim());
  return extra.length ? [css, ...extra].join("\n") : css;
}

// Custom field roles the part uses with the buyer's arrangement.
export function partFields(manifest: PartManifest, pick: Pick, blockFields: (id: string) => Record<string, FieldInfo> | undefined): Record<string, FieldInfo> {
  const out = { ...manifest.fields };
  if (!manifest.slots) return out;
  const arrangement = slotArrangement(manifest, pick);
  for (const [name, kinds] of Object.entries(arrangement)) {
    for (const k of kinds) Object.assign(out, blockFields(manifest.slots[name]!.blocks[k]!) ?? {});
  }
  return out;
}
