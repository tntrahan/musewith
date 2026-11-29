// Runs the template checks over Tracey's original Foundation files.
// This documents what the port has to fix. It does not fail the build.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { checkTemplate, type MacroScope } from "../checks/macros";

const FILES: [MacroScope, string][] = [
  ["wrapper", "board_wrapper"],
  ["cat_head", "cat_headers"],
  ["subf_head", "subforum_header"],
  ["forum_row", "forum_row"],
  ["redirect_row", "redirect_row"],
  ["topic_list_head", "topic_list_header"],
  ["topic_row", "topic_row"],
  ["post_row", "post_row"],
  ["mini_profile", "miniprofile"],
  ["profile", "main_profile"],
  ["memberlist_head", "memberlist_header"],
  ["memberlist_row", "memberlist_row"],
  ["board_stats", "board_stats"],
];

describe("Foundation original audit", () => {
  it("lists issues in the original templates", () => {
    const report: string[] = [];
    for (const [scope, file] of FILES) {
      const html = fs.readFileSync(`reference/foundation/${file}.txt`, "utf8").replace(/\r\n/g, "\n");
      for (const i of checkTemplate(scope, html)) report.push(`${file}:${i.line ?? "-"} [${i.check}] ${i.message}`);
    }
    if (process.env.AUDIT) fs.writeFileSync(process.env.AUDIT, report.join("\n") + "\n");
    expect(Array.isArray(report)).toBe(true);
  });
});
