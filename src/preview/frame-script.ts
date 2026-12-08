import { BLOCK_KINDS } from "../spec/sections";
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
// Undo and Redo keys pressed while the preview has focus go to the page ({mwKey}).
const protectJs = (mark: ScrollMark | null) =>
  `<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});` +
  `document.addEventListener("keydown",function(e){var k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")){e.preventDefault();parent.postMessage({mwKey:{key:e.key,ctrlKey:e.ctrlKey,metaKey:e.metaKey,shiftKey:e.shiftKey}},"*")}},true);` +
  LINKS_JS +
  FIND_JS +
  `var m=${JSON.stringify(mark)};if(m)addEventListener("load",function(){var e=document.documentElement;for(var i=0;i<m.path.length&&e;i++)e=e.children[m.path[i]];if(!e)return;if(e===document.documentElement)scrollTo(0,m.top);else e.scrollTop=m.top;});` +
  `var t;document.addEventListener("scroll",function(ev){var el=ev.target===document?document.documentElement:ev.target;clearTimeout(t);t=setTimeout(function(){var p=[],e=el;while(e&&e!==document.documentElement){p.unshift([].indexOf.call(e.parentElement.children,e));e=e.parentElement;}` +
  `parent.postMessage({mwScroll:{path:p,top:el===document.documentElement?scrollY:el.scrollTop}},"*")},100)},true);})();</script>`;

// Show a color (Tracey, 2026-12-06): when the buyer opens a color in the panel, the preview
// page sends {mwFind:{hex,kind}}. The frame finds what is drawn in that color (text in it,
// boxes filled with it, or lines in it), scrolls the first one into view and flashes them for a
// few seconds. It answers {mwFound:count}, so the page can try another sample page when the
// color isn't on this one. A change redraws the page, which ends the flash. No backslashes.
const FIND_CSS = `@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}.mw-pv-hl{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}`;
const FIND_JS =
  `addEventListener("message",function(e){var f=e.data&&e.data.mwFind;if(e.source!==parent||!f||typeof f.hex!=="string")return;` +
  `var n=parseInt(f.hex.slice(1),16),want="rgb("+(n>>16&255)+", "+(n>>8&255)+", "+(n&255)+")",hits=[];` +
  `document.querySelectorAll(".mw-pv-hl").forEach(function(x){x.classList.remove("mw-pv-hl")});` +
  `var all=document.body.getElementsByTagName("*");for(var i=0;i<all.length&&hits.length<60;i++){var el=all[i],cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")continue;var r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;var ok=false;` +
  `if(f.kind==="text"){if(cs.color===want){for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.textContent.trim()){ok=true;break}}}` +
  `else if(f.kind==="line"){ok=["Top","Right","Bottom","Left"].some(function(s){return parseFloat(cs["border"+s+"Width"])>0&&cs["border"+s+"Color"]===want})}` +
  `else ok=cs.backgroundColor===want&&!hits.some(function(h){return h.contains(el)});if(ok)hits.push(el);}` +
  `if(!document.getElementById("mw-pv-hlcss")){var st=document.createElement("style");st.id="mw-pv-hlcss";st.textContent=${JSON.stringify(FIND_CSS)};document.head.appendChild(st);}` +
  `hits.forEach(function(h){h.classList.add("mw-pv-hl")});if(hits[0])hits[0].scrollIntoView({block:"center",behavior:"smooth"});` +
  `setTimeout(function(){hits.forEach(function(h){h.classList.remove("mw-pv-hl")})},3000);parent.postMessage({mwFound:hits.length},"*");});`;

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

// Pieces in a part's spots (Tracey, 2026-12-05): in move mode each piece carries
// data-mw-piece="<section>.<slot>.<number>". Drag one onto another piece of the same spot to
// put it beside (left or right half), above (top quarter) or below (bottom quarter) it. Drop it
// anywhere else to nudge it by the distance dragged. Arrow keys nudge it by 2px (Shift: 10px).
// Alt and an arrow key move it a row up or down, or a place left or right. The frame tells the
// preview page, which changes the spec and redraws. Runs before MOVE_JS, so a piece inside a
// movable box drags as a piece. Same rule as above: no backslashes.
const PIECE_CSS = `<style>[data-mw-piece]{outline:1px dashed #2f6fd0;outline-offset:2px;cursor:grab;touch-action:none}[data-mw-piece]:focus-visible{outline:2px solid #2f6fd0}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0}</style>`;
const PIECE_JS =
  `(function(){var drag=null,over=null;` +
  `function id(el){return el.getAttribute("data-mw-piece")}function spot(v){var s=v.slice(0,v.indexOf("."));return s==="navigation"?"header":s}` +
  `function send(m){parent.postMessage({mwPiece:m},"*")}` +
  `function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}` +
  `function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&spot(id(t))===spot(id(drag.el))&&id(t)!==id(drag.el)&&mwTakes(drag.el,t)?t:null}` +
  `document.querySelectorAll("[data-mw-piece]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Piece you can move. Drag it, or use the arrow keys. Alt and an arrow key moves it a row or a place.");` +
  `el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0,"left"],ArrowRight:[1,0,"right"],ArrowUp:[0,-1,"up"],ArrowDown:[0,1,"down"]}[e.key];if(!k||e.target!==el)return;e.preventDefault();e.stopPropagation();` +
  `if(e.altKey)send({id:id(el),move:k[2]});else{var st=e.shiftKey?10:2;send({id:id(el),dx:k[0]*st,dy:k[1]*st});}});});` +
  `document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(!el)return;e.preventDefault();e.stopImmediatePropagation();` +
  `drag={el:el,sx:e.clientX,sy:e.clientY,dx:0,dy:0,tray:false};el.style.pointerEvents="none";el.style.zIndex="50";},true);` +
  `document.addEventListener("pointermove",function(e){if(!drag)return;e.stopImmediatePropagation();drag.dx=e.clientX-drag.sx;drag.dy=e.clientY-drag.sy;` +
  `if(!drag.tray&&(Math.abs(drag.dx)>6||Math.abs(drag.dy)>6)){drag.tray=true;mwTrayShow(id(drag.el),drag.el.getAttribute("data-mw-kind"));}mwTrayAt(e.clientX,e.clientY);drag.el.style.translate="calc(var(--mw-nx, 0px) + "+drag.dx+"px) calc(var(--mw-ny, 0px) + "+drag.dy+"px)";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;},true);` +
  `document.addEventListener("pointerup",function(e){if(!drag)return;e.stopImmediatePropagation();var d=drag,t=target(e.clientX,e.clientY),ts=mwTrayAt(e.clientX,e.clientY);mwTrayHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";` +
  `if(t)send({id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)});else if(ts)send({id:id(d.el),toSlot:ts});else if(Math.abs(d.dx)>2||Math.abs(d.dy)>2)send({id:id(d.el),dx:Math.round(d.dx),dy:Math.round(d.dy)});else d.el.style.translate="";},true);` +
  `document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-piece]")){e.preventDefault();e.stopImmediatePropagation();}},true);` +
  `})();`;

// Drag handles (Tracey, 2026-12-06): on Desktop and Tablet, with Move things off, hovering a
// piece outlines it and shows a small grip at its corner. Dragging the grip onto another piece
// of the same component (or another page zone) puts it beside, above or below that piece.
// Dropping it on empty room in its own box lines it up left, center or right there, on a row
// of its own ({mwPiece:{id,side}}), with a guide showing the three choices while it drags.
// Links and buttons inside pieces still work, since only the grip drags. Nudging stays in Move
// things. Same rule as above: no backslashes.
const HANDLE_CSS = `<style>[data-mw-piece].mw-pv-hover{outline:1px dashed #2f6fd0;outline-offset:2px}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0;outline-offset:2px}` +
  `#mw-pv-grip{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-grip:active{cursor:grabbing}#mw-pv-tab{position:fixed;z-index:2147483646;display:none;padding:2px 10px;border-radius:999px;background:#2f6fd0;color:#fff;font:600 12px/20px system-ui,sans-serif;white-space:nowrap;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-trash{position:fixed;z-index:2147483646;display:none;width:24px;height:24px;border-radius:6px;background:#b3261e;color:#fff;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none;align-items:center;justify-content:center}#mw-pv-trash:hover{background:#8c1d18}#mw-pv-trash svg{width:16px;height:16px;display:block}#mw-pv-size{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:nwse-resize;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}</style>`;
const HANDLE_JS =
  `(function(){var g=document.createElement("div"),cur=null,drag=null,over=null;g.id="mw-pv-grip";g.textContent="⠿";g.title="Drag to move this piece";g.setAttribute("aria-hidden","true");document.body.appendChild(g);var sz=document.createElement("div");sz.id="mw-pv-size";sz.textContent="⇲";sz.title="Drag to make this piece wider or taller";sz.setAttribute("aria-hidden","true");document.body.appendChild(sz);var tr=document.createElement("div");tr.id="mw-pv-trash";tr.setAttribute("role","button");tr.innerHTML='<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216 48h-40v-8a24 24 0 0 0-24-24h-48a24 24 0 0 0-24 24v8H40a8 8 0 0 0 0 16h8v144a16 16 0 0 0 16 16h128a16 16 0 0 0 16-16V64h8a8 8 0 0 0 0-16ZM96 40a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8H96Zm96 168H64V64h128Zm-80-104v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0Zm48 0v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0Z"/></svg>';document.body.appendChild(tr);tr.addEventListener("pointerdown",function(e){e.stopPropagation();e.preventDefault()},true);tr.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();var v=cur&&id(cur);show(null);if(v)parent.postMessage({mwRemove:{id:v}},"*")},true);var tb=document.createElement("div"),gcur=null;tb.id="mw-pv-tab";tb.setAttribute("aria-hidden","true");document.body.appendChild(tb);` +
  `function id(el){return el.getAttribute("data-mw-piece")}function sec(v){var s=v.slice(0,v.indexOf("."));return s==="navigation"?"header":s}` +
  `function show(el){if(cur&&cur!==el)cur.classList.remove("mw-pv-hover");if(gcur&&gcur!==el)gcur.classList.remove("mw-pv-hover");cur=el;if(!el){g.style.display="none";sz.style.display="none";tb.style.display="none";tr.style.display="none";gcur=null;return}el.classList.add("mw-pv-hover");var r=vis(el);g.style.left=r.left+2+"px";g.style.top=r.top+2+"px";g.style.display="block";tr.title="Take out "+nm(el)+" (it waits in Add pieces)";tr.setAttribute("aria-label",tr.title);tr.style.left=Math.max(r.left+28,r.right-26)+"px";tr.style.top=r.top+2+"px";tr.style.display="flex";gcur=null;for(var x=el;x;x=x.parentElement&&x.parentElement.closest("[data-mw-piece]")){if(mwInGrid(x)&&mwGridGeo(x.parentElement)){gcur=x;break}}` +
  // A piece that sits inside a grid piece (the board name inside the hero's name panel) covers
  // that box, so the box gets a tab of its own on its top edge, with its name, to move it.
  // The corner grip always resizes the grid piece (Tracey, 2026-12-07).
  `if(gcur){var q=vis(gcur);sz.style.left=Math.max(q.left+28,q.right-24)+"px";sz.style.top=Math.max(q.top+2,q.bottom-24)+"px";sz.style.display="block";sz.title="Drag to make "+nm(gcur)+" bigger or smaller"}else sz.style.display="none";` +
  `if(gcur&&gcur!==el){var q2=vis(gcur);tb.textContent="⠿ "+nm(gcur);tb.title="Drag to move "+nm(gcur);tb.style.display="block";tb.style.left=Math.min(q2.right-tb.offsetWidth-4,Math.max(q2.left+30,q2.left+(q2.right-q2.left-tb.offsetWidth)/2))+"px";tb.style.top=Math.max(2,q2.top-12)+"px";gcur.classList.add("mw-pv-hover")}else tb.style.display="none";}` +
  `function nm(x){var k=x.getAttribute("data-mw-kind");return typeof KN!=="undefined"&&KN[k]?KN[k]:"this box"}` +
  // The part of a piece that shows: inside the boxes that clip it and inside the screen, so
  // both grips can always be grabbed, even when a piece pokes out past its box (Tracey, 2026-12-07).
  `function vis(el){var r=el.getBoundingClientRect(),L=r.left,T=r.top,R=r.right,B=r.bottom;for(var a=el.parentElement;a&&a!==document.documentElement;a=a.parentElement){var o=getComputedStyle(a).overflow;if(o!=="visible"){var q=a.getBoundingClientRect();L=Math.max(L,q.left);T=Math.max(T,q.top);R=Math.min(R,q.right);B=Math.min(B,q.bottom)}}L=Math.max(2,Math.min(L,innerWidth-50));T=Math.max(2,Math.min(T,innerHeight-50));R=Math.min(innerWidth-2,Math.max(R,L+48));B=Math.min(innerHeight-2,Math.max(B,T+48));return{left:L,top:T,right:R,bottom:B}}` +
  `function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}` +
  `function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&sec(id(t))===sec(id(drag.el))&&mwTakes(drag.el,t)?t:null}` +
  // The box a piece lines up in: the first box around it that is wider than the piece, and
  // that holds no other copy of it (every post repeats its pieces).
  `function area(el){var w=el.getBoundingClientRect().width;for(var a=el.parentElement;a&&a!==document.body;a=a.parentElement){var copies=a.querySelectorAll("[data-mw-piece]");for(var i=0;i<copies.length;i++)if(copies[i]!==el&&id(copies[i])===id(el))return null;if(a.getBoundingClientRect().width>w+24)return a}return null}` +
  // While a piece drags over empty room in its own box, a guide shows the box in thirds:
  // dropping it there lines it up left, center or right (Tracey, 2026-12-06).
  `var guide=null;function guideHide(){if(guide){guide.remove();guide=null}}` +
  // A piece inside a box the buyer can place (data-mw-move, like the hero's name panel) also
  // gets the area around that box: dropping it out there moves the whole box left, center or
  // right, since "left" inside a small centered box is not where people mean.
  `function outer(el){var m=el&&el.closest&&el.closest("[data-mw-move]");return m&&m.offsetParent?{box:m,area:m.offsetParent}:null}` +
  `function inside(r,x,y,pad){return x>=r.left&&x<=r.right&&y>=r.top-pad&&y<=r.bottom+pad}` +
  `function third(r,x){var t=(x-r.left)/r.width;return t<1/3?"start":t>2/3?"end":"center"}` +
  `function side(x,y){if(!drag)return null;if(drag.area){var r=drag.area.getBoundingClientRect();if(inside(r,x,y,drag.out?0:40))return{side:third(r,x),r:r,whole:false}}` +
  `if(drag.out&&!mwSpots.some(function(d){var q=d.getBoundingClientRect();return x>=q.left&&x<=q.right&&y>=q.top&&y<=q.bottom})){var b=drag.out.box.getBoundingClientRect(),o=drag.out.area.getBoundingClientRect();if(inside(o,x,y,0)&&!inside(b,x,y,0))return{side:third(o,x),r:o,whole:true}}return null}` +
  `function guideAt(x,y){var s=side(x,y);if(!s){guideHide();return null}var r=s.r,key=s.whole?"w":"p";if(guide&&guide.getAttribute("data-k")!==key)guideHide();if(!guide){guide=document.createElement("div");guide.id="mw-pv-guide";guide.setAttribute("data-k",key);guide.style.cssText="position:fixed;z-index:2147483645;display:flex;pointer-events:none;outline:2px dashed #2f6fd0;border-radius:6px;font:600 13px/1.2 system-ui,sans-serif;color:#fff";` +
  `var words=s.whole?[["start","Move the whole box left"],["center","Whole box to the center"],["end","Move the whole box right"]]:[["start","Line up left"],["center","Center"],["end","Line up right"]];` +
  `words.forEach(function(b){var d=document.createElement("div");d.setAttribute("data-side",b[0]);d.textContent=b[1];d.style.cssText="flex:1;display:flex;align-items:flex-start;justify-content:center;text-align:center;padding:4px 6px 0;background:rgba(47,111,208,.12)";guide.appendChild(d)});document.body.appendChild(guide)}` +
  `guide.style.left=r.left+"px";guide.style.top=r.top+"px";guide.style.width=r.width+"px";guide.style.height=Math.max(28,r.height)+"px";[].forEach.call(guide.children,function(d){var on=d.getAttribute("data-side")===s.side;d.style.background=on?"rgba(47,111,208,.55)":"rgba(47,111,208,.12)";d.style.textShadow=on?"none":"0 0 3px #000"});return s}` +
  // Where the box sits now, as the 0 to 1 places Move things uses (16px from the edges).
  `function boxY(o){var a=o.area.getBoundingClientRect(),r=o.box.getBoundingClientRect(),h=a.height-r.height-32;return h>0?Math.min(1,Math.max(0,Math.round((r.top-a.top-16)/h*100)/100)):0.5}` +
  `document.addEventListener("pointermove",function(e){if(drag||rs)return;if(e.target===g||e.target===sz||e.target===tb||tr.contains(e.target))return;var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(el!==cur)show(el);},true);` +
  `document.addEventListener("scroll",function(){if(!drag&&!rs)show(null)},true);` +
  // A piece in a placement grid drags by cells (gridJs above) and gets a second grip at its
  // bottom-right corner that resizes it by cells ({mwGridSize:{id,w,h}}).
  `function gridFor(x,y){if(!drag)return null;x+=drag.ox;y+=drag.oy;if(drag.area&&inside(drag.area.getBoundingClientRect(),x,y,0))return null;var geo=mwGridAt(x,y,drag.el.getAttribute("data-mw-kind"),drag.el);if(!geo)return null;` +
  `var mine=geo.g===drag.el.parentElement,c=mine?mwCellOf(drag.el):null,w=c?c.w:Math.max(1,Math.round(drag.w/((geo.xs[0][1]-geo.xs[0][0])||1))),h=c?c.h:1;var cell=mwSnap(geo,x,y,w,h,mine?drag.grab:null);if(mwFree(geo,x,y,drag.el))cell=mwFit(geo,x,y,cell,drag.el);return{geo:geo,cell:cell}}` +
  `function down(e,el){if(!el)return;e.preventDefault();tr.style.display="none";var inG=mwInGrid(el),init=null,ox=0,oy=0;if(!inG&&innerWidth>600){var r0=el.getBoundingClientRect();init=mwMakeGrid(el);if(init){inG=true;var r1=el.getBoundingClientRect();ox=r1.left-r0.left;oy=r1.top-r0.top;e={clientX:e.clientX+ox,clientY:e.clientY+oy,pointerId:e.pointerId}}}var inits=mwMakeOthers(el,init);drag={el:el,sx:e.clientX,sy:e.clientY,ox:ox,oy:oy,w:el.getBoundingClientRect().width,area:inG?null:area(el),out:inG?null:outer(el),grab:null,init:init,inits:inits};if(drag.out&&drag.area&&!drag.out.box.contains(drag.area))drag.area=null;` +
  `if(inG){var geo=mwGridGeo(el.parentElement),c=mwCellOf(el);if(geo)drag.grab=[Math.max(0,Math.min(c.w-1,mwNear(geo.xs,e.clientX)-(c.c-1))),Math.max(0,Math.min(c.h-1,mwNear(geo.ys,e.clientY)-(c.r-1)))]}` +
  `g.setPointerCapture(e.pointerId);el.style.pointerEvents="none";el.style.zIndex="50";el.style.opacity=".75";g.style.display="none";sz.style.display="none";tb.style.display="none";mwTrayShow(id(el),el.getAttribute("data-mw-kind"));}g.addEventListener("pointerdown",function(e){down(e,cur)});tb.addEventListener("pointerdown",function(e){down(e,gcur)});` +
  `g.addEventListener("pointermove",function(e){if(!drag)return;drag.el.style.translate=(e.clientX+drag.ox-drag.sx)+"px "+(e.clientY+drag.oy-drag.sy)+"px";var t=target(e.clientX,e.clientY);if(mwInGrid(t))t=null;var gr=t?null:gridFor(e.clientX,e.clientY),ts=t||gr?(mwTrayAt(-1,-1),null):mwTrayAt(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;` +
  `if(gr)mwGridShow(gr.geo,gr.cell,drag.el);else mwGridHide();var sd=null;if(t||ts||gr)guideHide();else sd=guideAt(e.clientX,e.clientY);if(!t&&!ts&&!gr&&!sd){var nb=mwNearPiece(e.clientX,e.clientY,drag.el);if(nb){if(over&&over!==nb.t)over.classList.remove("mw-pv-drop");nb.t.classList.add("mw-pv-drop");over=nb.t}}});` +
  `g.addEventListener("pointerup",function(e){if(!drag)return;var t=target(e.clientX,e.clientY);if(mwInGrid(t))t=null;var gr=t?null:gridFor(e.clientX,e.clientY),d=drag,ts=t||gr?null:mwTrayAt(e.clientX,e.clientY),s=t||ts||gr?null:side(e.clientX,e.clientY),nb=t||ts||gr||s?null:mwNearPiece(e.clientX,e.clientY,drag.el);mwTrayHide();guideHide();mwGridHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";d.el.style.opacity="";d.el.style.translate="";` +
  `if(gr)parent.postMessage({mwGrid:{id:id(d.el),grid:gr.geo.g.getAttribute("data-mw-grid"),cell:gr.cell,init:d.inits?d.inits[gr.geo.g.getAttribute("data-mw-grid")]:undefined}},"*");else if(t)parent.postMessage({mwPiece:{id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)}},"*");else if(ts)parent.postMessage({mwPiece:{id:id(d.el),toSlot:ts}},"*");else if(nb)parent.postMessage({mwPiece:{id:id(d.el),to:id(nb.t),where:nb.where}},"*");else if(s&&s.whole)parent.postMessage({mwMove:{id:d.out.box.getAttribute("data-mw-move"),x:s.side==="start"?0:s.side==="end"?1:0.5,y:boxY(d.out)}},"*");else if(s)parent.postMessage({mwPiece:{id:id(d.el),side:s.side}},"*");else{show(null);if(d.init)parent.postMessage({mwRedraw:1},"*")}});` +
  `var rs=null;sz.addEventListener("pointerdown",function(e){if(!gcur)return;var geo=mwGridGeo(gcur.parentElement);if(!geo)return;e.preventDefault();e.stopPropagation();rs={el:gcur,geo:geo,c:mwCellOf(gcur),cell:null};sz.setPointerCapture(e.pointerId);g.style.display="none";tb.style.display="none";});` +
  `sz.addEventListener("pointermove",function(e){if(!rs)return;var c=rs.c,w=Math.max(1,Math.min(rs.geo.cols-c.c+1,mwNear(rs.geo.xs,e.clientX)-c.c+2)),h=Math.max(1,mwNear(rs.geo.ys,e.clientY)-c.r+2);while(w>1&&mwClash(rs.geo,{c:c.c,w:w,r:c.r,h:Math.min(h,c.h)},rs.el).length)w--;while(h>1&&mwClash(rs.geo,{c:c.c,w:w,r:c.r,h:h},rs.el).length)h--;rs.cell={c:c.c,w:w,r:c.r,h:h};mwGridShow(rs.geo,rs.cell,rs.el,w+" by "+h);});` +
  `sz.addEventListener("pointerup",function(){if(!rs)return;var r=rs;rs=null;mwGridHide();show(null);if(r.cell&&(r.cell.w!==r.c.w||r.cell.h!==r.c.h))parent.postMessage({mwGridSize:{id:id(r.el),w:r.cell.w,h:r.cell.h}},"*");});` +
  `})();`;

// While a piece drags, every empty spot that takes it lights up where it really sits on the
// page (Tracey, 2026-12-07: "let pieces drop anywhere on the page"), since an empty spot has
// no piece to drop on. Empty spots leave an <mw-drop data-mw-slot> marker in the drag modes
// (src/render/blocks.ts), which takes no room. Spots above the header, above the board and in
// the footer show as a bar across the page, the left and right sides as strips beside the
// board, and the room beside a panel as that room. A spot with no marker on this page (one
// hidden on this screen) goes in a tray along the bottom. Dropping on one sends
// {mwPiece:{id,toSlot}}. slots: "<section>.<slot>", its label and the kinds it takes.
export interface EmptySlot {
  id: string;
  label: string;
  kinds: string[];
  /** True when the spot holds nothing yet. */
  empty: boolean;
  /** Kinds of the layout's own pieces it holds (each shows once per component). */
  held: string[];
}
const trayJs = (slots: EmptySlot[]) =>
  `var mwSlots=${JSON.stringify(slots).replace(/</g, "\\u003c")},mwSpots=[];` +
  `function mwBox(el){for(var a=el;a&&a.nodeType===1;a=a.parentElement){var r=a.getBoundingClientRect();if(r.width>4&&r.height>4)return{a:a,r:r}}return null}` +
  `function mwRect(id,m){var name=id.split(".")[1],vw=innerWidth,vh=innerHeight;` +
  `if(name==="left"||name==="right"){var iw=document.getElementById("innerwrapper"),b=(iw||document.body).getBoundingClientRect(),w=Math.min(140,b.width/3),t=Math.max(b.top,8),bt=Math.min(b.bottom,vh-8);if(bt-t<60)return null;return{left:name==="left"?b.left:b.right-w,top:t,width:w,height:bt-t}}` +
  `var p=mwBox(m.parentElement);if(!p)return null;var kids=[].filter.call(p.a.children,function(k){return k.tagName!=="MW-DROP"&&k.getClientRects().length});` +
  `if((name==="sidestart"||name==="sideend")&&kids.length){var lo=Infinity,hi=-Infinity;kids.forEach(function(k){var q=k.getBoundingClientRect();lo=Math.min(lo,q.left);hi=Math.max(hi,q.right)});var L=name==="sidestart"?p.r.left+8:hi+8,R=name==="sidestart"?lo-8:p.r.right-8;if(R-L<40)return null;return{left:L,top:p.r.top+8,width:R-L,height:p.r.height-16}}` +
  `if(!kids.length&&name!=="above"&&name!=="under"&&name!=="footer")return{left:p.r.left,top:p.r.top,width:p.r.width,height:Math.max(40,p.r.height)};` +
  `var y=m.getBoundingClientRect().top;if(!y&&!m.getClientRects().length)return null;return{left:p.r.left,top:y-22,width:p.r.width,height:44}}` +
  `function mwTrayShow(pid,kind){mwTrayHide();var sec=pid.split(".")[0],own=pid.split(".").slice(0,2).join("."),wrapper=sec==="header"||sec==="navigation";` +
  `var list=mwSlots.filter(function(s){var ss=s.id.split(".")[0];return s.empty&&s.id!==own&&(ss===sec||(wrapper&&(ss==="header"||ss==="navigation")))&&(!kind||s.kinds.indexOf(kind)>=0)}),left=[];` +
  `list.forEach(function(s){var m=document.querySelector('mw-drop[data-mw-slot="'+s.id+'"]'),r=m&&mwRect(s.id,m);if(!r||r.top>innerHeight||r.top+r.height<0){left.push(s);return}` +
  `var d=document.createElement("div");d.className="mw-pv-spot";d.setAttribute("data-mw-to-slot",s.id);d.textContent=s.label;d.style.cssText="position:fixed;z-index:2147483645;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:2px dashed #2f6fd0;border-radius:8px;background:rgba(47,111,208,.14);color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;pointer-events:none;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";document.body.appendChild(d);mwSpots.push(d)});` +
  `if(!left.length)return;var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";` +
  `t.appendChild(document.createTextNode("More empty spots:"));left.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px";t.appendChild(b)});document.body.appendChild(t);}` +
  `function mwTakes(from,to){var a=from.getAttribute("data-mw-piece"),b=to.getAttribute("data-mw-piece"),sa=a.split(".")[0],sb=b.split(".")[0];if(sa===sb)return true;var k=from.getAttribute("data-mw-kind"),s=null,id=b.split(".").slice(0,2).join(".");mwSlots.forEach(function(x){if(x.id===id)s=x});return !!s&&s.kinds.indexOf(k)>=0&&s.held.indexOf(k)<0}function mwTrayHide(){var t=document.getElementById("mw-pv-tray");if(t)t.remove();mwSpots.forEach(function(d){d.remove()});mwSpots=[];}` +
  // Empty room near a filled spot (Tracey, 2026-12-08: the staff team would not drop beside the
  // search bar, and the search bar would not drop under Quick Links). Away from any piece, the
  // nearest piece of another spot that takes the dragged kind catches the drop within 160px,
  // on the side the pointer is on. own: "<section>.<slot>" of the dragged piece.
  `function mwNearPiece(x,y,el){var own=el.getAttribute("data-mw-piece").split(".").slice(0,2).join("."),best=null,bd=161;[].forEach.call(document.querySelectorAll("[data-mw-piece]"),function(t){if(t===el||el.contains(t)||t.contains(el))return;var v=t.getAttribute("data-mw-piece");if(v.split(".").slice(0,2).join(".")===own||!mwTakes(el,t))return;var r=t.getBoundingClientRect();if(!r.width&&!r.height)return;var dx=x<r.left?r.left-x:x>r.right?x-r.right:0,dy=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0,d=Math.max(dx,dy);if(d<bd){bd=d;best={t:t,where:dy>=dx?(y<r.top?"above":y>r.bottom?"below":x<r.left+r.width/2?"before":"after"):(x<r.left?"before":"after")}}});return best}` +
  `function mwTrayAt(x,y){var hit=null,all=mwSpots.slice(),t=document.getElementById("mw-pv-tray");if(t)all=all.concat([].slice.call(t.querySelectorAll("[data-mw-to-slot]")));` +
  `all.forEach(function(b){var r=b.getBoundingClientRect(),on=!hit&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;b.style.background=on?"rgba(47,111,208,.6)":b.className==="mw-pv-spot"?"rgba(47,111,208,.14)":"";if(on)hit=b.getAttribute("data-mw-to-slot")});return hit;}`;

// Placement grids (Tracey, 2026-12-07). A slot with a grid prints its box with
// data-mw-grid="<section>.<slot>", and each piece in it carries its cell as --mw-c, --mw-w,
// --mw-r and --mw-h (src/render/grid.ts). While a piece drags over a grid that takes it, the
// frame draws the grid's cells plus spare rows down through the empty room of the box it sits
// in (Tracey, 2026-12-08: dropping into that room must work), and a ghost snapped to the cells under
// the pointer. The ghost turns orange when it covers other pieces: those go to the "Waiting to
// be placed" list. The geometry comes from the box's computed grid tracks, so it always matches
// what is drawn. Phones stack grids, so nothing shows there. No backslashes.
const gridJs =
  `var mwGO=null;` +
  `function mwGridGeo(g){var cs=getComputedStyle(g);if(cs.display!=="grid")return null;var r=g.getBoundingClientRect(),n=function(v){return parseFloat(v)||0};` +
  `var cw=cs.gridTemplateColumns.split(" ").map(n),rh=cs.gridTemplateRows.split(" ").map(n),gx=n(cs.columnGap),gy=n(cs.rowGap);` +
  `var xs=[],x=r.left+n(cs.borderLeftWidth)+n(cs.paddingLeft);cw.forEach(function(w){xs.push([x,x+w]);x+=w+gx});` +
  `var ys=[],y=r.top+n(cs.borderTopWidth)+n(cs.paddingTop);rh.forEach(function(h){ys.push([y,y+h]);y+=h+gy});var real=ys.length;` +
  `var spare=Math.max(40,n(cs.getPropertyValue("--mw-rmin"))),room=y+spare;for(var a=g.parentElement,k=0;a&&a!==document.body&&k<8;a=a.parentElement,k++){var ar=a.getBoundingClientRect(),ac=getComputedStyle(a),ab=ar.bottom-n(ac.paddingBottom)-n(ac.borderBottomWidth);if(ab>y+4){room=Math.max(y+spare,Math.min(ab,y+480));break}}` +
  `do{ys.push([y,y+spare]);y+=spare+gy}while(y+spare<=room+1);return{g:g,r:r,xs:xs,ys:ys,real:real,cols:xs.length,bottom:ys[ys.length-1][1]}}` +
  `function mwNear(a,v){for(var i=0;i<a.length-1;i++){if(v<(a[i][1]+a[i+1][0])/2)return i}return a.length-1}` +
  `function mwCellOf(el){var s=el.style,n=function(k){return parseInt(s.getPropertyValue(k),10)||1};return{c:n("--mw-c"),w:n("--mw-w"),r:n("--mw-r"),h:n("--mw-h")}}` +
  `function mwInGrid(el){return !!(el&&el.parentElement&&el.parentElement.hasAttribute("data-mw-grid")&&el.hasAttribute("data-mw-cell"))}` +
  // Every spot is a grid in waiting (Tracey, 2026-12-07). The first drag of a piece in a spot
  // without one turns that spot into a grid in place: the pieces between the spot's
  // <!--mw-slot id--> and <!--/mw-slot--> comments go into a 12 column grid, each in the cells
  // nearest where it sat, lined up at the start and the middle so it keeps its size. Returns the
  // cells in list order (sent once with the drop), or null when the spot can't change.
  `function mwMakeGrid(el){var pid=el.getAttribute("data-mw-piece"),sid=pid.split(".").slice(0,2).join("."),s=null;mwSlots.forEach(function(q){if(q.id===sid)s=q});if(!s)return null;` +
  `var st=null,a=el;for(;a&&!st;a=a.parentNode){var d=0;for(var p=a.previousSibling;p;p=p.previousSibling){if(p.nodeType!==8)continue;var t=p.data.trim();if(t==="/mw-slot")d++;else if(t.indexOf("mw-slot ")===0){if(d>0)d--;else if(t==="mw-slot "+sid){st=p;break}}}}if(!st)return null;` +
  `var nodes=[],e=null,d2=0;for(var q=st.nextSibling;q;q=q.nextSibling){if(q.nodeType===8){var u=q.data.trim();if(u.indexOf("mw-slot ")===0)d2++;else if(u==="/mw-slot"){if(d2>0)d2--;else{e=q;break}}}nodes.push(q)}if(!e)return null;` +
  `var P=st.parentNode,mine=[];nodes.forEach(function(n){if(n.nodeType!==1)return;var all=[n].concat([].slice.call(n.querySelectorAll("[data-mw-piece]")));all.forEach(function(k){var v=k.getAttribute("data-mw-piece");if(v&&v.split(".").slice(0,2).join(".")===sid&&!mine.some(function(m){return m.contains(k)}))mine.push(k)})});if(!mine.length)return null;` +
  `var whole=[].every.call(P.children,function(k){return nodes.indexOf(k)>=0}),L,W;if(whole&&P.nodeType===1){var pr=P.getBoundingClientRect(),pc=getComputedStyle(P);L=pr.left+(parseFloat(pc.paddingLeft)||0)+(parseFloat(pc.borderLeftWidth)||0);W=pr.width-(parseFloat(pc.paddingLeft)||0)-(parseFloat(pc.paddingRight)||0)-(parseFloat(pc.borderLeftWidth)||0)-(parseFloat(pc.borderRightWidth)||0)}` +
  `else{var lo=Infinity,hi=-Infinity;mine.forEach(function(m){var r=m.getBoundingClientRect();if(r.width){lo=Math.min(lo,r.left);hi=Math.max(hi,r.right)}});L=lo;W=hi-lo}if(!(W>20))return null;` +
  `var n=0;mine.forEach(function(m){n=Math.max(n,(parseInt(m.getAttribute("data-mw-piece").split(".")[2],10)||0)+1)});var init=[];for(var i=0;i<n;i++)init.push(null);` +
  `var seen=mine.map(function(m){return{m:m,r:m.getBoundingClientRect(),i:parseInt(m.getAttribute("data-mw-piece").split(".")[2],10)||0}}).filter(function(o){return o.r.width>0||o.r.height>0}).sort(function(x,y){return x.r.top-y.r.top||x.r.left-y.r.left});` +
  `var bands=[];seen.forEach(function(o){var b=bands[bands.length-1];if(b&&o.r.top<b.bottom-2){b.items.push(o);b.bottom=Math.max(b.bottom,o.r.bottom)}else bands.push({items:[o],bottom:o.r.bottom})});` +
  `var row=0;bands.forEach(function(b){row++;var end=0;b.items.sort(function(x,y){return x.r.left-y.r.left}).forEach(function(o){var c=Math.max(1,Math.min(12,Math.round((o.r.left-L)/W*12)+1)),w=Math.max(1,Math.round(o.r.width/W*12));if(c<=end)c=end+1;if(c>12){row++;c=1;end=0}w=Math.max(1,Math.min(w,13-c));end=c+w-1;init[o.i]=w>=12?{c:c,w:w,r:row,h:1,y:"center"}:{c:c,w:w,r:row,h:1,x:"start",y:"center"}})});` +
  `var free=row;init.forEach(function(c,i){if(!c)init[i]={c:1,w:12,r:++free,h:1}});` +
  `var g=document.createElement("div");g.setAttribute("data-mw-grid",sid);g.style.cssText="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:8px;row-gap:6px;min-width:0;box-sizing:border-box;"+(whole?"width:100%":"width:"+W+"px;flex:0 0 auto");` +
  `P.insertBefore(g,st);mine.slice().sort(function(x,y){return(parseInt(x.getAttribute("data-mw-piece").split(".")[2],10)||0)-(parseInt(y.getAttribute("data-mw-piece").split(".")[2],10)||0)}).forEach(function(m){var c=init[parseInt(m.getAttribute("data-mw-piece").split(".")[2],10)||0];` +
  `m.setAttribute("data-mw-cell","");if(c.x)m.setAttribute("data-mw-x",c.x);if(c.y)m.setAttribute("data-mw-y",c.y);["c","w","r","h"].forEach(function(k){m.style.setProperty("--mw-"+k,String(c[k]))});m.style.gridColumn=c.c+" / span "+c.w;m.style.gridRow=c.r+" / span "+c.h;m.style.justifySelf=c.x||"stretch";m.style.alignSelf=c.y||"stretch";m.style.margin="0";m.style.minWidth="0";g.appendChild(m)});` +
  `nodes.forEach(function(k){if(k.parentNode===P)P.removeChild(k)});return init}` +
  // Every other spot of the same component that takes the dragged piece becomes a grid too
  // (Tracey, 2026-12-08: the empty room beside a filled spot must take a drop). Returns each
  // new grid's measured cells by spot, the dragged piece's own spot included.
  `function mwMakeOthers(el,own){var pid=el.getAttribute("data-mw-piece"),sid=pid.split(".").slice(0,2).join("."),sec=pid.split(".")[0],kind=el.getAttribute("data-mw-kind"),out={};if(own)out[sid]=own;if(innerWidth<=600)return out;` +
  `mwSlots.forEach(function(q){if(q.id===sid||q.id.split(".")[0]!==sec||q.kinds.indexOf(kind)<0||document.querySelector('[data-mw-grid="'+q.id+'"]'))return;var first=null;[].some.call(document.querySelectorAll('[data-mw-piece^="'+q.id+'."]'),function(k){if(k.getAttribute("data-mw-piece").split(".").slice(0,2).join(".")===q.id&&!k.closest("[data-mw-grid]")){first=k;return true}});if(!first)return;var made=mwMakeGrid(first);if(made)out[q.id]=made});return out}` +
  // The grid under the pointer that takes this kind: the smallest one, so a grid inside another
  // wins. from: the piece being moved (null for one from the drawer, checked by the caller).
  `function mwGridAt(x,y,kind,from){var best=null,area=Infinity;document.querySelectorAll("[data-mw-grid]").forEach(function(g){var geo=mwGridGeo(g);if(!geo||x<geo.r.left||x>geo.r.right||y<geo.r.top||y>geo.bottom)return;` +
  `var gid=g.getAttribute("data-mw-grid"),s=null;mwSlots.forEach(function(q){if(q.id===gid)s=q});if(!s||(kind&&s.kinds.indexOf(kind)<0))return;` +
  `if(from){var fid=from.getAttribute("data-mw-piece"),fs=fid.split(".")[0],gs=gid.split(".")[0],w=function(v){return v==="header"||v==="navigation"};if(fs!==gs&&!(w(fs)&&w(gs)))return;if(fid.split(".").slice(0,2).join(".")!==gid&&s.held.indexOf(kind)>=0)return}` +
  `var a=geo.r.width*geo.r.height;if(a<area){area=a;best=geo}});return best}` +
  // Where a piece of w by h cells lands. grab: the cell inside the piece the pointer holds.
  `function mwSnap(geo,x,y,w,h,grab){w=Math.max(1,Math.min(geo.cols,w));h=Math.max(1,h);var gc=grab?grab[0]:Math.floor((w-1)/2),gr=grab?grab[1]:0;var c=mwNear(geo.xs,x)-gc,r=mwNear(geo.ys,y)-gr;c=Math.max(0,Math.min(geo.cols-w,c));r=Math.max(0,Math.min(geo.ys.length-1,r));return{c:c+1,w:w,r:r+1,h:h}}` +
  `function mwClash(geo,cell,skip){var out=[];[].forEach.call(geo.g.children,function(k){if(k===skip||!k.hasAttribute("data-mw-cell"))return;var o=mwCellOf(k);if(o.c<cell.c+cell.w&&cell.c<o.c+o.w&&o.r<cell.r+cell.h&&cell.r<o.r+o.h)out.push(k)});return out}` +
  // Dropped on empty room (the cell under the pointer is free), a piece too big for the room
  // shrinks to fit it instead of sending its neighbors to Waiting. Dropped on a piece, it covers it.
  `function mwFree(geo,x,y,skip){return !mwClash(geo,{c:mwNear(geo.xs,x)+1,w:1,r:mwNear(geo.ys,y)+1,h:1},skip).length}` +
  `function mwFit(geo,x,y,cell,skip){var h=cell.h,w=cell.w;while(mwClash(geo,cell,skip).length&&(w>1||h>1)){if(h>1)h--;else w--;cell=mwSnap(geo,x,y,w,h,null)}return cell}` +
  `function mwSpan(a,i,n){var last=a[Math.min(a.length-1,i+n-1)],extra=i+n-1>=a.length?(i+n-a.length)*44:0;return[a[Math.min(a.length-1,i)][0],last[1]+extra]}` +
  `function mwGridHide(){if(mwGO){mwGO.box.remove();mwGO.hit.forEach(function(k){k.style.outline=""});mwGO=null}}` +
  `function mwGridShow(geo,cell,skip,words){if(mwGO&&mwGO.g!==geo.g)mwGridHide();if(!mwGO){var b=document.createElement("div");b.id="mw-pv-grid";b.style.cssText="position:fixed;inset:0;z-index:2147483644;pointer-events:none";document.body.appendChild(b);mwGO={g:geo.g,box:b,hit:[]}}` +
  `var b=mwGO.box;b.replaceChildren();geo.ys.forEach(function(ry,ri){geo.xs.forEach(function(cx){var d=document.createElement("div");d.style.cssText="position:fixed;box-sizing:border-box;border:1px dashed rgba(47,111,208,.55);background:rgba(47,111,208,"+(ri>=geo.real?".04":".08")+");left:"+cx[0]+"px;top:"+ry[0]+"px;width:"+(cx[1]-cx[0])+"px;height:"+(ry[1]-ry[0])+"px";b.appendChild(d)})});` +
  `var hit=mwClash(geo,cell,skip);mwGO.hit.forEach(function(k){k.style.outline=""});hit.forEach(function(k){k.style.outline="3px solid #d35400"});mwGO.hit=hit;` +
  `var X=mwSpan(geo.xs,cell.c-1,cell.w),Y=mwSpan(geo.ys,cell.r-1,cell.h),gh=document.createElement("div"),warn=hit.length>0,col=warn?"#d35400":"#2f6fd0";` +
  `gh.textContent=warn?(hit.length===1?"1 piece goes to Waiting to be placed":hit.length+" pieces go to Waiting to be placed"):(words||"Drop here");` +
  `gh.style.cssText="position:fixed;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:3px solid "+col+";border-radius:6px;background:"+(warn?"rgba(211,84,0,.28)":"rgba(47,111,208,.3)")+";color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;left:"+X[0]+"px;top:"+Y[0]+"px;width:"+(X[1]-X[0])+"px;height:"+(Y[1]-Y[0])+"px";b.appendChild(gh)}`;

// Pieces drawer (Tracey, 2026-12-07: "drag new elements onto the page"). The preview page lists
// pieces the buyer can add. Picking one sends {mwPlace:{kind,own}} (own: a piece of the
// layout's own, which shows once per component): every empty spot that takes it lights up,
// and every piece in a spot that takes it is outlined. The page then sends the pointer as it
// drags ({mwPlaceAt:{x,y}}, frame pixels) and where it let go ({mwPlaceDrop:{x,y}}), or the
// buyer clicks a place in the frame. The frame answers {mwAdd:{to,where}} (beside, above or
// below a piece) or {mwAdd:{toSlot}}, or {mwAdd:null} when it lands nowhere. {mwPlaceEnd}
// cancels. Same rule as above: no backslashes.
const PLACE_JS =
  `(function(){var pl=null,lit=null,marked=[];` +
  `function sid(v){return v.split(".").slice(0,2).join(".")}function slotOf(v){var s=null;mwSlots.forEach(function(x){if(x.id===sid(v))s=x});return s}` +
  `function heldIn(sec,k){return mwSlots.some(function(x){return x.id.split(".")[0]===sec&&x.held.indexOf(k)>=0})}` +
  `function ok(s){return !!s&&s.kinds.indexOf(pl.kind)>=0&&!(pl.own&&heldIn(s.id.split(".")[0],pl.kind))}` +
  `function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}` +
  `function draw(){mwTrayHide();marked.forEach(function(m){m.style.outline=""});marked=[];var left=[];` +
  `mwSlots.forEach(function(s){if(!ok(s))return;if(!s.empty){document.querySelectorAll("[data-mw-piece]").forEach(function(p){if(sid(p.getAttribute("data-mw-piece"))===s.id){p.style.outline="2px dashed #2f6fd0";marked.push(p)}});return}` +
  `var m=document.querySelector('mw-drop[data-mw-slot="'+s.id+'"]'),r=m&&mwRect(s.id,m);if(!r||r.top>innerHeight||r.top+r.height<0){left.push(s);return}` +
  `var d=document.createElement("div");d.className="mw-pv-spot";d.setAttribute("data-mw-to-slot",s.id);d.textContent=s.label;d.style.cssText="position:fixed;z-index:2147483645;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:2px dashed #2f6fd0;border-radius:8px;background:rgba(47,111,208,.14);color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;pointer-events:none;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";document.body.appendChild(d);mwSpots.push(d)});` +
  `if(left.length){var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";t.appendChild(document.createTextNode("More empty spots:"));left.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px;cursor:pointer";t.appendChild(b)});document.body.appendChild(t)}}` +
  `function piece(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&ok(slotOf(t.getAttribute("data-mw-piece")))?t:null}` +
  // Over a placement grid the piece snaps to cells: half the grid wide, one row tall, which the
  // buyer can resize after ({mwAdd:{grid,cell}}).
  `function gridAt(x,y){var geo=mwGridAt(x,y,pl.kind,null);if(!geo||!ok(slotOf(geo.g.getAttribute("data-mw-grid")+".0")))return null;var cell=mwSnap(geo,x,y,Math.max(1,Math.round(geo.cols/2)),1,null);if(mwFree(geo,x,y,null))cell=mwFit(geo,x,y,cell,null);return{geo:geo,cell:cell}}` +
  `function at(x,y){if(lit){lit.style.outline="2px dashed #2f6fd0";lit=null}var t=piece(x,y);if(mwInGrid(t))t=null;if(t){mwGridHide();mwTrayAt(-1,-1);t.style.outline="3px solid #2f6fd0";lit=t;return{to:t.getAttribute("data-mw-piece"),where:zone(t,x,y)}}` +
  `var gr=gridAt(x,y);if(gr){mwTrayAt(-1,-1);mwGridShow(gr.geo,gr.cell,null);return{grid:gr.geo.g.getAttribute("data-mw-grid"),cell:gr.cell}}mwGridHide();var s=mwTrayAt(x,y);return s?{toSlot:s}:null}` +
  `function end(){mwGridHide();mwTrayHide();marked.forEach(function(m){m.style.outline=""});marked=[];lit=null;pl=null;document.documentElement.style.cursor=""}` +
  `function drop(x,y){var a=at(x,y);end();parent.postMessage({mwAdd:a},"*")}` +
  `var st;addEventListener("scroll",function(){if(!pl)return;clearTimeout(st);st=setTimeout(draw,80)},true);` +
  `addEventListener("message",function(e){if(e.source!==parent||!e.data)return;var d=e.data;` +
  `if(d.mwPlace){pl={kind:String(d.mwPlace.kind),own:!!d.mwPlace.own};document.documentElement.style.cursor="copy";draw()}` +
  `else if(d.mwPlaceEnd){end()}else if(pl&&d.mwPlaceAt){var y=d.mwPlaceAt.y;if(y<48)scrollBy(0,-24);else if(y>innerHeight-48)scrollBy(0,24);at(d.mwPlaceAt.x,y)}` +
  `else if(pl&&d.mwPlaceDrop){drop(d.mwPlaceDrop.x,d.mwPlaceDrop.y)}});` +
  `addEventListener("pointermove",function(e){if(pl&&e.pointerType==="mouse")at(e.clientX,e.clientY)},true);` +
  `addEventListener("pointerdown",function(e){if(!pl)return;e.preventDefault();e.stopImmediatePropagation()},true);` +
  `addEventListener("click",function(e){if(!pl)return;e.preventDefault();e.stopImmediatePropagation();drop(e.clientX,e.clientY)},true);` +
  `addEventListener("keydown",function(e){if(pl&&e.key==="Escape"){end();parent.postMessage({mwAdd:null},"*")}},true);` +
  `})();`;

// mode: "move" for Move things (whole pieces and boxes drag, nudges), "handles" for drag
// handles, "" for neither (phones).
// Style things (Tracey, 2026-12-06: every element customizable). In pick mode every element
// carries its address (data-mw-el, src/render/elements.ts). Hovering outlines the element
// under the pointer, and a click or tap picks it instead of following a link. The frame sends
// {mwPick:{chain}}: the picked element, then each marked element around it, each with its
// address, tag and the start of its words, so the panel can name it and step out to a parent,
// and the piece it sits in ("<section>.<slot>.<number>"), so the panel shows its layout too.
// Each also carries its text color and the fills behind it, from its own out to the first
// solid one (see-through tints blend over what is under them), and the first one the theme it was measured in, for the readability readout.
// The picked element stays outlined after a redraw, and {mwSelect:address} outlines another
// without a redraw. No backslashes.
const PICK_CSS = `.mw-pv-pick{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}.mw-pv-picked{outline:3px solid #ff2e88!important;outline-offset:2px!important}`;
const pickJs = (picked: string | null) =>
  `var cur=null;function alpha(c){if(c==="transparent")return 0;var i=c.indexOf("/");if(i>=0)return parseFloat(c.slice(i+1));if(c.indexOf("rgba(")===0)return parseFloat(c.slice(5,-1).split(",")[3]);return 1}` +
  `function behind(x){var l=[];for(;x&&x.nodeType===1;x=x.parentElement){var c=getComputedStyle(x).backgroundColor,a=alpha(c);if(a>0)l.push(c);if(a>=1)return l}l.push("rgb(255, 255, 255)");return l}` +
  `function at(t){while(t&&t.nodeType===1&&!t.hasAttribute("data-mw-el"))t=t.parentElement;return t&&t.nodeType===1?t:null}` +
  `function show(a){document.querySelectorAll(".mw-pv-picked").forEach(function(x){x.classList.remove("mw-pv-picked")});if(a)document.querySelectorAll("[data-mw-el]").forEach(function(x){if(x.getAttribute("data-mw-el")===a)x.classList.add("mw-pv-picked")})}` +
  `addEventListener("load",function(){show(${JSON.stringify(picked)})});` +
  // A small tag names what is under the pointer before a click (usability pass, 2026-12-07):
  // the piece's kind, or what the element is and the piece it sits in.
  `var tag=document.createElement("div");tag.id="mw-pv-tag";tag.setAttribute("aria-hidden","true");tag.style.cssText="position:fixed;z-index:2147483646;display:none;pointer-events:none;padding:2px 8px;border-radius:6px;background:#c2185b;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)";addEventListener("load",function(){document.body.appendChild(tag)});` +
  `var KN=${JSON.stringify(BLOCK_KINDS).replace(/</g, "\\u003c")};function what(el){var t=el.tagName.toLowerCase();return t==="a"?"Link":t==="img"?"Picture":/^h[1-6]$/.test(t)?"Heading":t==="button"?"Button":t==="input"||t==="select"||t==="textarea"?"Box to type in":t==="p"||t==="span"||t==="b"||t==="i"||t==="em"||t==="strong"?"Words":t==="ul"||t==="ol"?"List":t==="li"?"List item":"Box"}` +
  `function nameIt(el){var p=el.closest("[data-mw-piece]"),k=p&&KN[p.getAttribute("data-mw-kind")];if(p===el&&k)return k;return what(el)+(k?" in "+k:"")}` +
  `function tagAt(el,x,y){if(!el){tag.style.display="none";return}tag.textContent=nameIt(el);tag.style.display="block";var w=tag.offsetWidth;tag.style.left=Math.max(4,Math.min(innerWidth-w-4,x+14))+"px";tag.style.top=Math.max(4,y-28)+"px"}` +
  `document.addEventListener("mousemove",function(e){if(document.documentElement.style.cursor==="copy"){tagAt(null);return}tagAt(at(e.target),e.clientX,e.clientY)},true);` +
  `document.addEventListener("mouseover",function(e){var el=at(e.target);if(cur)cur.classList.remove("mw-pv-pick");cur=el;if(el)el.classList.add("mw-pv-pick")},true);` +
  `document.addEventListener("mouseleave",function(){if(cur)cur.classList.remove("mw-pv-pick");cur=null;tagAt(null)});` +
  // Escape puts the picked element down.
  `document.addEventListener("keydown",function(e){if(e.key==="Escape"&&document.querySelector(".mw-pv-picked")){show(null);parent.postMessage({mwUnpick:true},"*")}});` +
  `addEventListener("click",function(e){var el=at(e.target);if(!el)return;e.preventDefault();e.stopImmediatePropagation();var chain=[];for(var x=el;x;x=at(x.parentElement)){var w=(x.textContent||"").trim().slice(0,60);chain.push({a:x.getAttribute("data-mw-el"),tag:x.tagName.toLowerCase(),text:w,fg:getComputedStyle(x).color,bg:behind(x)});if(chain.length>12)break}var cs=getComputedStyle(el),n=function(v){return parseFloat(v)||0};chain[0].theme=document.documentElement.getAttribute("data-theme");chain[0].now={size:n(cs.fontSize),weight:n(cs.fontWeight),spacing:n(cs.letterSpacing),lineHeight:cs.lineHeight==="normal"?1.3:n(cs.lineHeight)/(n(cs.fontSize)||16),padX:n(cs.paddingLeft),padY:n(cs.paddingTop),radius:n(cs.borderTopLeftRadius),opacity:n(cs.opacity),color:cs.color,background:cs.backgroundColor,width:Math.round(el.getBoundingClientRect().width),pic:el.tagName==="IMG"||el.querySelector("img")||cs.backgroundImage.indexOf("url(")>=0?1:0};` +
  `var up=at(el.parentElement);if(up){var pa=up.getAttribute("data-mw-el");var kids=[];for(var c=up.firstElementChild;c;c=c.nextElementSibling){var ca=c.getAttribute("data-mw-el");if(ca&&ca.indexOf(pa+".")===0&&ca.slice(pa.length+1).indexOf(".")<0)kids.push(Number(ca.slice(pa.length+1)))}var me=chain[0].a.indexOf(pa+".")===0?Number(chain[0].a.slice(pa.length+1)):NaN;if(me===me){chain[0].kids=kids;chain[0].me=me}}` +
  `var pc=el.closest("[data-mw-piece]");show(chain[0].a);parent.postMessage({mwPick:{chain:chain,piece:pc?pc.getAttribute("data-mw-piece"):null}},"*")},true);` +
  `addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation()},true);` +
  `addEventListener("message",function(e){if(e.source===parent&&e.data&&"mwSelect" in e.data)show(e.data.mwSelect)});`;

// "edit" is the usual mode on Desktop and Tablet (Tracey, 2026-12-07: "click anything to open
// its settings"): drag handles, the pieces drawer and picking together. A click picks; only the
// grip drags. "pick" alone is for phones.
export function protect(html: string, mark: ScrollMark | null, mode: "move" | "handles" | "edit" | "pick" | "" = "", slots: EmptySlot[] = [], picked: string | null = null): string {
  const move = mode === "move";
  const pickCss = `<style>${PICK_CSS}</style>`;
  const css = PROTECT_CSS + (move ? MOVE_CSS + PIECE_CSS : mode === "handles" ? HANDLE_CSS : mode === "edit" ? HANDLE_CSS + pickCss : mode === "pick" ? pickCss : "");
  const js = move
    ? protectJs(mark).replace("</script>", `${trayJs(slots)}${gridJs}${PLACE_JS}${PIECE_JS}${MOVE_JS}</script>`)
    : mode === "handles"
      ? protectJs(mark).replace("</script>", `${trayJs(slots)}${gridJs}${PLACE_JS}${HANDLE_JS}</script>`)
      : mode === "edit"
        ? protectJs(mark).replace("</script>", `${trayJs(slots)}${gridJs}${PLACE_JS}${pickJs(picked)}${HANDLE_JS}</script>`)
        : mode === "pick"
          ? protectJs(mark).replace("</script>", `${pickJs(picked)}</script>`)
          : protectJs(mark);
  return html.replace("</head>", `${css}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/, `${js}</body>`);
}

