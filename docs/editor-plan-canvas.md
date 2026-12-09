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
