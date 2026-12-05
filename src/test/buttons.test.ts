// Jcink's buttons: words, emoji or both, per button (src/render/buttons.ts).
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { buttonHtml, originalButton, skinMacros, swapButtons, swapButtonsFromMacros } from "../render/buttons";
import { BUTTONS, BUTTON_IDS } from "../spec/sections";
import { parseThemeSpec } from "../spec/schema";
import { renderJcinkSkin } from "../render/jcink";

const base = (JSON.parse(fs.readFileSync("library/base/macros.json", "utf8")) as { macros: [string, string][] }).macros;

describe("buttons", () => {
  it("knows every button macro exactly as the skin ships it", () => {
    const values = new Map(base);
    for (const id of BUTTON_IDS) for (const m of BUTTONS[id].macros) expect(values.get(m), m).toBe(originalButton(id));
  });

  it("keeps the original when nothing changes", () => {
    for (const id of BUTTON_IDS) {
      expect(buttonHtml(id, undefined)).toBe(originalButton(id));
      expect(buttonHtml(id, { show: "words" })).toBe(originalButton(id));
      // Emoji asked for but none given: words.
      expect(buttonHtml(id, { show: "emoji" })).toBe(originalButton(id));
    }
    expect(skinMacros(base, undefined)).toBe(base);
    expect(skinMacros(base, {})).toEqual(base);
  });

  it("draws words, emoji and both", () => {
    expect(buttonHtml("quote", { show: "words", words: "Cite" })).toBe("<span class='button-small mw-btn' data-mw-btn='quote'>Cite</span>");
    const both = buttonHtml("reply", { show: "both", emoji: "✒️" });
    expect(both).toBe("<div class='button-large mw-btn' data-mw-btn='reply'><span class='mw-btn-icon' aria-hidden='true'>✒️</span> <span class='mw-btn-words'>Add Reply</span></div>");
    // Emoji only keeps the words for screen readers.
    const only = buttonHtml("closed", { show: "emoji", emoji: "🔒" });
    expect(only).toContain("class='button-large closed mw-btn mw-btn-emoji'");
    expect(only).toContain("<span class='mw-btn-sr'>Closed</span>");
  });

  it("escapes the buyer's words and refuses markup in emoji", () => {
    expect(buttonHtml("pm", { show: "words", words: `Tom & "Jerry's"` })).toContain("Tom &amp; &quot;Jerry&#39;s&quot;");
    expect(buttonHtml("pm", { show: "emoji", emoji: "<b>" })).toBe(originalButton("pm"));
  });

  it("swaps the same buttons in the paid skin and in captured pages", () => {
    const spec = parseThemeSpec(JSON.parse(fs.readFileSync("library/specs/blocks-custom.json", "utf8")));
    const { skin } = renderJcinkSkin(spec);
    const macros = new Map(skin.macros);
    expect(macros.get("A_REPLY")).toBe(buttonHtml("reply", spec.tokens.buttons!.reply));
    expect(macros.get("A_POST")).toBe(buttonHtml("newTopic", spec.tokens.buttons!.newTopic));
    expect(macros.get("A_POLL")).toBe(originalButton("poll"));
    const page = fs.readFileSync("reference/captures/topic.html", "utf8");
    const a = swapButtons(page, spec.tokens.buttons);
    expect(a).toBe(swapButtonsFromMacros(page, skin.macros));
    expect(a).not.toContain(originalButton("reply"));
    expect(a).toContain("data-mw-btn='reply'");
    // Pages read through a browser parser carry double quotes.
    const dq = originalButton("reply").replace(/'/g, '"');
    expect(swapButtons(`<p>${dq}</p>`, spec.tokens.buttons)).toBe(`<p>${buttonHtml("reply", spec.tokens.buttons!.reply)}</p>`);
  });

  it("refuses bad settings in the spec", () => {
    const spec = JSON.parse(fs.readFileSync("library/specs/blocks-custom.json", "utf8"));
    for (const bad of [{ show: "emoji", emoji: "a b" }, { show: "words", words: "<script>" }, { show: "loud" }, { show: "words", extra: 1 }]) {
      spec.tokens.buttons = { reply: bad };
      expect(() => parseThemeSpec(spec), JSON.stringify(bad)).toThrow();
    }
    spec.tokens.buttons = { nope: { show: "words" } };
    expect(() => parseThemeSpec(spec)).toThrow();
  });
});
