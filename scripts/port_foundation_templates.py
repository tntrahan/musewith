# One-time port, already run on 2026-11-29. DO NOT RUN AGAIN: the library files are now
# edited directly and this would overwrite those edits. Kept as a record of every fix.
#
# One-time port: copies Foundation's 12 templates into library parts with fixes.
# Every change is listed here so the port can be audited against reference/foundation/.
# Run: python3 scripts/port_foundation_templates.py
import os, re

REF = "reference/foundation"
KEEP = re.compile(r"^\s*(Set|Edit|Change|Add|Replace)\b")


def read(name):
    return open(f"{REF}/{name}.txt", encoding="utf-8").read().replace("\r\n", "\n")


def strip_comments(html):
    # Keep Jcink macros, Jcink's required quick-edit markers and admin-actionable notes.
    def keep(m):
        body = m.group(1)
        if re.fullmatch(r" \|[\w#]+\| ", body):
            return m.group(0)
        if body.strip().startswith("THE POST"):
            return m.group(0)
        if KEEP.match(body):
            return m.group(0)
        return ""
    # Macros first become tokens so the comment scan does not split the quick-edit block.
    out = re.sub(r"<!-- \|([\w#]+)\| -->", lambda m: f"\x01{m.group(1)}\x02", html)
    out = re.sub(r"<!--(.*?)-->", keep, out, flags=re.S)
    out = re.sub(r"\x01([\w#]+)\x02", lambda m: f"<!-- |{m.group(1)}| -->", out)
    return re.sub(r"\n[ \t]*\n(?:[ \t]*\n)+", "\n\n", out).strip() + "\n"


def sub(s, old, new):
    assert s.count(old) == 1, f"expected one match for: {old[:70]!r} (found {s.count(old)})"
    return s.replace(old, new)


def write(section, template, html):
    d = f"library/parts/{section}/foundation"
    os.makedirs(d, exist_ok=True)
    open(f"{d}/{template}.html", "w", encoding="utf-8").write(strip_comments(html))


# Index
write("index", "cat_head", read("cat_headers"))
write("index", "subf_head", read("subforum_header"))
t = read("forum_row")
# Text macros cannot go in attributes. Decorative avatar, so empty alt text.
t = sub(t, '<img src="<!-- |last_poster_avatar_url| -->" alt="<!-- |last_poster_text| -->">', '<img src="<!-- |last_poster_avatar_url| -->" alt="">')
write("index", "forum_row", t)
write("index", "redirect_row", read("redirect_row"))

# Topic list
t = read("topic_list_header")
# Announcements never displayed: Jcink needs <% ANNOUNCEMENTS %> for them.
t = sub(t, "    <% TOPIC_ROWS %>", "    <% ANNOUNCEMENTS %>\n    <% TOPIC_ROWS %>")
write("topicList", "topic_list_head", t)
t = read("topic_row")
t = sub(t, '<img src="<!-- |starter_avatar_url| -->" />', '<img src="<!-- |starter_avatar_url| -->" alt="">')
t = sub(t, '<img src="<!-- |last_poster_avatar_url| -->" />', '<img src="<!-- |last_poster_avatar_url| -->" alt="">')
write("topicList", "topic_row", t)

# Post row and mini profile
t = read("post_row")
# Jcink requires this anchor for links to a single post.
t = sub(t, '<div class="foundation-post">', "<div class=\"foundation-post\">\n  <a name='entry<!-- |pid| -->'></a>")
t = sub(t, '<div class="post-user-group"><!-- |field_1| --></div>', '{{#if field:postLine}}<div class="post-user-group">{{field:postLine}}</div>{{/if}}')
write("postRow", "post_row", t)

t = read("miniprofile")
for role, label in [("pronouns", "Pronouns"), ("age", "Age"), ("location", "Location")]:
    block = f'''  <div class="mp-field">
      <span class="mp-label">{label}</span>
      <span class="mp-value"><!-- |field_#| --></span>
    </div>'''
    t = sub(t, block, f'''  {{{{#if field:{role}}}}}<div class="mp-field">
      <span class="mp-label">{label}</span>
      <span class="mp-value">{{{{field:{role}}}}}</span>
    </div>{{{{/if}}}}''')
# Custom fields cannot sit in href. The base script copies them in from a hidden span.
t = sub(t, '<a href="<!-- |field_#| -->" class="mp-btn">\n      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n        <path d="M14 2H6',
        '{{#if field:tracker}}<a href="#" data-mw-link class="mp-btn">{{fieldlink:tracker}}\n      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n        <path d="M14 2H6')
t = sub(t, "      Tracker\n    </a>", "      Tracker\n    </a>{{/if}}")
t = sub(t, '<a href="<!-- |field_#| -->" class="mp-btn">\n      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n        <path d="M2 3h6',
        '{{#if field:development}}<a href="#" data-mw-link class="mp-btn">{{fieldlink:development}}\n      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n        <path d="M2 3h6')
t = sub(t, "      Dev\n    </a>", "      Dev\n    </a>{{/if}}")
# The PM button pointed at parrishrepository.jcink.net on every board.
t = sub(t, 'href="https://parrishrepository.jcink.net/index.php?act=Msg&amp;CODE=04&amp;MID=<!-- |id| -->"', 'href="index.php?act=Msg&amp;CODE=04&amp;MID=<!-- |id| -->"')
write("postRow", "mini_profile", t)

# Profile
t = read("main_profile")
t = t.split("<script>")[0]  # drop the Recent Posts search scraper
t = sub(t, '<h1 data class="fp-name group-<!-- |g_id| -->">', '<h1 class="fp-name group-<!-- |g_id| -->">')
t = sub(t, '<div class="fp-quote"><!-- |field_#| -->REMOVE THIS TEXT ONLY, IT IS AN EXAMPLE PLACEHOLDER. LEAVE ONLY THE VARIABLE.</div>',
        '{{#if field:quote}}<div class="fp-quote">{{field:quote}}</div>{{/if}}')
t = sub(t, "<a href=<!-- |pm| -->>", '<a href="<!-- |pm| -->">')
for role, label, sample in [("age", "Age", "25"), ("pronouns", "Pronouns", "She/They"), ("species", "Species", "Human"),
                            ("occupation", "Occupation", "Journalist"), ("location", "Location", "New Orleans"),
                            ("faceClaim", "Face Claim", "Face Claim Variable Here")]:
    t = sub(t, f"<div><strong>{label}</strong><span><!-- |field_#| -->{sample}</span></div>",
            f"{{{{#if field:{role}}}}}<div><strong>{label}</strong><span>{{{{field:{role}}}}}</span></div>{{{{/if}}}}")
# Long sections: macro only, the example lorem ipsum goes.
for role, heading in [("about", "About"), ("history", "History")]:
    t = re.sub(r'(  <section class="fp-section">\n    <h2>' + heading + r'</h2>\n    <p>\n)\s*<!-- \|field_#\| -->.*?(\n    </p>\n  </section>)',
               lambda m, r=role: "  {{#if field:" + r + "}}" + m.group(1).lstrip() + "      {{field:" + r + "}}" + m.group(2) + "{{/if}}", t, count=1, flags=re.S)
t = re.sub(r'(  <section class="fp-section fp-ooc">\n    <h2>Out of Character</h2>\n    <p>\n)\s*<!-- \|field_#\| -->.*?(\n    </p>\n  </section>)',
           lambda m: "  {{#if field:ooc}}" + m.group(1).lstrip() + "      {{field:ooc}}" + m.group(2) + "{{/if}}", t, count=1, flags=re.S)
# Recent Posts: no background searches. A plain link to Jcink's own search, and the stray </div> goes.
t = re.sub(r'  <section class="fp-section fp-recent">.*?</section>',
           '  <section class="fp-section fp-recent">\n    <h2>Posts</h2>\n    <a class="fp-all-posts" href="index.php?act=Search&amp;CODE=getalluser&amp;mid=<!-- |id| -->">All posts by <!-- |name| --></a>\n  </section>',
           t, count=1, flags=re.S)
assert "field_#" not in t, "unmapped field placeholder left in profile"
write("profile", "profile", t)

# Member list
t = read("memberlist_header")
head = t.split("<script>")[0]
head = sub(head, '''<input type="text" 
             id="memberSearch"
             placeholder="Search by name..."
             class="foundation-search">''', '''<input type="text"
             id="memberSearch"
             placeholder="Filter by name or group..."
             aria-label="Filter members by name or group"
             class="foundation-search">''')
head += '''<script>
(function () {
  var input = document.getElementById("memberSearch");
  var grid = document.getElementById("memberListGrid");
  var empty = document.getElementById("emptyState");
  var cards = document.querySelectorAll(".foundation-member-card");
  if (!cards.length) return;

  // Shrink very long names so they fit the card.
  for (var i = 0; i < cards.length; i++) {
    var nameEl = cards[i].querySelector(".fmc-name");
    if (!nameEl) continue;
    var len = nameEl.textContent.trim().length;
    if (len > 20) nameEl.style.fontSize = Math.max(1, 1.5 - (len - 20) * 0.025) + "rem";
  }

  if (!input) return;
  // Filters the members already on this page. Reads names from the page text, no requests.
  input.addEventListener("input", function () {
    var term = this.value.toLowerCase().trim();
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var name = (cards[i].querySelector(".fmc-name") || {}).textContent || "";
      var group = (cards[i].querySelector(".fmc-group") || {}).textContent || "";
      var match = term === "" || name.toLowerCase().indexOf(term) !== -1 || group.toLowerCase().indexOf(term) !== -1;
      cards[i].style.display = match ? "" : "none";
      if (match) shown++;
    }
    if (empty) empty.style.display = shown === 0 ? "block" : "none";
    if (grid) grid.style.display = shown === 0 ? "none" : "";
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      this.value = "";
      this.dispatchEvent(new Event("input"));
      this.blur();
    }
  });
})();
</script>
'''
write("memberList", "memberlist_head", head)

t = read("memberlist_row")
t = t.split("<script>")[0]  # name sizing moved into the header script
t = sub(t, '''<div class="foundation-member-card"
     data-name="<!-- |member_name| -->"
     data-group="<!-- |g_title| -->"
     data-userid="<!-- |id| -->">''', '<div class="foundation-member-card" data-userid="<!-- |id| -->">')
t = sub(t, '      <div class="fmc-status"></div>\n', "")  # online dot needed the scraper
for role, label in [("age", "Age:"), ("occupation", "Occupation:")]:
    t = sub(t, f"        <li>\n          <strong>{label}</strong>\n          <span><!-- |field_#| --></span>\n        </li>",
            f"        {{{{#if field:{role}}}}}<li>\n          <strong>{label}</strong>\n          <span>{{{{field:{role}}}}}</span>\n        </li>{{{{/if}}}}")
t = re.sub(r'    <div class="fmc-recent">.*?\n    </div>\n', '''    <div class="fmc-recent">
      <a href="index.php?act=Search&amp;CODE=getalluser&amp;mid=<!-- |id| -->">All posts</a>
    </div>
''', t, count=1, flags=re.S)
assert "field_#" not in t and "data-name" not in t
write("memberList", "memberlist_row", t)

# Board stats
t = read("board_stats")
# total_topics is not a documented Jcink macro, so the topic count goes.
t = sub(t, '''          <strong><!-- |total_posts| --></strong> posts in
          <strong><!-- |total_topics| --></strong> topics''', '''          <strong><!-- |total_posts| --></strong> posts''')
t = sub(t, '<a href="/index.php?showuser=1">Staff List</a>', '<a href="/index.php?act=Stats&amp;CODE=leaders">Staff List</a>')
write("boardStats", "board_stats", t)
print("ported 12 templates")
