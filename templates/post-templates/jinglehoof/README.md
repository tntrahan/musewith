# Jinglehoof

**Post template** · Christmas, playful, any genre

A cheerful reindeer post. A candy cane stripe, a round photo wearing antlers and a jingle bell, a bold rounded name, tilted sticker chips, a naughty or nice meter and a trail of hoofprints.

![Preview at desktop and phone width](preview.png)

## Features

- Round photo in a fixed frame, with antlers and a bell drawn in code
- Three sticker chips for where, when and who with
- Naughty or nice meter with a star you slide by percent
- Hoofprint trail above the post text
- Candy cane stripe and chunky cartoon outline
- Smaller name and padding on phones

## Where to paste

Paste the whole file into a post. The `[dohtml]` tags are already in it.

- Type your post where the Lorem ipsum is, between the two tags of the text box. Line breaks show exactly as you type them.
- Start your text right after the opening tag, with no blank line, or a blank line shows at the top.
- It uses no JavaScript.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Photo:** paste the link between the quotes in `src=""`. Best size 300 x 300. Any size fits.
- **Name and stickers:** the `TEXT` spots. The stickers take any words.
- **Meter:** change the % in `style="--v: 80%"`. 0% puts the star at the left end, 100% at the right. Rename the two labels, or delete the whole meter block.
- **Post text:** type it in the text box.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.

## Fonts and licenses

- Fredoka (Google Fonts, SIL Open Font License)
- Nunito (Google Fonts, SIL Open Font License)
- Icon: star (Phosphor Icons, MIT License), drawn inline
- Antlers, bell and hoofprints are drawn in code. No image files.

## Template rules it follows

- Every style sits under `.pr-jinglehoof`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-jinglehoof`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- The photo sits in a fixed frame with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- No character pairs Jcink may turn into smilies.
- An original reindeer. No famous reindeer characters.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the playful feel
2. Preview image
3. What's in it: antlers, stickers, naughty or nice meter
4. How to use it: paste into a post
5. Terms: keep the credit link
6. Link to the code
