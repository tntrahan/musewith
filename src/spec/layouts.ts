// The starting grid of every slot (free placement F3, R1): library/layouts.json, measured at
// library build time by scripts/slot-layout.ts and committed. The first drop into a flow box
// turns it into a grid from this layout, so the page looks the same right after the drop.
// Never measured at run time. Runs in the browser: no zod, no Node imports.

import type { GridCell } from "./sections";

export interface SlotLayout {
  cols: number;
  rows: number;
  cells: Record<string, GridCell>; // by kind
}

export type Layouts = Record<string, SlotLayout>; // "<part id>/<slot>"

export const layoutKey = (part: string, slot: string): string => `${part}/${slot}`;

// A layout from the slot's axis alone: side by side sharing 12 columns (wrapping every 12), or
// one full-width row each. For slots the build could not measure, and kinds a layout lacks.
export function axisLayout(kinds: readonly string[], axis: "row" | "column", cols = 12): SlotLayout {
  const cells: Record<string, GridCell> = {};
  if (axis === "column") kinds.forEach((k, i) => (cells[k] = { c: 1, w: cols, r: i + 1, h: 1 }));
  else
    for (let start = 0, r = 1; start < kinds.length; start += cols, r++) {
      const chunk = kinds.slice(start, start + cols);
      const w = Math.floor(cols / chunk.length);
      let c = 1;
      chunk.forEach((k, i) => {
        const width = i === chunk.length - 1 ? cols - c + 1 : w;
        cells[k] = { c, w: width, r, h: 1 };
        c += width;
      });
    }
  const rows = Object.values(cells).reduce((m, x) => Math.max(m, x.r + x.h - 1), 1);
  return { cols, rows, cells };
}
