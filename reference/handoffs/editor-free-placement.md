# Handoff: free placement editor, for the main building session

Sent 2026-12-08 by the audit session, at Tracey's request, to the MuseWith Main Building Session. That session knows the code and Tracey's history, so this says what changes and how to work through it.

## What happened

- You built M0 to M8 exactly as planned, and every proof passed. The fault was in the plan, not your work. D2 and D3 (written by the audit session) made drag a reorder tool: flow slots only reorder, empty spots are thin strips, and a release anywhere else cancels. Tracey tested the live builder and called it "click and swap only."
- She then described the editor she wants. `docs/editor-plan-free-placement.md` builds it on your engine: section 1 is her model, section 2 the causes with file and line, section 3 decisions R1 to R9, section 5 the model, section 6 milestones F0 to F10, section 7 scenarios S13 to S35, section 8 the rules.
- Kept: migrate, `applyEdit`, history, the gen protocol, the stage, the frame runtime, addresses, the e2e harness, the golden fingerprints. Retired: the hover grips, Waiting, the once rule, the Place freely switch.

## Start

1. Stop any editor work in progress. Note each open item in one line. They become scenarios or Parked ideas.
2. Run `git status` on `dev`. Finished work with `npm test` passing: commit it. Unfinished work: `git stash push -m "before free placement: <what it is>"`. Tell Tracey which in one line in your next update. Do not wait for an answer.
3. `git checkout dev && git pull`, then bring the plan and this file onto `dev`:
   - `git fetch origin claude/compassionate-goodall-yu873m`
   - `git checkout FETCH_HEAD -- docs/editor-plan-free-placement.md reference/handoffs/editor-free-placement.md`
4. Read the plan's sections 1, 3, 5 and 8 in full. Then set up the task list and the reminder (below). Then build F0.

## Decisions Tracey approved (2026-12-08). Do not re-ask them.

- **R1:** free placement by default. The first drop into a flow box turns it into a grid from the library's layout. Line up turns it back. 12 columns, up to 24. No pixel nudges. Reverses D2.
- **R2:** every box takes drops, empty ones included. Pieces may overlap, with layers. Waiting retires. A drop lands only where the preview shows it will. Amends D3.
- **R3:** macros decide where a piece may go, from Jcink's documentation and our meaning table. Copies allowed. Reverses "only inside its component" and "once per component."
- **R4:** every element can move, resize and be removed, within its macros' templates. Jcink's required pieces stay locked.
- **R5:** containers live in five page regions, each kind in its allowed regions. The ad, the board and the copyright never move.
- **R6:** the full style set: borders per side, corners, shadows with direction and strength, background layers, spacing, size, effects.
- **R7:** a click selects. The outline, resize handles and toolbar stay until another element is selected. Hover only outlines.
- **R8:** phones style, view and do safe edits. No drag on phones.
- **R9:** a Jcink Default base skin.
- D6 becomes: no editor features beyond this plan until F10 passes. D5 stands, except merges into `main` happen when Tracey says so (plan section 8, rule 10).

## Keep going until a stop condition. Read this twice.

Last time you often stopped after a milestone, and Tracey had to type "continue." The cause: in Claude Code, a message with words and no tool call ends your turn. Your milestone updates were messages with words only.

1. **Never end a message with words only** unless a stop condition below holds. Write each update to Tracey in the same message as your next tool call, usually the read of the next milestone's entry in the plan.
2. **Stop only when:**
   - a decision only Tracey can make blocks every next step (ask with AskUserQuestion if you have it, with your recommendation first, since it waits for her answer without ending your run),
   - the same proof fails after two honest attempts (say what fails and what you tried),
   - F10 is done and you have asked her to test and approve the merge,
   - or Tracey tells you to stop.
3. **Never ask** "Shall I continue?", "Want me to start F4?" or "Ready for the next step?" The answer is always yes.
4. **Checkpoints are not stops.** After F3, F4, F6 and F10, post a short test list for Tracey in the same message as your next tool call, and keep working. If she says to merge, merge `dev` into `main` with every proof green, then keep working on `dev`.
5. **Task list.** Load the task tools with ToolSearch (`select:TaskCreate,TaskUpdate,TaskList`). Make one task per milestone, plus F5a, F5b and F5c. Mark one in progress at a time and complete it when its proof passes. When you are unsure what comes next, read the list.
6. **Safety net.** If you have the `send_later` tool, schedule one reminder for this session 45 minutes out, named "Continue free placement", with this message: "Continue the free placement plan. Read your task list and the plan's current milestone. Never end a message with words only." Keep only one. After each milestone, delete it with `delete_trigger` and schedule a fresh one. At a real stop, delete it. If a reminder arrives while you wait on Tracey's answer, reply in one line that you are waiting, and schedule nothing.
7. **Context.** Summaries happen on their own. Never stop to save context. After a summary, first run TaskList, then reread this section and the plan's current milestone, then continue. Keep tool output short: `tail`, `grep`, `--only` for e2e while working, the whole suite at the end of a milestone.
8. **Tracey's notes mid-run.** Answer in one or two lines, write each note as a scenario, add it to the task list after the current milestone, and keep going. Fix it before the next checkpoint.

## How each milestone ends

1. Its proof passes, then `npm run typecheck && npm test`, then (from F1) `npm run build:site && npx tsx scripts/e2e-editor.ts` with every scenario.
2. Tick it in `ROADMAP.md` and move ▶ NOW to the next one.
3. Commit to `dev` naming the milestone and summing up the proof output. Pull, then push.
4. Complete its task. Reset the reminder.
5. In the same message as your next tool call: tell Tracey in 3 to 5 short lines what changed, what she can see, and what comes next. Her writing style: direct, short sentences, active voice, no em dashes, no semicolons.

## Testing on the live builder

The live builder runs from `main`, so Tracey sees nothing until a merge. Before checkpoint 1, check whether Cloudflare builds a preview address for `dev`: `gh api 'repos/tntrahan/musewith/deployments?ref=dev&per_page=5'`, then the statuses of the newest `dev` commit. If one exists, give her that address at each checkpoint so she can test before any merge. If none exists, say so once, and ask at checkpoint 1 whether to merge so she can test live.

## Hard rules (the plan's section 8 in short)

1. No browser code in template strings. Frame code lives in `src/editor/frame/`.
2. Never save a measurement taken at run time. `library/layouts.json` is built at library build time and committed.
3. No drop rule without its failing scenario first.
4. Only `applyEdit` and `migrate` change a spec.
5. `preview.test.ts` and the golden fingerprints stay green. A planned output change updates the fingerprints in its own commit, saying why.
6. Never edit `site/` by hand.
7. Never guess a macro or its meaning.
8. CLAUDE.md section 10: never move, cover or resize the ad. The copyright stays visible. No requests to the board.
9. The free templates session pushes to `dev` too. Pull before you push. Stay out of `templates/` and `src/lite/`.
10. Only `main` and `dev`. Never create other branches.

## Milestones at a glance

Details, files, data shapes, edge cases and proofs are in the plan's section 6.

| Step | Work | Scenarios |
| --- | --- | --- |
| F0 | R1 to R9 in CLAUDE.md, the decisions log and ROADMAP. Baseline. Task list and reminder. | all old ones pass |
| F1 | Selection and handles: click selects, controls stay, keyboard, any-edge resize. | S13 to S15 |
| F2 | Spec version 3: one `layout.boxes` map, Waiting pieces become hidden. Nothing on screen changes. | golden unchanged |
| F3 | Free placement: drops anywhere, first drop makes a grid, empty boxes take drops, overlap and layers, Line up. Checkpoint 1. | S16 to S20 |
| F4 | Scope from macros, copies, refusal reasons, Add pieces lists every fitting block. Checkpoint 2. | S21 to S24 |
| F5 | Every element is a box: F5a the tree, F5b the renderer moves elements with their look, F5c the editor and the Layers list. | S25 to S29 |
| F6 | Page regions and containers: header, navigation, breadcrumb and buyer boxes, width, alignment, ad safety. Checkpoint 3. | S30 to S32 |
| F7 | Full style set, spec version 4. | S33 |
| F8 | Jcink Default base. | S34 |
| F9 | Phone editing. | S35 |
| F10 | Everything green, uniqueness score, docs, CLAUDE.md, ROADMAP, test list. Checkpoint 4: ask Tracey to approve the merge. | S1 to S35 |
