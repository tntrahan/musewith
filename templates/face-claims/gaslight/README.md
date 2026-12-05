# Gaslight

**Face claim list** · Historical (Victorian and Gilded Age)

A period face claim list. Each claim is a cream calling card with a double border, set on deep green with brass rules.

![Preview at desktop and phone width](preview.png)

## Features

- Search box that matches any name
- Sort by face claim, character or writer
- Filter buttons built from your group names
- Live claim count per group
- Optional "reserved" stamp in the card corner
- Cards fill the row on wide screens and stack on phones

## Where to paste

- **Webpage Maker (best):** paste the whole file into a new page.
- **As a thread or post:** copy only the part between the `START` and `END` comments. Place it between `[dohtml]` and `[/dohtml]`.
- **Use the full editor, not Quick Edit.** Quick Edit doesn't start the script. If you already used it, refresh the page.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Title and intro:** the `TEXT` spot in the header.
- **Groups:** to add one, paste this after the last `</section>` of a group. Change the group name.

```html
<section class="pr-gaslight__group">
  <div class="pr-gaslight__group-head">
    <h2 class="pr-gaslight__group-name">Group Name</h2>
    <span class="pr-gaslight__count"></span>
  </div>
  <ul class="pr-gaslight__list">
    <li class="pr-gaslight__entry"><span class="pr-gaslight__fc">Face Claim</span><span class="pr-gaslight__char">Character Name</span><span class="pr-gaslight__by">writer</span></li>
  </ul>
</section>
```

- **Claims:** to add one, paste this line inside a group's list. Face claim, character, writer, in that order.

```html
<li class="pr-gaslight__entry"><span class="pr-gaslight__fc">Face Claim</span><span class="pr-gaslight__char">Character Name</span><span class="pr-gaslight__by">writer</span></li>
```

- **Reserved:** use this line instead to stamp a claim reserved.

```html
<li class="pr-gaslight__entry"><span class="pr-gaslight__fc">Face Claim</span><span class="pr-gaslight__char">Character Name</span><span class="pr-gaslight__by">writer</span><span class="pr-gaslight__tag">reserved</span></li>
```

- **Comments:** in a post, delete every `<!-- -->` note before you submit. Jcink shows them in posts. Webpage Maker hides them.

## Fonts and credit

- Cormorant SC (Google Fonts, SIL Open Font License)
- Libre Caslon Text (Google Fonts, SIL Open Font License)
- Keep the small "designed by Parrish" link to musewith.app.

## Template rules it follows

- Every style sits under `.pr-gaslight`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-gaslight`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- The script reads only this page. No fetching, no polling, no scraping.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the period feel
2. Preview image
3. Features list
4. Where it goes: Webpage Maker
5. Terms: keep the credit link
6. Link to the code
