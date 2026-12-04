# Afterhours

**Post template** · Urban fantasy and supernatural

A noir post with a neon pink and blue edge. Header image, big name, a mood line, and where, when and with whom.

![Preview at desktop and phone width](preview.png)

## Features

- Header image in a fixed frame
- Mood or song line
- Where, When, With strip
- Notes and credit footer
- Narrower padding and image on phones

## Where to paste

Paste the whole file into a post. The `[dohtml]` tags are already in it.

- Type your post where the Lorem ipsum is, between the two tags of the text box. Line breaks show exactly as you type them.
- Start your text right after the opening tag, with no blank line, or a blank line shows at the top.
- It uses no JavaScript.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Image:** paste the link between the quotes in `src=""`. Best size 620 x 230.
- **Name, mood line, meta:** the `TEXT` spots. Delete the mood line if you don't need it.
- **Post text:** type it in the text box.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.
- **Empty image frames** show the best size until you add a link. Images: one 620 x 230 header.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.

## Fonts and licenses

- Bebas Neue (Google Fonts, SIL Open Font License)
- Lora (Google Fonts, SIL Open Font License)

## Template rules it follows

- Every style sits under `.pr-afterhours`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-afterhours`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the noir mood
2. Preview image
3. What's in it
4. How to use it: paste into a post
5. Terms: keep the credit link
6. Link to the code
