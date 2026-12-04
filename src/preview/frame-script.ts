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

// Move mode (Tracey, 2026-12-04): things a part marks with data-mw-move can be dragged, or
// nudged with the arrow keys. The frame moves the box live, then tells the preview page the
// new place as x and y from 0 to 1 across the area it sits in. The page saves it in the spec
// and redraws, so what the buyer sees is what the skin's CSS does. Links and forms inside a
// movable box do nothing while moving. Same rule as above: no backslashes.
const MOVE_CSS = `<style>[data-mw-move]{outline:2px dashed #e0603f;outline-offset:4px;cursor:move;touch-action:none}[data-mw-move]:focus-visible{outline-style:solid}</style>`;
const MOVE_JS =
  `(function(){var drag=null;` +
  `function place(el,x,y){var X=(x*100).toFixed(1)+"%",Y=(y*100).toFixed(1)+"%";el.style.position="absolute";el.style.left="calc(16px + (100% - 32px) * "+x+")";el.style.top="calc(16px + (100% - 32px) * "+y+")";el.style.transform="translate(-"+X+",-"+Y+")";el.style.margin="0";}` +
  `function where(el){var a=el.offsetParent||document.body,ar=a.getBoundingClientRect(),r=el.getBoundingClientRect(),w=ar.width-r.width-32,h=ar.height-r.height-32;` +
  `return{x:w>0?Math.min(1,Math.max(0,(r.left-ar.left-16)/w)):0.5,y:h>0?Math.min(1,Math.max(0,(r.top-ar.top-16)/h)):0.5,a:ar,w:w,h:h,r:r};}` +
  `function send(el,x,y){parent.postMessage({mwMove:{id:el.getAttribute("data-mw-move"),x:Math.round(x*100)/100,y:Math.round(y*100)/100}},"*");}` +
  `document.querySelectorAll("[data-mw-move]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Movable box. Drag it, or use the arrow keys.");` +
  `el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();var p=where(el),st=e.shiftKey?0.1:0.02,x=Math.min(1,Math.max(0,p.x+k[0]*st)),y=Math.min(1,Math.max(0,p.y+k[1]*st));place(el,x,y);send(el,x,y);});});` +
  `document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-move]");if(!el)return;e.preventDefault();var p=where(el);drag={el:el,sx:e.clientX,sy:e.clientY,p:p,x:p.x,y:p.y};el.setPointerCapture(e.pointerId);},true);` +
  `document.addEventListener("pointermove",function(e){if(!drag)return;var p=drag.p,x=p.w>0?Math.min(1,Math.max(0,(p.r.left-p.a.left-16+e.clientX-drag.sx)/p.w)):0.5,y=p.h>0?Math.min(1,Math.max(0,(p.r.top-p.a.top-16+e.clientY-drag.sy)/p.h)):0.5;drag.x=x;drag.y=y;place(drag.el,x,y);},true);` +
  `document.addEventListener("pointerup",function(){if(!drag)return;var d=drag;drag=null;if(d.x!==d.p.x||d.y!==d.p.y)send(d.el,d.x,d.y);},true);` +
  `document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-move]")){e.preventDefault();e.stopImmediatePropagation();}},true);` +
  `})();`;

export function protect(html: string, mark: ScrollMark | null, move = false): string {
  const css = PROTECT_CSS + (move ? MOVE_CSS : "");
  const js = move ? protectJs(mark).replace("</script>", `${MOVE_JS}</script>`) : protectJs(mark);
  return html.replace("</head>", `${css}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/, `${js}</body>`);
}

