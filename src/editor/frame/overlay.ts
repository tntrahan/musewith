// The editor's own marks over the preview page: grips, the trash can, the resize corner, the
// hover name tag, the insertion bar, the snapped cells and the empty spots. One fixed host
// element holds them in a shadow root reset with `all: initial`, so the skin's CSS can never
// style them. Nothing here uses a class name, since the preview renames classes on every draw.

import type { Rect } from "../drop";
import type { Feedback } from "./drag";

const PINK = "#c2185b";
const ORANGE = "#e65100";

const CSS = `
:host{all:initial}
*{box-sizing:border-box}
#tools,#fb{position:fixed;inset:0;pointer-events:none}
button{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;
  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${PINK};color:#fff;font:600 12px/1 system-ui,sans-serif;
  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}
button:focus-visible{outline:2px solid #fff;outline-offset:1px}
#trash{background:#b71c1c;cursor:pointer}
#resize{cursor:nwse-resize;min-width:18px;height:18px;padding:0;border-radius:4px}
#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${PINK};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}
#bar{position:fixed;display:none;background:${PINK};border-radius:2px;box-shadow:0 0 0 1px #fff}
#box{position:fixed;display:none;border:2px solid ${PINK};background:rgba(194,24,91,.14);border-radius:4px}
#box[data-warn]{border-color:${ORANGE};background:rgba(230,81,0,.16)}
#warn{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${ORANGE};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}
#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}
#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}
`;

export interface Tools {
  grip: HTMLButtonElement; // moves the hovered piece
  tab: HTMLButtonElement; // moves the grid piece around it (the hero's name panel)
  trash: HTMLButtonElement; // takes the hovered piece out
  resize: HTMLButtonElement; // resizes a grid piece by cells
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
  private bar: HTMLElement;
  private box: HTMLElement;
  private warn: HTMLElement;
  private spots: HTMLElement;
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
    this.box = mk("div", "box", fb);
    this.bar = mk("div", "bar", fb);
    this.warn = mk("div", "warn", fb);
    const tools = mk("div", "tools", this.root);
    this.tools = {
      grip: mk("button", "grip", tools, "⠿"),
      tab: mk("button", "tab", tools),
      trash: mk("button", "trash", tools, "🗑"),
      resize: mk("button", "resize", tools, "⤡"),
    };
    this.tools.grip.title = "Drag to move";
    this.tools.trash.title = "Take it out";
    this.tools.resize.title = "Drag to resize";
    this.tag = mk("div", "tag", this.root);
    this.noteEl = mk("div", "note", this.root);
    this.noteEl.setAttribute("role", "status");
    doc.documentElement.appendChild(this.host);
  }

  // The grips for a hovered piece, kept inside the screen so a piece pushed past its box can
  // still be grabbed. null hides them.
  showTools(piece: Rect | null, opt: { grid?: boolean; tab?: { rect: Rect; name: string } } = {}): void {
    const { grip, tab, trash, resize } = this.tools;
    for (const b of [grip, tab, trash, resize]) b.style.display = "none";
    if (!piece) return;
    const win = this.host.ownerDocument.defaultView!;
    const clampX = (x: number, w: number) => Math.max(2, Math.min(win.innerWidth - w - 2, x));
    const clampY = (y: number, h: number) => Math.max(2, Math.min(win.innerHeight - h - 2, y));
    const at = (b: HTMLElement, x: number, y: number, w: number, h: number) => {
      b.style.display = "flex";
      b.style.left = `${clampX(x, w)}px`;
      b.style.top = `${clampY(y, h)}px`;
    };
    at(grip, piece.left + 2, piece.top + 2, 24, 24);
    // On a narrow piece the trash sits past the grip, never over it (S5: a 30px picture).
    at(trash, Math.max(piece.right - 26, piece.left + 28), piece.top + 2, 24, 24);
    if (opt.grid) at(resize, piece.right - 20, piece.bottom - 20, 18, 18);
    if (opt.tab) {
      tab.textContent = `⠿ ${opt.tab.name}`;
      at(tab, opt.tab.rect.left + 30, opt.tab.rect.top - 12, tab.offsetWidth || 80, 24);
    }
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
    this.warn.style.display = "none";
    this.box.removeAttribute("data-warn");
    this.spots.replaceChildren();
    if (!fb) return;
    const doc = this.host.ownerDocument;
    for (const r of fb.spots) {
      const d = doc.createElement("div");
      place(d, r);
      this.spots.appendChild(d);
    }
    if (fb.bar) place(this.bar, fb.bar);
    if (fb.box) {
      place(this.box, fb.box);
      if (fb.warn) {
        this.box.setAttribute("data-warn", "");
        this.warn.textContent = fb.warn === 1 ? "1 piece goes to Waiting" : `${fb.warn} pieces go to Waiting`;
        this.warn.style.display = "block";
        this.warn.style.left = `${fb.box.left}px`;
        this.warn.style.top = `${Math.max(2, fb.box.top - 24)}px`;
      }
    }
  }
}
