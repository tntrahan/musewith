// Acceptance scenario S33 (free placement plan, section 7): the full style set (F7). The buyer
// styles a post in the Style card, and the paid skin prints the same CSS the preview shows.

import { renderJcinkSkin } from "../../src/render/jcink";
import { parseThemeSpec } from "../../src/spec/schema";
import { BASE, canon, expectEqual, type Builder, type Scenario } from "./harness";

const IMG = "https://files.jcink.net/uploads/sample/paper.png";

// The Style card's controls, by the words on their row. Web Awesome controls take their value
// and fire change, the way a pick or a typed number does.
const row = (label: string) => `.tune-inspect .tune-row[data-find="${label}"]`;
async function pick(b: Builder, label: string, value: string): Promise<void> {
  await b.page.locator(`${row(label)} wa-select`).first().evaluate((s, v) => {
    (s as HTMLElement & { value: string }).value = v;
    s.dispatchEvent(new Event("change", { bubbles: true }));
  }, value);
  await b.settle();
}
async function type(b: Builder, label: string, value: number | string): Promise<void> {
  const box = b.page.locator(`${row(label)} input.tune-num, ${row(label)} input.tune-text`).first();
  await box.evaluate((i, v) => {
    (i as HTMLInputElement).value = v;
    i.dispatchEvent(new Event("change", { bubbles: true }));
  }, String(value));
  await b.settle();
}
async function flip(b: Builder, label: string, on: boolean): Promise<void> {
  await b.page.locator(`${row(label)} wa-switch`).first().evaluate((c, v) => {
    const sw = c as HTMLElement & { checked: boolean };
    if (sw.checked === v) return;
    sw.checked = v;
    sw.dispatchEvent(new Event("change", { bubbles: true }));
  }, on);
  await b.settle();
}
async function press(b: Builder, words: string): Promise<void> {
  await b.page.locator(`.tune-inspect button:has-text("${words}")`).first().evaluate((x) => (x as HTMLElement).click());
  await b.settle();
}

export const STYLE: Scenario[] = [
  {
    id: "S33",
    name: "Style the post: a dashed 3 px left border only, corners 24 and 0, a shadow falling at 135 degrees, a gradient over a picture. The paid skin's CSS matches",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await b.page.click('.pv-framebar button[data-page="topic"], .pv-tools button[data-page="topic"]');
      await b.settle();
      // The post: the box around its words (it holds the quick-edit block).
      const { frame, x, y, scale } = await b.frame();
      const at = await frame.evaluate(() => {
        const edit = document.querySelector('[id^="pid_"]');
        if (!edit) return null;
        edit.scrollIntoView({ block: "center" });
        const r = edit.getBoundingClientRect();
        return { x: r.left + Math.min(20, r.width / 2), y: r.top + Math.min(10, r.height / 2) };
      });
      if (!at) throw new Error("no post on the topic page");
      await b.page.waitForTimeout(150);
      await b.page.mouse.click(x + at.x * scale, y + at.y * scale);
      await b.page.waitForTimeout(150);
      const ref = await b.selRef();
      if (!ref.startsWith("a:")) throw new Error(`the click selected no element (${ref})`);
      const address = ref.slice(2);
      await b.page.click("#tune-tab-style");

      // Border: the left side only.
      await flip(b, "Same on every side", false);
      await pick(b, "Left border", "dashed");
      await type(b, "Left border width", 3);
      // Corners one by one.
      await flip(b, "Same on every corner", false);
      for (const [label, v] of [["Top left", 24], ["Top right", 0], ["Bottom right", 24], ["Bottom left", 0]] as const) await type(b, label, v);
      // A shadow, turned with the dial's arrow keys from straight down (90) to 135.
      await pick(b, "Shadow", "own");
      await b.page.locator("wa-details.tune-inspect-group", { has: b.page.locator(".tune-dial") }).evaluate((d) => ((d as HTMLElement & { open: boolean }).open = true));
      await b.page.focus(".tune-inspect .tune-dial");
      for (let i = 0; i < 9; i++) await b.page.keyboard.press("ArrowRight");
      await b.settle();
      await type(b, "Distance", 8);
      await type(b, "Softness", 12);
      // Fill: a gradient over a picture.
      await press(b, "Add a gradient");
      await press(b, "Add a picture");
      await type(b, "Picture address", IMG);

      const s = await b.spec();
      const mine = (s as unknown as { tokens: { elements?: Record<string, Record<string, unknown>> } }).tokens.elements?.[address];
      if (!mine) throw new Error(`no style saved for ${address}`);
      expectEqual("borders", mine.borders, { left: { width: 3, style: "dashed", color: "border" } });
      expectEqual("corners", mine.corners, { tl: 24, tr: 0, br: 24, bl: 0 });
      const sh = (mine.shadows as { angle: number; distance: number; blur: number }[] | undefined)?.map((x) => [x.angle, x.distance, x.blur]);
      expectEqual("shadow", sh, [[135, 8, 12]]);
      const layers = (mine.fill as { layers?: { kind: string; url?: string }[] } | undefined)?.layers?.map((l) => l.kind + (l.url ? ` ${l.url}` : ""));
      expectEqual("fill layers, top first", layers, ["gradient", `image ${IMG}`]);

      // The preview draws it.
      const drawn = await (await b.frame()).frame.evaluate((a) => {
        const el = document.querySelector(`[data-mw-el="${a}"]`);
        if (!el) return null;
        const c = getComputedStyle(el);
        return { left: `${c.borderLeftWidth} ${c.borderLeftStyle}`, top: c.borderTopStyle, tl: c.borderTopLeftRadius, tr: c.borderTopRightRadius, shadow: c.boxShadow, image: c.backgroundImage };
      }, address);
      if (!drawn) throw new Error(`${address} is not in the preview`);
      expectEqual("left border", drawn.left, "3px dashed");
      expectEqual("no top border style of ours", drawn.top === "dashed", false);
      expectEqual("corners", [drawn.tl, drawn.tr], ["24px", "0px"]);
      if (!/-5\.6\dpx 5\.6\dpx 12px/.test(drawn.shadow)) throw new Error(`shadow drawn: ${drawn.shadow}`);
      if (!/linear-gradient[\s\S]*url\("https:\/\/files\.jcink\.net/.test(drawn.image)) throw new Error(`fill drawn: ${drawn.image}`);

      // The paid skin prints the same rule.
      const paid = renderJcinkSkin(parseThemeSpec(s)).skin.stylesheet;
      const rule = paid.slice(paid.indexOf(`[data-mw-el="${address}"] {`)).split("}\n")[0]!;
      for (const want of ["border-left: 3px dashed var(--color-border) !important;", "border-top-left-radius: 24px !important;", "border-top-right-radius: 0px !important;", "box-shadow: -5.66px 5.66px 12px rgba(0, 0, 0, 0.2) !important;", `url("${IMG}")`])
        if (!rule.includes(want)) throw new Error(`the paid skin's rule lacks ${want}:\n${rule}`);

      // Back to the layout's own look.
      await press(b, "Use the layout's own look for this element");
      const back = await b.spec();
      if (canon(back) !== canon(b.start)) throw new Error("the reset left a style behind");
    },
  },
];
