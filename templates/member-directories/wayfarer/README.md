# Wayfarer

**Member directory** · High fantasy

Portrait cards on parchment. Each card has a colored group banner, a 3:4 portrait, the character name in Cinzel, a details line and the writer.

![Preview at desktop and phone width](preview.png)

## Features

- Search box
- Sort by name, group or writer
- Filter buttons built from the group names on the cards
- Four group colors
- Two cards per row on phones
- Images sit in fixed frames, so any upload size fits

## Where to paste

- **Webpage Maker (best):** paste the whole file into a new page.
- **As a thread or post:** copy only the part between the `START` and `END` comments. Place it between `[dohtml]` and `[/dohtml]`.
- **Use the full editor, not Quick Edit.** Quick Edit doesn't start the script. If you already used it, refresh the page.

## What to edit

- **Colors:** the variables at the top of the `<style>`. `--wf-g1` to `--wf-g4` are the banner colors.
- **Cards:** to add a character, paste this after the last `</li>`. Give it `is-g1`, `is-g2`, `is-g3` or `is-g4` for its banner color.

```html
<li class="pr-wayfarer__card is-g1">
  <div class="pr-wayfarer__img"><span>300 x 400</span><img src="" alt=""></div>
  <span class="pr-wayfarer__group">Lorem Ipsum</span>
  <h2 class="pr-wayfarer__name">Amet Consectetur</h2>
  <p class="pr-wayfarer__details">Lorem · Dolor sit</p>
  <p class="pr-wayfarer__by">dolor</p>
</li>
```

- **Images:** paste the image link between the quotes in `src=""`. Best size 300 x 400. Any size fits.
- **Details line:** use it for race, class, age or anything you like.
- **Empty image frames** show the best size until you add a link. Images: 300 x 400 portraits.
- **Comments:** in a post, delete every `<!-- -->` note before you submit. Jcink shows them in posts. Webpage Maker hides them.

## Fonts and credit

- Cinzel (Google Fonts, SIL Open Font License)
- Alegreya (Google Fonts, SIL Open Font License)
- Keep the small "designed by Parrish" link to musewith.app.

## Template rules it follows

- Every style sits under `.pr-wayfarer`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-wayfarer`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- The script reads only this page. No fetching, no polling, no scraping.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the fantasy feel
2. Preview image
3. Features list
4. Where it goes: Webpage Maker
5. Terms: keep the credit link
6. Link to the code
