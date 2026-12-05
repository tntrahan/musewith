# Evergreen

**Face claim list** · Christmas, with a basic look built in

A face claim list with two looks in one file. The holiday look has a deep green page, a garland of lights, soft snow, candy cane stripes and bauble bullets. Delete one word and it becomes a clean, basic face claim you can keep all year.

Holiday look:

![Holiday look at desktop and phone width](preview.png)

Basic look:

![Basic look at desktop and phone width](preview-basic.png)

## Switching looks

Find this line near the middle of the file:

```html
<div class="pr-evergreen is-holiday">
```

- **Basic look:** delete the word `is-holiday`, so it reads `<div class="pr-evergreen">`.
- **Holiday look again:** type `is-holiday` back in.

That is the only change needed. Your claims, groups and colors stay as they are.

**Optional tidy up** once you never want the holiday look: delete the CSS between `HOLIDAY LOOK: START` and `HOLIDAY LOOK: END`, the `HOLIDAY COLORS` block, and the garland `<svg>`. The basic look works the same with or without them.

## Features

- Groups sit side by side as columns on wide screens and stack on phones
- Search box that matches any name
- Sort by face claim, character or writer
- One filter button per group, built from your group names
- Live claim count per group
- Optional "reserved" tag

## Where to paste

- **Webpage Maker (best):** paste the whole file into a new page.
- **As a thread or post:** copy only the part between the `START` and `END` comments. Place it between `[dohtml]` and `[/dohtml]`.
- **Use the full editor, not Quick Edit.** Quick Edit doesn't start the script. If you already used it, refresh the page.

## What to edit

- **Basic colors:** the first variable block at the top of the `<style>`.
- **Holiday colors:** the `HOLIDAY COLORS` block. They only apply with `is-holiday`.
- **Title and intro:** the `TEXT` spots in the header.
- **Groups:** to add one, paste this after the last `</section>` of a group. Change the group name.

```html
<section class="pr-evergreen__group">
  <div class="pr-evergreen__group-head">
    <h2 class="pr-evergreen__group-name">Group Name</h2>
    <span class="pr-evergreen__count"></span>
  </div>
  <ul class="pr-evergreen__list">
    <li class="pr-evergreen__entry"><span class="pr-evergreen__fc">Face Claim</span><span class="pr-evergreen__char">Character Name</span><span class="pr-evergreen__by">writer</span></li>
  </ul>
</section>
```

- **Claims:** to add one, paste this line inside a group's list. Face claim, character, writer, in that order.

```html
<li class="pr-evergreen__entry"><span class="pr-evergreen__fc">Face Claim</span><span class="pr-evergreen__char">Character Name</span><span class="pr-evergreen__by">writer</span></li>
```

- **Reserved:** use this line instead to stamp a claim reserved.

```html
<li class="pr-evergreen__entry"><span class="pr-evergreen__fc">Face Claim<span class="pr-evergreen__tag">reserved</span></span><span class="pr-evergreen__char">Character Name</span><span class="pr-evergreen__by">writer</span></li>
```

- **Comments:** in a post, delete every `<!-- -->` note before you submit. Jcink shows them in posts. Webpage Maker hides them. Read the `is-holiday` note first.

## Fonts and credit

- Young Serif (Google Fonts, SIL Open Font License)
- Outfit (Google Fonts, SIL Open Font License)
- The garland and snow are drawn in code. No image files.
- Keep the small "designed by Parrish" link to musewith.app.

## Template rules it follows

- Every style sits under `.pr-evergreen`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-evergreen`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better in both looks. No text is smaller than 12px.
- Works at phone width (375px) and desktop in both looks.
- The script reads only this page. No fetching, no polling, no scraping.
- No smiley codes anywhere, so Jcink can't break the script in a post.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) in both looks before handoff.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the festive look
2. Preview images: holiday and basic side by side
3. The selling point: one word turns it into a year-round face claim
4. Features list
5. Where it goes: Webpage Maker
6. Terms: keep the credit link
7. Link to the code
