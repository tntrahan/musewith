// The editor's one way to change a skin (editor rebuild, plan section 3 "The page side").
// Layout changes come in as an Edit and go through applyEdit, one history step each. The
// panel's look controls change the spec through look(), where quick steps from one control
// merge into one step. A refused edit leaves no trace. Runs in the browser: no zod.

import type { ThemeSpec } from "../spec/schema";
import type { LibraryIndex } from "../spec/arrangement";
import { applyEdit, type Edit, type EditResult } from "./edits";
import { History } from "./history";

export type ChangeWhy = "edit" | "look" | "undo" | "redo" | "load";

export class EditorSession {
  private current: ThemeSpec;
  private readonly history = new History<ThemeSpec>();

  constructor(
    private readonly lib: LibraryIndex,
    spec: ThemeSpec,
    private readonly onChange: (spec: ThemeSpec, why: ChangeWhy) => void = () => {},
  ) {
    this.current = structuredClone(spec);
  }

  spec(): ThemeSpec {
    return this.current;
  }

  // A layout change. On success the spec is replaced and one history step is kept.
  dispatch(edit: Edit): EditResult<ThemeSpec> {
    const r = applyEdit(this.current, edit, this.lib);
    if (!r.ok) return r;
    this.history.record(this.current);
    this.current = r.spec;
    this.onChange(this.current, "edit");
    return r;
  }

  // A change that belongs to the last step (a canvas's words growing after it): no step of its own.
  amend(edit: Edit): void {
    const r = applyEdit(this.current, edit, this.lib);
    if (!r.ok || JSON.stringify(r.spec) === JSON.stringify(this.current)) return;
    this.current = r.spec;
    this.onChange(this.current, "edit");
  }

  // A look change from the panel. fn changes the spec in place. key names the control.
  look(key: string, fn: (spec: ThemeSpec) => void): void {
    const before = JSON.stringify(this.current);
    fn(this.current);
    if (JSON.stringify(this.current) === before) return;
    this.history.record(JSON.parse(before) as ThemeSpec, key);
    this.onChange(this.current, "look");
  }

  // Replaces the whole spec (a saved skin opened, Back to saved). Undo brings the old one back
  // unless fresh is set.
  load(spec: ThemeSpec, fresh = false): void {
    if (fresh) this.history.clear();
    else this.history.record(this.current);
    this.current = structuredClone(spec);
    this.onChange(this.current, "load");
  }

  undo(): void {
    const prev = this.history.undo(this.current);
    if (!prev) return;
    this.current = prev;
    this.onChange(this.current, "undo");
  }

  redo(): void {
    const next = this.history.redo(this.current);
    if (!next) return;
    this.current = next;
    this.onChange(this.current, "redo");
  }

  canUndo(): boolean {
    return this.history.canUndo();
  }
  canRedo(): boolean {
    return this.history.canRedo();
  }
}
