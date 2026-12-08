// Saved skins for the preview page (2026-12-05). Talks to worker/index.ts:
//   GET /api/skins            the member's skins, newest first
//   GET /api/skins/<id>       one skin with its spec
//   POST /api/skins           { id?, name, spec } saves a new skin, or updates the member's own
//   DELETE /api/skins/<id>    deletes one
// Also keeps a draft of the skin on screen in this browser, so a login or a refresh does not
// lose the buyer's changes. Browser code only: no zod.

import type { ThemeSpec } from "../spec/schema";

export interface SkinSummary {
  id: string;
  name: string;
  updated: string;
}

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const r = await fetch(path, { credentials: "same-origin", ...init, headers: { "content-type": "application/json", ...(init.headers ?? {}) } });
  const body = (await r.json().catch(() => ({}))) as T & { error?: string };
  if (!r.ok) throw new Error(body.error || "Something went wrong. Please try again.");
  return body;
}

export async function loggedIn(): Promise<boolean> {
  try {
    const r = await call<{ user: unknown }>("/api/me");
    return !!r.user;
  } catch {
    return false;
  }
}
export const listSkins = () => call<{ skins: SkinSummary[]; max: number }>("/api/skins");
// The spec comes back as stored, moved to the current version by the server when it can. The
// page runs migrate on it again (it changes nothing twice) and shows the notes once.
export const getSkin = (id: string) => call<SkinSummary & { spec: unknown; notes?: string[] }>(`/api/skins/${encodeURIComponent(id)}`);
export const saveSkin = (name: string, spec: ThemeSpec, id?: string) =>
  call<SkinSummary>("/api/skins", { method: "POST", body: JSON.stringify({ ...(id ? { id } : {}), name, spec: forSaving(spec) }) });
export const deleteSkin = (id: string) => call<{ ok: true }>(`/api/skins/${encodeURIComponent(id)}`, { method: "DELETE" });

// A picture tried from the buyer's device lives only in this browser (a blob: address).
// It never leaves the device, so it is taken out before saving.
export function hasDevicePicture(spec: ThemeSpec): boolean {
  return !!spec.images.background?.startsWith("blob:");
}
export function forSaving(spec: ThemeSpec): ThemeSpec {
  if (!hasDevicePicture(spec)) return spec;
  const copy = structuredClone(spec);
  delete copy.images.background;
  return copy;
}

// The draft: what is on screen, kept in this browser only.
const DRAFT = "musewith-preview-draft";
// spec: the page always writes the current version. A draft from an older page may hold an
// older one, so the page runs migrate on what it reads.
export interface Draft<S = unknown> {
  base: string;
  savedId?: string;
  name: string;
  spec: S;
}
export function readDraft(): Draft | null {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT) ?? "null") as Draft | null;
    return d && typeof d.base === "string" && d.spec && typeof d.spec === "object" ? d : null;
  } catch {
    return null;
  }
}
export function writeDraft(d: Draft<ThemeSpec>): void {
  try {
    localStorage.setItem(DRAFT, JSON.stringify({ ...d, spec: forSaving(d.spec) }));
  } catch {}
}
export function clearDraft(): void {
  try {
    localStorage.removeItem(DRAFT);
  } catch {}
}
