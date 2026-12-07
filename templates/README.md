# Free templates

Free, standalone templates for play-by-post boards. Tracey posts them on RP directories and the Parrish Repository board. Later they move to the Templates section of MuseWith.

Each folder holds `template.html` (the code, ready to paste), `README.md` (where to paste it and what to edit) and `preview.png` (desktop and phone).

## Round 1 (2026-12-01): 15 templates

Three of each type. Each type uses three different genres, picked from the most popular Jcink genres: urban fantasy and supernatural, modern and slice of life, high fantasy, historical, science fiction and post-apocalyptic.

| Type | Template | Genre |
| --- | --- | --- |
| Face claim list | [Nightbloom](face-claims/nightbloom/) | Urban fantasy |
| Face claim list | [Headliner](face-claims/headliner/) | Modern |
| Face claim list | [Gaslight](face-claims/gaslight/) | Historical |
| Member directory | [Wayfarer](member-directories/wayfarer/) | High fantasy |
| Member directory | [Manifest](member-directories/manifest/) | Science fiction |
| Member directory | [Neighborhood](member-directories/neighborhood/) | Modern |
| Post template | [Afterhours](post-templates/afterhours/) | Urban fantasy |
| Post template | [Field Log](post-templates/fieldlog/) | Post-apocalyptic |
| Post template | [Parlour](post-templates/parlour/) | Historical |
| Rules page | [Fine Print](rules/fineprint/) | Modern |
| Rules page | [Codex](rules/codex/) | High fantasy |
| Rules page | [Protocol](rules/protocol/) | Science fiction |
| Guidebook | [Veilbound](guidebooks/veilbound/) | Urban fantasy |
| Guidebook | [Almanac](guidebooks/almanac/) | Post-apocalyptic |
| Guidebook | [Atlas](guidebooks/atlas/) | High fantasy |

## Checking a template

```bash
node templates/tools/check.mjs templates/<type>/<name>/template.html
```

It renders the template at 1280px and 375px, runs the repo's rendered contrast check, checks the 12px font floor and sideways scrolling, fails on smiley codes, backslashes and non-ASCII styles or scripts, and writes `preview.png`. Post templates are shown on a plain grey page, the way they sit in a skin's post area.

## Rules every template follows

The full rules are in `reference/handoffs/free-templates-session.md`. In short:

- One scoped wrapper class per template. No `:root`, no bare tag selectors.
- Colors as variables on the wrapper.
- 4.5:1 contrast for body text, 12px minimum.
- Works at 375px and desktop. Images in fixed frames with `object-fit: cover`.
- Google Fonts and Phosphor icons only. Lorem ipsum for all sample text.
- Post templates use no scripts. Page templates may, and their scripts also work pasted into a post. Scripts never fetch or poll.
- No smiley codes, `(c)`, `(r)` or `(tm)` anywhere, scripts and styles included. Jcink turns `b)`, `:P` and the rest into images inside posts, in any letter case. The checker fails on them.
- No backslashes, and plain ASCII only inside styles and scripts. Jcink posts turn them into codes. The checker fails on them.
- Scripts hide items with an inline style too, so a skin's own rules can't keep them showing.
- A small "designed by Parrish" credit.

## Holiday templates

| Type | Template | Genre |
| --- | --- | --- |
| Post template | [Hearthside](post-templates/hearthside/) | Christmas, any genre |
| Post template | [Mistletoe](post-templates/mistletoe/) | Christmas, romantic and elegant |
| Post template | [Jinglehoof](post-templates/jinglehoof/) | Christmas, playful reindeer |
| Face claim list | [Evergreen](face-claims/evergreen/) | Christmas, switches to a basic look |

## Skin filters (2026-12-07)

Seasonal effects for a whole skin, pasted at the bottom of the stylesheet and board wrapper. Not post templates, so the post rules above (smiley codes, backslashes) don't apply. Each folder has `stylesheet.css`, `wrapper.html`, `filter.json`, `README.md` and `preview.png`. Make the preview with `node templates/tools/filter-preview.mjs skin-filters/<name>` after building the site pages.

| Filter | Season |
| --- | --- |
| [Snowfall](skin-filters/snowfall/) | Winter |
| [Christmas Train](skin-filters/christmas-train/) | Christmas |
| [Event Countdown](skin-filters/event-countdown/) | Any |
| [Snow Caps](skin-filters/snow-caps/) | Winter |
