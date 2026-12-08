# Page regions: inventory before F6

Written 2026-12-08, before any F6 code (plan `docs/editor-plan-free-placement.md`, section 5.6). It records where the page's containers sit today, so F6 changes nothing a skin already shows.

## The base wrapper today

`library/base/wrapper.html`, in page order:

| Spot | Filled by | Where it sits |
| --- | --- | --- |
| `{{raw:navigation}}` | the navigation part when `place` is `above`, and every sidebar and rail part | inside `#mw-shell`, before `#wrapper`, full width |
| `{{raw:zone-above}}` | the zone slot `above` ("Above the header") | first thing in `#wrapper` |
| `<div id="logo">{{raw:header}}</div>` | the header part | every header part styles `#logo` as its box |
| `{{raw:navigation-below}}` | the navigation part when `place` is `below` | under the header |
| `<% BOARD HEADER %>` | Jcink: the ad | never moves |
| `{{raw:crumbs}}` | the navigation part's `crumbs.html` (Centered, None, Rail, Ribbons, Sidebar, Two rows). Foundation prints `<% NAVIGATION %>` inside its own bar | under the ad |
| `{{raw:zone-under}}` | the zone slot `under` ("Above the board") | under the breadcrumb |
| `{{raw:zone-left}}` | the zone slot `left` | beside the board. `#wrapper` turns into a three column grid only while a side holds a piece (`zones.css`) |
| `#innerwrapper` | Jcink: the board, the skin selector, the copyright notice, the credit | never moves |
| `{{raw:zone-right}}` | the zone slot `right` | beside the board |
| `{{raw:zone-footer}}` | the zone slot `footer` | under the board |

The five zone slots come with every header pick (`loadPart` in `src/render/jcink.ts` adds `library/base/zones/`). Their pieces are keyed under the header part (`slot:header.<part>/above` and so on). `splitZones` in `src/render/frame.ts` pulls them out of the header's wrapper into the zone spots. An empty zone prints nothing.

`navigationSlots` in `src/render/frame.ts` picks `navigation` or `navigation-below` from the navigation part's `place` option (top bars only).

## Navigation parts

| Part | Kind | Options that place it | Phones |
| --- | --- | --- | --- |
| Foundation | top bar | `place` above or below, `sticky` | menu links hide under 900 px, a floating button opens the sticky sidebar |
| Centered | top bar | `place`, `sticky` | stacks |
| Bookmark ribbons | top bar | `place` | stacks |
| Two rows | top bar | `place`, `sticky` | stacks |
| No navigation bar | account line | none | stays a line |
| Sidebar | side column | `side` left or right. `#mw-shell` becomes a grid with `--sidebar-width` | under 1100 px it becomes a bar at the top, in the page flow |
| Icon rail | side column | `side` left or right. `#mw-shell` grid with `--rail-width` | under 1100 px a bar at the top |

Every navigation part offers `phonebar`, the bar of board links fixed to the bottom of phone screens (base wrapper).

## Header parts

Foundation, Hero image, Slim banner, Split cover, Arched window, Build your own and No header. All print inside `#logo`, which each styles. None has a phone layout that depends on where `#logo` sits.

## The default page plan for every part pair

A skin with no `layout.page` uses the plan its parts imply. These are the defaults F6 reads, and the plan printed this way must give byte-identical output:

| Navigation | Top | Under | Left | Right | Bottom |
| --- | --- | --- | --- | --- | --- |
| A top bar, `place` above (the default) | navigation, header | crumbs | | | |
| A top bar, `place` below | header, navigation | crumbs | | | |
| No navigation bar | navigation, header | crumbs | | | |
| Sidebar or Icon rail, `side` left | header | crumbs | navigation | | |
| Sidebar or Icon rail, `side` right | header | crumbs | | navigation | |

The zone slots stay where they are as each region's own box: above (top, after the containers that sit outside `#wrapper`), under (under), left, right and footer (bottom).

## Decisions for F6

- The zone slots are the region boxes. Their keys stay `slot:header.<part>/<zone>`, so no saved skin needs a migration for them. This changes plan 5.6's `region:left` keys.
- A sidebar or rail moving between left and right sets its `side` option, so its own CSS keeps working. A top bar moving between top and under sets `place`. Bottom is new: the bar prints at the footer spot.
- The header always prints inside `<div id="logo">`, wherever it goes, since every header part styles `#logo`.
- With no `layout.page`, the wrapper output is byte-identical (golden test).
