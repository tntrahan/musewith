# Almanac

**Guidebook** · Post-apocalyptic

A survival guide in manila folders. Stencil headings, folder tabs, a corner stamp, a taped map, zone and faction blocks and a numbered history.

![Preview at desktop and phone width](preview.png)

## Features

- Folder tabs built from each section's title, with arrow key support
- Fact strip
- Map or photo frame
- Zone and faction blocks with safe and danger markers
- Numbered history list
- FAQ that folds open and shut
- Without JavaScript every section shows in order

## Where to paste

- **Webpage Maker (best):** paste the whole file into a new page.
- **Inside a post or an existing page:** copy only the part between the `START` and `END` comments. In a post, put `[dohtml]` before it and `[/dohtml]` after it.
- Search, sort, filters and tabs use a small script. It only reads this page. It never fetches or polls anything. Webpage Maker runs it. In a post it depends on your board's HTML settings. Without the script, everything still shows, only the buttons don't work.
- **In a post, use the full editor, not Quick Edit.** Quick Edit swaps the post in without reloading the page, so the script doesn't start. If you already used Quick Edit, refresh the page.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Map:** paste the link between the quotes in `src=""`. Best size 1200 x 525.
- **Sections:** copy a whole `<section>` to add a tab. Its `<h2>` becomes the tab name.
- **Zones and factions:** add `is-safe` for a green marker. Leave it off for rust.
- **Stamp:** edit the word or delete it.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.
- **Empty image frames** show the best size until you add a link. Images: one 1200 x 525 map or photo.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.
- **In Webpage Maker:** comments stay hidden. Keep them or delete them.

## Fonts and licenses

- Black Ops One (Google Fonts, SIL Open Font License)
- Archivo (Google Fonts, SIL Open Font License)

## Template rules it follows

- Every style sits under `.pr-almanac`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-almanac`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- The script reads only this page. No fetching, no polling, no scraping.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the survival feel
2. Preview image
3. Sections and features
4. Where it goes: Webpage Maker
5. Terms: keep the credit link
6. Link to the code
