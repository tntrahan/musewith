// Builds the free templates section of musewith.app from templates/.
// Run: npx tsx scripts/build-template-pages.ts
// Writes site/templates/: an index page, one page per template (live demo, copy button,
// directions from its README) and the files those pages use. The pages are plain HTML, so
// Cloudflare serves them free with no build step. Rerun after adding or changing a template,
// and commit the result.
// Which templates go live: scripts/site-templates.json, in the order listed.
import fs from "node:fs";
import path from "node:path";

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
// README sections shown on a template's page, in this order. Others (like the directory
// post outline, which is Tracey's own planning) stay off the site.
const SECTIONS = ["Features", "Where to paste", "What to edit", "Removing the comments", "Fonts and licenses", "Template rules it follows", "Credit"];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// A small Markdown reader for the subset the READMEs use: headings, lists, paragraphs,
// bold, inline code and links. Images are dropped (the page shows the live demo instead).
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
  for (const raw of md.split("\n")) {
    const line = raw.trimEnd();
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
  };
}

const head = (title: string, description: string, depth: number) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="icon" type="image/png" href="/musewith-kit-profile-800.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Afacad+Flux:wght@400..700&family=Inter:wght@400..700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/templates/templates.css">
  <script src="/account.js"></script>
</head>
<body class="mw-wide${depth ? " mw-template-page" : ""}">`;

const brand = `  <header class="brand brand-small">
    <a href="/" class="brand-link"><img src="/musewith-mark-teal-light.png" alt=""><span class="brand-name"><span class="muse">Muse</span><span class="with">With</span></span></a>
  </header>
  <nav class="account-nav"><a href="/account/" data-mw-account>Log in</a></nav>`;

// Joining MuseWith is the waitlist (Tracey, 2026-12-04). Logged-in members don't see this.
const signup = `    <section class="tpl-join" data-mw-join>
      <h2>Save templates for later</h2>
      <p>Join MuseWith with Discord or Google to save templates, find the ones you copied, and hold your place on the Skin Builder waitlist.</p>
      <p><a class="button" href="/account/">Join MuseWith</a></p>
    </section>`;

const foot = `  <footer>© 2026 MuseWith · <a href="/">Home</a> · <a href="/templates/">Free templates</a> · <a href="/privacy/">Privacy</a></footer>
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
  const sections = t.sections.map((s) => `      <section>\n        <h3>${esc(s.title)}</h3>\n${s.html}\n      </section>`).join("\n");
  return `${head(`${t.name}: free ${t.kind.toLowerCase()} | MuseWith`, t.summary, 2)}
${brand}
  <main>
    <p class="crumbs"><a href="/templates/">Free templates</a> › ${esc(TYPE_NAMES[t.type] ?? t.kind)}</p>
    <h1 class="tpl-title">${esc(t.name)}</h1>
    <p class="tpl-meta">${esc(t.kind)}${t.genre ? ` · ${esc(t.genre)}` : ""}</p>
    <p>${inline(t.summary)}</p>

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
        <button type="button" class="button button-quiet" id="save" aria-pressed="false">Save for later</button>
      </div>
    </div>
    <p class="small" id="copied" role="status"></p>
    <pre class="tpl-code"><code id="code">${esc(t.code)}</code></pre>

    <div class="tpl-docs">
${sections}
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
      document.getElementById("copy").addEventListener("click", function () {
        // Counts the press for Tracey's template numbers. Sends only which template.
        mwAccount.post("/api/copy", { slug: slug }).catch(function () {});
        var text = document.getElementById("code").textContent;
        var done = function () { document.getElementById("copied").textContent = "Copied. Paste it where the directions below say."; };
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
      (g) => `    <section class="tpl-group">
      <h2>${esc(TYPE_NAMES[g.type])}</h2>
      <ul class="tpl-grid">
${g.items
  .map(
    (t) => `        <li class="tpl-card">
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
  <main>
    <h1 class="tpl-title">Free templates</h1>
    <p>Free to use on any roleplay board. Preview each one live, copy the code, and keep the small credit link. Designed and tested by Parrish.</p>
${body}

${signup}
  </main>
${foot}`;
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
}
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
