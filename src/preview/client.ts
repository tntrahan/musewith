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

import type { ThemeSpec } from "../spec/schema";
import type { Pack, PackPage, PackPart, PreviewPage } from "./pack";
import { composePreview } from "./compose";
import { compactStyles, scrambleClasses } from "./scramble";
import { buildTuner, type FontGroup, type PartEntry } from "./tune";
import { protect, type ScrollMark } from "./frame-script";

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
  width: "desktop" as "desktop" | "phone",
  scroll: null as ScrollMark | null,
  // Move mode: boxes a part marks as movable can be dragged in the preview.
  move: false,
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
  // A sample link inside the preview: show that sample page.
  const go = e.data?.mwGo;
  if (go === "index" || go === "forum" || go === "topic" || go === "profile" || go === "members") {
    state.page = go;
    state.scroll = null;
    void render();
  }
});

// Set by start(): lets the panel's position sliders follow a drag.
let onMoved: (() => void) | undefined;

let drawing = 0;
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
    // A newer change started while this one loaded. Let it draw instead.
    if (mine !== drawing) return;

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

    const { html } = composePreview(spec, { base, page, parts }, state.page, { theme: state.theme });
    const frame = $<HTMLIFrameElement>("pv-frame");
    // Positions apply on wide screens only, so moving is for the Desktop view.
    const moving = state.move && state.width === "desktop";
    frame.srcdoc = protect(compactStyles(scrambleClasses(html).html), state.scroll, moving);
    const note = $("pv-move-note");
    note.hidden = !state.move;
    note.textContent = state.width === "phone" ? "Switch to Desktop to move things. On phones, boxes stack in their usual place." : html.includes("data-mw-move") ? "Drag a dashed box, or tab to it and use the arrow keys." : "Nothing on this page can move yet. Try the Hero image header on the Index.";
    frame.style.width = state.width === "phone" ? "375px" : "100%";
    status.textContent = "";
  } catch (e) {
    console.error(e);
    status.textContent = "The preview didn't load. Please refresh the page and try again.";
  }
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-page]")) b.setAttribute("aria-pressed", String(b.dataset.page === state.page));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]")) b.setAttribute("aria-pressed", String(b.dataset.themePick === state.theme));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-width]")) b.setAttribute("aria-pressed", String(b.dataset.width === state.width));
  $("pv-move").setAttribute("aria-pressed", String(state.move));
}

// Sliders and color pickers fire many times a second. Redraw once they settle.
let timer: ReturnType<typeof setTimeout> | undefined;
const renderSoon = () => {
  clearTimeout(timer);
  timer = setTimeout(() => void render(), 180);
};

async function start(): Promise<void> {
  const [specs, partList, fonts] = await Promise.all([load<SpecEntry[]>("specs.json"), load<PartEntry[]>("parts.json"), load<{ groups: FontGroup[] }>("fonts.json")]);
  original = specs;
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
      edit(current());
      if (rebuild) tuner.redraw();
      else tuner.refresh();
      renderSoon();
    },
    reset() {
      edited.delete(state.spec);
      tuner.redraw();
      void render();
    },
  });

  onMoved = () => tuner.redraw();
  $("pv-move").addEventListener("click", () => {
    state.move = !state.move;
    void render();
  });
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
    else if (b.dataset.width) state.width = b.dataset.width as "desktop" | "phone";
    else return;
    // Colors edit the theme on screen, so the panel follows the theme.
    tuner.redraw();
    void render();
  });
  await render();
  tuner.redraw();
}

void start();
