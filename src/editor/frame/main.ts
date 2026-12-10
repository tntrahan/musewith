// The preview frame's runtime (editor rebuild plan section 3, free placement plan section 5.5).
// Bundled by scripts/build-preview.ts into one script the page bakes into every preview, after
// window.__MW (FrameBoot): this render's gen, the mode, every slot's data, the selection and
// the scroll place. It sends messages up (FromFrame, always with this gen) and reads the page's
// (ToFrame), dropping any with another gen. It never saves a measurement and never moves a
// real page node.
//
// Hover only outlines and names (pick.ts). A click selects (select.ts): the outline, the
// toolbar and the handles stay until another element is selected, Escape steps out, or a click
// lands on empty page. From F5, a library element moves and hides on its own (library/elements.json
// says which may and where to); one inside a buyer's piece still acts on the piece.

import { isBox, nameOf as containerName, type Region } from "../../spec/page";
import { startEdges } from "./edges";
import { containerGrab, containerOf, sizeButton, sizeGrab } from "./page";
import type { ChainItem, FrameBoot, FromFrame, SlotMeta } from "../protocol";
import type { PieceRef } from "../edits";
import { readToFrame } from "../protocol";
import { CUSTOM_ID } from "../../spec/arrangement";
import { cellRect, DragMachine, trackAt, type Edge, type Grab } from "./drag";
import { findColor } from "./find";
import { longestWord, wordsRoom } from "./canvas";
import { WORD_KINDS } from "../../spec/canvas";
import type { GridCell, LayoutSection } from "../../spec/sections";
import { startLift } from "./lift";
import { startLinks } from "./links";
import { EDGES, Overlay } from "./overlay";
import { chainOf, nameIt, startPick } from "./pick";
import { startProtect } from "./protect";
import { buildScene, gridScene, rectOf } from "./scene";
import { restoreAnchor, watchScroll } from "./scroll";
import { nextSelection, refKey, sameRef, type SelectEvent, type SelectRef } from "./select";
import { boxOf, domTree, findAll, isLocked, parentEl, pickCopy, pieceOfAttr, refOf, selectableOf } from "./tree";

type Out = FromFrame extends infer M ? (M extends { gen: number } ? Omit<M, "gen"> : never) : never;

// The pointer id used for drags the page forwards (chips from Add pieces).
const PAGE_POINTER = -2;
const READY_WAIT = 1500;
const CLICK_SLOP = 4;

export function start(win: Window & { __MW?: FrameBoot }): void {
  const given = win.__MW;
  if (!given) return;
  const boot: FrameBoot = given;
  const doc = win.document;
  const send = (m: Out) => win.parent.postMessage({ ...m, gen: boot.gen }, "*");
  const editing = boot.mode === "edit";

  const overlay = new Overlay(doc);
  let dragged = false;
  const lift = startLift(doc);
  const machine = new DragMachine({
    // Measured with the dragged piece back in its place.
    scene: () => lift.without(() => buildScene(doc, boot)),
    follow: (node, dx, dy) => lift.follow(node as HTMLElement, dx, dy),
    unfollow: (kept) => lift.end(kept),
    scope: () => boot.scope,
    send: (m) => send(m),
    draw: (fb) => {
      overlay.draw(fb);
      if (fb) {
        doc.documentElement.setAttribute("data-mw-dragging", "");
        dragged = true;
        if (pending) {
          setSelection(pending, false);
          pending = null;
        }
        overlay.showSelection(null);
      } else {
        doc.documentElement.removeAttribute("data-mw-dragging");
        drawSelection();
      }
    },
  });
  const busy = () => machine.state === "dragging";
  // The drag's Escape runs first (window capture), so Escape mid-drag only cancels it.
  machine.listen(win);
  startProtect(doc, (k) => send({ t: "key", ...k }));
  startLinks(doc, (page) => send({ t: "go", page }), (text, y) => overlay.note(text, y));
  const picker = startPick(doc, boot, overlay, busy);
  // A card's column edges drag (L2c).
  if (editing) startEdges(doc, () => !busy(), (m) => send(m as Out));

  // ---------- Selection ----------
  let selected: SelectRef | null = null;
  let selEl: Element | null = null; // the copy the buyer works in
  let pending: Element | null = null; // a press on an unselected piece: selected once it drags
  const tree = domTree(doc, () => selEl);
  const pieceRoot = (el: Element | null) => el?.closest("[data-mw-piece]") ?? null;
  const gridOf = (el: Element) => (el.parentElement?.hasAttribute("data-mw-grid") ? el.parentElement : null);
  const nameOf = (el: Element) => nameIt(el, boot.names);
  const factsOf = (address: string) => boot.elements?.[address.replace(/~\d{1,2}@/, "@")];
  // A library element that is not a piece root and may move on its own (F5c).
  const elementOf = (el: Element | null): string | null => {
    if (!el || el.hasAttribute("data-mw-piece")) return null;
    const a = el.getAttribute("data-mw-el");
    return a && factsOf(a)?.movable ? a : null;
  };
  // Inside a text box (words around it): it moves only with the box, so it has no move (S27).
  const stuck = (el: Element | null): boolean => {
    const a = el && !el.hasAttribute("data-mw-piece") ? el.getAttribute("data-mw-el") : null;
    return !!a && factsOf(a)?.movable === false;
  };
  const elDrag = (address: string, from: string | null) => {
    const f = factsOf(address)!;
    return { address, fits: f.fits, from: f.home ?? from, ...(f.inner ? { inner: f.inner } : {}), ...(f.stay ? { stay: f.stay } : {}) };
  };
  const elGrab = (el: Element): Grab | null => {
    const address = elementOf(el);
    if (!address) return null;
    const piece = pieceOfAttr(pieceRoot(el)?.getAttribute("data-mw-piece") ?? null);
    const from = piece ? (boot.slots[`${piece.section}/${piece.slot}`]?.template ?? null) : null;
    const rect = rectOf(el);
    return { kind: "move", piece: null, el: address, node: el, info: { kind: "el", own: true, el: elDrag(address, from), ...(rect ? { self: [rect] } : {}) } };
  };

  const tell = (open = false) => {
    if (!selected || !selEl) {
      send({ t: "select", ref: null, chain: [] });
      return;
    }
    const chain: ChainItem[] = chainOf(win, selEl);
    if (!chain.length) return;
    const piece = pieceOfAttr(pieceRoot(selEl)?.getAttribute("data-mw-piece") ?? null);
    send({ t: "select", ref: selected, chain, ...(piece ? { piece } : {}), ...(open ? { open: true as const } : {}) });
  };

  // Select `el` (or clear with null). tellPage: say so to the page, which opens its card.
  function setSelection(el: Element | null, tellPage = true): void {
    const ref = el ? refOf(el) : null;
    const changed = !sameRef(ref, selected) || el !== selEl;
    selected = ref;
    selEl = el;
    overlay.toggleMenu(false);
    drawSelection();
    if (tellPage && changed) tell();
  }

  function apply(e: SelectEvent): void {
    const next = nextSelection({ selected }, e, tree).selected;
    if (!next) return setSelection(null);
    const all = findAll(doc, next);
    // Stay in the copy the buyer works in: the one around or inside the old selection.
    const near = selEl ? all.find((x) => x.contains(selEl!) || selEl!.contains(x)) : undefined;
    setSelection(near ?? pickCopy(win, all));
  }

  function drawSelection(): void {
    if (busy()) return;
    const r = selEl && selEl.isConnected ? boxOf(selEl) : null;
    if (!selEl || !r) {
      overlay.showSelection(null);
      return;
    }
    const box = containerOf(selEl);
    if (box) {
      // A page container (F6): it moves between regions and sizes by its sides and bottom.
      const can = editing && !!boot.page;
      overlay.showSelection(r, { name: containerName(box).replace(/^The /, ""), chain: [], move: can, remove: can && isBox(box), addBox: can, handles: can, edges: ["e", "w", "s"], sizing: can, layers: false, copy: false, others: [], ref: refKey(selected) });
      return;
    }
    const root = pieceRoot(selEl);
    const isRoot = root === selEl;
    const elAddr = isRoot ? null : elementOf(selEl);
    const fixed = !isRoot && stuck(selEl);
    const others = findAll(doc, refOf(selEl)).filter((x) => x !== selEl).map(boxOf).filter((b): b is NonNullable<typeof b> => !!b);
    const chain: string[] = [];
    for (let p = parentEl(selEl); p && chain.length < 12; p = parentEl(p)) if (!isLocked(p) && boxOf(p)) chain.push(nameOf(p));
    const notes: string[] = [];
    if (fixed) notes.push("Moves with the words around it");
    else if (root && !isRoot && !elAddr) notes.push(`Moves the ${nameOf(root)}`);
    if (others.length) notes.push(`Changes every one (${others.length + 1})`);
    overlay.showSelection(r, {
      name: nameOf(selEl),
      chain,
      move: editing && !fixed && (elAddr ? !!elGrab(selEl) : !!root && !!moveGrab(root, r.left, r.top)),
      remove: editing && !fixed && (!!elAddr || !!root),
      handles: editing && isRoot && !!resizeGrab(root, "se"),
      layers: editing && !elAddr && !!root && (!!gridOf(root) || !!root.closest("[data-mw-canvas]")),
      ...(root && isRoot ? { stack: stackOf(root) } : {}),
      copy: editing && !elAddr && !!root,
      ...(notes.length ? { note: notes.join(" · ") } : {}),
      others,
      ref: refKey(selected),
    });
  }

  // What a piece overlaps in its box, in front and behind, as the page paints it: z-index first,
  // then page order. Panels stack only with panels (their own band).
  const stackOf = (el: Element): { up: boolean; down: boolean } => {
    const out = { up: false, down: false };
    // Its canvas or grid: pieces may sit in display:contents wrappers, so not only siblings.
    const box = el.closest("[data-mw-canvas]") ?? el.parentElement;
    if (!box) return out;
    const panel = (e: Element) => ["plate", "namepanel", "blocks"].includes(e.getAttribute("data-mw-kind") ?? "");
    const z = (e: Element) => parseInt(win.getComputedStyle(e).zIndex, 10) || 0;
    const me = el.getBoundingClientRect();
    const home = (e: Element) => (box.hasAttribute("data-mw-canvas") ? e.closest("[data-mw-canvas]") === box : e.parentElement === box);
    for (const o of box.querySelectorAll("[data-mw-piece]")) {
      if (o === el || !home(o) || o.contains(el) || el.contains(o) || panel(o) !== panel(el)) continue;
      const r = o.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0 || r.right <= me.left || r.left >= me.right || r.bottom <= me.top || r.top >= me.bottom) continue;
      const later = !!(el.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_FOLLOWING);
      if (z(o) > z(el) || (z(o) === z(el) && later)) out.up = true;
      else out.down = true;
    }
    return out;
  };

  // ---------- What a press drags ----------
  // The tracks a piece sits on: its grid, or the starting grid laid over its unlined flow.
  const sceneOf = (el: Element, piece: PieceRef, meta: SlotMeta) => {
    const key = `${piece.section}/${piece.slot}`;
    const box = gridOf(el);
    if (box) return gridScene(box as HTMLElement, key, meta, boot);
    return buildScene(doc, boot).find((s) => s.xs && `${s.slot.section}/${s.slot.slot}` === key && s.pieces.some((p) => p.id === piece.id)) ?? null;
  };
  const moveGrab = (el: Element, x: number, y: number): Grab | null => {
    const piece = pieceOfAttr(el.getAttribute("data-mw-piece"));
    const meta = piece && boot.slots[`${piece.section}/${piece.slot}`];
    if (!piece || !meta) return null;
    const kind = el.getAttribute("data-mw-kind") ?? piece.id;
    const rect = rectOf(el);
    const info: Grab & { kind: "move" } = { kind: "move", piece, node: el, info: { piece, component: meta.component, kind, own: !CUSTOM_ID.test(piece.id), ...(meta.pieceBlocks?.[piece.id] ? { block: meta.pieceBlocks[piece.id] } : {}), ...(rect ? { self: [rect] } : {}) } };
    // A library element already moved into a spot drags as a piece, by the element's rules (F5c).
    if (piece.id.startsWith("el:") && factsOf(piece.id.slice(3))) info.info.el = elDrag(piece.id.slice(3), meta.template);
    // The scene's cells: in fine rows (T2), measured from the page when the box is not fine yet.
    const scene = meta.cells?.some((c) => c.id === piece.id) ? sceneOf(el, piece, meta) : null;
    const cell = scene?.cells?.find((c) => c.id === piece.id)?.cell;
    if (cell && scene?.xs && scene.ys) {
      info.info.size = { w: cell.w, h: cell.h };
      info.info.cells = cellRect(scene.xs!, scene.ys!, cell);
      info.info.grab = [Math.max(0, Math.min(cell.w - 1, trackAt(scene.xs!, x) - cell.c)), Math.max(0, Math.min(cell.h - 1, trackAt(scene.ys!, y) - cell.r))];
    }
    return info;
  };
  const resizeGrab = (el: Element, edge: Edge): Grab | null => {
    const piece = pieceOfAttr(el.getAttribute("data-mw-piece"));
    const meta = piece && boot.slots[`${piece.section}/${piece.slot}`];
    const scene = piece && meta?.cells?.some((c) => c.id === piece.id) ? sceneOf(el, piece, meta) : null;
    const cell = scene?.cells?.find((c) => c.id === piece!.id)?.cell;
    if (!scene || !cell || !scene.xs || !scene.ys) return null;
    const grab: Grab & { kind: "resize" } = { kind: "resize", piece: piece!, cell, edge, xs: scene.xs, ys: scene.ys, ...(scene.fine ? { fine: scene.fine } : {}) };
    if (meta?.canvas) Object.assign(grab, canvasLimits(el, piece!.id, cell, scene.cells ?? [], scene.xs, !!meta.canvas.panels?.includes(piece!.id)));
    return grab;
  };

  // A canvas piece's resize limits (canvas plan): its longest word's width in columns, and for a
  // panel the cells of the pieces wholly inside it.
  const canvasLimits = (el: Element, id: string, cell: GridCell, cells: { id: string; cell: GridCell }[], xs: [number, number][], panel: boolean): { least?: number; hold?: GridCell } => {
    const out: { least?: number; hold?: GridCell } = {};
    const col = xs.length ? xs[0]![1] - xs[0]![0] : 0;
    const word = longestWord(el);
    if (col > 0 && word > 0) out.least = Math.max(1, Math.ceil(word / col));
    if (panel) {
      const inner = cells.filter((c) => c.id !== id && c.cell.c >= cell.c && c.cell.r >= cell.r && c.cell.c + c.cell.w <= cell.c + cell.w && c.cell.r + c.cell.h <= cell.r + cell.h).map((c) => c.cell);
      if (inner.length) {
        const c0 = Math.min(...inner.map((c) => c.c));
        const r0 = Math.min(...inner.map((c) => c.r));
        out.hold = { c: c0, r: r0, w: Math.max(...inner.map((c) => c.c + c.w)) - c0, h: Math.max(...inner.map((c) => c.r + c.h)) - r0 };
      }
    }
    return out;
  };

  // The selected page container drags to another region (F6).
  const boxGrab = (capture: Element | null, e: PointerEvent): boolean => {
    const box = containerOf(selEl);
    return !!box && !!boot.page && startDrag(e, containerGrab(doc, box, boot.page, boot.nav ?? "bar"), capture);
  };
  const startDrag = (e: PointerEvent, g: Grab | null, capture: Element | null): boolean => {
    if (!g || !machine.press(e.pointerId, e.clientX, e.clientY, g)) return false;
    e.preventDefault();
    // preventDefault keeps focus where it was, often the builder page. Take it, so Escape
    // reaches this frame and cancels the drag (S10).
    win.focus();
    try {
      capture?.setPointerCapture(e.pointerId);
    } catch {
      /* a synthetic pointer has nothing to capture */
    }
    return true;
  };

  const remove = () => {
    if (stuck(selEl)) return;
    const box = containerOf(selEl);
    if (box) {
      if (editing && isBox(box)) send({ t: "page", edit: { t: "removeBox", container: box } });
      return;
    }
    const el = elementOf(selEl);
    if (editing && el && pieceRoot(selEl) !== selEl) {
      send({ t: "hideEl", el });
      setSelection(null, false);
      return;
    }
    const piece = pieceOfAttr(pieceRoot(selEl)?.getAttribute("data-mw-piece") ?? null);
    if (!editing || !piece) return;
    send({ t: "remove", piece });
    setSelection(null, false);
  };

  if (editing) {
    const { move, trash, handles } = overlay.tools;
    move.addEventListener("pointerdown", (e) => {
      const root = pieceRoot(selEl);
      if (e.button !== 0) return;
      if (stuck(selEl)) return;
      if (boxGrab(move, e)) return;
      if (selEl && elementOf(selEl)) startDrag(e, elGrab(selEl), move);
      else if (root) startDrag(e, moveGrab(root, e.clientX, e.clientY), move);
    });
    for (const edge of EDGES)
      handles[edge].addEventListener("pointerdown", (e) => {
        const root = pieceRoot(selEl);
        const box = containerOf(selEl);
        if (e.button === 0 && box && boot.page && (edge === "e" || edge === "w" || edge === "s")) startDrag(e, sizeGrab(doc, box, edge, boot.page), handles[edge]);
        else if (e.button === 0 && root && root === selEl) startDrag(e, resizeGrab(root, edge), handles[edge]);
      });
    for (const b of [move, ...Object.values(handles)]) b.addEventListener("lostpointercapture", (e) => machine.lost(e.pointerId));
    trash.addEventListener("click", () => remove());
    const sizeTool = (b: "full" | "start" | "center" | "end") => {
      const box = containerOf(selEl);
      if (box && boot.page) send({ t: "page", edit: sizeButton(boot.page, box, b) });
    };
    overlay.tools.full.addEventListener("click", () => sizeTool("full"));
    overlay.tools.alStart.addEventListener("click", () => sizeTool("start"));
    overlay.tools.alCenter.addEventListener("click", () => sizeTool("center"));
    overlay.tools.alEnd.addEventListener("click", () => sizeTool("end"));
    overlay.tools.addBox.addEventListener("click", () => {
      const box = containerOf(selEl);
      const plan = boot.page;
      const region = box && plan && (Object.keys(plan.regions) as Region[]).find((r) => plan.regions[r].includes(box));
      if (region) send({ t: "page", edit: { t: "addBox", region, index: plan!.regions[region].indexOf(box!) + 1 } });
    });
    const layer = (to: "forward" | "backward") => {
      const piece = pieceOfAttr(pieceRoot(selEl)?.getAttribute("data-mw-piece") ?? null);
      if (piece) send({ t: "layer", piece, to });
    };
    overlay.tools.copy.addEventListener("click", () => copy());
    overlay.tools.forward.addEventListener("click", () => layer("forward"));
    overlay.tools.backward.addEventListener("click", () => layer("backward"));

    // A press on the page: the selection's body drags the selection, even over its children.
    // Anywhere else drags the deepest piece under the pointer, which is selected once it moves.
    doc.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0 || e.target === overlay.host || machine.state !== "idle") return;
        const at = selectableOf(e.target);
        if (!at) return;
        const inSel = selEl && (selEl === at || selEl.contains(at));
        // The selected element drags itself when it may move on its own (F5c).
        if (inSel && stuck(selEl)) return;
        if (selEl === at && boxGrab(null, e)) {
          pending = null;
          return;
        }
        if (inSel && elementOf(selEl)) {
          pending = null;
          startDrag(e, elGrab(selEl!), null);
          return;
        }
        const own = inSel ? pieceRoot(selEl) : null;
        const root = own ?? pieceRoot(at);
        if (!root) return;
        pending = own ? null : root;
        if (!startDrag(e, moveGrab(root, e.clientX, e.clientY), null)) pending = null;
      },
      true,
    );
  }

  // A click (press and release within 4 px) selects. It never follows a link.
  let down = { x: 0, y: 0 };
  doc.addEventListener("pointerdown", (e) => (down = { x: e.clientX, y: e.clientY }), true);
  win.addEventListener(
    "click",
    (e) => {
      // The toolbar and handles. A drag from the move button ends with a click there (pointer
      // capture), so it clears the flag: otherwise, after a refused drop leaves this page up, the
      // buyer's next click would be swallowed.
      if (e.target === overlay.host) {
        dragged = false;
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      pending = null;
      if (dragged) {
        dragged = false;
        return;
      }
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > CLICK_SLOP) return;
      const at = selectableOf(e.target);
      if (!at) return apply({ t: "background" });
      const next = nextSelection({ selected }, { t: "click", target: refOf(at) }, tree).selected;
      // The deepest unlocked thing at the pointer: the element clicked, or the nearest around it.
      let el: Element | null = at;
      while (el && next && !sameRef(refOf(el), next)) el = parentEl(el);
      setSelection(next ? el : null);
    },
    true,
  );

  // ---------- Toolbar ----------
  const { name, parent, settings, menu } = overlay.tools;
  name.addEventListener("click", () => overlay.toggleMenu());
  parent.addEventListener("click", () => apply({ t: "escape" }));
  settings.addEventListener("click", () => tell(true));
  menu.addEventListener("click", (e) => {
    const level = Number((e.composedPath()[0] as HTMLElement | undefined)?.dataset?.level ?? 0);
    let el = selEl;
    for (let i = 0; el && i < level; ) {
      el = parentEl(el);
      if (el && !isLocked(el) && boxOf(el)) i++;
    }
    if (el) setSelection(el);
  });

  // ---------- Keys (the frame focused) ----------
  win.addEventListener(
    "keydown",
    (e) => {
      if (machine.state !== "idle") return;
      const k = e.key;
      if (k === "Escape" && selected) apply({ t: "escape" });
      else if (k === "Tab" && selected) apply({ t: e.shiftKey ? "shiftTab" : "tab" });
      else if (k === "Enter" && selected) apply({ t: "enter" });
      else if ((k === "Delete" || k === "Backspace") && selected && editing) remove();
      else if (k.toLowerCase() === "d" && (e.ctrlKey || e.metaKey) && selected && editing) copy();
      else if (k.startsWith("Arrow") && selected && editing) arrow(k, e.shiftKey);
      else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );

  // One more of the selected piece, beside it (F4).
  function copy(): void {
    const piece = pieceOfAttr(pieceRoot(selEl)?.getAttribute("data-mw-piece") ?? null);
    if (piece) send({ t: "copy", piece });
  }

  // Arrows move a grid piece one cell, Shift and arrows resize it by one cell.
  function arrow(k: string, shift: boolean): void {
    const root = pieceRoot(selEl);
    const piece = pieceOfAttr(root?.getAttribute("data-mw-piece") ?? null);
    const meta = piece && boot.slots[`${piece.section}/${piece.slot}`];
    const cell = meta?.cells?.find((c) => c.id === piece!.id)?.cell;
    if (!piece || !meta || !cell || !meta.cols) return;
    const dx = k === "ArrowLeft" ? -1 : k === "ArrowRight" ? 1 : 0;
    const dy = k === "ArrowUp" ? -1 : k === "ArrowDown" ? 1 : 0;
    if (shift) {
      const w = cell.w + dx;
      const h = cell.h + dy;
      if (w >= 1 && h >= 1 && cell.c + w - 1 <= meta.cols) send({ t: "resize", piece, c: cell.c, r: cell.r, w, h });
      return;
    }
    const c = cell.c + dx;
    const r = cell.r + dy;
    if (c < 1 || r < 1 || c + cell.w - 1 > meta.cols) return;
    send({ t: "drop", piece, target: { kind: "cell", slot: { section: piece.section, slot: piece.slot }, cell: { ...cell, c, r } } });
  }

  // The controls follow the page as it scrolls or changes size.
  let frameAsked = 0;
  const redraw = () => {
    if (frameAsked) return;
    frameAsked = win.requestAnimationFrame(() => {
      frameAsked = 0;
      if (machine.state === "idle") drawSelection();
    });
  };
  win.addEventListener("scroll", redraw, true);
  win.addEventListener("resize", redraw);

  doc.addEventListener("pointermove", (e) => picker.hover(e.target, e.clientX, e.clientY), true);

  // ---------- Messages from the page ----------
  let armed: { kind: string; own: boolean; block?: string; piece?: PieceRef } | null = null;
  // A chip from the drawer: a new piece, or a hidden one that moves like any piece.
  const chipGrab = (a: { kind: string; own: boolean; block?: string; piece?: PieceRef }): Grab | null => {
    const block = a.block ? { block: a.block } : {};
    if (!a.piece) return { kind: "add", info: { kind: a.kind, own: a.own, ...block } };
    const meta = boot.slots[`${a.piece.section}/${a.piece.slot}`];
    const own = meta?.pieceBlocks?.[a.piece.id];
    return meta ? { kind: "move", piece: a.piece, info: { piece: a.piece, component: meta.component, kind: a.kind, own: a.own, ...(own ? { block: own } : block) } } : null;
  };
  win.addEventListener("message", (e) => {
    if (e.source !== win.parent) return;
    const m = readToFrame(e.data, boot.gen);
    if (!m) return;
    // A piece picked in the Layers list (F5c): the page hears back, so its card opens.
    if (m.t === "select") setSelection(m.ref ? pickCopy(win, findAll(doc, m.ref)) : null, !!m.ref && "piece" in m.ref);
    else if (m.t === "step") apply({ t: "escape" });
    else if (m.t === "find") send({ t: "found", count: findColor(doc, m.hex, m.kind) });
    else if (m.t === "armAdd") armed = editing ? { kind: m.kind, own: m.own, ...(m.block ? { block: m.block } : {}), ...(m.piece ? { piece: m.piece } : {}) } : null;
    else if (m.t === "pointer") {
      if (m.phase === "cancel") {
        armed = null;
        machine.cancel();
      } else if (machine.state === "idle" && armed && m.phase === "move") {
        const g = chipGrab(armed);
        if (g) machine.press(PAGE_POINTER, m.x, m.y, g, true);
      } else if (m.phase === "move") machine.move(PAGE_POINTER, m.x, m.y);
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
      // The selection survives the redraw. When it is gone, the page hears so.
      if (boot.selected) {
        const el = pickCopy(win, findAll(doc, boot.selected));
        if (el && boxOf(el)) setSelection(el, false);
        else send({ t: "select", ref: null, chain: [] });
      }
      // Never lost (T4): the piece just dropped must show, with its middle not covered.
      if (boot.landed) {
        const l = boot.landed;
        const all = [...doc.querySelectorAll(`[data-mw-piece]`)].filter((e) => e.getAttribute("data-mw-piece") === `${l.section}/${l.slot}/${l.id}`);
        if (!all.some((e) => shows(win, e))) send({ t: "lost", piece: l });
      }
      send({ t: "ready" });
      // Words that need more rows than their frame (canvas plan): the page grows them and pushes
      // down what lies under them, as part of the change that made them grow. After ready, so
      // the page is showing this frame and hears it.
      if (editing)
        for (const el of doc.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")) {
          const key = el.getAttribute("data-mw-canvas")!;
          const sizes = wordsRoom(el, key, WORD_KINDS);
          if (sizes.length) send({ t: "fit", section: key.split("/")[0] as LayoutSection, sizes });
        }
    });
}

// Whether an element shows: it has a size, and where its middle is on screen, the top thing
// there is it or inside it. Off screen counts as shown (the page may scroll to it).
function shows(win: Window, el: Element): boolean {
  const r = el.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return false;
  const cs = win.getComputedStyle(el);
  if (cs.visibility === "hidden" || Number(cs.opacity) === 0) return false;
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  if (x < 0 || y < 0 || x > win.innerWidth || y > win.innerHeight) return true;
  const hit = win.document.elementFromPoint(x, y);
  return !!hit && (hit === el || el.contains(hit) || hit.closest("mw-overlay") !== null);
}

start(window as Window & { __MW?: FrameBoot });
