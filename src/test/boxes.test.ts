import { describe, expect, it } from "vitest";
import { applyBoxes, canHold, elPlaceholder } from "../render/boxes";
import type { BoxArrangement } from "../spec/arrangement";

const el = (a: string, extra: object = {}) => ({ id: `el:${a}`, entry: "el" as const, ...extra });

describe("applyBoxes (F5b)", () => {
  it("leaves trees alone when nothing moves", () => {
    const trees = { t: `<div data-mw-el="t@0"><b data-mw-el="t@0.0">x</b></div>` };
    expect(applyBoxes(trees, { "slot:a.b/c": { pieces: [{ id: "search", entry: "search" }] } })).toBe(trees);
  });

  it("carries the home {{#if}} and the classes of ancestors the target lacks", () => {
    const html = `<div class="card" data-mw-el="t@0"><div class="side x" data-mw-el="t@0.0">{{#if field:age}}<span class="age" data-mw-el="t@0.0.0">{{field:age}}</span>{{/if}}</div></div><section data-mw-el="t@1">${elPlaceholder("t@0.0.0")}</section>`;
    const out = applyBoxes({ t: html }, { "slot:a.b/c": { pieces: [el("t@0.0.0")] } }).t!;
    expect(out).toBe(
      `<div class="card" data-mw-el="t@0"><div class="side x" data-mw-el="t@0.0"></div></div><section data-mw-el="t@1"><span class="card" style="display:contents"><span class="side x" style="display:contents">{{#if field:age}}<span class="age" data-mw-el="t@0.0.0">{{field:age}}</span>{{/if}}</span></span></section>`,
    );
  });

  it("moves a placeholder's cell, layer and marks onto the element", () => {
    const html = `<p data-mw-el="t@0"><i class="a" data-mw-el="t@0.0" style="color:red">x</i></p><div><mw-elp data-mw-piece="s/el:t@0.0" data-mw-cell="1" style="grid-area:1/1/2/3" a="t@0.0"></mw-elp></div>`;
    const out = applyBoxes({ t: html }, { "slot:a.b/c": { pieces: [el("t@0.0", { cell: { c: 1, w: 2, r: 1, h: 1 } })] } }).t!;
    expect(out).toContain(`<i data-mw-piece="s/el:t@0.0" data-mw-cell="1" class="a" data-mw-el="t@0.0" style="grid-area:1/1/2/3;color:red">x</i>`);
    expect(out.startsWith(`<p data-mw-el="t@0"></p>`)).toBe(true);
  });

  it("an element box prints its pieces in order where its first own piece sat, in a grid when it has one", () => {
    const html = `<div class="box" data-mw-el="t@0"><h3>Title</h3><a data-mw-el="t@0.1">one</a><b data-mw-el="t@0.2">two</b></div><em data-mw-el="t@1">three</em>`;
    const flow: Record<string, BoxArrangement> = { "el:t@0": { pieces: [el("t@1"), el("t@0.2"), el("t@0.1")] } };
    expect(applyBoxes({ t: html }, flow).t).toBe(`<div class="box" data-mw-el="t@0"><h3>Title</h3><em data-mw-el="t@1">three</em>\n<b data-mw-el="t@0.2">two</b>\n<a data-mw-el="t@0.1">one</a></div>`);
    const grid: Record<string, BoxArrangement> = {
      "el:t@0": { grid: { cols: 12, gapX: 8, gapY: 6, rowMin: 0 }, pieces: [el("t@0.1", { cell: { c: 1, w: 6, r: 1, h: 1 } }), el("t@0.2", { cell: { c: 7, w: 6, r: 1, h: 1 }, layer: 2 })] },
    };
    const out = applyBoxes({ t: html }, grid).t!;
    expect(out).toMatch(/<div class="mw-grid mw-grid-plain" style="--mw-cols:12;[^"]*">\n<a [^>]*data-mw-el="t@0\.1"/);
    expect(out).toMatch(/<b [^>]*style="[^"]*z-index:2/);
  });

  it("moves an element from the header wrapper into the navigation wrapper, with every class as a carry box", () => {
    const trees = { header: `<header class="hh" data-mw-el="h@0"><span class="tag" data-mw-el="h@0.0">Hi</span></header>`, navigation: `<nav class="nn" data-mw-el="n@0">${elPlaceholder("h@0.0")}</nav>` };
    const out = applyBoxes(trees, { "slot:navigation.x/links": { pieces: [el("h@0.0")] } });
    expect(out.header).toBe(`<header class="hh" data-mw-el="h@0"></header>`);
    expect(out.navigation).toBe(`<nav class="nn" data-mw-el="n@0"><span class="hh" style="display:contents"><span class="tag" data-mw-el="h@0.0">Hi</span></span></nav>`);
  });

  it("a hidden element leaves home and prints nowhere, and an element never moves inside itself", () => {
    const html = `<div data-mw-el="t@0"><b data-mw-el="t@0.0">x</b></div>`;
    expect(applyBoxes({ t: html }, { "slot:a.b/c": { pieces: [el("t@0.0", { hidden: true })] } }).t).toBe(`<div data-mw-el="t@0"></div>`);
    expect(() => applyBoxes({ t: html }, { "el:t@0.0": { pieces: [el("t@0")] } })).toThrow(/inside itself/);
  });
});

describe("random element moves in every library source (F5b)", async () => {
  const path = await import("node:path");
  const { librarySources } = await import("../render/address-lock");
  const { markElements } = await import("../render/elements");
  const { parseTree, printTree, treeElements } = await import("../render/tree");
  const sources = librarySources(path.join(__dirname, "..", "..", "library"));
  let seed = 7;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  it("every move prints the element once, inside its new box, and the tree stays whole", () => {
    let moves = 0;
    for (const { source, html } of sources) {
      const marked = markElements(html, source);
      const els = treeElements(parseTree(marked, source)).filter((e) => e.addr && !e.locked);
      if (els.length < 2) continue;
      for (let k = 0; k < 6; k++) {
        const a = els[Math.floor(r() * els.length)]!;
        const boxes = els.filter(canHold);
        if (!boxes.length) break;
        const b = boxes[Math.floor(r() * boxes.length)]!;
        const inA = printTree([a]).includes(`data-mw-el="${b.addr}"`);
        if (a === b || inA) continue;
        const out = applyBoxes({ t: marked }, { [`el:${b.addr}`]: { pieces: [el(a.addr!)] } }).t!;
        expect(printTree(parseTree(out, source)), source).toBe(out);
        expect(out.split(`data-mw-el="${a.addr}"`).length - 1, `${source} ${a.addr}`).toBe(1);
        const box = treeElements(parseTree(out, source)).find((e) => e.open.includes(`data-mw-el="${b.addr}"`))!;
        expect(printTree([box]), `${a.addr} into ${b.addr}`).toContain(`data-mw-el="${a.addr}"`);
        moves++;
      }
    }
    expect(moves).toBeGreaterThan(300);
  });
});
