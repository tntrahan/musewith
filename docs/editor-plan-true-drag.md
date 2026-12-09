# True drag and drop (Tracey, 2026-12-09)

Tracey, after testing free placement: "Still no true drag and drop... TRUE DRAG AND DROP FREE
PLACEMENT. Look up whatever Wix and other similar web creators use and apply it here." A drop
one row down had made a box vanish.

## What the big builders do

- Squarespace Fluid Engine: a fixed grid (24 columns on desktop, 8 on phones). Dragging shows
  the grid. A block lands on any cells, may overlap others, and dragging below the last row adds
  rows. Phones have their own layout.
  ([Squarespace engineering](https://engineering.squarespace.com/blog/2022/developing-fluid-engine),
  [Fluid Engine help](https://support.squarespace.com/hc/articles/6421525446541))
- Wix Studio: CSS grids and flexboxes. A dropped element docks to the nearest corner of its cell,
  with margins, so it keeps its place at every screen width. Free placement uses x and y inside a
  section. ([Wix: advanced CSS grid](https://support.wix.com/en/article/studio-editor-working-with-an-advanced-css-grid),
  [Wix: positioning](https://support.wix.com/en/article/studio-editor-positioning-elements),
  [Wix: docking](https://support.wix.com/en/article/studio-editor-working-with-docking-margins-and-padding))
- Both move the real element with the pointer, and it lands where it shows.

Plain pixel positions (the old Wix editor) break on other screen widths and on phones, and Jcink
boards are read at every width. So MuseWith follows Fluid Engine and Wix Studio: a fine grid that
feels free.

## What was wrong

1. Only an outline moved. The piece stayed put until the drop.
2. The outline snapped to the pointer, and the pointer sits on the grip at the piece's top left
   corner, so the landing spot and the piece disagreed.
3. Rows were as tall as their content, so "one step down" jumped a whole row, onto another piece
   or into a 40 px empty row. Overlapping a piece with a solid background hides whatever sits
   behind it.

## Steps

- T1 (done 2026-12-09). The piece follows the pointer as it looks on the page
  (`src/editor/frame/lift.ts`). Boxes that clip let it out while it drags. Its middle picks the
  box it goes into. Its top left corner snaps to the nearest column and row start. The grid's
  columns show faintly behind every grid while dragging.
- T2 (done 2026-12-09). Fine rows. A grid box gets `unit` (8 px rows, no row gap). The first drag in a box measures
  where every piece sits now and turns that into fine cells, so nothing jumps. Vertical moves then
  go 8 px at a time. Spare rows below the last piece let a piece go lower. Resizing snaps to the
  same rows.
- T3 (done 2026-12-09). Alignment guides, as Wix shows them: lines at the edges and middles of the box and its
  other pieces, and the piece snaps to them when close.
- T4 (done 2026-12-09). Never lost. A drop that covers another piece goes in front. After every drop the frame
  checks the piece shows. If not, Undo runs and a note says why.

Scenarios for each step go in `scripts/e2e/scenarios-true.ts` before the step ships.
