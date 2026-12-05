// The field sheet lists every field the skin uses, split into fields to make and fields mapped.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { fieldSheetHtml, fieldSheetRows } from "../render/fieldsheet";
import { renderJcinkSkin } from "../render/jcink";
import { parseThemeSpec } from "../spec/schema";

describe("field sheet", () => {
  it("names each field, says what it holds, and which number fills it", () => {
    const rows = fieldSheetRows(
      {
        age: { label: "Age", kind: "text" },
        tracker: { label: "Thread tracker link (full web address)", kind: "url" },
        writerAlias: { label: "Writer's alias: the OOC account name of the writer.", kind: "text" },
        field_15: { label: "Eyes (field 15)", kind: "text" },
      },
      { age: 5 },
    );
    expect(rows).toEqual([
      { role: "age", name: "Age", about: "", answer: "A short answer, one line", field: 5 },
      { role: "tracker", name: "Thread tracker link", about: "", answer: "A full web address, starting with https://", field: null },
      { role: "writerAlias", name: "Writer's alias", about: "The OOC account name of the writer.", answer: "A short answer, one line", field: null },
      { role: "field_15", name: "Eyes", about: "", answer: "A short answer, one line", field: 15 },
    ]);
  });

  it("covers every field a real skin uses, and escapes names", () => {
    const spec = parseThemeSpec(JSON.parse(fs.readFileSync("library/specs/blocks-custom.json", "utf8")));
    const { fieldRoles } = renderJcinkSkin(spec);
    const rows = fieldSheetRows(fieldRoles, spec.fields);
    expect(rows.map((r) => r.role).sort()).toEqual(Object.keys(fieldRoles).sort());
    const html = fieldSheetHtml('A <b>"skin"</b>', rows);
    expect(html).toContain("A &lt;b&gt;&quot;skin&quot;&lt;/b&gt;: field sheet");
    expect(html).not.toMatch(/<script/i);
    for (const r of rows) expect(html).toContain(r.name.replace(/&/g, "&amp;").replace(/'/g, "'"));
  });
});
