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
- **Inside a post or an existing page:** copy only the part between the `START` and `END` comments. In a post, put `[dohtml]` before it and `[/dohtml]` after it.
- Search, sort and filters use a small script. It works on a page and in a post. It only reads this page. It never fetches or polls anything. Without the script, everything still shows, only the buttons don't work.
- **In a post, use the full editor, not Quick Edit.** Quick Edit swaps the post in without reloading the page, so the script doesn't start. If you already used Quick Edit, refresh the page.

## What to edit

- **Basic colors:** the first variable block at the top of the `<style>`.
- **Holiday colors:** the `HOLIDAY COLORS` block. They only apply with `is-holiday`.
- **Title and intro:** the `TEXT` spots in the header.
- **Groups:** copy a whole `<section>` to add one. Rename the `<h2>` to rename it. The filter buttons update on their own.
- **Claims:** one `<li>` per claim: face claim, character, writer, in that order.
- **Reserved:** add `<span class="pr-evergreen__tag">reserved</span>` after the face claim name. Delete it when the claim is taken.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.
- **In Webpage Maker:** comments stay hidden. Keep them or delete them.
- **Evergreen:** read the `is-holiday` note first, since it tells you how to switch looks. Then delete it with the other HTML comments.

## Fonts and licenses

- Young Serif (Google Fonts, SIL Open Font License)
- Outfit (Google Fonts, SIL Open Font License)
- The garland and snow are drawn in code. No image files.

## Template rules it follows

- Every style sits under `.pr-evergreen`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-evergreen`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better in both looks. No text is smaller than 12px.
- Works at phone width (375px) and desktop in both looks.
- The script reads only this page. No fetching, no polling, no scraping.
- No smiley codes anywhere, so Jcink can't break the script in a post.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) in both looks before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the festive look
2. Preview images: holiday and basic side by side
3. The selling point: one word turns it into a year-round face claim
4. Features list
5. Where it goes: Webpage Maker
6. Terms: keep the credit link
7. Link to the code
