import type { Shape } from "../shapes/shape";
// Ornament stamps (R12, docs/editor-plan-stamps.md): the styles that draw them. Every stamp
// prints data-mw-stamp with its key, and the skin prints the drawings for each key it uses as
// --st-* variables, so two stamps with the same drawing share one copy. No zod: the browser
// preview uses this too.

import { STAMP_FAMILIES, type StampSettings } from "../spec/sections";
import { checkOrnamentSvg, stampParts, svgDataUrl } from "./ornaments";

export const STAMP_SPOT = 'data-mw-stamp=""';

// The key of a stamp's drawing: family, seed and detail (in hundredths), "x" where it takes the
// skin's own. Only word characters and dashes, so it is safe in an attribute and a selector.
export function stampKey(s: StampSettings | undefined): string {
  const family = s?.family && (STAMP_FAMILIES as readonly string[]).includes(s.family) ? s.family : "x";
  const seed = Number.isInteger(s?.seed) && s!.seed! >= 0 ? String(s!.seed) : "x";
  const ornate = typeof s?.ornate === "number" && s.ornate >= 0 && s.ornate <= 1 ? String(Math.round(s.ornate * 100)) : "x";
  return `${family}-${seed}-${ornate}`;
}

interface SkinOrnament {
  family: string;
  seed: number;
  ornate?: number;
}

// The stamp styles for every key the skin uses, or "" when it has no stamps. A stamp that takes
// the skin's family when the skin has none draws Minimal.
// The drawings each stamp kind uses.
const PARTS: Record<string, readonly ("arm" | "center" | "mark" | "corner")[]> = { ornline: ["arm"], orncenter: ["center"], ornmark: ["mark"], orncorner: ["corner"] };
export const isStampKind = (kind: string): boolean => kind in PARTS;

interface LaidPiece {
  id: string;
  entry: unknown;
  hidden?: true;
  settings?: { stamp?: StampSettings; shape?: Shape };
}
// Every drawn shape a layout shows (SH2).
export function shapesIn(layout: { canvases?: Record<string, { pieces: LaidPiece[] }>; boxes?: Record<string, { pieces: LaidPiece[] }> } | undefined): Shape[] {
  const out: Shape[] = [];
  for (const group of [layout?.canvases, layout?.boxes])
    for (const box of Object.values(group ?? {})) for (const p of box.pieces) if (!p.hidden && p.settings?.shape) out.push(p.settings.shape);
  return out;
}
// Every stamp a layout shows: its key and kind.
export function stampsIn(layout: { canvases?: Record<string, { pieces: LaidPiece[] }>; boxes?: Record<string, { pieces: LaidPiece[] }> } | undefined): { key: string; kind: string }[] {
  const out: { key: string; kind: string }[] = [];
  for (const group of [layout?.canvases, layout?.boxes])
    for (const box of Object.values(group ?? {}))
      for (const p of box.pieces) {
        const kind = typeof p.entry === "string" ? p.entry.replace(/~\d+$/, "") : "";
        if (!p.hidden && isStampKind(kind)) out.push({ key: stampKey(p.settings?.stamp), kind });
      }
  return out;
}

export function stampCss(stamps: { key: string; kind: string }[], own: SkinOrnament, issues: { check: string; message: string }[] = []): string {
  const uses = new Map<string, Set<string>>();
  for (const s of stamps) {
    if (!uses.has(s.key)) uses.set(s.key, new Set());
    uses.get(s.key)!.add(s.kind);
  }
  const out: string[] = [];
  for (const key of [...uses.keys()].sort()) {
    const m = /^(x|[a-z]+)-(x|\d+)-(x|\d+)$/.exec(key);
    if (!m) throw new Error(`Bad stamp key "${key}"`);
    const family = m[1] !== "x" ? m[1]! : own.family === "none" ? "minimal" : own.family;
    const seed = m[2] !== "x" ? Number(m[2]) : own.seed;
    const ornate = m[3] !== "x" ? Number(m[3]) / 100 : (own.ornate ?? 0.5);
    const p = stampParts(family, seed, ornate)!;
    const parts = [...uses.get(key)!].sort().flatMap((k) => PARTS[k]!);
    const vars: string[] = [];
    for (const part of parts) {
      if (part === "arm") for (const extra of ["armBox", "armLine"] as const) {
        const problem = checkOrnamentSvg(`stamp ${extra}`, p[extra]);
        if (problem) issues.push({ check: "ornament", message: problem });
      }
      const problem = checkOrnamentSvg(`stamp ${part}`, p[part]);
      if (problem) issues.push({ check: "ornament", message: problem });
      vars.push(`  --st-${part}: ${svgDataUrl(p[part])};`);
      if (part === "arm") vars.push(`  --st-arm-box: ${svgDataUrl(p.armBox)};`, `  --st-line: ${svgDataUrl(p.armLine)};`);
    }
    out.push(`[data-mw-stamp="${key}"] {\n${vars.join("\n")}\n}\n`);
  }
  return out.join("");
}
