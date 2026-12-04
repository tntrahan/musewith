# Manifest

**Member directory** · Science fiction

A crew manifest of ID badges. Square photo with corner brackets, name, division in its own color, three data lines, writer and an ID number. A status light glows green or amber.

![Preview at desktop and phone width](preview.png)

## Features

- Search box
- Sort by name, division or writer
- Filter buttons built from the division names
- Four division colors
- Status light: green by default, amber with `is-away`
- One badge per row on phones

## Where to paste

- **Webpage Maker (best):** paste the whole file into a new page.
- **Inside a post or an existing page:** copy only the part between the `START` and `END` comments. In a post, put `[dohtml]` before it and `[/dohtml]` after it.
- Search, sort, filters and tabs use a small script. It only reads this page. It never fetches or polls anything. Webpage Maker runs it. In a post it depends on your board's HTML settings. Without the script, everything still shows, only the buttons don't work.
- **In a post, use the full editor, not Quick Edit.** Quick Edit swaps the post in without reloading the page, so the script doesn't start. If you already used Quick Edit, refresh the page.

## What to edit

- **Colors:** the variables at the top of the `<style>`. `--mf-g1` to `--mf-g4` are the division colors.
- **Badges:** copy a whole `<li>` to add a character. Give it `is-g1` to `is-g4`. Add `is-away` for an amber light.
- **Images:** paste the image link between the quotes in `src=""`. Best size 200 x 200.
- **Data lines:** rename Rank, Post and Origin in each `<dt>`. Add or remove `<dt>` and `<dd>` pairs.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.
- **Empty image frames** show the best size until you add a link. Images: 200 x 200 photos.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.
- **In Webpage Maker:** comments stay hidden. Keep them or delete them.

## Fonts and licenses

- Chakra Petch (Google Fonts, SIL Open Font License)
- IBM Plex Sans (Google Fonts, SIL Open Font License)

## Template rules it follows

- Every style sits under `.pr-manifest`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-manifest`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- The script reads only this page. No fetching, no polling, no scraping.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the sci-fi feel
2. Preview image
3. Features list
4. Where it goes: Webpage Maker
5. Terms: keep the credit link
6. Link to the code
