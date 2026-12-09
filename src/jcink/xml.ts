// Jcink skin XML, in the exact format Jcink's own export writes (CLAUDE.md section 13).
// Raw HTML and CSS inside the tags. No CDATA, no entity escaping. Single-quoted item names.
// The frame uses LF and tabs. Section content keeps its own line endings.
// Matched byte for byte against real exports in reference/ (see src/test/xml.test.ts).

export interface SkinXml {
  skinName: string;
  // Jcink's own format, for example "Saturday 28th of November 2026 08:22:18 PM".
  date: string;
  stylesheet: string;
  wrapper: string;
  // Ordered. Macro keys such as A_POST and their replacement HTML.
  macros: [string, string][];
  // Ordered. Template name (cat_head, post_row, ...) and its HTML.
  templates: [string, string][];
}

const ITEM = /<item name='([^']*)'>([\s\S]*?)<\/item>/g;

function section(xml: string, tag: string): string {
  const open = `<${tag}>`;
  const close = `</${tag}>`;
  const start = xml.indexOf(open);
  const end = xml.indexOf(close, start);
  if (start === -1 || end === -1) throw new Error(`Skin XML has no <${tag}> section`);
  return xml.slice(start + open.length, end);
}

// The frame puts "\n\t\t" before and after the stylesheet and wrapper bodies.
function unpad(body: string): string {
  const pad = "\n\t\t";
  if (!body.startsWith(pad) || !body.endsWith(pad)) throw new Error("Unexpected padding in skin XML");
  return body.slice(pad.length, body.length - pad.length);
}

function items(body: string): [string, string][] {
  return [...body.matchAll(ITEM)].map((m) => [m[1]!, m[2]!]);
}

export function parseSkinXml(xml: string): SkinXml {
  const nameMatch = /<skinname>([\s\S]*?)<\/skinname>/.exec(xml);
  const dateMatch = /<date>([\s\S]*?)<\/date>/.exec(xml);
  return {
    skinName: nameMatch?.[1] ?? "",
    date: dateMatch?.[1] ?? "",
    stylesheet: unpad(section(xml, "stylesheet")),
    wrapper: unpad(section(xml, "wrappers")),
    macros: items(section(xml, "macros")),
    templates: items(section(xml, "templates")),
  };
}

function itemTag(name: string, body: string): string {
  if (name.includes("'")) throw new Error(`Item name cannot contain a quote: ${name}`);
  if (body.includes("</item>")) throw new Error(`Item ${name} contains "</item>", which would break the XML`);
  return `<item name='${name}'>${body}</item>`;
}

export function buildSkinXml(skin: SkinXml): string {
  const macros = skin.macros.map(([k, v]) => itemTag(k, v)).join("\n\t\t\t");
  const templates = skin.templates.map(([k, v]) => itemTag(k, v)).join("\n ");
  return (
    `<?xml version="1.0"?>\n\t\t<skin>\n\n` +
    `\t\t<skinname>${skin.skinName}</skinname>\n` +
    `\t\t<date>${skin.date}</date>\n\n` +
    `\t\t<stylesheet>\n\t\t${skin.stylesheet}\n\t\t</stylesheet>\n\n` +
    `\t\t<wrappers>\n\t\t${skin.wrapper}\n\t\t</wrappers>\n\n` +
    `\t\t<macros>\n\t\t${macros}\n\t\t\t\n\t\t</macros>\n\n` +
    `\t\t<templates>\n\t\t ${templates}\n\n\t\t</templates>\n\t\t\n\t\t</skin>`
  );
}

// A templates-only skin file, for imports that drop the templates (CLAUDE.md section 13).
// Jcink's own frame for one, matched byte for byte to its default templates file
// (reference/jcink-default/default-templates-1.0.1.xml): no date, no other sections.
export function buildTemplatesXml(skinName: string, templates: [string, string][]): string {
  const items = templates.map(([k, v]) => itemTag(k, v)).join("\n ");
  return `<?xml version="1.0"?>\n\t\t<skin>\n\n\t\t<skinname>${skinName}</skinname>\n\n\t\t<templates>\n\t\t ${items}\n\n\t\t</templates>\n\t\t\t\t\n\t\t</skin>`;
}

// Jcink's date style: "Saturday 28th of November 2026 08:22:18 PM".
export function jcinkDate(d: Date): string {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const n = d.getUTCDate();
  const suffix = n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th";
  const h24 = d.getUTCHours();
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const pad = (x: number) => String(x).padStart(2, "0");
  return `${days[d.getUTCDay()]} ${n}${suffix} of ${months[d.getUTCMonth()]} ${d.getUTCFullYear()} ${pad(h12)}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} ${h24 < 12 ? "AM" : "PM"}`;
}
