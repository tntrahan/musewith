// Acceptance scenarios S21 to S24 (free placement plan, section 7): pieces go wherever their
// macros work, with copies (F4).

import { renderJcinkSkin } from "../../src/render/jcink";
import { themeSpecSchema } from "../../src/spec/schema";
import { BASE, canon, canvasOf, diff, expectEqual, ids, type Builder, type Scenario, type Spec } from "./harness";

// The header canvas pieces whose kind matches.
const onHeader = (s: Spec, kind: RegExp): string[] => (canvasOf(s, "header")?.pieces ?? []).filter((p) => kind.test(typeof p.entry === "string" ? p.entry : String((p.entry as { kind?: string })?.kind))).map((p) => p.id);

// The red refusal tag the overlay shows while a drag hovers a box that can't take the piece.
async function refusal(b: Builder): Promise<string | null> {
  const { frame } = await b.frame();
  return frame.evaluate(() => {
    const el = document.querySelector("mw-overlay")?.shadowRoot?.getElementById("refused");
    return el && getComputedStyle(el).display !== "none" ? (el.textContent ?? "") : null;
  });
}

// Shows a page of the sample board and waits for it.
async function show(b: Builder, page: string): Promise<void> {
  await b.page.click(`.pv-framebar button[data-page="${page}"], .pv-tools button[data-page="${page}"]`);
  await b.settle();
}

async function viewer(b: Builder, who: "guest" | "member"): Promise<void> {
  await b.page.click(`button[data-viewer="${who}"]`);
  await b.settle();
}

// A drag that must be refused over `over`: the tag says `words`, and release changes nothing.
async function refused(b: Builder, piece: string, over: string, words: string): Promise<void> {
  let seen: string | null = null;
  await b.dragPiece(piece, (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), over, async () => {
    await b.page.waitForTimeout(150);
    seen = await refusal(b);
  });
  await b.settle();
  expectEqual(`refusal over ${over}`, seen, words);
  const now = await b.spec();
  if (canon(now) !== canon(b.start)) throw new Error(`a refused drop changed the spec: ${diff(now, b.start)}`);
}

const seeded = (boxes: Record<string, unknown>): Spec => {
  const s = structuredClone(BASE.spec);
  s.layout = { boxes: { ...(s.layout?.boxes ?? {}), ...(boxes as NonNullable<Spec["layout"]>["boxes"]) } };
  return s;
};

export const SCOPE: Scenario[] = [
  {
    id: "S21",
    name: "The login link sits in the top bar and twice on the header, and the paid skin prints three",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await viewer(b, "guest");
      // A copy beside the top bar's own link, with Ctrl+D.
      await b.select("navigation/main/login");
      await b.page.keyboard.press("Control+d");
      await b.settle();
      let s = await b.spec();
      const onBar = (sp: Spec) => (canvasOf(sp, "navigation")?.pieces ?? []).filter((p) => /^login(~\d+)?$/.test(p.id)).map((p) => p.id).sort();
      expectEqual("top bar after Ctrl+D", onBar(s), ["login", "login~2"]);
      // The copy moves onto the header, over the search bar.
      await b.dragPiece("navigation/main/login~2", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), "header/main/search");
      await b.settle();
      // A third from Add pieces, onto the header right of the board name.
      await b.chip("Log in link (another)", async () => {
        const r = await b.rectOf("header/main/boardname");
        return { x: r.x + r.w + 40, y: r.y + r.h / 2 };
      });
      s = await b.spec();
      // The copy left the bar for the header.
      expectEqual("top bar", onBar(s), ["login"]);
      expectEqual("login links on the header", onHeader(s, /^login$/).length, 2);
      expectEqual("three login links on the page", (await b.pieces("")).filter((a) => /\/login(~\d+)?$/.test(a)).length, 3);
      const paid = renderJcinkSkin(themeSpecSchema.parse(s) as never);
      const hard = paid.issues.filter((i) => i.severity === "hard");
      if (hard.length) throw new Error(`paid skin hard issues: ${hard.map((i) => i.message).join("; ")}`);
      // The base wrapper has login links of its own (the phone bar), so count the two added ones.
      const count = (w: string) => (w.match(/act=Login&CODE=00/g) ?? []).length;
      const before = count(renderJcinkSkin(themeSpecSchema.parse(b.start) as never).skin.wrapper);
      expectEqual("login links added to the paid wrapper", count(paid.skin.wrapper) - before, 2);
      await b.undoAll(3);
    },
  },
  {
    id: "S22",
    name: "The viewer's picture sits in the top bar and twice on the header",
    seed: structuredClone(BASE.spec),
    async run(b) {
      const add = async (to: () => Promise<{ x: number; y: number }>, label: string | RegExp) => b.chip(label, to);
      const center = (address: string) => async () => {
        const r = await b.rectOf(address);
        return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
      };
      // The first menu link that shows at this width.
      let first = "";
      for (const a of await b.pieces("navigation/")) if (!first && (await b.rectOf(a)).w > 0) first = a;
      await add(center(first), /^Your picture \(menu\)/);
      await add(center("header/main/search"), /^Your picture \(menu\)/);
      await add(async () => {
        const r = await b.rectOf("header/main/boardname");
        return { x: r.x + r.w + 40, y: r.y + r.h / 2 };
      }, /^Your picture \(menu\)/);
      const s = await b.spec();
      expectEqual("a picture in the top bar", (canvasOf(s, "navigation")?.pieces ?? []).filter((p) => p.id.startsWith("myavatar")).length, 1);
      expectEqual("pictures on the header", onHeader(s, /^myavatar$/).length, 2);
      expectEqual("three pictures on the page", (await b.pieces("")).filter((a) => /\/myavatar(~\d+)?$/.test(a)).length, 3);
      await b.undoAll(3);
    },
  },
  {
    id: "S23",
    name: "A forum title over the board stats says why it can't go there, and release cancels",
    seed: structuredClone(BASE.spec),
    async run(b) {
      const stats = (await b.pieces("boardStats/"))[0];
      if (!stats) throw new Error("no board stats piece on the index");
      await refused(b, "index/row/forumtitle", stats, "Can't go here. This piece shows forum details.");
      await refused(b, "index/head/cattitle", "index/row/forumtitle", "Can't go here. This piece shows category details.");
      await refused(b, "index/row/lastpost", "index/head/cattitle", "Can't go here. This piece shows forum details.");
    },
  },
  {
    id: "S24",
    name: "The poster's name moves from the mini profile into the post header",
    seed: seeded({
      // The post header starts empty (its portrait shows on phones only).
      "slot:postRow.foundation/head": { pieces: [] },
      "slot:postRow.foundation/mini": { pieces: ["portrait", "name", "fields", "links", "stats"].map((k) => ({ id: k, entry: k })) },
    }),
    async run(b) {
      await show(b, "topic");
      // The post header is the card's top bar since L2: drop on its free left side.
      await b.dragPiece("postRow/mini/name", (r) => ({ x: r.x + r.w * 0.25, y: r.y + r.h / 2 }), "canvas:postRow/top");
      await b.settle();
      const s = await b.spec();
      const top = s.layout?.canvases?.["postRow.foundation/top"]?.pieces ?? [];
      expectEqual("post header holds the name", top.some((p) => p.id === "name" && !p.hidden), true);
      expectEqual("mini profile lost it", (ids(s, "postRow", "mini") ?? []).includes("name"), false);
      if (!(await b.pieces("postRow/top/name")).length) throw new Error("the name does not show in the post header");
      await b.undoAll(1);
    },
  },
];
