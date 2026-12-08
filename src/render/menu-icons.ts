// Menu icons (Tracey, 2026-12-08, CLAUDE.md section 13): every menu and header link can show an
// icon beside its words or in place of them, on a tile or not, with the new messages badge on
// the icon. A look setting (tokens.menuIcons). No zod and no Node imports: the browser runs this.
//
// How it works: arranging a wrapper slot marks each link piece with data-mw-icon="<kind>"
// (markIcon, src/render/blocks.ts). With icons off, the skin's wrapper drops every mark
// (stripIcons), so a skin without icons keeps its wrapper exactly as before. With icons on, the
// CSS draws each kind's Phosphor icon as a mask in the link's own color, and hides any icon
// the layout drew itself, so every link matches.

import type { ThemeSpec } from "../spec/schema";
import { MENU_ICON_PATHS } from "./menu-icon-paths";

type MenuIcons = NonNullable<ThemeSpec["tokens"]["menuIcons"]>;

// A link piece (its root is an <a>) of a kind with an icon gets the mark.
export function markIcon(html: string, kind: string): string {
  if (!MENU_ICON_PATHS[kind] || !/^\s*<a[\s>]/.test(html)) return html;
  // The new messages badge (class nm-<count>) gets a mark too, since the preview renames classes.
  return html.replace(/<a\b/, `<a data-mw-icon="${kind}"`).replace(/<span (class="[^"]*\bnm-)/g, "<span data-mw-badge $1");
}

export function stripIcons(html: string): string {
  return html.replace(/ data-mw-icon="[\w-]+"/g, "").replace(/<span data-mw-badge /g, "<span ");
}

const svgUrl = (body: string) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${body.replace(/"/g, "'")}</svg>`;
  return `url("data:image/svg+xml,${svg.replace(/%/g, "%25").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/#/g, "%23")}")`;
};

const TILE_RADIUS: Record<string, string> = { round: "999px", soft: "8px", square: "0" };

// The CSS for the buyer's menu icons, or nothing when they are off.
export function menuIconCss(m: MenuIcons | undefined): string[] {
  if (!m) return [];
  const only = m.show === "icons";
  const size = m.size ? `${m.size}px` : only ? "20px" : "1.15em";
  const out: string[] = [];
  out.push(`[data-mw-icon] {\n  position: relative;\n  --mw-ic-size: ${size};\n}`);
  out.push(`[data-mw-icon] > svg {\n  display: none !important;\n}`);
  out.push(
    `[data-mw-icon]::before {\n  content: "";\n  display: inline-block;\n  flex: none;\n  width: var(--mw-ic-size);\n  height: var(--mw-ic-size);\n  vertical-align: -0.2em;\n  margin-inline-end: ${only ? "0" : "0.4em"};\n  background: currentColor;\n  -webkit-mask: var(--mw-ic) center / contain no-repeat;\n  mask: var(--mw-ic) center / contain no-repeat;\n}`,
  );
  for (const [kind, body] of Object.entries(MENU_ICON_PATHS)) out.push(`[data-mw-icon="${kind}"] {\n  --mw-ic: ${svgUrl(body)};\n}`);
  if (only) {
    // The words stay for screen readers. font-size 0 hides them on screen only.
    out.push(
      `[data-mw-icon] {\n  display: inline-flex !important;\n  align-items: center;\n  justify-content: center;\n  font-size: 0 !important;\n  letter-spacing: 0 !important;\n  gap: 0 !important;\n}`,
      `[data-mw-icon] > span:not([data-mw-badge]) {\n  display: none !important;\n}`,
      // The new messages badge sits on the icon's corner.
      `[data-mw-icon] > [data-mw-badge] {\n  position: absolute !important;\n  top: -6px;\n  right: -8px;\n  margin: 0 !important;\n  font-size: 12px !important;\n  line-height: 1.4 !important;\n  min-width: 1.4em;\n  padding: 0 4px;\n  border-radius: 999px;\n  text-align: center;\n  background: var(--color-primary);\n  color: var(--color-on-primary, #fff);\n}`,
    );
  }
  if (m.tile !== "none") {
    const pad = only ? "0" : "0.4em 0.75em";
    const box = only ? `\n  width: calc(var(--mw-ic-size) + 16px) !important;\n  height: calc(var(--mw-ic-size) + 16px) !important;` : "";
    out.push(
      `[data-mw-icon] {\n  display: inline-flex !important;\n  align-items: center;\n  justify-content: center;\n  padding: ${pad} !important;${box}\n  background: color-mix(in srgb, var(--color-primary) 14%, transparent) !important;\n  border-radius: ${TILE_RADIUS[m.tile]} !important;\n  text-decoration: none;\n  box-sizing: border-box;\n}`,
      `[data-mw-icon]:hover,\n[data-mw-icon]:focus-visible {\n  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;\n}`,
    );
  }
  return out;
}
