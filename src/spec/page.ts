// Page regions and containers (free placement plan 5.6, F6). The page keeps Jcink's fixed
// order: region top, the ad, region under, then left, the board and right side by side, the
// copyright under the board, then region bottom. Containers (the header, the navigation, the
// breadcrumb) sit in regions, in order, first on top. Regions are lined: no free placement at
// page level, so nothing can slide over the ad.
//
// A skin with no `layout.page` uses the plan its parts imply (`defaultPage`), and prints exactly
// as before. Where things sit today: docs/page-regions.md. No zod, so the browser can use it.

export const REGIONS = ["top", "under", "left", "right", "bottom"] as const;
export type Region = (typeof REGIONS)[number];
export const CONTAINERS = ["header", "navigation", "crumbs"] as const;
export type FixedId = (typeof CONTAINERS)[number];
// A box the buyer added (S32): an empty container that takes any wrapper piece. It is a slot of
// the header pick, `slot:<header part>/box-c<n>`, printed with the header's wrapper and lifted
// into its region, so its pieces share the wrapper template's macros.
export type BoxId = `box:c${number}`;
export type ContainerId = FixedId | BoxId;
export const BOX_ID = /^box:c([1-9]\d?)$/;
export const BOX_MAX = 8;
export const isBox = (c: string): c is BoxId => BOX_ID.test(c);
export const isContainer = (c: string): c is ContainerId => (CONTAINERS as readonly string[]).includes(c) || isBox(c);
export const boxSlot = (c: BoxId): string => `box-${c.slice(4)}`;
export const classOf = (c: ContainerId): string => `mw-c-${c.replace(":", "-")}`;

export const WIDTH_MIN = 200;
export const WIDTH_MAX = 2000;
export const SIDE_MIN = 140;
export const SIDE_MAX = 480;
export const MIN_HEIGHT_MAX = 800;

export interface ContainerSize {
  width?: "full" | { px: number }; // px WIDTH_MIN to WIDTH_MAX
  align?: "start" | "center" | "end";
  minHeight?: number; // px 0 to MIN_HEIGHT_MAX
}

export interface PagePlan {
  regions: Record<Region, ContainerId[]>; // order in each region, first on top
  sideWidth?: { left?: number; right?: number }; // px, SIDE_MIN to SIDE_MAX
  sizes?: Partial<Record<ContainerId, ContainerSize>>;
}

// A top bar or a side column (Sidebar, Icon rail): a navigation part with a `side` option.
export type NavKind = "bar" | "side";
export const navKindOf = (modifiers: Record<string, unknown> | undefined): NavKind => (modifiers && "side" in modifiers ? "side" : "bar");

export const REGION_NAMES: Record<Region, string> = { top: "the top", under: "under the ad", left: "the left side", right: "the right side", bottom: "the bottom" };
export const CONTAINER_NAMES: Record<FixedId, string> = { header: "The header", navigation: "The menu", crumbs: "The breadcrumb" };
export const nameOf = (c: ContainerId): string => (isBox(c) ? "Your box" : CONTAINER_NAMES[c]);

// Every buyer box in the plan, in page order.
export const boxesOf = (plan: PagePlan | undefined): BoxId[] => (plan ? REGIONS.flatMap((r) => plan.regions[r].filter(isBox)) : []);
// The next free box id.
export function nextBox(plan: PagePlan): BoxId | null {
  const used = new Set(boxesOf(plan));
  if (used.size >= BOX_MAX) return null;
  for (let n = 1; ; n++) if (!used.has(`box:c${n}`)) return `box:c${n}`;
}

// Where each container may go. The ad, the board and the copyright never move.
export function allowedRegions(c: ContainerId, nav: NavKind): Region[] {
  if (isBox(c)) return [...REGIONS];
  if (c === "header") return ["top", "under", "left", "right"];
  if (c === "crumbs") return ["top", "under"];
  return nav === "side" ? ["left", "right"] : ["top", "under", "bottom"];
}

// The plan today's options imply: a top bar above or below the header, a side column left
// or right (docs/page-regions.md, "The default page plan").
export function defaultPage(nav: NavKind, picked: { place?: unknown; side?: unknown }): PagePlan {
  const regions: PagePlan["regions"] = { top: [], under: ["crumbs"], left: [], right: [], bottom: [] };
  if (nav === "side") {
    regions.top = ["header"];
    regions[picked.side === "right" ? "right" : "left"] = ["navigation"];
  } else regions.top = picked.place === "below" ? ["header", "navigation"] : ["navigation", "header"];
  return { regions };
}

export const regionOf = (plan: PagePlan, c: ContainerId): Region | null => REGIONS.find((r) => plan.regions[r].includes(c)) ?? null;

// Every rule a page plan keeps. Empty when it holds.
export function checkPage(plan: PagePlan, nav: NavKind): string[] {
  const out: string[] = [];
  for (const c of CONTAINERS) {
    const where = REGIONS.filter((r) => plan.regions[r].includes(c));
    if (where.length !== 1) out.push(`${CONTAINER_NAMES[c]} must sit in exactly one region`);
    else if (!allowedRegions(c, nav).includes(where[0]!)) out.push(`${CONTAINER_NAMES[c]} can't go in ${REGION_NAMES[where[0]!]}`);
  }
  const all = REGIONS.flatMap((r) => plan.regions[r]);
  for (const c of all) if (!isContainer(c)) out.push(`There is no container "${c}"`);
  const boxes = all.filter(isBox);
  if (new Set(boxes).size !== boxes.length) out.push("A box shows twice");
  if (boxes.length > BOX_MAX) out.push(`At most ${BOX_MAX} boxes`);
  for (const r of REGIONS) if (new Set(plan.regions[r]).size !== plan.regions[r].length) out.push(`A container shows twice in ${REGION_NAMES[r]}`);
  for (const [c, s] of Object.entries(plan.sizes ?? {})) {
    if (!all.includes(c as ContainerId)) out.push(`Sizes for "${c}", which is not on the page`);
    if (typeof s?.width === "object" && (s.width.px < WIDTH_MIN || s.width.px > WIDTH_MAX)) out.push(`${nameOf(c as ContainerId)}: width runs ${WIDTH_MIN} to ${WIDTH_MAX} px`);
    if (s?.minHeight !== undefined && (s.minHeight < 0 || s.minHeight > MIN_HEIGHT_MAX)) out.push(`${nameOf(c as ContainerId)}: height runs 0 to ${MIN_HEIGHT_MAX} px`);
  }
  for (const side of ["left", "right"] as const) {
    const w = plan.sideWidth?.[side];
    if (w !== undefined && (w < SIDE_MIN || w > SIDE_MAX)) out.push(`The ${side} side runs ${SIDE_MIN} to ${SIDE_MAX} px wide`);
  }
  return out;
}

// The CSS for container sizes and side widths. Empty with none set. Phones keep 100% at most.
export function pageCss(plan: PagePlan): string {
  const out: string[] = [];
  // A container moved into a side column fits the column.
  if (plan.regions.left.length || plan.regions.right.length) out.push(`.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }`);
  // A buyer box lays its pieces in a wrapping row.
  if (boxesOf(plan).length) out.push(`.mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }`);
  for (const [c, s] of Object.entries(plan.sizes ?? {}) as [ContainerId, ContainerSize][]) {
    const rules: string[] = [];
    if (s.width === "full") rules.push("width: 100%", "max-width: none");
    else if (s.width) rules.push(`width: 100%`, `max-width: min(100%, ${s.width.px}px)`, "box-sizing: border-box");
    if (s.align) rules.push(`margin-left: ${s.align === "start" ? "0" : "auto"}`, `margin-right: ${s.align === "end" ? "0" : "auto"}`);
    if (s.minHeight) rules.push(`min-height: ${s.minHeight}px`);
    if (rules.length) out.push(`.${classOf(c)} { ${rules.map((r) => `${r} !important`).join("; ")}; }`);
  }
  for (const side of ["left", "right"] as const) {
    const w = plan.sideWidth?.[side];
    if (w) out.push(`@media (min-width: 601px) { .mwz-${side} { width: ${w}px; } .mw-navigation-side-${side} { --sidebar-width: ${w}px; --rail-width: ${w}px; } }`);
  }
  return out.join("\n");
}

// The class that marks a container's root, so its size rules find it.
export function markContainer(html: string, c: ContainerId): string {
  return html.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/, (m, tag: string, attrs = "") => {
    if (/\sclass=(["'])/.test(attrs)) return `<${tag}${attrs.replace(/\sclass=(["'])/, (_q: string, q: string) => ` class=${q}${classOf(c)} `)}>`;
    return `<${tag} class="${classOf(c)}"${attrs}>`;
  });
}

// The header wrapper's tail that prints each buyer box. pageSlots lifts each one out by its
// marks and puts it in its region.
export function boxSource(plan: PagePlan | undefined): string {
  return boxesOf(plan)
    .map((b) => `\n<!--mw-box:${b}--><div class="mw-ubox">{{slot:${boxSlot(b)}}}</div><!--/mw-box-->`)
    .join("");
}
export const BOX_MARKS = /<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g;

// A buyer box as a slot: any piece that fits the wrapper, no blocks of its own, a row.
export const BOX_SLOT = { label: "Your box", template: "wrapper", blocks: {}, default: [], axis: "row" } as const;
