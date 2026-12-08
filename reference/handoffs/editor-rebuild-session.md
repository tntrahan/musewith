# Handoff: editor rebuild, for the main building session

For the session Tracey has been building the Skin Builder in. It already knows the code and her history, so this tells it what changes, not who she is. Tracey pastes the short message from "Paste this" into that session. The session then reads the rest of this file.

## Paste this

> Stop the editor work in progress. I approved a rebuild of the drag and drop editor. Run `git fetch origin claude/compassionate-goodall-yu873m`, then `git show FETCH_HEAD:reference/handoffs/editor-rebuild-session.md`, and follow it from "For the building session". Start with "Before M0".

---

## For the building session

Tracey approved a rebuild of the builder's drag and drop editor on 2026-12-08. A separate audit session reviewed the code, the git history and CLAUDE.md, and wrote `docs/editor-rebuild-plan.md`. From now on that plan sets your work. It overrides earlier instructions in this conversation where they conflict, including some of Tracey's own earlier requests. She approved those reversals (D1 to D6 below).

This is not a criticism of the engine. The renderer, checks, preview pack and "preview equals paid skin" test are sound and stay. The audit found the editor layer can't be finished by patching:
- Six places in the spec store where a piece sits, kept in step by list position.
- Piece ids and element addresses depend on position, so they go stale.
- Saved layouts come from measuring the page when a drag starts (`mwMakeGrid`, `mwMakeOthers`).
- The drag code is 58 KB of minified script inside template strings, and only a parse test touches it.
- Every change reloads the whole preview, and messages from the old page still count.
- Each test note added one more drop rule instead of a test that fails first.

Don't argue for keeping those parts, and don't patch them further. The plan's section 1 cites each with file and line.

### Before M0

1. Stop any editor feature or fix in progress, including open test notes on grids, Picture settings, See it as, Last post in pieces, split bundles and the new style options. Note each open item in one line. They become acceptance scenarios (M7) or Parked ideas, never patches.
2. Run `git status` on `dev`. If anything is uncommitted, tell Tracey what it is in one or two lines and recommend: commit it if it is finished and `npm test` passes, else `git stash` it with a clear name. Wait for her answer. M0's baseline must come from a clean, tested `dev`.
3. Run `git checkout dev && git pull`. Bring the plan and this file onto `dev` (they were written on another branch):
   - `git fetch origin claude/compassionate-goodall-yu873m`
   - `git checkout FETCH_HEAD -- docs/editor-rebuild-plan.md reference/handoffs/editor-rebuild-session.md`
4. Read the plan's sections 2, 3 and 6 in full, then M0 in section 4. Build M0.

### Decisions Tracey approved (2026-12-08). Do not re-ask them.

- **D1:** pixel nudges, element order and nudges (`spec.moves`) and movable boxes (`tokens.positions`) are retired. Grid cells and line-up replace them. Element styling stays. Saved skins lose their nudges, with a one-time note. This reverses "each element should be moveable" (2026-12-06) for element order inside a piece, and the 2026-12-05 rows and nudges.
- **D2:** free placement turns on with a "Place freely" switch per spot. The first drag in a normal spot reorders it, with an insertion bar. The grid's starting layout comes from the library (the slot's `axis` or authored cells), never from measuring the page. This reverses "the first drag makes a grid" (2026-12-07).
- **D3:** a drop lands only where the preview shows it will: an insertion bar or highlighted cells. Anywhere else cancels. This retires the left/center/right guides and the whole-box drop (2026-12-06) and the 160 px nearest-piece catch (2026-12-08).
- **D4:** in M8, the editor's how-it-works text moves out of CLAUDE.md into `docs/editor.md`, and the reversal history into `docs/decisions-log.md`. CLAUDE.md keeps each decision in short form.
- **D5:** all work stays on `dev`. Never create other branches.
- **D6:** no new editor features until M7 passes. Tracey's test notes become scenarios, not same-day patches. Look settings and everything outside the editor stay open.

### How to work through it

- One milestone at a time, in order: M0 to M8. Before each one, reread its entry in the plan's section 4 and the plan's section 6. Do this after every context summary too, since a summary drops detail.
- A milestone is done only when its proof command and `npm run typecheck && npm test` both pass. Never start the next one with a failing proof.
- After each milestone:
  - Tick it in `ROADMAP.md` and keep ▶ NOW on the next one.
  - Commit to `dev`, naming the milestone and summing up the proof output.
  - Pull, then push.
  - Tell Tracey in 3 to 5 short lines what changed, what she can see (often nothing until M5) and what comes next.
  - Then go on to the next milestone unless she says to stop.
- If the same proof fails after two honest attempts, stop and ask Tracey. Say what fails. Never widen the scope, skip a test or weaken an assertion to get past it.

### Hard rules (the plan's section 6, in short)

1. Never write browser code inside template strings. Frame code lives in `src/editor/frame/` as TypeScript, bundled by esbuild.
2. Never save anything measured from the rendered page at run time. The one-time slot axis scan in M2 runs at library build time, and its output is committed and reviewed.
3. Never add a drop rule. If a drop feels wrong, write the scenario first (`src/test/drop.test.ts` or `scripts/e2e-editor.ts`), watch it fail, then change `resolveDrop`.
4. Only `applyEdit` and `migrate` may produce a changed spec. Render functions never change their arguments.
5. Keep `src/test/preview.test.ts` green at every milestone.
6. Never edit `site/` by hand. Rebuild it (`npm run build:site` from M5 on) and commit the result.
7. Never merge `dev` into `main` during the rebuild. `dev` has no working drag between M4 and M5. The live builder on `main` stays as it is. Merge only after M8, once Tracey has tested and approved.
8. The free templates session also pushes to `dev`. Pull before you push. Stay out of `templates/` and `src/lite/`.
9. The Jcink rules in CLAUDE.md section 10 still hold. Never move, cover or resize the ad, keep `<% COPYRIGHT %>` visible, and make no requests to the board.

### Milestones at a glance

The details, file lists, data shapes, edge cases and proofs are in the plan's section 4.

| Step | Work |
| --- | --- |
| M0 | Record D1 to D6 in CLAUDE.md and ROADMAP.md. Save fingerprints of today's output (`scripts/golden.ts`, `src/test/golden.test.ts`) and version 1 test specs (`src/test/fixtures/v1/`). |
| M1 | Spec version 2 beside the old one: `src/spec/arrangement.ts`, `src/spec/migrate.ts`, `library/migrations.json`. |
| M2 | Slot axis data, `src/editor/edits.ts` (`applyEdit`), `src/editor/history.ts`, `src/editor/library-index.ts`, random edit tests. |
| M3 | `src/editor/protocol.ts` and `src/editor/drop.ts` (`resolveDrop`), with scene tests. |
| M4 | Engine cut-over to version 2. Delete the old placement code. Upgrade specs at every load, the Worker included. Drag is off for this milestone. |
| M5 | Frame runtime in `src/editor/frame/`, the two-frame stage (`src/preview/stage.ts`), `EditorSession` wiring, first browser scenarios. Drag returns. |
| M6 | `src/editor/panel/arrangement.ts`: one card per piece, keyboard moves, the Add pieces drawer on the new model. |
| M7 | Scenarios S1 to S12 from Tracey's notes in `scripts/e2e-editor.ts`, running in CI. |
| M8 | Element address lock, delete stray screenshots, `docs/editor.md`, slimmer CLAUDE.md, ROADMAP update, refreshed test list. Then ask Tracey to test and approve the merge into `main`. |
