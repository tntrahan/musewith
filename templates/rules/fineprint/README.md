# Fine Print

**Rules page** · Modern

A clean, modern rules page. A contents list on the side, an "at a glance" box, and numbered rule cards that fold open and shut.

![Preview at desktop and phone width](preview.png)

## Features

- Contents list that stays in view on wide screens
- At a glance summary box
- Rules fold open and shut with no JavaScript
- Updated date pill
- One column on phones

## Where to paste

- **Webpage Maker:** paste the whole file into a new page.
- **A post:** copy only the part between the `START` and `END` comments. Put `[dohtml]` before it and `[/dohtml]` after it.
- It uses no JavaScript, so it works the same in both places.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Rules:** copy a whole `<details>` to add one. Give it the next id, like `fineprint-7`, and add a matching line to the contents list.
- **Open or closed:** the word `open` in `<details ... open>` starts a rule open. Delete it to start closed.
- **At a glance:** edit the list or delete the whole box.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.
- **In Webpage Maker:** comments stay hidden. Keep them or delete them.

## Fonts and licenses

- Space Grotesk (Google Fonts, SIL Open Font License)
- Inter (Google Fonts, SIL Open Font License)

## Template rules it follows

- Every style sits under `.pr-fineprint`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-fineprint`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- No JavaScript.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the clean look
2. Preview image
3. Features list
4. Where it goes: Webpage Maker or a post
5. Terms: keep the credit link
6. Link to the code
