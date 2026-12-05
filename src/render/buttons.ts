// Jcink's buttons: words, an emoji, or both, per button (Tracey, 2026-11-30, CLAUDE.md
// section 13, "Buttons and links").
//
// The skin macros (library/base/macros.json) print each button, like A_REPLY as
// <div class='button-large'>Add Reply</div>. The paid skin swaps in the buyer's version of each
// macro (skinMacros). The sample pages were captured with the original macros, so the mock
// board and the preview swap the same strings in the page (swapButtons). One function draws the
// button for all three, so they always match.
//
// An emoji-only button keeps its words for screen readers in a visually hidden span.
// data-mw-btn names the button, so scripts never depend on its words.
// Browser safe: no zod, no Node.

import { BUTTONS, BUTTON_IDS, isButtonEmoji, type ButtonId } from "../spec/sections";

export interface ButtonLook {
  show: "words" | "emoji" | "both";
  words?: string;
  emoji?: string;
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// The macro as Foundation and the captures have it.
export function originalButton(id: ButtonId): string {
  const b = BUTTONS[id];
  return b.size === "large" ? `<div class='button-large${id === "closed" ? " closed" : ""}'>${b.label}</div>` : `<span class='button-small'>${b.label}</span>`;
}

// The buyer's version. No setting, or plain words that match Jcink's label, keeps the original.
export function buttonHtml(id: ButtonId, look: ButtonLook | undefined): string {
  const b = BUTTONS[id];
  const words = escape(look?.words?.trim() || b.label);
  const emoji = look?.emoji?.trim();
  const show = look && emoji && isButtonEmoji(emoji) ? look.show : "words";
  if (show === "words" && words === b.label) return originalButton(id);
  const tag = b.size === "large" ? "div" : "span";
  const cls = [b.size === "large" ? "button-large" : "button-small", id === "closed" ? "closed" : "", "mw-btn", show === "emoji" ? "mw-btn-emoji" : ""].filter(Boolean).join(" ");
  const icon = show === "words" ? "" : `<span class='mw-btn-icon' aria-hidden='true'>${escape(emoji!)}</span>`;
  const text = show === "emoji" ? `<span class='mw-btn-sr'>${words}</span>` : show === "both" ? ` <span class='mw-btn-words'>${words}</span>` : words;
  return `<${tag} class='${cls}' data-mw-btn='${id}'>${icon}${text}</${tag}>`;
}

// The skin's macros with the buyer's buttons swapped in.
export function skinMacros(base: [string, string][], buttons: Partial<Record<ButtonId, ButtonLook>> | undefined): [string, string][] {
  if (!buttons) return base;
  const byMacro = new Map<string, string>();
  for (const id of BUTTON_IDS) for (const m of BUTTONS[id].macros) byMacro.set(m, buttonHtml(id, buttons[id]));
  return base.map(([k, v]) => [k, byMacro.has(k) && v === originalButton(byMacroId(k)!) ? byMacro.get(k)! : v]);
}

function byMacroId(macro: string): ButtonId | undefined {
  return BUTTON_IDS.find((id) => (BUTTONS[id].macros as readonly string[]).includes(macro));
}

// A captured or composed page with the buyer's buttons in place of the original macros.
export function swapButtons(html: string, buttons: Partial<Record<ButtonId, ButtonLook>> | undefined): string {
  if (!buttons) return html;
  for (const id of BUTTON_IDS) {
    const next = buttonHtml(id, buttons[id]);
    const was = originalButton(id);
    if (next !== was) html = replaceOriginal(html, was, next);
  }
  return html;
}

// Pages read through a browser parser print attributes in double quotes, so match both.
function replaceOriginal(html: string, was: string, next: string): string {
  return html.split(was).join(next).split(was.replace(/'/g, '"')).join(next);
}

// The same swap, read from a built skin's macros (the mock board gets a skin, not a spec).
export function swapButtonsFromMacros(html: string, macros: [string, string][]): string {
  const values = new Map(macros);
  for (const id of BUTTON_IDS) {
    const was = originalButton(id);
    const next = values.get(BUTTONS[id].macros[0]);
    if (next !== undefined && next !== was) html = replaceOriginal(html, was, next);
  }
  return html;
}
