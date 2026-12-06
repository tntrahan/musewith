// Builds the free templates section of musewith.app from templates/.
// Run: npx tsx scripts/build-template-pages.ts
// Writes site/templates/: an index page, one page per template (live demo, copy button,
// directions from its README) and the files those pages use. The pages are plain HTML, so
// Cloudflare serves them free with no build step. Rerun after adding or changing a template,
// and commit the result.
// Which templates go live: scripts/site-templates.json, in the order listed.
import fs from "node:fs";
import path from "node:path";
import { buildSync } from "esbuild";
import { esc, pageHead, siteFooter, topBar } from "./site-layout.ts";

const root = process.cwd();
const outDir = path.join(root, "site", "templates");
const list: string[] = JSON.parse(fs.readFileSync(path.join(root, "scripts", "site-templates.json"), "utf8")).published;

const TYPE_NAMES: Record<string, string> = {
  "post-templates": "Post templates",
  "face-claims": "Face claim lists",
  "member-directories": "Member directories",
  "guidebooks": "Guidebooks",
  "rules": "Rules pages",
};
// README sections shown on a template's page, as tabs, in this order (Tracey, 2026-12-05).
// Others stay off the site: "Template rules it follows" is for whoever maintains the templates,
// and the directory post outline is Tracey's own planning.
const SECTIONS = ["Features", "Where to paste", "What to edit", "Fonts and credit"];
// Class name per section, for its color in site-templates.css.
const SECTION_KEYS: Record<string, string> = {
  "Features": "features",
  "Where to paste": "paste",
  "What to edit": "edit",
  "Fonts and credit": "fonts",
};
// Short tab names, so all four fit on one line in the sidebar and on phones.
const TAB_NAMES: Record<string, string> = { "Where to paste": "Paste", "What to edit": "Edit" };


// A small Markdown reader for the subset the READMEs use: headings, lists, paragraphs,
// fenced code, bold, inline code and links. Images are dropped (the page shows the live demo instead).
function inline(s: string): string {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
}
function markdown(md: string): string {
  const out: string[] = [];
  let list: "ul" | "ol" | null = null;
  let para: string[] = [];
  const flush = () => {
    if (para.length) out.push(`<p>${inline(para.join(" "))}</p>`);
    para = [];
  };
  const close = () => {
    if (list) out.push(`</${list}>`);
    list = null;
  };
  let fence: string[] | null = null;
  for (const raw of md.split("\n")) {
    const line = raw.trimEnd();
    // Fenced code: a snippet to copy, with its own Copy button.
    if (/^```/.test(line)) {
      if (fence) {
        out.push(`<div class="tpl-snippet"><button type="button" class="tpl-snip-copy">Copy</button><pre><code>${esc(fence.join("\n"))}</code></pre></div>`);
        fence = null;
      } else {
        flush();
        close();
        fence = [];
      }
      continue;
    }
    if (fence) {
      fence.push(raw);
      continue;
    }
    if (/^!\[/.test(line)) continue;
    const bullet = line.match(/^\s*-\s+(.*)$/);
    const num = line.match(/^\s*\d+\.\s+(.*)$/);
    const head = line.match(/^(#{3,6})\s+(.*)$/);
    if (bullet || num) {
      flush();
      const kind = bullet ? "ul" : "ol";
      if (list !== kind) {
        close();
        out.push(`<${kind}>`);
        list = kind;
      }
      out.push(`<li>${inline((bullet ?? num)![1])}</li>`);
    } else if (head) {
      flush();
      close();
      out.push(`<h4>${inline(head[2])}</h4>`);
    } else if (!line.trim()) {
      flush();
      close();
    } else {
      close();
      para.push(line.trim());
    }
  }
  flush();
  close();
  return out.join("\n");
}

interface Template {
  type: string;
  slug: string;
  name: string;
  kind: string;
  genre: string;
  summary: string;
  sections: { title: string; html: string }[];
  code: string;
  hasScript: boolean;
  // The Free Lite Edits map (templates/<type>/<name>/lite.json), when the template has one.
  lite: unknown | null;
}

function readTemplate(id: string): Template {
  const [type, slug] = id.split("/");
  const dir = path.join(root, "templates", type, slug);
  const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
  const code = fs.readFileSync(path.join(dir, "template.html"), "utf8");
  const name = readme.match(/^#\s+(.+)$/m)?.[1].trim() ?? slug;
  const meta = readme.match(/^\*\*(.+?)\*\*\s*·\s*(.+)$/m);
  // The summary is the first plain paragraph after the title and the type line.
  const intro = readme.split(/^##\s/m)[0].split("\n").filter((l) => l.trim() && !/^#|^\*\*|^!\[/.test(l.trim()));
  const parts = readme.split(/^##\s+/m).slice(1);
  const sections: { title: string; html: string }[] = [];
  for (const title of SECTIONS) {
    const part = parts.find((p) => p.split("\n")[0].trim() === title);
    if (part) sections.push({ title, html: markdown(part.split("\n").slice(1).join("\n")) });
  }
  return {
    type,
    slug,
    name,
    kind: meta?.[1] ?? TYPE_NAMES[type] ?? type,
    genre: meta?.[2].trim() ?? "",
    summary: intro.join(" "),
    sections,
    code,
    hasScript: /<script/i.test(code),
    lite: fs.existsSync(path.join(dir, "lite.json")) ? JSON.parse(fs.readFileSync(path.join(dir, "lite.json"), "utf8")) : null,
  };
}

const head = (title: string, description: string, depth: number) =>
  `${pageHead({ title, description, tab: "templates", styles: ["/templates/templates.css"] })}
<body class="mw-wide${depth ? " mw-template-page" : ""}">`;

const brand = topBar("templates");

// Joining MuseWith is the waitlist (Tracey, 2026-12-04). Logged-in members don't see this.
const signup = `    <section class="tpl-join" data-mw-join>
      <h2>Save templates for later</h2>
      <p>Join MuseWith with Discord or Google to save templates, find the ones you copied, and hold your place on the Skin Builder waitlist.</p>
      <p><a class="button" href="/account/">Join MuseWith</a></p>
    </section>`;

const foot = `${siteFooter()}
</body>
</html>
`;

// The demo page a template's live preview loads. Post templates sit on a plain grey page,
// the way they sit in a skin's post area. It reports its height so the frame fits it.
function demoPage(t: Template): string {
  let html = t.code.replace(/\[\/?dohtml\]/gi, "");
  const report = `<script>(function(){function send(){parent.postMessage({mwDemoHeight:document.documentElement.scrollHeight},"*")}addEventListener("load",send);new ResizeObserver(send).observe(document.documentElement)})();</script>`;
  if (!/<html/i.test(html)) {
    html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(t.name)} demo</title></head><body style="margin:0;padding:24px 10px;background:#d9d9d9">${html}${report}</body></html>`;
  } else {
    html = html.replace(/<\/body>/i, `${report}</body>`);
  }
  return html;
}

// "Email us" link with the template filled in, so reports arrive in Tracey's inbox labeled.
function reportLink(t: Template): string {
  const subject = `Problem with ${t.name} (free template)`;
  const body = [
    `Template: ${t.name}`,
    `Page: https://musewith.app/templates/${t.type}/${t.slug}/`,
    "",
    "What went wrong:",
    "",
    "Where you pasted it (board address, and a post or Webpage Maker page):",
    "",
    "Browser and device:",
    "",
  ].join("\n");
  return esc(`mailto:hello@musewith.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
}

function templatePage(t: Template): string {
  // The README sections are tabs, each with its own color (Tracey, 2026-12-05).
  // On desktop they sit in a sidebar beside the preview and code. On phones they sit below.
  // Without the page script every panel shows, one after another.
  const tabs = t.sections
    .map((s, i) => {
      const key = SECTION_KEYS[s.title] ?? "other";
      return `          <button type="button" role="tab" class="tpl-tab tpl-c-${key}" id="tab-${key}" aria-controls="panel-${key}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(TAB_NAMES[s.title] ?? s.title)}</button>`;
    })
    .join("\n");
  const terms = searchTerms(t);
  const pills = terms.length
    ? `\n            <p class="tpl-tags-head">Find it by searching</p>\n            <ul class="tpl-tags">${terms.map((w) => `<li><a href="/templates/?q=${encodeURIComponent(w)}">${esc(w)}</a></li>`).join("")}</ul>`
    : "";
  const panels = t.sections
    .map((s) => {
      const key = SECTION_KEYS[s.title] ?? "other";
      const extra = s.title === "Features" ? pills : "";
      return `          <div class="tpl-panel tpl-c-${key}" role="tabpanel" id="panel-${key}" aria-labelledby="tab-${key}">\n            <h3 class="tpl-panel-title">${esc(s.title)}</h3>\n${s.html}${extra}\n          </div>`;
    })
    .join("\n");
  return `${head(`${t.name}: free ${t.kind.toLowerCase()} | MuseWith`, t.summary, 2)}
${brand}
  <main id="main">
    <p class="crumbs"><a href="/templates/">Free templates</a> › ${esc(TYPE_NAMES[t.type] ?? t.kind)}</p>
    <h1 class="tpl-title">${esc(t.name)}</h1>
    <p class="tpl-meta">${esc(t.kind)}${t.genre ? ` · ${esc(t.genre)}` : ""}</p>
    <p>${inline(t.summary)}</p>

    <div class="tpl-layout">
      <div class="tpl-main">
    <div class="tpl-demo-bar">
      <h2>Live preview</h2>
      <div class="tpl-widths" role="group" aria-label="Preview width">
        <button type="button" class="tpl-width" data-width="100%" aria-pressed="true">Desktop</button>
        <button type="button" class="tpl-width" data-width="375px" aria-pressed="false">Phone</button>
      </div>
    </div>
    <div class="tpl-demo-wrap">
      <iframe class="tpl-demo" src="demo.html" title="Live preview of ${esc(t.name)}" loading="lazy" sandbox="allow-scripts"></iframe>
    </div>

    <div class="tpl-code-bar">
      <h2>The code</h2>
      <div class="tpl-actions">
        <button type="button" class="button" id="copy">Copy code</button>
        <a class="button button-quiet" href="template.txt" download="${esc(t.slug)}.html">Download</a>
        <button type="button" class="button button-quiet" id="save" aria-pressed="false">Save for later</button>${t.lite ? `\n        <a class="button button-quiet" href="edit/">Free Lite Edits</a>` : ""}
      </div>
    </div>
    <p class="small" id="copied" role="status"></p>
    <pre class="tpl-code"><code id="code">${esc(t.code)}</code></pre>
      </div>

      <aside class="tpl-side" aria-label="About this template">
        <h2>How to use it</h2>
        <div class="tpl-tabs" role="tablist" aria-label="How to use it">
${tabs}
        </div>
${panels}
      </aside>
    </div>

    <h2>Something wrong?</h2>
    <p>If this template breaks or looks wrong on your board, <a href="${reportLink(t)}">email us about ${esc(t.name)}</a>. A screenshot helps.</p>

${signup}
  </main>
${foot.replace("</body>", `  <script>
    // Live preview width, the copy button, saving, and fitting the preview frame to its content.
    (function () {
      var slug = ${JSON.stringify(`${t.type}/${t.slug}`)};
      var frame = document.querySelector(".tpl-demo");
      addEventListener("message", function (e) {
        if (e.source === frame.contentWindow && e.data && e.data.mwDemoHeight) frame.style.height = Math.min(e.data.mwDemoHeight, 4000) + "px";
      });
      document.querySelectorAll(".tpl-width").forEach(function (b) {
        b.addEventListener("click", function () {
          document.querySelectorAll(".tpl-width").forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
          frame.style.width = b.dataset.width;
        });
      });
      // Tabs: one panel at a time. Arrow keys move between tabs.
      var tabs = [].slice.call(document.querySelectorAll(".tpl-tab"));
      function pick(tab, focus) {
        tabs.forEach(function (o) {
          var on = o === tab;
          o.setAttribute("aria-selected", on ? "true" : "false");
          o.tabIndex = on ? 0 : -1;
          document.getElementById(o.getAttribute("aria-controls")).hidden = !on;
        });
        if (focus) tab.focus();
      }
      tabs.forEach(function (tab, i) {
        tab.addEventListener("click", function () { pick(tab); });
        tab.addEventListener("keydown", function (e) {
          var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
          if (n === null) return;
          e.preventDefault();
          pick(tabs[(n + tabs.length) % tabs.length], true);
        });
      });
      if (tabs.length) { document.querySelector(".tpl-side").classList.add("has-tabs"); pick(tabs[0]); }
      // Copy buttons on the small snippets in What to edit.
      document.querySelectorAll(".tpl-snip-copy").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var text = btn.nextElementSibling.textContent;
          var done = function () { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy"; }, 1500); };
          if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
        });
      });
      document.getElementById("copy").addEventListener("click", function () {
        // Counts the press for Tracey's template numbers. Sends only which template.
        mwAccount.post("/api/copy", { slug: slug }).catch(function () {});
        var text = document.getElementById("code").textContent;
        var done = function () { document.getElementById("copied").textContent = "Copied. Paste it where the directions say."; };
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { select(); });
        else select();
        function select() {
          var r = document.createRange(); r.selectNodeContents(document.getElementById("code"));
          var s = getSelection(); s.removeAllRanges(); s.addRange(r);
          document.getElementById("copied").textContent = "Selected. Press Ctrl+C or Cmd+C to copy.";
        }
      });

      // Save for later. Logged-out visitors go to the join page, then come back and it saves.
      var save = document.getElementById("save");
      var saved = false;
      function show(on) {
        saved = on;
        save.setAttribute("aria-pressed", on ? "true" : "false");
        save.textContent = on ? "Saved ✓" : "Save for later";
      }
      function setSaved(on) {
        return mwAccount.post("/api/favorite", { slug: slug, saved: on }).then(function (r) { if (r.ok) show(on); });
      }
      mwAccount.me().then(function (data) {
        if (!data.user) return;
        document.querySelectorAll("[data-mw-join]").forEach(function (el) { el.hidden = true; });
        show(data.favorites.indexOf(slug) >= 0);
        if (new URLSearchParams(location.search).get("save") === "1") {
          history.replaceState(null, "", location.pathname);
          if (!saved) setSaved(true);
        }
      });
      save.addEventListener("click", function () {
        mwAccount.me().then(function (data) {
          if (!data.user) location.href = "/account/?next=" + encodeURIComponent(location.pathname + "?save=1");
          else setSaved(!saved);
        });
      });
    })();
  </script>
</body>`)}`;
}

function indexPage(all: Template[]): string {
  const groups = Object.keys(TYPE_NAMES)
    .map((type) => ({ type, items: all.filter((t) => t.type === type) }))
    .filter((g) => g.items.length);
  const body = groups
    .map(
      (g) => `    <section class="tpl-group" id="${g.type}">
      <h2>${esc(TYPE_NAMES[g.type])}</h2>
      <ul class="tpl-grid">
${g.items
  .map(
    (t) => `        <li class="tpl-card" data-search="${esc(searchText(t))}">
          <a href="${t.type}/${t.slug}/">
            <img src="${t.type}/${t.slug}/preview.png" alt="" loading="lazy" width="1348" height="972">
            <span class="tpl-card-name">${esc(t.name)}</span>
            <span class="tpl-card-genre">${esc(t.genre)}</span>
          </a>
        </li>`,
  )
  .join("\n")}
      </ul>
    </section>`,
    )
    .join("\n");
  return `${head("Free templates | MuseWith", "Free post templates, face claim lists, member directories, guidebooks and rules pages for Jcink roleplay boards.", 0)}
${brand}
  <main id="main">
    <h1 class="tpl-title">Free templates</h1>
    <p>Free to use on any roleplay board. Preview each one live, copy the code, and keep the small credit link. Designed and tested by Parrish.</p>

    <div class="tpl-find">
      <label for="tpl-search">Search all templates</label>
      <input id="tpl-search" type="search" placeholder="Try christmas, sci-fi or tabs" autocomplete="off">
      <nav class="tpl-jump" aria-label="Template types">
        ${groups.map((g) => `<a href="#${g.type}">${esc(TYPE_NAMES[g.type])}</a>`).join("\n        ")}
      </nav>
      <p class="small" id="tpl-count" role="status"></p>
    </div>
${body}
    <p id="tpl-none" hidden>No templates match that search. Try a genre, a holiday or a type, like "guidebook".</p>

${signup}
  </main>
${foot.replace("</body>", `  <script>
    // Search: hides cards that don't match every word typed, and any type left empty.
    // Searches each template's name, type, genre, summary and features. ?q=word fills it in.
    (function () {
      var box = document.getElementById("tpl-search");
      var cards = document.querySelectorAll(".tpl-card");
      var groups = document.querySelectorAll(".tpl-group");
      function run() {
        var words = box.value.toLowerCase().split(/\\s+/).filter(Boolean);
        var shown = 0;
        cards.forEach(function (c) {
          var text = c.dataset.search;
          var match = words.every(function (w) { return text.indexOf(w) >= 0; });
          c.hidden = !match;
          if (match) shown++;
        });
        groups.forEach(function (g) { g.hidden = !g.querySelector(".tpl-card:not([hidden])"); });
        document.getElementById("tpl-none").hidden = shown > 0;
        document.getElementById("tpl-count").textContent = words.length ? shown + (shown === 1 ? " template matches." : " templates match.") : "";
      }
      var q = new URLSearchParams(location.search).get("q");
      if (q) { box.value = q; run(); }
      box.addEventListener("input", run);
    })();
  </script>
</body>`)}`;
}

// The Free Lite Edits page (Tracey, 2026-12-06). Colors, fonts, image frames and pieces,
// changed in the browser with no code. The work happens in src/lite/ (bundled to lite.js).
// The page carries its own data, so it needs no other requests.
const liteFonts = JSON.parse(fs.readFileSync(path.join(root, "library", "fonts.json"), "utf8"));
const contrastCheck = fs.readFileSync(path.join(root, "scripts", "rendered-contrast.js"), "utf8").trim().replace(/;\s*$/, "");
function litePage(t: Template): string {
  const data = { slug: `${t.type}/${t.slug}`, name: t.name, code: t.code, map: t.lite, fonts: { groups: liteFonts.groups }, contrast: contrastCheck };
  // JSON inside a script tag: escape "<" so no "</script>" can end it early.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  // Kept out of search results while it is in beta. The template page is the one to find.
  const page = `${pageHead({ title: `Edit ${t.name}: Free Lite Edits | MuseWith`, description: `Change ${t.name}'s colors, fonts and image sizes, or take out pieces, with no code.`, tab: "templates", styles: ["/templates/templates.css"], robots: "noindex" })}
<body class="mw-wide mw-template-page">`;
  return `${page}
${brand}
  <main id="main">
    <p class="crumbs"><a href="/templates/">Free templates</a> › <a href="../">${esc(t.name)}</a> › Free Lite Edits</p>
    <h1 class="tpl-title">Edit ${esc(t.name)}</h1>
    <p>Change the colors, fonts and image sizes, or take out pieces you don't need. You can't break it. Reset puts everything back.</p>

    <!-- Desktop: preview and code on the left, controls on the right. Phones: preview, controls, code. -->
    <div class="tpl-layout lite-layout">
      <div class="tpl-main lite-preview">
    <div class="tpl-demo-bar">
      <h2>Your version</h2>
      <div class="tpl-widths" role="group" aria-label="Preview width">
        <button type="button" class="tpl-width" data-width="100%" aria-pressed="true">Desktop</button>
        <button type="button" class="tpl-width" data-width="375px" aria-pressed="false">Phone</button>
      </div>
    </div>
    <div class="tpl-demo-wrap">
      <iframe class="tpl-demo" id="lite-frame" title="Preview of your edited ${esc(t.name)}" sandbox="allow-scripts"></iframe>
    </div>
      </div>

      <aside class="tpl-side has-tabs" aria-label="Edit ${esc(t.name)}">
        <h2>Change it</h2>
        <div class="tpl-tabs" id="lite-tabs" role="tablist" aria-label="Change it"></div>
        <div id="lite-panels"></div>
        <div class="lite-note" id="lite-contrast" role="status" hidden></div>
        <noscript><p>The editor needs JavaScript. You can still <a href="../">copy the original</a>.</p></noscript>
      </aside>

      <div class="tpl-main lite-out">
    <div class="tpl-code-bar">
      <h2>Your code</h2>
      <div class="tpl-actions">
        <button type="button" class="button" id="lite-copy">Copy my code</button>
        <button type="button" class="button button-quiet" id="lite-download">Download</button>
        <button type="button" class="button button-quiet" id="lite-reset">Reset</button>
      </div>
    </div>
    <label class="lite-row lite-notes"><input type="checkbox" id="lite-notes" checked> <span>${/<html/i.test(t.code) ? "Remove the notes for me. The START and END lines stay, so you can still find the part that goes in a post." : "Remove the notes for me. Jcink shows HTML comments in posts, so this takes them out."}</span></label>
    <p class="small" id="lite-status" role="status"></p>
    <p class="lite-note" id="lite-jcink" hidden></p>
    <details class="lite-code">
      <summary>See the code</summary>
      <pre class="tpl-code"><code id="lite-code"></code></pre>
    </details>
    <p>Want a whole skin to match? <a href="/skin-builder/">See the Skin Builder</a>.</p>
      </div>
    </div>
  </main>
  <script type="application/json" id="lite-data">${json}</script>
  <script src="/templates/lite.js" defer></script>
${foot}`;
}

// Other words RPers search with. When a template's text has the key, the words are added.
const ALSO: Record<string, string> = {
  "science fiction": "sci-fi scifi space",
  christmas: "xmas holiday winter",
  "post-apocalyptic": "apocalypse apocalyptic postapoc dystopian",
  supernatural: "paranormal",
  "face claim": "fc faceclaim",
  "member director": "members roster",
  guidebook: "guide lore",
  rules: "rulebook",
  "slice of life": "sol",
  historical: "period",
};

// Spellings the search still finds, left off the pills so they don't crowd them.
const PILL_SKIP = ["scifi", "faceclaim", "postapoc", "apocalyptic"];

// Search words shown as pills on a template's page. Each one finds this template on the index.
function searchTerms(t: Template): string[] {
  const genre = t.genre
    .replace(/\(([^)]*)\)/g, ", $1")
    .split(/,|\band\b|\bto\b/i)
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w && w !== "any genre" && w.split(" ").length <= 4);
  const base = [t.kind.toLowerCase(), ...genre];
  // Extra words only from the type and genre, so a feature like "brass rules" adds no "rulebook".
  const label = `${t.kind} ${t.genre}`.toLowerCase();
  const also = Object.entries(ALSO)
    .filter(([key]) => label.includes(key))
    .flatMap(([, words]) => words.split(" "));
  const text = searchText(t);
  return [...new Set([...base, ...also])].filter((w) => !PILL_SKIP.includes(w) && text.includes(w));
}

// Everything a search can match on a template's card, lowercased.
function searchText(t: Template): string {
  const features = t.sections.find((s) => s.title === "Features")?.html ?? "";
  const text = [t.name, t.kind, TYPE_NAMES[t.type] ?? "", t.genre, t.summary, features.replace(/<[^>]+>/g, " ")]
    .join(" ")
    .replace(/\s+/g, " ")
    .toLowerCase();
  const extra = Object.entries(ALSO).filter(([key]) => text.includes(key)).map(([, words]) => words);
  return [text, ...extra].join(" ");
}

// Build.
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(path.join(root, "scripts", "site-templates.css"), path.join(outDir, "templates.css"));
const all = list.map(readTemplate);
for (const t of all) {
  const dir = path.join(outDir, t.type, t.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), templatePage(t));
  fs.writeFileSync(path.join(dir, "demo.html"), demoPage(t));
  fs.writeFileSync(path.join(dir, "template.txt"), t.code);
  fs.copyFileSync(path.join(root, "templates", t.type, t.slug, "preview.png"), path.join(dir, "preview.png"));
  if (t.lite) {
    fs.mkdirSync(path.join(dir, "edit"), { recursive: true });
    fs.writeFileSync(path.join(dir, "edit", "index.html"), litePage(t));
  }
}
// The Free Lite Edits script, shared by every edit page.
buildSync({ entryPoints: [path.join(root, "src", "lite", "client.ts")], bundle: true, minify: true, format: "iife", target: "es2019", outfile: path.join(outDir, "lite.js"), legalComments: "none" });
fs.writeFileSync(path.join(outDir, "index.html"), indexPage(all));
// Names and addresses for the account page and the numbers page.
fs.writeFileSync(
  path.join(outDir, "list.json"),
  JSON.stringify(
    all.map((t) => ({ slug: `${t.type}/${t.slug}`, name: t.name, kind: t.kind, genre: t.genre, url: `/templates/${t.type}/${t.slug}/` })),
    null,
    1,
  ) + "\n",
);
console.log(`Wrote ${all.length} template pages to site/templates/`);
