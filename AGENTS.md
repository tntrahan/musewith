# Start here (any coding agent)

This repo is MuseWith, Tracey's Jcink skin builder and free templates hub. Claude Code is the main agent. Other LLMs and agents pick up when Claude's usage runs out. Read these, in order, before changing anything:

1. `CLAUDE.md`: the master document. Every decision and rule. It wins over everything else.
2. `ROADMAP.md`: what is done and what is next. The current step is marked **▶ NOW**.
3. The plan for the ▶ NOW step. Now: `docs/template-maker-plan.md` (the shape creator, then the template maker). It lists each milestone's files, tests and what is done.
4. `docs/editor.md`: how the builder's editor works today. `docs/decisions-log.md`: why.

## Rules that break things if missed

- Work on the `dev` branch only. `main` takes a merge only when Tracey says so. Never make other branches.
- Golden skins stay byte for byte the same. A feature prints its CSS and HTML only in skins that use it.
- Browser code (`src/preview`, `src/editor`, `src/lite`, `src/shapes`) must not import zod.
- No AI writes skin code, template code or any text buyers see (CLAUDE.md section 5).
- Never cover, move or hide the Jcink ad (`<% BOARD HEADER %>`) or `<% COPYRIGHT %>`. Never guess a Jcink macro.
- Never name or copy other designers' skins, or Ebon Ash, in this public repo. Never commit secrets.
- Writing for Tracey: direct, short sentences, active voice, no em dashes, no semicolons.
- Edit `scripts/site-pages/` and library sources, never `site/*.html` by hand. Rebuild with `npm run -s build:site` and commit `site/`.
- `library/canvases.json` has hand-set frames. Remeasure only named parts: `npx tsx scripts/canvas-layout.ts --only=<part ids> --write`.

## Checks (keep token use low)

Run only what a change touches while working. Run the full suites once before a merge.

- Types: `npx tsc --noEmit -p .`
- One test file: `npx vitest run src/test/<file>.test.ts`. All tests: `npx vitest run` (about 3 minutes).
- Editor scenarios: `npm run -s build:site`, then `npx tsx scripts/e2e-editor.ts --only <ids>`. All of them: about 40 minutes.
- Commit with explicit paths, then `git pull --rebase origin dev` and `git push origin HEAD:dev`.

## Keep the handoff current

Do not update Tracey's Test List artifact (paused 2026-12-10). After each step: tick it in `ROADMAP.md` and in its plan, and note anything the next agent must know in the plan's "Progress" section. Commit and push, so nothing lives only in one session.
