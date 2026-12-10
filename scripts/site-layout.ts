// The shared frame of every musewith.app page: <head>, the top bar with tabs and the account
// link, and the footer. Used by scripts/build-site.ts (hand-written pages) and
// scripts/build-template-pages.ts (template pages), so every page matches.
// Change the tabs or the footer here, then rebuild: npx tsx scripts/build-site.ts

export type Tab = "home" | "templates" | "builder" | "none";

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const TABS: { id: Tab; href: string; label: string; note?: string }[] = [
  { id: "home", href: "/", label: "Home" },
  { id: "templates", href: "/templates/", label: "Free templates" },
  { id: "builder", href: "/skin-builder/", label: "Skin Builder", note: "Soon" },
];

export interface PageOptions {
  title: string;
  description: string;
  tab: Tab;
  // Extra stylesheets after /style.css, like the templates section's own.
  styles?: string[];
  // "noindex" keeps a page out of search results (the owner's numbers page).
  robots?: string;
}

export function pageHead(o: PageOptions): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(o.title)}</title>
  <meta name="description" content="${esc(o.description)}">${o.robots ? `\n  <meta name="robots" content="${esc(o.robots)}">` : ""}
  <link rel="icon" type="image/png" href="/musewith-kit-profile-800.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Afacad+Flux:wght@400..700&family=Open+Sans:wght@400..700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">${(o.styles ?? []).map((s) => `\n  <link rel="stylesheet" href="${s}">`).join("")}
  <script src="/account.js"></script>
</head>`;
}

// The top bar: logo and name, the tabs, and the account link (account.js swaps
// "Log in" for "My account" when someone is logged in).
export function topBar(tab: Tab): string {
  const tabs = TABS.map(
    (t) =>
      `<a class="tab" href="${t.href}"${t.id === tab ? ' aria-current="page"' : ""}>${esc(t.label)}${t.note ? ` <span class="tab-note">${esc(t.note)}</span>` : ""}</a>`,
  ).join("\n        ");
  return `  <a class="skip" href="#main">Skip to content</a>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="topbar-brand" href="/"><img src="/musewith-mark-teal-light.png" alt="" width="28" height="56"><span class="brand-name"><span class="muse">Muse</span><span class="with">With</span></span></a>
      <nav class="tabs" aria-label="Site">
        ${tabs}
      </nav>
      <a class="account-link" href="/account/" data-mw-account>Log in</a>
    </div>
  </header>`;
}

// Affiliate buttons in the footer (Tracey, 2026-12-09). Add a site by adding a line here,
// then rebuild: npx tsx scripts/build-site.ts. Images stay on the affiliate's own host.
// Each shows at 88 x 31. Requests come in through /affiliates/ (worker/index.ts, /api/affiliate).
export const AFFILIATES: { name: string; href: string; img: string }[] = [
  { name: "RPG-Directory", href: "http://rpg-directory.com/index.php", img: "https://files.jcink.net/uploads/rpgdirectory/RPGD_Buttons/rpgdbutton4.png" },
  { name: "jCodes", href: "https://jcodesresources.com/", img: "https://files.jcink.net/uploads/cory//jCodesAff.png" },
  { name: "She Returns", href: "https://secondcoming.jcink.net", img: "https://files.jcink.net/uploads2/secondcoming/siteimages/88x31buttonflower.png" },
];

function affiliates(): string {
  const buttons = AFFILIATES.map(
    (a) => `<a href="${esc(a.href)}" target="_blank" rel="noopener" title="${esc(a.name)}"><img src="${esc(a.img)}" alt="${esc(a.name)}" width="88" height="31" loading="lazy"></a>`,
  ).join("\n        ");
  return `    <div class="footer-affiliates">
      <p class="footer-label">Affiliates</p>
      <div class="affiliate-buttons">
        ${buttons}
      </div>
      <p><a href="/affiliates/">Request affiliation</a></p>
    </div>`;
}

export function siteFooter(): string {
  return `  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <p class="footer-name"><span class="muse">Muse</span><span class="with">With</span></p>
        <p>Design tools for online roleplay forums.</p>
      </div>
      <nav aria-label="Footer">
        <a href="/templates/">Free templates</a>
        <a href="/skin-builder/">Skin Builder</a>
        <a href="/account/">Your account</a>
        <a href="/privacy/">Privacy</a>
      </nav>
      <div>
        <p class="footer-label">Contact</p>
        <p><a href="mailto:hello@musewith.app">hello@musewith.app</a></p>
        <p><a href="https://discord.gg/986zFY4aTr" rel="noopener">MuseWith Discord</a>: help, or just come chat</p>
        <p class="footer-tip"><a class="button button-tip" href="https://ko-fi.com/musewith" target="_blank" rel="noopener">Tip on Ko-fi</a></p>
      </div>
    </div>
${affiliates()}
    <p class="footer-copy">© 2026 MuseWith</p>
  </footer>`;
}
