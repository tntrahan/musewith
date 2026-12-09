// Acceptance scenarios N1 to N8: the navigation bar as a canvas (canvas zones plan, L1,
// docs/editor-plan-canvas-zones.md, "L1 detail"). Written before the code, so they fail until L1a
// lands. Navigation pieces are navigation/main/<id>, the bar's grid canvas:navigation/main.

import { renderJcinkSkin } from "../../src/render/jcink";
import { themeSpecSchema } from "../../src/spec/schema";
import { BASE, canon, diff, expectEqual, onCanvas, canvasOf, type Builder, type Scenario, type Spec } from "./harness";

const NAV = (id: string) => `navigation/main/${id}`;
const mid = (r: { x: number; y: number; w: number; h: number }) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });

async function viewer(b: Builder, who: "guest" | "member"): Promise<void> {
  await b.page.click(`button[data-viewer="${who}"]`);
  await b.settle();
}

async function width(b: Builder, w: "phone" | "desktop"): Promise<void> {
  await b.page.locator(`[data-width="${w}"]`).first().evaluate((x) => (x as HTMLElement).click());
  await b.settle();
}

// Words of every link the phone menu shows to the viewer on screen, in order.
async function phoneMenu(b: Builder): Promise<string[]> {
  const { frame } = await b.frame();
  return frame.evaluate(() => {
    const menu = document.querySelector("[data-mw-phonemenu]");
    if (!menu) return ["(no phone menu)"];
    return [...menu.querySelectorAll("a")]
      .filter((a) => {
        for (let e: Element | null = a; e && e !== menu; e = e.parentElement) if (getComputedStyle(e).display === "none") return false;
        return true;
      })
      .map((a) => (a.textContent ?? "").replace(/\s+/g, " ").trim())
      .filter(Boolean);
  });
}

const DROPDOWN: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.navigation = { part: "navigation.dropdown", modifiers: {} } as Spec["parts"][string];
  return s;
})();

export const NAVS: Scenario[] = [
  {
    id: "N1",
    name: "A menu link dragged along the bar keeps its size and lands where it shows",
    seed: structuredClone(BASE.spec),
    async run(b) {
      const home = await b.rectOf(NAV("home"));
      const bar = await b.rectOf("canvas:navigation/main");
      await b.dragPiece(NAV("home"), () => ({ x: bar.x + bar.w * 0.7, y: mid(home).y }), NAV("home"));
      const now = await b.rectOf(NAV("home"));
      if (Math.abs(now.w - home.w) > 2 || Math.abs(now.h - home.h) > 2) throw new Error(`the link changed size: ${JSON.stringify(home)} to ${JSON.stringify(now)}`);
      if (now.x < bar.x + bar.w * 0.5) throw new Error("the link did not move right");
      if (!onCanvas(await b.spec(), "navigation", "home")) throw new Error("the bar has no canvas after the drag");
      await b.undoAll(1);
    },
  },
  {
    id: "N2",
    name: "A link moves from the bar onto the header canvas and back, keeping its id",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await b.dragPiece(NAV("members"), (r) => ({ x: r.x + r.w + 60, y: r.y + r.h / 2 }), "header/main/search");
      let s = await b.spec();
      if (!onCanvas(s, "header", "members")) throw new Error("Members is not on the header");
      if (onCanvas(s, "navigation", "members") && !onCanvas(s, "navigation", "members")!.hidden) throw new Error("Members is still on the bar");
      const bar = await b.rectOf("canvas:navigation/main");
      await b.dragPiece("header/main/members", () => ({ x: bar.x + bar.w * 0.4, y: bar.y + bar.h / 2 }), "canvas:navigation/main");
      s = await b.spec();
      if (!onCanvas(s, "navigation", "members")) throw new Error("Members did not come back to the bar");
      await b.undoAll(2);
    },
  },
  {
    id: "N3",
    name: "Guest and member pieces share cells; each viewer sees only its own, and layer buttons count only those",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await viewer(b, "guest");
      const login = await b.rectOf(NAV("login"));
      await viewer(b, "member");
      // The logout link onto the spot the guest's login link takes.
      await b.dragPiece(NAV("logout"), () => mid(login), NAV("logout"));
      const s = await b.spec();
      expectEqual("logout shows to", onCanvas(s, "navigation", "logout")?.who, "member");
      expectEqual("login shows to", onCanvas(s, "navigation", "login")?.who, "guest");
      await b.select(NAV("logout"));
      const dim = await (await b.frame()).frame.evaluate(() => {
        const r = document.querySelector("mw-overlay")!.shadowRoot!;
        return (r.getElementById("forward") as HTMLButtonElement).disabled && (r.getElementById("backward") as HTMLButtonElement).disabled;
      });
      expectEqual("layer buttons dimmed (no member piece overlaps)", dim, true);
      await viewer(b, "guest");
      const shown = await b.rectOf(NAV("logout")).catch(() => ({ w: 0, h: 0 }));
      expectEqual("logout hidden from guests", shown.w * shown.h, 0);
      await viewer(b, "member");
      await b.undoAll(1);
    },
  },
  {
    id: "N4",
    name: "A guest's bar is no taller than its lowest guest piece",
    seed: structuredClone(BASE.spec),
    async run(b) {
      const bar0 = await b.rectOf("canvas:navigation/main");
      // A member link far below the rest makes the member bar taller.
      await b.dragPiece(NAV("settings"), () => ({ x: bar0.x + 40, y: bar0.y + bar0.h + 40 }), "canvas:navigation/main");
      const member = await b.rectOf("canvas:navigation/main");
      if (member.h < bar0.h + 20) throw new Error("the member bar did not grow");
      await viewer(b, "guest");
      const guest = await b.rectOf("canvas:navigation/main");
      if (guest.h > bar0.h + 2) throw new Error(`the guest bar grew from ${bar0.h} to ${guest.h}`);
      await viewer(b, "member");
      await b.undoAll(1);
    },
  },
  {
    id: "N5",
    name: "The phone menu follows the bar: an added, a deleted and a renamed link, as member and guest",
    seed: structuredClone(BASE.spec),
    async run(b) {
      await b.chip("Link", async () => {
        const r = await b.rectOf(NAV("help"));
        return { x: r.x + r.w + 30, y: r.y + r.h / 2 };
      });
      await b.select(NAV("active"));
      await b.tool("trash");
      await b.settle();
      const s = await b.spec();
      const added = canvasOf(s, "navigation")!.pieces.find((p) => /^c\d+$/.test(p.id));
      if (!added) throw new Error("the new link is not on the bar");
      await width(b, "phone");
      const member = await phoneMenu(b);
      if (member.some((w) => /Active Topics/i.test(w))) throw new Error(`the phone menu still lists Active Topics: ${member.join(", ")}`);
      if (!member.some((w) => w === "Home")) throw new Error(`the phone menu lost Home: ${member.join(", ")}`);
      if (member.length < 3) throw new Error(`the phone menu is short: ${member.join(", ")}`);
      await viewer(b, "guest");
      const guest = await phoneMenu(b);
      if (!guest.some((w) => /Log ?in/i.test(w))) throw new Error(`guests see no log in link: ${guest.join(", ")}`);
      if (guest.some((w) => /Logout|Log out/i.test(w))) throw new Error(`guests see the logout link: ${guest.join(", ")}`);
      await viewer(b, "member");
      await width(b, "desktop");
      await b.undoAll(2);
    },
  },
  {
    id: "N6",
    name: "A dropdown's link dragged onto the bar and back into its menu keeps its id",
    seed: DROPDOWN,
    async run(b) {
      // Open the Board menu so its links show.
      const { frame } = await b.frame();
      await frame.evaluate(() => (document.querySelector(".mnd-menus button") as HTMLElement | null)?.click());
      await b.settle();
      const bar = await b.rectOf("canvas:navigation/main");
      await b.dragPiece("navigation/board/active", () => ({ x: bar.x + bar.w * 0.55, y: bar.y + bar.h / 2 }), "canvas:navigation/main");
      let s = await b.spec();
      if (!onCanvas(s, "navigation", "active")) throw new Error("Active Topics is not on the bar");
      await b.undo();
      s = await b.spec();
      if (canon(s) !== canon(b.start)) throw new Error(`Undo left changes: ${diff(s, b.start)}`);
    },
  },
  {
    id: "N7",
    name: "The breadcrumb stays under the bar, off the canvas, after the bar changes",
    seed: structuredClone(BASE.spec),
    async run(b) {
      const bar = await b.rectOf("canvas:navigation/main");
      await b.dragPiece(NAV("home"), () => ({ x: bar.x + bar.w * 0.8, y: bar.y + bar.h / 2 }), NAV("home"));
      const out = await (await b.frame()).frame.evaluate(() => {
        const nav = document.querySelector("#navi");
        const canvas = document.querySelector('[data-mw-canvas="navigation/main"]');
        return { found: !!nav, inside: !!nav && !!canvas && canvas.contains(nav), piece: !!nav?.closest("[data-mw-piece]") };
      });
      expectEqual("breadcrumb", out, { found: true, inside: false, piece: false });
      await b.undoAll(1);
    },
  },
  {
    id: "N8",
    name: "The paid skin from a changed bar passes every hard check and keeps the breadcrumb and Jcink's classes",
    seed: structuredClone(BASE.spec),
    async run(b) {
      const bar = await b.rectOf("canvas:navigation/main");
      await b.dragPiece(NAV("help"), () => ({ x: bar.x + bar.w * 0.3, y: bar.y + bar.h / 2 }), NAV("help"));
      const s = await b.spec();
      const paid = renderJcinkSkin(themeSpecSchema.parse(s) as never);
      const hard = paid.issues.filter((i) => i.severity === "hard");
      if (hard.length) throw new Error(`paid skin hard issues: ${hard.map((i) => i.message).join("; ")}`);
      const w = paid.skin.wrapper;
      if (!w.includes("<% NAVIGATION %>")) throw new Error("the paid wrapper lost the breadcrumb");
      if (!/data-mw-g="<!-- \|g_id\| -->"/.test(w)) throw new Error("the bar has no per-viewer height mark");
      if (!/class="mw-cv-who g-<!-- \|g_id\| -->"/.test(w)) throw new Error("guest pieces have no who wrapper");
      await b.undoAll(1);
    },
  },
];
