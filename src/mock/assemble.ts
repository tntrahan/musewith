// The mock Jcink renderer: rebuilds a captured page with any library skin.
// Input: a page downloaded while the capture skin was active (src/mock/capture-skin.ts),
// and a built skin (src/render/jcink.ts). Output: a standalone HTML page that looks like the
// real board would with that skin installed. Used for screenshots and visual checks.

import { JSDOM } from "jsdom";
import type { SkinXml } from "../jcink/xml";

export interface AssembleOptions {
  theme?: "light" | "dark";
  // Replace Jcink's ad block with a same-size placeholder box, for ads-on screenshots.
  ads?: boolean;
  // Values for wrapper macros, to show a logged-in view. Captures are made as a guest.
  wrapperValues?: Record<string, string>;
}

const MACRO = /<!-- \|([\w#]+)\| -->/g;

function directChildren(el: Element, tag: string): Element[] {
  return Array.from(el.children).filter((c) => c.tagName.toLowerCase() === tag);
}

function fill(template: string, values: Map<string, string>, cores: Map<string, string>): string {
  return template
    .replace(MACRO, (_m, name: string) => values.get(name) ?? "")
    .replace(/<% ([A-Z_ ]+) %>/g, (m, name: string) => cores.get(name) ?? m);
}

export function assemblePage(capturedHtml: string, skin: SkinXml, options: AssembleOptions = {}): string {
  const dom = new JSDOM(capturedHtml);
  const doc = dom.window.document;
  const templates = new Map(skin.templates);

  // Rebuild templates deepest first, so a category's forum rows are already rebuilt
  // when the category itself is filled in.
  const blocks = Array.from(doc.querySelectorAll("mw-tpl")).reverse();
  for (const block of blocks) {
    const name = block.getAttribute("n")!;
    const source = templates.get(name);
    if (source === undefined) continue;
    const values = new Map(directChildren(block, "mw-m").map((m) => [m.getAttribute("n")!, m.innerHTML]));
    const cores = new Map(directChildren(block, "mw-core").map((c) => [c.getAttribute("n")!, c.innerHTML]));
    const holder = doc.createElement("template");
    holder.innerHTML = fill(source, values, cores);
    block.replaceWith(holder.content);
  }

  const slot = (n: string) => doc.querySelector(`mw-slot[n="${n}"]`)?.innerHTML ?? "";
  const wrapperValues = new Map(
    Array.from(doc.querySelectorAll("mw-wrapper > mw-m")).map((m) => [m.getAttribute("n")!, m.innerHTML]),
  );
  for (const [k, v] of Object.entries(options.wrapperValues ?? {})) wrapperValues.set(k, v);

  // BOARD HEADER holds Jcink's own header (menu, guest links) and, on free boards, the ad.
  // Keep the header. Swap the ad for a same-size mock box, or drop it for an ads-off view.
  const header = doc.querySelector('mw-slot[n="board-header"]');
  if (header) {
    const adScripts = Array.from(header.querySelectorAll("script")).filter((s) =>
      /googlesyndication|google_ad|adsbygoogle/.test((s.getAttribute("src") ?? "") + s.textContent),
    );
    const adBoxes = new Set(adScripts.map((s) => s.closest("table") ?? s.parentElement ?? s));
    for (const box of adBoxes) {
      if (!box) continue;
      if (options.ads) {
        const mock = doc.createElement("div");
        mock.className = "mw-mock-ad";
        mock.setAttribute(
          "style",
          "width:728px;max-width:100%;height:90px;margin:8px auto;background:repeating-linear-gradient(45deg,#ddd 0 10px,#eee 10px 20px);border:1px solid #999;font:12px sans-serif;color:#333;display:flex;align-items:center;justify-content:center",
        );
        mock.textContent = "Jcink ad (mock)";
        box.replaceWith(mock);
      } else {
        box.remove();
      }
    }
    for (const s of adScripts) s.remove();
  }
  const boardHeader = header?.innerHTML ?? "";
  const cores = new Map([
    ["TITLE", doc.title || "Mock board"],
    ["CSS", `<style>\n${skin.stylesheet}\n</style>`],
    ["NAVIGATION", slot("navigation")],
    ["BOARD HEADER", boardHeader],
    ["BOARD", slot("board")],
    ["SKIN_SELECTOR", ""],
    ["COPYRIGHT", slot("copyright")],
  ]);
  let page = fill(skin.wrapper, wrapperValues, cores);
  if (options.theme) {
    page = page.replace("<html", `<html data-theme="${options.theme}"`);
  }
  return page;
}
