# Plan: ornament stamps (draft, 2026-12-10)

Tracey's decision (R12, 2026-12-10): each part of each ornament becomes a stamp with free
placement, so buyers mix and match parts across families.

## What a stamp is

A stamp is a piece on any canvas (header, menu, every card zone). It draws one ornament part as a
single-color mask, like the ornaments do now (`library/base/ornament.css`), so it follows every
theme.

Today each family builds three motifs in `src/render/ornaments.ts`: a divider (two arms and a
centerpiece), a mark and a corner. Split into parts, that gives four stamps:

| Stamp | From | Choices |
| --- | --- | --- |
| Line arm | one arm of the divider, with its own little details | flip (left or right) |
| Centerpiece | the middle of the divider | none |
| Mark | the glyph beside headings | none |
| Corner | the corner flourish | turn to any of the 4 corners |

Every stamp has the same settings:
- Family: the skin's own (the default) or any family, so a Celestial star can sit on a Deco line.
- Design: the skin's own seed, or another design (the "another design" button the Ornaments group has now).
- Detail: the skin's own ornate level, or its own.
- Color: a skin color role (accent by default), never a typed hex, so themes keep working.

Size comes from its frame, like any canvas piece. The stamp keeps its shape (a ratio, like pictures).

## How it is built

- S1. `src/render/ornaments.ts` builds parts, not whole motifs: `ornamentPart(family, seed, ornate, part)` returns one SVG. The old divider is the arm, the centerpiece and the mirrored arm drawn together, so the skins that use ornament spots today print byte for byte the same (golden fingerprints).
- S2. Stamp blocks (`library/blocks/orn-*`), kinds `ornline`, `orncenter`, `ornmark`, `orncorner`. Each prints `<span class="mw-stamp" aria-hidden="true">` with its mask as an inline style. Scope: every template, since a stamp holds no macros. A stamp's settings are piece settings, checked like the rest.
- S3. Add pieces gets an Ornaments group that shows each family's parts. The Style card gets the stamp's settings. Phones show stamps and let buyers restyle them (R8).
- S4. Scenarios (drag a stamp from Add pieces onto a post card, turn a corner, mix two families on one header) and the gallery's ornament check on stamps.

The automatic ornament spots (header divider, heading dividers, post dividers, marks, card
corners) stay as they are. Stamps add to them.

## Open questions for Tracey

1. Should the automatic ornament spots stay beside stamps? Recommended: yes. Buyers who don't want to place stamps keep today's easy picks.
2. Should a stamp's color be any skin color, or the ornament color only? Recommended: any skin color role, picked from the same list as text and borders.
3. Should the line arm also stretch to any length? Recommended: yes, the arm's line stretches with its frame and its details keep their size.
