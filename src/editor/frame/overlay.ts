// The editor's own marks over the preview page: the selection with its toolbar and handles, the
// hover name tag, the insertion bar, the snapped cells and the empty spots. One fixed host
// element holds them in a shadow root reset with `all: initial`, so the skin's CSS can never
// style them. Nothing here uses a class name, since the preview renames classes on every draw.

import type { Rect } from "../drop";
import type { Feedback } from "./drag";

const PINK = "#c2185b";

const CSS = `
:host{all:initial}
*{box-sizing:border-box}
#tools,#fb{position:fixed;inset:0;pointer-events:none}
button{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;
  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${PINK};color:#fff;font:600 12px/1 system-ui,sans-serif;
  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}
button:focus-visible{outline:2px solid #fff;outline-offset:1px}
#sel{position:fixed;display:none;border:2px solid ${PINK};border-radius:2px}
#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}
#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}
#tb button{position:static;display:flex;min-width:28px;height:28px}
#tb button[hidden]{display:none}
#tb button:disabled{opacity:.45;cursor:default}
#trash{background:#b71c1c;cursor:pointer}
#move{cursor:grab}
#name,#parent,#settings{cursor:pointer}
#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}
#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}
#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}
.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}
.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${PINK};border-radius:2px}
@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}
#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${PINK};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}
#bar{position:fixed;display:none;background:${PINK};border-radius:2px;box-shadow:0 0 0 1px #fff}
#box{position:fixed;display:none;border:2px solid ${PINK};background:rgba(194,24,91,.14);border-radius:4px}
#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}
#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}
#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}
#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}
#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${PINK};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}
#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}
#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
`;

export const EDGES = ["n", "ne", "e", "se", "s", "sw", "w", "nw"] as const;
export type Edge = (typeof EDGES)[number];

// The controls around the selected element. They stay where they are until the selection
// changes (R7): hover never moves them.
export interface Tools {
  bar: HTMLElement; // the toolbar
  move: HTMLButtonElement; // drags the selection (its piece before F5)
  name: HTMLButtonElement; // the name, opens the chain menu
  parent: HTMLButtonElement; // selects the box around it
  settings: HTMLButtonElement; // opens its card in the panel
  trash: HTMLButtonElement; // takes it out
  forward: HTMLButtonElement; // one layer up (grid pieces)
  backward: HTMLButtonElement; // one layer down
  copy: HTMLButtonElement; // one more of it, beside it (F4)
  // A page container (F6): full width and the three alignments.
  full: HTMLButtonElement;
  alStart: HTMLButtonElement;
  alCenter: HTMLButtonElement;
  alEnd: HTMLButtonElement;
  addBox: HTMLButtonElement; // an empty box after it, in its region (S32)
  menu: HTMLElement; // the chain menu: one button per level, outermost last
  handles: Record<Edge, HTMLButtonElement>;
}

export interface SelectionView {
  name: string;
  chain: string[]; // names from the box around it outwards
  move: boolean;
  remove: boolean;
  handles: boolean;
  layers?: boolean; // Bring forward and Send back
  // Whether a piece it overlaps sits in front of it (up) or behind it (down). A button that
  // would change nothing on screen shows dimmed (Tracey, 2026-12-09).
  stack?: { up: boolean; down: boolean };
  copy?: boolean; // Copy
  edges?: Edge[]; // only these handles (a container: its sides and bottom)
  sizing?: boolean; // Full width and the alignments (a container)
  addBox?: boolean; // Add a box (a container)
  note?: string; // "Moves the Name panel", "Changes every one (4)"
  others: Rect[]; // the other copies of a repeated element
  ref: string; // what is selected (select.ts refKey), for the acceptance scenarios
}

function place(el: HTMLElement, r: Rect): void {
  el.style.display = "block";
  el.style.left = `${r.left}px`;
  el.style.top = `${r.top}px`;
  el.style.width = `${Math.max(0, r.right - r.left)}px`;
  el.style.height = `${Math.max(0, r.bottom - r.top)}px`;
}

export class Overlay {
  readonly host: HTMLElement;
  readonly root: ShadowRoot;
  readonly tools: Tools;
  private tag: HTMLElement;
  private sel!: HTMLElement;
  private ghosts!: HTMLElement;
  private tbnote!: HTMLElement;
  private view: SelectionView | null = null;
  private bar: HTMLElement;
  private box: HTMLElement;
  private grid: HTMLElement;
  private spots: HTMLElement;
  private boxWords: HTMLElement;
  private refused: HTMLElement;
  private refusedWords: HTMLElement;
  private noteEl: HTMLElement;
  private noteTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(doc: Document) {
    this.host = doc.createElement("mw-overlay");
    this.host.setAttribute("aria-hidden", "true");
    this.host.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block";
    this.root = this.host.attachShadow({ mode: "open" });
    const style = doc.createElement("style");
    style.textContent = CSS;
    const mk = <K extends keyof HTMLElementTagNameMap>(tag: K, id: string, parent: Node, text = ""): HTMLElementTagNameMap[K] => {
      const el = doc.createElement(tag);
      el.id = id;
      if (text) el.textContent = text;
      parent.appendChild(el);
      return el;
    };
    this.root.appendChild(style);
    const fb = mk("div", "fb", this.root);
    this.spots = mk("div", "spots", fb);
    this.grid = mk("div", "grid", fb);
    this.box = mk("div", "box", fb);
    this.boxWords = mk("span", "boxwords", this.box);
    this.bar = mk("div", "bar", fb);
    this.refused = mk("div", "refused", fb);
    this.refusedWords = mk("span", "refusedwords", this.refused);
    const tools = mk("div", "tools", this.root);
    this.ghosts = mk("div", "ghosts", tools);
    this.sel = mk("div", "sel", tools);
    const handles = {} as Record<Edge, HTMLButtonElement>;
    for (const e of EDGES) {
      const h = mk("button", `h-${e}`, tools);
      h.className = "h";
      h.dataset.edge = e;
      h.title = "Drag to resize";
      h.style.cursor = `${e}-resize`;
      handles[e] = h;
    }
    const bar = mk("div", "tb", tools);
    bar.setAttribute("role", "toolbar");
    this.tools = {
      bar,
      move: mk("button", "move", bar, "⠿"),
      name: mk("button", "name", bar),
      parent: mk("button", "parent", bar, "⤴"),
      settings: mk("button", "settings", bar, "⚙"),
      forward: mk("button", "forward", bar),
      backward: mk("button", "backward", bar),
      copy: mk("button", "copy", bar, "⧉"),
      full: mk("button", "full", bar, "↔"),
      alStart: mk("button", "al-start", bar, "⇤"),
      alCenter: mk("button", "al-center", bar, "↹"),
      alEnd: mk("button", "al-end", bar, "⇥"),
      addBox: mk("button", "add-box", bar, "＋▢"),
      trash: mk("button", "trash", bar, "🗑"),
      menu: mk("div", "menu", tools),
      handles,
    };
    this.tbnote = mk("span", "tbnote", bar);
    this.tools.move.title = "Drag to move";
    this.tools.name.title = "The boxes around it";
    this.tools.parent.title = "Select the box around it";
    this.tools.settings.title = "Its settings";
    this.tools.trash.title = "Take it out";
    this.tools.forward.title = "Bring forward";
    this.tools.backward.title = "Send back";
    // Layer icons: the solid square is the selected piece, in front of or behind another
    // (Tracey, 2026-12-09: plain up and down arrows read as nudges).
    this.tools.forward.append(layerIcon(doc, "forward"));
    this.tools.backward.append(layerIcon(doc, "backward"));
    this.tools.copy.title = "Copy (Ctrl+D)";
    this.tools.full.title = "Full width";
    this.tools.alStart.title = "Line up on the left";
    this.tools.alCenter.title = "Center it";
    this.tools.alEnd.title = "Line up on the right";
    this.tools.addBox.title = "Add a box after it";
    this.tag = mk("div", "tag", this.root);
    this.noteEl = mk("div", "note", this.root);
    this.noteEl.setAttribute("role", "status");
    doc.documentElement.appendChild(this.host);
  }

  // The selection: a solid outline, the toolbar, and resize handles when it can resize.
  // null hides it. The toolbar sits above, below when there is no room, sticks to the top of a
  // tall element's visible part, and stays inside the frame.
  showSelection(rect: Rect | null, view: SelectionView | null = this.view): void {
    const { bar, menu, handles, move, trash } = this.tools;
    this.view = rect ? view : null;
    this.ghosts.replaceChildren();
    for (const h of Object.values(handles)) h.style.display = "none";
    if (!rect || !view) {
      this.sel.style.display = "none";
      delete this.sel.dataset.ref;
      bar.style.display = "none";
      menu.style.display = "none";
      return;
    }
    const doc = this.host.ownerDocument;
    const win = doc.defaultView!;
    this.sel.dataset.ref = view.ref;
    place(this.sel, { left: rect.left - 2, top: rect.top - 2, right: rect.right + 2, bottom: rect.bottom + 2 });
    for (const r of view.others) {
      const d = doc.createElement("div");
      place(d, r);
      this.ghosts.appendChild(d);
    }
    this.tools.name.textContent = view.name;
    this.tools.parent.disabled = !view.chain.length;
    move.hidden = !view.move;
    trash.hidden = !view.remove;
    this.tools.forward.hidden = this.tools.backward.hidden = !view.layers;
    const { forward, backward } = this.tools;
    forward.disabled = !!view.stack && !view.stack.up;
    backward.disabled = !!view.stack && !view.stack.down;
    forward.title = forward.disabled ? "Bring forward: nothing it overlaps is in front of it" : "Bring forward";
    backward.title = backward.disabled ? "Send back: nothing it overlaps is behind it" : "Send back";
    this.tools.copy.hidden = !view.copy;
    for (const b of [this.tools.full, this.tools.alStart, this.tools.alCenter, this.tools.alEnd]) b.hidden = !view.sizing;
    this.tools.addBox.hidden = !view.addBox;
    this.tbnote.textContent = view.note ?? "";
    this.tbnote.style.display = view.note ? "block" : "none";
    bar.style.display = "flex";
    const w = bar.offsetWidth;
    const h = bar.offsetHeight;
    let y = rect.top - h - 6;
    if (y < 2) y = rect.top < 2 && rect.bottom > h + 12 ? 4 : rect.bottom + 6;
    bar.style.left = `${Math.max(2, Math.min(win.innerWidth - w - 2, rect.left))}px`;
    bar.style.top = `${Math.max(2, Math.min(win.innerHeight - h - 2, y))}px`;
    if (menu.style.display !== "none") this.placeMenu();
    if (!view.handles) return;
    const hs = handles.n.offsetWidth || 24;
    // Small elements get their handles outside the box, so the box itself stays grabbable.
    const out = rect.right - rect.left < 40 || rect.bottom - rect.top < 40 ? hs / 2 : 0;
    const xs = { w: rect.left - out, c: (rect.left + rect.right) / 2, e: rect.right + out };
    const ys = { n: rect.top - out, c: (rect.top + rect.bottom) / 2, s: rect.bottom + out };
    for (const e of view.edges ?? EDGES) {
      const x = e.includes("w") ? xs.w : e.includes("e") ? xs.e : xs.c;
      const yy = e.includes("n") ? ys.n : e.includes("s") ? ys.s : ys.c;
      const b = handles[e];
      b.style.display = "flex";
      b.style.left = `${x - hs / 2}px`;
      b.style.top = `${yy - hs / 2}px`;
    }
  }

  // The chain menu: the boxes around the selection, nearest first.
  toggleMenu(open = this.tools.menu.style.display === "none"): void {
    const { menu } = this.tools;
    if (!open || !this.view?.chain.length) {
      menu.style.display = "none";
      return;
    }
    const doc = this.host.ownerDocument;
    menu.replaceChildren(
      ...this.view.chain.map((n, i) => {
        const b = doc.createElement("button");
        b.textContent = n;
        b.dataset.level = String(i + 1);
        return b;
      }),
    );
    menu.style.display = "flex";
    this.placeMenu();
  }

  private placeMenu(): void {
    const { menu, name } = this.tools;
    const win = this.host.ownerDocument.defaultView!;
    const r = name.getBoundingClientRect();
    menu.style.left = `${Math.max(2, Math.min(win.innerWidth - menu.offsetWidth - 2, r.left))}px`;
    const below = r.bottom + 4;
    menu.style.top = `${below + menu.offsetHeight < win.innerHeight ? below : Math.max(2, r.top - menu.offsetHeight - 4)}px`;
  }

  showTag(text: string | null, x = 0, y = 0): void {
    if (!text) {
      this.tag.style.display = "none";
      return;
    }
    const win = this.host.ownerDocument.defaultView!;
    this.tag.textContent = text;
    this.tag.style.display = "block";
    const w = this.tag.offsetWidth;
    this.tag.style.left = `${Math.max(4, Math.min(win.innerWidth - w - 4, x + 14))}px`;
    this.tag.style.top = `${Math.max(4, y - 28)}px`;
  }

  // A short note near a click (a link that works only on the real board).
  note(text: string, y: number): void {
    const win = this.host.ownerDocument.defaultView!;
    this.noteEl.textContent = text;
    this.noteEl.style.display = "block";
    this.noteEl.style.top = `${Math.max(8, Math.min(win.innerHeight - 130, y + 18))}px`;
    clearTimeout(this.noteTimer);
    this.noteTimer = setTimeout(() => (this.noteEl.style.display = "none"), 3500);
  }

  // What the drag will do on release. null clears it.
  draw(fb: Feedback | null): void {
    this.bar.style.display = "none";
    this.box.style.display = "none";
    this.refused.style.display = "none";
    this.spots.replaceChildren();
    this.grid.replaceChildren();
    if (!fb) return;
    const doc = this.host.ownerDocument;
    for (const r of fb.spots) {
      const d = doc.createElement("div");
      d.dataset.slot = r.key;
      place(d, r);
      this.spots.appendChild(d);
    }
    for (const r of fb.grid ?? []) {
      const d = doc.createElement("div");
      place(d, r);
      this.grid.appendChild(d);
    }
    for (const r of fb.guides ?? []) {
      const d = doc.createElement("div");
      d.className = "guide";
      place(d, r);
      this.grid.appendChild(d);
    }
    if (fb.bar) place(this.bar, fb.bar);
    if (fb.box) place(this.box, fb.box);
    this.boxWords.textContent = fb.label ?? "";
    this.boxWords.style.display = fb.label ? "" : "none";
    if (fb.refused) {
      place(this.refused, fb.refused);
      this.refusedWords.textContent = fb.refused.reason;
    }
  }
}

// A small picture of two stacked squares with an arrow. The solid square is the selected piece:
// in front for Bring forward, behind for Send back.
function layerIcon(doc: Document, to: "forward" | "backward"): SVGSVGElement {
  const NS = "http://www.w3.org/2000/svg";
  const svg = doc.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 22 16");
  svg.setAttribute("width", "22");
  svg.setAttribute("height", "16");
  svg.setAttribute("aria-hidden", "true");
  const rect = (x: number, y: number, solid: boolean) => {
    const r = doc.createElementNS(NS, "rect");
    for (const [k, v] of Object.entries({ x, y, width: 8, height: 8, rx: 1, "stroke-width": 1.6, stroke: "#fff", fill: solid ? "#fff" : PINK })) r.setAttribute(k, String(v));
    return r;
  };
  const arrow = doc.createElementNS(NS, "path");
  arrow.setAttribute("d", to === "forward" ? "M18 13V3M15 6l3-3 3 3" : "M18 3v10M15 10l3 3 3-3");
  for (const [k, v] of Object.entries({ fill: "none", stroke: "#fff", "stroke-width": 1.6, "stroke-linecap": "round", "stroke-linejoin": "round" })) arrow.setAttribute(k, String(v));
  // Back square first, front square second, so the front one covers the corner they share.
  if (to === "forward") svg.append(rect(2, 2, false), rect(6, 6, true), arrow);
  else svg.append(rect(2, 2, true), rect(6, 6, false), arrow);
  return svg;
}

