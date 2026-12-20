// The template maker's model and printer (src/maker/spec.ts, docs/template-maker-plan.md).
import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import fontsFile from "../../library/fonts.json";
import { addPiece, checkTemplate, copyItem, emptyTemplate, listColumns, listForTool, parentsOf, pasteEntries, prefixOf, printTemplate, removeItem, setFrame, type TemplateSpec } from "../maker/spec";
import { jcinkProblems } from "../lite/edit";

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
    expect(out.html.match(/mwt-moonlit-entry"/g)).toHaveLength(2);
    expect(out.html).toContain("Ada &lt;b&gt;Vale&lt;/b&gt;");
    expect(out.html).not.toContain("<b>Vale");
    expect(out.code).toContain("<script>");
    expect(out.code.startsWith("<style>")).toBe(true);
    expect(printTemplate({ ...full, kind: "post" }).code.startsWith("[dohtml]")).toBe(true);
    expect(jcinkProblems(out.code)).toEqual([]);
    // The maker's own view shows one entry, marked for dragging, and no script.
    const edit = printTemplate(full, { edit: true });
    expect(edit.html).toContain('data-mi="i4"');
    expect(edit.html).not.toContain("<script");
  });
});

describe("Profile and Message buttons", () => {
  it("build Jcink's own links from each entry's member number, one number shared by both", () => {
    let t: TemplateSpec = emptyTemplate("page", "Members");
    const list = addPiece(t, "listbox", null);
    t = list.t;
    const box = () => t.items.find((i) => i.id === list.id)!;
    for (const k of ["name", "profilebtn", "messagebtn"]) t = addPiece(t, k, box()).t;
    const cols = listColumns(t, list.id);
    expect(cols.filter((c) => c.key === "mid")).toHaveLength(1);
    box().repeat!.entries = [{ mid: "12" }, { mid: "" }];
    expect(checkTemplate(t, FONTS)).toBeNull();
    const { html } = printTemplate(t);
    expect(html).toContain('href="/index.php?showuser=12"');
    expect(html).toContain('href="/index.php?act=Msg&amp;CODE=04&amp;MID=12"');
    expect(html).toContain('href="#"'); // the second entry has no number yet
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
    const P = prefixOf(t.name);
    expect(out.html).toContain(`class="${P}-sort" aria-label="Sort the list"`);
    expect(out.html).toContain('<option value="">List order</option>');
    expect(out.html).toContain('<option value="name">Name</option>');
    expect(out.html).toContain('<option value="faceclaim">Face claim</option>');
    expect(out.html).toContain('<option value="group">Group tag</option>');
    expect(out.html).not.toContain('<option value="avatar">');
    expect(out.html).toContain(`data-mw-text=""`);
    expect(printTemplate(t, { edit: true }).code).not.toContain("<script");

    const dom = new JSDOM(out.code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    expect(entriesOf(P, doc)).toEqual(["Cora Lin", "Ada Vale", "Bram Holt"]);
    const sort = doc.querySelector(`select.${P}-sort`) as HTMLSelectElement;
    sort.value = "name";
    sort.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect(entriesOf(P, doc)).toEqual(["Ada Vale", "Bram Holt", "Cora Lin"]);
    sort.value = "faceclaim";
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
      expect(jcinkProblems(printTemplate(t).code), key).toEqual([]);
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
    expect([...sortA.options].map((o) => o.value)).toEqual(["", "name", "group"]);
    sortA.value = "name";
    sortA.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect(names(lists[0]!)).toEqual(["Cora Lin", "Bram Holt", "Ada Vale"]); // Z to A
    expect(names(lists[1]!)).toEqual(["Zed", "Amy", "Mia"]); // list B is untouched
    sortA.value = "";
    sortA.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect(names(lists[0]!)).toEqual(["Cora Lin", "Ada Vale", "Bram Holt"]);
    sortB.value = "name";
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
      const dom = new JSDOM(printTemplate(tt).code, { runScripts: "dangerously" });
      const doc = dom.window.document;
      const sel = doc.querySelector(`select.${P}-sort`) as HTMLSelectElement;
      sel.value = "name";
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
        if (i.id === sortId) return { ...i, text: "Original", sortNames: { name: "Writer", faceclaim: "Face <claim>" } };
        if (i.id === list.id) return { ...i, repeat: { cols: 1, entries: [{ [nameId]: "Ada", [faceId]: "Zed" }, { [nameId]: "Bea", [faceId]: "Amy" }] } };
        return i;
      }),
    };
    expect(checkTemplate(t, FONTS)).toBeNull();
    const out = printTemplate(t);
    expect(jcinkProblems(out.code)).toEqual([]);
    expect(out.html).toContain('<option value="name">Writer</option>');
    expect(out.html).toContain('<option value="faceclaim">Face &lt;claim&gt;</option>');
    const P = prefixOf(t.name);
    const dom = new JSDOM(out.code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    const sel = doc.querySelector(`select.${P}-sort`) as HTMLSelectElement;
    expect([...sel.options].map((o) => o.textContent)).toEqual(["Original", "Writer", "Face <claim>"]);
    sel.value = "faceclaim";
    sel.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    expect([...doc.querySelectorAll(`.${P}-entry`)].map((e) => e.querySelector(`.${P}-name`)!.textContent)).toEqual(["Bea", "Ada"]);
    dom.window.close();
    // Blank option words keep the piece name.
    const blank = structuredClone(t);
    blank.items.find((i) => i.id === sortId)!.sortNames = { name: "  ", faceclaim: "" };
    const def = printTemplate(blank);
    expect(def.html).toContain('<option value="name">Name</option>');
    expect(def.html).toContain('<option value="faceclaim">Face claim</option>');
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
    expect(out.html).toContain("<strong>Ada</strong> Vale");
    expect(out.html).not.toContain("<b>line");
    const dom = new JSDOM(out.code, { runScripts: "dangerously" });
    const doc = dom.window.document;
    const P = prefixOf(t.name);
    expect(doc.querySelector(`.${P}-text strong`)!.textContent).toBe("bold");
    expect(doc.querySelector(`.${P}-text em`)!.textContent).toBe("soft");
    dom.window.close();
  });
});