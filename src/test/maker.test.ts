// The template maker's model and printer (src/maker/spec.ts, docs/template-maker-plan.md).
import { describe, expect, it } from "vitest";
import fontsFile from "../../library/fonts.json";
import { addPiece, checkTemplate, emptyTemplate, listColumns, pasteEntries, prefixOf, printTemplate, removeItem, setFrame, type TemplateSpec } from "../maker/spec";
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
