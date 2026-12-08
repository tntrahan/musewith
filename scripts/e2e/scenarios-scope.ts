// Acceptance scenarios S21 to S24 (free placement plan, section 7): pieces go wherever their
// macros work, with copies (F4).

import { renderJcinkSkin } from "../../src/render/jcink";
import { themeSpecSchema } from "../../src/spec/schema";
import { BASE, canon, diff, expectEqual, ids, pieceOf, type Builder, type Scenario, type Spec } from "./harness";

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
    name: "The login link sits in the header, the top bar and the left zone, and the paid skin prints three",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await viewer(b, "guest");
      // A copy beside the top bar's own link, with Ctrl+D.
      await b.select("navigation/guest/login");
      await b.page.keyboard.press("Control+d");
      await b.settle();
      let s = await b.spec();
      expectEqual("top bar after Ctrl+D", ids(s, "navigation", "guest"), ["login", "login~2", "register"]);
      // The copy moves into the header's name area.
      await b.dragPiece("navigation/guest/login~2", (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 }), "header/branding/search");
      await b.settle();
      // A third from Add pieces, into the empty left zone.
      await b.chipToSpot("Log in link (another)", "header/left");
      s = await b.spec();
      // Back to its own pieces, so the top bar's box is left out again.
      expectEqual("top bar", ids(s, "navigation", "guest"), null);
      expectEqual("header login", pieceOf(s, "header", "branding", "login~2")?.entry, "login");
      expectEqual("left zone", ids(s, "header", "left"), ["login~3"]);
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
    name: "The viewer's picture sits in the top bar, the header and the left zone",
    seed: structuredClone(BASE.spec),
    async run(b) {
      const add = async (to: () => Promise<{ x: number; y: number }>, label: string) => b.chip(label, to);
      const center = (address: string) => async () => {
        const r = await b.rectOf(address);
        return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
      };
      // The first menu link that shows at this width.
      let first = "";
      for (const a of await b.pieces("navigation/")) if (!first && (await b.rectOf(a)).w > 0) first = a;
      await add(center(first), "Your picture (menu)");
      await add(center("header/branding/search"), "Your picture (menu) (another)");
      await b.chipToSpot("Your picture (menu) (another)", "header/left");
      const s = await b.spec();
      const nav = first.split("/")[1]!;
      const where = [ids(s, "navigation", nav), ids(s, "header", "branding"), ids(s, "header", "left")].map((l) => (l ?? []).filter((id) => id.startsWith("myavatar")));
      expectEqual("pictures by spot", where, [["myavatar"], ["myavatar~2"], ["myavatar~3"]]);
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
      await b.dragToSpot("postRow/mini/name", "postRow/head");
      await b.settle();
      const s = await b.spec();
      expectEqual("post header holds the name", (ids(s, "postRow", "head") ?? []).includes("name"), true);
      expectEqual("mini profile lost it", (ids(s, "postRow", "mini") ?? []).includes("name"), false);
      if (!(await b.pieces("postRow/head/name")).length) throw new Error("the name does not show in the post header");
      await b.undoAll(1);
    },
  },
];
