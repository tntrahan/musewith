// Selection rules for the preview frame (free placement plan, section 5.5). Pure: the frame
// builds a SelectTree from the page and feeds events in, this file says what is selected next.
// Hover never changes the selection. A click selects. Escape steps out to the parent, and at
// the top clears. Tab and Shift Tab step through siblings, Enter goes to the first child.
// A click on empty page clears. A redraw keeps the selection while it still exists.
// Runs in the browser: no zod, no Node imports.

import type { PieceRef } from "../edits";

// An element by its address, or a piece by where it sits. A piece root is selected as a piece.
export type SelectRef = { address: string } | { piece: PieceRef };

export interface SelectState {
  selected: SelectRef | null;
}

export type SelectEvent =
  | { t: "click"; target: SelectRef | null } // null: empty page
  | { t: "escape" }
  | { t: "tab" }
  | { t: "shiftTab" }
  | { t: "enter" }
  | { t: "background" }
  | { t: "redraw" }; // a new frame: drop the selection if it is gone

// What the frame knows about the page's selectable things. parent(null) is never asked:
// the top level's members are children(null).
export interface SelectTree {
  parent(r: SelectRef): SelectRef | null;
  children(r: SelectRef | null): SelectRef[];
  exists(r: SelectRef): boolean;
  locked(r: SelectRef): boolean;
}

export const refKey = (r: SelectRef | null): string =>
  !r ? "" : "address" in r ? `a:${r.address}` : `p:${r.piece.section}/${r.piece.slot}/${r.piece.id}`;

export const sameRef = (a: SelectRef | null, b: SelectRef | null): boolean => refKey(a) === refKey(b);

// The nearest thing at or around r that may be selected.
function unlocked(tree: SelectTree, r: SelectRef | null): SelectRef | null {
  let at = r;
  for (let i = 0; at && i < 64; i++) {
    if (tree.exists(at) && !tree.locked(at)) return at;
    at = tree.parent(at);
  }
  return null;
}

function sibling(tree: SelectTree, r: SelectRef | null, step: 1 | -1): SelectRef | null {
  const list = tree.children(r ? tree.parent(r) : null).filter((x) => !tree.locked(x));
  if (!list.length) return r;
  if (!r) return step === 1 ? list[0]! : list[list.length - 1]!;
  const i = list.findIndex((x) => sameRef(x, r));
  if (i < 0) return list[0]!;
  return list[(i + step + list.length) % list.length]!;
}

export function nextSelection(state: SelectState, e: SelectEvent, tree: SelectTree): SelectState {
  const cur = state.selected && tree.exists(state.selected) ? state.selected : null;
  switch (e.t) {
    case "click":
      return { selected: unlocked(tree, e.target) };
    case "background":
      return { selected: null };
    case "escape":
      return { selected: cur ? unlocked(tree, tree.parent(cur)) : null };
    case "tab":
      return { selected: sibling(tree, cur, 1) };
    case "shiftTab":
      return { selected: sibling(tree, cur, -1) };
    case "enter": {
      if (!cur) return { selected: null };
      const first = tree.children(cur).find((x) => !tree.locked(x));
      return { selected: first ?? cur };
    }
    case "redraw":
      return { selected: cur };
  }
}
