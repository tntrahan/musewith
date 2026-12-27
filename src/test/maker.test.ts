// The template maker's model and printer (src/maker/spec.ts, docs/template-maker-plan.md).
import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import fontsFile from "../../library/fonts.json";
import { addPiece, alignItems, applyLook, checkTemplate, copyItem, designAdvice, emptyTemplate, FRAMER_OPENING, isSafeLink, itemLook, listColumns, listForTool, MAKER_COLS, matchFrameShape, measureWindowFromAlpha, moveItems, parentsOf, pasteEntries, pictureTarget, pieceWidthPx, placeItem, prefixOf,   printTemplate, ratioOff, removeItem, setFrame, sortColumns, stripHtmlComments, templatePrefix, underAnother, usedFonts, withTestEntries, type TemplateSpec } from "../maker/spec";
import { jcinkProblems } from "../lite/edit";
import { checkTemplate as checkMacros } from "../checks/macros";

const FONTS = new Set((fontsFile as { groups: { fonts: string[] }[] }).groups.flatMap((g) => g.fonts));
const build = () => {
  let t: TemplateSpec = emptyTemplate("page", "Moon lit!");
  t = addPiece(t, "heading", null).t;
  const list = addPiece(t, "listbox", null);
  t = list.t;
  const box = () => t.items.find((i) => i.id === list.id)!;
  for (const k of ["avatar", "name", "group"]) t = addPiece(t, k, box()).t;
  t = addPiece(t, "search", box()).t; // never inside a list
  return { t, listId: list.id };
};

describe("template maker", () => {
  it("checks every template it builds, and refuses bad input", () => {
    const { t } = build();
    expect(checkTemplate(t, FONTS)).toBeNull();
    expect(checkTemplate({ ...t, look: { ...t.look, head: "Comic Sans" } }, FONTS)).toMatch(/fonts/);
    const bad = structuredClone(t);
    bad.items[0]!.src = "javascript:alert(1)";
    expect(checkTemplate(bad, FONTS)).toMatch(/https/);
    const off = structuredClone(t);
    off.items[0]!.frame.x = 20;
    expect(checkTemplate(off, FONTS)).toMatch(/off the grid/);
  });

  it("puts pieces on their box, keeps list tools outside, and a box carries its pieces", () => {
    const { t, listId } = build();
    expect(listColumns(t, listId).map((c) => c.key)).toEqual(["i3.src", "i4", "i5"]);
    expect(t.items.find((i) => i.kind === "search")!.frame.y).toBeGreaterThanOrEqual(t.items.find((i) => i.id === listId)!.frame.y + t.items.find((i) => i.id === listId)!.frame.h);
    const box = t.items.find((i) => i.id === listId)!;
    const moved = setFrame(t, listId, { ...box.frame, x: 2, y: box.frame.y + 3 });
    expect(moved.items.find((i) => i.id === "i4")!.frame).toMatchObject({ x: 2, y: t.items.find((i) => i.id === "i4")!.frame.y + 3 });
    expect(removeItem(moved, listId).items.map((i) => i.kind)).toEqual(["heading", "search"]);
  });

  it("prints each list entry with its own escaped words, a safe prefix and Jcink-safe code", () => {
    const { t, listId } = build();
    const cols = listColumns(t, listId);
    const entries = pasteEntries("https://example.com/a.png | Ada <b>Vale</b> | Witches\n | Bram Holt | Hunters\n\n", cols);
    expect(entries).toEqual([{ "i3.src": "https://example.com/a.png", i4: "Ada <b>Vale</b>", i5: "Witches" }, { i4: "Bram Holt", i5: "Hunters" }]);
    const full = { ...t, items: t.items.map((i) => (i.id === listId ? { ...i, repeat: { cols: 2, entries } } : i)) };
    expect(checkTemplate(full, FONTS)).toBeNull();
    const out = printTemplate(full);
    expect(prefixOf("Moon lit!")).toBe("mwt-moonlit");
    // A page with one list box is a member list template: the header holds the page once and
    // the rows part holds one card with Jcink's macros for the member name and group.
    expect(out.memberList).toBeDefined();
    const { header, rows } = out.memberList!;
    expect(header.match(/mwt-moonlit-entry"/g)).toBeNull();
    expect(header).toContain("<% MEMBERLIST_ROWS %>");
    expect(rows.match(/mwt-moonlit-entry"/g)).toHaveLength(1);
    expect(rows).toContain("<!-- |name| -->");
    expect(rows).toContain("<!-- |group| -->");
    expect(rows).not.toContain('data-group="');
    expect(rows).not.toContain("Ada " );
    expect(rows).not.toContain("Bram Holt");
    expect(checkMacros("memberlist_head", header)).toEqual([]);
    expect(checkMacros("memberlist_row", rows)).toEqual([]);
    expect(out.code).toContain("<script>");
    expect(out.code.startsWith("<style>")).toBe(true);
    expect(printTemplate({ ...full, kind: "post" }).code.startsWith("[dohtml]")).toBe(true);
    expect(jcinkProblems(out.code)).toEqual([]);
    expect(jcinkProblems(rows)).toEqual([]);
    // The look preview keeps every sample entry with the same escaped words.
    const sample = printTemplate(full, { sample: true });
    expect(sample.html.match(/mwt-moonlit-entry"/g)).toHaveLength(2);
    expect(sample.html).toContain("Ada &lt;b&gt;Vale&lt;/b&gt;");
    expect(sample.html).not.toContain("<b>Vale");
    // The maker's own view draws every entry at its real width, marks only the first for
    // dragging, and runs no script.
    const edit = printTemplate(full, { edit: true });
    const P = prefixOf(full.name);
    expect(edit.html).toContain('data-mi="i4"');
    expect(edit.html.match(/data-mi="i4"/g)).toHaveLength(1);
    expect(edit.html.match(new RegExp(`class="${P}-entry` , "g"))).toHaveLength(2);
    expect(edit.html).toContain(`class="${P}-entry mk-clone" aria-hidden="true"`);
    expect(edit.html).not.toContain("<script");
  });
});

describe("Profile and Message buttons", () => {
  it("uses Jcink's member macros in Member List Row and builds links from member numbers in other lists", () => {
    let t: TemplateSpec = emptyTemplate("page", "Members");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const box = () => t.items.find((i) => i.id === list.id)!;
    for (const k of ["name", "profilebtn", "messagebtn"]) t = addPiece(t, k, box()).t;
    const cols = listColumns(t, list.id);
    expect(cols.filter((c) => c.key === "mid")).toHaveLength(1);
    box().repeat!.entries = [{ mid: "12" }, { mid: "" }];
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    const { header, rows } = out.memberList!;
    expect(checkMacros("memberlist_head", header)).toEqual([]);
    expect(checkMacros("memberlist_row", rows)).toEqual([]);
    expect(rows).toContain('href="/index.php?showuser=<!-- |id| -->"');
    expect(rows).toContain('href="<!-- |pm| -->"');
    expect(rows).not.toContain("showuser=12");
    // A list that is not a member list still uses each entry's member number for both links.
    const post = printTemplate({ ...t, kind: "post" });
    expect(post.memberList).toBeUndefined();
    expect(post.html).toContain('href="/index.php?showuser=12"');
    expect(post.html).toContain('href="/index.php?act=Msg&amp;CODE=04&amp;MID=12"');
    // The look preview shows every entry, including one with no number yet.
    const sample = printTemplate(t, { sample: true });
    expect(sample.html).toContain('href="/index.php?showuser=12"');
    expect(sample.html).toContain('href="/index.php?act=Msg&amp;CODE=04&amp;MID=12"');
    expect(sample.html).toContain('href="#"'); // the second entry has no number yet
    box().repeat!.entries = [{ mid: "12x" }];
    expect(checkTemplate(t, FONTS)).toMatch(/digits/);
  });
  it("outside a list, the button keeps its own member number", () => {
    let t: TemplateSpec = emptyTemplate("page", "Card");
    const b = addPiece(t, "profilebtn", null);
    t = b.t;
    t.items.find((i) => i.id === b.id)!.member = "7";
    expect(checkTemplate(t, FONTS)).toBeNull();
    expect(printTemplate(t).html).toContain('href="/index.php?showuser=7"');
  });
});

describe("sort menu and tabs", () => {
  const listPage = (name: string) => {
    let t: TemplateSpec = emptyTemplate("page", name);
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const box = () => t.items.find((i) => i.id === list.id)!;
    for (const k of ["avatar", "name", "faceclaim", "group"]) t = addPiece(t, k, box()).t;
    return { t, listId: list.id, box };
  };
  const idOf = (t: TemplateSpec, kind: string) => t.items.find((i) => i.kind === kind)!.id;
  const entriesOf = (P: string, doc: Document) => [...doc.querySelectorAll(`.${P}-entry`)].map((e) => e.querySelector(`.${P}-name`)!.textContent);
  const visibleOf = (P: string, doc: Document) => [...doc.querySelectorAll(`.${P}-entry`)].filter((e) => !(e as HTMLElement).hidden && (e as HTMLElement).style.display !== "none").map((e) => e.querySelector(`.${P}-name`)!.textContent);

  it("sorts, searches and filters the entries of a list box from the words they show", () => {
    const { t: start, listId, box } = listPage("Sort and groups");
    let t = start;
    const listBox = box();
    for (const k of ["search", "sort", "groupbuttons"]) t = addPiece(t, k, listBox).t;
    // List tools never go inside a list.
    for (const k of ["search", "sort", "groupbuttons"]) {
      const it = t.items.find((i) => i.kind === k)!;
      expect(parentsOf(t.items).get(it.id), k).toBeUndefined();
      expect(it.frame.y, k).toBeGreaterThanOrEqual(listBox.frame.y + listBox.frame.h);
    }
    const nameId = idOf(t, "name"), faceId = idOf(t, "faceclaim"), groupId = idOf(t, "group");
    t = {
      ...t,
      items: t.items.map((i) =>
        i.id === listId
          ? {
              ...i,
              repeat: {
                cols: 1,
                entries: [
                  { [nameId]: "Cora Lin", [faceId]: "Zendaya", [groupId]: "Witches" },
                  { [nameId]: "Ada Vale", [faceId]: "Anya Taylor-Joy", [groupId]: "Hunters" },
                  { [nameId]: "Bram Holt", [faceId]: "Pedro Pascal", [groupId]: "Witches" },
                ],
              },
            }
          : i,
      ),
    };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    expect(out.code).not.toMatch(/\b(fetch|XMLHttpRequest|WebSocket)\b/);
    const page = printTemplate(t, { sample: true });
    const P = prefixOf(t.name);
    expect(out.html).toContain(`class="${P}-sort" aria-label="Sort the list"`);
    expect(out.html).toContain('<option value="">List order</option>');
    expect(out.html).toContain(`<option value="${nameId}">Name</option>`);
    expect(out.html).toContain(`<option value="${faceId}">Face claim</option>`);
    expect(out.html).toContain(`<option value="${groupId}">Group tag</option>`);
    expect(out.html).not.toContain(`<option value="${idOf(t, "avatar")}">`);
    expect(out.memberList!.rows).toContain(`data-mw-text=""`);
    expect(printTemplate(t, { edit: true }).code).not.toContain("<script");

    // The look preview runs the list tools over every sample entry, as the maker shows them.
    const dom = new JSDOM(page.code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    expect(entriesOf(P, doc)).toEqual(["Cora Lin", "Ada Vale", "Bram Holt"]);
    const sort = doc.querySelector(`select.${P}-sort`) as HTMLSelectElement;
    sort.value = nameId;
    sort.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect(entriesOf(P, doc)).toEqual(["Ada Vale", "Bram Holt", "Cora Lin"]);
    sort.value = faceId;
    sort.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect(entriesOf(P, doc)).toEqual(["Ada Vale", "Bram Holt", "Cora Lin"]); // Anya, Pedro, Zendaya
    sort.value = "";
    sort.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect(entriesOf(P, doc)).toEqual(["Cora Lin", "Ada Vale", "Bram Holt"]);

    const search = doc.querySelector(`input.${P}-search`) as HTMLInputElement;
    search.value = "ada";
    search.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
    expect(visibleOf(P, doc)).toEqual(["Ada Vale"]);
    const hidden = [...doc.querySelectorAll(`.${P}-entry`)].find((e) => e.textContent!.includes("Cora Lin")) as HTMLElement;
    expect(hidden.hidden).toBe(true);
    expect(hidden.style.getPropertyValue("display")).toBe("none");
    search.value = "";
    search.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
    expect(visibleOf(P, doc)).toEqual(["Cora Lin", "Ada Vale", "Bram Holt"]);

    const groups = [...doc.querySelectorAll(`.${P}-groups button`)] as HTMLButtonElement[];
    expect(groups.map((b) => b.textContent)).toEqual(["All", "Witches", "Hunters"]);
    groups.find((b) => b.textContent === "Hunters")!.click();
    expect(visibleOf(P, doc)).toEqual(["Ada Vale"]);
    dom.window.close();
  });

  it("makes tabs from list entries by their first words, with keyboard steps and one shown at a time", () => {
    let t: TemplateSpec = emptyTemplate("page", "Tabbed sections");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const box = () => t.items.find((i) => i.id === list.id)!;
    for (const k of ["heading", "text"]) t = addPiece(t, k, box()).t;
    const tabs = addPiece(t, "tabs", box());
    t = tabs.t;
    const tabItem = t.items.find((i) => i.id === tabs.id)!;
    expect(parentsOf(t.items).get(tabItem.id)).toBeUndefined();
    expect(tabItem.frame.y).toBeGreaterThanOrEqual(box().frame.y + box().frame.h);
    const headId = idOf(t, "heading"), textId = idOf(t, "text");
    t = {
      ...t,
      items: t.items.map((i) =>
        i.id === list.id
          ? {
              ...i,
              repeat: {
                cols: 1,
                entries: [
                  { [headId]: "Overview", [textId]: "The world at a glance." },
                  { [headId]: "Setting", [textId]: "Where the story happens." },
                  { [headId]: "History", [textId]: "What came before." },
                ],
              },
            }
          : i,
      ),
    };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    expect(out.code).not.toMatch(/\b(fetch|XMLHttpRequest|WebSocket)\b/);
    const P = prefixOf(t.name);
    expect(out.html).toContain(`class="${P}-tabs" role="tablist"`);
    expect(out.code).toContain("data-mw-text");

    const dom = new JSDOM(out.code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    const buttons = [...doc.querySelectorAll(`.${P}-tabs [role="tab"]`)] as HTMLButtonElement[];
    expect(buttons.map((b) => b.textContent)).toEqual(["Overview", "Setting", "History"]);
    const panels = [...doc.querySelectorAll(`.${P}-entry`)] as HTMLElement[];
    expect(panels.every((p) => p.getAttribute("role") === "tabpanel")).toBe(true);
    expect(panels.map((p) => !p.hidden)).toEqual([true, false, false]);
    expect(panels[1]!.style.getPropertyValue("display")).toBe("none");
    buttons[1]!.click();
    expect(panels.map((p) => !p.hidden)).toEqual([false, true, false]);
    expect(buttons.map((b) => b.getAttribute("aria-selected"))).toEqual(["false", "true", "false"]);
    buttons[1]!.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(panels.map((p) => !p.hidden)).toEqual([false, false, true]);
    buttons[2]!.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(panels.map((p) => !p.hidden)).toEqual([true, false, false]);
    dom.window.close();
  });
});

describe("button looks and frames", () => {
  it("a button's own fill, words color, border and corners print on the link", () => {
    let t: TemplateSpec = emptyTemplate("page", "Btn");
    const b = addPiece(t, "profilebtn", null);
    t = b.t;
    const it = t.items.find((i) => i.id === b.id)!;
    it.box = { fill: "panel", line: "accent", lineW: 2, radius: 0 };
    it.st = { color: "accent" };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const { css } = printTemplate(t);
    expect(css).toMatch(new RegExp(`\\.mwt-btn-${b.id} \\.mwt-btn-btn \\{[^}]*background-color: var\\([^)]*panel[^}]*color: var\\([^)]*accent[^}]*border: 2px solid[^}]*border-radius: 0px`));
  });
  it("a frame starts as a drawn shape and cuts its picture to it", () => {
    let t: TemplateSpec = emptyTemplate("page", "Fr");
    const f = addPiece(t, "frame", null);
    t = f.t;
    const it = t.items.find((i) => i.id === f.id)!;
    expect(it.shape).toBeTruthy();
    it.src = "https://example.com/a.png";
    expect(checkTemplate(t, FONTS)).toBeNull();
    const { css, html } = printTemplate(t);
    expect(html).toContain('<img src="https://example.com/a.png"');
    expect(css).toMatch(/mask/);
  });
});

describe("match my skin", () => {
  it("takes the skin's opening theme colors and fonts, and keeps what it can't use", async () => {
    const { lookFromSkin, defaultLook } = await import("../maker/spec");
    const fs = await import("node:fs");
    const skin = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8"));
    const look = lookFromSkin(skin, defaultLook(), FONTS)!;
    expect(look.colors).toMatchObject({ bg: "#f1f2f4", text: "#222222", accent: "#636d62" });
    expect(look.head).toBe("Ephesis");
    expect(lookFromSkin({}, defaultLook(), FONTS)).toBeNull();
    expect(lookFromSkin({ tokens: { themes: { light: { text: "red" } }, typography: { headingFont: "Nope" } } }, defaultLook(), FONTS)!.colors.text).toBe(defaultLook().colors.text);
  });
});

describe("starting layouts", () => {
  it("every starter passes the checks, and its list pieces ride its list box", async () => {
    const { STARTERS, starterTemplate, parentsOf } = await import("../maker/spec");
    for (const key of Object.keys(STARTERS)) {
      const t = starterTemplate(key, "Start")!;
      expect(checkTemplate(t, FONTS), key).toBeNull();
      const list = t.items.find((i) => i.kind === "listbox");
      if (list) expect([...parentsOf(t.items).values()].filter((b) => b === list.id).length, key).toBeGreaterThanOrEqual(3);
      const printed = printTemplate(t);
      expect(jcinkProblems(printed.code), key).toEqual([]);
      if (printed.memberList) expect(jcinkProblems(printed.memberList.rows), key).toEqual([]);
    }
  });

  it("turns and layers a piece, and frames only pictures with a drawn shape (Tracey, 2026-12-10)", () => {
    const { t } = build();
    const turned = structuredClone(t);
    turned.items[0]!.turn = 30;
    turned.items[0]!.layer = 2;
    expect(checkTemplate(turned, FONTS)).toBeNull();
    const css = printTemplate(turned).code;
    expect(css).toContain("transform: rotate(30deg)");
    expect(css).toContain("z-index: 3");
    // A negative layer stays inside the template's stacking context, not behind its background.
    const low = structuredClone(t);
    low.items[0]!.layer = -10;
    const lowCss = printTemplate(low).css;
    expect(lowCss).toContain("z-index: -9");
    expect(lowCss).toMatch(/\.mwt-[a-z0-9]+-grid \{[^}]*isolation: isolate/);
    const far = structuredClone(t);
    far.items[0]!.turn = 200;
    expect(checkTemplate(far, FONTS)).toMatch(/turns/);
    const shape = { points: [{ x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 500, y: 1000 }] };
    const words = structuredClone(t);
    words.items[0]!.shape = shape;
    expect(checkTemplate(words, FONTS)).toMatch(/Only shapes and pictures/);
    const pic = structuredClone(t);
    const av = pic.items.find((i) => i.kind === "avatar")!;
    av.shape = shape;
    expect(checkTemplate(pic, FONTS)).toBeNull();
    expect(printTemplate(pic).code).toMatch(/mask: url/);
  });

  it("keeps a picture's set height on wide screens and lets phones stack", () => {
    let t = emptyTemplate("post", "Height check");
    t = addPiece(t, "picture", null).t;
    t = addPiece(t, "framer", null).t;
    const pic = t.items.find((i) => i.kind === "picture")!;
    const fr = t.items.find((i) => i.kind === "framer")!;
    fr.src = "https://example.com/a.png";
    fr.frameSrc = "https://example.com/frame.png";
    const P = prefixOf(t.name);
    const { css } = printTemplate(t);
    const desk = /@media \(min-width: 641px\) \{([\s\S]*?)\n\}/.exec(css)![1]!;
    const phone = /@media \(max-width: 640px\) \{([\s\S]*?)\n\}/.exec(css)![1]!;
    expect(desk).toContain(`.${P}-${pic.id} { position: relative; height: ${pic.frame.h * 8}px; }`);
    expect(desk).toContain(`.${P}-${fr.id} { position: relative; height: ${fr.frame.h * 8}px; }`);
    expect(desk).toContain(`.${P}-${pic.id} > img, .${P}-${pic.id} > .${P}-noimg { position: absolute; inset: 0; min-height: 0; }`);
    // A framed picture fills the piece with the frame image; the picture keeps its opening %.
    expect(desk).toContain(`.${P}-${fr.id} .${P}-top { position: absolute; inset: 0; }`);
    expect(css).toContain(`.${P}-${fr.id} .${P}-top { position: relative; display: block;`);
    expect(desk).not.toContain(`.${P}-${fr.id} .${P}-pic { position: relative`);
    // Phones keep the in-flow images so stacked pieces still have height.
    expect(phone).not.toContain("position: absolute");
    expect(phone).toContain("img { height: auto; aspect-ratio: 1; }");
  });

  it("compares layers across boxes and moves a whole box with its own layer", () => {
    let t = emptyTemplate("post", "Layer box");
    const P = prefixOf(t.name);
    const b = addPiece(t, "box", null);
    t = b.t;
    const k = addPiece(t, "shape", t.items.find((i) => i.id === b.id)!);
    t = k.t;
    const p = addPiece(t, "shape", null);
    t = p.t;
    t.items.find((i) => i.id === b.id)!.frame = { x: 0, y: 0, w: 24, h: 16 };
    t.items.find((i) => i.id === k.id)!.frame = { x: 4, y: 8, w: 12, h: 8 };
    t.items.find((i) => i.id === k.id)!.layer = 5;
    // The page piece overlaps the box but sticks out, so it stays on the page.
    t.items.find((i) => i.id === p.id)!.frame = { x: 12, y: 12, w: 14, h: 8 };
    t.items.find((i) => i.id === p.id)!.layer = 2;
    expect(parentsOf(t.items).get(k.id)).toBe(b.id);
    expect(parentsOf(t.items).get(p.id)).toBeUndefined();
    const out = printTemplate(t);
    expect(out.css).toContain(`.${P}-grid > .${P}-box, .${P}-grid > .${P}-list { z-index: auto; }`);
    expect(out.css).toMatch(new RegExp(`\\.${P}-${b.id} \\.${P}-${k.id} \\{[^}]*z-index: 6`));
    expect(out.css).toMatch(new RegExp(`\\.${P}-${p.id} \\{[^}]*z-index: 3`));
    // A plain box has no z-index, so its child pieces share the page's stacking context.
    expect(out.css).not.toMatch(new RegExp(`\\.${P}-${b.id} \\{[^}]*z-index`));
    // A box with its own layer gets z-index on the grid child, high enough to beat the base.
    const lifted = structuredClone(t);
    lifted.items.find((i) => i.id === b.id)!.layer = 4;
    const desk = /@media \(min-width: 641px\) \{([\s\S]*?)\n\}/.exec(printTemplate(lifted).css)![1]!;
    expect(desk).toContain(`.${P}-grid > .${P}-${b.id} { z-index: 4; }`);
    expect(desk).not.toMatch(new RegExp(`\\n  \\.${P}-${b.id} \\{[^}]*z-index`));
  });
});

// Audit fixes (2026-12-20): list tools are scoped to the nearest list box, Sort sorts both
// ways, and a box copies with its pieces and entries.
describe("two lists and their own tools", () => {
  const entriesFor = (t: TemplateSpec, listId: string, rows: [string, string][]) => {
    const idOf = (kind: string) => t.items.find((i) => i.kind === kind && parentsOf(t.items).get(i.id) === listId)!.id;
    const nameId = idOf("name");
    const groupId = idOf("group");
    return {
      ...t,
      items: t.items.map((i) => (i.id === listId ? { ...i, repeat: { cols: 1, entries: rows.map(([name, group]) => ({ [nameId]: name, [groupId]: group })) } } : i)),
    };
  };
  // Two lists, far apart, each with its own Search, Sort, Group buttons and Tabs nearest to it.
  const twoLists = () => {
    let t: TemplateSpec = emptyTemplate("page", "Two lists");
    const a = addPiece(t, "listbox", null);
    t = a.t;
    for (const k of ["name", "group"]) t = addPiece(t, k, t.items.find((i) => i.id === a.id)!).t;
    t = setFrame(t, a.id, { x: 0, y: 0, w: 24, h: 20 });
    const b = addPiece(t, "listbox", null);
    t = b.t;
    for (const k of ["name", "group"]) t = addPiece(t, k, t.items.find((i) => i.id === b.id)!).t;
    t = setFrame(t, b.id, { x: 0, y: 40, w: 24, h: 20 });
    const tool = (kind: string, x: number, y: number, w: number, h: number) => {
      const r = addPiece(t, kind, null);
      t = setFrame(r.t, r.id, { x, y, w, h });
      return r.id;
    };
    const ta = { search: tool("search", 0, 22, 6, 2), sort: tool("sort", 6, 22, 6, 2), groups: tool("groupbuttons", 12, 22, 6, 2), tabs: tool("tabs", 18, 22, 6, 2) };
    const tb = { search: tool("search", 0, 62, 6, 2), sort: tool("sort", 6, 62, 6, 2), groups: tool("groupbuttons", 12, 62, 6, 2), tabs: tool("tabs", 18, 62, 6, 2) };
    t = entriesFor(t, a.id, [["Cora Lin", "Witches"], ["Ada Vale", "Hunters"], ["Bram Holt", "Witches"]]);
    t = entriesFor(t, b.id, [["Zed", "Guests"], ["Amy", "Staff"], ["Mia", "Guests"]]);
    return { t, a: a.id, b: b.id, ta, tb };
  };

  it("binds each tool to its nearest list, and each tab bar to its own list", () => {
    const { t, a, b, ta, tb } = twoLists();
    expect(checkTemplate(t, FONTS)).toBeNull();
    for (const [tool, list] of [[ta.search, a], [ta.sort, a], [ta.groups, a], [ta.tabs, a], [tb.search, b], [tb.sort, b], [tb.groups, b], [tb.tabs, b]] as const) expect(listForTool(t.items, tool)).toBe(list);
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    const P = prefixOf(t.name);
    const dom = new JSDOM(out.code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    const lists = [...doc.querySelectorAll(`.${P}-list`)] as HTMLElement[];
    expect(lists).toHaveLength(2);
    const bar = (list: string) => [...doc.querySelectorAll(`[data-mw-for="${list}"].${P}-tabs [role="tab"]`)].map((x) => x.textContent);
    expect(bar(a)).toEqual(["Cora Lin", "Ada Vale", "Bram Holt"]);
    expect(bar(b)).toEqual(["Zed", "Amy", "Mia"]);
    // Only the tabbed entries of each list are panels. Clicking a tab on list B leaves list A alone.
    expect(lists[0]!.classList.contains(`${P}-tabbed`)).toBe(true);
    expect(lists[1]!.classList.contains(`${P}-tabbed`)).toBe(true);
    const visible = (list: HTMLElement) => [...list.children].filter((e) => !(e as HTMLElement).hidden).map((e) => e.textContent);
    expect(visible(lists[0]!)).toHaveLength(1);
    expect(visible(lists[1]!)).toHaveLength(1);
    ([...doc.querySelectorAll(`[data-mw-for="${b}"].${P}-tabs [role="tab"]`)][1] as HTMLButtonElement).click();
    expect(visible(lists[1]!).join("")).toContain("Amy");
    expect(visible(lists[0]!).join("")).toContain("Cora Lin");
    dom.window.close();
  });

  it("searches, groups and sorts only its own list, with A to Z and Z to A order", () => {
    const { t: start, a, b, ta, tb } = twoLists();
    // Use the lists without tabs, so Search and Group buttons can show other entries.
    let t: TemplateSpec = { ...start, items: start.items.filter((i) => i.id !== ta.tabs && i.id !== tb.tabs) };
    t = { ...t, items: t.items.map((i) => (i.id === ta.sort ? { ...i, sortDir: "desc" as const } : i)) };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    const P = prefixOf(t.name);
    expect(out.html).toContain(`data-mw-dir="desc"`);
    // Sort menu options come from the list each menu is bound to.
    const dom = new JSDOM(out.code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    const lists = [...doc.querySelectorAll(`.${P}-list`)] as HTMLElement[];
    const names = (list: HTMLElement) => [...list.children].map((e) => e.firstElementChild!.textContent);
    const sortA = doc.querySelector(`[data-mw-for="${a}"] select`) as HTMLSelectElement;
    const sortB = doc.querySelector(`[data-mw-for="${b}"] select`) as HTMLSelectElement;
    const aid = (kind: string, list: string) => t.items.find((i) => i.kind === kind && parentsOf(t.items).get(i.id) === list)!.id;
    expect([...sortA.options].map((o) => o.value)).toEqual(["", aid("name", a), aid("group", a)]);
    sortA.value = aid("name", a);
    sortA.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect(names(lists[0]!)).toEqual(["Cora Lin", "Bram Holt", "Ada Vale"]); // Z to A
    expect(names(lists[1]!)).toEqual(["Zed", "Amy", "Mia"]); // list B is untouched
    sortA.value = "";
    sortA.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect(names(lists[0]!)).toEqual(["Cora Lin", "Ada Vale", "Bram Holt"]);
    sortB.value = aid("name", b);
    sortB.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect(names(lists[1]!)).toEqual(["Amy", "Mia", "Zed"]); // A to Z
    const searchA = doc.querySelector(`[data-mw-for="${a}"] input`) as HTMLInputElement;
    searchA.value = "ada";
    searchA.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
    expect([...lists[0]!.children].filter((e) => !(e as HTMLElement).hidden)).toHaveLength(1);
    expect([...lists[1]!.children].filter((e) => !(e as HTMLElement).hidden)).toHaveLength(3);
    searchA.value = "";
    searchA.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
    const groupsA = [...doc.querySelectorAll(`[data-mw-for="${a}"] button`)].map((x) => x.textContent);
    const groupsB = [...doc.querySelectorAll(`[data-mw-for="${b}"] button`)].map((x) => x.textContent);
    expect(groupsA).toEqual(["All", "Witches", "Hunters"]);
    expect(groupsB).toEqual(["All", "Guests", "Staff"]);
    dom.window.close();
  });

  it("sorts numbers as numbers and checks the sort direction setting", () => {
    let t: TemplateSpec = emptyTemplate("page", "Numbers");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    for (const k of ["name", "sort"]) t = addPiece(t, k, t.items.find((i) => i.id === list.id)!).t;
    const nameId = t.items.find((i) => i.kind === "name")!.id;
    const sortId = t.items.find((i) => i.kind === "sort")!.id;
    t = { ...t, items: t.items.map((i) => (i.id === list.id ? { ...i, repeat: { cols: 1, entries: [{ [nameId]: "Member 10" }, { [nameId]: "Member 2" }, { [nameId]: "Member 1" }] } } : i)) };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const first = (tt: TemplateSpec) => {
      const P = prefixOf(tt.name);
      const dom = new JSDOM(printTemplate(tt, { sample: true }).code, { runScripts: "dangerously" });
      const doc = dom.window.document;
      const sel = doc.querySelector(`select.${P}-sort`) as HTMLSelectElement;
      sel.value = tt.items.find((i) => i.kind === "name")!.id;
      sel.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
      const got = [...doc.querySelectorAll(`.${P}-entry`)].map((e) => e.querySelector(`.${P}-name`)!.textContent);
      dom.window.close();
      return got;
    };
    expect(first(t)).toEqual(["Member 1", "Member 2", "Member 10"]);
    t = { ...t, items: t.items.map((i) => (i.id === sortId ? { ...i, sortDir: "desc" } : i)) };
    expect(first(t)).toEqual(["Member 10", "Member 2", "Member 1"]);
    const bad = structuredClone(t);
    bad.items.find((i) => i.id === nameId)!.sortDir = "desc";
    expect(checkTemplate(bad, FONTS)).toMatch(/sort/i);
    const bad2 = structuredClone(t);
    bad2.items.find((i) => i.id === sortId)!.sortDir = "up" as "asc";
    expect(checkTemplate(bad2, FONTS)).toMatch(/sort/i);
  });

  it("copies a box with its pieces and carries its list entries to the copies", () => {
    let t: TemplateSpec = emptyTemplate("page", "Copies");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    for (const k of ["avatar", "name", "profilebtn"]) t = addPiece(t, k, t.items.find((i) => i.id === list.id)!).t;
    const box = t.items.find((i) => i.id === list.id)!;
    const avId = t.items.find((i) => i.kind === "avatar")!.id;
    const nameId = t.items.find((i) => i.kind === "name")!.id;
    box.repeat!.entries = [{ [nameId]: "Ada Vale", [`${avId}.src`]: "https://example.com/a.png", mid: "7" }];
    // A Sort menu sits just under the list box. The copy goes under it, and the menu stays
    // bound to the original list.
    const sort = addPiece(t, "sort", null);
    t = sort.t;
    const sortItem = t.items.find((i) => i.id === sort.id)!;
    expect(sortItem.frame.y).toBe(box.frame.y + box.frame.h);
    const out = copyItem(t, list.id)!;
    expect(out.id).not.toBe(list.id);
    const copy = out.t.items.find((i) => i.id === out.id)!;
    expect(copy.frame.y).toBe(sortItem.frame.y + sortItem.frame.h);
    expect(listForTool(out.t.items, sort.id)).toBe(list.id);
    expect(listForTool(out.t.items, sort.id)).not.toBe(out.id);
    const copyKids = out.t.items.filter((i) => parentsOf(out.t.items).get(i.id) === out.id);
    expect(copyKids.map((i) => i.kind).sort()).toEqual(["avatar", "name", "profilebtn"]);
    const newIds = copyKids.map((i) => i.id);
    expect(newIds).not.toContain(avId);
    expect(newIds).not.toContain(nameId);
    const nameCopy = copyKids.find((i) => i.kind === "name")!.id;
    const srcKey = Object.keys(copy.repeat!.entries[0]!).find((k) => k.endsWith(".src"))!;
    expect(copy.repeat!.entries[0]![nameCopy]).toBe("Ada Vale");
    expect(newIds).toContain(srcKey.replace(".src", ""));
    expect(copy.repeat!.entries[0]![srcKey]).toBe("https://example.com/a.png");
    expect(copy.repeat!.entries[0]!.mid).toBe("7");
    expect(out.t.items.find((i) => i.id === list.id)!.repeat!.entries[0]![nameId]).toBe("Ada Vale");
    expect(checkTemplate(out.t, FONTS)).toBeNull();
    expect(printTemplate(out.t).html.match(/Ada Vale/g)).toHaveLength(2);
  });
});

describe("editable widget words and piece styling", () => {
  it("prints the buyer's own words in Search, Sort, Group buttons and Tabs, with defaults when empty", () => {
    let t: TemplateSpec = emptyTemplate("page", "Words");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    for (const k of ["heading", "group"]) t = addPiece(t, k, t.items.find((i) => i.id === list.id)!).t;
    for (const k of ["search", "sort", "groupbuttons", "tabs"]) t = addPiece(t, k, null).t;
    const idOf = (kind: string) => t.items.find((i) => i.kind === kind)!.id;
    const headId = idOf("heading"), groupId = idOf("group");
    t = {
      ...t,
      items: t.items.map((i) => {
        if (i.id === headId) return { ...i, text: "" };
        if (i.id === groupId) return { ...i, text: "Cats" };
        if (i.kind === "search") return { ...i, text: 'Find "a" muse' };
        if (i.kind === "sort") return { ...i, text: "Original order" };
        if (i.kind === "groupbuttons") return { ...i, text: "Everyone" };
        if (i.kind === "tabs") return { ...i, text: "Part" };
        if (i.id === list.id) return { ...i, repeat: { cols: 1, entries: [{ [headId]: "Intro", [groupId]: "Cats" }, { [headId]: "", [groupId]: "" }] } };
        return i;
      }),
    };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    const P = prefixOf(t.name);
    expect(out.html).toContain('placeholder="Find &quot;a&quot; muse"');
    expect(out.html).toContain('aria-label="Find &quot;a&quot; muse"');
    expect(out.html).toContain('<option value="">Original order</option>');
    expect(out.html).toContain('data-mw-all="Everyone"');
    expect(out.html).toContain('data-mw-tab="Part"');
    const dom = new JSDOM(out.code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    expect((doc.querySelector(`input.${P}-search`) as HTMLInputElement).placeholder).toBe('Find "a" muse');
    expect((doc.querySelector(`select.${P}-sort`) as HTMLSelectElement).options[0]!.textContent).toBe("Original order");
    expect([...doc.querySelectorAll(`.${P}-groups button`)].map((b) => b.textContent)).toEqual(["Everyone", "Cats"]);
    expect([...doc.querySelectorAll(`.${P}-tabs [role="tab"]`)].map((b) => b.textContent)).toEqual(["Intro", "Part 2"]);
    dom.window.close();
    // Empty words keep the English defaults.
    const def = printTemplate({ ...t, items: t.items.map((i) => (["search", "sort", "groupbuttons", "tabs"].includes(i.kind) ? { ...i, text: undefined } : i)) });
    expect(def.html).toContain('placeholder="Search"');
    expect(def.html).toContain('<option value="">List order</option>');
    expect(def.html).toContain('data-mw-all="All"');
    expect(def.html).toContain('data-mw-tab="Tab"');
  });

  it("prints per-piece fill, gradient, corners, padding, line height and letter spacing, and box and button gradients", () => {
    let t: TemplateSpec = emptyTemplate("page", "Style");
    const h1 = addPiece(t, "heading", null);
    t = h1.t;
    const box = addPiece(t, "box", null);
    t = box.t;
    const btn = addPiece(t, "profilebtn", null);
    t = btn.t;
    t.items.find((i) => i.id === h1.id)!.st = { bg: "accent", gradTo: "line", gradAngle: 90, radius: 8, pad: 12, lineH: 180, track: 2 };
    t.items.find((i) => i.id === box.id)!.box = { fill: "panel", gradTo: "line", gradAngle: 45 };
    t.items.find((i) => i.id === btn.id)!.box = { fill: "accent", gradTo: "line", gradAngle: 180, radius: 4 };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const P = prefixOf(t.name);
    const { css } = printTemplate(t);
    expect(css).toMatch(new RegExp(`\\.${P}-${h1.id} \\{[^}]*background: linear-gradient\\(90deg, var\\(--${P}-accent\\), var\\(--${P}-line\\)\\)[^}]*border-radius: 8px[^}]*padding: 12px[^}]*line-height: 1\\.8[^}]*letter-spacing: 2px`));
    expect(css).toMatch(new RegExp(`\\.${P}-${box.id} \\{[^}]*background-image: linear-gradient\\(45deg, var\\(--${P}-panel\\), var\\(--${P}-line\\)\\)`));
    expect(css).toMatch(new RegExp(`\\.${P}-${btn.id} \\.${P}-btn \\{[^}]*background: linear-gradient\\(180deg, var\\(--${P}-accent\\), var\\(--${P}-line\\)\\)`));
    const solid = structuredClone(t);
    solid.items.find((i) => i.id === h1.id)!.st = { bg: "panel" };
    expect(printTemplate(solid).css).toMatch(new RegExp(`\\.${P}-${h1.id} \\{[^}]*background-color: var\\(--${P}-panel\\)`));
    const caps = structuredClone(t);
    caps.items.find((i) => i.id === h1.id)!.st = { upper: true, track: 3 };
    expect(printTemplate(caps).css).not.toContain("letter-spacing: .08em");
    expect(printTemplate(caps).css).toContain("letter-spacing: 3px");
    const noFill = structuredClone(t);
    noFill.items.find((i) => i.id === h1.id)!.st = { gradTo: "line" };
    expect(checkTemplate(noFill, FONTS)).toMatch(/fill before a gradient/);
    const bigPad = structuredClone(t);
    bigPad.items.find((i) => i.id === h1.id)!.st = { pad: 99 };
    expect(checkTemplate(bigPad, FONTS)).toMatch(/Bad words style/);
    const badLine = structuredClone(t);
    badLine.items.find((i) => i.id === h1.id)!.st = { lineH: 50 };
    expect(checkTemplate(badLine, FONTS)).toMatch(/Bad words style/);
    const badAngle = structuredClone(t);
    badAngle.items.find((i) => i.id === box.id)!.box = { gradAngle: 400 };
    expect(checkTemplate(badAngle, FONTS)).toMatch(/Bad box style/);
  });

  it("prints the buyer's own sort option words, with piece names when empty", () => {
    let t: TemplateSpec = emptyTemplate("page", "Sort words");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    for (const k of ["name", "faceclaim"]) t = addPiece(t, k, t.items.find((i) => i.id === list.id)!).t;
    const sort = addPiece(t, "sort", null);
    t = sort.t;
    const sortId = sort.id;
    const nameId = t.items.find((i) => i.kind === "name")!.id;
    const faceId = t.items.find((i) => i.kind === "faceclaim")!.id;
    t = {
      ...t,
      items: t.items.map((i) => {
        if (i.id === sortId) return { ...i, text: "Original", sortNames: { [nameId]: "Writer", [faceId]: "Face <claim>" } };
        if (i.id === list.id) return { ...i, repeat: { cols: 1, entries: [{ [nameId]: "Ada", [faceId]: "Zed" }, { [nameId]: "Bea", [faceId]: "Amy" }] } };
        return i;
      }),
    };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    expect(out.html).toContain(`<option value="${nameId}">Writer</option>`);
    expect(out.html).toContain(`<option value="${faceId}">Face &lt;claim&gt;</option>`);
    const P = prefixOf(t.name);
    const dom = new JSDOM(printTemplate(t, { sample: true }).code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    const sel = doc.querySelector(`select.${P}-sort`) as HTMLSelectElement;
    expect([...sel.options].map((o) => o.textContent)).toEqual(["Original", "Writer", "Face <claim>"]);
    sel.value = faceId;
    sel.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect([...doc.querySelectorAll(`.${P}-entry`)].map((e) => e.querySelector(`.${P}-name`)!.textContent)).toEqual(["Bea", "Ada"]);
    dom.window.close();
    // Blank option words keep the piece name.
    const blank = structuredClone(t);
    blank.items.find((i) => i.id === sortId)!.sortNames = { [nameId]: "  ", [faceId]: "" };
    const def = printTemplate(blank);
    expect(def.html).toContain(`<option value="${nameId}">Name</option>`);
    expect(def.html).toContain(`<option value="${faceId}">Face claim</option>`);
    // Old saves keyed by piece kind still open and still name their options.
    const old = structuredClone(t);
    old.items.find((i) => i.id === sortId)!.sortNames = { faceclaim: "Old face words" };
    expect(checkTemplate(old, FONTS)).toBeNull();
    expect(printTemplate(old).html).toContain('<option value="' + faceId + '">Old face words</option>');
    // Bad option words are refused.
    const onPiece = structuredClone(t);
    onPiece.items.find((i) => i.id === nameId)!.sortNames = { name: "Writer" };
    expect(checkTemplate(onPiece, FONTS)).toMatch(/Bad sort option words/);
    const badKey = structuredClone(t);
    badKey.items.find((i) => i.id === sortId)!.sortNames = { avatar: "Picture" };
    expect(checkTemplate(badKey, FONTS)).toMatch(/Bad sort option words/);
    const longName = structuredClone(t);
    longName.items.find((i) => i.id === sortId)!.sortNames = { name: "x".repeat(81) };
    expect(checkTemplate(longName, FONTS)).toMatch(/Bad sort option words/);
    const listVal = structuredClone(t);
    (listVal.items.find((i) => i.id === sortId)! as { sortNames?: unknown }).sortNames = ["Writer"];
    expect(checkTemplate(listVal, FONTS)).toMatch(/Bad sort option words/);
  });

  it("prints inline bold and italic in buyer words, and keeps the rest escaped", () => {
    let t: TemplateSpec = emptyTemplate("page", "Inline");
    const text = addPiece(t, "text", null);
    t = text.t;
    const heading = addPiece(t, "heading", null);
    t = heading.t;
    const search = addPiece(t, "search", null);
    t = search.t;
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const name = addPiece(t, "name", t.items.find((i) => i.id === list.id)!);
    t = name.t;
    const nameId = name.id;
    t = {
      ...t,
      items: t.items.map((i) => {
        if (i.id === text.id) return { ...i, text: "A **bold** word and *soft* word and ***both***.\n\nSecond <b>line</b> with *open star\n\nNext line **strong**" };
        if (i.id === heading.id) return { ...i, text: "**Title** here" };
        if (i.id === search.id) return { ...i, text: "**Find** me" };
        if (i.id === list.id) return { ...i, repeat: { cols: 1, entries: [{ [nameId]: "**Ada** Vale" }] } };
        return i;
      }),
    };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    expect(out.html).toContain("<p>A <strong>bold</strong> word and <em>soft</em> word and <strong><em>both</em></strong>.</p>");
    expect(out.html).toContain("Second &lt;b&gt;line&lt;/b&gt; with *open star");
    expect(out.html).toContain("Next line <strong>strong</strong>");
    expect(out.html).toContain("<h2><strong>Title</strong> here</h2>");
    expect(out.html).toContain('placeholder="**Find** me"');
    // The card uses Jcink's name macro, and the look preview keeps the sample bold words.
    expect(out.memberList!.rows).toContain("<!-- |name| -->");
    expect(printTemplate(t, { sample: true }).html).toContain("<strong>Ada</strong> Vale");
    expect(out.html).not.toContain("<b>line");
    const dom = new JSDOM(out.code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    const P = prefixOf(t.name);
    expect(doc.querySelector(`.${P}-text strong`)!.textContent).toBe("bold");
    expect(doc.querySelector(`.${P}-text em`)!.textContent).toBe("soft");
    dom.window.close();
  });
});

describe("template maker follow-ups", () => {
  it("gives each words piece its own sort option, even two pieces of the same kind", () => {
    let t: TemplateSpec = emptyTemplate("page", "Two texts");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const box = () => t.items.find((i) => i.id === list.id)!;
    for (const k of ["text", "text"]) t = addPiece(t, k, box()).t;
    const sort = addPiece(t, "sort", null);
    t = sort.t;
    const textIds = t.items.filter((i) => i.kind === "text").map((i) => i.id);
    expect(textIds).toHaveLength(2);
    expect(sortColumns(t, sort.id).map((c) => c.label)).toEqual(["Text 1", "Text 2"]);
    t = {
      ...t,
      items: t.items.map((i) => {
        if (i.id === sort.id) return { ...i, sortNames: { [textIds[1]!]: "Second text" } };
        if (i.id === list.id) return { ...i, repeat: { cols: 1, entries: [{ [textIds[0]!]: "Zulu", [textIds[1]!]: "Alpha" }, { [textIds[0]!]: "Alpha", [textIds[1]!]: "Zulu" }] } };
        return i;
      }),
    };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    expect(out.html).toContain(`<option value="${textIds[0]}">Text 1</option>`);
    expect(out.html).toContain(`<option value="${textIds[1]}">Second text</option>`);
    const P = prefixOf(t.name);
    const dom = new JSDOM(printTemplate(t, { sample: true }).code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    const sel = doc.querySelector(`select.${P}-sort`) as HTMLSelectElement;
    sel.value = textIds[1]!;
    sel.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect([...doc.querySelectorAll(`.${P}-entry`)].map((e) => e.querySelector(`.${P}-${textIds[0]}`)!.textContent)).toEqual(["Zulu", "Alpha"]);
    dom.window.close();
    // A saved template with option words keyed by piece kind still opens.
    const old = structuredClone(t);
    old.items.find((i) => i.id === sort.id)!.sortNames = { text: "Old text option" };
    expect(checkTemplate(old, FONTS)).toBeNull();
    expect(printTemplate(old).html).toContain("Old text option");
    const bad = structuredClone(t);
    bad.items.find((i) => i.id === sort.id)!.sortNames = { nope: "Bad" };
    expect(checkTemplate(bad, FONTS)).toMatch(/Bad sort option words/);
  });

  it("imports CSV and tab lists with quotes, commas and a header row", () => {
    const cols = [{ key: "i2", label: "Name" }, { key: "i3", label: "Face claim" }];
    const rows = pasteEntries('Face claim,Name\n"Taylor, Anya",Ada\n"Pedro ""P"" Pascal",Bram\n', cols);
    expect(rows).toEqual([
      { i2: "Ada", i3: "Taylor, Anya" },
      { i2: "Bram", i3: 'Pedro "P" Pascal' },
    ]);
    expect(pasteEntries("Name\tFace claim\nAda\tAnya\n", cols)).toEqual([{ i2: "Ada", i3: "Anya" }]);
    // A file with only some of the column names leaves the other columns empty.
    const partial = [{ key: "i7.src", label: "Small picture address" }, { key: "i8", label: "Name" }, { key: "i9", label: "Occupation" }, { key: "mid", label: "Member number" }];
    expect(pasteEntries("Name,Occupation\nAda Vale,Writer\n", partial)).toEqual([{ i8: "Ada Vale", i9: "Writer" }]);
  });

  it("copies a look between pieces, keeps box pictures and shapes out of it, and prints borders, shadows and hover looks", () => {
    let t: TemplateSpec = emptyTemplate("page", "Looks");
    const head = addPiece(t, "heading", null);
    t = head.t;
    const words = addPiece(t, "text", null);
    t = words.t;
    const box = addPiece(t, "box", null);
    t = box.t;
    const btn = addPiece(t, "profilebtn", null);
    t = btn.t;
    const at = (id: string) => t.items.find((i) => i.id === id)!;
    at(head.id).st = { bg: "accent", color: "panel", radius: 12, border: "line", borderW: 2, shadow: true, pad: 8 };
    const copied = itemLook(at(head.id));
    t.items = t.items.map((i) => (i.id === words.id ? applyLook(i, copied) : i));
    expect(at(words.id).st).toMatchObject({ bg: "accent", color: "panel", radius: 12, border: "line", borderW: 2, shadow: true, pad: 8 });
    const shape = { points: [{ x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 500, y: 1000 }] };
    at(box.id).box = { fill: "panel", gradTo: "accent", gradAngle: 30, radius: 18, line: "line", lineW: 3, shadow: true, picture: "https://example.com/a.png", shape };
    const boxLook = itemLook(at(box.id));
    expect(boxLook.box?.picture).toBeUndefined();
    expect(boxLook.box?.shape).toBeUndefined();
    t.items = t.items.map((i) => (i.id === head.id ? applyLook(i, boxLook) : i));
    expect(at(head.id).st).toMatchObject({ bg: "panel", gradTo: "accent", gradAngle: 30, radius: 18, border: "line", borderW: 3, shadow: true });
    at(btn.id).st = { color: "panel", hoverBg: "accent", hoverColor: "line" };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const P = prefixOf(t.name);
    const { css } = printTemplate(t);
    expect(css).toMatch(new RegExp(`\\.${P}-${words.id} \\{[^}]*border: 2px solid var\\(--${P}-line\\)[^}]*box-shadow: 0 4px 12px`));
    expect(css).toMatch(new RegExp(`\\.${P}-${btn.id} \\.${P}-btn:hover, \\.${P}-${btn.id} \\.${P}-btn:focus-visible \\{[^}]*background: var\\(--${P}-accent\\)[^}]*color: var\\(--${P}-line\\)`));
    const bad = structuredClone(t);
    bad.items.find((i) => i.id === words.id)!.st = { border: "purple" as "line" };
    expect(checkTemplate(bad, FONTS)).toMatch(/Bad words style/);
  });

  it("sets any border color and line type on pieces, boxes and buttons", () => {
    let t: TemplateSpec = emptyTemplate("page", "Borders");
    t = addPiece(t, "heading", null).t;
    const box = addPiece(t, "box", null);
    t = box.t;
    const btn = addPiece(t, "button", t.items.find((i) => i.id === box.id)!);
    t = btn.t;
    const at = (id: string) => t.items.find((i) => i.id === id)!;
    at("i1").st = { border: "#12AB34", borderW: 3, borderStyle: "double" };
    at(box.id).box = { line: "#ff6600", lineW: 2, lineStyle: "dashed" };
    at(btn.id).box = { line: "accent", lineW: 1, lineStyle: "dotted" };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const P = prefixOf(t.name);
    const { css, code } = printTemplate(t);
    expect(css).toMatch(new RegExp(`\\.${P}-i1 \\{[^}]*border: 3px double #12ab34`));
    expect(css).toMatch(new RegExp(`\\.${P}-${box.id} \\{[^}]*border: 2px dashed #ff6600`));
    expect(css).toMatch(new RegExp(`\\.${P}-${btn.id} \\.${P}-btn \\{[^}]*border: 1px dotted var\\(--${P}-accent\\)`));
    expect(jcinkProblems(code)).toEqual([]);
    // A border style copies with the rest of the look, both ways between pieces and boxes.
    const look = itemLook(at("i1"));
    t.items = t.items.map((i) => (i.id === box.id ? applyLook(i, look) : i));
    expect(at(box.id).box).toMatchObject({ line: "#12AB34", lineW: 3, lineStyle: "double" });
    const back = itemLook(at(box.id));
    t.items = t.items.map((i) => (i.id === "i1" ? applyLook(i, back) : i));
    expect(at("i1").st).toMatchObject({ border: "#12AB34", borderStyle: "double" });
    // Bad colors and line types are refused.
    const bad = structuredClone(t);
    bad.items.find((i) => i.id === "i1")!.st = { border: "red" as "#000000" };
    expect(checkTemplate(bad, FONTS)).toMatch(/Bad words style/);
    const badStyle = structuredClone(t);
    badStyle.items.find((i) => i.id === "i1")!.st = { border: "line", borderStyle: "wavy" as "dashed" };
    expect(checkTemplate(badStyle, FONTS)).toMatch(/Bad words style/);
    const badBox = structuredClone(t);
    badBox.items.find((i) => i.id === box.id)!.box = { line: "#12345" as "#000000" };
    expect(checkTemplate(badBox, FONTS)).toMatch(/Bad box style/);
  });

  it("sets each side its own border color, width and line type on the main background and every element", () => {
    let t: TemplateSpec = emptyTemplate("page", "Sides");
    t = addPiece(t, "heading", null).t;
    const box = addPiece(t, "box", null);
    t = box.t;
    const boxIt = t.items.find((i) => i.id === box.id)!;
    const frame = addPiece(t, "frame", boxIt);
    t = frame.t;
    const btn = addPiece(t, "button", null);
    t = btn.t;
    const at = (id: string) => t.items.find((i) => i.id === id)!;
    const sides = {
      top: { line: "#aa0000" as const, lineW: 50, lineStyle: "solid" as const },
      right: { line: "none" as const },
      bottom: { line: "#0000aa" as const, lineW: 17, lineStyle: "groove" as const },
      left: { line: "#00aa00" as const, lineW: 2, lineStyle: "double" as const },
    };
    t = { ...t, look: { ...t.look, main: { w: 720, h: 900, pad: 32, radius: 12, line: "line", lineW: 1, sides } } };
    at("i1").st = { sides };
    at(box.id).box = { fill: "panel", sides };
    // A side that sets only a width or None follows the shared border for the rest.
    at(frame.id).st = { border: "line", borderW: 1, sides: { top: { lineW: 8 }, right: { line: "none" } } };
    at(btn.id).box = { sides };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const P = prefixOf(t.name);
    const { css, code } = printTemplate(t);
    expect(jcinkProblems(code)).toEqual([]);
    // Main background: size, padding, corners and each side.
    expect(css).toMatch(new RegExp(`\\.${P} \\{[^}]*width: 720px; max-width: 100%[^}]*padding: 32px[^}]*min-height: 900px[^}]*border-radius: 12px[^}]*border: 1px solid var\\(--${P}-line\\)[^}]*border-top: 50px solid #aa0000[^}]*border-right: 0[^}]*border-bottom: 17px groove #0000aa[^}]*border-left: 2px double #00aa00`));
    // A words piece, a box and a button each get their sides too.
    expect(css).toMatch(new RegExp(`\\.${P}-i1 \\{[^}]*border-top: 50px solid #aa0000[^}]*border-right: 0[^}]*border-bottom: 17px groove #0000aa[^}]*border-left: 2px double #00aa00`));
    expect(css).toMatch(new RegExp(`\\.${P}-${box.id} \\{[^}]*border-top: 50px solid #aa0000[^}]*border-right: 0`));
    expect(css).toMatch(new RegExp(`\\.${P}-${btn.id} \\.${P}-btn \\{[^}]*border-top: 50px solid #aa0000[^}]*border-right: 0`));
    expect(css).toMatch(new RegExp(`\\.${P}-${frame.id} \\{[^}]*border: 1px solid var\\(--${P}-line\\)[^}]*border-top: 8px solid var\\(--${P}-line\\)[^}]*border-right: 0`));
    // Default output keeps the old root rule and prints no main background extras.
    const plain = printTemplate(emptyTemplate("page", "Plain")).css;
    expect(plain.split("\n").find((l) => l.startsWith(".mwt-plain { max-width"))).toBe(".mwt-plain { max-width: 1000px; margin: 24px auto; padding: 16px; background: var(--mwt-plain-bg); color: var(--mwt-plain-text); font: 15px/1.6 'Lora', serif; text-align: left; box-sizing: border-box; overflow-wrap: anywhere; }");
    // Copy look carries the sides between boxes and pieces.
    const copied = itemLook(at(box.id));
    t.items = t.items.map((i) => (i.id === frame.id ? applyLook(i, copied) : i));
    expect(at(frame.id).st?.sides).toEqual(sides);
    // Bad sides and main background settings are refused.
    const badSide = structuredClone(t);
    (badSide.items.find((i) => i.id === "i1")!.st as Record<string, unknown>).sides = { middle: { line: "line" } };
    expect(checkTemplate(badSide, FONTS)).toMatch(/Unknown border side/);
    const wide = structuredClone(t);
    wide.items.find((i) => i.id === "i1")!.st!.sides = { top: { line: "line", lineW: 51 } };
    expect(checkTemplate(wide, FONTS)).toMatch(/Bad top border/);
    const badMain = structuredClone(t);
    badMain.look.main = { w: 40 };
    expect(checkTemplate(badMain, FONTS)).toMatch(/Bad main background/);
    const mainSide = structuredClone(t);
    mainSide.look.main = { sides: { left: { lineStyle: "wavy" as "dashed" } } };
    expect(checkTemplate(mainSide, FONTS)).toMatch(/Bad left border/);
  });

  it("sets the main background to a color, see-through, a gradient or a picture", () => {
    let t: TemplateSpec = emptyTemplate("page", "Main");
    const P = prefixOf(t.name);
    const setMain = (m: NonNullable<TemplateSpec["look"]["main"]>) => {
      t = { ...t, look: { ...t.look, main: m } };
    };
    setMain({ fill: "panel" });
    expect(checkTemplate(t, FONTS)).toBeNull();
    expect(printTemplate(t).css).toContain(`background-color: var(--${P}-panel)`);
    setMain({ fill: "none" });
    expect(checkTemplate(t, FONTS)).toBeNull();
    expect(printTemplate(t).css).toContain("background: none");
    setMain({ fill: "bg", gradTo: "accent", gradAngle: 90 });
    expect(checkTemplate(t, FONTS)).toBeNull();
    expect(printTemplate(t).css).toContain(`background-image: linear-gradient(90deg, var(--${P}-bg), var(--${P}-accent))`);
    setMain({ fill: "none", picture: "https://example.com/bg.png" });
    expect(checkTemplate(t, FONTS)).toBeNull();
    const picCss = printTemplate(t).css;
    expect(picCss).toContain("background: none");
    expect(picCss).toContain("background-image: url('https://example.com/bg.png')");
    expect(picCss).toContain("background-size: cover");
    // Words straight on a see-through main background get no contrast advice.
    let u = addPiece(t, "text", null).t;
    u = { ...u, look: { ...u.look, colors: { ...u.look.colors, text: u.look.colors.bg } } };
    expect(designAdvice(u).some((s) => s.includes("too close"))).toBe(false);
    u = { ...u, look: { ...u.look, main: { fill: "bg" } } };
    expect(designAdvice(u).some((s) => s.includes("too close"))).toBe(true);
    // Bad main background fills and pictures are refused.
    const badPic = structuredClone(t);
    badPic.look.main = { picture: "http://example.com/bg.png" };
    expect(checkTemplate(badPic, FONTS)).toMatch(/Bad main background/);
    const badFill = structuredClone(t);
    (badFill.look.main as Record<string, unknown>).fill = "purple";
    expect(checkTemplate(badFill, FONTS)).toMatch(/Bad main background/);
  });

  it("lines up, centers, matches and spaces selected pieces in the same box", () => {
    const make = () => {
      let t: TemplateSpec = emptyTemplate("page", "Align");
      for (const k of ["heading", "text", "label"]) t = addPiece(t, k, null).t;
      t = setFrame(t, "i1", { x: 2, y: 0, w: 6, h: 4 });
      t = setFrame(t, "i2", { x: 8, y: 10, w: 10, h: 6 });
      t = setFrame(t, "i3", { x: 14, y: 20, w: 4, h: 3 });
      return t;
    };
    const frames = (t: TemplateSpec) => t.items.map((i) => i.frame);
    expect(frames(alignItems(make(), ["i1", "i2", "i3"], "left")).map((f) => f.x)).toEqual([2, 2, 2]);
    expect(frames(alignItems(make(), ["i1", "i2", "i3"], "right")).map((f) => f.x + f.w)).toEqual([18, 18, 18]);
    expect(frames(alignItems(make(), ["i1", "i2", "i3"], "top")).map((f) => f.y)).toEqual([0, 0, 0]);
    expect(frames(alignItems(make(), ["i1", "i2", "i3"], "sameW")).map((f) => f.w)).toEqual([4, 4, 4]);
    expect(alignItems(make(), ["i1", "i2", "i3"], "spaceV").items[1]!.frame.y).toBe(9);
    // A box and its child do not line up together, since they sit in different boxes.
    const withBox = addPiece(make(), "box", null).t;
    withBox.items.find((i) => i.kind === "box")!.frame = { x: 0, y: 30, w: 12, h: 10 };
    const moved = alignItems(withBox, ["i1", "i4"], "left");
    expect(moved.items.find((i) => i.id === "i4")!.frame.x).toBe(0);
  });

  it("stores 48 fine columns, moves on half columns, and centers exactly on the page and in a box", () => {
    let t: TemplateSpec = emptyTemplate("post", "Centered");
    const text = addPiece(t, "posttext", null);
    t = text.t;
    const full = t.items[0]!.frame;
    expect(full).toEqual({ x: 0, y: 0, w: 48, h: 16 });
    // A piece 23 design columns wide (46 fine columns) can now sit exactly in the middle.
    t = setFrame(t, text.id, { ...full, w: 46 });
    expect(checkTemplate(t, FONTS)).toBeNull();
    const centered = placeItem(t, text.id, "center");
    expect(centered.items[0]!.frame.x).toBe(1);
    expect(printTemplate(centered).css).toContain("repeat(48, minmax(0, 1fr))");
    expect(printTemplate(centered).css).toMatch(new RegExp(`\\.mwt-centered-${text.id} \\{[^}]*grid-column: 2 / span 46`));
    expect(placeItem(t, text.id, "left").items[0]!.frame.x).toBe(0);
    expect(placeItem(t, text.id, "right").items[0]!.frame.x).toBe(2);
    // Inside a box, Center lands in the box, not on the page.
    const box = addPiece(t, "box", null);
    t = setFrame(box.t, box.id, { x: 16, y: 20, w: 20, h: 10 });
    const child = addPiece(t, "posttext", t.items.find((i) => i.id === box.id)!);
    t = setFrame(child.t, child.id, { x: 16, y: 20, w: 10, h: 4 });
    expect(placeItem(t, child.id, "center").items.find((i) => i.id === child.id)!.frame.x).toBe(21);
    // Widths stay even: edits round to an even width, and an odd width is refused.
    const odd = setFrame(t, text.id, { ...t.items.find((i) => i.id === text.id)!.frame, w: 45 });
    expect(odd.items.find((i) => i.id === text.id)!.frame.w).toBe(44);
    const bad = structuredClone(centered);
    bad.items[0]!.frame.w = 45;
    expect(checkTemplate(bad, FONTS)).toMatch(/off the grid/);
  });

  it("upgrades a version 1 save from 24 columns to 48 without moving its layout", async () => {
    const { upgradeTemplate } = await import("../maker/spec");
    const old = { v: 1, kind: "post", name: "Old", look: emptyTemplate("post").look, items: [{ id: "i1", kind: "posttext", frame: { x: 2, y: 4, w: 20, h: 16 } }] };
    const up = upgradeTemplate(old) as TemplateSpec;
    expect(up.v).toBe(2);
    expect(up.items[0]!.frame).toEqual({ x: 4, y: 4, w: 40, h: 16 });
    expect(checkTemplate(up, FONTS)).toBeNull();
    expect(checkTemplate(old, FONTS)).toMatch(/Not a template/);
  });

  it("gives contrast and long-word advice and makes long test entries without changing the draft", () => {
    let t: TemplateSpec = emptyTemplate("page", "Advice");
    t = addPiece(t, "heading", null).t;
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const name = addPiece(t, "name", t.items.find((i) => i.id === list.id)!);
    t = name.t;
    expect(designAdvice(t)).toEqual([]);
    const bad = structuredClone(t);
    bad.items.find((i) => i.kind === "heading")!.st = { bg: "accent", color: "accent" };
    expect(designAdvice(bad).some((s) => s.includes("Heading") && s.includes("too close"))).toBe(true);
    const long = structuredClone(t);
    const hd = long.items.find((i) => i.kind === "heading")!;
    hd.text = "Supercalifragilisticexpialidociousantidisestablishmentarianism";
    hd.frame = { x: 0, y: 0, w: 2, h: 6 };
    expect(designAdvice(long).some((s) => s.includes("break across lines"))).toBe(true);
    const test = withTestEntries(t);
    expect(t.items.find((i) => i.id === list.id)!.repeat!.entries).toHaveLength(1);
    const entries = test.items.find((i) => i.id === list.id)!.repeat!.entries;
    expect(entries).toHaveLength(3);
    expect(entries[0]![name.id]).toContain("Alexandria");
    expect(checkTemplate(test, FONTS)).toBeNull();
  });
});
describe("post template code", () => {
  it("keeps line breaks in post words as plain text and needs no paragraph or break tags", () => {
    let t: TemplateSpec = emptyTemplate("post", "Story");
    const post = addPiece(t, "posttext", null);
    t = post.t;
    const quote = addPiece(t, "quote", null);
    t = quote.t;
    const text = addPiece(t, "text", null);
    t = text.t;
    t = {
      ...t,
      items: t.items.map((i) => {
        if (i.kind === "posttext") return { ...i, text: "First line\nSecond <b>line</b>\n\nNew paragraph with **bold**" };
        if (i.kind === "quote") return { ...i, text: "A quote line\nA second quote line" };
        if (i.kind === "text") return { ...i, text: "One\n\nTwo" };
        return i;
      }),
    };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    const P = prefixOf(t.name);
    expect(out.css).toContain(`.${P}-text, .${P}-quote, .${P}-posttext { white-space: pre-line; }`);
    expect(out.html).toContain("First line\nSecond &lt;b&gt;line&lt;/b&gt;\n\nNew paragraph with <strong>bold</strong></div>");
    expect(out.html).toContain("<blockquote>A quote line\nA second quote line</blockquote>");
    expect(out.html).toContain("One\n\nTwo</div>");
    expect(out.html).not.toContain("<p>");
    expect(out.html).not.toContain("<br>");
    // The maker's preview uses the same plain lines.
    const preview = printTemplate(t, { sample: true });
    expect(preview.css).toContain("white-space: pre-line");
    expect(preview.html).toContain("First line\nSecond &lt;b&gt;line&lt;/b&gt;");
    // Page templates keep paragraphs and line breaks in their text pieces.
    const page = { ...t, kind: "page" as const };
    expect(printTemplate(page).css).not.toContain("white-space: pre-line");
    expect(printTemplate(page).html).toContain("<p>One</p><p>Two</p>");
  });

  it("prints post code over lines with notes that name each spot to change", () => {
    let t: TemplateSpec = emptyTemplate("post", "Notes");
    const heading = addPiece(t, "heading", null);
    t = heading.t;
    const box = addPiece(t, "box", null);
    t = box.t;
    const boxItem = t.items.find((i) => i.id === box.id)!;
    const quote = addPiece(t, "quote", boxItem);
    t = quote.t;
    const post = addPiece(t, "posttext", null);
    t = post.t;
    t = {
      ...t,
      items: t.items.map((i) => {
        if (i.kind === "heading") return { ...i, text: "Character Name" };
        if (i.kind === "quote") return { ...i, text: "Line one\nLine two" };
        return i;
      }),
    };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(out.code).toContain("<!-- EDIT HERE: look for the TEXT, IMAGE, BARS and BUTTON notes below. -->");
    expect(out.code).toContain("<!-- TEXT: heading. Type your words between the tags. -->");
    expect(out.code).toContain("<!-- TEXT: quote. Type or paste the words between the tags. Line breaks show as you type them. -->");
    expect(out.code).toContain("<!-- TEXT: post text. Type or paste your post between the tags. Line breaks and blank lines show as you type them. Keep the text touching the tags. -->");
    expect(out.code).toMatch(new RegExp(`\\n  <div class="mwt-notes-grid">\\n    <!-- TEXT: heading\\.`));
    // Pieces inside a box are indented, but the quote lines stay unindented for pre-line.
    expect(out.code).toMatch(new RegExp(`\\n    <div class="mwt-notes-${box.id} mwt-notes-box">\\n      <!-- TEXT: quote\\.`));
    expect(out.code).toContain("<blockquote>Line one\nLine two</blockquote>");
    expect(jcinkProblems(out.code)).toEqual([]);
    // The maker's own views keep flat code, with no notes.
    for (const opts of [{ edit: true }, { sample: true }]) {
      const view = printTemplate(t, opts);
      expect(view.html).not.toContain("<!-- TEXT:");
      expect(view.code).not.toContain("<!-- EDIT HERE:");
    }
  });

  it("strips HTML notes for Jcink posts and keeps Jcink's member list macros", () => {
    let t: TemplateSpec = emptyTemplate("post", "Bare");
    const heading = addPiece(t, "heading", null);
    t = heading.t;
    const post = addPiece(t, "posttext", null);
    t = post.t;
    const out = printTemplate(t);
    expect(out.code).toContain("<!-- EDIT HERE:");
    expect(out.code).toContain("<!-- TEXT:");
    const bare = stripHtmlComments(out.code);
    expect(bare).not.toContain("<!-- EDIT HERE:");
    expect(bare).not.toContain("<!-- TEXT:");
    expect(bare).toContain("/* EDIT COLORS HERE. */");
    expect(bare).toContain("<h2>Heading</h2>");
    expect(bare).toContain("<style>");
    expect(bare).not.toContain("\n    <div class=\"mwt-bare-grid\">\n\n");
    expect(jcinkProblems(bare)).toEqual([]);
    // Jcink's member list macros are HTML comments too. They stay in place.
    let list: TemplateSpec = emptyTemplate("page", "Roster");
    const lb = addPiece(list, "listbox", null);
    list = lb.t;
    const box = () => list.items.find((i) => i.id === lb.id)!;
    for (const k of ["name", "profilebtn", "messagebtn"]) list = addPiece(list, k, box()).t;
    const split = printTemplate(list);
    expect(stripHtmlComments(split.memberList!.rows)).toBe(split.memberList!.rows);
    expect(stripHtmlComments(split.memberList!.rows)).toContain("<!-- |name| -->");
    expect(stripHtmlComments(split.memberList!.rows)).toContain("<!-- |pm| -->");
    expect(stripHtmlComments("<!-- note -->\nkeep\n<!-- |field_3| -->\n  <!-- gone -->\nend")).toBe("keep\n<!-- |field_3| -->\nend");
  });
});

describe("paste safety and per-piece customization", () => {
  it("gives unnamed templates their own prefix from their pieces", () => {
    const a = addPiece(emptyTemplate("page", ""), "heading", null).t;
    const b = addPiece(emptyTemplate("page", ""), "text", null).t;
    expect(templatePrefix(a).startsWith("mwt-")).toBe(true);
    expect(templatePrefix(a)).not.toBe(templatePrefix(b));
    expect(templatePrefix(a)).not.toBe("mwt-template");
    expect(printTemplate(a).html).toContain(`class="${templatePrefix(a)}"`);
  });

  it("lets any piece pick any font, loads only the fonts it uses, and flags too many", () => {
    let t: TemplateSpec = emptyTemplate("page", "Fonts");
    t = addPiece(t, "heading", null).t;
    t.items[0]!.st = { ...(t.items[0]!.st ?? {}), font: "Bebas Neue" };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(out.css).toContain("family=Bebas+Neue");
    expect(out.css).toContain("font-family: 'Bebas Neue', serif");
    expect(usedFonts(t)).toEqual(["Playfair Display", "Lora", "Bebas Neue"]);
    const bad = structuredClone(t);
    bad.items[0]!.st = { font: "Comic Sans" };
    expect(checkTemplate(bad, FONTS)).toMatch(/Bad words style/);
    // More than four fonts draws advice, never a block.
    for (const k of ["text", "label", "chips"]) t = addPiece(t, k, null).t;
    const names = ["Cinzel", "Oswald", "Lora"];
    t.items.slice(1).forEach((i, n) => (i.st = { ...(i.st ?? {}), font: names[n] }));
    expect(checkTemplate(t, FONTS)).toBeNull();
    expect(designAdvice(t).some((s) => s.includes("fonts"))).toBe(true);
  });

  it("prints full words controls on Profile and Message buttons and keeps old buttons as they were", () => {
    let t: TemplateSpec = emptyTemplate("page", "Buttons");
    const b = addPiece(t, "profilebtn", null);
    t = b.t;
    const btn = t.items.find((i) => i.id === b.id)!;
    expect(btn.box).toEqual({ fill: "accent", radius: 200 });
    expect(designAdvice(t).some((s) => s.includes("Profile button") && s.includes("member number"))).toBe(true);
    btn.member = "7";
    btn.st = { color: "panel", bold: false, pad: 4, padX: 20, lineH: 140, track: 1, full: true, align: "left", font: "Cinzel" };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    const P = prefixOf("Buttons");
    expect(out.css).toMatch(
      new RegExp(`\\.${P}-${b.id} \\.${P}-btn \\{[^}]*font-family: 'Cinzel', serif[^}]*font-weight: normal[^}]*letter-spacing: 1px[^}]*line-height: 1\\.4[^}]*padding: 4px 20px[^}]*display: block; width: 100%; text-align: left`),
    );
    expect(out.css).toContain("Profile button: member number 7 builds /index.php?showuser=7");
    expect(out.html).toContain('href="/index.php?showuser=7"');
    expect(jcinkProblems(out.code)).toEqual([]);
    // An old save with no box or words style still prints nothing of its own, so the base pill shows.
    const old = structuredClone(t);
    delete old.items[0]!.box;
    delete old.items[0]!.st;
    expect(checkTemplate(old, FONTS)).toBeNull();
    expect(printTemplate(old).css).not.toContain(`.${P}-${b.id} .${P}-btn {`);
    const noMid = structuredClone(old);
    noMid.items[0]!.member = "";
    expect(printTemplate(noMid).css).toContain("Profile button: no member number yet");
    // A button inside a member list uses Jcink's PM macro in the card.
    let list: TemplateSpec = emptyTemplate("page", "List buttons");
    const lb = addPiece(list, "listbox", null);
    list = lb.t;
    list = addPiece(list, "messagebtn", list.items.find((i) => i.id === lb.id)!).t;
    expect(printTemplate(list).css).toContain("uses the listed member's pm macro");
    // A button in a member list row needs no member number: Jcink's row macro fills it.
    expect(designAdvice(list).some((s) => s.includes("Message button") && s.includes("member number"))).toBe(false);
    expect(designAdvice({ ...list, kind: "post" }).some((s) => s.includes("Message button") && s.includes("member number"))).toBe(true);
    // In a post list that is not a member list, the button still builds its link from the entry.
    expect(printTemplate({ ...list, kind: "post" }).css).toContain("/index.php?act=Msg&CODE=04&MID=N");
  });

  it("sends words style and fill to the inner chip, search, sort, group button and tab controls", () => {
    let t: TemplateSpec = emptyTemplate("page", "Inner");
    t = addPiece(t, "chips", null).t;
    t.items[0]!.st = { size: 16, color: "accent", bg: "line", radius: 4 };
    const P = prefixOf("Inner");
    const css = printTemplate(t).css;
    expect(css).toMatch(new RegExp(`\\.${P}-i1 \\.${P}-chip \\{[^}]*font-size: 16px[^}]*color: var\\(--${P}-accent\\)[^}]*border-radius: 4px`));
    expect(css).toMatch(new RegExp(`\\.${P}-i1 \\{[^}]*background-color: var\\(--${P}-line\\)`));
    const s = addPiece(t, "search", null);
    t = s.t;
    t.items.find((i) => i.id === s.id)!.st = { bg: "panel", radius: 4, border: "accent", borderW: 2, size: 14 };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const css2 = printTemplate(t).css;
    expect(css2).toMatch(new RegExp(`\\.${P}-${s.id} input\\.${P}-search \\{[^}]*font-size: 14px[^}]*background-color: var\\(--${P}-panel\\)[^}]*border-radius: 4px[^}]*border: 2px solid var\\(--${P}-accent\\)`));
  });

  it("catches script special characters and Jcink square-bracket tags in buyer words", () => {
    expect(jcinkProblems("<style>.a{}</style><script>var s=\"é\";</script>")).toContain("a special character in the script");
    let t: TemplateSpec = emptyTemplate("post", "Tagged");
    t = addPiece(t, "posttext", null).t;
    expect(jcinkProblems(printTemplate(t).code)).toEqual([]);
    t.items[0]!.text = "Say [/dohtml] to stop";
    expect(jcinkProblems(printTemplate(t).code).some((s) => s.includes("square-bracket tag") && s.includes("[/dohtml]"))).toBe(true);
  });

  it("styles every remaining piece: bars, facts labels, dividers, picture corners and inner controls", () => {
    let t: TemplateSpec = emptyTemplate("page", "Every piece");
    for (const k of ["bars", "facts", "divider", "picture", "search", "chips", "groupbuttons"]) t = addPiece(t, k, null).t;
    const at = (kind: string) => t.items.find((i) => i.kind === kind)!;
    const id = (kind: string) => at(kind).id;
    at("bars").st = { size: 11, color: "accent", upper: false, barTrack: "panel", barFill: "line", pad: 4, padX: 8 };
    at("facts").st = { labelColor: "accent", color: "text" };
    at("divider").st = { color: "line", border: "#aa0000", borderW: 3, borderStyle: "dashed", shadow: true };
    at("picture").st = { radius: 24, border: "line", borderW: 2 };
    at("search").st = { bg: "none", border: "none", radius: 0, padX: 20 };
    at("chips").st = { radius: 0, border: "none", pad: 6 };
    at("groupbuttons").st = { bg: "line", color: "text" };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const P = prefixOf(t.name);
    const { css } = printTemplate(t);
    const rule = (sel: string) => new RegExp(`\\.${P}-${sel} \\{([^}]*)\\}`).exec(css)?.[1] ?? "";
    // Stat bars: labels take the words style, bar track and fill get their own colors.
    expect(rule(`${id("bars")} .${P}-bar`)).toMatch(/font-size: 11px/);
    expect(rule(`${id("bars")} .${P}-bar`)).toContain("text-transform: none");
    expect(rule(`${id("bars")} .${P}-bar`)).toContain(`color: var(--${P}-accent)`);
    expect(rule(`${id("bars")} .${P}-bar`)).toContain("padding: 4px 8px");
    expect(css).toContain(`.${P}-${id("bars")} .${P}-bar i { background-color: var(--${P}-panel); }`);
    expect(css).toContain(`.${P}-${id("bars")} .${P}-bar b { background-color: var(--${P}-line); }`);
    // Facts label color.
    expect(css).toContain(`.${P}-${id("facts")} dt { color: var(--${P}-accent); }`);
    // A divider's border settings style the line, with no border box on the wrapper.
    expect(css).toContain(`.${P}-${id("divider")} hr { border-top: 3px dashed #aa0000; box-shadow: 0 4px 12px rgba(0, 0, 0, .18); }`);
    expect(rule(id("divider"))).not.toContain("border");
    // Picture corners and border.
    expect(rule(id("picture"))).toContain("border-radius: 24px");
    expect(rule(id("picture"))).toContain("border: 2px solid");
    // Inner controls can turn the base fill and border off and keep the other padding side.
    const search = rule(`${id("search")} input.${P}-search`);
    expect(search).toContain("background: none");
    expect(search).toContain("border: 0");
    expect(search).toContain("border-radius: 0px");
    expect(search).toContain("padding: 6px 20px");
    const chip = rule(`${id("chips")} .${P}-chip`);
    expect(chip).toContain("border: 0");
    expect(chip).toContain("border-radius: 0px");
    expect(chip).toContain("padding: 6px 10px");
    // A chosen group button keeps the accent look when the inner buttons take a fill and color.
    expect(css).toContain(`.${P}-${id("groupbuttons")} .${P}-groups button { color: var(--${P}-text); background-color: var(--${P}-line); }`);
    expect(css).toContain(`.${P}-${id("groupbuttons")} .${P}-groups button[aria-pressed="true"] { background-color: var(--${P}-accent); color: var(--${P}-panel); }`);
    // The new colors are checked like every other setting.
    const bad = structuredClone(t);
    bad.items.find((i) => i.kind === "bars")!.st!.barTrack = "purple" as "accent";
    expect(checkTemplate(bad, FONTS)).toMatch(/Bad words style/);
    const badLabel = structuredClone(t);
    badLabel.items.find((i) => i.kind === "facts")!.st!.labelColor = "purple" as "accent";
    expect(checkTemplate(badLabel, FONTS)).toMatch(/Bad words style/);
  });
});

describe("framed pictures", () => {
  const alphaPixels = (w: number, h: number, alphaAt: (x: number, y: number) => number) => {
    const d = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) d[(y * w + x) * 4 + 3] = alphaAt(x, y);
    return d;
  };
  const rect = (x0: number, y0: number, x1: number, y1: number) => (x: number, y: number) => (x >= x0 && x <= x1 && y >= y0 && y <= y1 ? 0 : 255);

  it("finds the see-through opening in a frame image and ignores outside edges, decorations and specks", () => {
    // A clear rectangular opening inside an opaque frame.
    expect(measureWindowFromAlpha(alphaPixels(100, 100, rect(10, 20, 89, 79)), 100, 100)).toEqual({ x: 10, y: 20, w: 80, h: 60 });
    // A clear margin around the frame is outside it, not the opening.
    const margin = alphaPixels(100, 100, (x, y) => (x < 10 || x > 89 || y < 10 || y > 89 ? 0 : rect(25, 25, 74, 74)(x, y)));
    expect(measureWindowFromAlpha(margin, 100, 100)).toEqual({ x: 25, y: 25, w: 50, h: 50 });
    // Carved corners that poke into the opening keep the opening's full bounds.
    const carved = alphaPixels(100, 100, (x, y) => (x >= 10 && x <= 14 && y >= 40 && y <= 59 ? 255 : rect(10, 20, 89, 79)(x, y)));
    expect(measureWindowFromAlpha(carved, 100, 100)).toEqual({ x: 10, y: 20, w: 80, h: 60 });
    // A small decorative see-through hole loses to the real opening.
    const deco = alphaPixels(100, 100, (x, y) => (x >= 92 && x <= 97 && y >= 92 && y <= 97 ? 0 : rect(10, 20, 89, 79)(x, y)));
    expect(measureWindowFromAlpha(deco, 100, 100)).toEqual({ x: 10, y: 20, w: 80, h: 60 });
    // Faint see-through pixels count as clear; opaque or fully clear images have no opening.
    expect(measureWindowFromAlpha(alphaPixels(100, 100, (x, y) => (x >= 20 && x <= 79 && y >= 20 && y <= 79 ? 10 : 255)), 100, 100)).toEqual({ x: 20, y: 20, w: 60, h: 60 });
    expect(measureWindowFromAlpha(alphaPixels(50, 50, () => 255), 50, 50)).toBeNull();
    expect(measureWindowFromAlpha(alphaPixels(50, 50, () => 0), 50, 50)).toBeNull();
    // Only a speck of transparency is not an opening.
    expect(measureWindowFromAlpha(alphaPixels(50, 50, rect(20, 20, 22, 22)), 50, 50)).toBeNull();
    expect(FRAMER_OPENING).toEqual({ x: 10, y: 10, w: 80, h: 80 });
  });

  it("lays a frame image over the opening and fills every list entry with its own picture", () => {
    let t: TemplateSpec = emptyTemplate("page", "Victorian faces");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const listBox = () => t.items.find((i) => i.id === list.id)!;
    const fr = addPiece(t, "framer", listBox());
    t = fr.t;
    const at = () => t.items.find((i) => i.id === fr.id)!;
    expect(listColumns(t, list.id).map((c) => c.key)).toEqual([`${fr.id}.src`]);
    expect(checkTemplate(t, FONTS)).toBeNull();
    expect(designAdvice(t).some((s) => s.includes("Framed picture") && s.includes("frame image"))).toBe(true);
    at().frameSrc = "https://example.com/frame.png";
    at().opening = { x: 8, y: 6, w: 84, h: 88 };
    at().fit = "contain";
    listBox().repeat!.entries = [{ [`${fr.id}.src`]: "https://example.com/ada.png" }, { [`${fr.id}.src`]: "https://example.com/bram.png" }];
    expect(checkTemplate(t, FONTS)).toBeNull();
    const P = templatePrefix(t);
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    const { header, rows } = out.memberList!;
    expect(header).toContain("<% MEMBERLIST_ROWS %>");
    expect(header).not.toContain(`<img class="${P}-pic"`);
    expect(rows).toContain(`<img class="${P}-pic" src="https://example.com/ada.png" alt="">`);
    expect(rows).not.toContain("https://example.com/bram.png");
    expect(rows.match(new RegExp(`${P}-top`, "g"))).toHaveLength(1);
    expect(rows).toContain(`<img class="${P}-top" src="https://example.com/frame.png" alt="">`);
    // The look preview repeats the frame and each sample picture in every entry.
    const sample = printTemplate(t, { sample: true });
    expect(sample.html).toContain(`<img class="${P}-pic" src="https://example.com/ada.png" alt="">`);
    expect(sample.html).toContain(`<img class="${P}-pic" src="https://example.com/bram.png" alt="">`);
    expect(sample.html.match(new RegExp(`${P}-top`, "g"))).toHaveLength(2);
    expect(sample.html).toContain(`<img class="${P}-top" src="https://example.com/frame.png" alt="">`);
    expect(out.css).toMatch(new RegExp(`\\.${P}-${fr.id} \\{[^}]*position: relative`));
    expect(out.css).toContain(`.${P}-${fr.id} .${P}-pic { position: absolute; left: 8%; top: 6%; width: 84%; height: 88%; object-fit: contain; min-height: 0; }`);
    expect(out.css).toContain(`.${P}-${fr.id} .${P}-top { position: relative; display: block; width: 100%; height: 100%; object-fit: fill; pointer-events: none; aspect-ratio: auto; }`);
    // Without an opening or fit the picture fills 10 to 90 % of the frame, cropped to cover.
    const plain = structuredClone(t);
    delete plain.items.find((i) => i.id === fr.id)!.opening;
    delete plain.items.find((i) => i.id === fr.id)!.fit;
    const css = printTemplate(plain).css;
    expect(css).toContain(`.${P}-${fr.id} .${P}-pic { position: absolute; left: 10%; top: 10%; width: 80%; height: 80%; object-fit: cover; min-height: 0; }`);
    // An entry with no picture yet shows a placeholder under the frame.
    const empty = structuredClone(plain);
    empty.items.find((i) => i.id === list.id)!.repeat!.entries = [{}];
    expect(printTemplate(empty).memberList!.rows).toContain(`${P}-pic ${P}-noimg">Picture`);
    expect(printTemplate(empty).memberList!.rows).toContain(`<img class="${P}-top" src="https://example.com/frame.png" alt="">`);
    // Match frame image shape on a framed picture inside a 2-column list keeps it on the list,
    // at the entry's real width, and grows the list box so the frame repeats in every entry.
    const twoCol = structuredClone(t);
    twoCol.items.find((i) => i.id === list.id)!.repeat!.cols = 2;
    const frItem = twoCol.items.find((i) => i.id === fr.id)!;
    expect(pieceWidthPx(twoCol, frItem)).toBeCloseTo((16 * ((1000 - 32) / 48)) / 2);
    const matched = matchFrameShape(twoCol, fr.id, 300, 300);
    const matchedPiece = matched.items.find((i) => i.id === fr.id)!;
    const matchedList = matched.items.find((i) => i.id === list.id)!;
    expect(parentsOf(matched.items).get(fr.id)).toBe(list.id);
    expect(matchedPiece.frame.h).toBe(20);
    expect(matchedList.frame.h).toBeGreaterThanOrEqual(matchedPiece.frame.y - matchedList.frame.y + matchedPiece.frame.h);
    expect(matchedList.repeat!.entries.map((e) => e[`${fr.id}.src`])).toEqual(["https://example.com/ada.png", "https://example.com/bram.png"]);
    expect(printTemplate(matched).memberList!.rows.match(new RegExp(`${P}-top`, "g"))).toHaveLength(1);
    expect(printTemplate(matched, { sample: true }).html.match(new RegExp(`${P}-top`, "g"))).toHaveLength(2);
    // A top-level framed picture keeps the page width and does not move any box.
    const top = addPiece(emptyTemplate("page", "Top"), "framer", null).t;
    const topId = top.items.find((i) => i.kind === "framer")!.id;
    const topMatched = matchFrameShape(top, topId, 300, 400);
    const topPiece = topMatched.items.find((i) => i.id === topId)!;
    expect(topPiece.frame.h).toBe(Math.max(1, Math.round(pieceWidthPx(top, topPiece) / (300 / 400) / 8)));
    // Without a frame image the piece is a plain picture: no overlay and no opening rules.
    const noFrame = structuredClone(t);
    delete noFrame.items.find((i) => i.id === fr.id)!.frameSrc;
    const bare = printTemplate(noFrame);
    expect(bare.css).not.toContain(`.${P}-${fr.id} .${P}-top`);
    expect(bare.css).toContain(`.${P}-${fr.id} .${P}-pic { object-fit: contain; }`);
    // Bad addresses, openings and fits are refused, and other pieces cannot take a frame image.
    const badSrc = structuredClone(t);
    badSrc.items.find((i) => i.id === fr.id)!.frameSrc = "http://example.com/frame.png";
    expect(checkTemplate(badSrc, FONTS)).toMatch(/frame image address/);
    const edge = structuredClone(t);
    edge.items.find((i) => i.id === fr.id)!.opening = { x: 90, y: 10, w: 20, h: 20 };
    expect(checkTemplate(edge, FONTS)).toMatch(/Bad frame opening/);
    const zero = structuredClone(t);
    zero.items.find((i) => i.id === fr.id)!.opening = { x: 10, y: 10, w: 0, h: 20 };
    expect(checkTemplate(zero, FONTS)).toMatch(/Bad frame opening/);
    const extra = structuredClone(t);
    (extra.items.find((i) => i.id === fr.id)!.opening as unknown as Record<string, unknown>).z = 5;
    expect(checkTemplate(extra, FONTS)).toMatch(/Bad frame opening/);
    const badFit = structuredClone(t);
    badFit.items.find((i) => i.id === fr.id)!.fit = "stretch" as "cover";
    expect(checkTemplate(badFit, FONTS)).toMatch(/fills or fits/);
    const wrongPiece = addPiece(t, "picture", null).t;
    wrongPiece.items.find((i) => i.kind === "picture")!.frameSrc = "https://example.com/frame.png";
    expect(checkTemplate(wrongPiece, FONTS)).toMatch(/frame image address/);
    const wrongOpen = addPiece(t, "picture", null).t;
    wrongOpen.items.find((i) => i.kind === "picture")!.opening = { x: 10, y: 10, w: 50, h: 50 };
    expect(checkTemplate(wrongOpen, FONTS)).toMatch(/Bad frame opening/);
  });

  it("always gives a page with one list box the two Jcink member list parts", () => {
    let t: TemplateSpec = emptyTemplate("page", "Member list");
    const head = addPiece(t, "heading", null);
    t = head.t;
    t.items.find((i) => i.id === head.id)!.text = "Members";
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const box = () => t.items.find((i) => i.id === list.id)!;
    const name = addPiece(t, "name", box());
    t = name.t;
    box().repeat!.entries = [{ [name.id]: "Ada Vale" }, { [name.id]: "Bea Holt" }];
    const P = templatePrefix(t);
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(out.memberList).toBeDefined();
    const { header, rows } = out.memberList!;
    expect(header).toContain("<h2>Members</h2>");
    expect(header.match(/<% MEMBERLIST_ROWS %>/g)).toHaveLength(1);
    expect(header).not.toContain(`<div class="${P}-entry"`);
    expect(rows.match(new RegExp(`<div class="${P}-entry"`, "g"))).toHaveLength(1);
    expect(rows).toContain("<!-- |name| -->");
    expect(rows).not.toContain("Ada Vale");
    expect(rows).not.toContain("Bea Holt");
    expect(checkMacros("memberlist_head", header)).toEqual([]);
    expect(checkMacros("memberlist_row", rows)).toEqual([]);
    expect(jcinkProblems(header)).toEqual([]);
    expect(jcinkProblems(rows)).toEqual([]);
    // The look preview and edit view keep every sample entry.
    const sample = printTemplate(t, { sample: true });
    expect(sample.memberList).toBeUndefined();
    expect(sample.html.match(new RegExp(`<div class="${P}-entry"`, "g"))).toHaveLength(2);
    expect(sample.html).toContain("Bea Holt");
    // A post template with a list stays one post page with [dohtml].
    const post = printTemplate({ ...t, kind: "post" });
    expect(post.memberList).toBeUndefined();
    expect(post.code.startsWith("[dohtml]")).toBe(true);
    // A list driven by Tabs is a page of sections, like a guidebook, and keeps one page.
    const tabbed = addPiece(t, "tabs", box());
    expect(listForTool(tabbed.t.items, tabbed.id)).toBe(list.id);
    expect(printTemplate(tabbed.t).memberList).toBeUndefined();
    // Two list boxes are not one member list, so they keep one page of sample entries.
    const extra = addPiece(t, "listbox", null);
    expect(printTemplate(extra.t).memberList).toBeUndefined();
    expect(printTemplate(extra.t).html).toContain("Ada Vale");
  });

  it("splits member account picture lists into Member List Headers and one card row", () => {
    let t: TemplateSpec = emptyTemplate("page", "Face claims");
    const head = addPiece(t, "heading", null);
    t = head.t;
    t.items.find((i) => i.id === head.id)!.text = "Face claims";
    t = addPiece(t, "search", null).t;
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const listBox = () => t.items.find((i) => i.id === list.id)!;
    const fr = addPiece(t, "framer", listBox());
    t = fr.t;
    const pic = addPiece(t, "picture", listBox());
    t = pic.t;
    const name = addPiece(t, "name", listBox());
    t = name.t;
    const at = (id: string) => t.items.find((i) => i.id === id)!;
    at(fr.id).frameSrc = "https://example.com/frame.png";
    at(fr.id).memberPic = true;
    at(pic.id).memberPic = true;
    listBox().repeat!.entries = [
      { [`${fr.id}.src`]: "https://example.com/ada.png", [`${pic.id}.src`]: "https://example.com/sample.png", [name.id]: "Ada Vale" },
      { [`${fr.id}.src`]: "https://example.com/bea.png", [`${pic.id}.src`]: "https://example.com/sample2.png", [name.id]: "Bea Holt" },
    ];
    expect(checkTemplate(t, FONTS)).toBeNull();
    const P = templatePrefix(t);
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    expect(out.memberList).toBeDefined();
    const { header, rows } = out.memberList!;
    expect(out.code).toBe(header);
    expect(jcinkProblems(rows)).toEqual([]);
    // The Member List Header part holds the styles, heading, search and tools once, with one
    // placeholder where Jcink repeats the member rows. No card and no sample entry repeats.
    expect(header.startsWith("<style>")).toBe(true);
    expect(header.match(/<% MEMBERLIST_ROWS %>/g)).toHaveLength(1);
    expect(header).toContain(`<div class="${P}-${list.id} ${P}-list"><% MEMBERLIST_ROWS %></div>`);
    expect(header).toContain("<h2>Face claims</h2>");
    expect(header).toContain(`class="${P}-search"`);
    expect(header).toContain("<script>");
    expect(header).not.toContain("Ada Vale");
    expect(header).not.toContain("Bea Holt");
    expect(header).not.toContain("https://example.com/ada.png");
    expect(header).not.toContain("https://example.com/sample.png");
    expect(header).not.toContain(`<img class="${P}-pic"`);
    expect(header).not.toContain(`<div class="${P}-entry"`);
    expect(out.css).toContain("Member List Headers HTML template");
    expect(out.css).toContain("Member List Row HTML template");
    expect(checkMacros("memberlist_head", header)).toEqual([]);
    expect(checkMacros("memberlist_row", rows)).toEqual([]);
    // The Member List Row part is one card. Jcink repeats it for each member. Its pictures
    // use the listed member's avatar, the frame image stays the same, and name and group use
    // Jcink's macros. No styles, script, heading, search or tools repeat with it.
    expect(rows.match(new RegExp(`<div class="${P}-entry"`, "g"))).toHaveLength(1);
    expect(rows.match(/<!-- \|avatar_url\| -->/g)).toHaveLength(2);
    expect(rows).toContain(`<img class="${P}-pic" src="<!-- |avatar_url| -->" alt="">`);
    expect(rows).toContain(`<img src="<!-- |avatar_url| -->" alt="">`);
    expect(rows).not.toContain("https://example.com/ada.png");
    expect(rows).not.toContain("https://example.com/sample.png");
    expect(rows).not.toContain(`${P}-noimg`);
    expect(rows.match(new RegExp(`<img class="${P}-top" src="https://example.com/frame.png" alt="">`, "g"))).toHaveLength(1);
    expect(rows).toContain("<!-- |name| -->");
    expect(rows).not.toContain("Ada Vale");
    expect(rows).not.toContain("Bea Holt");
    expect(rows).not.toContain(`class="${P}-search"`);
    expect(rows).not.toContain("<h2>Face claims</h2>");
    expect(rows).not.toContain("<style");
    expect(rows).not.toContain("<script");
    expect(rows).not.toContain("MEMBERLIST_ROWS");
    // Both parts go in Admin CP HTML Templates, so neither takes a post's [dohtml] wrapper.
    const postOut = printTemplate({ ...t, kind: "post" });
    expect(postOut.memberList!.header.startsWith("<style>")).toBe(true);
    expect(postOut.memberList!.rows).not.toContain("dohtml");
    // The maker view and look preview keep every entry and sample picture, because the board
    // members cannot be read in the maker.
    for (const opts of [{ edit: true }, { sample: true }]) {
      const preview = printTemplate(t, opts);
      expect(preview.memberList).toBeUndefined();
      expect(preview.html).not.toContain("<!-- |avatar_url| -->");
      expect(preview.html).toContain("https://example.com/ada.png");
      expect(preview.html).toContain("https://example.com/bea.png");
      expect(preview.html).toContain("Ada Vale");
      expect(preview.html).toContain("Bea Holt");
    }
    // A member account picture outside a list keeps the normal picture address behavior.
    const top = addPiece(emptyTemplate("page", "Top"), "picture", null).t;
    top.items[0]!.src = "https://example.com/top.png";
    top.items[0]!.memberPic = true;
    const topOut = printTemplate(top);
    expect(topOut.memberList).toBeUndefined();
    expect(topOut.html).toContain(`<img src="https://example.com/top.png" alt="">`);
    expect(topOut.html).not.toContain("<!-- |avatar_url| -->");
    // Only one list can use member account pictures, because Member List Rows repeats one card.
    const second = addPiece(t, "listbox", null);
    const pic2 = addPiece(second.t, "picture", second.t.items.find((i) => i.id === second.id)!);
    pic2.t.items.find((i) => i.id === pic2.id)!.memberPic = true;
    expect(checkTemplate(pic2.t, FONTS)).toMatch(/Only one list/);
    // Only picture pieces can take the setting, and it must be true or false.
    const heading = addPiece(t, "heading", null).t;
    (heading.items.find((i) => i.kind === "heading") as unknown as Record<string, unknown>).memberPic = true;
    expect(checkTemplate(heading, FONTS)).toMatch(/member account picture/);
    const bad = structuredClone(t);
    (bad.items.find((i) => i.id === pic.id) as unknown as Record<string, unknown>).memberPic = "yes";
    expect(checkTemplate(bad, FONTS)).toMatch(/member account picture/);
  });

  it("uses documented macros in both parts and group buttons read the Jcink-rendered rows", () => {
    let t: TemplateSpec = emptyTemplate("page", "Roster");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const box = () => t.items.find((i) => i.id === list.id)!;
    for (const k of ["avatar", "name", "group", "profilebtn", "messagebtn"]) t = addPiece(t, k, box()).t;
    t = addPiece(t, "groupbuttons", box()).t;
    const pic = t.items.find((i) => i.kind === "avatar")!;
    pic.memberPic = true;
    pic.src = "https://example.com/sample.png";
    const P = prefixOf(t.name);
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    const { header, rows } = out.memberList!;
    expect(checkMacros("memberlist_head", header)).toEqual([]);
    expect(checkMacros("memberlist_row", rows)).toEqual([]);
    expect(header).toContain("<% MEMBERLIST_ROWS %>");
    expect(rows).toContain("<!-- |name| -->");
    expect(rows).toContain("<!-- |group| -->");
    expect(rows).toContain(`<img src="<!-- |avatar_url| -->" alt="">`);
    expect(rows).toContain('href="/index.php?showuser=<!-- |id| -->"');
    expect(rows).toContain('href="<!-- |pm| -->"');
    expect(rows).not.toContain("data-group");
    // Jcink fills the row macros before the page reaches the browser. Two such rows must work
    // with the header's group buttons, which read the group name the macro rendered.
    const rowFor = (name: string, group: string, id: string) =>
      rows
        .replaceAll("<!-- |name| -->", name)
        .replaceAll("<!-- |group| -->", group)
        .replaceAll("<!-- |id| -->", id)
        .replaceAll("<!-- |pm| -->", `/index.php?act=Msg&CODE=04&MID=${id}`)
        .replaceAll("<!-- |avatar_url| -->", `https://example.com/${id}.png`);
    const page = header.replace("<% MEMBERLIST_ROWS %>", rowFor("Ada Vale", "Witches", "2") + rowFor("Bram Holt", "Hunters", "3"));
    const dom = new JSDOM(page, { runScripts: "dangerously" });
    const doc = dom.window.document;
    const entries = [...doc.querySelectorAll(`.${P}-entry`)] as HTMLElement[];
    expect(entries.map((e) => e.querySelector(`.${P}-name`)!.textContent)).toEqual(["Ada Vale", "Bram Holt"]);
    const buttons = [...doc.querySelectorAll(`.${P}-groups button`)] as HTMLButtonElement[];
    expect(buttons.map((b) => b.textContent)).toEqual(["All", "Witches", "Hunters"]);
    buttons.find((b) => b.textContent === "Hunters")!.click();
    expect(entries.map((e) => !e.hidden)).toEqual([false, true]);
    dom.window.close();
  });

  it("uses the custom profile field tick on content pieces in Member List Row", () => {
    let t: TemplateSpec = emptyTemplate("page", "Directory");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const box = () => t.items.find((i) => i.id === list.id)!;
    for (const k of ["avatar", "heading", "name", "group", "faceclaim", "occupation", "facts", "bullets", "button", "profilebtn", "messagebtn"]) t = addPiece(t, k, box()).t;
    const at = (kind: string) => t.items.find((i) => i.kind === kind)!;
    at("avatar").memberPic = true;
    at("heading").memberFieldOn = true;
    at("name").memberField = 2;
    at("name").memberFieldOn = true;
    at("group").memberField = 4;
    at("group").memberFieldOn = true;
    at("faceclaim").memberField = 3;
    at("faceclaim").memberFieldOn = true;
    at("occupation").memberField = 5;
    at("occupation").memberFieldOn = true;
    at("facts").memberLineFields = [7, 8, 0];
    at("facts").memberFieldOn = true;
    at("bullets").memberLineFields = [9, 0, 10];
    at("bullets").memberFieldOn = true;
    at("button").href = "https://example.com/page";
    at("button").memberField = 11;
    at("button").memberFieldOn = true;
    at("profilebtn").memberField = 6;
    at("profilebtn").memberFieldOn = true;
    at("messagebtn").memberField = 12;
    at("messagebtn").memberFieldOn = true;
    box().repeat!.entries = [
      {
        [at("name").id]: "Ada Vale",
        [at("faceclaim").id]: "Anya Taylor-Joy",
        [at("occupation").id]: "Witch",
        [at("facts").id]: "Age: 27\nHome: Somewhere\nPlayed by: Writer",
      },
      { [at("name").id]: "Bea Holt" },
    ];
    expect(checkTemplate(t, FONTS)).toBeNull();
    const P = prefixOf(t.name);
    const out = printTemplate(t);
    const { header, rows } = out.memberList!;
    expect(checkMacros("memberlist_head", header)).toEqual([]);
    expect(checkMacros("memberlist_row", rows)).toEqual([]);
    expect(jcinkProblems(rows)).toEqual([]);
    expect(rows).toContain(` ${P}-heading" data-mw-text=""><h2>Heading</h2></div>`);
    expect(rows).toContain(` ${P}-name" data-mw-text=""><!-- |field_2| --></div>`);
    expect(rows).toContain(`<span class="${P}-chip"><!-- |field_4| --></span>`);
    expect(rows).toContain(` ${P}-faceclaim" data-mw-text=""><!-- |field_3| --></div>`);
    expect(rows).toContain(` ${P}-occupation" data-mw-text=""><!-- |field_5| --></div>`);
    expect(rows).toContain("<dt>Age</dt><dd><!-- |field_7| --></dd>");
    expect(rows).toContain("<dt>Home</dt><dd><!-- |field_8| --></dd>");
    expect(rows).toContain("<dt>Played by</dt><dd>Writer</dd>");
    expect(rows).toContain("<li><!-- |field_9| --></li><li>Second point</li><li><!-- |field_10| --></li>");
    expect(rows).toContain(`<a class="${P}-btn" href="https://example.com/page"><!-- |field_11| --></a>`);
    expect(rows).toContain(`<a class="${P}-btn" href="/index.php?showuser=<!-- |id| -->"><!-- |field_6| --></a>`);
    expect(rows).toContain(`<a class="${P}-btn" href="<!-- |pm| -->"><!-- |field_12| --></a>`);
    expect(rows).not.toContain("Ada Vale");
    expect(rows).not.toContain("Anya Taylor-Joy");
    expect(rows).not.toContain("Witch");
    expect(rows).not.toContain("Somewhere");
    expect(rows).not.toContain(">Profile<");
    expect(rows).not.toContain(">Message<");
    expect(rows).not.toContain(">Link<");
    expect(header).not.toContain("<!-- |field_");
    expect(header).toContain("custom profile field 2");
    expect(header).toContain("custom profile field 3");
    expect(header).toContain("custom profile fields 7, 8");
    expect(header).toContain("custom profile fields 9, 10");
    for (const opts of [{ edit: true }, { sample: true }]) {
      const preview = printTemplate(t, opts);
      expect(preview.memberList).toBeUndefined();
      expect(preview.html).not.toContain("<!-- |field_");
      expect(preview.html).toContain("Ada Vale");
      expect(preview.html).toContain("Anya Taylor-Joy");
      expect(preview.html).toContain("Somewhere");
      expect(preview.html).toContain(">Profile<");
      expect(preview.html).toContain("First point");
    }
    const bad = structuredClone(t);
    bad.items.find((i) => i.kind === "avatar")!.memberField = 2;
    expect(checkTemplate(bad, FONTS)).toMatch(/custom profile field number/);
    const badFlag = structuredClone(t);
    (badFlag.items.find((i) => i.kind === "heading") as unknown as Record<string, unknown>).memberFieldOn = "yes";
    expect(checkTemplate(badFlag, FONTS)).toMatch(/custom profile field/);
    const badHigh = structuredClone(t);
    badHigh.items.find((i) => i.kind === "faceclaim")!.memberField = 10000;
    expect(checkTemplate(badHigh, FONTS)).toMatch(/custom profile field number/);
    const badLine = structuredClone(t);
    badLine.items.find((i) => i.kind === "facts")!.memberLineFields = [1, -2];
    expect(checkTemplate(badLine, FONTS)).toMatch(/custom profile field number/);
    const badKind = structuredClone(t);
    badKind.items.find((i) => i.kind === "occupation")!.memberLineFields = [1];
    expect(checkTemplate(badKind, FONTS)).toMatch(/custom profile field number/);
  });
});

describe("pre-release audit fixes", () => {
  it("hashes the whole unnamed template, not only its pieces", () => {
    const a = addPiece(emptyTemplate("page", ""), "heading", null).t;
    const look = structuredClone(a);
    look.look = { ...look.look, colors: { ...look.look.colors, accent: "#123456" } };
    expect(templatePrefix(look)).not.toBe(templatePrefix(a));
    const lay = structuredClone(a);
    lay.items[0]!.layer = 4;
    expect(templatePrefix(lay)).not.toBe(templatePrefix(a));
    const st = structuredClone(a);
    st.items[0]!.st = { font: "Cinzel" };
    expect(templatePrefix(st)).not.toBe(templatePrefix(a));
    const fr = addPiece(emptyTemplate("page", ""), "framer", null).t;
    const op = structuredClone(fr);
    op.items[0]!.opening = { x: 5, y: 5, w: 90, h: 90 };
    expect(templatePrefix(op)).not.toBe(templatePrefix(fr));
    // A named template uses its name, so the same name shares a prefix.
    expect(templatePrefix({ ...a, name: "Same" })).toBe("mwt-same");
  });

  it("refuses protocol-relative links but keeps board-relative ones", () => {
    let t = emptyTemplate("page", "Links");
    const b = addPiece(t, "button", null);
    t = b.t;
    const btn = () => t.items.find((i) => i.id === b.id)!;
    btn().href = "//other.example/page";
    expect(isSafeLink("//host/x")).toBe(false);
    expect(checkTemplate(t, FONTS)).toMatch(/link must start/);
    btn().href = "/index.php?act=Pages";
    expect(checkTemplate(t, FONTS)).toBeNull();
    btn().href = "#top";
    expect(checkTemplate(t, FONTS)).toBeNull();
  });

  it("drops list entry keys for pieces removed from or moved out of the list", () => {
    const { t, listId } = build();
    const listBox = () => t.items.find((i) => i.id === listId)!;
    listBox().repeat!.entries = [{ "i3.src": "https://example.com/a.png", i4: "Ada", i5: "Witches" }];
    const name = t.items.find((i) => i.id === "i4")!;
    const out = setFrame(t, "i4", { ...name.frame, x: 0, y: 100 });
    expect(out.items.find((i) => i.id === listId)!.repeat!.entries).toEqual([{ "i3.src": "https://example.com/a.png", i5: "Witches" }]);
    const gone = removeItem(t, "i5");
    expect(gone.items.find((i) => i.id === listId)!.repeat!.entries).toEqual([{ "i3.src": "https://example.com/a.png", i4: "Ada" }]);
    // A member number stays shared by the list, not tied to a piece.
    listBox().repeat!.entries = [{ i4: "Ada", mid: "12" }];
    expect(removeItem(t, "i3").items.find((i) => i.id === listId)!.repeat!.entries).toEqual([{ i4: "Ada", mid: "12" }]);
  });

  it("moves several pieces together, clamps at the edges and carries a box once", () => {
    let t = emptyTemplate("page", "Move group");
    const a = addPiece(t, "heading", null);
    t = a.t;
    const b = addPiece(t, "text", null);
    t = b.t;
    t = setFrame(t, a.id, { x: 0, y: 0, w: 20, h: 4 });
    t = setFrame(t, b.id, { x: 0, y: 10, w: 24, h: 6 });
    const ids = [a.id, b.id];
    const moved = moveItems(t, ids, 4, 2);
    for (const id of ids) {
      const f0 = t.items.find((i) => i.id === id)!.frame;
      const f1 = moved.items.find((i) => i.id === id)!.frame;
      expect(f1.x).toBe(f0.x + 4);
      expect(f1.y).toBe(f0.y + 2);
      expect(f1.w).toBe(f0.w);
    }
    // Push past the right edge: both stop together and keep their widths.
    const fa = moved.items.find((i) => i.id === a.id)!.frame;
    const edge = setFrame(moved, a.id, { ...fa, x: MAKER_COLS - fa.w });
    const pushed = moveItems(edge, ids, 20, 0);
    expect(pushed.items.find((i) => i.id === a.id)!.frame.x).toBe(MAKER_COLS - fa.w);
    for (const id of ids) expect(pushed.items.find((i) => i.id === id)!.frame.w).toBe(t.items.find((i) => i.id === id)!.frame.w);
    // A picked box carries its pieces, so a piece inside it is not moved twice.
    const { t: lt0, listId } = build();
    const ltBox = lt0.items.find((i) => i.id === listId)!;
    const lt = setFrame(lt0, listId, { ...ltBox.frame, w: 36 });
    const boxed = moveItems(lt, [listId, "i4"], 2, 3);
    expect(boxed.items.find((i) => i.id === "i4")!.frame.x).toBe(lt.items.find((i) => i.id === "i4")!.frame.x + 2);
    expect(boxed.items.find((i) => i.id === "i4")!.frame.y).toBe(lt.items.find((i) => i.id === "i4")!.frame.y + 3);
    expect(boxed.items.find((i) => i.id === listId)!.frame.x).toBe(lt.items.find((i) => i.id === listId)!.frame.x + 2);
  });

  it("marks a picked piece that sits under another and names a picture drop target", () => {
    let t = emptyTemplate("page", "Under");
    const a = addPiece(t, "heading", null);
    t = a.t;
    const b = addPiece(t, "text", null);
    t = b.t;
    t = setFrame(t, a.id, { x: 4, y: 2, w: 30, h: 6 });
    t = setFrame(t, b.id, { x: 10, y: 3, w: 30, h: 6 });
    expect(underAnother(t, a.id)).toBe(true);
    expect(underAnother(t, b.id)).toBe(false);
    const raised = structuredClone(t);
    raised.items.find((i) => i.id === a.id)!.layer = 2;
    expect(underAnother(raised, a.id)).toBe(false);
    expect(underAnother(raised, b.id)).toBe(true);
    const apart = structuredClone(t);
    apart.items.find((i) => i.id === b.id)!.frame.y = 20;
    expect(underAnother(apart, a.id)).toBe(false);
    // A picture let go over a shape or frame names that target when it covers a quarter of it.
    let p = emptyTemplate("page", "Drop");
    const shape = addPiece(p, "shape", null);
    p = shape.t;
    const pic = addPiece(p, "picture", null);
    p = pic.t;
    p = setFrame(p, shape.id, { x: 6, y: 4, w: 20, h: 16 });
    p = setFrame(p, pic.id, { x: 8, y: 4, w: 16, h: 12 });
    expect(pictureTarget(p, pic.id)?.id).toBe(shape.id);
    const far = setFrame(p, pic.id, { x: 36, y: 30, w: 8, h: 8 });
    expect(pictureTarget(far, pic.id)).toBeNull();
    expect(pictureTarget(p, shape.id)).toBeNull();
  });

  it("flags a frame piece whose width and height differ from the frame image", () => {
    expect(ratioOff(300, 192, 120, 160)).toBe(true);
    expect(ratioOff(300, 400, 120, 160)).toBe(false);
    expect(ratioOff(300, 396, 120, 160)).toBe(false);
    expect(ratioOff(0, 100, 100, 100)).toBe(false);
  });
});

// AI policy (CLAUDE.md section 5): page starts carry only words from Tracey's own templates or Lorem ipsum.
describe("page start words", () => {
  it("come from the templates or Lorem ipsum", async () => {
    const { readFileSync, readdirSync, statSync } = await import("node:fs");
    const { join } = await import("node:path");
    const { STARTERS } = await import("../maker/spec");
    let corpus = "";
    const walk = (d: string) => {
      for (const f of readdirSync(d)) {
        const p = join(d, f);
        if (statSync(p).isDirectory()) walk(p);
        else if (f === "template.html" || f === "README.md") corpus += readFileSync(p, "utf8").toLowerCase() + "\n";
      }
    };
    walk("templates");
    const LOREM = new Set("lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur".split(" "));
    const texts: string[] = [];
    const collect = (v: unknown) => {
      if (Array.isArray(v)) v.forEach(collect);
      else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) k === "text" && typeof x === "string" ? texts.push(x) : collect(x);
    };
    for (const s of Object.values(STARTERS)) if (s.free && s.kind === "page") collect(s.items());
    const bad = texts.flatMap((t) => t.split("\n")).map((l) => l.trim()).filter((l) => {
      if (!l || corpus.includes(l.toLowerCase())) return false;
      const words = l.toLowerCase().match(/[a-z]+/g) ?? [];
      return !words.every((w) => LOREM.has(w));
    });
    expect(bad).toEqual([]);
  });
});

describe("edit view matches the printed list", () => {
  const setup = (count = 3) => {
    let t = emptyTemplate("page", "List match");
    const list = addPiece(t, "listbox", null);
    t = { ...list.t, items: list.t.items.map((i) => (i.id === list.id ? { ...i, frame: { x: 4, y: 8, w: 40, h: 24 } } : i)) };
    const listBox = () => t.items.find((i) => i.id === list.id)!;
    const tx = addPiece(t, "text", listBox());
    t = tx.t;
    const g = addPiece(t, "group", listBox());
    t = g.t;
    const tags = ["Witches", "Hunters"];
    const entries = Array.from({ length: count }, (_, n) => ({ [g.id]: tags[n % 2]!, [tx.id]: `Entry ${n + 1}` }));
    t = { ...t, items: t.items.map((i) => (i.id === list.id ? { ...i, repeat: { cols: 2, entries } } : i)) };
    t = addPiece(t, "groupbuttons", null).t;
    return { t, list, box: t.items.find((i) => i.id === list.id)!, tx };
  };
  const desk = (css: string) => /@media \(min-width: 641px\) \{([\s\S]*?)\n\}/.exec(css)![1]!;

  it("draws entries at the list frame's real width, with the same rules in both views", () => {
    const { t, list, box, tx } = setup();
    const P = prefixOf(t.name);
    const edit = printTemplate(t, { edit: true });
    const fin = printTemplate(t);
    // The list box spans its frame height in both views: no single-row override in the output.
    const listRow = `.${P}-${list.id} { grid-column: ${box.frame.x + 1} / span ${box.frame.w}; grid-row: ${box.frame.y + 1} / span ${box.frame.h}; }`;
    expect(desk(edit.css)).toContain(listRow);
    expect(desk(fin.css)).toContain(listRow);
    expect(desk(fin.css)).not.toContain(`.${P}-${list.id} { grid-row:`);
    // Entries use the list frame width as their grid columns.
    const entryRule = `.${P}-${list.id} > .${P}-entry { grid-template-columns: repeat(${box.frame.w}, minmax(0, 1fr)); }`;
    expect(edit.css).toContain(entryRule);
    expect(fin.css).toContain(entryRule);
    // Every entry shows in the edit view. Only the first entry's pieces are marked for editing.
    expect(edit.html.match(new RegExp(`class="${P}-entry"`, "g"))).toHaveLength(1);
    expect(edit.html.match(new RegExp(`class="${P}-entry mk-clone"`, "g"))).toHaveLength(2);
    expect(edit.html.match(new RegExp(`data-mi="${tx.id}"`, "g"))).toHaveLength(1);
    // The printed member list has one repeating card row, and the look preview shows all 3.
    expect(fin.html.match(new RegExp(`class="${P}-entry"`, "g"))).toBeNull();
    expect(fin.memberList!.rows.match(new RegExp(`class="${P}-entry"`, "g"))).toHaveLength(1);
    const sample = printTemplate(t, { sample: true });
    expect(sample.html.match(new RegExp(`class="${P}-entry"`, "g"))).toHaveLength(3);
    expect(sample.html).not.toContain("mk-clone");
    // Group buttons show their first look in the edit view; the script fills the output.
    expect(edit.html).toMatch(new RegExp(`class="${P}-groups"[^>]*><button[^>]*>All</button><button[^>]*>Witches</button><button[^>]*>Hunters</button>`));
    expect(fin.html).toMatch(new RegExp(`class="${P}-groups"[^>]*></div>`));
    expect(edit.html).not.toContain("<script");
  });

  it("shows tabs in the edit view and one entry at a time, as the output does", () => {
    const { t, list } = setup();
    const P = prefixOf(t.name);
    const withTabs = addPiece(t, "tabs", null).t;
    const tabs = withTabs.items.find((i) => i.kind === "tabs")!;
    tabs.frame = { x: 4, y: 2, w: 20, h: 4 };
    const edit = printTemplate(withTabs, { edit: true });
    const fin = printTemplate(withTabs);
    expect(edit.html).toMatch(new RegExp(`class="${P}-tabs" role="tablist"[^>]*><button[^>]*role="tab"[^>]*>Entry 1</button>`));
    expect(fin.html).toMatch(new RegExp(`class="${P}-tabs" role="tablist"[^>]*></div>`));
    // With tabs, the list shows its first entry across the full width, as the script does.
    expect(edit.html).toContain(`class="${P}-${list.id} ${P}-list ${P}-tabbed"`);
    expect(edit.html.match(new RegExp(`class="${P}-entry`, "g"))).toHaveLength(1);
  });

  it("draws up to 24 entries in the edit view and keeps all 30 in the look preview", () => {
    const { t, box } = setup(30);
    const P = prefixOf(t.name);
    const edit = printTemplate(t, { edit: true });
    const fin = printTemplate(t);
    expect(edit.html.match(new RegExp(`class="${P}-entry`, "g"))).toHaveLength(24);
    expect(edit.html).toContain("Entries 25 to 30 show in See it as it will look.");
    expect(fin.memberList!.rows.match(new RegExp(`class="${P}-entry`, "g"))).toHaveLength(1);
    expect(printTemplate(t, { sample: true }).html.match(new RegExp(`class="${P}-entry`, "g"))).toHaveLength(30);
    expect(box.repeat!.entries).toHaveLength(30);
  });
});
