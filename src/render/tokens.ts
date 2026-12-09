// Turns theme spec tokens into CSS variables.
// The library CSS (ported from Foundation) reads Foundation's variable names, so this file
// is the one place that maps spec roles onto them. Light and dark switch by the
// data-theme attribute on <html>, which the base theme script sets before the page draws.

import { menuIconCss } from "./menu-icons";
import type { ColorRoles, ThemeSpec } from "../spec/schema";
import { COPYRIGHT_SIZE_PX, PAGE_WIDTH_CSS, CORNERS, FONT_SPOT_SELECTORS, type FontSpot } from "../spec/sections";
import { elementCss } from "./element-style";
import type { AvatarStyle, Cover, Gradient, Overlay } from "../spec/schema";

function quoteFont(name: string): string {
  return /^[\w-]+$/.test(name) ? name : `'${name.replace(/'/g, "")}'`;
}

function pct(n: number): string {
  return `${Math.round(n * 1000) / 10}%`;
}

// What sits behind the page: "photo", "gradient" or "plain". See tokens.backdrop.
export function backdropKind(spec: ThemeSpec): "photo" | "gradient" | "plain" {
  const k = spec.tokens.backdrop?.kind;
  if (k === "gradient" && spec.tokens.backdrop?.gradient) return "gradient";
  if (k === "plain") return "plain";
  return spec.images.background ? "photo" : "plain";
}

// Every color of a gradient with its place, first to last.
export function gradientStops(g: Gradient): { color: string; at: number }[] {
  const list = g.stops?.length ? [...g.stops] : [{ color: g.from, at: 0 }, { color: g.to, at: 100 }];
  return list.sort((a, b) => a.at - b.at);
}

// alpha (0 to 1) fades every color toward see-through, for an overlay on the photo.
export function gradientCss(g: Gradient, alpha = 1): string {
  const fade = (c: string) => (alpha >= 1 ? c : `color-mix(in srgb, ${c} ${pct(alpha)}, transparent)`);
  const stops = gradientStops(g)
    .map((s) => `${fade(s.color)} ${Math.round(s.at * 10) / 10}%`)
    .join(", ");
  const at = `at ${g.x ?? 50}% ${g.y ?? 50}%`;
  if (g.shape === "radial") return `radial-gradient(circle ${at}, ${stops})`;
  if (g.shape === "conic") return `conic-gradient(from ${g.angle}deg ${at}, ${stops})`;
  return `linear-gradient(${g.angle}deg, ${stops})`;
}

// Cover backs. Parts mark the box with mw-cover mw-cover-<spot> and the back layer with
// mw-cover-back (it holds the blurred portrait). The header's back is its whole box.
export function coverCss(covers: Partial<Record<"post" | "profile" | "header", Cover>>): string[] {
  const out: string[] = [];
  for (const [spot, c] of Object.entries(covers) as ["post" | "profile" | "header", Cover][]) {
    const blur = c.blur ?? (c.fill === "blur" || c.fill === "field" ? 24 : 0);
    const filter = blur ? `blur(${px(blur)}) saturate(1.1) var(--bg-filter)` : "none";
    const paint =
      c.fill === "image" && c.image
        ? `background: url("${c.image}") center / cover no-repeat;`
        : c.fill === "color" && c.color
          ? `background: ${c.color};`
          : c.fill === "gradient" && c.gradient
            ? `background: ${gradientCss(c.gradient)};`
            : c.fill === "group"
              ? `background: currentColor;`
              : "";
    if (spot === "header") {
      // The header's own box, under its image layers. Hero's photo still covers it.
      if (paint) out.push(`#logo .mw-box-header {\n  ${paint.replace(";", " !important;")}\n}`);
      continue;
    }
    const box = `.mw-cover-${spot}`;
    if (c.fill === "blur") {
      if (c.blur !== undefined) out.push(`${box} .mw-cover-back img {\n  filter: ${filter} !important;\n}`);
      continue;
    }
    if (c.fill === "field") {
      // base.js sets --mw-cover-img and mw-cover-has when the character's field holds a picture.
      out.push(`${box}.mw-cover-has .mw-cover-back img {\n  display: none !important;\n}`);
      out.push(`${box}.mw-cover-has .mw-cover-back {\n  background: var(--mw-cover-img) center / cover no-repeat;\n  filter: ${filter};\n}`);
      if (c.blur !== undefined) out.push(`${box}:not(.mw-cover-has) .mw-cover-back img {\n  filter: ${filter} !important;\n}`);
      continue;
    }
    if (!paint) continue;
    out.push(`${box} .mw-cover-back img {\n  display: none !important;\n}`);
    out.push(`${box} .mw-cover-back {\n  ${paint}\n  filter: ${c.fill === "image" ? filter : "none"};\n}`);
  }
  return out;
}

// The overlay laid over the photo, as a background layer.
function overlayCss(o: Overlay): string {
  if (o.gradient) return gradientCss(o.gradient, o.strength);
  const c = `color-mix(in srgb, ${o.color} ${pct(o.strength)}, transparent)`;
  return `linear-gradient(${c}, ${c})`;
}

function colorVars(
  c: ColorRoles,
  dim: { brightness: number; saturation: number },
  panels: { card: number; panel: number },
  gradient?: Gradient,
  overlay?: { photo: string; layer: Overlay },
): string[] {
  return [
    // A gradient replaces the photo for this theme, undimmed. An overlay sits over the photo.
    ...(gradient ? [`--bg-image: ${gradientCss(gradient)};`, `--bg-filter: none;`] : [`--bg-filter: brightness(${dim.brightness}) saturate(${dim.saturation});`]),
    ...(overlay && !gradient ? [`--bg-image: ${overlayCss(overlay.layer)}, url("${overlay.photo}");`] : []),
    `--color-bg: ${c.background};`,
    `--color-white: ${c.surface};`,
    `--color-accent: ${c.surfaceAlt};`,
    `--color-primary: ${c.accent};`,
    `--color-on-primary: ${c.onAccent};`,
    `--color-secondary: ${c.link};`,
    `--color-text: ${c.text};`,
    `--color-text-light: ${c.textMuted};`,
    `--color-link: ${c.link};`,
    `--color-link-hover: ${c.accent};`,
    `--color-border: ${c.border};`,
    `--color-border-dark: ${c.borderStrong ?? `color-mix(in srgb, ${c.border} 70%, ${c.text})`};`,
    `--color-card-bg: color-mix(in srgb, ${c.card ?? c.surfaceAlt} ${pct(panels.card)}, transparent);`,
    `--color-card-bg-alt: color-mix(in srgb, ${c.panel ?? c.surface} ${pct(panels.panel)}, transparent);`,
  ];
}

const DENSITY = { compact: 0.75, cozy: 1, spacious: 1.3 } as const;
const SHADOW_ALPHA = { none: 0, soft: 0.08, strong: 0.25 } as const;

function px(n: number): string {
  return `${Math.round(n * 100) / 100}px`;
}

export function tokensToCss(spec: ThemeSpec): string {
  const t = spec.tokens;
  const ty = t.typography;
  const d = DENSITY[t.shape.density];
  const a = SHADOW_ALPHA[t.shape.shadow];
  const base = [
    `--font-decorative: ${quoteFont(ty.headingFont)}, serif;`,
    `--font-display: ${quoteFont(ty.labelFont ?? ty.bodyFont)}, sans-serif;`,
    `--font-body: ${quoteFont(ty.bodyFont)}, sans-serif;`,
    `--font-size-base: ${px(ty.baseSizePx)};`,
    `--font-size-small: ${px(ty.baseSizePx / ty.scaleRatio)};`,
    `--font-size-medium: ${px(ty.baseSizePx)};`,
    `--font-size-large: ${px(ty.baseSizePx * ty.scaleRatio)};`,
    `--font-shadow-small: none;`,
    `--spacing-xs: ${px(4 * d)};`,
    `--spacing-sm: ${px(8 * d)};`,
    `--spacing-md: ${px(16 * d)};`,
    `--spacing-lg: ${px(24 * d)};`,
    `--spacing-xl: ${px(36 * d)};`,
    `--avatar-userbar: 75px;`,
    `--avatar-miniprofile: 200px;`,
    `--avatar-topic: 36px;`,
    `--width-wrapper: ${PAGE_WIDTH_CSS[t.shape.pageWidth ?? "boxed"][0]};`,
    `--width-inner: ${PAGE_WIDTH_CSS[t.shape.pageWidth ?? "boxed"][1]};`,
    `--radius-sm: ${px(t.shape.radiusPx)};`,
    `--radius-md: ${px(t.shape.radiusPx * 1.25)};`,
    `--radius-lg: 999px;`,
    `--border-width: ${px(t.shape.borderWidthPx)};`,
    `--transition-speed: 0.2s;`,
    `--color-shadow: rgba(0, 0, 0, ${a});`,
    `--shadow-small: 0 2px 8px rgba(0, 0, 0, ${a});`,
    `--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${a * 2});`,
    `--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${a * 2});`,
    `--bg-image: ${spec.images.background && backdropKind(spec) === "photo" ? `url("${spec.images.background}")` : "none"};`,
    `--header-image: ${spec.images.header ? `url("${spec.images.header}")` : "none"};`,
  ];

  const themes = t.themes;
  const def = themes[themes.defaultTheme]!;
  const lines: string[] = [];
  const elementLines: string[] = [];
  const dim = t.backgroundDim;
  const grad = (name: "light" | "dark") => (backdropKind(spec) === "gradient" ? t.backdrop!.gradient![name] : undefined);
  const over = (name: "light" | "dark") => {
    const layer = t.backdrop?.overlay?.[name];
    return layer && spec.images.background && backdropKind(spec) === "photo" && layer.strength > 0 ? { photo: spec.images.background, layer } : undefined;
  };
  lines.push(`:root {\n  ${[...base, ...colorVars(def, dim[themes.defaultTheme], t.panelOpacity[themes.defaultTheme], grad(themes.defaultTheme), over(themes.defaultTheme))].join("\n  ")}\n}`);
  for (const name of ["light", "dark"] as const) {
    const roles = themes[name];
    if (roles) lines.push(`:root[data-theme="${name}"] {\n  ${colorVars(roles, dim[name], t.panelOpacity[name], grad(name), over(name)).join("\n  ")}\n}`);
  }
  // Extra themes (part 11): the switch sets data-theme to the base theme, so every rule for
  // that theme still applies, and data-mw-theme to the extra, whose colors print after.
  (themes.extra ?? []).forEach((x, i) => {
    lines.push(`:root[data-mw-theme="x${i + 1}"] {\n  ${colorVars(x.colors, dim[x.base], t.panelOpacity[x.base], grad(x.base), over(x.base)).join("\n  ")}\n}`);
  });
  // Jcink's "please wait" page (body#redirect-screen) has no wrapper, so the theme script never
  // runs there. When the skin has both themes, follow the device's light or dark setting.
  if (themes.light && themes.dark) {
    for (const name of ["light", "dark"] as const) {
      const roles = themes[name]!;
      lines.push(`@media (prefers-color-scheme: ${name}) {\n  :root:has(#redirect-screen) {\n    ${colorVars(roles, dim[name], t.panelOpacity[name], grad(name), over(name)).join("\n    ")}\n  }\n}`);
    }
  }
  // Group colors go through a variable per group, so per-theme colors switch with the theme.
  const groupVars = (theme: "light" | "dark") =>
    Object.entries(t.groupColors).map(([g, c]) => `--group-${g}: ${typeof c === "string" ? c : c[theme]};`);
  if (Object.keys(t.groupColors).length) {
    lines.push(`:root {\n  ${groupVars(themes.defaultTheme).join("\n  ")}\n}`);
    for (const name of ["light", "dark"] as const) {
      if (themes[name]) lines.push(`:root[data-theme="${name}"] {\n  ${groupVars(name).join("\n  ")}\n}`);
    }
  }
  for (const group of Object.keys(t.groupColors)) {
    const g = `.group-${group}`;
    lines.push(`${g},\n${g} a:link,\n${g} a:visited,\n${g} a:hover,\n${g} a:focus,\n${g} a:active {\n  color: var(--group-${group});\n}`);
  }
  // Cover backs: what fills the large picture behind a portrait or the header (tokens.covers).
  lines.push(...coverCss(t.covers ?? {}));
  // Elements the buyer styled or nudged, one by one (src/render/element-style.ts). Last, so
  // they win over the broader settings above.
  // Menu icons, when the buyer turned them on (src/render/menu-icons.ts).
  lines.push(...menuIconCss(t.menuIcons));
  elementLines.push(...elementCss(spec));
  // Corners the buyer shaped, per kind of box. Only the corners they set. On cards, overflow:
  // clip keeps inner strips (a post's header bar, a forum image) inside the new shape. !important for the
  // same reason as spot fonts below.
  const CSS_CORNER = { topLeft: "top-left", topRight: "top-right", bottomRight: "bottom-right", bottomLeft: "bottom-left" } as const;
  for (const [kind, c] of Object.entries(t.shape.corners ?? {})) {
    const set = CORNERS.filter((k) => c[k] !== undefined);
    if (!set.length) continue;
    const decl = set.map((k) => `  border-${CSS_CORNER[k]}-radius: ${px(c[k]!)} !important;`).join("\n");
    // Header and navigation hold dropdowns and scrolling menus, so they are never clipped.
    const clip = kind === "header" || kind === "navigation" ? "" : "\n  overflow: clip;";
    lines.push(`.mw-box-${kind} {\n${decl}${clip}\n}`);
  }
  // Member pictures per spot (tokens.avatars). Only what the buyer set. The picture is the img
  // inside the marked element, never a decorative blurred copy. !important for the same reason
  // as spot fonts below.
  for (const [spot, a] of Object.entries(t.avatars ?? {})) {
    const decl = avatarCss(a);
    if (decl.length) lines.push(`.mw-av-${spot} img:not([aria-hidden="true"] img) {\n${decl.map((d) => `  ${d} !important;`).join("\n")}\n}`);
  }
  // Fonts the buyer picked for single spots. !important because each part sets its own fonts
  // with more specific selectors, and this rule only exists when the buyer asked for it.
  for (const [spot, font] of Object.entries(t.typography.spotFonts ?? {})) {
    const sel = FONT_SPOT_SELECTORS[spot as FontSpot];
    if (sel) lines.push(`${sel} {\n  font-family: ${quoteFont(font)}, var(--font-body) !important;\n}`);
  }
  lines.push(...elementLines);
  // Jcink's copyright notice, larger when the buyer asks. Jcink sets 7.5pt on the row around
  // it, and this rule sits on the notice itself, so the row's own style stays untouched.
  const cs = t.typography.copyrightSize;
  if (cs && cs !== "jcink") lines.push(`.copyright {\n  font-size: ${COPYRIGHT_SIZE_PX[cs]}px;\n  line-height: 1.4;\n}`);
  // Text size for readers (extras.fontSizeToggle): Larger and Largest scale the root size,
  // so every rem grows, and the size variables. Sizes only grow, so the 12px floor holds.
  if (t.extras.fontSizeToggle) {
    TEXT_SIZES.forEach((f, i) => {
      lines.push(
        `:root[data-mw-size="${i + 1}"] {\n  font-size: ${f * 100}%;\n  --font-size-base: ${px(ty.baseSizePx * f)};\n  --font-size-small: ${px((ty.baseSizePx / ty.scaleRatio) * f)};\n  --font-size-medium: ${px(ty.baseSizePx * f)};\n  --font-size-large: ${px(ty.baseSizePx * ty.scaleRatio * f)};\n}`,
      );
    });
    // Phones: base.css sets body text in px, so it scales here too. Big display headings
    // (sized in rem) stay as they are, since a phone has no room for them to grow.
    lines.push(
      `@media (max-width: 768px), (max-device-width: 768px) {\n  :root[data-mw-size] {\n    font-size: 100%;\n  }\n${TEXT_SIZES.map((f, i) => `  :root[data-mw-size="${i + 1}"] body {\n    font-size: ${px(14 * f)};\n  }`).join("\n")}\n}`,
    );
    lines.push(`.mw-size-btn:not(:last-child) {\n  margin-inline-end: 6px;\n}`);
  }
  return lines.join("\n\n") + "\n";
}

// How much Larger and Largest grow the text.
export const TEXT_SIZES = [1.125, 1.25] as const;

// One Google Fonts stylesheet link for every font the skin uses.
export function googleFontsHref(spec: ThemeSpec): string {
  const ty = spec.tokens.typography;
  const families = [...new Set([ty.headingFont, ty.bodyFont, ty.labelFont, ...Object.values(ty.spotFonts ?? {}), ...Object.values(spec.tokens.elements ?? {}).map((e) => e.font)].filter((f): f is string => !!f))];
  // No weight list: Google Fonts rejects the whole request if any family lacks a listed weight.
  const params = families.map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}`);
  return `https://fonts.googleapis.com/css2?${params.join("&")}&display=swap`;
}

const FRAME_VAR = { border: "--color-border-dark", accent: "--color-accent", link: "--color-link", text: "--color-text" } as const;

// CSS for one picture spot. Circles are made square first, then trimmed, so a tall portrait
// becomes a round one instead of an oval.
function avatarCss(a: AvatarStyle): string[] {
  const out: string[] = [];
  const color = `var(${FRAME_VAR[a.frameColor ?? "border"]})`;
  if (a.shape === "square") out.push("border-radius: 0");
  if (a.shape === "rounded") out.push("border-radius: 14px");
  if (a.shape === "arch") out.push("border-radius: 999px 999px 0 0");
  if (a.shape === "circle") out.push("border-radius: 50%", "aspect-ratio: 1 / 1", "height: auto", "object-fit: cover");
  if (a.shape === "arch" || a.focus) out.push("object-fit: cover");
  if (a.focus) out.push(`object-position: center ${a.focus}`);
  if (a.frame === "none") out.push("border: 0", "outline: 0");
  if (a.frame === "thin") out.push(`border: 2px solid ${color}`, "outline: 0");
  if (a.frame === "thick") out.push(`border: 5px solid ${color}`, "outline: 0");
  if (a.frame === "double") out.push(`border: 6px double ${color}`, "outline: 0");
  if (a.frame === "floating") out.push("border: 0", `outline: 2px solid ${color}`, "outline-offset: 4px");
  if (a.frameColor && !a.frame) out.push(`border-color: ${color}`, `outline-color: ${color}`);
  if (a.frame && a.frame !== "none") out.push("box-sizing: border-box");
  return [...new Set(out)];
}

