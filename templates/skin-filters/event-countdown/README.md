# Event Countdown

**Skin filter** · Any season, any skin

A small badge in the corner of your index counts down to any date: a plot event, a board opening, an activity check or a holiday. While the event is on, it says so. Readers can close it.

## Features

- Counts down in days and hours, then hours and minutes
- Every reader counts to the same moment, whatever their time zone
- Your own words before the time and while the event is on
- Optional link to your event thread or page
- Goes away on its own when the event ends
- Steps aside while it would cover Jcink's copyright line
- Shows on the index only, or on every page if you like
- Two blocks to paste, and two blocks to delete when it's over

## Where to paste

1. Copy the **Stylesheet** block and paste it at the very bottom of your stylesheet.
2. Copy the **Board wrapper** block and paste it at the very bottom of your board wrapper.

To remove it, delete each block from its START line down to its END line.

## What to edit

All of these are in the wrapper block.

- **The event:** `data-name`.
- **When:** `data-date`, as year-month-day hour:minute on a 24 hour clock, like `2026-12-31 20:00`.
- **Time zone:** `data-utc-offset`, your hours from UTC. New York is -5, Chicago -6, Denver -7, Los Angeles -8 and London 0. In summer time, New York is -4. Leave it empty to use each reader's own clock.
- **Link:** `data-link`, a page to open when it's clicked. Leave it empty for no link.
- **Words:** `data-before` sits before the time left. `data-live` shows while the event is on, for `data-live-hours` hours.
- **Corner:** `data-corner`: right or left.
- **Colors:** `--mwfx-count-bg` and `--mwfx-count-text` at the top of the stylesheet block. Keep them readable together.
- **Every page:** change `everyPage = false` to `everyPage = true`.

## Fonts and credit

- Uses your skin's own font. No images or outside files.
- Keep the START line. It carries the small MuseWith credit.
