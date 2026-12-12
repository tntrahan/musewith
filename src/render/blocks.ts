// Slots and blocks: the block editor's engine (CLAUDE.md section 13, "Slots and blocks").
//
// A part's template marks a slot with {{slot:name}}. part.json says what the slot may hold:
//   "slots": { "details": { "label": "...", "template": "mini_profile",
//              "blocks": { "<kind>": "<block id>" }, "default": ["<kind>", ...] } }
// A block is library code in library/blocks/<id>/: block.html (same placeholder language as
// parts, Jcink macros included), block.json (kind, templates, fields) and an optional
// style.css. The buyer's arrangement is stored with the part pick, spec.parts[section].slots,
// as one arrangement per slot (spec version 2, src/spec/arrangement.ts): pieces with ids, in a
// flow or on a grid. It is a layout setting (the paid kind of change). Rendering never changes
// the spec it reads. Only applyEdit (src/editor/edits.ts) and migrate change a layout.
//
// The paid skin expands slots before filling placeholders (expandSlots). The preview pack
// cannot know the buyer's arrangement at build time, so it keeps every allowed block, marked
// (slotChoices), and the browser picks and orders them (pickSlots). Both end in the same HTML.
// No zod and no Node imports here: the preview runs this code in the browser.

import { STAMP_SPOT, stampKey } from "./stamps";
import { checkShape, shapeKey } from "../shapes/shape";
import { BLOCK_KINDS, canvasReady, CUSTOM_KINDS, FACT_STYLES, FIELD_NUMBER_MAX, LINK_STYLES, isSafeHref, isSafeLabel, isSafeText, SLOT_MAX, type BlockKind, type PieceSettings, type SlotEntry } from "../spec/sections";
import { escapeHtml } from "./template";
import { markIcon } from "./menu-icons";
import { bottom, gridOpen, phoneAttrs, pieceAttrs, PLAIN_GRID, rowsOfBox, type GridInfo } from "./grid";
import { COPY_ID, defaultArrangement, isElId, type Piece, type SlotArrangement } from "../spec/arrangement";
import { elPlaceholder } from "./boxes";
import { canvasSource, findByClass, printCanvas, printCard, type SlotChain } from "./canvas";
import { cardReady, sameTemplate, zoneTemplate, type Zone } from "../spec/card";
import { PANEL_KINDS, isPanel, isPictureKind, phoneOrder, type Canvas, type CanvasPiece } from "../spec/canvas";
import { parseTree, printTree, type ElNode, type TNode } from "./tree";
import { slotDefOf } from "../editor/library-index";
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
  // How the default pieces sit (scripts/slot-axis.ts). "Place freely" starts its grid from it.
  axis?: "row" | "column";
  // Who sees what this slot holds when the part's own markup shows it only to members or guests
  // (inside an m- or g- box). Its pieces keep that on a canvas (L1). A test checks it.
  who?: "member" | "guest";
  // A list a menu opens (the account menu's links, a dropdown's links): on a canvas it stays a
  // list box inside its opener, never canvas pieces (L1a-3).
  list?: true;
  // A page zone (library/base/zones: above, under the header, left, right, footer). It stays a
  // slot when the header is a canvas, so pieces can still sit outside the header.
  page?: true;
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


type Pick = { part: string; slots?: Record<string, SlotArrangement>; canvas?: Canvas; zones?: Partial<Record<Zone, Canvas>> };

const kindOf = (e: SlotEntry) => (typeof e === "string" ? e : e.kind);

// The first tag of a piece's HTML gets extra attributes.
function onRoot(html: string, attrs: string): string {
  return html.replace(/<([a-zA-Z][\w-]*)/, (m) => `${m} ${attrs}`);
}

// One slot's pieces, printed. A flow prints them in order, as the part's own CSS lays them out.
// A grid prints them in reading order, each placed in its cells (src/render/grid.ts). Hidden
// pieces never print (renderPick leaves them out). Where pieces overlap, a higher layer draws on top. mark ("<section>/<slot>", preview only) adds data-mw-piece for the editor,
// comments around a flow's pieces, and a <mw-drop> marker where a spot is empty. The paid skin
// never marks.
// pieceMark: the address pieces carry instead (a header before its first edit: "header/main",
// with no other marks, so the editor treats it as the canvas it becomes, K2).
function arrange(info: SlotInfo, a: SlotArrangement, html: (p: Piece) => string, mark?: string, pieceMark?: string): string {
  const piece = (p: Piece, extra?: (h: string) => string) => {
    let h = html(p);
    if (info.template === "wrapper") h = markIcon(h, kindOf(p.entry));
    if (extra) h = extra(h);
    const at = pieceMark ?? mark;
    if (at) h = onRoot(h, `data-mw-piece="${at}/${p.id}" data-mw-kind="${kindOf(p.entry)}"`);
    return h;
  };
  if (a.grid) {
    if (!a.pieces.length && !mark) return "";
    const box = a.grid;
    const own: GridInfo = info.grid ?? PLAIN_GRID;
    const cells = a.pieces.map((p) => p.cell!);
    const view = { cols: box.cols, rows: Math.max(box.rows ?? 1, bottom(cells)), fill: !!own.fill && !!info.grid, gapX: box.gapX, ...rowsOfBox(box), cells };
    const pieces = a.pieces.map((p) =>
      piece(p, (h) => {
        const { attrs, style } = pieceAttrs(p);
        return onRootStyle(h, attrs, style);
      }),
    );
    return wrapped(info, [`${gridOpen(view, mark, !info.grid)}\n${pieces.join("\n")}\n</div>`]);
  }
  if (mark && !a.pieces.length) return `<mw-drop data-mw-slot="${mark}"></mw-drop>`;
  const parts = a.pieces.map((p) =>
    piece(p, (h) => {
      const { attrs, style } = phoneAttrs(p.phone);
      return attrs ? onRootStyle(h, attrs, style) : h;
    }),
  );
  return wrapped(info, mark && parts.length ? [`<!--mw-slot ${mark}-->`, ...parts, "<!--/mw-slot-->"] : parts);
}

// Like onRoot, but a style joins the root's own style attribute when it has one.
function onRootStyle(html: string, attrs: string, style: string): string {
  const m = /<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(html);
  if (!m) return html;
  const own = /\sstyle="([^"]*)"/.exec(m[2]!);
  const rest = own ? m[2]!.replace(own[0], "") : m[2]!;
  const css = own ? (style ? `${style};${own[1]}` : own[1]!) : style;
  return html.slice(0, m.index) + `<${m[1]} ${attrs}${css ? ` style="${css}"` : ""}${rest}${m[3]}>` + html.slice(m.index + m[0].length);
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
// An ornament stamp names its drawing (R12): data-mw-stamp holds its key (stampKey), which the
// skin's stamp styles fill (src/render/stamps.ts), and data-mw-turn which way it points.
function stampAttrs(html: string, set: PieceSettings | undefined): string {
  if (!html.includes(STAMP_SPOT)) {
    if (set?.stamp) throw new Error("Only an ornament stamp takes stamp settings");
    return html;
  }
  const turn = set?.stamp?.turn;
  return html.replace(STAMP_SPOT, `data-mw-stamp="${stampKey(set?.stamp)}"${turn ? ` data-mw-turn="${turn}"` : ""}`);
}
// A drawn shape (SH2, docs/template-maker-plan.md): the piece names its drawing by key. The
// skin's shape styles (shapeCss) mask it to the buyer's points. No settings: a plain box.
const SHAPE_SPOT = 'data-mw-shape=""';
function shapeAttrs(html: string, set: PieceSettings | undefined, kind?: string): string {
  if (!set?.shape) return html;
  const bad = checkShape(set.shape);
  if (bad) throw new Error(`Bad shape: ${bad}`);
  const at = `data-mw-shape="${shapeKey(set.shape)}"`;
  if (html.includes(SHAPE_SPOT)) return html.replace(SHAPE_SPOT, at);
  // A picture framed by a drawn shape (Tracey, 2026-12-10): its outer element takes the mask.
  const root = /^\s*<([a-zA-Z][\w-]*)\b[^>]*>/.exec(html);
  if (!root || !kind || !isPictureKind(kind)) throw new Error("Only a drawn shape or a picture takes shape settings");
  return html.replace(root[0], root[0].replace(/^(\s*<[a-zA-Z][\w-]*)/, `$1 ${at}`));
}
// Paid skin, before placeholders are filled.
function applyPiece(html: string, set: PieceSettings | undefined, kind?: string): string {
  const hide = new Set(set?.hide ?? []);
  return shapeAttrs(stampAttrs(html, set), set, kind)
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
function pickFacts(html: string, set: PieceSettings | undefined, kind?: string): string {
  const hide = new Set(set?.hide ?? []);
  return shapeAttrs(stampAttrs(html, set), set, kind)
    .replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g, (_m, role: string, body: string) => (hide.has(role) ? "" : body))
    .replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g, (_m, role: string, dflt: string) => (set?.labels?.[role] !== undefined ? escapeHtml(set.labels[role]!) : dflt));
}
// The settings for one piece in one slot, checked: the piece must be in the slot.

export const entryKind = (e: SlotEntry): string => (typeof e === "string" ? e : e.kind);
const isCustom = (k: string) => (CUSTOM_KINDS as readonly string[]).includes(k);
export const STYLED: Record<string, string> = { fact: "fact", link: "link" };
const styleOf = (e: SlotEntry): string | undefined => (typeof e === "string" || e.kind === "text" ? undefined : e.style);

// The block a piece uses in a slot.
export function blockFor(info: SlotInfo, e: SlotEntry): string {
  const kind = entryKind(e);
  return styleOf(e) ? STYLED[kind]! : info.blocks[kind as BlockKind]!;
}
// The block a piece prints with: its own (Piece.block, F4) or the slot's for its kind.
export const pieceBlockId = (info: SlotInfo, p: Piece): string => p.block ?? blockFor(info, p.entry);
// The preview pack marks each choice; a styled piece's shared block gets its own mark, and a
// block from another part (F4) is marked by its id.
const choiceKey = (p: Piece): string => (p.block ? `b:${p.block}` : styleOf(p.entry) ? `${entryKind(p.entry)}-styled` : entryKind(p.entry));

// A copy ("search~2") of a block: its element addresses become "<block>~2@n", and every id it
// sets, with each for, aria reference and in-page link to one, gets "-2", so ids stay unique.
export function copyHtml(html: string, block: string, id: string): string {
  const n = COPY_ID.exec(id)?.[2];
  if (!n) return html;
  return html
    .replaceAll(`data-mw-el="${block}@`, `data-mw-el="${block}~${n}@`)
    .replace(/(\s(?:id|for))="([^"]+)"/g, (_m, a: string, v: string) => `${a}="${v}-${n}"`)
    .replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g, (_m, a: string, v: string) => `${a}="${v.split(/\s+/).map((x) => `${x}-${n}`).join(" ")}"`)
    .replace(/(\shref)="#([^"]+)"/g, (_m, a: string, v: string) => `${a}="#${v}-${n}"`);
}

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
// Throws on anything the part does not allow, so a bad spec fails loudly. Never changes the pick.
export function slotArrangement(manifest: PartManifest, pick: Pick): Record<string, SlotArrangement> {
  const slots = manifest.slots ?? {};
  for (const name of Object.keys(pick.slots ?? {})) {
    if (!(name in slots)) throw new Error(`${manifest.id} has no slot "${name}"`);
  }
  const out: Record<string, SlotArrangement> = {};
  for (const [name, info] of Object.entries(slots)) {
    const a = pick.slots?.[name] ?? defaultArrangement(slotDefOf(info));
    if (a.pieces.length > SLOT_MAX) throw new Error(`${manifest.id} slot "${name}" holds more than ${SLOT_MAX} pieces`);
    const seen = new Set<string>();
    for (const p of a.pieces) {
      const kind = entryKind(p.entry);
      // A moved library element (F5): applyBoxes prints it where its placeholder sits.
      if (isElId(p.id)) {
        if (seen.has(p.id)) throw new Error(`${manifest.id} slot "${name}" holds "${p.id}" twice`);
        seen.add(p.id);
        continue;
      }
      if (!(kind in BLOCK_KINDS)) throw new Error(`Unknown piece "${kind}"`);
      if (!p.block && !info.blocks[kind as BlockKind]) throw new Error(`${manifest.id} slot "${name}" cannot hold "${kind}"`);
      if (p.block && !/^[\w-]+$/.test(p.block)) throw new Error(`Bad block id ${p.block}`);
      if (isCustom(kind)) {
        checkCustom(p.entry);
        continue;
      }
      if (typeof p.entry !== "string") throw new Error(`"${kind}" takes no settings`);
      if (seen.has(p.id)) throw new Error(`${manifest.id} slot "${name}" holds "${p.id}" twice`);
      seen.add(p.id);
    }
    if (a.grid) for (const p of a.pieces) if (!p.cell) throw new Error(`${manifest.id} slot "${name}": "${p.id}" has no cell`);
    out[name] = a;
  }
  return out;
}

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

// The part's card as one template sees it (L2d): its zones in that template, and the openers
// only in the card's own template. Undefined when the template holds no zone.
type CardDef = NonNullable<PartManifest["card"]>;
function cardView(manifest: PartManifest, template: string): CardDef | undefined {
  const c = manifest.card;
  if (!c) return undefined;
  const zones = Object.fromEntries(Object.entries(c.zones).filter(([z]) => zoneTemplate(c.template, z) === template)) as CardDef["zones"];
  if (!Object.keys(zones).length) return undefined;
  return { template, openers: template === c.template ? c.openers : {}, zones, ...(template === c.template && c.keep ? { keep: c.keep } : {}), ...(template === c.template && c.rest ? { rest: c.rest } : {}), ...(template === c.template && c.panels ? { panels: c.panels } : {}) };
}
// The buyer's zones in a card view: every zone of its template, the columns a buyer added too.
function zonesIn(view: CardDef, zones: Partial<Record<Zone, Canvas>> | undefined): Partial<Record<Zone, Canvas>> | undefined {
  const one = Object.keys(view.zones)[0]!;
  const out = Object.fromEntries(Object.entries(zones ?? {}).filter(([z]) => sameTemplate(z, one))) as Partial<Record<Zone, Canvas>>;
  return Object.keys(out).length ? out : undefined;
}


// Paid skin: swaps each {{slot:x}} in one template for the buyer's blocks, in order.
// mark: the preview marks each piece for the editor (never in the paid skin).
export function expandSlots(source: string, template: string, manifest: PartManifest, pick: Pick, blockHtml: (id: string) => string, mark = false): string {
  // A card (L2): the template's zones print as canvases. Other templates' slots stay slots.
  const card = cardView(manifest, template);
  const zoned = card && zonesIn(card, pick.zones);
  if (card && zoned) {
    const printed = expandCard(source, { ...manifest, card }, zoned, mark, (p, info) => {
      const block = pieceBlockId(info, p as unknown as Piece);
      const html = copyHtml(blockHtml(block), block, p.id);
      if (typeof p.entry !== "string") return customHtml(html, p.entry, (n) => `<!-- |field_${n}| -->`);
      if (p.settings) checkPiece(`${manifest.id} card ${p.entry}`, blockFacts(html), p.settings);
      return applyPiece(html, p.settings, p.entry);
    });
    // The elements after the zones (card.rest) keep their slots: those expand as slots below.
    if (!card.rest?.length) return printed;
    source = printed;
  }
  // A canvas prints the part's own element. Buyer boxes after it (S32) expand as slots below.
  const canvased = template === "wrapper" && !!pick.canvas;
  if (canvased) source = expandCanvas(source, manifest, pick.canvas!, blockHtml, mark);
  const arrangement = slotArrangement(manifest, pick);
  // A header with no canvas yet: in the preview its pieces already carry canvas addresses and its
  // outer element marks the canvas, so the first drag turns it into one (canvas plan, K2).
  const pre = mark && !canvased && template === "wrapper" && canvasReady(manifest.section, manifest.id) && Object.keys(manifest.slots ?? {}).length > 0;
  const own = (name: string) => pre && !/^box-/.test(name) && !manifest.slots?.[name]?.page && !manifest.slots?.[name]?.list;
  const canvasMark = `${manifest.section}/main`;
  let preRoot = "";
  // A panel the part draws around a slot (the Arched window's plate) is a piece on the canvas, so
  // before the first edit its element carries the panel's address too.
  if (pre) {
    const { chains, openers, open: rootOpen } = canvasSource(source, manifest.id, [], manifest.openers, manifest.canvasRoot);
    preRoot = rootOpen;
    // A menu that opens is a piece too (L1a-3).
    for (const [name, o] of openers) if (source.includes(o.open)) source = source.replace(o.open, o.open.replace(/^<[a-zA-Z][\w-]*/, (m) => `${m} data-mw-piece="${canvasMark}/${name}" data-mw-kind="${name}"`));
    for (const name of Object.keys(manifest.slots ?? {})) {
      const el = PANEL_KINDS.includes(name) ? chains.get(name)?.at(-1) : undefined;
      if (el && source.includes(el.open)) source = source.replace(el.open, el.open.replace(/^<[a-zA-Z][\w-]*/, (m) => `${m} data-mw-piece="${canvasMark}/${name}" data-mw-kind="${name}"`));
    }
  }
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
  if (!pre) return out;
  const markRoot = (open: string) => open.replace(/^<([a-zA-Z][\w-]*)/, (m) => `${m} data-mw-canvas="${canvasMark}" data-mw-canvas-pre`);
  return preRoot && out.includes(preRoot) ? out.replace(preRoot, markRoot(preRoot)) : out.replace(/<([a-zA-Z][\w-]*)/, (m) => markRoot(m));
  function expandOne(name: string): string {
    const info = slotFor(manifest, name, template);
    return arrange(
      info,
      arrangement[name]!,
      (p) => {
        if (isElId(p.id)) return elPlaceholder(p.id.slice(3));
        const block = pieceBlockId(info, p);
        const html = copyHtml(blockHtml(block), block, p.id);
        if (typeof p.entry !== "string") return customHtml(html, p.entry, (n) => `<!-- |field_${n}| -->`);
        if (p.settings) checkPiece(`${manifest.id} slot "${name}" ${p.entry}`, blockFacts(html), p.settings);
        return applyPiece(html, p.settings, p.entry);
      },
      mark && !own(name) ? `${manifest.section}/${name}` : undefined,
      own(name) ? canvasMark : undefined,
    );
  }
}

// A canvas (src/render/canvas.ts): the part's outer element holds every piece on one grid.
// A piece prints with the block its home slot gives its kind (the slot whose default holds it,
// else the first that takes it). A panel prints empty: the element that held a slot, by the
// slot's name, or a block that holds one, with the slot taken out.
function expandCanvas(source: string, manifest: PartManifest, canvas: Canvas, blockHtml: (id: string) => string, mark: boolean): string {
  const slots = manifest.slots ?? {};
  const blockSlots: { slot: string; holds: string; html: string }[] = [];
  for (const [name, info] of Object.entries(slots))
    for (const id of Object.values(info.blocks)) {
      const html = blockHtml(id!);
      const m = /\{\{slot:([\w-]+)\}\}/.exec(html);
      if (m) blockSlots.push({ slot: name, holds: m[1]!, html });
    }
  const src = canvasSource(source, manifest.id, blockSlots, manifest.openers, manifest.canvasRoot);
  const homeOf = (kind: string): string | undefined =>
    Object.keys(slots).find((n) => slots[n]!.default.includes(kind as BlockKind)) ?? Object.keys(slots).find((n) => !!slots[n]!.blocks[kind as BlockKind]);
  const seen = new Set<string>();
  const print = (p: CanvasPiece): { html: string; chain: SlotChain } => {
    if (seen.has(p.id)) throw new Error(`${manifest.id} canvas holds "${p.id}" twice`);
    seen.add(p.id);
    return htmlOf(p);
  };
  const htmlOf = (p: CanvasPiece): { html: string; chain: SlotChain } => {
    const kind = entryKind(p.entry);
    // A menu that opens, written in the wrapper (L1a-3): printed whole, its lists expand later.
    const opener = src.openers.get(p.id);
    if (opener && kind === p.id) return { html: opener.html, chain: opener.chain };
    // A panel named by the slot it held.
    if (kind === p.id && slots[p.id] && src.chains.get(p.id)?.length) {
      const chain = src.chains.get(p.id)!;
      const el = chain[chain.length - 1]!;
      return { html: `${el.open}${el.close || `</${el.tag}>`}`, chain: chain.slice(0, -1) };
    }
    // A library element moved onto the canvas: applyBoxes moves it here, with its look (K3).
    if (isElId(p.id)) return { html: elPlaceholder(p.id.slice(3)), chain: [] };
    if (!(kind in BLOCK_KINDS)) throw new Error(`Unknown piece "${kind}"`);
    const name = p.block ? Object.keys(slots)[0] : homeOf(kind);
    const info = name ? slots[name] : undefined;
    if (!name || !info || (!p.block && !info.blocks[kind as BlockKind])) throw new Error(`${manifest.id} has no place for "${kind}"`);
    if (p.block && !/^[\w-]+$/.test(p.block)) throw new Error(`Bad block id ${p.block}`);
    const piece = p as unknown as Piece;
    const block = pieceBlockId(info, piece);
    // A block's own slot comes out (it is a panel), unless it is a list its menu opens (L1a-3).
    let html = copyHtml(blockHtml(block), block, p.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g, (m: string, n: string) => (slots[n]?.list ? m : ""));
    if (isCustom(kind)) {
      checkCustom(p.entry);
      html = customHtml(html, p.entry, (n) => `<!-- |field_${n}| -->`);
    } else {
      if (typeof p.entry !== "string") throw new Error(`"${kind}" takes no settings`);
      if (p.settings) checkPiece(`${manifest.id} canvas ${p.entry}`, blockFacts(html), p.settings);
      html = applyPiece(html, p.settings, p.entry);
    }
    return { html: markIcon(html, kind), chain: src.chains.get(name) ?? [] };
  };
  if (manifest.phoneMenu) src.after = phoneMenu(src.after, manifest, canvas, (p) => htmlOf(p).html);
  return printCanvas(src, canvas, print, mark ? `${manifest.section}/main` : undefined);
}

// A card (L2, src/render/canvas.ts printCard): each zone's pieces on its own grid. A piece
// prints with the block its home slot in the card's template gives its kind. The part's own
// elements (the date, the mini profile, the post text) print whole. body: a slot piece's HTML,
// from the paid skin's blocks or the preview's filled choices.
function expandCard(source: string, manifest: PartManifest, zones: Partial<Record<Zone, Canvas>>, mark: boolean, body: (p: CanvasPiece, info: SlotInfo, slot: string) => string): string {
  const card = manifest.card!;
  const slots = Object.fromEntries(Object.entries(manifest.slots ?? {}).filter(([, d]) => d.template === card.template));
  // Elements the card keeps whole beside its zones (the timeline's avatar marker and its
  // moderator box, L5): out of the tree like an opener, printed before the body.
  const keep = Object.fromEntries((card.keep ?? []).map((c) => [`keep:${c}`, { class: c, after: true as const }]));
  const rest = Object.fromEntries((card.rest ?? []).map((c) => [`rest:${c}`, { class: c, tail: true as const }]));
  const src = canvasSource(source, manifest.id, [], { ...card.openers, ...keep, ...rest });
  const homeOf = (kind: string): string | undefined =>
    Object.keys(slots).find((n) => slots[n]!.default.includes(kind as BlockKind)) ?? Object.keys(slots).find((n) => !!slots[n]!.blocks[kind as BlockKind]);
  const seen = new Set<string>();
  const print = (p: CanvasPiece): { html: string; chain: SlotChain } => {
    if (seen.has(p.id)) throw new Error(`${manifest.id} card holds "${p.id}" twice`);
    seen.add(p.id);
    const kind = entryKind(p.entry);
    const opener = src.openers.get(p.id);
    if (opener && kind === p.id) return { html: opener.html, chain: opener.chain };
    // A panel named by the slot it held (Foundation board stats' box): printed empty, under the rest.
    if (isPanel(p) && kind === p.id && slots[p.id] && src.chains.get(p.id)?.length) {
      const chain = src.chains.get(p.id)!;
      const el = chain[chain.length - 1]!;
      return { html: `${el.open}${el.close || `</${el.tag}>`}`, chain: chain.slice(0, -1) };
    }
    if (isElId(p.id)) return { html: elPlaceholder(p.id.slice(3)), chain: [] };
    if (!(kind in BLOCK_KINDS)) throw new Error(`Unknown piece "${kind}"`);
    const name = p.block ? Object.keys(slots)[0] : homeOf(kind);
    const info = name ? slots[name] : undefined;
    if (!name || !info || (!p.block && !info.blocks[kind as BlockKind])) throw new Error(`${manifest.id} has no place for "${kind}"`);
    if (p.block && !/^[\w-]+$/.test(p.block)) throw new Error(`Bad block id ${p.block}`);
    if (isCustom(kind)) checkCustom(p.entry);
    else if (typeof p.entry !== "string") throw new Error(`"${kind}" takes no settings`);
    return { html: body(p, info, name), chain: src.chains.get(name) ?? [] };
  };
  // Jcink's post text is never left out (plan item 6): a card without it does not print.
  for (const [name] of Object.entries(card.openers)) if (name === "post" && !Object.values(zones).some((c) => c?.pieces.some((q) => q.id === "post" && !q.hidden))) throw new Error(`${manifest.id}: the post text must stay on the card`);
  // Each zone keeps its own element's look, unless that element is one of the card's pieces.
  const boxes = Object.fromEntries(Object.entries(card.zones).flatMap(([z, cls]) => { const el = findByClass(src.kids, cls!); return el ? [[z, el]] : []; })) as Partial<Record<Zone, ElNode>>;
  return printCard(src, zones, print, mark ? manifest.section : undefined, boxes);
}

// The part's phone menu, filled from the canvas (L1, council): its first `keep` boxes stay as
// written, then every link and account switcher on the canvas, in phone order, each in its
// viewer's box, leaving out pieces hidden on phones. The menu's own links give way to these.
function phoneMenu(after: string, manifest: PartManifest, canvas: Canvas, html: (p: CanvasPiece) => string): string {
  const cfg = manifest.phoneMenu!;
  const nodes = parseTree(after, `${manifest.id} phone menu`);
  const find = (list: TNode[]): ElNode | null => {
    for (const n of list) {
      if (n.t !== "el") continue;
      if ((/\sclass=(["'])([\s\S]*?)\1/.exec(n.open)?.[2] ?? "").split(/\s+/).includes(cfg.list)) return n;
      const deep = find(n.kids);
      if (deep) return deep;
    }
    return null;
  };
  const menu = find(nodes);
  if (!menu) throw new Error(`${manifest.id}: no phone menu .${cfg.list}`);
  const byId = new Map(canvas.pieces.map((p) => [p.id, p]));
  const items: string[] = [];
  for (const id of phoneOrder(canvas)) {
    const p = byId.get(id)!;
    if (p.phone?.hide || isPanel(p) || isElId(p.id)) continue;
    const h = html(p).trim();
    if (!/^<a\b/.test(h) && !/data-mw-switcher/.test(h)) continue;
    items.push(p.who === "member" ? `<div class="m-<!-- |g_id| -->">${h}</div>` : p.who === "guest" ? `<div class="g-<!-- |g_id| -->" style="display: none;">${h}</div>` : h);
  }
  let kept = 0;
  const kids: TNode[] = [];
  for (const n of menu.kids) {
    if (n.t === "el" && kept >= cfg.keep) continue;
    if (n.t === "el") kept++;
    kids.push(n);
  }
  kids.push({ t: "raw", raw: `<div class="${cfg.section}">\n${items.join("\n")}\n</div>\n` });
  menu.kids = kids;
  menu.open = menu.open.replace(/^<([a-zA-Z][\w-]*)/, (m) => `${m} data-mw-phonemenu`);
  return printTree(nodes);
}

// Preview pack: keeps every block a slot allows, each marked with its kind.
// extra: blocks from other parts that fit this template by scope (F4), marked by id.
export function slotChoices(source: string, template: string, manifest: PartManifest, blockHtml: (id: string) => string, extra: (slot: string) => string[] = () => []): string {
  return source.replace(SLOT, (_m, name: string) => {
    const info = slotFor(manifest, name, template);
    const mark = (key: string, id: string) => `<mw-b k="${key}">${markFacts(blockHtml(id)).replace(/\{\{custom:(\w+)\}\}/g, '<mw-cv k="$1"></mw-cv>')}</mw-b>`;
    const choices = Object.entries(info.blocks).map(([kind, id]) => mark(kind, id!));
    for (const kind of CUSTOM_KINDS) if (info.blocks[kind] && STYLED[kind]) choices.push(mark(`${kind}-styled`, STYLED[kind]));
    for (const id of extra(name)) choices.push(mark(`b:${id}`, id));
    // A slot that takes facts carries the sample board's field values, filled in by the pack.
    const vals = info.blocks.fact ? FIELD_VALUES : "";
    return `<mw-slotset n="${name}">${choices.join("")}${vals}</mw-slotset>`;
  });
}

// Browser: keeps the buyer's blocks from each marked slot, in their order. Blocks never hold

// Browser: keeps the buyer's blocks from each marked slot, in their order. Blocks never hold
// slots, so a slot's markers do not nest.
// free: a block that prints no macros, from the pack's shared list (F4), for blocks the slot
// set does not carry.
export function pickSlots(html: string, manifest: PartManifest, pick: Pick, mark = false, free: (id: string) => string | undefined = () => undefined, one = false): string {
  if (!html.includes("<mw-slotset")) return html;
  // Cards printed inside another template (forum rows in a category, L4): each card on its own.
  if (!one && manifest.card?.root) html = eachCard(html, manifest, (card) => pickSlots(card, manifest, pick, mark, free, true));
  const arrangement = slotArrangement(manifest, pick);
  // A card (L2): its template's slot sets become its zones' pieces. The pack's choices hold
  // tags inside attributes, so every slot set waits outside the tree while the card prints.
  const whole = manifest.card;
  const card = whole && cardView(manifest, whole.template);
  const mainZones = card && zonesIn(card, pick.zones);
  if (card && mainZones) {
    const mine = Object.entries(manifest.slots ?? {}).filter(([, d]) => d.template === card.template).map(([n]) => n);
    if (mine.some((n) => html.includes(`<mw-slotset n="${n}">`))) {
      const sets = new Map<string, string>();
      const held: string[] = [];
      const source = html.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g, (m, name: string, body: string) => {
        if (mine.includes(name)) {
          sets.set(name, body);
          return `{{slot:${name}}}`;
        }
        held.push(m);
        return `<mw-hold i="${held.length - 1}"></mw-hold>`;
      });
      const printed = expandCard(source, { ...manifest, card }, mainZones, mark, (p, info, name) => {
        const body = sets.get(name) ?? "";
        const found = new Map<string, string>();
        for (const b of body.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g)) found.set(b[1]!, b[2]!);
        const json = /<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(body)?.[1];
        const vals = (json ? JSON.parse(json) : {}) as Record<string, string>;
        const piece = p as unknown as Piece;
        const id = pieceBlockId(info, piece);
        const block = copyHtml(found.get(choiceKey(piece)) ?? (p.block ? free(p.block) : undefined) ?? "", id, p.id);
        if (typeof p.entry !== "string") return customHtml(block, p.entry, (n) => vals[n] ?? "");
        if (p.settings) checkPiece(`${manifest.id} card ${p.entry}`, [...block.matchAll(/<mw-f k="(\w+)">/g)].map((m) => ({ role: m[1]!, label: "" })), p.settings);
        return pickFacts(block, p.settings, p.entry);
      });
      // The other templates' slot sets (the mini profile inside the post) pick as before.
      // Without the card's own zones, so its other templates' zones (the mini profile) print there.
      const rest = whole && { ...whole, zones: Object.fromEntries(Object.entries(whole.zones).filter(([z]) => !(z in card.zones))) };
      // Slots in the elements after the zones (card.rest) are slots again.
      const after = printed.replace(/\{\{slot:([\w-]+)\}\}/g, (m, n: string) => (sets.has(n) ? `<mw-slotset n="${n}">${sets.get(n)}</mw-slotset>` : m));
      return pickSlots(after.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g, (_m, i: string) => held[Number(i)]!), { ...manifest, card: rest && Object.keys(rest.zones).length ? rest : undefined }, pick, mark, free);
    }
  }
  // A card before its first edit (L2): in the preview its zones' stand-ins and its own elements
  // carry canvas addresses, and its slots' pieces carry their zone's, so the first drag turns it
  // into zones (as a header's first drag does, K2).
  const zoneOf = new Map<string, string>();
  if (whole) html = singleZones(html, manifest, pick, mark, free, zoneOf);
  if (mark && card && !mainZones && cardReady(manifest.id)) html = markCardPre(html, { ...manifest, card }, zoneOf);
  return html.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g, (_m, name: string, body: string) => {
    const found = new Map<string, string>();
    for (const b of body.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g)) found.set(b[1]!, b[2]!);
    const json = /<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(body)?.[1];
    const vals = (json ? JSON.parse(json) : {}) as Record<string, string>;
    const a = arrangement[name];
    if (!a) throw new Error(`${manifest.id} has no slot "${name}"`);
    const info = manifest.slots![name]!;
    return arrange(
      info,
      a,
      (p) => {
        if (isElId(p.id)) return elPlaceholder(p.id.slice(3));
        const id = pieceBlockId(info, p);
        const block = copyHtml(found.get(choiceKey(p)) ?? (p.block ? free(p.block) : undefined) ?? "", id, p.id);
        if (typeof p.entry !== "string") return customHtml(block, p.entry, (n) => vals[n] ?? "");
        if (p.settings) checkPiece(`${manifest.id} slot "${name}" ${p.entry}`, [...block.matchAll(/<mw-f k="(\w+)">/g)].map((m) => ({ role: m[1]!, label: "" })), p.settings);
        return pickFacts(block, p.settings, p.entry);
      },
      mark && !zoneOf.has(name) ? `${manifest.section}/${name}` : undefined,
      zoneOf.has(name) ? `${manifest.section}/${zoneOf.get(name)}` : undefined,
    );
  });
}

// A card's zones in other templates (the mini profile, L2d), in the preview: each is its stand-in
// element around that template's slots. With the buyer's zone, the stand-in prints as a card of
// its own, as the paid skin prints the template (expandCard). Before the first edit, the stand-in
// and the slots' pieces carry the zone's canvas addresses (zoneOf), as markCardPre does for the
// card's own zones.
function singleZones(html: string, manifest: PartManifest, pick: Pick, mark: boolean, free: (id: string) => string | undefined, zoneOf: Map<string, string>): string {
  const card = manifest.card!;
  for (const [z, cls] of Object.entries(card.zones) as [Zone, string][]) {
    const t = zoneTemplate(card.template, z);
    if (t === card.template) continue;
    const names = Object.entries(manifest.slots ?? {}).filter(([, d]) => d.template === t).map(([n]) => n);
    const at = Math.min(...names.map((n) => html.indexOf(`<mw-slotset n="${n}">`)).filter((i) => i >= 0));
    if (!Number.isFinite(at)) continue;
    // The stand-in: the last element with the zone's class that opens before its first slot set.
    const opens = [...html.slice(0, at).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter((m) => m[3]!.split(/\s+/).includes(cls));
    const open = opens[opens.length - 1];
    if (!open || open[0].includes("data-mw-canvas") || open[0].includes("data-mw-card")) continue;
    const zone = pick.zones?.[z];
    const view = cardView(manifest, t);
    if (zone && view) {
      // Every slot set waits outside the tree (their choices hold tags inside attributes), the
      // stand-in's own ones as {{slot:name}}.
      const sets = new Map<string, string>();
      const held: string[] = [];
      const source = html.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g, (m, n: string, body: string) => {
        if (names.includes(n) && !sets.has(n)) {
          sets.set(n, body);
          return `{{slot:${n}}}`;
        }
        held.push(m);
        return `<mw-hold i="${held.length - 1}"></mw-hold>`;
      });
      const start = source.indexOf(open[0]);
      const end = closeOf(source, start, open[1]!);
      const printed = expandCard(source.slice(start, end), { ...manifest, card: view }, { [z]: zone }, mark, (p, info, name) => {
        const body = sets.get(name) ?? "";
        const found = new Map<string, string>();
        for (const b of body.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g)) found.set(b[1]!, b[2]!);
        const json = /<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(body)?.[1];
        const vals = (json ? JSON.parse(json) : {}) as Record<string, string>;
        const piece = p as unknown as Piece;
        const id = pieceBlockId(info, piece);
        const block = copyHtml(found.get(choiceKey(piece)) ?? (p.block ? free(p.block) : undefined) ?? "", id, p.id);
        if (typeof p.entry !== "string") return customHtml(block, p.entry, (k) => vals[k] ?? "");
        return pickFacts(block, p.settings, p.entry);
      });
      html = (source.slice(0, start) + printed + source.slice(end)).replace(/<mw-hold i="(\d+)"><\/mw-hold>/g, (_m, i: string) => held[Number(i)]!);
    } else if (mark && cardReady(manifest.id)) {
      for (const n of names) zoneOf.set(n, z);
      const i = open.index!;
      html = html.slice(0, i) + open[0].replace(/^<[a-zA-Z][\w-]*/, (m) => `${m} data-mw-canvas="${manifest.section}/${z}" data-mw-canvas-pre`) + html.slice(i + open[0].length);
    }
  }
  return html;
}

// Each card in the page (L4): the element with the card's root class around each of its
// template's slot sets, given to fn whole. Slot sets wait outside the tree while the cards are
// found, since their choices hold tags inside attributes.
function eachCard(html: string, manifest: PartManifest, fn: (card: string) => string): string {
  const card = manifest.card!;
  const mine = Object.entries(manifest.slots ?? {}).filter(([, d]) => d.template === card.template).map(([n]) => n);
  const held: string[] = [];
  const source = html.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g, (m, n: string) => {
    held.push(m);
    return `<mw-hold i="${held.length - 1}"${mine.includes(n) ? " mine" : ""}></mw-hold>`;
  });
  const back = (s: string) => s.replace(/<mw-hold i="(\d+)"( mine)?><\/mw-hold>/g, (_m, i: string) => held[Number(i)]!);
  let out = "";
  let rest = source;
  for (;;) {
    const at = rest.search(/<mw-hold i="\d+" mine>/);
    if (at < 0) break;
    const opens = [...rest.slice(0, at).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter((m) => m[3]!.split(/\s+/).includes(card.root!));
    const open = opens[opens.length - 1];
    if (!open) break;
    const start = open.index!;
    const end = closeOf(rest, start, open[1]!);
    if (end <= at) break;
    out += back(rest.slice(0, start)) + fn(back(rest.slice(start, end)));
    rest = rest.slice(end);
  }
  return out + back(rest);
}

// The end of the element that opens at start: just past its matching close tag.
function closeOf(html: string, start: number, tag: string): number {
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
  re.lastIndex = start;
  let depth = 0;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return m.index + m[0].length;
  }
  throw new Error(`no close for <${tag}>`);
}

// Marks a card's stand-ins before its first edit (preview only). zoneOf gets each of the card
// template's slots' zone: the zone whose stand-in holds it.
function markCardPre(html: string, manifest: PartManifest, zoneOf: Map<string, string>): string {
  const card = manifest.card!;
  const mine = Object.entries(manifest.slots ?? {}).filter(([, d]) => d.template === card.template).map(([n]) => n);
  if (!mine.some((n) => html.includes(`<mw-slotset n="${n}">`))) return html;
  const held: string[] = [];
  const source = html.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g, (m, name: string) => {
    held.push(m);
    return mine.includes(name) ? `{{slot:${name}}}<mw-hold i="${held.length - 1}"></mw-hold>` : `<mw-hold i="${held.length - 1}"></mw-hold>`;
  });
  const src = canvasSource(source, manifest.id, [], card.openers);
  const zoneClass = new Map(Object.entries(card.zones).map(([z, c]) => [c!, z]));
  const zoneIn = (chain: ElNode[]): string | undefined => {
    for (let k = chain.length - 1; k >= 0; k--) for (const c of (/\sclass=(["'])([\s\S]*?)\1/.exec(chain[k]!.open)?.[2] ?? "").split(/\s+/)) if (zoneClass.has(c)) return zoneClass.get(c);
    return undefined;
  };
  const add = new Map<string, string[]>();
  const tag = (open: string, attrs: string) => add.set(open, [...(add.get(open) ?? []), attrs]);
  // The card's own outer element may be its zone too (a forum row's, L4).
  const outer = { t: "el", open: src.open } as ElNode;
  for (const name of mine) {
    const z = zoneIn([outer, ...(src.chains.get(name) ?? [])]);
    if (z) zoneOf.set(name, z);
  }
  for (const [name, o] of src.openers) {
    const self = parseTree(o.html, manifest.id)[0];
    const z = zoneIn([outer, ...o.chain, ...(self && self.t === "el" ? [self] : [])]) ?? card.openers[name]?.zone;
    if (z) tag(o.open, `data-mw-piece="${manifest.section}/${z}/${name}" data-mw-kind="${name}"`);
  }
  const tree = parseTree(source, manifest.id);
  for (const [z, cls] of Object.entries(card.zones)) {
    const el = findByClass(tree, cls!);
    if (!el) continue;
    tag(el.open, `data-mw-canvas="${manifest.section}/${z}" data-mw-canvas-pre`);
    // A panel in this zone (the Cover profile's name card) is a piece before the first edit too.
    for (const [name, pcls] of Object.entries(card.panels ?? {})) {
      const panel = findByClass(el.kids, pcls);
      if (panel) tag(panel.open, `data-mw-piece="${manifest.section}/${z}/${name}" data-mw-kind="${name}"`);
    }
  }
  let out = source;
  for (const [open, attrs] of add) out = out.replace(open, open.replace(/^<[a-zA-Z][\w-]*/, (m) => `${m} ${attrs.join(" ")}`));
  return out.replace(/\{\{slot:[\w-]+\}\}/g, "").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g, (_m, i: string) => held[Number(i)]!);
}

// The stylesheet a part brings: its own CSS, then the CSS of each block the buyer uses,
// each once, in a fixed order so the paid skin and the preview match. Hidden pieces bring none.
export function partCss(manifest: PartManifest, css: string, pick: Pick, blockCss: (id: string) => string): string {
  if (!manifest.slots) return css;
  const arrangement = slotArrangement(manifest, pick);
  const ids = new Set<string>();
  for (const [name, a] of Object.entries(arrangement)) for (const p of a.pieces) if (!isElId(p.id)) ids.add(pieceBlockId(manifest.slots[name]!, p));
  // A canvas piece borrowed from another part's block (the Welcome, a shape) brings its CSS too.
  for (const c of [pick.canvas, ...Object.values(pick.zones ?? {})]) for (const p of c?.pieces ?? []) if (p.block && !p.hidden && /^[\w-]+$/.test(p.block)) ids.add(p.block);
  const extra = [...ids].sort().map(blockCss).filter((c) => c.trim());
  return extra.length ? [css, ...extra].join("\n") : css;
}

// Custom field roles the part uses with the buyer's arrangement.
export function partFields(manifest: PartManifest, pick: Pick, blockFields: (id: string) => Record<string, FieldInfo> | undefined): Record<string, FieldInfo> {
  const out = { ...manifest.fields };
  if (!manifest.slots) return out;
  const arrangement = slotArrangement(manifest, pick);
  for (const [name, a] of Object.entries(arrangement)) {
    for (const p of a.pieces) {
      if (isElId(p.id)) continue;
      const e = p.entry;
      // A fact the buyer hid in this piece needs no field, unless another piece shows it.
      const set = typeof e === "string" ? p.settings : undefined;
      for (const [role, info] of Object.entries(blockFields(pieceBlockId(manifest.slots[name]!, p)) ?? {})) {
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
