// Acceptance scenarios S25 to S29 (free placement plan, section 7): every element can move within
// its macros' templates, keeps its look, and the Layers list follows the preview (F5).

import { BASE, expectEqual, type Builder, type Scenario, type Spec } from "./harness";

async function show(b: Builder, page: string): Promise<void> {
  await b.page.click(`.pv-framebar button[data-page="${page}"], .pv-tools button[data-page="${page}"]`);
  await b.settle();
}

// How an element looks: its color, font and size, by attribute and value.
async function lookOf(b: Builder, attr: string, value: string): Promise<string> {
  const { frame } = await b.frame();
  return frame.evaluate(([a, v]) => {
    const el = [...document.querySelectorAll(`[${a}]`)].find((e) => e.getAttribute(a!) === v);
    if (!el) return "missing";
    const s = getComputedStyle(el);
    return `${s.color} ${s.fontFamily} ${s.fontSize} ${s.fontWeight}`;
  }, [attr, value]);
}

// Every box holding a piece with this id, by box key.
const boxesWith = (s: Spec, id: string) => Object.entries(s.layout?.boxes ?? {}).filter(([, a]) => a.pieces.some((p) => p.id === id && !p.hidden)).map(([k]) => k);

export const ELEMENTS: Scenario[] = [
  {
    id: "S25",
    name: "Inside the forum row, the forum description moves below the subforums and keeps its look",
    // Lined up, so the drop shows an insertion bar (placed freely, it would land over the subforums).
    seed: (() => {
      const sp = structuredClone(BASE.spec);
      const ids = ["forumtitle", "forumimage", "description", "subforums", "forumstats", "lastpost"];
      sp.layout = { boxes: { ...(sp.layout?.boxes ?? {}), [`slot:${sp.parts.index!.part}/row`]: { pieces: ids.map((k) => ({ id: k, entry: k })), lined: true } } };
      return sp;
    })(),
    async run(b) {
      const look = await lookOf(b, "data-mw-piece", "index/row/description");
      await b.dragPiece("index/row/description", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h - 2 }), "index/row/subforums");
      await b.settle();
      const s = await b.spec();
      const order = s.layout!.boxes[`slot:${s.parts.index!.part}/row`]!.pieces.map((p) => p.id);
      expectEqual("forum row order", order.indexOf("description") > order.indexOf("subforums"), true);
      // In every forum row showing both, the description now sits under the subforums.
      const { frame } = await b.frame();
      const rows = await frame.evaluate(() =>
        [...document.querySelectorAll('[data-mw-piece="index/row/description"]')].flatMap((d) => {
          const subs = d.parentElement?.querySelector(':scope > [data-mw-piece="index/row/subforums"]');
          const a = d.getBoundingClientRect();
          const c = subs?.getBoundingClientRect();
          return c && a.height > 0 && c.height > 0 ? [a.top >= c.bottom - 1] : [];
        }),
      );
      if (!rows.length || rows.includes(false)) throw new Error(`description under the subforums, per row: ${JSON.stringify(rows)}`);
      expectEqual("description look", await lookOf(b, "data-mw-piece", "index/row/description"), look);
      await b.undoAll(1);
    },
  },
  {
    id: "S26",
    name: "A template element of the post row moves into the mini profile and keeps its look",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await show(b, "topic");
      const group = "foundation-head-names@0.0"; // the poster's name
      const look = await lookOf(b, "data-mw-el", group);
      await b.dragEl(group, "postRow/mini/fields", (r) => ({ x: r.x + r.w / 2, y: r.y + 4 }));
      await b.settle();
      const s = await b.spec();
      // The mini profile is a canvas of its own (L2d): the element lands on it.
      expectEqual("boxes holding the group", boxesWith(s, `el:${group}`), []);
      expectEqual("the mini profile's canvas holds the group", (s.layout?.canvases?.[`${s.parts.postRow!.part}/mini`]?.pieces ?? []).some((p) => p.id === `el:${group}`), true);
      const { frame } = await b.frame();
      const inMini = await frame.evaluate((a) => !!document.querySelector(`.mini-profile [data-mw-el="${a}"], [data-mw-piece^="postRow/mini/"][data-mw-el="${a}"]`), group);
      expectEqual("the group shows in the mini profile", inMini, true);
      expectEqual("group look", await lookOf(b, "data-mw-el", group), look);
      await b.undoAll(1);
    },
  },
  {
    id: "S27",
    name: "A text box moves as one. Its inner icon has no move button",
    seed: structuredClone(BASE.spec),
    async run(b) {
      const link = "fh-quicklinks@0.1.0";
      await b.selectEl(`${link}.0`);
      expectEqual("move on the icon inside the link", await b.tool("move"), null);
      expectEqual("delete on the icon inside the link", await b.tool("trash"), null);
      await b.dragEl(link, "header/main/search", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }));
      await b.settle();
      const s = await b.spec();
      const pieces = (s.layout?.canvases?.[`${s.parts.header!.part}/main`]?.pieces ?? []).map((p) => p.id);
      expectEqual("the header canvas holds the link", pieces.includes(`el:${link}`), true);
      const { frame } = await b.frame();
      const whole = await frame.evaluate((a) => {
        const el = [...document.querySelectorAll(`[data-mw-el="${a}"]`)].find((e) => e.closest('[data-mw-piece^="header/main/el:"]'));
        return el ? `${!!el.querySelector("svg")} ${(el.textContent ?? "").trim()}` : "missing";
      }, link);
      expectEqual("the moved link keeps its icon and words", whole, "true Help");
      await b.undoAll(1);
    },
  },
  {
    id: "S28",
    name: "The quick-edit block and the permalink anchor can't be selected",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await show(b, "topic");
      const { frame, x, y, scale } = await b.frame();
      const found = await frame.evaluate(() => {
        const edit = document.querySelector('[id^="pid_"]');
        const anchor = document.querySelector('a[name^="entry"]');
        if (!edit || !anchor) return null;
        edit.scrollIntoView({ block: "center" });
        const r = edit.getBoundingClientRect();
        return { marked: edit.hasAttribute("data-mw-el") || anchor.hasAttribute("data-mw-el"), x: r.left + Math.min(20, r.width / 2), y: r.top + Math.min(10, r.height / 2) };
      });
      if (!found) throw new Error("no quick-edit block or permalink anchor on the topic page");
      expectEqual("required pieces carry an address", found.marked, false);
      await b.page.waitForTimeout(150);
      await b.page.mouse.click(x + found.x * scale, y + found.y * scale);
      await b.page.waitForTimeout(150);
      const sel = await b.selRef();
      const holds = await (await b.frame()).frame.evaluate((ref) => {
        const edit = document.querySelector('[id^="pid_"]')!;
        const el = ref.startsWith("a:") ? document.querySelector(`[data-mw-el="${ref.slice(2)}"]`) : null;
        return !!el && el !== edit && el.contains(edit);
      }, sel);
      expectEqual(`the click selects a box around the quick-edit block (${sel})`, holds, true);
    },
  },
  {
    id: "S29",
    name: "A row in the Layers list selects the same piece in the preview, and the reverse",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await show(b, "topic");
      await b.pick("postRow/mini/fields");
      const row = (key: string) => `.tune-inspect-layers li[data-piece="${key}"]`;
      await b.page.waitForSelector(row("postRow/mini/fields"));
      expectEqual("the picked piece's row is marked", await b.page.getAttribute(row("postRow/mini/fields"), "aria-selected"), "true");
      await b.page.click(`${row("postRow/mini/links")} button.tune-link`);
      await b.page.waitForTimeout(300);
      expectEqual("the preview selects the row's piece", await b.selRef(), "p:postRow/mini/links");
      await b.page.waitForSelector(`${row("postRow/mini/links")}[aria-selected=true]`);
    },
  },
];
