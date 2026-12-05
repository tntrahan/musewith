// The library's own placeholders, filled in when a skin is built.
// They use {{ }} so they never clash with Jcink's <!-- |macro| --> and <% TAG %> syntax.
//
//   {{board.name}}  {{board.tagline}}    buyer's text, HTML-escaped
//   {{field:pronouns}}                   the buyer's field macro, like <!-- |field_3| -->, or nothing
//   {{fieldlink:tracker}}                a hidden source for a link whose address is a custom field.
//                                        Put it inside <a data-mw-link>. The base script copies the
//                                        field's text into href, so field output never sits in an attribute.
//   {{#if field:pronouns}} ... {{/if}}   keep the block only when the field is mapped. The block's
//                                        first element gets data-mw-empty-group, so it also hides
//                                        on the board when every field value in it is blank.
//   {{#if board.tagline}} ... {{/if}}    keep the block only when the text is not empty
//   {{#if image:header}} ... {{/if}}     keep the block only when the buyer gave that image
//   {{raw:name}}                         renderer-supplied content (wrapper slots, scripts), not escaped
//   {{#if raw:name}} ... {{/if}}         keep the block only when that content is not empty
//   {{#if field:age|field:location}}     "|" means either: keep the block when any of them is true
//   {{#unless field:alias}} ... {{/unless}}  the opposite: keep the block only when it is false
//   Blocks may nest.
//
// Unknown placeholders throw, so typos fail loudly instead of shipping.

import type { ThemeSpec } from "../spec/schema";

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fieldMacro(spec: ThemeSpec, role: string): string | null {
  const n = spec.fields[role];
  return n ? `<!-- |field_${n}| -->` : null;
}

function rawValue(raw: Record<string, string>, key: string): string {
  const name = key.slice(4);
  if (!(name in raw)) throw new Error(`Missing renderer value {{${key}}}`);
  return raw[name]!;
}

function truthy(spec: ThemeSpec, raw: Record<string, string>, key: string): boolean {
  if (key.includes("|")) return key.split("|").some((k) => truthy(spec, raw, k));
  if (key.startsWith("raw:")) return rawValue(raw, key).trim() !== "";
  if (key.startsWith("field:")) return fieldMacro(spec, key.slice(6)) !== null;
  if (key === "board.tagline") return spec.board.tagline.trim() !== "";
  if (key === "board.name") return true;
  if (key.startsWith("image:")) {
    const name = key.slice(6);
    if (name !== "header" && name !== "background") throw new Error(`Unknown image {{#if ${key}}}`);
    return Boolean(spec.images[name]);
  }
  throw new Error(`Unknown condition {{#if ${key}}}`);
}

export function fillTemplate(source: string, spec: ThemeSpec, raw: Record<string, string> = {}): string {
  // Conditional blocks first, innermost first, so blocks can nest.
  const innermost = /\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g;
  let out = source;
  for (let prev = ""; prev !== out; ) {
    prev = out;
    out = out.replace(innermost, (_m, kind: string, key: string, body: string) => {
      if (truthy(spec, raw, key) !== (kind === "if")) return "";
      // A kept field block is a group: the element it opens with hides when every field
      // value inside comes out empty (base.js, "Empty fields"). Tracey, 2026-12-05: labels
      // with no value look like a mistake.
      if (kind === "if" && key.split("|").every((k) => k.startsWith("field:"))) {
        return body.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/, "$1 data-mw-empty-group");
      }
      return body;
    });
  }
  out = out.replace(/\{\{([\w:.-]+)\}\}/g, (_m, key: string) => {
    if (key.startsWith("raw:")) return rawValue(raw, key);
    if (key === "board.name") return escapeHtml(spec.board.name);
    if (key === "board.tagline") return escapeHtml(spec.board.tagline);
    // Field values are wrapped so the base script can tell when a member left one blank.
    // The wrapper takes no room of its own (display: contents in base.css).
    if (key.startsWith("field:")) {
      const macro = fieldMacro(spec, key.slice(6));
      return macro ? `<span class="mw-fv" data-mw-empty>${macro}</span>` : "";
    }
    if (key.startsWith("fieldlink:")) {
      const macro = fieldMacro(spec, key.slice(10));
      return macro ? `<span class="mw-link-src" data-mw-empty hidden>${macro}</span>` : "";
    }
    throw new Error(`Unknown placeholder {{${key}}}`);
  });
  // Scripts can legitimately contain "}}", so only look for leftover openers.
  if (/\{\{[#/]?[\w:.-]/.test(out)) throw new Error("Unclosed or malformed placeholder left in template");
  return out;
}
