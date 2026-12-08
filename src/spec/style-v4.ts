// Spec version 3 to 4 (free placement plan 5.7): the old box fields on tokens.elements become
// the full style set. Every old value maps to new fields that print the same CSS, so a skin
// looks exactly as it did. No zod: the browser loads saved skins through migrate.

type Old = Record<string, unknown>;
const obj = (v: unknown): v is Old => !!v && typeof v === "object" && !Array.isArray(v);

const BLACK = { light: "#000000", dark: "#000000" };
// The old shadow presets as shadows: where each falls (90 is down), how far, how soft, the
// color and how strong it is.
export const SHADOW_PRESETS: Record<string, Old[]> = {
  none: [],
  soft: [{ angle: 90, distance: 2, blur: 8, spread: 0, color: BLACK, strength: 0.12 }],
  strong: [{ angle: 90, distance: 6, blur: 18, spread: 0, color: BLACK, strength: 0.3 }],
  glow: [{ angle: 0, distance: 0, blur: 12, spread: 0, color: "accent", strength: 0.6 }],
  inset: [{ angle: 90, distance: 2, blur: 6, spread: 0, color: BLACK, strength: 0.25, inset: true }],
};

const SIDE_KEY: Record<string, string> = { all: "all", top: "top", right: "right", bottom: "bottom", left: "left" };

export function styleToV4(s: Old): Old {
  const out: Old = {};
  for (const [k, v] of Object.entries(s)) {
    switch (k) {
      case "background":
        // A gradient always covered the plain fill, so the fill only stays without one.
        if (!s.gradient) (out.fill as Old | undefined) ? ((out.fill as Old).color = v) : (out.fill = { color: v });
        break;
      case "gradient":
        out.fill = { ...(obj(out.fill) ? out.fill : {}), layers: [{ kind: "gradient", gradient: v }] };
        break;
      case "padX":
        out.padding = { ...(obj(out.padding) ? out.padding : {}), l: v, r: v };
        break;
      case "padY":
        out.padding = { ...(obj(out.padding) ? out.padding : {}), t: v, b: v };
        break;
      case "border": {
        if (!obj(v)) break;
        const { sides, ...b } = v;
        out.borders = { [SIDE_KEY[String(sides)] ?? "all"]: b };
        break;
      }
      case "radius":
        out.corners = { all: v };
        break;
      case "width":
        out.box = { w: { px: v } };
        break;
      case "shadow":
        out.shadows = structuredClone(SHADOW_PRESETS[String(v)] ?? []);
        break;
      default:
        out[k] = v;
    }
  }
  return out;
}

// Every styled element of a version 3 spec, moved to version 4.
export function elementsToV4(spec: Old): void {
  const tokens = obj(spec.tokens) ? spec.tokens : undefined;
  if (!tokens || !obj(tokens.elements)) return;
  tokens.elements = Object.fromEntries(Object.entries(tokens.elements).map(([a, s]) => [a, obj(s) ? styleToV4(s) : s]));
}
