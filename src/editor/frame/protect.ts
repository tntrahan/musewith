// The preview's speed bumps (CLAUDE.md section 7): right-click, copy, cut and dragging page
// content are blocked. Dev tools are never blocked. Undo and Redo keys, and Escape, pressed
// while the preview has focus go to the page.

export function startProtect(doc: Document, key: (k: { key: string; ctrl: boolean; meta: boolean; shift: boolean }) => void): void {
  for (const t of ["contextmenu", "copy", "cut", "dragstart"]) doc.addEventListener(t, (e) => e.preventDefault(), true);
  doc.addEventListener(
    "keydown",
    (e) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && (k === "z" || k === "y")) {
        e.preventDefault();
        key({ key: e.key, ctrl: e.ctrlKey, meta: e.metaKey, shift: e.shiftKey });
      } else if (e.key === "Escape") key({ key: "Escape", ctrl: false, meta: false, shift: false });
    },
    true,
  );
}
