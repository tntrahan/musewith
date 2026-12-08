# Skin Builder editor: diagnosis and rebuild plan

Written 2026-12-08 for Tracey's approval. Audited `dev` at 485810a (`main` at a76477d plus one commit).
Status: **approved by Tracey 2026-12-08, with every decision in section 7 as recommended.** Start at M0. The main building session takes this on through `reference/handoffs/editor-rebuild-session.md`.

---

## Verdict

The skin engine is sound. The editor built on top of it is not.

All 522 tests pass. None of them drives a drag. The engine turns a spec into a Jcink skin the same way every time, and a test proves the preview equals the paid skin. Keep all of that.

The editor failed for one reason with many symptoms: it has no single layout model. From 12-04 to 12-08, twelve ways to place things were stacked on top of each other. None was retired. Each test note added another rule to a 58 KB minified script that no test runs.

Another patch will not fix this. The fix is one data model, one edit function, one set of drop rules, and real browser tests written from Tracey's own notes.

---

## 1. Audit

### A. Six places store "where a piece sits"

For a single slot, position lives in:

1. `parts.<section>.slots[slot]`: list order (`src/spec/schema.ts:391`)
2. `parts.<section>.layout[slot]`: a row number per list index, an alignment per row, a nudge per list index (`schema.ts:349-357`, `404`)
3. `parts.<section>.grid[slot].cells`: one cell per list index, a second parallel array (`schema.ts:359-381`, `407`)
4. `parts.<section>.grid[slot].held`: pieces taken out of the list that the slot still owns (`schema.ts:379`)
5. `tokens.positions`: x and y for movable boxes (`schema.ts:276-278`). No part is movable since the Hero became a grid. The field, `MOVE_JS` and the Move things mode remain anyway.
6. `spec.moves`: element order and nudge, keyed by element address (`schema.ts:450-455`)

On top of that, `parts.<section>.pieces` keys piece settings by kind, not by piece (`schema.ts:394-402`). Two copies of one kind can't have different settings.

Every edit has to keep the list, the rows and the cells in step by index. `carryCells` (`src/render/grid.ts:301-321`) pairs cells back up with pieces by comparing `JSON.stringify` of each entry, then by position. Two identical custom links can't be told apart.

### B. Nothing has a stable identity

- A piece's id is `section.slot.<list index>` (`src/render/blocks.ts:262`, `284`). Any insert or removal changes the id of every piece after it.
- An element's address is its position inside the library source file (`src/render/elements.ts:4-9`). Buyer specs store these addresses (`tokens.elements`, `spec.moves`). A library edit that adds an element shifts the addresses after it, and saved skins quietly restyle the wrong element. CLAUDE.md already records one such shift (Arched window, 2026-12-07).

### C. Saved layouts come from measuring a rendered page

- `mwMakeGrid` (`src/preview/frame-script.ts:238`) runs when the pointer goes down. It measures pieces in the live page at the current width, with whatever fonts have loaded and whatever sample text the page holds. It rounds them to 12 columns, moves the real page nodes into a new grid, and sends the measured cells to the parent as `init` (`frame-script.ts:167`). The parent stores them as the buyer's layout (`src/preview/client.ts:403-410`).
- `mwMakeOthers` (`frame-script.ts:256`) turns every other spot of the same component into a grid the moment a drag starts.
- Result: the same drag saves different layouts at different widths, or before fonts finish loading. Starting a drag rearranges spots the buyer never touched. 180 of the 182 slots have no authored grid, so all of them depend on this measurement.

### D. The drag code cannot be tested the way it is built

- `frame-script.ts` is 372 lines and 58,697 bytes: old-style JavaScript inside TypeScript template strings. The longest line is 1,316 characters. Seven fragments share globals (`mwSlots`, `mwTakes`, `mwGridAt`, `KN`) after they are glued together.
- Four drag systems overlap: `MOVE_JS` (line 71), `PIECE_JS` (93), `HANDLE_JS` with `trayJs` and `gridJs` (120, 190, 222), and `PLACE_JS` (288).
- About 15 message types cross between the page and the frame with no shared type (`client.ts:89-170`).
- The only test checks that the strings parse: `new Function(code)` (`src/test/preview.test.ts:149-159`). It never runs them.
- The frame has no `pointercancel` or `lostpointercapture` handling. Switching windows or a cancelled touch mid-drag leaves the drag stuck.
- Playwright is installed and runs the gallery. It never drives the editor.

### E. Every change reloads the whole preview

- `render()` (`client.ts:1008-1080`) rebuilds the page, renames the classes and assigns a new `srcdoc` (`client.ts:1075`). It does this after every drop, every slider that settles (180 ms), every pick and every page switch. Measured: each reload is a 190 to 220 KB document. Hover, grips and focus vanish, and the page flashes.
- Scroll is restored by a path of child positions (`frame-script.ts:16-31`). After a structural change the path points at a different element.
- Messages from an old page are accepted. The check `e.source !== frame.contentWindow` (`client.ts:91`) compares a window handle that survives `srcdoc` reloads. If the buyer drops twice before the reload lands, the second message carries list indexes from before the first drop and moves the wrong piece.

### F. A drop's meaning depends on a chain of special cases

On release (`frame-script.ts:166-167`) the code tries, in order: a grid cell, a piece, the empty-spot tray, the left/center/right guide, moving the whole box, the nearest piece within 160 px (`mwNearPiece`, line 210), then a nudge. Each step came from one test note. The comments carry the dates. Hit areas overlap (`if(mwInGrid(t))t=null`), so the result depends on the order of the steps, not on what the buyer sees.

### G. State bugs in the edit code

- Rollback after side effects. `applyGridMove` copies `parts` (`client.ts:427`) and calls `applyPieceMove`, which has already called `keepDraft()` (history and draft). It may then restore `current().parts = before` (`client.ts:433`). The undo list now holds a state the buyer never saw.
- One drop can write two history entries, since both functions call `keepDraft`.
- Rendering changes the spec. `slotArrangement` calls `upgradePick` on the pick it is reading (`src/render/blocks.ts:419-420`), four times per part per render (`514`, `561`, `588`, `599`). It also throws on any stale slot name, so one bad saved value blanks the whole preview.
- `SPEC_VERSION` is still 1 (`schema.ts:9`) after many shape changes. Old shapes get patched while rendering (`upgradePick`, `SlotInfo.from`, `retired` in `part.json`) and again in the page (`tidySlots`, `client.ts:262`). The Worker checks specs on save only (`worker/index.ts:488`) and never upgrades them on read.

### H. The panel is one closure of about 2,400 lines

`src/preview/tune.ts` is 146,689 bytes. `buildTuner` (`tune.ts:417`) builds every control by hand and rebuilds them all on `redraw`. The layout editors (`slotEditor`, `gridEditor`) live inside it beside the color and font controls, so every layout change risks the whole panel.

### I. Process

- `frame-script.ts` changed in 20 commits, `tune.ts` in 39, `client.ts` in 28, nearly all between 12-05 and 12-08.
- CLAUDE.md is 128,828 bytes, and every session loads it. Its "Slots and blocks" section alone is 43,371 bytes and holds most of the file's 24 "reverses / replaces / extends" notes. A session at medium effort reads old rules as current and patches around both.
- Test notes turned into same-day patches, never into failing tests. None of Tracey's notes exists as a scenario anyone can rerun.
- Debug screenshots were committed to the repo root (`fh-search.png`, `fh-staff.png`, `sp.png`, in 7ac1646). Nothing uses them.
- `scripts/build-preview.ts` imports esbuild, but `package.json` does not list it. It arrives through another package.

---

## 2. Keep, refactor or delete

### Keep as is (tested, deterministic, not the problem)

- `src/render/jcink.ts`, `template.ts`, `tokens.ts`, `frame.ts`, `ornaments.ts`, `buttons.ts`, `fieldsheet.ts`, `element-style.ts`, `menu-icons.ts`
- `src/checks/`, `src/jcink/xml.ts`, `src/mock/`, `src/color/`, `src/uniqueness/`
- `library/` content: parts, blocks, base CSS (except the rules listed under Delete)
- `src/preview/pack.ts`, `compose.ts`, `scramble.ts`: the "preview equals the paid skin" guarantee
- `src/preview/picker.ts`, `saved.ts`, `fields.ts`, `wa.ts`
- Everything outside the builder: `worker/` (except one change in M1), `templates/`, `src/lite/`, `src/brief/`, site pages
- From `src/render/grid.ts`, the pure geometry: `cleanCell`, `overlaps`, reading order, `rescale`, the snapping math

### Refactor

- `src/render/blocks.ts`: keep `expandSlots`, `slotChoices`, `pickSlots`, `blockFor`, `customHtml`, `blockFacts`, `partCss`, `partFields`. Replace the arrangement code with one reader of the new model. Remove all spec changes from the render path.
- `src/spec/schema.ts`: one `slots` field of arrangements replaces `slots`, `layout`, `grid` and `pieces`. Version 2.
- `src/render/grid.ts`: rewrite the list functions to work on pieces with ids. Delete the parallel-array code.
- `src/preview/client.ts`: becomes a thin page controller. Edits go through one `session.dispatch`.
- `src/preview/tune.ts`: the layout and grid editors move out to `src/editor/panel/arrangement.ts`. The look controls stay where they are for now.
- `src/preview/frame-script.ts`: keep the watermark, copy block, link handling and color find, ported into the new frame module. Everything else goes.

### Delete

- In `frame-script.ts`: `MOVE_JS`, `PIECE_JS`, `HANDLE_JS`, `trayJs`, `gridJs`, `PLACE_JS`, `mwMakeGrid`, `mwMakeOthers`, `mwNearPiece`, the left/center/right guides and whole-box drops
- In `client.ts`: `applyPieceMove`, `applyGridMove`, `applyGridSize`, `applyRemove`, `applyAdd`, `applySplit`, `tidySlots`, Move things, `state.move`
- In `blocks.ts`: rows and nudges (`slotRows`, `rowsToSlot`, `movePiece`, `dropPiece`, `setSlotRows`, `moveToSlot`, `moveAcross`, `pieceAt`) and `upgradePick`
- In `grid.ts`: `carryCells`, `gridState`, `writeGrid` and the other list-index functions
- In the spec: `tokens.positions`, `spec.moves`, `parts.*.layout`, `parts.*.grid`, `parts.*.pieces`. Saved skins move over in M1.
- In `part.json`: `movable`, `from`, `retired` (they move to `library/migrations.json`)
- In `library/base/extra.css`: `.mw-row*` (lines 288-338) and `[data-mw-nudge]` (340-353)
- `fh-search.png`, `fh-staff.png`, `sp.png` at the repo root

---

## 3. Target design

### The rules

1. **One layout model.** A slot is either a flow (the part's own CSS, in list order) or a grid (cells). Nothing else stores position.
2. **Stable ids.** A piece of the layout's own has its kind as its id (`search`). A buyer-made piece gets `c1`, `c2` and so on. Ids never depend on position.
3. **One edit function.** `applyEdit(spec, edit, lib)` is pure. It never changes its input. It checks every rule after the edit and refuses the whole edit on any break. Nothing else changes a spec's layout.
4. **The frame is a view.** It measures only to draw feedback and find the drop target. It never saves a measurement and never moves real page nodes.
5. **What you see is what you get.** While dragging, the frame shows the exact target that release will send: an insertion bar or snapped cells. Release over nothing cancels with no change.
6. **Upgrade old specs once, at the door.** Specs are upgraded when they load (saved skins, drafts, the Worker), never while rendering.
7. **Browser code is real TypeScript**, bundled by esbuild, tested in jsdom and Playwright.

### Data shapes (spec version 2)

```ts
// src/spec/arrangement.ts  (runs in the browser: no zod, no Node imports)
export type PieceId = string            // ^[a-z][a-z0-9-]{0,31}$  own: the kind. Buyer-made: ^c\d+$

export interface Piece {
  id: PieceId
  entry: SlotEntry                      // the existing union: a kind, or { kind: "fact" | "link" | "text", ... }
  settings?: PieceSettings              // was parts.<section>.pieces[slot][kind]
  cell?: GridCell                       // required in grid mode, absent in flow mode
}

export interface GridBox {
  cols: number                          // 1 to GRID_COLS_MAX
  rows?: number
  gapX: number
  gapY: number
  rowMin: number
}

export interface SlotArrangement {
  pieces: Piece[]                       // reading order. Phones stack in this order.
  grid?: GridBox                        // present: grid mode. Absent: flow mode.
  held?: Piece[]                        // grid mode only. Waiting to be placed. Never printed.
}

// PartPick, version 2
export interface PartPick {
  part: string
  modifiers: Record<string, ModifierValue>
  slots?: Record<string, SlotArrangement>   // a slot left out uses the part's default, so library updates still reach it
}

// ThemeSpec, version 2: specVersion 2, a new libraryVersion number,
// no `moves`, no `tokens.positions`. Everything else as today.
```

### The rules every arrangement must keep

`checkArrangement(section, pick, lib): string[]` returns an empty list when all of these hold:

1. Every piece's kind is one the slot takes (`blocks` in `part.json`).
2. Ids are unique within each slot and its held list. Buyer-made ids (`c1`, `c2`) are unique across the whole component. A component is one Jcink template of one part. Header and navigation count as one component, since they share the wrapper.
3. A kind of the layout's own appears at most once per component, or as often as the parts' defaults already show it.

Amended in M1 (2026-12-08): the library's own defaults show some kinds twice in one component (Foundation's header and navigation both show the board name, a post row's head and mini profile both show the portrait, the sidebar menu has two headings). Rules 2 and 3 as first written would have refused the untouched library. Own ids stay equal to their kind, so they repeat across slots, and a `PieceRef` (section, slot, id) still names exactly one piece. Also added: `LibraryIndex.migrations`, `libraryVersion` on version 2 specs, and `oldDefaults` in `library/migrations.json` (the old slots' default pieces, needed to merge renamed slots as today's `from` does).
4. Grid mode: every piece has a cell. Cells sit inside `cols`. No two cells overlap. `pieces` is sorted by row, then column. Flow mode: no cells and no held list.
5. At most `SLOT_MAX` pieces per slot, held pieces included.
6. An own piece's id equals its kind. A buyer-made id matches `^c\d+$`.

### Edits

```ts
// src/editor/edits.ts  (pure)
export interface SlotRef { section: LayoutSection, slot: string }
export interface PieceRef extends SlotRef { id: PieceId }
export type DropTarget =
  | { kind: "insert", slot: SlotRef, index: number }     // flow
  | { kind: "cell", slot: SlotRef, cell: GridCell }      // grid

export type Edit =
  | { t: "drop", piece: PieceRef, target: DropTarget }   // move inside or between slots
  | { t: "add", entry: SlotEntry, target: DropTarget }   // from Add pieces
  | { t: "resize", piece: PieceRef, w: number, h: number }
  | { t: "align", piece: PieceRef, x?: CellAlign, y?: CellAlign }
  | { t: "remove", piece: PieceRef }                    // grid: to held. Flow: out (an own piece shows in Add pieces)
  | { t: "unhold", piece: PieceRef, cell: GridCell }
  | { t: "freeOn", slot: SlotRef }                      // flow to grid, from the slot's axis (M2)
  | { t: "freeOff", slot: SlotRef }                     // grid to flow, reading order
  | { t: "split", piece: PieceRef }                     // bundle to its SPLITS parts, in place
  | { t: "settings", piece: PieceRef, settings: PieceSettings | null }
  | { t: "box", slot: SlotRef, box: Partial<GridBox> }
  | { t: "reset", slot: SlotRef }                       // back to the part's default

export type EditResult =
  | { ok: true, spec: ThemeSpec, notes: string[] }      // notes: plain words for the buyer ("Search went to Waiting")
  | { ok: false, reason: string }

export function applyEdit(spec: ThemeSpec, edit: Edit, lib: LibraryIndex): EditResult
```

How `applyEdit` works: copy the spec with `structuredClone`. Fill in the slot's default pieces, with ids, the first time an edit touches it. Apply the edit. Run `checkArrangement` on every component it touched. Return `ok: false` with the original spec untouched on any break.

```ts
// src/editor/library-index.ts  (built from the preview pack, or from library/ in Node)
export interface SlotDef {
  label: string
  template: string                      // MacroScope or "wrapper"
  kinds: string[]
  blocks: Record<string, string>
  default: string[]
  axis: "row" | "column"                // new in part.json (M2): how the default pieces sit
  grid?: GridInfo                       // authored default cells, when the part has them
}
export interface LibraryIndex {
  version: number
  parts: Record<string, { section: LayoutSection, slots: Record<string, SlotDef> }>
}
```

### Messages between page and frame

```ts
// src/editor/protocol.ts  (shared by both sides)
// The page bakes { gen, mode, slots, picked, scroll } into each frame as window.__MW, never by message.
export type ToFrame =
  | { t: "armAdd", gen: number, kind: string, own: boolean }                // a chip from Add pieces was picked up
  | { t: "pointer", gen: number, phase: "move" | "up" | "cancel", x: number, y: number }  // frame pixels
  | { t: "find", gen: number, hex: string, kind: "text" | "fill" | "line" }
  | { t: "select", gen: number, address: string | null }

export type FromFrame =
  | { t: "ready", gen: number }
  | { t: "drop", gen: number, piece: PieceRef, target: DropTarget }
  | { t: "add", gen: number, target: DropTarget | null }
  | { t: "resize", gen: number, piece: PieceRef, w: number, h: number }
  | { t: "remove", gen: number, piece: PieceRef }
  | { t: "pick", gen: number, chain: ChainItem[], piece?: PieceRef }
  | { t: "scroll", gen: number, anchor: ScrollAnchor }
  | { t: "key", gen: number, key: string, ctrl: boolean, meta: boolean, shift: boolean }
  | { t: "found", gen: number, count: number }
  | { t: "go", gen: number, page: PreviewPage }

export interface ScrollAnchor { value: string | null, offset: number, top: number }  // value: data-mw-piece or data-mw-el nearest the top
export function readFromFrame(x: unknown): FromFrame | null    // checks every field, null on anything else
```

`gen` goes up by one on every render. The page ignores any message whose `gen` is not the shown frame's. That closes the stale-message race in section 1E.

Preview piece marker: `data-mw-piece="<section>/<slot>/<id>"`. Slot bounds stay as preview-only comments, `<!--mw-slot section/slot-->` and `<!--/mw-slot-->`. A wrapper element would break part CSS that uses `>` selectors.

### Drop rules

```ts
// src/editor/drop.ts  (pure)
export interface Rect { left: number, top: number, right: number, bottom: number }
export interface SlotScene {
  slot: SlotRef
  rect: Rect
  depth: number                         // nesting level. Deeper wins.
  takes: string[]
  ownInComponent: string[]              // own kinds already in the component
  mode: "flow" | "grid"
  axis: "row" | "column"
  pieces: { id: PieceId, rect: Rect }[] // visible pieces only
  xs?: [number, number][]               // grid column tracks
  ys?: [number, number][]               // grid row tracks, plus 2 spare rows
  cells?: { id: PieceId, cell: GridCell }[]
}
export interface DragInfo {
  piece?: PieceRef                      // absent for a chip from Add pieces
  kind: string
  own: boolean
  size?: { w: number, h: number }       // the piece's cell size in grid mode
  grab?: [number, number]               // which cell of the piece the pointer holds
  self?: Rect[]                         // the dragged piece and everything inside it. Never a target.
}
export function resolveDrop(scene: SlotScene[], p: { x: number, y: number }, drag: DragInfo): DropTarget | null
```

The only rules:

1. A slot is a candidate when its rect, grown by 12 px and at least 32 px tall, holds the pointer. It must take the kind. An own kind must not already sit elsewhere in the component, unless this is that same piece moving. It must not lie inside the dragged piece. It must be in the same component, or the move must go between header and navigation.
2. The deepest candidate wins. A tie goes to the smaller area.
3. Flow: the index counts the pieces whose middle, along the slot's axis, comes before the pointer. Within the same slot the index allows for the piece's own removal.
4. Grid: snap with the piece's current size and grab cell, using today's snapping math. A piece from elsewhere uses `grid.place[kind]` if the part has one, else 4 by 1, and shrinks to fit when the pointer sits on a free cell. Over taken cells it covers them, and the ghost turns orange ("2 pieces go to Waiting").
5. Nothing matches: `null`. Release cancels. No message, no redraw.

There is no nearest-piece catch, no left/center/right guide and no whole-box move. Lining up comes from the grid's x and y.

Amended in M3 (2026-12-08): `SlotScene` carries `component` (a part's templates are separate components, which the slot ref alone can't tell) and `sizes` (the part's `grid.place` sizes, for rule 4). `DragInfo` carries the dragged piece's `component`. In a row that wraps, a piece on a line above the pointer comes before it and one on a line below comes after. Only on the pointer's own line does the middle decide (scene test "a row that wraps").

### The frame runtime

`src/editor/frame/` holds real TypeScript, bundled by esbuild into one script string and baked into each preview page:

- `main.ts`: reads `window.__MW` and starts the parts below
- `overlay.ts`: one fixed host element with a shadow root and `all: initial`, so skin CSS can never style grips, ghosts or labels. Uses no class names, since the preview renames classes.
- `scene.ts`: builds `SlotScene[]` from the comment pairs, `[data-mw-grid]` boxes and `<mw-drop>` markers. A slot that repeats in every post gives one scene entry per copy.
- `drag.ts`: one state machine, `idle → pressed → dragging → idle`. 4 px threshold. Only the first pointer counts. `pointercancel`, `lostpointercapture`, Escape and window `blur` cancel. It runs `resolveDrop` on every move to draw feedback, and sends the same target on release.
- `pick.ts`, `find.ts`, `links.ts`, `protect.ts`, `scroll.ts`: ports of today's `pickJs`, `FIND_JS`, `LINKS_JS`, `protectJs` and scroll keeping. Scroll uses `ScrollAnchor`, never a path of child positions.

### The page side

- `src/preview/stage.ts`: two frames, both `sandbox="allow-scripts"`. A new render goes into the hidden one. It sends `ready` after `load` and `document.fonts.ready` (1.5 s at most), restores its own scroll anchor, and then the two swap. A newer render drops an older one still loading. No flash, and the old page stays usable until the new one is ready.
- `src/editor/session.ts`:

```ts
export class EditorSession {
  constructor(lib: LibraryIndex, spec: ThemeSpec, onChange: (spec: ThemeSpec, why: "edit" | "undo" | "redo" | "load") => void)
  dispatch(edit: Edit): EditResult                       // layout: one history step per edit, never merged
  look(key: string, fn: (spec: ThemeSpec) => void): void // panel look controls: steps from one control within 700 ms merge
  undo(): void
  redo(): void
  spec(): ThemeSpec
}
```

History keeps whole specs as JSON, at most 60 steps. A refused edit leaves no trace. The draft is written 400 ms after the last change, always as version 2.

---

## 4. Milestones

Do them in order, one at a time. A milestone is done when its proof passes **and** `npm run typecheck && npm test` passes. Then tick it in ROADMAP.md and commit to `dev`.

### M0. Baseline and freeze

Goal: anything later that changes output gets caught.

- Bring this plan and its handoff onto `dev`. They were written on the branch `claude/compassionate-goodall-yu873m`: `git fetch origin claude/compassionate-goodall-yu873m` then `git checkout FETCH_HEAD -- docs/editor-rebuild-plan.md reference/handoffs/editor-rebuild-session.md`.
- CLAUDE.md: record D1 to D6 in section 13 as short decisions dated 2026-12-08, each saying plainly what it reverses, and point to this plan. In section 18, change the Block editor item's "Next" to "Editor rebuild, `docs/editor-rebuild-plan.md`". Leave the rest of section 13 alone until M8.

- Create `scripts/golden.ts`. With `--write` it saves `src/test/fixtures/golden/<spec>.json`: a SHA-256 of every paid template, the wrapper and the stylesheet for each spec in `library/specs/`, plus each preview page in both themes (`markPieces: false`, `inspect: false`).
- Create `src/test/golden.test.ts`: recompute and compare.
- Create `src/test/fixtures/v1/`: copies of every `library/specs/*.json`, plus six hand-made version 1 specs:
  1. rows of two and three pieces, with alignments and nudges
  2. a grid with held pieces and two identical custom links
  3. `spec.moves` order and nudge, and `tokens.positions`
  4. a header with the retired search option set to `false`
  5. an old hero `links` slot (moved by today's `from`)
  6. piece settings with `hide` and `labels`
- ROADMAP.md: put the editor rebuild at ▶ NOW, with M0 to M8 as items under it, and park new editor features until M7. Update the "Where things are" box: the live builder on `main` stays as it is during the rebuild, and `dev` has no working drag between M4 and M5.
- Edge cases: hashes must ignore the random class names. Hash before scrambling.
- Proof: `npx vitest run src/test/golden.test.ts`

### M1. Version 2 model and upgrade (pure, added beside the old code)

- Create `src/spec/arrangement.ts`: the types, `checkArrangement`, `nextCustomId(component)`.
- Edit `src/spec/schema.ts`: add `themeSpecSchemaV2` and `SPEC_VERSION_2 = 2` beside the version 1 schema. Nothing uses them yet.
- Create `library/migrations.json`: `[{ "version": 2, "slotRenames": { "<part id>": { "<old>": "<new>" } }, "retired": { "<part id>": { "<option>": "<piece kind>" } }, "addressRenames": {} }]`. Fill it by script from today's `from` and `retired` in every `part.json`.
- Create `src/spec/migrate.ts`: `migrate(raw: unknown, lib: LibraryIndex): { spec: ThemeSpec, notes: string[] }`.
  - No `layout` and no `grid`: flow mode. Leave `slots[slot]` out when the list equals the default.
  - `layout` with every row holding one piece and no alignment: flow mode. Nudges dropped, one note.
  - `layout` with a row of two or more pieces, or any alignment: grid mode. Row k becomes r = k + 1. n pieces share 12 columns (12 / n each, the leftover to the last). Alignment start, center or end becomes x. "between" gives the first piece start, the last end, the rest center. Nudges dropped, one note.
  - `grid`: grid mode. Cells and held pieces carry over, with ids added.
  - `pieces` settings: copied onto every piece of that kind in that slot.
  - `tokens.positions`, `moves.order`, `moves.nudge`: dropped, one note each.
  - Apply `library/migrations.json` renames and retired options in version order.
  - Upgrading twice gives the same result as once.
  - An unknown higher version is refused with a message. It is never guessed at.
- Edge cases: two identical custom pieces get different ids (`c1`, `c2`). Held own pieces keep their kind as id. A rename into a slot that already holds that kind keeps the first and notes the drop.
- Proof: `npx vitest run src/test/migrate.test.ts`. It checks: every v1 fixture upgrades and passes `themeSpecSchemaV2` and `checkArrangement`. Upgrading is idempotent. Each of the six hand-made fixtures gives exactly the expected shape and notes.

### M2. Slot axis data, edits and history (pure, added beside the old code)

- Create `scripts/slot-axis.ts` (Playwright, run once): for each part, compose the Foundation spec with that part picked, on the mock pages, at 1280 px. If two visible default pieces of a slot share a line (more than half their height overlaps), the axis is `"row"`. Otherwise it is `"column"`. Write `"axis"` into each `part.json` slot. List slots it could not measure (not on a sample page, or fewer than two pieces showing). Those get `"column"` and wait for review. This measures the library once, at build time, and the result is committed and checked. It is never a buyer's saved data.
- Create `src/editor/library-index.ts`: builds `LibraryIndex` from `pack/parts/*.json` in the browser, or from `library/` in Node.
- Create `src/editor/edits.ts`: `applyEdit` and every `Edit`.
  - `freeOn`: authored `grid.place` cells win. Axis `column`: piece i gets `{ c: 1, w: cols, r: i + 1, h: 1 }`. Axis `row`: one row, widths shared as in M1, `x: "start"`, `y: "center"`. More pieces than columns wrap to a new row.
  - `freeOff`: pieces in reading order. Held own pieces leave (they show in Add pieces). Held buyer-made pieces go to the end, so typed words are never lost.
  - `drop` onto taken cells: the pieces it covers go to held, with a note naming each.
  - `split`: the parts replace the bundle in place. Grid: side by side in its cells, each `x: "start"`.
- Create `src/editor/history.ts`.
- Create `src/test/edits.test.ts`:
  - one test per edit kind, including every refusal
  - a seeded random run: 2,000 random edits per seed, 5 seeds. After each, `checkArrangement` is empty for every component. A refused edit returns `ok: false` and the input is unchanged (`JSON.stringify` equal).
  - undo after every edit returns the exact earlier spec
- Create `src/test/axis.test.ts`: every slot in `library/parts` has an axis.
- Proof: `npx vitest run src/test/edits.test.ts src/test/axis.test.ts`

### M3. Messages and drop rules (pure, added beside the old code)

- Create `src/editor/protocol.ts` and `src/editor/drop.ts`.
- Create `src/test/drop.test.ts` with hand-built scenes for:
  - a flow row (menu links): pointer between links 2 and 3 gives index 2
  - a flow column (mini profile): pointer below the last piece gives the end
  - moving inside the same flow slot, forward and back (the index allows for removal)
  - a grid: snapping, the grab cell, shrinking into free cells, covering taken cells
  - a nested slot (the hero name panel inside the hero grid, Quick Links inside the Foundation header): the inner slot wins
  - a piece dragged over its own inner slot: no target
  - an own kind already elsewhere in the component: no target
  - header to navigation allowed, post row to profile refused
  - an empty slot (thin rect): the 32 px minimum catches it
  - the pointer outside every slot: `null`
- `readFromFrame` tests: every message kind passes, and wrong fields give `null`.
- Proof: `npx vitest run src/test/drop.test.ts src/test/protocol.test.ts`

### M4. Engine cut-over (the old foundation goes)

From here `dev` runs on version 2. Drag is off for this one milestone. Clicking to style and the panel still work.

- `src/spec/schema.ts`: `themeSpecSchema` becomes the version 2 schema. Delete version 1 shapes, `positions` and `moves`.
- `src/render/blocks.ts`: one `arrange(slot: SlotArrangement | undefined, def: SlotDef, mark?: string)`. Flow prints pieces in order, exactly as today's no-layout output. Grid prints today's `mw-grid` markup, keyed by piece. Preview marks are `data-mw-piece="<section>/<slot>/<id>"` plus the slot comments. Delete everything listed under Delete in section 2. No function in `src/render/` may change its arguments.
- `src/render/grid.ts`: piece-based versions, list-index code deleted.
- `src/render/jcink.ts`, `src/preview/compose.ts`, `src/preview/pack.ts`: read version 2.
- `scripts/build-preview.ts`: run `migrate` on every spec written to `specs.json`.
- `library/specs/*.json`: upgrade in place with `migrate`, committed.
- `src/preview/saved.ts` and the draft code in `client.ts`: `migrate` on every read. Show its notes once, in the status line.
- `worker/index.ts`: `migrate` on read and before the check on save.
- `library/base/extra.css`: delete `.mw-row*` and `[data-mw-nudge]`.
- `src/preview/client.ts`: delete the old apply functions, Move things and `tidySlots`. Every layout change goes through `session.dispatch`.
- `src/preview/frame-script.ts`: delete the drag scripts. The frame runs in pick mode only.
- `src/preview/tune.ts`: replace the slot and grid editors with a stopgap list per slot (the pieces in order, Remove, Up, Down, Reset), all through `dispatch`. M6 replaces it.
- Edge cases: an untouched slot must print byte for byte what it prints today. Held pieces never print. An empty slot prints nothing in the paid skin and `<mw-drop>` in the preview only. Phones stack grids in reading order.
- Proof:
  - `npx vitest run src/test/golden.test.ts`: every spec with no layout, grid, moves or positions is unchanged. Specs that had rows or grids may change only as M1 describes. Re-save their hashes with `--write`, and list each one and why in the commit message.
  - `npx vitest run src/test/preview.test.ts`: the preview still equals the paid skin.
  - `grep -rnE "mwMakeGrid|mwNearPiece|data-mw-nudge|mw-row|upgradePick|tokens\.positions|spec\.moves|carryCells" src library scripts worker` prints nothing.

### M5. The frame runtime and the double-buffered stage (drag returns)

- Create `src/editor/frame/` as described in section 3.
- `scripts/build-preview.ts`: build the frame bundle first, then hand it to the page bundle through esbuild `define` (`__MW_FRAME__`). Add `esbuild` to `devDependencies` at the version already in `package-lock.json`.
- Create `src/preview/stage.ts`. Wire `client.ts`: frame messages go through `readFromFrame` and the `gen` check, then become `Edit`s for `session.dispatch`.
- Create `src/test/frame.test.ts` (jsdom): the drag state machine with made-up pointer events. Threshold, cancel on `pointercancel`, Escape, `blur` and lost capture. A second pointer is ignored. Release with no target sends nothing.
- Create `scripts/e2e-editor.ts` (Playwright): serve `site/` with `node:http` on a free port and open `/skin-builder/preview/` at 1440 by 900. Helpers: `dragPiece(id, to)`, which hovers the piece, finds the grip inside the overlay's shadow root and moves in 12 steps, and `spec()`, which reads `localStorage["musewith-preview-draft"]` after 500 ms. First scenarios: S1 and S2 below.
- Edge cases: the frame may be shrunk by `fit()`, so chip drags from Add pieces convert pointer positions into frame pixels (today's `inFrame`). Scroll during a drag rebuilds the scene. Measure only after `document.fonts.ready`. Pieces hidden by empty fields are skipped in the scene, and the panel lists them as hidden.
- Add `"build:site": "tsx scripts/build-preview.ts && tsx scripts/build-site.ts"` to `package.json`. No single build script exists today. Every proof from here uses it.
- Proof: `npx vitest run src/test/frame.test.ts`, then `npm run build:site`, then `npx tsx scripts/e2e-editor.ts --only S1,S2`

### M6. The arrangement card

- Create `src/editor/panel/arrangement.ts`: `arrangementCard(root: HTMLElement, ref: PieceRef | SlotRef, session: EditorSession, lib: LibraryIndex): void`. It shows the picked piece's spot: its pieces in reading order, Remove, the "Place freely" switch (`freeOn` / `freeOff`), grid steppers for column, width, row and height, the two line-up picks, the Waiting list, and Reset. Every control sends one `Edit`.
- Keyboard: each piece in the list takes focus. Arrow keys send `drop` with index plus or minus one (flow) or the cell moved by one (grid). Enter on a waiting piece places it in the first free row.
- `src/preview/tune.ts`: remove the M4 stopgap and call `arrangementCard` in the inspector's Layout tab.
- `client.ts` Add pieces drawer: lists held pieces first, then own kinds the component lacks, then the buyer-made kinds. Picking a chip sends `armAdd`.
- Edge cases: the card redraws from `session.spec()` after every change, never from its own copy. A refused edit shows its `reason` next to the control.
- Proof: `npx vitest run src/test/arrangement.test.ts` (jsdom: each control sends the expected `Edit`) and `npx tsx scripts/e2e-editor.ts --only S1,S2,S8`

### M7. Acceptance suite from Tracey's notes, in CI

Each scenario checks the saved spec, not pixels. Each ends with Undo, and the spec must equal the one before.

| Id | From | Steps and expected result |
| --- | --- | --- |
| S1 | 2026-12-08 | Foundation header: drag Staff team (spot `info`) beside the search bar (spot `branding`). With Place freely on in `branding`, both share one grid row there. With it off, Staff team sits right after search in the list. |
| S2 | 2026-12-08 | Foundation header: drag the search bar under Quick Links. Search moves from `branding` to `info`, right after `quicklinks`. |
| S3 | 2026-12-07 | Hero: drag the name panel to the left cells, then the right. Its cell `c` changes, its width does not. |
| S4 | 2026-12-07 | Hero: resize the header image 2 cells wider. Its cell `w` grows by 2 and its drawn width grows. |
| S5 | 2026-12-08 | Foundation forum row: Split Last post, then drag its picture to the first row. The picture piece has `r: 1`. |
| S6 | 2026-12-07 | Add pieces: drag a "Your own link" chip into the navigation bar. The link is in the bar with id `c1`. |
| S7 | 2026-12-07 | Drop a piece onto two others in a grid. Both go to Waiting, and the drawer opens with them first. |
| S8 | new | Release a piece over empty page background. The spec is unchanged and Undo stays disabled. |
| S9 | new | Two drops within 100 ms. Both land correctly, or the second is ignored because its `gen` is old. Never the wrong piece. |
| S10 | new | Press Escape and switch windows mid-drag. The drag ends with no change. |
| S11 | new | Phone view: no grips appear. A grid laid out on desktop stacks in reading order at 375 px. |
| S12 | new | Reload the page. The draft comes back as version 2 with the same layout. |

- `.github/workflows/library-checks.yml`: after the gallery step, add `npm run build:site` then `npx tsx scripts/e2e-editor.ts`. Also run it when `src/editor/**` or `src/preview/**` changes.
- Proof: `npx tsx scripts/e2e-editor.ts` prints PASS for S1 to S12 and exits 0, locally and in CI.

### M8. Cleanup, address lock and docs

- Create `scripts/address-lock.ts` and `library/addresses.lock.json`: every element address with a fingerprint (tag plus first class in the source). `src/test/addresses.test.ts` fails when a locked address disappears or changes fingerprint, unless `library/migrations.json` renames it. New addresses may only be added (`--write` appends).
- Delete `fh-search.png`, `fh-staff.png` and `sp.png`.
- Create `docs/editor.md`: how the editor works now, with no history. Replace CLAUDE.md section 13 "Slots and blocks" with a summary of about 20 lines and a link (only if Tracey approves decision D4). Move the decision history to `docs/decisions-log.md`.
- ROADMAP.md: tick M0 to M8. Refresh the test list artifact with S1 to S12 as items. Keep existing item ids.
- Proof: `npx vitest run src/test/addresses.test.ts`, `npm run typecheck && npm test`, `npx tsx scripts/e2e-editor.ts`, and CI green on `dev`. Then ask Tracey to test and approve the merge into `main`.

---

## 5. Edge cases the earlier attempts missed

| Edge case | Handled in |
| --- | --- |
| A template slot repeats in every post, so a piece shows many times | M5 scene: one entry per copy, the copy under the pointer wins |
| Nested slots (hero panel, Quick Links) and dropping a piece into itself | M3 depth rule and `self` |
| Pieces hidden by empty fields have zero size | M5 scene skips them, the M6 card lists them |
| List-index ids go stale after any change | M1 stable ids |
| Two identical buyer-made pieces | M1 `c1`, `c2` |
| Rollback after history and draft were already written | M2 pure `applyEdit`, M5 one commit path |
| A reload loses hover, focus and the scroll place | M5 double-buffered stage, scroll anchors |
| Messages from an old page pass the source check | M3 and M5 `gen` |
| The frame is shrunk by `fit()` | M5 pointer conversion |
| Skin CSS styles the editor's own grips and labels | M5 shadow root with `all: initial` |
| Class names change on every render | M5: overlays use no classes |
| Measuring before fonts load | M5 `document.fonts.ready` |
| A stuck drag after switching windows or a cancelled touch | M5 cancel paths, S10 |
| Phones: grids must stack sensibly | M4 reading order, S11 |
| Library edits rename slots or shift addresses in saved skins | M1 `library/migrations.json`, M8 address lock |
| Saved skins from before the change | M1 `migrate` at every load, M4 Worker |
| Rendering changed the spec it was reading | M4: no render function changes its arguments |
| Jcink macros only resolve in their own template | M3 rule: only header and navigation trade pieces |
| The ad and the copyright must never move | M4: zones stay outside the header grid. The existing ad check stays in CI. |

---

## 6. Rules while building this

1. One milestone at a time. Before each one, reread its section 4 entry and this section. CLAUDE.md section 13 "Slots and blocks" describes the code being replaced. Where it disagrees with this plan, the plan wins.
2. A milestone is done only when its proof and `npm run typecheck && npm test` pass. Never start the next one with a failing proof.
3. Never write browser code inside template strings. Frame code lives in `src/editor/frame/` as TypeScript.
4. Never save anything measured from the rendered page at run time.
5. Never add a drop rule. If a drop feels wrong, write the scenario first (in `drop.test.ts` or `e2e-editor.ts`), watch it fail, then change `resolveDrop`.
6. Only `applyEdit` and `migrate` may produce a changed spec. Render functions never change their arguments.
7. No new editor features until M7 passes. New requests go to Parked ideas in ROADMAP.md.
8. If the same proof fails after two honest attempts, stop. Write down what fails and ask. Do not widen the scope to get around it.
9. Never edit `site/` by hand. Rebuild it with `npm run build:site` and commit the result.
10. Commit to `dev` only, at the end of each milestone, with the proof output summed up in the message. Pull before you push, since another session also pushes to `dev`.
11. Never merge `dev` into `main` during the rebuild. Merge only after M8, once Tracey has tested and approved.

Later, not in this plan: two pieces stacked in one cell, and words over a picture on purpose with a readability check (both marked "priority before release"). The model leaves room for them: a future `layer` number on `Piece`, checked by `checkArrangement`.

---

## 7. Decisions (approved 2026-12-08)

Each one reverses or changes an earlier decision. **Tracey approved all six as recommended on 2026-12-08.**

**D1. Retire nudges and element moving.** Pixel nudges on pieces, element order and nudges (`spec.moves`) and movable boxes (`tokens.positions`) all go. Grid cells and line-up replace them. Element styling stays. Why: a pixel nudge looks right at one width and wrong at the others, and these are three of the six places that store position. Saved skins lose their nudges, and they see a one-time note saying so. This reverses "each element should be moveable" (2026-12-06) for element order inside a piece. Everything movable is a piece already, so nothing you can move today becomes fixed. Approved: yes.

**D2. Free placement turns on with a switch, per spot.** A first drag in a normal spot reorders its pieces, with an insertion bar. "Place freely" in the spot's card turns it into a grid, using a layout worked out from the library, never from measuring the page. This reverses "the first drag makes a grid" (2026-12-07). Why: that measurement is the main cause of saved layouts changing with screen width, and of spots rearranging themselves mid-drag. Approved: yes.

**D3. A drop lands only where the preview shows it will.** An insertion bar or highlighted cells. Anywhere else cancels, and the piece goes back. This retires the left/center/right guides (2026-12-06), the whole-box drop (2026-12-06) and the 160 px nearest-piece catch (2026-12-08). Lining up comes from the grid's line-up picks. Approved: yes.

**D4. Move the editor's how-it-works text out of CLAUDE.md** into `docs/editor.md`, and the history of reversals into `docs/decisions-log.md`. CLAUDE.md keeps every decision in a short form and links to both. Why: CLAUDE.md is about 129 KB, every session loads it, and the old placement rules in it led earlier sessions to patch around both versions. Approved: yes, done in M8.

**D5. Which branch.** CLAUDE.md says all work goes on `dev`. This session was opened on `claude/compassionate-goodall-yu873m`. Approved: build on `dev`, as CLAUDE.md says.

**D6. Feature freeze on the editor until M7 passes.** Your test notes during the rebuild become scenarios in the acceptance suite, not same-day patches. Look settings (colors, fonts, effects) and everything outside the editor stay open. Approved: yes.
