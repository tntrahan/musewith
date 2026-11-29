// The capture skin: a Jcink skin that labels every macro's value instead of styling anything.
// Tracey makes it the test board's default for a few minutes. Claude then downloads a handful
// of pages as a guest (scripts/capture-pages.ts). From those pages the mock renderer can rebuild
// any page with any library skin, without a live board.
//
// Each template becomes <mw-tpl n="post_row"> holding <mw-m n="macro">value</mw-m> for every
// documented macro, and <mw-core n="FORUM_ROWS">...</mw-core> for Jcink's core tags.

import catalog from "../../library/jcink/macros.json";
import macrosFile from "../../library/base/macros.json";
import { FIELD_SCOPES, JCINK_TEMPLATES, type MacroScope } from "../checks/macros";
import { buildSkinXml, jcinkDate, type SkinXml } from "../jcink/xml";

// How many custom fields to capture where Jcink resolves them.
export const CAPTURE_FIELDS = 30;

// Never capture these, even as a guest.
const PRIVATE = new Set(["email", "input_IP_ADDRESS", "ip_address"]);

type Catalog = {
  templates: Record<string, { core: string[]; macros: Record<string, unknown> }>;
  wrapper: Record<string, unknown>;
};

function macroList(scope: MacroScope): string[] {
  const c = catalog as unknown as Catalog;
  const names = Object.keys(scope === "wrapper" ? c.wrapper : c.templates[scope]!.macros).filter(
    (n) => n !== "field_#" && !PRIVATE.has(n),
  );
  if (FIELD_SCOPES.includes(scope)) {
    for (let i = 1; i <= CAPTURE_FIELDS; i++) names.push(`field_${i}`);
  }
  return names;
}

function macroBlock(scope: MacroScope): string {
  return macroList(scope)
    .map((n) => `<mw-m n="${n}"><!-- |${n}| --></mw-m>`)
    .join("\n");
}

const CAPTURE_STYLESHEET = `/* Musewith capture skin. Temporary. Labels macro values for the mock renderer. */

body {
  margin: 0;
  padding: 8px;
  font: 14px Arial, sans-serif;
  color: #222222;
  background: #ffffff;
}

a {
  color: #0645ad;
}

table {
  border-collapse: collapse;
}

mw-m,
mw-wrapper {
  display: none;
}
`;

export function buildCaptureSkin(date = new Date()): SkinXml {
  const c = catalog as unknown as Catalog;
  const templates: [string, string][] = JCINK_TEMPLATES.map((t) => {
    const core = c.templates[t]!.core.map((k) => `<mw-core n="${k}"><% ${k} %></mw-core>`).join("\n");
    return [t, `<mw-tpl n="${t}">\n${macroBlock(t)}\n${core}\n</mw-tpl>`];
  });
  const wrapper = [
    "<!DOCTYPE html>",
    "<html>",
    "<head><title><% TITLE %></title><% CSS %></head>",
    "<body>",
    '<mw-slot n="navigation"><% NAVIGATION %></mw-slot>',
    '<mw-slot n="board-header"><% BOARD HEADER %></mw-slot>',
    '<mw-slot n="board"><% BOARD %></mw-slot>',
    '<mw-slot n="skin-selector"><% SKIN_SELECTOR %></mw-slot>',
    '<mw-slot n="copyright"><% COPYRIGHT %></mw-slot>',
    `<mw-wrapper>\n${macroBlock("wrapper")}\n</mw-wrapper>`,
    "</body>",
    "</html>",
  ].join("\n");
  return {
    skinName: "Musewith Capture TEMP",
    date: jcinkDate(date),
    // Jcink rejects a stylesheet that is too short or unusual ("does not appear to have a
    // valid Stylesheet"), so this is a small but ordinary stylesheet.
    stylesheet: CAPTURE_STYLESHEET,
    wrapper,
    macros: (macrosFile as unknown as { macros: [string, string][] }).macros,
    templates,
  };
}

export function buildCaptureSkinXml(date = new Date()): string {
  return buildSkinXml(buildCaptureSkin(date));
}

// Same capture wrapper and templates, but inside a known-good skin: the stylesheet and macros
// of a skin that already imported successfully. Used because Jcink rejected the plain capture
// skin with "does not appear to have a valid Stylesheet".
export function buildCaptureSkinFrom(base: SkinXml, date = new Date()): SkinXml {
  const capture = buildCaptureSkin(date);
  return {
    ...base,
    skinName: capture.skinName,
    date: capture.date,
    stylesheet: base.stylesheet + "\n\nmw-m,\nmw-wrapper {\n  display: none;\n}\n",
    wrapper: capture.wrapper,
    templates: capture.templates,
  };
}
