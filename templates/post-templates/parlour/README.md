# Parlour

**Post template** · Historical (Regency to Victorian)

An ivory letter page with a double gold frame, an oval portrait, an italic name, a drop cap and a wax seal with the character's initial.

![Preview at desktop and phone width](preview.png)

## Features

- Oval portrait in a fixed frame
- Date, place and company line
- Automatic drop cap on the first letter
- Wax seal initial
- Justified text on desktop, left aligned on phones
- Images sit in fixed frames, so any upload size fits

## Where to paste

Paste the whole file into a post. The `[dohtml]` tags are already in it.

- Type your post where the Lorem ipsum is, between the two tags of the text box. Line breaks show exactly as you type them.
- Start your text right after the opening tag, with no blank line, or a blank line shows at the top.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Portrait:** paste the link between the quotes in `src=""`. Best size 260 x 330.
- **Name and meta line:** the `TEXT` spots.
- **Seal:** change the letter.
- **Post text:** type it in the text box. The first letter becomes the drop cap.
- **Empty image frames** show the best size until you add a link. Images: one 260 x 330 portrait.
- **Comments:** delete every `<!-- -->` note before you submit. Jcink shows them in posts.

## Fonts and credit

- Playfair Display (Google Fonts, SIL Open Font License)
- EB Garamond (Google Fonts, SIL Open Font License)
- Keep the small "designed by Parrish" link to musewith.app.

## Template rules it follows

- Every style sits under `.pr-parlour`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-parlour`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the period feel
2. Preview image
3. What's in it
4. How to use it: paste into a post
5. Terms: keep the credit link
6. Link to the code
