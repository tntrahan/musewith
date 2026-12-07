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
  `#mw-pv-grip{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-grip:active{cursor:grabbing}</style>`;
const HANDLE_JS =
  `(function(){var g=document.createElement("div"),cur=null,drag=null,over=null;g.id="mw-pv-grip";g.textContent="⠿";g.title="Drag to move this piece";g.setAttribute("aria-hidden","true");document.body.appendChild(g);` +
  `function id(el){return el.getAttribute("data-mw-piece")}function sec(v){var s=v.slice(0,v.indexOf("."));return s==="navigation"?"header":s}` +
  `function show(el){if(cur&&cur!==el)cur.classList.remove("mw-pv-hover");cur=el;if(!el){g.style.display="none";return}el.classList.add("mw-pv-hover");var r=el.getBoundingClientRect();g.style.left=Math.max(2,r.left+2)+"px";g.style.top=Math.max(2,r.top+2)+"px";g.style.display="block";}` +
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
  `document.addEventListener("pointermove",function(e){if(drag)return;if(e.target===g)return;var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(el!==cur)show(el);},true);` +
  `document.addEventListener("scroll",function(){if(!drag)show(null)},true);` +
  `g.addEventListener("pointerdown",function(e){if(!cur)return;e.preventDefault();drag={el:cur,sx:e.clientX,sy:e.clientY,area:area(cur),out:outer(cur)};if(drag.out&&drag.area&&!drag.out.box.contains(drag.area))drag.area=null;g.setPointerCapture(e.pointerId);cur.style.pointerEvents="none";cur.style.zIndex="50";cur.style.opacity=".75";g.style.display="none";mwTrayShow(id(cur),cur.getAttribute("data-mw-kind"));});` +
  `g.addEventListener("pointermove",function(e){if(!drag)return;drag.el.style.translate=(e.clientX-drag.sx)+"px "+(e.clientY-drag.sy)+"px";var t=target(e.clientX,e.clientY),ts=t?(mwTrayAt(-1,-1),null):mwTrayAt(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;if(t||ts)guideHide();else guideAt(e.clientX,e.clientY);});` +
  `g.addEventListener("pointerup",function(e){if(!drag)return;var d=drag,t=target(e.clientX,e.clientY),ts=t?null:mwTrayAt(e.clientX,e.clientY),s=t||ts?null:side(e.clientX,e.clientY);mwTrayHide();guideHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";d.el.style.opacity="";d.el.style.translate="";` +
  `if(t)parent.postMessage({mwPiece:{id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)}},"*");else if(ts)parent.postMessage({mwPiece:{id:id(d.el),toSlot:ts}},"*");else if(s&&s.whole)parent.postMessage({mwMove:{id:d.out.box.getAttribute("data-mw-move"),x:s.side==="start"?0:s.side==="end"?1:0.5,y:boxY(d.out)}},"*");else if(s)parent.postMessage({mwPiece:{id:id(d.el),side:s.side}},"*");else show(null);});` +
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
  `function mwTrayAt(x,y){var hit=null,all=mwSpots.slice(),t=document.getElementById("mw-pv-tray");if(t)all=all.concat([].slice.call(t.querySelectorAll("[data-mw-to-slot]")));` +
  `all.forEach(function(b){var r=b.getBoundingClientRect(),on=!hit&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;b.style.background=on?"rgba(47,111,208,.6)":b.className==="mw-pv-spot"?"rgba(47,111,208,.14)":"";if(on)hit=b.getAttribute("data-mw-to-slot")});return hit;}`;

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
  `function at(x,y){if(lit){lit.style.outline="2px dashed #2f6fd0";lit=null}var t=piece(x,y);if(t){mwTrayAt(-1,-1);t.style.outline="3px solid #2f6fd0";lit=t;return{to:t.getAttribute("data-mw-piece"),where:zone(t,x,y)}}var s=mwTrayAt(x,y);return s?{toSlot:s}:null}` +
  `function end(){mwTrayHide();marked.forEach(function(m){m.style.outline=""});marked=[];lit=null;pl=null;document.documentElement.style.cursor=""}` +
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
  `var tag=document.createElement("div");tag.id="mw-pv-tag";tag.setAttribute("aria-hidden","true");tag.style.cssText="position:fixed;z-index:2147483646;display:none;pointer-events:none;padding:2px 8px;border-radius:6px;background:#ff2e88;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)";addEventListener("load",function(){document.body.appendChild(tag)});` +
  `var KN=${JSON.stringify(BLOCK_KINDS).replace(/</g, "\\u003c")};function what(el){var t=el.tagName.toLowerCase();return t==="a"?"Link":t==="img"?"Picture":/^h[1-6]$/.test(t)?"Heading":t==="button"?"Button":t==="input"||t==="select"||t==="textarea"?"Box to type in":t==="p"||t==="span"||t==="b"||t==="i"||t==="em"||t==="strong"?"Words":t==="ul"||t==="ol"?"List":t==="li"?"List item":"Box"}` +
  `function nameIt(el){var p=el.closest("[data-mw-piece]"),k=p&&KN[p.getAttribute("data-mw-kind")];if(p===el&&k)return k;return what(el)+(k?" in "+k:"")}` +
  `function tagAt(el,x,y){if(!el){tag.style.display="none";return}tag.textContent=nameIt(el);tag.style.display="block";var w=tag.offsetWidth;tag.style.left=Math.max(4,Math.min(innerWidth-w-4,x+14))+"px";tag.style.top=Math.max(4,y-28)+"px"}` +
  `document.addEventListener("mousemove",function(e){if(document.documentElement.style.cursor==="copy"){tagAt(null);return}tagAt(at(e.target),e.clientX,e.clientY)},true);` +
  `document.addEventListener("mouseover",function(e){var el=at(e.target);if(cur)cur.classList.remove("mw-pv-pick");cur=el;if(el)el.classList.add("mw-pv-pick")},true);` +
  `document.addEventListener("mouseleave",function(){if(cur)cur.classList.remove("mw-pv-pick");cur=null;tagAt(null)});` +
  // Escape puts the picked element down.
  `document.addEventListener("keydown",function(e){if(e.key==="Escape"&&document.querySelector(".mw-pv-picked")){show(null);parent.postMessage({mwUnpick:true},"*")}});` +
  `addEventListener("click",function(e){var el=at(e.target);if(!el)return;e.preventDefault();e.stopImmediatePropagation();var chain=[];for(var x=el;x;x=at(x.parentElement)){var w=(x.textContent||"").trim().slice(0,60);chain.push({a:x.getAttribute("data-mw-el"),tag:x.tagName.toLowerCase(),text:w,fg:getComputedStyle(x).color,bg:behind(x)});if(chain.length>12)break}var cs=getComputedStyle(el),n=function(v){return parseFloat(v)||0};chain[0].theme=document.documentElement.getAttribute("data-theme");chain[0].now={size:n(cs.fontSize),weight:n(cs.fontWeight),spacing:n(cs.letterSpacing),lineHeight:cs.lineHeight==="normal"?1.3:n(cs.lineHeight)/(n(cs.fontSize)||16),padX:n(cs.paddingLeft),padY:n(cs.paddingTop),radius:n(cs.borderTopLeftRadius),opacity:n(cs.opacity),color:cs.color,background:cs.backgroundColor};` +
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
    ? protectJs(mark).replace("</script>", `${trayJs(slots)}${PLACE_JS}${PIECE_JS}${MOVE_JS}</script>`)
    : mode === "handles"
      ? protectJs(mark).replace("</script>", `${trayJs(slots)}${PLACE_JS}${HANDLE_JS}</script>`)
      : mode === "edit"
        ? protectJs(mark).replace("</script>", `${trayJs(slots)}${PLACE_JS}${pickJs(picked)}${HANDLE_JS}</script>`)
        : mode === "pick"
          ? protectJs(mark).replace("</script>", `${pickJs(picked)}</script>`)
          : protectJs(mark);
  return html.replace("</head>", `${css}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/, `${js}</body>`);
}

