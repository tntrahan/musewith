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
- Images sit in fixed frames, so any upload size fits

## Where to paste

- **Webpage Maker (best):** paste the whole file into a new page.
- **As a thread or post:** copy only the part between the `START` and `END` comments. Place it between `[dohtml]` and `[/dohtml]`.
- **Use the full editor, not Quick Edit.** Quick Edit doesn't start the script. If you already used it, refresh the page.

## What to edit

- **Colors:** the variables at the top of the `<style>`. Each group has a pill color and a text color.
- **Rows:** to add a character, paste this after the last `</li>`. Give it `is-g1` to `is-g4`.

```html
<li class="pr-neighborhood__row is-g1">
  <div class="pr-neighborhood__img"><span>120</span><img src="" alt=""></div>
  <div class="pr-neighborhood__who"><h2 class="pr-neighborhood__name">Amet Consectetur</h2><span class="pr-neighborhood__group">Lorem Ipsum</span></div>
  <div class="pr-neighborhood__cell"><small>Age</small>27</div>
  <div class="pr-neighborhood__cell pr-neighborhood__job"><small>Job</small>Lorem ipsum</div>
  <div class="pr-neighborhood__cell pr-neighborhood__home"><small>Home</small>Dolor Street</div>
  <div class="pr-neighborhood__cell pr-neighborhood__by"><small>Played by</small>dolor</div>
</li>
```

- **Images:** paste the image link between the quotes in `src=""`. Best size 120 x 120.
- **Columns:** rename the labels row and the `<small>` labels in each row to match. Keep each value after its `<small>`.
- **Empty image frames** show the best size until you add a link. Images: 120 x 120 photos.
- **Comments:** in a post, delete every `<!-- -->` note before you submit. Jcink shows them in posts. Webpage Maker hides them.

## Fonts and credit

- DM Serif Display (Google Fonts, SIL Open Font License)
- DM Sans (Google Fonts, SIL Open Font License)
- Keep the small "designed by Parrish" link to musewith.app.

## Template rules it follows

- Every style sits under `.pr-neighborhood`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-neighborhood`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- The script reads only this page. No fetching, no polling, no scraping.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the modern feel
2. Preview image
3. Features list, including job and housing claims
4. Where it goes: Webpage Maker
5. Terms: keep the credit link
6. Link to the code
