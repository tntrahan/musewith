// Piece settings, checked the same way in a slot and on a canvas.

import { isPictureKind } from "../spec/canvas";
import { checkShape } from "../shapes/shape";
import { STAMP_BLOCKS, STAMP_FAMILIES, STAMP_SEED_MAX, isSafeLabel, type PieceSettings, type StampSettings } from "../spec/sections";

// A piece's settings, checked, or undefined when nothing is left. Facts and labels for library
// pieces, the drawing and turn for ornament stamps only (R12).
export function cleanSettings(set: PieceSettings | null | undefined, kind: string, refuse: (why: string) => never): PieceSettings | undefined {
  if (!set) return undefined;
  if (set.hide && !set.hide.every((r) => /^\w+$/.test(r))) refuse("Unknown fact");
  if (set.labels && !Object.entries(set.labels).every(([r, w]) => /^\w+$/.test(r) && isSafeLabel(w))) refuse("A label needs 1 to 40 characters, with no < or >");
  const clean: PieceSettings = {};
  if (set.hide?.length) clean.hide = [...set.hide];
  if (set.labels && Object.keys(set.labels).length) clean.labels = { ...set.labels };
  if (set.stamp) {
    if (!(kind in STAMP_BLOCKS)) refuse("Only an ornament stamp takes these settings");
    const st = set.stamp;
    const stamp: StampSettings = {};
    if (st.family !== undefined) (STAMP_FAMILIES as readonly string[]).includes(st.family) ? (stamp.family = st.family) : refuse("Unknown ornament style");
    if (st.seed !== undefined) Number.isInteger(st.seed) && st.seed >= 0 && st.seed <= STAMP_SEED_MAX ? (stamp.seed = st.seed) : refuse("Unknown design");
    if (st.ornate !== undefined) typeof st.ornate === "number" && st.ornate >= 0 && st.ornate <= 1 ? (stamp.ornate = Math.round(st.ornate * 100) / 100) : refuse("Detail runs from 0 to 1");
    if (st.turn !== undefined) Number.isInteger(st.turn) && st.turn >= 1 && st.turn <= 3 ? (stamp.turn = st.turn) : refuse("Unknown turn");
    if (kind !== "orncorner" && (stamp.turn ?? 0) > 1) refuse("Only a corner turns to every corner");
    if (kind === "orncenter" || kind === "ornmark") delete stamp.turn;
    if (Object.keys(stamp).length) clean.stamp = stamp;
  }
  if (set.shape) {
    if (kind.replace(/~\d+$/, "") !== "shapecustom" && !isPictureKind(kind)) refuse("Only a drawn shape or a picture takes a shape");
    const bad = checkShape(set.shape);
    if (bad) refuse(bad);
    clean.shape = structuredClone(set.shape);
  }
  return Object.keys(clean).length ? clean : undefined;
}
