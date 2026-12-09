Context: MuseWith is a skin builder for Jcink, a hosted forum platform. Buyers arrange a skin in a live preview and buy the result as Jcink templates (HTML with macros, CSS, a little JS). The preview and the paid skin use the same renderer. The editor is TypeScript in the browser. Buyers are roleplay forum admins with no coding skills.

The owner tested the drag and drop editor and it failed: an image frame dropped into a narrow side box shrank to a sliver and could not be enlarged, and the board name, once moved, wrapped to one letter per line. Free placement has failed several times. The current model is boxes inside boxes: each header part has slots (a name panel, a box left of it, a box right of it), each with its own 12-column grid, and a piece's size is a number of columns of whatever box holds it.

Below is my plan to replace that with one canvas per area, like Wix Studio and Squarespace's Fluid Engine. Review it. I want to know:
1. Will this model actually give true free placement that a non-coder finds natural? What will still feel broken?
2. Rendering: is a 48-column CSS grid with 8 px rows that grow with content (minmax) the right choice over absolute positioning? What breaks when words grow, fonts change, or the screen is narrower than when the layout was made?
3. Responsive behavior between desktop (1280 px) and tablet (768 px), and phone stacking. Is "stack in reading order" enough?
4. Migration and risk: anything in the plan that will bite us later?
5. Anything missing from the acceptance scenarios.

The plan:

{{file:docs/editor-plan-canvas.md}}
