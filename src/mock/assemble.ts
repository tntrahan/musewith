// The mock Jcink renderer: rebuilds a captured page with any library skin.
// Input: a page downloaded while the capture skin was active (src/mock/capture-skin.ts),
// and a built skin (src/render/jcink.ts). Output: a standalone HTML page that looks like the
// real board would with that skin installed. Used for screenshots and visual checks.

import { JSDOM } from "jsdom";
import type { SkinXml } from "../jcink/xml";
import { swapButtonsFromMacros } from "../render/buttons";

export interface AssembleOptions {
  theme?: "light" | "dark";
  // Replace Jcink's ad block with a same-size placeholder box, for ads-on screenshots.
  ads?: boolean;
  // Values for wrapper macros, to show a logged-in view. Captures are made as a guest.
  wrapperValues?: Record<string, string>;
}

export const MACRO = /<!-- \|([\w#]+)\| -->/g;

export function directChildren(el: Element, tag: string): Element[] {
  return Array.from(el.children).filter((c) => c.tagName.toLowerCase() === tag);
}

export function fill(template: string, values: Map<string, string>, cores: Map<string, string>): string {
  return template
    .replace(MACRO, (_m, name: string) => values.get(name) ?? "")
    .replace(/<% ([A-Z_ ]+) %>/g, (m, name: string) => cores.get(name) ?? m);
}

// Captures come in two styles. The capture skin's own wrapper marks Jcink's pieces with
// <mw-slot>. When a capture skin uses the library port's wrapper instead (Jcink rejected the
// capture wrapper on import, 2026-11-29), find the same pieces inside that wrapper and wrap
// them in <mw-slot> elements so the rest of the assembler works the same way.
function slotsFromPortWrapper(doc: Document): void {
  if (doc.querySelector("mw-slot")) return;
  const make = (name: string, nodes: Node[]) => {
    const slot = doc.createElement("mw-slot");
    slot.setAttribute("n", name);
    for (const n of nodes) slot.appendChild(n);
    doc.body.appendChild(slot);
  };
  const siblingsBetween = (start: Element | null, end: Element | null): Node[] => {
    const out: Node[] = [];
    for (let n = start?.nextSibling ?? null; n && n !== end; n = n.nextSibling) out.push(n);
    return out;
  };
  const navi = doc.querySelector("#navi, #mw-crumbs");
  make("navigation", navi ? Array.from(navi.childNodes) : []);
  make(
    "board-header",
    siblingsBetween(doc.querySelector("#wrapper > #logo"), doc.querySelector("#innerwrapper")).filter(
      (n) => (n as Element).id !== "mw-crumbs",
    ),
  );
  const border = doc.querySelector(".wrapper-border");
  const selector = doc.querySelector("#skin_selector");
  const board: Node[] = [];
  for (let n = border?.firstChild ?? null; n && n !== selector; n = n.nextSibling) board.push(n);
  make("board", board);
  make("copyright", siblingsBetween(doc.querySelector("#darkmode"), doc.querySelector(".mw-credit")));
}

// The test board's sample topics hold one post each, so the topic page could not show what sits
// between posts (ornament dividers, alternating layouts). Until a recapture brings a real
// thread (ROADMAP: fill the test board), a topic with a single post gets two more: copies of
// the captured post_row block with the next post ids, Jcink's alternating post1/post2 class
// and Lorem ipsum text (Tracey, 2026-12-04). Pages with two or more posts stay as captured.
const SAMPLE_REPLIES = [
  "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus. Donec ullamcorper nulla non metus auctor fringilla.</p><p>Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum.</p>",
  "<p>Cras mattis consectetur purus sit amet fermentum. Nullam quis risus eget urna mollis ornare vel eu leo. Aenean lacinia bibendum nulla sed consectetur.</p>",
];

function addSampleReplies(doc: Document): void {
  const posts = Array.from(doc.querySelectorAll('mw-tpl[n="post_row"]'));
  if (posts.length !== 1) return;
  const first = posts[0]!;
  const value = (el: Element, n: string) => directChildren(el, "mw-m").find((m) => m.getAttribute("n") === n);
  const pid = Number(value(first, "pid")?.textContent);
  const css = value(first, "post_css")?.textContent ?? "post2";
  if (!Number.isFinite(pid)) return;
  let after: Element = first;
  SAMPLE_REPLIES.forEach((text, i) => {
    const copy = first.cloneNode(true) as Element;
    const next = pid + i + 1;
    for (const m of directChildren(copy, "mw-m")) {
      const n = m.getAttribute("n");
      if (n === "pid") m.textContent = String(next);
      else if (n === "post") m.innerHTML = text;
      else if (n === "post_css") m.textContent = (i % 2 === 0) === (css === "post2") ? "post1" : "post2";
      else m.innerHTML = m.innerHTML.replace(new RegExp(`([?&;]p=|pid_|entry)${pid}\\b`, "g"), `$1${next}`);
    }
    after.after(copy);
    after = copy;
  });
}

export interface Capture {
  doc: Document;
  // Values for the wrapper's macros (the viewer: a guest, unless options give others).
  wrapperValues: Map<string, string>;
  // Jcink's core tags (<% BOARD %> and the rest) for this page. BOARD is read live, since
  // template blocks inside it get rebuilt first.
  cores(): Map<string, string>;
}

// Reads a captured page: finds Jcink's pieces, the viewer's values and the board header
// (with the ad swapped for a mock box, or removed). Shared by assemblePage and the preview
// pack builder (src/preview/pack.ts), so both see the same page.
export function readCapture(capturedHtml: string, options: AssembleOptions = {}): Capture {
  const dom = new JSDOM(capturedHtml);
  const doc = dom.window.document;
  // The test board's own settings can hold macros Jcink prints as plain text, like its group
  // formatting's class="group-<!-- |g_id| -->". Drop them, so no Jcink macro reaches the
  // preview (CLAUDE.md section 7).
  for (const el of Array.from(doc.querySelectorAll("*"))) {
    for (const a of Array.from(el.attributes)) {
      if (a.value.includes("<!--")) el.setAttribute(a.name, a.value.replace(/<!--\s*\|\w+\|\s*-->/g, ""));
    }
  }
  // Jcink's quick-edit script (files.jcink.net qe.js and its SKIFS.quickEdit call) works only on
  // the live board for a member. In a sample page it only errors, or loads from Jcink's server
  // when it can (2026-12-13: CI could not reach it, so every topic page threw). Drop both.
  for (const s of Array.from(doc.querySelectorAll("script"))) {
    if (/quickedit\/qe\.js|SKIFS\./.test((s.getAttribute("src") ?? "") + s.textContent)) s.remove();
  }
  slotsFromPortWrapper(doc);
  addSampleReplies(doc);

  const slot = (n: string) => doc.querySelector(`mw-slot[n="${n}"]`)?.innerHTML ?? "";
  const wrapperValues = new Map(
    Array.from(doc.querySelectorAll("mw-wrapper > mw-m")).map((m) => [m.getAttribute("n")!, m.innerHTML]),
  );
  // Captures taken through a port's wrapper carry no wrapper values. Fill in what Jcink
  // gives a guest (group 2 is Jcink's Guests group) so show/hide classes behave as for a guest.
  if (!doc.querySelector("mw-wrapper")) {
    const guest: Record<string, string> = { g_id: "2", id: "0", name: "", avatar: "", new_msg: "0", msg_total: "0", new_alerts: "0", g_access_cp: "0", g_is_supmod: "0", is_mod: "0" };
    for (const [k, v] of Object.entries(guest)) wrapperValues.set(k, v);
  }
  for (const [k, v] of Object.entries(options.wrapperValues ?? {})) wrapperValues.set(k, v);

  // BOARD HEADER holds Jcink's own header (menu, guest links) and, on free boards, the ad.
  // Free boards also put an ad between posts in a topic. Swap every ad for a same-size mock
  // box, or drop it for an ads-off view. A real ad script left in would load a real ad in
  // CI (2026-12-05: a 728px ad between posts ran past the phone screen).
  const header = doc.querySelector('mw-slot[n="board-header"]');
  {
    const adScripts = Array.from(doc.querySelectorAll("script")).filter((s) =>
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
  const cores = () =>
    new Map([
      ["TITLE", doc.title || "Mock board"],
      ["NAVIGATION", slot("navigation")],
      ["BOARD HEADER", boardHeader],
      ["BOARD", slot("board")],
      ["SKIN_SELECTOR", ""],
      ["COPYRIGHT", slot("copyright")],
    ]);
  return { doc, wrapperValues, cores };
}

export function assemblePage(capturedHtml: string, skin: SkinXml, options: AssembleOptions = {}): string {
  const { doc, wrapperValues, cores: readCores } = readCapture(capturedHtml, options);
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

  const cores = readCores();
  cores.set("CSS", `<style>\n${skin.stylesheet}\n</style>`);
  // The captures hold the original button macros. Show the skin's own (src/render/buttons.ts).
  let page = swapButtonsFromMacros(fill(skin.wrapper, wrapperValues, cores), skin.macros);
  if (options.theme) {
    page = page.replace("<html", `<html data-theme="${options.theme}"`);
  }
  return page;
}
