// The color picker for the fine-tune panel (Tracey, 2026-12-05: the browser's own color box
// is too plain for choosing a palette).
//
// A swatch button that opens an inline panel below it (no floating popover, so it works the
// same on phones). The panel holds:
//   - a shade square (saturation left to right, brightness top to bottom) and a hue strip,
//     both draggable with a pointer and movable with the arrow keys
//   - a hex box
//   - lighter and darker steps of the current color (CIELAB lightness, hue kept)
//   - the skin's own colors and the brief's mood colors, to reuse with one tap
//   - a contrast readout against a partner color, when the control has one
//   - the screen eyedropper, where the browser offers it
// Every path ends in a valid #rrggbb. Browser code only: no zod, no Node.

import { contrastRatio, hexToLab, labToHex } from "../color/color";

export interface PickerOptions {
  label: string;
  value: string;
  onInput(hex: string): void;
  // Colors to offer for reuse: the skin's palette for this theme.
  palette?: () => { label: string; hex: string }[];
  // A color this one is read against (text on its background), for the contrast readout.
  against?: () => { label: string; hex: string } | undefined;
  // Called when the panel opens (the builder shows where the color is used).
  onOpen?: () => void;
}

const HEX = /^#[0-9a-f]{6}$/;
export const isHex = (v: string) => HEX.test(v);

// Six-digit hex from #rgb, #rrggbb or bare digits. Null when it is not a color.
export function normalizeHex(v: string): string | null {
  let s = v.trim().toLowerCase();
  if (!s.startsWith("#")) s = `#${s}`;
  if (/^#[0-9a-f]{3}$/.test(s)) s = `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`;
  return HEX.test(s) ? s : null;
}

// HSV, hue 0 to 360, saturation and value 0 to 1.
export function hexToHsv(hex: string): { h: number; s: number; v: number } {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max ? d / max : 0, v: max };
}

export function hsvToHex(h: number, s: number, v: number): string {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255);
  };
  return `#${[f(5), f(3), f(1)].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
}

// Lighter and darker steps of a color: same hue and chroma, lightness spread from 15 to 92.
export function shades(hex: string, count = 7): string[] {
  const lab = hexToLab(hex);
  return Array.from({ length: count }, (_x, i) => labToHex({ ...lab, l: 92 - (77 * i) / (count - 1) }));
}

// The mood colors the buyer picked on the brief page, kept in this browser.
function briefColors(): string[] {
  try {
    const raw = localStorage.getItem("musewith-brief");
    const list = raw ? (JSON.parse(raw) as { palette?: unknown }).palette : [];
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === "string" && isHex(x)).slice(0, 12) : [];
  } catch {
    return [];
  }
}

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
};

let openOne: (() => void) | null = null;

export function colorPicker(o: PickerOptions): HTMLElement {
  let hex = normalizeHex(o.value) ?? "#000000";
  let hsv = hexToHsv(hex);
  const root = make("div", { class: "cp" });
  const button = make("button", { type: "button", class: "cp-button", "aria-expanded": "false", "aria-label": `${o.label}: ${hex}. Change color` });
  const chip = make("span", { class: "cp-chip", "aria-hidden": "true" });
  const code = make("span", { class: "cp-code" });
  button.append(chip, code);
  const panel = make("div", { class: "cp-panel", role: "group", "aria-label": `${o.label} color` });
  panel.hidden = true;
  root.append(button, panel);

  const square = make("div", { class: "cp-square", role: "slider", tabindex: "0", "aria-label": "Shade: left to right is color strength, top to bottom is brightness" });
  const dot = make("span", { class: "cp-dot", "aria-hidden": "true" });
  square.append(dot);
  const hue = make("input", { type: "range", min: "0", max: "359", step: "1", class: "cp-hue", "aria-label": "Hue" });
  const hexIn = make("input", { type: "text", class: "cp-hex", maxlength: "7", spellcheck: "false", autocomplete: "off", "aria-label": "Hex code" });
  const tools = make("div", { class: "cp-tools" });
  tools.append(hexIn);
  const Dropper = (window as unknown as { EyeDropper?: new () => { open(): Promise<{ sRGBHex: string }> } }).EyeDropper;
  if (Dropper) {
    const pick = make("button", { type: "button", class: "cp-small" }, "Pick from screen");
    pick.addEventListener("click", () => {
      new Dropper()
        .open()
        .then((r) => {
          const v = normalizeHex(r.sRGBHex);
          if (v) set(v);
        })
        .catch(() => {});
    });
    tools.append(pick);
  }
  const shadeRow = make("div", { class: "cp-swatches", role: "list", "aria-label": "Lighter and darker" });
  const reuse = make("div", { class: "cp-reuse" });
  const readout = make("p", { class: "cp-contrast", "aria-live": "polite" });
  const done = make("button", { type: "button", class: "cp-small cp-done" }, "Done");
  panel.append(square, hue, tools, make("p", { class: "cp-head" }, "Lighter and darker"), shadeRow, reuse, readout, done);

  const swatch = (c: string, label: string) => {
    const b = make("button", { type: "button", class: "cp-swatch", role: "listitem", title: `${label} ${c}`, "aria-label": `${label} ${c}` });
    b.style.background = c;
    if (c === hex) b.setAttribute("aria-current", "true");
    b.addEventListener("click", () => set(c));
    return b;
  };

  function draw(fromHue = false): void {
    chip.style.background = hex;
    code.textContent = hex;
    button.setAttribute("aria-label", `${o.label}: ${hex}. Change color`);
    square.style.background = `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hsvToHex(hsv.h, 1, 1)})`;
    dot.style.left = `${hsv.s * 100}%`;
    dot.style.top = `${(1 - hsv.v) * 100}%`;
    dot.style.background = hex;
    square.setAttribute("aria-valuetext", `${Math.round(hsv.s * 100)}% strength, ${Math.round(hsv.v * 100)}% brightness`);
    if (!fromHue) hue.value = String(Math.round(hsv.h));
    if (document.activeElement !== hexIn) hexIn.value = hex;
    shadeRow.replaceChildren(...shades(hex).map((c, i) => swatch(c, i < 3 ? "Lighter" : i > 3 ? "Darker" : "Middle")));
    const partner = o.against?.();
    if (partner) {
      const r = contrastRatio(hex, partner.hex);
      readout.textContent = `Against ${partner.label}: ${r.toFixed(1)} to 1. ${r >= 4.5 ? "Easy to read." : r >= 3 ? "Fine for big text only." : "Hard to read."}`;
      readout.className = `cp-contrast ${r >= 4.5 ? "cp-ok" : "cp-low"}`;
    } else readout.textContent = "";
  }

  function set(next: string, keepHsv?: { h: number; s: number; v: number }): void {
    hex = next;
    hsv = keepHsv ?? hexToHsv(next);
    draw(!!keepHsv);
    o.onInput(hex);
  }

  function fillReuse(): void {
    reuse.replaceChildren();
    const groups: [string, { label: string; hex: string }[]][] = [
      ["Your skin's colors", o.palette?.() ?? []],
      ["Your mood colors", briefColors().map((c) => ({ label: "Mood color", hex: c }))],
    ];
    for (const [title, list] of groups) {
      const seen = new Set<string>();
      const unique = list.flatMap((x) => {
        const c = normalizeHex(x.hex);
        if (!c || seen.has(c)) return [];
        seen.add(c);
        return [{ label: x.label, hex: c }];
      });
      if (!unique.length) continue;
      const row = make("div", { class: "cp-swatches", role: "list", "aria-label": title });
      row.append(...unique.map((x) => swatch(x.hex, x.label)));
      reuse.append(make("p", { class: "cp-head" }, title), row);
    }
  }

  const fromPoint = (e: PointerEvent) => {
    const r = square.getBoundingClientRect();
    const s = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const v = 1 - Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    const keep = { h: hsv.h, s, v };
    set(hsvToHex(keep.h, s, v), keep);
  };
  square.addEventListener("pointerdown", (e) => {
    square.setPointerCapture(e.pointerId);
    fromPoint(e);
  });
  square.addEventListener("pointermove", (e) => {
    if (square.hasPointerCapture(e.pointerId)) fromPoint(e);
  });
  square.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 0.1 : 0.02;
    const keep = { ...hsv };
    if (e.key === "ArrowLeft") keep.s = Math.max(0, keep.s - step);
    else if (e.key === "ArrowRight") keep.s = Math.min(1, keep.s + step);
    else if (e.key === "ArrowUp") keep.v = Math.min(1, keep.v + step);
    else if (e.key === "ArrowDown") keep.v = Math.max(0, keep.v - step);
    else return;
    e.preventDefault();
    set(hsvToHex(keep.h, keep.s, keep.v), keep);
  });
  hue.addEventListener("input", () => {
    const keep = { ...hsv, h: Number(hue.value) };
    set(hsvToHex(keep.h, keep.s, keep.v), keep);
  });
  hexIn.addEventListener("input", () => {
    const v = normalizeHex(hexIn.value);
    hexIn.setAttribute("aria-invalid", v ? "false" : "true");
    if (v && v !== hex) set(v);
  });
  hexIn.addEventListener("blur", () => {
    hexIn.value = hex;
    hexIn.setAttribute("aria-invalid", "false");
  });

  const close = () => {
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    if (openOne === close) openOne = null;
  };
  button.addEventListener("click", () => {
    if (!panel.hidden) return close();
    openOne?.();
    openOne = close;
    fillReuse();
    draw();
    panel.hidden = false;
    button.setAttribute("aria-expanded", "true");
    o.onOpen?.();
  });
  done.addEventListener("click", () => {
    close();
    button.focus();
  });
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      close();
      button.focus();
    }
  });
  draw();
  return root;
}
