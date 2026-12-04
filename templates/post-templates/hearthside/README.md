# Hearthside

**Post template** · Christmas and winter holidays, any genre

A cozy holiday post. Evergreen header with gentle snowfall, a string of lights, an italic name, a cranberry gift tag for your thread partner, and cream pages.

![Preview at desktop and phone width](preview.png)

## Features

- Header image in a fixed frame
- Slow snowfall around the header. It stops for readers who turn off motion on their device.
- String of lights in cranberry, gold and green
- Gift tag that says who the thread is for
- Where, When and Mood chips
- Narrower padding and image on phones

## Where to paste

Paste the whole file into a post. The `[dohtml]` tags are already in it.

- Type your post where the Lorem ipsum is, between the two tags of the text box. Line breaks show exactly as you type them.
- Start your text right after the opening tag, with no blank line, or a blank line shows at the top.
- It uses no JavaScript.

## What to edit

- **Colors:** the variables at the top of the `<style>`. Swap evergreen and cranberry for blue and silver to make it a general winter template.
- **Image:** paste the link between the quotes in `src=""`. Best size 600 x 220. Any size fits.
- **Name, gift tag, chips:** the `TEXT` spots. Delete the gift tag for a solo thread.
- **Post text:** type it in the text box.
- **Sample text:** all the Lorem ipsum is placeholder. Replace it with your own words.
- **Empty image frame** shows the best size until you add a link.

## Removing the comments

The edit notes are comments. HTML comments sit between `<!--` and `-->`. CSS comments sit between `/*` and `*/`, inside the style block.

- **In a post:** delete every HTML comment before you submit. Jcink doesn't hide them like a normal web page does, so they can show up in your post. CSS comments stay hidden, so you can keep them.

## Fonts and licenses

- Fraunces (Google Fonts, SIL Open Font License)
- Karla (Google Fonts, SIL Open Font License)
- The lights and snow are drawn in code. No image files.

## Template rules it follows

- Every style sits under `.pr-hearthside`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-hearthside`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- The image sits in a fixed frame with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- No character pairs Jcink may turn into smilies.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Credit

Keep the small "designed by Parrish" link to musewith.app. Designed and tested by Parrish.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the cozy holiday feel
2. Preview image
3. What's in it: snow, lights, gift tag
4. How to use it: paste into a post
5. Terms: keep the credit link
6. Link to the code
