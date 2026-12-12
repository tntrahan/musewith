// The library as the editor needs it (editor rebuild, section 3): each part's section and its
// slots, plus the migrations that upgrade saved skins. Built from the preview pack in the
// browser, or from library/ in Node (src/editor/library-index-node.ts). No zod, no Node imports.
import type { LayoutSection } from "../spec/sections";
import type { GridInfo } from "../render/grid";
import type { ElementFacts, LibraryIndex, Migration, SlotDef } from "../spec/arrangement";
import { layoutKey, type Layouts, type SlotLayout } from "../spec/layouts";
import type { Scope } from "../spec/scope";

export interface ManifestLike {
  id: string;
  section: LayoutSection;
  modifiers?: Record<string, unknown>;
  slots?: Record<string, { label: string; template: string; blocks: Record<string, string | undefined>; default: readonly string[]; grid?: GridInfo; axis?: "row" | "column"; who?: "member" | "guest"; list?: true; page?: true }>;
  openers?: Record<string, { class: string; after?: true }>;
  card?: { template: string; openers: Record<string, { class: string }>; growBars?: string[]; restSlots?: string[] };
}

type SlotLike = NonNullable<ManifestLike["slots"]>[string];

// One part.json slot as the editor sees it.
// layout: the slot's starting grid from library/layouts.json (F3).
export function slotDefOf(s: SlotLike, layout?: SlotLayout): SlotDef {
  const blocks = Object.fromEntries(Object.entries(s.blocks).filter((e): e is [string, string] => typeof e[1] === "string"));
  return { label: s.label, template: s.template, kinds: Object.keys(blocks), blocks, default: [...s.default], axis: s.axis ?? "column", ...(s.grid ? { grid: s.grid } : {}), ...(layout ? { layout } : {}), ...(s.who ? { who: s.who } : {}), ...(s.list ? { list: true as const } : {}), ...(s.page ? { page: true as const } : {}) };
}

export function buildLibraryIndex(manifests: ManifestLike[], migrations: Migration[], layouts: Layouts = {}, scope?: Scope, elements?: Record<string, ElementFacts>): LibraryIndex {
  const parts: LibraryIndex["parts"] = {};
  for (const m of manifests) {
    const slots: Record<string, SlotDef> = {};
    for (const [name, s] of Object.entries(m.slots ?? {})) slots[name] = slotDefOf(s, layouts[layoutKey(m.id, name)]);
    // A card's own elements (L2) are pieces the part draws, as menus are (L1a-3).
    const openers = [...Object.entries(m.openers ?? {}).filter(([, o]) => !o.after).map(([n]) => n), ...Object.keys(m.card?.openers ?? {})];
    parts[m.id] = { section: m.section, slots, ...(m.modifiers && Object.keys(m.modifiers).length ? { options: Object.keys(m.modifiers) } : {}), ...(openers.length ? { openers } : {}), ...(m.card ? { card: m.card.template } : {}), ...(m.card?.growBars?.length ? { growBars: [...m.card.growBars] } : {}), ...(m.card?.restSlots?.length ? { restSlots: [...m.card.restSlots] } : {}) };
  }
  const version = migrations.reduce((v, m) => Math.max(v, m.version), 2);
  return { version, parts, migrations: [...migrations].sort((a, b) => a.version - b.version), ...(scope ? { scope } : {}), ...(elements ? { elements } : {}) };
}
