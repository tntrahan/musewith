# Snow Caps

**Skin filter** · Winter and Christmas, any skin

A little snow settles on top of each category header. No motion at all, so it suits boards that want a quiet seasonal touch.

## Features

- Snow sits on top of every category header on your index
- Works with Jcink's own headers or your skin's
- No motion, so every reader sees it
- Never covers or moves Jcink's ad
- Shows on the index only, or on every page if you like
- Two blocks to paste, and two blocks to delete when the season ends

## Where to paste

1. Copy the **Stylesheet** block and paste it at the very bottom of your stylesheet.
2. Copy the **Board wrapper** block and paste it at the very bottom of your board wrapper.

To remove it, delete each block from its START line down to its END line.

## What to edit

- **Which boxes get snow:** `data-target` in the wrapper block, with its dot. Jcink's own category headers use `.maintitle`. Many skins use their own class. To find yours, ask the skin's maker, or right-click a category header and pick Inspect. Several work too: `.maintitle, .my-header`.
- **Snow color:** `--mwfx-cap-color` at the top of the stylesheet block.
- **Cut off snow:** your headers hide anything outside their edges (`overflow: hidden`). Ask your skin's maker, or use a box just outside the header.
- **Every page:** change `everyPage = false` to `everyPage = true` in the wrapper block.

## Fonts and credit

- No fonts, images or outside files. The snow is drawn in code.
- Keep the START line. It carries the small MuseWith credit.
