// The Style card's box settings (free placement plan 5.7, spec version 4): fill with layers,
// borders per side, corners one by one, shadows with a direction dial, spacing, size, outline
// and effects. tune.ts owns the panel and its helpers and hands them in, so this file has no
// copies of them. Every control can only produce a valid value. No zod: the browser runs this.

import type { ElementStyle, Gradient } from "../../spec/schema";
import { ELEMENT_BORDERS, ELEMENT_BORDER_MAX, ELEMENT_BOX_MAX, ELEMENT_EFFECTS, ELEMENT_IMAGE_SIZES, ELEMENT_LAYERS_MAX, ELEMENT_MARGIN_MAX, ELEMENT_PAD_MAX, ELEMENT_RADIUS_MAX, ELEMENT_REPEATS, ELEMENT_SHADOWS_MAX, ELEMENT_WIDTH, TILT_MAX, isSafeImageUrl, type ElementEffect } from "../../spec/sections";

type Color = NonNullable<ElementStyle["color"]>;
type Border = NonNullable<NonNullable<ElementStyle["borders"]>["all"]>;
type Shadow = NonNullable<ElementStyle["shadows"]>[number];
type Layer = NonNullable<NonNullable<ElementStyle["fill"]>["layers"]>[number];
type Opt = { value: string; label: string };

export interface StyleUi {
  el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs?: Record<string, string>, text?: string): HTMLElementTagNameMap[K];
  row(parent: HTMLElement, label: string, control: HTMLElement): HTMLElement;
  select(options: Opt[], current: string, onChange: (v: string) => void): HTMLElement & { disabled: boolean };
  slider(min: number, max: number, step: number, value: number, show: (v: number) => string, onInput: (v: number) => void): HTMLElement;
  checkbox(checked: boolean, onChange: (v: boolean) => void): HTMLElement & { disabled: boolean };
  // Opens a folding group in the Style tab and makes it the current box.
  group(title: string, start: boolean): HTMLElement;
  // A color row (the layout's own, a skin color, or the buyer's own per theme) in the current box.
  color(label: string, value: Color | undefined, start: string, put: (x: ElementStyle, c: Color | undefined) => void): void;
  gradient(parent: HTMLElement, g: Gradient, edit: (fn: (x: Gradient) => void, rebuild?: boolean) => void): void;
}

export interface StyleBoxDeps {
  now: ElementStyle;
  // What the preview measured, for sliders that start where the page is.
  seen: { padX: number; padY: number; radius: number; width?: number };
  roles: { accent: string; surface: string; text: string; border: string };
  set: (fn: (x: ElementStyle) => void, rebuild?: boolean) => void;
  // It holds the Jcink ad or copyright: nothing may hide, fade, blur, tilt or cut it.
  guarded: boolean;
  // A piece on a canvas: its frame sets its size, so Size only says how to change it (Tracey's
  // video, 2026-12-10: Least height grew a header image over the board name).
  framed?: boolean;
  // A shape piece (Add pieces, Shapes): Tilt turns it all the way round, as Turn.
  shape?: boolean;
  // The panel's remembered choices: "split:border", "split:corner" and "split:pad" keep each
  // side's own controls showing before any side has a value.
  memo: Set<string>;
  // The element's address, so each element keeps its own choices.
  id: string;
}

const OWN = "The layout's own";
const pxs = (v: number) => `${v} px`;
const drop = <T extends object>(o: T | undefined): T | undefined => (o && Object.values(o).some((v) => v !== undefined) ? o : undefined);
const SIDES = [["top", "Top"], ["right", "Right"], ["bottom", "Bottom"], ["left", "Left"]] as const;
const CORNERS = [["tl", "Top left"], ["tr", "Top right"], ["br", "Bottom right"], ["bl", "Bottom left"]] as const;
const PADS = [["t", "Top"], ["r", "Right"], ["b", "Bottom"], ["l", "Left"]] as const;

// Builds the groups into the Style tab. Returns the Effects group, so the panel can add its
// own effect rows (edge shape, texture, how solid) under these.
export function styleBox(ui: StyleUi, d: StyleBoxDeps): HTMLElement {
  addCss();
  const { el, row } = ui;
  const { now, set } = d;
  // A number that may be unset: a dimmed slider and, once set, a way back to the layout's own.
  const num = (into: HTMLElement, label: string, value: number | undefined, start: number, min: number, max: number, step: number, unit: (v: number) => string, put: (x: ElementStyle, v: number | undefined) => void, disabled = false) => {
    const clamp = Math.min(max, Math.max(min, Math.round(start / step) * step));
    const r = row(into, label, ui.slider(min, max, step, value ?? clamp, unit, (v) => {
      r.classList.remove("tune-unset");
      set((x) => put(x, v));
    }));
    if (disabled) r.querySelectorAll<HTMLElement & { disabled: boolean }>("wa-slider, input").forEach((c) => (c.disabled = true));
    if (value === undefined) r.classList.add("tune-unset");
    else if (!disabled) {
      const back = el("button", { type: "button", class: "tune-link" }, "Use the layout's own");
      back.addEventListener("click", () => set((x) => put(x, undefined), true));
      r.append(back);
    }
    return r;
  };
  const same = (into: HTMLElement, label: string, on: boolean, flip: (v: boolean) => void) => row(into, label, ui.checkbox(on, flip));

  // ---------- Fill: a color under up to three layers, gradients or pictures ----------
  const fill = ui.group("Fill", false);
  ui.color("Fill color", now.fill?.color, "", (x, c) => (x.fill = drop({ ...x.fill, color: c })));
  const layers = now.fill?.layers ?? [];
  const putLayers = (x: ElementStyle, list: Layer[]) => (x.fill = drop({ ...x.fill, layers: list.length ? list : undefined }));
  layers.forEach((l, i) => {
    const head = el("div", { class: "tune-layer-head" });
    head.append(el("strong", {}, `Layer ${i + 1}: ${l.kind === "gradient" ? "gradient" : "picture"}`));
    const move = (to: number) => () =>
      set((x) => {
        const list = [...(x.fill?.layers ?? [])];
        const [m] = list.splice(i, 1);
        list.splice(to, 0, m!);
        putLayers(x, list);
      }, true);
    for (const [words, to, off] of [["Up", i - 1, i === 0], ["Down", i + 1, i === layers.length - 1]] as const) {
      const b = el("button", { type: "button", class: "tune-link" }, words);
      b.disabled = off;
      b.addEventListener("click", move(to));
      head.append(b);
    }
    const rm = el("button", { type: "button", class: "tune-link" }, "Remove");
    rm.addEventListener("click", () => set((x) => putLayers(x, (x.fill?.layers ?? []).filter((_, j) => j !== i)), true));
    head.append(rm);
    fill.append(head);
    const edit = (fn: (y: Layer) => void, rebuild = false) => set((x) => fn(x.fill!.layers![i]!), rebuild);
    if (l.kind === "gradient") {
      ui.gradient(fill, l.gradient, (fn, rebuild) => edit((y) => y.kind === "gradient" && fn(y.gradient), rebuild));
      return;
    }
    const input = el("input", { type: "url", class: "tune-text", placeholder: "https://", value: l.url, "aria-label": "Picture address" });
    const warn = el("p", { class: "tune-note" });
    input.addEventListener("change", () => {
      const v = input.value.trim();
      warn.textContent = isSafeImageUrl(v) ? "" : "Use an address that starts with https:// and has no spaces, quotes or brackets.";
      if (isSafeImageUrl(v)) edit((y) => y.kind === "image" && (y.url = v));
    });
    row(fill, "Picture address", input).append(warn);
    const size = typeof l.size === "string" ? l.size : "pct";
    row(fill, "Picture size", ui.select([...Object.entries(ELEMENT_IMAGE_SIZES).map(([value, label]) => ({ value, label })), { value: "pct", label: "A size I pick" }], size, (v) =>
      edit((y) => y.kind === "image" && (y.size = v === "pct" ? { pct: 100 } : (v as keyof typeof ELEMENT_IMAGE_SIZES)), true),
    ));
    if (typeof l.size !== "string") row(fill, "Size", ui.slider(10, 400, 5, l.size.pct, (v) => `${v} %`, (v) => edit((y) => y.kind === "image" && (y.size = { pct: v }))));
    row(fill, "Across", ui.slider(0, 100, 1, l.x, (v) => `${v} %`, (v) => edit((y) => y.kind === "image" && (y.x = v))));
    row(fill, "Down", ui.slider(0, 100, 1, l.y, (v) => `${v} %`, (v) => edit((y) => y.kind === "image" && (y.y = v))));
    row(fill, "Repeat", ui.select(Object.entries(ELEMENT_REPEATS).map(([value, label]) => ({ value, label })), l.repeat, (v) => edit((y) => y.kind === "image" && (y.repeat = v as keyof typeof ELEMENT_REPEATS))));
    row(fill, "Stays put while scrolling", ui.checkbox(!!l.fixed, (v) => edit((y) => y.kind === "image" && (v ? (y.fixed = true) : delete y.fixed))));
    row(fill, "Picture strength", ui.slider(0, 100, 5, Math.round((l.strength ?? 1) * 100), (v) => `${v} %`, (v) => edit((y) => y.kind === "image" && (v >= 100 ? delete y.strength : (y.strength = v / 100)))));
  });
  if (layers.length < ELEMENT_LAYERS_MAX) {
    const adds = el("div", { class: "tune-actions" });
    const add = (words: string, make: () => Layer) => {
      const b = el("button", { type: "button", class: "pv-btn" }, words);
      b.addEventListener("click", () => set((x) => putLayers(x, [...(x.fill?.layers ?? []), make()]), true));
      adds.append(b);
    };
    const r = d.roles;
    add("Add a gradient", () => ({ kind: "gradient", gradient: { from: r.accent, to: r.surface, angle: 135, shape: "linear", stops: [{ color: r.accent, at: 0 }, { color: r.surface, at: 100 }] } }));
    add("Add a picture", () => ({ kind: "image", url: "https://", size: "cover", x: 50, y: 50, repeat: "none" }));
    fill.append(adds);
    fill.append(el("p", { class: "tune-note" }, "Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."));
  }

  // ---------- Border, outline ----------
  const borderBox = ui.group("Border", false);
  const b = now.borders;
  const oneBorder = !SIDES.some(([k]) => b?.[k]) && !d.memo.has(`split:border:${d.id}`);
  const borderRows = (key: "all" | (typeof SIDES)[number][0], label: string) => {
    const v = b?.[key];
    row(borderBox, label, ui.select([{ value: "", label: OWN }, ...Object.entries(ELEMENT_BORDERS).map(([value, label]) => ({ value, label }))], v ? (v.width === 0 ? "none" : v.style) : "", (s) =>
      set((x) => {
        const all = { ...x.borders };
        if (!s) delete all[key];
        else all[key] = s === "none" ? { width: 0, style: "none", color: "border" } : { width: all[key]?.width || 2, style: s as Border["style"], color: all[key]?.color ?? "border" };
        x.borders = drop(all);
      }, true),
    ));
    if (v && v.width > 0) {
      row(borderBox, `${label} width`, ui.slider(1, ELEMENT_BORDER_MAX, 1, v.width, pxs, (w) => set((x) => (x.borders![key]!.width = w))));
      ui.color(`${label} color`, v.color, d.roles.border, (x, c) => (x.borders![key]!.color = c ?? "border"));
    }
  };
  same(borderBox, "Same on every side", oneBorder, (on) =>
    set((x) => {
      if (on) d.memo.delete(`split:border:${d.id}`);
      else d.memo.add(`split:border:${d.id}`);
      const cur = x.borders;
      if (!cur) return;
      if (on) {
        const first = cur.all ?? SIDES.map(([k]) => cur[k]).find(Boolean);
        x.borders = first ? { all: first } : undefined;
      } else if (cur.all) x.borders = Object.fromEntries(SIDES.map(([k]) => [k, { ...cur.all! }]));
    }, true),
  );
  if (oneBorder) borderRows("all", "Border");
  else for (const [k, label] of SIDES) borderRows(k, `${label} border`);
  const o = now.outline;
  row(borderBox, "Outline", ui.select([{ value: "", label: "None" }, ...Object.entries(ELEMENT_BORDERS).filter(([k]) => k !== "none").map(([value, label]) => ({ value, label }))], o?.style ?? "", (s) =>
    set((x) => (x.outline = s ? { width: x.outline?.width ?? 2, style: s as Border["style"], color: x.outline?.color ?? "accent", offset: x.outline?.offset ?? 2 } : undefined), true),
  ));
  if (o) {
    row(borderBox, "Outline width", ui.slider(0, 10, 1, o.width, pxs, (w) => set((x) => (x.outline!.width = w))));
    row(borderBox, "Outline gap", ui.slider(-10, 20, 1, o.offset, pxs, (w) => set((x) => (x.outline!.offset = w))));
    ui.color("Outline color", o.color, d.roles.accent, (x, c) => (x.outline!.color = c ?? "accent"));
  }

  // ---------- Corners ----------
  const cornerBox = ui.group("Corners", false);
  const c = now.corners;
  const oneCorner = !CORNERS.some(([k]) => c?.[k] !== undefined) && !d.memo.has(`split:corner:${d.id}`);
  same(cornerBox, "Same on every corner", oneCorner, (on) =>
    set((x) => {
      if (on) d.memo.delete(`split:corner:${d.id}`);
      else d.memo.add(`split:corner:${d.id}`);
      if (!x.corners) return;
      const cur = x.corners ?? {};
      const start = cur.all ?? CORNERS.map(([k]) => cur[k]).find((v) => v !== undefined) ?? d.seen.radius;
      x.corners = on ? { all: start } : Object.fromEntries(CORNERS.map(([k]) => [k, cur[k] ?? start]));
    }, true),
  );
  const putCorner = (k: "all" | (typeof CORNERS)[number][0]) => (x: ElementStyle, v: number | undefined) => (x.corners = drop({ ...x.corners, [k]: v }));
  if (oneCorner) num(cornerBox, "Corners", c?.all, d.seen.radius, 0, ELEMENT_RADIUS_MAX, 1, pxs, putCorner("all"));
  else for (const [k, label] of CORNERS) num(cornerBox, label, c?.[k], c?.all ?? d.seen.radius, 0, ELEMENT_RADIUS_MAX, 1, pxs, putCorner(k));

  // ---------- Shadows ----------
  const shadowBox = ui.group("Shadow", false);
  const list = now.shadows;
  row(shadowBox, "Shadow", ui.select([{ value: "", label: OWN }, { value: "none", label: "No shadow" }, { value: "own", label: "My own shadows" }], list === undefined ? "" : list.length ? "own" : "none", (v) =>
    set((x) => (x.shadows = v === "" ? undefined : v === "none" ? [] : x.shadows?.length ? x.shadows : [newShadow()]), true),
  ));
  (list ?? []).forEach((s, i) => {
    const edit = (fn: (y: Shadow) => void, rebuild = false) => set((x) => fn(x.shadows![i]!), rebuild);
    const head = el("div", { class: "tune-layer-head" });
    head.append(el("strong", {}, `Shadow ${i + 1}`));
    const rm = el("button", { type: "button", class: "tune-link" }, "Remove");
    rm.addEventListener("click", () => set((x) => (x.shadows = x.shadows!.filter((_, j) => j !== i)), true));
    head.append(rm);
    shadowBox.append(head);
    const r = row(shadowBox, "Where it falls", ui.slider(0, 359, 1, s.angle, (v) => `${v}°`, (v) => {
      dial.set(v);
      edit((y) => (y.angle = v));
    }));
    const dial = angleDial(el, s.angle, (v) => {
      const box = r.querySelector<HTMLInputElement>("input.tune-num");
      if (box) box.value = String(v);
      const sl = r.querySelector<HTMLElement & { value: number }>("wa-slider");
      if (sl) sl.value = v;
      edit((y) => (y.angle = v));
    });
    r.prepend(dial.node);
    row(shadowBox, "Distance", ui.slider(0, 60, 1, s.distance, pxs, (v) => edit((y) => (y.distance = v))));
    row(shadowBox, "Softness", ui.slider(0, 80, 1, s.blur, pxs, (v) => edit((y) => (y.blur = v))));
    row(shadowBox, "Spread", ui.slider(-20, 40, 1, s.spread, pxs, (v) => edit((y) => (y.spread = v))));
    row(shadowBox, "Strength", ui.slider(0, 100, 1, Math.round(s.strength * 100), (v) => `${v} %`, (v) => edit((y) => (y.strength = v / 100))));
    ui.color("Shadow color", s.color, "#000000", (x, col) => (x.shadows![i]!.color = col ?? { light: "#000000", dark: "#000000" }));
    row(shadowBox, "Inside the box", ui.checkbox(!!s.inset, (v) => edit((y) => (v ? (y.inset = true) : delete y.inset))));
  });
  if (list?.length && list.length < ELEMENT_SHADOWS_MAX) {
    const add = el("button", { type: "button", class: "pv-btn" }, "Add another shadow");
    add.addEventListener("click", () => set((x) => (x.shadows = [...(x.shadows ?? []), newShadow()]), true));
    shadowBox.append(add);
  }

  // ---------- Spacing ----------
  const spaceBox = ui.group("Spacing", false);
  const p = now.padding;
  const onePad = !PADS.some(([k]) => p?.[k] !== undefined) && !d.memo.has(`split:pad:${d.id}`);
  same(spaceBox, "Same room on every side", onePad, (on) =>
    set((x) => {
      if (on) d.memo.delete(`split:pad:${d.id}`);
      else d.memo.add(`split:pad:${d.id}`);
      if (!x.padding) return;
      const cur = x.padding ?? {};
      x.padding = on ? { all: cur.t ?? cur.l ?? cur.all ?? d.seen.padY } : { t: cur.all ?? d.seen.padY, r: cur.all ?? d.seen.padX, b: cur.all ?? d.seen.padY, l: cur.all ?? d.seen.padX };
    }, true),
  );
  const putPad = (k: "all" | (typeof PADS)[number][0]) => (x: ElementStyle, v: number | undefined) => (x.padding = drop({ ...x.padding, [k]: v }));
  if (onePad) num(spaceBox, "Room inside", p?.all, d.seen.padY, 0, ELEMENT_PAD_MAX, 1, pxs, putPad("all"));
  else for (const [k, label] of PADS) num(spaceBox, `Room inside, ${label.toLowerCase()}`, p?.[k], k === "l" || k === "r" ? d.seen.padX : d.seen.padY, 0, ELEMENT_PAD_MAX, 1, pxs, putPad(k));
  for (const [k, label] of PADS) num(spaceBox, `Room outside, ${label.toLowerCase()}`, now.margin?.[k], 0, 0, ELEMENT_MARGIN_MAX, 1, pxs, (x, v) => (x.margin = drop({ ...x.margin, [k]: v })));

  // ---------- Size ----------
  const sizeBox = ui.group("Size", false);
  const bx = now.box;
  if (d.framed) {
    sizeBox.append(el("p", { class: "tune-note" }, "Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room."));
    if (bx) {
      const back = el("button", { type: "button", class: "tune-link" }, "Clear the old size settings");
      back.addEventListener("click", () => set((x) => delete x.box, true));
      sizeBox.append(back);
    }
  } else {
  const putBox = (fn: (y: NonNullable<ElementStyle["box"]>) => void) => (x: ElementStyle) => {
    const y = { ...x.box };
    fn(y);
    x.box = drop(y);
  };
  const w = bx?.w;
  row(sizeBox, "Width", ui.select([{ value: "", label: OWN }, { value: "auto", label: "As wide as its words" }, { value: "px", label: "Pixels" }, { value: "pct", label: "A share of the space" }], w === undefined ? "" : w === "auto" ? "auto" : "px" in w ? "px" : "pct", (v) =>
    set(putBox((y) => (y.w = v === "" ? undefined : v === "auto" ? "auto" : v === "px" ? { px: Math.max(ELEMENT_WIDTH[0], Math.round(d.seen.width ?? 200)) } : { pct: 100 })), true),
  ));
  if (w && w !== "auto" && "px" in w) row(sizeBox, "Width in pixels", ui.slider(ELEMENT_WIDTH[0], ELEMENT_BOX_MAX, 1, w.px, pxs, (v) => set(putBox((y) => (y.w = { px: v })))));
  if (w && w !== "auto" && "pct" in w) row(sizeBox, "Share", ui.slider(1, 100, 1, w.pct, (v) => `${v} %`, (v) => set(putBox((y) => (y.w = { pct: v })))));
  const h = bx?.h;
  const hs = ui.select([{ value: "", label: OWN }, { value: "auto", label: "As tall as what it holds" }, { value: "px", label: "Pixels" }], h === undefined ? "" : h === "auto" ? "auto" : "px", (v) =>
    set(putBox((y) => (y.h = v === "" ? undefined : v === "auto" ? "auto" : { px: 120 })), true),
  );
  hs.disabled = d.guarded;
  row(sizeBox, "Height", hs);
  if (h && h !== "auto" && !d.guarded) row(sizeBox, "Height in pixels", ui.slider(1, ELEMENT_BOX_MAX, 1, h.px, pxs, (v) => set(putBox((y) => (y.h = { px: v })))));
  num(sizeBox, "Least height", bx?.minH, 0, 0, ELEMENT_BOX_MAX, 1, pxs, (x, v) => putBox((y) => (y.minH = v))(x));
  num(sizeBox, "Most width", bx?.maxW, d.seen.width ?? 600, ELEMENT_WIDTH[0], ELEMENT_BOX_MAX, 1, pxs, (x, v) => putBox((y) => (y.maxW = v))(x));
  sizeBox.append(el("p", { class: "tune-note" }, "On phones nothing runs wider than the screen."));
  }

  // ---------- Effects ----------
  const fx = ui.group("Effects", false);
  // Blur and tilt never touch what holds Jcink's ad or copyright.
  const banned: ElementEffect[] = ["blur", "rotate"];
  for (const [k, e] of Object.entries(ELEMENT_EFFECTS) as [ElementEffect, (typeof ELEMENT_EFFECTS)[ElementEffect]][]) {
    const off = d.guarded && banned.includes(k);
    const neutral = k === "brightness" || k === "contrast" || k === "saturate" ? 100 : 0;
    const turn = k === "rotate" && d.shape;
    const lo = k === "rotate" && !turn ? -TILT_MAX : e.min;
    const hi = k === "rotate" && !turn ? TILT_MAX : e.max;
    num(fx, turn ? "Turn" : e.label, now.effects?.[k], neutral, lo, hi, 1, (v) => `${v} ${e.unit}`, (x, v) => (x.effects = drop({ ...x.effects, [k]: v })), off);
  }
  if (d.guarded) fx.append(el("p", { class: "tune-note" }, "This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut."));
  return fx;
}

const newShadow = (): Shadow => ({ angle: 90, distance: 4, blur: 12, spread: 0, color: { light: "#000000", dark: "#000000" }, strength: 0.2 });

// A round dial: drag the dot or use the arrow keys to say where the shadow falls.
function angleDial(el: StyleUi["el"], start: number, onPick: (deg: number) => void): { node: HTMLElement; set: (deg: number) => void } {
  const node = el("div", { class: "tune-dial", role: "slider", tabindex: "0", "aria-label": "Where the shadow falls", "aria-valuemin": "0", "aria-valuemax": "359" });
  const dot = el("span", { class: "tune-dial-dot", "aria-hidden": "true" });
  node.append(dot);
  let deg = start;
  const set = (v: number) => {
    deg = ((Math.round(v) % 360) + 360) % 360;
    node.setAttribute("aria-valuenow", String(deg));
    node.setAttribute("aria-valuetext", `${deg} degrees`);
    dot.style.transform = `rotate(${deg}deg) translateX(14px)`;
  };
  set(start);
  const fromPointer = (e: PointerEvent) => {
    const r = node.getBoundingClientRect();
    set((Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI);
    onPick(deg);
  };
  node.addEventListener("pointerdown", (e) => {
    node.setPointerCapture(e.pointerId);
    fromPointer(e);
    const move = (m: PointerEvent) => fromPointer(m);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", () => node.removeEventListener("pointermove", move), { once: true });
  });
  node.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") set(deg + step);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") set(deg - step);
    else return;
    e.preventDefault();
    onPick(deg);
  });
  return { node, set };
}

// The few rules these controls need, added once. The site's stylesheet holds the rest of the
// panel's look.
const CSS = [
  ".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",
  ".tune-layer-head strong { flex: 1; font-size: 13px; }",
  ".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",
  ".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",
  ".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",
  ".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }",
].join("\n");
function addCss(): void {
  if (document.getElementById("mw-style-box-css")) return;
  const s = document.createElement("style");
  s.id = "mw-style-box-css";
  s.textContent = CSS;
  document.head.append(s);
}
