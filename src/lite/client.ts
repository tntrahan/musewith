// The Free Lite Edits page (musewith.app/templates/<type>/<name>/edit/).
// Bundled by scripts/build-template-pages.ts into site/templates/lite.js.
//
// The page holds its data in <script type="application/json" id="lite-data">: the template's
// code, its edit map, the font list and the rendered contrast check. Every change rebuilds the
// output from the original (src/lite/edit.ts) and redraws the preview. Choices are kept in
// this browser only, per template. Nothing is sent anywhere except the copy count.

import { applyEdits, emptyState, jcinkProblems, readColors, readImage, type Focus, type LiteMap, type LiteState } from "./edit";

interface Data {
  slug: string;
  name: string;
  code: string;
  map: LiteMap;
  fonts: { groups: { label: string; fonts: string[] }[] };
  contrast: string;
}

declare const mwAccount: { post(url: string, body: unknown): Promise<unknown> } | undefined;

const data = JSON.parse(document.getElementById("lite-data")!.textContent!) as Data;
const storeKey = `mw-lite:${data.slug}`;
const colors = readColors(data.code);
// Face claims, directories, guidebooks and rules are whole pages for the Webpage Maker.
const isPage = /<html/i.test(data.code);

function load(): LiteState {
  try {
    const raw = localStorage.getItem(storeKey);
    if (raw) return { ...emptyState(), ...(JSON.parse(raw) as Partial<LiteState>) };
  } catch {}
  return emptyState();
}
let state = load();
function save(): void {
  try {
    localStorage.setItem(storeKey, JSON.stringify(state));
  } catch {}
}

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text != null) e.textContent = text;
  return e;
}

// ---------- Output and preview ----------

const frame = $<HTMLIFrameElement>("lite-frame");
const codeBox = $("lite-code");
let output = "";

// The preview page: the template on the same grey page as the template's own demo, plus a
// script that reports the page height and any text that is hard to read.
function previewDoc(code: string): string {
  const html = code.replace(/\[\/?dohtml\]/gi, "");
  const report =
    `<script>(function(){var check=${data.contrast};` +
    `function send(){var c=[];try{c=check()}catch(e){}parent.postMessage({mwLite:true,height:document.documentElement.scrollHeight,contrast:c},"*")}` +
    `addEventListener("load",function(){send();setTimeout(send,600)});})();</script>`;
  if (isPage) return html.replace(/<\/body>/i, `${report}</body>`);
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;padding:24px 10px;background:#d9d9d9">${html}${report}</body></html>`;
}

let timer = 0;
function render(): void {
  output = applyEdits(data.code, data.map, state);
  codeBox.textContent = output;
  const problems = jcinkProblems(output.replace(/\[\/?dohtml\]/gi, ""));
  const warn = $("lite-jcink");
  warn.hidden = !problems.length;
  warn.textContent = problems.length ? `Jcink would change ${problems.join(", ")} in this code. Undo your last change, or email us so we can fix it.` : "";
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    frame.srcdoc = previewDoc(output);
  }, 120);
  save();
}

interface ContrastHit {
  text: string;
  ratio: number;
  need: number;
  overImage: boolean;
  faded: boolean;
}

addEventListener("message", (e) => {
  if (e.source !== frame.contentWindow || !e.data || !e.data.mwLite) return;
  frame.style.height = `${Math.min(e.data.height as number, 4000)}px`;
  const hits = ((e.data.contrast as ContrastHit[]) ?? []).filter((h) => !h.overImage && !h.faded);
  const box = $("lite-contrast");
  box.replaceChildren();
  box.hidden = !hits.length;
  if (!hits.length) return;
  box.append(el("p", {}, hits.length === 1 ? "This text may be hard to read:" : `These ${hits.length} spots may be hard to read:`));
  const list = el("ul");
  for (const h of hits.slice(0, 8)) list.append(el("li", {}, `"${h.text}" (${h.ratio} to 1, aim for ${h.need})`));
  box.append(list, el("p", {}, "Try a darker text color or a lighter background, or the other way round. You can keep your colors if you like them."));
});

// ---------- Controls ----------

function colorsPanel(p: HTMLElement): void {
  p.append(el("p", { class: "small" }, "Tap a swatch to pick a new color."));
  // Holiday templates: the holiday look is on, so its colors come first.
  const holiday = colors.filter((c) => /^holiday /i.test(c.label));
  const list = holiday.length ? [...holiday, ...colors.filter((c) => !holiday.includes(c))] : colors;
  for (const c of list) {
    if (holiday.length && c === holiday[0]) p.append(el("h3", { class: "lite-sub" }, "Holiday look"));
    if (holiday.length && c === list[holiday.length]) {
      p.append(el("h3", { class: "lite-sub" }, "Basic look"));
      p.append(el("p", { class: "small" }, "These show once you take out the holiday look. The template's notes say how."));
    }
    const row = el("label", { class: "lite-row" });
    const input = el("input", { type: "color", value: state.colors[c.name] ?? c.value });
    input.addEventListener("input", () => {
      if (input.value.toLowerCase() === c.value) delete state.colors[c.name];
      else state.colors[c.name] = input.value.toLowerCase();
      render();
    });
    const label = holiday.length ? c.label.replace(/^holiday /i, "") : c.label;
    const name = el("span", {}, label.charAt(0).toUpperCase() + label.slice(1));
    row.append(input, name);
    p.append(row);
  }
}

function fontsPanel(p: HTMLElement): void {
  p.append(el("p", { class: "small" }, "Every font here is a free Google Font."));
  data.map.fonts.forEach((f) => {
    const row = el("label", { class: "lite-field" });
    row.append(el("span", {}, f.label));
    const sel = el("select");
    sel.append(el("option", { value: f.family }, `${f.family} (original)`));
    for (const g of data.fonts.groups) {
      const og = el("optgroup", { label: g.label });
      for (const name of g.fonts) if (name !== f.family) og.append(el("option", { value: name }, name));
      sel.append(og);
    }
    sel.value = state.fonts[f.family] ?? f.family;
    sel.addEventListener("change", () => {
      if (sel.value === f.family) delete state.fonts[f.family];
      else state.fonts[f.family] = sel.value;
      render();
    });
    row.append(sel);
    p.append(row);
  });
}

function imagesPanel(p: HTMLElement): void {
  data.map.images.forEach((img, i) => {
    const now = readImage(data.code, img);
    const want = () => (state.images[i] ??= {});
    const box = el("fieldset", { class: "lite-image" });
    box.append(el("legend", {}, img.label));
    const size = el("p", { class: "small" });
    const showSize = () => {
      const s = img.labelScale ?? 1;
      const w = img.fullWidth ?? (state.images[i]?.width ?? now.width ?? 0) * s;
      const h = (state.images[i]?.height ?? now.height ?? 0) * s;
      size.textContent = `Best upload size: ${Math.round(w)} x ${Math.round(h)}`;
    };
    const slider = (label: string, prop: "width" | "height", range: [number, number], orig: number, both = false) => {
      const row = el("label", { class: "lite-field" });
      const out = el("output");
      const input = el("input", { type: "range", min: String(range[0]), max: String(range[1]), step: "5", value: String(state.images[i]?.[prop] ?? orig) });
      out.textContent = `${input.value}px`;
      input.addEventListener("input", () => {
        out.textContent = `${input.value}px`;
        const v = Number(input.value);
        for (const k of both ? (["width", "height"] as const) : [prop]) {
          if (v === orig) delete want()[k];
          else want()[k] = v;
        }
        showSize();
        render();
      });
      const head = el("span", { class: "lite-field-head" });
      head.append(el("span", {}, label), out);
      row.append(head, input);
      box.append(row);
    };
    if (img.square && img.width && now.width != null) slider("Size", "width", img.width, now.width, true);
    else {
      if (img.width && now.width != null) slider("Width", "width", img.width, now.width);
      if (now.height != null) slider("Height", "height", img.height, now.height);
    }
    const focus = el("label", { class: "lite-field" });
    focus.append(el("span", {}, "What stays in view"));
    const sel = el("select");
    for (const [v, t] of [["center", "The middle"], ["top", "The top"], ["bottom", "The bottom"]]) sel.append(el("option", { value: v! }, t));
    sel.value = state.images[i]?.focus ?? "center";
    sel.addEventListener("change", () => {
      if (sel.value === "center") delete want().focus;
      else want().focus = sel.value as Focus;
      render();
    });
    focus.append(sel);
    box.append(focus, size);
    showSize();
    p.append(box);
  });
  p.append(el("p", { class: "small" }, "Any image fits its frame. It is trimmed to fill it, never stretched."));
}

function piecesPanel(p: HTMLElement): void {
  p.append(el("p", { class: "small" }, "Uncheck anything you want to take out. The credit link always stays."));
  data.map.pieces.forEach((piece, i) => {
    const row = el("label", { class: "lite-row" });
    const box = el("input", { type: "checkbox" });
    box.checked = !state.deleted.includes(i);
    box.addEventListener("change", () => {
      state.deleted = state.deleted.filter((d) => d !== i);
      if (!box.checked) state.deleted.push(i);
      render();
    });
    row.append(box, el("span", {}, piece.label));
    p.append(row);
  });
}

function build(): void {
  // A tab shows only when the template has something for it.
  const panels = ([
    ["colors", "Colors", colorsPanel, colors.length],
    ["fonts", "Fonts", fontsPanel, data.map.fonts.length],
    ["images", "Images", imagesPanel, data.map.images.length],
    ["pieces", "Pieces", piecesPanel, data.map.pieces.length],
  ] as [string, string, (p: HTMLElement) => void, number][]).filter((x) => x[3] > 0);
  const tint = ["features", "paste", "edit", "fonts"];
  const tabs = $("lite-tabs");
  const side = $("lite-panels");
  tabs.replaceChildren();
  side.replaceChildren();
  const buttons: HTMLButtonElement[] = [];
  const pick = (i: number, focus = false) => {
    buttons.forEach((b, j) => {
      b.setAttribute("aria-selected", String(i === j));
      b.tabIndex = i === j ? 0 : -1;
      $(`lite-panel-${panels[j]![0]}`).hidden = i !== j;
    });
    if (focus) buttons[i]!.focus();
  };
  panels.forEach(([key, label, fill], i) => {
    const b = el("button", { type: "button", role: "tab", class: `tpl-tab tpl-c-${tint[i]}`, id: `lite-tab-${key}`, "aria-controls": `lite-panel-${key}` }, label);
    b.addEventListener("click", () => pick(i));
    b.addEventListener("keydown", (e) => {
      const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
      if (n == null) return;
      e.preventDefault();
      pick((n + panels.length) % panels.length, true);
    });
    buttons.push(b);
    tabs.append(b);
    const panel = el("div", { class: `tpl-panel tpl-c-${tint[i]}`, role: "tabpanel", id: `lite-panel-${key}`, "aria-labelledby": `lite-tab-${key}` });
    fill(panel);
    side.append(panel);
  });
  pick(0);
}

// ---------- Buttons ----------

function wire(): void {
  const notes = $<HTMLInputElement>("lite-notes");
  notes.checked = state.stripNotes;
  notes.addEventListener("change", () => {
    state.stripNotes = notes.checked;
    render();
  });

  const status = $("lite-status");
  $("lite-copy").addEventListener("click", () => {
    if (typeof mwAccount !== "undefined") mwAccount.post("/api/copy", { slug: data.slug, lite: true }).catch(() => {});
    const done = () =>
      (status.textContent = isPage
        ? "Copied. Paste it into a Webpage Maker page. For a post, use only the part between START and END, inside [dohtml]."
        : "Copied. Paste it into a post with the full editor.");
    if (navigator.clipboard) navigator.clipboard.writeText(output).then(done, select);
    else select();
    function select() {
      const r = document.createRange();
      r.selectNodeContents(codeBox);
      const s = getSelection()!;
      s.removeAllRanges();
      s.addRange(r);
      status.textContent = "Selected. Press Ctrl+C or Cmd+C to copy.";
    }
  });

  $("lite-download").addEventListener("click", () => {
    const a = el("a", { href: URL.createObjectURL(new Blob([output], { type: "text/html" })), download: `${data.slug.split("/")[1]}-edited.html` });
    document.body.append(a);
    a.click();
    a.remove();
  });

  $("lite-reset").addEventListener("click", () => {
    if (!confirm("Put everything back the way it started?")) return;
    const keepNotes = state.stripNotes;
    state = emptyState();
    state.stripNotes = keepNotes;
    build();
    render();
    status.textContent = "Back to the original.";
  });

  document.querySelectorAll<HTMLButtonElement>(".tpl-width").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".tpl-width").forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      frame.style.width = b.dataset.width!;
    });
  });
}

build();
wire();
render();
