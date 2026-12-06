// The brief page (musewith.app/skin-builder/brief/). Keeps a draft in this browser, reads mood
// images on the device and picks their main colors (src/brief/palette.ts). Nothing leaves the
// browser yet. Built into site/skin-builder/brief/brief.js by scripts/build-preview.ts.

import { briefNotes, briefProblems, cleanBrief, emptyBrief, isLink, isMature, LIMITS, parseFieldList, type Brief } from "./brief";
import { extractPalette } from "./palette";

const KEY = "musewith-brief";
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

let fontNames: string[] = [];
let brief: Brief = load();

function load(): Brief {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? cleanBrief(JSON.parse(raw)) : emptyBrief();
  } catch {
    return emptyBrief();
  }
}

function save(): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(brief));
  } catch {
    // Private windows can block storage. The form still works for this visit.
  }
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}

// A removable chip: the word and an x button that names what it removes.
function chip(list: HTMLElement, label: string, onRemove: () => void, swatch?: string): void {
  const li = el("li", { class: "brief-chip" });
  if (swatch) li.append(el("span", { class: "brief-dot", style: `background:${swatch}`, "aria-hidden": "true" }));
  li.append(el("span", {}, label));
  const x = el("button", { type: "button", class: "brief-x", "aria-label": `Remove ${label}` }, "×");
  x.addEventListener("click", onRemove);
  li.append(x);
  list.append(li);
}

function change(edit: (b: Brief) => void): void {
  edit(brief);
  brief = cleanBrief(brief, fontNames);
  $("b-saved").hidden = true;
  save();
  draw();
}

// For text typed into a row: save without redrawing, so focus stays where the buyer is.
// Redraws only when cleaning changed the list (a repeat or an empty row dropped out).
function changeInPlace(edit: (b: Brief) => void): void {
  edit(brief);
  const before = JSON.stringify(brief.board);
  brief = cleanBrief(brief, fontNames);
  $("b-saved").hidden = true;
  save();
  if (JSON.stringify(brief.board) !== before) draw();
  else drawAdvice();
}

function drawAdvice(): void {
  $("b-advice").textContent = briefNotes(brief).join(" ");
}

function removeButton(label: string, onClick: () => void): HTMLButtonElement {
  const x = el("button", { type: "button", class: "brief-x", "aria-label": `Remove ${label}` }, "×");
  x.addEventListener("click", onClick);
  return x;
}

function drawBoard(): void {
  const bd = brief.board;
  const groups = $("b-groups");
  groups.replaceChildren();
  bd.groups.forEach((g, i) => {
    const li = el("li", { class: "brief-row" });
    const nameIn = el("input", { type: "text", maxlength: String(LIMITS.groupName), "aria-label": `Name of group ${g.id}`, placeholder: "Name" });
    nameIn.value = g.name;
    nameIn.addEventListener("change", () => changeInPlace((b) => (b.board.groups[i]!.name = nameIn.value)));
    li.append(el("span", { class: "brief-num" }, `Group ${g.id}`), nameIn, removeButton(`group ${g.id}`, () => change((b) => (b.board.groups = b.board.groups.filter((x) => x.id !== g.id)))));
    groups.append(li);
  });
  ($("b-group-add") as HTMLButtonElement).disabled = bd.groups.length >= LIMITS.groups;

  const fields = $("b-fields");
  fields.replaceChildren();
  bd.fields.forEach((f, i) => {
    const li = el("li", { class: "brief-row" });
    const nameIn = el("input", { type: "text", maxlength: String(LIMITS.fieldName), "aria-label": `Name of field ${f.id}`, placeholder: "Name" });
    nameIn.value = f.name;
    nameIn.addEventListener("change", () => changeInPlace((b) => (b.board.fields[i]!.name = nameIn.value)));
    li.append(el("span", { class: "brief-num" }, `Field ${f.id}`), nameIn, removeButton(`field ${f.id}`, () => change((b) => (b.board.fields = b.board.fields.filter((x) => x.id !== f.id)))));
    fields.append(li);
  });
  ($("b-field-add") as HTMLButtonElement).disabled = bd.fields.length >= LIMITS.fields;

  const cats = $("b-cats");
  cats.replaceChildren();
  bd.categories.forEach((c, i) => {
    const li = el("li", { class: "brief-cat" });
    const nameLabel = el("label", {}, `Category ${i + 1}`);
    const nameIn = el("input", { type: "text", maxlength: String(LIMITS.categoryName) });
    nameIn.value = c.name;
    nameIn.addEventListener("change", () => changeInPlace((b) => (b.board.categories[i]!.name = nameIn.value)));
    nameLabel.append(nameIn);
    const forumLabel = el("label", {}, "Forums, one per line");
    const forums = el("textarea", { rows: "3" });
    forums.value = c.forums.join("\n");
    forums.addEventListener("change", () => changeInPlace((b) => (b.board.categories[i]!.forums = forums.value.split("\n"))));
    forumLabel.append(forums);
    const x = el("button", { type: "button", class: "button button-quiet brief-small-btn brief-cat-x" }, "Remove this category");
    x.addEventListener("click", () => change((b) => b.board.categories.splice(i, 1)));
    li.append(nameLabel, forumLabel, x);
    cats.append(li);
  });
  ($("b-cat-add") as HTMLButtonElement).disabled = bd.categories.length >= LIMITS.categories;

  const prefixes = $("b-prefixes");
  prefixes.replaceChildren();
  bd.prefixes.forEach((p, i) => {
    const li = el("li", { class: "brief-row" });
    const input = el("input", { type: "text", maxlength: String(LIMITS.prefix), "aria-label": `Prefix ${i + 1}` });
    input.value = p;
    input.addEventListener("change", () => changeInPlace((b) => (b.board.prefixes[i] = input.value)));
    li.append(input, removeButton(`prefix ${p}`, () => change((b) => b.board.prefixes.splice(i, 1))));
    prefixes.append(li);
  });
  const full = bd.prefixes.length >= LIMITS.prefixes;
  ($("b-prefix-add") as HTMLButtonElement).disabled = full;
  // Mature is offered only when the buyer says the board will have mature content (CLAUDE.md section 5).
  const mature = $("b-mature") as HTMLButtonElement;
  mature.hidden = bd.mature !== true || bd.prefixes.some(isMature);
  mature.disabled = full;
  drawAdvice();
}

function draw(): void {
  const vibe = $("b-vibe");
  vibe.replaceChildren();
  for (const w of brief.vibe) chip(vibe, w, () => change((b) => (b.vibe = b.vibe.filter((x) => x !== w))));
  ($("b-vibe-in") as HTMLInputElement).disabled = brief.vibe.length >= LIMITS.vibeWords;

  const pal = $("b-palette");
  pal.replaceChildren();
  for (const c of brief.palette) chip(pal, c, () => change((b) => (b.palette = b.palette.filter((x) => x !== c))), c);
  ($("b-color-add") as HTMLButtonElement).disabled = brief.palette.length >= LIMITS.palette;

  const fonts = $("b-fonts");
  fonts.replaceChildren();
  for (const f of brief.fonts) chip(fonts, f, () => change((b) => (b.fonts = b.fonts.filter((x) => x !== f))));
  ($("b-font-add") as HTMLButtonElement).disabled = brief.fonts.length >= LIMITS.fonts;

  const refs = $("b-refs");
  refs.replaceChildren();
  for (const r of brief.references) {
    const li = el("li", { class: "brief-chip" });
    li.append(el("span", { class: "brief-link-text" }, r));
    const x = el("button", { type: "button", class: "brief-x", "aria-label": `Remove ${r}` }, "×");
    x.addEventListener("click", () => change((b) => (b.references = b.references.filter((y) => y !== r))));
    li.append(x);
    refs.append(li);
  }
  ($("b-ref-add") as HTMLButtonElement).disabled = brief.references.length >= LIMITS.references;

  drawMoods();
  drawBoard();
}

// Mood images live only on this page. Their colors stay in the brief.
type Mood = { url: string; name: string; colors: string[] };
let moods: Mood[] = [];

function drawMoods(): void {
  const list = $("b-moods");
  list.replaceChildren();
  // Images from an earlier visit are gone, but their colors stay.
  const shown = moods.length ? moods : brief.moodColors.map((m) => ({ url: "", name: m.image, colors: m.colors }));
  shown.forEach((m, i) => {
    const li = el("li", { class: "brief-mood" });
    if (m.url) li.append(el("img", { src: m.url, alt: `Mood image ${i + 1}` }));
    else li.append(el("p", { class: "small brief-gone" }, `${m.name}: colors kept, image not kept`));
    const row = el("div", { class: "brief-swatches" });
    for (const c of m.colors) {
      const on = brief.palette.includes(c);
      const b = el("button", { type: "button", class: "brief-swatch", style: `background:${c}`, "aria-pressed": String(on), "aria-label": `${on ? "Remove" : "Add"} ${c} ${on ? "from" : "to"} your palette` });
      b.addEventListener("click", () =>
        change((br) => {
          br.palette = br.palette.includes(c) ? br.palette.filter((x) => x !== c) : [...br.palette, c];
        }),
      );
      row.append(b);
    }
    li.append(row);
    const x = el("button", { type: "button", class: "brief-x brief-mood-x", "aria-label": `Remove mood image ${i + 1}` }, "×");
    x.addEventListener("click", () => {
      if (m.url) URL.revokeObjectURL(m.url);
      moods = moods.filter((y) => y !== m);
      change((b) => (b.moodColors = b.moodColors.filter((_y, j) => j !== i)));
    });
    li.append(x);
    list.append(li);
  });
}

// Shrinks the image onto a small canvas and picks its main colors.
async function colorsOf(file: File): Promise<{ url: string; colors: string[] }> {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  await img.decode();
  const side = 64;
  const scale = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, w, h);
  const colors = extractPalette(ctx.getImageData(0, 0, w, h).data, 6).map((s) => s.hex);
  return { url, colors };
}

async function addImages(files: FileList): Promise<void> {
  const note = $("b-images-note");
  note.textContent = "";
  const room = LIMITS.moodImages - Math.max(moods.length, brief.moodColors.length);
  const picked = Array.from(files).filter((f) => f.type.startsWith("image/"));
  if (picked.length > room) note.textContent = `Only ${LIMITS.moodImages} images fit. The first ${Math.max(room, 0)} were added.`;
  // Images from an earlier visit only kept their colors. Start fresh when new ones come in.
  if (!moods.length && brief.moodColors.length) brief.moodColors = [];
  for (const f of picked.slice(0, Math.max(room, 0))) {
    try {
      const { url, colors } = await colorsOf(f);
      moods.push({ url, name: `Image ${moods.length + 1}`, colors });
    } catch {
      note.textContent = "One image could not be read. Try a JPG or PNG.";
    }
  }
  change((b) => (b.moodColors = moods.map((m) => ({ image: m.name, colors: m.colors }))));
}

function addVibe(): void {
  const input = $("b-vibe-in") as HTMLInputElement;
  const words = input.value.split(",").map((w) => w.trim()).filter(Boolean);
  if (!words.length) return;
  input.value = "";
  change((b) => (b.vibe = [...b.vibe, ...words]));
}

function addRef(): void {
  const input = $("b-ref") as HTMLInputElement;
  const v = input.value.trim();
  const note = $("b-ref-note");
  if (!v) return;
  if (!isLink(v)) {
    note.textContent = "That doesn't look like a link. Links start with https://";
    return;
  }
  note.textContent = "";
  input.value = "";
  change((b) => (b.references = [...b.references, v]));
}

async function loadFonts(): Promise<void> {
  try {
    const res = await fetch("/skin-builder/preview/pack/fonts.json");
    const data = (await res.json()) as { groups: { label: string; fonts: string[] }[] };
    const select = $("b-font") as HTMLSelectElement;
    for (const g of data.groups) {
      const og = el("optgroup", { label: g.label });
      for (const f of g.fonts) og.append(el("option", { value: f }, f));
      select.append(og);
      fontNames.push(...g.fonts);
    }
    brief = cleanBrief(brief, fontNames);
  } catch {
    // Without the list, fonts can't be picked. The rest of the form still works.
  }
}

function fillInputs(): void {
  ($("b-skin") as HTMLInputElement).value = brief.skinName;
  ($("b-board") as HTMLInputElement).value = brief.boardName;
  ($("b-genre") as HTMLInputElement).value = brief.genre;
  ($("b-notes") as HTMLTextAreaElement).value = brief.notes;
  for (const r of document.querySelectorAll<HTMLInputElement>('input[name="b-themes"]')) r.checked = r.value === brief.themes;
  const mature = brief.board.mature === true ? "yes" : brief.board.mature === false ? "no" : "";
  for (const r of document.querySelectorAll<HTMLInputElement>('input[name="b-mature-q"]')) r.checked = r.value === mature;
  ($("b-stats") as HTMLInputElement).checked = brief.board.stats;
}

function addGroup(): void {
  const idIn = $("b-group-id") as HTMLInputElement;
  const nameIn = $("b-group-name") as HTMLInputElement;
  const note = $("b-group-note");
  if (!idIn.value.trim() && !nameIn.value.trim()) return;
  const id = Number(idIn.value);
  if (!Number.isInteger(id) || id < 1 || id > LIMITS.groupId) {
    note.textContent = "Type the group's number from your Admin CP, like 4.";
    idIn.focus();
    return;
  }
  if (brief.board.groups.some((g) => g.id === id)) {
    note.textContent = `Group ${id} is already in your list.`;
    return;
  }
  const name = nameIn.value;
  note.textContent = "";
  idIn.value = "";
  nameIn.value = "";
  change((b) => b.board.groups.push({ id, name }));
  idIn.focus();
}

function addField(): void {
  const idIn = $("b-field-id") as HTMLInputElement;
  const nameIn = $("b-field-name") as HTMLInputElement;
  const note = $("b-field-note");
  if (!idIn.value.trim() && !nameIn.value.trim()) return;
  const id = Number(idIn.value);
  if (!Number.isInteger(id) || id < 1 || id > 999) {
    note.textContent = "Type the field's number from your Admin CP, like 3.";
    idIn.focus();
    return;
  }
  if (brief.board.fields.some((f) => f.id === id)) {
    note.textContent = `Field ${id} is already in your list.`;
    return;
  }
  const name = nameIn.value;
  note.textContent = "";
  idIn.value = "";
  nameIn.value = "";
  change((b) => b.board.fields.push({ id, name }));
  idIn.focus();
}

function pasteFields(): void {
  const box = $("b-field-paste") as HTMLTextAreaElement;
  const { fields, skipped } = parseFieldList(box.value);
  const have = new Set(brief.board.fields.map((f) => f.id));
  const fresh = fields.filter((f) => !have.has(f.id));
  const room = LIMITS.fields - brief.board.fields.length;
  const added = fresh.slice(0, Math.max(room, 0));
  const parts: string[] = [`Added ${added.length} field${added.length === 1 ? "" : "s"}.`];
  if (fields.length - fresh.length) parts.push(`${fields.length - fresh.length} already in your list.`);
  if (skipped) parts.push(`${skipped} line${skipped === 1 ? "" : "s"} had no number, so ${skipped === 1 ? "it was" : "they were"} skipped.`);
  if (fresh.length > added.length) parts.push(`Only ${LIMITS.fields} fields fit.`);
  $("b-field-note").textContent = parts.join(" ");
  if (added.length) box.value = "";
  change((b) => b.board.fields.push(...added));
}

function addPrefix(text: string): void {
  const note = $("b-prefix-note");
  const v = text.trim().replace(/[<>]/g, "");
  if (!v) return;
  if (brief.board.prefixes.some((p) => p.toLowerCase() === v.toLowerCase())) {
    note.textContent = `${v} is already in your list.`;
    return;
  }
  note.textContent = "";
  change((b) => b.board.prefixes.push(v));
}

function wire(): void {
  const text = (id: string, key: "skinName" | "boardName" | "genre" | "notes") =>
    $(id).addEventListener("change", (e) => change((b) => (b[key] = (e.target as HTMLInputElement).value)));
  text("b-skin", "skinName");
  text("b-board", "boardName");
  text("b-genre", "genre");
  text("b-notes", "notes");
  for (const r of document.querySelectorAll<HTMLInputElement>('input[name="b-themes"]')) {
    r.addEventListener("change", () => change((b) => (b.themes = r.value as Brief["themes"])));
  }

  const vibe = $("b-vibe-in") as HTMLInputElement;
  vibe.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addVibe();
    }
  });
  $("b-vibe-add").addEventListener("click", addVibe);

  $("b-color-add").addEventListener("click", () => {
    const c = ($("b-color") as HTMLInputElement).value.toLowerCase();
    change((b) => (b.palette = [...b.palette, c]));
  });

  $("b-font-add").addEventListener("click", () => {
    const f = ($("b-font") as HTMLSelectElement).value;
    if (f) change((b) => (b.fonts = [...b.fonts, f]));
  });

  $("b-ref").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addRef();
    }
  });
  $("b-ref-add").addEventListener("click", addRef);

  for (const r of document.querySelectorAll<HTMLInputElement>('input[name="b-mature-q"]')) {
    r.addEventListener("change", () => change((b) => (b.board.mature = r.value === "yes" ? true : r.value === "no" ? false : null)));
  }
  $("b-stats").addEventListener("change", (e) => change((b) => (b.board.stats = (e.target as HTMLInputElement).checked)));
  $("b-group-add").addEventListener("click", addGroup);
  for (const id of ["b-group-id", "b-group-name"]) {
    $(id).addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addGroup();
      }
    });
  }
  $("b-field-add").addEventListener("click", addField);
  for (const id of ["b-field-id", "b-field-name"]) {
    $(id).addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addField();
      }
    });
  }
  $("b-field-paste-add").addEventListener("click", pasteFields);
  $("b-cat-add").addEventListener("click", () => {
    // An empty category stays until the buyer fills it or removes it, so cleaning can't drop it.
    brief.board.categories.push({ name: "", forums: [] });
    save();
    drawBoard();
    $("b-cats").querySelector<HTMLInputElement>("li:last-child input")?.focus();
  });
  const prefixIn = $("b-prefix") as HTMLInputElement;
  const addTyped = () => {
    addPrefix(prefixIn.value);
    prefixIn.value = "";
  };
  prefixIn.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTyped();
    }
  });
  $("b-prefix-add").addEventListener("click", addTyped);
  $("b-mature").addEventListener("click", () => addPrefix("Mature"));

  const files = $("b-images") as HTMLInputElement;
  files.addEventListener("change", () => {
    if (files.files?.length) void addImages(files.files).then(() => (files.value = ""));
  });

  $("b-reset").addEventListener("click", () => {
    if (!confirm("Clear your whole brief?")) return;
    for (const m of moods) URL.revokeObjectURL(m.url);
    moods = [];
    brief = emptyBrief();
    save();
    fillInputs();
    draw();
    $("b-problems").textContent = "";
    $("b-saved").hidden = true;
  });

  $("brief").addEventListener("submit", (e) => {
    e.preventDefault();
    // Catch text typed but not yet added with Enter.
    addVibe();
    for (const [id, key] of [["b-skin", "skinName"], ["b-board", "boardName"], ["b-genre", "genre"], ["b-notes", "notes"]] as const) {
      brief[key] = ($(id) as HTMLInputElement).value;
    }
    brief = cleanBrief(brief, fontNames);
    save();
    const problems = briefProblems(brief);
    $("b-problems").textContent = problems.join(" ");
    $("b-saved").hidden = problems.length > 0;
    if (problems.length) (problems[0]!.includes("genre") ? $("b-genre") : $("b-vibe-in")).focus();
  });
}

async function start(): Promise<void> {
  await loadFonts();
  fillInputs();
  wire();
  draw();
}

void start();
