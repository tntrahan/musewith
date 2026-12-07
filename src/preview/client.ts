// The live preview page in the buyer's browser: /skin-builder/preview/
// Loads the preview pack (built by scripts/build-preview.ts), puts the page together with
// composePreview, and shows it in a locked-down frame. The fine-tune panel (tune.ts) edits a
// copy of the picked skin, and the frame redraws after each change. Bundled to
// site/skin-builder/preview/preview.js by scripts/build-preview.ts.
//
// Protection (CLAUDE.md section 7): the pack holds no Jcink templates, macros or wrapper.
// Class names are scrambled fresh on every render and stylesheet comments dropped (scramble.ts). The frame adds
// a watermark built into the page's styles and blocks right-click and copying
// as a speed bump. It never blocks dev tools. The frame runs without the site's origin, so
// skin scripts can't read the visitor's MuseWith login.

import { mix } from "../color/color";
import "./wa";
import type { ThemeSpec } from "../spec/schema";
import type { Pack, PackPage, PackPart, PreviewPage } from "./pack";
import { composePreview } from "./compose";
import { compactStyles, scrambleClasses } from "./scramble";
import { buildTuner, PHONE_QUERY, type FontGroup, type PartEntry, type PickedElement, type Seen } from "./tune";

// Phones get the free changes and a small preview that stays in view (Tracey, 2026-12-05).
const onPhone = matchMedia(PHONE_QUERY);
import { dropPiece, moveAcross, movePiece, moveToSlot, partFields, pieceAt, setSlotRows, slotRows, usesCoverField } from "../render/blocks";
import type { FieldInfo } from "../render/frame";
import { BLOCK_KINDS, LAYOUT_SECTIONS, NUDGE_MAX, type BlockKind, type LayoutSection, type SlotEntry } from "../spec/sections";
import { type EmptySlot, protect, type ScrollMark } from "./frame-script";
import { clearDraft, deleteSkin, getSkin, hasDevicePicture, listSkins, loggedIn, readDraft, saveSkin, writeDraft, type SkinSummary } from "./saved";

interface SpecEntry {
  id: string;
  name: string;
  spec: ThemeSpec;
}

const ROOT = "/skin-builder/preview/pack/";
const cache = new Map<string, Promise<unknown>>();
function load<T>(file: string): Promise<T> {
  if (!cache.has(file)) {
    cache.set(
      file,
      fetch(ROOT + file).then((r) => {
        if (!r.ok) throw new Error(`Could not load ${file}`);
        return r.json();
      }),
    );
  }
  return cache.get(file) as Promise<T>;
}

const state = {
  spec: "",
  page: "index" as PreviewPage,
  theme: "light" as "light" | "dark",
  width: "desktop" as View,
  // Zoom in: show a shrunk view at full size, with scrolling.
  zoom: false,
  scroll: null as ScrollMark | null,
  // Move mode: boxes a part marks as movable can be dragged in the preview.
  move: false,
  // Style things: any element can be picked in the preview and styled in the panel.
  style: false,
  picked: null as PickedElement | null,
};
// The buyer's edited copy of each example skin, kept while they switch between skins.
const edited = new Map<string, ThemeSpec>();
let original: SpecEntry[] = [];

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const current = (): ThemeSpec => {
  if (!edited.has(state.spec)) edited.set(state.spec, structuredClone((original.find((s) => s.id === state.spec) ?? original[0]!).spec));
  return edited.get(state.spec)!;
};

addEventListener("message", (e) => {
  const frame = $<HTMLIFrameElement>("pv-frame");
  if (e.source !== frame.contentWindow) return;
  if (typeof e.data?.mwScroll?.top === "number") state.scroll = e.data.mwScroll;
  // A box the buyer dragged in move mode: save its place and redraw from the spec.
  const mv = e.data?.mwMove;
  if (mv && typeof mv.id === "string" && typeof mv.x === "number" && typeof mv.y === "number") {
    const spec = current();
    (spec.tokens.positions ??= {})[mv.id] = { x: Math.min(1, Math.max(0, mv.x)), y: Math.min(1, Math.max(0, mv.y)) };
    onMoved?.();
    void render();
  }
  // A piece the buyer dragged or moved with the keys in move mode (src/render/blocks.ts).
  const pc = e.data?.mwPiece;
  if (pc && typeof pc.id === "string") {
    // A drop that changes nothing (onto a spot that doesn't take the piece) still redraws, so
    // the piece goes back where it was.
    if (applyPieceMove(pc)) onMoved?.();
    void render();
  }
  // An element the buyer picked in Style things mode.
  const pk = e.data?.mwPick;
  if (state.style && Array.isArray(pk?.chain) && pk.chain.length && typeof pk.chain[0].a === "string") {
    state.picked = pickedFrom(pk.chain);
    onPicked?.();
  }
  // Where a color is used: none on this page, so try the next sample page.
  if (typeof e.data?.mwFound === "number" && finding) {
    const next = e.data.mwFound === 0 ? finding.pages.shift() : undefined;
    if (next) {
      state.page = next;
      state.scroll = null;
      void render();
    } else finding = null;
  }
  // A sample link inside the preview: show that sample page.
  const go = e.data?.mwGo;
  if (go === "index" || go === "forum" || go === "topic" || go === "profile" || go === "members") {
    state.page = go;
    state.scroll = null;
    void render();
  }
});

// ---------- Saving (src/preview/saved.ts) ----------

// The saved skin on screen, if any, and its last saved spec (Undo all changes goes back to it).
const saved = { id: "", spec: null as ThemeSpec | null, list: [] as SkinSummary[], max: 25, member: false };
const saveStatus = (text: string) => ($("pv-save-status").textContent = text);

let draftTimer: ReturnType<typeof setTimeout> | undefined;
function keepDraft(): void {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => writeDraft({ base: state.spec, ...(saved.id ? { savedId: saved.id } : {}), name: $<HTMLInputElement>("pv-name").value, spec: current() }), 400);
}

function drawSaveRow(): void {
  $("pv-login").hidden = saved.member;
  $("pv-save-tools").hidden = !saved.member;
  if (!saved.member) return;
  $("pv-save").textContent = saved.id ? "Save changes" : "Save";
  $("pv-save-new").hidden = !saved.id;
  $("pv-delete").hidden = !saved.id;
  const pick = $<HTMLSelectElement>("pv-saved");
  pick.replaceChildren(
    Object.assign(document.createElement("option"), { value: "", textContent: saved.list.length ? `Your saved skins (${saved.list.length} of ${saved.max})` : "No saved skins yet" }),
    ...saved.list.map((s) => Object.assign(document.createElement("option"), { value: s.id, textContent: s.name })),
  );
  pick.value = saved.id;
  pick.disabled = !saved.list.length;
}

async function refreshList(): Promise<void> {
  const r = await listSkins();
  saved.list = r.skins;
  saved.max = r.max;
}

// A skin saved before a part's spots changed may name a spot the part no longer has. Drop
// those arrangements, so the skin opens with the part's own order there.
function tidySlots(spec: ThemeSpec): ThemeSpec {
  for (const section of LAYOUT_SECTIONS) {
    const pick = spec.parts[section];
    const have = loadedParts.find((p) => p.id === pick.part)?.slots ?? {};
    for (const key of ["slots", "layout", "pieces"] as const) {
      const map = pick[key] as Record<string, unknown> | undefined;
      if (!map) continue;
      for (const name of Object.keys(map)) if (!(name in have)) delete map[name];
      if (!Object.keys(map).length) delete pick[key];
    }
  }
  return spec;
}

async function openSaved(id: string, redraw: () => void): Promise<void> {
  saveStatus("Opening…");
  try {
    const s = await getSkin(id);
    saved.id = s.id;
    saved.spec = structuredClone(s.spec);
    edited.set(state.spec, tidySlots(s.spec));
    $<HTMLInputElement>("pv-name").value = s.name;
    history.replaceState(null, "", `?skin=${encodeURIComponent(s.id)}`);
    clearDraft();
    saveStatus(`Opened ${s.name}.`);
  } catch (e) {
    saveStatus((e as Error).message);
  }
  drawSaveRow();
  redraw();
  void render();
}

async function save(asNew: boolean): Promise<void> {
  const nameIn = $<HTMLInputElement>("pv-name");
  const name = nameIn.value.trim() || current().board.name;
  nameIn.value = name;
  const spec = current();
  saveStatus("Saving…");
  try {
    const r = await saveSkin(name, spec, asNew ? undefined : saved.id || undefined);
    saved.id = r.id;
    saved.spec = structuredClone(spec);
    history.replaceState(null, "", `?skin=${encodeURIComponent(r.id)}`);
    await refreshList();
    clearDraft();
    saveStatus(`Saved ${r.name}.${hasDevicePicture(spec) ? " The picture from this device stays here only. Paste its address from your board's File Manager to keep it." : ""}`);
  } catch (e) {
    saveStatus((e as Error).message);
  }
  drawSaveRow();
}

// A color the buyer opened in the panel, while the preview looks for where it shows.
let finding: { hex: string; kind: "text" | "fill" | "line"; pages: PreviewPage[] } | null = null;
function sendFind(): void {
  if (finding) $<HTMLIFrameElement>("pv-frame").contentWindow?.postMessage({ mwFind: { hex: finding.hex, kind: finding.kind } }, "*");
}

// Set by start(): lets the panel's position sliders follow a drag.
let onMoved: (() => void) | undefined;
let onPicked: (() => void) | undefined;
// The kind of each block the loaded parts use, by block id, to name a picked element.
const blockKinds = new Map<string, string>();

// ---------- Style things: naming what the buyer picked ----------
const TEMPLATE_WORDS: Record<string, string> = {
  mini_profile: "Mini profile",
  post_row: "Post",
  profile: "Profile",
  forum_row: "Forum row",
  cat_head: "Category",
  topic_row: "Topic row",
  topic_list_head: "Topic list",
  board_stats: "Board stats",
  memberlist_row: "Member list entry",
  memberlist_head: "Member list",
  subf_head: "Subforums",
  redirect_row: "Link forum",
  crumbs: "Breadcrumb",
};
const TAG_WORDS: Record<string, string> = {
  a: "link",
  img: "picture",
  p: "paragraph",
  ul: "list",
  ol: "list",
  li: "list item",
  button: "button",
  input: "box to type in",
  form: "form",
  nav: "menu",
  span: "words",
  strong: "bold words",
  b: "bold words",
  em: "words",
  i: "words",
  time: "date",
  table: "table",
  tr: "table row",
  td: "table cell",
  th: "table cell",
  label: "label",
  svg: "drawing",
  details: "drop-down",
  summary: "drop-down label",
  select: "menu",
  h1: "heading",
  h2: "heading",
  h3: "heading",
  h4: "heading",
  h5: "heading",
  h6: "heading",
};
function sourceWords(address: string): string {
  const source = address.split("@")[0]!;
  if (source === "zones/wrapper") return "Page zone";
  if (source.includes("/")) {
    const [part, tpl] = source.split("/") as [string, string];
    if (tpl === "wrapper") return SECTION_WORDS[part.split(".")[0]!] ?? "Page";
    return TEMPLATE_WORDS[tpl] ?? "Page";
  }
  const kind = blockKinds.get(source);
  return kind ? (BLOCK_KINDS[kind as BlockKind] ?? "Piece") : "Piece";
}
const SECTION_WORDS: Record<string, string> = { header: "Header", navigation: "Menu" };
function nameOf(x: { a: string; tag: string; text?: string }): string {
  const words = (x.text ?? "").replace(/\s+/g, " ").trim();
  const short = words.length > 28 ? `${words.slice(0, 26)}…` : words;
  return `${sourceWords(x.a)}: ${TAG_WORDS[x.tag] ?? "box"}${short ? ` "${short}"` : ""}`;
}
// A computed color as hex: "rgb(...)", "rgba(...)" or "color(srgb r g b / a)" (color-mix
// results). See-through colors give "".
function parseColor(rgb: string): { hex: string; alpha: number } | null {
  const hex = (v: number[]) => "#" + v.map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join("");
  const srgb = /^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(rgb ?? "");
  if (srgb) return { hex: hex([srgb[1], srgb[2], srgb[3]].map((v) => Number(v) * 255)), alpha: srgb[4] === undefined ? 1 : Number(srgb[4]) };
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(rgb ?? "");
  return m ? { hex: hex([m[1], m[2], m[3]].map(Number)), alpha: m[4] === undefined ? 1 : Number(m[4]) } : null;
}
const toHex = (rgb: string) => {
  const c = parseColor(rgb);
  return c && c.alpha > 0 ? c.hex : "";
};
// The color the eye sees behind an element: its fills from the outermost solid one in,
// each see-through tint blended over what is under it.
function composite(layers: unknown): string {
  if (!Array.isArray(layers)) return "";
  const list = layers.map((l) => parseColor(String(l))).filter((c): c is { hex: string; alpha: number } => !!c && c.alpha > 0);
  if (!list.length) return "";
  let out = list[list.length - 1]!.hex;
  for (let i = list.length - 2; i >= 0; i--) out = mix(out, list[i]!.hex, Math.min(1, list[i]!.alpha));
  return out;
}
type ChainItem = { a: string; tag: string; text?: string; fg?: string; bg?: string[]; theme?: string; now?: Record<string, unknown>; kids?: number[]; me?: number };
function seenOf(x: ChainItem, theme: string | undefined): Seen | undefined {
  const color = toHex(String(x.fg ?? ""));
  const behind = composite(x.bg);
  return color && behind && (theme === "light" || theme === "dark") ? { theme, color, behind } : undefined;
}
function pickedFrom(chain: ChainItem[]): PickedElement {
  const first = chain[0]!;
  const now = (first.now ?? {}) as Record<string, number | string>;
  const num = (k: string) => (typeof now[k] === "number" && Number.isFinite(now[k]) ? (now[k] as number) : 0);
  return {
    address: first.a,
    name: nameOf(first),
    parents: chain.slice(1).map((c) => ({ address: c.a, name: nameOf(c), seen: seenOf(c, first.theme) })),
    seen: seenOf(first, first.theme),
    now: { size: num("size"), weight: num("weight"), spacing: num("spacing"), lineHeight: Math.round(num("lineHeight") * 20) / 20, padX: num("padX"), padY: num("padY"), radius: num("radius"), opacity: num("opacity"), color: toHex(String(now.color ?? "")), background: toHex(String(now.background ?? "")) },
    ...(Array.isArray(first.kids) && typeof first.me === "number" ? { kids: first.kids.filter((n) => Number.isInteger(n)), me: first.me } : {}),
    phone: state.width === "phone",
  };
}
let loadedParts: PartEntry[] = [];

// "<section>.<slot>.<number>" from the frame. Returns true when the spec changed.
function applyPieceMove(m: { id: string; to?: unknown; where?: unknown; move?: unknown; dx?: unknown; dy?: unknown; toSlot?: unknown; side?: unknown }): boolean {
  const [section, slot, num] = m.id.split(".");
  const spec = current();
  if (!section || !slot || !(LAYOUT_SECTIONS as readonly string[]).includes(section)) return false;
  const pick = spec.parts[section as LayoutSection];
  const dflt = loadedParts.find((p) => p.id === pick.part)?.slots?.[slot]?.default;
  if (!dflt) return false;
  const list = (pick.slots?.[slot] ?? dflt) as SlotEntry[];
  let rows = slotRows(list, pick.layout?.[slot]);
  const at = pieceAt(rows, Number(num));
  if (!at) return false;
  // Another spot of the same component (a page zone, a column, the other side of a post): the
  // piece moves there when that spot takes it and doesn't hold one already.
  const takes = (slot2: string) => {
    const there = loadedParts.find((p) => p.id === pick.part)?.slots?.[slot2];
    const entry = rows[at[0]]!.items[at[1]]!.entry;
    const kind = typeof entry === "string" ? entry : entry.kind;
    if (!there || !there.kinds.includes(kind)) return null;
    const holds = (pick.slots?.[slot2] ?? there.default) as SlotEntry[];
    if (typeof entry === "string" && holds.some((e) => e === kind)) return null;
    return there;
  };
  // Into the other wrapper part: header (with its page zones) to menu, or menu to header.
  const across = (toSection: string, slot2: string, target?: { index: number; where: "before" | "after" | "above" | "below" }): boolean => {
    const wrap = ["header", "navigation"];
    if (!wrap.includes(section) || !wrap.includes(toSection) || toSection === section) return false;
    const toPick = spec.parts[toSection as LayoutSection];
    const there = loadedParts.find((p) => p.id === toPick.part)?.slots?.[slot2];
    const entry = rows[at[0]]!.items[at[1]]!.entry;
    const kind = typeof entry === "string" ? entry : entry.kind;
    if (!there || !there.kinds.includes(kind)) return false;
    const holds = (toPick.slots?.[slot2] ?? there.default) as SlotEntry[];
    if (typeof entry === "string" && holds.some((e) => e === kind)) return false;
    moveAcross(pick, slot, dflt as SlotEntry[], Number(num), toPick, slot2, there.default as SlotEntry[], target);
    keepDraft();
    return true;
  };
  if (typeof m.toSlot === "string") {
    const [s2, slot2] = m.toSlot.split(".");
    if (s2 && slot2 && s2 !== section) return across(s2, slot2);
    const there = s2 === section && slot2 && slot2 !== slot ? takes(slot2) : null;
    if (!there) return false;
    moveToSlot(pick, slot, dflt as SlotEntry[], Number(num), slot2!, there.default as SlotEntry[]);
    keepDraft();
    return true;
  }
  if (typeof m.to === "string" && ["before", "after", "above", "below"].includes(m.where as string)) {
    const [s2, slot2, num2] = m.to.split(".");
    if (s2 && slot2 && s2 !== section) return across(s2, slot2, { index: Number(num2), where: m.where as "before" });
    if (s2 === section && slot2 && slot2 !== slot) {
      const there = takes(slot2);
      if (!there) return false;
      moveToSlot(pick, slot, dflt as SlotEntry[], Number(num), slot2, there.default as SlotEntry[], { index: Number(num2), where: m.where as "before" });
      keepDraft();
      return true;
    }
    const to = s2 === section && slot2 === slot ? pieceAt(rows, Number(num2)) : null;
    if (!to) return false;
    rows = dropPiece(rows, at[0], at[1], to[0], to[1], m.where as "before");
  } else if (m.side === "start" || m.side === "center" || m.side === "end") {
    // Dropped on empty room in its own box: the piece lines up there, on a row of its own so
    // its neighbors stay put, and loses any nudge so it lands where it was dropped.
    rows = rows.map((x) => ({ ...x, items: x.items.slice() }));
    const row = rows[at[0]]!;
    const [item] = row.items.splice(at[1], 1);
    delete item!.nudge;
    if (row.items.length) rows.splice(at[0] + (at[1] === 0 ? 0 : 1), 0, { align: m.side, items: [item!] });
    else rows[at[0]] = { align: m.side, items: [item!] };
  } else if (m.move === "up" || m.move === "down" || m.move === "left" || m.move === "right") {
    rows = movePiece(rows, at[0], at[1], m.move);
  } else if (typeof m.dx === "number" && typeof m.dy === "number") {
    const it = rows[at[0]]!.items[at[1]]!;
    const was = it.nudge ?? [0, 0];
    it.nudge = [Math.max(-NUDGE_MAX, Math.min(NUDGE_MAX, Math.round(was[0] + m.dx))), Math.max(-NUDGE_MAX, Math.min(NUDGE_MAX, Math.round(was[1] + m.dy)))];
  } else return false;
  setSlotRows(pick, slot, rows, dflt as SlotEntry[]);
  keepDraft();
  return true;
}

let drawing = 0;
let fieldRoles: Record<string, FieldInfo> = {};
let tunerRedraw: (() => void) | null = null;
async function render(): Promise<void> {
  const mine = ++drawing;
  const status = $("pv-status");
  status.textContent = "Loading…";
  try {
    const spec = current();
    const [base, page] = await Promise.all([load<Pack["base"]>("base.json"), load<PackPage>(`pages/${state.page}.json`)]);
    const ids = Object.values(spec.parts).map((p) => p.part);
    const parts: Record<string, PackPart> = {};
    await Promise.all(ids.map(async (id) => (parts[id] = await load<PackPart>(`parts/${id}.json`))));
    for (const part of Object.values(parts)) for (const info of Object.values(part.manifest.slots ?? {})) for (const [kind, id] of Object.entries(info.blocks)) if (id) blockKinds.set(id, kind);
    // A newer change started while this one loaded. Let it draw instead.
    if (mine !== drawing) return;
    // The custom field spots the picked parts use, for the panel's field matching.
    const roles: Record<string, FieldInfo> = {};
    for (const section of LAYOUT_SECTIONS) {
      const part = parts[spec.parts[section].part]!;
      Object.assign(roles, partFields(part.manifest, spec.parts[section], (id) => part.blocks[id]?.fields));
    }
    if (!usesCoverField(spec.tokens)) delete roles.cover;
    if (JSON.stringify(roles) !== JSON.stringify(fieldRoles)) {
      fieldRoles = roles;
      tunerRedraw?.();
    }

    // Themes this skin has. A one-theme skin hides the other.
    const themes = spec.tokens.themes;
    const hasLight = !!themes.light;
    const hasDark = !!themes.dark;
    if (state.theme === "dark" && !hasDark) state.theme = "light";
    if (state.theme === "light" && !hasLight) state.theme = "dark";
    for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]")) {
      const t = b.dataset.themePick as "light" | "dark";
      b.hidden = t === "dark" ? !hasDark : !hasLight;
    }

    // Positions and nudges apply on wide screens only, so moving is for Desktop and Tablet.
    // Drag handles show on wide views whenever Move things is off.
    const styling = state.style;
    const moving = !styling && state.move && state.width !== "phone";
    const handles = !styling && !moving && state.width !== "phone" && !onPhone.matches;
    const { html } = composePreview(spec, { base, page, parts }, state.page, { theme: state.theme, markPieces: moving || handles, inspect: styling });
    const frame = $<HTMLIFrameElement>("pv-frame");
    // Every spot of every component: the empty ones show while a piece drags, and the frame
    // checks what a spot takes before it offers a drop across the header and menu.
    const empty: EmptySlot[] = [];
    if (moving || handles) {
      for (const section of LAYOUT_SECTIONS) {
        const pick = spec.parts[section];
        for (const [name, info] of Object.entries(loadedParts.find((p) => p.id === pick.part)?.slots ?? {})) {
          const holds = (pick.slots?.[name] ?? info.default) as SlotEntry[];
          empty.push({ id: `${section}.${name}`, label: info.label, kinds: info.kinds, empty: !holds.length, held: holds.filter((e): e is string => typeof e === "string") });
        }
      }
    }
    frame.srcdoc = protect(compactStyles(scrambleClasses(html).html), state.scroll, styling ? "pick" : moving ? "move" : handles ? "handles" : "", empty, state.picked?.address ?? null);
    const note = $("pv-move-note");
    note.hidden = !state.move;
    note.textContent = state.width === "phone" ? "Switch to Desktop or Tablet to move things. On phones, boxes stack in their usual place." : html.includes("data-mw-move") || html.includes("data-mw-piece") ? "Drag a dashed box to move it. Drop a piece on another piece to put it beside, above or below it. Drop it anywhere else to nudge it a little. Arrow keys work too." : "Nothing on this page can move yet. Try the Hero image header on the Index.";
    fit();
    status.textContent = "";
  } catch (e) {
    console.error(e);
    status.textContent = "The preview didn't load. Please refresh the page and try again.";
  }
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-page]")) b.setAttribute("aria-pressed", String(b.dataset.page === state.page));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]")) b.setAttribute("aria-pressed", String(b.dataset.themePick === state.theme));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-width]")) b.setAttribute("aria-pressed", String(b.dataset.width === state.width));
  $("pv-move").setAttribute("aria-pressed", String(state.move));
  $("pv-style").setAttribute("aria-pressed", String(state.style));
}

// The real page width of each view. Desktop is at least 1280px, wider when the stage is.
type View = "desktop" | "tablet" | "phone";
const VIEW_WIDTH: Record<View, number> = { desktop: 1280, tablet: 768, phone: 375 };

// Draws the page at the view's real width, then shrinks it to fit a narrower stage, so a
// phone can show the true desktop layout. The frame keeps 80% of the screen's height on
// screen, and shows more of the page the more it shrinks.
function fit(): void {
  const box = $("pv-fit");
  const frame = $<HTMLIFrameElement>("pv-frame");
  const zoom = $<HTMLButtonElement>("pv-zoom");
  const stage = box.parentElement!;
  const pad = parseFloat(getComputedStyle(stage).paddingLeft) + parseFloat(getComputedStyle(stage).paddingRight);
  const avail = Math.max(200, stage.clientWidth - pad);
  const width = state.width === "desktop" ? Math.max(avail, VIEW_WIDTH.desktop) : VIEW_WIDTH[state.width];
  const shrunk = avail < width;
  const scale = shrunk && !state.zoom ? avail / width : 1;
  const tall = Math.round(innerHeight * (onPhone.matches ? 0.42 : 0.8));
  frame.style.width = `${width}px`;
  frame.style.height = `${Math.round(tall / scale)}px`;
  frame.style.transform = scale < 1 ? `scale(${scale})` : "";
  box.style.width = `${Math.min(avail, width * scale)}px`;
  box.style.height = `${tall}px`;
  box.classList.toggle("pv-zoomed", shrunk && state.zoom);
  zoom.hidden = !shrunk;
  zoom.setAttribute("aria-pressed", String(state.zoom));
  zoom.textContent = state.zoom ? "Fit to screen" : "Zoom in";
}

// Sliders and color pickers fire many times a second. Redraw once they settle.
let timer: ReturnType<typeof setTimeout> | undefined;
const renderSoon = () => {
  clearTimeout(timer);
  timer = setTimeout(() => void render(), 180);
};

async function start(): Promise<void> {
  const [specs, partList, fonts] = await Promise.all([load<SpecEntry[]>("specs.json"), load<PartEntry[]>("parts.json"), load<{ groups: FontGroup[] }>("fonts.json")]);
  loadedParts = partList;
  original = specs;
  // A color search that moved to another sample page carries on once that page loads.
  $<HTMLIFrameElement>("pv-frame").addEventListener("load", sendFind);
  const select = $<HTMLSelectElement>("pv-spec");
  for (const s of specs) select.append(Object.assign(document.createElement("option"), { value: s.id, textContent: s.name }));
  // One base skin: show its name, not a menu with one choice.
  if (specs.length === 1) {
    select.hidden = true;
    select.previousElementSibling?.removeAttribute("for");
    Object.assign($("pv-base"), { hidden: false, textContent: specs[0]!.name });
  }
  state.spec = specs[0]!.id;
  if (specs[0]!.spec.tokens.themes.defaultTheme === "dark") state.theme = "dark";

  const tuner = buildTuner($("pv-tune"), {
    parts: partList,
    fonts: fonts.groups,
    spec: current,
    // The theme on screen, moved to the other one when the skin no longer has it.
    theme: () => {
      const has = current().tokens.themes;
      if (!has[state.theme]) state.theme = has.light ? "light" : "dark";
      return state.theme;
    },
    change(edit, rebuild) {
      finding = null;
      edit(current());
      if (rebuild) tuner.redraw();
      else tuner.refresh();
      renderSoon();
      keepDraft();
    },
    fieldRoles: () => fieldRoles,
    picked: () => state.picked,
    pick(address) {
      if (!address) {
        state.picked = null;
        $<HTMLIFrameElement>("pv-frame").contentWindow?.postMessage({ mwSelect: null }, "*");
        tuner.redraw();
        return;
      }
      // Stepping out to a box around the picked element. Sliders start from the layout's
      // usual values, since the frame measured only the element first picked.
      const p = state.picked;
      if (p?.address === address) {
        tuner.redraw();
        return;
      }
      const at = p ? p.parents.findIndex((x) => x.address === address) : -1;
      if (p && at >= 0) state.picked = { address, name: p.parents[at]!.name, parents: p.parents.slice(at + 1), now: { ...p.now, padX: 0, padY: 0, radius: 0, color: "", background: "" }, seen: p.parents[at]!.seen, phone: p.phone };
      else {
        // An element named by a readability warning: pick it fresh and turn Style things on.
        state.picked = { address, name: sourceWords(address), parents: [], now: { size: 0, weight: 0, spacing: 0, lineHeight: 0, padX: 0, padY: 0, radius: 0, opacity: 0, color: "", background: "" }, phone: state.width === "phone" };
        if (!state.style) {
          state.style = true;
          state.move = false;
          $("pv-style-note").hidden = false;
          tuner.redraw();
          void render();
          return;
        }
      }
      $<HTMLIFrameElement>("pv-frame").contentWindow?.postMessage({ mwSelect: address }, "*");
      tuner.redraw();
    },
    showColor(hex, kind) {
      // Try the page on screen first, then the other sample pages.
      finding = { hex, kind, pages: (["index", "topic", "profile", "forum", "members"] as const).filter((p) => p !== state.page) };
      sendFind();
    },
    showPage(page) {
      if (state.page === page) return;
      state.page = page;
      state.scroll = null;
      void render();
    },
    reset() {
      // Back to the saved version when a saved skin is open, else to the base skin.
      if (saved.spec) edited.set(state.spec, structuredClone(saved.spec));
      else edited.delete(state.spec);
      clearDraft();
      tuner.redraw();
      void render();
    },
  });
  tunerRedraw = () => tuner.redraw();

  onMoved = () => {
    tuner.redraw();
    keepDraft();
  };

  // Saving: members see the save tools, visitors a login link. A draft in this browser
  // brings back unsaved changes after a login or a refresh.
  const redraw = () => tuner.redraw();
  saved.member = await loggedIn();
  const wanted = new URLSearchParams(location.search).get("skin");
  const draft = readDraft();
  if (saved.member) {
    await refreshList().catch(() => {});
    const id = wanted ?? draft?.savedId;
    if (id && saved.list.some((x) => x.id === id)) {
      await openSaved(id, redraw);
      // Unsaved changes to that skin come back on top of the saved version.
      if (draft && draft.savedId === id) {
        edited.set(state.spec, tidySlots(draft.spec));
        $<HTMLInputElement>("pv-name").value = draft.name;
        writeDraft(draft);
        saveStatus("Your unsaved changes are back. Press Save changes to keep them.");
      }
    }
  }
  if (!saved.id && draft && !draft.savedId && original.some((x) => x.id === draft.base)) {
    state.spec = draft.base;
    select.value = draft.base;
    edited.set(state.spec, tidySlots(draft.spec));
    $<HTMLInputElement>("pv-name").value = draft.name;
    writeDraft(draft);
    saveStatus(saved.member ? "Your unsaved changes are back. Press Save to keep them." : "Your changes from last time are back.");
  }
  drawSaveRow();
  $("pv-name").addEventListener("input", keepDraft);
  $("pv-save").addEventListener("click", () => void save(false));
  $("pv-save-new").addEventListener("click", () => void save(true));
  $<HTMLSelectElement>("pv-saved").addEventListener("change", (e) => {
    const id = (e.target as HTMLSelectElement).value;
    if (id) void openSaved(id, redraw);
  });
  $("pv-delete").addEventListener("click", async () => {
    const name = $<HTMLInputElement>("pv-name").value || "this skin";
    if (!saved.id || !confirm(`Delete ${name}? This can't be undone.`)) return;
    try {
      await deleteSkin(saved.id);
      saved.id = "";
      saved.spec = null;
      history.replaceState(null, "", location.pathname);
      await refreshList();
      keepDraft();
      saveStatus(`Deleted ${name}. What's on screen stays until you leave or press Undo all changes.`);
    } catch (e) {
      saveStatus((e as Error).message);
    }
    drawSaveRow();
  });
  $("pv-zoom").addEventListener("click", () => {
    state.zoom = !state.zoom;
    fit();
  });
  // Turning the phone or resizing the window changes how much the page shrinks.
  new ResizeObserver(() => fit()).observe($("pv-fit").parentElement!);
  // Moving things is for tablets and computers. On a phone the button hides and moving stops.
  const phoneMode = () => {
    $("pv-move").closest<HTMLElement>(".pv-row")!.hidden = onPhone.matches;
    if (onPhone.matches && state.move) {
      state.move = false;
      void render();
    }
    fit();
  };
  onPhone.addEventListener("change", phoneMode);
  phoneMode();
  $("pv-move").addEventListener("click", () => {
    state.move = !state.move;
    if (state.move) stopStyling();
    void render();
  });
  // Style things: pick any element in the preview and style it in the panel.
  const stopStyling = () => {
    state.style = false;
    state.picked = null;
    tuner.redraw();
  };
  $("pv-style").addEventListener("click", () => {
    if (state.style) stopStyling();
    else {
      state.style = true;
      state.move = false;
    }
    $("pv-style-note").hidden = !state.style;
    void render();
  });
  onPicked = () => {
    tuner.redraw();
    // The settings open at the top of the panel. On a phone the panel sits under the preview.
    $("pv-tune").scrollTo({ top: 0 });
  };
  select.addEventListener("change", () => {
    state.spec = select.value;
    state.scroll = null;
    tuner.redraw();
    void render();
  });
  document.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>(".pv-tools button");
    if (!b) return;
    if (b.dataset.page) {
      state.page = b.dataset.page as PreviewPage;
      state.scroll = null;
    } else if (b.dataset.themePick) state.theme = b.dataset.themePick as "light" | "dark";
    else if (b.dataset.width) {
      state.width = b.dataset.width as View;
      state.zoom = false;
    }
    else return;
    // Colors edit the theme on screen, so the panel follows the theme.
    tuner.redraw();
    void render();
  });
  await render();
  tuner.redraw();
}

void start();
