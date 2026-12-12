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

import { pageOf } from "../editor/page-edits";
import { pageNavKind, withBuyerBoxes } from "../spec/arrangement";
import { mix } from "../color/color";
import "./wa";
import type { ThemeSpec } from "../spec/schema";
import type { Pack, PackBlocks, PackPage, PackPart, PreviewPage } from "./pack";
import { composePreview } from "./compose";
import { compactStyles, scrambleClasses } from "./scramble";
import { buildTuner, PHONE_QUERY, SECTION_LABELS, type FontGroup, type PartEntry, type PickedElement, type Seen } from "./tune";

// Phones get the free changes and a small preview that stays in view (Tracey, 2026-12-05).
const onPhone = matchMedia(PHONE_QUERY);
import { partFields, usesCoverField } from "../render/blocks";
import { withBoxSlots, type FieldInfo } from "../render/frame";
import { BLOCK_KINDS, LAYOUT_SECTIONS, SPLITS, type BlockKind, type LayoutSection } from "../spec/sections";
import { protect } from "./frame-script";
import { migrate, MigrateError } from "../spec/migrate";
import { canvasKey, isPanel, layerOf, PICTURE_START, seenBy } from "../spec/canvas";
import { cardReady, cardZones, MINI_COLS, sameTemplate, zoneTemplate, ZONES } from "../spec/card";
import { OWN_PIECE_NAMES, CANVAS_COLS, CANVAS_DESIGN_WIDTH, SHAPE_BLOCKS, canvasReady, type PieceSettings } from "../spec/sections";
import { allPieces, arrangementOf, renderPick, startGrid, componentOf, componentSlots, isOwn, kindOf, pieceBlock, type LibraryIndex } from "../spec/arrangement";
import { briefOf, type ScopeBriefs } from "../editor/scope-words";
import { EditorSession, type ChangeWhy } from "../editor/session";
import type { PieceRef } from "../editor/edits";
import type { ElementFacts } from "../spec/arrangement";
import type { FrameBoot, FromFrame, ScrollAnchor, SelectRef, SlotMeta } from "../editor/protocol";
import type { SlotEntry } from "../spec/sections";
import { Stage } from "./stage";
import { Drawer } from "./drawer";

// The frame runtime (src/editor/frame/), bundled by scripts/build-preview.ts.
declare const __MW_FRAME__: string;
// A stamp of the pack this script was built with (scripts/build-preview.ts).
declare const __MW_PACK__: string;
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
      fetch(`${ROOT}${file}?v=${__MW_PACK__}`).then((r) => {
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
  // An extra theme on screen (part 11), 1 for the first, or null.
  extra: null as number | null,
  // Who looks at the board (Tracey, 2026-12-07: account links were hidden, so they couldn't
  // move). The sample pages are a guest's. Member turns on what members see.
  viewer: "member" as "member" | "guest",
  // Phones open in the Phone view (approved 2026-12-07).
  width: (matchMedia("(max-width: 699px)").matches ? "phone" : "desktop") as View,
  // Zoom in: show a shrunk view at full size, with scrolling.
  zoom: false,
  scroll: null as ScrollAnchor | null,
  // Clicking any element in the preview selects it and opens its settings (R7). selectedRef is
  // what the frame selected (a piece or an element), baked into the next frame.
  selected: null as PickedElement | null,
  selectedRef: null as SelectRef | null,
};
// One editor session per base skin, kept while the buyer switches between them. Every change
// goes through it (src/editor/session.ts): layout changes as Edits, look changes through look().
const sessions = new Map<string, EditorSession>();
let library!: LibraryIndex;
let original: SpecEntry[] = [];

// A plain sample member picture, drawn here so the preview loads nothing from another host.
const SAMPLE_ME = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;

// The page as a logged-in admin sees it. Jcink prints the viewer's group in class names
// (m-<group> shows member parts, g-<group> guest parts, acp- and mcp- the staff links), and
// the sample pages are a guest's (group 2). Only whole class names change.
function asMember(html: string): string {
  const swap: Record<string, string> = { "m-2": "m-4", "g-2": "g-4", "acp-0": "acp-1", "mcp-0": "mcp-1", "group-2": "group-4" };
  // The guest's welcome has no name. Members see a sample one, like the sample staff names.
  html = html.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g, "$1Member Name$2");
  // The Welcome piece's name has no username class: an empty span right after "Welcome".
  html = html.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g, "$1Member Name$2");
  // The viewer's own picture: a sample one where Jcink would print a member's (Tracey, 2026-12-09:
  // Your picture (menu) dropped onto the header showed an empty box).
  html = html.replaceAll("<!--mw:me-->", `<img src="${SAMPLE_ME}" alt="">`);
  // A canvas with pieces for one viewer reads Jcink's group number for its height (L1).
  html = html.replace(/\bdata-mw-g="2"/g, 'data-mw-g="4"');
  return html.replace(/\bclass=(["'])([^"']*)\1/g, (_m, q: string, v: string) => `class=${q}${v.split(/(\s+)/).map((t) => swap[t] ?? t).join("")}${q}`);
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
function session(): EditorSession {
  let ses = sessions.get(state.spec);
  if (!ses) {
    const base = (original.find((s) => s.id === state.spec) ?? original[0]!).spec;
    sessions.set(state.spec, (ses = new EditorSession(library, base, onChange)));
  }
  return ses;
}
const current = (): ThemeSpec => session().spec();

// Every change to the skin on screen: keep the draft, redraw the panel and the page. A look
// change from a slider redraws once it settles.
// What made the skin on screen: words grow their canvas frames only after the buyer's own change,
// never when a skin opens or Undo puts one back (canvas plan, K2).
let lastWhy: ChangeWhy = "load";
function onChange(_spec: ThemeSpec, why: ChangeWhy): void {
  lastWhy = why;
  // A skin opened, or put back as saved, is not a change of the buyer's to keep as a draft.
  if (why !== "load") keepDraft();
  drawHistory();
  if (why !== "look") {
    if (why !== "edit") unselect();
    tunerRedraw?.();
    void render();
  }
}

// A spec read from storage or the server, moved to the current spec version. Its notes say
// what changed, once, in the save status line.
function upgrade(raw: unknown, notes: string[] = []): ThemeSpec | null {
  try {
    const r = migrate(raw, library);
    const all = [...new Set([...notes, ...r.notes])];
    if (all.length) saveStatus(all.join(" "));
    return r.spec as unknown as ThemeSpec;
  } catch (e) {
    saveStatus(e instanceof MigrateError ? e.message : "This skin couldn't be opened.");
    return null;
  }
}

// The two preview frames (src/preview/stage.ts). Only the shown page's messages with its gen
// arrive here, already checked.
let stage!: Stage;
// A chip from Add pieces being dragged onto the page (src/preview/drawer.ts).
// Where a dropped ornament stamp starts on a canvas (48 columns, 8 px rows): a line arm wide and
// short, the rest about square on a desktop canvas (R12).
const STAMP_START: Record<string, { w: number; h: number }> = { ornline: { w: 12, h: 3 }, orncenter: { w: 3, h: 4 }, ornmark: { w: 2, h: 3 }, orncorner: { w: 4, h: 6 } };
let adding: { entry: SlotEntry; block?: string; settings?: PieceSettings } | null = null;
let drawer: Drawer | null = null;
let historyKeyFn: (e: { key: string; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean }) => boolean = () => false;
const refText = (r: PieceRef) => `${r.section}/${r.slot}/${r.id}`;

function fromFrame(m: FromFrame): void {
  switch (m.t) {
    case "scroll":
      state.scroll = m.anchor;
      return;
    case "select":
      if (!m.ref) {
        if (!state.selected) return;
        unselect();
        tunerRedraw?.();
        return;
      }
      state.selected = pickedFrom(m.chain, m.piece ? refText(m.piece) : undefined);
      state.selectedRef = m.ref;
      onPicked?.();
      return;
    case "drop": {
      // After the drop, the moved piece stays selected, in its new box.
      const ref = state.selectedRef;
      if (ref && "piece" in ref && refText(ref.piece) === refText(m.piece)) state.selectedRef = { piece: { ...m.target.slot, id: m.piece.id } };
      if (layoutEdit({ t: "drop", piece: m.piece, target: m.target })) landing = { ...m.target.slot, id: m.piece.id };
      return;
    }
    case "add":
      if (adding && m.target) layoutEdit({ t: "add", entry: adding.entry, ...(adding.block ? { block: adding.block } : {}), ...(adding.settings ? { settings: adding.settings } : {}), target: m.target });
      adding = null;
      return;
    case "resize":
      layoutEdit({ t: "resize", piece: m.piece, c: m.c, r: m.r, w: m.w, h: m.h, ...(m.fine ? { fine: m.fine } : {}) });
      return;
    case "remove":
      if (state.selected?.piece?.startsWith(refText(m.piece))) unselect();
      layoutEdit({ t: "remove", piece: m.piece });
      return;
    case "dropEl":
      layoutEdit({ t: "dropEl", el: m.el, target: m.target });
      return;
    case "page":
      layoutEdit(m.edit);
      return;
    case "hideEl":
      unselect();
      layoutEdit({ t: "hideEl", el: m.el });
      return;
    case "layer":
      layoutEdit({ t: "layer", piece: m.piece, to: m.to });
      return;
    case "copy":
      layoutEdit({ t: "copy", piece: m.piece });
      return;
    case "key":
      historyKeyFn({ key: m.key, ctrlKey: m.ctrl, metaKey: m.meta, shiftKey: m.shift });
      return;
    case "lost":
      // Never lost (T4): a dropped piece that can't be seen says so, and Undo brings it back.
      saveStatus("That piece landed where it can't be seen. Press Undo to bring it back.");
      return;
    case "found": {
      // Where a color is used: none on this page, so try the next sample page.
      if (!finding) return;
      const next = m.count === 0 ? finding.pages.shift() : undefined;
      if (next) {
        state.page = next;
        state.scroll = null;
        void render();
      } else finding = null;
      return;
    }
    case "colWidth":
      layoutEdit({ t: "zone", section: m.section, op: { op: "width", zone: m.zone, cols: m.cols } });
      return;
    case "fit":
      if (lastWhy === "edit" || lastWhy === "look") session().amend({ t: "fit", section: m.section, sizes: m.sizes });
      return;
    case "go":
      // A sample link inside the preview: show that sample page.
      state.page = m.page;
      state.scroll = null;
      void render();
      return;
  }
}

// A layout change from the frame. A refused one says why in the status line and changes nothing.
function layoutEdit(edit: Parameters<EditorSession["dispatch"]>[0]): boolean {
  finding = null;
  const r = session().dispatch(edit);
  if (!r.ok) saveStatus(r.reason);
  else if (r.notes.length) {
    saveStatus(r.notes.join(". ") + ".");
  }
  return r.ok;
}
// The piece just dropped, for the next frame to check (T4). Read once.
let landing: PieceRef | null = null;

// ---------- Saving (src/preview/saved.ts) ----------

// The saved skin on screen, if any, and its last saved spec (Undo all changes goes back to it).
const saved = { id: "", spec: null as ThemeSpec | null, list: [] as SkinSummary[], max: 25, member: false };
const saveStatus = (text: string) => ($("pv-save-status").textContent = text);
// A problem the buyer must act on: bold, boxed, with a Refresh button (Tracey, 2026-12-09:
// the plain line went unseen for minutes).
function showProblem(text: string): void {
  const status = $("pv-status");
  const again = document.createElement("button");
  again.type = "button";
  again.textContent = "Refresh page";
  again.addEventListener("click", () => location.reload());
  status.replaceChildren(text + " ", again);
  status.classList.add("pv-problem");
}

// ---------- Undo and Redo ----------
// The session keeps the history (src/editor/history.ts): one step per layout change, and quick
// steps from one look control merge. Each base skin has its own. Opening a saved skin starts
// it fresh.
function drawHistory(): void {
  const ses = sessions.get(state.spec);
  $<HTMLButtonElement>("pv-undo").disabled = !ses?.canUndo();
  $<HTMLButtonElement>("pv-redo").disabled = !ses?.canRedo();
}

let draftTimer: ReturnType<typeof setTimeout> | undefined;
function keepDraft(): void {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => writeDraft({ base: state.spec, ...(saved.id ? { savedId: saved.id } : {}), name: $<HTMLInputElement>("pv-name").value, spec: current() }), 400);
}

// Back to the saved version when a saved skin is open, else to the base skin. Undo brings the
// changes back.
let tunerCtxReset: () => void = () => {};

function drawSaveRow(): void {
  // "Back to saved" sits with the saving (approved 2026-12-07). With nothing saved it starts over.
  $("pv-back").textContent = saved.id ? "Back to saved" : "Start over";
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

async function openSaved(id: string, redraw: () => void): Promise<void> {
  saveStatus("Opening…");
  try {
    const s = await getSkin(id);
    saveStatus(`Opened ${s.name}.`);
    const spec = upgrade(s.spec, s.notes);
    if (!spec) return;
    saved.id = s.id;
    saved.spec = structuredClone(spec);
    $<HTMLInputElement>("pv-name").value = s.name;
    history.replaceState(null, "", `?skin=${encodeURIComponent(s.id)}`);
    clearDraft();
    session().load(spec, true);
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
  if (finding) stage.post({ t: "find", hex: finding.hex, kind: finding.kind });
}

let onPicked: (() => void) | undefined;
function unselect(): void {
  state.selected = null;
  state.selectedRef = null;
}
// The kind of each block the loaded parts use, by block id, to name a picked element.
const blockKinds = new Map<string, string>();

// A picked piece's address, "<section>/<slot>/<id>", as a PieceRef.
function pieceRef(address: string): PieceRef | null {
  const [section, slot, ...rest] = address.split("/");
  const id = rest.join("/"); // an element piece's id may hold a slash
  if (!section || !slot || !id || !(LAYOUT_SECTIONS as readonly string[]).includes(section)) return null;
  return { section: section as LayoutSection, slot, id };
}

// The parts a bundle piece (Last post, Started by and the rest) splits into in its spot. The
// split itself is an Edit, which checks the rest.
function splitParts(address: string): BlockKind[] {
  const ref = pieceRef(address);
  if (!ref) return [];
  const pick = current().parts[ref.section];
  // On a card's zone (L4): the piece from the zone, the kinds its template's slots take.
  const card = library.parts[pick.part]?.card;
  if (card && cardReady(pick.part) && (ZONES as readonly string[]).includes(ref.slot)) {
    const key = `${pick.part}/${ref.slot}`;
    const canvas = current().layout?.canvases?.[key] ?? library.canvases?.[key];
    const piece = canvas?.pieces.find((p) => p.id === ref.id);
    if (!canvas || !piece || typeof piece.entry !== "string") return [];
    const t = zoneTemplate(card, ref.slot);
    const takes = new Set(Object.values(library.parts[pick.part]!.slots).filter((d) => d.template === t).flatMap((d) => d.kinds));
    const held = new Set(canvas.pieces.map((p) => p.id));
    return (SPLITS[piece.entry as BlockKind] ?? []).filter((k) => takes.has(k) && !held.has(k));
  }
  const def = withBuyerBoxes(current(), library).parts[pick.part]?.slots[ref.slot];
  if (!def) return [];
  const piece = arrangementOf(current(), ref.section, def, ref.slot).pieces.find((p) => p.id === ref.id);
  if (!piece || typeof piece.entry !== "string") return [];
  return (SPLITS[piece.entry as BlockKind] ?? []).filter((k) => def.kinds.includes(k));
}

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
  p: "words",
  ul: "list",
  ol: "list",
  li: "line in a list",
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
  summary: "drop-down title",
  select: "menu",
  h1: "heading",
  h2: "heading",
  h3: "heading",
  h4: "heading",
  h5: "heading",
  h6: "heading",
};
const WORDLESS = new Set(["span", "p", "em", "i"]);
function sourceWords(address: string): string {
  const source = address.split("@")[0]!;
  if (source === "zones/wrapper") return "Page zone";
  if (source.includes("/")) {
    const [part, tpl] = source.split("/") as [string, string];
    if (tpl === "wrapper") return SECTION_WORDS[part.split(".")[0]!] ?? "Page";
    return TEMPLATE_WORDS[tpl] ?? "Page";
  }
  const plain = source.replace(/~\d+$/, "");
  const kind = blockKinds.get(plain) ?? library.scope?.[plain]?.kind;
  return kind ? (BLOCK_KINDS[kind as BlockKind] ?? "Piece") : "Piece";
}
const SECTION_WORDS: Record<string, string> = { header: "Header", navigation: "Menu" };
function nameOf(x: { a: string; tag: string; text?: string }): string {
  const words = (x.text ?? "").replace(/\s+/g, " ").trim();
  const short = words.length > 28 ? `${words.slice(0, 26)}…` : words;
  // An empty span or paragraph holds no words: a shape or an ornament, so it says so.
  const what = !short && WORDLESS.has(x.tag) ? "shape" : (TAG_WORDS[x.tag] ?? "box");
  return `${sourceWords(x.a)}: ${what}${short ? ` "${short}"` : ""}`;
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
type ChainItem = { a: string; tag: string; text?: string; fg?: string; bg?: string[]; theme?: string; now?: Record<string, unknown> };
function seenOf(x: ChainItem, theme: string | undefined): Seen | undefined {
  const color = toHex(String(x.fg ?? ""));
  const behind = composite(x.bg);
  return color && behind && (theme === "light" || theme === "dark") ? { theme, color, behind } : undefined;
}
function pickedFrom(chain: ChainItem[], piece?: string): PickedElement {
  const first = chain[0]!;
  const now = (first.now ?? {}) as Record<string, number | string>;
  const num = (k: string) => (typeof now[k] === "number" && Number.isFinite(now[k]) ? (now[k] as number) : 0);
  return {
    address: first.a,
    name: nameOf(first),
    parents: chain.slice(1).map((c) => ({ address: c.a, name: nameOf(c), seen: seenOf(c, first.theme) })),
    seen: seenOf(first, first.theme),
    now: { size: num("size"), weight: num("weight"), spacing: num("spacing"), lineHeight: Math.round(num("lineHeight") * 20) / 20, padX: num("padX"), padY: num("padY"), radius: num("radius"), opacity: num("opacity"), color: toHex(String(now.color ?? "")), background: toHex(String(now.background ?? "")), width: num("width"), pic: now.pic === 1, words: now.words !== 0, guard: now.guard === 1, framed: now.framed === 1 },
    phone: state.width === "phone",
    ...(piece ? { piece } : {}),
  };
}

let drawing = 0;
let frameGen = 0;

// The header as one canvas (canvas plan, K2): "header/main" takes the place of its own wrapper
// slots. Before the first edit its cells are the library's starting frames.
function canvasBoot(spec: ThemeSpec, slots: Record<string, SlotMeta>): void {
  for (const section of ["header", "navigation"] as const) canvasBootOne(spec, slots, section);
  cardBoot(spec, slots, "postRow");
  cardBoot(spec, slots, "profile");
  cardBoot(spec, slots, "index");
  cardBoot(spec, slots, "topicList");
  cardBoot(spec, slots, "memberList");
  cardBoot(spec, slots, "boardStats");
}
// A card's zones (L2): each zone is a canvas, "<section>/<zone>", in place of the card
// template's slots. Before the first edit its cells are the library's starting frames.
function cardBoot(spec: ThemeSpec, slots: Record<string, SlotMeta>, section: LayoutSection): void {
  const part = spec.parts[section]?.part;
  const def = part ? library.parts[part] : undefined;
  if (!part || !def?.card || !cardReady(part)) return;
  const madeZones = cardZones(spec.layout?.canvases, part);
  for (const z of ZONES) {
    const key = `${part}/${z}`;
    // A zone converts with the other zones of its template (the mini profile's on its own).
    const made = madeZones.some((m) => sameTemplate(m, z));
    const canvas = made ? spec.layout?.canvases?.[key] : library.canvases?.[key];
    if (!canvas) continue;
    const template = zoneTemplate(def.card, z);
    const own = Object.entries(def.slots).filter(([, d]) => d.template === template);
    for (const [n] of own) delete slots[`${section}/${n}`];
    const seen = canvas.pieces.filter((p) => !p.hidden);
    const layers = Object.fromEntries(seen.map((p) => [p.id, layerOf(p)]).filter(([, l]) => l !== 0));
    const cols = canvas.cols ?? (z === "mini" ? MINI_COLS : CANVAS_COLS);
    slots[`${section}/${z}`] = {
      component: componentOf(section, template),
      // Its panels (Foundation board stats' box) move on it too: applyEdit keeps them on their card.
      takes: [...new Set(own.flatMap(([, d]) => d.kinds).concat(template === def.card ? (def.openers ?? []) : [], seen.filter(isPanel).map((p) => p.id)))],
      template,
      mode: "grid",
      axis: "row",
      part,
      cols,
      fine: true,
      cells: seen.map((p) => ({ id: p.id, cell: { c: p.frame.x + 1, r: p.frame.y + 1, w: p.frame.w, h: p.frame.h } })),
      sizes: Object.fromEntries(Object.keys(BLOCK_KINDS).map((k) => [k, { w: Math.max(1, Math.min(cols, STAMP_START[k]?.w ?? (k in SHAPE_BLOCKS ? 6 : 12))), h: 3 }])),
      ...(Object.keys(layers).length ? { layers } : {}),
      pieceBlocks: Object.fromEntries(
        seen.flatMap((p) => {
          const kind = typeof p.entry === "string" ? p.entry : p.entry.kind;
          const block = p.block ?? own.map(([, d]) => d.blocks[kind]).find(Boolean);
          return block ? [[p.id, block]] : [];
        }),
      ),
      canvas: { ...(made ? {} : { pre: true as const }), panels: seen.filter(isPanel).map((p) => p.id) },
    };
  }
}
function canvasBootOne(spec: ThemeSpec, slots: Record<string, SlotMeta>, section: "header" | "navigation"): void {
  const part = spec.parts[section]?.part;
  if (!part || !canvasReady(section, part)) return;
  const key = canvasKey(part);
  const canvas = spec.layout?.canvases?.[key] ?? library.canvases?.[key];
  const def = library.parts[part];
  if (!canvas || !def) return;
  const own = Object.entries(def.slots).filter(([n, d]) => d.template === "wrapper" && !/^box-/.test(n) && !d.page && !d.list);
  for (const [n] of own) delete slots[`${section}/${n}`];
  // The lists a menu opens stay boxes of their own (L1a-3), and their links may come onto the canvas.
  const lists = Object.entries(def.slots).filter(([, d]) => d.template === "wrapper" && d.list);
  // Only what the viewer on screen sees: pieces for the other viewer share its cells (L1).
  const seen = canvas.pieces.filter((p) => !p.hidden && seenBy(p, state.viewer));
  const layers = Object.fromEntries(seen.map((p) => [p.id, layerOf(p)]).filter(([, l]) => l !== 0));
  slots[`${section}/main`] = {
    component: componentOf(section, "wrapper"),
    takes: [...new Set([...own, ...lists].flatMap(([, d]) => d.kinds).concat(def.openers ?? []))],
    template: "wrapper",
    mode: "grid",
    axis: "row",
    part,
    cols: canvas.cols ?? CANVAS_COLS,
    fine: true,
    cells: seen.map((p) => ({ id: p.id, cell: { c: p.frame.x + 1, r: p.frame.y + 1, w: p.frame.w, h: p.frame.h } })),
    // A piece from Add pieces or another box starts this many columns wide on the canvas (its
    // rows come from its height): wide enough for a line of words, shapes a little smaller.
    // A sidebar's 12 columns take the same share of its width (L1b).
    sizes: Object.fromEntries(Object.keys(BLOCK_KINDS).map((k) => [k, PICTURE_START[k] ? { w: PICTURE_START[k]!.w, h: Math.max(1, Math.round((PICTURE_START[k]!.w * CANVAS_DESIGN_WIDTH) / CANVAS_COLS / PICTURE_START[k]!.ratio / 8)) } : (STAMP_START[k] ?? { w: k in SHAPE_BLOCKS ? 6 : 12, h: 1 })]).map(([k, z]) => [k, canvas.cols ? { w: Math.max(1, Math.round(((z as { w: number }).w * canvas.cols) / CANVAS_COLS)), h: (z as { h: number }).h } : z])),
    ...(Object.keys(layers).length ? { layers } : {}),
    // A piece borrowed from another part's block (the Welcome from the top bar) drags as that
    // block, so the header takes it back by scope (Tracey, 2026-12-09).
    // Every piece drags as its block, so another canvas takes it by scope (the menu bar's links on
    // the header, L1): its own block, else the one its kind prints with on this canvas.
    pieceBlocks: Object.fromEntries(
      seen.flatMap((p) => {
        const kind = typeof p.entry === "string" ? p.entry : p.entry.kind;
        const block = p.block ?? [...own, ...lists].map(([, d]) => d.blocks[kind]).find(Boolean);
        return block ? [[p.id, block]] : [];
      }),
    ),
    canvas: { ...(spec.layout?.canvases?.[key!] ? {} : { pre: true as const }), panels: seen.filter(isPanel).map((p) => p.id) },
  };
}

// What the frame needs about every slot to find drop targets (src/editor/frame/scene.ts):
// which component it is in, the kinds it takes, flow or grid, and the cells it holds.
function frameBoot(spec: ThemeSpec, gen: number, html = ""): FrameBoot {
  const landed = landing;
  landing = null;
  const slots: Record<string, SlotMeta> = {};
  for (const [, places] of componentSlots(spec, library)) {
    for (const { section, slot, def, arrangement: a } of places) {
      const meta: SlotMeta = { component: componentOf(section, def.template), takes: def.kinds, template: def.template, mode: a.grid ? "grid" : "flow", axis: def.axis, part: spec.parts[section]?.part };
      const blocks = Object.fromEntries(a.pieces.flatMap((p) => { const b = pieceBlock(def, p); return b ? [[p.id, b]] : []; }));
      if (Object.keys(blocks).length) meta.pieceBlocks = blocks;
      if (a.lined) meta.lined = true;
      if (def.page) meta.page = true;
      if (a.grid?.fine) meta.fine = true;
      // A flow that is not lined sends its starting grid: the first drop snaps to it (F3 rule 4).
      const g = a.grid || a.lined ? a : startGrid(a, def);
      if (g.grid) {
        meta.cols = g.grid.cols;
        const seen = g.pieces.filter((p) => !p.hidden);
        meta.cells = seen.map((p) => ({ id: p.id, cell: p.cell! }));
        const layers = Object.fromEntries(seen.filter((p) => p.layer).map((p) => [p.id, p.layer!]));
        if (Object.keys(layers).length) meta.layers = layers;
        const place = def.grid?.place ?? def.layout?.cells ?? {};
        meta.sizes = Object.fromEntries(Object.entries(place).map(([k, c]) => [k, { w: c.w, h: c.h }]));
      }
      slots[`${section}/${slot}`] = meta;
    }
  }
  canvasBoot(spec, slots);
  return {
    gen,
    // Phones pick only (Tracey, 2026-12-05: arranging is for Desktop and Tablet).
    mode: state.width === "phone" || onPhone.matches ? "pick" : "edit",
    slots,
    scope: scopeBriefs(),
    ...(library.elements ? { elements: elementsOn(html) } : {}),
    page: pageOf(spec, library),
    nav: pageNavKind(spec, library),
    names: { ...OWN_PIECE_NAMES, ...(BLOCK_KINDS as Record<string, string>) },
    selected: state.selectedRef ?? (state.selected ? { address: state.selected.address } : null),
    scroll: state.scroll,
    ...(landed ? { landed } : {}),
  };
}
// Element facts for the elements on this page only (F5c): the whole list is too big to send each time.
function elementsOn(html: string): Record<string, ElementFacts> {
  const out: Record<string, ElementFacts> = {};
  for (const m of html.matchAll(/data-mw-el="([^"]+)"/g)) {
    const a = m[1]!.replace(/~\d{1,2}@/, "@");
    const f = library.elements?.[a];
    if (f) out[a] = f;
  }
  return out;
}
// Where every block fits, as the frame needs it (F4). Built once.
let briefs: ScopeBriefs | null = null;
function scopeBriefs(): ScopeBriefs {
  return (briefs ??= Object.fromEntries(Object.entries(library.scope ?? {}).map(([id, s]) => [id, briefOf(s)])));
}
let fieldRoles: Record<string, FieldInfo> = {};
let tunerRedraw: (() => void) | null = null;
async function render(): Promise<void> {
  const mine = ++drawing;
  const status = $("pv-status");
  status.textContent = "Loading…";
  status.classList.remove("pv-problem");
  try {
    const spec = current();
    drawHistory();
    const [base, page, blocks] = await Promise.all([load<Pack["base"]>("base.json"), load<PackPage>(`pages/${state.page}.json`), load<PackBlocks>("blocks.json")]);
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
      Object.assign(roles, partFields(withBoxSlots(part.manifest, spec.layout?.page), renderPick(spec, section), (id) => part.blocks[id]?.fields ?? blocks[id]?.fields));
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

    // Every element picks on a click. Pieces carry their address, so a pick opens its spot,
    // and on Desktop and Tablet a grip drags them.
    const extra = state.extra ? spec.tokens.themes.extra?.[state.extra - 1] : undefined;
    if (state.extra && !extra) state.extra = null;
    const composed = composePreview(spec, { base, page, parts, blocks }, state.page, { theme: extra ? extra.base : state.theme, extra: extra ? state.extra! : undefined, markPieces: true, inspect: true }).html;
    const html = state.viewer === "member" ? asMember(composed) : composed.replaceAll("<!--mw:me-->", "");
    const gen = ++frameGen;
    stage.show(protect(compactStyles(scrambleClasses(html).html), frameBoot(spec, gen, html), __MW_FRAME__), gen);
    fit();
    status.textContent = "";
  } catch (e) {
    console.error(e);
    showProblem("The preview didn't load. Please refresh the page and try again.");
  }
  drawer?.draw();
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-page]")) b.setAttribute("aria-pressed", String(b.dataset.page === state.page));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]")) b.setAttribute("aria-pressed", String(!state.extra && b.dataset.themePick === state.theme));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-viewer]")) b.setAttribute("aria-pressed", String(b.dataset.viewer === state.viewer));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-width]")) b.setAttribute("aria-pressed", String(b.dataset.width === state.width));
}

// The real page width of each view. Desktop is at least 1280px, wider when the stage is.
type View = "desktop" | "tablet" | "phone";
const VIEW_WIDTH: Record<View, number> = { desktop: 1280, tablet: 768, phone: 375 };

// Draws the page at the view's real width, then shrinks it to fit a narrower stage, so a
// phone can show the true desktop layout. The frame keeps 80% of the screen's height on
// screen, and shows more of the page the more it shrinks.
function fit(): void {
  const box = $("pv-fit");
  const zoom = $<HTMLButtonElement>("pv-zoom");
  const holder = box.parentElement!;
  const pad = parseFloat(getComputedStyle(holder).paddingLeft) + parseFloat(getComputedStyle(holder).paddingRight);
  const avail = Math.max(200, holder.clientWidth - pad);
  const width = state.width === "desktop" ? Math.max(avail, VIEW_WIDTH.desktop) : VIEW_WIDTH[state.width];
  const shrunk = avail < width;
  const scale = shrunk && !state.zoom ? avail / width : 1;
  const tall = Math.round(innerHeight * (onPhone.matches ? 0.42 : 0.8));
  for (const frame of stage.all()) {
    frame.style.width = `${width}px`;
    frame.style.height = `${Math.round(tall / scale)}px`;
    frame.style.transform = scale < 1 ? `scale(${scale})` : "";
  }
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
  const [specs, partList, fonts, lib] = await Promise.all([load<SpecEntry[]>("specs.json"), load<PartEntry[]>("parts.json"), load<{ groups: FontGroup[] }>("fonts.json"), load<LibraryIndex>("library.json")]);
  library = lib;
  original = specs;
  // A color search that moved to another sample page carries on once that page shows.
  stage = new Stage($("pv-fit"), $<HTMLIFrameElement>("pv-frame"), fromFrame, sendFind);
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
    lib: library,
    dispatch(edit) {
      finding = null;
      const r = session().dispatch(edit);
      if (r.ok && r.notes.length) saveStatus(r.notes.join(". ") + ".");
      return r;
    },
    fonts: fonts.groups,
    spec: current,
    // The theme on screen, moved to the other one when the skin no longer has it.
    theme: () => {
      const has = current().tokens.themes;
      if (!has[state.theme]) state.theme = has.light ? "light" : "dark";
      return state.theme;
    },
    extra: () => state.extra,
    viewExtra(n) {
      state.extra = n;
      tuner.redraw();
      void render();
    },
    // A look change (and a part or option pick). Quick steps merge in the history.
    change(edit, rebuild) {
      finding = null;
      session().look("panel", edit);
      if (rebuild) tuner.redraw();
      else tuner.refresh();
      renderSoon();
    },
    fieldRoles: () => fieldRoles,
    picked: () => state.selected,
    splitParts: (id: string) => splitParts(id).map((k) => BLOCK_KINDS[k]),
    splitPiece: (id: string) => {
      const piece = pieceRef(id);
      if (!piece) return;
      // The picked piece is gone once it splits, so the card closes.
      unselect();
      const r = session().dispatch({ t: "split", piece });
      if (!r.ok) {
        saveStatus(r.reason);
        tuner.redraw();
      }
    },
    selectPiece(ref) {
      stage.post({ t: "select", ref: { piece: ref } });
    },
    pick(address) {
      if (!address) {
        unselect();
        stage.post({ t: "select", ref: null });
        tuner.redraw();
        return;
      }
      // Stepping out to a box around the picked element. Sliders start from the layout's
      // usual values, since the frame measured only the element first picked.
      const p = state.selected;
      if (p?.address === address) {
        tuner.redraw();
        return;
      }
      const at = p ? p.parents.findIndex((x) => x.address === address) : -1;
      if (p && at >= 0) state.selected = { address, name: p.parents[at]!.name, parents: p.parents.slice(at + 1), now: { ...p.now, padX: 0, padY: 0, radius: 0, color: "", background: "" }, seen: p.parents[at]!.seen, phone: p.phone };
      else {
        // An element named by a readability warning: pick it fresh.
        state.selected = { address, name: sourceWords(address), parents: [], now: { size: 0, weight: 0, spacing: 0, lineHeight: 0, padX: 0, padY: 0, radius: 0, opacity: 0, color: "", background: "", width: 0 }, phone: state.width === "phone" };
      }
      state.selectedRef = { address };
      stage.post({ t: "select", ref: { address } });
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
      tunerCtxReset();
    },
  });
  tunerRedraw = () => tuner.redraw();
  drawer = new Drawer($<HTMLButtonElement>("pv-add"), $("pv-drawer"), {
    spec: current,
    lib: () => library,
    page: () => state.page,
    phone: () => state.width === "phone" || onPhone.matches,
    stage: () => stage,
    componentName: (key, section) => (key === "wrapper" ? "Header and menu" : (TEMPLATE_WORDS[key.split(":")[1] ?? ""] ?? SECTION_LABELS[section])),
    arm: (entry, block, settings) => (adding = entry ? { entry, ...(block ? { block } : {}), ...(settings ? { settings } : {}) } : null),
  });
  // Back to saved, or Start over: the saved version or the base skin. Undo brings the changes back.
  tunerCtxReset = () => {
    const base = saved.spec ?? (original.find((x) => x.id === state.spec) ?? original[0]!).spec;
    session().load(base);
    clearDraft();
  };
  $("pv-back").addEventListener("click", () => tunerCtxReset());

  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    // Escape on the page steps the selection out, as it does in the preview. The frame answers.
    if (state.selected && !(e.target as HTMLElement | null)?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")) stage.post({ t: "step", key: "Escape" });
  });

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
      const spec = draft && draft.savedId === id ? upgrade(draft.spec) : null;
      if (draft && spec) {
        session().load(spec);
        $<HTMLInputElement>("pv-name").value = draft.name;
        saveStatus("Your unsaved changes are back. Press Save changes to keep them.");
      }
    }
  }
  const fromDraft = !saved.id && draft && !draft.savedId && original.some((x) => x.id === draft.base) ? upgrade(draft.spec) : null;
  if (draft && fromDraft) {
    state.spec = draft.base;
    select.value = draft.base;
    session().load(fromDraft, true);
    $<HTMLInputElement>("pv-name").value = draft.name;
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
  const phoneMode = () => fit();
  onPhone.addEventListener("change", phoneMode);
  phoneMode();
  // First-visit tips: shown until the buyer presses Got it. Storage may be blocked, so a
  // failure just shows them again next time.
  // Accessibility menu (approved 2026-12-07): keyboard mode, larger controls, less motion.
  // Each is a class on <body>, kept in this browser. Less motion starts on when the system asks.
  const A11Y_KEY = "musewith-preview-a11y";
  let a11y: Record<string, boolean> = {};
  try {
    a11y = JSON.parse(localStorage.getItem(A11Y_KEY) ?? "{}") ?? {};
  } catch {
    a11y = {};
  }
  if (a11y.calm === undefined && matchMedia("(prefers-reduced-motion: reduce)").matches) a11y.calm = true;
  const a11yBtn = $("pv-a11y-btn");
  const a11yMenu = $("pv-a11y-menu");
  for (const box of a11yMenu.querySelectorAll<HTMLInputElement>("input[data-a11y]")) {
    const key = box.dataset.a11y!;
    box.checked = !!a11y[key];
    document.body.classList.toggle(`pv-${key}`, box.checked);
    box.addEventListener("change", () => {
      a11y[key] = box.checked;
      document.body.classList.toggle(`pv-${key}`, box.checked);
      try {
        localStorage.setItem(A11Y_KEY, JSON.stringify(a11y));
      } catch {
        /* kept for this visit only */
      }
    });
  }
  const a11yShow = (on: boolean) => {
    a11yMenu.hidden = !on;
    a11yBtn.setAttribute("aria-expanded", String(on));
  };
  a11yBtn.addEventListener("click", () => {
    a11yShow(a11yMenu.hasAttribute("hidden"));
    if (!a11yMenu.hidden) a11yMenu.querySelector<HTMLElement>("input")?.focus();
  });
  a11yMenu.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    a11yShow(false);
    a11yBtn.focus();
  });
  addEventListener("pointerdown", (e) => {
    if (!a11yMenu.hidden && !(e.target as HTMLElement).closest?.(".pv-a11y")) a11yShow(false);
  });

  const TIPS_KEY = "musewith-preview-tips";
  try {
    $("pv-tips").hidden = localStorage.getItem(TIPS_KEY) === "seen";
  } catch {
    $("pv-tips").hidden = false;
  }
  $("pv-tips-ok").addEventListener("click", () => {
    $("pv-tips").hidden = true;
    try {
      localStorage.setItem(TIPS_KEY, "seen");
    } catch {
      /* the tips come back next visit */
    }
  });
  const stepHistory = (back: boolean) => (back ? session().undo() : session().redo());
  $("pv-undo").addEventListener("click", () => stepHistory(true));
  $("pv-redo").addEventListener("click", () => stepHistory(false));
  // Ctrl or Cmd with Z, Shift for Redo, or Ctrl+Y. Text boxes keep their own undo.
  const historyKey = (e: { key: string; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean }): boolean => {
    if (!(e.ctrlKey || e.metaKey)) return false;
    const k = e.key.toLowerCase();
    if (k === "z") stepHistory(!e.shiftKey);
    else if (k === "y") stepHistory(false);
    else return false;
    return true;
  };
  addEventListener("keydown", (e) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.closest("input, textarea, [contenteditable]") || t.tagName === "WA-INPUT")) return;
    if (historyKey(e)) e.preventDefault();
  });
  historyKeyFn = historyKey;
  drawHistory();
  onPicked = () => {
    tuner.redraw();
    // The settings open at the top of the panel. On a phone the panel sits under the preview.
    $("pv-tune").scrollTo({ top: 0 });
    // Keyboard mode: the keys move to the picked element's settings.
    if (document.body.classList.contains("pv-keys")) {
      const h = document.querySelector<HTMLElement>(".tune-inspect h3");
      if (h) {
        h.tabIndex = -1;
        h.focus();
      }
    }
  };
  select.addEventListener("change", () => {
    state.spec = select.value;
    state.scroll = null;
    tuner.redraw();
    void render();
  });
  document.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>(".pv-tools button, .pv-framebar button");
    if (!b) return;
    if (b.dataset.page) {
      state.page = b.dataset.page as PreviewPage;
      state.scroll = null;
    } else if (b.dataset.themePick) {
      state.theme = b.dataset.themePick as "light" | "dark";
      state.extra = null;
    }
    else if (b.dataset.viewer) state.viewer = b.dataset.viewer as "member" | "guest";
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

start().catch((e) => {
  console.error(e);
  showProblem("The builder didn't load. Please refresh the page and try again.");
});
