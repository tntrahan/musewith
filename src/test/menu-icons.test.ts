// Menu icons (CLAUDE.md section 13): off by default, marks only when on, preview equals paid.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { renderJcinkSkin } from "../render/jcink";
import { tokensToCss } from "../render/tokens";
import { parseThemeSpec, type ThemeSpec } from "../spec/schema";
import { MENU_ICON_PATHS } from "../render/menu-icon-paths";
import { markIcon } from "../render/menu-icons";

const load = (f: string) => JSON.parse(fs.readFileSync(`library/specs/${f}`, "utf8")) as ThemeSpec;
const specs = fs.readdirSync("library/specs").filter((f) => f.endsWith(".json"));

describe("menu icons", () => {
  it("leaves every skin as it was while icons are off", () => {
    for (const f of specs) {
      const r = renderJcinkSkin(load(f));
      expect(r.skin.wrapper, f).not.toMatch(/data-mw-(icon|badge)/);
      expect(tokensToCss(parseThemeSpec(load(f))), f).not.toContain("--mw-ic");
    }
  });

  it("marks every menu link and draws its icon when on", () => {
    const kinds = new Set<string>();
    for (const f of specs) {
      const s = load(f);
      s.tokens.menuIcons = { show: "icons", tile: "round" };
      const r = renderJcinkSkin(s);
      for (const m of r.skin.wrapper.matchAll(/<a data-mw-icon="([\w-]+)"/g)) kinds.add(m[1]!);
      expect(r.issues.filter((i) => i.severity !== "soft" && i.severity !== "advice"), f).toEqual([]);
    }
    // Every menu's own links carry their kind, and no kind lacks an icon.
    for (const k of ["home", "members", "messages", "logout", "login", "register"]) expect(kinds.has(k), k).toBe(true);
    for (const k of kinds) expect(MENU_ICON_PATHS[k], k).toBeTruthy();
    const css = tokensToCss(parseThemeSpec({ ...load("foundation.json"), tokens: { ...load("foundation.json").tokens, menuIcons: { show: "icons", tile: "round" } } }));
    expect(css).toContain('[data-mw-icon="messages"] {\n  --mw-ic: url("data:image/svg+xml,');
    expect(css).toContain("font-size: 0 !important;");
    expect(css).toMatch(/\[data-mw-icon\] > \[data-mw-badge\] \{\n  position: absolute/);
  });

  it("marks only links", () => {
    expect(markIcon('<a href="/">Home</a>', "home")).toBe('<a data-mw-icon="home" href="/">Home</a>');
    expect(markIcon('<div class="x"><a href="/">Home</a></div>', "home")).toBe('<div class="x"><a href="/">Home</a></div>');
    expect(markIcon('<a href="/">Name</a>', "boardname")).toBe('<a href="/">Name</a>');
    expect(markIcon('<a href="/m">Messages <span class="b nm-<!-- |new_msg| -->">3</span></a>', "messages")).toBe('<a data-mw-icon="messages" href="/m">Messages <span data-mw-badge class="b nm-<!-- |new_msg| -->">3</span></a>');
  });

  it("refuses sizes past the range", () => {
    const s = load("foundation.json");
    expect(() => parseThemeSpec({ ...s, tokens: { ...s.tokens, menuIcons: { show: "both", tile: "none", size: 60 } } })).toThrow();
  });
});
