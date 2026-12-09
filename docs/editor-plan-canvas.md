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
