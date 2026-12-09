// Where a piece may go (free placement plan 5.3, F4): library/scope.json is current, and fixed
// answers from Jcink's macro meanings hold.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { buildScope, loadCatalog, loadMeanings, loadScope, SCOPE_FILE, scopeText } from "../spec/scope-node";
import { scopeOf, SCOPE_TEMPLATES } from "../spec/scope";

const scope = loadScope();
const byKind = (kind: string) =>
  fs
    .readdirSync("library/blocks")
    .filter((b) => JSON.parse(fs.readFileSync(`library/blocks/${b}/block.json`, "utf8")).kind === kind)
    .map((b) => [b, scope[b]!] as const);

describe("library/scope.json", () => {
  it("is up to date (npx tsx scripts/build-scope.ts)", () => {
    expect(fs.readFileSync(SCOPE_FILE, "utf8")).toBe(scopeText(buildScope()));
  });
  it("lists no macro the catalog does not know", () => {
    expect(Object.entries(scope).filter(([, s]) => s.unknown.length)).toEqual([]);
  });
  it("every meaning names macros the catalog lists in each of its templates", () => {
    const catalog = loadCatalog();
    for (const g of loadMeanings()) for (const t of g.templates) for (const m of g.macros) expect(catalog[t], `${g.id}: ${t}`).toContain(m);
  });
});

describe("fixed answers", () => {
  it("the forum title fits only the forum row (or the redirect row, for its own blocks)", () => {
    for (const [id, s] of byKind("forumtitle")) expect(s.fits.length, id).toBe(1);
    expect(scope["ff-forumtitle"]!.fits).toEqual(["forum_row"]);
  });
  it("the category title fits only the category head", () => {
    for (const [, s] of byKind("cattitle")) expect(s.fits).toEqual(["cat_head"]);
  });
  it("the forum row's last post fits only the forum row", () => {
    for (const [, s] of byKind("lastpost")) expect(s.fits.length).toBe(1);
    expect(scope["mi-lastpost"]!.fits).toEqual(["forum_row"]);
  });
  it("the login link and the viewer's avatar fit the wrapper", () => {
    for (const [, s] of byKind("login")) expect(s.fits).toContain("wrapper");
    for (const [, s] of byKind("myavatar")) expect(s.fits).toEqual(["wrapper"]);
  });
  it("the poster's name fits the post row and the mini profile, never the profile or the wrapper", () => {
    expect(scope["name"]!.fits).toEqual(["mini_profile", "post_row"]);
    for (const [, s] of byKind("name")) {
      expect(s.fits).not.toContain("wrapper");
      expect(s.fits.includes("profile") && s.fits.includes("post_row")).toBe(false);
    }
  });
});

describe("scopeOf", () => {
  const catalog = loadCatalog();
  const meanings = loadMeanings();
  it("a macro outside every meaning keeps the piece home", () => {
    expect(scopeOf("x", "<i><!-- |pid| --></i>", ["post_row"], catalog, meanings).fits).toEqual(["post_row"]);
  });
  it("a board tag fits the wrapper only, a skin macro anywhere", () => {
    expect(scopeOf("x", "<% BOARD %>", ["wrapper"], catalog, meanings).fits).toEqual(["wrapper"]);
    expect(scopeOf("x", "<{EDIT_BUTTON}>", ["post_row"], catalog, meanings).fits).toEqual([...SCOPE_TEMPLATES]);
  });
  it("a field needs a template where Jcink resolves fields", () => {
    const s = scopeOf("x", "{{field:age}}", ["mini_profile"], catalog, meanings);
    expect(s.fits).toEqual(["mini_profile", "post_row"]);
    expect(s.fields).toEqual(["age"]);
  });
  it("an unknown macro is listed and keeps the piece home", () => {
    const s = scopeOf("x", "<!-- |not_a_macro| -->", ["post_row"], catalog, meanings);
    expect(s.unknown).toEqual(["not_a_macro"]);
    expect(s.fits).toEqual(["post_row"]);
  });
  it("a block whose outer element shows to members or guests says so (L1)", () => {
    expect(scopeOf("x", '<div class="a m-<!-- |g_id| -->"><!-- |avatar| --></div>', ["wrapper"], catalog, meanings).who).toBe("member");
    expect(scopeOf("x", '<a class="g-<!-- |g_id| -->" href="?">x</a>', ["wrapper"], catalog, meanings).who).toBe("guest");
    expect(scopeOf("x", '<div class="a"><span class="m-<!-- |g_id| -->">x</span></div>', ["wrapper"], catalog, meanings).who).toBeUndefined();
  });
  it("a block with a spot of its own stays home and is not copied", () => {
    expect(scopeOf("x", "<div>{{slot:links}}</div>", ["wrapper"], catalog, meanings)).toMatchObject({ fits: ["wrapper"], copyable: false });
  });
});
