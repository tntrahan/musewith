// Acceptance scenarios N1 to N14: the navigation bar as a canvas (canvas zones plan, L1,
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

// Select a piece and press its delete button.
async function trash(b: Builder, address: string): Promise<void> {
  await b.select(address);
  const t = await b.tool("trash");
  if (!t) throw new Error(`no delete button on ${address}`);
  await b.page.mouse.click(t.x, t.y);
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

// Foundation's own header hides the top bar's board links (it shows its own), so the bar's
// scenarios run under the Slim header, where every link shows.
const BAR: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.header = { part: "header.slim", modifiers: {} } as Spec["parts"][string];
  return s;
})();

const DROPDOWN: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.navigation = { part: "navigation.dropdown", modifiers: {} } as Spec["parts"][string];
  return s;
})();

// The Jcink Default skin's account line and the No navigation bar's account line (L1a-2).
const LINE = (part: string): Spec => {
  const s = structuredClone(BASE.spec);
  s.parts.header = { part: "header.slim", modifiers: {} } as Spec["parts"][string];
  s.parts.navigation = { part, modifiers: {} } as Spec["parts"][string];
  return s;
};

// Drag Settings along the account line, then check guests still see only Log in and Register.
async function lineMoves(b: Builder): Promise<void> {
  const bar = await b.rectOf("canvas:navigation/main");
  const was = await b.rectOf(NAV("settings"));
  const to = was.x + was.w / 2 > bar.x + bar.w / 2 ? bar.x + bar.w * 0.25 : bar.x + bar.w * 0.75;
  await b.dragPiece(NAV("settings"), () => ({ x: to, y: was.y + was.h / 2 }), "canvas:navigation/main");
  const s = await b.spec();
  const p = onCanvas(s, "navigation", "settings");
  if (!p) throw new Error("Settings is not on the account line's canvas");
  expectEqual("Settings stays a member link", p.who, "member");
  const now = await b.rectOf(NAV("settings"));
  if (Math.abs(now.x + now.w / 2 - to) > bar.w * 0.1) throw new Error(`Settings landed at ${JSON.stringify(now)}, not near x ${to}`);
  await viewer(b, "guest");
  const words = await (await b.frame()).frame.evaluate(() =>
    [...document.querySelectorAll('[data-mw-canvas="navigation/main"] a')].filter((a) => (a as HTMLElement).offsetParent).map((a) => (a.textContent ?? "").trim()),
  );
  if (!words.some((w) => /Log ?in/i.test(w))) throw new Error(`guests see no log in link: ${words.join(", ")}`);
  if (words.some((w) => /Settings|Log ?out/i.test(w))) throw new Error(`guests see member links: ${words.join(", ")}`);
  await viewer(b, "member");
  await b.undoAll(1);
}

const CENTERED: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.navigation = { part: "navigation.centered", modifiers: {} } as Spec["parts"][string];
  return s;
})();

const TABBED: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.navigation = { part: "navigation.tabbed", modifiers: {} } as Spec["parts"][string];
  return s;
})();

const SIDEBAR: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.navigation = { part: "navigation.sidebar", modifiers: {} } as Spec["parts"][string];
  return s;
})();

const RAIL: Spec = (() => {
  const s = structuredClone(BASE.spec);
  s.parts.navigation = { part: "navigation.rail", modifiers: {} } as Spec["parts"][string];
  return s;
})();

export const NAVS: Scenario[] = [
  {
    id: "N1",
    name: "A menu link dragged along the bar keeps its size and lands where it shows",
    seed: BAR,
    async run(b) {
      const bar = await b.rectOf("canvas:navigation/main");
      // The first drag turns the bar into a canvas: the link takes whole columns.
      await b.dragPiece(NAV("home"), (r) => ({ x: r.x + r.w / 2 + 4, y: r.y + r.h / 2 }), NAV("home"));
      const home = await b.rectOf(NAV("home"));
      await b.dragPiece(NAV("home"), () => ({ x: bar.x + bar.w * 0.7, y: home.y + home.h / 2 }), NAV("home"));
      const now = await b.rectOf(NAV("home"));
      if (Math.abs(now.w - home.w) > 2 || Math.abs(now.h - home.h) > 2) throw new Error(`the link changed size: ${JSON.stringify(home)} to ${JSON.stringify(now)}`);
      if (now.x < bar.x + bar.w * 0.5) throw new Error("the link did not move right");
      if (!onCanvas(await b.spec(), "navigation", "home")) throw new Error("the bar has no canvas after the drag");
      await b.undoAll(2);
    },
  },
  {
    id: "N2",
    name: "A link moves from the bar onto the header canvas and back, keeping its id",
    seed: BAR,
    async run(b) {
      const head = await b.rectOf("canvas:header/main");
      await b.dragPiece(NAV("members"), () => ({ x: head.x + head.w * 0.8, y: head.y + head.h / 2 }), "canvas:header/main");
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
    seed: BAR,
    async run(b) {
      // The guest's log in link shares its cells with the member's account links.
      await viewer(b, "guest");
      const login = await b.rectOf(NAV("login"));
      await b.select(NAV("login"));
      const dim = await (await b.frame()).frame.evaluate(() => {
        const r = document.querySelector("mw-overlay")!.shadowRoot!;
        return [(r.getElementById("forward") as HTMLButtonElement).disabled, (r.getElementById("backward") as HTMLButtonElement).disabled];
      });
      expectEqual("layer buttons for the log in link (no guest piece overlaps it)", dim, [true, true]);
      // Moved, it keeps showing only to guests.
      await b.dragPiece(NAV("login"), (r) => ({ x: r.x + r.w / 2 - 60, y: r.y + r.h / 2 }), NAV("login"));
      const s = await b.spec();
      expectEqual("login shows to", onCanvas(s, "navigation", "login")?.who, "guest");
      expectEqual("logout shows to", onCanvas(s, "navigation", "logout")?.who, "member");
      await viewer(b, "member");
      const shown = (await b.pieces("navigation/main/")).includes(NAV("login")) ? await b.rectOf(NAV("login")) : { w: 0, h: 0 };
      expectEqual("login hidden from members", shown.w * shown.h, 0);
      if (login.w <= 0) throw new Error("the log in link did not show to guests");
      await viewer(b, "guest");
      await b.undoAll(1);
    },
  },
  {
    id: "N4",
    name: "A guest's bar is no taller than its lowest guest piece",
    seed: BAR,
    async run(b) {
      const bar0 = await b.rectOf("canvas:navigation/main");
      // A member link dropped on the bar's last row makes the member bar taller.
      await b.dragPiece(NAV("settings"), () => ({ x: bar0.x + 40, y: bar0.y + bar0.h - 4 }), "canvas:navigation/main");
      const member = await b.rectOf("canvas:navigation/main");
      if (member.h < bar0.h + 12) throw new Error(`the member bar did not grow: ${bar0.h} to ${member.h}`);
      await viewer(b, "guest");
      const guest = await b.rectOf("canvas:navigation/main");
      if (guest.h > bar0.h + 2) throw new Error(`the guest bar grew from ${bar0.h} to ${guest.h}`);
      await viewer(b, "member");
      await b.undoAll(1);
    },
  },
  {
    id: "N5",
    name: "The phone menu follows the bar: an added and a deleted link, as member and guest",
    seed: BAR,
    async run(b) {
      await trash(b, NAV("help"));
      await trash(b, NAV("active"));
      const bar = await b.rectOf("canvas:navigation/main");
      await b.chip(/^Active topics link/, async () => ({ x: bar.x + bar.w * 0.55, y: bar.y + bar.h - 10 }));
      const s = await b.spec();
      const added = canvasOf(s, "navigation")!.pieces.find((p) => (p.entry === "active" || p.id.startsWith("active")) && !p.hidden);
      if (!added) throw new Error("the added link is not on the bar");
      await width(b, "phone");
      const member = await phoneMenu(b);
      if (member.some((w) => /^Help$/i.test(w))) throw new Error(`the phone menu still lists Help: ${member.join(", ")}`);
      if (!member.some((w) => w === "Home")) throw new Error(`the phone menu lost Home: ${member.join(", ")}`);
      if (!member.some((w) => /Active Topics/i.test(w))) throw new Error(`the phone menu lacks the added link: ${member.join(", ")}`);
      if (member.length < 3) throw new Error(`the phone menu is short: ${member.join(", ")}`);
      await viewer(b, "guest");
      const guest = await phoneMenu(b);
      if (!guest.some((w) => /Log ?in/i.test(w))) throw new Error(`guests see no log in link: ${guest.join(", ")}`);
      if (guest.some((w) => /Logout|Log out/i.test(w))) throw new Error(`guests see the logout link: ${guest.join(", ")}`);
      await viewer(b, "member");
      await width(b, "desktop");
      await b.undoAll(3);
    },
  },
  {
    id: "N6",
    name: "A dropdown's link dragged onto the bar and back into its menu keeps its id",
    seed: DROPDOWN,
    async run(b) {
      // Open the Board menu so its links show.
      const { frame } = await b.frame();
      await frame.evaluate(() => {
        const d = document.querySelector('[data-mw-piece="navigation/main/boardmenu"]') as HTMLDetailsElement | null;
        if (d) d.open = true;
      });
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
    seed: BAR,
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
    seed: BAR,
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
  {
    id: "N9",
    name: "Jcink Default's account line: Settings moves along it, and guests still see only their links",
    seed: LINE("navigation.jcink"),
    run: lineMoves,
  },
  {
    id: "N10",
    name: "No navigation bar's account line: Settings moves along it, and guests still see only their links",
    seed: LINE("navigation.none"),
    run: lineMoves,
  },
  {
    id: "N11",
    name: "Centered bar: the Account menu moves along the bar as one piece and still opens with its links",
    seed: CENTERED,
    async run(b) {
      const bar = await b.rectOf("canvas:navigation/main");
      const was = await b.rectOf(NAV("account"));
      await b.dragPiece(NAV("account"), () => ({ x: bar.x + bar.w * 0.12, y: was.y + was.h / 2 }), "canvas:navigation/main");
      const s = await b.spec();
      if (!onCanvas(s, "navigation", "account")) throw new Error("the Account menu is not on the bar's canvas");
      if (onCanvas(s, "navigation", "settings")) throw new Error("the account menu's links went onto the canvas");
      const now = await b.rectOf(NAV("account"));
      if (now.x > was.x - bar.w * 0.2) throw new Error(`the Account menu did not move left: ${JSON.stringify(was)} to ${JSON.stringify(now)}`);
      const { frame } = await b.frame();
      const words = await frame.evaluate(() => {
        const d = document.querySelector('[data-mw-piece="navigation/main/account"]') as HTMLDetailsElement | null;
        if (!d) return ["(no account piece)"];
        d.open = true;
        return [...d.querySelectorAll("a")].filter((a) => (a as HTMLElement).offsetParent).map((a) => (a.textContent ?? "").trim());
      });
      if (!words.some((w) => /Settings/.test(w))) throw new Error(`the open menu shows ${words.join(", ")}`);
      await b.undoAll(1);
    },
  },
  {
    id: "N12",
    name: "Tabbed bar: the tabs move as one piece, and the Board panel still opens under the bar",
    seed: TABBED,
    async run(b) {
      const bar = await b.rectOf("canvas:navigation/main");
      const was = await b.rectOf(NAV("tabs"));
      await b.dragPiece(NAV("tabs"), () => ({ x: bar.x + bar.w * 0.7, y: was.y + was.h / 2 }), "canvas:navigation/main");
      if (!onCanvas(await b.spec(), "navigation", "tabs")) throw new Error("the tabs are not on the bar's canvas");
      const now = await b.rectOf(NAV("tabs"));
      if (now.x < was.x + bar.w * 0.1) throw new Error(`the tabs did not move right: ${JSON.stringify(was)} to ${JSON.stringify(now)}`);
      const { frame } = await b.frame();
      const out = await frame.evaluate(() => {
        // The editor takes clicks on pieces, so the tab is pressed the way its script does it.
        (document.querySelector("#mnt-board-tab") as HTMLElement | null)?.dispatchEvent(new MouseEvent("click"));
        const p = document.querySelector("#mnt-board") as HTMLElement | null;
        const c = document.querySelector('[data-mw-canvas="navigation/main"]');
        return { shown: !!p && !p.hidden && p.getBoundingClientRect().height > 0, under: !!p && !!c && p.getBoundingClientRect().top >= c.getBoundingClientRect().bottom - 1 };
      });
      expectEqual("the Board panel", out, { shown: true, under: true });
      await b.undoAll(1);
    },
  },
  {
    id: "N13",
    name: "Sidebar: a link moves down the sidebar on its 12 columns, and guests still see only the guest buttons",
    seed: SIDEBAR,
    async run(b) {
      const bar = await b.rectOf("canvas:navigation/main");
      const was = await b.rectOf(NAV("home"));
      await b.dragPiece(NAV("home"), () => ({ x: was.x + was.w / 2, y: Math.min(bar.y + bar.h - 20, was.y + 160) }), "canvas:navigation/main");
      const s = await b.spec();
      const c = canvasOf(s, "navigation");
      expectEqual("12 columns", c?.cols, 12);
      const p = onCanvas(s, "navigation", "home");
      if (!p) throw new Error("Home is not on the sidebar's canvas");
      if (p.frame.x + p.frame.w > 12) throw new Error(`Home runs past the sidebar: ${JSON.stringify(p.frame)}`);
      const now = await b.rectOf(NAV("home"));
      if (now.y < was.y + 80) throw new Error(`Home did not move down: ${JSON.stringify(was)} to ${JSON.stringify(now)}`);
      await viewer(b, "guest");
      const words = await (await b.frame()).frame.evaluate(() =>
        [...document.querySelectorAll('[data-mw-canvas="navigation/main"] a')].filter((a) => (a as HTMLElement).offsetParent).map((a) => (a.textContent ?? "").trim()),
      );
      if (!words.some((w) => /Log ?in/i.test(w))) throw new Error(`guests see no log in button: ${words.join(", ")}`);
      if (words.some((w) => /Log ?out|Settings/i.test(w))) throw new Error(`guests see member links: ${words.join(", ")}`);
      await viewer(b, "member");
      await b.undoAll(1);
    },
  },
  {
    id: "N14",
    name: "Icon rail: a link moves onto the header canvas and takes a share of its 48 columns",
    seed: RAIL,
    async run(b) {
      const head = await b.rectOf("canvas:header/main");
      await b.dragPiece(NAV("members"), () => ({ x: head.x + head.w * 0.1, y: head.y + 12 }), "canvas:header/main");
      const s = await b.spec();
      const p = onCanvas(s, "header", "members");
      if (!p) throw new Error("Members is not on the header");
      if (p.frame.w > 24) throw new Error(`Members came over too wide: ${JSON.stringify(p.frame)}`);
      if (onCanvas(s, "navigation", "members")) throw new Error("Members is still on the rail");
      await b.undoAll(1);
    },
  },
];
