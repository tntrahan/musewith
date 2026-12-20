// Acceptance scenarios for the drag and drop editor (editor rebuild, plan sections 4 and M7).
// Serves site/ on a free port, opens the builder at 1440 by 900 in Playwright and drags pieces
// the way a buyer does: hover a piece, take the grip from the overlay's shadow root, move in 12
// steps, release. Each scenario checks the saved draft spec, not pixels, and ends with Undo,
// which must put the spec back as it was.
//
// Run: npm run build:site, then npx tsx scripts/e2e-editor.ts [--only S5,S6]. E2E_SLOW=4 slows
// the page down 4 times, to catch timing slips before CI does.
// Prints PASS or FAIL per scenario. Exits 1 on any failure.

import type { AddressInfo } from "node:net";
import type { Browser } from "playwright";
import { Builder, loadPlaywright, serve, type Scenario } from "./e2e/harness";
import { REBUILD } from "./e2e/scenarios-rebuild";
import { FREE } from "./e2e/scenarios-free";
import { SCOPE } from "./e2e/scenarios-scope";
import { ELEMENTS } from "./e2e/scenarios-elements";
import { PAGE } from "./e2e/scenarios-page";
import { STYLE } from "./e2e/scenarios-style";
import { PHONE } from "./e2e/scenarios-phone";
import { TRUE } from "./e2e/scenarios-true";
import { CANVAS } from "./e2e/scenarios-canvas";
import { PIECES } from "./e2e/scenarios-pieces";
import { NAVS } from "./e2e/scenarios-nav";
import { POSTS } from "./e2e/scenarios-post";
import { PROFILES } from "./e2e/scenarios-profile";
import { FORUMS } from "./e2e/scenarios-forum";
import { TOPICS } from "./e2e/scenarios-topic";
import { MEMBERS } from "./e2e/scenarios-member";
import { STATS } from "./e2e/scenarios-stats";
import { STAMPS } from "./e2e/scenarios-stamps";
import { SHAPES } from "./e2e/scenarios-shapes";

// The canvas scenarios (C2 to C11) run with the rest since K3 (2026-12-09). --canvas is still
// accepted, so older notes that pass it keep working.
// The navigation canvas scenarios (N1 to N8, L1) fail until L1a lands, so they run only with --nav
// (or --only) until then.
// Scenarios waiting for later work go in NAV_WAITING. --nav or --only runs them anyway.
const NAV_ALL = process.argv.includes("--nav") || process.argv.includes("--only");
const NAV_WAITING = new Set<string>([]);
// Post card scenarios wait for L2 (canvas zones plan).
const POST_WAITING = new Set<string>([]);
const SCENARIOS: Scenario[] = [...REBUILD, ...FREE, ...SCOPE, ...ELEMENTS, ...PAGE, ...STYLE, ...PHONE, ...TRUE, ...CANVAS, ...PIECES, ...NAVS.filter((n) => NAV_ALL || !NAV_WAITING.has(n.id)), ...POSTS.filter((p) => NAV_ALL || !POST_WAITING.has(p.id)), ...PROFILES, ...FORUMS, ...TOPICS, ...MEMBERS, ...STATS, ...STAMPS, ...SHAPES];

async function main(): Promise<void> {
  const only = process.argv.includes("--only") ? new Set(process.argv[process.argv.indexOf("--only") + 1]!.split(",")) : null;
  const list = SCENARIOS.filter((s) => !only || only.has(s.id));
  if (only) for (const id of only) if (!SCENARIOS.some((s) => s.id === id)) throw new Error(`no scenario ${id}`);
  const server = await serve();
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  let browser: Browser | null = null;
  let failed = 0;
  try {
    browser = await loadPlaywright().chromium.launch();
    for (const sc of list) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      // The sample pages keep Jcink's quick-edit script (files.jcink.net qe.js) and call
      // SKIFS.quickEdit.construct(). CI can't always reach Jcink (2026-12-13: every topic page
      // threw "SKIFS is not defined"), so serve a stand-in. Golden pages stay unchanged.
      await ctx.route(/files\.jcink\.net\/html\/quickedit\/qe\.js/, (r) =>
        r.fulfill({ contentType: "text/javascript", body: "window.SKIFS = { quickEdit: { construct() {} } };" }),
      );
      // Sample pictures come from picsum.photos (/W/H or /S). Serve a plain picture of the same
      // size, so every machine lays out the same: blocked or slow pictures hide their frames.
      await ctx.route(/picsum\.photos\//, (r) => {
        const m = new URL(r.request().url()).pathname.match(/\/(\d+)(?:\/(\d+))?/);
        const w = m ? Number(m[1]) : 200;
        const h = m?.[2] ? Number(m[2]) : w;
        return r.fulfill({ contentType: "image/svg+xml", body: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#8a9"/></svg>` });
      });
      const page = await ctx.newPage();
      // E2E_SLOW=4 runs the page 4 times slower, like a busy CI machine.
      if (process.env.E2E_SLOW) await (await ctx.newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: Number(process.env.E2E_SLOW) });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      try {
        const b = new Builder(page, base);
        await b.open(sc.seed);
        await sc.run(b);
        if (errors.length) throw new Error(`page errors: ${errors.join(" | ")}`);
        console.log(`PASS ${sc.id} ${sc.name}`);
      } catch (e) {
        failed++;
        console.log(`FAIL ${sc.id} ${sc.name}: ${(e as Error).message}${errors.length ? ` (page errors: ${errors.join(" | ")})` : ""}`);
      } finally {
        await ctx.close();
      }
    }
  } finally {
    await browser?.close();
    server.close();
  }
  process.exit(failed ? 1 : 0);
}

void main();
