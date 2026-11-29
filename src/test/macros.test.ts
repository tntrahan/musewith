import { describe, expect, it } from "vitest";
import { checkAttributeSafety, checkMacroWhitelist, checkRequired } from "../checks/macros";

const QUICK_EDIT = `<div id="pid_<!-- |pid| -->"><!-- THE POST <!-- |pid| --> --><div class='postcolor'><!-- |post| --></div><!-- |signature| --><!-- THE POST --></div>`;

describe("macro whitelist", () => {
  it("accepts documented macros", () => {
    expect(checkMacroWhitelist("topic_row", "<!-- |topic| --> <!-- |starter| -->")).toEqual([]);
  });
  it("rejects undocumented macros", () => {
    expect(checkMacroWhitelist("board_stats", "<!-- |total_dragons| -->")[0]!.check).toBe("macro-whitelist");
  });
  it("accepts undocumented macros confirmed on a real board", () => {
    expect(checkMacroWhitelist("board_stats", "<!-- |total_topics| -->")).toEqual([]);
  });
  it("accepts documented aliases", () => {
    expect(checkMacroWhitelist("memberlist_row", "<!-- |g_title| -->")).toEqual([]);
  });
  it("allows custom fields only where Jcink resolves them", () => {
    expect(checkMacroWhitelist("post_row", "<!-- |field_3| -->")).toEqual([]);
    expect(checkMacroWhitelist("memberlist_row", "<!-- |field_3| -->")).toEqual([]);
    expect(checkMacroWhitelist("topic_row", "<!-- |field_3| -->")[0]!.check).toBe("field-scope");
  });
  it("rejects unfilled field placeholders", () => {
    expect(checkMacroWhitelist("profile", "<!-- |field_#| -->")[0]!.message).toContain("Unfilled");
  });
});

describe("attribute safety", () => {
  it("allows number, flag, class and Jcink URL macros in attributes", () => {
    const wrapper = `<div class="m-<!-- |g_id| --> acp-<!-- |g_access_cp| -->">x</div>`;
    expect(checkAttributeSafety("wrapper", wrapper)).toEqual([]);
    const row = `<div class="<!-- |type| --> <!-- |class_new_post| -->"><img src="<!-- |starter_avatar_url| -->"></div>`;
    expect(checkAttributeSafety("topic_row", row)).toEqual([]);
  });
  it("blocks custom fields and text macros in attributes", () => {
    expect(checkAttributeSafety("mini_profile", `<a href="<!-- |field_4| -->">x</a>`)).toHaveLength(1);
    expect(checkAttributeSafety("memberlist_row", `<div data-name="<!-- |member_name| -->">`)).toHaveLength(1);
    expect(checkAttributeSafety("profile", `<a href="<!-- |website_url| -->">x</a>`)).toHaveLength(1);
  });
  it("ignores macros in text content", () => {
    expect(checkAttributeSafety("post_row", `<div><!-- |author_name| --></div>`)).toEqual([]);
  });
});

describe("required pieces", () => {
  it("passes a post row with the anchor and the exact quick-edit block", () => {
    expect(checkRequired("post_row", `<a name='entry<!-- |pid| -->'></a>${QUICK_EDIT}`)).toEqual([]);
  });
  it("flags a missing anchor and a duplicated quick-edit id", () => {
    const issues = checkRequired("post_row", QUICK_EDIT + QUICK_EDIT);
    expect(issues.map((i) => i.message).join(" ")).toContain("entry");
    expect(issues.map((i) => i.message).join(" ")).toContain("more than once");
  });
  it("requires Jcink's ad and copyright tags in the wrapper", () => {
    const issues = checkRequired("wrapper", "<% CSS %><% BOARD %>");
    expect(issues).toHaveLength(2);
  });
});
