# Mistletoe

**Post template** · Christmas, romantic and elegant, any genre

A romantic holiday post for two. A mistletoe sprig on a wine ribbon hangs over two arched portraits. Script names joined by a gold ampersand, a slim details line, soft champagne pages and a quote box.

![Preview at desktop and phone width](preview.png)

## Features

- Two arched portraits in fixed frames, for couple threads
- Mistletoe sprig drawn in code
- Script names with a gold ampersand
- Thread details line between gold rules
- Optional quote box for a spoken line
- Works for solo threads too: delete the second portrait and the ampersand
- Smaller portraits and names on phones

## Where to paste

Paste the whole file into a post. The `[dohtml]` tags are already in it.

- Type your post where the Lorem ipsum is, between the two tags of the text box. Line breaks show exactly as you type them.
- Start your text right after the opening tag, with no blank line, or a blank line shows at the top.
- It uses no JavaScript.

## What to edit

- **Colors:** the variables at the top of the `<style>`. `--mt-gold` is for lines. `--mt-gold-text` is a darker gold so the ampersand stays readable.
- **Portraits:** paste each link between the quotes in `src=""`. Best size 300 x 400. Any size fits.
- **Names, line, details:** the `TEXT` spots.
- **Solo thread:** delete the second portrait `<div>` and the `<span>&amp;</span>`.
- **Quote box:** edit it or delete it.
- **Post text:** type it in the text box.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.

## Fonts and licenses

- Pinyon Script (Google Fonts, SIL Open Font License)
- Libre Baskerville (Google Fonts, SIL Open Font License)
- Cinzel (Google Fonts, SIL Open Font License)
- Icon: heart (Phosphor Icons, MIT License), drawn inline
- The mistletoe is drawn in code. No image files.

## Template rules it follows

- Every style sits under `.pr-mistletoe`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-mistletoe`, never on `:root`.
- All text passes WCAG contrast. Body text is 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- No character pairs Jcink may turn into smilies.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the romantic mood
2. Preview image
3. What's in it: two portraits, mistletoe, quote box, solo option
4. How to use it: paste into a post
5. Terms: keep the credit link
6. Link to the code
