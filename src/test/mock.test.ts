import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { assemblePage, readCapture } from "../mock/assemble";
import { renderJcinkSkin } from "../render/jcink";
import { buildCaptureSkin } from "../mock/capture-skin";
import { checkMacroWhitelist } from "../checks/macros";
import type { ThemeSpec } from "../spec/schema";

const capture = fs.readFileSync("src/test/fixtures/capture-index.html", "utf8");
const skin = () => {
  const spec = JSON.parse(fs.readFileSync("library/specs/foundation.json", "utf8")) as ThemeSpec;
  return renderJcinkSkin(spec).skin;
};

describe("capture skin", () => {
  it("only uses documented macros", () => {
    const s = buildCaptureSkin();
    for (const [name, html] of s.templates) expect(checkMacroWhitelist(name as never, html)).toEqual([]);
    expect(checkMacroWhitelist("wrapper", s.wrapper)).toEqual([]);
  });
  it("never captures email or IP addresses", () => {
    const s = buildCaptureSkin();
    const all = s.wrapper + s.templates.map(([, h]) => h).join("");
    expect(all).not.toMatch(/\|(email|ip_address|input_IP_ADDRESS)\|/);
  });
});

describe("mock page assembly", () => {
  it("rebuilds nested templates with the skin's own markup", () => {
    const page = assemblePage(capture, skin());
    expect(page).toContain('class="foundation-category mw-cat"');
    expect(page).toContain("The Library");
    expect(page).toContain('class="foundation-forum-row mw-box-forum"');
    expect(page).toContain("Reading Room");
    expect(page).not.toContain("<mw-tpl");
  });
  it("fills the post row, mini profile and custom fields", () => {
    const page = assemblePage(capture, skin());
    expect(page).toMatch(/<a name=["']entry55["']><\/a>/);
    expect(page).toContain('<div class="post-user-group" aria-hidden="true"><span class="mw-fv" data-mw-empty="">Bright</span></div>');
    expect(page).toContain('class="mini-profile mw-box-miniprofile"');
    expect(page).toContain("she/her");
  });
  it("puts the skin's stylesheet in and Jcink's header and copyright", () => {
    const page = assemblePage(capture, skin(), { theme: "dark" });
    expect(page).toContain('<html data-theme="dark"');
    expect(page).toContain("--bg-filter");
    expect(page).toContain("Welcome Guest");
    expect(page).toContain("Powered by Jcink");
  });
  it("swaps every ad on the page, including the one between posts", () => {
    const topic = fs.readFileSync("reference/captures/topic.html", "utf8");
    const on = assemblePage(topic, skin(), { ads: true });
    expect(on).not.toMatch(/googlesyndication|google_ad_client|adsbygoogle/);
    expect((on.match(/Jcink ad \(mock\)/g) ?? []).length).toBeGreaterThan(1);
    expect(assemblePage(topic, skin(), { ads: false })).not.toMatch(/googlesyndication|google_ad_client|Jcink ad \(mock\)/);
  });
  it("swaps the ad for a mock box, or drops it", () => {
    expect(assemblePage(capture, skin(), { ads: true })).toContain("Jcink ad (mock)");
    const off = assemblePage(capture, skin(), { ads: false });
    expect(off).not.toContain("Jcink ad (mock)");
    expect(off).not.toContain("googlesyndication");
  });
});

describe("sample replies", () => {
  const val = (el: Element, n: string) => el.querySelector(`:scope > mw-m[n="${n}"]`)?.textContent;
  it("gives a one-post topic two more posts with their own ids", () => {
    // topic-2 is an older capture of a one-post template thread.
    const raw = fs.readFileSync("reference/captures/topic-2.html", "utf8");
    const before = new JSDOM(raw).window.document.querySelector('mw-tpl[n="post_row"] > mw-m[n="pid"]')!.textContent!;
    const { doc } = readCapture(raw);
    const posts = Array.from(doc.querySelectorAll('mw-tpl[n="post_row"]'));
    expect(posts).toHaveLength(3);
    const first = Number(before);
    expect(posts.map((p) => val(p, "pid"))).toEqual([String(first), String(first + 1), String(first + 2)]);
    expect(val(posts[1]!, "permalink")).toContain(`p=${first + 1}`);
  });

  it("leaves a real thread with several posts as captured", () => {
    const raw = fs.readFileSync("reference/captures/topic.html", "utf8");
    const count = (raw.match(/<mw-tpl n="post_row"/g) ?? []).length;
    expect(count).toBeGreaterThan(1);
    const { doc } = readCapture(raw);
    expect(doc.querySelectorAll('mw-tpl[n="post_row"]')).toHaveLength(count);
    for (const p of doc.querySelectorAll('mw-tpl[n="post_row"]')) expect(p.textContent).not.toContain("Integer posuere erat a ante venenatis dapibus");
  });
});
