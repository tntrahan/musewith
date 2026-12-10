// Builds the live preview's data (CLAUDE.md section 7). Runs in Node at build time.
//
// The buyer's browser must never receive Jcink templates, macros or the raw wrapper. So the
// engine does the Jcink half here: for every library part and every sample page, it fills the
// part's templates with the captured board's content, exactly as the mock renderer does
// (src/mock/assemble.ts). What is left holds only the library's own {{ }} placeholders, which
// depend on the buyer's choices. The browser fills those with the same code the paid skin uses
// (src/preview/compose.ts), so the preview and the paid skin come from one engine.
//
// Custom fields: a part's {{field:x}} becomes the sample board's value for that role, shown
// only when the buyer maps the role. SAMPLE_FIELDS says which test board field holds each role.

import fs from "node:fs";
import path from "node:path";
import { LAYOUT_SECTIONS, type LayoutSection } from "../spec/sections";
import { loadBase, loadBlock, loadPart, type LoadedPart } from "../render/jcink";
import type { LoadedBlock } from "../render/blocks";
import type { Scope } from "../spec/scope";
import { directChildren, fill, MACRO, readCapture } from "../mock/assemble";
import type { BaseFiles, FieldInfo, PartManifest } from "../render/frame";
import { blockFacts, FIELD_VALUES, fieldValuesJson, slotChoices, type BlockFact } from "../render/blocks";

// The test board's field numbers for each role (same as library/specs/foundation.json).
export const SAMPLE_FIELDS: Record<string, number> = {
  writerAlias: 1,
  pronouns: 2,
  age: 5,
  species: 6,
  occupation: 9,
  development: 10,
  location: 11,
  faceClaim: 16,
  history: 17,
  about: 18,
};

// The sample pages a buyer can flip between, with the capture each comes from.
export const PREVIEW_PAGES = {
  index: { label: "Index", capture: "index.html" },
  forum: { label: "Forum", capture: "forum.html" },
  topic: { label: "Topic", capture: "topic.html" },
  profile: { label: "Profile", capture: "profile-1.html" },
  members: { label: "Member list", capture: "members.html" },
} as const;
export type PreviewPage = keyof typeof PREVIEW_PAGES;

export interface PackPage {
  label: string;
  // The base wrapper with the viewer's values filled in. Jcink's core tags are now
  // {{raw:core-NAME}} placeholders, filled per page.
  shell: string;
  cores: Record<string, string>;
  // The board, with each part-owned block swapped for <mw-region s="section" i="n">.
  board: string;
  // Every wrapper block that holds Jcink macros (a menu's account box, the login link), filled
  // with this page's viewer values, by block id. Any header or navigation slot may hold one (F4).
  blocks?: Record<string, string>;
}

export interface PackPartPage {
  regions: string[];
  // Sample values for {{raw:fN}} placeholders (custom fields).
  values: Record<string, string>;
  // Header and navigation parts: their wrapper block and breadcrumb block for this page.
  wrapper?: string;
  crumbs?: string;
}

export interface PackPart {
  manifest: PartManifest;
  css: string;
  // Blocks the part's slots can hold (src/render/blocks.ts), by block id.
  // Wrapper blocks (header and navigation links) also carry their HTML: they hold no macros.
  // facts: what the panel offers per piece (which facts show, their words), from blockFacts.
  blocks: Record<string, { css: string; fields?: Record<string, FieldInfo>; html?: string; facts?: BlockFact[] }>;
  pages: Partial<Record<PreviewPage, PackPartPage>>;
}

// Every library block, for pieces that moved into a part that has no block for them (F4): its
// CSS and fields, and its HTML when it prints no macros, fields or Jcink tags (so it fits any
// template and holds nothing from the board).
export type PackBlocks = Record<string, { css: string; fields?: Record<string, FieldInfo>; html?: string }>;

export interface Pack {
  base: Omit<BaseFiles, "wrapper">;
  pages: Record<PreviewPage, PackPage>;
  parts: Record<string, PackPart>;
  blocks: PackBlocks;
}

// Blocks from other parts that a slot carries in the pack: those that fit its template by scope
// and print the board's data (macros or fields). Blocks that print none come from Pack.blocks.
// Only kinds the slot's part has no block for: a kind it has always prints with the part's own.
function foreignChoices(scope: Scope, template: string, own: Set<string>, kinds: Set<string>): string[] {
  return Object.entries(scope)
    .filter(([id, s]) => !own.has(id) && !kinds.has(s.kind) && s.copyable && (s.fits as string[]).includes(template) && (s.macros.length || s.fields.length) && !s.macros.some((m) => m.startsWith("<%")))
    .map(([id]) => id);
}

// <% BOARD HEADER %> becomes {{raw:core-BOARD_HEADER}}.
export const coreKey = (name: string) => `core-${name.replace(/ /g, "_")}`;
const coresToRaw = (s: string) => s.replace(/<% ([A-Z_ ]+) %>/g, (_m, n: string) => `{{raw:${coreKey(n)}}}`);
const fillMacros = (s: string, values: Map<string, string>) => s.replace(MACRO, (_m, n: string) => values.get(n) ?? "");

export function listPartIds(libraryDir: string): string[] {
  const ids: string[] = [];
  for (const section of fs.readdirSync(path.join(libraryDir, "parts"))) {
    for (const name of fs.readdirSync(path.join(libraryDir, "parts", section))) {
      if (fs.existsSync(path.join(libraryDir, "parts", section, name, "part.json"))) ids.push(`${section}.${name}`);
    }
  }
  return ids.sort();
}

// Swaps custom field placeholders for numbered sample values (see the note at the top).
function sampleFields(source: string, values: Map<string, string>, table: Record<string, string>): string {
  const take = (role: string) => {
    const key = `f${Object.keys(table).length + 1}`;
    const n = SAMPLE_FIELDS[role];
    table[key] = n ? (values.get(`field_${n}`) ?? "") : "";
    return key;
  };
  return source
    .replace(/\{\{field:([\w-]+)\}\}/g, (_m, role: string) => `{{#if field:${role}}}<span class="mw-fv" data-mw-empty>{{raw:${take(role)}}}</span>{{/if}}`)
    .replace(
      /\{\{fieldlink:([\w-]+)\}\}/g,
      (_m, role: string) => `{{#if field:${role}}}<span class="mw-link-src" data-mw-empty hidden>{{raw:${take(role)}}}</span>{{/if}}`,
    );
}

// Fills one page's blocks for one section with one part. Returns the page's board with that
// section's outermost blocks swapped for region markers, and the regions themselves.
function pagePieces(captureHtml: string, part: LoadedPart, sectionOf: Map<string, LayoutSection>, all: Record<string, LoadedBlock>, scope: Scope) {
  const cap = readCapture(captureHtml);
  const { doc } = cap;
  const section = part.manifest.section;
  const frags = new Map<string, string>();
  const values: Record<string, string> = {};
  const expand = (s: string): string => s.replace(/<mw-frag i="(\d+)"><\/mw-frag>/g, (_m, i: string) => expand(frags.get(i)!));
  const regions: string[] = [];

  const blocks = Array.from(doc.querySelectorAll("mw-tpl")).reverse();
  for (const block of blocks) {
    const name = block.getAttribute("n")!;
    if (!block.closest('mw-slot[n="board"]')) throw new Error(`Template block ${name} sits outside the board`);
    if (sectionOf.get(name) !== section) continue;
    const outer = block.parentElement?.closest("mw-tpl");
    if (outer && sectionOf.get(outer.getAttribute("n")!) !== section) {
      throw new Error(`${name} sits inside ${outer.getAttribute("n")}, a template from another section`);
    }
    const template = part.templates[name as keyof LoadedPart["templates"]];
    if (template === undefined) throw new Error(`${part.manifest.id} has no ${name} template`);
    // Every block a slot allows stays in, marked, so the browser can pick the buyer's.
    const source = slotChoices(template, name, part.manifest, (id) => (part.blocks[id] ?? all[id]!).html, (slot) => {
      const info = part.manifest.slots![slot]!;
      return foreignChoices(scope, name, new Set(Object.values(info.blocks) as string[]), new Set(Object.keys(info.blocks)));
    });
    const macroValues = new Map(directChildren(block, "mw-m").map((m) => [m.getAttribute("n")!, expand(m.innerHTML)]));
    const coreValues = new Map(directChildren(block, "mw-core").map((c) => [c.getAttribute("n")!, expand(c.innerHTML)]));
    // Slots that take the buyer's own facts carry this block's field values for the browser.
    const html = fill(sampleFields(source, macroValues, values), macroValues, coreValues).replaceAll(
      FIELD_VALUES,
      `<mw-fieldvals>${fieldValuesJson(macroValues)}</mw-fieldvals>`,
    );
    if (outer) {
      // Kept as a string and swapped in later. Putting {{ }} text into the page's DOM could
      // move it around (inside tables, for example).
      const i = String(frags.size);
      frags.set(i, html);
      const marker = doc.createElement("mw-frag");
      marker.setAttribute("i", i);
      block.replaceWith(marker);
    } else {
      const marker = doc.createElement("mw-region");
      marker.setAttribute("s", section);
      marker.setAttribute("i", String(regions.length));
      // Blocks are visited last first, so regions are numbered from the end. Fixed below.
      regions.push(html);
      block.replaceWith(marker);
    }
  }
  // Number regions in page order.
  const markers = Array.from(doc.querySelectorAll(`mw-region[s="${section}"]`));
  const ordered = markers.map((m) => regions[Number(m.getAttribute("i"))]!);
  markers.forEach((m, i) => m.setAttribute("i", String(i)));
  return { cap, regions: ordered, values };
}

export function buildPack(libraryDir = "library", capturesDir = "reference/captures"): Pack {
  const base = loadBase(libraryDir);
  const parts = listPartIds(libraryDir).map((id) => loadPart(libraryDir, id));
  const sectionOf = new Map<string, LayoutSection>();
  for (const p of parts) for (const t of p.manifest.templates) sectionOf.set(t, p.manifest.section);

  const scope = JSON.parse(fs.readFileSync(path.join(libraryDir, "scope.json"), "utf8")) as Scope;
  const all = Object.fromEntries(Object.keys(scope).map((id) => [id, loadBlock(libraryDir, id)]));
  const pack: Pack = {
    base: { themeInit: base.themeInit, baseJs: base.baseJs, nativeJs: base.nativeJs, textSizeJs: base.textSizeJs, css: base.css },
    pages: {} as Pack["pages"],
    parts: {},
    blocks: {},
  };
  for (const [id, b] of Object.entries(all)) {
    const s = scope[id]!;
    const plain = !s.macros.length && !s.fields.length && s.copyable && !/<%|\{\{(field|fieldlink|#if field|label):/.test(b.html);
    pack.blocks[id] = { css: b.css, ...(b.manifest.fields ? { fields: b.manifest.fields } : {}), ...(plain ? { html: b.html } : {}) };
  }
  for (const p of parts) pack.parts[p.manifest.id] = {
      manifest: p.manifest,
      css: p.css,
      blocks: Object.fromEntries(
        Object.entries(p.blocks).map(([id, b]) => {
          const facts = blockFacts(b.html);
          if (!b.manifest.templates.includes("wrapper")) return [id, { css: b.css, fields: b.manifest.fields, ...(facts.length ? { facts } : {}) }];
          if (/<%/.test(b.html)) throw new Error(`Wrapper block ${id} holds a Jcink tag, which the preview must not carry`);
          // A block with macros is filled per page below, so its raw HTML never ships.
          if (new RegExp(MACRO.source).test(b.html)) return [id, { css: b.css, fields: b.manifest.fields }];
          return [id, { css: b.css, fields: b.manifest.fields, html: b.html }];
        }),
      ),
      pages: {},
    };

  for (const [page, info] of Object.entries(PREVIEW_PAGES) as [PreviewPage, (typeof PREVIEW_PAGES)[PreviewPage]][]) {
    const html = fs.readFileSync(path.join(capturesDir, info.capture), "utf8");
    // The page's board, with every section's blocks swapped for region markers.
    const boardCap = readCapture(html);
    // The sample pages are a guest's, who has no picture. Mark where the viewer's own picture
    // prints, so the member view can show a sample one there (asMember in client.ts).
    if (!boardCap.wrapperValues.get("avatar")) boardCap.wrapperValues.set("avatar", "<!--mw:me-->");
    for (const section of LAYOUT_SECTIONS) {
      for (const p of parts.filter((x) => x.manifest.section === section)) {
        const { regions, values } = pagePieces(html, p, sectionOf, all, scope);
        if (regions.length || Object.keys(values).length) pack.parts[p.manifest.id]!.pages[page] = { regions, values };
      }
    }
    const doc = boardCap.doc;
    // Each block must sit inside blocks of its own section only, or one section's region
    // would carry another section's sample markup.
    for (const block of Array.from(doc.querySelectorAll("mw-tpl"))) {
      const outer = block.parentElement?.closest("mw-tpl");
      if (outer && sectionOf.get(outer.getAttribute("n")!) !== sectionOf.get(block.getAttribute("n")!)) {
        throw new Error(`${page}: ${block.getAttribute("n")} sits inside ${outer.getAttribute("n")}, a template from another section`);
      }
    }
    for (const block of Array.from(doc.querySelectorAll("mw-tpl")).filter((b) => !b.parentElement?.closest("mw-tpl"))) {
      const marker = doc.createElement("mw-region");
      marker.setAttribute("s", sectionOf.get(block.getAttribute("n")!)!);
      block.replaceWith(marker);
    }
    const counts = new Map<string, number>();
    for (const m of Array.from(doc.querySelectorAll("mw-region"))) {
      const s = m.getAttribute("s")!;
      m.setAttribute("i", String(counts.get(s) ?? 0));
      counts.set(s, (counts.get(s) ?? 0) + 1);
    }
    const cores = Object.fromEntries([...boardCap.cores()].map(([k, v]) => [coreKey(k), v]));
    const board = cores[coreKey("BOARD")]!;
    delete cores[coreKey("BOARD")];
    pack.pages[page] = {
      label: info.label,
      shell: coresToRaw(fillMacros(base.wrapper, boardCap.wrapperValues)),
      cores,
      board,
    };
    // Every wrapper block with macros, filled with this page's viewer values.
    for (const [id, b] of Object.entries(all)) {
      const s = scope[id]!;
      if (!(s.fits as string[]).includes("wrapper") || !new RegExp(MACRO.source).test(b.html)) continue;
      if (/<%/.test(b.html)) throw new Error(`Wrapper block ${id} holds a Jcink tag, which the preview must not carry`);
      const filled = fillMacros(b.html, boardCap.wrapperValues);
      if (new RegExp(MACRO.source).test(filled)) throw new Error(`Wrapper block ${id} keeps a Jcink macro after filling`);
      (pack.pages[page].blocks ??= {})[id] = filled;
    }
    // Header and navigation parts: their wrapper and breadcrumb blocks, with this page's
    // viewer values. Jcink's core tags inside them become placeholders too.
    for (const p of parts) {
      if (!p.wrapper && !p.crumbs) continue;
      const entry = (pack.parts[p.manifest.id]!.pages[page] ??= { regions: [], values: {} });
      if (p.wrapper) entry.wrapper = coresToRaw(fillMacros(p.wrapper, boardCap.wrapperValues));
      if (p.crumbs) entry.crumbs = coresToRaw(fillMacros(p.crumbs, boardCap.wrapperValues));
    }
  }
  return pack;
}
