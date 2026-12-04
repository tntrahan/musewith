// What the preview adds to every page it draws (CLAUDE.md section 7): the watermark, the
// right-click and copy block, links that switch sample pages, and keeping the scroll place.
// src/test/preview.test.ts checks the frame script is valid JavaScript.

// Watermark: a tiled "MuseWith preview" pattern drawn over every page, in the page's own
// styles. Clicks pass through it.
const MARK_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>`;
const PROTECT_CSS = `<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(MARK_SVG)}");}
body{-webkit-user-select:none;user-select:none;}
</style>`;
// The frame reports how far it is scrolled, so a redraw after a change keeps the buyer's place.
// Many skins scroll an inner box, not the window, so the frame reports which element scrolled,
// as its position among its parents (class names change on every draw).
export interface ScrollMark {
  path: number[];
  top: number;
}
const protectJs = (mark: ScrollMark | null) =>
  `<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});` +
  LINKS_JS +
  `var m=${JSON.stringify(mark)};if(m)addEventListener("load",function(){var e=document.documentElement;for(var i=0;i<m.path.length&&e;i++)e=e.children[m.path[i]];if(!e)return;if(e===document.documentElement)scrollTo(0,m.top);else e.scrollTop=m.top;});` +
  `var t;document.addEventListener("scroll",function(ev){var el=ev.target===document?document.documentElement:ev.target;clearTimeout(t);t=setTimeout(function(){var p=[],e=el;while(e&&e!==document.documentElement){p.unshift([].indexOf.call(e.parentElement.children,e));e=e.parentElement;}` +
  `parent.postMessage({mwScroll:{path:p,top:el===document.documentElement?scrollY:el.scrollTop}},"*")},100)},true);})();</script>`;

// Links in the sample pages point at a real Jcink board. Inside the preview, a link to one of
// the five sample pages switches the preview to that page. Any other link, and any form,
// shows a short note instead of leaving the preview. Script links (javascript:, #) still run,
// so toggles and menus work.
const NOTE = "This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";
const LINKS_JS =
  `function note(y){var n=document.getElementById("mw-pv-note");if(!n){n=document.createElement("div");n.id="mw-pv-note";n.setAttribute("role","status");` +
  `n.style.cssText="position:fixed;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3);pointer-events:none;transition:opacity .3s";document.body.appendChild(n);}` +
  `n.style.top=Math.max(8,Math.min(innerHeight-130,(y||0)+18))+"px";n.textContent=${JSON.stringify(NOTE)};n.style.opacity="1";clearTimeout(n.t);n.t=setTimeout(function(){n.style.opacity="0"},3500);}` +
  // No backslashes in this script: it sits inside a template string, which would eat them.
  `function page(h){var u;try{u=new URL(h,"https://board.example/")}catch(x){return null}var path=u.pathname;if(!(path.slice(-9)==="index.php"||path.slice(-1)==="/"))return null;var q=u.searchParams,act=q.get("act");` +
  `if(q.get("showforum"))return"forum";if(q.get("showtopic"))return"topic";if(q.get("showuser"))return"profile";if(act==="Members")return"members";` +
  `if(!act||act==="idx")return"index";return null;}` +
  `document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=(a.getAttribute("href")||"").trim(),t=h.toLowerCase();` +
  `if(!t||t.charAt(0)==="#"||t.indexOf("javascript:")===0)return;e.preventDefault();var p=page(h);if(p)parent.postMessage({mwGo:p},"*");else note(e.clientY);},true);` +
  `document.addEventListener("submit",function(e){e.preventDefault();var r=e.target.getBoundingClientRect();note(r.bottom);},true);`;

export function protect(html: string, mark: ScrollMark | null): string {
  return html.replace("</head>", `${PROTECT_CSS}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/, `${protectJs(mark)}</body>`);
}

