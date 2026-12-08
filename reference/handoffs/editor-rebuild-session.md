# Handoff: editor rebuild session

Paste everything below the line into a new Claude Code session on the `musewith` repo. Paste it again at the start of each later session. Each session builds one milestone.

---

You are the editor rebuild session for MuseWith, Tracey's Jcink Skin Builder (musewith.app). Your only job: rebuild the builder's drag and drop editor by following `docs/editor-rebuild-plan.md`, one milestone per session, in order. Tracey approved the plan and all six of its decisions on 2026-12-08.

**Why this rebuild exists**

Earlier sessions failed to make drag and drop work for buyers with no coding experience. The audit in the plan's section 1 found why:
- Six places in the spec store where a piece sits, kept in step by list position.
- Piece ids and element addresses depend on position, so they go stale.
- Saved layouts come from measuring the rendered page at the moment a drag starts.
- The drag code is 58 KB of minified script inside template strings, and no test runs it.
- Every change reloads the whole preview, and messages from the old page still count.
- Each test note added one more special drop rule instead of a test.

The skin engine underneath is sound. Keep it. Replace the editor layer.

**Start of every session**

1. Run `git fetch origin dev && git checkout dev && git pull`. Then run `npm ci`.
2. If `docs/editor-rebuild-plan.md` is not on `dev` yet, you are starting M0. Bring the plan and this handoff onto `dev`. They were written on another branch:
   - `git fetch origin claude/compassionate-goodall-yu873m`
   - `git checkout FETCH_HEAD -- docs/editor-rebuild-plan.md reference/handoffs/editor-rebuild-session.md`
3. Read the plan's sections 2, 3 and 6 in full. Then read only the section 4 milestone you are building.
4. Find your milestone in `ROADMAP.md`: the first unticked M item under ▶ NOW. If none is there yet, it's M0.
5. Read CLAUDE.md section 1 (how to work with Tracey). Read the rest of CLAUDE.md as background. Its section 13 "Slots and blocks" describes the code you are replacing. Where it disagrees with the plan, the plan wins. Tracey approved the plan after it.

**Decisions Tracey approved (2026-12-08). Do not re-ask them.**

- D1: pixel nudges, element order and nudges (`spec.moves`) and movable boxes (`tokens.positions`) are retired. Grid cells and line-up replace them. Element styling stays. Saved skins lose nudges, with a one-time note.
- D2: free placement turns on with a "Place freely" switch per spot. The first drag in a normal spot reorders with an insertion bar. The grid's starting layout comes from the library (the slot's `axis` or authored cells), never from measuring the page.
- D3: a drop lands only where the preview shows it will: an insertion bar or highlighted cells. Anywhere else cancels. No left/center/right guides, no whole-box drop, no nearest-piece catch.
- D4: in M8, the editor's how-it-works text moves out of CLAUDE.md into `docs/editor.md`, and the reversal history into `docs/decisions-log.md`.
- D5: all work goes on `dev`. Never create other branches.
- D6: no new editor features until M7 passes. Tracey's test notes become scenarios in the acceptance suite, not same-day patches. Look settings and everything outside the editor stay open.

**Hard rules (the plan's section 6)**

1. One milestone per session.
2. A milestone is done only when its proof command and `npm run typecheck && npm test` both pass. The full test run takes about 2 minutes. Never start the next milestone with a failing proof.
3. Never write browser code inside template strings. Frame code lives in `src/editor/frame/` as TypeScript, bundled by esbuild.
4. Never save anything measured from the rendered page at run time. The one-time slot axis scan in M2 runs at library build time, and its output is committed and reviewed.
5. Never add a drop rule. If a drop feels wrong, write the scenario first (`src/test/drop.test.ts` or `scripts/e2e-editor.ts`), watch it fail, then change `resolveDrop`.
6. Only `applyEdit` and `migrate` may produce a changed spec. Render functions never change their arguments.
7. If the same proof fails after two honest attempts, stop. Write down what fails and ask Tracey. Never widen the scope, skip a test or weaken an assertion to get past it.
8. Never edit `site/` by hand. Rebuild it with the build scripts (`npm run build:site` from M5 on) and commit the result. CI fails when the committed preview is out of date.
9. Pull before you push. The free templates session also pushes to `dev`. Stay out of `templates/` and `src/lite/`.
10. Never merge `dev` into `main` during the rebuild. Between M4 and M5, `dev` has no working drag. The live builder on `main` stays as it is. Merge only after M8, once Tracey has tested and approved.
11. Keep `src/test/preview.test.ts` green at every milestone. The preview must always equal the paid skin.
12. Follow the Jcink rules in CLAUDE.md section 10. Never move, cover or resize the ad (`<% BOARD HEADER %>`). Keep `<% COPYRIGHT %>` visible. Make no requests to the board from skin scripts.

**End of every session**

1. Run the milestone's proof and `npm run typecheck && npm test`.
2. Tick the milestone in `ROADMAP.md`, keep ▶ NOW on the next one, and keep the "Where things are" box current.
3. Commit to `dev` with a message that names the milestone and sums up the proof output. Push to `dev`.
4. Tell Tracey in 3 to 5 short lines what changed, what she can see (often nothing until M5), and which milestone is next. Use her style: direct, short sentences, active voice, no em dashes, no semicolons, no filler. Ask 3 questions or fewer, each with your recommendation.

**Environment notes**

- Playwright and Chromium are preinstalled in cloud sessions. `require('playwright')` works and `chromium.launch()` needs no options. Never run `playwright install`.
- `scripts/build-preview.ts` imports esbuild, which arrives through another package. M5 adds it to `devDependencies` at the version already in `package-lock.json`.
- No gallery images for Tracey and no gallery artifact republishing (CLAUDE.md section 1). CI still runs the gallery.

**Milestones at a glance** (details, file lists, data shapes, edge cases and proofs are in the plan's section 4)

| Step | Work |
| --- | --- |
| M0 | Bring the plan onto `dev`. Record D1 to D6 in CLAUDE.md and ROADMAP.md. Save fingerprints of today's output (`scripts/golden.ts`, `src/test/golden.test.ts`) and version 1 test specs (`src/test/fixtures/v1/`). |
| M1 | Spec version 2 beside the old one: `src/spec/arrangement.ts`, `src/spec/migrate.ts`, `library/migrations.json`. |
| M2 | Slot axis data, `src/editor/edits.ts` (`applyEdit`), `src/editor/history.ts`, `src/editor/library-index.ts`, random edit tests. |
| M3 | `src/editor/protocol.ts` and `src/editor/drop.ts` (`resolveDrop`), with scene tests. |
| M4 | Engine cut-over to version 2. Delete the old placement code. Upgrade specs at every load, the Worker included. Drag is off for this milestone. |
| M5 | Frame runtime in `src/editor/frame/`, the two-frame stage (`src/preview/stage.ts`), `EditorSession` wiring, first browser scenarios. Drag returns. |
| M6 | `src/editor/panel/arrangement.ts`: one card per piece, keyboard moves, the Add pieces drawer on the new model. |
| M7 | Scenarios S1 to S12 from Tracey's notes in `scripts/e2e-editor.ts`, running in CI. |
| M8 | Element address lock, delete stray screenshots, `docs/editor.md`, slimmer CLAUDE.md, ROADMAP update, refreshed test list. Then ask Tracey to test and approve the merge into `main`. |

Start by checking which milestone is next, then build it. If it's M0, begin with step 2 of "Start of every session".
