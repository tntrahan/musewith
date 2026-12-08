# Free placement editor: plan F0 to F10

Status: written 2026-12-08 by the audit session, from Tracey's messages that day. She approved the model in section 1 and decisions R1 to R9. The main building session executes it on `dev`. It builds on the rebuilt editor (M0 to M8, `docs/editor-rebuild-plan.md`), which merged into `main` at 9a8a49a.

How to read this: section 1 is what Tracey wants. Section 2 says why the rebuild missed it. Section 3 holds the decisions. Section 5 is the model. Section 6 is the build order. Section 8 holds the rules. Reread section 8 and your current milestone after every context summary.

---

## 1. What Tracey asked for (2026-12-08)

1. **Every element is free.** Every div anywhere on the skin can be moved, resized, shaped, layered, added and removed. "Click and swap" is not drag and drop.
2. **Styles on everything,** matching native CSS. Borders with every native option (style, width, color, per side). Shadows with direction and strength. Background color, gradient or image. "Things of that nature."
3. **Components are containers.** The parts we built (the Arched window header, Foundation's post row) are containers that lay out their contents on a grid. Their own pieces, new pieces and pieces brought from other components can be layered, placed freely, resized and shaped. A container can itself be moved, resized and shaped "within logical reason": the header never goes below the footer or the board stats.
4. **Pieces are not owned by one component.** The login link can sit in the header, the top bar, the sidebar, or all three. So can the viewer's avatar. The only limit is Jcink's: a macro works only in the templates Jcink documents for it. A forum title can't go into the board stats or the member list. Category headers and the last post in forum rows stay home.
5. **Templates are starting points.** A buyer can start from the plain Jcink Default skin and add pieces until the skin is their own.
6. **Phones edit less, safely.** Phones are mainly for styling and for viewing the phone layout. Give phone users every other feature that carries no risk.
7. **The grab box must stay put.** Today it vanishes before you can reach it when a bigger box sits around the element. Clicking an element keeps its move, resize and delete controls open until you click a different element. Never hover only.

## 2. Why the rebuild missed it

The rebuild's engine is sound: one place stores layout, pure edits, undo, the gen protocol, the double-buffered stage, migrations and S1 to S12 all work. The design choices on top of it restricted dragging. Citations are on `main` at 9a8a49a.

1. **Drag was a reorder tool (D2, D3).** A slot is a flow unless the buyer turns on Place freely. A flow drop only changes list order. The Arched window's `plate` is a column flow (`library/parts/header/arch/part.json:24-47`), so its frame can only trade places with the board name. Empty spots are drop strips at least 32 px tall (`src/editor/drop.ts:58-72`), and a release anywhere else cancels (`drop.ts:16`). So Tracey grabs the frame and finds nowhere to put it.
2. **Pieces only go where a part lists them.** Each slot lists the kinds it takes (`part.json` `slots.<name>.blocks`). On top of that, "an own kind at most once per component" (`src/spec/arrangement.ts:257-258`, `src/editor/drop.ts:86`) stops a second login link anywhere in the wrapper.
3. **Components are too narrow.** A component is one template of one part (`arrangement.ts:11-13`). The post row and the mini profile share the poster's macros, yet nothing crosses between them.
4. **Only pieces move.** Elements inside a piece and the part templates' own elements have addresses (`src/render/elements.ts`) for styling, never for moving.
5. **The grab box follows the hover.** `src/editor/frame/main.ts:86-102` sets `hovered` to the piece under the pointer on every move. On the way to the grip, the pointer crosses the bigger piece around it, `hovered` switches, and the grip jumps (`overlay.ts:94-116` draws it at the hovered piece's corner). The grip, tab, trash and resize all act on `hovered` (`main.ts:120-127`).
6. **No overlap.** A drop over pieces sends them to Waiting (`drop.ts` `covered`, `arrangement.ts:44` `held`). So there are no layers.
7. **The style set is narrow** (`src/spec/schema.ts:155-194`): one border with one width and color for chosen sides, one radius, shadow presets, a background color or one gradient. No border per side, corner per corner, shadow direction or strength, or background image.
8. **Containers sit in fixed spots.** Header, navigation and zones go where `library/base/wrapper.html:16-43` and part options (`place`, sidebar side) put them. No width, alignment or region choice.
9. **The session stopped between milestones.** In Claude Code, a message with words and no tool call ends the turn. The last handoff said "go on to the next milestone", but its update message had no tool call, so the turn ended and Tracey had to type "continue". The new handoff fixes this (`reference/handoffs/editor-free-placement.md`).

## 3. Decisions R1 to R9 (Tracey, 2026-12-08)

Record each in CLAUDE.md in short form and in `docs/decisions-log.md` in full (F0).

- **R1. Free placement by default.** A drop into any box places the piece where it lands, on the box's grid. The first drop into a flow box turns it into a grid, starting from the library's layout (`library/layouts.json`, made at build time). "Line up" turns a box back into a flow. Grids have 12 columns by default and up to 24 ("Finer grid"). Pixel nudges stay retired (D1): a pixel spot breaks at other screen widths. This reverses D2.
- **R2. Every box takes drops, and pieces may overlap.** Every box that can hold the piece is a target, empty boxes included, with a clear drop area while dragging. A drop over other pieces keeps them. The newcomer goes on top, and Bring forward and Send back change the order (`layer`). Waiting retires: hidden pieces stay in the Layers list. A drop still lands only where the preview shows it will, so nothing lands by surprise. This amends D3 and retires Waiting.
- **R3. Macros decide where a piece may go.** A piece fits every template where each macro it prints works and means the same thing, from Jcink's documentation (`library/jcink/macros.json`) and our meaning table (`library/jcink/meanings.json`). The same piece may appear many times (copies). This reverses "pieces move only inside their component" and "an own kind at most once per component."
- **R4. Every element can move, resize and go.** Not only pieces. Elements inside pieces and the part templates' own elements move within the templates their macros allow, carry their look with them, and can be removed. Jcink's required pieces stay locked. This reverses D1's "element order inside a piece" retirement. Pixel nudges stay retired.
- **R5. Containers live in page regions.** Header, navigation, breadcrumb and buyer-made boxes sit in five regions: top, under, left, right and bottom. Each kind has its allowed regions (section 5.6). The ad, the board and the copyright notice never move. Containers take a width, an alignment and a minimum height.
- **R6. Full style set.** Borders per side with every CSS border style, corners one by one, up to four shadows with direction, distance, blur, spread, color and strength, background layers (color, gradients, images), spacing per side, size, outline and effects.
- **R7. Selection keeps the controls open.** Hover only outlines and names. A click selects: the outline, eight resize handles and a toolbar (move, parent, layer, copy, settings, delete) stay until another element is selected, Escape steps out, or a click lands on empty page.
- **R8. Phones style, view and do safe edits.** No dragging, resizing or region moves on phones. Phones get every style control, the phone view, the Layers list, hide on phones, phone order, remove, add to the selected box, copy, undo and save.
- **R9. Jcink Default base.** A base skin built on Jcink's published default templates and class names, with our own stylesheet from tokens. Buyers start from it and add pieces.

Also replaced: **D6** ("no new editor features until M7 passes") becomes: no editor features beyond this plan until F10 passes. Tracey's test notes become scenarios or Parked ideas. **D5** stands with one change: `dev` merges into `main` only when Tracey says so in her own message, at a checkpoint or at the end (section 8, rule 10).

## 4. Keep, change, delete

**Keep:** `migrate` and `library/migrations.json`, `applyEdit` as the only layout writer, `EditorSession` and `history.ts`, the gen on every message, the double-buffered stage, the frame runtime in `src/editor/frame/` (overlay shadow root, `DragMachine`, scene building, scroll anchor), element addresses and the address lock, the e2e harness, the golden fingerprints, `preview.test.ts`, every check in `src/checks/`.

**Change:** `resolveDrop` (section 5.4), `checkArrangement` (scope replaces kind lists and the once rule, overlap allowed), the spec's layout storage (one `layout.boxes` map), the frame's grips (selection), the arrangement card (Line up, layers, hidden), `elementStyleSchema` (section 5.7), the Add pieces drawer (every fitting block).

**Delete:** the hover grips and the `tab` button (`main.ts:49-128`, `overlay.ts` `tab`), `held` and Waiting (`arrangement.ts:44`, `drop.ts` `covered` as a Waiting rule), the 32 px drop strips (`drop.ts:58-72`), rule 3 of `checkArrangement`, `ownInComponent` (`drop.ts:37,86`), the Place freely switch (replaced by Line up), the navigation `place` option and zone slots once regions exist (F6, migrated).

## 5. The model

### 5.1 Words used here

- **Element:** any tag in a template or block, with an address `<source>@<path>` (`src/render/elements.ts`).
- **Piece:** a block placed in a box (`library/blocks/<id>/`), a buyer-made piece (link, fact, words, box) or, from F5, a library element moved out of its own place.
- **Box:** anything that holds pieces. A part's slot, any element that holds others (F5), a region (F6) or a box the buyer added (F6).
- **Container:** a box that sits in a page region: header, navigation, breadcrumb, buyer boxes. The board's own templates (forum list, posts, profile) are containers Jcink places: they take size and style, never a region.
- **Scope:** the templates a piece fits (R3).
- **Flow box:** pieces in a line along its axis. **Grid box:** pieces in cells, may overlap.

### 5.2 Spec version 3 (F2)

One place stores every arrangement. TypeScript shapes, no semicolons, one field per line.

```ts
// src/spec/arrangement.ts

type PieceId = string
// "search"           a piece of the layout's own, id = its kind
// "search~2"         a copy of it, 2 to 19 (F4)
// "c4"               a buyer-made piece: link, fact, words, box
// "el:<address>"     a library element moved out of its own place (F5)

interface Piece {
  id: PieceId
  entry: SlotEntry              // as version 2
  block?: string                // F4: the block it prints with, when its box's part has none for its kind
  settings?: PieceSettings      // as version 2
  cell?: GridCell               // grid boxes only, as version 2
  layer?: number                // F3: whole number -10 to 10, default 0, higher draws on top
  hidden?: true                 // F3: prints nothing, stays in Layers (replaces Waiting)
  phone?: { hide?: true }       // F9
}

interface BoxArrangement {
  pieces: Piece[]               // reading order: screen readers and phones follow it
  grid?: GridBox                // set: placed freely. GridBox as version 2, cols 1 to 24
  lined?: true                  // F3: the buyer chose Line up, so drops insert in a line
  phoneOrder?: PieceId[]        // F9: the order phones stack in, when the buyer changed it
}

type BoxKey = string
// "slot:<section>.<part>/<slot>"   a part's slot, e.g. "slot:header.arch/plate"
// "el:<address>"                   an element that holds others (F5)
// "region:<top|under|left|right|bottom>"   a page region (F6)
// "box:c<n>"                       a box the buyer added (F6)

// ThemeSpec, version 3
// specVersion: 3
// parts[section]: { part, modifiers }          slots move out of here
// layout: {
//   boxes: Record<BoxKey, BoxArrangement>      only boxes the buyer changed
//   page?: PagePlan                            F6
// }
```

Rules (`checkLayout`, which replaces `checkArrangement`):
- Piece ids are unique across the whole layout. A copy's base id must exist or have existed (`search~2` needs the kind `search`).
- Every piece fits its box's template by scope (F4). Before F4, the slot's `blocks` list decides, as today.
- Cells sit inside the grid's columns. Cells may overlap (F3). Rows grow as needed up to `GRID_ROWS_MAX`.
- At most `SLOT_MAX` pieces per box, hidden ones included.
- A box key naming a part that is not picked is dropped on load and by the `part` edit (one Undo step brings it back).
- `el:` pieces and `el:` boxes must name addresses that exist in the picked parts and blocks (F5).

Migration from version 2 (`src/spec/migrate.ts`, F2):
- `parts[s].slots[name]` moves to `layout.boxes["slot:<s>.<part>/<name>"]`.
- `held` pieces become pieces with `hidden: true` and a full-width cell in new rows below the grid, in held order. They never printed, so output stays byte-identical.
- Upgrading twice equals upgrading once. Version 1 specs go through version 2 first.

Element styles stay in `tokens.elements`, keyed by address. A copy's elements have the source `<block>~n` (F4). A style keyed by the plain address applies to every copy. A key with `~n` overrides one copy.

### 5.3 Scope: where a piece may go (F4)

- **Macro meaning.** `library/jcink/meanings.json` (hand-written, each entry checked against the `desc` in `library/jcink/macros.json`) lists groups of templates where some macros mean the same thing. First group, `poster`: `post_row` and `mini_profile` share topic_id, forum_id, g_id, name_prefix, author_name, name, avatar, avatar_url, name_suffix, signature, email, posts, points, g_title, awards and field_#. Confirm each against the wiki text before adding it. Add groups only with evidence. The same macro name in different templates does not mean the same thing (`name` is the viewer in the wrapper and the forum in a forum row).
- **What a piece prints.** `scripts/build-scope.ts` fills each block, and from F5 each element subtree, with `fillTemplate` and a spec that maps every field role, then reads every `<!-- |x| -->`, `<% X %>` and `<{X}>` in the result.
- **Fits.** A piece fits its home template (the block's `templates` in `block.json`, or the element's own template), plus every template where each macro it prints sits in one meanings group with the home template. `<% X %>` tags fit the wrapper only. `<{X}>` skin macros fit every template unless the catalog says otherwise. Field macros also need `FIELD_SCOPES`. A macro the catalog does not list keeps the piece home and goes in the output's `unknown` list for Tracey to check. Never guess a macro.
- **Output.** `library/scope.json`, committed: per block and per element, `{ fits, macros, fields, copyable, unknown }`. `src/test/scope.test.ts` fails when it is out of date.
- **The wrapper is one template.** Header, navigation, sidebars, regions and buyer boxes all share it. That is why the login link and the viewer's avatar can go anywhere at the top of the page.
- **Copies.** Every piece can be copied unless `copyable` is false. A copy of a block with `id` attributes gets `-2`, `-3` on each id and on every `for`, `aria-*` reference and `href="#..."` inside the copy. A test checks the paid skin has unique ids.
- **The look of a moved piece.** When the target box's part lists a block for the kind, the piece prints with that block. Otherwise it keeps its own block (`Piece.block`).
- **Field roles follow pieces.** `partFields` and the field sheet walk `layout.boxes`, so a field piece that moved or was copied counts once per role.
- **Refusals explain themselves.** Over a box that can't take the piece, the frame shows a short red tag with a reason in plain words from `TEMPLATE_WORDS` in `src/editor/scope-words.ts`, for example "Can't go here. This piece shows forum details."

### 5.4 Drop rules (`resolveDrop`, F3)

Replace the rule list at the top of `src/editor/drop.ts` with these. Never add a rule without its scenario first.

1. **Candidates.** Every box in the scene whose rect holds the pointer (thin boxes grow to 24 px), that takes the piece (scope from F4, slot kinds before), that is not the dragged piece or inside it, and that is not locked. Empty boxes count, using the drop area the overlay draws for them (rule 6).
2. **Deepest wins.** A tie goes to the smaller area.
3. **Grid box.** Snap to cells under the pointer with the piece's size and grab cell, as today. Pieces under it stay. The newcomer's `layer` is one above the highest piece it covers, at most 10.
4. **Flow box, not lined.** The drop turns it into a grid (cells from `library/layouts.json`) and places the piece, as one edit and one Undo step. While dragging over it, the preview draws its starting grid faintly and the target cells clearly.
5. **Lined box, and regions.** Insert with the insertion bar, as today.
6. **Empty boxes.** While dragging, the overlay draws a 48 px drop area at the box's `<mw-drop>` marker or at its own rect. It never changes the page layout.
7. **Nothing matches.** No drop area shows, release cancels. Over a refusing box the reason tag shows (5.3).
8. **Regions (F6).** Containers drop only into the regions their kind allows, with an insertion bar between containers. Pieces drop into region boxes like any box.

Every grid box sets `isolation: isolate`, so layers stack inside it and never over anything outside it.

### 5.5 Selection and handles (F1)

Hover and selection are separate. Hover never moves a control.

- **Hover:** a dashed outline and a name tag (`pick.ts` today). Nothing else.
- **Click** (press and release within 4 px): selects the deepest selectable element under the pointer. Selectable: every element with `data-mw-el` and every piece root (`data-mw-piece`), except locked ones.
- **Selected:** a solid outline, eight resize handles and a toolbar. They stay until another element is selected, Escape steps out to the parent (Escape at the top clears), or a click lands on empty page background.
- **Toolbar,** first button first: move ⠿ (the handle is always here, never at a corner that can vanish), the name with a parent chain menu ("Header › Name panel › Frame"), parent ⤴, Bring forward and Send back (grid pieces, F3), Copy (F4), Settings ⚙ (opens the panel card), Delete. It sits above the selection, below it when there is no room, clamped inside the frame, and sticks to the top of the visible part of tall elements.
- **Hit sizes:** buttons 28 px, resize handles 10 px drawn on a 24 px hit area. On touch (`pointer: coarse`) everything is 44 px. On elements under 40 px, handles sit outside the box.
- **Dragging:** pressing the move button, or pressing on the selected element's body and moving 4 px, drags the selection, even over its children. Pressing on an unselected element and moving 4 px selects the deepest piece under the pointer and drags it. To drag a bigger box, select it first (parent, Escape or the chain menu), then drag its body.
- **Resize:** any handle. Before F3, only grid pieces show handles. From F3, resizing a flow piece turns its box into a grid, as one edit. Containers resize by width and minimum height (F6).
- **Before F5,** an inner element's move, resize and delete act on its piece, and the toolbar says so ("Moves the Name panel"). From F5 they act on the element itself.
- **Persistence:** the page keeps the selection (`state.selected`) and bakes it into `FrameBoot.selected` as `{ address }` or `{ piece }`. After a redraw, the new frame draws it before `ready`. If the selected thing is gone, the selection clears.
- **Repeated templates:** selecting one post selects that element in every post. The toolbar says "Changes every post". Other copies get a faint outline.
- **Keyboard** (frame focused): arrows move a grid piece one cell, Shift and arrows resize by a cell, Tab and Shift Tab step through siblings, Enter goes to the first child, Escape goes to the parent, Delete removes, Ctrl or Cmd and D copies, Ctrl or Cmd and Z undoes, adding Shift redoes. Each move is one `applyEdit`.
- During a drag the handles hide. After the drop, the moved piece stays selected.
- A click never follows a link in edit mode (as today). The page tabs change pages.

### 5.6 Page regions and containers (F6)

```ts
type Region = "top" | "under" | "left" | "right" | "bottom"
type ContainerId = "header" | "navigation" | "crumbs" | `box:c${number}`

interface PagePlan {
  regions: Record<Region, ContainerId[]>        // order in each region, first on top
  sideWidth?: { left?: number, right?: number } // px, 140 to 480
  sizes?: Record<ContainerId, ContainerSize>
}
interface ContainerSize {
  width?: "full" | { px: number }               // px 200 to 2000
  align?: "start" | "center" | "end"
  minHeight?: number                            // px 0 to 800
}
```

- **Page order, fixed by Jcink's rules:** region top, the ad (`<% BOARD HEADER %>`), region under, then left, the board and right side by side, the copyright notice and credit under the board, then region bottom. The ad and the copyright never move and are never covered.
- **Allowed regions:**

| Container | Regions |
| --- | --- |
| Header | top, under, left, right |
| Navigation, top bar parts | top, under, bottom |
| Navigation, sidebar and rail parts | left, right |
| Breadcrumb | top, under |
| Buyer box | any |

- **Regions are lined.** No free placement at page level, so nothing can slide over the ad. Containers drop between containers with an insertion bar.
- **Region boxes.** Each region also takes pieces directly (`region:left` and so on), so an avatar can sit in the left column with no box around it. The header parts' zone slots migrate into region boxes.
- **Buyer boxes.** "Add a box" makes an empty container (`box:c<n>`, a buyer-made piece of kind `box`) in the selected region or inside any wrapper box. It takes any wrapper piece and every style. Boxes nest at most 4 deep.
- **Board containers** (forum list, topic list, posts, profile, member list, board stats) take width, alignment and the full style set through their root element's address. Jcink prints them, so their order stays.
- **Ad safety near the ad.** The top and under regions keep 16 px clear next to the ad. Nothing in them may rotate. Their shadows reach at most 16 px (distance plus blur plus spread). `src/checks/adsafety.ts` enforces it on every order (hard).
- **Phones:** regions stack in page order. Left sits above the board, right below it. The inventory step in F6 confirms today's phone behavior per navigation part before any change.

### 5.7 Style set (F7, spec version 4)

Added to `elementStyleSchema`. Colors are theme roles or `{ light, dark }`, as today. Every slider gets its number box.

```ts
borders?: { all?: Border, top?: Border, right?: Border, bottom?: Border, left?: Border }
// Border: { width: 0 to 20 px, style: solid | dashed | dotted | double | groove | ridge | inset | outset | none, color }
corners?: { all?: number, tl?: number, tr?: number, br?: number, bl?: number }    // px 0 to ELEMENT_RADIUS_MAX
shadows?: Shadow[]                    // up to 4, drawn in order
// Shadow: { angle: 0 to 359 (where it falls, 0 = right, 90 = down), distance: 0 to 60, blur: 0 to 80,
//           spread: -20 to 40, color, strength: 0 to 1, inset?: true }
fill?: { color?: Color, layers?: FillLayer[] }   // up to 3 layers drawn over the color
// FillLayer: { kind: "gradient", gradient }      the existing gradient shape
//          | { kind: "image", url: https only, size: cover | contain | auto | { pct: 10 to 400 },
//              x: 0 to 100, y: 0 to 100, repeat: none | both | x | y, fixed?: true, strength?: 0 to 1 }
padding?: { all?: number, t?: number, r?: number, b?: number, l?: number }   // px 0 to ELEMENT_PAD_MAX
margin?: { t?: number, r?: number, b?: number, l?: number }                   // px 0 to 80, never negative
size?: { w?: "auto" | { px } | { pct }, h?: "auto" | { px }, minH?: number, maxW?: number }
outline?: { width: 0 to 10, style, color, offset: -10 to 20 }
effects?: { blur?: 0 to 20, backdropBlur?: 0 to 30, rotate?: -15 to 15,
            brightness?: 50 to 150, contrast?: 50 to 150, saturate?: 0 to 200, grayscale?: 0 to 100, sepia?: 0 to 100 }
```

- Shadow offsets: x = round(cos(angle) × distance), y = round(sin(angle) × distance). The panel shows a dial with an arrow where the shadow falls.
- Kept as they are: font settings, text gradient, stroke, text shadow, edge, texture, opacity, ratio, focus, hide.
- Migrated, then removed from the schema: `border` to `borders`, `radius` to `corners.all`, `shadow` presets to `shadows` (table in `migrate.ts`), `background` and `gradient` to `fill`, `padX` and `padY` to `padding`, `width` to `size.w`.
- Image addresses: https only, checked like `isSafeHref`, printed as `url("...")` with quotes and backslashes escaped.
- **Guard:** an element that holds `<% BOARD HEADER %>` or `<% COPYRIGHT %>` takes no hide, opacity under 1, blur, rotate, edge, clip, fixed height or overflow change. The panel greys those controls out and the per-order checks refuse them (hard).
- Words over a picture or an image layer get the existing advice: check it is readable, with a one-tap "Add a shade behind the words".
- Not in this plan, park them: hover and focus styles, animations, blend modes.

### 5.8 Phones (F9)

- The frame runs in `pick` mode under 700 px (`PHONE_QUERY`): tap selects, no drag, no resize handles, no region moves, no Line up or Finer grid.
- Phone users get: every style control, the phone view (with a switch to see desktop scaled), the Layers list with select, hide and show, hide on phones, phone order up and down, remove, add a piece to the selected box (a flow takes it at the end, a grid in a new full-width row at the bottom), copy, undo, redo and save.
- `phone.hide` and `phoneOrder` print as CSS under the phone breakpoint (`max-width` with `max-device-width`): `display: none` and `order`. Phone order changes what phones show first. Screen readers keep the reading order, and the panel says so.

### 5.9 Paid skin and Jcink safety

- The paid skin and the preview use the same renderer. `preview.test.ts` stays green at every milestone.
- With no `layout.boxes` and no `layout.page`, output is byte-identical to today (golden fingerprints).
- Locked forever: `<% BOARD HEADER %>`, `<% BOARD %>`, `<% COPYRIGHT %>`, the permalink anchor, the quick-edit block, scripts and styles, SVG insides.
- A property test builds random layouts with `applyEdit` (moves, copies, overlaps, regions, styles, element moves from F5) and runs every per-order check on the paid skin. Every result must pass.
- No script requests anything from the board. No CSS or JS targets the ad container.

## 6. Milestones

Each milestone ends with its proof and `npm run typecheck && npm test`. From F1 on, also `npm run build:site && npx tsx scripts/e2e-editor.ts` (every scenario, not only the new ones). Change an old scenario only where a decision here reverses it, and name the decision in the commit.

### F0. Setup and baseline

- On `dev`: bring this plan and `reference/handoffs/editor-free-placement.md` from the handoff branch (the handoff says how).
- CLAUDE.md section 13: a new short subsection "Free placement (Tracey, 2026-12-08)" with R1 to R9 in one line each, a link to this plan, and marks on D2, D3, D5 and D6 saying what replaced them. Section 18's block editor item points here.
- `docs/decisions-log.md`: R1 to R9 in full, each naming what it reverses.
- `docs/editor.md`: one line at the top: "Being replaced by `docs/editor-plan-free-placement.md`. Section 'The model' changes milestone by milestone."
- ROADMAP.md: ▶ NOW "Free placement editor (F0 to F10)", the milestone list, and a meanwhile list for Tracey (collect skins she admires for the style set, list pieces she wants in more places, test checkpoints).
- Baseline: `npm run typecheck && npm test`, `npm run build:site && npx tsx scripts/e2e-editor.ts`. Record the counts in the commit.
- Task list and the safety-net reminder (handoff).

**Proof:** all green. Commit "F0: free placement decisions R1 to R9, baseline".

### F1. Selection and handles

Files:
- `src/editor/frame/select.ts` (new): pure selection rules. `nextSelection(state, event, tree): SelectState`, where `SelectState = { selected: SelectRef | null }`, `SelectRef = { address: string } | { piece: PieceRef }` and the events are click, escape, tab, shiftTab, enter, background. Tested in `src/test/select.test.ts`.
- `src/editor/frame/main.ts`: delete the hover grip code (lines 49-128). Wire clicks, keys and pointer presses through `select.ts` and the `DragMachine`.
- `src/editor/frame/overlay.ts`: replace `showTools` with `showSelection(rect, opts)`: outline, eight handles, toolbar, parent chain menu, the "Changes every post" note, faint outlines on other copies. Delete `tab`.
- `src/editor/frame/pick.ts`: keep hover. Its click picking moves into `select.ts`, so pick and select are one thing.
- `src/editor/frame/drag.ts`: `Grab` gains `{ kind: "resize", edge: "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw" }`. Resizing from any edge gives a new cell.
- `src/editor/protocol.ts`: `FrameBoot.picked` becomes `selected?: SelectRef`. `FromFrame` `pick` becomes `select` (chain and piece as today). Keep the gen on every message.
- `src/preview/client.ts`: `state.picked` becomes `state.selected`. The panel opens the selection's card.
- `scripts/e2e-editor.ts`: helpers `select(target)` and `dragSelected(to)`. `dragPiece` selects first, then presses the move button. Add S13, S14, S15.

Edge cases: an element under 24 px, an element taller than the frame, the frame scrolled mid-selection, a redraw that removes the selection, the stage swap, touch pointers, a selected element inside a repeated template, the pointer leaving the frame mid-drag, focus staying on the builder page (take focus on press, as today).

**Proof:** `npx vitest run src/test/select.test.ts`, then e2e `--only S13,S14,S15`, then the whole suite.

### F2. Spec version 3

Data only. Nothing on screen changes.

- `src/spec/arrangement.ts`: the shapes in 5.2. `checkLayout` replaces `checkArrangement`. For now it keeps today's kind lists, once rule and no overlap, so behavior holds until F3 and F4 change them.
- `src/spec/schema.ts`: `specVersion: 3`, `parts[s] = { part, modifiers }`, `layout: { boxes, page? }`, box key and piece id patterns, the `~n` element key in `tokens.elements`.
- `src/spec/migrate.ts`: version 2 to 3 (5.2). Fixtures in `src/test/fixtures/v2/`.
- Every reader of `parts[s].slots` moves to `layout.boxes`: `grep -rn "\.slots\b" src worker scripts` lists them. Edits in `src/editor/edits.ts` address boxes by key (`SlotRef` becomes `BoxRef = { key: BoxKey }`).
- The Worker upgrades specs on load (the existing migrate path).

Edge cases: a v2 grid with held pieces, a slot of a part that is no longer picked, a v1 spec, a spec saved mid-way by an old page (refuse newer versions as today), drafts in browser storage.

Done 2026-12-08. One change from this text: edits still address a slot by `SlotRef = { section, slot }` and turn it into its box key (`slotKey`). `BoxRef = { key }` comes in F5, when boxes that are not slots exist.

**Proof:** golden fingerprints unchanged, `src/test/migrate.test.ts` (v1 to 3, v2 to 3, twice equals once), `preview.test.ts`, whole e2e suite.

### F3. Free placement, overlap and layers. Checkpoint 1

- `scripts/slot-layout.ts` (extends `scripts/slot-axis.ts`): at library build time only, render every part on the sample pages at 1280 px with Foundation's tokens, measure each slot's pieces, snap them to 12 columns and rows, write `library/layouts.json` (`{ "<section>.<part>/<slot>": { cols, rows, cells: { <kind>: GridCell } } }`). Repeated slots use their first copy. Empty slots get `{ cols: 12, cells: {} }`. Commit it. `src/test/layouts.test.ts`: every slot has an entry, cells sit inside the grid, every default piece has a cell.
- `src/editor/edits.ts`: a `drop` or `resize` on a flow box that is not lined converts it with `layouts.json` and applies, as one edit. New edits: `lineUp` (sets `lined`, pieces in reading order, no grid), `freeUp` (back to the library grid), `finer` (columns 12 to 24, cells doubled), `layer` (`{ piece, to: "front" | "back" | "forward" | "backward" }`), `hide` and `show`. Remove `unhold`.
- `src/spec/arrangement.ts`: allow overlap. Hidden pieces need no cell.
- `src/editor/drop.ts`: rules 1 to 7 of 5.4. Delete `covered` as a Waiting rule (keep it to compute the newcomer's layer), `MIN_HEIGHT` strips and the Place freely gating.
- `src/render/grid.ts`: `z-index` from `layer`, `isolation: isolate` on every grid box, hidden pieces print nothing.
- `src/editor/frame/scene.ts` and `overlay.ts`: every box on the page in the scene, empty boxes with their 48 px drop area, the faint starting grid over a flow box being dragged into.
- `src/editor/panel/arrangement.ts` and `src/preview/drawer.ts`: Line up and Place freely, Finer grid, Bring forward, Send back, hide and show. Waiting goes.
- Words over a picture piece: the advice and "Add a shade behind the words" (5.7).
- Selection (F1): resize handles on every piece now.

Edge cases: dropping into a flow box inside a grid box (deepest wins), a grid at 24 columns on a 375 px phone (phones stack in reading order), a piece covering another completely (the Layers list and Tab still reach it), a layer at 10 already, Undo after a conversion, a box whose layout entry is missing (fall back to the axis, and the test fails so it gets added).

**Proof:** `src/test/drop.test.ts` updated for rules 1 to 7, e2e S16 to S20 and the whole suite.

**Checkpoint 1:** Tracey can feel the handles and the Arched window. Follow section 8 rule 10.

**Done (2026-12-08).** As planned, plus: a flow's starting grid rows follow where its pieces sit on the page (equal rows put a drop on the wrong row), and empty boxes that print at one point (the Arched window's two side boxes) share the drop area's width in page order. `library/layouts.json` has 217 slots: 10 partly measured, 22 on the axis fallback because the sample pages never show them (listed by `scripts/slot-layout.ts`). The shade behind words is a panel-colored box in the element's look (background, padding, corners) until F7's style set. The e2e script split into `scripts/e2e/` to stay under 600 lines.

### F4. Scope and copies. Checkpoint 2

- `library/jcink/meanings.json` and `scripts/build-scope.ts` writing `library/scope.json` (5.3). `src/test/scope.test.ts`: up to date, plus fixed answers: the forum title fits only `forum_row`, the category title only `cat_head`, the forum row's last post only `forum_row`, the login link and the viewer's avatar fit the wrapper, the poster's name fits `post_row` and `mini_profile`.
- `src/spec/arrangement.ts`: `checkLayout` uses scope instead of slot kind lists. Delete the once rule. Copies (`kind~n`).
- `src/render/blocks.ts` `expandSlots`: prints `Piece.block` or the box part's block. Copies mark their elements with the source `<block>~n` and rename ids (5.3).
- `src/editor/edits.ts`: `copy` (`{ piece }`, next to it in a flow, in the next free cells in a grid), `add` takes a block id.
- `src/editor/drop.ts` and `scene.ts`: each box carries its template. Candidates use `fits`. The refusal tag.
- `src/editor/scope-words.ts`: `TEMPLATE_WORDS`, plain words per template.
- `src/preview/drawer.ts`: Add pieces lists every block that fits the selected box, grouped by kind, the box part's own block first.
- `src/preview/fields.ts` and `src/render/fieldsheet.ts`: field roles walk `layout.boxes`.

Edge cases: a copy of the search form (ids), a copy of the theme toggle (`base.js` copies the switch into every spot already), a field piece copied into a template outside the field scopes (refused), a part switch that removes a block a copy used, the last copy removed.

**Proof:** `scope.test.ts`, e2e S21 to S24 and the whole suite. The paid skin for S21's layout passes every per-order check.

**Checkpoint 2:** login link and avatar in three places.

**Done 2026-12-08.** 766 unit tests and S1 to S24 green. Plain blocks print from `pack/blocks.json` in the preview, wrapper macro blocks per page, and slots list `b:<block>` choices only for kinds their part lacks (the pack grew from 2.4 MB to 3.4 MB).

### F5. Every element is a box

The largest step. Split it in three and commit each.

**F5a. The tree.** `src/render/tree.ts`:

```ts
type TNode =
  | { t: "el", tag: string, open: string, close: string, kids: TNode[], addr: string | null, locked: LockReason | null }
  | { t: "text", raw: string }                        // words, macros, whitespace, comments
  | { t: "if", open: string, close: string, kids: TNode[] }   // {{#if}} or {{#unless}} block
  | { t: "slot", name: string }                       // {{slot:name}}
  | { t: "raw", raw: string }                         // script, style, svg insides, <% %> tags
type LockReason = "jcink" | "script" | "if-span" | "text-box"
function parseTree(src: string, source: string): TNode[]
function printTree(nodes: TNode[]): string            // printTree(parseTree(s)) === s, byte for byte
```

- Addresses match `markElements` exactly (children inside `{{#if}}` count, as today). Test: every element of every library source.
- `if-span`: an `{{#if}}` that opens in one element and closes in another locks the element around it. The test prints the count. Fix library files where it hurts.
- `text-box`: an element that holds non-blank words or macros directly. It moves as one, its children stay inside it.
- Hooks: `scripts/hook-inventory.ts` lists every place `library/base/base.js`, `native.js` and part scripts find an element. Write `library/hooks.json` from it by hand: `[{ selector, root }]`. An element matching a hook moves only inside its root. `src/test/hooks.test.ts` fails when a script finds something the list does not cover.
- Write `docs/editor-tree.md` (one page): the parsed tree of three real templates (the Arched window wrapper, Foundation's post row, a profile) before F5b starts.

**Proof:** `src/test/tree.test.ts`: round trip on every library file, addresses match, lock counts printed.

**F5b. The renderer moves elements.** `src/render/boxes.ts`: `applyBoxes(trees, layout, scope)`.
- Runs after `expandSlots` and before `fillTemplate`, on every tree in one scope family together (the wrapper alone, `post_row` with `mini_profile`, each other template alone).
- `el:` pieces leave their home and print in their target box, with the `{{#if}}` conditions that wrapped them at home.
- **Carry chain:** a moved element prints inside `display: contents` wrappers copying the classes, only the classes, of each home ancestor the target lacks, from the lowest shared ancestor down (all of them when the target is another tree). Its block and part CSS keeps matching. Tag: `div`, or `span` when the element is inline. Never copy ids, links or `data-mw-*`.
- `scripts/css-audit.ts` lists part rules that use sibling or position selectors (`+`, `~`, `:first-child`, `:nth-child` and the like) on movable elements, about 33 lines today. Rewrite them with classes, or record why they are safe.
- `el:` boxes: any element that is not void, locked, a text box, inside an SVG or one of `a`, `button`, `label`, `select`, `table`, `thead`, `tbody`, `tr`, `ul`, `ol`, `p`, `h1` to `h6`. Its children are its element children and its slot groups. A flow slot inside a grid element box prints inside a wrapper with the slot's axis.
- Element styles keep working because the address stays.

**Proof:** golden unchanged with no `el:` entries, the property test with element moves, `preview.test.ts`.

**F5b done 2026-12-08.** `src/render/boxes.ts`, wired into the paid skin and the preview. Tests: `boxes.test.ts` (carry, cells, element boxes, header to navigation, a random-move property over every library source) and a preview test that moves the Foundation post date into the post header's slot and the header's right side into the footer box. Element moves between the post row and the mini profile wait: the preview fills those two templates separately per post, so F5c refuses moves across templates other than header and navigation. A flow slot inside a grid element box (its own axis wrapper) comes with F5c, when element boxes list slot groups.

**F5c. The editor.** Every element box joins the scene. Every movable element shows the full toolbar (5.5 from F5 on). `applyEdit` handles `el:` pieces and boxes. The Layers list: a tree of containers, boxes, pieces and elements in `src/editor/panel/layers.ts`, with select, hide, show, layer and delete, kept in step with the frame's selection.

Edge cases: moving an element out of a hidden piece, moving the only child out of a box, removing an element a field role needs (the field sheet drops it), a part switch removing an element's home (its `el:` piece goes), an element moved into a copy of its own piece (refused: inside itself), a moved element with a hook (refused outside its root).

**Proof:** e2e S25 to S29 and the whole suite.

**F5c done 2026-12-08.** Element facts in `library/elements.json`, edits `dropEl`, `hideEl` and `showEl`, element drags in the frame (`src/editor/drop.ts` checks fits, family, the spots inside and script roots), the Layers list and e2e S25 to S29. Post row and mini profile moves work after all: the renderer handles the two as one family. Elements inside a text box never move on their own. Still to come, parked for F6 and F10: element boxes (`el:` keys) as drop targets in the frame (they work in the spec and the renderer), the live hook root check for blocks inside a part card, a flow slot inside a grid element box, and copy and resize of inner elements.

### F6. Page regions and containers. Checkpoint 3

- First an inventory, `docs/page-regions.md`: every wrapper spot today, what each header and navigation part puts there (`navigationSlots` in `src/render/frame.ts`, the zone slots, `#mw-shell`), how each behaves on phones, and the default `PagePlan` for every part pair. Write it before code.
- `src/spec/arrangement.ts` and `schema.ts`: `PagePlan` (5.6), region and buyer box keys.
- `library/base/wrapper.html` and `src/render/frame.ts`: print the regions from the `PagePlan`. With no `page`, output is byte-identical.
- `src/spec/migrate.ts`: navigation `place` and sidebar side become regions. Zone slots become region boxes. Retired options go in `library/migrations.json`.
- `src/editor/edits.ts`: `region` (move a container), `size` (width, align, minimum height), `sideWidth`, `addBox`.
- Frame: containers select like anything else. Their handles are left and right edges (width, snapping to 10 px) and the bottom edge (minimum height). The toolbar gains Full width and the three alignments.
- `src/checks/adsafety.ts` (5.6).

Edge cases: a header in the left region with a sidebar navigation also on the left (both stack), a buyer box in the top region holding the search form, a 2000 px width on a 375 px phone (max-width 100%), the bottom region with nothing in it, the Jcink mobile ad bug (CLAUDE.md section 10).

**Proof:** e2e S30 to S32, the gallery's ad check in CI, golden unchanged with no `page`.

**Checkpoint 3:** containers move between regions and resize.

**F6 done 2026-12-08.** `src/spec/page.ts` (the plan, its rules and CSS), `src/editor/page-edits.ts` (`region`, `size`, `sideWidth`, `addBox`, `removeBox`), `src/checks/adsafety.ts`, `src/editor/frame/page.ts` (regions found from the board and two empty marks the editor preview prints around the ad), and e2e S30 to S32. Changes from the plan: zone slots stay as they were, not moved into regions, so no migration was needed. A side column menu sets its `side` option when it moves. Buyer boxes are slots of the header pick (`slot:<header part>/box-c<n>`), printed at the end of the header's wrapper and lifted into their region, so their pieces share the wrapper's macros. A box with pieces can't be removed until it is empty. Switching the header part empties its boxes, like any slot of an unpicked part. "Add a box" sits on a container's toolbar and adds after it in the same region: an empty region takes a box by moving one there.

### F7. Full style set

- `src/spec/schema.ts` (5.7), `specVersion: 4`, with its step in `migrate.ts`.
- `src/render/element-style.ts`: CSS for every field.
- `src/preview/tune.ts` Style card, in groups: Words, Fill, Border, Corners, Shadow, Spacing, Size, Effects. "Same on every side" and "Same on every corner" switches. The shadow dial. Every slider with its number box. Theme colors per theme.
- `src/checks/`: the guard on elements that hold the ad or the copyright (5.7), image address safety.

**Proof:** `src/test/element-style.test.ts` (every field to CSS, the old fields migrated give the same CSS), e2e S33, the whole suite.

**F7 done 2026-12-08.** `src/spec/style-v4.ts` moves version 3 element styles to version 4. The old shadow presets became shadows that print the same CSS, and a fill under a gradient was dropped, since the gradient always covered it. The 46 library specs are stored at version 4 (none uses element styles, so the golden output is unchanged). The box size field is `box`, because `size` is the font size. The Style card's box groups live in `src/editor/panel/style-box.ts`. A picture layer can fade toward the fill color (`strength`). Element ad guard: `checkElementGuard` in `src/checks/adsafety.ts` (hard), and the editor preview prints marks around the copyright too, so the card greys out what would hide, fade, blur, tilt or cut it. Today no element around the ad or copyright carries an address in the paid skin, so the guard is a safety net.

### F8. Jcink Default base

- `library/parts/<section>/jcink/` for header, navigation, index, topicList, postRow, profile, memberList and boardStats. Templates follow `reference/jcink-default/default-templates-1.0.1.xml`: its structure and class names. Jcink publishes no profile template, so the profile part is a plain one in the same style, said in its `part.json` `_about`. Header and navigation follow the default wrapper in `reference/jcink-wiki/jfb-skinning-board-wrappers.txt`.
- Our own stylesheet from tokens. `library/specs/jcink-default.json` takes its colors from `reference/jcink-default/default-stylesheet-1.0.2.css`, nudged for contrast with `nudgeForContrast` and recorded in `_notes`.
- Slots marked so buyers can add pieces everywhere Jcink allows. Element marks, font spots, box corners and avatar spots as every part needs (the existing tests list them).
- `library/bases.json`: add "Jcink Default" after Foundation.

**Proof:** `npm run build:skin -- library/specs/jcink-default.json samples/jcink-default.xml --test` passes every check, the existing library tests, e2e S34.

**F8 done 2026-12-08.** Eight parts, each id `<section>.jcink`, named Jcink Default. They keep Jcink's table structure and class names (tableborder, maintitle, titlemedium, row2, row4, darkrow2, postcolor, pformstrip, #logo, #userlinks, #navstrip) and reuse the slot maps of the closest existing parts, so every piece that fits there fits here. A shared `.jd-table` block in each part's CSS stacks the tables on phones. The spec has a light theme only, in Jcink's own colors (`_notes` lists each one), Open Sans at 14px (13px failed the 12px floor once scaled). The skin builds with 0 hard issues, 0 soft flags and 0 advice. Changes from the plan: Jcink's default header already shows the board name, so S34 adds the tagline beside it instead. The post row keeps its portrait in its own cell, so S34 moves it into the top line rather than adding a copy, since the mini profile's portrait copy does not fit the post row's top line. The sample XML is not kept in `samples/` (CLAUDE.md section 12).

### F9. Phone editing

- `src/preview/tune.ts` and `src/editor/panel/layers.ts`: the phone set (5.8).
- `src/editor/edits.ts`: `phoneHide`, `phoneOrder`.
- `src/render/grid.ts` and frame CSS: phone rules.
- The frame in `pick` mode: no drag, no handles except the toolbar's safe buttons.

**Proof:** e2e S35 at 375 px, the whole suite.

**F9 done 2026-12-08.** The frame's pick mode was already there. New: the phone rule on a piece (`phone.hide`, `phone.order`), the edits `phoneHide` and `phoneOrder`, `phoneAttrs` and `PHONE_CSS` in `src/render/grid.ts` (printed only in skins with a phone rule, so the golden output is unchanged), and the Layers list in the phone panel and on desktop (`src/editor/panel/layers.ts`, `phone` leaves out layers and adds Copy). Unit tests in `src/test/phone.test.ts`. On a phone each box in Layers has "Add a piece…", by name: a flow takes it at the end, a grid in a new full-width row at the bottom. Pieces that need typed words (link, fact, words) stay on the computer. Change from the plan: S35 checks the desktop layout on a computer-sized screen, since on a 375 px screen the skin's `max-device-width` rules keep the phone layout in every view, as on a real phone.

### F10. Finish. Checkpoint 4

- Every scenario S1 to S35 passes in CI.
- `src/uniqueness/score.ts` compares layouts by boxes and regions, weights unchanged (CLAUDE.md section 13).
- Delete what the plan retired and nothing reads anymore. `npx tsx scripts/address-lock.ts` updated, renames in `library/migrations.json`.
- `docs/editor.md` rewritten for the new model. CLAUDE.md keeps the short form. ROADMAP updated.
- The MuseWith Test List artifact gets a "Free placement" group with the scenarios in plain words. Keep item ids stable.
- Ask Tracey to test and approve the merge into `main`.

**F10 done 2026-12-08.** S1 to S35 pass locally and in CI. `compareSpecs` compares each section by its part, options and boxes: slot boxes, `el:` boxes and, when either skin has a page plan, container places (`layoutOf`), with the weights unchanged (`src/test/uniqueness-layout.test.ts`). Removed what nothing reads: the rows and nudges types (`ROW_ALIGNS`, `NUDGE_MAX`, `SlotLayout`), the Waiting types (`HeldPiece`, `GridLayout`), version 3's shadow preset list and the version 2 schema aliases. The address lock is unchanged (1375 addresses). `docs/editor.md` describes the finished model. The test list has a "Free placement" group (fp1 to fp10). `src/editor/edits.ts` is 615 lines, near the limit: the next edit type goes in its own module.

## 7. Acceptance scenarios

Each is an e2e scenario in `scripts/e2e-editor.ts`, written before the code that makes it pass.

| Id | Milestone | Scenario |
| --- | --- | --- |
| S13 | F1 | Arched window header: click the frame. Move the pointer slowly across the name panel and the header to the toolbar's move button. The toolbar never moves. Press, drag, drop: the frame moved. |
| S14 | F1 | Click a forum title: it is selected. Escape selects its row, Escape again the next box up. A click on empty page clears. The chain menu names each level. |
| S15 | F1 | Select the board name, change the accent color: after the redraw it is still selected with its handles. |
| S16 | F3 | Arched window: drag the frame to the right half of the name panel, then into the header's side box, then into the zone under the ad. Each lands where the drop area showed. |
| S17 | F3 | The first drop into a flow box makes it a grid. One Undo brings the flow back exactly. Line up makes it a flow again. |
| S18 | F3 | An empty side box shows a 48 px drop area while dragging and takes the piece. The page layout does not shift during the drag. |
| S19 | F3 | Drop a tagline over the frame: both print. Send back and Bring forward swap which is on top. The readability advice shows. |
| S20 | F3 | A version 2 skin with Waiting pieces opens with them hidden in Layers. Show prints them. Its paid skin before showing is unchanged. |
| S21 | F4 | The login link sits in the header, the top bar and the left sidebar at once. The paid skin prints three working login links and passes every check. |
| S22 | F4 | The viewer's avatar sits in the header, the top bar and the sidebar. |
| S23 | F4 | Dragging a forum title over the board stats shows "Can't go here" with its reason, and release cancels. The category title can't leave the category head. The last post can't leave the forum row. |
| S24 | F4 | The poster's name moves from the mini profile into the post header. |
| S25 | F5 | Inside the forum row, the forum description moves below the subforums and keeps its look. |
| S26 | F5 | A template element of the post row moves into the mini profile and keeps its look. |
| S27 | F5 | A text box (words with a macro inside) moves as one. Its inner span has no move button. |
| S28 | F5 | The quick-edit block and the permalink anchor can't be selected. |
| S29 | F5 | Clicking a row in the Layers list selects the same element in the preview, and the reverse. |
| S30 | F6 | The header moves to the under region and the left region, never the bottom. The ad stays the same size and place at 375, 768 and 1280 px. |
| S31 | F6 | The header's right edge drags to 900 px. Center alignment centers it. The width box shows 900. |
| S32 | F6 | Add a box in the left region. Drop the login link and the avatar into it. |
| S33 | F7 | Style the post: a dashed 3 px left border only, corners 24 and 0, a shadow falling at 135 degrees, distance 8, blur 12, a gradient over an image fill. The paid skin's CSS matches. |
| S34 | F8 | Start from Jcink Default. Add the tagline and the login link to the header, the portrait to the post's top line. The paid skin passes every check. |
| S35 | F9 | At 375 px: no drag and no resize handles. A tap selects. The Style card changes a color. Layers hides a piece on phones and moves another up. The phone view shows both. The desktop layout is unchanged. |

## 8. Rules while building this

1. Never write browser code inside template strings. Frame code lives in `src/editor/frame/` as TypeScript.
2. Never save a measurement taken from the page at run time. `library/layouts.json` is made at build time, committed and reviewed.
3. Never add a drop rule without its scenario first. Watch it fail, then change `resolveDrop`.
4. Only `applyEdit` and `migrate` produce a changed spec. Render functions never change their input.
5. Keep `preview.test.ts` and the golden fingerprints green at every milestone. A planned output change updates the fingerprints in its own commit, saying why.
6. Never edit `site/` by hand. Rebuild it with `npm run build:site` and commit it.
7. Never guess a macro or its meaning. Unknown means home only.
8. The Jcink rules in CLAUDE.md section 10 hold everywhere: the ad is never moved, covered or resized, the copyright stays visible and readable, no script asks the board for anything.
9. The free templates session also pushes to `dev`. Pull before you push. Stay out of `templates/` and `src/lite/`.
10. Checkpoints: after F3, F4, F6 and F10, post Tracey a short test list in the same message as your next tool call, and keep working. Merge `dev` into `main` only when Tracey says so in her own message, and only with every proof green. Then keep working on `dev`.
11. Tracey's test notes during the run: write each as a scenario, add it to the task list after the current milestone, fix it before the next checkpoint. No same-day patches outside that path.
12. Keep each file under about 600 lines. Split by job, not by milestone.
