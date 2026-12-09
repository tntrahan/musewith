
## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.

## Claude Code asked (2026-12-09 21:54)

# Round 2: canvases for the rest of the builder

Your round 1 review, in full:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.


## What I change

1. Track model (your point 1). Rows are no longer all `minmax(8px, auto)`. The renderer writes an
   explicit `grid-template-rows`: every row is a fixed 8 px, except the last row of each live piece,
   which is `minmax(8px, auto)`. A live piece spans fixed rows plus one auto row at its bottom, so
   all its extra height goes into that one track. Pieces beside it on its fixed rows never move.
   Pieces that start below its last row move down by its growth, in every copy, with no script.
   Two live pieces side by side each grow their own last row. A piece that starts above a live
   piece's last row and ends below it is stretched by that growth (start aligned, so it only gains
   space under it). After the last row, `grid-auto-rows: 8px`. Example: post text on rows 4 to 34
   grows by 600 px. Only row 34 grows. Badges on rows 5, 10 and 20 beside it stay where they are.
   The footer buttons on row 36 move down 600 px.
2. Panels (your point 2). Panels in these templates stretch (`align-self: stretch`), so a panel that
   spans a live piece's last row grows with it and keeps enclosing it. The editor, when a live piece
   is dropped or resized past a panel's edge, grows the panel to enclose it (the push-down rule's
   mirror), so a post card always encloses the post text.
3. Mini profile (your point 3). The `|mini_profile|` piece in the post_row canvas is `live: "grow"`,
   so it gets its own auto row like the post text.
4. Order (your point 4). L1 navigation (wrapper, single copy, beside the header canvas but its own
   canvas), then L2 post_row with mini_profile, L3 profile, L4 forum_row, L5 topic_row,
   L6 memberlist_row, L7 board_stats.
5. Copies (your point 5). The preview already shows at most 4 posts (a real captured 4-post thread),
   8 forums and 10 topics, captured from the test board. The editor selects the copy the buyer
   clicked and outlines the others faintly (built in F5), every rule is class based, and the canvas
   styles are written once per template, not per copy. I keep the sample pages as they are, since
   the owner wants a realistic thread, and add a check that a drag on a topic page stays under 16 ms
   per frame on a mid-range laptop profile (CPU slowed 4 times).

Is the plan right now? Anything in point 1 that breaks (for example, a live piece whose last row is
also the first row of another piece, or a piece fully inside a live piece's rows, like a badge laid
over the post text)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the revised plan.

---

### 1. Two side-by-side dynamic pieces (`post_row` + `mini_profile`) break the track algorithm
* **What goes wrong:** CSS Grid row tracks run across all 48 columns horizontally. If `mini_profile` spans rows 2–25 (making row 25 `minmax(8px, auto)`) and `post_text` spans rows 2–45 (making row 45 `minmax(8px, auto)`), `post_text` spans **both** auto rows (25 and 45). 
Under the CSS Grid track sizing specification (§11.5.1), when an item spans multiple intrinsic tracks, excess height is distributed across **all** spanned intrinsic tracks. When a buyer writes a 1,500-word post, the browser distributes the extra height into *both* row 25 and row 45. Row 25 blows open by hundreds of pixels, tearing open a massive empty vertical hole inside the mini-profile column. Conversely, if a character has 15 custom profile fields, row 25 expands across the post column, shoving down whatever post row content happens to be below row 25.
* **In which case:** Every single roleplay `post_row` layout where the mini-profile sits to the left or right of the post text (standard Jcink topic layout).
* **What to do instead:** You cannot resolve two independent, side-by-side variable-height elements on the same unified 2D micro-row grid. 
The canvas for `post_row` must split into independent vertical flows:
1. A macro column layout (e.g. left column for mini-profile, right column for post body).
2. Inside each dynamic column, live text flows naturally as a 1D block (`flex` or vertical stack). 
Do not attempt to run a single 48-column $\times$ 8px grid across both the mini-profile and the post content simultaneously if both are `live: "grow"`.

---

### 2. Accidental track-sharing on the auto row
* **What goes wrong:** You designated the *last row* of a live piece as `minmax(8px, auto)`. If a buyer places any other piece (e.g., a timestamp, a signature line, an online badge, or an award icon) on that exact same row index anywhere across the 48 columns, that piece shares the auto track. When the live piece expands by 800px, that track expands by 800px, throwing that innocent sibling item out of alignment.
* **In which case:** Any layout where an author places an element adjacent to or baseline-aligned with the bottom of a dynamic text box.
* **What to do instead:** If using grid tracks for dynamic expansion, the builder must enforce a "track exclusion zone": no other piece may occupy or intersect an auto-expanding row track across the entire canvas width. If another piece is placed there, the editor must push it to row $N+1$ (the next fixed 8px row).

---

### 3. Badges and elements laid over `live: "grow"` text
* **What goes wrong:** Claude specifically asked about badges laid over post text. If a badge is placed inside the rows of a live text piece (rows 4–34), rows 4–33 are fixed 8px tracks. The badge will stay statically pinned at the top. If the buyer meant for the badge to sit at the *bottom* of the text (like a signature stamp or word count pill), it will not follow the text down as the text grows—it will stay stuck at row 20 while the text expands 1,000px past it. Furthermore, if the badge touches row 34, it will be deformed or vertically stretched.
* **In which case:** Any user trying to place floating badges, word counters, or character icons inside or over the post text area.
* **What to do instead:** Live growing text (`live: "grow"`) cannot support free-floating overlay children on the grid. Disallow overlapping elements on top of `live: "grow"` pieces in the editor, or treat overlays as anchored sub-elements within the live piece's block template.

---

### 4. Panels enclosing dynamic content
* **What goes wrong:** Setting panels to `align-self: stretch` only stretches the panel to the end of its assigned track span. If a panel spans rows 1–45 (enclosing post text), and below the post text on row 46 is a signature, row 45 expands. The signature drops to row 46 (which is now 800px lower). But the panel was only drawn to row 45! The signature gets pushed *out of the panel* onto the unstyled page background.
* **In which case:** Any post card design where the panel is supposed to enclose both post text and signature/footer buttons.
* **What to do instead:** For dynamic canvases (`post_row`, `profile`), a card panel must not have a static row height `h`. It must span the entire vertical container (`grid-row: 1 / -1`) or be designated as the canvas background wrapper itself.

---

VERDICT: CHANGES
1. Abandon the single 48-column unified micro-grid for side-by-side dynamic elements (`post_row` and `mini_profile`). Split side-by-side variable content into isolated column containers (or sub-canvases) so expanding post text does not distribute height into mini-profile tracks.
2. Forbid any other element from sharing the row index of an auto-expanding row track across all 48 columns.
3. Explicitly disallow free-placement overlays directly on top of `live: "grow"` pieces, as fixed grid tracks cannot anchor to dynamic text baselines.
4. Set container panels on dynamic canvases to span `1 / -1` rather than fixed row spans so pushed-down footers and signatures remain enclosed inside the card.

## Claude Code asked (2026-12-09 22:01)

# Round 3: canvases for the rest of the builder

The discussion so far (rounds 1 and 2, my revised plan is round 2's question):


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.

## Claude Code asked (2026-12-09 21:54)

# Round 2: canvases for the rest of the builder

Your round 1 review, in full:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.


## What I change

1. Track model (your point 1). Rows are no longer all `minmax(8px, auto)`. The renderer writes an
   explicit `grid-template-rows`: every row is a fixed 8 px, except the last row of each live piece,
   which is `minmax(8px, auto)`. A live piece spans fixed rows plus one auto row at its bottom, so
   all its extra height goes into that one track. Pieces beside it on its fixed rows never move.
   Pieces that start below its last row move down by its growth, in every copy, with no script.
   Two live pieces side by side each grow their own last row. A piece that starts above a live
   piece's last row and ends below it is stretched by that growth (start aligned, so it only gains
   space under it). After the last row, `grid-auto-rows: 8px`. Example: post text on rows 4 to 34
   grows by 600 px. Only row 34 grows. Badges on rows 5, 10 and 20 beside it stay where they are.
   The footer buttons on row 36 move down 600 px.
2. Panels (your point 2). Panels in these templates stretch (`align-self: stretch`), so a panel that
   spans a live piece's last row grows with it and keeps enclosing it. The editor, when a live piece
   is dropped or resized past a panel's edge, grows the panel to enclose it (the push-down rule's
   mirror), so a post card always encloses the post text.
3. Mini profile (your point 3). The `|mini_profile|` piece in the post_row canvas is `live: "grow"`,
   so it gets its own auto row like the post text.
4. Order (your point 4). L1 navigation (wrapper, single copy, beside the header canvas but its own
   canvas), then L2 post_row with mini_profile, L3 profile, L4 forum_row, L5 topic_row,
   L6 memberlist_row, L7 board_stats.
5. Copies (your point 5). The preview already shows at most 4 posts (a real captured 4-post thread),
   8 forums and 10 topics, captured from the test board. The editor selects the copy the buyer
   clicked and outlines the others faintly (built in F5), every rule is class based, and the canvas
   styles are written once per template, not per copy. I keep the sample pages as they are, since
   the owner wants a realistic thread, and add a check that a drag on a topic page stays under 16 ms
   per frame on a mid-range laptop profile (CPU slowed 4 times).

Is the plan right now? Anything in point 1 that breaks (for example, a live piece whose last row is
also the first row of another piece, or a piece fully inside a live piece's rows, like a badge laid
over the post text)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the revised plan.

---

### 1. Two side-by-side dynamic pieces (`post_row` + `mini_profile`) break the track algorithm
* **What goes wrong:** CSS Grid row tracks run across all 48 columns horizontally. If `mini_profile` spans rows 2–25 (making row 25 `minmax(8px, auto)`) and `post_text` spans rows 2–45 (making row 45 `minmax(8px, auto)`), `post_text` spans **both** auto rows (25 and 45). 
Under the CSS Grid track sizing specification (§11.5.1), when an item spans multiple intrinsic tracks, excess height is distributed across **all** spanned intrinsic tracks. When a buyer writes a 1,500-word post, the browser distributes the extra height into *both* row 25 and row 45. Row 25 blows open by hundreds of pixels, tearing open a massive empty vertical hole inside the mini-profile column. Conversely, if a character has 15 custom profile fields, row 25 expands across the post column, shoving down whatever post row content happens to be below row 25.
* **In which case:** Every single roleplay `post_row` layout where the mini-profile sits to the left or right of the post text (standard Jcink topic layout).
* **What to do instead:** You cannot resolve two independent, side-by-side variable-height elements on the same unified 2D micro-row grid. 
The canvas for `post_row` must split into independent vertical flows:
1. A macro column layout (e.g. left column for mini-profile, right column for post body).
2. Inside each dynamic column, live text flows naturally as a 1D block (`flex` or vertical stack). 
Do not attempt to run a single 48-column $\times$ 8px grid across both the mini-profile and the post content simultaneously if both are `live: "grow"`.

---

### 2. Accidental track-sharing on the auto row
* **What goes wrong:** You designated the *last row* of a live piece as `minmax(8px, auto)`. If a buyer places any other piece (e.g., a timestamp, a signature line, an online badge, or an award icon) on that exact same row index anywhere across the 48 columns, that piece shares the auto track. When the live piece expands by 800px, that track expands by 800px, throwing that innocent sibling item out of alignment.
* **In which case:** Any layout where an author places an element adjacent to or baseline-aligned with the bottom of a dynamic text box.
* **What to do instead:** If using grid tracks for dynamic expansion, the builder must enforce a "track exclusion zone": no other piece may occupy or intersect an auto-expanding row track across the entire canvas width. If another piece is placed there, the editor must push it to row $N+1$ (the next fixed 8px row).

---

### 3. Badges and elements laid over `live: "grow"` text
* **What goes wrong:** Claude specifically asked about badges laid over post text. If a badge is placed inside the rows of a live text piece (rows 4–34), rows 4–33 are fixed 8px tracks. The badge will stay statically pinned at the top. If the buyer meant for the badge to sit at the *bottom* of the text (like a signature stamp or word count pill), it will not follow the text down as the text grows—it will stay stuck at row 20 while the text expands 1,000px past it. Furthermore, if the badge touches row 34, it will be deformed or vertically stretched.
* **In which case:** Any user trying to place floating badges, word counters, or character icons inside or over the post text area.
* **What to do instead:** Live growing text (`live: "grow"`) cannot support free-floating overlay children on the grid. Disallow overlapping elements on top of `live: "grow"` pieces in the editor, or treat overlays as anchored sub-elements within the live piece's block template.

---

### 4. Panels enclosing dynamic content
* **What goes wrong:** Setting panels to `align-self: stretch` only stretches the panel to the end of its assigned track span. If a panel spans rows 1–45 (enclosing post text), and below the post text on row 46 is a signature, row 45 expands. The signature drops to row 46 (which is now 800px lower). But the panel was only drawn to row 45! The signature gets pushed *out of the panel* onto the unstyled page background.
* **In which case:** Any post card design where the panel is supposed to enclose both post text and signature/footer buttons.
* **What to do instead:** For dynamic canvases (`post_row`, `profile`), a card panel must not have a static row height `h`. It must span the entire vertical container (`grid-row: 1 / -1`) or be designated as the canvas background wrapper itself.

---

VERDICT: CHANGES
1. Abandon the single 48-column unified micro-grid for side-by-side dynamic elements (`post_row` and `mini_profile`). Split side-by-side variable content into isolated column containers (or sub-canvases) so expanding post text does not distribute height into mini-profile tracks.
2. Forbid any other element from sharing the row index of an auto-expanding row track across all 48 columns.
3. Explicitly disallow free-placement overlays directly on top of `live: "grow"` pieces, as fixed grid tracks cannot anchor to dynamic text baselines.
4. Set container panels on dynamic canvases to span `1 / -1` rather than fixed row spans so pushed-down footers and signatures remain enclosed inside the card.


## What I change after round 2

The buyer still sees and edits one canvas (48 columns, 8 px rows, frames). The renderer no longer
prints a dynamic template's canvas as one grid. It prints bands and lanes, computed from the frames:

1. Lanes. Inside a band, pieces whose column ranges overlap (directly or through a chain of other
   pieces) form one lane. Lanes never share columns. The band prints as a grid of its lanes side by
   side (`grid-template-columns` from the lanes' column ranges, gaps as empty tracks), and each lane
   prints as its own grid: its columns, fixed 8 px rows, and `minmax(8px, auto)` only for the last
   row of each live piece in that lane. So the post text lane and the mini profile lane grow on
   their own (your point 1). Each lane's height is its own content. The band's height is its
   tallest lane.
2. Bands. A piece whose column range spans two lanes (a header strip, a footer bar, a signature
   across the whole width) ends the band above it: the canvas is cut into horizontal bands at each
   such piece's top row, so it and everything below it sit after the tallest lane. Each band is a
   block in normal flow, so nothing ever overlaps the band below. When frames don't cut cleanly (a
   piece that overlaps two lanes partly), its lanes merge into one, down to one lane for the whole
   band, the same as one grid. The editor shows the lanes and bands faintly while dragging, so the
   buyer sees what will grow together.
3. The auto row (your point 2). In a lane, a piece that ends on or crosses a live piece's last row
   would be stretched. The editor pushes a dropped or resized piece that would share that row with
   a live piece in its lane to the next row, and says so. Pieces wholly inside a live piece's rows
   (a badge over the post text, your point 3) are allowed and stay at their place counted from the
   top of the text. The card says "Sits at the same place from the top of the text, however long the
   post is."
4. Panels (your point 4). A panel belongs to the band it starts in, prints as the band's
   background (`grid-row: 1 / -1` of the band grid, under the lanes), and spans the columns of its
   frame. When a panel's frame runs over more than one band, it prints in each band it covers with
   the corners and borders only at its first and last band, so a card around post text, signature
   and buttons stays one card however long the post grows. The editor never lets a panel end in the
   middle of a band's live rows.
5. The header canvas keeps its one grid (no live grow pieces), so nothing changes for it.
   Navigation (L1, single copy, no live grow pieces) uses the header's one grid as well. Bands and
   lanes start with L2, the post row.

Questions: is the band and lane split sound and deterministic? Any case where a piece belongs to two
lanes or the split flips back and forth while the buyer drags (which would make the preview jump)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the "Bands and Lanes" plan.

---

### 1. Dynamic Band/Lane inference causes DOM thrashing and layout snap-jitter
* **What goes wrong:** Deriving bands and lanes on the fly via column and row overlap algorithms creates catastrophic UI hysteresis and DOM thrashing during drag interactions:
  1. **Layout Snap Thrashing:** Dragging a piece just **1 column** to the right can bridge two previously separate lanes. Instantly, the algorithm collapses two lanes into one. This re-merges the mini-profile and post text into a single grid, causing the exact track-distribution bug (§11.5.1) to re-trigger mid-drag. The entire preview will violently jump by hundreds of vertical pixels while the user's cursor is down.
  2. **DOM Reparenting during Drag:** When a piece causes two lanes to merge or a band to split, pieces must be reparented into different container `div`s. Reparenting elements destroys pointer captures, triggers full-tree browser style recalculations, drops focus, and causes drag operations to stutter or completely drop.
* **In which case:** Whenever a user moves an item near the boundary between the mini-profile and post text, or resizes a header/divider piece near the edge of a lane.
* **What to do instead:** Layout containers must be **explicit, user-defined zones**, never runtime heuristics guessed by graph connectivity algorithms. Provide distinct macro zones (e.g., Post Header bar, Side Column, Main Body, Footer bar). Inside the Main Body and Side Column, let the user place pieces freely. Do not attempt to calculate dynamic slicing of a unified 2D coordinate plane.

---

### 2. Multi-band sliced panels will visually crack and break styles
* **What goes wrong:** Slicing a panel into multiple DOM elements across bands (`panel-top`, `panel-mid`, `panel-bottom`):
  1. **`box-shadow` leaks:** You cannot slice a `box-shadow: 0 4px 20px rgba(0,0,0,0.1)` across element seams. The top slice will bleed a shadow onto the middle slice, or the side shadows will have visible seams where the blur radii overlap or clip.
  2. **Gradients and Backgrounds:** A `linear-gradient` will reset at each band boundary instead of smoothly spanning the entire height of the post card.
  3. **Subpixel Seam Cracks:** At fractional zoom levels (e.g. 110%, 125% Windows scaling, or high-DPI mobile screens), adjacent block elements frequently render a 1px subpixel rendering gap between them, showing the forum background through the middle of the post card.
* **In which case:** Any post card design using shadows, gradients, image backgrounds, or semi-transparent container panels.
* **What to do instead:** Keep the outer card as a **single unbroken container element** in the DOM. The container wraps the entire post row and sizes itself to `height: auto` or `min-height: max-content`. Inner content flows inside it. Never split decorative container panels across multiple sibling bands.

---

### 3. Jcink's monolithic quick-edit markup forbids splitting post text and signatures
* **What goes wrong:** Jcink strictly requires this DOM structure:
  ```html
  <div id="pid_<!-- |pid| -->">
    <!-- THE POST <!-- |pid| --> -->
    <div class='postcolor'><!-- |post| --></div>
    <!-- |signature| -->
    <!-- THE POST -->
  </div>
  ```
  If your banding algorithm places the post text in **Band 1 (Lane 2)** and the signature in **Band 2** (because a full-width divider was placed below the post), you must either:
  - Break Jcink's required tag hierarchy (which breaks Jcink's inline AJAX Quick Edit script and fails skin verification), or
  - Wrap the entire band/lane structure inside `#pid_...`, meaning the author's mini-profile and post header are now trapped inside Jcink's post-body replacement container. When a user quick-edits a post on the live forum, Jcink replaces the innerHTML of `#pid_...`, obliterating the mini-profile, post headers, and all custom grid containers.
* **In which case:** Every Jcink skin using Quick Edit where a user places any element separating post text from the signature.
* **What to do instead:** The quick-edit block (`#pid_...` enclosing `.postcolor` and signature) must remain an atomic, indivisible block unit. The canvas engine cannot separate `<!-- |post| -->` and `<!-- |signature| -->` into different bands or grid tracks.

---

### 4. Overlays on `live: "grow"` pieces still break on multi-line text wrapping
* **What goes wrong:** Claude's rule allows badges placed inside rows 0 to $N-1$ of a live piece, claiming: *"Sits at the same place from the top of the text, however long the post is."* 
  While this solves the multi-thousand-word expansion problem, it completely fails if the live text *shrinks* or wraps differently on tablet/resize. If a buyer places a badge at row 15 over mock post text that happened to take 20 rows, and a short live post is only 3 lines (rows 0 to 4), the badge will float in empty space far below the post text, potentially colliding with whatever comes below it.
* **In which case:** Short posts (e.g. "bump", "tagged you", short RP dialogue).
* **What to do instead:** Elements must not be overlaid on dynamic text tracks. If a badge needs to sit at the top-right of a post body, anchor it to the **container column** (using relative/absolute coordinates or flex layout inside that column), not to the grid tracks of the dynamic text itself.

---

VERDICT: CHANGES
1. Scrap the dynamic runtime "Bands and Lanes" graph-inference engine. It causes violent layout jumping and DOM reparenting during drags. Use explicit macro-zones (e.g., Post Header, Side Column, Post Body, Footer).
2. Never slice panel cards across multiple bands. Keep the post card as a single parent wrapper container (`height: auto`) around all post content so borders, gradients, and box-shadows remain intact.
3. Keep the Jcink quick-edit block (`#pid_...` wrapping `.postcolor` and signature) as a strictly indivisible unit. Do not allow banding to split post text from signatures.
4. Ban track-based overlays on top of `live: "grow"` text; anchor overlays to the column container instead of text row indices.

## Claude Code asked (2026-12-09 22:07)

# Round 4: canvases for the rest of the builder

The discussion so far:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.

## Claude Code asked (2026-12-09 21:54)

# Round 2: canvases for the rest of the builder

Your round 1 review, in full:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.


## What I change

1. Track model (your point 1). Rows are no longer all `minmax(8px, auto)`. The renderer writes an
   explicit `grid-template-rows`: every row is a fixed 8 px, except the last row of each live piece,
   which is `minmax(8px, auto)`. A live piece spans fixed rows plus one auto row at its bottom, so
   all its extra height goes into that one track. Pieces beside it on its fixed rows never move.
   Pieces that start below its last row move down by its growth, in every copy, with no script.
   Two live pieces side by side each grow their own last row. A piece that starts above a live
   piece's last row and ends below it is stretched by that growth (start aligned, so it only gains
   space under it). After the last row, `grid-auto-rows: 8px`. Example: post text on rows 4 to 34
   grows by 600 px. Only row 34 grows. Badges on rows 5, 10 and 20 beside it stay where they are.
   The footer buttons on row 36 move down 600 px.
2. Panels (your point 2). Panels in these templates stretch (`align-self: stretch`), so a panel that
   spans a live piece's last row grows with it and keeps enclosing it. The editor, when a live piece
   is dropped or resized past a panel's edge, grows the panel to enclose it (the push-down rule's
   mirror), so a post card always encloses the post text.
3. Mini profile (your point 3). The `|mini_profile|` piece in the post_row canvas is `live: "grow"`,
   so it gets its own auto row like the post text.
4. Order (your point 4). L1 navigation (wrapper, single copy, beside the header canvas but its own
   canvas), then L2 post_row with mini_profile, L3 profile, L4 forum_row, L5 topic_row,
   L6 memberlist_row, L7 board_stats.
5. Copies (your point 5). The preview already shows at most 4 posts (a real captured 4-post thread),
   8 forums and 10 topics, captured from the test board. The editor selects the copy the buyer
   clicked and outlines the others faintly (built in F5), every rule is class based, and the canvas
   styles are written once per template, not per copy. I keep the sample pages as they are, since
   the owner wants a realistic thread, and add a check that a drag on a topic page stays under 16 ms
   per frame on a mid-range laptop profile (CPU slowed 4 times).

Is the plan right now? Anything in point 1 that breaks (for example, a live piece whose last row is
also the first row of another piece, or a piece fully inside a live piece's rows, like a badge laid
over the post text)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the revised plan.

---

### 1. Two side-by-side dynamic pieces (`post_row` + `mini_profile`) break the track algorithm
* **What goes wrong:** CSS Grid row tracks run across all 48 columns horizontally. If `mini_profile` spans rows 2–25 (making row 25 `minmax(8px, auto)`) and `post_text` spans rows 2–45 (making row 45 `minmax(8px, auto)`), `post_text` spans **both** auto rows (25 and 45). 
Under the CSS Grid track sizing specification (§11.5.1), when an item spans multiple intrinsic tracks, excess height is distributed across **all** spanned intrinsic tracks. When a buyer writes a 1,500-word post, the browser distributes the extra height into *both* row 25 and row 45. Row 25 blows open by hundreds of pixels, tearing open a massive empty vertical hole inside the mini-profile column. Conversely, if a character has 15 custom profile fields, row 25 expands across the post column, shoving down whatever post row content happens to be below row 25.
* **In which case:** Every single roleplay `post_row` layout where the mini-profile sits to the left or right of the post text (standard Jcink topic layout).
* **What to do instead:** You cannot resolve two independent, side-by-side variable-height elements on the same unified 2D micro-row grid. 
The canvas for `post_row` must split into independent vertical flows:
1. A macro column layout (e.g. left column for mini-profile, right column for post body).
2. Inside each dynamic column, live text flows naturally as a 1D block (`flex` or vertical stack). 
Do not attempt to run a single 48-column $\times$ 8px grid across both the mini-profile and the post content simultaneously if both are `live: "grow"`.

---

### 2. Accidental track-sharing on the auto row
* **What goes wrong:** You designated the *last row* of a live piece as `minmax(8px, auto)`. If a buyer places any other piece (e.g., a timestamp, a signature line, an online badge, or an award icon) on that exact same row index anywhere across the 48 columns, that piece shares the auto track. When the live piece expands by 800px, that track expands by 800px, throwing that innocent sibling item out of alignment.
* **In which case:** Any layout where an author places an element adjacent to or baseline-aligned with the bottom of a dynamic text box.
* **What to do instead:** If using grid tracks for dynamic expansion, the builder must enforce a "track exclusion zone": no other piece may occupy or intersect an auto-expanding row track across the entire canvas width. If another piece is placed there, the editor must push it to row $N+1$ (the next fixed 8px row).

---

### 3. Badges and elements laid over `live: "grow"` text
* **What goes wrong:** Claude specifically asked about badges laid over post text. If a badge is placed inside the rows of a live text piece (rows 4–34), rows 4–33 are fixed 8px tracks. The badge will stay statically pinned at the top. If the buyer meant for the badge to sit at the *bottom* of the text (like a signature stamp or word count pill), it will not follow the text down as the text grows—it will stay stuck at row 20 while the text expands 1,000px past it. Furthermore, if the badge touches row 34, it will be deformed or vertically stretched.
* **In which case:** Any user trying to place floating badges, word counters, or character icons inside or over the post text area.
* **What to do instead:** Live growing text (`live: "grow"`) cannot support free-floating overlay children on the grid. Disallow overlapping elements on top of `live: "grow"` pieces in the editor, or treat overlays as anchored sub-elements within the live piece's block template.

---

### 4. Panels enclosing dynamic content
* **What goes wrong:** Setting panels to `align-self: stretch` only stretches the panel to the end of its assigned track span. If a panel spans rows 1–45 (enclosing post text), and below the post text on row 46 is a signature, row 45 expands. The signature drops to row 46 (which is now 800px lower). But the panel was only drawn to row 45! The signature gets pushed *out of the panel* onto the unstyled page background.
* **In which case:** Any post card design where the panel is supposed to enclose both post text and signature/footer buttons.
* **What to do instead:** For dynamic canvases (`post_row`, `profile`), a card panel must not have a static row height `h`. It must span the entire vertical container (`grid-row: 1 / -1`) or be designated as the canvas background wrapper itself.

---

VERDICT: CHANGES
1. Abandon the single 48-column unified micro-grid for side-by-side dynamic elements (`post_row` and `mini_profile`). Split side-by-side variable content into isolated column containers (or sub-canvases) so expanding post text does not distribute height into mini-profile tracks.
2. Forbid any other element from sharing the row index of an auto-expanding row track across all 48 columns.
3. Explicitly disallow free-placement overlays directly on top of `live: "grow"` pieces, as fixed grid tracks cannot anchor to dynamic text baselines.
4. Set container panels on dynamic canvases to span `1 / -1` rather than fixed row spans so pushed-down footers and signatures remain enclosed inside the card.

## Claude Code asked (2026-12-09 22:01)

# Round 3: canvases for the rest of the builder

The discussion so far (rounds 1 and 2, my revised plan is round 2's question):


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.

## Claude Code asked (2026-12-09 21:54)

# Round 2: canvases for the rest of the builder

Your round 1 review, in full:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.


## What I change

1. Track model (your point 1). Rows are no longer all `minmax(8px, auto)`. The renderer writes an
   explicit `grid-template-rows`: every row is a fixed 8 px, except the last row of each live piece,
   which is `minmax(8px, auto)`. A live piece spans fixed rows plus one auto row at its bottom, so
   all its extra height goes into that one track. Pieces beside it on its fixed rows never move.
   Pieces that start below its last row move down by its growth, in every copy, with no script.
   Two live pieces side by side each grow their own last row. A piece that starts above a live
   piece's last row and ends below it is stretched by that growth (start aligned, so it only gains
   space under it). After the last row, `grid-auto-rows: 8px`. Example: post text on rows 4 to 34
   grows by 600 px. Only row 34 grows. Badges on rows 5, 10 and 20 beside it stay where they are.
   The footer buttons on row 36 move down 600 px.
2. Panels (your point 2). Panels in these templates stretch (`align-self: stretch`), so a panel that
   spans a live piece's last row grows with it and keeps enclosing it. The editor, when a live piece
   is dropped or resized past a panel's edge, grows the panel to enclose it (the push-down rule's
   mirror), so a post card always encloses the post text.
3. Mini profile (your point 3). The `|mini_profile|` piece in the post_row canvas is `live: "grow"`,
   so it gets its own auto row like the post text.
4. Order (your point 4). L1 navigation (wrapper, single copy, beside the header canvas but its own
   canvas), then L2 post_row with mini_profile, L3 profile, L4 forum_row, L5 topic_row,
   L6 memberlist_row, L7 board_stats.
5. Copies (your point 5). The preview already shows at most 4 posts (a real captured 4-post thread),
   8 forums and 10 topics, captured from the test board. The editor selects the copy the buyer
   clicked and outlines the others faintly (built in F5), every rule is class based, and the canvas
   styles are written once per template, not per copy. I keep the sample pages as they are, since
   the owner wants a realistic thread, and add a check that a drag on a topic page stays under 16 ms
   per frame on a mid-range laptop profile (CPU slowed 4 times).

Is the plan right now? Anything in point 1 that breaks (for example, a live piece whose last row is
also the first row of another piece, or a piece fully inside a live piece's rows, like a badge laid
over the post text)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the revised plan.

---

### 1. Two side-by-side dynamic pieces (`post_row` + `mini_profile`) break the track algorithm
* **What goes wrong:** CSS Grid row tracks run across all 48 columns horizontally. If `mini_profile` spans rows 2–25 (making row 25 `minmax(8px, auto)`) and `post_text` spans rows 2–45 (making row 45 `minmax(8px, auto)`), `post_text` spans **both** auto rows (25 and 45). 
Under the CSS Grid track sizing specification (§11.5.1), when an item spans multiple intrinsic tracks, excess height is distributed across **all** spanned intrinsic tracks. When a buyer writes a 1,500-word post, the browser distributes the extra height into *both* row 25 and row 45. Row 25 blows open by hundreds of pixels, tearing open a massive empty vertical hole inside the mini-profile column. Conversely, if a character has 15 custom profile fields, row 25 expands across the post column, shoving down whatever post row content happens to be below row 25.
* **In which case:** Every single roleplay `post_row` layout where the mini-profile sits to the left or right of the post text (standard Jcink topic layout).
* **What to do instead:** You cannot resolve two independent, side-by-side variable-height elements on the same unified 2D micro-row grid. 
The canvas for `post_row` must split into independent vertical flows:
1. A macro column layout (e.g. left column for mini-profile, right column for post body).
2. Inside each dynamic column, live text flows naturally as a 1D block (`flex` or vertical stack). 
Do not attempt to run a single 48-column $\times$ 8px grid across both the mini-profile and the post content simultaneously if both are `live: "grow"`.

---

### 2. Accidental track-sharing on the auto row
* **What goes wrong:** You designated the *last row* of a live piece as `minmax(8px, auto)`. If a buyer places any other piece (e.g., a timestamp, a signature line, an online badge, or an award icon) on that exact same row index anywhere across the 48 columns, that piece shares the auto track. When the live piece expands by 800px, that track expands by 800px, throwing that innocent sibling item out of alignment.
* **In which case:** Any layout where an author places an element adjacent to or baseline-aligned with the bottom of a dynamic text box.
* **What to do instead:** If using grid tracks for dynamic expansion, the builder must enforce a "track exclusion zone": no other piece may occupy or intersect an auto-expanding row track across the entire canvas width. If another piece is placed there, the editor must push it to row $N+1$ (the next fixed 8px row).

---

### 3. Badges and elements laid over `live: "grow"` text
* **What goes wrong:** Claude specifically asked about badges laid over post text. If a badge is placed inside the rows of a live text piece (rows 4–34), rows 4–33 are fixed 8px tracks. The badge will stay statically pinned at the top. If the buyer meant for the badge to sit at the *bottom* of the text (like a signature stamp or word count pill), it will not follow the text down as the text grows—it will stay stuck at row 20 while the text expands 1,000px past it. Furthermore, if the badge touches row 34, it will be deformed or vertically stretched.
* **In which case:** Any user trying to place floating badges, word counters, or character icons inside or over the post text area.
* **What to do instead:** Live growing text (`live: "grow"`) cannot support free-floating overlay children on the grid. Disallow overlapping elements on top of `live: "grow"` pieces in the editor, or treat overlays as anchored sub-elements within the live piece's block template.

---

### 4. Panels enclosing dynamic content
* **What goes wrong:** Setting panels to `align-self: stretch` only stretches the panel to the end of its assigned track span. If a panel spans rows 1–45 (enclosing post text), and below the post text on row 46 is a signature, row 45 expands. The signature drops to row 46 (which is now 800px lower). But the panel was only drawn to row 45! The signature gets pushed *out of the panel* onto the unstyled page background.
* **In which case:** Any post card design where the panel is supposed to enclose both post text and signature/footer buttons.
* **What to do instead:** For dynamic canvases (`post_row`, `profile`), a card panel must not have a static row height `h`. It must span the entire vertical container (`grid-row: 1 / -1`) or be designated as the canvas background wrapper itself.

---

VERDICT: CHANGES
1. Abandon the single 48-column unified micro-grid for side-by-side dynamic elements (`post_row` and `mini_profile`). Split side-by-side variable content into isolated column containers (or sub-canvases) so expanding post text does not distribute height into mini-profile tracks.
2. Forbid any other element from sharing the row index of an auto-expanding row track across all 48 columns.
3. Explicitly disallow free-placement overlays directly on top of `live: "grow"` pieces, as fixed grid tracks cannot anchor to dynamic text baselines.
4. Set container panels on dynamic canvases to span `1 / -1` rather than fixed row spans so pushed-down footers and signatures remain enclosed inside the card.


## What I change after round 2

The buyer still sees and edits one canvas (48 columns, 8 px rows, frames). The renderer no longer
prints a dynamic template's canvas as one grid. It prints bands and lanes, computed from the frames:

1. Lanes. Inside a band, pieces whose column ranges overlap (directly or through a chain of other
   pieces) form one lane. Lanes never share columns. The band prints as a grid of its lanes side by
   side (`grid-template-columns` from the lanes' column ranges, gaps as empty tracks), and each lane
   prints as its own grid: its columns, fixed 8 px rows, and `minmax(8px, auto)` only for the last
   row of each live piece in that lane. So the post text lane and the mini profile lane grow on
   their own (your point 1). Each lane's height is its own content. The band's height is its
   tallest lane.
2. Bands. A piece whose column range spans two lanes (a header strip, a footer bar, a signature
   across the whole width) ends the band above it: the canvas is cut into horizontal bands at each
   such piece's top row, so it and everything below it sit after the tallest lane. Each band is a
   block in normal flow, so nothing ever overlaps the band below. When frames don't cut cleanly (a
   piece that overlaps two lanes partly), its lanes merge into one, down to one lane for the whole
   band, the same as one grid. The editor shows the lanes and bands faintly while dragging, so the
   buyer sees what will grow together.
3. The auto row (your point 2). In a lane, a piece that ends on or crosses a live piece's last row
   would be stretched. The editor pushes a dropped or resized piece that would share that row with
   a live piece in its lane to the next row, and says so. Pieces wholly inside a live piece's rows
   (a badge over the post text, your point 3) are allowed and stay at their place counted from the
   top of the text. The card says "Sits at the same place from the top of the text, however long the
   post is."
4. Panels (your point 4). A panel belongs to the band it starts in, prints as the band's
   background (`grid-row: 1 / -1` of the band grid, under the lanes), and spans the columns of its
   frame. When a panel's frame runs over more than one band, it prints in each band it covers with
   the corners and borders only at its first and last band, so a card around post text, signature
   and buttons stays one card however long the post grows. The editor never lets a panel end in the
   middle of a band's live rows.
5. The header canvas keeps its one grid (no live grow pieces), so nothing changes for it.
   Navigation (L1, single copy, no live grow pieces) uses the header's one grid as well. Bands and
   lanes start with L2, the post row.

Questions: is the band and lane split sound and deterministic? Any case where a piece belongs to two
lanes or the split flips back and forth while the buyer drags (which would make the preview jump)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the "Bands and Lanes" plan.

---

### 1. Dynamic Band/Lane inference causes DOM thrashing and layout snap-jitter
* **What goes wrong:** Deriving bands and lanes on the fly via column and row overlap algorithms creates catastrophic UI hysteresis and DOM thrashing during drag interactions:
  1. **Layout Snap Thrashing:** Dragging a piece just **1 column** to the right can bridge two previously separate lanes. Instantly, the algorithm collapses two lanes into one. This re-merges the mini-profile and post text into a single grid, causing the exact track-distribution bug (§11.5.1) to re-trigger mid-drag. The entire preview will violently jump by hundreds of vertical pixels while the user's cursor is down.
  2. **DOM Reparenting during Drag:** When a piece causes two lanes to merge or a band to split, pieces must be reparented into different container `div`s. Reparenting elements destroys pointer captures, triggers full-tree browser style recalculations, drops focus, and causes drag operations to stutter or completely drop.
* **In which case:** Whenever a user moves an item near the boundary between the mini-profile and post text, or resizes a header/divider piece near the edge of a lane.
* **What to do instead:** Layout containers must be **explicit, user-defined zones**, never runtime heuristics guessed by graph connectivity algorithms. Provide distinct macro zones (e.g., Post Header bar, Side Column, Main Body, Footer bar). Inside the Main Body and Side Column, let the user place pieces freely. Do not attempt to calculate dynamic slicing of a unified 2D coordinate plane.

---

### 2. Multi-band sliced panels will visually crack and break styles
* **What goes wrong:** Slicing a panel into multiple DOM elements across bands (`panel-top`, `panel-mid`, `panel-bottom`):
  1. **`box-shadow` leaks:** You cannot slice a `box-shadow: 0 4px 20px rgba(0,0,0,0.1)` across element seams. The top slice will bleed a shadow onto the middle slice, or the side shadows will have visible seams where the blur radii overlap or clip.
  2. **Gradients and Backgrounds:** A `linear-gradient` will reset at each band boundary instead of smoothly spanning the entire height of the post card.
  3. **Subpixel Seam Cracks:** At fractional zoom levels (e.g. 110%, 125% Windows scaling, or high-DPI mobile screens), adjacent block elements frequently render a 1px subpixel rendering gap between them, showing the forum background through the middle of the post card.
* **In which case:** Any post card design using shadows, gradients, image backgrounds, or semi-transparent container panels.
* **What to do instead:** Keep the outer card as a **single unbroken container element** in the DOM. The container wraps the entire post row and sizes itself to `height: auto` or `min-height: max-content`. Inner content flows inside it. Never split decorative container panels across multiple sibling bands.

---

### 3. Jcink's monolithic quick-edit markup forbids splitting post text and signatures
* **What goes wrong:** Jcink strictly requires this DOM structure:
  ```html
  <div id="pid_<!-- |pid| -->">
    <!-- THE POST <!-- |pid| --> -->
    <div class='postcolor'><!-- |post| --></div>
    <!-- |signature| -->
    <!-- THE POST -->
  </div>
  ```
  If your banding algorithm places the post text in **Band 1 (Lane 2)** and the signature in **Band 2** (because a full-width divider was placed below the post), you must either:
  - Break Jcink's required tag hierarchy (which breaks Jcink's inline AJAX Quick Edit script and fails skin verification), or
  - Wrap the entire band/lane structure inside `#pid_...`, meaning the author's mini-profile and post header are now trapped inside Jcink's post-body replacement container. When a user quick-edits a post on the live forum, Jcink replaces the innerHTML of `#pid_...`, obliterating the mini-profile, post headers, and all custom grid containers.
* **In which case:** Every Jcink skin using Quick Edit where a user places any element separating post text from the signature.
* **What to do instead:** The quick-edit block (`#pid_...` enclosing `.postcolor` and signature) must remain an atomic, indivisible block unit. The canvas engine cannot separate `<!-- |post| -->` and `<!-- |signature| -->` into different bands or grid tracks.

---

### 4. Overlays on `live: "grow"` pieces still break on multi-line text wrapping
* **What goes wrong:** Claude's rule allows badges placed inside rows 0 to $N-1$ of a live piece, claiming: *"Sits at the same place from the top of the text, however long the post is."* 
  While this solves the multi-thousand-word expansion problem, it completely fails if the live text *shrinks* or wraps differently on tablet/resize. If a buyer places a badge at row 15 over mock post text that happened to take 20 rows, and a short live post is only 3 lines (rows 0 to 4), the badge will float in empty space far below the post text, potentially colliding with whatever comes below it.
* **In which case:** Short posts (e.g. "bump", "tagged you", short RP dialogue).
* **What to do instead:** Elements must not be overlaid on dynamic text tracks. If a badge needs to sit at the top-right of a post body, anchor it to the **container column** (using relative/absolute coordinates or flex layout inside that column), not to the grid tracks of the dynamic text itself.

---

VERDICT: CHANGES
1. Scrap the dynamic runtime "Bands and Lanes" graph-inference engine. It causes violent layout jumping and DOM reparenting during drags. Use explicit macro-zones (e.g., Post Header, Side Column, Post Body, Footer).
2. Never slice panel cards across multiple bands. Keep the post card as a single parent wrapper container (`height: auto`) around all post content so borders, gradients, and box-shadows remain intact.
3. Keep the Jcink quick-edit block (`#pid_...` wrapping `.postcolor` and signature) as a strictly indivisible unit. Do not allow banding to split post text from signatures.
4. Ban track-based overlays on top of `live: "grow"` text; anchor overlays to the column container instead of text row indices.


## The plan after round 3: explicit zones, free inside

I take your verdict: no inferred bands or lanes.

1. A dynamic template's canvas (post_row, mini_profile, profile, forum_row, topic_row,
   memberlist_row, board_stats) is one card: a single wrapper element, `height: auto`, holding the
   part's background, border, shadow and gradient. Never sliced.
2. Inside the card, explicit zones in a fixed order: a top bar, a body with one to three columns
   side by side, and a bottom bar. Each zone is its own grid (48 columns across the card for the
   bars, the column's share of 48 for a body column, 8 px rows). Zones sit in normal flow: bars
   above and below, body columns in a flex row with `align-items: start`, so each column is as
   tall as its own content and the body is as tall as its tallest column. The buyer sees zone edges
   faintly while editing. The buyer changes them on purpose only: add or remove a body column,
   drag a column's edge to change its width, hide an empty bar. Nothing reshapes on its own after a
   drop.
3. Pieces are free inside a zone (frames in that zone's columns and rows), and a drag moves a piece
   between zones of the same canvas or onto another canvas whose template its macros fit. A drop
   never changes zones.
4. Live pieces (post block, mini profile, profile fields, descriptions, lists) sit only in body
   columns. In a column, each live piece's last row is the column's only auto row
   (`minmax(8px, auto)`), and the editor keeps any other piece off that row (pushed to the next row,
   with a note). Two live pieces may share a column only stacked, one below the other.
5. The Jcink quick-edit block (`#pid_` with the post text and the signature) is one locked live
   piece, "Post text and signature". Never split, never deleted or copied, never outside the
   post_row card. The permalink anchor prints right before it.
6. Overlays on live pieces: a piece may sit over the top rows of a live piece only (anchored to the
   column's top, the way a badge sits at a card's corner). The editor refuses a drop that would put
   a piece's top below the live piece's first 6 rows (48 px), and says why. So a short post never
   leaves a badge floating below it.
7. Starting layouts: each part's current markup maps to zones (a side mini profile is a body column,
   the post header a top bar, the buttons a bottom bar), measured from the part with sample words,
   stored in `library/canvases.json`. Output stays byte for byte the same until a buyer's first edit.
8. Navigation (L1) and the header stay single grids with no live pieces.

Any remaining blocker?

## Gemini answered (gemini-flash-latest)

### 1. Overlays on `live: "grow"` pieces obscure post text
* **What goes wrong:** CSS Grid items that share grid cells stack along the Z-axis. HTML text inside a grid item (`.postcolor`) does **not** reflow or wrap around overlapping sibling grid items. Allowing a badge to sit over the first 6 rows (48px) of the live post text means the badge will render directly on top of the member's text, completely obscuring the opening lines of the post.
* **In which case:** Any post layout where a user places a badge, pill, or avatar overlapping the post text frame.
* **What to do instead:** Disallow spatial overlap with `live: "grow"` pieces completely. If an author wants a badge above the post text inside the same body column, stack them: place the badge on rows 1–4, and start the post text on row 5.

---

### 2. Multi-column body layouts crush on mobile
* **What goes wrong:** Body columns sit in a horizontal flex row (`display: flex; flex-direction: row; align-items: start`). On mobile screens (360px–420px), a 2-column layout (e.g., 12-column mini-profile and 36-column post body) will force the mini-profile into ~90px and the post body into ~270px. Content will squish into unreadable vertical slivers.
* **In which case:** Every dynamic template with $\ge 2$ body columns (`post_row`, `profile`) rendered on phone viewports.
* **What to do instead:** Define the responsive collapse rule explicitly: below the tablet breakpoint (`< 768px`), the body container switches to `flex-direction: column`. Each body column expands to `width: 100%`, stacking in column order (Column 1, then Column 2, then Column 3). Inside each stacked column, pieces follow the existing mobile stacking order.

---

### 3. Cross-zone drops into narrower columns cause grid overflow
* **What goes wrong:** A body column only contains "its share of 48 columns" (e.g., Column 1 has 12 columns). If a buyer drags a piece of width $w = 20$ from the 48-column Top Bar into Column 1, the piece's frame exceeds the column's 12-track grid boundary, blowing out the flex column or breaking grid constraints.
* **In which case:** Moving wide elements (post titles, button strips, search bars) from full-width bars into side body columns.
* **What to do instead:** When dragging across zone boundaries:
  1. Clamp the incoming frame: $w = \min(w, \text{zone.columns})$.
  2. If the destination zone's total column width is smaller than the piece's required `leastWidth`, reject the drop and notify the buyer ("Column is too narrow for this piece").

---

VERDICT: CHANGES
1. Forbid grid-coordinate overlaps directly on top of `live: "grow"` pieces; stack elements vertically in the column instead of layering them over live text.
2. Specify that body columns collapse to `flex-direction: column` at `width: 100%` on mobile viewports (< 768px).
3. Enforce frame width clamping and `leastWidth` boundary checks when dragging elements from full-width bars into narrower body columns.

## Claude Code asked (2026-12-09 22:13)

# Round 5: the written plan

The discussion so far:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.

## Claude Code asked (2026-12-09 21:54)

# Round 2: canvases for the rest of the builder

Your round 1 review, in full:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.


## What I change

1. Track model (your point 1). Rows are no longer all `minmax(8px, auto)`. The renderer writes an
   explicit `grid-template-rows`: every row is a fixed 8 px, except the last row of each live piece,
   which is `minmax(8px, auto)`. A live piece spans fixed rows plus one auto row at its bottom, so
   all its extra height goes into that one track. Pieces beside it on its fixed rows never move.
   Pieces that start below its last row move down by its growth, in every copy, with no script.
   Two live pieces side by side each grow their own last row. A piece that starts above a live
   piece's last row and ends below it is stretched by that growth (start aligned, so it only gains
   space under it). After the last row, `grid-auto-rows: 8px`. Example: post text on rows 4 to 34
   grows by 600 px. Only row 34 grows. Badges on rows 5, 10 and 20 beside it stay where they are.
   The footer buttons on row 36 move down 600 px.
2. Panels (your point 2). Panels in these templates stretch (`align-self: stretch`), so a panel that
   spans a live piece's last row grows with it and keeps enclosing it. The editor, when a live piece
   is dropped or resized past a panel's edge, grows the panel to enclose it (the push-down rule's
   mirror), so a post card always encloses the post text.
3. Mini profile (your point 3). The `|mini_profile|` piece in the post_row canvas is `live: "grow"`,
   so it gets its own auto row like the post text.
4. Order (your point 4). L1 navigation (wrapper, single copy, beside the header canvas but its own
   canvas), then L2 post_row with mini_profile, L3 profile, L4 forum_row, L5 topic_row,
   L6 memberlist_row, L7 board_stats.
5. Copies (your point 5). The preview already shows at most 4 posts (a real captured 4-post thread),
   8 forums and 10 topics, captured from the test board. The editor selects the copy the buyer
   clicked and outlines the others faintly (built in F5), every rule is class based, and the canvas
   styles are written once per template, not per copy. I keep the sample pages as they are, since
   the owner wants a realistic thread, and add a check that a drag on a topic page stays under 16 ms
   per frame on a mid-range laptop profile (CPU slowed 4 times).

Is the plan right now? Anything in point 1 that breaks (for example, a live piece whose last row is
also the first row of another piece, or a piece fully inside a live piece's rows, like a badge laid
over the post text)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the revised plan.

---

### 1. Two side-by-side dynamic pieces (`post_row` + `mini_profile`) break the track algorithm
* **What goes wrong:** CSS Grid row tracks run across all 48 columns horizontally. If `mini_profile` spans rows 2–25 (making row 25 `minmax(8px, auto)`) and `post_text` spans rows 2–45 (making row 45 `minmax(8px, auto)`), `post_text` spans **both** auto rows (25 and 45). 
Under the CSS Grid track sizing specification (§11.5.1), when an item spans multiple intrinsic tracks, excess height is distributed across **all** spanned intrinsic tracks. When a buyer writes a 1,500-word post, the browser distributes the extra height into *both* row 25 and row 45. Row 25 blows open by hundreds of pixels, tearing open a massive empty vertical hole inside the mini-profile column. Conversely, if a character has 15 custom profile fields, row 25 expands across the post column, shoving down whatever post row content happens to be below row 25.
* **In which case:** Every single roleplay `post_row` layout where the mini-profile sits to the left or right of the post text (standard Jcink topic layout).
* **What to do instead:** You cannot resolve two independent, side-by-side variable-height elements on the same unified 2D micro-row grid. 
The canvas for `post_row` must split into independent vertical flows:
1. A macro column layout (e.g. left column for mini-profile, right column for post body).
2. Inside each dynamic column, live text flows naturally as a 1D block (`flex` or vertical stack). 
Do not attempt to run a single 48-column $\times$ 8px grid across both the mini-profile and the post content simultaneously if both are `live: "grow"`.

---

### 2. Accidental track-sharing on the auto row
* **What goes wrong:** You designated the *last row* of a live piece as `minmax(8px, auto)`. If a buyer places any other piece (e.g., a timestamp, a signature line, an online badge, or an award icon) on that exact same row index anywhere across the 48 columns, that piece shares the auto track. When the live piece expands by 800px, that track expands by 800px, throwing that innocent sibling item out of alignment.
* **In which case:** Any layout where an author places an element adjacent to or baseline-aligned with the bottom of a dynamic text box.
* **What to do instead:** If using grid tracks for dynamic expansion, the builder must enforce a "track exclusion zone": no other piece may occupy or intersect an auto-expanding row track across the entire canvas width. If another piece is placed there, the editor must push it to row $N+1$ (the next fixed 8px row).

---

### 3. Badges and elements laid over `live: "grow"` text
* **What goes wrong:** Claude specifically asked about badges laid over post text. If a badge is placed inside the rows of a live text piece (rows 4–34), rows 4–33 are fixed 8px tracks. The badge will stay statically pinned at the top. If the buyer meant for the badge to sit at the *bottom* of the text (like a signature stamp or word count pill), it will not follow the text down as the text grows—it will stay stuck at row 20 while the text expands 1,000px past it. Furthermore, if the badge touches row 34, it will be deformed or vertically stretched.
* **In which case:** Any user trying to place floating badges, word counters, or character icons inside or over the post text area.
* **What to do instead:** Live growing text (`live: "grow"`) cannot support free-floating overlay children on the grid. Disallow overlapping elements on top of `live: "grow"` pieces in the editor, or treat overlays as anchored sub-elements within the live piece's block template.

---

### 4. Panels enclosing dynamic content
* **What goes wrong:** Setting panels to `align-self: stretch` only stretches the panel to the end of its assigned track span. If a panel spans rows 1–45 (enclosing post text), and below the post text on row 46 is a signature, row 45 expands. The signature drops to row 46 (which is now 800px lower). But the panel was only drawn to row 45! The signature gets pushed *out of the panel* onto the unstyled page background.
* **In which case:** Any post card design where the panel is supposed to enclose both post text and signature/footer buttons.
* **What to do instead:** For dynamic canvases (`post_row`, `profile`), a card panel must not have a static row height `h`. It must span the entire vertical container (`grid-row: 1 / -1`) or be designated as the canvas background wrapper itself.

---

VERDICT: CHANGES
1. Abandon the single 48-column unified micro-grid for side-by-side dynamic elements (`post_row` and `mini_profile`). Split side-by-side variable content into isolated column containers (or sub-canvases) so expanding post text does not distribute height into mini-profile tracks.
2. Forbid any other element from sharing the row index of an auto-expanding row track across all 48 columns.
3. Explicitly disallow free-placement overlays directly on top of `live: "grow"` pieces, as fixed grid tracks cannot anchor to dynamic text baselines.
4. Set container panels on dynamic canvases to span `1 / -1` rather than fixed row spans so pushed-down footers and signatures remain enclosed inside the card.

## Claude Code asked (2026-12-09 22:01)

# Round 3: canvases for the rest of the builder

The discussion so far (rounds 1 and 2, my revised plan is round 2's question):


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.

## Claude Code asked (2026-12-09 21:54)

# Round 2: canvases for the rest of the builder

Your round 1 review, in full:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.


## What I change

1. Track model (your point 1). Rows are no longer all `minmax(8px, auto)`. The renderer writes an
   explicit `grid-template-rows`: every row is a fixed 8 px, except the last row of each live piece,
   which is `minmax(8px, auto)`. A live piece spans fixed rows plus one auto row at its bottom, so
   all its extra height goes into that one track. Pieces beside it on its fixed rows never move.
   Pieces that start below its last row move down by its growth, in every copy, with no script.
   Two live pieces side by side each grow their own last row. A piece that starts above a live
   piece's last row and ends below it is stretched by that growth (start aligned, so it only gains
   space under it). After the last row, `grid-auto-rows: 8px`. Example: post text on rows 4 to 34
   grows by 600 px. Only row 34 grows. Badges on rows 5, 10 and 20 beside it stay where they are.
   The footer buttons on row 36 move down 600 px.
2. Panels (your point 2). Panels in these templates stretch (`align-self: stretch`), so a panel that
   spans a live piece's last row grows with it and keeps enclosing it. The editor, when a live piece
   is dropped or resized past a panel's edge, grows the panel to enclose it (the push-down rule's
   mirror), so a post card always encloses the post text.
3. Mini profile (your point 3). The `|mini_profile|` piece in the post_row canvas is `live: "grow"`,
   so it gets its own auto row like the post text.
4. Order (your point 4). L1 navigation (wrapper, single copy, beside the header canvas but its own
   canvas), then L2 post_row with mini_profile, L3 profile, L4 forum_row, L5 topic_row,
   L6 memberlist_row, L7 board_stats.
5. Copies (your point 5). The preview already shows at most 4 posts (a real captured 4-post thread),
   8 forums and 10 topics, captured from the test board. The editor selects the copy the buyer
   clicked and outlines the others faintly (built in F5), every rule is class based, and the canvas
   styles are written once per template, not per copy. I keep the sample pages as they are, since
   the owner wants a realistic thread, and add a check that a drag on a topic page stays under 16 ms
   per frame on a mid-range laptop profile (CPU slowed 4 times).

Is the plan right now? Anything in point 1 that breaks (for example, a live piece whose last row is
also the first row of another piece, or a piece fully inside a live piece's rows, like a badge laid
over the post text)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the revised plan.

---

### 1. Two side-by-side dynamic pieces (`post_row` + `mini_profile`) break the track algorithm
* **What goes wrong:** CSS Grid row tracks run across all 48 columns horizontally. If `mini_profile` spans rows 2–25 (making row 25 `minmax(8px, auto)`) and `post_text` spans rows 2–45 (making row 45 `minmax(8px, auto)`), `post_text` spans **both** auto rows (25 and 45). 
Under the CSS Grid track sizing specification (§11.5.1), when an item spans multiple intrinsic tracks, excess height is distributed across **all** spanned intrinsic tracks. When a buyer writes a 1,500-word post, the browser distributes the extra height into *both* row 25 and row 45. Row 25 blows open by hundreds of pixels, tearing open a massive empty vertical hole inside the mini-profile column. Conversely, if a character has 15 custom profile fields, row 25 expands across the post column, shoving down whatever post row content happens to be below row 25.
* **In which case:** Every single roleplay `post_row` layout where the mini-profile sits to the left or right of the post text (standard Jcink topic layout).
* **What to do instead:** You cannot resolve two independent, side-by-side variable-height elements on the same unified 2D micro-row grid. 
The canvas for `post_row` must split into independent vertical flows:
1. A macro column layout (e.g. left column for mini-profile, right column for post body).
2. Inside each dynamic column, live text flows naturally as a 1D block (`flex` or vertical stack). 
Do not attempt to run a single 48-column $\times$ 8px grid across both the mini-profile and the post content simultaneously if both are `live: "grow"`.

---

### 2. Accidental track-sharing on the auto row
* **What goes wrong:** You designated the *last row* of a live piece as `minmax(8px, auto)`. If a buyer places any other piece (e.g., a timestamp, a signature line, an online badge, or an award icon) on that exact same row index anywhere across the 48 columns, that piece shares the auto track. When the live piece expands by 800px, that track expands by 800px, throwing that innocent sibling item out of alignment.
* **In which case:** Any layout where an author places an element adjacent to or baseline-aligned with the bottom of a dynamic text box.
* **What to do instead:** If using grid tracks for dynamic expansion, the builder must enforce a "track exclusion zone": no other piece may occupy or intersect an auto-expanding row track across the entire canvas width. If another piece is placed there, the editor must push it to row $N+1$ (the next fixed 8px row).

---

### 3. Badges and elements laid over `live: "grow"` text
* **What goes wrong:** Claude specifically asked about badges laid over post text. If a badge is placed inside the rows of a live text piece (rows 4–34), rows 4–33 are fixed 8px tracks. The badge will stay statically pinned at the top. If the buyer meant for the badge to sit at the *bottom* of the text (like a signature stamp or word count pill), it will not follow the text down as the text grows—it will stay stuck at row 20 while the text expands 1,000px past it. Furthermore, if the badge touches row 34, it will be deformed or vertically stretched.
* **In which case:** Any user trying to place floating badges, word counters, or character icons inside or over the post text area.
* **What to do instead:** Live growing text (`live: "grow"`) cannot support free-floating overlay children on the grid. Disallow overlapping elements on top of `live: "grow"` pieces in the editor, or treat overlays as anchored sub-elements within the live piece's block template.

---

### 4. Panels enclosing dynamic content
* **What goes wrong:** Setting panels to `align-self: stretch` only stretches the panel to the end of its assigned track span. If a panel spans rows 1–45 (enclosing post text), and below the post text on row 46 is a signature, row 45 expands. The signature drops to row 46 (which is now 800px lower). But the panel was only drawn to row 45! The signature gets pushed *out of the panel* onto the unstyled page background.
* **In which case:** Any post card design where the panel is supposed to enclose both post text and signature/footer buttons.
* **What to do instead:** For dynamic canvases (`post_row`, `profile`), a card panel must not have a static row height `h`. It must span the entire vertical container (`grid-row: 1 / -1`) or be designated as the canvas background wrapper itself.

---

VERDICT: CHANGES
1. Abandon the single 48-column unified micro-grid for side-by-side dynamic elements (`post_row` and `mini_profile`). Split side-by-side variable content into isolated column containers (or sub-canvases) so expanding post text does not distribute height into mini-profile tracks.
2. Forbid any other element from sharing the row index of an auto-expanding row track across all 48 columns.
3. Explicitly disallow free-placement overlays directly on top of `live: "grow"` pieces, as fixed grid tracks cannot anchor to dynamic text baselines.
4. Set container panels on dynamic canvases to span `1 / -1` rather than fixed row spans so pushed-down footers and signatures remain enclosed inside the card.


## What I change after round 2

The buyer still sees and edits one canvas (48 columns, 8 px rows, frames). The renderer no longer
prints a dynamic template's canvas as one grid. It prints bands and lanes, computed from the frames:

1. Lanes. Inside a band, pieces whose column ranges overlap (directly or through a chain of other
   pieces) form one lane. Lanes never share columns. The band prints as a grid of its lanes side by
   side (`grid-template-columns` from the lanes' column ranges, gaps as empty tracks), and each lane
   prints as its own grid: its columns, fixed 8 px rows, and `minmax(8px, auto)` only for the last
   row of each live piece in that lane. So the post text lane and the mini profile lane grow on
   their own (your point 1). Each lane's height is its own content. The band's height is its
   tallest lane.
2. Bands. A piece whose column range spans two lanes (a header strip, a footer bar, a signature
   across the whole width) ends the band above it: the canvas is cut into horizontal bands at each
   such piece's top row, so it and everything below it sit after the tallest lane. Each band is a
   block in normal flow, so nothing ever overlaps the band below. When frames don't cut cleanly (a
   piece that overlaps two lanes partly), its lanes merge into one, down to one lane for the whole
   band, the same as one grid. The editor shows the lanes and bands faintly while dragging, so the
   buyer sees what will grow together.
3. The auto row (your point 2). In a lane, a piece that ends on or crosses a live piece's last row
   would be stretched. The editor pushes a dropped or resized piece that would share that row with
   a live piece in its lane to the next row, and says so. Pieces wholly inside a live piece's rows
   (a badge over the post text, your point 3) are allowed and stay at their place counted from the
   top of the text. The card says "Sits at the same place from the top of the text, however long the
   post is."
4. Panels (your point 4). A panel belongs to the band it starts in, prints as the band's
   background (`grid-row: 1 / -1` of the band grid, under the lanes), and spans the columns of its
   frame. When a panel's frame runs over more than one band, it prints in each band it covers with
   the corners and borders only at its first and last band, so a card around post text, signature
   and buttons stays one card however long the post grows. The editor never lets a panel end in the
   middle of a band's live rows.
5. The header canvas keeps its one grid (no live grow pieces), so nothing changes for it.
   Navigation (L1, single copy, no live grow pieces) uses the header's one grid as well. Bands and
   lanes start with L2, the post row.

Questions: is the band and lane split sound and deterministic? Any case where a piece belongs to two
lanes or the split flips back and forth while the buyer drags (which would make the preview jump)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the "Bands and Lanes" plan.

---

### 1. Dynamic Band/Lane inference causes DOM thrashing and layout snap-jitter
* **What goes wrong:** Deriving bands and lanes on the fly via column and row overlap algorithms creates catastrophic UI hysteresis and DOM thrashing during drag interactions:
  1. **Layout Snap Thrashing:** Dragging a piece just **1 column** to the right can bridge two previously separate lanes. Instantly, the algorithm collapses two lanes into one. This re-merges the mini-profile and post text into a single grid, causing the exact track-distribution bug (§11.5.1) to re-trigger mid-drag. The entire preview will violently jump by hundreds of vertical pixels while the user's cursor is down.
  2. **DOM Reparenting during Drag:** When a piece causes two lanes to merge or a band to split, pieces must be reparented into different container `div`s. Reparenting elements destroys pointer captures, triggers full-tree browser style recalculations, drops focus, and causes drag operations to stutter or completely drop.
* **In which case:** Whenever a user moves an item near the boundary between the mini-profile and post text, or resizes a header/divider piece near the edge of a lane.
* **What to do instead:** Layout containers must be **explicit, user-defined zones**, never runtime heuristics guessed by graph connectivity algorithms. Provide distinct macro zones (e.g., Post Header bar, Side Column, Main Body, Footer bar). Inside the Main Body and Side Column, let the user place pieces freely. Do not attempt to calculate dynamic slicing of a unified 2D coordinate plane.

---

### 2. Multi-band sliced panels will visually crack and break styles
* **What goes wrong:** Slicing a panel into multiple DOM elements across bands (`panel-top`, `panel-mid`, `panel-bottom`):
  1. **`box-shadow` leaks:** You cannot slice a `box-shadow: 0 4px 20px rgba(0,0,0,0.1)` across element seams. The top slice will bleed a shadow onto the middle slice, or the side shadows will have visible seams where the blur radii overlap or clip.
  2. **Gradients and Backgrounds:** A `linear-gradient` will reset at each band boundary instead of smoothly spanning the entire height of the post card.
  3. **Subpixel Seam Cracks:** At fractional zoom levels (e.g. 110%, 125% Windows scaling, or high-DPI mobile screens), adjacent block elements frequently render a 1px subpixel rendering gap between them, showing the forum background through the middle of the post card.
* **In which case:** Any post card design using shadows, gradients, image backgrounds, or semi-transparent container panels.
* **What to do instead:** Keep the outer card as a **single unbroken container element** in the DOM. The container wraps the entire post row and sizes itself to `height: auto` or `min-height: max-content`. Inner content flows inside it. Never split decorative container panels across multiple sibling bands.

---

### 3. Jcink's monolithic quick-edit markup forbids splitting post text and signatures
* **What goes wrong:** Jcink strictly requires this DOM structure:
  ```html
  <div id="pid_<!-- |pid| -->">
    <!-- THE POST <!-- |pid| --> -->
    <div class='postcolor'><!-- |post| --></div>
    <!-- |signature| -->
    <!-- THE POST -->
  </div>
  ```
  If your banding algorithm places the post text in **Band 1 (Lane 2)** and the signature in **Band 2** (because a full-width divider was placed below the post), you must either:
  - Break Jcink's required tag hierarchy (which breaks Jcink's inline AJAX Quick Edit script and fails skin verification), or
  - Wrap the entire band/lane structure inside `#pid_...`, meaning the author's mini-profile and post header are now trapped inside Jcink's post-body replacement container. When a user quick-edits a post on the live forum, Jcink replaces the innerHTML of `#pid_...`, obliterating the mini-profile, post headers, and all custom grid containers.
* **In which case:** Every Jcink skin using Quick Edit where a user places any element separating post text from the signature.
* **What to do instead:** The quick-edit block (`#pid_...` enclosing `.postcolor` and signature) must remain an atomic, indivisible block unit. The canvas engine cannot separate `<!-- |post| -->` and `<!-- |signature| -->` into different bands or grid tracks.

---

### 4. Overlays on `live: "grow"` pieces still break on multi-line text wrapping
* **What goes wrong:** Claude's rule allows badges placed inside rows 0 to $N-1$ of a live piece, claiming: *"Sits at the same place from the top of the text, however long the post is."* 
  While this solves the multi-thousand-word expansion problem, it completely fails if the live text *shrinks* or wraps differently on tablet/resize. If a buyer places a badge at row 15 over mock post text that happened to take 20 rows, and a short live post is only 3 lines (rows 0 to 4), the badge will float in empty space far below the post text, potentially colliding with whatever comes below it.
* **In which case:** Short posts (e.g. "bump", "tagged you", short RP dialogue).
* **What to do instead:** Elements must not be overlaid on dynamic text tracks. If a badge needs to sit at the top-right of a post body, anchor it to the **container column** (using relative/absolute coordinates or flex layout inside that column), not to the grid tracks of the dynamic text itself.

---

VERDICT: CHANGES
1. Scrap the dynamic runtime "Bands and Lanes" graph-inference engine. It causes violent layout jumping and DOM reparenting during drags. Use explicit macro-zones (e.g., Post Header, Side Column, Post Body, Footer).
2. Never slice panel cards across multiple bands. Keep the post card as a single parent wrapper container (`height: auto`) around all post content so borders, gradients, and box-shadows remain intact.
3. Keep the Jcink quick-edit block (`#pid_...` wrapping `.postcolor` and signature) as a strictly indivisible unit. Do not allow banding to split post text from signatures.
4. Ban track-based overlays on top of `live: "grow"` text; anchor overlays to the column container instead of text row indices.

## Claude Code asked (2026-12-09 22:07)

# Round 4: canvases for the rest of the builder

The discussion so far:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.

## Claude Code asked (2026-12-09 21:54)

# Round 2: canvases for the rest of the builder

Your round 1 review, in full:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.


## What I change

1. Track model (your point 1). Rows are no longer all `minmax(8px, auto)`. The renderer writes an
   explicit `grid-template-rows`: every row is a fixed 8 px, except the last row of each live piece,
   which is `minmax(8px, auto)`. A live piece spans fixed rows plus one auto row at its bottom, so
   all its extra height goes into that one track. Pieces beside it on its fixed rows never move.
   Pieces that start below its last row move down by its growth, in every copy, with no script.
   Two live pieces side by side each grow their own last row. A piece that starts above a live
   piece's last row and ends below it is stretched by that growth (start aligned, so it only gains
   space under it). After the last row, `grid-auto-rows: 8px`. Example: post text on rows 4 to 34
   grows by 600 px. Only row 34 grows. Badges on rows 5, 10 and 20 beside it stay where they are.
   The footer buttons on row 36 move down 600 px.
2. Panels (your point 2). Panels in these templates stretch (`align-self: stretch`), so a panel that
   spans a live piece's last row grows with it and keeps enclosing it. The editor, when a live piece
   is dropped or resized past a panel's edge, grows the panel to enclose it (the push-down rule's
   mirror), so a post card always encloses the post text.
3. Mini profile (your point 3). The `|mini_profile|` piece in the post_row canvas is `live: "grow"`,
   so it gets its own auto row like the post text.
4. Order (your point 4). L1 navigation (wrapper, single copy, beside the header canvas but its own
   canvas), then L2 post_row with mini_profile, L3 profile, L4 forum_row, L5 topic_row,
   L6 memberlist_row, L7 board_stats.
5. Copies (your point 5). The preview already shows at most 4 posts (a real captured 4-post thread),
   8 forums and 10 topics, captured from the test board. The editor selects the copy the buyer
   clicked and outlines the others faintly (built in F5), every rule is class based, and the canvas
   styles are written once per template, not per copy. I keep the sample pages as they are, since
   the owner wants a realistic thread, and add a check that a drag on a topic page stays under 16 ms
   per frame on a mid-range laptop profile (CPU slowed 4 times).

Is the plan right now? Anything in point 1 that breaks (for example, a live piece whose last row is
also the first row of another piece, or a piece fully inside a live piece's rows, like a badge laid
over the post text)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the revised plan.

---

### 1. Two side-by-side dynamic pieces (`post_row` + `mini_profile`) break the track algorithm
* **What goes wrong:** CSS Grid row tracks run across all 48 columns horizontally. If `mini_profile` spans rows 2–25 (making row 25 `minmax(8px, auto)`) and `post_text` spans rows 2–45 (making row 45 `minmax(8px, auto)`), `post_text` spans **both** auto rows (25 and 45). 
Under the CSS Grid track sizing specification (§11.5.1), when an item spans multiple intrinsic tracks, excess height is distributed across **all** spanned intrinsic tracks. When a buyer writes a 1,500-word post, the browser distributes the extra height into *both* row 25 and row 45. Row 25 blows open by hundreds of pixels, tearing open a massive empty vertical hole inside the mini-profile column. Conversely, if a character has 15 custom profile fields, row 25 expands across the post column, shoving down whatever post row content happens to be below row 25.
* **In which case:** Every single roleplay `post_row` layout where the mini-profile sits to the left or right of the post text (standard Jcink topic layout).
* **What to do instead:** You cannot resolve two independent, side-by-side variable-height elements on the same unified 2D micro-row grid. 
The canvas for `post_row` must split into independent vertical flows:
1. A macro column layout (e.g. left column for mini-profile, right column for post body).
2. Inside each dynamic column, live text flows naturally as a 1D block (`flex` or vertical stack). 
Do not attempt to run a single 48-column $\times$ 8px grid across both the mini-profile and the post content simultaneously if both are `live: "grow"`.

---

### 2. Accidental track-sharing on the auto row
* **What goes wrong:** You designated the *last row* of a live piece as `minmax(8px, auto)`. If a buyer places any other piece (e.g., a timestamp, a signature line, an online badge, or an award icon) on that exact same row index anywhere across the 48 columns, that piece shares the auto track. When the live piece expands by 800px, that track expands by 800px, throwing that innocent sibling item out of alignment.
* **In which case:** Any layout where an author places an element adjacent to or baseline-aligned with the bottom of a dynamic text box.
* **What to do instead:** If using grid tracks for dynamic expansion, the builder must enforce a "track exclusion zone": no other piece may occupy or intersect an auto-expanding row track across the entire canvas width. If another piece is placed there, the editor must push it to row $N+1$ (the next fixed 8px row).

---

### 3. Badges and elements laid over `live: "grow"` text
* **What goes wrong:** Claude specifically asked about badges laid over post text. If a badge is placed inside the rows of a live text piece (rows 4–34), rows 4–33 are fixed 8px tracks. The badge will stay statically pinned at the top. If the buyer meant for the badge to sit at the *bottom* of the text (like a signature stamp or word count pill), it will not follow the text down as the text grows—it will stay stuck at row 20 while the text expands 1,000px past it. Furthermore, if the badge touches row 34, it will be deformed or vertically stretched.
* **In which case:** Any user trying to place floating badges, word counters, or character icons inside or over the post text area.
* **What to do instead:** Live growing text (`live: "grow"`) cannot support free-floating overlay children on the grid. Disallow overlapping elements on top of `live: "grow"` pieces in the editor, or treat overlays as anchored sub-elements within the live piece's block template.

---

### 4. Panels enclosing dynamic content
* **What goes wrong:** Setting panels to `align-self: stretch` only stretches the panel to the end of its assigned track span. If a panel spans rows 1–45 (enclosing post text), and below the post text on row 46 is a signature, row 45 expands. The signature drops to row 46 (which is now 800px lower). But the panel was only drawn to row 45! The signature gets pushed *out of the panel* onto the unstyled page background.
* **In which case:** Any post card design where the panel is supposed to enclose both post text and signature/footer buttons.
* **What to do instead:** For dynamic canvases (`post_row`, `profile`), a card panel must not have a static row height `h`. It must span the entire vertical container (`grid-row: 1 / -1`) or be designated as the canvas background wrapper itself.

---

VERDICT: CHANGES
1. Abandon the single 48-column unified micro-grid for side-by-side dynamic elements (`post_row` and `mini_profile`). Split side-by-side variable content into isolated column containers (or sub-canvases) so expanding post text does not distribute height into mini-profile tracks.
2. Forbid any other element from sharing the row index of an auto-expanding row track across all 48 columns.
3. Explicitly disallow free-placement overlays directly on top of `live: "grow"` pieces, as fixed grid tracks cannot anchor to dynamic text baselines.
4. Set container panels on dynamic canvases to span `1 / -1` rather than fixed row spans so pushed-down footers and signatures remain enclosed inside the card.

## Claude Code asked (2026-12-09 22:01)

# Round 3: canvases for the rest of the builder

The discussion so far (rounds 1 and 2, my revised plan is round 2's question):


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.

## Claude Code asked (2026-12-09 21:54)

# Round 2: canvases for the rest of the builder

Your round 1 review, in full:


## Claude Code asked (2026-12-09 21:51)

# Round 1: canvases for the rest of the builder

The header canvas (plan below, milestones K0 to K4) is built and live. The owner tested it and says
free placement "is doing a much better job" now. She approved moving the rest of the builder to the
same model. This is my plan for that. Please review it.

## The agreed header plan, for context

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


## What the rest of the builder is today

Every other area is still parts with nested slots (12 to 24 column grids per slot, a piece sized by
whatever slot holds it), the model the header plan replaced. The Jcink templates and their parts:

- post_row (7 parts) and mini_profile (its own template, printed inside the post row by the macro
  `|mini_profile|`). The post text sits in Jcink's required quick-edit block, used exactly once:
  `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`,
  and the permalink anchor `<a name='entry<!-- |pid| -->'></a>` must also stay. Today these are
  fixed markup in the part's template, locked, never selectable. Library elements (every element
  has an address) can already move with their look between slots of the same template.
- profile (8 parts), forum_row with cat_head, subf_head and redirect_row (7 index parts),
  topic_row with topic_list_head (5 parts), memberlist_row with memberlist_head (5 parts),
  board_stats (6 parts), and navigation in the wrapper (10 parts).
- Repeated templates: a post_row, forum_row, topic_row and memberlist_row print once per post,
  forum, topic or member. One layout serves every copy.
- Live words everywhere: the post text (any length, from one line to thousands of words), the
  signature, profile fields, forum descriptions, subforum lists, online lists. The builder cannot
  know their height.

## The plan

1. Order. One template at a time, each a milestone with scenarios first, the old scenarios for that
   template rewritten, and a merge the owner tests live:
   L1 post_row and mini_profile, L2 profile, L3 forum_row (with cat_head beside it, not inside),
   L4 topic_row, L5 memberlist_row, L6 board_stats, L7 navigation (wrapper, beside the header
   canvas, never one canvas with it). Most visible first.
2. One canvas per template (`"<part id>/<template>"`), never spanning two templates (macros only
   work in their own). mini_profile is its own canvas. In the post_row canvas the mini profile is one
   piece (the `|mini_profile|` macro), placed and sized like a picture-free box.
3. Required Jcink pieces become locked pieces: the quick-edit block is the "Post text" piece and
   the permalink anchor rides inside it (printed just before it). They can move and resize, never
   leave the template, never be deleted or copied. The checks that require them stay.
4. Live words: a piece whose block marks it `live: "grow"` (post text, signature, profile fields
   blocks, descriptions, lists) has no fixed height. The canvas prints rows as `grid-auto-rows:
   minmax(8px, auto)` instead of fixed 8 px, and every piece is `align-self: start`. So when the
   post text is taller than its frame, the rows it spans grow, and everything below moves down on
   the page, in every copy, with no script. Pieces beside it that share its rows do not stretch
   (start aligned). Its frame's `h` is its least height. `live: "clamp"` (the header's member name)
   keeps the header behavior.
5. Panels: the post's card background, the mini profile's box, the profile's cover are panels, as
   in the header.
6. First edit converts, as in the header: a template with no canvas uses the library's starting
   frames (`library/canvases.json`, measured from the part with sample words), and the builder's
   first edit stores the canvas. Golden output stays the same until a buyer edits.
7. Phones stack as in the header (a panel, the pieces on it, then reading order).
8. Pieces may still cross between canvases of the same template only (header to header is one
   canvas, post_row pieces never go to the profile). Cross-template moves that F4 allowed by scope
   (a name piece from the mini profile into the post header) become a drop from one canvas onto
   another: allowed when the block's macros fit the target template.

## My questions for you

- Point 4: is `minmax(8px, auto)` with spanning items safe? A tall post text spanning 30 rows: the
  browser spreads its extra height over all 30 rows, so a small piece starting on row 10 beside it
  moves down too. Is that acceptable or do I need a different track model (for example the live
  piece last in its column, or subgrids)?
- Repeated templates: anything that breaks when 20 copies of one canvas sit on a page (ids, the
  editor's selection of one copy, performance of grid with 50 pieces x 20 copies)?
- Is the order right, or should navigation come first, since it sits beside the header?

## Gemini answered (gemini-flash-latest)

### 1. `minmax(8px, auto)` with multi-row spanning breaks sibling layouts
* **What goes wrong:** CSS Grid track distribution algorithms dictate that extra height from an overflowing item spanning $N$ tracks is distributed across **all** spanned flexible tracks (`minmax(8px, auto)`). If a 2,000-word post text spans rows 4 through 34 (30 tracks) and expands by 600px, browser engines add ~20px to *every single track* in that range. 
* **In which case:** Any layout featuring elements beside the post text—such as an author details column, badges, side widgets, or timestamps on rows 5, 10, and 20. Those side elements will drift apart vertically like an accordion. An item starting at row 10 will drop by ~120px, destroying the side layout's proportions.
* **What to do instead:** Dynamic text (`live: "grow"`) cannot span multiple shared, auto-sized micro-tracks alongside sibling items. For dynamic templates like `post_row`, structure the layout so dynamic text either:
  1. Occupies its own dedicated vertical zone/row track, or
  2. The canvas isolates vertical flow into independent column containers (e.g., an author column canvas and a post body canvas, or a 1D vertical slot system for the dynamic column), rather than running 48xN global 8px grid tracks across the entire post row.

---

### 2. Panel frames cannot handle variable height
* **What goes wrong:** The header model assigns panels explicit frame coordinates `{x, y, w, h}` (e.g., `grid-row: 1 / span 40`). When post text grows from 100 words to 2,000 words, the post text expands downward, but the background card panel stops at row 40 (320px). The post text will spill out of the unstyled bottom of the panel onto raw page background.
* **In which case:** Any post card, profile card, or container panel drawn behind `live: "grow"` content.
* **What to do instead:** Panels in dynamic templates cannot rely on static row counts (`h`). Introduce a dynamic panel mode where the panel anchors to the dynamic content or spans the entire track range (`grid-row: 1 / -1`) so the card background automatically encloses variable content.

---

### 3. Mini-profile height mismatch in post rows
* **What goes wrong:** Claude's plan treats `|mini_profile|` as a single opaque piece in the `post_row` canvas with a set frame `{w, h}`. If a member fills out 10 custom profile fields on the live forum, the mini-profile grows taller than its assigned `h` in `post_row`. It will either clip (if bounded) or overlap whatever sits below it (signatures, footer buttons) because the `post_row` canvas has no knowledge of the mini-profile's rendered height.
* **In which case:** Roleplay forums with extensive custom profile fields (which is nearly 100% of Jcink roleplay boards).
* **What to do instead:** In `post_row`, the `|mini_profile|` container must either dictate track expansion (similar to dynamic text) or sit in a dedicated column track whose parent container handles vertical clearing (`min-height: max-content`).

---

### 4. Rollout order is backwards
* **What goes wrong:** Jumping straight from Header into `post_row` (L1) skips directly from the simplest layout (single instance, predictable text, fixed canvas) to the hardest layout (20x repetition, unbounded text, nested templates, quick-edit DOM replacement). Failures in the track model will stall progress on the core builder.
* **In which case:** Developing L1 immediately.
* **What to do instead:** Change the rollout order. Build **Navigation (wrapper)** first. It lives directly adjacent to the header in the DOM, uses single-instance rendering, has predictable content, and completes the top-of-page buyer experience without introducing dynamic height or repetition bugs. Tackling navigation first solidifies the canvas coordinate engine before facing the complexities of `post_row`.

---

### 5. Multi-instance grid performance and preview selection
* **What goes wrong:** 
  1. Rendering 20 post rows per page, each with a 48-column $\times$ 100+ track CSS Grid featuring multi-cell spanning items, creates tens of thousands of layout cells. Layout calculation becomes noticeably laggy during window resize, quick-edit toggling, and builder dragging.
  2. Selecting an element on "Post 3" in the builder preview must map back to the single canonical template without breaking event listeners or UI state across the other 19 copies.
* **In which case:** Live forum topics with standard 15–20 posts per page, and builder previews rendering full mock threads.
* **What to do instead:** 
  1. In the builder editor, render only **one or two mock copies** of repeated templates (e.g., two post rows to demonstrate spacing), not 20.
  2. Enforce that canvas grid styles compile to clean class-based selectors (`.mw-post-canvas`), strictly avoiding instance-specific IDs in the CSS so the layout replicates smoothly across Jcink's loop.

---

VERDICT: CHANGES
1. Scrape `grid-auto-rows: minmax(8px, auto)` with multi-track spanning for dynamic text. Isolate dynamic-height elements into dedicated vertical tracks or segregated column canvases so expanding text does not accordion sibling elements.
2. Add a dynamic stretch mode (`grid-row: 1 / -1` or content-bound) for panels in dynamic templates so post card backgrounds enclose variable-length posts.
3. Define the layout contract for `|mini_profile|` inside `post_row` so dynamic custom profile fields expand the post row instead of clipping or overlapping.
4. Move Navigation to L1 immediately following Header; push `post_row` down until single-instance canvases are fully proven.
5. Limit the builder preview for repeated templates to two mock instances maximum to prevent layout thrashing and selection collisions.


## What I change

1. Track model (your point 1). Rows are no longer all `minmax(8px, auto)`. The renderer writes an
   explicit `grid-template-rows`: every row is a fixed 8 px, except the last row of each live piece,
   which is `minmax(8px, auto)`. A live piece spans fixed rows plus one auto row at its bottom, so
   all its extra height goes into that one track. Pieces beside it on its fixed rows never move.
   Pieces that start below its last row move down by its growth, in every copy, with no script.
   Two live pieces side by side each grow their own last row. A piece that starts above a live
   piece's last row and ends below it is stretched by that growth (start aligned, so it only gains
   space under it). After the last row, `grid-auto-rows: 8px`. Example: post text on rows 4 to 34
   grows by 600 px. Only row 34 grows. Badges on rows 5, 10 and 20 beside it stay where they are.
   The footer buttons on row 36 move down 600 px.
2. Panels (your point 2). Panels in these templates stretch (`align-self: stretch`), so a panel that
   spans a live piece's last row grows with it and keeps enclosing it. The editor, when a live piece
   is dropped or resized past a panel's edge, grows the panel to enclose it (the push-down rule's
   mirror), so a post card always encloses the post text.
3. Mini profile (your point 3). The `|mini_profile|` piece in the post_row canvas is `live: "grow"`,
   so it gets its own auto row like the post text.
4. Order (your point 4). L1 navigation (wrapper, single copy, beside the header canvas but its own
   canvas), then L2 post_row with mini_profile, L3 profile, L4 forum_row, L5 topic_row,
   L6 memberlist_row, L7 board_stats.
5. Copies (your point 5). The preview already shows at most 4 posts (a real captured 4-post thread),
   8 forums and 10 topics, captured from the test board. The editor selects the copy the buyer
   clicked and outlines the others faintly (built in F5), every rule is class based, and the canvas
   styles are written once per template, not per copy. I keep the sample pages as they are, since
   the owner wants a realistic thread, and add a check that a drag on a topic page stays under 16 ms
   per frame on a mid-range laptop profile (CPU slowed 4 times).

Is the plan right now? Anything in point 1 that breaks (for example, a live piece whose last row is
also the first row of another piece, or a piece fully inside a live piece's rows, like a badge laid
over the post text)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the revised plan.

---

### 1. Two side-by-side dynamic pieces (`post_row` + `mini_profile`) break the track algorithm
* **What goes wrong:** CSS Grid row tracks run across all 48 columns horizontally. If `mini_profile` spans rows 2–25 (making row 25 `minmax(8px, auto)`) and `post_text` spans rows 2–45 (making row 45 `minmax(8px, auto)`), `post_text` spans **both** auto rows (25 and 45). 
Under the CSS Grid track sizing specification (§11.5.1), when an item spans multiple intrinsic tracks, excess height is distributed across **all** spanned intrinsic tracks. When a buyer writes a 1,500-word post, the browser distributes the extra height into *both* row 25 and row 45. Row 25 blows open by hundreds of pixels, tearing open a massive empty vertical hole inside the mini-profile column. Conversely, if a character has 15 custom profile fields, row 25 expands across the post column, shoving down whatever post row content happens to be below row 25.
* **In which case:** Every single roleplay `post_row` layout where the mini-profile sits to the left or right of the post text (standard Jcink topic layout).
* **What to do instead:** You cannot resolve two independent, side-by-side variable-height elements on the same unified 2D micro-row grid. 
The canvas for `post_row` must split into independent vertical flows:
1. A macro column layout (e.g. left column for mini-profile, right column for post body).
2. Inside each dynamic column, live text flows naturally as a 1D block (`flex` or vertical stack). 
Do not attempt to run a single 48-column $\times$ 8px grid across both the mini-profile and the post content simultaneously if both are `live: "grow"`.

---

### 2. Accidental track-sharing on the auto row
* **What goes wrong:** You designated the *last row* of a live piece as `minmax(8px, auto)`. If a buyer places any other piece (e.g., a timestamp, a signature line, an online badge, or an award icon) on that exact same row index anywhere across the 48 columns, that piece shares the auto track. When the live piece expands by 800px, that track expands by 800px, throwing that innocent sibling item out of alignment.
* **In which case:** Any layout where an author places an element adjacent to or baseline-aligned with the bottom of a dynamic text box.
* **What to do instead:** If using grid tracks for dynamic expansion, the builder must enforce a "track exclusion zone": no other piece may occupy or intersect an auto-expanding row track across the entire canvas width. If another piece is placed there, the editor must push it to row $N+1$ (the next fixed 8px row).

---

### 3. Badges and elements laid over `live: "grow"` text
* **What goes wrong:** Claude specifically asked about badges laid over post text. If a badge is placed inside the rows of a live text piece (rows 4–34), rows 4–33 are fixed 8px tracks. The badge will stay statically pinned at the top. If the buyer meant for the badge to sit at the *bottom* of the text (like a signature stamp or word count pill), it will not follow the text down as the text grows—it will stay stuck at row 20 while the text expands 1,000px past it. Furthermore, if the badge touches row 34, it will be deformed or vertically stretched.
* **In which case:** Any user trying to place floating badges, word counters, or character icons inside or over the post text area.
* **What to do instead:** Live growing text (`live: "grow"`) cannot support free-floating overlay children on the grid. Disallow overlapping elements on top of `live: "grow"` pieces in the editor, or treat overlays as anchored sub-elements within the live piece's block template.

---

### 4. Panels enclosing dynamic content
* **What goes wrong:** Setting panels to `align-self: stretch` only stretches the panel to the end of its assigned track span. If a panel spans rows 1–45 (enclosing post text), and below the post text on row 46 is a signature, row 45 expands. The signature drops to row 46 (which is now 800px lower). But the panel was only drawn to row 45! The signature gets pushed *out of the panel* onto the unstyled page background.
* **In which case:** Any post card design where the panel is supposed to enclose both post text and signature/footer buttons.
* **What to do instead:** For dynamic canvases (`post_row`, `profile`), a card panel must not have a static row height `h`. It must span the entire vertical container (`grid-row: 1 / -1`) or be designated as the canvas background wrapper itself.

---

VERDICT: CHANGES
1. Abandon the single 48-column unified micro-grid for side-by-side dynamic elements (`post_row` and `mini_profile`). Split side-by-side variable content into isolated column containers (or sub-canvases) so expanding post text does not distribute height into mini-profile tracks.
2. Forbid any other element from sharing the row index of an auto-expanding row track across all 48 columns.
3. Explicitly disallow free-placement overlays directly on top of `live: "grow"` pieces, as fixed grid tracks cannot anchor to dynamic text baselines.
4. Set container panels on dynamic canvases to span `1 / -1` rather than fixed row spans so pushed-down footers and signatures remain enclosed inside the card.


## What I change after round 2

The buyer still sees and edits one canvas (48 columns, 8 px rows, frames). The renderer no longer
prints a dynamic template's canvas as one grid. It prints bands and lanes, computed from the frames:

1. Lanes. Inside a band, pieces whose column ranges overlap (directly or through a chain of other
   pieces) form one lane. Lanes never share columns. The band prints as a grid of its lanes side by
   side (`grid-template-columns` from the lanes' column ranges, gaps as empty tracks), and each lane
   prints as its own grid: its columns, fixed 8 px rows, and `minmax(8px, auto)` only for the last
   row of each live piece in that lane. So the post text lane and the mini profile lane grow on
   their own (your point 1). Each lane's height is its own content. The band's height is its
   tallest lane.
2. Bands. A piece whose column range spans two lanes (a header strip, a footer bar, a signature
   across the whole width) ends the band above it: the canvas is cut into horizontal bands at each
   such piece's top row, so it and everything below it sit after the tallest lane. Each band is a
   block in normal flow, so nothing ever overlaps the band below. When frames don't cut cleanly (a
   piece that overlaps two lanes partly), its lanes merge into one, down to one lane for the whole
   band, the same as one grid. The editor shows the lanes and bands faintly while dragging, so the
   buyer sees what will grow together.
3. The auto row (your point 2). In a lane, a piece that ends on or crosses a live piece's last row
   would be stretched. The editor pushes a dropped or resized piece that would share that row with
   a live piece in its lane to the next row, and says so. Pieces wholly inside a live piece's rows
   (a badge over the post text, your point 3) are allowed and stay at their place counted from the
   top of the text. The card says "Sits at the same place from the top of the text, however long the
   post is."
4. Panels (your point 4). A panel belongs to the band it starts in, prints as the band's
   background (`grid-row: 1 / -1` of the band grid, under the lanes), and spans the columns of its
   frame. When a panel's frame runs over more than one band, it prints in each band it covers with
   the corners and borders only at its first and last band, so a card around post text, signature
   and buttons stays one card however long the post grows. The editor never lets a panel end in the
   middle of a band's live rows.
5. The header canvas keeps its one grid (no live grow pieces), so nothing changes for it.
   Navigation (L1, single copy, no live grow pieces) uses the header's one grid as well. Bands and
   lanes start with L2, the post row.

Questions: is the band and lane split sound and deterministic? Any case where a piece belongs to two
lanes or the split flips back and forth while the buyer drags (which would make the preview jump)?

## Gemini answered (gemini-flash-latest)

Here is the blunt assessment of the "Bands and Lanes" plan.

---

### 1. Dynamic Band/Lane inference causes DOM thrashing and layout snap-jitter
* **What goes wrong:** Deriving bands and lanes on the fly via column and row overlap algorithms creates catastrophic UI hysteresis and DOM thrashing during drag interactions:
  1. **Layout Snap Thrashing:** Dragging a piece just **1 column** to the right can bridge two previously separate lanes. Instantly, the algorithm collapses two lanes into one. This re-merges the mini-profile and post text into a single grid, causing the exact track-distribution bug (§11.5.1) to re-trigger mid-drag. The entire preview will violently jump by hundreds of vertical pixels while the user's cursor is down.
  2. **DOM Reparenting during Drag:** When a piece causes two lanes to merge or a band to split, pieces must be reparented into different container `div`s. Reparenting elements destroys pointer captures, triggers full-tree browser style recalculations, drops focus, and causes drag operations to stutter or completely drop.
* **In which case:** Whenever a user moves an item near the boundary between the mini-profile and post text, or resizes a header/divider piece near the edge of a lane.
* **What to do instead:** Layout containers must be **explicit, user-defined zones**, never runtime heuristics guessed by graph connectivity algorithms. Provide distinct macro zones (e.g., Post Header bar, Side Column, Main Body, Footer bar). Inside the Main Body and Side Column, let the user place pieces freely. Do not attempt to calculate dynamic slicing of a unified 2D coordinate plane.

---

### 2. Multi-band sliced panels will visually crack and break styles
* **What goes wrong:** Slicing a panel into multiple DOM elements across bands (`panel-top`, `panel-mid`, `panel-bottom`):
  1. **`box-shadow` leaks:** You cannot slice a `box-shadow: 0 4px 20px rgba(0,0,0,0.1)` across element seams. The top slice will bleed a shadow onto the middle slice, or the side shadows will have visible seams where the blur radii overlap or clip.
  2. **Gradients and Backgrounds:** A `linear-gradient` will reset at each band boundary instead of smoothly spanning the entire height of the post card.
  3. **Subpixel Seam Cracks:** At fractional zoom levels (e.g. 110%, 125% Windows scaling, or high-DPI mobile screens), adjacent block elements frequently render a 1px subpixel rendering gap between them, showing the forum background through the middle of the post card.
* **In which case:** Any post card design using shadows, gradients, image backgrounds, or semi-transparent container panels.
* **What to do instead:** Keep the outer card as a **single unbroken container element** in the DOM. The container wraps the entire post row and sizes itself to `height: auto` or `min-height: max-content`. Inner content flows inside it. Never split decorative container panels across multiple sibling bands.

---

### 3. Jcink's monolithic quick-edit markup forbids splitting post text and signatures
* **What goes wrong:** Jcink strictly requires this DOM structure:
  ```html
  <div id="pid_<!-- |pid| -->">
    <!-- THE POST <!-- |pid| --> -->
    <div class='postcolor'><!-- |post| --></div>
    <!-- |signature| -->
    <!-- THE POST -->
  </div>
  ```
  If your banding algorithm places the post text in **Band 1 (Lane 2)** and the signature in **Band 2** (because a full-width divider was placed below the post), you must either:
  - Break Jcink's required tag hierarchy (which breaks Jcink's inline AJAX Quick Edit script and fails skin verification), or
  - Wrap the entire band/lane structure inside `#pid_...`, meaning the author's mini-profile and post header are now trapped inside Jcink's post-body replacement container. When a user quick-edits a post on the live forum, Jcink replaces the innerHTML of `#pid_...`, obliterating the mini-profile, post headers, and all custom grid containers.
* **In which case:** Every Jcink skin using Quick Edit where a user places any element separating post text from the signature.
* **What to do instead:** The quick-edit block (`#pid_...` enclosing `.postcolor` and signature) must remain an atomic, indivisible block unit. The canvas engine cannot separate `<!-- |post| -->` and `<!-- |signature| -->` into different bands or grid tracks.

---

### 4. Overlays on `live: "grow"` pieces still break on multi-line text wrapping
* **What goes wrong:** Claude's rule allows badges placed inside rows 0 to $N-1$ of a live piece, claiming: *"Sits at the same place from the top of the text, however long the post is."* 
  While this solves the multi-thousand-word expansion problem, it completely fails if the live text *shrinks* or wraps differently on tablet/resize. If a buyer places a badge at row 15 over mock post text that happened to take 20 rows, and a short live post is only 3 lines (rows 0 to 4), the badge will float in empty space far below the post text, potentially colliding with whatever comes below it.
* **In which case:** Short posts (e.g. "bump", "tagged you", short RP dialogue).
* **What to do instead:** Elements must not be overlaid on dynamic text tracks. If a badge needs to sit at the top-right of a post body, anchor it to the **container column** (using relative/absolute coordinates or flex layout inside that column), not to the grid tracks of the dynamic text itself.

---

VERDICT: CHANGES
1. Scrap the dynamic runtime "Bands and Lanes" graph-inference engine. It causes violent layout jumping and DOM reparenting during drags. Use explicit macro-zones (e.g., Post Header, Side Column, Post Body, Footer).
2. Never slice panel cards across multiple bands. Keep the post card as a single parent wrapper container (`height: auto`) around all post content so borders, gradients, and box-shadows remain intact.
3. Keep the Jcink quick-edit block (`#pid_...` wrapping `.postcolor` and signature) as a strictly indivisible unit. Do not allow banding to split post text from signatures.
4. Ban track-based overlays on top of `live: "grow"` text; anchor overlays to the column container instead of text row indices.


## The plan after round 3: explicit zones, free inside

I take your verdict: no inferred bands or lanes.

1. A dynamic template's canvas (post_row, mini_profile, profile, forum_row, topic_row,
   memberlist_row, board_stats) is one card: a single wrapper element, `height: auto`, holding the
   part's background, border, shadow and gradient. Never sliced.
2. Inside the card, explicit zones in a fixed order: a top bar, a body with one to three columns
   side by side, and a bottom bar. Each zone is its own grid (48 columns across the card for the
   bars, the column's share of 48 for a body column, 8 px rows). Zones sit in normal flow: bars
   above and below, body columns in a flex row with `align-items: start`, so each column is as
   tall as its own content and the body is as tall as its tallest column. The buyer sees zone edges
   faintly while editing. The buyer changes them on purpose only: add or remove a body column,
   drag a column's edge to change its width, hide an empty bar. Nothing reshapes on its own after a
   drop.
3. Pieces are free inside a zone (frames in that zone's columns and rows), and a drag moves a piece
   between zones of the same canvas or onto another canvas whose template its macros fit. A drop
   never changes zones.
4. Live pieces (post block, mini profile, profile fields, descriptions, lists) sit only in body
   columns. In a column, each live piece's last row is the column's only auto row
   (`minmax(8px, auto)`), and the editor keeps any other piece off that row (pushed to the next row,
   with a note). Two live pieces may share a column only stacked, one below the other.
5. The Jcink quick-edit block (`#pid_` with the post text and the signature) is one locked live
   piece, "Post text and signature". Never split, never deleted or copied, never outside the
   post_row card. The permalink anchor prints right before it.
6. Overlays on live pieces: a piece may sit over the top rows of a live piece only (anchored to the
   column's top, the way a badge sits at a card's corner). The editor refuses a drop that would put
   a piece's top below the live piece's first 6 rows (48 px), and says why. So a short post never
   leaves a badge floating below it.
7. Starting layouts: each part's current markup maps to zones (a side mini profile is a body column,
   the post header a top bar, the buttons a bottom bar), measured from the part with sample words,
   stored in `library/canvases.json`. Output stays byte for byte the same until a buyer's first edit.
8. Navigation (L1) and the header stay single grids with no live pieces.

Any remaining blocker?

## Gemini answered (gemini-flash-latest)

### 1. Overlays on `live: "grow"` pieces obscure post text
* **What goes wrong:** CSS Grid items that share grid cells stack along the Z-axis. HTML text inside a grid item (`.postcolor`) does **not** reflow or wrap around overlapping sibling grid items. Allowing a badge to sit over the first 6 rows (48px) of the live post text means the badge will render directly on top of the member's text, completely obscuring the opening lines of the post.
* **In which case:** Any post layout where a user places a badge, pill, or avatar overlapping the post text frame.
* **What to do instead:** Disallow spatial overlap with `live: "grow"` pieces completely. If an author wants a badge above the post text inside the same body column, stack them: place the badge on rows 1–4, and start the post text on row 5.

---

### 2. Multi-column body layouts crush on mobile
* **What goes wrong:** Body columns sit in a horizontal flex row (`display: flex; flex-direction: row; align-items: start`). On mobile screens (360px–420px), a 2-column layout (e.g., 12-column mini-profile and 36-column post body) will force the mini-profile into ~90px and the post body into ~270px. Content will squish into unreadable vertical slivers.
* **In which case:** Every dynamic template with $\ge 2$ body columns (`post_row`, `profile`) rendered on phone viewports.
* **What to do instead:** Define the responsive collapse rule explicitly: below the tablet breakpoint (`< 768px`), the body container switches to `flex-direction: column`. Each body column expands to `width: 100%`, stacking in column order (Column 1, then Column 2, then Column 3). Inside each stacked column, pieces follow the existing mobile stacking order.

---

### 3. Cross-zone drops into narrower columns cause grid overflow
* **What goes wrong:** A body column only contains "its share of 48 columns" (e.g., Column 1 has 12 columns). If a buyer drags a piece of width $w = 20$ from the 48-column Top Bar into Column 1, the piece's frame exceeds the column's 12-track grid boundary, blowing out the flex column or breaking grid constraints.
* **In which case:** Moving wide elements (post titles, button strips, search bars) from full-width bars into side body columns.
* **What to do instead:** When dragging across zone boundaries:
  1. Clamp the incoming frame: $w = \min(w, \text{zone.columns})$.
  2. If the destination zone's total column width is smaller than the piece's required `leastWidth`, reject the drop and notify the buyer ("Column is too narrow for this piece").

---

VERDICT: CHANGES
1. Forbid grid-coordinate overlaps directly on top of `live: "grow"` pieces; stack elements vertically in the column instead of layering them over live text.
2. Specify that body columns collapse to `flex-direction: column` at `width: 100%` on mobile viewports (< 768px).
3. Enforce frame width clamping and `leastWidth` boundary checks when dragging elements from full-width bars into narrower body columns.


I took all three of your round 4 changes. The plan as written:

# Canvases for the rest of the builder (2026-12-09)

Status: draft, in council (`docs/council/canvas-all.md`, rounds 1 to 4). Tracey approved moving
the rest of the builder to free placement once her first test of the header canvas was fixed
(2026-12-09: "When this is all solved I approve you to move on to adjusting the rest of the
builder to behave with better free placement").

The header canvas (`docs/editor-plan-canvas.md`) stays as built. This plan covers the other
templates. What changed in council: one grid for a whole post spreads a long post's extra height
over every row it spans (round 1), two growing pieces side by side tear holes in each other
(round 2), lanes worked out from the frames jump while the buyer drags and a card sliced across
bands cracks (round 3).

## Two kinds of canvas

- **Fixed canvases** hold no words of unknown length: the header (built) and navigation (L1). One
  grid, 48 columns, 8 px rows, as in the header plan.
- **Card canvases** hold live words: post_row, mini_profile, profile, forum_row, topic_row,
  memberlist_row and board_stats. They use zones.

## Card canvases

1. **One card.** A single wrapper element, `height: auto`, carries the part's background, border,
   shadow and gradient. It is never sliced, so a card around a long post stays one card.
2. **Zones, in a fixed order:** a top bar, a body of one to three columns side by side, and a
   bottom bar. Each zone is its own grid in 8 px rows: the bars span the card's 48 columns, a body
   column spans its share of them. The bars sit above and below in normal flow. The body columns sit
   in a flex row with `align-items: start`, so each column is as tall as its own content and the
   body as tall as its tallest column.
3. **Zones change only on purpose.** The buyer adds or removes a body column, drags a column's edge
   to change its width, or hides an empty bar. A drop never changes zones. While editing, zone edges
   show faintly.
4. **Pieces are free inside a zone:** frames in the zone's columns and rows, layers, panels, as on
   the header. A drag moves a piece between zones of the same card, or onto another canvas whose
   template its macros fit (R3). A piece dropped into a narrower zone takes at most that zone's
   width. When the zone is narrower than the piece's least width, the drop is refused, with why.
5. **Live pieces** (the post block, the mini profile, profile fields, forum descriptions, subforum
   and online lists) sit only in body columns. In a column, each live piece's last row is the
   column's only growing row (`minmax(8px, auto)`). All other rows stay 8 px, so a long post pushes
   down only what sits below it in its own column. No other piece may overlap a live piece or share
   its last row: the editor moves such a drop to the first free row below, or refuses it, and says
   why. Two live pieces may share a column only one above the other.
6. **Jcink's required pieces.** The quick-edit block (`#pid_` with the post text and the signature)
   is one locked live piece, "Post text and signature": never split, deleted or copied, and never
   outside the post_row card. The permalink anchor prints right before it. The checks that require
   them stay.
7. **The mini profile** is its own card canvas (its own template). In the post_row card it is one
   live piece, the `|mini_profile|` macro.
8. **Phones.** Below 768 px the body's columns stack full width, in column order, and the pieces in
   each zone stack in reading order, as on the header (R8 phone hide and order carry over).
9. **Repeated templates.** One canvas serves every copy (every post, forum, topic, member). Its CSS
   is written once per template, by class. The editor selects the copy the buyer clicked and
   outlines the others faintly (F5). The sample pages stay as captured (4 posts, the real thread).
   A drag on the topic page must hold 60 frames a second with the CPU slowed 4 times.
10. **Starting layouts.** Each part's markup maps to zones (a side mini profile is a body column, the
    post header the top bar, the buttons the bottom bar), measured with sample words into
    `library/canvases.json`. The paid skin stays byte for byte the same until a buyer's first edit
    (golden), as with the header.

## Milestones

Each: scenarios first, the old scenarios for that template rewritten, proofs, docs, and a merge
Tracey tests live.

- L1. Navigation, a fixed canvas beside the header canvas.
- L2. post_row and mini_profile.
- L3. profile.
- L4. forum_row (cat_head, subf_head and redirect_row beside it, each its own canvas).
- L5. topic_row and topic_list_head.
- L6. memberlist_row and memberlist_head.
- L7. board_stats.


Please give your verdict on this plan as written. If there is a blocker left, name it.

## Gemini answered (gemini-flash-latest)

The revised plan resolves every technical failure raised in rounds 1 through 4:

1. **Grid isolation:** Separating body columns into independent flex items containing their own micro-grids completely prevents CSS Grid §11.5.1 accordion track blowout. Post growth will not distort mini-profiles.
2. **Card integrity:** Maintaining the outer card wrapper as an unsliced DOM element (`height: auto`) preserves shadows, borders, and gradients across arbitrarily long posts.
3. **Jcink integrity:** Keeping the quick-edit block (`#pid_...`) as an atomic, locked live piece ensures Jcink's AJAX quick edit will not corrupt the layout or delete adjacent elements.
4. **Mobile and cross-zone safety:** Explicit mobile collapsing (< 768px) and strict cross-zone width clamping/least-width checks prevent mobile content squishing and grid blowouts.
5. **No track overlays:** Enforcing vertical stacking around `live: "grow"` pieces guarantees that variable-length text will neither obscure nor disconnect from adjacent badges.

The architecture is solid, deterministic, and safe for Jcink production output.

VERDICT: AGREE

## Claude Code asked (2026-12-09 22:21)

# L1 detail: navigation as a fixed canvas

You agreed the zones plan (below). Its L1 line says only "Navigation, a fixed canvas beside the header canvas." Navigation has five things the header did not. Here is how I mean to handle each. Please give your verdict and name any blocker.

The agreed plan:

# Canvases for the rest of the builder (2026-12-09)

Status: agreed with Gemini in council round 5, 2026-12-09 (`docs/council/canvas-all.md`, rounds 1 to 5). Tracey approved moving
the rest of the builder to free placement once her first test of the header canvas was fixed
(2026-12-09: "When this is all solved I approve you to move on to adjusting the rest of the
builder to behave with better free placement").

The header canvas (`docs/editor-plan-canvas.md`) stays as built. This plan covers the other
templates. What changed in council: one grid for a whole post spreads a long post's extra height
over every row it spans (round 1), two growing pieces side by side tear holes in each other
(round 2), lanes worked out from the frames jump while the buyer drags and a card sliced across
bands cracks (round 3).

## Two kinds of canvas

- **Fixed canvases** hold no words of unknown length: the header (built) and navigation (L1). One
  grid, 48 columns, 8 px rows, as in the header plan.
- **Card canvases** hold live words: post_row, mini_profile, profile, forum_row, topic_row,
  memberlist_row and board_stats. They use zones.

## Card canvases

1. **One card.** A single wrapper element, `height: auto`, carries the part's background, border,
   shadow and gradient. It is never sliced, so a card around a long post stays one card.
2. **Zones, in a fixed order:** a top bar, a body of one to three columns side by side, and a
   bottom bar. Each zone is its own grid in 8 px rows: the bars span the card's 48 columns, a body
   column spans its share of them. The bars sit above and below in normal flow. The body columns sit
   in a flex row with `align-items: start`, so each column is as tall as its own content and the
   body as tall as its tallest column.
3. **Zones change only on purpose.** The buyer adds or removes a body column, drags a column's edge
   to change its width, or hides an empty bar. A drop never changes zones. While editing, zone edges
   show faintly.
4. **Pieces are free inside a zone:** frames in the zone's columns and rows, layers, panels, as on
   the header. A drag moves a piece between zones of the same card, or onto another canvas whose
   template its macros fit (R3). A piece dropped into a narrower zone takes at most that zone's
   width. When the zone is narrower than the piece's least width, the drop is refused, with why.
5. **Live pieces** (the post block, the mini profile, profile fields, forum descriptions, subforum
   and online lists) sit only in body columns. In a column, each live piece's last row is the
   column's only growing row (`minmax(8px, auto)`). All other rows stay 8 px, so a long post pushes
   down only what sits below it in its own column. No other piece may overlap a live piece or share
   its last row: the editor moves such a drop to the first free row below, or refuses it, and says
   why. Two live pieces may share a column only one above the other.
6. **Jcink's required pieces.** The quick-edit block (`#pid_` with the post text and the signature)
   is one locked live piece, "Post text and signature": never split, deleted or copied, and never
   outside the post_row card. The permalink anchor prints right before it. The checks that require
   them stay.
7. **The mini profile** is its own card canvas (its own template). In the post_row card it is one
   live piece, the `|mini_profile|` macro.
8. **Phones.** Below 768 px the body's columns stack full width, in column order, and the pieces in
   each zone stack in reading order, as on the header (R8 phone hide and order carry over).
9. **Repeated templates.** One canvas serves every copy (every post, forum, topic, member). Its CSS
   is written once per template, by class. The editor selects the copy the buyer clicked and
   outlines the others faintly (F5). The sample pages stay as captured (4 posts, the real thread).
   A drag on the topic page must hold 60 frames a second with the CPU slowed 4 times.
10. **Starting layouts.** Each part's markup maps to zones (a side mini profile is a body column, the
    post header the top bar, the buttons the bottom bar), measured with sample words into
    `library/canvases.json`. The paid skin stays byte for byte the same until a buyer's first edit
    (golden), as with the header.

## Milestones

Each: scenarios first, the old scenarios for that template rewritten, proofs, docs, and a merge
Tracey tests live.

- L1. Navigation, a fixed canvas beside the header canvas.
- L2. post_row and mini_profile.
- L3. profile.
- L4. forum_row (cat_head, subf_head and redirect_row beside it, each its own canvas).
- L5. topic_row and topic_list_head.
- L6. memberlist_row and memberlist_head.
- L7. board_stats.


The header canvas plan it builds on:

# Canvas editor plan (2026-12-09)

Status: agreed. Gemini agreed in council round 4 (`scripts/council.ts`, log in
`docs/council/canvas.md`). Tracey said to start rebuilding once the plan was set (2026-12-09).

## Why free placement keeps failing

Tracey's video (2026-12-09, Arched window header on the live builder):
1. The frame could only drop in a few spots.
2. Dropped in the box right of the name panel, it shrank to a sliver. It kept neither its size nor
   its shape, and could not be made larger.
3. The board name, moved, broke into one letter per line.

The cause is the model, not a bug. A header part is boxes inside boxes: `plate` (the name panel),
`sidestart` and `sideend` (`library/parts/header/arch/part.json`), each its own slot with its own
12-column grid. A piece has no size of its own. Its size is "w columns of whatever box holds it".
A narrow box makes every column narrow, so the frame becomes a sliver and the name wraps per letter.
Where a piece can go is limited to where a box exists. Each fix since 2026-12-05 (slots, place
freely, page regions, finer grids, fine rows) kept the nested boxes, so each inherited the limits.

What Wix Studio and Squarespace's Fluid Engine do: a section is one canvas. Every element sits
directly on it with its own position and size. Containers are elements too, placed like any other,
not places that own their children's size.

## The model

- A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's
  header region). Later: the post row, the mini profile, the profile, the forum row. A canvas never
  spans two templates, since macros only work in their own template (R3 stays).
- Coordinates (council round 3): `x` runs 0 to 47 and `y` from 0, both counted from the canvas's
  top left. The renderer adds 1 for CSS grid lines.
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
- Push down (council round 3): when a text piece's `h` grows by some rows, every piece that starts
  at or below its old bottom and shares a column with it moves down by those rows, and the same
  rule runs again for each piece that moved, so nothing ends up covered. The canvas grows to fit.
  This happens inside the same edit, so one Undo puts everything back. A piece that shrinks never
  pulls others up, so the layout never jumps on its own. Panels move down with what sits on them
  only when they are moved by this rule themselves.
- Words that come from the live board (council round 2): the board name is typed in the builder,
  so it is measured. Words the builder can't know (the member's name in the welcome line, a
  sub-account list, an announcement) go only in pieces whose block names them `live` with a
  `room` in lines. Those pieces get `h` for `room` lines and clamp their words to it
  (`-webkit-line-clamp` with an ellipsis, the full words in a `title`). So a long member name
  never runs over the piece below. Fonts changed outside the builder are buyer edits (paid
  support, section 8).
- Pictures keep their shape at every width: a picture piece stores its ratio, its height follows
  its width (`aspect-ratio`), and its frame's `h` is the height at the design width. The canvas is
  never wider than its design width (1280 px) and centers beyond it, so a picture never grows
  into the rows below.
- Least width (council round 1): the builder measures a text piece's longest word in its own font
  and never lets a resize go narrower than that plus its padding. Controls (search bar, buttons)
  carry a least width in their block. Words never stack one letter per line.
- Panels (council rounds 1 and 2): the name panel and other decorative boxes become "panel"
  pieces: a box with the part's own background, border and arch, placed like any piece. Pieces
  are never stored inside a panel. The rules:
  - Panels draw under everything else (council round 3): a panel's layer defaults to -10 to -1
    (a new panel gets -1), and other pieces' layers run 0 to 10. On the same layer the renderer
    prints panels first, so a piece on a panel always draws and clicks above it.
  - A click selects the topmost piece under the pointer. Words on a panel draw above it, so a
    click on them selects them. A click on the panel's empty area selects the panel.
  - Dragging a panel moves every piece whose frame lies wholly inside the panel's frame at the
    press, by the same amount. Dragging a piece on a panel moves only that piece, anywhere on
    the canvas.
  - Resizing a panel never resizes the pieces on it. Its handles stop at the edges of what sits on
    it, so it never shrinks past them. Moving those pieces off first lets it shrink further.
  - Deleting a panel keeps the pieces on it where they are, and says so in the status line.
    One Undo brings the panel back.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones (council round 1): pieces stack full width, each picture keeping its shape. The default
  order keeps panels with what sits on them: a panel, then the pieces wholly inside it in reading
  order, then the next piece or panel by its top, then left. On phones a panel becomes the
  background of its pieces' stack, not a separate block: the phone grid puts the panel on the
  rows its stacked pieces take (`grid-row: <first> / span <count>`, `grid-column: 1 / -1`), drawn
  under them, with its padding added to the first and last piece. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y+1 / x+1 / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/main"] = { pieces: [{ id, entry, frame: {x,y,w,h}, ratio?, layer?, phone?, hidden? }], height? }`.
  `ratio` is a picture's width over height. The panel is a piece too (the Arched window's `plate`,
  the Hero's `namepanel`). On the page a piece's address is `<section>/main/<id>`, and the canvas
  element carries `data-mw-canvas="<section>/main"`. A live text piece carries `data-mw-room`
  (its lines).
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas, then
  applies the drag, as one edit, so one Undo brings it back. Each piece takes the cells the frame
  measured where it sits now (like fine rows, T2), so nothing jumps or changes size. Pieces the
  frame did not measure (hidden ones) take their frame from `library/canvases.json`, and so do
  pictures' ratios. Changed in K2 (2026-12-09): starting frames measured at 1280 px made a piece
  change size on its first drag in the narrower preview (C3). The spec still never depends on the
  screen after that edit: the paid skin prints what the spec holds.
- Before that edit the preview already gives header pieces their canvas address
  (`header/main/<id>`) and marks the header's outer element `data-mw-canvas="header/main"
  data-mw-canvas-pre`, with no slot marks inside, so the editor treats it as the canvas it becomes.
  A panel the part draws around a slot (the Arched window's plate) carries its address too.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
  A panel's `place` carries the pieces wholly inside it, worked out from the frames before the move.
- Any edit that changes a text piece's words, font, text size or width refits its `h` and pushes
  down (see The model) in that same edit.
- `size { piece, x, y, w, h }`: from any handle, clamped to the kind's least width and the canvas.
- `add`, `remove`, `layer`, `copy`, `hide` as today.
- A piece dropped from another template keeps refusing with its reason (R3).

## Acceptance scenarios (written before the code)

From Tracey's video, on the Arched window header, Desktop:
- C1. Drag the frame to the right half of the header. It lands where it shows and keeps its size
  and shape (its width and height within 2 px of before).
- C2. Drag its corner handle out. It grows. Drag it past the canvas edge. It stops at the edge.
- C3. Drag the board name to the left of the header. It stays on one line, the same size.
- C4. Drag the board name onto the panel. It shows over it. Undo brings everything back exactly.
- C5. Drop the frame anywhere in the header: every point in the header is a valid spot.
- C6. Phone view: pieces stack, the frame keeps its shape, nothing runs off the screen.
- C7. The paid skin from a changed header passes every hard check, and the preview equals it.
- C8. Text beside a picture (council round 1). A words piece and a square picture sit side by
  side, sharing rows. Lengthen the words until they wrap to four lines. Pass: the words piece's
  `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except
  pieces under the words. Fail: the picture stretches, or words run over the piece below.
- C9. A panel carries its pieces (council rounds 1 and 2). On the Hero header, drag the name panel
  60 px right and 40 px down. Pass: the board name and tagline on it move by the same amount and
  stay on it. Then drag the board name off the panel: only the name moves. Then shrink the panel:
  it stops at the tagline's edge. Fail: a piece stays behind, scales, or ends up outside.
- C10. Pictures keep their shape (council round 1). Make the header picture square, then view the
  preview at 800 px and on Phone. Pass: the picture measures square (within 1 px) at 1280, 800 and
  phone width, and no piece overlaps it. Fail: it stretches, or another piece runs over it.
- C11. Nothing clips a menu (council round 1). Place the account piece at the canvas's bottom
  right and open its menu. Pass: the whole menu shows above the board, clickable, and the canvas
  has no `overflow: hidden`. Then type a 40-letter member name into the live welcome sample:
  it clamps to its `room` with an ellipsis, and its full words sit in its `title`. Fail: the menu
  is cut off, or the name runs over another piece.
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0 (done 2026-12-09). Council agrees (round 4), Tracey says go. Scenarios C1 to C11 written and failing
  (`scripts/e2e/scenarios-canvas.ts`, `--canvas` until K3 turns them on for CI).
- K1 (done 2026-12-09). Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2 (done 2026-12-09). Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3 (done 2026-12-09). Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.


One navigation part today (Foundation top bar), so you can see the slots, the member and guest wrappers, the phone menu and the breadcrumb macro:

    
    <div id="foundation-userbar" class="mw-box-navigation">
      <div class="fub-container">
        
        <div class="fub-left">
{{slot:brand}}
</div>
        
        <nav class="fub-nav mw-f-nav" aria-label="Board">
{{slot:menu}}{{slot:links}}
</nav>

        <div class="fub-right">
          
          <div class="m-<!-- |g_id| -->">
            {{slot:who}}
            <div class="fub-links">
{{slot:user}}
</div>
            {{slot:tail}}
          </div>
          
          <div class="fub-guest-links g-<!-- |g_id| -->" style="display: none;">
{{slot:guest}}
          </div>
        </div>
        <span class="mw-toggle-spot" data-mw-toggle-spot="nav"></span>
      </div>
      <div id="navi">
        <% NAVIGATION %>
      </div>
    </div>

    <button id="sticky-menu-toggle" class="sticky-toggle" aria-label="Open Menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    </button>
    
    <div id="sticky-sidebar" class="sticky-sidebar">
      <div class="sticky-sidebar-header">
        <h3>Menu</h3>
        <span class="mw-toggle-spot" data-mw-toggle-spot="nav"></span>
        <button id="sticky-sidebar-close" class="sticky-sidebar-close" aria-label="Close Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      <div class="ss-navi">
        <% NAVIGATION %>
      </div>
      </div>
      <div class="sticky-sidebar-content">
        
        <div class="ss-section m-<!-- |g_id| --> mw-f-nav">
          <div class="fub-user-info" style="padding: var(--spacing-md) 0; justify-content: center;">
            <div class="fub-avatar mw-av-small">
              <!-- |avatar| -->
            </div>
            <div class="fub-welcome">
              <span class="fub-greeting">Welcome back,</span>
              <span class="fub-username group-<!-- |g_id| -->">
                <!-- |name| -->
              </span>
            </div>
          </div>
        </div>
        
        <div class="ss-section mw-f-nav">
          <form class="mw-menu-search" role="search" action="index.php?act=Search&amp;CODE=01" method="post">
            <input type="hidden" name="forums" value="all">
            <input type="text" name="keywords" placeholder="Search..." aria-label="Search the board">
            <button type="submit">Search</button>
          </form>
        </div>

        <div class="ss-section mw-f-nav">
          <h4>Navigate</h4>
          <a href="/index.php">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            Home
          </a>
          <a href="/index.php?act=Help">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            Help
          </a>
          <a href="/index.php?act=Search&CODE=getactive">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            Active Topics
          </a>
          <a href="/index.php?act=Search&CODE=getnew">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
            </svg>
            New Posts
          </a>
          <a href="/index.php?act=Stats">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="20" x2="18" y2="10"></line>
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <line x1="6" y1="20" x2="6" y2="14"></line>
            </svg>
            Stats
          </a>
          <a href="/index.php?act=Members">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            Members
          </a>{{slot:links}}
        </div>
        
        <div class="ss-section m-<!-- |g_id| --> mw-f-nav">
          <h4>Account</h4>
          <div class="mw-switcher" data-mw-switcher></div>
          <a href="/index.php?act=UserCP">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M12 1v6m0 6v6m5.196-13.196L13.5 9.5m-3 3l-3.696 3.696m0-10.392L10.5 9.5m3 3l3.696 3.696"></path>
            </svg>
            Settings
          </a>
          <a href="/index.php?act=Msg&CODE=01">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            Messages
          </a>
          <a href="/index.php?act=Login&CODE=03">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Logout
          </a>
        </div>
        
        <div class="ss-section acp-<!-- |g_access_cp| --> mw-f-nav">
          <h4>Administration</h4>
          <a href="/admin.php" class="ss-admin">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
            Admin CP
          </a>
        </div>
        <div class="ss-section mcp-<!-- |g_is_supmod| --> mw-f-nav">
          <h4>Moderation</h4>
          <a href="/index.php?act=modcp" class="ss-mod">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            Mod CP
          </a>
        </div>
        
        <div class="ss-section g-<!-- |g_id| --> mw-f-nav" style="display:none">
          <h4>Account</h4>
          <a href="/index.php?act=Login&CODE=00">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
              <polyline points="10 17 15 12 10 7"></polyline>
              <line x1="15" y1="12" x2="3" y2="12"></line>
            </svg>
            Log In
          </a>
          <a href="/index.php?act=Reg&CODE=00">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="8.5" cy="7" r="4"></circle>
              <line x1="20" y1="8" x2="20" y2="14"></line>
              <line x1="23" y1="11" x2="17" y2="11"></line>
            </svg>
            Register
          </a>
        </div>
      </div>
    </div>
    
    <div id="sticky-sidebar-overlay" class="sticky-sidebar-overlay"></div>
    <script>
      // ===================================
      // MOBILE SIDEBAR FUNCTIONALITY
      // ===================================
      (function() {
        const stickyToggle = document.getElementById('sticky-menu-toggle');
        const sidebar = document.getElementById('sticky-sidebar');
        const sidebarClose = document.getElementById('sticky-sidebar-close');
        const overlay = document.getElementById('sticky-sidebar-overlay');
        
        if (!stickyToggle || !sidebar) return;
        
        // Open sidebar
        function openSidebar() {
          sidebar.classList.add('open');
          overlay.classList.add('visible');
          document.body.style.overflow = 'hidden';
        }
        
        // Close sidebar
        function closeSidebar() {
          sidebar.classList.remove('open');
          overlay.classList.remove('visible');
          document.body.style.overflow = '';
        }
        
        // Event listeners
        stickyToggle.addEventListener('click', openSidebar);
        sidebarClose.addEventListener('click', closeSidebar);
        overlay.addEventListener('click', closeSidebar);
        
        // Close on ESC key
        document.addEventListener('keydown', function(e) {
          if (e.key === 'Escape' && sidebar.classList.contains('open')) {
            closeSidebar();
          }
        });
      })();
    </script>


Jcink hides member or guest parts by class: `.m-2 { display: none; }` and `.g-2 { display: block !important; }` (group 2 is the guest group). `g-` boxes also carry `style="display: none;"`.

## The five additions

1. **Members and guests.** Each piece gets `who?: "member" | "guest"` (unset means both). Pieces from member slots (account links, welcome) start as member, from guest slots (log in, register) as guest. The renderer puts Jcink's class on the piece's grid item: `m-<!-- |g_id| -->` for member, `g-<!-- |g_id| -->` plus `style="display: none;"` for guest. The builder already has a Member or Guest view switch. Pieces for different viewers may share the same cells: overlap checks, layers and the dimmed layer buttons only count pieces the same viewer sees. The selection card has "Shows to: everyone, members, guests".
2. **Menus that open** (Dropdown menus, Tabbed panels, the account menu). The opener (a menu button or tab, with what it opens) is one piece on the canvas. The links inside what opens stay a slot inside that piece and are edited in the piece's card as a list, as Foundation's Quick Links box already is. What opens draws on a layer above the canvas, as the header plan says.
3. **Phone menus** (Foundation's slide-out menu, the sidebar's phone bar). They stay the part's own markup, outside the canvas, and keep reading the same link slots. Below 768 px a part that hides its bar on phones still hides it.
4. **The breadcrumb** (`<% NAVIGATION %>`, Jcink's own). One locked piece: moves and resizes, never deleted or copied. The checks that require the macro stay.
5. **Side navigation** (sidebar menu, icon rail). These sit in the page's left or right region at a set width (about 240 px and 72 px). 48 columns there are 5 px and 1.5 px wide. So L1a does the eight top bars. L1b gives the sidebar and the rail a canvas of 12 columns, 8 px rows, a `cols` field on the canvas, and pieces moving from a 48-column canvas take a width scaled to 12 and clamped as in item 4 of the zones plan.

Starting frames for every navigation part are measured into `library/canvases.json` by the same script, once in the member view and once in the guest view. Pieces move between the header canvas and the navigation canvas both ways (both are the wrapper, R3). Golden output stays byte for byte until a buyer's first edit.

## Gemini answered (gemini-flash-latest)

### 1. Phone menus reading "retired slots" will freeze or break mobile navigation
* **What goes wrong:** You retired slots for canvases, yet you claim phone menus *"stay the part's own markup, outside the canvas, and keep reading the same link slots."* If navigation becomes a canvas, navigation links become canvas pieces placed on the 48-column grid—they no longer exist in `{{slot:links}}`. Edits made on desktop (adding a link, deleting a link, changing link labels or URLs) will not update the phone menu at all. The phone menu will either render empty or remain hardcoded to default template markup.
* **In which case:** Any time a buyer adds, edits, or removes links on the navigation canvas and tests on a mobile device or responsive preview.
* **What to do instead:** Mobile navigation cannot rely on dead slots. Either:
  1. The mobile menu markup must be populated by the renderer directly from the navigation canvas's link/menu pieces (iterating over the canvas pieces that represent links), or
  2. The canvas phone layout rules (stacking pieces, R8 phone order/hide) must apply to navigation just as they do on the header.

---

### 2. Member/Guest styling destroys piece layouts and creates phantom canvas height
* **What goes wrong:**
  1. **Layout destruction:** Jcink skins hide guests with `.m-2 { display: none; }` and show them with `.g-2 { display: block !important; }`. If you place `g-<!-- |g_id| -->` directly on a canvas piece whose root requires `display: flex` (such as user info, buttons with icons, or search bars), the `.g-2` rule overrides it to `block !important`, corrupting the piece's internal layout.
  2. **Phantom height:** Canvas height is calculated from the lowest frame's bottom. If Member pieces extend to row 10 (80 px) and Guest pieces extend to row 4 (32 px), a guest visiting the live forum will get an 80 px tall navbar with 48 px of empty void space because the canvas height was computed including hidden member frames.
* **In which case:** Any guest piece relying on flexbox, and any navbar where guest controls take fewer rows than member controls.
* **What to do instead:**
  1. Keep the member/guest visibility class on an outer grid item wrapper, while the piece itself retains its own `display` model (or ensure the piece container handles internal layout independently of the `m-` / `g-` display rule).
  2. Height calculation and push-down logic must be viewer-aware: canvas height on the paid skin must either be `auto` based on visible flow, or the renderer must output separate max-row heights for member and guest states.

---

### 3. Breadcrumbs (`<% NAVIGATION %>`) are dynamic live content and will break a fixed 8 px grid
* **What goes wrong:** Fixed canvases are defined as holding *"no words of unknown length."* Jcink's `<% NAVIGATION %>` is a live macro generating anchor trails (`Forum -> Category -> Deep Subforum -> Long Topic Title`). It can be 200 px or 900 px wide. If placed on a 48-column grid with fixed 8 px rows, a long breadcrumb will wrap and overlap elements below it, or truncate into an unclickable mess. Standard `-webkit-line-clamp` applied to inline HTML breadcrumb trees behaves inconsistently across browsers and often cuts off halfway through a link.
* **In which case:** Any board view with long forum or topic titles when `<% NAVIGATION %>` is placed inside the userbar canvas grid.
* **What to do instead:** Keep `<% NAVIGATION %>` outside the free-form 48-column userbar grid (as Foundation already does with `<div id="navi">` below the bar), OR define it explicitly as a `live` piece with strict single-line horizontal truncation (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`) and forbid it from sharing vertical columns with other pieces.

---

### 4. Dropdown menus cannot use "slots" inside a canvas
* **What goes wrong:** You state that inside menus, *"links inside what opens stay a slot inside that piece."* Retiring slots on canvases while reintroducing slots inside canvas pieces creates an architectural contradiction in the spec, parser, and UI panels.
* **In which case:** Serializing piece edits, undo/redo stacks, and rendering dropdown contents.
* **What to do instead:** Do not call them or treat them as slots. They are structured piece properties: `piece.props.items = [{ label, url }]`. The piece card edits this array directly, serialized in the piece's spec entry without touching the retired slot engine.

---

VERDICT: CHANGES
1. Fix the mobile menu data source: mobile navigation markup must be generated from the canvas link pieces, not dead slots.
2. Isolate `m-<!-- |g_id| -->` and `g-<!-- |g_id| -->` display toggles so `.g-2 { display: block !important; }` cannot override piece flex layouts, and make canvas height calculation viewer-aware so guests do not get empty vertical space.
3. Explicitly handle `<% NAVIGATION %>` truncation (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`) or position it outside the 48-column grid.
4. Replace all references to "slots inside dropdowns" with structured piece properties (`piece.props.items`).
