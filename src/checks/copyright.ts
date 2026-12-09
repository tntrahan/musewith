// Jcink's copyright notice stays readable (CLAUDE.md sections 10 and 14, a hard check on every
// order). Jcink's terms forbid removing or interfering with it, so a skin must never hide it,
// fade it, shrink it or print it in colors that can't be read.
//
// Where it sits: <% COPYRIGHT %> prints Jcink's own box (.tableborder > .row4 > .copyright, at
// 7.5pt set inline) inside the page panel (#innerwrapper, the "panel" color at the theme's
// Large panels solidity). Its words take the text color and its links the link color.
//
// What the panel sits on: the page background, a gradient's colors, or a photo. A photo can be
// any color, so the panel is checked over black and over its brightest gray, and a miss there
// is a soft flag, since only a person can see the real photo.
import { backdropKind, gradientStops } from "../render/tokens";
import type { ThemeSpec } from "../spec/schema";
import { contrastRatio, mix } from "../color/color";
import type { CheckIssue } from "./balance";
import { guardedElements } from "./adsafety";
import { elementReading, MIN_BODY_CONTRAST, shownRoles } from "./tokens";

// Jcink's own size for the notice: 7.5pt.
export const COPYRIGHT_JCINK_PX = 10;

const hard = (message: string): CheckIssue => ({ check: "copyright", severity: "hard", message });

// What sits behind the page panel in one theme. A photo can be any color, so its two ends count.
function behindPanel(spec: ThemeSpec, base: "light" | "dark", background: string): { what: string; color: string; photo?: boolean }[] {
  const kind = backdropKind(spec);
  if (kind === "gradient") {
    const g = spec.tokens.backdrop?.gradient?.[base];
    if (g) return gradientStops(g).map((s, i, all) => ({ what: i === 0 ? "the gradient's start" : i === all.length - 1 ? "the gradient's end" : `the gradient's color ${i + 1}`, color: s.color }));
  }
  if (kind === "photo") {
    // The photo's brightness setting dims it, so its lightest part is a gray at that level.
    const b = Math.round(255 * Math.min(1, spec.tokens.backgroundDim[base].brightness));
    const gray = `#${b.toString(16).padStart(2, "0").repeat(3)}`.toUpperCase();
    return [
      { what: "a dark photo", color: "#000000", photo: true },
      { what: "a light photo", color: gray, photo: true },
    ];
  }
  return [{ what: "the page background", color: background }];
}

// The notice's colors in every theme the skin has, extras included.
export function checkCopyrightColors(spec: ThemeSpec): CheckIssue[] {
  const out: CheckIssue[] = [];
  const views = [
    ...(["light", "dark"] as const).map((name) => ({ label: name as string, base: name, own: undefined })),
    ...(spec.tokens.themes.extra ?? []).map((x) => ({ label: x.name, base: x.base, own: x.colors })),
  ];
  for (const { label, base, own } of views) {
    const roles = shownRoles(spec, base, own);
    if (!roles) continue;
    const set = own ?? spec.tokens.themes[base]!;
    const po = spec.tokens.panelOpacity[base].panel;
    for (const under of behindPanel(spec, base, set.background)) {
      const panel = mix(under.color, set.panel ?? set.surface, po);
      for (const [role, fg] of [
        ["words", roles.text],
        ["links", roles.link],
      ] as const) {
        const ratio = contrastRatio(fg, panel);
        if (ratio < MIN_BODY_CONTRAST) {
          const where = under.what === "the page background" ? "the page panel" : `the page panel over ${under.what}`;
          const message = `${label} theme: Jcink's copyright ${role} on ${where} are ${ratio.toFixed(2)}:1, need ${MIN_BODY_CONTRAST}:1`;
          // The photo is the buyer's own and unknown here, so this is a soft flag: a person checks
          // the notice over the real photo (CLAUDE.md section 14, text over uploaded images).
          out.push(under.photo ? { check: "copyright", severity: "soft", message: `${message}. Check it over the real photo` } : hard(message));
        }
      }
    }
  }
  return out;
}

// No rule may hide the notice, fade it, move it off the page or shrink it below Jcink's size.
export function checkCopyrightCss(css: string): CheckIssue[] {
  const out: CheckIssue[] = [];
  const plain = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const m of plain.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
    const sel = m[1]!.trim();
    if (!/\.copyright\b/.test(sel)) continue;
    const body = m[2]!;
    const bad: string[] = [];
    if (/(^|;)\s*display\s*:\s*none/.test(body)) bad.push("hide it");
    if (/visibility\s*:\s*(hidden|collapse)/.test(body)) bad.push("hide it");
    const op = /(^|;)\s*opacity\s*:\s*([\d.]+)/.exec(body);
    if (op && Number(op[2]) < 1) bad.push("fade it");
    if (/color\s*:\s*transparent/.test(body)) bad.push("make its words see-through");
    if (/position\s*:\s*(absolute|fixed)/.test(body) || /text-indent\s*:\s*-/.test(body)) bad.push("move it off the page");
    const fs = /font-size\s*:\s*([\d.]+)(px|pt|rem|em)/.exec(body);
    if (fs) {
      const n = Number(fs[1]);
      const px = fs[2] === "pt" ? (n * 4) / 3 : fs[2] === "px" ? n : n * 16;
      if (px + 1e-9 < COPYRIGHT_JCINK_PX) bad.push(`shrink it below Jcink's own ${COPYRIGHT_JCINK_PX}px`);
    }
    if (bad.length) out.push(hard(`The rule for ${sel} must not ${[...new Set(bad)].join(", ")}`));
  }
  return out;
}

// A styled element that holds the notice: its own colors must stay readable.
export function checkCopyrightElements(spec: ThemeSpec, wrapper: string): CheckIssue[] {
  const out: CheckIssue[] = [];
  const copyrightOnly = wrapper.replace(/<% BOARD HEADER %>/g, "");
  for (const address of guardedElements(copyrightOnly)) {
    const s = spec.tokens.elements?.[address];
    if (!s) continue;
    for (const theme of ["light", "dark"] as const) {
      const r = elementReading(spec, address, theme);
      if (!r) continue;
      const link = s.color ? null : shownRoles(spec, theme)!.link;
      const ratio = Math.min(r.ratio, ...(link ? r.bgs.map((b) => contrastRatio(link, b)) : []));
      if (ratio < MIN_BODY_CONTRAST) out.push(hard(`${theme} theme: ${address} holds Jcink's copyright, and its colors make it ${ratio.toFixed(2)}:1, need ${MIN_BODY_CONTRAST}:1`));
    }
  }
  return out;
}

export function checkCopyright(spec: ThemeSpec, wrapper: string, css: string): CheckIssue[] {
  return [...checkCopyrightColors(spec), ...checkCopyrightCss(css), ...checkCopyrightElements(spec, wrapper)];
}
