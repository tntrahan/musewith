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

## L1 detail: navigation (agreed in council, 2026-12-09)

- **L1a** gives the eight top bars a canvas (Foundation, Centered, Two rows, Bookmark ribbons,
  Dropdown menus, Tabbed panels, Jcink, No navigation). **L1b** gives the sidebar and the icon rail
  a canvas of 12 columns (a `cols` field on the canvas). A piece moving from 48 columns to 12 takes
  a scaled width, clamped as in item 4 of "Card canvases".
- **Members and guests.** A piece may carry `who: "member" | "guest"` (unset: everyone). Pieces
  from member slots start as member, from guest slots as guest. The class never goes on the piece:
  it prints inside one grid item `<div class="mw-cv-who m-<!-- |g_id| -->">` (or `g-…` with
  `style="display: none;"`), and keeps its own display inside it. Carry wrappers drop `m-`, `g-`,
  `acp-` and `mcp-` classes, since the who wrapper does that job. Staff links keep their own class
  on the who wrapper and count as member pieces.
- **Height per viewer.** The canvas carries `data-mw-g="<!-- |g_id| -->"`. The renderer prints
  `--mw-rows` from what members see and `[data-mw-g="2"] { --mw-rows: <n> }` from what guests
  see. Push down and the editor's canvas height use the view on screen. Overlap checks, layers and
  the dimmed layer buttons count only pieces the same viewer sees. The card has "Shows to:
  everyone, members, guests".
- **Phone menus** are filled from the canvas: every link, welcome, search and switch piece the
  menu shows, in phone order, with its who wrapper, skipping pieces hidden on phones. A part that
  hides its bar on phones still hides it.
- **The breadcrumb** (`<% NAVIGATION %>`) stays outside the canvas, under the bar. Not a piece.
- **Menus that open** (dropdowns, tabs, the account menu): the opener is one piece. The links it
  opens stay one list box in `spec.layout.boxes`, as Foundation's Quick Links on the header. Its
  card edits the list, and a drag moves an item between the list and the canvas, keeping its id.
- Starting frames are measured in the member view and the guest view. Pieces move between the
  header and navigation canvases both ways. Golden stays byte for byte until a buyer's first edit.
- Scenarios (N1 to N8, `scripts/e2e/scenarios-nav.ts`): drag a link keeps its size; a link from
  the bar onto the header and back; guest pieces share cells with member pieces; a guest bar is no
  taller than its lowest guest piece; the phone menu follows an added, deleted and renamed link at
  375 px as member and guest; a dropdown item dragged onto the bar and back; the breadcrumb stays
  under the bar; Undo restores everything.
