// The live preview page in the buyer's browser: /skin-builder/preview/
// Loads the preview pack (built by scripts/build-preview.ts), puts the page together with
// composePreview, and shows it in a locked-down frame. Bundled to
// site/skin-builder/preview/preview.js by scripts/build-preview.ts.
//
// Protection (CLAUDE.md section 7): the pack holds no Jcink templates, macros or wrapper.
// Class names are scrambled fresh on every render and stylesheet comments dropped (scramble.ts). The frame adds a watermark built into the page's styles and blocks right-click and copying
// as a speed bump. It never blocks dev tools. The frame runs without the site's origin, so
// skin scripts can't read the visitor's MuseWith login.

import type { ThemeSpec } from "../spec/schema";
import type { Pack, PackPage, PackPart, PreviewPage } from "./pack";
import { composePreview } from "./compose";
import { compactStyles, scrambleClasses } from "./scramble";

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
const PROTECT_JS = `<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});})();</script>`;

function protect(html: string): string {
  return html.replace("</head>", `${PROTECT_CSS}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/, `${PROTECT_JS}</body>`);
}

const state = {
  spec: "",
  page: "index" as PreviewPage,
  theme: "light" as "light" | "dark",
  width: "desktop" as "desktop" | "phone",
};

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

async function render(): Promise<void> {
  const status = $("pv-status");
  status.textContent = "Loading…";
  try {
    const specs = await load<SpecEntry[]>("specs.json");
    const entry = specs.find((s) => s.id === state.spec) ?? specs[0]!;
    const spec = entry.spec;
    const [base, page] = await Promise.all([load<Pack["base"]>("base.json"), load<PackPage>(`pages/${state.page}.json`)]);
    const ids = Object.values(spec.parts).map((p) => p.part);
    const parts: Record<string, PackPart> = {};
    await Promise.all(ids.map(async (id) => (parts[id] = await load<PackPart>(`parts/${id}.json`))));

    // Themes this skin has. A one-theme skin hides the other.
    const themes = spec.tokens?.themes;
    const hasLight = themes?.light !== undefined && themes.light !== null;
    const hasDark = themes?.dark !== undefined && themes.dark !== null;
    if (state.theme === "dark" && !hasDark) state.theme = "light";
    if (state.theme === "light" && !hasLight) state.theme = "dark";
    for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]")) {
      const t = b.dataset.themePick as "light" | "dark";
      b.hidden = t === "dark" ? !hasDark : !hasLight;
    }

    const { html } = composePreview(spec, { base, page, parts }, state.page, { theme: state.theme });
    const frame = $<HTMLIFrameElement>("pv-frame");
    frame.srcdoc = protect(compactStyles(scrambleClasses(html).html));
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

async function start(): Promise<void> {
  const specs = await load<SpecEntry[]>("specs.json");
  const select = $<HTMLSelectElement>("pv-spec");
  for (const s of specs) {
    const o = document.createElement("option");
    o.value = s.id;
    o.textContent = s.name;
    select.appendChild(o);
  }
  state.spec = specs[0]!.id;
  const first = specs[0]!.spec.tokens?.themes;
  if (first?.defaultTheme === "dark") state.theme = "dark";
  select.addEventListener("change", () => {
    state.spec = select.value;
    void render();
  });
  document.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button");
    if (!b) return;
    if (b.dataset.page) state.page = b.dataset.page as PreviewPage;
    else if (b.dataset.themePick) state.theme = b.dataset.themePick as "light" | "dark";
    else if (b.dataset.width) state.width = b.dataset.width as "desktop" | "phone";
    else return;
    void render();
  });
  await render();
}

void start();
