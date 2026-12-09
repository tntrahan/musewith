// Puts a preview page together in the buyer's browser (CLAUDE.md section 7).
// Input: the buyer's theme spec and the pack pieces for the picked parts (src/preview/pack.ts).
// It uses the paid skin's own code for everything that depends on the buyer's choices:
// skinFrame for the stylesheet, body classes and scripts, and fillTemplate for the parts'
// placeholders. src/test/preview.test.ts checks the result matches the paid skin on the
// mock board, page by page.

import { renderPick } from "../spec/arrangement";
import { stripIcons } from "../render/menu-icons";
import { LAYOUT_SECTIONS, type LayoutSection } from "../spec/sections";
import type { ThemeSpec } from "../spec/schema";
import { pageSlots, skinFrame, withBoxSlots } from "../render/frame";
import { boxSource } from "../spec/page";
import { fillTemplate } from "../render/template";
import { expandSlots, partCss, pickSlots } from "../render/blocks";
import { swapButtons } from "../render/buttons";
import { keepMarks } from "../render/elements";
import { boxesWithCanvases, applyBoxes } from "../render/boxes";
import { usedElements } from "../render/element-style";
import type { CheckIssue } from "../checks/balance";
import type { Pack, PackBlocks, PackPart, PreviewPage } from "./pack";

export interface ComposeInput {
  base: Pack["base"];
  page: Pack["pages"][PreviewPage];
  // At least the parts the spec picks, by id.
  parts: Record<string, PackPart>;
  // Every library block (pack/blocks.json), for pieces from other parts (F4).
  blocks?: PackBlocks;
}

export interface ComposeOptions {
  theme?: "light" | "dark";
  // An extra theme on screen (part 11), 1 for the first. Its base theme goes in theme.
  extra?: number;
  // Move mode: mark each slot piece with data-mw-piece, so the buyer can drag it.
  markPieces?: boolean;
  // Style mode: keep every element's address (data-mw-el), so the buyer can pick any element.
  // Otherwise only the ones the buyer used stay, exactly as in the paid skin.
  inspect?: boolean;
}

// The spec must already be parsed with parseThemeSpec (defaults filled in). The browser gets
// specs parsed at build time, so it never loads the schema library (zod).
export function composePreview(spec: ThemeSpec, data: ComposeInput, pageId: PreviewPage, options: ComposeOptions = {}): { html: string; issues: CheckIssue[] } {
  const chosen = {} as Record<LayoutSection, PackPart>;
  for (const section of LAYOUT_SECTIONS) {
    const id = spec.parts[section].part;
    const part = data.parts[id];
    if (!part) throw new Error(`Preview data for ${id} is not loaded`);
    if (part.manifest.section !== section) throw new Error(`${id} is a ${part.manifest.section} part, not ${section}`);
    chosen[section] = part;
  }
  // Buyer boxes are slots of the header pick, printed at the end of its wrapper (S32).
  const plan = spec.layout?.page;
  const boxTail = boxSource(plan);
  if (boxTail) chosen.header = { ...chosen.header, manifest: withBoxSlots(chosen.header.manifest, plan) };
  const styled = Object.fromEntries(
    LAYOUT_SECTIONS.map((s) => {
      const p = chosen[s];
      return [s, { manifest: p.manifest, css: partCss(p.manifest, p.css, renderPick(spec, s), (id) => p.blocks[id]?.css ?? data.blocks?.[id]?.css ?? "") }];
    }),
  ) as Record<LayoutSection, PackPart>;
  const frame = skinFrame(spec, styled, { ...data.base, wrapper: "" });
  const onPage = (s: LayoutSection) => chosen[s].pages[pageId];

  const cores: Record<string, string> = {
    ...data.page.cores,
    "core-CSS": `<style>\n${frame.css}\n</style>`,
  };
  // The editor finds the ad by two empty markers around it, so page regions split there (F6).
  if (options.markPieces) {
    const mk = (k: string) => `<mw-mark data-k="${k}" style="display:block;height:0;margin:0"></mw-mark>`;
    cores["core-BOARD_HEADER"] = `${mk("ad")}${cores["core-BOARD_HEADER"] ?? ""}${mk("adend")}`;
    // The copyright too, so the Style card can keep it readable (F7 ad guard).
    if (cores["core-COPYRIGHT"] !== undefined) cores["core-COPYRIGHT"] = `${mk("cr")}${cores["core-COPYRIGHT"]}${mk("crend")}`;
  }
  // Header and navigation share the wrapper, so elements move between them (F5).
  const boxes = boxesWithCanvases(spec.layout);
  const wrappers: Record<string, string> = {};
  for (const name of ["header", "navigation"] as const) {
    const s = LAYOUT_SECTIONS.find((x) => chosen[x].manifest.slot === name);
    const page = s ? onPage(s)?.wrapper : undefined;
    const w = page !== undefined && s === "header" ? page + boxTail : page;
    if (!s || !w) continue;
    const part = chosen[s];
    // A canvas prints Jcink's group macro on its viewer boxes (L1). The pack filled every other
    // macro already, and the sample pages are a guest's: group 2, as the mock board fills it.
    wrappers[name] = expandSlots(w, "wrapper", part.manifest, renderPick(spec, s), (id) => data.page.blocks?.[id] ?? part.blocks[id]?.html ?? data.blocks?.[id]?.html ?? "", options.markPieces).replaceAll("<!-- |g_id| -->", "2");
  }
  const movedWrappers = applyBoxes(wrappers, boxes);
  const slot = (name: "header" | "navigation") => (movedWrappers[name] !== undefined ? fillTemplate(movedWrappers[name], spec, cores) : "");
  const crumbs = LAYOUT_SECTIONS.map((s) => {
    const c = onPage(s)?.crumbs;
    return c ? fillTemplate(c, spec, cores) : "";
  }).join("");
  const board = data.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g, (_m, s: string, i: string) => {
    const piece = onPage(s as LayoutSection);
    const region = piece?.regions[Number(i)];
    if (region === undefined) throw new Error(`${chosen[s as LayoutSection].manifest.id} has no region ${i} on the ${pageId} page`);
    const section = s as LayoutSection;
    const picked = pickSlots(region, chosen[section].manifest, renderPick(spec, section), options.markPieces, (id) => data.blocks?.[id]?.html);
    return fillTemplate(applyBoxes({ r: picked }, boxes).r!, spec, piece!.values);
  });

  let html = fillTemplate(data.page.shell, spec, {
    ...frame.raw,
    ...cores,
    "core-BOARD": board,
    ...pageSlots(spec, chosen.navigation.manifest, { header: slot("header"), navigation: slot("navigation"), crumbs }, options.markPieces),
    "license-comment": "",
  });
  html = keepMarks(html, options.inspect ? "all" : usedElements(spec));
  if (!spec.tokens.menuIcons) html = stripIcons(html);
  html = swapButtons(html, spec.tokens.buttons);
  if (options.theme) html = html.replace("<html", `<html data-theme="${options.theme}"${options.extra ? ` data-mw-theme="x${options.extra}"` : ""}`);
  return { html, issues: frame.issues };
}
