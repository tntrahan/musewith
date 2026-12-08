// Undo and redo for the editor (editor rebuild, plan section 3 "The page side").
// Keeps whole specs as JSON text, at most 60 steps. Layout edits are one step each. Look
// changes from one control within 700 ms merge into one step. A refused edit never reaches it.
// Runs in the browser: no zod, no Node imports.

export const HISTORY_MAX = 60;
export const MERGE_MS = 700;

export class History<S> {
  private past: string[] = [];
  private future: string[] = [];
  private lastKey: string | null = null;
  private lastAt = 0;

  // Call with the spec as it was before a change. key: a look control's name, so quick steps
  // from it merge. Leave it out for layout edits.
  record(before: S, key?: string, now = Date.now()): void {
    const merge = key !== undefined && key === this.lastKey && now - this.lastAt < MERGE_MS && this.past.length > 0;
    if (!merge) {
      this.past.push(JSON.stringify(before));
      if (this.past.length > HISTORY_MAX) this.past.shift();
    }
    this.future = [];
    this.lastKey = key ?? null;
    this.lastAt = now;
  }

  undo(current: S): S | null {
    const prev = this.past.pop();
    if (prev === undefined) return null;
    this.future.push(JSON.stringify(current));
    this.lastKey = null;
    return JSON.parse(prev) as S;
  }

  redo(current: S): S | null {
    const next = this.future.pop();
    if (next === undefined) return null;
    this.past.push(JSON.stringify(current));
    this.lastKey = null;
    return JSON.parse(next) as S;
  }

  canUndo(): boolean {
    return this.past.length > 0;
  }
  canRedo(): boolean {
    return this.future.length > 0;
  }
  clear(): void {
    this.past = [];
    this.future = [];
    this.lastKey = null;
  }
}
