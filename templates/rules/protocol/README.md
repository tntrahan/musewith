# Protocol

**Rules page** · Science fiction

A terminal window. Window bar with a file path, a blinking cursor title, a command style contents list, a warning box and rule sections with status tags.

![Preview at desktop and phone width](preview.png)

## Features

- Command style contents list that links to each section
- Warning box
- Status tags: required (red), advisory (amber), note (grey)
- Blinking cursor that stops for readers who turn off motion
- Fits phones

## Where to paste

- **Webpage Maker:** paste the whole file into a new page.
- **As a thread or post:** copy only the part between the `START` and `END` comments. Place it between `[dohtml]` and `[/dohtml]`.

## What to edit

- **Colors:** the variables at the top of the `<style>`.
- **Sections:** copy a whole `<section>` to add one. Give it the next id, like `protocol-7`, and add a matching line to the contents list.
- **Tags:** use `is-required`, `is-advisory`, or no extra class.
- **Warning box:** edit it or delete it.
- **Comments:** in a post, delete every `<!-- -->` note before you submit. Jcink shows them in posts. Webpage Maker hides them.

## Fonts and credit

- Share Tech Mono (Google Fonts, SIL Open Font License)
- IBM Plex Sans (Google Fonts, SIL Open Font License)
- Icon: warning (Phosphor Icons, MIT License), drawn inline
- Keep the small "designed by Parrish" link to musewith.app.

## Template rules it follows

- Every style sits under `.pr-protocol`. It never touches the skin, the page or other posts.
- Colors are variables on `.pr-protocol`, never on `:root`.
- Body text passes WCAG contrast of 4.5:1 or better. No text is smaller than 12px.
- Images sit in fixed frames with `object-fit: cover`, so any upload size fits.
- Works at phone width (375px) and desktop.
- No JavaScript.
- Checked with `templates/tools/check.mjs` (contrast, font size, phone width) before handoff.

## Directory post outline

Structure only. Tracey writes the words.

1. Hook: one line on the terminal look
2. Preview image
3. Features list
4. Where it goes: Webpage Maker or a post
5. Terms: keep the credit link
6. Link to the code
