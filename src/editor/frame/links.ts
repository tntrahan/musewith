// Links in the sample pages point at a real Jcink board (port of the old LINKS_JS). A link to
// one of the five sample pages switches the preview to that page. Any other link, and any
// form, shows a short note instead of leaving the preview. Script links (javascript:, #) still
// run, so toggles and menus work. In pick mode a click picks first, so this covers what is left.

import type { PreviewPageId } from "../protocol";

const NOTE = "This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";

export function samplePage(href: string): PreviewPageId | null {
  let u: URL;
  try {
    u = new URL(href, "https://board.example/");
  } catch {
    return null;
  }
  if (!(u.pathname.endsWith("index.php") || u.pathname.endsWith("/"))) return null;
  const q = u.searchParams;
  const act = q.get("act");
  if (q.get("showforum")) return "forum";
  if (q.get("showtopic")) return "topic";
  if (q.get("showuser")) return "profile";
  if (act === "Members") return "members";
  if (!act || act === "idx") return "index";
  return null;
}

export function startLinks(doc: Document, go: (page: PreviewPageId) => void, note: (text: string, y: number) => void): void {
  doc.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const h = (a.getAttribute("href") ?? "").trim();
      const t = h.toLowerCase();
      if (!t || t.startsWith("#") || t.startsWith("javascript:")) return;
      e.preventDefault();
      const p = samplePage(h);
      if (p) go(p);
      else note(NOTE, e.clientY);
    },
    true,
  );
  doc.addEventListener(
    "submit",
    (e) => {
      e.preventDefault();
      note(NOTE, (e.target as Element).getBoundingClientRect().bottom);
    },
    true,
  );
}
