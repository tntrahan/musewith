# Atlas

**Guidebook** · High fantasy

A sea-teal atlas. A compass sidebar lists the chapters, and each chapter is an ivory page with a map, facts, realms and notes.

![Preview at desktop and phone width](preview.png)

## Features

- Chapter links in a sidebar that stays in view on wide screens
- Map frame
- Facts list
- Realm cards
- Note block
- Back to top links
- No JavaScript
- Works at phone width and desktop
- Images sit in fixed frames, so any upload size fits

## Where to paste

- **Webpage Maker:** paste the whole file into a new page.
- **As a thread or post:** copy only the part between the `START` and `END` comments. Place it between `[dohtml]` and `[/dohtml]`.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Map:** paste the link between the quotes in `src=""`. Best size 1200 x 800.
- **Chapters:** copy a whole `<section>` to add one. Give it a new id, like `atlas-ranks`, and add a matching link to the sidebar.
- **Realms:** copy a block to add a realm, race or group.
- **Empty image frames** show the best size until you add a link. Images: one 1200 x 800 map.
- **Comments:** in a post, delete every `<!-- -->` note before you submit. Jcink shows them in posts. Webpage Maker hides them.

## Fonts and credit

- Marcellus (Google Fonts, SIL Open Font License)
- Crimson Pro (Google Fonts, SIL Open Font License)
- Keep the small "designed by Parrish" link to musewith.app.

## Template rules it follows

- Every style sits under `.pr-atlas`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-atlas`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- No JavaScript.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the explorer feel
2. Preview image
3. Sections and features
4. Where it goes: Webpage Maker or a post
5. Terms: keep the credit link
6. Link to the code
