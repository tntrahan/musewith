// Fine-tune controls for the live preview (CLAUDE.md section 13, buyer flow step 6).
// Builds a panel of plain form controls from the library's own data: the parts list, the
// font list and the spec being edited. Every control can only produce a valid value, so the
// browser never needs the schema library. No AI calls: every change is the buyer's own.
//
// Layout picks (parts and their options) are layout changes. Everything else is a look
// change, free after purchase (CLAUDE.md section 8). The panel says which is which.

import type { ColorRoles, LayoutSection, ThemeSpec } from "../spec/schema";
import { AVATAR_FOCUS, AVATAR_FRAME_COLORS, AVATAR_FRAMES, AVATAR_SHAPES, AVATAR_SPOTS, BOX_KINDS, CORNER_LABELS, CORNER_MAX_PX, CORNERS, FONT_SPOTS, LAYOUT_SECTIONS, type AvatarSpot, type BoxKind, type FontSpot } from "../spec/sections";
import type { ModifierInfo } from "../render/frame";
import { ORNAMENT_FAMILIES, CORNER_CARDS, ornamentPlaces } from "../render/ornaments";
import { checkContrast, checkFontFloor, shownRoles, TEXT_PAIRS } from "../checks/tokens";
import { contrastRatio, nudgeToward } from "../color/color";
import { deriveTheme } from "../color/derive";

export interface PartEntry {
  id: string;
  section: LayoutSection;
  name: string;
  modifiers?: Record<string, ModifierInfo>;
  movable?: Record<string, string>;
}
export interface FontGroup {
  label: string;
  fonts: string[];
}
export interface TunerContext {
  parts: PartEntry[];
  fonts: FontGroup[];
  spec(): ThemeSpec;
  // The theme the buyer is looking at. Colors edit this theme.
  theme(): "light" | "dark";
  // Apply a change. rebuild: redraw the panel too (when the change adds or removes controls).
  change(edit: (spec: ThemeSpec) => void, rebuild?: boolean): void;
  reset(): void;
}

const SECTION_LABELS: Record<LayoutSection, string> = {
  header: "Header",
  navigation: "Navigation",
  index: "Forum index",
  postRow: "Posts",
  profile: "Profile",
  topicList: "Topic list",
  memberList: "Member list",
  boardStats: "Board stats",
};

const ROLE_LABELS: Record<keyof ColorRoles, string> = {
  background: "Page background",
  surface: "Panels",
  surfaceAlt: "Boxes",
  text: "Text",
  textMuted: "Quiet text",
  accent: "Accent",
  onAccent: "Text on accent",
  link: "Links",
  border: "Borders",
  panel: "Large panel tint",
  card: "Card tint",
  borderStrong: "Strong lines",
};
const REQUIRED_ROLES: (keyof ColorRoles)[] = ["background", "surface", "surfaceAlt", "text", "textMuted", "accent", "onAccent", "link", "border"];
const OPTIONAL_ROLES: (keyof ColorRoles)[] = ["panel", "card", "borderStrong"];

const CARD_LABELS: Record<(typeof CORNER_CARDS)[number], string> = {
  forums: "Forums",
  posts: "Posts",
  profile: "Profile",
  topics: "Topics",
  members: "Members",
  stats: "Stats",
};

// "portrait-left" -> "Portrait left", true -> "On"
const words = (v: string | boolean | number): string =>
  v === true ? "On" : v === false ? "Off" : String(v).replace(/[-_]/g, " ").replace(/^./, (c) => c.toUpperCase());

function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}

let uid = 0;
// A labeled control row. Returns the row so callers can add notes.
function row(parent: HTMLElement, label: string, control: HTMLElement): HTMLElement {
  const id = `tune-${++uid}`;
  // The label points at the input itself, even inside a wrapper (sliders).
  (control.matches("input, select") ? control : (control.querySelector("input, select") ?? control)).id = id;
  const r = el("div", { class: "tune-row" });
  r.append(el("label", { for: id }, label), control);
  parent.append(r);
  return r;
}

function select(options: { value: string; label: string }[], current: string, onChange: (v: string) => void): HTMLSelectElement {
  const s = el("select");
  for (const o of options) s.append(el("option", { value: o.value }, o.label));
  s.value = current;
  s.addEventListener("change", () => onChange(s.value));
  return s;
}

function slider(min: number, max: number, step: number, value: number, show: (v: number) => string, onInput: (v: number) => void): HTMLElement {
  const wrap = el("span", { class: "tune-slider" });
  const input = el("input", { type: "range", min: String(min), max: String(max), step: String(step) });
  input.value = String(value);
  const out = el("output", {}, show(value));
  input.addEventListener("input", () => {
    out.textContent = show(Number(input.value));
    onInput(Number(input.value));
  });
  wrap.append(input, out);
  return wrap;
}

function checkbox(checked: boolean, onChange: (v: boolean) => void): HTMLInputElement {
  const c = el("input", { type: "checkbox" });
  c.checked = checked;
  c.addEventListener("change", () => onChange(c.checked));
  return c;
}

export function buildTuner(root: HTMLElement, ctx: TunerContext): { refresh(): void; redraw(): void } {
  // Which groups are open survives a redraw.
  // Layout starts open beside the preview on wide screens. On phones everything starts closed.
  // Themes the buyer took out on this visit, so putting one back restores its colors.
  const parkedThemes: { light?: ColorRoles; dark?: ColorRoles } = {};
  const open = new Set<string>(matchMedia("(min-width: 1100px)").matches ? ["Layout"] : []);
  // The kind of box whose corners the panel shows, kept across redraws.
  let cornerKind: BoxKind = "post";
  let avatarSpot: AvatarSpot = "post";
  let warnBox: HTMLElement | null = null;
  let floorBox: HTMLElement | null = null;
  // The text color whose Fix choices are open, kept while the panel redraws.
  let fixOpen: keyof ColorRoles | null = null;

  function group(title: string, note: string): HTMLElement {
    const d = el("details", { class: "tune-group" });
    d.open = open.has(title);
    d.addEventListener("toggle", () => (d.open ? open.add(title) : open.delete(title)));
    d.append(el("summary", {}, title));
    if (note) d.append(el("p", { class: "tune-note" }, note));
    root.append(d);
    return d;
  }

  function fontSelect(current: string | undefined, allowSame: boolean | string, onChange: (v: string) => void): HTMLSelectElement {
    const s = el("select");
    if (allowSame) s.append(el("option", { value: "" }, typeof allowSame === "string" ? allowSame : "Same as body text"));
    const known = ctx.fonts.some((g) => g.fonts.includes(current ?? ""));
    if (current && !known) s.append(el("option", { value: current }, current));
    for (const g of ctx.fonts) {
      const og = el("optgroup", { label: g.label });
      for (const f of g.fonts) og.append(el("option", { value: f }, f));
      s.append(og);
    }
    s.value = current ?? "";
    s.addEventListener("change", () => onChange(s.value));
    return s;
  }

  // Ways to make one text color readable, for the buyer to pick from (Tracey, 2026-12-04:
  // recommend, never auto fix). Each keeps the hue and moves lightness only (CLAUDE.md,
  // defensive build rules). Text darker or lighter, text extra clear, or the background instead.
  type FixChoice = { label: string; role: keyof ColorRoles; color: string; fg: string; bg: string };
  function fixChoices(role: keyof ColorRoles, roles: Record<string, string>, set: Partial<Record<keyof ColorRoles, string>>, failing: (keyof ColorRoles)[]): FixChoice[] {
    const out: FixChoice[] = [];
    const bgRoles = TEXT_PAIRS.filter(([fg]) => fg === role).map(([, bg]) => bg);
    const bgs = bgRoles.map((b) => roles[b]!);
    const first = roles[failing[0] ?? bgRoles[0]!]!;
    const add = (label: string, target: keyof ColorRoles, color: string | null, fg: string, bg: string) => {
      if (!color || out.some((c) => c.role === target && c.color === color)) return;
      out.push({ label, role: target, color, fg, bg });
    };
    const textName = ROLE_LABELS[role].toLowerCase();
    const darker = nudgeToward(roles[role]!, bgs, "#000000");
    const lighter = nudgeToward(roles[role]!, bgs, "#ffffff");
    add(`Darker ${textName}`, role, darker, darker ?? "", first);
    add(`Lighter ${textName}`, role, lighter, lighter ?? "", first);
    const darkPage = bgs.every((b) => contrastRatio(b, "#000000") < contrastRatio(b, "#ffffff"));
    const strong = nudgeToward(roles[role]!, bgs, darkPage ? "#ffffff" : "#000000", 7);
    add(`Extra clear ${textName}`, role, strong, strong ?? "", first);
    // Or change the background. Only plain colors the buyer sets here, not the blended tints.
    for (const bg of failing) {
      if (bg === "panel" || bg === "card" || !set[bg]) continue;
      const textIsDark = contrastRatio(roles[role]!, "#000000") < contrastRatio(roles[role]!, "#ffffff");
      const moved = nudgeToward(set[bg]!, [roles[role]!], textIsDark ? "#ffffff" : "#000000");
      add(`${textIsDark ? "Lighter" : "Darker"} ${ROLE_LABELS[bg].toLowerCase()}`, bg, moved, roles[role]!, moved ?? "");
    }
    return out;
  }

  // Contrast and font size problems, in plain words. Contrast is a recommendation: the buyer
  // decides, and confirms once at checkout (CLAUDE.md section 14).
  function refresh(): void {
    const spec = ctx.spec();
    const theme = ctx.theme();
    if (warnBox) {
      warnBox.textContent = "";
      const issues = checkContrast(spec).filter((i) => i.message.startsWith(`${theme} theme`));
      if (!issues.length) {
        fixOpen = null;
        warnBox.append(el("p", { class: "tune-ok" }, "All text is easy to read on its background."));
      } else {
        warnBox.append(el("p", { class: "tune-warn-head" }, "Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));
        const ul = el("ul", { class: "tune-warn" });
        const roles = shownRoles(spec, theme)! as unknown as Record<string, string>;
        const set = spec.tokens.themes[theme]!;
        const failing = new Map<keyof ColorRoles, (keyof ColorRoles)[]>();
        for (const i of issues) {
          const m = i.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);
          if (m && m[1]! in ROLE_LABELS) {
            const fg = m[1] as keyof ColorRoles;
            failing.set(fg, [...(failing.get(fg) ?? []), m[2] as keyof ColorRoles]);
            ul.append(el("li", {}, `${ROLE_LABELS[fg]} on ${ROLE_LABELS[m[2] as keyof ColorRoles].toLowerCase()}: ${m[3]} to 1. Easy reading starts at 4.5 to 1.`));
          } else {
            ul.append(el("li", {}, i.message.replace(/^\w+ theme: /, "")));
          }
        }
        warnBox.append(ul);
        if (fixOpen && !failing.has(fixOpen)) fixOpen = null;
        for (const [role, bgs] of failing) {
          const b = el("button", { type: "button", class: "pv-btn tune-fix", "aria-expanded": String(fixOpen === role) }, `Fix ${ROLE_LABELS[role].toLowerCase()}`);
          b.addEventListener("click", () => {
            fixOpen = fixOpen === role ? null : role;
            refresh();
          });
          warnBox.append(b);
        }
        if (fixOpen) {
          const role = fixOpen;
          const box = el("div", { class: "tune-choices", role: "group", "aria-label": `Ways to fix ${ROLE_LABELS[role].toLowerCase()}` });
          box.append(el("p", { class: "tune-note" }, "Pick one, or keep your colors as they are."));
          for (const c of fixChoices(role, roles, set, failing.get(role)!)) {
            const pick = el("button", { type: "button", class: "tune-choice" });
            const sample = el("span", { class: "tune-sample", "aria-hidden": "true" }, "Aa");
            sample.style.color = c.fg;
            sample.style.background = c.bg;
            pick.append(sample, el("span", {}, c.label));
            pick.addEventListener("click", () => {
              fixOpen = null;
              ctx.change((s) => {
                s.tokens.themes[theme]![c.role] = c.color;
              }, true);
            });
            box.append(pick);
          }
          const keep = el("button", { type: "button", class: "pv-btn" }, "Keep my colors");
          keep.addEventListener("click", () => {
            fixOpen = null;
            refresh();
          });
          box.append(keep);
          warnBox.append(box);
        }
      }
    }
    if (floorBox) {
      const f = checkFontFloor(spec);
      floorBox.textContent = f.length ? "The smallest text would fall under 12px. Raise the text size or lower the step between sizes." : "";
      floorBox.hidden = !f.length;
    }
  }

  function redraw(): void {
    root.textContent = "";
    const spec = ctx.spec();
    const theme = ctx.theme();

    const head = el("div", { class: "tune-head" });
    head.append(el("h2", {}, "Fine-tune"));
    const reset = el("button", { type: "button", class: "pv-btn" }, "Undo all changes");
    reset.addEventListener("click", () => ctx.reset());
    head.append(reset);
    root.append(head);

    // Board text: the buyer's own words.
    const board = group("Board name", "Your own words. Shown in the header.");
    const name = el("input", { type: "text", maxlength: "80" });
    name.value = spec.board.name;
    name.addEventListener("input", () => ctx.change((s) => (s.board.name = name.value.trim() || "Your Board")));
    row(board, "Name", name);
    const tag = el("input", { type: "text", maxlength: "160" });
    tag.value = spec.board.tagline;
    tag.addEventListener("input", () => ctx.change((s) => (s.board.tagline = tag.value.trim())));
    row(board, "Tagline", tag);

    // Layout: one part per section, then that part's options.
    const layout = group("Layout", "Layout changes after purchase carry a small fee. Everything below Layout is free to change.");
    for (const section of LAYOUT_SECTIONS) {
      const pick = spec.parts[section];
      const choices = ctx.parts.filter((p) => p.section === section);
      const box = el("div", { class: "tune-part" });
      row(
        box,
        SECTION_LABELS[section],
        select(
          choices.map((p) => ({ value: p.id, label: p.name })),
          pick.part,
          (v) => ctx.change((s) => (s.parts[section] = { part: v, modifiers: {} }), true),
        ),
      );
      const info = choices.find((p) => p.id === pick.part);
      for (const [key, mod] of Object.entries(info?.modifiers ?? {})) {
        const current = pick.modifiers[key] ?? mod.default;
        row(
          box,
          mod.label,
          select(
            mod.values.map((v) => ({ value: String(v), label: words(v) })),
            String(current),
            (v) =>
              ctx.change((s) => {
                const typed = mod.values.find((x) => String(x) === v)!;
                s.parts[section].modifiers[key] = typed;
              }),
          ),
        ).classList.add("tune-sub");
      }
      layout.append(box);
    }

    // Boxes the buyer can move (part.json "movable"), for the parts this skin uses. The same
    // places the drag in "Move things" sets.
    const movers = LAYOUT_SECTIONS.flatMap((sec) => {
      const p = ctx.parts.find((x) => x.id === spec.parts[sec].part);
      return Object.entries(p?.movable ?? {}).map(([name, label]) => ({ id: `${p!.id}:${name}`, label }));
    });
    if (movers.length) {
      const pos = group("Positions", "Drag these boxes on the preview with Move things, or use the sliders. Positions show on wide screens. On phones, boxes stack in their usual place.");
      for (const m of movers) {
        const at = spec.tokens.positions?.[m.id];
        pos.append(el("p", { class: "tune-sub-head" }, m.label));
        const set = (axis: "x" | "y") => (v: number) =>
          ctx.change((s) => {
            const all = (s.tokens.positions ??= {});
            all[m.id] = { ...(all[m.id] ?? { x: 0.5, y: 0.5 }), [axis]: v / 100 };
          });
        const rows = [] as HTMLElement[];
        rows.push(row(pos, "Across", slider(0, 100, 1, Math.round((at?.x ?? 0.5) * 100), (v) => (v === 0 ? "Left" : v === 100 ? "Right" : `${v}%`), set("x"))));
        rows.push(row(pos, "Down", slider(0, 100, 1, Math.round((at?.y ?? 0.5) * 100), (v) => (v === 0 ? "Top" : v === 100 ? "Bottom" : `${v}%`), set("y"))));
        const back = el("button", { type: "button", class: "pv-btn tune-fix" }, "Put it back");
        back.disabled = !at;
        for (const r of rows) r.querySelector("input")!.addEventListener("input", () => (back.disabled = false));
        back.addEventListener("click", () =>
          ctx.change((s) => {
            delete s.tokens.positions?.[m.id];
            if (s.tokens.positions && !Object.keys(s.tokens.positions).length) delete s.tokens.positions;
          }, true),
        );
        pos.append(back);
      }
    }

    // Themes: light, dark or both with a toggle, and which one a visitor sees first.
    // Adding a theme starts from the other theme's colors (deriveTheme). A theme taken out is
    // kept for this visit, so putting it back brings the buyer's own colors back.
    const th = group("Themes", "Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme.");
    const has = spec.tokens.themes;
    const which = has.light && has.dark ? "both" : has.light ? "light" : "dark";
    row(
      th,
      "This skin has",
      select(
        [
          { value: "both", label: "Light and dark, with a toggle" },
          { value: "light", label: "Light only" },
          { value: "dark", label: "Dark only" },
        ],
        which,
        (v) =>
          ctx.change((s) => {
            const t = s.tokens.themes;
            for (const name of ["light", "dark"] as const) {
              const other = name === "light" ? "dark" : "light";
              const keep = v === "both" || v === name;
              if (keep && !t[name]) t[name] = parkedThemes[name] ?? deriveTheme(t[other]!, name);
              if (!keep && t[name]) {
                parkedThemes[name] = t[name];
                delete t[name];
              }
            }
            if (!t[t.defaultTheme]) t.defaultTheme = t.light ? "light" : "dark";
          }, true),
      ),
    );
    if (which === "both") {
      row(
        th,
        "First theme",
        select(
          [
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
          ],
          has.defaultTheme,
          (v) => ctx.change((s) => (s.tokens.themes.defaultTheme = v as "light" | "dark")),
        ),
      );
    }
    th.append(el("p", { class: "tune-note" }, "A new theme starts from your other theme's colors, flipped. Tune it under Colors."));

    // Colors for the theme being viewed.
    const colors = group(`Colors (${theme} theme)`, "Switch the view to Light or Dark to edit that theme.");
    const set = spec.tokens.themes[theme]!;
    const grid = el("div", { class: "tune-colors" });
    for (const role of [...REQUIRED_ROLES, ...OPTIONAL_ROLES.filter((r) => set[r])]) {
      const c = el("input", { type: "color" });
      c.value = set[role]!;
      c.addEventListener("input", () => ctx.change((s) => (s.tokens.themes[theme]![role] = c.value)));
      row(grid, ROLE_LABELS[role], c);
    }
    colors.append(grid);
    warnBox = el("div", { class: "tune-warnings", "aria-live": "polite" });
    colors.append(warnBox);

    // Member group colors: names in a group show in its color. Group numbers come from the
    // buyer's Admin CP. Jcink's own groups 1 to 5 carry their usual names as a hint.
    const JCINK_GROUPS: Record<string, string> = { "1": "Validating", "2": "Guests", "3": "Members", "4": "Admin", "5": "Banned" };
    const gc = group(`Member group colors (${theme} theme)`, "Names of members in a group show in its color. Use the group numbers from your Admin CP.");
    for (const [id, value] of Object.entries(spec.tokens.groupColors).sort((a, b) => Number(a[0]) - Number(b[0]))) {
      const c = el("input", { type: "color" });
      c.value = typeof value === "string" ? value : value[theme];
      c.addEventListener("input", () =>
        ctx.change((s) => {
          const old = s.tokens.groupColors[id]!;
          const both = typeof old === "string" ? { light: old, dark: old } : { ...old };
          both[theme] = c.value;
          s.tokens.groupColors[id] = both;
        }),
      );
      const r = row(gc, JCINK_GROUPS[id] ? `Group ${id} (${JCINK_GROUPS[id]})` : `Group ${id}`, c);
      const drop = el("button", { type: "button", class: "pv-btn tune-small", "aria-label": `Remove group ${id}` }, "Remove");
      drop.addEventListener("click", () => ctx.change((s) => delete s.tokens.groupColors[id], true));
      r.classList.add("tune-gc");
      r.append(drop);
    }
    const addRow = el("div", { class: "tune-row tune-add" });
    const num = el("input", { type: "number", min: "1", max: "999", step: "1", placeholder: "Group number", "aria-label": "Group number" });
    const add = el("button", { type: "button", class: "pv-btn" }, "Add a group");
    add.addEventListener("click", () => {
      const id = String(Math.trunc(Number(num.value)));
      if (!/^[1-9]\d{0,2}$/.test(id) || id in spec.tokens.groupColors) return;
      const base = spec.tokens.themes[theme]!.link;
      ctx.change((s) => (s.tokens.groupColors[id] = base), true);
    });
    addRow.append(num, add);
    gc.append(addRow);

    // Background photo and panels. All look settings, free to change after purchase.
    const bg = group("Background and panels", `For the ${theme} theme, except the photo, which both themes share.`);
    const photo = el("input", { type: "text", inputmode: "url", placeholder: "https://", spellcheck: "false" });
    photo.value = spec.images.background ?? "";
    const photoNote = el("p", { class: "tune-note" }, "Upload it to your board's File Manager, then paste its address. Leave it empty for plain color.");
    photo.addEventListener("change", () => {
      const v = photo.value.trim();
      if (v && !/^https:\/\/[^\s"'<>()]+$/.test(v)) {
        photoNote.textContent = "That address won't work. It must start with https:// and have no spaces, quotes or brackets.";
        return;
      }
      photoNote.textContent = "Upload it to your board's File Manager, then paste its address. Leave it empty for plain color.";
      ctx.change((s) => {
        if (v) s.images.background = v;
        else delete s.images.background;
      });
    });
    row(bg, "Background photo", photo);
    bg.append(photoNote);
    const dim = spec.tokens.backgroundDim[theme];
    row(bg, "Photo brightness", slider(0.1, 1.5, 0.05, dim.brightness, (v) => `${Math.round(v * 100)}%`, (v) => ctx.change((s) => (s.tokens.backgroundDim[theme].brightness = v))));
    row(bg, "Photo color", slider(0, 2, 0.05, dim.saturation, (v) => (v === 0 ? "Gray" : `${Math.round(v * 100)}%`), (v) => ctx.change((s) => (s.tokens.backgroundDim[theme].saturation = v))));
    const po = spec.tokens.panelOpacity[theme];
    row(bg, "Cards", slider(0, 1, 0.05, po.card, (v) => `${Math.round(v * 100)}% solid`, (v) => ctx.change((s) => (s.tokens.panelOpacity[theme].card = v))));
    row(bg, "Large panels", slider(0, 1, 0.05, po.panel, (v) => `${Math.round(v * 100)}% solid`, (v) => ctx.change((s) => (s.tokens.panelOpacity[theme].panel = v))));
    bg.append(el("p", { class: "tune-note" }, "Below 100% the photo shows through. Readability tips under Colors update as you go."));

    // Fonts and sizes.
    const ty = spec.tokens.typography;
    const fonts = group("Fonts", "");
    row(fonts, "Headings", fontSelect(ty.headingFont, false, (v) => ctx.change((s) => (s.tokens.typography.headingFont = v))));
    row(fonts, "Body text", fontSelect(ty.bodyFont, false, (v) => ctx.change((s) => (s.tokens.typography.bodyFont = v))));
    row(
      fonts,
      "Labels and buttons",
      fontSelect(ty.labelFont, true, (v) =>
        ctx.change((s) => {
          if (v) s.tokens.typography.labelFont = v;
          else delete s.tokens.typography.labelFont;
        }),
      ),
    );
    // A font of its own for single spots. "Keep the skin's font" leaves the part's own choice.
    fonts.append(el("p", { class: "tune-sub-head" }, "Fonts for single spots"));
    for (const [spot, label] of Object.entries(FONT_SPOTS) as [FontSpot, string][]) {
      row(
        fonts,
        label,
        fontSelect(ty.spotFonts?.[spot], "Keep the skin's font", (v) =>
          ctx.change((s) => {
            const t = s.tokens.typography;
            const all = { ...(t.spotFonts ?? {}) };
            if (v) all[spot] = v;
            else delete all[spot];
            if (Object.keys(all).length) t.spotFonts = all;
            else delete t.spotFonts;
          }),
        ),
      );
    }
    row(fonts, "Text size", slider(13, 20, 0.5, ty.baseSizePx, (v) => `${v}px`, (v) => ctx.change((s) => (s.tokens.typography.baseSizePx = v))));
    row(fonts, "Step between sizes", slider(1.1, 1.4, 0.01, ty.scaleRatio, (v) => v.toFixed(2), (v) => ctx.change((s) => (s.tokens.typography.scaleRatio = v))));
    floorBox = el("p", { class: "tune-warn-head", role: "status" });
    fonts.append(floorBox);

    // Shape and spacing.
    const sh = spec.tokens.shape;
    const shape = group("Shape and spacing", "");
    row(shape, "Corner roundness", slider(0, 32, 1, sh.radiusPx, (v) => `${v}px`, (v) => ctx.change((s) => (s.tokens.shape.radiusPx = v))));

    // Corners per kind of box. Each corner starts at the skin's own roundness until moved.
    shape.append(el("p", { class: "tune-sub-head" }, "Shape each corner"));
    row(
      shape,
      "Box",
      select(
        Object.entries(BOX_KINDS).map(([value, label]) => ({ value, label })),
        cornerKind,
        (v) => {
          cornerKind = v as BoxKind;
          redraw();
        },
      ),
    );
    const own = sh.corners?.[cornerKind] ?? {};
    const back = el("button", { type: "button", class: "pv-btn tune-fix" }, "Use the skin's corners for this box");
    for (const corner of CORNERS) {
      const set = own[corner] !== undefined;
      const r = row(
        shape,
        CORNER_LABELS[corner],
        slider(0, CORNER_MAX_PX, 1, own[corner] ?? sh.radiusPx, (v) => `${v}px`, (v) =>
          ctx.change((s) => {
            const all = (s.tokens.shape.corners ??= {});
            (all[cornerKind] ??= {})[corner] = v;
          }),
        ),
      );
      r.classList.add("tune-corner");
      if (!set) r.classList.add("tune-unset");
      r.querySelector("input")!.addEventListener("input", () => {
        r.classList.remove("tune-unset");
        back.disabled = false;
      });
    }
    back.disabled = !sh.corners?.[cornerKind];
    shape.append(back);
    back.addEventListener("click", () =>
      ctx.change((s) => {
        const all = s.tokens.shape.corners;
        if (!all) return;
        delete all[cornerKind];
        if (!Object.keys(all).length) delete s.tokens.shape.corners;
      }, true),
    );
    shape.append(el("p", { class: "tune-note" }, "A corner shows only where the box has a background or border."));
    row(shape, "Border width", slider(0, 4, 0.5, sh.borderWidthPx, (v) => `${v}px`, (v) => ctx.change((s) => (s.tokens.shape.borderWidthPx = v))));
    row(
      shape,
      "Shadows",
      select(["none", "soft", "strong"].map((v) => ({ value: v, label: words(v) })), sh.shadow, (v) => ctx.change((s) => (s.tokens.shape.shadow = v as typeof sh.shadow))),
    );
    row(
      shape,
      "Spacing",
      select(
        [
          { value: "compact", label: "Compact" },
          { value: "cozy", label: "Cozy" },
          { value: "spacious", label: "Spacious" },
        ],
        sh.density,
        (v) => ctx.change((s) => (s.tokens.shape.density = v as typeof sh.density)),
      ),
    );

    // Member pictures, spot by spot. Each choice starts at the layout's own look.
    const pics = group("Member pictures", "Pick where, then how the pictures there look. Anything left on \"layout's own\" keeps the layout's look.");
    row(
      pics,
      "Where",
      select(
        Object.entries(AVATAR_SPOTS).map(([value, label]) => ({ value, label })),
        avatarSpot,
        (v) => {
          avatarSpot = v as AvatarSpot;
          redraw();
        },
      ),
    );
    const av = spec.tokens.avatars?.[avatarSpot] ?? {};
    const setAv = <K extends keyof typeof av>(key: K, v: string) =>
      ctx.change((s) => {
        const all = (s.tokens.avatars ??= {});
        const mine = (all[avatarSpot] ??= {});
        if (v) (mine as Record<string, string>)[key] = v;
        else delete mine[key];
        if (!Object.keys(mine).length) delete all[avatarSpot];
        if (!Object.keys(all).length) delete s.tokens.avatars;
      }, true);
    const ownOr = (o: Record<string, string>) => [{ value: "", label: "The layout's own" }, ...Object.entries(o).map(([value, label]) => ({ value, label }))];
    row(pics, "Shape", select(ownOr(AVATAR_SHAPES), av.shape ?? "", (v) => setAv("shape", v)));
    row(pics, "Frame", select(ownOr(AVATAR_FRAMES), av.frame ?? "", (v) => setAv("frame", v)));
    row(pics, "Frame color", select(ownOr(AVATAR_FRAME_COLORS), av.frameColor ?? "", (v) => setAv("frameColor", v)));
    row(pics, "Keep in view", select(ownOr(AVATAR_FOCUS), av.focus ?? "", (v) => setAv("focus", v)));
    const avBack = el("button", { type: "button", class: "pv-btn tune-fix" }, "Use the layout's own look here");
    avBack.disabled = !spec.tokens.avatars?.[avatarSpot];
    avBack.addEventListener("click", () =>
      ctx.change((s) => {
        if (!s.tokens.avatars) return;
        delete s.tokens.avatars[avatarSpot];
        if (!Object.keys(s.tokens.avatars).length) delete s.tokens.avatars;
      }, true),
    );
    pics.append(avBack);

    // Ornaments: family, detail, variant, and each spot.
    const o = spec.tokens.ornament;
    const orn = group("Ornaments", "Each design is drawn from our own shape rules, never by AI.");
    row(
      orn,
      "Style",
      select(ORNAMENT_FAMILIES.map((f) => ({ value: f, label: f === "deco" ? "Art Deco" : words(f) })), o.family, (v) => ctx.change((s) => (s.tokens.ornament.family = v), true)),
    );
    if (o.family !== "none") {
      row(orn, "Detail", slider(0, 1, 0.05, o.ornate ?? 0.5, (v) => (v < 0.34 ? "Plain" : v < 0.67 ? "Medium" : "Ornate"), (v) => ctx.change((s) => (s.tokens.ornament.ornate = v))));
      const another = el("button", { type: "button", class: "pv-btn" }, "Try another design");
      another.addEventListener("click", () => ctx.change((s) => (s.tokens.ornament.seed = (s.tokens.ornament.seed + 1 + Math.floor(Math.random() * 997)) % 100000)));
      const r = el("div", { class: "tune-row" });
      r.append(another);
      orn.append(r);
      const places = o.places ?? ornamentPlaces(o);
      const spots = el("fieldset", { class: "tune-spots" });
      spots.append(el("legend", {}, "Where ornaments show"));
      const setPlace = (edit: (p: NonNullable<typeof o.places>) => void) =>
        ctx.change((s) => {
          const p = structuredClone(s.tokens.ornament.places ?? ornamentPlaces(s.tokens.ornament));
          edit(p);
          s.tokens.ornament.places = p;
        });
      const spot = (label: string, on: boolean, edit: (v: boolean) => void) => {
        const l = el("label", { class: "tune-check" });
        l.append(checkbox(on, edit), document.createTextNode(label));
        spots.append(l);
      };
      spot("Under the header", places.header, (v) => setPlace((p) => (p.header = v)));
      spot("Under headings", places.headings, (v) => setPlace((p) => (p.headings = v)));
      spot("Between posts", places.posts, (v) => setPlace((p) => (p.posts = v)));
      spot("Marks before headings", places.marks, (v) => setPlace((p) => (p.marks = v)));
      for (const card of CORNER_CARDS) {
        spot(`Corners: ${CARD_LABELS[card].toLowerCase()}`, places.corners.includes(card), (v) =>
          setPlace((p) => {
            p.corners = v ? [...new Set([...p.corners, card])] : p.corners.filter((c) => c !== card);
          }),
        );
      }
      orn.append(spots);
    }

    // Forum images.
    const fi = spec.tokens.forumImages;
    const img = group("Forum images", "Shown on the Index page. Admins paste an image into each forum's description.");
    row(
      img,
      "Style",
      select(
        [
          { value: "auto", label: "The layout's own style" },
          { value: "none", label: "None" },
          { value: "thumbnail", label: "Thumbnail" },
          { value: "banner", label: "Banner" },
          { value: "tile", label: "Tile" },
        ],
        fi.style,
        (v) => ctx.change((s) => (s.tokens.forumImages.style = v as typeof fi.style)),
      ),
    );
    row(
      img,
      "Shape",
      select(
        [
          { value: "auto", label: "Fit the style" },
          { value: "wide", label: "Wide" },
          { value: "landscape", label: "Landscape" },
          { value: "square", label: "Square" },
        ],
        fi.shape,
        (v) => ctx.change((s) => (s.tokens.forumImages.shape = v as typeof fi.shape)),
      ),
    );
    row(
      img,
      "Keep in view",
      select(["top", "center", "bottom"].map((v) => ({ value: v, label: words(v) })), fi.focus, (v) => ctx.change((s) => (s.tokens.forumImages.focus = v as typeof fi.focus))),
    );

    refresh();
  }

  return { refresh, redraw };
}
