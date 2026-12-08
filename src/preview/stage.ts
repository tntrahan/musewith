// The double-buffered stage (editor rebuild, plan section 3). Two frames, both
// sandbox="allow-scripts". A new render goes into the hidden one. Its runtime sends `ready`
// after load and fonts (1.5 s at most) and after putting the scroll place back, and only then do
// the two swap. A newer render drops an older one still loading. No flash, and the old page stays
// usable until the new one is ready.
//
// Every message passes readFromFrame. Only the shown frame's messages with the shown gen reach
// the page, so a message from an old page can never move the wrong piece.

import { readFromFrame, type FromFrame, type ToFrame } from "../editor/protocol";

const SWAP_WAIT = 4000; // a frame whose script never answers still shows

type Outgoing = ToFrame extends infer M ? (M extends { gen: number } ? Omit<M, "gen"> : never) : never;

export class Stage {
  private frames: [HTMLIFrameElement, HTMLIFrameElement];
  private front = 0;
  private shown = -1;
  private pending = -1;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor(
    box: HTMLElement,
    first: HTMLIFrameElement,
    private onMessage: (m: FromFrame) => void,
    private onShow: () => void = () => {},
  ) {
    const second = first.cloneNode(false) as HTMLIFrameElement;
    second.id = `${first.id}-b`;
    first.after(second);
    this.frames = [first, second];
    box.style.position = "relative";
    for (const f of this.frames) Object.assign(f.style, { position: "absolute", top: "0", left: "0" });
    this.hide(second);
    addEventListener("message", (e) => this.receive(e));
  }

  // Both frames, so sizing applies to whichever is shown next.
  all(): HTMLIFrameElement[] {
    return [...this.frames];
  }

  shownFrame(): HTMLIFrameElement {
    return this.frames[this.front]!;
  }

  get gen(): number {
    return this.shown;
  }

  show(html: string, gen: number): void {
    this.pending = gen;
    const back = this.frames[1 - this.front]!;
    back.srcdoc = html;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.swap(gen), SWAP_WAIT);
  }

  // A point on the builder page in the shown frame's own pixels. The frame may be shrunk by
  // fit(), so a chip dragged from Add pieces converts every position before it is forwarded.
  toFrame(x: number, y: number): { x: number; y: number } {
    const f = this.shownFrame();
    const r = f.getBoundingClientRect();
    const scale = f.offsetWidth ? r.width / f.offsetWidth : 1;
    return { x: (x - r.left) / scale, y: (y - r.top) / scale };
  }

  // A message to the shown page, stamped with its gen.
  post(m: Outgoing): void {
    if (this.shown < 0) return;
    this.shownFrame().contentWindow?.postMessage({ ...m, gen: this.shown }, "*");
  }

  private hide(f: HTMLIFrameElement): void {
    f.style.visibility = "hidden";
    f.style.pointerEvents = "none";
    f.setAttribute("aria-hidden", "true");
    f.tabIndex = -1;
  }

  private swap(gen: number): void {
    if (gen !== this.pending) return;
    clearTimeout(this.timer);
    const old = this.frames[this.front]!;
    this.front = 1 - this.front;
    const now = this.frames[this.front]!;
    this.shown = gen;
    this.pending = -1;
    now.style.visibility = "";
    now.style.pointerEvents = "";
    now.removeAttribute("aria-hidden");
    now.removeAttribute("tabindex");
    this.hide(old);
    this.onShow();
  }

  private receive(e: MessageEvent): void {
    const i = this.frames.findIndex((f) => f.contentWindow === e.source);
    if (i < 0) return;
    const m = readFromFrame(e.data);
    if (!m) return;
    if (m.t === "ready") {
      if (i !== this.front && m.gen === this.pending) this.swap(m.gen);
      return;
    }
    if (i === this.front && m.gen === this.shown) this.onMessage(m);
  }
}
