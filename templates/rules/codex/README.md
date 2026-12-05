# Codex

**Rules page** · High fantasy

An illuminated rule book page on dark leather. Corner ornaments, an index of articles in Roman numerals, rubric red numerals and drop caps.

![Preview at desktop and phone width](preview.png)

## Features

- Index of articles that links to each one
- Roman numeral articles with drop caps
- Gold corner ornaments
- Closing line
- One column index on phones

## Where to paste

- **Webpage Maker:** paste the whole file into a new page.
- **As a thread or post:** copy only the part between the `START` and `END` comments. Place it between `[dohtml]` and `[/dohtml]`.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Articles:** copy a whole `<section>` to add one. Give it the next id, like `codex-7`, and add a matching line to the index.
- **Numerals:** type them by hand in the index and the article head.
- **Closing line:** edit it or delete it.
- **Comments:** in a post, delete every `<!-- -->` note before you submit. Jcink shows them in posts. Webpage Maker hides them.

## Fonts and credit

- Cinzel Decorative (Google Fonts, SIL Open Font License)
- Cinzel (Google Fonts, SIL Open Font License)
- Cardo (Google Fonts, SIL Open Font License)
- Keep the small "designed by Parrish" link to musewith.app.

## Template rules it follows

- Every style sits under `.pr-codex`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-codex`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- No JavaScript.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the tome feel
2. Preview image
3. Features list
4. Where it goes: Webpage Maker or a post
5. Terms: keep the credit link
6. Link to the code
