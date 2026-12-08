// What the preview adds to every page it draws (CLAUDE.md section 7): the watermark and the
// copy block in the page's own styles, then window.__MW (this render's FrameBoot) and the frame
// runtime from src/editor/frame/, bundled by scripts/build-preview.ts and handed to the page
// bundle as __MW_FRAME__. src/test/preview.test.ts checks the bundle is valid JavaScript.

import type { FrameBoot } from "../editor/protocol";

// Watermark: a tiled "MuseWith preview" pattern drawn over every page, in the page's own
// styles. Clicks pass through it.
const MARK_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>`;
const PROTECT_CSS = `<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(MARK_SVG)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`;

// Script text safe inside <script>: no "</script" and no "<!--" can end or bend it.
const inScript = (s: string) => s.replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");

export function protect(html: string, boot: FrameBoot, code: string): string {
  const js = `<script>window.__MW=${JSON.stringify(boot).replace(/</g, "\\u003c")}</script><script>${inScript(code)}</script>`;
  // Function replacers: the bundle is full of "$" patterns a string replacement would expand.
  return html.replace("</head>", () => `${PROTECT_CSS}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/, () => `${js}</body>`);
}
