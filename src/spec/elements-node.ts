// Builds library/elements.json (free placement plan, F5c): what the editor needs to know about
// every library element before it lets the buyer move one. Node only. scripts/build-scope.ts
// writes it with scope.json. src/test/elements-facts.test.ts fails while it is out of date.
import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { librarySources } from "../render/address-lock";
import { markElements } from "../render/elements";
import { parseTree, printTree, treeElements, type ElNode, type TNode } from "../render/tree";
import { canHold } from "../render/boxes";
import { loadHooks } from "../render/hook-inventory";
import { scopeOf } from "./scope";
import { loadCatalog, loadMeanings } from "./scope-node";
import type { ElementFacts } from "./arrangement";

export const ELEMENTS_FILE = "library/elements.json";

function slotsIn(nodes: TNode[], out: string[] = []): string[] {
  for (const n of nodes) {
    if (n.t === "slot") out.push(n.name);
    else if (n.t === "el" || n.t === "if") slotsIn(n.kids, out);
  }
  return out;
}

export function buildElements(root = "library"): Record<string, ElementFacts> {
  const catalog = loadCatalog(root);
  const meanings = loadMeanings(root);
  const hooks = loadHooks(root).filter((h) => h.root);
  const out: Record<string, ElementFacts> = {};
  for (const { source, html } of librarySources(root)) {
    const [owner, tplName] = source.split("/");
    const isPart = tplName !== undefined;
    const home = isPart ? (tplName === "crumbs" || owner === "zones" ? "wrapper" : tplName!) : null;
    const blockTemplates = isPart ? [] : (JSON.parse(fs.readFileSync(path.join(root, "blocks", owner!, "block.json"), "utf8")) as { templates: string[] }).templates;
    const qualify = (slot: string) => (isPart && owner !== "zones" ? `${owner}/${slot}` : slot);
    // Hooked elements: where their script looks for them.
    const stays = new Map<string, string[]>();
    if (hooks.length) {
      const doc = new JSDOM(`<body>${markElements(html, source)}</body>`).window.document;
      const tree = parseTree(markElements(html, source), source);
      const byAddr = new Map(treeElements(tree).map((e) => [/data-mw-el="([^"]+)"/.exec(e.open)?.[1], e] as const));
      for (const h of hooks) {
        let found: Element[] = [];
        try {
          found = [...doc.querySelectorAll(h.selector)];
        } catch {
          continue;
        }
        for (const el of found) {
          const a = el.getAttribute("data-mw-el");
          if (!a) continue;
          const rootEl = el.parentElement?.closest(h.root!);
          if (!rootEl) continue;
          const rootAddr = rootEl.getAttribute("data-mw-el");
          const rootNode = rootAddr ? byAddr.get(rootAddr) : undefined;
          stays.set(a, rootNode ? slotsIn(rootNode.kids).map(qualify) : []);
        }
      }
    }
    const all = treeElements(parseTree(html, source));
    // A text box moves as one: what sits inside it never moves on its own (S27).
    const inBox = new Set<string>();
    for (const e of all) if (e.locked === "text-box") for (const k of treeElements(e.kids)) if (k.addr) inBox.add(k.addr);
    for (const e of all) {
      if (!e.addr) continue;
      const movable = (!e.locked || e.locked === "text-box") && !inBox.has(e.addr);
      const own = printTree([e]);
      const fits = scopeOf("el", own, isPart ? [home!] : blockTemplates, catalog, meanings).fits as string[];
      const cls = /\sclass=(["'])([^"'{<]*)/.exec(e.open)?.[2]?.trim().split(/\s+/)[0];
      const facts: ElementFacts = { home, fits, tag: e.tag, movable, hold: canHold(e as ElNode) };
      if (cls) facts.cls = cls;
      const inner = slotsIn(e.kids).map(qualify);
      if (inner.length) facts.inner = inner;
      const stay = stays.get(e.addr);
      if (stay) facts.stay = stay;
      out[e.addr] = facts;
    }
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => (a < b ? -1 : 1)));
}

export const elementsText = (facts: Record<string, ElementFacts>): string => `${JSON.stringify(facts)}\n`;
