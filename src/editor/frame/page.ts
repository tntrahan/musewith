// Page containers in the preview frame (F6): the header, the menu and the breadcrumb. A drag
// moves one between the five page regions, a side or bottom handle sizes it. Regions come from
// fixed points on the page: the board (#innerwrapper) and two empty marks around the ad that
// the editor preview prints (src/preview/compose.ts). The ad, the board and the copyright
// never move. Measurements stay in the frame: only the edit leaves it.
// Runs in the browser: no zod, no Node imports.

import type { Rect } from "../drop";
import type { PageEdit } from "../page-edits";
import { allowedRegions, CONTAINER_NAMES, CONTAINERS, REGION_NAMES, WIDTH_MAX, WIDTH_MIN, MIN_HEIGHT_MAX, type ContainerId, type ContainerSize, type NavKind, type PagePlan, type Region } from "../../spec/page";
import type { Feedback, Grab } from "./drag";
import { boxOf } from "./tree";

export const SNAP = 10;

export function containerOf(el: Element | null): ContainerId | null {
  const c = el?.getAttribute("data-mw-container");
  return c && (CONTAINERS as readonly string[]).includes(c) ? (c as ContainerId) : null;
}

export interface Marks {
  board: Rect;
  ad: number; // the ad's top
  adEnd: number; // the ad's bottom
  view: { w: number; h: number };
}

function marks(doc: Document): Marks | null {
  const board = doc.getElementById("innerwrapper");
  const b = board && boxOf(board);
  if (!b) return null;
  const top = (k: string) => doc.querySelector(`mw-mark[data-k="${k}"]`)?.getBoundingClientRect().top;
  const ad = top("ad") ?? b.top;
  const adEnd = top("adend") ?? ad;
  const win = doc.defaultView!;
  return { board: b, ad, adEnd, view: { w: win.innerWidth, h: win.innerHeight } };
}

// The region under a point. Over the board itself: none.
export function regionAt(m: Marks, x: number, y: number): Region | null {
  const b = m.board;
  if (x < b.left) return "left";
  if (x > b.right) return "right";
  if (y > b.bottom) return "bottom";
  if (y < m.ad) return "top";
  if (y < b.top) return "under";
  return null;
}

// The area a region covers on screen, for an empty region's bar and a refusal.
function areaOf(m: Marks, r: Region): Rect {
  const b = m.board;
  switch (r) {
    case "top":
      return { left: b.left, right: b.right, top: Math.max(0, m.ad - 40), bottom: m.ad };
    case "under":
      return { left: b.left, right: b.right, top: m.adEnd, bottom: Math.max(m.adEnd + 4, b.top) };
    case "bottom":
      return { left: b.left, right: b.right, top: b.bottom, bottom: b.bottom + 40 };
    case "left":
      return { left: Math.max(0, b.left - 160), right: b.left, top: b.top, bottom: b.bottom };
    case "right":
      return { left: b.right, right: Math.min(m.view.w, b.right + 160), top: b.top, bottom: b.bottom };
  }
}

const elOf = (doc: Document, c: ContainerId) => doc.querySelector(`[data-mw-container="${c}"]`);

// Moving container `c`: what each pointer point shows, and the edit it makes.
export function containerGrab(doc: Document, c: ContainerId, plan: PagePlan, nav: NavKind): Grab | null {
  if (!marks(doc)) return null;
  const now = (Object.keys(plan.regions) as Region[]).find((r) => plan.regions[r].includes(c));
  return {
    kind: "page",
    track: (x, y) => {
      const m = marks(doc);
      const region = m && regionAt(m, x, y);
      if (!m || !region) return { fb: { target: null, spots: [] }, edit: null };
      const area = areaOf(m, region);
      if (!allowedRegions(c, nav).includes(region)) return { fb: { target: null, spots: [], refused: { ...area, reason: `${CONTAINER_NAMES[c]} can't go in ${REGION_NAMES[region]}` } }, edit: null };
      const others = plan.regions[region].filter((o) => o !== c).map((o) => ({ o, b: elOf(doc, o) && boxOf(elOf(doc, o)!) }));
      const placed = others.filter((x): x is { o: ContainerId; b: Rect } => !!x.b);
      const index = placed.filter((p) => (p.b.top + p.b.bottom) / 2 < y).length;
      const at = placed[index]?.b;
      const last = placed[placed.length - 1]?.b;
      const line = at ? at.top : last ? last.bottom : (area.top + area.bottom) / 2;
      const span = at ?? last ?? area;
      const bar = { left: span.left, right: span.right, top: line - 2, bottom: line + 2 };
      // Dropped back where it sits: no edit.
      const unchanged = now === region && placed.length === others.length && index === plan.regions[region].indexOf(c);
      return { fb: { target: null, spots: [], bar }, edit: unchanged ? null : { t: "region", container: c, region, index } };
    },
  };
}

// The size a side or bottom handle sets: width snaps to 10 px, from the container's left edge.
export function sizeAt(edge: "e" | "w" | "s", start: Rect, x: number, y: number, was: ContainerSize | undefined): ContainerSize {
  const snap = (v: number) => Math.round(v / SNAP) * SNAP;
  const out: ContainerSize = { ...(was ?? {}) };
  if (edge === "s") {
    out.minHeight = Math.max(0, Math.min(MIN_HEIGHT_MAX, snap(y - start.top)));
    if (!out.minHeight) delete out.minHeight;
    return out;
  }
  const w = edge === "e" ? x - start.left : start.right - x;
  out.width = { px: Math.max(WIDTH_MIN, Math.min(WIDTH_MAX, snap(w))) };
  return out;
}

export function sizeGrab(doc: Document, c: ContainerId, edge: "e" | "w" | "s", plan: PagePlan): Grab | null {
  const el = elOf(doc, c);
  const start = el && boxOf(el);
  if (!start) return null;
  const was = plan.sizes?.[c];
  return {
    kind: "page",
    track: (x, y) => {
      const size = sizeAt(edge, start, x, y, was);
      const box: Rect =
        edge === "s"
          ? { ...start, bottom: start.top + Math.max(size.minHeight ?? 0, 4) }
          : edge === "e"
            ? { ...start, right: start.left + (size.width as { px: number }).px }
            : { ...start, left: start.right - (size.width as { px: number }).px };
      const label = edge === "s" ? `${size.minHeight ?? 0} px tall` : `${(size.width as { px: number }).px} px wide`;
      const fb: Feedback = { target: null, spots: [], box, label };
      return { fb, edit: { t: "size", container: c, size } };
    },
  };
}

// A toolbar button: full width, or an alignment. A second press of the same one clears it.
export function sizeButton(plan: PagePlan, c: ContainerId, b: "full" | "start" | "center" | "end"): PageEdit {
  const out: ContainerSize = { ...(plan.sizes?.[c] ?? {}) };
  if (b === "full") {
    if (out.width === "full") delete out.width;
    else out.width = "full";
  } else if (out.align === b) delete out.align;
  else out.align = b;
  return { t: "size", container: c, size: Object.keys(out).length ? out : null };
}
