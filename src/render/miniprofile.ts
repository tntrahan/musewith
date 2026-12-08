// Mini profile on a toggle (post row option "miniprofile", library part 8). base.js adds a
// button to the top of each mini profile and sets mw-mp-shut while it is closed. This CSS
// prints only in skins that pick "collapsible" or "toggle", so every other skin stays as it was.
export const MINIPROFILE_CSS = `/* Mini profile on a toggle: the button and the closed state. */
.mw-mp-toggle {
  display: block;
  width: 100%;
  margin: 0 0 6px;
  padding: 4px 8px;
  border: 1px solid var(--color-primary);
  border-radius: 4px;
  background: transparent;
  color: var(--color-primary);
  font-family: var(--font-body);
  font-size: 13px;
  line-height: 1.3;
  cursor: pointer;
}

.mw-mp-toggle:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.mw-box-miniprofile.mw-mp-shut > :not(.mw-mp-toggle) {
  display: none !important;
}

.mw-box-miniprofile.mw-mp-shut > .mw-mp-toggle {
  margin-bottom: 0;
}
`;

export const usesMiniToggle = (bodyClasses: string[]): boolean =>
  bodyClasses.includes("mw-postrow-miniprofile-collapsible") || bodyClasses.includes("mw-postrow-miniprofile-toggle");
