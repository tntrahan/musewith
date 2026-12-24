// Free Lite Edits: the engine behind musewith.app/templates/<type>/<name>/edit/.
//
// A visitor changes a free template's colors, fonts and image frames, and deletes pieces
// they don't want. Everything runs in their browser. No AI, no server.
//
// The template's own text is the source. Every edit works on that text directly. The page is
// never rebuilt from a browser DOM, since that would scramble [dohtml], spacing and comments.
// The output is always recomputed from the untouched original plus the visitor's choices,
// so Reset is just "no choices".
//
// What a template allows lives in its edit map, templates/<type>/<name>/lite.json (LiteMap
// below). Colors need no map: they come from the variable block at the top of the style.
//
// This file must stay browser-safe: no Node imports, no zod.

// ---------- The edit map (lite.json) ----------

export interface LiteFont {
  // What the visitor sees, like "Name and headings".
  label: string;
  // The family the template uses now, exactly as written in its style, like "Fraunces".
  family: string;
}

export interface LiteImage {
  label: string;
  // The CSS rule that sizes the frame, like ".pr-hearthside__img".
  selector: string;
  // Frames that fill the post's width have no width setting. Give the post's width here
  // so the "best size" label can still say it.
  fullWidth?: number;
  // Smallest and largest sizes in px. Leave width out for full-width frames.
  width?: [number, number];
  height: [number, number];
  // The upload size is this many times the frame (2 for sharp portraits on phones).
  labelScale?: number;
  // Extra properties that follow the width, like an arch: "{half}px {half}px 6px 6px".
  // {half} is half the width.
  follow?: Record<string, string>;
  // Square frames: one Size slider sets the width and the height together.
  square?: boolean;
}

export interface LitePiece {
  label: string;
  // The element's class. With nth, the nth element (from 0) that has it.
  class?: string;
  nth?: number;
  // Or: inside the element with this class, the nth child element with this tag.
  inside?: string;
  tag?: string;
}

export interface LiteMap {
  fonts: LiteFont[];
  images: LiteImage[];
  pieces: LitePiece[];
}

// ---------- The visitor's choices ----------

export type Focus = "top" | "center" | "bottom";

export interface LiteState {
  // Variable name (like "--hs-cream") to a hex color.
  colors: Record<string, string>;
  // Original family to the new family.
  fonts: Record<string, string>;
  // Image index to its new size and focus.
  images: Record<number, { width?: number; height?: number; focus?: Focus }>;
  // Piece indexes to delete.
  deleted: number[];
  // Strip the instruction comments from the output. On by default.
  stripNotes: boolean;
}

export function emptyState(): LiteState {
  return { colors: {}, fonts: {}, images: {}, deleted: [], stripNotes: true };
}

// ---------- Reading the template ----------

export interface ColorVar {
  name: string;
  value: string;
  label: string;
}

// The template's style block: the text between <style> and </style>.
function styleRange(src: string): [number, number] | null {
  const a = src.search(/<style[^>]*>/i);
  if (a < 0) return null;
  const open = src.indexOf(">", a) + 1;
  const close = src.indexOf("</style>", open);
  return close < 0 ? null : [open, close];
}

// The colors a visitor can change: each "--name: #hex; /* label */" line in the style.
export function readColors(src: string): ColorVar[] {
  const r = styleRange(src);
  if (!r) return [];
  const css = src.slice(r[0], r[1]);
  const out: ColorVar[] = [];
  const re = /(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\s*;[ \t]*\/\*\s*([^*]*?)\s*\*\//g;
  // A name set twice (Evergreen's holiday colors) gets "@2" on its second line, so each
  // line is its own choice.
  const seen: Record<string, number> = {};
  for (let m = re.exec(css); m; m = re.exec(css)) {
    const n = (seen[m[1]!] = (seen[m[1]!] ?? 0) + 1);
    out.push({ name: n === 1 ? m[1]! : `${m[1]}@${n}`, value: m[2]!.toLowerCase(), label: m[3]! });
  }
  return out;
}

// Finds one CSS rule's body by its exact selector. Media blocks are searched too.
// Returns [bodyStart, bodyEnd] offsets into css (between the braces), for every match.
function ruleBodies(css: string, selector: string): { start: number; end: number; media: boolean }[] {
  const out: { start: number; end: number; media: boolean }[] = [];
  let depth = 0;
  let mediaDepth = -1;
  let segStart = 0;
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (ch === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end < 0 ? css.length : end + 1;
      segStart = i + 1;
      continue;
    }
    if (ch === "{") {
      const head = css.slice(segStart, i).replace(/\/\*[\s\S]*?\*\//g, "").trim();
      if (head.startsWith("@")) {
        if (/^@media/.test(head)) mediaDepth = depth;
        depth++;
        segStart = i + 1;
        continue;
      }
      const close = css.indexOf("}", i);
      if (head === selector) out.push({ start: i + 1, end: close, media: mediaDepth >= 0 });
      i = close;
      segStart = i + 1;
      continue;
    }
    if (ch === "}") {
      depth--;
      if (depth === mediaDepth) mediaDepth = -1;
      segStart = i + 1;
    }
  }
  return out;
}

function readDecl(body: string, prop: string): string | null {
  const m = body.match(new RegExp(`(?:^|[;{\\s])${prop}\\s*:\\s*([^;]+)`));
  return m ? m[1]!.trim() : null;
}

function setDecl(body: string, prop: string, value: string): string {
  const re = new RegExp(`((?:^|[;{\\s])${prop}\\s*:\\s*)([^;]+)`);
  if (re.test(body)) return body.replace(re, `$1${value}`);
  const trimmed = body.replace(/\s+$/, "");
  const sep = trimmed.endsWith(";") || !trimmed.trim() ? "" : ";";
  return `${trimmed}${sep} ${prop}: ${value}; `;
}

const px = (v: string | null): number | null => {
  const m = v?.match(/^(\d+(?:\.\d+)?)px$/);
  return m ? Number(m[1]) : null;
};

export interface ImageNow {
  width: number | null;
  height: number | null;
}

// The frame's size now, from its main (not phone) rule.
export function readImage(src: string, img: LiteImage): ImageNow {
  const r = styleRange(src);
  if (!r) return { width: null, height: null };
  const css = src.slice(r[0], r[1]);
  const main = ruleBodies(css, img.selector).find((b) => !b.media);
  if (!main) return { width: null, height: null };
  const body = css.slice(main.start, main.end);
  return { width: px(readDecl(body, "width")), height: px(readDecl(body, "height")) };
}

// ---------- Finding elements in the markup ----------

// Where an element sits in the source: from "<" of its start tag to the end of its end tag.
// Works on the hand-written template markup: no unclosed tags except void ones.
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

interface Tag {
  name: string;
  start: number;
  end: number;
  close: boolean;
  self: boolean;
  attrs: string;
}

function* tags(src: string, from: number): Generator<Tag> {
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g;
  re.lastIndex = from;
  for (let m = re.exec(src); m; m = re.exec(src)) {
    if (m[0].startsWith("<!--")) continue;
    const name = m[2]!.toLowerCase();
    if (name === "style" || name === "script") {
      // Skip their contents.
      const endTag = src.toLowerCase().indexOf(`</${name}>`, re.lastIndex);
      if (!m[1] && endTag >= 0) {
        yield { name, start: m.index, end: endTag + name.length + 3, close: false, self: true, attrs: m[3]! };
        re.lastIndex = endTag + name.length + 3;
        continue;
      }
    }
    yield { name, start: m.index, end: m.index + m[0].length, close: !!m[1], self: !!m[4] || VOID.has(name), attrs: m[3]! };
  }
}

function hasClass(attrs: string, cls: string): boolean {
  const m = attrs.match(/\bclass\s*=\s*("([^"]*)"|'([^']*)')/);
  const list = (m?.[2] ?? m?.[3] ?? "").split(/\s+/);
  return list.includes(cls);
}

// The end of the element whose start tag is t.
function elementEnd(src: string, t: Tag): number {
  if (t.self) return t.end;
  let depth = 0;
  for (const x of tags(src, t.start)) {
    if (x.self) continue;
    if (x.name !== t.name) continue;
    depth += x.close ? -1 : 1;
    if (depth === 0) return x.end;
  }
  return src.length;
}

// Where the markup starts: after the style block, so class names in CSS are never matched.
function markupStart(src: string): number {
  const r = styleRange(src);
  return r ? r[1] : 0;
}

export function pieceRange(src: string, p: LitePiece): [number, number] | null {
  const from = markupStart(src);
  if (p.class) {
    let seen = 0;
    for (const t of tags(src, from)) {
      if (t.close || !hasClass(t.attrs, p.class)) continue;
      if (seen++ === (p.nth ?? 0)) return [t.start, elementEnd(src, t)];
    }
    return null;
  }
  if (p.inside && p.tag) {
    for (const t of tags(src, from)) {
      if (t.close || !hasClass(t.attrs, p.inside)) continue;
      const end = elementEnd(src, t);
      let depth = 0;
      let seen = 0;
      for (const x of tags(src, t.end)) {
        if (x.start >= end) break;
        if (depth === 0 && !x.close && x.name === p.tag.toLowerCase()) {
          if (seen++ === (p.nth ?? 0)) return [x.start, elementEnd(src, x)];
        }
        if (!x.self) depth += x.close ? -1 : 1;
      }
      return null;
    }
  }
  return null;
}

// Grows a range to take the whole line(s), and the comment lines right above it.
function widen(src: string, [a, b]: [number, number]): [number, number] {
  let start = a;
  // Back to the line start, if only spaces sit before the element.
  const lineStart = src.lastIndexOf("\n", start - 1) + 1;
  if (!src.slice(lineStart, start).trim()) start = lineStart;
  // Comments directly above (only whitespace between).
  for (;;) {
    const c = src.lastIndexOf("<!--", start - 1);
    if (c < 0) break;
    const ls = src.lastIndexOf("\n", c - 1) + 1;
    const chunk = src.slice(ls, start);
    // One whole comment on its own line(s), nothing else.
    if (!/^[ \t]*<!--[\s\S]*?-->[ \t]*\n$/.test(chunk) || chunk.indexOf("-->") !== chunk.lastIndexOf("-->")) break;
    start = ls;
  }
  let end = b;
  const lineEnd = src.indexOf("\n", end);
  if (lineEnd >= 0 && !src.slice(end, lineEnd).trim()) end = lineEnd + 1;
  return [start, end];
}

// ---------- Making the output ----------

function quote(name: string): string {
  return `'${name.replace(/'/g, "")}'`;
}

// Rewrites the Google Fonts import: unchanged families keep their exact request, new ones
// ask for the family alone (Google rejects the whole link if a listed weight is missing).
function rewriteImport(css: string, fonts: Record<string, string>): string {
  return css.replace(/@import url\((['"])(https:\/\/fonts\.googleapis\.com\/css2\?[^'"]+)\1\);?/, (_all, q: string, url: string) => {
    const [base, query] = url.split("?") as [string, string];
    const parts = query.split("&");
    const families: string[] = [];
    const rest: string[] = [];
    for (const p of parts) (p.startsWith("family=") ? families : rest).push(p);
    const seen = new Set<string>();
    const next: string[] = [];
    for (const f of families) {
      const name = decodeURIComponent(f.slice(7).split(":")[0]!.replace(/\+/g, " "));
      const to = fonts[name];
      const fam = to && to !== name ? `family=${to.replace(/ /g, "+")}` : f;
      const key = fam.split(":")[0]!;
      if (seen.has(key)) continue;
      seen.add(key);
      next.push(fam);
    }
    return `@import url(${q}${base}?${[...next, ...rest].join("&")}${q});`;
  });
}

function applyCss(css: string, src: string, map: LiteMap, state: LiteState): string {
  // Colors: only the value in the variable line changes.
  // "--x@2" is the second line that sets --x.
  for (const [key, value] of Object.entries(state.colors)) {
    if (!/^#[0-9a-fA-F]{6}$/.test(value)) continue;
    const [name, nth] = key.split("@");
    if (!/^--[\w-]+$/.test(name!)) continue;
    let n = 0;
    const want = Number(nth ?? 1);
    css = css.replace(new RegExp(`(${name}\\s*:\\s*)#[0-9a-fA-F]{3,8}`, "g"), (all, head: string) => (++n === want ? `${head}${value}` : all));
  }
  // Fonts: every quoted use of the family, plus the import.
  const fontChanges: Record<string, string> = {};
  for (const f of map.fonts) {
    const to = state.fonts[f.family];
    if (!to || to === f.family || !/^[A-Za-z0-9 ]+$/.test(to)) continue;
    fontChanges[f.family] = to;
    css = css.split(quote(f.family)).join(quote(to)).split(`"${f.family}"`).join(quote(to));
  }
  css = rewriteImport(css, fontChanges);
  // Image frames.
  map.images.forEach((img, i) => {
    const want = state.images[i];
    if (!want) return;
    const now = readImage(src, img);
    const bodies = ruleBodies(css, img.selector);
    // Work from the last match back, so earlier offsets stay right.
    for (const b of [...bodies].reverse()) {
      let body = css.slice(b.start, b.end);
      for (const prop of ["width", "height"] as const) {
        const target = want[prop];
        const orig = now[prop];
        if (target == null || orig == null) continue;
        const cur = px(readDecl(body, prop));
        if (cur == null) continue;
        // Phone rules scale by the same amount as the main rule.
        const v = b.media ? Math.round((cur * target) / orig) : target;
        body = setDecl(body, prop, `${v}px`);
        if (prop === "width" && img.follow) {
          for (const [fp, pattern] of Object.entries(img.follow)) {
            if (readDecl(body, fp) == null) continue;
            body = setDecl(body, fp, pattern.replace(/\{half\}/g, String(Math.round(v / 2))));
          }
        }
      }
      css = css.slice(0, b.start) + body + css.slice(b.end);
    }
    if (want.focus) {
      const imgRule = ruleBodies(css, `${img.selector} img`).find((b) => !b.media);
      if (imgRule) {
        const pos = want.focus === "center" ? "center" : `center ${want.focus}`;
        css = css.slice(0, imgRule.start) + setDecl(css.slice(imgRule.start, imgRule.end), "object-position", pos) + css.slice(imgRule.end);
      }
    }
  });
  return css;
}

// The size the frame's placeholder and comment should name.
function bestSize(img: LiteImage, now: ImageNow, want: { width?: number; height?: number } | undefined): [number, number] | null {
  const s = img.labelScale ?? 1;
  const w = img.fullWidth ?? (want?.width ?? now.width);
  const h = want?.height ?? now.height;
  if (w == null || h == null) return null;
  return [Math.round(w * (img.fullWidth ? 1 : s)), Math.round(h * s)];
}

export function applyEdits(src: string, map: LiteMap, state: LiteState): string {
  // 1. Markup first, on the original offsets: placeholder labels, then deletions.
  let out = src;
  const r0 = styleRange(src);
  const markupFrom = r0 ? r0[1] : 0;
  // Size labels like "600 x 220" inside each frame, and "Best size 600 x 220" in comments.
  map.images.forEach((img, i) => {
    const now = readImage(src, img);
    const was = bestSize(img, now, undefined);
    const next = bestSize(img, now, state.images[i]);
    if (!was || !next || (was[0] === next[0] && was[1] === next[1])) return;
    const from = `${was[0]} x ${was[1]}`;
    const to = `${next[0]} x ${next[1]}`;
    out = out.slice(0, markupFrom) + out.slice(markupFrom).split(from).join(to);
  });
  // Deletions: ranges found on the relabeled text, merged, then cut from the end back.
  const ranges: [number, number][] = [];
  for (const i of state.deleted) {
    const p = map.pieces[i];
    if (!p) continue;
    const r = pieceRange(out, p);
    if (r) ranges.push(widen(out, r));
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push([...r]);
  }
  for (const [a, b] of merged.reverse()) out = out.slice(0, a) + out.slice(b);

  // 2. The style block.
  const r = styleRange(out);
  if (r) out = out.slice(0, r[0]) + applyCss(out.slice(r[0], r[1]), src, map, state) + out.slice(r[1]);

  // 3. Notes.
  if (state.stripNotes) out = stripNotes(out);
  return out;
}

// Takes out every HTML comment, and every CSS comment inside the style, then tidies the
// blank lines they leave. Jcink shows HTML comments in posts, so this saves a step.
export function stripNotes(src: string): string {
  // The START and END lines stay: they show which part goes in a post.
  let out = src.replace(/[ \t]*<!--[\s\S]*?-->[ \t]*\n?/g, (m) => (/^\s*<!-- =====\s*(START|END):/.test(m) ? m : ""));
  const r = styleRange(out);
  if (r) {
    const css = out
      .slice(r[0], r[1])
      .replace(/[ \t]*\/\*[\s\S]*?\*\/[ \t]*\n?/g, (m) => (m.endsWith("\n") ? "\n" : ""))
      .replace(/[ \t]+\n/g, "\n");
    out = out.slice(0, r[0]) + css + out.slice(r[1]);
  }
  return out.replace(/\n{3,}/g, "\n\n");
}

// ---------- Jcink post safety ----------

// Same rules as templates/tools/check.mjs: Jcink changes these when a post is saved.
const SMILEY_CODES = ["<_<", "-_-", ":(", ":)", ":D", ":P", ":o", ";)", "B)", "8)", "^_^", ":angry:", ":blink:", ":huh:", ":lol:", ":mellow:", ":ph34r:", ":rolleyes:", ":unsure:", ":wacko:", ":wub:"];

export function jcinkProblems(code: string): string[] {
  const out: string[] = [];
  for (const c of SMILEY_CODES) {
    const esc = c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`, "i").test(code)) out.push(`the smiley code ${c}`);
  }
  for (const c of ["(c)", "(r)", "(tm)"]) if (code.toLowerCase().includes(c)) out.push(`the symbol code ${c}`);
  if (code.includes("\\")) out.push("a backslash");
  // Square-bracket tags: Jcink reads them as BBCode even inside dohtml. Only the HTML can
  // hold one: the style and the script hold their own brackets like [i] in a script, and
  // notes in HTML comments are not shown as words. Buyer words cannot make a comment, since
  // their < and > are escaped. A post template's outer [dohtml] ... [/dohtml] pair is the
  // one allowed wrapper.
  const markup = code
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const body = markup.replace(/^\s*\[dohtml\]/i, "").replace(/\[\/dohtml\]\s*$/i, "");
  const tag = /\[\/?(dohtml|html|code|php|quote|spoiler|b|i|u|s|url|img|email|center|left|right|list|color|size|font|youtube|table|css|js)(?=[\s=\]])[^\]]*\]/i.exec(body);
  if (tag) out.push(`the square-bracket tag ${tag[0].slice(0, 24)}`);
  const r = styleRange(code);
  if (r && /[^\x00-\x7f]/.test(code.slice(r[0], r[1]))) out.push("a special character in the style");
  // The script prints inside the post too, so non-ASCII there can turn into codes as well.
  for (const m of code.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (/[^\x00-\x7f]/.test(m[1] ?? "")) {
      out.push("a special character in the script");
      break;
    }
  }
  return out;
}
