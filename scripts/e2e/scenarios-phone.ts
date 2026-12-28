// Acceptance scenario S35 (free placement plan, section 7): phone editing (F9, plan 5.8).
// At 375 px the builder runs the frame in pick mode: a tap selects, nothing drags or resizes.
// The Style card still works, and the Layers list hides a piece on phones and moves another up
// the phone stack. The phone view shows both. The desktop layout stays as it was.

import { renderJcinkSkin } from "../../src/render/jcink";
import { parseThemeSpec } from "../../src/spec/schema";
import { BASE, expectEqual, type Builder, type Scenario } from "./harness";

// Each address: how many copies show, and the first shown copy's order and top.
type Drawn = { showing: number; order: string; top: number };
async function drawn(b: Builder, addresses: string[]): Promise<Record<string, Drawn>> {
  const { frame } = await b.frame();
  return frame.evaluate((list) => {
    const out: Record<string, { showing: number; order: string; top: number }> = {};
    for (const a of list) {
      const all = [...document.querySelectorAll(`[data-mw-piece="${a}"]`)].filter((e) => getComputedStyle(e).display !== "none" && e.getBoundingClientRect().height > 0);
      const el = all[0];
      out[a] = { showing: all.length, order: el ? getComputedStyle(el).order : "", top: el ? el.getBoundingClientRect().top : -1 };
    }
    return out;
  }, addresses);
}

async function layersRow(b: Builder, piece: string, words: string): Promise<void> {
  await b.page.locator(`.tune-layers-row[data-piece="${piece}"] button`, { hasText: words }).first().evaluate((x) => (x as HTMLElement).click());
  await b.settle();
}

export const PHONE: Scenario[] = [
  {
    id: "S35",
    name: "At 375 px: no drag and no resize handles. A tap selects. The Style card changes a color. Layers hides a piece on phones and moves another up. The phone view shows both. The desktop layout is unchanged",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await b.page.setViewportSize({ width: 375, height: 812 });
      await b.open(structuredClone(BASE.spec));
      const { frame } = await b.frame();
      expectEqual("frame mode", await frame.evaluate(() => (window as unknown as { __MW?: { mode: string } }).__MW?.mode), "pick");
      await b.page.evaluate(() => document.querySelector(".pv-fit")!.scrollIntoView({ block: "start" }));
      await b.page.waitForTimeout(300);

      // A tap selects the forum name. No handles and no move grip show.
      const r = await b.rectOf("index/c1/forumtitle");
      await b.page.mouse.click(r.x + 4, r.y + r.h / 2);
      await b.page.waitForTimeout(300);
      // A tap selects the deepest thing under it, like a click: with the real web fonts (CI) that
      // is the title's link. Step out to the piece, as the select helper does.
      if (!(await b.selRef())) throw new Error("a tap selected nothing");
      for (let i = 0; i < 6 && (await b.selRef()) !== "p:index/c1/forumtitle"; i++) {
        await b.page.keyboard.press("Escape");
        await b.page.waitForTimeout(120);
      }
      expectEqual("selected", await b.selRef(), "p:index/c1/forumtitle");
      const tools = await (await b.frame()).frame.evaluate(() => {
        const root = document.querySelector("mw-overlay")!.shadowRoot!;
        const move = root.getElementById("move");
        return { handles: [...root.querySelectorAll(".h")].filter((e) => getComputedStyle(e).display !== "none").length, move: !!move && getComputedStyle(move).display !== "none" };
      });
      expectEqual("handles and move grip on a phone", tools, { handles: 0, move: false });

      // The Style card changes its color.
      await b.page.locator("#tune-tab-style").evaluate((t) => (t as HTMLElement).click());
      await b.page.locator('.tune-inspect .tune-row[data-find="Text color"] wa-select').first().evaluate((s) => {
        (s as HTMLElement & { value: string }).value = "accent";
        s.dispatchEvent(new Event("change", { bubbles: true }));
      });
      await b.settle();
      let s = await b.spec();
      const styled = Object.values((s as unknown as { tokens: { elements?: Record<string, { color?: unknown }> } }).tokens.elements ?? {}).filter((x) => x.color === "accent");
      expectEqual("one element in the accent color", styled.length, 1);

      // Layers: hide the description on phones, move the last post up on phones.
      await b.page.locator("#tune-tab-layout").evaluate((t) => (t as HTMLElement).click());
      await layersRow(b, "index/c1/description", "Hide on phones");
      await layersRow(b, "index/c1/lastpost", "Phone ↑");
      s = await b.spec();
      // The forum row is a card (L4): its pieces keep their places, phone rules on top.
      const row = s.layout!.canvases![`${s.parts.index!.part}/c1`]!;
      const at = (id: string) => row.pieces.find((p) => p.id === id);
      expectEqual("description hidden on phones", at("description")?.phone?.hide, true);
      const seen = row.pieces.filter((p) => !p.hidden && !p.phone?.hide).sort((a, c) => a.frame.y - c.frame.y || a.frame.x - c.frame.x).map((p) => p.id);
      if (at("lastpost")?.phone?.order === undefined) throw new Error("the last post has no phone place");

      // The phone view shows both.
      const before = seen[seen.indexOf("lastpost") - 1]!;
      const ph = await drawn(b, ["index/c1/description", "index/c1/lastpost", `index/c1/${before}`]);
      expectEqual("descriptions showing on a phone", ph["index/c1/description"]!.showing, 0);
      if (!(ph["index/c1/lastpost"]!.top < ph[`index/c1/${before}`]!.top)) throw new Error(`the last post is not above ${before} on a phone: ${JSON.stringify(ph)}`);

      // The desktop layout, on a computer screen, is unchanged. (On a phone's own screen the
      // skin's max-device-width rules keep the phone layout, as on a real phone.)
      await b.page.setViewportSize({ width: 1440, height: 900 });
      await b.page.locator('[data-width="desktop"]').first().evaluate((x) => (x as HTMLElement).click());
      await b.settle();
      const desk = await drawn(b, ["index/c1/description", "index/c1/lastpost"]);
      if (!desk["index/c1/description"]!.showing) throw new Error("the description hides on the desktop too");
      expectEqual("no phone order on the desktop", desk["index/c1/lastpost"]!.order, "0");

      // The paid skin from the same spec passes every hard check and carries the phone rules.
      const out = renderJcinkSkin(parseThemeSpec(s));
      expectEqual("hard issues", out.issues.filter((i) => i.severity === "hard").map((i) => i.message), []);
      const tpl = out.skin.templates.map(([, h]) => h).join("\n");
      if (!tpl.includes('data-mw-phone="hide"') || !/--mw-pr: ?\d/.test(tpl)) throw new Error("the paid skin lacks the phone rules");
    },
  },
];
