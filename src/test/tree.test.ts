import { describe, expect, it } from "vitest";
import path from "node:path";
import { librarySources } from "../render/address-lock";
import { walkElements } from "../render/elements";
import { parseTree, printTree, treeElements, type LockReason } from "../render/tree";

const LIB = path.join(__dirname, "..", "..", "library");
const sources = librarySources(LIB);

describe("element tree (F5a)", () => {
  it("prints every library source back byte for byte", () => {
    for (const { source, html } of sources) expect(printTree(parseTree(html, source)), source).toBe(html);
  });

  it("gives every element the address markElements gives it", () => {
    for (const { source, html } of sources) {
      const walked: string[] = [];
      walkElements(html, source, (e) => walked.push(e.address));
      const tree = treeElements(parseTree(html, source)).flatMap((e) => (e.addr ? [e.addr] : []));
      expect(tree, source).toEqual(walked);
    }
  });

  it("keeps an {{#if}} that crosses elements as text and locks what it crosses", () => {
    const html = `<div class="a">{{#if field:x}}<span class="b">x</span></div><div class="c">{{/if}}<i></i></div>`;
    const nodes = parseTree(html, "t");
    expect(printTree(nodes)).toBe(html);
    const els = treeElements(nodes);
    expect(els.find((e) => e.open.includes('"a"'))!.locked).toBe("if-span");
    expect(els.find((e) => e.open.includes('"c"'))!.locked).toBe("if-span");
    expect(els.find((e) => e.open.includes('"b"'))!.locked).toBe("text-box");
  });

  it("nests a proper {{#if}} as a block, and unclosed elements close themselves", () => {
    const html = `<ul><li>one<li>{{#if field:x}}<b>{{field:x}}</b>{{/if}}</ul>{{slot:main}}<% BOARD %>`;
    const nodes = parseTree(html, "t");
    expect(printTree(nodes)).toBe(html);
    expect(nodes.map((n) => n.t)).toEqual(["el", "slot", "raw"]);
    // Like the address walk, a bare <li> nests in the one before it until </ul> closes both.
    const els = treeElements(nodes);
    expect(els.map((e) => e.addr)).toEqual(["t@0", "t@0.0", "t@0.0.0", "t@0.0.0.0"]);
    const li2 = els[2]!;
    expect(li2?.t === "el" && li2.close).toBe("");
    expect(li2?.t === "el" && li2.kids[0]!.t).toBe("if");
  });

  it("locks Jcink's pieces and scripts", () => {
    const html = `<a name='entry<!-- |pid| -->'></a><div id="pid_<!-- |pid| -->"><span></span></div><script>if (a<b) x()</script>`;
    const els = treeElements(parseTree(html, "t"));
    expect(els.map((e) => e.locked)).toEqual(["jcink", "jcink", "jcink", "script"]);
    expect(printTree(parseTree(html, "t"))).toBe(html);
  });

  it("counts locks across the library", () => {
    const count: Record<string, number> = {};
    for (const { source, html } of sources) for (const e of treeElements(parseTree(html, source))) count[e.locked ?? "free"] = (count[e.locked ?? "free"] ?? 0) + 1;
    console.log("element locks:", count);
    expect((count.free ?? 0) > 0).toBe(true);
    const span: string[] = [];
    for (const { source, html } of sources) for (const e of treeElements(parseTree(html, source))) if (e.locked === ("if-span" as LockReason)) span.push(e.addr ?? source);
    console.log("if-span:", span.join(", "));
  });
});
