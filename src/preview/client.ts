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

// Watermark: a tiled "MuseWith preview" pattern drawn over every page, in the page's own
// styles. Clicks pass through it.
const MARK_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>`;
const PROTECT_CSS = `<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(MARK_SVG)}");}
body{-webkit-user-select:none;user-select:none;}
</style>`;
// The frame reports how far it is scrolled, so a redraw after a change keeps the buyer's place.
// Many skins scroll an inner box, not the window, so the frame reports which element scrolled,
// as its position among its parents (class names change on every draw).
interface ScrollMark {
  path: number[];
  top: number;
}
const protectJs = (mark: ScrollMark | null) =>
  `<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});` +
  `var m=${JSON.stringify(mark)};if(m)addEventListener("load",function(){var e=document.documentElement;for(var i=0;i<m.path.length&&e;i++)e=e.children[m.path[i]];if(!e)return;if(e===document.documentElement)scrollTo(0,m.top);else e.scrollTop=m.top;});` +
  `var t;document.addEventListener("scroll",function(ev){var el=ev.target===document?document.documentElement:ev.target;clearTimeout(t);t=setTimeout(function(){var p=[],e=el;while(e&&e!==document.documentElement){p.unshift([].indexOf.call(e.parentElement.children,e));e=e.parentElement;}` +
  `parent.postMessage({mwScroll:{path:p,top:el===document.documentElement?scrollY:el.scrollTop}},"*")},100)},true);})();</script>`;

function protect(html: string, mark: ScrollMark | null): string {
  return html.replace("</head>", `${PROTECT_CSS}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/, `${protectJs(mark)}</body>`);
}

const state = {
  spec: "",
  page: "index" as PreviewPage,
  theme: "light" as "light" | "dark",
  width: "desktop" as "desktop" | "phone",
  scroll: null as ScrollMark | null,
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
  if (e.source === frame.contentWindow && typeof e.data?.mwScroll?.top === "number") state.scroll = e.data.mwScroll;
});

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
    frame.srcdoc = protect(compactStyles(scrambleClasses(html).html), state.scroll);
    frame.style.width = state.width === "phone" ? "375px" : "100%";
    status.textContent = "";
  } catch (e) {
    console.error(e);
    status.textContent = "The preview didn't load. Please refresh the page and try again.";
  }
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-page]")) b.setAttribute("aria-pressed", String(b.dataset.page === state.page));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]")) b.setAttribute("aria-pressed", String(b.dataset.themePick === state.theme));
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-width]")) b.setAttribute("aria-pressed", String(b.dataset.width === state.width));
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
  state.spec = specs[0]!.id;
  if (specs[0]!.spec.tokens.themes.defaultTheme === "dark") state.theme = "dark";

  const tuner = buildTuner($("pv-tune"), {
    parts: partList,
    fonts: fonts.groups,
    spec: current,
    theme: () => state.theme,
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
