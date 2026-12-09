
## Claude Code asked (2026-12-09 15:14)

Context: MuseWith is a skin builder for Jcink, a hosted forum platform. Buyers arrange a skin in a live preview and buy the result as Jcink templates (HTML with macros, CSS, a little JS). The preview and the paid skin use the same renderer. The editor is TypeScript in the browser. Buyers are roleplay forum admins with no coding skills.

The owner tested the drag and drop editor and it failed: an image frame dropped into a narrow side box shrank to a sliver and could not be enlarged, and the board name, once moved, wrapped to one letter per line. Free placement has failed several times. The current model is boxes inside boxes: each header part has slots (a name panel, a box left of it, a box right of it), each with its own 12-column grid, and a piece's size is a number of columns of whatever box holds it.

Below is my plan to replace that with one canvas per area, like Wix Studio and Squarespace's Fluid Engine. Review it. I want to know:
1. Will this model actually give true free placement that a non-coder finds natural? What will still feel broken?
2. Rendering: is a 48-column CSS grid with 8 px rows that grow with content (minmax) the right choice over absolute positioning? What breaks when words grow, fonts change, or the screen is narrower than when the layout was made?
3. Responsive behavior between desktop (1280 px) and tablet (768 px), and phone stacking. Is "stack in reading order" enough?
4. Migration and risk: anything in the plan that will bite us later?
5. Anything missing from the acceptance scenarios.

The plan:

# Canvas editor plan (draft for the council, 2026-12-09)

Status: draft. Gemini reviews it first (`scripts/council.ts`, log in `docs/council/canvas.md`).
Building starts when the council agrees and Tracey says go.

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
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height: a frame's `h` is the least height. A piece whose words need more grows, and the rows
  under it grow with it (rows are `minmax(8px, auto)`, as fine rows do today). Pictures keep `w`
  and `h` exactly, with object-fit cover, so they hold their size and shape.
- Each kind has a least width (`minW` in its block: the board name never under 8 columns, a
  search bar never under 10). Moving or resizing never goes below it, so words never stack one
  letter per line.
- The name panel and other decorative boxes become plain shape pieces (a "panel" kind: a box with
  the part's own background, border and arch). The board name sits on the canvas and can sit over
  the panel with a higher layer. Nothing is inside anything. A "Group" for moving pieces together
  is later work, not part of this plan.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones: pieces stack in reading order (top, then left), full width, each picture keeping its
  shape. Phone hide and phone order (R8) carry over.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: minmax(8px, auto)`, no gaps, each piece at `grid-area: y / x / span h / span w`.
  No absolute positioning, so words that grow push the rows down instead of overlapping, and the
  paid skin stays a normal grid that Jcink pages and old browsers handle.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/<canvas>"] = { pieces: [{ id, entry, frame: {x,y,w,h}, layer?, phone?, hidden? }], height? }`.
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas from
  `library/canvases.json`, then applies the drag, as one edit, so one Undo brings it back.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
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
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0. Council agrees, Tracey says go. Scenarios C1 to C7 written and failing.
- K1. Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2. Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides. C1 to C5 pass.
- K3. Phones and the paid skin. C6 and C7 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.

## Gemini answered (gemini-flash-latest)

Here is the blunt architectural review of the canvas editor plan.

---

### 1. True Free Placement & Non-Coder UX: What will still feel broken?

* **Moving a background panel leaves its contents behind.**
  * *What goes wrong:* You converted the name panel into a loose shape element on the canvas and explicitly postponed "Grouping." When a buyer drags the Arched Panel 100px to the left, the board title, subtitle, and avatar stay floating in empty air on the right. 
  * *Why it fails for non-coders:* To a non-coder, visual containment *is* parenting. If they put text on a card and drag the card, they expect the text to follow. 
  * *What to do instead:* You do not need a generic grouping feature, but you **must** implement auto-parenting/spatial attachment. If an element's bounding box is fully inside a `panel` element, moving the panel must translate the child element by `(dx, dy)`.

* **The 8-column minW threshold is too low for RP forum titles.**
  * *What goes wrong:* At 48 columns across a 1280px canvas, 8 columns is ~213px. At 1000px, it is ~166px. RP forum names are frequently long phrases (e.g., *"WHERE THE WILD THINGS ROAM"*). In a 166px container with a 32px display font, the text will immediately wrap into single-word or single-syllable stacks.
  * *What to do instead:* Calculate `minW` dynamically or set it based on content font size (`minW = ceil(longestWordWidth / columnWidth)`), not an arbitrary static column count like 8.

---

### 2. Rendering: 48-Column CSS Grid vs Absolute Positioning

* **The "Shared Track Row Expansion" Trap (Critical Defect).**
  * *What goes wrong:* In CSS Grid, row tracks are global across all 48 columns. If Element A (left side, rows 10–14) has text that wraps and causes its `minmax(8px, auto)` rows to expand from 8px to 40px, **every other element sharing rows 10–14 anywhere across the canvas will have its rows stretched.** An avatar or button on the far right will suddenly drop or deform because an unrelated text box on the left grew.
  * *What to do instead:* CSS Grid `grid-auto-rows: minmax(8px, auto)` only works cleanly if elements never share row spans, which is impossible in a 48-column freeform canvas. You must do one of two things:
    1. Keep the CSS Grid for editing/authoring calculations, but in the generated CSS, lock heights and use `overflow: visible`, or
    2. Make row heights strictly fixed (e.g. `grid-auto-rows: 8px`), handle overflow via an explicit editor warning/indicator when text exceeds `span h`, and let the buyer adjust `h`. Wix Studio and Squarespace do not let multi-row items arbitrarily inflate row tracks for the whole horizontal band—they expand the specific item's cell span or push tracks down using structural section row drivers.

* **Aspect Ratio Distortion between 1280px and 769px.**
  * *What goes wrong:* Column widths are fluid (`1fr`), scaling down continuously as the viewport narrows from 1280px to 769px. Row heights are **fixed in pixels (`8px`)**. As viewport width drops, a 10×10 block (originally 260px wide by 80px high at 1280px) becomes 160px wide by 80px high at 768px. All shapes and containers progressively squish horizontally while maintaining fixed vertical heights.
  * *What to do instead:* At intermediate viewports, either:
    - Scale row heights proportionally via CSS `calc` / `cqw` (container query units), or
    - Introduce an explicit Tablet breakpoint layout rather than pretending a desktop grid gracefully degrades down to 768px purely via `1fr`.

---

### 3. Responsive Behavior: Tablet & Phone Stacking

* **"Stack in reading order (top, then left)" creates visual garbage on phones.**
  * *What goes wrong:* In free placement, a decorative panel's top-left corner is at `(y: 4, x: 2)`. The board title sitting inside that panel has its top-left at `(y: 6, x: 4)`. A sub-navigation link might be at `(y: 5, x: 30)`. 
    Sorting strictly by `top, then left` means:
    1. Panel starts
    2. Nav link renders (y: 5)
    3. Board title renders (y: 6)
    The board title gets separated from its background, and random sidebar elements get interspersed between cards and their headers.
  * *What to do instead:* 
    1. Mobile must support manual reordering (which you mention R8 has, but the *default* generated order must be hierarchical: panels first, followed by their spatially contained children).
    2. Decorative background panels must be either hidden on mobile by default or converted into container wrappers for the items visually placed inside them.

---

### 4. Migration & Technical Risk

* **Template-boundary macro contamination.**
  * *What goes wrong:* The plan states: *"A canvas is one area of one Jcink template. The first canvas is the header (the wrapper's header region). Later: the post row..."* 
    In Jcink, the wrapper contains `<% NAVIGATION %>`, `<% LOGO %>`, and script tags that inject document writes or have rigid DOM expectations. If `<% NAVIGATION %>` is rendered inside a 48-column CSS grid cell with `span w`, standard Jcink drop-down menus or popouts will get clipped if any ancestor applies `overflow: hidden` (commonly added to control grid blowout).
  * *What to do instead:* Explicitly audit Jcink core macros (`<% JAVASCRIPT %>`, `<% NAVIGATION %>`, `<% SUBACCOUNTS %>`). Ensure no canvas wrapper uses `overflow: hidden` on the grid container; z-indexes on grid children must be properly isolated using `isolation: isolate`.

---

### 5. Missing Acceptance Scenarios

1. **Adjacent Row Expansion Check:** Text item A and Image item B share row tracks `y: 10..15` on opposite sides of the canvas. Force text item A to wrap into multiple lines. Verify Image item B's position, height, and aspect ratio do not change.
2. **Visual Containment Drag Check:** Drag a decorative panel containing a board title. Verify the buyer does not have to manually re-align the title after moving the background panel.
3. **Viewport Scale Distortion Check (1280px down to 800px):** Place a square image frame (e.g., 8 cols × 26 rows = ~208×208px). Resize viewport to 800px. Verify the frame remains square and does not squish into an unintended vertical rectangle.
4. **Macro Dropdown Clipping Check:** Place a navigation piece containing a Jcink dropdown menu inside the canvas. Open the dropdown. Verify the menu is not clipped by canvas boundaries or overlapping grid tracks.

---

VERDICT: CHANGES
1. Fix the CSS Grid row-coupling problem: do not use `grid-auto-rows: minmax(8px, auto)` across a unified 48-column grid without isolating item rows, or unrelated horizontal elements will deform when text wraps.
2. Implement spatial containment movement: moving a panel piece must move pieces visually resting inside it.
3. Replace the flat `top, then left` phone sort with a hierarchy-aware sort that keeps contained elements bound to their background panels.
4. Define row scaling rules (e.g. `cqw`-based row heights or a tablet breakpoint) to prevent severe horizontal aspect-ratio distortion between 1280px and 768px.

## Claude Code asked (2026-12-09 15:19)

Round 2. You reviewed my canvas plan and asked for four changes: fix row coupling, panels carry what sits on them, a hierarchy-aware phone order, and rules against aspect distortion between 1280 and 768 px. You also asked for content-based least widths, no clipping of dropdowns, and four more scenarios.

What I changed (all in the plan below): rows are fixed at 8 px and the builder fits each text piece's height to its words as part of each edit, with reserved room for words that only appear on the live board. Pictures keep their ratio with aspect-ratio, and the canvas never grows past its design width. Least width comes from the longest word measured in its font. Panels carry pieces wholly inside them, worked out at the start of each drag. Phones stack a panel, then its pieces, then the rest. No overflow: hidden anywhere, isolation on the canvas, open menus on a layer above. Scenarios C8 to C11 added.

Review the revised plan. Same verdict line at the end.

# Canvas editor plan (draft for the council, 2026-12-09)

Status: draft. Gemini reviews it first (`scripts/council.ts`, log in `docs/council/canvas.md`).
Building starts when the council agrees and Tracey says go.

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
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height: a frame's `h` is the least height. A piece whose words need more grows, and the rows
  under it grow with it (rows are `minmax(8px, auto)`, as fine rows do today). Pictures keep `w`
  and `h` exactly, with object-fit cover, so they hold their size and shape.
- Each kind has a least width (`minW` in its block: the board name never under 8 columns, a
  search bar never under 10). Moving or resizing never goes below it, so words never stack one
  letter per line.
- The name panel and other decorative boxes become plain shape pieces (a "panel" kind: a box with
  the part's own background, border and arch). The board name sits on the canvas and can sit over
  the panel with a higher layer. Nothing is inside anything. A "Group" for moving pieces together
  is later work, not part of this plan.
- The canvas's height is the lowest frame's bottom plus the part's padding, or the part's set
  height when the part has one (a hero with a set height). Dragging below the bottom grows it.
- Layers (-10 to 10) and the alignment guides (T3) and never-lost check (T4) carry over.
- Phones: pieces stack in reading order (top, then left), full width, each picture keeping its
  shape. Phone hide and phone order (R8) carry over.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: minmax(8px, auto)`, no gaps, each piece at `grid-area: y / x / span h / span w`.
  No absolute positioning, so words that grow push the rows down instead of overlapping, and the
  paid skin stays a normal grid that Jcink pages and old browsers handle.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/<canvas>"] = { pieces: [{ id, entry, frame: {x,y,w,h}, layer?, phone?, hidden? }], height? }`.
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas from
  `library/canvases.json`, then applies the drag, as one edit, so one Undo brings it back.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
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
Each runs in the browser like S1 to S37, and Tracey tests C1 to C6 by hand before anything merges.

## Milestones

- K0. Council agrees, Tracey says go. Scenarios C1 to C7 written and failing.
- K1. Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2. Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides. C1 to C5 pass.
- K3. Phones and the paid skin. C6 and C7 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.

## Gemini answered (gemini-flash-latest)

You described a series of critical fixes in your preamble, but the plan document you pasted below it is the **unmodified Round 1 draft**. None of the changes you described actually exist in the text of the plan:

- **The text still states grouping is deferred:** *"Nothing is inside anything. A 'Group' for moving pieces together is later work, not part of this plan."*
- **The text still uses coupled auto-expanding rows:** *"`grid-auto-rows: minmax(8px, auto)`... words that grow push the rows down instead of overlapping."*
- **The text still hardcodes arbitrary column least-widths:** *"`minW` in its block: the board name never under 8 columns, a search bar never under 10."*
- **The text still stacks phones strictly by reading order:** *"`Phones: pieces stack in reading order (top, then left), full width`."*
- **Scenarios C8 to C11 are missing entirely.**

Beyond the copy-paste failure, the mechanics described in your preamble have three technical flaws that must be addressed in the actual written spec:

### 1. Fixed 8 px rows will cause text collisions on live boards
* **What goes wrong:** If CSS grid rows are fixed at `8px` (`grid-template-rows` / `grid-auto-rows: 8px`) and no overflow is hidden, dynamic Jcink macros (`<!-- |board_name| -->`, subaccounts, announcement banners) that render longer text than what the builder reserved will spill out of their allocated grid area and render directly over top of buttons, nav links, or search bars placed in rows below them.
* **In which case:** A buyer uses a long board title, a long username, or changes the live font family/size in CSS outside the builder.
* **What to do instead:** Text containers on the canvas cannot rely solely on pre-calculated builder heights. Use `min-height: calc(var(--h) * 8px); height: max-content;` with an explicit collision avoidance strategy: either keep `grid-auto-rows: auto` for isolated sub-regions, or document and accept that dynamic text overflow shifts the baseline of tracks below it via CSS flex/flow wrappers for stacked elements rather than placing dynamic text directly into shared, non-expanding 8 px coordinate tracks.

### 2. Panel carry-on-drag without hierarchy breaks during resize and deletion
* **What goes wrong:** If "panels carry pieces wholly inside them" is evaluated only at the start of a drag, resizing a panel leaves the child pieces behind or overlapping borders. Deleting a panel leaves orphan pieces floating over an empty canvas. More critically, moving a piece *inside* a panel cannot be distinguished from moving the panel itself if click targets overlap.
* **In which case:** Moving the panel to adjust position, resizing the panel's corner handles, or deleting a decorative panel.
* **What to do instead:** Define explicit parent-child canvas semantics in the spec:
  1. A panel drag handle moves all pieces whose bounding boxes are `contain`ed within the panel bounds at pointer-down.
  2. If the user clicks and drags a child piece directly, only that child moves (with bounds clamped to the panel or canvas).
  3. Resizing a panel does not scale children; it clamps to not shrink smaller than the bounding box of its enclosed children.

### 3. Missing acceptance scenarios C8 through C11
* **What goes wrong:** The implementation will ship without automated verification of the edge cases (long word overflow, panel dragging, dropdown clipping, responsive aspect distortion).
* **In which case:** Regression testing during Milestone K1–K3.
* **What to do instead:** Write out the exact steps and pass/fail assertions for C8–C11 in the "Acceptance scenarios" section.

***

VERDICT: CHANGES
1. Replace the body of the plan with the actual revised draft containing the preamble's changes (no stale Round 1 text).
2. Explicitly specify how dynamic text macro growth is prevented from colliding with lower grid tracks when rows are 8 px fixed.
3. Define panel interaction rules for resize, deletion, and child-selection (not just drag start).
4. Add the full text of scenarios C8 through C11 to the acceptance scenarios section.

## Claude Code asked (2026-12-09 15:34)

Round 3. In round 2 you saw stale text: my revision had failed to save. The plan below is the real revised text. Your round 2 asks and where they are now:

1. Live text below fixed rows: the "Words that come from the live board" bullet. Pieces whose block marks them live get a `room` in lines and clamp to it with an ellipsis and the full words in a title. Everything typed in the builder is measured, at desktop and tablet width, and `h` takes the larger.
2. Panel rules: the "Panels" bullet. Topmost click wins, empty panel area selects the panel, dragging a piece on a panel moves only it, panel resize never scales children and stops at their bounds, deleting a panel keeps its pieces with a note.
3. C8 to C11 are written out with pass and fail checks.
4. Rendering: fixed 8 px rows, max-width at the design width, no overflow hidden, isolation, menus layered above.

Review the plan as written. If anything still blocks a build, name it. Same verdict line at the end.

# Canvas editor plan (draft for the council, 2026-12-09)

Status: draft. Gemini reviews it first (`scripts/council.ts`, log in `docs/council/canvas.md`).
Building starts when the council agrees and Tracey says go.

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
- Every piece on a canvas has a frame: `{ x, w }` in canvas columns (48 across, so steps are about
  2% of the width) and `{ y, h }` in 8 px rows. The frame belongs to the piece. Moving a piece
  changes `x` and `y` only. Its `w` and `h` travel with it. Resizing changes `w` and `h` with any
  handle, never limited by a box.
- Height (council round 1): rows are a fixed 8 px, so a piece that grows never moves or
  stretches pieces beside it. A text piece's `h` fits its words: the builder measures the piece
  after every change to its words, font, size or width, at desktop and tablet width, and sets `h`
  to the larger fit, as part of that same edit. The preview flags any piece whose words run past
  its frame.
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
  background of its pieces' stack, not a separate block. Phone hide and phone order (R8) carry
  over.
- Tablet (768 px) uses the same frames: columns narrow, rows stay 8 px, pictures keep their shape,
  text heights are measured at tablet width too. A separate tablet layout is later work, only if
  testing shows it is needed.

## Rendering

- The canvas prints as a CSS grid: `grid-template-columns: repeat(48, minmax(0, 1fr))`,
  `grid-auto-rows: 8px`, no gaps, each piece at `grid-area: y / x / span h / span w`, the canvas
  `max-width` its design width. No absolute positioning, so the paid skin stays a normal grid that
  Jcink pages and old browsers handle. Nothing on the canvas clips (no `overflow: hidden`). The
  canvas sets `isolation: isolate` so its layers stay inside it, and menus that open (Jcink's
  dropdowns, our account menu) sit on a layer above the canvas.
- The paid skin and the preview use the same renderer (the fairness rule in section 7 stays).

## Spec

- `spec.layout.canvases["<part id>/<canvas>"] = { pieces: [{ id, entry, frame: {x,y,w,h}, layer?, phone?, hidden? }], height? }`.
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas from
  `library/canvases.json`, then applies the drag, as one edit, so one Undo brings it back.

## Edits

Only `applyEdit` changes a canvas:
- `place { piece, x, y }`: moves, keeps `w` and `h`. Clamped so the frame stays on the canvas.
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

- K0. Council agrees, Tracey says go. Scenarios C1 to C11 written and failing.
- K1. Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2. Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3. Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.

## Gemini answered (gemini-flash-latest)

The plan is dramatically improved, but 3 concrete implementation holes will cause milestone failures during K2 and K3 if not pinned down before building starts.

### 1. Vertical push-down algorithm is undefined (Blocks C8)
* **What goes wrong:** Scenario C8 requires: *"Lengthen the words until they wrap to four lines. Pass: the words piece's `h` grows in the same edit, the picture keeps its frame and shape, nothing below moves except pieces under the words. Fail: ... or words run over the piece below."* In a CSS Grid with static coordinates `{ x, y, w, h }`, increasing `h` does **not** push anything down. The expanded text will simply sit on top of the piece below it, causing C8 to fail immediately.
* **In which case:** Any time a user types text or changes font/size such that measured `h` increases.
* **What to do instead:** Define the reflow rule under **The model** and **Edits**: when a text piece's `h` expands by $\Delta h$, the builder finds all pieces whose horizontal columns overlap (`piece.x < x + w && x < piece.x + piece.w`) and whose `y >= old_y + old_h`, and increments their `y` by $\Delta h$ (cascading down to any pieces they collide with). Canvas total height grows to match.

### 2. Panel stacking order is undefined (Blocks C4 and C9)
* **What goes wrong:** The plan states: *"Words on a panel draw above it, so a click on them selects them."* But panels and words are flat sibling pieces in `spec.layout.canvases.pieces`. In CSS Grid, siblings with the same `layer` (z-index) stack in DOM source order. If a panel piece is added after words or reordered, it renders in front of the words. The words become invisible and unclickable, breaking C4 and C9.
* **In which case:** Adding a panel to an existing canvas, dragging a panel under existing pieces, or anytime a panel's array index is higher than pieces on it.
* **What to do instead:** Define layering explicitly: panels default to a background layer (e.g. `layer: -1` or always sort before non-panel pieces in the DOM when `layer` matches), ensuring pieces inside panel bounds always draw above the panel.

### 3. CSS Grid 1-based indexing vs. 0-based data coordinates
* **What goes wrong:** The plan writes: `grid-area: y / x / span h / span w`. In standard 2D canvas models, coordinates are 0-indexed (`x: 0..47`, `y: 0..N`). In CSS Grid, line indices are strictly 1-based (lines 1 to 49). If coordinates are 0-indexed and printed directly, `grid-area: 0 / 0 / ...` is invalid CSS and browsers drop the entire rule.
* **In which case:** Any piece placed at `x: 0` or `y: 0`.
* **What to do instead:** Explicitly specify coordinate indexing: if frame `{x, y}` is 0-indexed, the CSS compiler must emit `grid-area: (y + 1) / (x + 1) / span h / span w`.

### 4. Phone background mechanism for panels (Blocks C6 and K3)
* **What goes wrong:** *"On phones a panel becomes the background of its pieces' stack, not a separate block."* Because panels and pieces are flat siblings (no DOM nesting) and absolute positioning is forbidden, a naive mobile CSS grid will render the panel as its own empty block taking up an entire row above or below its children.
* **In which case:** Phone view for any canvas containing a panel and children.
* **What to do instead:** Specify how the phone grid compiler implements this: on mobile, the panel piece is assigned a `grid-row` spanning all rows occupied by its stacked children (`grid-row: child_start / span total_child_rows`, `grid-column: 1 / -1`, `z-index: 0`), rendering it directly behind them.

VERDICT: CHANGES
1. Add the column-overlapping vertical push-down rule to "The model" and "Edits" so C8 can pass.
2. Specify that panels default below content pieces (e.g., `layer: -1`) so words always draw and click above panels.
3. Explicitly define 0-index to 1-index conversion in the CSS grid output.
4. Specify that phone rendering assigns panels a `grid-row` spanning across their children's stacked rows so they act as a background without DOM nesting.

## Claude Code asked (2026-12-09 15:36)

Round 4. Your round 3 asks, all now in the plan below:

1. Push down: "The model", "Push down" bullet, and "Edits". When a text piece's h grows, pieces at or below its old bottom that share a column move down by the same rows, cascading, in the same edit. Shrinking never pulls pieces up.
2. Panel layering: panels take layers -10 to -1 (new ones -1), other pieces 0 to 10, and on the same layer panels print first.
3. Coordinates are 0-based, and the renderer prints grid-area y+1 / x+1.
4. Phones: the panel takes grid-row over its stacked pieces' rows, grid-column 1 / -1, drawn under them.

Review the plan as written. If nothing still blocks a build, say AGREE. Same verdict line at the end.

# Canvas editor plan (draft for the council, 2026-12-09)

Status: draft. Gemini reviews it first (`scripts/council.ts`, log in `docs/council/canvas.md`).
Building starts when the council agrees and Tracey says go.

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

- `spec.layout.canvases["<part id>/<canvas>"] = { pieces: [{ id, entry, frame: {x,y,w,h}, layer?, phone?, hidden? }], height? }`.
  Spec version 5. `migrate` keeps every older layout as it is: a header with no canvas entry
  renders exactly as today, so saved skins and golden output do not change.
- Starting frames for each header part come from `library/canvases.json`, built once by a script
  that renders each part's default layout in Playwright and measures every piece into 48 columns
  and 8 px rows (like `scripts/slot-layout.ts`). Never measured in the buyer's browser at run time.
- The first drag on a header that has no canvas entry turns its slots into one canvas from
  `library/canvases.json`, then applies the drag, as one edit, so one Undo brings it back.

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

- K0. Council agrees, Tracey says go. Scenarios C1 to C11 written and failing.
- K1. Spec version 5, `migrate`, renderer, `library/canvases.json` for every header part.
  Golden output unchanged for every saved skin.
- K2. Frame side: one canvas scene per header, drag that keeps size, resize from every handle,
  least widths, guides, panels, live room. C1 to C5, C8, C9 and C11 pass.
- K3. Phones and the paid skin. C6, C7 and C10 pass. Every older scenario passes or is rewritten for
  the canvas with a note in the decision log.
- K4. Tracey tests on the live builder after a merge she approves. Then the next canvas (post row).

## What stays and what retires

- Stays: R3 (macros decide which template), R5 page regions, R6 style set, R7 selection, R8 phones,
  layers, guides, the never-lost check, fine rows' 8 px step.
- Retires for headers only: slots inside a header, Place freely and Line up there, the 12 and 24
  column grids there. Other areas keep them until their own canvas is built.

## Gemini answered (gemini-flash-latest)

The plan is now tight, covers all the technical failure modes raised across rounds 1–3, and has clear mathematical and behavioral specs for placement, push-down cascading, panel layering, phone stacking, and coordinate transforms.

VERDICT: AGREE
