# Snowfall

**Skin filter** · Winter and Christmas, any skin

Snow drifts down your board's index. Some flakes are soft dots and some are six-armed. Add it for the season, then take it out when winter ends.

## Features

- Round and six-armed flakes, each falling at its own pace
- Behind your boxes or in front of them
- Never blocks clicks, and never covers or moves Jcink's ad
- Shows on the index only, or on every page if you like
- Readers who turn off motion on their device don't see it
- Two blocks to paste, and two blocks to delete when the season ends

## Where to paste

1. Copy the **Stylesheet** block and paste it at the very bottom of your stylesheet.
2. Copy the **Board wrapper** block and paste it at the very bottom of your board wrapper.

To remove it, delete each block from its START line down to its END line.

## What to edit

- **How much snow:** `data-amount` in the wrapper block, from 10 to 150.
- **How fast:** `data-speed`: slow, normal or fast.
- **Behind or in front:** `data-layer`: back or front. With front, `data-top` sets how far down the snow starts, in px, so it stays below the ad.
- **Flake color:** `--mwfx-snow-color` at the top of the stylesheet block.
- **Every page:** change `everyPage = false` to `everyPage = true` in the wrapper block.

## Fonts and credit

- No fonts, images or outside files. The flakes are drawn in code.
- Keep the START line. It carries the small MuseWith credit.
