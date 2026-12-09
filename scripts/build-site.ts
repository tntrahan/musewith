// Builds every page of musewith.app into site/.
// Run: npx tsx scripts/build-site.ts   (then commit site/)
// - Hand-written pages live in scripts/site-pages/. Each file is the page's content only.
//   Its first line says where it goes and which tab it belongs to, for example:
//   <!--page {"out": "skin-builder/index.html", "title": "...", "description": "...", "tab": "builder"} -->
//   This script wraps it in the shared frame (scripts/site-layout.ts): head, top bar, footer.
//   Page scripts go after a <!--scripts--> line at the end, and land after the footer.
// - Free template pages come from scripts/build-template-pages.ts, which this also runs.
// Pages stay plain HTML, so Cloudflare serves them free with no build step.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { pageHead, siteFooter, topBar, type Tab } from "./site-layout.ts";

interface Meta {
  out: string;
  title: string;
  description: string;
  tab: Tab;
  // "plain" drops the single white panel (home). "wide" makes the panel wider. "full" is plain
  // and uses the whole window (the skin preview).
  layout?: "plain" | "wide" | "full";
  robots?: string;
}

const root = process.cwd();
const srcDir = path.join(root, "scripts", "site-pages");

// Lists each template on the site, newest first in scripts/site-templates.json, so the
// home page can show them. Filled at build time.
function templateCards(): string {
  const list: string[] = JSON.parse(fs.readFileSync(path.join(root, "scripts", "site-templates.json"), "utf8")).published;
  return list
    .slice(0, 4)
    .map((id) => {
      const readme = fs.readFileSync(path.join(root, "templates", id, "README.md"), "utf8");
      const name = readme.match(/^#\s+(.+)$/m)?.[1].trim() ?? id;
      const genre = readme.match(/^\*\*(.+?)\*\*\s*·\s*(.+)$/m)?.[2].trim() ?? "";
      return `        <li class="tpl-card">
          <a href="/templates/${id}/">
            <img src="/templates/${id}/preview.png" alt="" loading="lazy" width="1348" height="972">
            <span class="tpl-card-name">${name}</span>
            <span class="tpl-card-genre">${genre}</span>
          </a>
        </li>`;
    })
    .join("\n");
}

// Template pages first: the home page links to their pictures.
await import("./build-template-pages.ts");

let count = 0;
for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith(".html"))) {
  const raw = fs.readFileSync(path.join(srcDir, file), "utf8");
  const m = raw.match(/^<!--page\s+(\{.*?\})\s*-->\n/s);
  if (!m) throw new Error(`${file}: first line must be <!--page {...} -->`);
  const meta = JSON.parse(m[1]!) as Meta;
  // Anything after <!--scripts--> goes after the footer, before </body>.
  const [content, scripts = ""] = raw.slice(m[0].length).split("<!--scripts-->");
  const body = content!.replace("<!--#template-cards-->", templateCards());
  // Page scripts carry a stamp of their contents, so a browser never runs an old cached copy
  // against a new page (Tracey, 2026-12-09).
  const stamped = scripts.replace(/<script src="(\/[^"?]+\.js)"/g, (whole, src: string) => {
    const file = path.join(root, "site", src);
    if (!fs.existsSync(file)) return whole;
    return `<script src="${src}?v=${createHash("sha256").update(fs.readFileSync(file)).digest("hex").slice(0, 12)}"`;
  });
  const mainClass = meta.layout === "plain" || meta.layout === "full" ? ' class="plain"' : "";
  const out = `${pageHead({ title: meta.title, description: meta.description, tab: meta.tab, robots: meta.robots })}
<body${meta.layout === "wide" ? ' class="mw-wide"' : meta.layout === "full" ? ' class="mw-full"' : ""}>
${topBar(meta.tab)}
  <main id="main"${mainClass}>
${body.trimEnd()}
  </main>
${siteFooter()}
${stamped.trim() ? stamped.replace(/^\n+/, "").trimEnd() + "\n" : ""}</body>
</html>
`;
  const dest = path.join(root, "site", meta.out);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, out);
  count++;
}
console.log(`Wrote ${count} pages to site/`);
