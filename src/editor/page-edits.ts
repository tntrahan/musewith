// Page edits (F6): move a container between regions, size it, size a side. Called from
// applyEdit (src/editor/edits.ts), so these are the only ways a page plan changes. The first
// edit starts from the plan the parts imply. A plan back at that default with no sizes goes,
// so the skin prints exactly as before.

import { pageNavKind, shownPieces, slotKey, type LibraryIndex, type LayoutSpec } from "../spec/arrangement";
import { allowedRegions, checkPage, nameOf, defaultPage, REGION_NAMES, REGIONS, type ContainerId, boxSlot, nextBox, type BoxId, type ContainerSize, type NavKind, type PagePlan, type Region } from "../spec/page";

export type PageEdit =
  | { t: "region"; container: ContainerId; region: Region; index: number }
  | { t: "size"; container: ContainerId; size: ContainerSize | null }
  | { t: "sideWidth"; side: "left" | "right"; px: number | null }
  | { t: "addBox"; region: Region; index: number } // an empty buyer box (S32)
  | { t: "removeBox"; container: BoxId }; // only an empty one

class PageRefused extends Error {}

export const navKind = (spec: LayoutSpec, lib: LibraryIndex): NavKind => pageNavKind(spec, lib);

// The plan in force: the saved one, or the one the parts imply.
export function pageOf(spec: LayoutSpec, lib: LibraryIndex): PagePlan {
  if (spec.layout?.page) return spec.layout.page;
  const mods = spec.parts.navigation?.modifiers ?? {};
  return defaultPage(navKind(spec, lib), { place: mods.place, side: mods.side });
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function store(spec: LayoutSpec, lib: LibraryIndex, plan: PagePlan): void {
  if (plan.sizes && !Object.keys(plan.sizes).length) delete plan.sizes;
  if (plan.sideWidth && !Object.keys(plan.sideWidth).length) delete plan.sideWidth;
  const { page: _p, ...rest } = spec.layout ?? { boxes: {} };
  const bare = { ...spec, layout: rest as LayoutSpec["layout"] };
  const plain = !plan.sizes && !plan.sideWidth && same(plan.regions, pageOf(bare, lib).regions);
  if (plain) {
    if (spec.layout) {
      delete spec.layout.page;
      if (!Object.keys(spec.layout.boxes).length) delete spec.layout;
    }
    return;
  }
  spec.layout ??= { boxes: {} };
  spec.layout.page = plan;
}

// Applies one page edit to `spec` in place. Throws a refusal message.
export function runPage(spec: LayoutSpec, edit: PageEdit, lib: LibraryIndex, notes: string[]): void {
  const kind = navKind(spec, lib);
  const plan = structuredClone(pageOf(spec, lib));
  switch (edit.t) {
    case "region": {
      if (!allowedRegions(edit.container, kind).includes(edit.region)) throw new PageRefused(`${nameOf(edit.container)} can't go in ${REGION_NAMES[edit.region]}`);
      for (const r of REGIONS) plan.regions[r] = plan.regions[r].filter((c) => c !== edit.container);
      const list = plan.regions[edit.region];
      list.splice(Math.max(0, Math.min(edit.index, list.length)), 0, edit.container);
      // A side column keeps its own CSS: its side option follows the region.
      if (edit.container === "navigation" && kind === "side") {
        const pick = spec.parts.navigation!;
        pick.modifiers = { ...pick.modifiers, side: edit.region };
      }
      notes.push(`${nameOf(edit.container)} moved to ${REGION_NAMES[edit.region]}`);
      break;
    }
    case "size": {
      const sizes = { ...(plan.sizes ?? {}) };
      if (edit.size && Object.keys(edit.size).length) sizes[edit.container] = edit.size;
      else delete sizes[edit.container];
      plan.sizes = sizes;
      break;
    }
    case "addBox": {
      const id = nextBox(plan);
      if (!id) throw new PageRefused("A page holds 8 boxes at most");
      const list = plan.regions[edit.region];
      list.splice(Math.max(0, Math.min(edit.index, list.length)), 0, id);
      notes.push(`A new box in ${REGION_NAMES[edit.region]}`);
      break;
    }
    case "removeBox": {
      if (!REGIONS.some((r) => plan.regions[r].includes(edit.container))) throw new PageRefused("That box is not on the page");
      const head = spec.parts.header?.part;
      const key = head ? slotKey(head, boxSlot(edit.container)) : "";
      const held = spec.layout?.boxes[key];
      if (held && shownPieces(held).length) throw new PageRefused("Move its pieces out first");
      for (const r of REGIONS) plan.regions[r] = plan.regions[r].filter((c) => c !== edit.container);
      if (plan.sizes) delete plan.sizes[edit.container];
      if (held) delete spec.layout!.boxes[key];
      break;
    }
    case "sideWidth": {
      const w = { ...(plan.sideWidth ?? {}) };
      if (edit.px === null) delete w[edit.side];
      else w[edit.side] = Math.round(edit.px);
      plan.sideWidth = w;
      break;
    }
  }
  const errors = checkPage(plan, kind);
  if (errors.length) throw new PageRefused(errors[0]!);
  store(spec, lib, plan);
}

export const isPageRefusal = (e: unknown): e is Error => e instanceof PageRefused;
