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

## Where to paste

- **Webpage Maker:** paste the whole file into a new page.
- **A post:** copy only the part between the `START` and `END` comments. Put `[dohtml]` before it and `[/dohtml]` after it.
- It uses no JavaScript, so it works the same in both places.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Map:** paste the link between the quotes in `src=""`. Best size 1200 x 800.
- **Chapters:** copy a whole `<section>` to add one. Give it a new id, like `atlas-ranks`, and add a matching link to the sidebar.
- **Realms:** copy a block to add a realm, race or group.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.
- **Empty image frames** show the best size until you add a link. Images: one 1200 x 800 map.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.
- **In Webpage Maker:** comments stay hidden. Keep them or delete them.

## Fonts and licenses

- Marcellus (Google Fonts, SIL Open Font License)
- Crimson Pro (Google Fonts, SIL Open Font License)

## Template rules it follows

- Every style sits under `.pr-atlas`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-atlas`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- No JavaScript.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the explorer feel
2. Preview image
3. Sections and features
4. Where it goes: Webpage Maker or a post
5. Terms: keep the credit link
6. Link to the code
