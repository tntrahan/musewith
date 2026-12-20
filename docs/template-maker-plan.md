# Plan: Custom Templates maker and the shape creator

Status: approved by Tracey, 2026-12-10. Shape creator done. Template maker first version built 2026-12-10 (see Part 2, Progress). The template maker releases on its own, while the full Skin Builder keeps going.

What Tracey asked for (CLAUDE.md section 8, "Custom Templates" and "Template maker and shapes"):

- A Custom Templates maker inside the Skin Builder. Start from a free template, then move, swap, add and delete pieces, and change frame shapes. $5 with a skin, $8 alone.
- A blank page creator. The buyer adds boxes and fills them from a drawer of pieces sorted by template type. Every piece drops anywhere, so one page can mix kinds (a member list that is also the face claim and occupation list).
- A robust custom shape creator in both the template maker and the Skin Builder: blank shapes the buyer draws and adjusts, then styles.
- No AI writes or changes template code or text (section 5).

## The idea in one line

A template is a canvas, like a header in the Skin Builder. The same editor, the same pieces engine, the same Style card. Only the output differs: template code to paste instead of a skin.

## Part 1: the shape creator (both tools)

Build this first. It is smaller, both tools need it, and the template maker uses it for its frames.

**What the buyer does**

1. Add pieces, Shapes, Draw your own. A plain box lands on the canvas.
2. Click it, then Edit shape. Points show on its outline.
3. Drag a point to move it. Click the outline to add a point. Delete removes the picked point.
4. Each point has a roundness slider (0 is a sharp corner), and a Curve switch that turns the line after it into a smooth curve with one handle.
5. Snap to a grid of 5% steps, on by default, so shapes stay tidy. Hold Alt to place freely.
6. Mirror left to right, so a symmetric shape needs half the work.
7. Starting points to adjust, never to keep as they are: ticket, arch, banner, tab, hexagon, star, speech bubble, wave edge. Each is just points, so every one edits the same way.
8. Style it like any piece: fill (color, gradient or picture), border (color, width, dashed), shadow, see-through.
9. Shape any box: the same editor on a box's Style card, Shape and box, Custom shape. Its words stay inside.

**How it works**

- A shape is a list of points in a 0 to 1000 box, each with an optional roundness and curve handle. Numbers only, at most 64 points. The schema rejects anything else, so no buyer-typed SVG or CSS ever reaches a skin.
- One module, `src/shapes/`, turns points into an SVG path. The paid skin and the preview both use it (what you preview is what you get).
- A shape piece prints as an inline SVG that stretches to its frame, with `vector-effect: non-scaling-stroke` so borders keep their width. A shaped box uses `clip-path: path()` for its fill and a matching SVG behind it for its border, since clip-path cuts borders off.
- CSS for shapes prints only in skins that use one. Golden skins stay byte for byte the same.
- Phones: the shape scales with its frame. Editing points needs Desktop or Tablet, like dragging (R8). Phones can restyle.
- Checks: a shape behind words gets the contrast advice like any fill. The Jcink ad and copyright stay out of reach, as for every piece (R5 and the ad safety check).

**Milestones** (tick here and in `ROADMAP.md` as each lands)

- [x] SH1: the shape model. `src/shapes/shape.ts`, browser safe, no zod. Types `ShapePoint { x, y, r?, c? }` (0 to 1000 box, `r` roundness 0 to 500, `c` a curve handle for the line to the next point) and `Shape { points }`. `checkShape` (3 to `SHAPE_MAX_POINTS` = 64 points, whole numbers in range, returns a reason or null). `shapePath(shape, w, h)` builds the SVG path, rounding corners with a quadratic curve cut back along both edges. `flipShape(shape, "x" | "y")` turns a shape over (the editor's Mirror, which keeps both halves matched while dragging, comes in SH3). `SHAPE_STARTS`: the starting points as data. `shapeSvg` (the piece's drawing) and `shapeClip` (an SVG clipPath in `objectBoundingBox` units plus the CSS that uses it, for shaped boxes). Tests: `src/test/shapes.test.ts`.
- [x] SH2: the shape piece in skins. A piece kind `shapecustom` beside `SHAPE_BLOCKS` in `src/spec/sections.ts`, its settings `{ shape }` checked by `checkShape` in the zod schema and in `checkPiece`. Printed by the canvas renderer as `shapeSvg` with the piece's Style fill and border. Its CSS prints only in skins that use it. Add pieces, Shapes, Draw your own adds a square from `SHAPE_STARTS`. Unit tests: the paid skin and the preview print the same SVG, goldens unchanged.
- [x] SH3: the point editor (built in the piece card, not the frame, see Progress) (`src/editor/frame/`): Edit shape on the piece's card shows point handles, drag to move, click the outline to add, Delete removes, roundness per point, Curve switch with one handle, snap to 5% (Alt places freely), Mirror. Each change is one edit (`{ t: "shape" }` in `src/editor/edits.ts`), so Undo works. Starting points in a menu. The Style card's fill and border feed `--mw-shape-fill`, `--mw-shape-line` and `--mw-shape-line-width` (left over from SH2). Scenarios SH-E1 to SH-E3.
- [x] SH4: Custom shape on any box: Style, Shape and box, Custom shape, the same editor. Printed with `shapeClip` and a border SVG behind. Scenario on a header box and a post card.

**Progress**

- 2026-12-10: plan approved. SH1 done: `src/shapes/shape.ts`, 7 tests in `src/test/shapes.test.ts`. Nothing uses it yet, so skins are unchanged.
- 2026-12-10: SH2 done. Block `library/blocks/sh-custom/` (kind `shapecustom`, "Your own shape" in Add pieces, Shapes, through `SHAPE_BLOCKS`). Its SVG carries `data-mw-shape=""`. `shapeAttrs` in `src/render/blocks.ts` swaps in the buyer's points for both the paid skin (`applyPiece`) and the preview (`pickFacts`), and throws on shape settings on any other piece. Schema: `drawnShapeSchema` in `src/spec/schema.ts` (named so to avoid the token `shapeSchema`). The fill reads `--mw-shape-fill`, then the accent. Line: `--mw-shape-line` and `--mw-shape-line-width`. Not yet done, moved to SH3: Style fill and border feeding those variables. Tests: 2 more in `src/test/shapes.test.ts`. Next: SH3, the point editor.
- 2026-12-10: SH2 changed and SH3 done. A drawn shape now masks its piece (`shapeCss` and `shapeKey` in `src/shapes/shape.ts`, printed by `src/render/frame.ts` through `shapesIn` in `src/render/stamps.ts`, only in skins with a drawn shape). So the Style fill, color, gradient or picture, shows inside the shape. The piece carries `data-mw-shape="<key>"`, empty for a plain box. Outline: `shape.line` `{ w: 1 to 12, color: an ELEMENT_COLORS role }`, a second mask on `::after`. The box border and shadow stay off on drawn shapes (block `style.css`), since a mask would cut them. The point editor lives on the piece's card (`src/editor/panel/shape-editor.ts`, hooked in `canvas-card.ts`), on a small drawing board, not on the preview itself: less code, same edits. Start from, drag points (snap 5%, Alt frees), click the outline to add, Remove point, Curve the line after it with a handle, Roundness, Flip both ways, Mirror while dragging, Outline width and color, Back to a plain box, keyboard arrows, Tab and Delete. Each change is one settings Edit (`cleanSettings` in `src/editor/settings.ts` checks it), so Undo works. Tests: 4 more in `src/test/shapes.test.ts`. Scenarios SH-E1 and SH-E2 in `scripts/e2e/scenarios-shapes.ts`, both pass. Next: SH4, custom shape on any box.
- 2026-12-10: SH4 done. `ElementStyle.shape` (`src/spec/schema.ts`, the same `drawnShapeSchema`). `elementCss` in `src/render/element-style.ts` masks the box with `shapeBoxMask` (`src/shapes/shape.ts`), and a custom shape wins over an edge shape. The Style card (`src/preview/tune.ts`, after Edge shape) has "Draw my own shape" and then the same point editor, without the Outline row: on a box the mask also trims the box's border and shadow, and the card says so. The ad safety check refuses a custom shape on an element that holds the ad or the copyright (`src/checks/adsafety.ts`). Scenario SH-E3 passes. Not built (later, if Tracey asks): an outline that follows a shaped box. Shape creator done. Next: TM1.
- 2026-12-10: Outline styles and turn (Tracey: every shape gets advanced border options and can rotate). In `src/shapes/shape.ts`: `ShapeLine` takes `style` (solid, dashed, dotted, double, `SHAPE_LINE_STYLES`), `dash` (2 to 60 px, dashed only) and `opacity` (10 to 100%). Double needs 3 px or more. `shapeLineMask` draws each style in the outline mask (double cuts its middle third with a mask of its own), `shapeLineCss` gives the `::after` rule. `Shape.rot` (0 to 359 degrees) turns the outline inside its frame (`turnedPoints`): it shrinks only as far as needed to stay inside, so words in a shaped box stay upright. `checkShape` takes the allowed outline colors (the skin's, or the maker's roles). The point editor (`shape-editor.ts`) adds Turn (slider and number) and the outline's style, dash length and strength. Points are edited unturned, and a dashed line on the board shows the turned shape. Where each applies: the Skin Builder's drawn shape piece (outline and turn), a shaped box in the Skin Builder (turn only, see below), the maker's shape piece and shaped boxes (outline and turn, in the template's colors). Plain shape pieces (circle, rectangle, line) already had the Style card's full borders, and their Tilt is now Turn, -180 to 180 degrees (`TILT_MAX` 15 stays for every other element, checked in `elementsSchema`). Not built: an outline on a shaped box in the Skin Builder. It would need the box's own `::after`, which some parts use for ornaments. Ask Tracey before adding it.

## Part 2: the template maker

**What the buyer does**

1. Skin Builder, Custom Templates. Pick a type: post, face claim list, member directory, guidebook, rules, or Blank page.
2. Pick a free template as the start, or start blank.
3. The template shows where it lives: a post template inside a post on the Topic page, a page template on a sample Webpage Maker page in the skin's frame.
4. Move, resize, swap, add and delete pieces, exactly like the header canvas. Add boxes (panels) and drop pieces on them. Pieces ride on their box.
5. The drawer lists pieces by template type. Every piece drops anywhere.
6. Match my skin fills colors and fonts from the skin being built.
7. Fill in the words: titles, labels, entries. The buyer types them. No AI.
8. Download the code, or add it to the skin's install guide (the free template paste spots).

**Pieces**

Each free template is split into pieces, like the skin parts: the post template's name, header image, lights, gift tag, meta chips, post text, footer. The face claim list's entry, the directory's card, the guidebook's section and tabs, the rules list's rule. Each piece carries its own small CSS and keeps its template's look. Pieces sit in `library/template-pieces/<type>/<id>/`.

**Lists that repeat**

A member list, face claim list or directory is a list of entries. A Repeat box holds one entry's pieces. The buyer designs the entry once, then adds entries and types each one's words in a simple table (name, face claim, occupation, group). That is how a member list doubles as the face claim and occupation list: one entry holds all three pieces.

Jcink's Webpage Maker pages are static HTML. They can't ask the board for its members without scraping, which our rules forbid. So entries are typed by the buyer, as in today's free templates. A pasted list (one entry per line) fills the table faster.

**Pieces with a script**

Search, sort, group buttons and tabs come with their own small script, as in today's templates. They work on any entry in a Repeat box, whatever pieces it holds. They read the words a piece shows, never the board.

Built 2026-12-20: search, sort, group buttons and tabs. Each tool works on the list box nearest to it (`listForTool`), so a template can hold two lists with their own tools. The tool names its list in the printed HTML (`data-mw-for`). Sort lists each words piece in its list and sorts that list only, A to Z or Z to A (`sortDir`, numbers compared as numbers). Tabs make one tab per entry from the first words piece it shows, with arrow key steps, and show one entry at a time. The look preview runs the list script, so the tools work while the buyer looks at the template. A list is static: every entry is typed or pasted, so a new member shows only once someone adds them. The widget words are the buyer's too: the Search placeholder, Sort's list-order option, the Group buttons' All button and the tab fallback prefix. Blank words keep the English defaults.

**Profile and Message buttons (Tracey, 2026-12-12).** Two pieces in Lists and face claims. Each builds Jcink's own link from a member number: `/index.php?showuser=N` for the profile and `/index.php?act=Msg&CODE=04&MID=N` for a new message, the forms the test board prints (`reference/captures/`). The links are board-relative, so they work on any board. In a list, each entry has one Member number column, shared by both buttons. Outside a list, the piece card takes the number. Digits only. An entry with no number links to `#`. The Members start uses them in place of a plain Link button.

**Button looks, frames and wide shapes (Tracey, 2026-12-12).**
- Button look: every button piece (Link, Profile, Message) has Fill, Border and width, Corners (200 px is a pill, 0 a square) and Shadow. Color sets its words. Stored on the piece's `box` and `st.color`, printed on its link (`buttonLook` in `src/maker/spec.ts`). Left alone, a button keeps the accent pill.
- Your own frame (`frame`): a picture piece that starts as an arch and keeps the shape editor. A frame cuts its picture to its shape. Your own shape stays a filled drawing. A picture let go over a frame fills it: the frame keeps its shape and size and takes the picture's address.
- A picture let go over a shape or frame now goes to the one it covers most, when it covers at least a quarter of it. Before, only the picture's middle counted, and a tall picture held on the page near the top missed a small shape.
- The resize dot sits outside the picked piece, like the toolbar. Inside a shaped piece the mask cut it off, so shapes could not be resized.
- New start in both tools: Manila folder, a short tab on the left and a wide body.

**How it works**

- A template spec, stored like a skin's: its type, the canvas (pieces, boxes, frames), its look tokens and the buyer's entries. Saved on the buyer's account with the skin.
- The output is plain HTML and CSS, scoped by a class prefix, wrapped in `[dohtml]` for posts. The canvas prints as a CSS grid with the same rules as the Skin Builder's canvases. On phones, pieces stack in reading order.
- The Jcink post checks, the macro checks and the contrast advice run on every output.
- The free Lite Edits stay as they are. The maker is the paid tool beside them.

**Milestones**

- [ ] TM1: split the six post templates into pieces, so a free template can be the start. Moved last (2026-12-10): the blank maker ships first, and it needs no screenshot matching. First step done 2026-12-10: starting layouts (post, face claims, directory, guidebook, rules) built from our own pieces, `STARTERS` and `starterTemplate` in `src/maker/spec.ts`, buttons under "Or start from a layout". Free template starts done 2026-12-10: the six post templates (Mistletoe, Jinglehoof, Hearthside, Afterhours, Field Log, Parlour) under "Or start from a free post template". Each keeps its template's colors and fonts (from its variable block and `lite.json`) and its layout, built from the maker's own pieces (`FREE` in `src/maker/spec.ts`). Jinglehoof uses Nunito for names, since Fredoka is not in `library/fonts.json`. Not built: drawn decorations (sprig, antlers, lights), which the buyer can draw with Your own shape. Page templates (face claims, directories, guidebooks, rules) start from the layouts above.
- [x] TM2: the template spec and renderer (`src/maker/spec.ts`).
- [x] TM3: the maker page (`/templates/maker/`, `src/maker/client.ts`). Built as its own page, so it can release before the Skin Builder. The template shows on its own stage, at post or page width, not inside a sample post yet.
- [x] TM4: list boxes, the entries table, pasted lists, search box and group buttons.
- [x] TM5: blank start: Post or Page, empty canvas, boxes, every type's pieces in the drawer.
- [ ] TM6: Match my skin (done), saving to the account (done), linking the maker page from Free templates and the Skin Builder (waits for Tracey, not before Stripe, 2026-12-20), the install guide paste spots (waits for the paid package to list templates). Payment gates ($5 and $8) wait for checkout (Phase 4).

**Progress (template maker)**

- 2026-12-10: first version built, TM2 to TM5. How it works:
  - `src/maker/spec.ts` (browser safe, no zod): `TemplateSpec { v, kind: post|page, name, look, items }`. Items sit on a 24 column grid with 8 px rows that grow with their words. Boxes (`box`, `listbox`) are drawn under the rest. A piece rides the smallest box that holds its frame (`parentsOf`), prints inside it, and moves with it (`setFrame`). `checkTemplate` checks everything: colors #rrggbb, fonts from `library/fonts.json`, https pictures, safe links, frames on the grid, list entries. `printTemplate` prints the code: a `<style>` block scoped by `mwt-<name>`, the HTML, and a small script only when a list has a search box or group buttons. Posts are wrapped in `[dohtml]`. Boxes use CSS subgrid, so pieces inside line up with the page grid. A list box prints one entry per row of the entries table, 1 to 4 side by side. Under 640 px everything stacks in reading order. Every output ends with a small "made with MuseWith" link, like the free templates. Decided (Tracey, 2026-12-10): free use always keeps it. Paid output may turn it off, built with checkout in Phase 4.
  - `PIECES` is the drawer: Basics, Posts, Lists and face claims, Guidebooks and rules. Every piece drops anywhere. Search box and group buttons never go inside a list.
  - `src/maker/client.ts`: the page. The template draws in a shadow root with the same code the buyer copies, plus edit marks. Click to pick, drag to move, the corner dot resizes, arrows move, Shift and arrows resize, Delete removes, Ctrl+Z and Ctrl+Y, Ctrl+D copies. Side panel: words, picture and link addresses, color, font, size, line up, bold, italic, capitals, exact position, box fill, border, corners, shadow, background picture, Draw my own shape (the SH3 editor), the list's entries table and Paste a list. Look: name, six colors, heading and text fonts, text size, box corners. See it as it will look, Phone width, Get the code (with Jcink's smiley and symbol warnings from `jcinkProblems`), Copy, Download. The draft is kept in the browser (`musewith-maker-draft`).
  - Page source `scripts/site-pages/maker.html`, noindex, not linked yet. `scripts/build-template-pages.ts` bundles `site/templates/maker/maker.js`. It wipes `site/templates/` first, so run `scripts/build-site.ts` after it. Styles: `site/style.css`, "Template maker".
  - Tests: `src/test/maker.test.ts`. Browser check: `npx tsx scripts/e2e-maker.ts` (passes).
  - 2026-12-10, TM6 part: Match my skin (`lookFromSkin` in `src/maker/spec.ts`) reads the Skin Builder draft in the same browser (`musewith-preview-draft`) and takes its opening theme's colors, fonts and text size. The button shows only when a draft exists. Saving: Worker routes `/api/made` (GET list, POST save, GET and DELETE by id), table `made_templates`, checked with `checkTemplate`, 25 per member, removed with the account. The page shows Log in, or Save to my account, Open and Delete. The Worker routes typecheck but were not run under `wrangler dev` yet: test them there before release. Privacy policy updated (effective 2026-12-10).
  - Starting layouts added 2026-12-10 (TM1 first step).
  - Free post template starts added 2026-12-10.
  - Post templates show inside a plain sample post in "See it as it will look" (2026-12-10, `POST_CSS` and `inPost` in `src/maker/client.ts`): a neutral mini profile beside the post, stacked at phone width. Editing stays on the bare template.
  - Next: the install guide paste spots, then link the page from Free templates when Tracey says so (2026-12-10: wait until she has tested it).
- 2026-12-20: Sort menu (`sort`) and Tabs (`tabs`) built in `src/maker/spec.ts` and the maker card (`src/maker/client.ts`). Both stay outside list boxes, like search and group buttons. Sort options come from the words pieces in list boxes. Sort reads the matching piece's `textContent`. Tabs read the first `data-mw-text` piece's `textContent` in each entry, add roles, aria labels and arrow key steps, and set `.mwt-...-tabbed` so the list shows one entry in one column. The script reads only the printed page, with no fetch or board reads. Tests in `src/test/maker.test.ts` run the printed script in jsdom for sort, search, group buttons and tabs. Fixed the search selector so the printed style and script hit only the input, not its wrapper.
- 2026-12-20: audit fixes, all before release. List tools are scoped to the nearest list box, with per-list Search, Sort (A to Z or Z to A, numbers compared as numbers), Group buttons and Tabs. Copy box copies a box with its pieces, frames shifted under it and list entries remapped to the copied pieces (`copyItem`). The copy sits under the original, or below everything when that spot is taken, so it never lands on a list tool below its list box. The side panel keeps focus when it redraws, and words and list entries update the page while typing (one Undo step per edit). Dragging marks the box a piece will join and says so. A piece that leaves a list box with typed entries gets a note. The entries table has a wide window (`Open in a wide window`, first 50 rows) for many columns, with wider inputs in the side panel. Phone width is fenced as a preview, and the page and narrow screens say layout editing needs a computer. The maker page says what it makes and how to paste both template types. (Linking and indexing it were undone before the merge: Tracey, 2026-12-20, not before Stripe.) The look preview now runs the list script against the shadow root, so Search, Sort, Group buttons and Tabs work there. Verified 2026-12-20: `src/test/maker.test.ts` 16 tests pass, typecheck clean, site build clean, a real browser pass in the preview browser (drag, turn, list fill, code, live words with focus kept, tabs and sort in the look preview, wide window, box copy, leave-list warning, phone note), and `/api/made` list, save, open, update, delete, bad-spec 400 and cross-origin 403 under `wrangler dev --local` with a temp D1. `scripts/e2e-maker.ts` was updated for the new checks but could not run in this VM because the Playwright browser lacks system libraries. Still open: install guide paste spots and payment gates, then Tracey's real-board paste test.
- 2026-12-20, second pass: list widget words are the buyer's (`Item.text` on Search, Sort, Group buttons and Tabs). Search uses the words as its placeholder and aria-label (default "Search"). Sort's first option defaults to "List order". Group buttons' first button defaults to "All". Tabs' fallback prefix defaults to "Tab", with the entry number after it. Blank words keep the defaults. Styling is no longer only shared roles: any non-box, non-button piece gets Fill, Gradient to, Gradient angle, Corners, Padding, Line height (100 to 240%) and Letter spacing (-1 to 10 px) in the side panel. Boxes and buttons get fill gradients (`BoxStyle.gradTo` and `gradAngle`). `checkTemplate` checks all of it. Verified 2026-12-20: `src/test/maker.test.ts` 18 tests pass, typecheck clean, site build clean, and a real browser check in the preview browser confirmed the widget words, the computed gradients, padding, corners, line height and letter spacing in the look preview, and the printed code.
- 2026-12-20, third pass: Sort option names are the buyer's too. Each words piece in the nearest list box gets an option words field on the Sort card (`Item.sortNames`, keyed by piece kind). Blank or the piece name keeps the default label, and the option value stays the piece kind, so sorting still reads the piece. Buyer words also take inline `**bold**`, `*italic*` and `***both***` marks. The printer escapes all words first, then turns only those marks into `strong` and `em`, so no other HTML gets through. Inputs, option labels and data attributes stay plain text. Verified 2026-12-20: `src/test/maker.test.ts` 20 tests pass and typecheck is clean.
- 2026-12-20, fourth pass: the follow-up list (items 2 to 10). Item 1, the real Jcink paste test and install guide paste spots, stays open. No new link to the maker from Free templates or the Skin Builder was added, at Tracey's request. Template files: Save a template file and Open a template file (JSON, checked by `checkTemplate`) on the start panel and the maker bar. Wide entries window: search, pages of 50 with Show 50 more, a Copy button on each row, and spreadsheet file import (CSV, TSV or TXT, quoted cells, header by column name even reordered or partial). `pasteEntries` reads tab, comma or pipe. All 13 live page templates are free page starts (`FREE` in `src/maker/spec.ts`, kind page). Fonts missing from `library/fonts.json` use the closest one. Up to 12 local copies stay in this browser (`musewith-maker-copies`), and New saves a copy first. Undo and Redo steps (25) stay across reloads (`musewith-maker-history`). Copy look and Paste look (`itemLook` and `applyLook`) carry fill, border, corners, shadow and words style, and never copy a box's picture or shape. Shift or Ctrl click selects more than one piece and opens the Line up card (`alignItems`: edges, centers, match width or height, space across or down, same box only). Any non-box, non-button piece gets Border and Shadow (`st.border`, `borderW`, `shadow`). Buttons get Hover fill and Hover words (`st.hoverBg`, `hoverColor`) on hover and keyboard focus. Sort options are keyed by piece id, so two pieces of the same kind each get an option, with Text 1 and Text 2 defaults. Old saves keyed by piece kind still open. The Advice card (`designAdvice`) flags low contrast under WCAG AA, gradient ends included, and long words that will break across lines. Printed CSS adds `overflow-wrap: anywhere`. Page templates show inside a neutral sample Webpage Maker page frame when the buyer looks at them, and Test with long words fills three sample entries per list for display only (`withTestEntries`). Verified 2026-12-20: `src/test/maker.test.ts` 25 tests pass, typecheck clean, site build clean, and a preview browser pass covered the 13 free page starts, page sample frame, test words, wide window search and row copy and paging (50 of 58 then Show 50 more), spreadsheet file import (a partial header left other columns empty), Shift click multi-select with Line up left, Copy look and Paste look, Border and Shadow controls, undo and redo after reload, local save, New and open, file export name, file import, and button hover controls, with no page errors.

- 2026-12-20, fifth pass: border color and line type. Borders on non-box pieces (`PieceStyle.border`, `borderStyle`) and on boxes and buttons (`BoxStyle.line`, `lineStyle`) take a theme color or any `#rrggbb` color. `BORDER_STYLES` offers solid, dashed, dotted, double, groove, ridge, inset and outset. Missing `borderStyle` or `lineStyle` means solid, so old saves open as they were. `checkTemplate` rejects other colors and line types. Printed CSS prints a custom color as written and a theme color as its variable. The maker's Border menu adds Custom color, which shows a color picker. Copy look and Paste look carry the line type between pieces and boxes. Tests: `src/test/maker.test.ts` 26 tests.

## Order

1. Canvas leftovers merged (done first, 2026-12-10).
2. SH1 to SH4: the shape creator.
3. TM1 to TM6.

## Tracey's answers (2026-12-10)

1. Shape creator first, then the template maker. Keep token use low while building.
2. A blank page starts with a choice: Post (fits inside a post, about 600 px wide) or Page (a full Webpage Maker page).
3. List entries are typed or pasted by the buyer for now. Many scripts already automate member lists and face claims. A MuseWith script for that comes at the end of the project.

## Tracey's test notes, 2026-12-10

- Sizes show in pixels (Width, Height), snapped to the grid: a column across, 8 px down. Across and Down are gone, since dragging places a piece. Arrow keys still move a picked piece, Shift with an arrow sizes it.
- The picked piece has a toolbar above it: turn left, turn right, a turn grip to drag (5 degree steps, Shift for 1), bring forward, send back, copy and remove. Every piece turns as a whole with CSS (`turn`, -180 to 180) and sits on a layer (`layer`, -10 to 10). The shape editor's point Turn row is hidden in the maker, since turning the points squeezed the shape into its box.
- A picture let go over a shape piece fills it: the picture takes the shape's place, size, turn and layer, the drawn shape frames it, and the shape piece goes. The picture's card keeps the shape editor, so the shape can be changed or taken off.
