// The preview frame's runtime (editor rebuild, plan section 3). Bundled by
// scripts/build-preview.ts into one script the page bakes into every preview, after
// window.__MW (FrameBoot): this render's gen, the mode, every slot's data and the scroll place.
// It sends messages up (FromFrame, always with this gen) and reads the page's (ToFrame), dropping
// any with another gen. It never saves a measurement and never moves a real page node.

import type { FrameBoot, FromFrame } from "../protocol";
import type { PieceRef } from "../edits";
import { readToFrame } from "../protocol";
import { CUSTOM_ID } from "../../spec/arrangement";
import { DragMachine, trackAt, type Grab } from "./drag";
import { findColor } from "./find";
import { startLinks } from "./links";
import { Overlay } from "./overlay";
import { nameIt, pieceRefOf, startPick } from "./pick";
import { startProtect } from "./protect";
import { buildScene, gridScene, rectOf } from "./scene";
import { restoreAnchor, watchScroll } from "./scroll";

type Out = FromFrame extends infer M ? (M extends { gen: number } ? Omit<M, "gen"> : never) : never;

// The pointer id used for drags the page forwards (chips from Add pieces).
const PAGE_POINTER = -2;
const READY_WAIT = 1500;

export function start(win: Window & { __MW?: FrameBoot }): void {
  const boot = win.__MW;
  if (!boot) return;
  const doc = win.document;
  const send = (m: Out) => win.parent.postMessage({ ...m, gen: boot.gen }, "*");

  const overlay = new Overlay(doc);
  const machine = new DragMachine({
    scene: () => buildScene(doc, boot),
    send: (m) => send(m),
    draw: (fb) => {
      overlay.draw(fb);
      if (fb) doc.documentElement.setAttribute("data-mw-dragging", "");
      else doc.documentElement.removeAttribute("data-mw-dragging");
    },
  });
  const busy = () => machine.state === "dragging";
  // The drag's Escape runs first (window capture), so Escape mid-drag only cancels it.
  machine.listen(win);
  startProtect(doc, (k) => send({ t: "key", ...k }));
  startLinks(doc, (page) => send({ t: "go", page }), (text, y) => overlay.note(text, y));
  const picker = startPick(doc, boot, overlay, (chain, piece) => send({ t: "pick", chain, ...(piece ? { piece } : {}) }), busy);

  // ---------- Grips (edit mode only) ----------
  let hovered: Element | null = null;
  let outer: Element | null = null;
  const gridOf = (el: Element) => (el.parentElement?.hasAttribute("data-mw-grid") ? el.parentElement : null);

  // What a press on a piece's grip drags.
  const moveGrab = (el: Element, x: number, y: number): Grab | null => {
    const piece = pieceRefOf(el);
    const meta = piece && boot.slots[`${piece.section}/${piece.slot}`];
    if (!piece || !meta) return null;
    const kind = el.getAttribute("data-mw-kind") ?? piece.id;
    const rect = rectOf(el);
    const info: Grab & { kind: "move" } = { kind: "move", piece, info: { piece, component: meta.component, kind, own: !CUSTOM_ID.test(piece.id), ...(rect ? { self: [rect] } : {}) } };
    const cell = meta.cells?.find((c) => c.id === piece.id)?.cell;
    const box = gridOf(el);
    const scene = cell && box && gridScene(box as HTMLElement, `${piece.section}/${piece.slot}`, meta, boot);
    if (cell && scene) {
      info.info.size = { w: cell.w, h: cell.h };
      info.info.grab = [Math.max(0, Math.min(cell.w - 1, trackAt(scene.xs!, x) - cell.c)), Math.max(0, Math.min(cell.h - 1, trackAt(scene.ys!, y) - cell.r))];
    }
    return info;
  };
  const resizeGrab = (el: Element): Grab | null => {
    const piece = pieceRefOf(el);
    const meta = piece && boot.slots[`${piece.section}/${piece.slot}`];
    const cell = meta?.cells?.find((c) => c.id === piece!.id)?.cell;
    const box = gridOf(el);
    const scene = piece && meta && cell && box && gridScene(box as HTMLElement, `${piece.section}/${piece.slot}`, meta, boot);
    return scene ? { kind: "resize", piece: piece!, cell: cell!, xs: scene.xs!, ys: scene.ys!.slice(0, -1) } : null;
  };

  const showTools = () => {
    const r = hovered && rectOf(hovered);
    const o = outer && rectOf(outer);
    overlay.showTools(r ?? null, { grid: !!hovered && !!gridOf(hovered), ...(outer && o ? { tab: { rect: o, name: nameIt(outer, boot.names) } } : {}) });
  };

  if (boot.mode === "edit") {
    doc.addEventListener(
      "pointermove",
      (e) => {
        if (machine.state !== "idle" || e.target === overlay.host) return;
        const el = (e.target as Element | null)?.closest?.("[data-mw-piece]") ?? null;
        // A grid piece covered by the pieces inside it (the hero's name panel) gets a tab.
        const up = el?.parentElement?.closest("[data-mw-piece]") ?? null;
        const next = up && gridOf(up) ? up : null;
        if (el !== hovered || next !== outer) {
          hovered = el;
          outer = next;
          showTools();
        }
      },
      true,
    );
    win.addEventListener("scroll", () => machine.state === "idle" && showTools(), true);
    const { grip, tab, trash, resize } = overlay.tools;
    const press = (b: HTMLElement, make: (x: number, y: number) => Grab | null) =>
      b.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const g = make(e.clientX, e.clientY);
        if (!g || !machine.press(e.pointerId, e.clientX, e.clientY, g)) return;
        e.preventDefault();
        // preventDefault keeps focus where it was, often the builder page. Take it, so Escape
        // reaches this frame and cancels the drag (S10).
        win.focus();
        try {
          b.setPointerCapture(e.pointerId);
        } catch {
          /* a synthetic pointer has nothing to capture */
        }
      });
    press(grip, (x, y) => (hovered ? moveGrab(hovered, x, y) : null));
    press(tab, (x, y) => (outer ? moveGrab(outer, x, y) : null));
    press(resize, () => (hovered ? resizeGrab(hovered) : null));
    for (const b of [grip, tab, resize]) b.addEventListener("lostpointercapture", (e) => machine.lost(e.pointerId));
    trash.addEventListener("click", () => {
      const piece = pieceRefOf(hovered);
      if (piece) send({ t: "remove", piece });
    });
  }

  doc.addEventListener("pointermove", (e) => picker.hover(e.target, e.clientX, e.clientY), true);

  // ---------- Messages from the page ----------
  let armed: { kind: string; own: boolean; piece?: PieceRef } | null = null;
  // A chip from the drawer: a new piece, or a waiting one that moves like any piece.
  const chipGrab = (a: { kind: string; own: boolean; piece?: PieceRef }): Grab | null => {
    if (!a.piece) return { kind: "add", info: { kind: a.kind, own: a.own } };
    const meta = boot.slots[`${a.piece.section}/${a.piece.slot}`];
    return meta ? { kind: "move", piece: a.piece, info: { piece: a.piece, component: meta.component, kind: a.kind, own: a.own } } : null;
  };
  win.addEventListener("message", (e) => {
    if (e.source !== win.parent) return;
    const m = readToFrame(e.data, boot.gen);
    if (!m) return;
    if (m.t === "select") picker.select(m.address);
    else if (m.t === "find") send({ t: "found", count: findColor(doc, m.hex, m.kind) });
    else if (m.t === "armAdd") armed = boot.mode === "edit" ? { kind: m.kind, own: m.own, ...(m.piece ? { piece: m.piece } : {}) } : null;
    else if (m.t === "pointer") {
      if (m.phase === "cancel") {
        armed = null;
        machine.cancel();
      } else if (machine.state === "idle" && armed && m.phase === "move") {
        const g = chipGrab(armed);
        if (g) machine.press(PAGE_POINTER, m.x, m.y, g, true);
      }
      else if (m.phase === "move") machine.move(PAGE_POINTER, m.x, m.y);
      else {
        armed = null;
        machine.release(PAGE_POINTER, m.x, m.y);
      }
    }
  });

  // ---------- Ready ----------
  watchScroll(doc, (anchor) => send({ t: "scroll", anchor }));
  const loaded = new Promise<void>((ok) => (doc.readyState === "complete" ? ok() : win.addEventListener("load", () => ok())));
  void loaded
    .then(() => Promise.race([doc.fonts?.ready ?? Promise.resolve(), new Promise((ok) => setTimeout(ok, READY_WAIT))]))
    .then(() => {
      restoreAnchor(doc, boot.scroll);
      send({ t: "ready" });
    });
}

start(window as Window & { __MW?: FrameBoot });
