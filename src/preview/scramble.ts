// Scrambled class names for the live preview (CLAUDE.md section 7). The paid skin keeps
// clean, readable names. The preview renames classes so its styles are harder to lift.
//
// A class is renamed only where it is safe: it appears in class attributes and in <style>
// selectors and nowhere else on the page. A class that any script, handler, data attribute
// or text mentions keeps its name, because scripts may look it up. So does a class that a
// substring selector like [class*="new"] could match. Every rename is applied to the class
// attributes and the stylesheets together, so the page looks exactly the same.
// src/test/preview.test.ts checks this.

const NAME_CHAR = "A-Za-z0-9_-";
const CLASS_ATTR = /(\sclass\s*=\s*)(["'])([^"']*)\2/gi;
const STYLE_BLOCK = /(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;

// Rough but safe: a selector's class part is a dot, then a name, outside url(...) and strings.
function eachSelectorClass(css: string, fn: (name: string) => string): string {
  // Leave comments, url(...) and quoted strings untouched (data URLs, font names, content: "").
  // Comments go first: an apostrophe in "don't" must not start a string.
  return css.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g, (m, name: string | undefined) => (name ? `.${fn(name)}` : m));
}

export interface ScrambleResult {
  html: string;
  // Scrambled name to original name, for tests.
  map: Record<string, string>;
}

export function scrambleClasses(html: string, random: () => number = Math.random): ScrambleResult {
  // 1. Classes used in class attributes.
  const used = new Set<string>();
  for (const m of html.matchAll(CLASS_ATTR)) for (const c of m[3]!.split(/\s+/)) if (c) used.add(c);

  // 2. Classes the stylesheets name, and substrings that attribute selectors match on.
  const styled = new Set<string>();
  const substrings: string[] = [];
  for (const m of html.matchAll(STYLE_BLOCK)) {
    eachSelectorClass(m[2]!, (name) => (styled.add(name), name));
    for (const a of m[2]!.matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g)) substrings.push(a[1]!);
  }

  // 3. Everything else on the page: scripts, handlers, other attributes, text.
  const rest = html.replace(STYLE_BLOCK, "").replace(CLASS_ATTR, " ");
  const mentioned = (name: string) => new RegExp(`(^|[^${NAME_CHAR}])${name.replace(/[-]/g, "\\-")}($|[^${NAME_CHAR}])`).test(rest);

  const map: Record<string, string> = {};
  const rename = new Map<string, string>();
  const taken = new Set([...used, ...styled]);
  for (const name of used) {
    if (!styled.has(name) || /^\d/.test(name)) continue;
    if (substrings.some((s) => name.includes(s))) continue;
    if (mentioned(name)) continue;
    let fresh: string;
    do fresh = "x" + Math.floor(random() * 36 ** 5).toString(36).padStart(5, "0");
    while (taken.has(fresh));
    taken.add(fresh);
    rename.set(name, fresh);
    map[fresh] = name;
  }

  const swap = (name: string) => rename.get(name) ?? name;
  const out = html
    .replace(CLASS_ATTR, (_m, pre: string, q: string, list: string) => `${pre}${q}${list.split(/(\s+)/).map(swap).join("")}${q}`)
    .replace(STYLE_BLOCK, (_m, open: string, css: string, close: string) => open + eachSelectorClass(css, swap) + close);
  return { html: out, map };
}

// Compiled CSS for the preview: drops stylesheet comments and blank lines. Strings and
// url(...) stay as they are.
export function compactStyles(html: string): string {
  return html.replace(STYLE_BLOCK, (_m, open: string, css: string, close: string) => {
    const bare = css.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, (m) => (m.startsWith("/*") ? "" : m));
    return open + bare.replace(/\n\s*\n+/g, "\n").trim() + close;
  });
}
