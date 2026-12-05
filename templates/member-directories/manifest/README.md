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
- Images sit in fixed frames, so any upload size fits

## Where to paste

- **Webpage Maker (best):** paste the whole file into a new page.
- **As a thread or post:** copy only the part between the `START` and `END` comments. Place it between `[dohtml]` and `[/dohtml]`.
- **Use the full editor, not Quick Edit.** Quick Edit doesn't start the script. If you already used it, refresh the page.

## What to edit

- **Colors:** the variables at the top of the `<style>`. `--mf-g1` to `--mf-g4` are the division colors.
- **Badges:** to add a character, paste this after the last `</li>`. Give it `is-g1` to `is-g4`. Add `is-away` for an amber light.

```html
<li class="pr-manifest__card is-g1">
  <div class="pr-manifest__img"><span>200 x 200</span><img src="" alt=""></div>
  <h2 class="pr-manifest__name">Amet Consectetur</h2>
  <span class="pr-manifest__group">Lorem Ipsum</span>
  <dl class="pr-manifest__data"><dt>Rank</dt><dd>Lorem ipsum</dd><dt>Post</dt><dd>Dolor sit</dd><dt>Origin</dt><dd>Amet elit</dd></dl>
  <div class="pr-manifest__foot"><span class="pr-manifest__by">dolor</span><span class="pr-manifest__id">ID 0417</span></div>
</li>
```

- **Images:** paste the image link between the quotes in `src=""`. Best size 200 x 200.
- **Data lines:** rename Rank, Post and Origin in each `<dt>`. Add or remove `<dt>` and `<dd>` pairs.
- **Empty image frames** show the best size until you add a link. Images: 200 x 200 photos.
- **Comments:** in a post, delete every `<!-- -->` note before you submit. Jcink shows them in posts. Webpage Maker hides them.

## Fonts and credit

- Chakra Petch (Google Fonts, SIL Open Font License)
- IBM Plex Sans (Google Fonts, SIL Open Font License)
- Keep the small "designed by Parrish" link to musewith.app.

## Template rules it follows

- Every style sits under `.pr-manifest`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-manifest`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- The script reads only this page. No fetching, no polling, no scraping.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the sci-fi feel
2. Preview image
3. Features list
4. Where it goes: Webpage Maker
5. Terms: keep the credit link
6. Link to the code
