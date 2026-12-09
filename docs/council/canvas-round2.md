Round 2. You reviewed my canvas plan and asked for four changes: fix row coupling, panels carry what sits on them, a hierarchy-aware phone order, and rules against aspect distortion between 1280 and 768 px. You also asked for content-based least widths, no clipping of dropdowns, and four more scenarios.

What I changed (all in the plan below): rows are fixed at 8 px and the builder fits each text piece's height to its words as part of each edit, with reserved room for words that only appear on the live board. Pictures keep their ratio with aspect-ratio, and the canvas never grows past its design width. Least width comes from the longest word measured in its font. Panels carry pieces wholly inside them, worked out at the start of each drag. Phones stack a panel, then its pieces, then the rest. No overflow: hidden anywhere, isolation on the canvas, open menus on a layer above. Scenarios C8 to C11 added.

Review the revised plan. Same verdict line at the end.

{{file:docs/editor-plan-canvas.md}}
