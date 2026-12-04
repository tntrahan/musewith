# Neighborhood

**Member directory** · Modern slice of life

A clean, warm directory in rows. Round photo, name, group pill, age, job, home and writer. It doubles as a job and housing claims list.

![Preview at desktop and phone width](preview.png)

## Features

- Search names, jobs and places
- Sort by name, job, home or writer
- Filter buttons built from the group names
- Four soft group pill colors
- Rows turn into small cards on phones, with labels

## Where to paste

- **Webpage Maker (best):** paste the whole file into a new page.
- **Inside a post or an existing page:** copy only the part between the `START` and `END` comments. In a post, put `[dohtml]` before it and `[/dohtml]` after it.
- Search, sort, filters and tabs use a small script. It only reads this page. It never fetches or polls anything. Webpage Maker runs it. In a post it depends on your board's HTML settings. Without the script, everything still shows, only the buttons don't work.
- **In a post, use the full editor, not Quick Edit.** Quick Edit swaps the post in without reloading the page, so the script doesn't start. If you already used Quick Edit, refresh the page.

## What to edit

- **Colors:** the variables at the top of the `<style>`. Each group has a pill color and a text color.
- **Rows:** copy a whole `<li>` to add a character. Give it `is-g1` to `is-g4`.
- **Images:** paste the image link between the quotes in `src=""`. Best size 120 x 120.
- **Columns:** rename the labels row and the `<small>` labels in each row to match. Keep each value after its `<small>`.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.
- **Empty image frames** show the best size until you add a link. Images: 120 x 120 photos.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.
- **In Webpage Maker:** comments stay hidden. Keep them or delete them.

## Fonts and licenses

- DM Serif Display (Google Fonts, SIL Open Font License)
- DM Sans (Google Fonts, SIL Open Font License)

## Template rules it follows

- Every style sits under `.pr-neighborhood`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-neighborhood`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- The script reads only this page. No fetching, no polling, no scraping.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the modern feel
2. Preview image
3. Features list, including job and housing claims
4. Where it goes: Webpage Maker
5. Terms: keep the credit link
6. Link to the code
