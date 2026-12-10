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
