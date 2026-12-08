// Ad safety for page regions (free placement plan 5.6, F6). Jcink's terms forbid moving,
// covering or resizing its ad (CLAUDE.md section 10). Whatever the page plan, the wrapper must
// keep Jcink's order: the ad once, before the board, the copyright after the board. Container
// rules from the plan (`.mw-c-*`) may size and align a container, never lift it out of the page
// flow, turn it, or throw a shadow past 16 px. Hard: runs on every order.
import type { CheckIssue } from "./balance";

export const AD_CLEAR_PX = 16;

export function checkAdSafety(wrapper: string, css: string): CheckIssue[] {
  const out: CheckIssue[] = [];
  const hard = (message: string): CheckIssue => ({ check: "ad-safety", severity: "hard", message });
  const count = (s: string) => wrapper.split(s).length - 1;
  if (count("<% BOARD HEADER %>") !== 1) out.push(hard("The wrapper must hold Jcink's ad tag exactly once"));
  const ad = wrapper.indexOf("<% BOARD HEADER %>");
  const board = wrapper.indexOf("<% BOARD %>");
  const copyright = wrapper.indexOf("<% COPYRIGHT %>");
  if (ad < 0 || board < 0 || copyright < 0 || !(ad < board && board < copyright)) out.push(hard("The ad, the board and the copyright must stay in Jcink's order"));
  // Every rule naming a container, from the plan's CSS.
  for (const m of css.matchAll(/([^{}]*\.mw-c-[\w-]+[^{}]*)\{([^}]*)\}/g)) {
    const body = m[2]!;
    if (/position\s*:\s*(fixed|absolute|sticky)/.test(body)) out.push(hard(`A container may not leave the page flow (${m[1]!.trim()})`));
    if (/(transform|rotate)\s*:/.test(body)) out.push(hard(`A container may not turn (${m[1]!.trim()})`));
    for (const s of body.matchAll(/box-shadow\s*:\s*([^;]+)/g)) {
      const reach = s[1]!.split(",").map((one) => one.replace(/#[\da-f]+|\w+\([^)]*\)/gi, "").match(/-?\d+(?:\.\d+)?(?:px)?/g)?.map((n) => Math.abs(parseFloat(n))) ?? []).map((n) => Math.max(n[0] ?? 0, n[1] ?? 0) + (n[2] ?? 0) + (n[3] ?? 0));
      if (Math.max(0, ...reach) > AD_CLEAR_PX) out.push(hard(`A container's shadow reaches past ${AD_CLEAR_PX} px (${m[1]!.trim()})`));
    }
  }
  return out;
}
