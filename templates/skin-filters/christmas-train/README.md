# Christmas Train

**Skin filter** · Christmas, any skin

A little steam train crosses the bottom of the screen now and then. Its middle car counts the days left until Christmas, and on the day it says Merry Christmas.

## Features

- Counts the days to December 25 on each reader's own calendar
- Your own words on the sign, the last day and Christmas Day
- Runs left to right or right to left
- Steps aside while it would cover Jcink's copyright line
- Shows on the index only, or on every page if you like
- Readers who turn off motion on their device don't see it
- Two blocks to paste, and two blocks to delete when the season ends

## Where to paste

1. Copy the **Stylesheet** block and paste it at the very bottom of your stylesheet.
2. Copy the **Board wrapper** block and paste it at the very bottom of your board wrapper.

To remove it, delete each block from its START line down to its END line.

## What to edit

- **The sign:** `data-text` in the wrapper block. `{n}` is the number of days. `data-one` is the sign on the last day, and `data-day` is the sign on Christmas Day.
- **How often:** `data-every`, about how many seconds between trips.
- **Which way:** `data-direction`: right or left.
- **Car colors:** `--mwfx-train-car`, `--mwfx-train-car-2` and `--mwfx-train-wheel` at the top of the stylesheet block. Keep `--mwfx-train-text` readable on `--mwfx-train-car-2`, since the sign sits on it.
- **Engine size:** `--mwfx-train-engine-width`.
- **Your own engine:** upload an image facing right to your File Manager and paste its link in the engine's `src`.
- **Every page:** change `everyPage = false` to `everyPage = true` in the wrapper block.

## Fonts and credit

- Steam engine: Openclipart, public domain, hosted on musewith.app
- The cars are drawn in code. No fonts.
- Keep the START line. It carries the small MuseWith credit.
