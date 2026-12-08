# The drag and drop editor

Being replaced by `docs/editor-plan-free-placement.md`. Section 'The model' changes milestone by milestone.

How the Skin Builder's editor works today. The history of how it got here, and every reversal, is in `docs/decisions-log.md`. The rebuild plan that produced it is `docs/editor-rebuild-plan.md`.

## The model

- A **part** is a layout starting point (the Hero header, Foundation's forum row). Its templates mark **slots** with `{{slot:name}}`. `part.json` `slots` names each slot's label, template, the block for each kind of piece it takes (`blocks`), its default pieces and, for a slot laid out in a row, `axis: "row"`.
- A **piece** is a block from `library/blocks/<id>/` (`block.html`, `block.json`, optional `style.css`). One kind of piece can look different per part.
- A **component** is one Jcink template of one part. Header and navigation share the wrapper, so they count as one component.
- **Scope (F4, R3).** Macros decide where a piece may go. `library/scope.json` (built by `scripts/build-scope.ts` from the macro catalog and `library/jcink/meanings.json`) lists each block's kind, the templates it fits, its macros and fields, and whether it may be copied. A piece fits a box when the box's part has a block for its kind, or the piece's own block (`Piece.block`) fits the box's template. A piece moved into a part with its own block for the kind takes that block (its settings reset, with a note). Otherwise it keeps its block. The refusal reason comes from `src/editor/scope-words.ts`.
- **Copies (F4).** Copy (⧉, Ctrl+D) or Add pieces' "(another)" makes `kind~2` up to `kind~19`. A copy's elements are addressed `<block>~n@k`, and its `id`, `for`, `aria-*` references and `#` links get `-n` (`copyHtml` in `src/render/blocks.ts`), so ids stay unique. Kinds that are not copyable (Jcink pieces that must print once) refuse it.
- The spec stores each changed slot as a box, `spec.layout.boxes["slot:<part id>/<slot>"] = { pieces, grid? }` (spec version 3, `src/spec/arrangement.ts`). `spec.parts[section]` holds only `{ part, modifiers }`. A slot left out uses the part's default, so library updates still reach it. Boxes of a part that is no longer picked go on the part switch and on load (`dropUnpicked`). The renderer reads `renderPick(spec, section)`, which leaves hidden pieces out.
- **Moved elements (F5).** A library element the buyer moved is an `el:<address>` piece (entry `"el"`) in a slot or in an element box (`layout.boxes["el:<address>"]`, any element `canHold` allows in `src/render/boxes.ts`). `applyBoxes` runs after the slots expand and before `fillTemplate`, on the header and navigation wrappers together and on every other template alone. A moved element prints with the `{{#if}}` blocks that held it at home, inside `display: contents` carry boxes holding the classes of each home ancestor its target lacks, so its CSS keeps matching. Hidden ones leave home and print nowhere. With no `el:` entries, output is unchanged. The tree it works on is `src/render/tree.ts` (`docs/editor-tree.md`). Scripts find elements by `library/hooks.json`, and `library/css-audit.json` says why each sibling or position rule stays safe.
- **Ids.** A piece of the layout's own has its kind as its id (`search`), a copy `search~2`. A buyer-made piece (link, fact, words) gets `c1`, `c2` and so on. Ids never depend on position.
- **Flow or grid.** A slot is a flow (the part's own CSS, pieces in list order along its axis) or a grid (`grid` set: each piece fills a rectangle of cells, `cell: {c, w, r, h, x?, y?}`). A slot with `grid` in `part.json` starts as a grid with the library's cells. Any other slot becomes a grid on its first drop (R1, F3), or when the buyer turns on **Place freely**. Its starting cells come from `library/layouts.json`, measured once at library build time by `scripts/slot-layout.ts` (never at run time). A slot whose pieces are not in the default order starts along its axis instead (`startGrid` in `src/spec/arrangement.ts`). **Line up** makes a grid a flow again and marks it `lined: true`: a lined flow keeps list order and inserts. Grids have 12 columns, and **Finer grid** doubles them, up to 24.
- **Layers.** Pieces in a grid may overlap. `layer` (-10 to 10, default 0) decides which draws on top (`z-index`). Every grid box is its own stacking layer (`isolation: isolate`), so a piece never draws over the page around its box. A piece dropped over others gets one layer above the highest it covers.
- **Hidden.** Pieces with `hidden: true` stay in their box and never print. In a grid they keep their cell and come last. Hide and Show switch it. Version 2's Waiting (`held`) pieces became hidden pieces (F2). Waiting is retired (R2).
- **Reading order.** `pieces` is in reading order (row, then column). Phones stack pieces in that order.
- `checkArrangement` holds the rules every arrangement keeps: every piece fits by scope, unique ids per component (or as often as the library's defaults show them), grid cells inside the columns (overlap allowed), layers in range, a grid never also lined, at most `SLOT_MAX` pieces per slot.

## Changing a layout

- `applyEdit(spec, edit, lib)` in `src/editor/edits.ts` is the only function that changes a layout. It is pure: it copies the spec, applies the edit, checks every rule on each component it touched, and refuses the whole edit on any break. Edits: `drop`, `add`, `resize`, `align`, `remove`, `hide`, `show`, `layer`, `freeUp`, `lineUp`, `finer`, `split`, `settings`, `box`, `reset`. A `drop`, `resize` or `align` on a flow that is not lined turns it into its starting grid first, as part of the same edit.
- `migrate` in `src/spec/migrate.ts` upgrades a saved spec once, when it loads (saved skins, drafts, the Worker). It applies `library/migrations.json` (slot renames, retired options, address renames) in version order. Nothing else changes a spec.
- `EditorSession` (`src/editor/session.ts`) is the builder page's one way in. `dispatch(edit)` runs `applyEdit` and adds one Undo step. Look controls go through `look()`, where quick changes from one control merge into one step. `src/editor/history.ts` keeps at most 60 steps.
- Rendering never changes the spec it reads. The paid skin expands slots before filling placeholders (`expandSlots` in `src/render/blocks.ts`). Grids print with `arrangeGrid` and `src/render/grid.ts`. The preview uses the same code in the browser.

## The preview frame

- The builder page (`src/preview/client.ts`) renders each change into a hidden frame. The **stage** (`src/preview/stage.ts`) swaps the two frames once the new one says `ready` (after load, fonts and putting the scroll place back, 1.5 s at most). The old page stays usable until then.
- Each render gets a new `gen`. The page bakes `window.__MW` (`FrameBoot` in `src/editor/protocol.ts`) into the frame: the gen, the mode (`edit` on Desktop and Tablet, `pick` on phones), every slot's data and the scroll place. Every message carries the gen, and the stage passes on only the shown frame's messages with the shown gen. A message from an old page can never move the wrong piece.
- The frame runtime lives in `src/editor/frame/` as TypeScript, bundled by `scripts/frame-bundle.ts` and baked into each preview by `src/preview/frame-script.ts`:
  - `scene.ts` builds the drop scene from the page: flows from the `<!--mw-slot section/slot-->` comment pairs, grids from `data-mw-grid`, empty spots from `<mw-drop>` markers. A spot that repeats (every post) gives one entry per copy. Measurements stay in the frame. They are never sent or saved.
  - `drag.ts` is the one drag state machine: idle, pressed, dragging. The drag starts after 4 px. Pointer cancel, lost capture, Escape and the window losing focus cancel it.
  - `select.ts` holds the selection rules (F1, R7), pure and tested in `src/test/select.test.ts`. `tree.ts` turns the page into the tree they walk: every element with an address (`data-mw-el`) and every piece root (`data-mw-piece`, selected as a piece). Hover only outlines and names. A click selects. The outline, the toolbar (move, the name with its chain menu, parent, settings, Bring forward and Send back on grid pieces, delete) and eight resize handles on every piece (a flow's handles snap to its starting grid, and the resize turns it into that grid) stay until another element is selected, Escape steps out (at the top it clears), or a click lands on empty page. Tab and Shift Tab step through siblings, Enter goes in, arrows move a piece a cell (a flow becomes its grid), Shift and arrows resize it, Delete removes. Pressing on the selection's body and moving 4 px drags it. Pressing on anything else drags the deepest piece under the pointer and selects it. Before F5, an inner element's move and delete act on its piece, and the toolbar says so. An element in a repeated template outlines every copy faintly ("Changes every one"). The page keeps the selection (`state.selectedRef`) and bakes it into `FrameBoot.selected`, so it survives every redraw. When it is gone, the frame says so and the selection clears.
  - `overlay.ts` draws the selection, its toolbar and handles, the name tag, the insertion bar, the snapped cells, empty boxes' drop areas and a flow's faint starting grid in a shadow root reset with `all: initial`, with ids and no class names, so the skin's CSS never touches them.
  - `pick.ts` handles hover and naming (every element carries its address, `data-mw-el`), and `chainOf` gives the panel the selected element and the elements around it. `find.ts` shows where a color is used. `links.ts` keeps links inside the preview. `protect.ts` blocks right-click and copy. `scroll.ts` keeps the buyer's place across redraws.

## Drops

`resolveDrop` in `src/editor/drop.ts` decides every drop. The frame calls it on each pointer move to draw the target and sends the same target on release.

1. A box is a candidate when its rect (grown by 12 px, at least 24 px each way) holds the pointer, the piece fits it by scope (any component), and it is not inside the dragged piece. A box under the pointer that refuses the piece shows a red tag with the reason (`refusalUnder`), and release cancels.
2. The deepest candidate wins. A tie goes to the smaller box.
3. A grid shows snapped cells, with the piece's size and the cell it was grabbed by. Over taken cells it keeps its size and overlaps them. A piece from elsewhere takes the part's size for its kind, or 4 by 1, and shrinks to fit free cells.
4. A flow that is not lined shows its starting grid faintly and snaps like a grid. The drop turns it into that grid.
5. A lined flow shows an insertion bar. The index counts the pieces before the pointer along the slot's axis.
6. An empty box shows a 48 px drop area at its marker while a drag is on. The page never moves.
7. No candidate: nothing shows, and release changes nothing.

Never add a drop rule without writing its scenario first (in `src/test/drop.test.ts` or `scripts/e2e/`).

## The panel

- Picking an element opens one settings card. Its Layout tab holds the **arrangement card** (`src/editor/panel/arrangement.ts`): the spot's pieces in reading order, Hide and Take out, Place freely (off sends Line up), Finer grid, and for a placed piece the column, width, row and height steppers, the two line-up picks and its layer with Bring forward and Send back. Words over a picture get the readability advice and a one-tap "Add a shade behind the words" (a panel-colored box behind them, set in the element's look). Then the hidden pieces with Show, and "Back to the layout's own pieces". Every control sends one Edit. The keyboard works: Up and Down move a piece in a flow, the arrow keys move it by a cell in a grid, Enter shows a hidden piece.
- Bundles (Last post, Started by and the rest, `SPLITS` in `src/spec/sections.ts`) show "Split into pieces".
- **Add pieces** (`src/preview/drawer.ts`) lists, per component on the page, the hidden pieces first, then the layout's own pieces it lacks, then the buyer's own link, fact and words (a short form first). Dragging a chip forwards the pointer to the frame in frame pixels.
- Undo and Redo sit in the Edit row (also Ctrl or Cmd+Z, Shift+Ctrl+Z, Ctrl+Y).

## Element addresses

Every element of every part and block has an address, `<source>@<path>` (`src/render/elements.ts`). Buyers style elements by address (`tokens.elements`). `library/addresses.lock.json` locks every address with its tag and first class. `src/test/addresses.test.ts` fails when a locked address disappears or changes, unless `library/migrations.json` renames it (`addressRenames`). New addresses only get added: `npx tsx scripts/address-lock.ts --write`. Keep element order stable inside library files.

## Tests

- Unit: `drop.test.ts`, `edits.test.ts`, `arrangement.test.ts` (the card, jsdom), `frame.test.ts` (the drag machine and the scene, jsdom), `migrate.test.ts`, `addresses.test.ts`, and `preview.test.ts` (the preview equals the paid skin).
- Acceptance: `npm run build:site`, then `npx tsx scripts/e2e-editor.ts [--only S1,S2]`. Scenarios S1 to S24 (`scripts/e2e/scenarios-*.ts`, on the harness in `scripts/e2e/harness.ts`) drag pieces in a real browser, check the saved spec, and end with Undo back to the starting spec. `E2E_SLOW=4` slows the page down 4 times to catch timing slips. CI runs it on every push to `dev`.
