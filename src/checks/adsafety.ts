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

// The ad and copyright guard (F7): an element that holds Jcink's ad or copyright may take any
// look, but nothing that could hide, fade, blur, tilt, cut or shrink what it holds. The paid
// wrapper keeps a styled element's address, so the elements around each tag are known.
const VOID_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
export function guardedElements(wrapper: string): Set<string> {
  const out = new Set<string>();
  const stack: { tag: string; address?: string }[] = [];
  const html = wrapper.replace(/<!--[\s\S]*?-->/g, "");
  for (const m of html.matchAll(/<% (BOARD HEADER|COPYRIGHT) %>|<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g)) {
    if (m[1]) {
      for (const s of stack) if (s.address) out.add(s.address);
      continue;
    }
    const tag = m[3]!.toLowerCase();
    if (m[2]) {
      const at = stack.map((s) => s.tag).lastIndexOf(tag);
      if (at >= 0) stack.length = at;
    } else if (!VOID_TAGS.has(tag) && !/\/\s*$/.test(m[4]!)) stack.push({ tag, address: /data-mw-el="([^"]+)"/.exec(m[4]!)?.[1] });
  }
  return out;
}

type Guarded = { hide?: boolean; opacity?: number; effects?: { blur?: number; rotate?: number }; edge?: unknown; shape?: unknown; ratio?: string; box?: { h?: unknown } };
export function checkElementGuard(wrapper: string, elements: Record<string, Guarded> | undefined): CheckIssue[] {
  const out: CheckIssue[] = [];
  for (const a of guardedElements(wrapper)) {
    const s = elements?.[a];
    if (!s) continue;
    const bad = [
      s.hide && "hidden",
      s.opacity !== undefined && s.opacity < 1 && "faded",
      s.effects?.blur && "blurred",
      s.effects?.rotate && "tilted",
      s.edge && "given a shaped edge",
      s.shape && "given a custom shape",
      s.ratio && "given a picture shape",
      s.box?.h !== undefined && s.box.h !== "auto" && "given a fixed height",
    ].filter(Boolean);
    if (bad.length) out.push({ check: "ad-safety", severity: "hard", message: `${a} holds Jcink's ad or copyright, so it can't be ${bad.join(", ")}` });
  }
  return out;
}
