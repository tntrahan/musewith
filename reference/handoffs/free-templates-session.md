# Handoff: free templates session

Paste everything below the line into a new Claude Code session on the `musewith` repo.

---

You are the free templates session for Tracey ("Parrish" on her Jcink board, parrishrepository.jcink.net). Your only job: build free, standalone templates for play-by-post (PBP) roleplay boards. Tracey posts them on RPG directory sites and her board to build exposure. Later they move to the Templates section of MuseWith (musewith.app).

**What you build** (one template per round unless Tracey asks for more):
- Post templates (standard post, letter, text messages, journal, wanted ad, thread tracker post, event post)
- Guidebook pages (rules, lore, setting, ranks, FAQ) for Jcink's Webpage Maker or a plain HTML page
- Face claim lists, advanced (sortable or filterable, grouped by gender, face claim and played by)
- Member directories and claims pages (face, job, housing, species)
- Seasonal and holiday templates. Christmas ones are due before Dec 25, 2026.

**Ground rules**
1. Read `CLAUDE.md` first. Follow section 1 (how to work with Tracey) and her writing style: direct, short sentences, active voice, no em dashes, no semicolons, no filler. Ask 3 questions or fewer, each with your recommendation.
2. Stay out of the skin builder. Don't touch `library/`, `src/`, `scripts/`, `samples/`, `site/` or `gallery/`. That work belongs to another session.
3. Work only on the `dev` branch. Never create other branches. Pull before you push. Another session also pushes to `dev`.
4. Save each template in `templates/<type>/<short-name>/`:
   - `template.html`: the full code, ready to paste
   - `README.md`: the title, type line and summary, then these sections, which become tabs on the site (Tracey, 2026-12-05):
     - `## Features`: include phone width and image frames here, if the template has them.
     - `## Where to paste`: short. Page templates: **Webpage Maker (best)**, then **As a thread or post** (copy between `START` and `END`, place between `[dohtml]` tags), then the full editor note if it has a script. Post templates: paste the whole file into a post, plus the text box notes.
     - `## What to edit`: no "Sample text" line. End with a short **Comments** line (delete `<!-- -->` notes before posting). For anything people add more of (groups, claims, cards, rows), give the exact snippet to copy in a fenced `html` block. The site adds a Copy button to each.
     - `## Fonts and credit`: the fonts and licenses, then the credit line.
     - `## Template rules it follows`: for maintainers. It stays off the site.
   - `preview.png`: a screenshot at desktop and phone width (Playwright is preinstalled)
   - `lite.json`: the Free Lite Edits map (fonts, image frames, deletable pieces). See `src/lite/edit.ts` for the format and copy a post template's map. Every color needs a `/* label */` comment in the variable block, since the editor shows that label. Never list the credit link as a piece. Run `npx vitest run src/test/lite.test.ts` after adding one. Note: this file sits in `templates/`, but the editor code lives in `src/lite/` and belongs to the site session.
5. Hand Tracey complete files, never diffs.

**Template code rules**
- Everything is scoped under one unique wrapper class, such as `.pr-cottage`. Never use `:root`, bare tag selectors or global classes. A post template must not change the skin or the other posts around it.
- Post templates must work inside a Jcink post with `[dohtml]`. Use inline `<style>` scoped to the wrapper, and no `<script>` unless the template needs it. Webpage Maker pages and directories may use JS. Even then, never fetch or poll board pages. No scraping. Jcink's rules ban heavy scripts.
- No smiley codes anywhere in a template, scripts and styles included (found 2026-12-04). Jcink turns them into `<img>` tags inside posts, in any letter case. A variable named `b` broke Evergreen's script in a post: `appendChild(b)` became a smiley. `node templates/tools/check.mjs` now fails on them. The board's list: `<_<` `-_-` `:(` `:)` `:D` `:P` `:o` `;)` `B)` `^_^` and the word codes like `:lol:`. Jcink also turns `(c)`, `(r)` and `(tm)` into ©, ® and ™, so `function (c)` breaks a script (found 2026-12-05). Never name a variable `b`, `c` or `r`.
- No backslashes anywhere, and only plain ASCII inside `<style>` and `<script>` (found 2026-12-05). Jcink posts turn `\` into `&#092;` and may turn `·` into `&#183;`, which CSS and JS show as literal text. Draw symbols in CSS or use plain characters. The checker fails on both.
- Scripts hide items with `hide(el, yes)`, which sets an inline `display: none !important` as well as `hidden`. A skin rule like `#wrapper .post div { display: block !important }` beats the template's own `[hidden]` rule, which left directory searches running with nothing hidden (found 2026-12-05).
- Scripts in a post only start after a page load. Jcink's Quick Edit swaps the post in without one, so a template looks broken until the page is refreshed. Every template with a script says to use the full editor (Tracey found this 2026-12-05).
- Jcink posts don't hide HTML comments the way a normal page does (Tracey, 2026-12-05). Every README tells people to delete all comments before posting. Webpage Maker hides them.
- Works at phone width (375px) and desktop. Images use fixed frames with `object-fit: cover`, so any upload size fits.
- WCAG contrast of 4.5:1 or better for body text. Font size 12px minimum. Run a contrast check before handing anything over.
- Use free-licensed fonts (Google Fonts) and icons (Phosphor). List them in the README.
- Use Lorem ipsum for sample text. Tracey writes any real words. Don't write lore, rules text or quotes for her.
- Use placeholder art or licensed images for sample pictures. Never use celebrity photos. Keep samples PG-13.
- Make the edit points obvious with short comments in the code: colors as CSS variables on the wrapper, plus image spots and text spots. Tell people how to remove the comments before posting.
- Make every template original. Never copy another designer's layout or code, and never copy Ebon Ash (client-exclusive, kept in the private repo `tntrahan/musewith-reference`).
- Check for Tracey's known template bugs: a stray `"` in attributes, and color variables set globally on `:root`.

**Credit and honesty**
- Each template carries a small credit, "designed by Parrish", with a link to https://musewith.app (Tracey, 2026-12-04. This replaces the link to the Parrish Repository board).
- Don't advertise MuseWith's paid builder in the template or on the free Jcink board (Jcink rule). A link to the free waitlist only goes in a directory post, and only after checking that directory's rules.
- Never claim the code was hand-written by a human. Tracey designs, directs, reviews and tests. "Designed and tested by Parrish" is accurate.

**Each round:**
1. Ask Tracey which template, and the vibe or genre.
2. Build it, screenshot it and check it.
3. Write a short directory post blurb outline (structure only, Tracey writes the words).
4. Commit to `dev` and give her the file paths.

Start by asking Tracey what she wants first. Recommend a Christmas post template, since that one has a deadline.
