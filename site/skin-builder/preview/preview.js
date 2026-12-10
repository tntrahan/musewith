"use strict";(()=>{var eo=["top","under","left","right","bottom"],qr=["header","navigation","crumbs"],Pa=/^box:c([1-9]\d?)$/;var Xr=e=>Pa.test(e),Ia=e=>qr.includes(e)||Xr(e),en=e=>`box-${e.slice(4)}`,_a=e=>`mw-c-${e.replace(":","-")}`;var Vc=e=>e&&"side"in e?"side":"bar",ar={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Oa={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},Gr=e=>Xr(e)?"Your box":Oa[e],xn=e=>e?eo.flatMap(t=>e.regions[t].filter(Xr)):[];function jc(e){let t=new Set(xn(e));if(t.size>=8)return null;for(let o=1;;o++)if(!t.has(`box:c${o}`))return`box:c${o}`}function za(e,t){return Xr(e)?[...eo]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function Vs(e,t){let o={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(o.top=["header"],o[t.side==="right"?"right":"left"]=["navigation"]):o.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:o}}function Kr(e,t){let o=[];for(let s of qr){let i=eo.filter(a=>e.regions[a].includes(s));i.length!==1?o.push(`${Oa[s]} must sit in exactly one region`):za(s,t).includes(i[0])||o.push(`${Oa[s]} can't go in ${ar[i[0]]}`)}let n=eo.flatMap(s=>e.regions[s]);for(let s of n)Ia(s)||o.push(`There is no container "${s}"`);let r=n.filter(Xr);new Set(r).size!==r.length&&o.push("A box shows twice"),r.length>8&&o.push("At most 8 boxes");for(let s of eo)new Set(e.regions[s]).size!==e.regions[s].length&&o.push(`A container shows twice in ${ar[s]}`);for(let[s,i]of Object.entries(e.sizes??{}))n.includes(s)||o.push(`Sizes for "${s}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&o.push(`${Gr(s)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&o.push(`${Gr(s)}: height runs 0 to 800 px`);for(let s of["left","right"]){let i=e.sideWidth?.[s];i!==void 0&&(i<140||i>480)&&o.push(`The ${s} side runs 140 to 480 px wide`)}return o}function Wc(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),xn(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[o,n]of Object.entries(e.sizes??{})){let r=[];n.width==="full"?r.push("width: 100%","max-width: none"):n.width&&r.push("width: 100%",`max-width: min(100%, ${n.width.px}px)`,"box-sizing: border-box"),n.align&&r.push(`margin-left: ${n.align==="start"?"0":"auto"}`,`margin-right: ${n.align==="end"?"0":"auto"}`),n.minHeight&&r.push(`min-height: ${n.minHeight}px`),r.length&&t.push(`.${_a(o)} { ${r.map(s=>`${s} !important`).join("; ")}; }`)}for(let o of["left","right"]){let n=e.sideWidth?.[o];n&&t.push(`@media (min-width: 601px) { .mwz-${o} { width: ${n}px; } .mw-navigation-side-${o} { --sidebar-width: ${n}px; --rail-width: ${n}px; } }`)}return t.join(`
`)}function Yr(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(o,n,r="")=>/\sclass=(["'])/.test(r)?`<${n}${r.replace(/\sclass=(["'])/,(s,i)=>` class=${i}${_a(t)} `)}>`:`<${n} class="${_a(t)}"${r}>`)}function Uc(e){return xn(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${en(t)}}}</div><!--/mw-box-->`).join("")}var Gc=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,js={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var et=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],qc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Xc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Kc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},Ws=["topLeft","topRight","bottomRight","bottomLeft"],Yc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Zc=120,Jc=["boxed","wide","full"],Qc={boxed:"Boxed",wide:"Wide",full:"Full screen"},Fa={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},ed=["jcink","larger","largest"],td={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},od={larger:12,largest:14},nd={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},rd={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},sd={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},id={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},ad={top:"Top",center:"Center",bottom:"Bottom"};var ld={both:"Icons and words",icons:"Icons only"},cd={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Na=[14,32];var Ba=3,dd=24;function pd(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var kn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Us=Object.keys(kn),Da={words:"Words",emoji:"Emoji",both:"Emoji and words"},ud=30;function Gs(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var to={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},qs={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},Xs={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line"},hd={divider:"hd-divider"},uo=["fact","link","text"],fd={pill:"Pill",box:"Box",line:"Plain line"},md={pill:"Pill",button:"Button",text:"Plain text link"},hg=40,gd=999;function lr(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var Ks=400;function cr(e){return e.trim().length>0&&e.length<=Ks&&!/[<>]/.test(e)}function oo(e){return e.trim().length>0&&e.length<=hg&&!/[<>]/.test(e)}var Rt=24,bd=5;var wd=["blur","field","image","color","gradient","group"],vd={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},yd={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},xd={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},kd=["image","color","gradient"],Do=24,no=10,Sd=99,We=400,Ha=8,dr=64,fg=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed"],Ys=(e,t)=>e==="header"||e==="navigation"&&fg.includes(t),ho=48,Sn=Ha,Zr=We,pr=60,ur=1280,Cd=-1,Ed=6,Zs=400,fo=["start","center","end"];var Va=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var hr={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},Ld={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},$d={left:"Left",center:"Center",right:"Right",justify:"Both edges"},ja={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},Ad={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Md=4,Td={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},Rd={bottom:"Bottom",top:"Top",both:"Top and bottom"},Wa=[4,48],_d={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var Jr=[12,120],Od={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},Ho=[24,1200],Pd={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Ua=80,Id=20,zd=4,Fd=3,Nd=80,Qr=2e3,Bd={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Dd={none:"Once",both:"Tiled",x:"Across",y:"Down"},Hd={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function Ga(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var qa=200;var Cn={cols:12,gapX:8,gapY:6,place:{}};function Qs(e){return e.fine?{gapY:0,rowMin:Ha,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var Js=(e,t,o,n)=>{let r=Math.round(Number(e));return Number.isFinite(r)?Math.max(t,Math.min(o,r)):n},Vd=e=>fo.includes(e)?e:void 0;function ei(e,t){if(!e)return null;let o=Js(e.c,1,t,0);if(!o)return null;let n={c:o,w:Js(e.w,1,t-o+1,1),r:Js(e.r,1,We,1),h:Js(e.h,1,We,1)},r=Vd(e.x),s=Vd(e.y);return r&&(n.x=r),s&&(n.y=s),n}var En=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,es=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Ln(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var Wd=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function Ud(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(o=>o.phone&&!o.hidden))}var jd=(e,t,o)=>e&&t?`${e}${o}${t}`:e||t;function ti(e){let t=Ln(e.phone);if(!e.cell)return t;let o=bg(e.cell,e.layer);return{attrs:jd(o.attrs,t.attrs," "),style:jd(o.style,t.style,";")}}function oi(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${gg(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var mg=40;function gg(e){if(e.fill||e.fine)return"";let t=es(e.cells),o=new Set;for(let s of e.cells)for(let i=s.r;i<s.r+s.h;i++)o.add(i);let n=[],r=!1;for(let s=1;s<=t;s++)o.has(s)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(mg,e.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function bg(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Xa(e,t,o=12){let n={};if(t==="column")e.forEach((s,i)=>n[s]={c:1,w:o,r:i+1,h:1});else for(let s=0,i=1;s<e.length;s+=o,i++){let a=e.slice(s,s+o),l=Math.floor(o/a.length),c=1;a.forEach((p,d)=>{let u=d===a.length-1?o-c+1:l;n[p]={c,w:u,r:i,h:1},c+=u})}let r=Object.values(n).reduce((s,i)=>Math.max(s,i.r+i.h-1),1);return{cols:o,rows:r,cells:n}}function Gd(e,t,o,n=[]){let r=e[t];return r?r.fits.includes(o):n.includes(o)}var ni=/^[a-z][a-z0-9-]{0,31}$/,mr=/^c\d+$/,wg=19,mo=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,vg=e=>mo.exec(e)?.[1]??e,ri=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Ae=e=>e.startsWith("el:")&&ri.test(e.slice(3)),$n="el",Ht=(e,t)=>`slot:${e}/${t}`;var Co=e=>e.pieces.filter(t=>!t.hidden),go=e=>e.pieces.filter(t=>t.hidden),yg=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:Co(e)}:e,lt=e=>typeof e=="string"?e:e.kind,Fe=e=>typeof e=="string",xg=e=>uo.includes(e),ro=(e,t)=>t.block??e.blocks[lt(t.entry)];function os(e,t,o){let n=lt(o.entry),r=ro(t,o);if(!r)return`does not take "${n}"`;if(!e.scope)return t.kinds.includes(n)&&!o.block?null:`does not take "${n}"`;let s=e.scope[r];return s?s.kind!==n?`block "${r}" is not a ${n}`:Gd(e.scope,r,t.template)?null:`"${n}" cannot go in ${t.template}`:`has no block "${r}"`}function Vo(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var tn=(e,t)=>e.r-t.r||e.c-t.c,kg=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function fr(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function si(e,t,o,n=r=>r.cell){let r=[],s=[];e.forEach((i,a)=>{let l=n(i,a),c=ei(l!==void 0?l:o[lt(i.entry)],t);c&&!r.some(p=>En(p.cell,c))?r.push({...i,cell:c}):s.push(i)});for(let i of s){let a=kg(r.map(l=>l.cell))+1;a>We||r.push({...i,cell:{c:1,w:t,r:a,h:1}})}return r.sort((i,a)=>tn(i.cell,a.cell))}function ns(e,t){let o=Co(e).map(({cell:d,layer:u,...h})=>h),n=go(e).map(({cell:d,layer:u,...h})=>h);if(t.grid)return{pieces:[...si(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:fr(t.grid)};let r=t.layout??Xa(t.default,t.axis),s=o.filter(d=>Fe(d.entry)).map(d=>d.id),i=t.default.filter(d=>s.includes(d)),l=s.every((d,u)=>d===i[u]&&r.cells[d])?r:Xa(o.map(d=>d.id),t.axis,r.cols),c=o.reduce((d,u)=>l.cells[u.id]?Math.max(d,l.cells[u.id].r+l.cells[u.id].h-1):d,0),p=o.map(d=>({...d,cell:{...l.cells[d.id]??{c:1,w:r.cols,r:++c,h:1}}}));return p.sort((d,u)=>tn(d.cell,u.cell)),{pieces:[...p,...n],grid:{...fr(Cn),cols:r.cols}}}function Eo(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:si(t,e.grid.cols,e.grid.place,()=>{}),grid:fr(e.grid)}:{pieces:t}}function so(e,t,o,n){let r=e.parts[t];return(r&&e.layout?.boxes[Ht(r.part,n)])??Eo(o)}function Sg(e,t){let o=e.parts[t],n={};if(!o)return n;let r=`slot:${o.part}/`;for(let[s,i]of Object.entries(e.layout?.boxes??{}))s.startsWith(r)&&(n[s.slice(r.length)]=i);return n}function gr(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(Sg(e,t)).map(([i,a])=>[i,yg(a)])),r=e.layout?.canvases?.[`${o.part}/main`],s=Object.keys(n).length?{...o,slots:n}:o;return r?{...s,canvas:r}:s}function ts(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],ii(e.layout)&&delete e.layout)}var ii=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function ai(e){let t=new Set(Object.values(e.parts).map(r=>r?.part)),o=r=>{let s=/^([\w-]+\.[\w-]+)\//.exec(r)?.[1];return!!s&&!t.has(s)};for(let r of Object.keys(e.layout?.boxes??{})){let s=/^slot:([^/]+)\//.exec(r);if(s&&!t.has(s[1])||r.startsWith("el:")&&o(r.slice(3))){ts(e,r,null);continue}let i=e.layout.boxes[r];i.pieces.some(a=>Ae(a.id)&&o(a.id.slice(3)))&&ts(e,r,{...i,pieces:i.pieces.filter(a=>!(Ae(a.id)&&o(a.id.slice(3))))})}let n=e.layout?.canvases;if(n){for(let r of Object.keys(n))t.has(r.slice(0,r.lastIndexOf("/")))||delete n[r];Object.keys(n).length||delete e.layout.canvases,ii(e.layout)&&delete e.layout}}function io(e,t){let o=xn(e.layout?.page),n=e.parts.header?.part,r=n?t.parts[n]:void 0;if(!o.length||!n||!r||o.every(i=>r.slots[en(i)]))return t;let s={...r.slots};for(let i of o)s[en(i)]={...js,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[n]:{...r,slots:s}}}}function _t(e,t){let o=io(e,t),n=new Map;for(let r of et){let s=e.parts[r],i=s&&o.parts[s.part];if(!(!s||!i))for(let[a,l]of Object.entries(i.slots)){let c=Vo(r,l.template),p=n.get(c)??[];p.push({section:r,slot:a,def:l,arrangement:so(e,r,l,a)}),n.set(c,p)}}return n}function Cg(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function li(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}function ci(e,t){let o=new Set(e.map(n=>n.id));if(!o.has(t))return t;for(let n=2;n<=wg;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return null}var br=e=>e.flatMap(t=>t.arrangement.pieces),Eg=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],di=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function Lg(e,t,o){let n=o.split("@")[0],r=n.replace(/~\d{1,2}$/,""),s=/~(\d{1,2})$/.exec(n)?.[1];for(let[,i]of _t(e,t))for(let{def:a,arrangement:l}of i)for(let c of l.pieces)if(ro(a,c)===r&&(s?c.id.endsWith(`~${s}`):!mo.test(c.id)))return a.template;return null}function rs(e,t,o,n,r,s){let i=di(t,o);if(!i)return`has no element ${o}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(s.template))return`cannot go in ${s.template}`;let a=i.home??Lg(e,t,o);return a&&!Eg(a).includes(s.template)?`stays in ${a}`:i.inner?.includes(`${n}/${r}`)||i.home===null&&i.inner?.includes(r)?"cannot move inside itself":i.stay&&!i.stay.includes(`${n}/${r}`)?"is read by a script where it is":null}function ss(e,t){for(let[o,n]of Object.entries(e.layout?.boxes??{})){let r=n.pieces.find(s=>s.id===`el:${t}`);if(r)return{key:o,piece:r}}return null}function pi(e,t,o){let n=io(e,t),r=[],s=new Map;for(let l of et){let c=e.parts[l];if(!c)continue;let p=n.parts[c.part];if(!p){r.push(`${l}: unknown part ${c.part}`);continue}p.section!==l&&r.push(`${l}: ${c.part} is a ${p.section} part`),s.set(c.part,l)}for(let l of Object.keys(e.layout?.boxes??{})){if(l.startsWith("el:")){Ae(l)||r.push(`unknown box "${l}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(l);c?s.has(c[1])?n.parts[c[1]]?.slots[c[2]]||r.push(`${c[1]} has no slot "${c[2]}"`):r.push(`box "${l}": ${c[1]} is not picked`):r.push(`unknown box "${l}"`)}for(let[l,c]of _t(e,n)){if(o&&!o.has(l))continue;let{kept:p}=Ka(e,c);r.push(...$g(l,p,n,c))}let i=new Set;for(let[l,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(l);for(let d of c.pieces){if(!Ae(d.id))continue;i.has(d.id)&&r.push(`"${d.id}" sits in two boxes`),i.add(d.id);let u=p?n.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&n.elements){let h=rs(e,n,d.id.slice(3),p[1],p[2],u);h&&r.push(`${l}: ${d.id} ${h}`)}!p&&!d.hidden&&r.push(`${l}: elements only rest hidden here`)}}for(let[l,c]of Object.entries(e.layout?.canvases??{}))for(let p of c.pieces)Ae(p.id)&&(i.has(p.id)&&r.push(`"${p.id}" sits in two boxes`),i.add(p.id),n.elements&&!n.elements[p.id.slice(3).replace(/~\d{1,2}@/,"@")]&&r.push(`canvas ${l}: ${p.id} is no element`));let a=e.layout?.page;return a&&r.push(...Kr(a,An(e,n))),r}function An(e,t){let o=e.parts.navigation;return o&&t.parts[o.part]?.options?.includes("side")?"side":"bar"}function qd(e,t){let o=e.layout?.page;if(!o||!Kr(o,An(e,t)).length)return;let n=e.parts.navigation?.modifiers??{};o.regions=Vs(An(e,t),{place:n.place,side:n.side}).regions}function Ka(e,t){let o=s=>e.layout?.canvases?.[`${e.parts[s]?.part}/main`],n=s=>!!o(s.section)&&s.def.template==="wrapper"&&!/^box-/.test(s.slot)&&!s.def.list,r=[...new Set(t.filter(n).map(s=>s.section))];return{kept:t.filter(s=>!n(s)),drawn:r.flatMap(s=>o(s).pieces.map(i=>i.id))}}function $g(e,t,o,n=t){let r=[],s=Cg(n),i=new Map,a=new Set;for(let{section:l,slot:c,def:p,arrangement:d}of t){let u=`${l}/${c}`,h=d.pieces;h.length>Rt&&r.push(`${u}: more than ${Rt} pieces`);let m=new Set;for(let f of h){let v=lt(f.entry);if(Ae(f.id)||v===$n){(!Ae(f.id)||v!==$n)&&r.push(`${u}: element piece "${f.id}" is malformed`),m.has(f.id)&&r.push(`${u}: id "${f.id}" is used twice`),m.add(f.id);continue}let x=os(o,p,f);x&&r.push(`${u}: ${x}`),f.block&&f.block===p.blocks[v]&&r.push(`${u}: "${f.id}" names the block it has anyway`),Fe(f.entry)?(xg(v)&&r.push(`${u}: "${v}" needs its settings`),(vg(f.id)!==v||!(ni.test(f.id)||mo.test(f.id)))&&r.push(`${u}: piece "${v}" has id "${f.id}"`),f.id!==v&&o.scope?.[ro(p,f)??""]?.copyable===!1&&r.push(`${u}: "${v}" cannot be copied`),i.set(f.id,(i.get(f.id)??0)+1)):(mr.test(f.id)||r.push(`${u}: buyer-made piece has id "${f.id}"`),a.has(f.id)&&r.push(`${e}: id "${f.id}" is used twice`),a.add(f.id),f.settings&&r.push(`${u}: "${f.id}" takes no settings`)),m.has(f.id)&&r.push(`${u}: id "${f.id}" is used twice`),m.add(f.id)}for(let f of d.pieces){let v=f.phone;v&&(!v.hide&&v.order===void 0&&r.push(`${u}: "${f.id}" has an empty phone rule`),v.order!==void 0&&!(Number.isInteger(v.order)&&v.order>=0&&v.order<=Sd)&&r.push(`${u}: "${f.id}" has phone order ${v.order}`))}if(d.grid){let f=d.grid;f.cols>=1&&f.cols<=Do||r.push(`${u}: ${f.cols} columns`),f.rows!==void 0&&!(f.rows>=1&&f.rows<=We)&&r.push(`${u}: ${f.rows} rows`),f.gapX>=0&&f.gapX<=dr&&f.gapY>=0&&f.gapY<=dr||r.push(`${u}: gaps out of range`),f.rowMin>=0&&f.rowMin<=Zs||r.push(`${u}: row height out of range`),d.lined&&r.push(`${u}: a grid cannot be lined up`);let v=Co(d);v.forEach((w,b)=>{let g=w.cell;if(!g)return r.push(`${u}: "${w.id}" has no cell`);(g.c<1||g.w<1||g.c+g.w-1>f.cols||g.r<1||g.h<1||g.r+g.h-1>We)&&r.push(`${u}: "${w.id}" sits outside the grid`);let S=v[b-1]?.cell;S&&tn(S,g)>0&&r.push(`${u}: pieces are not in reading order`)});for(let w of go(d)){let b=w.cell;b&&(b.c<1||b.w<1||b.c+b.w-1>f.cols||b.r<1||b.h<1||b.r+b.h-1>We)&&r.push(`${u}: "${w.id}" sits outside the grid`)}for(let w of d.pieces)w.layer!==void 0&&!(Number.isInteger(w.layer)&&Math.abs(w.layer)<=no)&&r.push(`${u}: "${w.id}" has layer ${w.layer}`);let x=d.pieces.findIndex(w=>w.hidden);x>=0&&d.pieces.slice(x).some(w=>!w.hidden)&&r.push(`${u}: hidden pieces come last`)}else{for(let f of d.pieces)f.cell&&r.push(`${u}: "${f.id}" has a cell in a flow spot`);for(let f of d.pieces)f.layer!==void 0&&r.push(`${u}: "${f.id}" has a layer in a flow spot`)}}for(let[l,c]of i)c>Math.max(1,s.get(l)??0)&&r.push(`${e}: "${l}" shows ${c} times`);return r}var on=class extends Error{},Xd=(e,t)=>An(e,t);function ui(e,t){if(e.layout?.page)return e.layout.page;let o=e.parts.navigation?.modifiers??{};return Vs(Xd(e,t),{place:o.place,side:o.side})}var Ag=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Mg(e,t,o){o.sizes&&!Object.keys(o.sizes).length&&delete o.sizes,o.sideWidth&&!Object.keys(o.sideWidth).length&&delete o.sideWidth;let{page:n,...r}=e.layout??{boxes:{}},s={...e,layout:r};if(!o.sizes&&!o.sideWidth&&Ag(o.regions,ui(s,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=o}function Kd(e,t,o,n){let r=Xd(e,o),s=structuredClone(ui(e,o));switch(t.t){case"region":{if(!za(t.container,r).includes(t.region))throw new on(`${Gr(t.container)} can't go in ${ar[t.region]}`);for(let l of eo)s.regions[l]=s.regions[l].filter(c=>c!==t.container);let a=s.regions[t.region];if(a.splice(Math.max(0,Math.min(t.index,a.length)),0,t.container),t.container==="navigation"&&r==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}n.push(`${Gr(t.container)} moved to ${ar[t.region]}`);break}case"size":{let a={...s.sizes??{}};t.size&&Object.keys(t.size).length?a[t.container]=t.size:delete a[t.container],s.sizes=a;break}case"addBox":{let a=jc(s);if(!a)throw new on("A page holds 8 boxes at most");let l=s.regions[t.region];l.splice(Math.max(0,Math.min(t.index,l.length)),0,a),n.push(`A new box in ${ar[t.region]}`);break}case"removeBox":{if(!eo.some(p=>s.regions[p].includes(t.container)))throw new on("That box is not on the page");let a=e.parts.header?.part,l=a?Ht(a,en(t.container)):"",c=e.layout?.boxes[l];if(c&&Co(c).length)throw new on("Move its pieces out first");for(let p of eo)s.regions[p]=s.regions[p].filter(d=>d!==t.container);s.sizes&&delete s.sizes[t.container],c&&delete e.layout.boxes[l];break}case"sideWidth":{let a={...s.sideWidth??{}};t.px===null?delete a[t.side]:a[t.side]=Math.round(t.px),s.sideWidth=a;break}}let i=Kr(s,r);if(i.length)throw new on(i[0]);Mg(e,o,s)}var Yd=e=>e instanceof on;function hi(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function wr(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Ya(e){let{r:t,g:o,b:n}=hi(e);return .2126*wr(t)+.7152*wr(o)+.0722*wr(n)}function ot(e,t){let o=Ya(e),n=Ya(t),[r,s]=o>=n?[o,n]:[n,o];return(r+.05)/(s+.05)}function vr(e){let{r:t,g:o,b:n}=hi(e),r=wr(t),s=wr(o),i=wr(n),a=(r*.4124+s*.3576+i*.1805)/.95047,l=r*.2126+s*.7152+i*.0722,c=(r*.0193+s*.1192+i*.9505)/1.08883,p=m=>m>.008856?Math.cbrt(m):7.787*m+16/116,d=p(a),u=p(l),h=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-h)}}function Zd({r:e,g:t,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function Lo(e,t,o){let n=hi(e),r=hi(t);return Zd({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function yr(e,t,o=4.5){let r=t.every(s=>Ya(s)<.18)?"#ffffff":"#000000";for(let s=0;s<=100;s++){let i=Lo(e,r,s/100);if(t.every(a=>ot(i,a)>=o))return i}return r}function Mn(e,t,o,n=4.5){for(let r=0;r<=100;r++){let s=Lo(e,o,r/100);if(t.every(i=>ot(s,i)>=n))return s}return null}function fi(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,s=r(o)*.95047,i=r(t),a=r(n)*1.08883,l=[s*3.2406+i*-1.5372+a*-.4986,s*-.9689+i*1.8758+a*.0415,s*.0557+i*-.204+a*1.057],[c,p,d]=l.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return Zd({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jd=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qd=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var mi=globalThis,gi=mi.ShadowRoot&&(mi.ShadyCSS===void 0||mi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Za=Symbol(),ep=new WeakMap,is=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==Za)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(gi&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=ep.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&ep.set(o,t))}return t}toString(){return this.cssText}},tp=e=>new is(typeof e=="string"?e:e+"",void 0,Za),ye=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,r,s)=>n+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[s+1],e[0]);return new is(o,e,Za)},op=(e,t)=>{if(gi)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),r=mi.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,e.appendChild(n)}},Ja=gi?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return tp(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Tg,defineProperty:Rg,getOwnPropertyDescriptor:_g,getOwnPropertyNames:Og,getOwnPropertySymbols:Pg,getPrototypeOf:Ig}=Object,bi=globalThis,np=bi.trustedTypes,zg=np?np.emptyScript:"",Fg=bi.reactiveElementPolyfillSupport,as=(e,t)=>e,ls={toAttribute(e,t){switch(t){case Boolean:e=e?zg:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},wi=(e,t)=>!Tg(e,t),rp={attribute:!0,type:String,converter:ls,reflect:!1,useDefault:!1,hasChanged:wi};Symbol.metadata??=Symbol("metadata"),bi.litPropertyMetadata??=new WeakMap;var jo=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=rp){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(t,n,o);r!==void 0&&Rg(this.prototype,t,r)}}static getPropertyDescriptor(t,o,n){let{get:r,set:s}=_g(this.prototype,t)??{get(){return this[o]},set(i){this[o]=i}};return{get:r,set(i){let a=r?.call(this);s?.call(this,i),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??rp}static _$Ei(){if(this.hasOwnProperty(as("elementProperties")))return;let t=Ig(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(as("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(as("properties"))){let o=this.properties,n=[...Og(o),...Pg(o)];for(let r of n)this.createProperty(r,o[r])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let r of n)o.unshift(Ja(r))}else t!==void 0&&o.push(Ja(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return op(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){let s=(n.converter?.toAttribute!==void 0?n.converter:ls).toAttribute(o,n.type);this._$Em=t,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(t,o){let n=this.constructor,r=n._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let s=n.getPropertyOptions(r),i=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:ls;this._$Em=r;let a=i.fromAttribute(o,s.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,o,n,r=!1,s){if(t!==void 0){let i=this.constructor;if(r===!1&&(s=this[t]),n??=i.getPropertyOptions(t),!((n.hasChanged??wi)(s,o)||n.useDefault&&n.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:r,wrapped:s},i){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??o??this[t]),s!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,s]of n){let{wrapped:i}=s,a=this[r];i!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,s,a)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};jo.elementStyles=[],jo.shadowRootOptions={mode:"open"},jo[as("elementProperties")]=new Map,jo[as("finalized")]=new Map,Fg?.({ReactiveElement:jo}),(bi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var el=globalThis,sp=e=>e,vi=el.trustedTypes,ip=vi?vi.createPolicy("lit-html",{createHTML:e=>e}):void 0,tl="$lit$",Wo=`lit$${Math.random().toFixed(9).slice(2)}$`,ol="?"+Wo,Ng=`<${ol}>`,_n=document,ds=()=>_n.createComment(""),ps=e=>e===null||typeof e!="object"&&typeof e!="function",nl=Array.isArray,up=e=>nl(e)||typeof e?.[Symbol.iterator]=="function",Qa=`[ 	
\f\r]`,cs=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ap=/-->/g,lp=/>/g,Tn=RegExp(`>|${Qa}(?:([^\\s"'>=/]+)(${Qa}*=${Qa}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),cp=/'/g,dp=/"/g,hp=/^(?:script|style|textarea|title)$/i,rl=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),ce=rl(1),fp=rl(2),mp=rl(3),yt=Symbol.for("lit-noChange"),Ue=Symbol.for("lit-nothing"),pp=new WeakMap,Rn=_n.createTreeWalker(_n,129);function gp(e,t){if(!nl(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return ip!==void 0?ip.createHTML(t):t}var bp=(e,t)=>{let o=e.length-1,n=[],r,s=t===2?"<svg>":t===3?"<math>":"",i=cs;for(let a=0;a<o;a++){let l=e[a],c,p,d=-1,u=0;for(;u<l.length&&(i.lastIndex=u,p=i.exec(l),p!==null);)u=i.lastIndex,i===cs?p[1]==="!--"?i=ap:p[1]!==void 0?i=lp:p[2]!==void 0?(hp.test(p[2])&&(r=RegExp("</"+p[2],"g")),i=Tn):p[3]!==void 0&&(i=Tn):i===Tn?p[0]===">"?(i=r??cs,d=-1):p[1]===void 0?d=-2:(d=i.lastIndex-p[2].length,c=p[1],i=p[3]===void 0?Tn:p[3]==='"'?dp:cp):i===dp||i===cp?i=Tn:i===ap||i===lp?i=cs:(i=Tn,r=void 0);let h=i===Tn&&e[a+1].startsWith("/>")?" ":"";s+=i===cs?l+Ng:d>=0?(n.push(c),l.slice(0,d)+tl+l.slice(d)+Wo+h):l+Wo+(d===-2?a:h)}return[gp(e,s+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},us=class e{constructor({strings:t,_$litType$:o},n){let r;this.parts=[];let s=0,i=0,a=t.length-1,l=this.parts,[c,p]=bp(t,o);if(this.el=e.createElement(c,n),Rn.currentNode=this.el.content,o===2||o===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=Rn.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let d of r.getAttributeNames())if(d.endsWith(tl)){let u=p[i++],h=r.getAttribute(d).split(Wo),m=/([.?@])?(.*)/.exec(u);l.push({type:1,index:s,name:m[2],strings:h,ctor:m[1]==="."?xi:m[1]==="?"?ki:m[1]==="@"?Si:Pn}),r.removeAttribute(d)}else d.startsWith(Wo)&&(l.push({type:6,index:s}),r.removeAttribute(d));if(hp.test(r.tagName)){let d=r.textContent.split(Wo),u=d.length-1;if(u>0){r.textContent=vi?vi.emptyScript:"";for(let h=0;h<u;h++)r.append(d[h],ds()),Rn.nextNode(),l.push({type:2,index:++s});r.append(d[u],ds())}}}else if(r.nodeType===8)if(r.data===ol)l.push({type:2,index:s});else{let d=-1;for(;(d=r.data.indexOf(Wo,d+1))!==-1;)l.push({type:7,index:s}),d+=Wo.length-1}s++}}static createElement(t,o){let n=_n.createElement("template");return n.innerHTML=t,n}};function On(e,t,o=e,n){if(t===yt)return t;let r=n!==void 0?o._$Co?.[n]:o._$Cl,s=ps(t)?void 0:t._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(e),r._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(t=On(e,r._$AS(e,t.values),r,n)),t}var yi=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,r=(t?.creationScope??_n).importNode(o,!0);Rn.currentNode=r;let s=Rn.nextNode(),i=0,a=0,l=n[0];for(;l!==void 0;){if(i===l.index){let c;l.type===2?c=new xr(s,s.nextSibling,this,t):l.type===1?c=new l.ctor(s,l.name,l.strings,this,t):l.type===6&&(c=new Ci(s,this,t)),this._$AV.push(c),l=n[++a]}i!==l?.index&&(s=Rn.nextNode(),i++)}return Rn.currentNode=_n,r}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},xr=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,r){this.type=2,this._$AH=Ue,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=On(this,t,o),ps(t)?t===Ue||t==null||t===""?(this._$AH!==Ue&&this._$AR(),this._$AH=Ue):t!==this._$AH&&t!==yt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):up(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ue&&ps(this._$AH)?this._$AA.nextSibling.data=t:this.T(_n.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,r=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=us.createElement(gp(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let s=new yi(r,this),i=s.u(this.options);s.p(o),this.T(i),this._$AH=s}}_$AC(t){let o=pp.get(t.strings);return o===void 0&&pp.set(t.strings,o=new us(t)),o}k(t){nl(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let s of t)r===o.length?o.push(n=new e(this.O(ds()),this.O(ds()),this,this.options)):n=o[r],n._$AI(s),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=sp(t).nextSibling;sp(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Pn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,r,s){this.type=1,this._$AH=Ue,this._$AN=void 0,this.element=t,this.name=o,this._$AM=r,this.options=s,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Ue}_$AI(t,o=this,n,r){let s=this.strings,i=!1;if(s===void 0)t=On(this,t,o,0),i=!ps(t)||t!==this._$AH&&t!==yt,i&&(this._$AH=t);else{let a=t,l,c;for(t=s[0],l=0;l<s.length-1;l++)c=On(this,a[n+l],o,l),c===yt&&(c=this._$AH[l]),i||=!ps(c)||c!==this._$AH[l],c===Ue?t=Ue:t!==Ue&&(t+=(c??"")+s[l+1]),this._$AH[l]=c}i&&!r&&this.j(t)}j(t){t===Ue?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},xi=class extends Pn{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ue?void 0:t}},ki=class extends Pn{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ue)}},Si=class extends Pn{constructor(t,o,n,r,s){super(t,o,n,r,s),this.type=5}_$AI(t,o=this){if((t=On(this,t,o,0)??Ue)===yt)return;let n=this._$AH,r=t===Ue&&n!==Ue||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,s=t!==Ue&&(n===Ue||r);r&&this.element.removeEventListener(this.name,this,n),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Ci=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){On(this,t)}},wp={M:tl,P:Wo,A:ol,C:1,L:bp,R:yi,D:up,V:On,I:xr,H:Pn,N:ki,U:Si,B:xi,F:Ci},Bg=el.litHtmlPolyfillSupport;Bg?.(us,xr),(el.litHtmlVersions??=[]).push("3.3.3");var vp=(e,t,o)=>{let n=o?.renderBefore??t,r=n._$litPart$;if(r===void 0){let s=o?.renderBefore??null;n._$litPart$=r=new xr(t.insertBefore(ds(),s),s,void 0,o??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var sl=globalThis,nn=class extends jo{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=vp(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return yt}};nn._$litElement$=!0,nn.finalized=!0,sl.litElementHydrateSupport?.({LitElement:nn});var Dg=sl.litElementPolyfillSupport;Dg?.({LitElement:nn});(sl.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yp=ye`
  :host {
    --indicator-color: var(--wa-color-brand-fill-loud);
    --track-color: var(--wa-color-neutral-fill-normal);
    --track-width: 0.125rem;

    /* Private */
    --safe-track-width: max(0.5px, round(var(--track-width), 0.5px));

    display: block;
  }

  .tab-group {
    display: flex;
    border-radius: 0;
  }

  .tabs {
    display: flex;
    position: relative;
  }

  .indicator {
    position: absolute;
  }

  .tab-group-has-scroll-controls .nav-container {
    position: relative;
    padding: 0 1.5em;
  }

  .body {
    display: block;
  }

  .scroll-button {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1.5em;
  }

  .scroll-button-start {
    inset-inline-start: 0;
  }

  .scroll-button-end {
    inset-inline-end: 0;
  }

  /*
    * Top
    */

  .tab-group-top {
    flex-direction: column;
  }

  .tab-group-top .nav-container {
    order: 1;
  }

  .tab-group-top .nav {
    display: flex;
    overflow-x: auto;

    /* Hide scrollbar in Firefox */
    scrollbar-width: none;
  }

  /* Hide scrollbar in Chrome/Safari */
  .tab-group-top .nav::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .tab-group-top .tabs {
    flex: 1 1 auto;
    position: relative;
    flex-direction: row;
    border-bottom: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-top .indicator {
    bottom: calc(-1 * var(--safe-track-width));
    border-bottom: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-top .body {
    order: 2;
  }

  .tab-group-top ::slotted(wa-tab[active]) {
    border-block-end: solid var(--safe-track-width) var(--indicator-color);
    margin-block-end: calc(-1 * var(--safe-track-width));
  }

  .tab-group-top .body slot::slotted(wa-tab-panel) {
    --padding: var(--wa-space-xl) 0;
  }

  /*
    * Bottom
    */

  .tab-group-bottom {
    flex-direction: column;
  }

  .tab-group-bottom .nav-container {
    order: 2;
  }

  .tab-group-bottom .nav {
    display: flex;
    overflow-x: auto;

    /* Hide scrollbar in Firefox */
    scrollbar-width: none;
  }

  /* Hide scrollbar in Chrome/Safari */
  .tab-group-bottom .nav::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .tab-group-bottom .tabs {
    flex: 1 1 auto;
    position: relative;
    flex-direction: row;
    border-top: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-bottom .indicator {
    top: calc(-1 * var(--safe-track-width));
    border-top: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-bottom .body {
    order: 1;
  }

  .tab-group-bottom ::slotted(wa-tab[active]) {
    border-block-start: solid var(--safe-track-width) var(--indicator-color);
    margin-block-start: calc(-1 * var(--safe-track-width));
  }

  .tab-group-bottom .body slot::slotted(wa-tab-panel) {
    --padding: var(--wa-space-xl) 0;
  }

  /*
    * Start
    */

  .tab-group-start {
    flex-direction: row;
  }

  .tab-group-start .nav-container {
    order: 1;
  }

  .tab-group-start .tabs {
    flex: 0 0 auto;
    flex-direction: column;
    border-inline-end: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-start .indicator {
    inset-inline-end: calc(-1 * var(--safe-track-width));
    border-right: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-start .body {
    flex: 1 1 auto;
    order: 2;
  }

  .tab-group-start ::slotted(wa-tab[active]) {
    border-inline-end: solid var(--safe-track-width) var(--indicator-color);
    margin-inline-end: calc(-1 * var(--safe-track-width));
  }

  .tab-group-start .body slot::slotted(wa-tab-panel) {
    --padding: 0 var(--wa-space-xl);
  }

  /*
    * End
    */

  .tab-group-end {
    flex-direction: row;
  }

  .tab-group-end .nav-container {
    order: 2;
  }

  .tab-group-end .tabs {
    flex: 0 0 auto;
    flex-direction: column;
    border-left: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-end .indicator {
    inset-inline-start: calc(-1 * var(--safe-track-width));
    border-inline-start: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-end .body {
    flex: 1 1 auto;
    order: 1;
  }

  .tab-group-end ::slotted(wa-tab[active]) {
    border-inline-start: solid var(--safe-track-width) var(--indicator-color);
    margin-inline-start: calc(-1 * var(--safe-track-width));
  }

  .tab-group-end .body slot::slotted(wa-tab-panel) {
    --padding: 0 var(--wa-space-xl);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Hg(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function In(e,t,o="vertical",n="smooth"){let r=Hg(e,t),s=r.top+t.scrollTop,i=r.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(i<a?t.scrollTo({left:i,behavior:n}):i+e.clientWidth>l&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(s<c?t.scrollTo({top:s,behavior:n}):s+e.clientHeight>p&&t.scrollTo({top:s-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ke(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,r)=>{let{update:s}=n,i=Array.isArray(e)?e:[e];n.update=function(a){i.forEach(l=>{let c=l;if(a.has(c)){let p=a.get(c),d=this[c];p!==d&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](p,d)}}),s.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vg=Object.defineProperty,jg=Object.getOwnPropertyDescriptor,xp=e=>{throw TypeError(e)},y=(e,t,o,n)=>{for(var r=n>1?void 0:n?jg(t,o):t,s=e.length-1,i;s>=0;s--)(i=e[s])&&(r=(n?i(t,o,r):i(r))||r);return n&&r&&Vg(t,o,r),r},kp=(e,t,o)=>t.has(e)||xp("Cannot "+o),Sp=(e,t,o)=>(kp(e,t,"read from private field"),o?o.call(e):t.get(e)),Cp=(e,t,o)=>t.has(e)?xp("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),Ep=(e,t,o,n)=>(kp(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Pe=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Wg={attribute:!0,type:String,converter:ls,reflect:!1,hasChanged:wi},Ug=(e=Wg,t,o)=>{let{kind:n,metadata:r}=o,s=globalThis.litPropertyMetadata.get(r);if(s===void 0&&globalThis.litPropertyMetadata.set(r,s=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),s.set(o.name,e),n==="accessor"){let{name:i}=o;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(i,l,e,!0,a)},init(a){return a!==void 0&&this.C(i,void 0,e,a),a}}}if(n==="setter"){let{name:i}=o;return function(a){let l=this[i];t.call(this,a),this.requestUpdate(i,l,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function C(e){return(t,o)=>typeof o=="object"?Ug(e,t,o):((n,r,s)=>{let i=r.hasOwnProperty(s);return r.constructor.createProperty(s,n),i?Object.getOwnPropertyDescriptor(r,s):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function nt(e){return C({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var zn=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ve(e,t){return(o,n,r)=>{let s=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return zn(o,n,{get(){let l=i.call(this);return l===void 0&&(l=s(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return zn(o,n,{get(){return s(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gg=ye`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`,qg=/;\s+$/;function Xg(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Lp(e){let{property:t,value:o,element:n}=e;if(o){let r=n.getAttribute("style")||"";r&&(r.match(qg)||(r+=";"),r+=" ");let s=`${t}: ${o}`;return r.includes(s)?void 0:`${r}${s};`}return null}var Ei,Ge=class extends nn{constructor(){super(),Cp(this,Ei,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Gg,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){Sp(this,Ei)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Ep(this,Ei,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=Lp({property:Xg(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=Lp({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};Ei=new WeakMap;y([C()],Ge.prototype,"dir",2);y([C()],Ge.prototype,"lang",2);y([C({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ge.prototype,"didSSR",2);var il=new Set,kr=new Map,Uo,al="ltr",ll="en",$p=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if($p){let e=new MutationObserver(Ap);al=document.documentElement.dir||"ltr",ll=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function hs(...e){e.map(t=>{let o=t.$code.toLowerCase();kr.has(o)?kr.set(o,Object.assign(Object.assign({},kr.get(o)),t)):kr.set(o,t),Uo||(Uo=t)}),Ap()}function Ap(){$p&&(al=document.documentElement.dir||"ltr",ll=document.documentElement.lang||navigator.language),[...il.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Li=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){il.add(this.host)}hostDisconnected(){il.delete(this.host)}dir(){return`${this.host.dir||al}`.toLowerCase()}lang(){let t=`${this.host.lang||ll}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return Uo?Uo.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let s=r.language.toLowerCase(),i=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=kr.get(`${s}-${i}`),l=kr.get(s);return{locale:r,language:s,region:i,primary:a,secondary:l}}exists(t,o){var n;let{primary:r,secondary:s}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[t]||s&&s[t]||o.includeFallback&&Uo&&Uo[t])}term(t,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),s;if(n&&n[t])s=n[t];else if(r&&r[t])s=r[t];else if(Uo&&Uo[t])s=Uo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof s=="function"?s(...o):s}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mp={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};hs(Mp);var Tp=Mp;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ct=class extends Li{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};hs(Tp);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Kt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},rn=e=>(...t)=>({_$litDirective$:e,values:t}),$o=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var qe=rn(class extends $o{constructor(e){if(super(e),e.type!==Kt.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let r=!!t[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return yt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jt=class extends Ge{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new ct(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&In(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.tabs.find(a=>a.matches(":focus")),s=this.localize.dir()==="rtl",i=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(s?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);i=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(s?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);i=this.findNextFocusableTab(a,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===i?0:-1}),["top","bottom"].includes(this.placement)&&In(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,r=e+n;for(;e<this.tabs.length;){if(o=this.tabs[r]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&In(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new Jd({name:o.panel})),this.dispatchEvent(new Qd({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ce`
      <div
        part="base tab-group"
        class=${qe({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?ce`
                <wa-button
                  part="scroll-button scroll-button-start"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  class="scroll-button scroll-button-start"
                  appearance="plain"
                  @click=${this.handleScrollToStart}
                >
                  <wa-icon
                    name=${e?"chevron-right":"chevron-left"}
                    library="system"
                    variant="solid"
                    label=${this.localize.term("scrollToStart")}
                  ></wa-icon>
                </wa-button>
              `:""}

          <!-- We have a focus listener because in Firefox (and soon to be Chrome) overflow containers are focusable. -->
          <div class="nav" @focus=${()=>this.activeTab?.focus({preventScroll:!0})}>
            <div part="tabs" class="tabs" role="tablist">
              <slot name="nav" @slotchange=${this.syncTabsAndPanels}></slot>
            </div>
          </div>

          ${this.hasScrollControls?ce`
                <wa-button
                  part="scroll-button scroll-button-end"
                  class="scroll-button scroll-button-end"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  appearance="plain"
                  @click=${this.handleScrollToEnd}
                >
                  <wa-icon
                    name=${e?"chevron-left":"chevron-right"}
                    library="system"
                    variant="solid"
                    label=${this.localize.term("scrollToEnd")}
                  ></wa-icon>
                </wa-button>
              `:""}
        </div>

        <div part="body" class="body"><slot @slotchange=${this.syncTabsAndPanels}></slot></div>
      </div>
    `}};jt.css=yp;y([ve(".tab-group")],jt.prototype,"tabGroup",2);y([ve(".body slot")],jt.prototype,"defaultSlot",2);y([ve(".nav")],jt.prototype,"nav",2);y([nt()],jt.prototype,"hasScrollControls",2);y([C({reflect:!0})],jt.prototype,"active",2);y([C()],jt.prototype,"placement",2);y([C()],jt.prototype,"activation",2);y([C({attribute:"without-scroll-controls",type:Boolean})],jt.prototype,"withoutScrollControls",2);y([ke("active")],jt.prototype,"updateActiveTab",1);y([ke("withoutScrollControls",{waitUntilFirstUpdate:!0})],jt.prototype,"updateScrollControls",1);jt=y([Pe("wa-tab-group")],jt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rp=ye`
  :host {
    --padding: 0;

    display: none;
  }

  :host([active]) {
    display: block;
  }

  .tab-panel {
    display: block;
    padding: var(--padding);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kg=0,sn=class extends Ge{constructor(){super(...arguments),this.attrId=++Kg,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return ce`
      <div
        part="base tab-panel"
        class=${qe({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};sn.css=Rp;y([C({reflect:!0})],sn.prototype,"name",2);y([C({type:Boolean,reflect:!0})],sn.prototype,"active",2);y([C({reflect:!0})],sn.prototype,"role",2);y([ke("active")],sn.prototype,"handleActiveChange",1);sn=y([Pe("wa-tab-panel")],sn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _p=ye`
  :host {
    display: inline-block;
    color: var(--wa-color-neutral-on-quiet);
    font-weight: var(--wa-font-weight-action);
  }

  .tab {
    display: inline-flex;
    align-items: center;
    font: inherit;
    padding: 1em 1.5em;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;
    transition: color var(--wa-transition-fast) var(--wa-transition-easing);

    ::slotted(wa-icon:first-child) {
      margin-inline-end: 0.5em;
    }

    ::slotted(wa-icon:last-child) {
      margin-inline-start: 0.5em;
    }
  }

  @media (hover: hover) {
    :host(:hover:not([disabled])) .tab {
      color: currentColor;
    }
  }

  :host(:focus) {
    outline: transparent;
  }

  :host(:focus-visible) .tab {
    outline: var(--wa-focus-ring);
    outline-offset: calc(-1 * var(--wa-border-width-l) - var(--wa-focus-ring-offset));
  }

  :host([active]:not([disabled])) {
    color: var(--wa-color-brand-on-quiet);
  }

  :host([disabled]) .tab {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    :host([active]:not([disabled])) {
      outline: solid 1px transparent;
      outline-offset: -3px;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yg=0,Yt=class extends Ge{constructor(){super(...arguments),this.attrId=++Yg,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,ce`
      <div
        part="base tab"
        class=${qe({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Yt.css=_p;y([ve(".tab")],Yt.prototype,"tab",2);y([C({reflect:!0})],Yt.prototype,"panel",2);y([C({type:Boolean,reflect:!0})],Yt.prototype,"active",2);y([C({type:Boolean,reflect:!0})],Yt.prototype,"disabled",2);y([C({type:Number,reflect:!0})],Yt.prototype,"tabIndex",2);y([C({reflect:!0})],Yt.prototype,"slot",2);y([C({reflect:!0})],Yt.prototype,"role",2);y([ke("active")],Yt.prototype,"handleActiveChange",1);y([ke("disabled")],Yt.prototype,"handleDisabledChange",1);Yt=y([Pe("wa-tab")],Yt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $i=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let r in t.validity){if(r==="valid")continue;let s=r;t.validity[s]&&o.invalidKeys.push(s)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ai=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zg=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),ut=class extends Ge{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Ai))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Zg()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of e){let{isValid:s,message:i,invalidKeys:a}=r.checkValidity(this);s||(n||(n=i),a?.length>=0&&a.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};ut.formAssociated=!0;y([C({reflect:!0})],ut.prototype,"name",2);y([C({type:Boolean})],ut.prototype,"disabled",2);y([C({state:!0,attribute:!1})],ut.prototype,"valueHasChanged",2);y([C({state:!0,attribute:!1})],ut.prototype,"hasInteracted",2);y([C({attribute:"custom-error",reflect:!0})],ut.prototype,"customError",2);y([C({attribute:!1,state:!0,type:Object})],ut.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Op={small:"s",medium:"m",large:"l"},Pp=new Set;function Ao(e,t){t in Op&&!Pp.has(`${e}:${t}`)&&(Pp.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Op[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var an=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mo=ye`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ip=ye`
  @layer wa-component {
    :host {
      display: inline-block;

      /* Workaround because Chrome doesn't like :host(:has()) below
       * https://issues.chromium.org/issues/40062355
       * Firefox doesn't like this nested rule, so both are needed */
      &:has(wa-badge) {
        position: relative;
      }
    }

    /* Apply relative positioning only when needed to position wa-badge
     * This avoids creating a new stacking context for every button */
    :host(:has(wa-badge)) {
      position: relative;
    }
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    transition-property: background, border, box-shadow, color, opacity, transform;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    transform-origin: center;
    cursor: pointer;
    padding: 0 var(--wa-form-control-padding-inline);
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--wa-font-weight-action);
    height: var(--wa-form-control-height);
    width: 100%;

    background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));

    border-color: transparent;
    color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-form-control-border-radius));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-form-control-border-radius));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-form-control-border-radius));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-form-control-border-radius));
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
  }

  /* Hover and active transforms */
  .button:not(.disabled):not(.loading) {
    @media (hover: hover) {
      &:hover {
        transform: var(--wa-button-transform-hover);
      }
    }
    &:active {
      transform: var(--wa-button-transform-active);
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover,
      &:active {
        transform: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled-outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='accent']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
        var(--wa-color-mix-active)
      );
    }
  }

  /* Focus states */
  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled state */
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    /* When disabled, prevent mouse events from bubbling up from children */
    .button {
      pointer-events: none;
    }
  }

  /* Keep it last so Safari doesn't stop parsing this block */
  .button::-moz-focus-inner {
    border: 0;
  }

  /* Icon buttons */
  .button.is-icon-button {
    outline-offset: 2px;
    width: var(--wa-form-control-height);
    aspect-ratio: 1;
  }

  /* Icon buttons with a caret need to grow to fit both the icon and the caret */
  .button.is-icon-button.caret {
    width: auto;
    aspect-ratio: auto;
    min-width: var(--wa-form-control-height);
  }

  /* Pill modifier */
  :host([pill]) .button {
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-border-radius-pill));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-border-radius-pill));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-border-radius-pill));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-border-radius-pill));
  }

  /*
   * Label
   */

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .label {
    display: inline-block;
  }

  .is-icon-button .label {
    display: flex;
    justify-content: center;
  }

  .label::slotted(wa-icon) {
    align-self: center;
  }

  /*
   * Caret modifier
   */

  wa-icon[part='caret'] {
    display: flex;
    align-self: center;
    align-items: center;

    &::part(svg) {
      width: 0.875em;
      height: 0.875em;
    }

    .button:has(&) .end {
      display: none;
    }
  }

  /*
   * Loading modifier
   */

  .loading {
    position: relative;
    cursor: wait;

    .start,
    .label,
    .end,
    .caret {
      /* Hidden with opacity, not visibility, so the label stays in the accessibility tree */
      opacity: 0;

      /* Unlike visibility: hidden, opacity leaves the content clickable */
      pointer-events: none;
    }

    wa-spinner {
      --indicator-color: currentColor;
      --track-color: color-mix(in oklab, currentColor, transparent 90%);

      position: absolute;
      font-size: 1em;
      height: 1em;
      width: 1em;
      top: calc(50% - 0.5em);
      left: calc(50% - 0.5em);
    }
  }

  /*
   * Badges
   */

  .button ::slotted(wa-badge) {
    border-color: var(--wa-color-surface-default);
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host(:dir(rtl)) ::slotted(wa-badge) {
    translate: -50% -50%;
  }

  /*
  * Button spacing
  */

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.75em;
  }

  slot[name='end']::slotted(*),
  .button:not(.visually-hidden-label) [part='caret'] {
    margin-inline-start: 0.75em;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mi=ye`
  :where(:root),
  .wa-neutral,
  :host([variant='neutral']) {
    --wa-color-fill-loud: var(--wa-color-neutral-fill-loud);
    --wa-color-fill-normal: var(--wa-color-neutral-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-neutral-fill-quiet);
    --wa-color-border-loud: var(--wa-color-neutral-border-loud);
    --wa-color-border-normal: var(--wa-color-neutral-border-normal);
    --wa-color-border-quiet: var(--wa-color-neutral-border-quiet);
    --wa-color-on-loud: var(--wa-color-neutral-on-loud);
    --wa-color-on-normal: var(--wa-color-neutral-on-normal);
    --wa-color-on-quiet: var(--wa-color-neutral-on-quiet);
  }

  .wa-brand,
  :host([variant='brand']) {
    --wa-color-fill-loud: var(--wa-color-brand-fill-loud);
    --wa-color-fill-normal: var(--wa-color-brand-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-brand-fill-quiet);
    --wa-color-border-loud: var(--wa-color-brand-border-loud);
    --wa-color-border-normal: var(--wa-color-brand-border-normal);
    --wa-color-border-quiet: var(--wa-color-brand-border-quiet);
    --wa-color-on-loud: var(--wa-color-brand-on-loud);
    --wa-color-on-normal: var(--wa-color-brand-on-normal);
    --wa-color-on-quiet: var(--wa-color-brand-on-quiet);
  }

  .wa-success,
  :host([variant='success']) {
    --wa-color-fill-loud: var(--wa-color-success-fill-loud);
    --wa-color-fill-normal: var(--wa-color-success-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-success-fill-quiet);
    --wa-color-border-loud: var(--wa-color-success-border-loud);
    --wa-color-border-normal: var(--wa-color-success-border-normal);
    --wa-color-border-quiet: var(--wa-color-success-border-quiet);
    --wa-color-on-loud: var(--wa-color-success-on-loud);
    --wa-color-on-normal: var(--wa-color-success-on-normal);
    --wa-color-on-quiet: var(--wa-color-success-on-quiet);
  }

  .wa-warning,
  :host([variant='warning']) {
    --wa-color-fill-loud: var(--wa-color-warning-fill-loud);
    --wa-color-fill-normal: var(--wa-color-warning-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-warning-fill-quiet);
    --wa-color-border-loud: var(--wa-color-warning-border-loud);
    --wa-color-border-normal: var(--wa-color-warning-border-normal);
    --wa-color-border-quiet: var(--wa-color-warning-border-quiet);
    --wa-color-on-loud: var(--wa-color-warning-on-loud);
    --wa-color-on-normal: var(--wa-color-warning-on-normal);
    --wa-color-on-quiet: var(--wa-color-warning-on-quiet);
  }

  .wa-danger,
  :host([variant='danger']) {
    --wa-color-fill-loud: var(--wa-color-danger-fill-loud);
    --wa-color-fill-normal: var(--wa-color-danger-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-danger-fill-quiet);
    --wa-color-border-loud: var(--wa-color-danger-border-loud);
    --wa-color-border-normal: var(--wa-color-danger-border-normal);
    --wa-color-border-quiet: var(--wa-color-danger-border-quiet);
    --wa-color-on-loud: var(--wa-color-danger-on-loud);
    --wa-color-on-normal: var(--wa-color-danger-on-normal);
    --wa-color-on-quiet: var(--wa-color-danger-on-quiet);
  }
`;/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ot=e=>e??Ue;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Fp=Symbol.for(""),Jg=e=>{if(e?.r===Fp)return e?._$litStatic$};var cl=(e,...t)=>({_$litStatic$:t.reduce((o,n,r)=>o+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Fp}),zp=new Map,dl=e=>(t,...o)=>{let n=o.length,r,s,i=[],a=[],l,c=0,p=!1;for(;c<n;){for(l=t[c];c<n&&(s=o[c],(r=Jg(s))!==void 0);)l+=r+t[++c],p=!0;c!==n&&a.push(s),i.push(l),c++}if(c===n&&i.push(t[n]),p){let d=i.join("$$lit$$");(t=zp.get(d))===void 0&&(i.raw=i,zp.set(d,t=i)),o=a}return e(t,...o)},Ti=dl(ce),a4=dl(fp),l4=dl(mp);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Le=class extends ut{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new an(this,"[default]","start","end"),this.localize=new ct(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,$i()]}handleSizeChange(){Ao(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),e.defaultPrevented))return;let s=this.constructLightDOMButton();this.parentElement?.append(s),s.click(),s.remove()},r=s=>{s===e&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Ai)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,r=!1;[...e].forEach(s=>{if(s.nodeType===Node.ELEMENT_NODE){let i=s;i.localName==="wa-icon"?(o=!0,t||(t=i.label!==void 0)):r=!0}else s.nodeType===Node.TEXT_NODE&&(s.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?cl`a`:cl`button`;return Ti`
      <${t}
        part="base button"
        class=${qe({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Ot(e?void 0:this.disabled)}
        type=${Ot(e?void 0:this.type)}
        title=${this.title}
        name=${Ot(e?void 0:this.name)}
        value=${Ot(e?void 0:this.value)}
        href=${Ot(e?this.href:void 0)}
        target=${Ot(e?this.target:void 0)}
        download=${Ot(e?this.download:void 0)}
        rel=${Ot(e&&this.rel?this.rel:void 0)}
        role=${Ot(e?void 0:"button")}
        aria-disabled=${Ot(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Ti`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Ti`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Le.shadowRootOptions={...ut.shadowRootOptions,delegatesFocus:!0};Le.css=[Ip,Mi,Mo];y([ve(".button")],Le.prototype,"button",2);y([ve("slot:not([name])")],Le.prototype,"labelSlot",2);y([nt()],Le.prototype,"invalid",2);y([nt()],Le.prototype,"isIconButton",2);y([C()],Le.prototype,"title",2);y([C({reflect:!0})],Le.prototype,"variant",2);y([C({reflect:!0})],Le.prototype,"appearance",2);y([C({reflect:!0})],Le.prototype,"size",2);y([ke("size")],Le.prototype,"handleSizeChange",1);y([C({attribute:"with-caret",type:Boolean,reflect:!0})],Le.prototype,"withCaret",2);y([C({attribute:"with-start",type:Boolean})],Le.prototype,"withStart",2);y([C({attribute:"with-end",type:Boolean})],Le.prototype,"withEnd",2);y([C({type:Boolean})],Le.prototype,"disabled",2);y([C({type:Boolean,reflect:!0})],Le.prototype,"loading",2);y([C({type:Boolean,reflect:!0})],Le.prototype,"pill",2);y([C()],Le.prototype,"type",2);y([C({reflect:!0})],Le.prototype,"name",2);y([C({reflect:!0})],Le.prototype,"value",2);y([C({reflect:!0})],Le.prototype,"href",2);y([C()],Le.prototype,"target",2);y([C()],Le.prototype,"rel",2);y([C()],Le.prototype,"download",2);y([C({attribute:"formaction"})],Le.prototype,"formAction",2);y([C({attribute:"formenctype"})],Le.prototype,"formEnctype",2);y([C({attribute:"formmethod"})],Le.prototype,"formMethod",2);y([C({attribute:"formnovalidate",type:Boolean})],Le.prototype,"formNoValidate",2);y([C({attribute:"formtarget"})],Le.prototype,"formTarget",2);y([ke("disabled",{waitUntilFirstUpdate:!0})],Le.prototype,"handleDisabledChange",1);y([ke("href")],Le.prototype,"handleHrefChange",1);y([ke("loading",{waitUntilFirstUpdate:!0})],Le.prototype,"handleLoadingChange",1);Le=y([Pe("wa-button")],Le);Le.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Np=ye`
  :host {
    --track-width: 2px;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --speed: 2s;
    --size: 1em;

    /*
      Resizing a spinner element using anything but font-size will break the animation because the animation uses em
      units. Therefore, if a spinner is used in a flex container without \`flex: none\` applied, the spinner can
      grow/shrink and break the animation. The use of \`flex: none\` on the host element prevents this by always having
      the spinner sized according to its actual dimensions.
    */
    flex: none;
    display: inline-flex;
    width: var(--size);
    height: var(--size);
  }

  svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1;
    animation: spin var(--speed) linear infinite;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - var(--track-width) / 2);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
    r: var(--radius);
    fill: none;
    stroke-width: var(--track-width);
  }

  .track {
    stroke: var(--track-color);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: calc(0.597 * var(--circumference)), calc(0.796 * var(--circumference));
    stroke-dashoffset: calc(-0.04 * var(--circumference));
    animation: dash 1.5s ease-in-out infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: calc(0.008 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.278 * var(--circumference));
    }
    100% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.987 * var(--circumference));
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pl=class extends Ge{constructor(){super(...arguments),this.localize=new ct(this)}render(){return ce`
      <svg
        part="base spinner"
        role="progressbar"
        aria-label=${this.localize.term("loading")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}};pl.css=Np;pl=y([Pe("wa-spinner")],pl);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bp=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dp=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hp=ye`
  :host {
    --primary-color: currentColor;
    --primary-opacity: 1;
    --secondary-color: currentColor;
    --secondary-opacity: 0.4;
    --rotate-angle: 0deg;

    box-sizing: content-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: -0.125em;
  }

  /* #region Canvas — the box the icon is centered within (mirrors Font Awesome's icon canvas). Orthogonal to font-size. */

  /* Fixed width (default): 1.25em × 1em (20 × 16px) */
  :host(:not([canvas])),
  :host([canvas='fixed']) {
    width: 1.25em;
    height: 1em;
    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Auto: hug the icon's width. \`auto-width\` is the deprecated alias for canvas="auto". */
  :host([canvas='auto']),
  :host([auto-width]:not([canvas])) {
    width: auto;
    height: 1em;
  }

  /* Square: 1.25em × 1.25em (20 × 20px) */
  :host([canvas='square']) {
    width: 1.25em;
    height: 1.25em;
    min-width: 1.25em;
    min-height: 1.25em;
  }

  /* Roomy: 1.5em × 1.5em (24 × 24px) */
  :host([canvas='roomy']) {
    width: 1.5em;
    height: 1.5em;
    min-width: 1.5em;
    min-height: 1.5em;
  }

  /* #endregion */

  svg {
    /* NOTE: Avoid setting fill here. A stylesheet rule beats SVG presentation attributes, breaking stroke-based
       libraries like Lucide (fill="none" stroke="currentColor") and attribute-based mutators (issue #1733). The default
       library applies fill="currentColor" in its mutator instead. */
    height: 1em;
    overflow: visible;
    width: auto;

    /* Duotone colors with path-specific opacity fallback */
    path[data-duotone-primary] {
      color: var(--primary-color);
      opacity: var(--path-opacity, var(--primary-opacity));
    }

    path[data-duotone-secondary] {
      color: var(--secondary-color);
      opacity: var(--path-opacity, var(--secondary-opacity));
    }
  }

  /* Rotation */
  :host([rotate]) {
    transform: rotate(var(--rotate-angle, 0deg));
  }

  /* Flipping */
  :host([flip='x']) {
    transform: scaleX(-1);
  }
  :host([flip='y']) {
    transform: scaleY(-1);
  }
  :host([flip='both']) {
    transform: scale(-1, -1);
  }

  /* Rotation and Flipping combined */
  :host([rotate][flip='x']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleX(-1);
  }
  :host([rotate][flip='y']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleY(-1);
  }
  :host([rotate][flip='both']) {
    transform: rotate(var(--rotate-angle, 0deg)) scale(-1, -1);
  }

  /* #region Animations — ported from Font Awesome 7.3 (--fa-* props mapped to wa-icon's --* names) */

  :host([animation='beat']) {
    animation-name: beat;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='bounce']) {
    animation-name: bounce;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }

  :host([animation='fade']) {
    animation-name: fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='beat-fade']) {
    animation-name: beat-fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip']) {
    animation-name: flip;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.5s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip-360']) {
    animation-name: flip-360;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='shake']) {
    animation-name: shake;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.75s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='spin']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-pulse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, steps(8));
  }

  /* spin-reverse is FA's reverse modifier expressed as a standalone value; reverse any spin via --animation-direction: reverse */
  :host([animation='spin-reverse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, reverse);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap']) {
    animation-name: spin-snap;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-4']) {
    animation-name: spin-snap-4;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2.4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-8']) {
    animation-name: spin-snap-8;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='buzz']) {
    animation-name: buzz;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.6s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='wag']) {
    animation-name: wag;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: bottom center;
  }

  :host([animation='float']) {
    animation-name: float;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
    will-change: transform;
  }

  :host([animation='swing']) {
    animation-name: swing;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: top center;
  }

  :host([animation='jello']) {
    animation-name: jello;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
  }

  @media (prefers-reduced-motion: reduce) {
    :host([animation='beat']),
    :host([animation='bounce']),
    :host([animation='fade']),
    :host([animation='beat-fade']),
    :host([animation='flip']),
    :host([animation='flip-360']),
    :host([animation='shake']),
    :host([animation='spin']),
    :host([animation='spin-pulse']),
    :host([animation='spin-reverse']),
    :host([animation='spin-snap']),
    :host([animation='spin-snap-4']),
    :host([animation='spin-snap-8']),
    :host([animation='buzz']),
    :host([animation='wag']),
    :host([animation='float']),
    :host([animation='swing']),
    :host([animation='jello']) {
      animation: none !important;
      transition: none !important;
    }
  }

  /* #endregion */

  /* #region Keyframes — ported verbatim from Font Awesome 7.3 */

  @keyframes beat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    45% {
      transform: scale(calc(1.22 * var(--beat-scale, 1.22)));
    }
    65% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    90% {
      transform: scale(1);
    }
  }

  @keyframes bounce {
    0% {
      transform: scale(1, 1) translateY(0);
      /* No fallback by design (ported from FA 7.3): the first segment uses the user's --animation-timing or the CSS
         initial ease, while the explicit cubic-beziers on later stops drive the bounce physics. */
      animation-timing-function: var(--animation-timing);
    }
    14% {
      transform: scale(var(--bounce-start-scale-x, 1.06), var(--bounce-start-scale-y, 0.94))
        translateY(var(--bounce-anticipation, 3px));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    32% {
      transform: scale(var(--bounce-jump-scale-x, 0.94), var(--bounce-jump-scale-y, 1.12))
        translateY(calc(-1 * var(--bounce-height, 0.5em)));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    52% {
      transform: scale(1, 1) translateY(calc(-1 * var(--bounce-height, 0.5em) * 1.1));
      animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
    }
    70% {
      transform: scale(var(--bounce-land-scale-x, 1.06), var(--bounce-land-scale-y, 0.92)) translateY(0);
      animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
    }
    85% {
      transform: scale(0.98, 1.04) translateY(calc(-2px * var(--bounce-rebound, 1)));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }

  @keyframes fade {
    0% {
      opacity: 1;
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    40% {
      opacity: var(--fade-opacity, 0.4);
      transform: scale(0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes beat-fade {
    0% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    25% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    45% {
      opacity: 1;
      transform: scale(var(--beat-fade-scale, 1.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    65% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
    }
  }

  @keyframes flip {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    35% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: linear;
    }
    65% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.5));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    92% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes flip-360 {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    50% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    80% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes shake {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(35deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    20% {
      transform: rotate(-22deg) translateX(-1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    35% {
      transform: rotate(15deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    50% {
      transform: rotate(-9deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    65% {
      transform: rotate(5deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    78% {
      transform: rotate(-3deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    90% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    12% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    16.67% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    28.67% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    33.33% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    45.33% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    62% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    66.67% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    78.67% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    83.33% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    95.33% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-4 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    15% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    40% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    65% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    90% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-8 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    9% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    12.5% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    21.5% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    34% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    37.5% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    46.5% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    59% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    62.5% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    71.5% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    84% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    87.5% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    96.5% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes buzz {
    0% {
      transform: translateX(0) rotate(0deg);
      animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
    }
    5% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.5deg);
    }
    10% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.5deg);
    }
    15% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.3deg);
    }
    20% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.3deg);
    }
    25% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.7)) rotate(0.2deg);
    }
    30% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
    }
    35% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.4)) rotate(0.1deg);
    }
    40% {
      transform: translateX(0) rotate(0deg);
    }
    100% {
      transform: translateX(0) rotate(0deg);
    }
  }

  @keyframes wag {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    12% {
      transform: rotate(var(--wag-angle, 12deg));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    24% {
      transform: rotate(2deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    36% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.85));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    48% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    58% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.6));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes float {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    15% {
      transform: translateY(calc(-0.4 * var(--float-height, 6px))) translateX(var(--float-drift, 1px))
        rotate(var(--float-tilt, 1deg)) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    35% {
      transform: translateY(calc(-1 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-stretch-x, 0.98), var(--float-stretch-y, 1.03));
      animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
    }
    50% {
      transform: translateY(calc(-0.92 * var(--float-height, 6px))) translateX(calc(-0.5 * var(--float-drift, 1px)))
        rotate(calc(-0.5 * var(--float-tilt, 1deg))) scale(0.995, 1.01);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    70% {
      transform: translateY(calc(-0.3 * var(--float-height, 6px))) translateX(calc(-1 * var(--float-drift, 1px)))
        rotate(calc(-1 * var(--float-tilt, 1deg))) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    90% {
      transform: translateY(calc(0.05 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(var(--swing-angle, 22deg));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    18% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.85));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    28% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.65));
      animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
    }
    38% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.45));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    56% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.1));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    64% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes jello {
    0% {
      transform: scale(1, 1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    12% {
      transform: scale(var(--jello-scale-x, 1.15), calc(2 - var(--jello-scale-x, 1.15)));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    24% {
      transform: scale(calc(2 - var(--jello-scale-y, 1.12)), var(--jello-scale-y, 1.12));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    36% {
      transform: scale(
        calc(1 + (var(--jello-scale-x, 1.15) - 1) * 0.5),
        calc(2 - (1 + (var(--jello-scale-x, 1.15) - 1) * 0.5))
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: scale(
        calc(2 - (1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)),
        calc(1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    58% {
      transform: scale(1.02, 0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: scale(1, 1);
    }
    100% {
      transform: scale(1, 1);
    }
  }

  /* #endregion */
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ul="",hl="";function ln(){return ul||(ul=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),ul}function fs(){return hl||(hl=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),hl}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qg="",fl="";function Vp(){return Qg.replace(/\/$/,"")}function e0(e){fl=e}function jp(){if(!fl){let e=document.querySelector("[data-fa-kit-code]");e&&e0(e.getAttribute("data-fa-kit-code")||"")}return fl}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wp="7.3.0";function ml(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function t0(e,t,o){let n=ml(e,t,o),r=Vp();if(r)return`${r}/${n}/${e}.svg`;let s=jp();return s.length>0?`https://ka-p.fontawesome.com/releases/v${Wp}/svgs/${n}/${e}.svg?token=${encodeURIComponent(s)}`:`https://ka-f.fontawesome.com/releases/v${Wp}/svgs/${n}/${e}.svg`}var o0={name:"default",resolver:(e,t,o)=>t0(e,t||ln(),o||fs()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||ln(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...e.querySelectorAll("path")],s=r.find(a=>!a.hasAttribute("opacity")),i=r.find(a=>a.hasAttribute("opacity"));if(!s||!i)return;if(s.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&s&&i){let a=i.getAttribute("opacity")||"0.4";s.style.setProperty("--path-opacity",a),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},Up=o0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gp={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function n0(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var ms={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},qp=new Map,r0={name:"system",resolver:(e,t="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[e]??(ms[o]??ms.solid)[e]??ms.regular[e]??ms.regular["circle-question"];return l?n0(l):""},r=ml(e,ln(),fs()),s=Gp[r];if(!s)return n();let i=qp.get(r);return i||(i=s().then(a=>a.default,()=>{}),qp.set(r,i)),i.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},gs=r0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ri=[Up,gs],gl=new Set;function bl(e){gl.add(e)}function wl(e){gl.delete(e)}function bs(e){return Ri.find(t=>t.name===e)}function _i(e,t){Xp(e),Ri.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),gl.forEach(o=>{o.library===e&&o.setIcon()})}function Xp(e){Ri=Ri.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:ay}=wp;var Kp=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var Yp=e=>e.strings===void 0;var s0={},Zp=(e,t=s0)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ws=Symbol(),Oi=Symbol(),vl,yl=new Map,ht=class extends Ge{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=ce`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?ws:Oi}catch{return Oi}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return ws;vl||(vl=new DOMParser);let i=vl.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):ws}catch{return ws}}}connectedCallback(){super.connectedCallback(),bl(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),wl(this)}async getIconSource(){let e=bs(this.library),t=this.family||ln();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?bs(this.library):void 0;if(!e){this.svg=null;return}let n=yl.get(e);n||(n=this.resolveIcon(e,o),yl.set(e,n));let r=await n;r===Oi&&yl.delete(e);let s=await this.getIconSource();if(e===s.url){if(Kp(r)){this.svg=r;return}switch(r){case Oi:case ws:this.svg=null,this.dispatchEvent(new Bp);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Dp)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=bs(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:ce`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};ht.css=Hp;y([nt()],ht.prototype,"svg",2);y([C({reflect:!0})],ht.prototype,"name",2);y([C({reflect:!0})],ht.prototype,"family",2);y([C({reflect:!0})],ht.prototype,"variant",2);y([C({reflect:!0})],ht.prototype,"canvas",2);y([C({attribute:"auto-width",type:Boolean,reflect:!0})],ht.prototype,"autoWidth",2);y([C({attribute:"swap-opacity",type:Boolean,reflect:!0})],ht.prototype,"swapOpacity",2);y([C()],ht.prototype,"src",2);y([C()],ht.prototype,"label",2);y([C({reflect:!0})],ht.prototype,"library",2);y([C({type:Number,reflect:!0})],ht.prototype,"rotate",2);y([C({type:String,reflect:!0})],ht.prototype,"flip",2);y([C({type:String,reflect:!0})],ht.prototype,"animation",2);y([ke("label")],ht.prototype,"handleLabelChange",1);y([ke(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],ht.prototype,"setIcon",1);ht=y([Pe("wa-icon")],ht);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jp=ye`
  :host {
    --tag-max-size: 10ch;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
  }

  /* Add ellipses to multi select options */
  :host wa-tag::part(content) {
    display: initial;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: var(--tag-max-size);
  }

  :host .disabled [part~='combobox'] {
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  :host .enabled:is(.open, :focus-within) [part~='combobox'] {
    outline-color: var(--wa-color-focus);
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;

    /* Pass through from select to the popup */
    --show-duration: inherit;
    --hide-duration: inherit;

    &::part(popup) {
      z-index: 900;
    }

    &[data-current-placement^='top']::part(popup) {
      transform-origin: bottom;
    }

    &[data-current-placement^='bottom']::part(popup) {
      transform-origin: top;
    }
  }

  /* Combobox */
  .combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    align-items: center;
    justify-content: start;

    min-height: var(--wa-form-control-height);

    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    color: var(--wa-form-control-value-color);
    cursor: pointer;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    overflow: hidden;
    padding: 0 var(--wa-form-control-padding-inline);
    position: relative;
    vertical-align: middle;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Pills */
    :host([pill]) & {
      border-radius: var(--wa-border-radius-pill);
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .combobox {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  .display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    line-height: var(--wa-form-control-value-line-height);
    color: var(--wa-form-control-value-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
    }
  }

  /*
   * Tags can be any content, so check for a non-empty container rather than wa-tag. has-selection forces a restyle
   * when the selection changes, since WebKit doesn't re-evaluate :has(:not(:empty)) when tags are cleared.
   */
  .select.multiple.has-selection {
    --_padding-with-tags: calc(var(--wa-form-control-height) * 0.1 - var(--wa-form-control-border-width));

    & .combobox:has(.tags:not(:empty)) {
      padding-block: var(--_padding-with-tags);
      padding-inline-start: var(--_padding-with-tags);
    }
  }

  /* Visually hide the display input when multiple is enabled */
  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .value-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    padding: 0;
    margin: 0;
  }

  .tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25em;

    /* Nested inside the box, so a step down from the box's radius */
    & wa-tag:not([pill]) {
      border-radius: var(--wa-border-radius-s);
    }

    .disabled & {
      cursor: not-allowed !important;
    }
  }

  /* Start and End */

  .start,
  .end {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .start::slotted(*) {
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - var(--_padding-with-tags));
  }

  /* Clear button */
  [part~='clear-button'] {
    flex: 0 0 auto;
    display: inline-flex;
    align-self: stretch;
    align-items: center;
    justify-content: center;
    inline-size: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    background: none;
    padding: 0;
    transition: color var(--wa-transition-normal);
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half that growth on each side. Keeps the glyph
       on the same trailing axis as the segmented-field pickers' clear buttons. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &:focus {
      outline: none;
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }
  }

  /* Expand icon */
  .expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
    transition: rotate var(--wa-transition-slow) var(--wa-transition-easing);
    rotate: 0deg;
    margin-inline-start: var(--wa-form-control-padding-inline);

    .open & {
      rotate: -180deg;
    }
  }

  /* Listbox */
  .listbox {
    display: block;
    position: relative;
    font: inherit;
    box-shadow: var(--wa-shadow-m);
    background: var(--wa-color-surface-raised);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    padding: 0.25em;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);

    &::slotted(wa-divider) {
      --spacing: 0.5em;
    }
  }

  /* Space options with half the listbox's padding */
  .listbox slot:not([name]) {
    display: flex;
    flex-direction: column;
    gap: 0.125em;
  }

  slot:not([name])::slotted(small) {
    display: block;
    font-size: var(--wa-font-size-smaller);
    font-weight: var(--wa-font-weight-semibold);
    color: var(--wa-color-text-quiet);
    padding-block: 0.5em;
    padding-inline: 2.25em;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qp=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eu=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(r){let s={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(s.message=typeof n.message=="function"?n.message(r):n.message||"",s.isValid=!1,s.invalidKeys.push("valueMissing")),s}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sr=ye`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cr=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Er=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lr=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $r=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fn=[];function Pi(e){Ar(e),Fn.push(e)}function Ar(e){for(let t=Fn.length-1;t>=0;t--)if(Fn[t]===e){Fn.splice(t,1);break}}function Ii(e){return Fn.length>0&&Fn[Fn.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Go(e,t){return new Promise(o=>{function n(r){r.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function xl(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function Mr(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function kl(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var vs=class extends $o{constructor(t){if(super(t),this.it=Ue,t.type!==Kt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ue||t==null)return this._t=void 0,this.it=t;if(t===yt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};vs.directiveName="unsafeHTML",vs.resultType=1;var tu=rn(vs);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $e=class extends ut{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new an(this,"hint","label"),this.localize=new ct(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>ce`
        <wa-tag
          part="tag"
          exportparts="
            content:tag__content,
            remove-button:tag__remove-button,
            remove-button__base:tag__remove-button__base,
            remove-button__button:tag__remove-button__button
          "
          ?pill=${this.pill}
          size=${this.size}
          with-remove
          data-value=${e.value}
          @wa-remove=${t=>this.handleTagRemove(t,e)}
        >
          ${e.label}
        </wa-tag>
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&Ii(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.getAllOptions(),s=r.indexOf(this.currentOption),i=Math.max(0,s);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=s+1,i>r.length-1&&(i=0)):e.key==="ArrowUp"?(i=s-1,i<0&&(i=r.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=r.length-1),this.setCurrentOption(r[i])}if(e.key?.length===1||e.key==="Backspace"){let r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let s of r)if(s.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(s);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[eu({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Ao(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Pi(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Ar(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Qp),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(s=>s.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&In(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return i.hasAttribute("selected")||i.defaultSelected||i.selected||l?.includes(i.value)}return i.selected}),o=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())o.has(i)||this.selectionOrder.delete(i);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,r++);this.selectedOptions=t.sort((i,a)=>{let l=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let s=new Set(this.selectedOptions.map(i=>i.value));if(s.size>0||this._value){let i=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...s),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?tu(o):o:null}else if(t===this.maxOptionsVisible)return ce`
          <wa-tag
            part="tag"
            exportparts="
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base,
              remove-button__button:tag__remove-button__button
            "
            ?pill=${this.pill}
            size=${this.size}
            >+${this.selectedOptions.length-t}</wa-tag
          >
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Cr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Mr(this.popup.popup,"show"),this.currentOption&&In(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new $r)}else{let e=new Er;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Mr(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Lr)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Go(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Go(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return ce`
      <div
        part="form-control"
        class=${qe({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${qe({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${qe({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
              @click=${this.handleComboboxClick}
            >
              <slot part="start" name="start" class="start"></slot>

              <input
                part="display-input"
                class="display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                ?required=${this.required}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-invalid=${!this.validity.valid}
                aria-controls="listbox"
                aria-expanded=${this.open?"true":"false"}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?"true":"false"}
                aria-describedby="hint"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
              />

              <!-- Tags need to wait for first hydration before populating otherwise it will create a hydration mismatch. -->
              ${this.multiple&&this.hasUpdated?ce`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

              <input
                class="value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(", "):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
              />

              ${r?ce`
                    <button
                      part="clear-button"
                      type="button"
                      aria-label=${this.localize.term("clearEntry")}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                      </slot>
                    </button>
                  `:""}

              <slot name="end" part="end" class="end"></slot>

              <slot name="expand-icon" part="expand-icon" class="expand-icon">
                <wa-icon library="system" name="chevron-down" variant="solid"></wa-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?"true":"false"}
              aria-multiselectable=${this.multiple?"true":"false"}
              aria-labelledby="label"
              part="listbox"
              class="listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
            >
              <slot @slotchange=${this.handleDefaultSlotChange}></slot>
            </div>
          </wa-popup>
        </div>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${qe({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};$e.css=[Jp,Sr,Mo];y([ve(".select")],$e.prototype,"popup",2);y([ve(".combobox")],$e.prototype,"combobox",2);y([ve(".display-input")],$e.prototype,"displayInput",2);y([ve(".value-input")],$e.prototype,"valueInput",2);y([ve(".listbox")],$e.prototype,"listbox",2);y([nt()],$e.prototype,"displayLabel",2);y([nt()],$e.prototype,"currentOption",2);y([nt()],$e.prototype,"selectedOptions",2);y([C({reflect:!0})],$e.prototype,"name",2);y([C({attribute:!1})],$e.prototype,"defaultValue",1);y([C({attribute:"value",reflect:!1})],$e.prototype,"value",1);y([C({reflect:!0})],$e.prototype,"size",2);y([ke("size")],$e.prototype,"handleSizeChange",1);y([C()],$e.prototype,"placeholder",2);y([C({type:Boolean,reflect:!0})],$e.prototype,"multiple",2);y([C({attribute:"max-options-visible",type:Number})],$e.prototype,"maxOptionsVisible",2);y([C({type:Boolean})],$e.prototype,"disabled",2);y([C({attribute:"with-clear",type:Boolean})],$e.prototype,"withClear",2);y([C({type:Boolean,reflect:!0})],$e.prototype,"open",2);y([C({reflect:!0})],$e.prototype,"appearance",2);y([C({type:Boolean,reflect:!0})],$e.prototype,"pill",2);y([C()],$e.prototype,"label",2);y([C({reflect:!0})],$e.prototype,"placement",2);y([C({attribute:"hint"})],$e.prototype,"hint",2);y([C({attribute:"with-label",type:Boolean})],$e.prototype,"withLabel",2);y([C({attribute:"with-hint",type:Boolean})],$e.prototype,"withHint",2);y([C({type:Boolean,reflect:!0})],$e.prototype,"required",2);y([C({attribute:!1})],$e.prototype,"getTag",2);y([ke("disabled",{waitUntilFirstUpdate:!0})],$e.prototype,"handleDisabledChange",1);y([ke("value",{waitUntilFirstUpdate:!0})],$e.prototype,"handleValueChange",1);y([ke("open",{waitUntilFirstUpdate:!0})],$e.prototype,"handleOpenChange",1);$e=y([Pe("wa-select")],$e);$e.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ou=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nu=ye`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(button) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(button) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(button) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qo=class extends Ge{constructor(){super(...arguments),this.localize=new ct(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Ao(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new ou)}render(){return ce`
      <slot part="content" class="content"></slot>

      ${this.withRemove?ce`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base, button:remove-button__button"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term("remove")}></wa-icon>
            </wa-button>
          `:""}
    `}};qo.css=[nu,Mi,Mo];y([C({reflect:!0})],qo.prototype,"variant",2);y([C({reflect:!0})],qo.prototype,"appearance",2);y([C({reflect:!0})],qo.prototype,"size",2);y([ke("size")],qo.prototype,"handleSizeChange",1);y([C({type:Boolean,reflect:!0})],qo.prototype,"pill",2);y([C({attribute:"with-remove",type:Boolean})],qo.prototype,"withRemove",2);qo=y([Pe("wa-tag")],qo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ru=ye`
  :host {
    --current-text-color: var(--wa-color-brand-on-loud);

    display: block;
    color: var(--wa-color-text-normal);
    -webkit-user-select: none;
    user-select: none;

    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    padding: 0.5em 1em 0.5em 0.25em;
    border-radius: var(--wa-border-radius-s);
    line-height: var(--wa-line-height-condensed);
    transition: var(--wa-transition-fast) background-color var(--wa-transition-easing);
    cursor: pointer;
  }

  :host(:focus) {
    outline: none;
  }

  @media (hover: hover) {
    :host(:not(:state(disabled), :state(current)):is(:state(hover), :hover)) {
      background-color: var(--wa-color-neutral-fill-normal);
      color: var(--wa-color-neutral-on-normal);
    }
  }

  :host(:state(current)),
  :host(:state(disabled):state(current)) {
    background-color: var(--wa-form-control-activated-color);
    color: var(--current-text-color);
    opacity: 1;
  }

  :host(:state(disabled)) {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .label {
    flex: 1 1 auto;
    display: inline-block;
  }

  .check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--wa-font-size-smaller);
    visibility: hidden;
    width: 2em;
  }

  :host(:state(selected)) .check {
    visibility: visible;
  }

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .start::slotted(*) {
    margin-inline-end: 0.5em;
  }

  .end::slotted(*) {
    margin-inline-start: 0.5em;
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ys(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(r=>ys(r,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return ys(r,--t)}return t>-1?ys(n,--t):n.textContent??""}return o.hasChildNodes()?ys(o.childNodes,--t):""}var bo=class extends Ge{constructor(){super(...arguments),this.localize=new ct(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=ys(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Ue):ce`
      ${e?ce`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:ce`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};bo.css=ru;y([ve(".label")],bo.prototype,"defaultSlot",2);y([nt()],bo.prototype,"current",2);y([C({reflect:!0})],bo.prototype,"value",2);y([C({type:Boolean})],bo.prototype,"disabled",2);y([C({type:Boolean,attribute:!1})],bo.prototype,"selected",2);y([C({type:Boolean,attribute:"selected"})],bo.prototype,"defaultSelected",2);y([C()],bo.prototype,"label",1);bo=y([Pe("wa-option")],bo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var su=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var iu=ye`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`;var To=Math.min,wo=Math.max,ks=Math.round,Ss=Math.floor,Ro=e=>({x:e,y:e}),i0={left:"right",right:"left",bottom:"top",top:"bottom"};function Sl(e,t,o){return wo(e,To(t,o))}function Nn(e,t){return typeof e=="function"?e(t):e}function cn(e){return e.split("-")[0]}function Bn(e){return e.split("-")[1]}function Cl(e){return e==="x"?"y":"x"}function Fi(e){return e==="y"?"height":"width"}function _o(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Ni(e){return Cl(_o(e))}function cu(e,t,o){o===void 0&&(o=!1);let n=Bn(e),r=Ni(e),s=Fi(r),i=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[s]>t.floating[s]&&(i=xs(i)),[i,xs(i)]}function du(e){let t=xs(e);return[zi(e),t,zi(t)]}function zi(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var au=["left","right"],lu=["right","left"],a0=["top","bottom"],l0=["bottom","top"];function c0(e,t,o){switch(e){case"top":case"bottom":return o?t?lu:au:t?au:lu;case"left":case"right":return t?a0:l0;default:return[]}}function pu(e,t,o,n){let r=Bn(e),s=c0(cn(e),o==="start",n);return r&&(s=s.map(i=>i+"-"+r),t&&(s=s.concat(s.map(zi)))),s}function xs(e){let t=cn(e);return i0[t]+e.slice(t.length)}function d0(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function El(e){return typeof e!="number"?d0(e):{top:e,right:e,bottom:e,left:e}}function Dn(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}function uu(e,t,o){let{reference:n,floating:r}=e,s=_o(t),i=Ni(t),a=Fi(i),l=cn(t),c=s==="y",p=n.x+n.width/2-r.width/2,d=n.y+n.height/2-r.height/2,u=n[a]/2-r[a]/2,h;switch(l){case"top":h={x:p,y:n.y-r.height};break;case"bottom":h={x:p,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:d};break;case"left":h={x:n.x-r.width,y:d};break;default:h={x:n.x,y:n.y}}let m=Bn(t);return m&&(h[i]+=u*(m==="end"?1:-1)*(o&&c?-1:1)),h}async function hu(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:s,rects:i,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:h=0}=Nn(t,e),m=El(h),v=a[u?d==="floating"?"reference":"floating":d],x=Dn(await s.getClippingRect({element:(o=await(s.isElement==null?void 0:s.isElement(v)))==null||o?v:v.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),w=d==="floating"?{x:n,y:r,width:i.floating.width,height:i.floating.height}:i.reference,b=await(s.getOffsetParent==null?void 0:s.getOffsetParent(a.floating)),g=await(s.isElement==null?void 0:s.isElement(b))&&await(s.getScale==null?void 0:s.getScale(b))||{x:1,y:1},S=Dn(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:w,offsetParent:b,strategy:l}):w);return{top:(x.top-S.top+m.top)/g.y,bottom:(S.bottom-x.bottom+m.bottom)/g.y,left:(x.left-S.left+m.left)/g.x,right:(S.right-x.right+m.right)/g.x}}var p0=50,fu=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:s=[],platform:i}=o,a=i.detectOverflow?i:{...i,detectOverflow:hu},l=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:d}=uu(c,n,l),u=n,h=0,m={};for(let f=0;f<s.length;f++){let v=s[f];if(!v)continue;let{name:x,fn:w}=v,{x:b,y:g,data:S,reset:N}=await w({x:p,y:d,initialPlacement:n,placement:u,strategy:r,middlewareData:m,rects:c,platform:a,elements:{reference:e,floating:t}});p=b??p,d=g??d,m[x]={...m[x],...S},N&&h<p0&&(h++,typeof N=="object"&&(N.placement&&(u=N.placement),N.rects&&(c=N.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:r}):N.rects),{x:p,y:d}=uu(c,u,l)),f=-1)}return{x:p,y:d,placement:u,strategy:r,middlewareData:m}},mu=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:s,platform:i,elements:a,middlewareData:l}=t,{element:c,padding:p=0}=Nn(e,t)||{};if(c==null)return{};let d=El(p),u={x:o,y:n},h=Ni(r),m=Fi(h),f=await i.getDimensions(c),v=h==="y",x=v?"top":"left",w=v?"bottom":"right",b=v?"clientHeight":"clientWidth",g=s.reference[m]+s.reference[h]-u[h]-s.floating[m],S=u[h]-s.reference[h],N=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),V=N?N[b]:0;(!V||!await(i.isElement==null?void 0:i.isElement(N)))&&(V=a.floating[b]||s.floating[m]);let F=g/2-S/2,q=V/2-f[m]/2-1,Y=To(d[x],q),me=To(d[w],q),Ne=V-f[m]-me,xe=V/2-f[m]/2+F,M=Sl(Y,xe,Ne),z=!l.arrow&&Bn(r)!=null&&xe!==M&&s.reference[m]/2-(xe<Y?Y:me)-f[m]/2<0,X=z?xe<Y?xe-Y:xe-Ne:0;return{[h]:u[h]+X,data:{[h]:M,centerOffset:xe-M-X,...z&&{alignmentOffset:X}},reset:z}}});var gu=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:s,rects:i,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:m="none",flipAlignment:f=!0,...v}=Nn(e,t);if((o=s.arrow)!=null&&o.alignmentOffset)return{};let x=cn(r),w=_o(a),b=cn(a)===a,g=await(l.isRTL==null?void 0:l.isRTL(c.floating)),S=u||(b||!f?[xs(a)]:du(a)),N=m!=="none";!u&&N&&S.push(...pu(a,f,m,g));let V=[a,...S],F=await l.detectOverflow(t,v),q=[],Y=((n=s.flip)==null?void 0:n.overflows)||[];if(p&&q.push(F[x]),d){let M=cu(r,i,g);q.push(F[M[0]],F[M[1]])}if(Y=[...Y,{placement:r,overflows:q}],!q.every(M=>M<=0)){var me,Ne;let M=(((me=s.flip)==null?void 0:me.index)||0)+1,z=V[M];if(z&&(!(d==="alignment"?w!==_o(z):!1)||Y.every(Z=>_o(Z.placement)===w?Z.overflows[0]>0:!0)))return{data:{index:M,overflows:Y},reset:{placement:z}};let X=(Ne=Y.filter(ee=>ee.overflows[0]<=0).sort((ee,Z)=>ee.overflows[1]-Z.overflows[1])[0])==null?void 0:Ne.placement;if(!X)switch(h){case"bestFit":{var xe;let ee=(xe=Y.filter(Z=>{if(N){let Q=_o(Z.placement);return Q===w||Q==="y"}return!0}).map(Z=>[Z.placement,Z.overflows.filter(Q=>Q>0).reduce((Q,Ve)=>Q+Ve,0)]).sort((Z,Q)=>Z[1]-Q[1])[0])==null?void 0:xe[0];ee&&(X=ee);break}case"initialPlacement":X=a;break}if(r!==X)return{reset:{placement:X}}}return{}}}};var u0=new Set(["left","top"]);async function h0(e,t){let{placement:o,platform:n,elements:r}=e,s=await(n.isRTL==null?void 0:n.isRTL(r.floating)),i=cn(o),a=Bn(o),l=_o(o)==="y",c=u0.has(i)?-1:1,p=s&&l?-1:1,d=Nn(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:m}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof m=="number"&&(h=a==="end"?m*-1:m),l?{x:h*p,y:u*c}:{x:u*c,y:h*p}}var bu=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:s,placement:i,middlewareData:a}=t,l=await h0(t,e);return i===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:s+l.y,data:{...l,placement:i}}}}},wu=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:s}=t,{mainAxis:i=!0,crossAxis:a=!1,limiter:l={fn:w=>{let{x:b,y:g}=w;return{x:b,y:g}}},...c}=Nn(e,t),p={x:o,y:n},d=await s.detectOverflow(t,c),u=_o(r),h=Cl(u),m=p[h],f=p[u],v=(w,b)=>Sl(b+d[w==="y"?"top":"left"],b,b-d[w==="y"?"bottom":"right"]);i&&(m=v(h,m)),a&&(f=v(u,f));let x=l.fn({...t,[h]:m,[u]:f});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[h]:i,[u]:a}}}}}};var vu=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:s}=t,{apply:i=()=>{},...a}=Nn(e,t),l=await r.detectOverflow(t,a),c=cn(o),p=Bn(o),d=_o(o)==="y",{width:u,height:h}=n.floating,m,f;c==="top"||c==="bottom"?(m=c,f=p===(await(r.isRTL==null?void 0:r.isRTL(s.floating))?"start":"end")?"left":"right"):(f=c,m=p==="end"?"top":"bottom");let v=h-l.top-l.bottom,x=u-l.left-l.right,w=To(h-l[m],v),b=To(u-l[f],x),g=t.middlewareData.shift,S=!g,N=w,V=b;g!=null&&g.enabled.x&&(V=x),g!=null&&g.enabled.y&&(N=v),S&&!p&&(d?V=u-2*wo(l.left,l.right):N=h-2*wo(l.top,l.bottom)),await i({...t,availableWidth:V,availableHeight:N});let F=await r.getDimensions(s.floating);return u!==F.width||h!==F.height?{reset:{rects:!0}}:{}}}};function Bi(){return typeof window<"u"}function Vn(e){return xu(e)?(e.nodeName||"").toLowerCase():"#document"}function Pt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Oo(e){var t;return(t=(xu(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function xu(e){return Bi()?e instanceof Node||e instanceof Pt(e).Node:!1}function vo(e){return Bi()?e instanceof Element||e instanceof Pt(e).Element:!1}function Ko(e){return Bi()?e instanceof HTMLElement||e instanceof Pt(e).HTMLElement:!1}function yu(e){return!Bi()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Pt(e).ShadowRoot}function Cs(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=yo(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function ku(e){return/^(table|td|th)$/.test(Vn(e))}function Es(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var f0=/transform|translate|scale|rotate|perspective|filter/,m0=/paint|layout|strict|content/,Hn=e=>!!e&&e!=="none",Ll;function Tr(e){let t=vo(e)?yo(e):e;return Hn(t.transform)||Hn(t.translate)||Hn(t.scale)||Hn(t.rotate)||Hn(t.perspective)||!Di()&&(Hn(t.backdropFilter)||Hn(t.filter))||f0.test(t.willChange||"")||m0.test(t.contain||"")}function Su(e){let t=dn(e);for(;Ko(t)&&!Rr(t);){if(Tr(t))return t;if(Es(t))return null;t=dn(t)}return null}function Di(){return Ll==null&&(Ll=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Ll}function Rr(e){return/^(html|body|#document)$/.test(Vn(e))}function yo(e){return Pt(e).getComputedStyle(e)}function Ls(e){return vo(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function dn(e){if(Vn(e)==="html")return e;let t=e.assignedSlot||e.parentNode||yu(e)&&e.host||Oo(e);return yu(t)?t.host:t}function Cu(e){let t=dn(e);return Rr(t)?(e.ownerDocument||e).body:Ko(t)&&Cs(t)?t:Cu(t)}function Xo(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=Cu(e),s=r===((n=e.ownerDocument)==null?void 0:n.body),i=Pt(r);if(s){let a=Hi(i);return t.concat(i,i.visualViewport||[],Cs(r)?r:[],a&&o?Xo(a):[])}else return t.concat(r,Xo(r,[],o))}function Hi(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function $u(e){let t=yo(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Ko(e),s=r?e.offsetWidth:o,i=r?e.offsetHeight:n,a=ks(o)!==s||ks(n)!==i;return a&&(o=s,n=i),{width:o,height:n,$:a}}function Al(e){return vo(e)?e:e.contextElement}function _r(e){let t=Al(e);if(!Ko(t))return Ro(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:s}=$u(t),i=(s?ks(o.width):o.width)/n,a=(s?ks(o.height):o.height)/r;return(!i||!Number.isFinite(i))&&(i=1),(!a||!Number.isFinite(a))&&(a=1),{x:i,y:a}}var g0=Ro(0);function Au(e){let t=Pt(e);return!Di()||!t.visualViewport?g0:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function b0(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Pt(e)}function jn(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),s=Al(e),i=Ro(1);t&&(n?vo(n)&&(i=_r(n)):i=_r(e));let a=b0(s,o,n)?Au(s):Ro(0),l=(r.left+a.x)/i.x,c=(r.top+a.y)/i.y,p=r.width/i.x,d=r.height/i.y;if(s&&n){let u=Pt(s),h=vo(n)?Pt(n):n,m=u,f=Hi(m);for(;f&&h!==m;){let v=_r(f),x=f.getBoundingClientRect(),w=yo(f),b=x.left+(f.clientLeft+parseFloat(w.paddingLeft))*v.x,g=x.top+(f.clientTop+parseFloat(w.paddingTop))*v.y;l*=v.x,c*=v.y,p*=v.x,d*=v.y,l+=b,c+=g,m=Pt(f),f=Hi(m)}}return Dn({width:p,height:d,x:l,y:c})}function Vi(e,t){let o=Ls(e).scrollLeft;return t?t.left+o:jn(Oo(e)).left+o}function Mu(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Vi(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function w0(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,s=r==="fixed",i=Oo(n),a=t?Es(t.floating):!1;if(n===i||a&&s)return o;let l={scrollLeft:0,scrollTop:0},c=Ro(1),p=Ro(0),d=Ko(n);if((d||!s)&&((Vn(n)!=="body"||Cs(i))&&(l=Ls(n)),d)){let h=jn(n);c=_r(n),p.x=h.x+n.clientLeft,p.y=h.y+n.clientTop}let u=i&&!d&&!s?Mu(i,l):Ro(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+p.x+u.x,y:o.y*c.y-l.scrollTop*c.y+p.y+u.y}}function v0(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function y0(e){let t=Ls(e),o=e.ownerDocument.body,n=wo(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=wo(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),s=-t.scrollLeft+Vi(e),i=-t.scrollTop;return yo(o).direction==="rtl"&&(s+=wo(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:s,y:i}}var x0=25;function k0(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Pt(e),s=Oo(e),i=r.visualViewport,a=s.clientWidth,l=s.clientHeight,c=0,p=0;if(i){let u=!Di()||t==="fixed";n?u||(c=-i.offsetLeft,p=-i.offsetTop):(a=i.width,l=i.height,u&&(c=i.offsetLeft,p=i.offsetTop))}if(Vi(s)<=0){let u=s.ownerDocument,h=u.body,m=getComputedStyle(h),f=u.compatMode==="CSS1Compat"&&parseFloat(m.marginLeft)+parseFloat(m.marginRight)||0,v=Math.abs(s.clientWidth-h.clientWidth-f),x=getComputedStyle(s).scrollbarGutter==="stable both-edges"?v/2:v;x<=x0&&(a-=x)}return{width:a,height:l,x:c,y:p}}function S0(e,t){let o=jn(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,s=_r(e),i=e.clientWidth*s.x,a=e.clientHeight*s.y,l=r*s.x,c=n*s.y;return{width:i,height:a,x:l,y:c}}function Eu(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=k0(e,o,t);else if(t==="document")n=y0(Oo(e));else if(vo(t))n=S0(t,o);else{let r=Au(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Dn(n)}function C0(e,t){let o=t.get(e);if(o)return o;let n=Xo(e,[],!1).filter(a=>vo(a)&&Vn(a)!=="body"),r=null,s=yo(e).position==="fixed",i=s?dn(e):e;for(;vo(i)&&!Rr(i);){let a=yo(i),l=Tr(i),c=r?r.position:s?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(d=>d!==i):r=a,i=dn(i)}return t.set(e,n),n}function E0(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,i=[...o==="clippingAncestors"?Es(t)?[]:C0(t,this._c):[].concat(o),n],a=Eu(t,i[0],r),l=a.top,c=a.right,p=a.bottom,d=a.left;for(let u=1;u<i.length;u++){let h=Eu(t,i[u],r);l=wo(h.top,l),c=To(h.right,c),p=To(h.bottom,p),d=wo(h.left,d)}return{width:c-d,height:p-l,x:d,y:l}}function L0(e){let{width:t,height:o}=$u(e);return{width:t,height:o}}function $0(e,t,o){let n=Ko(t),r=Oo(t),s=o==="fixed",i=jn(e,!0,s,t),a={scrollLeft:0,scrollTop:0},l=Ro(0);if((n||!s)&&((Vn(t)!=="body"||Cs(r))&&(a=Ls(t)),n)){let u=jn(t,!0,s,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!n&&r&&(l.x=Vi(r));let c=r&&!n&&!s?Mu(r,a):Ro(0),p=i.left+a.scrollLeft-l.x-c.x,d=i.top+a.scrollTop-l.y-c.y;return{x:p,y:d,width:i.width,height:i.height}}function $l(e){return yo(e).position==="static"}function Lu(e,t){if(!Ko(e)||yo(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Oo(e)===o&&(o=o.ownerDocument.body),o}function Tu(e,t){let o=Pt(e);if(Es(e))return o;if(!Ko(e)){let r=dn(e);for(;r&&!Rr(r);){if(vo(r)&&!$l(r))return r;r=dn(r)}return o}let n=Lu(e,t);for(;n&&ku(n)&&$l(n);)n=Lu(n,t);return n&&Rr(n)&&$l(n)&&!Tr(n)?o:n||Su(e)||o}var A0=async function(e){let t=this.getOffsetParent||Tu,o=this.getDimensions,n=await o(e.floating);return{reference:$0(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function M0(e){return yo(e).direction==="rtl"}var $s={convertOffsetParentRelativeRectToViewportRelativeRect:w0,getDocumentElement:Oo,getClippingRect:E0,getOffsetParent:Tu,getElementRects:A0,getClientRects:v0,getDimensions:L0,getScale:_r,isElement:vo,isRTL:M0};function Ru(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function T0(e,t,o){let n=null,r,s=Oo(e);function i(){var p;clearTimeout(r),(p=n)==null||p.disconnect(),n=null}function a(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),i();let u=e.getBoundingClientRect(),{left:h,top:m,width:f,height:v}=u;if(p||t(),!f||!v)return;let x=Ss(m),w=Ss(s.clientWidth-(h+f)),b=Ss(s.clientHeight-(m+v)),g=Ss(h),N={rootMargin:-x+"px "+-w+"px "+-b+"px "+-g+"px",threshold:wo(0,To(1,d))||1},V=!0;function F(q){let Y=q[0].intersectionRatio;if(!Ru(u,e.getBoundingClientRect()))return a();if(Y!==d){if(!V)return a();Y?a(!1,Y):r=setTimeout(()=>{a(!1,1e-7)},1e3)}V=!1}try{n=new IntersectionObserver(F,{...N,root:s.ownerDocument})}catch{n=new IntersectionObserver(F,N)}n.observe(e)}let l=Pt(e),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),i()}}function _u(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:s=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=Al(e),p=r||s?[...c?Xo(c):[],...t?Xo(t):[]]:[];p.forEach(x=>{r&&x.addEventListener("scroll",o),s&&x.addEventListener("resize",o)});let d=c&&a?T0(c,o,s):null,u=-1,h=null;i&&(h=new ResizeObserver(x=>{let[w]=x;w&&w.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var b;(b=h)==null||b.observe(t)})),o()}),c&&!l&&h.observe(c),t&&h.observe(t));let m,f=l?jn(e):null;l&&v();function v(){let x=jn(e);f&&!Ru(f,x)&&o(),f=x,m=requestAnimationFrame(v)}return o(),()=>{var x;p.forEach(w=>{r&&w.removeEventListener("scroll",o),s&&w.removeEventListener("resize",o)}),d?.(),(x=h)==null||x.disconnect(),h=null,l&&cancelAnimationFrame(m)}}var Ou=bu;var Pu=wu,Iu=gu,Ml=vu;var zu=mu;var Fu=(e,t,o)=>{let n=new Map,r=o??{},s={...$s,...r.platform,_c:n};return fu(e,t,{...r,platform:s})};function Nu(e){return R0(e)}function Tl(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function R0(e){for(let t=e;t;t=Tl(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Tl(e);t;t=Tl(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||Tr(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Bu(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var _0=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Ie=class extends Ge{constructor(){super(...arguments),this.localize=new ct(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,s=0,i=0,a=0,l=0,c=0,p=0;o?e.top<t.top?(n=e.left,r=e.bottom,s=e.right,i=e.bottom,a=t.left,l=t.top,c=t.right,p=t.top):(n=t.left,r=t.bottom,s=t.right,i=t.bottom,a=e.left,l=e.top,c=e.right,p=e.top):e.left<t.left?(n=e.right,r=e.top,s=t.left,i=t.top,a=e.right,l=e.bottom,c=t.left,p=t.bottom):(n=t.right,r=t.top,s=e.left,i=e.top,a=t.right,l=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${s}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=_0,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Bu(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=_u(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[Ou({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Ml({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",s=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=s?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Bu(this.anchor)&&this.boundary==="scroll"&&(t=Xo(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(Iu({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(Pu({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Ml({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(zu({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>$s.getOffsetParent(n,Nu):$s.getOffsetParent;Fu(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...$s,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:s,placement:i})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=s.arrow.x,p=s.arrow.y,d="",u="",h="",m="";if(this.arrowPlacement==="start"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?f:"",m=a?"":f}else if(this.arrowPlacement==="end"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":f,m=a?f:"",h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(m=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(m=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:h,left:m,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new su)}render(){return ce`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${qe({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${qe({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?ce`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Ie.css=iu;y([ve(".popup")],Ie.prototype,"popup",2);y([ve(".arrow")],Ie.prototype,"arrowEl",2);y([C({attribute:!1,type:Boolean})],Ie.prototype,"SUPPORTS_POPOVER",2);y([C()],Ie.prototype,"anchor",2);y([C({type:Boolean,reflect:!0})],Ie.prototype,"active",2);y([C({reflect:!0})],Ie.prototype,"placement",2);y([C()],Ie.prototype,"boundary",2);y([C({type:Number})],Ie.prototype,"distance",2);y([C({type:Number})],Ie.prototype,"skidding",2);y([C({type:Boolean})],Ie.prototype,"arrow",2);y([C({attribute:"arrow-placement"})],Ie.prototype,"arrowPlacement",2);y([C({attribute:"arrow-padding",type:Number})],Ie.prototype,"arrowPadding",2);y([C({type:Boolean})],Ie.prototype,"flip",2);y([C({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Ie.prototype,"flipFallbackPlacements",2);y([C({attribute:"flip-fallback-strategy"})],Ie.prototype,"flipFallbackStrategy",2);y([C({type:Object})],Ie.prototype,"flipBoundary",2);y([C({attribute:"flip-padding",type:Number})],Ie.prototype,"flipPadding",2);y([C({type:Boolean})],Ie.prototype,"shift",2);y([C({type:Object})],Ie.prototype,"shiftBoundary",2);y([C({attribute:"shift-padding",type:Number})],Ie.prototype,"shiftPadding",2);y([C({attribute:"auto-size"})],Ie.prototype,"autoSize",2);y([C()],Ie.prototype,"sync",2);y([C({type:Object})],Ie.prototype,"autoSizeBoundary",2);y([C({attribute:"auto-size-padding",type:Number})],Ie.prototype,"autoSizePadding",2);y([C({attribute:"hover-bridge",type:Boolean})],Ie.prototype,"hoverBridge",2);Ie=y([Pe("wa-popup")],Ie);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Du=ye`
  :host {
    display: inline-flex;
  }

  .button-group {
    display: flex;
    position: relative;
    isolation: isolate;
    flex-wrap: wrap;

    @media (hover: hover) {
      & ::slotted(:hover) {
        z-index: 1;
      }
    }

    /* Focus and checked are always on top */
    & ::slotted(:focus),
    & ::slotted([aria-checked='true']),
    & ::slotted([checked]) {
      z-index: 2 !important;
    }

    :host([orientation='horizontal']) & {
      flex-direction: row;
    }

    :host([orientation='vertical']) & {
      flex-direction: column;
    }
  }

  /* Set custom properties to be inherited by slotted buttons */
  :host([orientation='horizontal']) {
    --_button-horizontal-indent: var(--wa-form-control-border-width);
    --_button-horizontal-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-horizontal-indent: 0;
      --_button-horizontal-indent-outlined: 0;
    }
  }

  :host([orientation='vertical']) {
    --_button-vertical-indent: var(--wa-form-control-border-width);
    --_button-vertical-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-vertical-indent: 0;
      --_button-vertical-indent-outlined: 0;
    }
  }

  /* All buttons that are not in front or at the end get their border radius removed */
  ::slotted(:not(:first-child):not(:last-child)) {
    --_button-start-start-radius: 0;
    --_button-start-end-radius: 0;
    --_button-end-start-radius: 0;
    --_button-end-end-radius: 0;
  }

  /* Remove leading and trailing buttons border radius individually */
  :host([orientation='horizontal']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-start-end-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-end-start-radius: 0;
    }
  }

  :host([orientation='vertical']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-end-start-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-start-end-radius: 0;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Po=class extends Ge{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){ji(e.target)?.classList.add("button-focus")}handleBlur(e){ji(e.target)?.classList.remove("button-focus")}handleMouseOver(e){ji(e.target)?.classList.add("button-hover")}handleMouseOut(e){ji(e.target)?.classList.remove("button-hover")}render(){return ce`
      <div
        part="base button-group"
        class="button-group"
        @focusout=${this.handleBlur}
        @focusin=${this.handleFocus}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      >
        <slot></slot>
      </div>
    `}};Po.css=[Du];y([ve("slot")],Po.prototype,"defaultSlot",2);y([nt()],Po.prototype,"disableRole",2);y([nt()],Po.prototype,"hasOutlined",2);y([C()],Po.prototype,"label",2);y([C({reflect:!0})],Po.prototype,"orientation",2);y([ke(["label","disableRole"])],Po.prototype,"handleLabelChange",1);Po=y([Pe("wa-button-group")],Po);function ji(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hu=ye`
  :host {
    --spacing: var(--wa-space-m);
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: block;
  }

  details {
    display: block;
    overflow-anchor: none;
    border: var(--wa-panel-border-width) var(--wa-color-surface-border) var(--wa-panel-border-style);
    background-color: var(--wa-color-surface-default);
    border-radius: var(--wa-panel-border-radius);
    color: var(--wa-color-text-normal);

    /* Print styles */
    @media print {
      background: none;
      border: solid var(--wa-border-width-s) var(--wa-color-surface-border);

      summary {
        list-style: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) details {
    background-color: transparent;
    border-color: transparent;
    border-radius: 0;
  }

  :host([appearance='outlined']) details {
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='filled']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-border-quiet);
  }

  :host([disabled]) details {
    opacity: 0.5;
    cursor: not-allowed;
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing);
    padding: var(--spacing); /* Add padding here */
    border-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;

    &::marker,
    &::-webkit-details-marker {
      display: none;
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: calc(var(--wa-panel-border-width) + var(--wa-focus-ring-offset));
    }
  }

  :host([open]) summary {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  /* 'Start' icon placement */
  :host([icon-placement='start']) summary {
    flex-direction: row-reverse;
    justify-content: start;
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-text-quiet);
    transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
  }

  :host([open]) [part~='icon'] {
    rotate: 90deg;
  }

  :host([open]:dir(rtl)) [part~='icon'] {
    rotate: -90deg;
  }

  :host([open]) slot[name='expand-icon'],
  :host(:not([open])) slot[name='collapse-icon'] {
    display: none;
  }

  .body.animating {
    overflow: hidden;
  }

  .content {
    display: block;
    box-sizing: border-box; /* Ensure contents don't overflow */
    padding-block-start: var(--spacing);
    padding-inline: var(--spacing); /* Add horizontal padding */
    padding-block-end: var(--spacing); /* Add bottom padding */
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mt=class extends Ge{constructor(){super(...arguments),this.localize=new ct(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof ut?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Cr;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=kl(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await xl(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new $r)}else{let t=new Er;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=kl(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await xl(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Lr)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Go(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Go(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ce`
      <details part="base details">
        <summary
          part="header"
          role="button"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="content"
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
          @click=${this.handleSummaryClick}
          @keydown=${this.handleSummaryKeyDown}
        >
          <slot name="summary" part="summary">${this.summary}</slot>

          <span part="icon">
            <slot name="expand-icon">
              <wa-icon library="system" variant="solid" name=${e?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
            <slot name="collapse-icon">
              <wa-icon library="system" variant="solid" name=${e?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
          </span>
        </summary>

        <div
          class=${qe({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};Mt.css=Hu;y([ve("details")],Mt.prototype,"details",2);y([ve("summary")],Mt.prototype,"header",2);y([ve(".body")],Mt.prototype,"body",2);y([ve(".expand-icon-slot")],Mt.prototype,"expandIconSlot",2);y([nt()],Mt.prototype,"isAnimating",2);y([C({type:Boolean,reflect:!0})],Mt.prototype,"open",2);y([C()],Mt.prototype,"summary",2);y([C({reflect:!0})],Mt.prototype,"name",2);y([C({type:Boolean,reflect:!0})],Mt.prototype,"disabled",2);y([C({reflect:!0})],Mt.prototype,"appearance",2);y([C({attribute:"icon-placement",reflect:!0})],Mt.prototype,"iconPlacement",2);y([ke("open",{waitUntilFirstUpdate:!0})],Mt.prototype,"handleOpenChange",1);Mt=y([Pe("wa-details")],Mt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vu=ye`
  :host {
    --track-size: 0.5em;
    --thumb-width: 1.4em;
    --thumb-height: 1.4em;
    --marker-width: 0.1875em;
    --marker-height: 0.1875em;
  }

  :host([orientation='vertical']) {
    width: auto;
  }

  #label:has(~ .vertical) {
    display: block;
    order: 2;
    max-width: none;
    text-align: center;
  }

  #description:has(~ .vertical) {
    order: 3;
    text-align: center;
  }

  /* Add extra space between slider and label, when present */
  #label.has-label ~ #slider {
    &.horizontal {
      margin-block-start: 0.5em;
    }
    &.vertical {
      margin-block-end: 0.5em;
    }
  }

  #slider {
    touch-action: none;

    &:focus {
      outline: none;
    }

    &:focus-visible:not(.disabled) #thumb,
    &:focus-visible:not(.disabled) #thumb-min,
    &:focus-visible:not(.disabled) #thumb-max {
      outline: var(--wa-focus-ring);
      /* intentionally no offset due to border */
    }
  }

  #track {
    position: relative;
    border-radius: 9999px;
    background: var(--wa-color-neutral-fill-normal);
    isolation: isolate;
  }

  /* Orientation */
  .horizontal #track {
    height: var(--track-size);
  }

  .vertical #track {
    order: 1;
    width: var(--track-size);
    height: 200px;
  }

  /* Disabled */
  .disabled #track {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* Indicator */
  #indicator {
    position: absolute;
    border-radius: inherit;
    background-color: var(--wa-form-control-activated-color);

    &:dir(ltr) {
      right: calc(100% - max(var(--start), var(--end)));
      left: min(var(--start), var(--end));
    }

    &:dir(rtl) {
      right: min(var(--start), var(--end));
      left: calc(100% - max(var(--start), var(--end)));
    }
  }

  .horizontal #indicator {
    top: 0;
    height: 100%;
  }

  .vertical #indicator {
    top: calc(100% - var(--end));
    bottom: var(--start);
    left: 0;
    width: 100%;
  }

  /* Thumbs */
  #thumb,
  #thumb-min,
  #thumb-max {
    z-index: 3;
    position: absolute;
    width: var(--thumb-width);
    height: var(--thumb-height);
    border: solid 0.125em var(--wa-color-surface-default);
    border-radius: 50%;
    background-color: var(--wa-form-control-activated-color);
    cursor: pointer;
  }

  .disabled #thumb,
  .disabled #thumb-min,
  .disabled #thumb-max {
    cursor: inherit;
  }

  .horizontal #thumb,
  .horizontal #thumb-min,
  .horizontal #thumb-max {
    top: calc(50% - var(--thumb-height) / 2);

    &:dir(ltr) {
      right: auto;
      left: calc(var(--position) - var(--thumb-width) / 2);
    }

    &:dir(rtl) {
      right: calc(var(--position) - var(--thumb-width) / 2);
      left: auto;
    }
  }

  .vertical #thumb,
  .vertical #thumb-min,
  .vertical #thumb-max {
    bottom: calc(var(--position) - var(--thumb-height) / 2);
    left: calc(50% - var(--thumb-width) / 2);
  }

  /* Range-specific thumb styles */
  :host([range]) {
    #thumb-min:focus-visible,
    #thumb-max:focus-visible {
      z-index: 4; /* Ensure focused thumb appears on top */
      outline: var(--wa-focus-ring);
      /* intentionally no offset due to border */
    }
  }

  /* Markers */
  #markers {
    pointer-events: none;
  }

  .marker {
    z-index: 2;
    position: absolute;
    width: var(--marker-width);
    height: var(--marker-height);
    border-radius: 50%;
    background-color: var(--wa-color-surface-default);
  }

  .marker:first-of-type,
  .marker:last-of-type {
    display: none;
  }

  .horizontal .marker {
    top: calc(50% - var(--marker-height) / 2);
    left: calc(var(--position) - var(--marker-width) / 2);
  }

  .vertical .marker {
    top: calc(var(--position) - var(--marker-height) / 2);
    left: calc(50% - var(--marker-width) / 2);
  }

  /* Marker labels */
  #references {
    position: relative;

    slot {
      display: flex;
      justify-content: space-between;
      height: 100%;
    }

    ::slotted(*) {
      color: var(--wa-color-text-quiet);
      font-size: 0.875em;
      line-height: 1;
    }
  }

  .horizontal {
    #references {
      margin-block-start: 0.5em;
    }
  }

  .vertical {
    display: flex;
    margin-inline: auto;

    #track {
      order: 1;
    }

    #references {
      order: 2;
      width: min-content;
      margin-inline-start: 0.75em;

      slot {
        flex-direction: column;
      }
    }
  }

  .vertical #references slot {
    flex-direction: column;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Rl(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Rl(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ju(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&z0(t)})}var O0=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),P0=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),I0=e=>{let t=e?.localName;if(!t||!!!O0.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!P0.get(n)};function z0(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(I0).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function F0(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var _l=typeof window<"u"&&"ontouchstart"in window,As=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!_l&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&F0(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),_l&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),_l&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var Wu="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Uu=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=Wu[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Zt(e,t,o){let n=r=>Object.is(r,-0)?0:r;return e<t?n(t):e>o?n(o):n(e)}function Gu(e=""){return`${e}${Uu()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var qu="important",N0=" !"+qu,Wn=rn(class extends $o{constructor(e){if(super(e),e.type!==Kt.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let r=t[n];if(r!=null){this.ft.add(n);let s=typeof r=="string"&&r.endsWith(N0);n.includes("-")||s?o.setProperty(n,s?r.slice(0,-11):r,s?qu:""):o[n]=r}}return yt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ol(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var B0=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,r,s,i)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(s),a.step=String(i),a.value=String(n),a.checkValidity(),a.validationMessage};if(e.isRange){let n=e.minValue,r=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let s=Ol(n,e.min,e.step),i=Ol(r,e.min,e.step);if(s||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=s?n:r;return t.message=o(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&Ol(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),Ce=class extends ut{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new an(this,"hint","label"),this.localize=new ct(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,B0()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return Zt(t,this.min,this.max)}let e=this._value??this.defaultValue;return Zt(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Ao(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new As(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new As(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new As(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),r=Math.abs(n-this.minValue),s=Math.abs(n-this.maxValue);if(r===s)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let p=l>c!==i&&!a||l<c&&a;this.activeThumb=p?"max":"min"}else this.activeThumb=r<=s?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new As(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=Zt(this.minValue,this.min,this.maxValue),this.maxValue=Zt(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=Zt(e,o,n);let r=s=>(String(s).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(r(t),r(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:s,bottom:i,left:a,height:l,width:c}=this.trackBoundingClientRect,p=n?t:e,d=n?{start:r,end:i,size:l}:{start:a,end:s,size:c},h=(n||o?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let s=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(s);break;case"PageDown":e.preventDefault();let i=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(i);break;case"Enter":ju(e,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=Zt(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Rl())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=Zt(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=Zt(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=this.hasSlotController.test("reference"),s=qe({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let a=ce`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${qe({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=ce`
      <div
        id="hint"
        part="hint"
        class=${qe({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?ce`
          <div id="markers" part="markers">
            ${i.map(u=>ce`<span part="marker" class="marker" style=${Wn({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",p=r?ce`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",d=(u,h)=>this.withTooltip?ce`
            <wa-tooltip
              id=${`tooltip${u!=="thumb"?"-"+u:""}`}
              part="tooltip"
              exportparts="
                base:tooltip__base,
                tooltip:tooltip__tooltip,
                body:tooltip__body,
                tooltip__arrow:tooltip__arrow
              "
              trigger="manual"
              distance=${this.tooltipDistance}
              placement=${this.tooltipPlacement}
              for=${u}
              activation="manual"
              dir=${this.localize.dir()}
            >
              <span aria-hidden="true">
                ${typeof this.valueFormatter=="function"?this.valueFormatter(h):this.localize.number(h)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){let u=Zt(this.getPercentageFromValue(this.minValue),0,100),h=Zt(this.getPercentageFromValue(this.maxValue),0,100);return ce`
        ${a}

        <div id="slider" part="slider" class=${s}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Wn({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Wn({"--position":`${u}%`})}
              role="slider"
              aria-valuemin=${this.min}
              aria-valuenow=${this.minValue}
              aria-valuetext=${typeof this.valueFormatter=="function"?this.valueFormatter(this.minValue):this.localize.number(this.minValue)}
              aria-valuemax=${this.max}
              aria-label="${this.label?`${this.label} (minimum value)`:"Minimum value"}"
              aria-orientation=${this.orientation}
              aria-disabled=${this.disabled?"true":"false"}
              aria-readonly=${this.readonly?"true":"false"}
              tabindex=${this.disabled?-1:0}
              @blur=${this.handleBlur}
              @focus=${this.handleFocus}
              @keydown=${this.handleKeyDown}
            ></span>

            <span
              id="thumb-max"
              part="thumb thumb-max"
              style=${Wn({"--position":`${h}%`})}
              role="slider"
              aria-valuemin=${this.min}
              aria-valuenow=${this.maxValue}
              aria-valuetext=${typeof this.valueFormatter=="function"?this.valueFormatter(this.maxValue):this.localize.number(this.maxValue)}
              aria-valuemax=${this.max}
              aria-label="${this.label?`${this.label} (maximum value)`:"Maximum value"}"
              aria-orientation=${this.orientation}
              aria-disabled=${this.disabled?"true":"false"}
              aria-readonly=${this.readonly?"true":"false"}
              tabindex=${this.disabled?-1:0}
              @blur=${this.handleBlur}
              @focus=${this.handleFocus}
              @keydown=${this.handleKeyDown}
            ></span>
          </div>

          ${p} ${l}
        </div>

        ${d("thumb-min",this.minValue)} ${d("thumb-max",this.maxValue)}
      `}else{let u=Zt(this.getPercentageFromValue(this.value),0,100),h=Zt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return ce`
        ${a}

        <div
          id="slider"
          part="slider"
          class=${s}
          role="slider"
          aria-disabled=${this.disabled?"true":"false"}
          aria-readonly=${this.disabled?"true":"false"}
          aria-orientation=${this.orientation}
          aria-valuemin=${this.min}
          aria-valuenow=${this.value}
          aria-valuetext=${typeof this.valueFormatter=="function"?this.valueFormatter(this.value):this.localize.number(this.value)}
          aria-valuemax=${this.max}
          aria-labelledby="label"
          aria-describedby="hint"
          tabindex=${this.disabled?-1:0}
          @blur=${this.handleBlur}
          @focus=${this.handleFocus}
          @keydown=${this.handleKeyDown}
        >
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Wn({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${Wn({"--position":`${u}%`})}></span>
          </div>

          ${p} ${l}
        </div>

        ${d("thumb",this.value)}
      `}}};Ce.formAssociated=!0;Ce.observeSlots=!0;Ce.css=[Mo,Sr,Vu];y([ve("#slider")],Ce.prototype,"slider",2);y([ve("#thumb")],Ce.prototype,"thumb",2);y([ve("#thumb-min")],Ce.prototype,"thumbMin",2);y([ve("#thumb-max")],Ce.prototype,"thumbMax",2);y([ve("#track")],Ce.prototype,"track",2);y([ve("#tooltip")],Ce.prototype,"tooltip",2);y([C()],Ce.prototype,"label",2);y([C({attribute:"hint"})],Ce.prototype,"hint",2);y([C({reflect:!0})],Ce.prototype,"name",2);y([C({type:Number,attribute:"min-value"})],Ce.prototype,"minValue",2);y([C({type:Number,attribute:"max-value"})],Ce.prototype,"maxValue",2);y([C({attribute:"value",reflect:!0,type:Number})],Ce.prototype,"defaultValue",2);y([nt()],Ce.prototype,"value",1);y([C({type:Boolean,reflect:!0})],Ce.prototype,"range",2);y([C({type:Boolean})],Ce.prototype,"disabled",2);y([C({type:Boolean,reflect:!0})],Ce.prototype,"readonly",2);y([C({reflect:!0})],Ce.prototype,"orientation",2);y([C({reflect:!0})],Ce.prototype,"size",2);y([ke("size")],Ce.prototype,"handleSizeChange",1);y([C({attribute:"indicator-offset",type:Number})],Ce.prototype,"indicatorOffset",2);y([C({type:Number})],Ce.prototype,"min",2);y([C({type:Number})],Ce.prototype,"max",2);y([C({type:Number})],Ce.prototype,"step",2);y([C({type:Boolean})],Ce.prototype,"autofocus",2);y([C({attribute:"tooltip-distance",type:Number})],Ce.prototype,"tooltipDistance",2);y([C({attribute:"tooltip-placement",reflect:!0})],Ce.prototype,"tooltipPlacement",2);y([C({attribute:"with-markers",type:Boolean})],Ce.prototype,"withMarkers",2);y([C({attribute:"with-tooltip",type:Boolean})],Ce.prototype,"withTooltip",2);y([C({attribute:"with-label",type:Boolean})],Ce.prototype,"withLabel",2);y([C({attribute:"with-hint",type:Boolean})],Ce.prototype,"withHint",2);y([C({attribute:!1})],Ce.prototype,"valueFormatter",2);Ce=y([Pe("wa-slider")],Ce);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xu=ye`
  :host {
    --max-width: 30ch;

    /** These styles are added so we don't interfere in the DOM. */
    display: inline-block;
    position: absolute;

    /** Defaults for inherited CSS properties */
    color: var(--wa-tooltip-content-color);
    font-size: var(--wa-tooltip-font-size);
    line-height: var(--wa-tooltip-line-height);
    text-align: start;
    white-space: normal;
  }

  .tooltip {
    --arrow-size: var(--wa-tooltip-arrow-size);
    --arrow-color: var(--wa-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: 1000;
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--wa-tooltip-border-radius);
    background-color: var(--wa-tooltip-background-color);
    border: var(--wa-tooltip-border-width) var(--wa-tooltip-border-style) var(--wa-tooltip-border-color);
    padding: 0.25em 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  .tooltip {
    --popup-border-width: var(--wa-tooltip-border-width);

    /* Inset box-shadow, not a border: Safari seams a clip-path edge that runs along a border. */
    &::part(arrow) {
      box-shadow: inset calc(-1 * var(--wa-tooltip-border-width)) calc(-1 * var(--wa-tooltip-border-width)) 0 0
        var(--wa-tooltip-border-color);
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ku(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var rt=class extends Ge{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&Ii(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&Ku(this.anchor,t)),n=!!(t&&Ku(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Gu("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Ar(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let r=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(s=>s!==t);r.length>0?e.setAttribute("aria-labelledby",r.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Cr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Pi(this)),this.body.hidden=!1,this.popup.active=!0,await Mr(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new $r)}else{let e=new Er;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Ar(this),await Mr(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Lr)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Go(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Go(this,"wa-after-hide")}render(){return ce`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${qe({tooltip:!0,"tooltip-open":this.open})}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        flip
        shift
        ?arrow=${!this.withoutArrow}
        hover-bridge
        .anchor=${this.anchor}
      >
        <div part="body" class="body">
          <slot></slot>
        </div>
      </wa-popup>
    `}};rt.css=Xu;rt.dependencies={"wa-popup":Ie};y([ve("slot:not([name])")],rt.prototype,"defaultSlot",2);y([ve(".body")],rt.prototype,"body",2);y([ve("wa-popup")],rt.prototype,"popup",2);y([C()],rt.prototype,"placement",2);y([C({type:Boolean,reflect:!0})],rt.prototype,"disabled",2);y([C({type:Number})],rt.prototype,"distance",2);y([C({type:Boolean,reflect:!0})],rt.prototype,"open",2);y([C({type:Number})],rt.prototype,"skidding",2);y([C({attribute:"show-delay",type:Number})],rt.prototype,"showDelay",2);y([C({attribute:"hide-delay",type:Number})],rt.prototype,"hideDelay",2);y([C()],rt.prototype,"trigger",2);y([C({attribute:"without-arrow",type:Boolean,reflect:!0})],rt.prototype,"withoutArrow",2);y([C()],rt.prototype,"for",2);y([nt()],rt.prototype,"anchor",2);y([ke("open",{waitUntilFirstUpdate:!0})],rt.prototype,"handleOpenChange",1);y([ke("for")],rt.prototype,"handleForChange",1);y([ke(["distance","placement","skidding"])],rt.prototype,"handleOptionsChange",1);y([ke("disabled")],rt.prototype,"handleDisabledChange",1);rt=y([Pe("wa-tooltip")],rt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yu=ye`
  :host {
    --height: var(--wa-form-control-toggle-size);
    --width: calc(var(--height) * 1.75);
    --thumb-size: 0.75em;

    display: inline-flex;
    line-height: var(--wa-form-control-value-line-height);
  }

  label {
    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    color: var(--wa-form-control-value-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch {
    flex: 0 0 auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--width);
    height: var(--height);
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--height);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    transition-property: translate, background, border-color, box-shadow;
    transition-duration: var(--wa-transition-normal);
    transition-timing-function: var(--wa-transition-easing);
  }

  :host([did-ssr]:not(:defined)) .switch {
    transition-property: unset;
    transition-duration: unset;
    transition-timing-function: unset;
  }

  .switch .thumb {
    aspect-ratio: 1 / 1;
    width: var(--thumb-size);
    height: var(--thumb-size);
    background-color: var(--wa-form-control-border-color);
    border-radius: 50%;
    translate: calc((var(--width) - var(--height)) / -2);
    transition: inherit;
  }
  .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / 2);
  }

  .input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Focus */
  label:not(.disabled) .input:focus-visible ~ [part~='control'] {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Checked */
  .checked .switch {
    background-color: var(--wa-form-control-activated-color);
    border-color: var(--wa-form-control-activated-color);
  }

  .checked .switch .thumb {
    background-color: var(--wa-color-surface-default);
    translate: calc((var(--width) - var(--height)) / 2);
  }
  .checked .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / -2);
  }

  /* Disabled */
  label:has(> :disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part~='label'] {
    display: inline-block;
    line-height: var(--height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) [part~='label']::after {
    content: var(--wa-form-control-required-content);
    color: var(--wa-form-control-required-content-color);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  @media (forced-colors: active) {
    :checked:enabled + .switch:hover .thumb,
    :checked + .switch .thumb {
      background-color: ButtonText;
    }
  }
`;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Zu=rn(class extends $o{constructor(e){if(super(e),e.type!==Kt.PROPERTY&&e.type!==Kt.ATTRIBUTE&&e.type!==Kt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Yp(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===yt||t===Ue)return t;let o=e.element,n=e.name;if(e.type===Kt.PROPERTY){if(t===o[n])return yt}else if(e.type===Kt.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return yt}else if(e.type===Kt.ATTRIBUTE&&o.getAttribute(n)===t+"")return yt;return Zp(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dt=class extends ut{constructor(){super(...arguments),this.hasSlotController=new an(this,"hint"),this.localize=new ct(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,$i()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Ao(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:Zu(this.checked);return ce`
      <label
        part="base switch"
        class=${qe({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Ot(this.name)}
          value=${Ot(this.value)}
          .checked=${Ot(n)}
          ?checked=${o}
          ?disabled=${this.disabled}
          ?required=${this.required}
          role="switch"
          aria-checked=${this.checked?"true":"false"}
          aria-describedby="hint"
          @click=${this.handleClick}
          @keydown=${this.handleKeyDown}
        />

        <span part="control" class="switch">
          <span part="thumb" class="thumb"></span>
        </span>

        <slot part="label" class="label"></slot>
      </label>

      <slot
        id="hint"
        name="hint"
        part="hint"
        class=${qe({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};dt.shadowRootOptions={...ut.shadowRootOptions,delegatesFocus:!0};dt.css=[Sr,Mo,Yu];y([ve('input[type="checkbox"]')],dt.prototype,"input",2);y([C()],dt.prototype,"title",2);y([C({reflect:!0})],dt.prototype,"name",2);y([C({reflect:!0})],dt.prototype,"value",1);y([C({reflect:!0})],dt.prototype,"size",2);y([ke("size")],dt.prototype,"handleSizeChange",1);y([C({type:Boolean})],dt.prototype,"disabled",2);y([C({type:Boolean,attribute:!1})],dt.prototype,"checked",1);y([C({type:Boolean,attribute:"checked",reflect:!0})],dt.prototype,"defaultChecked",2);y([C({type:Boolean,reflect:!0})],dt.prototype,"required",2);y([C({attribute:"hint"})],dt.prototype,"hint",2);y([C({attribute:"with-hint",type:Boolean})],dt.prototype,"withHint",2);y([ke(["checked","defaultChecked"])],dt.prototype,"handleStateChange",1);y([ke("disabled",{waitUntilFirstUpdate:!0})],dt.prototype,"handleDisabledChange",1);dt=y([Pe("wa-switch")],dt);dt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ju='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Qu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var eh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var th='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var oh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var nh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var rh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var sh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var ih='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var ah='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var lh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var ch='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var dh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var ph='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var uh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var hh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var fh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var mh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var gh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var bh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var wh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var vh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var yh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var xh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var kh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Sh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Ch='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Eh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Wi={"chevron-down":Ju,"chevron-up":Qu,"chevron-left":eh,"chevron-right":th,check:oh,xmark:nh,"circle-xmark":rh,minus:sh,plus:ih,eye:ah,"eye-slash":lh,"grip-vertical":ch,ellipsis:dh,"arrow-up":ph,"arrow-down":uh,"arrow-left":hh,"arrow-right":fh,trash:mh,pencil:gh,undo:bh,"text-b":wh,"text-italic":vh,"text-underline":yh,"text-aa":xh,"text-align-left":kh,"text-align-center":Sh,"text-align-right":Ch,"text-align-justify":Eh},Lh=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;_i("system",{resolver:(e,t,o,n)=>Wi[e]?Lh(Wi[e]):gs.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});_i("default",{resolver:e=>Lh(Wi[e]??Wi.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var $h=matchMedia("(prefers-color-scheme: dark)"),Ah=()=>document.documentElement.classList.toggle("wa-dark",$h.matches);Ah();$h.addEventListener("change",Ah);var Pl={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Il(e,t){return!Pl[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Mh(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var f1=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,m1={round:"999px",soft:"8px",square:"0"};function Th(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
  position: relative;
  --mw-ic-size: ${o};
}`),n.push(`[data-mw-icon] > svg {
  display: none !important;
}`),n.push(`[data-mw-icon]::before {
  content: "";
  display: inline-block;
  flex: none;
  width: var(--mw-ic-size);
  height: var(--mw-ic-size);
  vertical-align: -0.2em;
  margin-inline-end: ${t?"0":"0.4em"};
  background: currentColor;
  -webkit-mask: var(--mw-ic) center / contain no-repeat;
  mask: var(--mw-ic) center / contain no-repeat;
}`);for(let[r,s]of Object.entries(Pl))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${f1(s)};
}`);if(t&&n.push(`[data-mw-icon] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  font-size: 0 !important;
  letter-spacing: 0 !important;
  gap: 0 !important;
}`,`[data-mw-icon] > span:not([data-mw-badge]) {
  display: none !important;
}`,`[data-mw-icon] > [data-mw-badge] {
  position: absolute !important;
  top: -6px;
  right: -8px;
  margin: 0 !important;
  font-size: 12px !important;
  line-height: 1.4 !important;
  min-width: 1.4em;
  padding: 0 4px;
  border-radius: 999px;
  text-align: center;
  background: var(--color-primary);
  color: var(--color-on-primary, #fff);
}`),e.tile!=="none"){let r=t?"0":"0.4em 0.75em",s=t?`
  width: calc(var(--mw-ic-size) + 16px) !important;
  height: calc(var(--mw-ic-size) + 16px) !important;`:"";n.push(`[data-mw-icon] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  padding: ${r} !important;${s}
  background: color-mix(in srgb, var(--color-primary) 14%, transparent) !important;
  border-radius: ${m1[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function pn(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function zl(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function Rh(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function _h(e,t,o){if(o.includes("|"))return o.split("|").some(n=>_h(e,t,n));if(o.startsWith("raw:"))return Rh(t,o).trim()!=="";if(o.startsWith("field:"))return zl(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function un(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=e;for(let s="";s!==r;)s=r,r=r.replace(n,(i,a,l,c)=>_h(t,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(s,i)=>{if(i.startsWith("raw:"))return Rh(o,i);if(i==="board.name")return pn(t.board.name);if(i==="board.tagline")return pn(t.board.tagline);if(i.startsWith("field:")){let a=zl(t,i.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(i.startsWith("fieldlink:")){let a=zl(t,i.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function zh(e){return new Set(Object.keys(e.tokens.elements??{}))}var Fl=e=>`[data-mw-el="${e}"]`;function Ms(e,t){return typeof e=="string"?hr[e].css:e[t]}var g1={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},b1={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},w1={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},xt=e=>`${Math.round(e*100)/100}px`,v1=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function y1(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${v1(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${xt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[n,r]=w1[e.case];t.push(`${n}: ${r}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${xt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...Ph("padding",e.padding,Oh)),t.push(...Ph("margin",e.margin,Oh)),t.push(...k1(e.corners)),e.shadows&&!Fh(e.shadows)&&t.push(`box-shadow: ${Nh(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let o=E1(e.effects);return e.textShadow&&e.textGradient?o.unshift(b1[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${g1[e.textShadow]}`),o.length&&t.push(`filter: ${o.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${xt(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${xt(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...C1(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${M1[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...O1(e)),t}var Oh=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function Ph(e,t,o){return t?o.flatMap(([n,r])=>t[n]!==void 0?[`${e}${r}: ${xt(t[n])}`]:[]):[]}var x1=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function k1(e){return e?x1.flatMap(([t,o])=>e[t]!==void 0?[`${o}: ${xt(e[t])}`]:[]):[]}var S1=["all","top","right","bottom","left"];function C1(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${xt(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${xt(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${xt(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${xt(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${xt(e.minH)}`),t}function E1(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${xt(e.blur)})`);for(let o of["brightness","contrast","saturate","grayscale","sepia"])e[o]!==void 0&&t.push(`${o}(${e[o]}%)`);return t}var Ui=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},Fh=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function L1(e,t,o){let n=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${hr[e].css} ${n}%, transparent)`;let r=e[o].replace("#",""),s=r.length===3?[...r].map(c=>c+c).join(""):r.slice(0,6),[i,a,l]=[0,2,4].map(c=>parseInt(s.slice(c,c+2),16));return`rgba(${i}, ${a}, ${l}, ${Math.round(t*100)/100})`}function Nh(e,t){return e.length?e.map(o=>{let n=o.angle*Math.PI/180,r=[Ui(Math.cos(n)*o.distance),Ui(Math.sin(n)*o.distance),Ui(o.blur)];return o.spread&&r.push(Ui(o.spread)),`${o.inset?"inset ":""}${r.join(" ")} ${L1(o.color,o.strength,t)}`}).join(", "):"none"}var $1={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},A1=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,M1={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function T1(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Nl(e,t,o){let n=[];e.color&&n.push(`color: ${Ms(e.color,t)}`);let r=o??Un,s=e.fill?.color?Ms(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:r(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of R1(e.texture,t))i.push({image:a,size:l,clip:"padding-box"});for(let a of e.fill?.layers??[]){if(a.kind==="gradient"){i.push({image:r(a.gradient),size:"auto",clip:"padding-box"});continue}if(a.strength!==void 0&&a.strength<1){let c=`color-mix(in srgb, ${s??hr.surface.css} ${Math.round((1-a.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let l=typeof a.size=="string"?a.size:`${a.size.pct}%`;i.push({image:A1(a.url),size:l,clip:"padding-box",position:`${a.x}% ${a.y}%`,repeat:$1[a.repeat],attach:a.fixed?"fixed":"scroll"})}if(!i.length)s&&n.push(`background: ${s}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),s&&n.push(`background-color: ${s}`),n.push(`background-image: ${i.map(a=>a.image).join(", ")}`),n.push(`background-size: ${i.map(a=>a.size).join(", ")}`),i.some(a=>a.position)?(n.push(`background-repeat: ${i.map(a=>a.repeat??"repeat").join(", ")}`,`background-position: ${i.map(a=>a.position??"0 0").join(", ")}`),i.some(a=>a.attach==="fixed")&&n.push(`background-attachment: ${i.map(a=>a.attach??"scroll").join(", ")}`)):n.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=i.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&n.push(`-webkit-text-stroke: ${xt(e.stroke.width*2)} ${Ms(e.stroke.color,t)}`,"paint-order: stroke fill");for(let a of S1){let l=e.borders?.[a];l&&n.push(`${a==="all"?"border":`border-${a}`}: ${xt(l.width)} ${l.style} ${Ms(l.color,t)}`)}return e.outline&&n.push(`outline: ${xt(e.outline.width)} ${e.outline.style} ${Ms(e.outline.color,t)}`,`outline-offset: ${xt(e.outline.offset)}`),e.shadows&&Fh(e.shadows)&&n.push(`box-shadow: ${Nh(e.shadows,t)}`),n}function R1(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,r=Math.round(e.strength*2*100)/100,s=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Bh(s),"160px 160px"]]}}}var Bh=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,_1={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Ih(e,t){let o=`<path d='${_1[e]}'/>`;return Bh(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function O1(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,r=`${Ih(t.shape,!0)} top center / ${n} repeat-x`,s=`${Ih(t.shape,!1)} bottom center / ${n} repeat-x`,i=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,a=t.side==="bottom"?[s,i("top",o-1)]:t.side==="top"?[r,i("bottom",o-1)]:[r,s,i("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${xt(c("b"))}`),t.side!=="bottom"&&l.push(`padding-top: ${xt(c("t"))}`),l}var Bl=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Dh(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[s,i]of Object.entries(e.tokens.elements??{}))if(t.push(Bl(Fl(s),[...y1(i),...Nl(i,n)])),t.push(Bl(`${Fl(s)} img`,T1(i))),o[r]){let a=Nl(i,n).join(),l=Nl(i,r);l.join()!==a&&t.push(Bl(`:root[data-theme="${r}"] ${Fl(s)}`,l))}return t.filter(Boolean)}function Gi(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function Xi(e){return`${Math.round(e*1e3)/10}%`}function Gn(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function Wt(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function Un(e,t=1){let o=s=>t>=1?s:`color-mix(in srgb, ${s} ${Xi(t)}, transparent)`,n=Wt(e).map(s=>`${o(s.color)} ${Math.round(s.at*10)/10}%`).join(", "),r=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${r}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function P1(e){let t=[];for(let[o,n]of Object.entries(e)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),s=r?`blur(${ft(r)}) saturate(1.1) var(--bg-filter)`:"none",i=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Un(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){i&&t.push(`#logo .mw-box-header {
  ${i.replace(";"," !important;")}
}`);continue}let a=`.mw-cover-${o}`;if(n.fill==="blur"){n.blur!==void 0&&t.push(`${a} .mw-cover-back img {
  filter: ${s} !important;
}`);continue}if(n.fill==="field"){t.push(`${a}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),t.push(`${a}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${s};
}`),n.blur!==void 0&&t.push(`${a}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${s} !important;
}`);continue}i&&(t.push(`${a} .mw-cover-back img {
  display: none !important;
}`),t.push(`${a} .mw-cover-back {
  ${i}
  filter: ${n.fill==="image"?s:"none"};
}`))}return t}function I1(e){if(e.gradient)return Un(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${Xi(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function qi(e,t,o,n,r){return[...n?[`--bg-image: ${Un(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...r&&!n?[`--bg-image: ${I1(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${Xi(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${Xi(o.panel)}, transparent);`]}var z1={compact:.75,cozy:1,spacious:1.3},F1={none:0,soft:.08,strong:.25};function ft(e){return`${Math.round(e*100)/100}px`}function Vh(e){let t=e.tokens,o=t.typography,n=z1[t.shape.density],r=F1[t.shape.shadow],s=[`--font-decorative: ${Gi(o.headingFont)}, serif;`,`--font-display: ${Gi(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${Gi(o.bodyFont)}, sans-serif;`,`--font-size-base: ${ft(o.baseSizePx)};`,`--font-size-small: ${ft(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${ft(o.baseSizePx)};`,`--font-size-large: ${ft(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${ft(4*n)};`,`--spacing-sm: ${ft(8*n)};`,`--spacing-md: ${ft(16*n)};`,`--spacing-lg: ${ft(24*n)};`,`--spacing-xl: ${ft(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${Fa[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${Fa[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${ft(t.shape.radiusPx)};`,`--radius-md: ${ft(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${ft(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${e.images.background&&Gn(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,a=i[i.defaultTheme],l=[],c=[],p=t.backgroundDim,d=v=>Gn(e)==="gradient"?t.backdrop.gradient[v]:void 0,u=v=>{let x=t.backdrop?.overlay?.[v];return x&&e.images.background&&Gn(e)==="photo"&&x.strength>0?{photo:e.images.background,layer:x}:void 0};l.push(`:root {
  ${[...s,...qi(a,p[i.defaultTheme],t.panelOpacity[i.defaultTheme],d(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let v of["light","dark"]){let x=i[v];x&&l.push(`:root[data-theme="${v}"] {
  ${qi(x,p[v],t.panelOpacity[v],d(v),u(v)).join(`
  `)}
}`)}if((i.extra??[]).forEach((v,x)=>{l.push(`:root[data-mw-theme="x${x+1}"] {
  ${qi(v.colors,p[v.base],t.panelOpacity[v.base],d(v.base),u(v.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let v of["light","dark"]){let x=i[v];l.push(`@media (prefers-color-scheme: ${v}) {
  :root:has(#redirect-screen) {
    ${qi(x,p[v],t.panelOpacity[v],d(v),u(v)).join(`
    `)}
  }
}`)}let h=v=>Object.entries(t.groupColors).map(([x,w])=>`--group-${x}: ${typeof w=="string"?w:w[v]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${h(i.defaultTheme).join(`
  `)}
}`);for(let v of["light","dark"])i[v]&&l.push(`:root[data-theme="${v}"] {
  ${h(v).join(`
  `)}
}`)}for(let v of Object.keys(t.groupColors)){let x=`.group-${v}`;l.push(`${x},
${x} a:link,
${x} a:visited,
${x} a:hover,
${x} a:focus,
${x} a:active {
  color: var(--group-${v});
}`)}l.push(...P1(t.covers??{})),l.push(...Th(t.menuIcons)),c.push(...Dh(e));let m={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[v,x]of Object.entries(t.shape.corners??{})){let w=Ws.filter(S=>x[S]!==void 0);if(!w.length)continue;let b=w.map(S=>`  border-${m[S]}-radius: ${ft(x[S])} !important;`).join(`
`),g=v==="header"||v==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${v} {
${b}${g}
}`)}for(let[v,x]of Object.entries(t.avatars??{})){let w=B1(x);w.length&&l.push(`.mw-av-${v} img:not([aria-hidden="true"] img) {
${w.map(b=>`  ${b} !important;`).join(`
`)}
}`)}for(let[v,x]of Object.entries(t.typography.spotFonts??{})){let w=Xc[v];w&&l.push(`${w} {
  font-family: ${Gi(x)}, var(--font-body) !important;
}`)}l.push(...c);let f=t.typography.copyrightSize;return f&&f!=="jcink"&&l.push(`.copyright {
  font-size: ${od[f]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(Hh.forEach((v,x)=>{l.push(`:root[data-mw-size="${x+1}"] {
  font-size: ${v*100}%;
  --font-size-base: ${ft(o.baseSizePx*v)};
  --font-size-small: ${ft(o.baseSizePx/o.scaleRatio*v)};
  --font-size-medium: ${ft(o.baseSizePx*v)};
  --font-size-large: ${ft(o.baseSizePx*o.scaleRatio*v)};
}`)}),l.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${Hh.map((v,x)=>`  :root[data-mw-size="${x+1}"] body {
    font-size: ${ft(14*v)};
  }`).join(`
`)}
}`),l.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),l.join(`

`)+`
`}var Hh=[1.125,1.25];function jh(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var N1={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function B1(e){let t=[],o=`var(${N1[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var D1=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Dl=new Set(["script","style","textarea","title"]),H1=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),V1=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function qn(e,t,o){let n=e.indexOf(o,t);return n<0?e.length:n+o.length}function j1(e,t){let o=t+1;for(;o<e.length;){let n=e[o];if(e.startsWith("<!--",o))o=qn(e,o+4,"-->");else if(e.startsWith("{{",o))o=qn(e,o+2,"}}");else if(n==='"'||n==="'"){let r=o+1;for(;r<e.length&&e[r]!==n;)r=e.startsWith("<!--",r)?qn(e,r+4,"-->"):r+1;o=r+1}else{if(n===">")return o;o++}}return e.length-1}function W1(e,t){let o=[],n=new Map,r=[],s=[0],i=[],a="",l=p=>{a&&(o.push({k:"text",s:a}),r.push(i.map(d=>d.tok)),a=""),r.push(i.map(d=>d.tok)),o.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let N=qn(e,c+4,"-->");a+=e.slice(c,N),c=N;continue}if(e.startsWith("<%",c)){let N=qn(e,c+2,"%>");l({k:"raw",s:e.slice(c,N)}),c=N;continue}if(e.startsWith("{{",c)){let N=qn(e,c+2,"}}"),V=e.slice(c,N),F=/^\{\{slot:([\w-]+)\}\}$/.exec(V),q=/^\{\{#(if|unless) /.exec(V),Y=/^\{\{\/(if|unless)\}\}$/.exec(V);F?l({k:"slot",name:F[1]}):q?l({k:"ifo",s:V,kind:q[1]}):Y?l({k:"ifc",s:V,kind:Y[1]}):a+=V,c=N;continue}if(e[c]!=="<"){a+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let N=p[1].toLowerCase(),V=i.map(F=>F.tag).lastIndexOf(N);V>=0?(l({k:"close",s:p[0],tag:N}),n.set(i[V].tok,o.length-1),i.length=V,s.length=V+1):a+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){a+=e[c],c++;continue}let u=d[1].toLowerCase(),h=j1(e,c),m=e.slice(c,h+1),f=D1.has(u)||/\/\s*>$/.test(m),v=i[i.length-1],x=i.length,w=s[x];s[x]=w+1;let b=v?`${v.path}.${w}`:String(w),g=(v?.locked??!1)||V1(m),S=!g&&!H1.has(u)&&!u.startsWith("mw-")&&!(v&&v.tag==="svg")?`${t}@${b}`:null;if(c=h+1,Dl.has(u)||u==="svg"){let N=u==="svg"?"</svg>":`</${u}`,V=e.indexOf(N,c),F=V<0?e.length:V,q=V<0?e.length:u==="svg"?V+6:qn(e,V,">");l({k:"open",s:m,tag:u,self:!1,inner:e.slice(c,F),close:e.slice(F,q),addr:S,jcink:g}),Dl.has(u)&&(s.length=x+1),c=q;continue}l({k:"open",s:m,tag:u,self:f,addr:S,jcink:g}),f||(i.push({tag:u,path:b,locked:g,tok:o.length-1}),s.length=x+2,s[x+1]=0)}return l({k:"text",s:""}),{toks:o,closes:n,elStack:r}}var U1=(e,t)=>e.length===t.length&&e.every((o,n)=>o===t[n]);function G1(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function Wh(e){return e.some(t=>t.t==="text"&&G1(t.raw)||t.t==="if"&&Wh(t.kids))}function Xn(e,t){let{toks:o,closes:n,elStack:r}=W1(e,t),s=new Set,i=new Set,a=[];o.forEach((h,m)=>{if(h.k==="ifo")a.push({tok:m,kind:h.kind});else if(h.k==="ifc"){let f=a.map(b=>b.kind).lastIndexOf(h.kind);if(f<0)return;let v=a[f].tok;a.length=f;let x=r[v],w=r[m];if(U1(x,w))s.add(v),s.add(m);else for(let b of[...x.filter(g=>!w.includes(g)),...w.filter(g=>!x.includes(g))])i.add(b)}});let l=[],c=[],p=()=>c.length?c[c.length-1].node.kids:l,d=h=>{if(!h)return;let m=p(),f=m[m.length-1];f?.t==="text"?f.raw+=h:m.push({t:"text",raw:h})},u=[];o.forEach((h,m)=>{switch(h.k){case"text":d(h.s);break;case"raw":p().push({t:"raw",raw:h.s});break;case"slot":p().push({t:"slot",name:h.name});break;case"ifo":if(!s.has(m))d(h.s);else{let f={t:"if",open:h.s,close:"",kids:[]};p().push(f),c.push({node:f,tok:m})}break;case"ifc":if(!s.has(m))d(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let f=c.pop();f.node.close=h.s}break;case"open":{let f={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};p().push(f),u.push({node:f,tok:m}),h.inner!==void 0?(h.inner&&f.kids.push({t:"raw",raw:h.inner}),f.close=h.close??"",Dl.has(h.tag)&&!f.locked&&(f.locked="script")):h.self||c.push({node:f,tok:m});break}case"close":{let f=c.pop();for(;f&&!(f.node.t==="el"&&n.get(f.tok)===m);)f=c.pop();f&&(f.node.close=h.s);break}}});for(let{node:h,tok:m}of u)h.locked||(i.has(m)?h.locked="if-span":Wh(h.kids)&&(h.locked="text-box"));return l}function ao(e){let t="";for(let o of e)o.t==="text"||o.t==="raw"?t+=o.raw:o.t==="slot"?t+=`{{slot:${o.name}}}`:t+=o.open+ao(o.kids)+o.close;return t}var Ts="main",lo=e=>`${e}/${Ts}`;var Hl=(e,t)=>!t||!e.who||e.who===t,Yn=(e,t)=>!e.who||!t.who||e.who===t.who,Zn={myavatar:{w:2,ratio:1}},Vl=["plate","namepanel"],q1=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Ee=e=>Vl.includes(q1(e));var Uh=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],Ut=e=>e.layer??(Ee(e)?Cd:0);function Gt(e,t=ho){let o=Math.max(1,Math.min(t,Math.round(e.w))),n=Math.max(1,Math.min(Zr,Math.round(e.h))),r=Math.max(0,Math.min(t-o,Math.round(e.x))),s=Math.max(0,Math.min(Zr-n,Math.round(e.y)));return{x:r,y:s,w:o,h:n}}var Gh=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,jl=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Kn=e=>e.y+e.h;function hn(e,t){let o=e.pieces.find(n=>n.id===t);return!o||!Ee(o)?[]:e.pieces.filter(n=>n.id!==t&&!n.hidden&&jl(n.frame,o.frame)).map(n=>n.id)}function Wl(e,t,o){let n=e.find(p=>p.id===t);if(!n)return e;let r=Kn(n.frame)-Kn(o);if(r<=0)return e;let s=e.map(p=>({...p,frame:{...p.frame}})),i=new Map(e.map(p=>[p.id,p.frame])),a=new Set([t]),l=[{...o,x:n.frame.x,w:n.frame.w}],c=p=>{a.add(p.id),l.push(i.get(p.id)),p.frame.y+=r};for(;l.length;){let p=l.shift();for(let d of s){if(a.has(d.id)||d.hidden||!Yn(d,n))continue;let u=i.get(d.id);if(!(u.y<Kn(p)||!Gh(u,p))&&(c(d),Ee(d)))for(let h of hn({pieces:e},d.id)){let m=s.find(f=>f.id===h);a.has(h)||c(m)}}}return s}function qh(e,t){let o=e.map(i=>({...i,frame:{...i.frame}})),n=new Set(o.filter(Ee).flatMap(i=>[i.id,...hn({pieces:o},i.id)])),r=(i,a)=>o.some(l=>l!==a&&!l.hidden&&Yn(l,a)&&l.frame.x<i.x+i.w&&i.x<l.frame.x+l.frame.w&&l.frame.y<i.y+i.h&&i.y<l.frame.y+l.frame.h),s=o.filter(i=>!i.hidden&&!n.has(i.id)&&Yn(i,t)&&i.frame.y>=Kn(t.frame)&&Gh(i.frame,t.frame)).sort((i,a)=>i.frame.y-a.frame.y||i.frame.x-a.frame.x);for(let i of s){let a=0;for(let l=1;l<=t.frame.h&&i.frame.y-l>=0&&!r({...i.frame,y:i.frame.y-l},i);l++)a=l;i.frame.y-=a}return o}function Xh(e){return e.map((t,o)=>({p:t,i:o})).sort((t,o)=>Ut(t.p)-Ut(o.p)||Number(Ee(o.p))-Number(Ee(t.p))||t.i-o.i).map(t=>t.p)}function Ki(e){let t=e.pieces.filter(a=>!a.hidden),o=(a,l)=>a.frame.y-l.frame.y||a.frame.x-l.frame.x,n=new Map,r=t.filter(Ee).sort((a,l)=>l.frame.w*l.frame.h-a.frame.w*a.frame.h);for(let a of r)for(let l of hn(e,a.id))n.set(l,a.id);let s=[],i=a=>{s.push(a.id);for(let l of t.filter(c=>n.get(c.id)===a.id).sort(o))i(l)};for(let a of t.filter(l=>!n.has(l.id)).sort(o))i(a);return s}function Yi(e,t){let o=Math.max(0,...e.pieces.filter(n=>!n.hidden&&Hl(n,t)).map(n=>Kn(n.frame)));return Math.max(o,e.height??0)}function Rs(e,t){return Ee(e)?Math.max(-no,Math.min(-1,t)):Math.max(0,Math.min(no,t))}function Gl(e,t,o,n={}){let r=Xn(e,t),s=r.findIndex(d=>d.t==="el");if(s<0)throw new Error(`${t}: the wrapper has no outer element`);let i=r[s],a=new Map,l=[];for(let[d,u]of Object.entries(n)){for(;;){let h=Ul(i.kids,u.class,[]);if(!h||(u.after?l.push(ao([h.el])):a.set(d,{html:ao([h.el]),open:h.el.open,chain:h.chain}),!u.after))break}if(!u.after&&!a.has(d))throw new Error(`${t}: no element of class ${u.class} for "${d}"`)}let c=new Map;Zi(i.kids,[],c);let p=[];Jh(i.kids,p),p.push(...l);for(let d=0;d<4;d++)for(let u of o){let h=c.get(u.slot);if(!h||c.has(u.holds))continue;let m=new Map;Zi(Xn(u.html,`${t} block`),[],m);let f=m.get(u.holds);f&&c.set(u.holds,[...h,...f])}return{open:i.open,close:i.close,before:ao(r.slice(0,s)),after:ao(r.slice(s+1)),chains:c,kept:p,openers:a}}function Ul(e,t,o){for(let n=0;n<e.length;n++){let r=e[n];if(r.t==="el"){if((Qh(r.open)??"").split(/\s+/).includes(t))return e.splice(n,1),{el:r,chain:o};let s=Ul(r.kids,t,[...o,r]);if(s)return s}else if(r.t==="if"){let s=Ul(r.kids,t,o);if(s)return s}}return null}var Zh=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&Zh(t.kids));function Jh(e,t){for(let o of e)o.t==="el"&&(Zh(o.kids)?Jh(o.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(ao(o.kids))&&t.push(ao([o])))}function Zi(e,t,o){for(let n of e)n.t==="slot"?o.set(n.name,t):n.t==="el"?Zi(n.kids,[...t,n],o):n.t==="if"&&Zi(n.kids,t,o)}var Qh=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,X1=new Set(["a","span","strong","em","b","i","small","label"]),K1=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,Y1=e=>e?.replace(K1," ").replace(/\s+/g," ").trim()||void 0;function Kh(e,t){let o=t;for(let n=e.length-1;n>=0;n--){let r=Y1(Qh(e[n].open));if(!r)continue;let s=X1.has(e[n].tag)?"span":"div";o=`<${s} class="${r}" style="display:contents">${o}</${s}>`}return o}function Yh(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),s=r?n[2].replace(r[0],""):n[2],i=r?`${o};${r[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${i}"${s}${n[3]}>`+e.slice(n.index+n[0].length)}var Z1=["welcome"],J1=24,Q1=e=>Math.max(1,Math.min(Ed,Math.floor(e*Sn/J1)));function e2(e){let t=Ki(e),o=new Map,n=new Map;for(let s of e.pieces)Ee(s)&&!s.hidden&&n.set(s.id,hn(e,s.id));let r=1;for(let s of t){if(o.has(s))continue;let i=n.get(s)?.filter(a=>t.includes(a))??[];if(i.length){o.set(s,{row:r,span:i.length});continue}o.set(s,{row:r,span:1}),r++}return o}function ef(e,t,o,n){let r=t.pieces.filter(u=>!u.hidden),s=e2(t),i=Xh(r).map(u=>{let{html:h,chain:m}=o(u),f=u.frame,v=[`grid-area: ${f.y+1} / ${f.x+1} / span ${f.h} / span ${f.w}`,`z-index: ${Ut(u)}`];u.ratio&&v.push(`aspect-ratio: ${u.ratio}`);let x=s.get(u.id);x&&v.push(`--mw-pr: ${x.row}`,`--mw-ps: ${x.span}`);let w=Ln(u.phone?{hide:u.phone.hide}:void 0),b=typeof u.entry=="string"?u.entry:u.entry.kind,g=Z1.includes(b)?Q1(f.h):0,S=g?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${g}`,"overflow: hidden","overflow-wrap: anywhere"]:[];u.who||v.push(...S);let N=["data-mw-cp",Ee(u)?"data-mw-panel":"",Uh.includes(b)?"data-mw-words":"",g?`data-mw-room="${g}"`:"",w.attrs,n?`data-mw-piece="${n}/${u.id}" data-mw-kind="${b}"`:""].filter(Boolean).join(" ");if(u.who){let V=u.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",F=u.who==="guest"?"display: none; ":"",q=S.length?Yh(h,"",S.join("; ")):h;return Kh(m,`<div class="mw-cv-who ${V}" ${N} style="${F}${v.join("; ")}">${q}</div>`)}return Kh(m,Yh(h,N,v.join("; ")))}),a=e.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-canvas-root`),l=t.pieces.some(u=>u.who&&!u.hidden),c=l?`--mw-rows: ${Yi(t,"member")}; --mw-rows-g: ${Yi(t,"guest")}`:`--mw-rows: ${Yi(t)}`,p=`<div class="mw-canvas"${l?' data-mw-g="<!-- |g_id| -->"':""}${n?` data-mw-canvas="${n}"`:""} style="${c}">`,d=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${a}
${p}
${i.join(`
`)}
</div>${d}
${e.close}${e.after}`}var tf=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(${ho}, minmax(0, 1fr));
  grid-auto-rows: ${Sn}px;
  min-height: calc(var(--mw-rows) * ${Sn}px);
  max-width: ${ur}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

.mw-canvas[data-mw-g='2'] {
  min-height: calc(var(--mw-rows-g) * ${Sn}px);
}

[data-mw-cp] {
  min-width: 0;
  width: auto !important;
  max-width: none !important;
  height: auto !important;
  margin: 0 !important;
  box-sizing: border-box;
  position: relative;
}

/* A menu that opens (L1a-3) draws over the rest of the bar and the page under it while open. */
details[data-mw-cp][open],
[data-mw-cp]:has(details[open]) {
  z-index: 1000 !important;
}

.mw-canvas:has(details[open]) {
  z-index: 1000;
}

/* Words sit at the top of their rows at their own height. Their rows grow to fit them. */
[data-mw-words] {
  align-self: start;
}

[data-mw-cp][style*="aspect-ratio"] {
  height: auto;
  align-self: start;
}

@media (max-width: 600px), (max-device-width: 600px) {
  .mw-canvas {
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: auto;
    min-height: 0;
  }

  [data-mw-cp] {
    grid-area: auto !important;
    grid-row: var(--mw-pr) / span var(--mw-ps, 1) !important;
    grid-column: 1 / -1 !important;
  }

  [data-mw-cp]:not([data-mw-panel]) {
    margin-block: 4px !important;
  }

  [data-mw-phone~="hide"][data-mw-cp] {
    display: none !important;
  }
}
`;function of(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var nf=`/* Mini profile on a toggle: the button and the closed state. */
.mw-mp-toggle {
  display: block;
  width: 100%;
  margin: 0 0 6px;
  padding: 4px 8px;
  border: 1px solid var(--color-primary);
  border-radius: 4px;
  background: transparent;
  color: var(--color-primary);
  font-family: var(--font-body);
  font-size: 13px;
  line-height: 1.3;
  cursor: pointer;
}

.mw-mp-toggle:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.mw-box-miniprofile.mw-mp-shut > :not(.mw-mp-toggle) {
  display: none !important;
}

.mw-box-miniprofile.mw-mp-shut > .mw-mp-toggle {
  margin-bottom: 0;
}
`,rf=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var sf=e=>e.tokens.toggle?.look==="switch",af=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
.mw-theme-btn.mw-theme-switch {
  position: relative;
  width: 44px;
  min-width: 44px;
  height: 24px;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-border);
}

.mw-theme-switch .mw-theme-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-white);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.3);
  transition: transform 0.2s ease;
}

.mw-theme-switch[aria-pressed="true"] {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.mw-theme-switch[aria-pressed="true"] .mw-theme-knob {
  transform: translateX(20px);
}

/* In the floating corner: bigger, and it keeps its fixed place. */
.floating-darkmode-btn.mw-theme-switch,
body.dark-mode .floating-darkmode-btn.mw-theme-switch {
  width: 64px;
  height: 34px;
  padding: 0;
  border: 2px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-border);
}

.floating-darkmode-btn.mw-theme-switch .mw-theme-knob {
  width: 26px;
  height: 26px;
}

.floating-darkmode-btn.mw-theme-switch[aria-pressed="true"] .mw-theme-knob {
  transform: translateX(30px);
}

body.dark-mode .floating-darkmode-btn.mw-theme-switch[aria-pressed="true"] {
  background: var(--color-primary);
}

.mw-theme-btn.mw-theme-switch:hover {
  background: var(--color-border);
}

.mw-theme-btn.mw-theme-switch[aria-pressed="true"]:hover {
  background: var(--color-primary);
}

@media (prefers-reduced-motion: reduce) {
  .mw-theme-switch .mw-theme-knob {
    transition: none;
  }
}
`;var t2=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
.mw-cat-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  max-width: var(--width-inner);
  margin: 0 auto var(--spacing-md);
  padding: 0 var(--spacing-sm);
}

.mw-cat-tab {
  padding: 6px 14px;
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-sm);
  background: var(--color-white);
  color: var(--color-text);
  font-family: var(--font-body);
  font-size: var(--font-size-small);
  line-height: 1.3;
  cursor: pointer;
}

.mw-cat-tab[aria-selected="true"] {
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.mw-cat-tab:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.mw-cat.mw-cat-off {
  display: none !important;
}
`,o2=`/* Folding categories: a button beside each category title opens and shuts its forums. */
.mw-cat-fold {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-left: 8px;
  padding: 0;
  border: 1px solid currentColor;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font-size: 12px;
  line-height: 1;
  vertical-align: middle;
  cursor: pointer;
}

.mw-cat-fold::before {
  content: "";
  width: 7px;
  height: 7px;
  margin-top: -3px;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.mw-cat-shut .mw-cat-fold::before {
  margin-top: 3px;
  transform: rotate(-135deg);
}

.mw-cat-fold:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.mw-cat.mw-cat-shut .mw-cat-forums {
  display: none !important;
}
`,lf=e=>[...e.includes("mw-index-categories-tabs")?[t2]:[],...e.includes("mw-index-categories-fold")?[o2]:[]];var Xl=["none","botanical","celestial","deco","minimal"];function n2(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Re=e=>Number(e.toFixed(2));function co(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function kt(e,t,o,n,r){let s=o*Math.PI/180,i=e+Math.cos(s)*n,a=t+Math.sin(s)*n,l=n*.38,c=-Math.sin(s)*l,p=Math.cos(s)*l,d=(e+i)/2,u=(t+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${Re(e)} ${Re(t)} Q${Re(d+c)} ${Re(u+p)} ${Re(i)} ${Re(a)} Q${Re(d-c)} ${Re(u-p)} ${Re(e)} ${Re(t)}Z"/>`;let h=-Math.sin(s)*.45,m=Math.cos(s)*.45,f=(v,x,w)=>`M${Re(e+v)} ${Re(t+x)} Q${Re(d+c*w+v)} ${Re(u+p*w+x)} ${Re(i)} ${Re(a)} L${Re(e+v)} ${Re(t+x)}Z`;return`<path fill="#000" stroke="none" d="${f(h,m,1)} ${f(-h,-m,-1)}"/>`}function ql(e,t,o){return`M${Re(e-o)} ${Re(t)} a${o} ${o} 0 1 0 ${Re(o*2)} 0 a${o} ${o} 0 1 0 ${Re(-o*2)} 0Z`}function Or(e,t,o,n,r,s=0,i=-90){let a=[];for(let c=0;c<o*2;c++){let p=c%2===0?n:r,d=(i+c*180/o)*Math.PI/180;a.push(`${Re(e+Math.cos(d)*p)} ${Re(t+Math.sin(d)*p)}`)}let l=`M${a.join(" L")}Z`;return s>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${ql(e,t,s)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function r2(e,t){let o=t>.6,n=1+Math.round(t*3),r=e()<.5,s=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';s===1?i+=kt(12,16,-60,9,o)+kt(12,12,-120,9,o):i+=kt(12,18,-35,8,o)+kt(12,14,-145,8,o)+kt(12,10,-90,7,o),r&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=n;p++){let d=p*(70/(n+1));a+=kt(100-d-10,10,-150-e()*20,8,o),a+=kt(100+d+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)a+=kt(100,12,-90,10,o)+kt(100,12,-45,9,o)+kt(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=kt(100,16,-60,12,o)+kt(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)a+=kt(100,12,-90+p*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${ql(100,12,3)} ${ql(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=kt(6,30,-20,9,o)+kt(18,8,70,9,o),t>.4&&(c+=kt(9,18,-45,8,o)+kt(30,6,30,8,o)),{divider:co(200,24,a),mark:co(24,24,i),corner:co(48,48,c)}}function s2(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+Or(19,6,4,2.6,.9):Or(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),s=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<s;c++){let p=14+c*(62/s);i+=Or(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=Or(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':Or(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let p=c/l,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;a+=Or(d,u,4,c%2?2:3.2,.9)}return{divider:co(200,24,i),mark:co(24,24,r),corner:co(48,48,a)}}function i2(e,t){let o=3+Math.round(t*4),n=e()<.6,r=(p,d,u)=>{let m="";for(let f=0;f<o;f++){let v=Math.PI-f*Math.PI/o-(f===0?0:.035),x=Math.PI-(f+1)*Math.PI/o+(f===o-1?0:.07/2);m+=`M${Re(p)} ${Re(d)} L${Re(p+Math.cos(v)*u)} ${Re(d-Math.sin(v)*u)} A${u} ${u} 0 0 1 ${Re(p+Math.cos(x)*u)} ${Re(d-Math.sin(x)*u)}Z `}return`<path fill="#000" stroke="none" d="${m.trim()}"/>`},s=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,i=n?r(12,20,10):s(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):s(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let p=0;p<l;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:co(200,24,a),mark:co(24,24,i),corner:co(48,48,c)}}function a2(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),s='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(s+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(s+=n(94,12,1)+n(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:co(200,24,s),mark:co(24,24,r),corner:co(48,48,i)}}function cf(e){let t=e.family;if(!Xl.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=n2(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),r=t==="botanical"?r2(o,n):t==="celestial"?s2(o,n):t==="deco"?i2(o,n):a2(o,n);return{...r,corner:l2(r.corner)}}function l2(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${Re(Number(o)*1.9)}"`)}var c2=["forums","posts","profile","topics","members","stats"];function Pr(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=d2(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...c2]:[]}}function df(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function d2(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var p2=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function pf(e,t){return p2.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function Ji(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function u2(e,t,o){let n=t.modifiers??{};for(let s of Object.keys(o))if(!(s in n))throw new Error(`${t.id} has no option "${s}"`);let r=t.bodyClass?[t.bodyClass]:[];for(let[s,i]of Object.entries(n)){let a=o[s]??i.default;if(!i.values.includes(a))throw new Error(`${t.id} option "${s}" must be one of ${i.values.join(", ")}, not ${String(a)}`);r.push(`mw-${e.toLowerCase()}-${s}-${String(a)}`)}return r}function h2(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var f2=["above","under","left","right","footer"];function m2(e){let t=Object.fromEntries(f2.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,s)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(s)||(t[`zone-${r}`]+=s),"")),...t}}function uf(e,t,o,n=!1){let r=(x,w)=>n?x.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(b,g,S)=>`<${g} data-mw-container="${w}"${/\sdata-mw-el=/.test(S)?"":` data-mw-el="page.${w.replace(":","-")}@0"`}${S}>`):x,s={},i=x=>n&&!x.includes("data-mw-piece")?x.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):x,a=o.header.replace(Gc,(x,w,b)=>(s[w]=Yr(r(i(b),w),w),"")),l={...o,header:a,navigation:r(o.navigation,"navigation"),crumbs:r(o.crumbs,"crumbs")},c=m2(l.header),p=x=>`      <div id="logo"${n?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${x}
      </div>`,d=e.layout?.page;if(!d)return{...c,...h2(e,t,l.navigation),logo:p(c.header),crumbs:l.crumbs};let u=Vc(t.modifiers),h={...s,header:Yr(p(c.header),"header"),navigation:Yr(l.navigation,"navigation"),crumbs:Yr(l.crumbs,"crumbs")},m=x=>x.map(w=>h[w]??"").join(`
`),f={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},v=[...d.regions.top];u==="side"?f.navigation=h.navigation:v[0]==="navigation"&&(f.navigation=h[v.shift()]),f.logo=m(v),f.crumbs=m(d.regions.under);for(let x of["left","right"]){let w=d.regions[x].filter(N=>!(N==="navigation"&&u==="side"));if(!w.length)continue;let b=`zone-${x}`,g=`<aside class="mwz mwz-side mwz-${x}" aria-label="${x==="left"?"Left":"Right"} side">`,S=f[b]&&/<aside\b[^>]*>/.exec(f[b]);f[b]=S?f[b].replace(S[0],`${S[0]}${m(w)}`):`${g}${m(w)}</aside>`}return d.regions.bottom.length&&(f["zone-footer"]=`${m(d.regions.bottom)}${f["zone-footer"]}`),f}function g2(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=(e.tokens.themes.extra??[]).map((r,s)=>({id:`x${s+1}`,name:r.name,base:r.base})),n=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...o.length?{extras:o,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(n).slice(1,-1).replace(/</g,"\\u003c")}function b2(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((n,r)=>[`x${r+1}`,n.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function w2(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function v2(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let o=e.tokens.themes,r=o.light&&o.dark||o.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+un(t.textSizeJs,e,{"size-spot":r}).trim()}function hf(e,t,o){let n=[],r=et.flatMap(w=>u2(w,t[w].manifest,e.parts[w].modifiers));for(let w of et)r.push(`mw-part-${w}-${e.parts[w].part.split(".").pop()}`);let s=e.tokens.forumImages,i=s.style==="auto"?t.index.manifest.forumImageDefault??"banner":s.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=s.place==="auto"||!s.place?t.index.manifest.forumImagePlace??"auto":s.place,c=l==="left"||l==="right"||l==="alternate",p=s.shape==="auto"?c&&i!=="thumbnail"?"landscape":a[i]:s.shape;r.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${s.focus}`,`mw-forumimg-place-${l}`);let d=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(w=>w.pieces.some(b=>!b.hidden&&(typeof b.entry=="string"?b.entry:b.id)==="divider")),h=cf(u&&d.amount<=0&&!d.places?{...d,places:Pr(d)}:d);h&&r.push(`mw-ornament-${d.family}`,...df(Pr(d)));for(let[w,b]of Object.entries(h??{})){let g=pf(w,b);g&&n.push({check:"ornament",message:g})}let m=h?`:root {
  --orn-divider: ${Ji(h.divider)};
  --orn-mark: ${Ji(h.mark)};
  --orn-corner: ${Ji(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,f=e.tokens.themes,v={"theme-init":o.themeInit.trim()+b2(e)+w2(e),"fonts-href":jh(e),"body-class":r.join(" "),"theme-toggle":f.light&&f.dark||f.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":un(o.baseJs,e,{"default-theme":f.defaultTheme,"toggle-config":g2(e)}).trim()+v2(e,o),"native-script":o.nativeJs.trim()};return{css:[Vh(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...et.map(w=>t[w].css),...e.layout?.page?[Wc(e.layout.page)]:[],...Ud(e)?[Wd]:[],...of(e)?[tf]:[],...rf(r)?[nf]:[],...sf(e)?[af]:[],...lf(r)].join(`
`),bodyClasses:r,raw:v,issues:n}}function Qi(e,t){let o=e.section==="header"?xn(t):[];if(!o.length)return e;let n=Object.fromEntries(o.map(r=>[en(r),{...js,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...n}}}var ea=e=>`<mw-elp a="${e}"></mw-elp>`,y2=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),x2=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),k2=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function mf(e){let t=e?.boxes??{},o=Object.entries(e?.canvases??{}).map(([n,r])=>[`canvas:${n}`,{pieces:r.pieces.filter(s=>Ae(s.id)).map(s=>({id:s.id,entry:"el",...s.hidden?{hidden:!0}:{}}))}]).filter(([,n])=>n.pieces.length);return o.length?{...t,...Object.fromEntries(o)}:t}function S2(e){let t=new Set;for(let o of Object.values(e))for(let n of o.pieces)Ae(n.id)&&t.add(n.id.slice(3));return t}var C2=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Kl=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function Yl(e,t,o,n,r,s,i){let a=l=>{let c=n.length;for(;c>0&&n[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let d=Kl(l.open,"a");d&&i.set(d,{tree:e,node:l,chain:o,siblings:t,tpl:r,tplStart:a(r)});continue}let c=Kl(l.open,"data-mw-el"),p=C2(c,r);c&&!s.has(c)&&s.set(c,{tree:e,node:l,chain:o,siblings:t,tpl:p,tplStart:a(p)}),Yl(e,l.kids,[...o,l],[...n,p],p,s,i)}else l.t==="if"&&Yl(e,l.kids,[...o,l],[...n,r],r,s,i)}function E2(e,t,o){if(!t&&!o)return e;let n=/^<([a-zA-Z][\w:-]*)/.exec(e),r=e.slice(n[0].length);if(o){let s=/\sstyle="([^"]*)"/.exec(r);s?r=r.replace(s[0],` style="${o};${s[1]}"`):t=`${t} style="${o}"`.trim()}return`<${n[1]}${t?` ${t}`:""}${r}`}function L2(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),o=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:o}}function ff(e,t,o,n){let r=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(r=0;r<e.chain.length&&r<t.chain.length&&e.chain[r]===t.chain[r];)r++;let s={...e.node,open:E2(e.node.open,o,n)},i=y2.has(e.node.tag)?"span":"div";for(let a=e.chain.length-1;a>=r;a--){let l=e.chain[a];if(l.t==="if")s={t:"if",open:l.open,close:l.close,kids:[s]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(s={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[s],addr:null,locked:null})}}return s}function gf(e,t){for(let o=e.length-1;o>=0;o--){let n=e[o];n.t!=="el"&&n.t!=="if"||(gf(n.kids,t),n.t==="if"&&t.has(n)&&n.kids.every(r=>r.t==="text"&&!r.raw.trim())&&e.splice(o,1))}}var $2=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function Zl(e,t){let o=S2(t),n=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!o.size&&!n.length)return e;let r={},s=new Map,i=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(r[p]=Xn(d,p),Yl(p,r[p],[],[],"",s,i));if(!Object.keys(r).length)return e;for(let p of o){let d=s.get(p);if(!d)continue;let u=[i.get(p),...n.filter(([,h])=>h.pieces.some(m=>m.id===`el:${p}`)).map(([h])=>s.get(h.slice(3)))];for(let h of u)if(h&&(h.node===d.node||h.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let a=[];for(let[p,d]of n){let u=s.get(p.slice(3));if(!u)continue;let h=d.pieces.filter(x=>!x.hidden&&Ae(x.id)&&s.has(x.id.slice(3)));if(h.length&&(u.node.locked||x2.has(u.node.tag)||k2.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let m={t:"raw",raw:""},f=u.node.kids.findIndex(x=>x.t==="el"&&d.pieces.some(w=>w.id===`el:${Kl(x.open,"data-mw-el")}`));u.node.kids.splice(f>=0?f:u.node.kids.length,0,m);let v={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};a.push({into:u.node.kids,at:m,node:()=>A2(d,h,(x,w,b)=>ff(s.get(x.id.slice(3)),v,w,b))})}for(let[p,d]of i){let u=s.get(p),{attrs:h,style:m}=L2(d.node.open);a.push({into:d.siblings,at:d.node,node:()=>u?ff(u,d,h,m):{t:"text",raw:""}})}let l=new Set;for(let p of o){let d=s.get(p);if(d){$2(d);for(let u of d.chain)u.t==="if"&&l.add(u)}}for(let p of Object.values(r))gf(p,l);for(let p of a){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(r))c[p]=ao(d);return c}function A2(e,t,o){let n=()=>({t:"text",raw:`
`}),r=l=>l.flatMap((c,p)=>p?[n(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:r(t.map(l=>{let{attrs:c,style:p}=Ln(l.phone);return o(l,c,p)}))};let s=t.map(l=>l.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,es(s)),fill:!1,gapX:e.grid.gapX,...Qs(e.grid),cells:s},a=t.map(l=>{let{attrs:c,style:p}=ti(l);return o(l,c,p)});return{t:"el",tag:"div",open:oi(i,void 0,!0),close:"</div>",kids:[n(),...r(a),n()],addr:null,locked:null}}function bf(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{}}}var wf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),vf=e=>typeof e=="string"?e:e.kind;function M2(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function xf(e,t,o,n,r){let s=(a,l)=>{let c=o(a);e.template==="wrapper"&&(c=Il(c,vf(a.entry))),l&&(c=l(c));let p=r??n;return p&&(c=M2(c,`data-mw-piece="${p}/${a.id}" data-mw-kind="${vf(a.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!n)return"";let a=t.grid,l=e.grid??Cn,c=t.pieces.map(u=>u.cell),p={cols:a.cols,rows:Math.max(a.rows??1,es(c)),fill:!!l.fill&&!!e.grid,gapX:a.gapX,...Qs(a),cells:c},d=t.pieces.map(u=>s(u,h=>{let{attrs:m,style:f}=ti(u);return yf(h,m,f)}));return wf(e,[`${oi(p,n,!e.grid)}
${d.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(a=>s(a,l=>{let{attrs:c,style:p}=Ln(a.phone);return c?yf(l,c,p):l}));return wf(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function yf(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),s=r?n[2].replace(r[0],""):n[2],i=r?o?`${o};${r[1]}`:r[1]:o;return e.slice(0,n.index)+`<${n[1]} ${t}${i?` style="${i}"`:""}${s}${n[3]}>`+e.slice(n.index+n[0].length)}var kf=/\{\{label:(\w+)\|([^}]*)\}\}/g,T2=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Sf(e){return[...e.matchAll(kf)].map(t=>({role:t[1],label:t[2]}))}function Jl(e,t,o){let n=new Set(t.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${e} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!oo(r))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(r=>o.hide?.includes(r.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function Cf(e,t){let o=new Set(t?.hide??[]);return e.replace(T2,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(kf,(n,r,s)=>t?.labels?.[r]!==void 0?pn(t.labels[r]):s)}function R2(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,s)=>o.has(r)?"":s).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,s)=>t?.labels?.[r]!==void 0?pn(t.labels[r]):s)}var _s=e=>typeof e=="string"?e:e.kind,Ef=e=>uo.includes(e),_2={fact:"fact",link:"link"},Lf=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function O2(e,t){let o=_s(t);return Lf(t)?_2[o]:e.blocks[o]}var Os=(e,t)=>t.block??O2(e,t.entry),P2=e=>e.block?`b:${e.block}`:Lf(e.entry)?`${_s(e.entry)}-styled`:_s(e.entry);function Ql(e,t,o){let n=mo.exec(o)?.[2];return n?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${n}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(r,s,i)=>`${s}="${i}-${n}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(r,s,i)=>`${s}="${i.split(/\s+/).map(a=>`${a}-${n}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(r,s,i)=>`${s}="#${i}-${n}"`):e}function $f(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!cr(e.text))throw new Error("Bad words for a text piece");return}if(!oo(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=gd))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!lr(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?fd:md;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function ec(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,s)=>{let i=r??s;if(t.kind==="text"){if(i==="text")return pn(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return pn(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return pn(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var I2=/\{\{slot:([\w-]+)\}\}/g;function ta(e,t){let o=e.slots??{};for(let r of Object.keys(t.slots??{}))if(!(r in o))throw new Error(`${e.id} has no slot "${r}"`);let n={};for(let[r,s]of Object.entries(o)){let i=t.slots?.[r]??Eo(bf(s));if(i.pieces.length>Rt)throw new Error(`${e.id} slot "${r}" holds more than ${Rt} pieces`);let a=new Set;for(let l of i.pieces){let c=_s(l.entry);if(Ae(l.id)){if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id);continue}if(!(c in to))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!s.blocks[c])throw new Error(`${e.id} slot "${r}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(Ef(c)){$f(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id)}if(i.grid){for(let l of i.pieces)if(!l.cell)throw new Error(`${e.id} slot "${r}": "${l.id}" has no cell`)}n[r]=i}return n}function z2(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function Af(e,t,o,n,r,s=!1){let i=t==="wrapper"&&!!n.canvas;i&&(e=F2(e,o,n.canvas,r,s));let a=ta(o,n),l=s&&!i&&t==="wrapper"&&Ys(o.section,o.id)&&Object.keys(o.slots??{}).length>0,c=m=>l&&!/^box-/.test(m)&&!o.slots?.[m]?.list,p=`${o.section}/main`;if(l){let{chains:m,openers:f}=Gl(e,o.id,[],o.openers);for(let[v,x]of f)e.includes(x.open)&&(e=e.replace(x.open,x.open.replace(/^<[a-zA-Z][\w-]*/,w=>`${w} data-mw-piece="${p}/${v}" data-mw-kind="${v}"`)));for(let v of Object.keys(o.slots??{})){let x=Vl.includes(v)?m.get(v)?.at(-1):void 0;x&&e.includes(x.open)&&(e=e.replace(x.open,x.open.replace(/^<[a-zA-Z][\w-]*/,w=>`${w} data-mw-piece="${p}/${v}" data-mw-kind="${v}"`)))}}let d=e,u=new Set;for(;/\{\{slot:/.test(d);)if(d=d.replace(I2,(m,f)=>{if(u.has(f)&&t!=="wrapper")throw new Error(`${o.id} slot "${f}" shows twice`);return u.add(f),h(f)}),u.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return l?d.replace(/<([a-zA-Z][\w-]*)/,m=>`${m} data-mw-canvas="${p}" data-mw-canvas-pre`):d;function h(m){let f=z2(o,m,t);return xf(f,a[m],v=>{if(Ae(v.id))return ea(v.id.slice(3));let x=Os(f,v),w=Ql(r(x),x,v.id);return typeof v.entry!="string"?ec(w,v.entry,b=>`<!-- |field_${b}| -->`):(v.settings&&Jl(`${o.id} slot "${m}" ${v.entry}`,Sf(w),v.settings),Cf(w,v.settings))},s&&!c(m)?`${o.section}/${m}`:void 0,c(m)?p:void 0)}}function F2(e,t,o,n,r){let s=t.slots??{},i=[];for(let[u,h]of Object.entries(s))for(let m of Object.values(h.blocks)){let f=n(m),v=/\{\{slot:([\w-]+)\}\}/.exec(f);v&&i.push({slot:u,holds:v[1],html:f})}let a=Gl(e,t.id,i,t.openers),l=u=>Object.keys(s).find(h=>s[h].default.includes(u))??Object.keys(s).find(h=>!!s[h].blocks[u]),c=new Set,p=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),d(u)},d=u=>{let h=_s(u.entry),m=a.openers.get(u.id);if(m&&h===u.id)return{html:m.html,chain:m.chain};if(h===u.id&&s[u.id]&&a.chains.get(u.id)?.length){let g=a.chains.get(u.id),S=g[g.length-1];return{html:`${S.open}${S.close||`</${S.tag}>`}`,chain:g.slice(0,-1)}}if(Ae(u.id))return{html:ea(u.id.slice(3)),chain:[]};if(!(h in to))throw new Error(`Unknown piece "${h}"`);let f=u.block?Object.keys(s)[0]:l(h),v=f?s[f]:void 0;if(!f||!v||!u.block&&!v.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let w=Os(v,u),b=Ql(n(w),w,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(g,S)=>s[S]?.list?g:"");if(Ef(h))$f(u.entry),b=ec(b,u.entry,g=>`<!-- |field_${g}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&Jl(`${t.id} canvas ${u.entry}`,Sf(b),u.settings),b=Cf(b,u.settings)}return{html:Il(b,h),chain:a.chains.get(f)??[]}};return t.phoneMenu&&(a.after=N2(a.after,t,o,u=>d(u).html)),ef(a,o,p,r?`${t.section}/main`:void 0)}function N2(e,t,o,n){let r=t.phoneMenu,s=Xn(e,`${t.id} phone menu`),i=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(r.list))return h;let m=i(h.kids);if(m)return m}return null},a=i(s);if(!a)throw new Error(`${t.id}: no phone menu .${r.list}`);let l=new Map(o.pieces.map(u=>[u.id,u])),c=[];for(let u of Ki(o)){let h=l.get(u);if(h.phone?.hide||Ee(h)||Ae(h.id))continue;let m=n(h).trim();!/^<a\b/.test(m)&&!/data-mw-switcher/.test(m)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${m}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${m}</div>`:m)}let p=0,d=[];for(let u of a.kids)u.t==="el"&&p>=r.keep||(u.t==="el"&&p++,d.push(u));return d.push({t:"raw",raw:`<div class="${r.section}">
${c.join(`
`)}
</div>
`}),a.kids=d,a.open=a.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),ao(s)}function Mf(e,t,o,n=!1,r=()=>{}){if(!e.includes("<mw-slotset"))return e;let s=ta(t,o);return e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(i,a,l)=>{let c=new Map;for(let m of l.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))c.set(m[1],m[2]);let p=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],d=p?JSON.parse(p):{},u=s[a];if(!u)throw new Error(`${t.id} has no slot "${a}"`);let h=t.slots[a];return xf(h,u,m=>{if(Ae(m.id))return ea(m.id.slice(3));let f=Os(h,m),v=Ql(c.get(P2(m))??(m.block?r(m.block):void 0)??"",f,m.id);return typeof m.entry!="string"?ec(v,m.entry,x=>d[x]??""):(m.settings&&Jl(`${t.id} slot "${a}" ${m.entry}`,[...v.matchAll(/<mw-f k="(\w+)">/g)].map(x=>({role:x[1],label:""})),m.settings),R2(v,m.settings))},n?`${t.section}/${a}`:void 0)})}function Tf(e,t,o,n){if(!e.slots)return t;let r=ta(e,o),s=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)Ae(c.id)||s.add(Os(e.slots[a],c));for(let a of o.canvas?.pieces??[])a.block&&!a.hidden&&/^[\w-]+$/.test(a.block)&&s.add(a.block);let i=[...s].sort().map(n).filter(a=>a.trim());return i.length?[t,...i].join(`
`):t}function Rf(e,t,o){let n={...e.fields};if(!e.slots)return n;let r=ta(e,t);for(let[s,i]of Object.entries(r))for(let a of i.pieces){if(Ae(a.id))continue;let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[p,d]of Object.entries(o(Os(e.slots[s],a))??{}))c?.hide?.includes(p)||(n[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function _f(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var Of=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Pf(e){let t=kn[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function B2(e,t){let o=kn[e],n=Of(t?.words?.trim()||o.label),r=t?.emoji?.trim(),s=t&&r&&Gs(r)?t.show:"words";if(s==="words"&&n===o.label)return Pf(e);let i=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",s==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=s==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Of(r)}</span>`,c=s==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:s==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${i} class='${a}' data-mw-btn='${e}'>${l}${c}</${i}>`}function If(e,t){if(!t)return e;for(let o of Us){let n=B2(o,t[o]),r=Pf(o);n!==r&&(e=D2(e,r,n))}return e}function D2(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var H2=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function zf(e,t){return t==="all"?e:e.replace(H2,(o,n)=>t.has(n)?o:"")}function Ff(e,t,o,n={}){let r={};for(let w of et){let b=e.parts[w].part,g=t.parts[b];if(!g)throw new Error(`Preview data for ${b} is not loaded`);if(g.manifest.section!==w)throw new Error(`${b} is a ${g.manifest.section} part, not ${w}`);r[w]=g}let s=e.layout?.page,i=Uc(s);i&&(r.header={...r.header,manifest:Qi(r.header.manifest,s)});let a=Object.fromEntries(et.map(w=>{let b=r[w];return[w,{manifest:b.manifest,css:Tf(b.manifest,b.css,gr(e,w),g=>b.blocks[g]?.css??t.blocks?.[g]?.css??"")}]})),l=hf(e,a,{...t.base,wrapper:""}),c=w=>r[w].pages[o],p={...t.page.cores,"core-CSS":`<style>
${l.css}
</style>`};if(n.markPieces){let w=b=>`<mw-mark data-k="${b}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${w("ad")}${p["core-BOARD_HEADER"]??""}${w("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${w("cr")}${p["core-COPYRIGHT"]}${w("crend")}`)}let d=mf(e.layout),u={};for(let w of["header","navigation"]){let b=et.find(V=>r[V].manifest.slot===w),g=b?c(b)?.wrapper:void 0,S=g!==void 0&&b==="header"?g+i:g;if(!b||!S)continue;let N=r[b];u[w]=Af(S,"wrapper",N.manifest,gr(e,b),V=>t.page.blocks?.[V]??N.blocks[V]?.html??t.blocks?.[V]?.html??"",n.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=Zl(u,d),m=w=>h[w]!==void 0?un(h[w],e,p):"",f=et.map(w=>{let b=c(w)?.crumbs;return b?un(b,e,p):""}).join(""),v=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(w,b,g)=>{let S=c(b),N=S?.regions[Number(g)];if(N===void 0)throw new Error(`${r[b].manifest.id} has no region ${g} on the ${o} page`);let V=b,F=Mf(N,r[V].manifest,gr(e,V),n.markPieces,q=>t.blocks?.[q]?.html);return un(Zl({r:F},d).r,e,S.values)}),x=un(t.page.shell,e,{...l.raw,...p,"core-BOARD":v,...uf(e,r.navigation.manifest,{header:m("header"),navigation:m("navigation"),crumbs:f},n.markPieces),"license-comment":""});return x=zf(x,n.inspect?"all":zh(e)),e.tokens.menuIcons||(x=Mh(x)),x=If(x,e.tokens.buttons),n.theme&&(x=x.replace("<html",`<html data-theme="${n.theme}"${n.extra?` data-mw-theme="x${n.extra}"`:""}`)),{html:x,issues:l.issues}}var Nf="A-Za-z0-9_-",tc=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,oa=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function Bf(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function Df(e,t=Math.random){let o=new Set;for(let u of e.matchAll(tc))for(let h of u[3].split(/\s+/))h&&o.add(h);let n=new Set,r=[];for(let u of e.matchAll(oa)){Bf(u[2],h=>(n.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(h[1])}let s=e.replace(oa,"").replace(tc," "),i=u=>new RegExp(`(^|[^${Nf}])${u.replace(/[-]/g,"\\-")}($|[^${Nf}])`).test(s),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(m=>u.includes(m))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(u,h),a[h]=u}let p=u=>l.get(u)??u;return{html:e.replace(tc,(u,h,m,f)=>`${h}${m}${f.split(/(\s+)/).map(p).join("")}${m}`).replace(oa,(u,h,m,f)=>h+Bf(m,p)+f),map:a}}function Hf(e){return e.replace(oa,(t,o,n,r)=>{let s=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return o+s.replace(/\n\s*\n+/g,`
`).trim()+r})}var Ps=class extends Error{},De=e=>{throw new Ps(e)},Jn=e=>e?.slot===Ts,Xt=e=>e==="navigation"?"menu bar":"header",V2=19,j2=.25,W2=4,U2=ur/ho;function fn(e,t){return Object.entries(e.parts[t]?.slots??{}).filter(([o,n])=>n.template==="wrapper"&&!/^box-/.test(o)&&!n.list)}function Yo(e,t,o){return Ee(o)&&e.parts[t]?.slots[o.id]?"panel":e.parts[t]?.openers?.includes(o.id)&&(typeof o.entry=="string"?o.entry:o.entry.kind)===o.id?"menu":null}var G2=(e,t)=>Object.entries(e.parts[t]?.slots??{}).filter(([o,n])=>n.template==="wrapper"&&!/^box-/.test(o));function St(e,t,o,n){let r=e.parts[t]?.part;if(!r)return De("There is no part here");let s=lo(r),i=e.layout?.canvases?.[s];return{key:s,part:r,section:t,canvas:structuredClone(i??q2(e,t,r,s,o,n))}}function q2(e,t,o,n,r,s){let i=r.canvases?.[n];if(!i)return De(`This ${Xt(t)} can't be placed freely yet`);let a=structuredClone(i);for(let d of s?.cells??[]){let u=a.pieces.find(m=>m.id===d.id),h=Gt({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h});u?u.frame=h:a.pieces.push({id:d.id,entry:d.id,frame:h})}let l=new Map(a.pieces.map(d=>[d.id,d])),c=[],p=Math.max(0,...a.pieces.map(d=>Kn(d.frame)));for(let[d,u]of fn(r,o))for(let h of so(e,t,u,d).pieces){if(Ae(h.id)||c.some(v=>v.id===h.id))continue;let m=l.get(h.id),f=m?{...m.frame}:{x:0,y:p,w:12,h:4};m||(p+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:f,...m?.ratio?{ratio:m.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:m?.who?{who:m.who}:{}})}for(let d of a.pieces)Yo(r,o,d)&&!c.some(u=>u.id===d.id)&&c.push(structuredClone(d));for(let[d]of fn(r,o))delete e.layout?.boxes[Ht(o,d)];return{pieces:c}}function Vf(e,t,o){let n=e.layout?.canvases?.[t];n&&(n.pieces=n.pieces.filter(r=>r.id!==o))}function mt(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function qt(e,t){return e.canvas.pieces.find(o=>o.id===t)??De("That piece is gone")}function X2(e,t,o){if(Yo(e,t,o))return null;let n=G2(e,t).map(([,r])=>os(e,r,o));return n.includes(null)?null:n[0]??"does not take it"}var nc=(e,t)=>e.ratio?Math.max(1,Math.round(t*U2/e.ratio/Sn)):void 0;function jf(e,t,o,n){let r=qt(e,t),s=Ee(r)?hn(e.canvas,t):[],i=r.frame;r.frame=Gt({...i,x:o,y:n});let a=r.frame.x-i.x,l=r.frame.y-i.y;for(let p of s){let d=qt(e,p);d.frame=Gt({...d.frame,x:d.frame.x+a,y:d.frame.y+l})}let c=e.canvas.pieces.filter(p=>p!==r&&!p.hidden&&!s.includes(p.id)&&Ee(p)===Ee(r)&&Yn(p,r)&&ra(p.frame,r.frame)).map(Ut);c.length&&Math.max(...c)>=Ut(r)&&(r.layer=Rs(r,Math.max(...c)+1),(r.layer===0||Ee(r)&&r.layer===-1)&&delete r.layer)}var Wf=e=>new Set(e.canvas.pieces.map(t=>t.id));function na(e,t){let o=Wf(e);if(Fe(t)){if(!o.has(t))return t;for(let n=2;n<=V2;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return De(`The ${Xt(e.section)} has this piece as many times as it can`)}for(let n=1;n<=pr;n++)if(!o.has(`c${n}`))return`c${n}`;return De(`The ${Xt(e.section)} holds as many pieces as it can`)}function oc(e,t,o,n){n.kind!=="cell"&&De(`Drop it on the ${Xt(e.section)} where it shows`);let r=X2(t,e.part,o);r&&De(`The ${Xt(e.section)} ${r}`),e.canvas.pieces.length>=pr&&De(`The ${Xt(e.section)} holds as many pieces as it can`);let s=n.cell;o.frame=Gt({x:s.c-1,y:s.r-1,w:s.w,h:nc(o,s.w)??s.h}),o.layer=Rs(o,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!Ee(i)&&Yn(i,o)&&ra(i.frame,o.frame)).map(Ut))+1),(o.layer===0||Ee(o)&&o.layer===-1)&&delete o.layer,e.canvas.pieces.push(o)}var ra=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function K2(e,t){for(let[o,n]of Object.entries(e.parts)){if(!n)continue;let r=lo(n.part),s=e.layout?.canvases?.[r]?.pieces.find(i=>i.id===`el:${t}`);if(s)return{section:o,key:r,piece:s}}return null}function Y2(e,t,o,n){let r=fn(t,n),s=t.elements?.[o.replace(/~\d{1,2}@/,"@")];if(r.some(([l])=>s?.inner?.includes(`${n}/${l}`)))return"That spot is inside it";let i=r.map(([l,c])=>rs(e,t,o,n,l,c));if(i.includes(null))return null;let a=i[0]??"";return a.startsWith("stays in")?"It stays with the rest of its template":a.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function Z2(e,t){let o=ss(e,t);if(!o||!e.layout)return;let n=e.layout.boxes[o.key];n.pieces=n.pieces.filter(r=>r.id!==`el:${t}`),o.key.startsWith("el:")&&!n.pieces.length&&delete e.layout.boxes[o.key]}function Uf(e,t,o,n,r){let s="piece"in t?t.piece:void 0,i="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let a=K2(e,t.el);if(t.t==="dropEl"&&Jn(t.target.slot)){t.target.kind!=="cell"&&De(`Drop it on the ${Xt(t.target.slot.section)} where it shows`);let l=t.target,c=St(e,l.slot.section,o,l.fine);if(a&&a.key===c.key)return jf(c,`el:${t.el}`,l.cell.c-1,l.cell.r-1),mt(e,c),!0;o.elements||De("This library cannot move elements");let p=Y2(e,o,t.el,c.part);p&&De(p),c.canvas.pieces.length>=pr&&De(`The ${Xt(c.section)} holds as many pieces as it can`),a&&Vf(e,a.key,`el:${t.el}`),Z2(e,t.el);let d={id:`el:${t.el}`,entry:$n,frame:Gt({x:l.cell.c-1,y:l.cell.r-1,w:l.cell.w,h:l.cell.h})};return d.layer=Rs(d,Math.max(-1,...c.canvas.pieces.filter(u=>!u.hidden&&!Ee(u)&&ra(u.frame,d.frame)).map(Ut))+1),d.layer===0&&delete d.layer,c.canvas.pieces.push(d),mt(e,c),!0}return a?t.t==="dropEl"?(Vf(e,a.key,`el:${t.el}`),!1):((t.t==="hideEl"?a.piece.hidden:!a.piece.hidden)&&De(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?a.piece.hidden=!0:delete a.piece.hidden,!0):!1}if(!Jn(s)&&!Jn(i?.slot)&&!(t.t==="reset"&&Jn(t.slot))&&t.t!=="fit")return!1;switch(t.t){case"drop":{if(Jn(s)&&Jn(i.slot)){i.kind!=="cell"&&De(`Drop it on the ${Xt(i.slot.section)} where it shows`);let c=i;if(s.section!==i.slot.section){let d=St(e,s.section,o),u=qt(d,s.id);Yo(o,d.part,u)&&De(`This ${Yo(o,d.part,u)} belongs to the ${Xt(d.section)}`);let h=St(e,i.slot.section,o,c.fine),m=Wf(h).has(u.id)?na(h,u.entry):u.id,f=typeof u.entry=="string"?u.entry:u.entry.kind,v=fn(o,h.part).some(([,g])=>g.blocks[f]),x=fn(o,d.part).find(([,g])=>g.blocks[f])?.[1],w=u.block??(v?void 0:x?.blocks[f]),b={...structuredClone(u),id:m,...w?{block:w}:{}};return delete b.layer,delete b.phone,d.canvas.pieces=d.canvas.pieces.filter(g=>g!==u),oc(h,o,b,i),mt(e,d),mt(e,h),!0}let p=St(e,s.section,o,c.fine);return jf(p,s.id,c.cell.c-1,c.cell.r-1),mt(e,p),!0}if(Jn(i.slot)){let c=r(t.piece);c||De("That piece is gone");let p=St(e,i.slot.section,o,i.kind==="cell"?i.fine:void 0),d=typeof c.entry=="string"?c.entry:c.entry.kind,u=o.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],h=fn(o,p.part).some(([,v])=>v.blocks[d]),m=c.block??(h?void 0:u?.blocks[d]),f={id:na(p,c.entry),entry:structuredClone(c.entry),frame:{x:0,y:0,w:1,h:1},...m?{block:m}:{},...c.settings?{settings:structuredClone(c.settings)}:{},...u?.who?{who:u.who}:{}};return oc(p,o,f,i),mt(e,p),n({t:"remove",piece:t.piece}),!0}let a=St(e,s.section,o),l=qt(a,s.id);return Ae(l.id)?(a.canvas.pieces=a.canvas.pieces.filter(c=>c!==l),mt(e,a),n({t:"dropEl",el:l.id.slice(3),target:i}),!0):(Yo(o,a.part,l)&&De(`This ${Yo(o,a.part,l)} belongs to the ${Xt(a.section)}`),a.canvas.pieces=a.canvas.pieces.filter(c=>c!==l),mt(e,a),n({t:"add",entry:l.entry,...l.block?{block:l.block}:{},target:i}),!0)}case"add":{let a=St(e,t.target.slot.section,o,t.target.kind==="cell"?t.target.fine:void 0),l=structuredClone(t.entry),c=typeof l=="string"?l:l.kind,p=Zn[c],d=o.scope?.[t.block??""]?.who;return oc(a,o,{id:na(a,l),entry:l,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...p?{ratio:p.ratio}:{},...d?{who:d}:{}},t.target),mt(e,a),!0}case"resize":{let a=St(e,t.piece.section,o,t.fine),l=qt(a,t.piece.id),c=t.c??l.frame.x+1,p=t.r??l.frame.y+1,d=Gt({x:c-1,y:p-1,w:t.w,h:t.h}),u=nc(l,d.w);if(u&&(d=Gt({...d,h:u})),Ee(l)){let h=hn(a.canvas,l.id).map(m=>qt(a,m).frame);if(h.length&&!h.every(m=>jl(m,d))){let m=Math.min(d.x,...h.map(w=>w.x)),f=Math.min(d.y,...h.map(w=>w.y)),v=Math.max(d.x+d.w,...h.map(w=>w.x+w.w)),x=Math.max(d.y+d.h,...h.map(w=>w.y+w.h));d=Gt({x:m,y:f,w:v-m,h:x-f})}}return l.frame=d,mt(e,a),!0}case"fit":{let a=e.parts[t.section]?.part;if(!a||!e.layout?.canvases?.[lo(a)])return!0;let l=St(e,t.section,o),c=l.canvas.pieces;for(let{id:p,h:d}of t.sizes){let u=c.find(m=>m.id===p);if(!u||!Number.isInteger(d)||d<=u.frame.h)continue;let h=u.frame;c=c.map(m=>m===u?{...m,frame:Gt({...h,h:d})}:m),c=Wl(c,p,h)}return l.canvas.pieces=c.map(p=>({...p,frame:Gt(p.frame)})),mt(e,l),!0}case"who":{let a=St(e,t.piece.section,o),l=qt(a,t.piece.id);return Ee(l)&&De("A panel shows to everyone"),(l.who??null)===t.who&&De("It shows to them already"),t.who?l.who=t.who:delete l.who,mt(e,a),!0}case"ratio":{let a=St(e,t.piece.section,o),l=qt(a,t.piece.id);Ee(l)&&De("A panel takes its shape from its frame");let c=l.frame;t.ratio===null?delete l.ratio:t.ratio>=j2&&t.ratio<=W2?l.ratio=t.ratio:De("That shape is too narrow or too wide");let p=nc(l,c.w);return p&&(l.frame=Gt({...c,h:p}),a.canvas.pieces=Wl(a.canvas.pieces,l.id,c).map(d=>({...d,frame:Gt(d.frame)}))),mt(e,a),!0}case"remove":{let a=St(e,t.piece.section,o),l=qt(a,t.piece.id);return Ae(l.id)||Yo(o,a.part,l)==="menu"?l.hidden=!0:a.canvas.pieces=a.canvas.pieces.filter(c=>c!==l),Ee(l)||(a.canvas.pieces=qh(a.canvas.pieces,l)),mt(e,a),!0}case"hide":case"show":{let a=St(e,t.piece.section,o),l=qt(a,t.piece.id);return t.t==="hide"?l.hidden=!0:delete l.hidden,mt(e,a),!0}case"layer":{let a=St(e,t.piece.section,o),l=qt(a,t.piece.id),c=a.canvas.pieces.filter(f=>f!==l&&!f.hidden&&Ee(f)===Ee(l)).map(Ut),p=Ut(l),d=a.canvas.pieces.filter(f=>f!==l&&!f.hidden&&Ee(f)===Ee(l)&&Yn(f,l)&&ra(f.frame,l.frame)).map(Ut),u=d.filter(f=>f>=p),h=d.filter(f=>f<=p);t.to==="forward"&&!u.length&&De("Nothing it overlaps is in front of it"),t.to==="backward"&&!h.length&&De("Nothing it overlaps is behind it");let m=t.to==="front"?Math.max(p,...c)+1:t.to==="back"?Math.min(p,...c)-1:t.to==="forward"?Math.min(...u)+1:Math.max(...h)-1;return l.layer=Rs(l,Math.max(-no,Math.min(no,m))),mt(e,a),!0}case"copy":{let a=St(e,t.piece.section,o),l=qt(a,t.piece.id);Yo(o,a.part,l)&&De(`This ${Yo(o,a.part,l)} belongs to the ${Xt(a.section)}, so it can't be copied`);let c=na(a,l.entry);return a.canvas.pieces.push({...structuredClone(l),id:c,frame:Gt({...l.frame,x:l.frame.x+2,y:l.frame.y+2})}),mt(e,a),!0}case"settings":{let a=St(e,t.piece.section,o),l=qt(a,t.piece.id);Fe(l.entry)||De("Edit this piece's words instead");let c=t.settings;if(!c||!c.hide?.length&&!(c.labels&&Object.keys(c.labels).length))delete l.settings;else{c.hide&&!c.hide.every(d=>/^\w+$/.test(d))&&De("Unknown fact"),c.labels&&!Object.entries(c.labels).every(([d,u])=>/^\w+$/.test(d)&&oo(u))&&De("A label needs 1 to 40 characters, with no < or >");let p={};c.hide?.length&&(p.hide=[...c.hide]),c.labels&&Object.keys(c.labels).length&&(p.labels={...c.labels}),l.settings=p}return mt(e,a),!0}case"phoneHide":{let a=St(e,t.piece.section,o),l=qt(a,t.piece.id);return t.hide?l.phone={...l.phone,hide:!0}:l.phone&&(delete l.phone.hide,Object.keys(l.phone).length||delete l.phone),mt(e,a),!0}case"reset":{let a=e.parts[t.slot.section]?.part;return a&&delete e.layout?.canvases?.[lo(a)],e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return De("It places its pieces freely already")}}var J2={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Q2=["wrapper","profile","memberlist_row","mini_profile","post_row"],Io="Can't go here.";function sa(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function rc(e,t){if(e.fields&&!Q2.includes(t))return`${Io} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${Io} This piece only works in the page frame.`;let o=e.fits.find(r=>r!==t)??e.fits[0],n=o?J2[o]:void 0;return n?`${Io} This piece shows ${n}.`:`${Io} This spot does not take this piece.`}var aa=class extends Error{},de=e=>{throw new aa(e)};function it(e){let t=e.entry;return typeof t=="string"?to[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function cc(e,t,o){let n=structuredClone(e),r=[],s=new Set;try{ia(n,t,io(n,o),r,s)}catch(a){if(a instanceof aa||a instanceof Ps||Yd(a))return{ok:!1,reason:a.message};throw a}let i=pi(n,o,s);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:n,notes:r}}function Gf(e,t,o){let n=/^slot:([^/]+)\/([\w-]+)$/.exec(o);if(!n)return null;let r=t.parts[n[1]]?.section;return r&&e.parts[r]?.part===n[1]?{section:r,slot:n[2]}:null}function sc(e,t,o){let n=o(e.layout?.boxes[t]?.pieces??[]);ts(e,t,n.length?{pieces:n}:null)}function gt(e,t,o,n){let r=e.parts[t.section],s=r&&o.parts[r.part]?.slots[t.slot];if(!r||!s)return de(`There is no spot "${t.slot}" here`);let i=Vo(t.section,s.template);return n.add(i),{spec:e,ref:t,pick:r,def:s,a:structuredClone(so(e,t.section,s,t.slot)),component:i,lib:o}}function bt(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,r)=>tn(n.cell,r.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;ts(e.spec,Ht(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Eo(e.def))?null:t)}function ac(e){e.a.grid||(e.a.lined&&de("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=ns(e.a,e.def))}function Yf(e,t){let o=e.a.grid;if(!(!t||!o||o.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=We||de("That place is outside the grid");for(let n of e.a.pieces){let r=t.cells.find(a=>a.id===n.id)?.cell;if(!n.cell||!r)continue;let s=Math.round(r.r),i=Math.round(r.h);s>=1&&i>=1&&s+i-1<=We||de("That place is outside the grid"),n.cell={...n.cell,r:s,h:i}}e.a.grid={...o,rows:t.rows,fine:!0}}}var Zf=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),lc=(e,t)=>e.section===t.section&&e.slot===t.slot;function xo(e,t){let o=e.a.pieces.findIndex(r=>r.id===t);if(o<0)return de("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function qf(e){return e.filter(o=>!o.hidden&&!o.phone?.hide).map((o,n)=>({p:o,k:o.phone?.order??n,i:n})).sort((o,n)=>o.k-n.k||o.i-n.i).map(o=>o.p)}function Xf(e,t){let o=t.every((n,r)=>n===e.filter(s=>!s.hidden&&!s.phone?.hide)[r]);for(let n=0;n<e.length;n++){let r=e[n],s=t.indexOf(r),i={...r.phone?.hide?{hide:!0}:{},...!o&&s>=0?{order:s}:{}},a={...r};i.hide||i.order!==void 0?a.phone=i:delete a.phone,e[n]=a;let l=t.indexOf(r);l>=0&&(t[l]=a)}}function Kf(e,t){let o=xo(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:r,layer:s,phone:i,...a}=o.piece;return i?.hide?{...a,phone:{hide:!0}}:a}function ic(e,t,o){e.a.pieces.some(a=>a.id===t.id)&&de(`${it(t)} is already in this spot`);let n=Ae(t.id)?eb(e,t.id.slice(3)):tb(e.lib,e.def,t);if(n&&de(n),o.kind==="insert"){e.a.grid&&de("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(p=>!p.hidden),l=Math.max(0,Math.min(a.length,Math.round(o.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}ac(e),Yf(e,o.fine);let r=ei(o.cell,e.a.grid.cols),s=o.cell;if(!r||r.c!==s.c||r.w!==s.w||r.r!==s.r||r.h!==s.h||r.r+r.h-1>We)return de("That place is outside the grid");let i=Qf(e.a.pieces,r);e.a.pieces.push({...t,cell:r,...i?{layer:i}:{}})}function eb(e,t){let o=rs(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return o?o.startsWith("cannot go in")?rc({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):o.startsWith("stays in")?`${Io} It stays with the rest of its template.`:o==="cannot move inside itself"?`${Io} That spot is inside it.`:o.startsWith("is read by a script")?`${Io} The skin's script looks for it where it is.`:`${Io} This part stays where it is.`:null}function tb(e,t,o){if(!os(e,t,o))return null;let n=ro(t,o),r=n?e.scope?.[n]:void 0;return r?rc(sa(r),t.template):`${Io} This spot does not take ${it(o)}.`}function Jf(e,t){return(_t(e.spec,e.lib).get(e.component)??[]).flatMap(n=>n.arrangement.pieces.filter(r=>!(t&&lc(n,t.slot)&&r.id===t.id)))}function ob(e,t,o,n,r){let s=lt(e.entry),i=ro(t.def,e),{block:a,...l}=e,c=o.def.blocks[s]?l:{...l,...i?{block:i}:{}};ro(o.def,c)!==i&&c.settings&&(delete c.settings,r.push(`${it(c)} takes this spot's look, so its settings start fresh`));let p=Jf(o,{slot:n,id:n.id});if(p.some(d=>d.id===c.id)){let d=Fe(c.entry)?ci(p,s):li(p);if(!d)return de(`This part of the skin has ${it(c)} as many times as it can`);c.id=d}return c}function nb(e,t){let o=e.grid.cols,n=e.pieces.filter(s=>!s.hidden&&s.cell).map(s=>s.cell),r={...t,c:t.c+t.w};return r.c+r.w-1<=o&&!n.some(s=>En(s,r))?r:{...t,r:Math.min(We-t.h+1,Zf(e.pieces)+1)}}function Qf(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&En(n.cell,t));return o.length?Math.min(no,Math.max(...o.map(n=>n.layer??0))+1):0}function rb(e,t,o,n,r){let s=Math.floor(t/e),i=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-i+1:s,p={c:i,w:c,r:o,h:1};return n&&(p.x=n),r&&(p.y=r),i+=c,p})}function ia(e,t,o,n,r){if(!Uf(e,t,o,i=>ia(e,i,o,n,r),i=>{let a=e.parts[i.section],l=a&&o.parts[a.part]?.slots[i.slot];return l?so(e,i.section,l,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return de("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return de("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return Kd(e,t,o,n);case"drop":{let i=gt(e,t.piece,o,r),a=lc(t.piece,t.target.slot),l=a?i:gt(e,t.target.slot,o,r),c=Kf(i,t.piece.id),p=a||Ae(c.id)?c:ob(c,i,l,t.piece,n);ic(l,p,t.target),bt(i),a||bt(l);return}case"add":{let i=gt(e,t.target.slot,o,r),a=structuredClone(t.entry);Fe(a)||(a.kind==="link"?oo(a.label)&&lr(a.href):a.kind==="fact"?oo(a.label)&&Number.isInteger(a.field)&&a.field>0:cr(a.text))||de("That piece needs its words checked");let l=_t(e,o).get(i.component)??[],c=lt(a),{kept:p,drawn:d}=Ka(e,l),u=[...br(p),...d.map(v=>({id:v,entry:v}))],h=Fe(a)?ci(u,c):li(u);if(!h)return de(`This part of the skin has ${it({entry:a})} as many times as it can`);let m=i.def.blocks[c]?void 0:t.block??l.map(v=>v.def.blocks[c]).find(v=>v);ic(i,{id:h,entry:a,...m?{block:m}:{}},t.target),bt(i);return}case"copy":{let i=gt(e,t.piece,o,r),a=xo(i,t.piece.id);a.list!=="pieces"&&de("Show it first");let l=ro(i.def,a.piece);l&&o.scope?.[l]?.copyable===!1&&de(`${it(a.piece)} holds a spot of its own, so it can't be copied`);let c=Jf(i),p=Fe(a.piece.entry)?ci(c,lt(a.piece.entry)):li(c);if(!p)return de(`This part of the skin has ${it(a.piece)} as many times as it can`);let{cell:d,layer:u,hidden:h,...m}=structuredClone(a.piece),f={...m,id:p};if(i.a.grid&&d){let v=nb(i.a,d),x=Qf(i.a.pieces,v);i.a.pieces.push({...f,cell:v,...x?{layer:x}:{}})}else i.a.pieces.splice(a.i+1,0,f);n.push(`${it(f)} copied`),bt(i);return}case"resize":{let i=gt(e,t.piece,o,r);ac(i),Yf(i,t.fine);let a=xo(i,t.piece.id);a.list!=="pieces"&&de("Show it first");let l=a.piece.cell,c={...l,c:Math.round(t.c??l.c),r:Math.round(t.r??l.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&de("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>We)&&de("It does not fit there"),a.piece.cell=c,bt(i);return}case"align":{let i=gt(e,t.piece,o,r);ac(i);let a=xo(i,t.piece.id);a.list!=="pieces"&&de("Show it first");let l={...a.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let p=t[c];p===void 0?delete l[c]:fo.includes(p)?l[c]=p:de("Unknown line-up")}a.piece.cell=l,bt(i);return}case"remove":{let i=gt(e,t.piece,o,r);if(Ae(t.piece.id)){let a=xo(i,t.piece.id);i.a.pieces[a.i]={...a.piece,hidden:!0}}else Kf(i,t.piece.id);bt(i);return}case"dropEl":{if(!o.elements)return de("This library cannot move elements");let i=ss(e,t.el),a=i&&Gf(e,o,i.key);if(a)return ia(e,{t:"drop",piece:{...a,id:`el:${t.el}`},target:t.target},o,n,r);i&&sc(e,i.key,c=>c.filter(p=>p.id!==`el:${t.el}`));let l=gt(e,t.target.slot,o,r);ic(l,{id:`el:${t.el}`,entry:$n},t.target),bt(l);return}case"hideEl":case"showEl":{let i=ss(e,t.el),a=i&&Gf(e,o,i.key);if(a)return ia(e,{t:t.t==="hideEl"?"hide":"show",piece:{...a,id:`el:${t.el}`}},o,n,r);let l=`el:${t.el}`;if(t.t==="showEl"){if(!i)return de("It shows already");sc(e,i.key,p=>p.filter(d=>d.id!==l));return}if(i)return de("It is hidden already");if(!o.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return de("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return de("Hide the whole piece instead");sc(e,`el:${c}`,p=>[...p,{id:l,entry:$n,hidden:!0}]);return}case"hide":case"show":{let i=gt(e,t.piece,o,r),a=xo(i,t.piece.id);if(a.list==="held"==(t.t==="hide"))return de(t.t==="hide"?"It is hidden already":"It shows already");let l={...a.piece};t.t==="hide"?l.hidden=!0:(delete l.hidden,i.a.grid&&(!l.cell||l.cell.c+l.cell.w-1>i.a.grid.cols)&&(l.cell={c:1,w:i.a.grid.cols,r:Math.min(We,Zf(i.a.pieces)+1),h:1})),i.a.pieces[a.i]=l,bt(i);return}case"layer":{let i=gt(e,t.piece,o,r);if(!i.a.grid)return de("Only pieces placed freely stack");let a=xo(i,t.piece.id);a.list!=="pieces"&&de("Show it first");let l=a.piece.layer??0,c=i.a.pieces.filter(u=>u!==a.piece&&!u.hidden).map(u=>u.layer??0),p={front:Math.max(l,...c.map(u=>u+1)),back:Math.min(l,...c.map(u=>u-1)),forward:l+1,backward:l-1}[t.to],d=Math.max(-no,Math.min(no,p));if(d===l)return de(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");a.piece.layer=d,bt(i);return}case"phoneHide":{let i=gt(e,t.piece,o,r),a=xo(i,t.piece.id);if(a.list==="held")return de("It is hidden everywhere already");if(!!a.piece.phone?.hide===t.hide)return de(t.hide?"It is hidden on phones already":"It shows on phones already");let l={...a.piece};t.hide?l.phone={hide:!0}:delete l.phone,i.a.pieces[a.i]=l,Xf(i.a.pieces,qf(i.a.pieces)),bt(i);return}case"phoneOrder":{let i=gt(e,t.piece,o,r),a=xo(i,t.piece.id);if(a.list==="held"||a.piece.phone?.hide)return de("It does not show on phones");let l=qf(i.a.pieces),c=l.indexOf(a.piece),p=t.dir==="up"?c-1:c+1;if(p<0||p>=l.length)return de(t.dir==="up"?"It is first on phones already":"It is last on phones already");[l[c],l[p]]=[l[p],l[c]],Xf(i.a.pieces,l),bt(i);return}case"freeUp":{let i=gt(e,t.slot,o,r);if(i.a.grid)return de("This spot already places pieces freely");let{lined:a,...l}=i.a;i.a=ns(l,i.def),bt(i);return}case"lineUp":{let i=gt(e,t.slot,o,r);if(!i.a.grid&&i.a.lined)return de("This spot already keeps its pieces in a line");let a=({cell:c,layer:p,...d})=>d,l=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&l.sort((c,p)=>tn(c.cell,p.cell)),i.a={pieces:[...l.map(a),...i.a.pieces.filter(c=>c.hidden).map(a)],lined:!0},bt(i);return}case"finer":{let i=gt(e,t.slot,o,r);if(!i.a.grid)return de("Turn on Place freely first");if(i.a.grid.cols*2>Do)return de("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let a of i.a.pieces)a.cell&&(a.cell={...a.cell,c:a.cell.c*2-1,w:a.cell.w*2});bt(i);return}case"split":{let i=gt(e,t.piece,o,r),a=xo(i,t.piece.id);a.list!=="pieces"&&de("Show it first");let l=lt(a.piece.entry),c=qs[l];if(!c)return de(`${it(a.piece)} does not split`);let p=_t(e,o).get(i.component)??[],d=new Set(br(p).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!d.has(h));if(u.length||de("Nothing to split into here"),i.a.grid){let h=a.piece.cell;h.w<u.length&&de(`Make it at least ${u.length} columns wide first`);let m=rb(u.length,h.w,h.r,"start").map(f=>({...f,c:f.c+h.c-1,h:h.h}));i.a.pieces.splice(a.i,1,...u.map((f,v)=>({id:f,entry:f,cell:m[v]})))}else i.a.pieces.splice(a.i,1,...u.map(h=>({id:h,entry:h})));bt(i);return}case"settings":{let i=gt(e,t.piece,o,r),a=xo(i,t.piece.id);Fe(a.piece.entry)||de("Edit this piece's words instead");let l=t.settings;if(!l||!l.hide?.length&&!(l.labels&&Object.keys(l.labels).length))delete a.piece.settings;else{l.hide&&!l.hide.every(p=>/^\w+$/.test(p))&&de("Unknown fact"),l.labels&&!Object.entries(l.labels).every(([p,d])=>/^\w+$/.test(p)&&oo(d))&&de("A label needs 1 to 40 characters, with no < or >");let c={};l.hide?.length&&(c.hide=[...l.hide]),l.labels&&Object.keys(l.labels).length&&(c.labels={...l.labels}),a.piece.settings=c}bt(i);return}case"box":{let i=gt(e,t.slot,o,r);if(!i.a.grid)return de("Turn on Place freely first");let a={...i.a.grid},l=t.box,c=(p,d,u)=>p===void 0||Number.isInteger(p)&&p>=d&&p<=u;if((!c(l.cols,1,Do)||!c(l.rows,1,We)||!c(l.gapX,0,dr)||!c(l.gapY,0,dr)||!c(l.rowMin,0,Zs))&&de("That setting is out of range"),l.rows!==void 0&&(a.rows=l.rows),"rows"in l&&l.rows===void 0&&delete a.rows,l.gapX!==void 0&&(a.gapX=l.gapX),l.gapY!==void 0&&(a.gapY=l.gapY),l.rowMin!==void 0&&(a.rowMin=l.rowMin),l.cols!==void 0&&l.cols!==a.cols){let p=a.cols,d=l.cols,u=h=>{let m=Math.min(d,Math.floor((h.c-1)*d/p)+1),f=Math.max(1,Math.min(d-m+1,Math.round(h.w*d/p)));return{...h,c:m,w:f}};a.cols=d;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=a,bt(i);return}case"reset":{let i=gt(e,t.slot,o,r),a=(_t(e,o).get(i.component)??[]).filter(h=>!lc(h,t.slot)),l=new Map;for(let h of _t(e,o).get(i.component)??[])for(let m of h.def.default)l.set(m,(l.get(m)??0)+1);let c=new Map;for(let h of br(a))Fe(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let p=Eo(i.def),d=h=>(c.get(h.id)??0)<Math.max(1,l.get(h.id)??0),u=p.pieces.filter(h=>!d(h));for(let h of u)n.push(`${it(h)} stays where you put it`);i.a={...p,pieces:p.pieces.filter(d)},bt(i);return}}}var He=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n},sb=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function Is(e,t){let o=di(e,t);return o?.cls?sb(o.cls.split(/\s+/)[0]):o?.tag?`${o.tag} element`:"Element"}var mn=(e,t)=>Ae(t.id)?Is(e,t.id.slice(3)):it(t);function dc(e,t,o,n){let r=He("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(r);let s=()=>{r.replaceChildren();let i=_t(o.spec(),n).get(t)??[],a=o.selected(),l=(d,u)=>{let h=o.dispatch(d);if(!h.ok){u.append(He("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}s()},c=new Set;for(let{section:d,slot:u,def:h,arrangement:m}of i){c.add(h.template);let f=He("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},He("span",{class:"tune-layers-label"},h.label)),v=He("ul",{role:"group"});if(f.append(v),o.phone){let w=h.kinds.filter(b=>!uo.includes(b));if(w.length){let b=He("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},He("option",{value:""},"Add a piece\u2026"),...w.map(g=>He("option",{value:g},it({entry:g}))));b.addEventListener("change",()=>{let g=b.value;if(!g)return;let S=Co(m),N=m.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:m.grid.cols,r:Math.min(We,S.reduce((V,F)=>Math.max(V,F.cell?F.cell.r+F.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:S.length};l({t:"add",entry:g,target:N},f)}),f.insertBefore(b,v)}}let x=Co(m);m.grid&&x.sort((w,b)=>tn(w.cell,b.cell));for(let w of x){let b={section:d,slot:u,id:w.id},g=`${d}/${u}/${w.id}`,S=He("li",{role:"treeitem",class:"tune-layers-row","data-piece":g});a===g&&S.setAttribute("aria-selected","true");let N=He("button",{type:"button",class:"tune-link"},mn(n,w));N.addEventListener("click",()=>o.select(b));let V=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${mn(n,w)}`},"Hide");if(V.addEventListener("click",()=>l(Ae(w.id)?{t:"hideEl",el:w.id.slice(3)}:{t:"hide",piece:b},S)),S.append(N,V),!Ae(w.id)){let F=mn(n,w),q=!!w.phone?.hide,Y=He("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(q),"aria-label":`${q?"Show":"Hide"} ${F} on phones`},q?"Show on phones":"Hide on phones");if(Y.addEventListener("click",()=>l({t:"phoneHide",piece:b,hide:!q},S)),S.append(Y),!q){let me=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${F} up on phones`},"Phone \u2191");me.addEventListener("click",()=>l({t:"phoneOrder",piece:b,dir:"up"},S));let Ne=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${F} down on phones`},"Phone \u2193");Ne.addEventListener("click",()=>l({t:"phoneOrder",piece:b,dir:"down"},S)),S.append(me,Ne)}if(o.phone&&(Fe(w.entry)||mo.test(w.id))){let me=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${F}`},"Copy");me.addEventListener("click",()=>l({t:"copy",piece:b},S)),S.append(me)}}if(m.grid&&!o.phone){let F=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${mn(n,w)} forward`},"\u2191");F.addEventListener("click",()=>l({t:"layer",piece:b,to:"forward"},S));let q=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${mn(n,w)} back`},"\u2193");q.addEventListener("click",()=>l({t:"layer",piece:b,to:"backward"},S)),S.append(F,q)}if(mr.test(w.id)||mo.test(w.id)){let F=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${mn(n,w)}`},"Delete");F.addEventListener("click",()=>l({t:"remove",piece:b},S)),S.append(F)}v.append(S)}for(let w of go(m)){let b={section:d,slot:u,id:w.id},g=He("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${w.id}`}),S=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${mn(n,w)}`},"Show");S.addEventListener("click",()=>l(Ae(w.id)?{t:"showEl",el:w.id.slice(3)}:{t:"show",piece:b},g)),g.append(He("span",{},`${mn(n,w)} (hidden)`),S),v.append(g)}r.append(f)}let p=[];for(let[d,u]of Object.entries(o.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let h of go(u)){let m=di(n,h.id.slice(3));m&&m.fits.some(f=>c.has(f))&&p.push(h.id.slice(3))}if(p.length){let d=He("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},He("span",{class:"tune-layers-label"},"Hidden parts")),u=He("ul",{role:"group"});for(let h of p){let m=He("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),f=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${Is(n,h)}`},"Show");f.addEventListener("click",()=>l({t:"showEl",el:h},m)),m.append(He("span",{},`${Is(n,h)} (hidden)`),f),u.append(m)}d.append(u),r.append(d)}};return s(),e.append(He("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:s}}var pc=/image|portrait|avatar|picture|photo/,ib=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],Ze=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n};function ab(e,t,o,n){let r=e.parts[o]?.part;if(!r)return null;let s=lo(r);return(e.layout?.canvases?.[s]??t.canvases?.[s])?.pieces.find(a=>a.id===n)??null}var uc=e=>typeof e.entry=="string"?e.entry:e.entry.kind,lb=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function cb(e,t,o){if(o.block)return o.block;for(let n of Object.values(e.parts[t]?.slots??{}))if(n.blocks[uc(o)])return n.blocks[uc(o)];return null}function em(e,t,o,n,r={}){let s=Ze("div",{class:"tune-slot tune-canvas-card"});e.append(s);let i=()=>{s.replaceChildren();let a=ab(o.spec(),n,t.section,t.id),l=a?typeof a.entry=="string"?a.entry:a.entry.kind:t.id,c=Xt(t.section);s.append(Ze("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let p=(w,b)=>{let g=o.dispatch(w);if(!g.ok){let S=b.querySelector(":scope > .tune-slot-error");S||b.append(S=Ze("p",{class:"tune-note tune-slot-error",role:"alert"})),S.textContent=g.reason;return}s.isConnected&&i()};if(pc.test(l)&&!(a&&Ee(a))){let w=Ze("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});w.append(Ze("span",{class:"tune-slot-name"},"Shape"));for(let b of ib){let g=b.ratio===null?!a?.ratio:!!a?.ratio&&Math.abs(a.ratio-b.ratio)<.001,S=Ze("button",{type:"button",class:"pv-btn tune-small","data-ratio":b.ratio===null?"own":String(+b.ratio.toFixed(4)),"aria-pressed":String(g)},b.label);S.addEventListener("click",()=>p({t:"ratio",piece:t,ratio:b.ratio},w)),w.append(S)}s.append(w)}if(l==="image"&&t.section==="header"&&r.headerImage){let w=r.headerImage,b="Upload it to your board's File Manager, then paste its address.",g=Ze("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});g.value=w.get();let S=Ze("p",{class:"tune-note"},w.get()?b:`No picture yet. ${b}`);g.addEventListener("change",()=>{let V=w.set(g.value.trim());S.textContent=V??b});let N=Ze("div",{class:"tune-row"},Ze("span",{class:"tune-slot-name"},"Picture"),g);s.append(N,S)}let d=o.spec().parts[t.section]?.part,u=d?(o.spec().layout?.canvases?.[lo(d)]??n.canvases?.[lo(d)])?.pieces??[]:[];if(a&&d&&!pc.test(l)&&!Ee(a)&&u.some(w=>w!==a&&!w.hidden&&pc.test(uc(w))&&!Ee(w)&&lb(w.frame,a.frame))){let w=Ze("div",{class:"tune-slot-advice",role:"note"},Ze("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),b=cb(n,d,a);if(b&&r.shade){let g=`${b}@0`,S=r.shaded?.(g)??!1,N=Ze("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},S?"Shade added":"Add a shade behind the words");N.disabled=S,N.addEventListener("click",()=>{r.shade(g),s.isConnected&&i()}),w.append(N)}s.append(w)}if(a&&!Ee(a)){let w=Ze("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});w.append(Ze("span",{class:"tune-slot-name"},"Shows to"));for(let[b,g]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let S=Ze("button",{type:"button",class:"pv-btn tune-small","data-who":b??"all","aria-pressed":String((a.who??null)===b)},g);S.addEventListener("click",()=>p({t:"who",piece:t,who:b},w)),w.append(S)}s.append(w)}let h=Ze("div",{class:"tune-row tune-canvas-layer"}),m=Ze("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),f=Ze("button",{type:"button",class:"pv-btn tune-small"},"Send back");m.addEventListener("click",()=>p({t:"layer",piece:t,to:"forward"},h)),f.addEventListener("click",()=>p({t:"layer",piece:t,to:"backward"},h)),h.append(m,f),s.append(h);let x=!!(d&&o.spec().layout?.canvases?.[lo(d)])||!d?u.filter(w=>w.hidden):fn(n,d).flatMap(([w,b])=>go(so(o.spec(),t.section,b,w)));if(x.length){let w=Ze("ul",{class:"tune-slot-held"});for(let b of x){let g=b.id.startsWith("el:")?Is(n,b.id.slice(3)):it({entry:b.entry}),S=Ze("li",{"data-piece":b.id},Ze("span",{class:"tune-slot-name"},g)),N=Ze("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${g}`},"Show");N.addEventListener("click",()=>p({t:"show",piece:{section:t.section,slot:t.slot,id:b.id}},S)),S.append(N),w.append(S)}s.append(Ze("p",{class:"tune-slot-title"},`Taken off the ${c}`),w)}};i()}var tm=/image|portrait|avatar|picture|photo/,db={start:"Start",center:"Middle",end:"End"},Ir=null,we=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n};function ko(e,t,o=!1){let n=we("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function om(e,t,o,n,r={}){let s=we("div",{class:"tune-slot"});e.append(s);let i="id"in t?t.id:null,a=()=>{s.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let p={section:t.section,slot:t.slot},d=so(o.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,h=r.label??c.label;s.classList.toggle("tune-grid",!!d.grid);let m=(g,S,N)=>{let V=o.dispatch(g);if(!V.ok){let F=S.querySelector(":scope > .tune-slot-error");F||S.append(F=we("p",{class:"tune-note tune-slot-error",role:"alert"})),F.textContent=V.reason;return}N&&(Ir=`${u}/${N}`),s.isConnected&&a()};s.append(we("p",{class:"tune-slot-title"},`${h}: ${d.grid?"pieces placed freely":"pieces in order"}`));let f=we("div",{class:"tune-row tune-slot-free"}),v=we("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(v.checked=!!d.grid,v.addEventListener("change",()=>m(v.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},f)),f.append(v,we("label",{for:v.id},"Place freely")),d.grid&&d.grid.cols*2<=Do){let g=ko("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);g.addEventListener("click",()=>m({t:"finer",slot:p},f)),f.append(g)}s.append(f),!d.grid&&!d.lined&&s.append(we("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let x=we("ol",{class:"tune-slot-list"}),w=Co(d),b=go(d);if((!i||!w.some(g=>g.id===i))&&(i=w[0]?.id??null),w.forEach((g,S)=>{let N={...p,id:g.id},V=it(g),F=we("li",{tabindex:"0","data-piece":g.id,"aria-label":V});"id"in t&&g.id===t.id&&F.classList.add("tune-slot-focus"),F.append(we("span",{class:"tune-slot-name"},V));let q=we("div",{class:"tune-piece-tools"});if(d.grid){if(g.id!==i){let xe=ko("Place",`Place ${V}`);xe.addEventListener("click",()=>{i=g.id,Ir=`${u}/${g.id}`,a()}),q.append(xe)}}else{let xe=ko("\u2191",`Move ${V} up`,S===0),M=ko("\u2193",`Move ${V} down`,S===w.length-1);xe.addEventListener("click",()=>m({t:"drop",piece:N,target:{kind:"insert",slot:p,index:S-1}},F)),M.addEventListener("click",()=>m({t:"drop",piece:N,target:{kind:"insert",slot:p,index:S+1}},F)),q.append(xe,M)}let Y=ko("Hide",`Hide ${V}`);Y.addEventListener("click",()=>m({t:"hide",piece:N},F));let me=ko("Take out",`Take out ${V}`);if(me.addEventListener("click",()=>m({t:"remove",piece:N},F)),q.append(Y,me),F.append(q),F.addEventListener("keydown",xe=>{if(xe.target!==F)return;let M=g.cell,z=null;if(!d.grid)xe.key==="ArrowUp"&&S>0&&(z={t:"drop",piece:N,target:{kind:"insert",slot:p,index:S-1}}),xe.key==="ArrowDown"&&S<w.length-1&&(z={t:"drop",piece:N,target:{kind:"insert",slot:p,index:S+1}});else if(M){let ee={ArrowLeft:{c:M.c-1},ArrowRight:{c:M.c+1},ArrowUp:{r:M.r-1},ArrowDown:{r:M.r+1}}[xe.key];ee&&(z={t:"drop",piece:N,target:{kind:"cell",slot:p,cell:{...M,...ee}}})}z&&(xe.preventDefault(),m(z,F,g.id))}),d.grid&&g.cell&&g.id===i){F.append(pb(N,g.cell,d.grid.cols,m));let xe=we("div",{class:"tune-row tune-slot-layer"},we("span",{},`Layer ${g.layer??0}`));for(let[ee,Z]of[["forward","Bring forward"],["backward","Send back"]]){let Q=ko(Z,`${Z}: ${V}`);Q.addEventListener("click",()=>m({t:"layer",piece:N,to:ee},xe,N.id)),xe.append(Q)}F.append(xe);let M=lt(g.entry),z=w.filter(ee=>ee!==g&&ee.cell&&En(ee.cell,g.cell)).map(ee=>lt(ee.entry));if(tm.test(M)?null:z.some(ee=>tm.test(ee))?g:null){let ee=we("div",{class:"tune-slot-advice",role:"note"},we("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),Z=c.blocks[M]?`${c.blocks[M]}@0`:null;if(Z&&r.shade){let Q=r.shaded?.(Z)??!1,Ve=ko(Q?"Shade added":"Add a shade behind the words","Add a shade behind the words",Q);Ve.addEventListener("click",()=>{r.shade(Z),Ir=`${u}/${g.id}`,a()}),ee.append(Ve)}F.append(ee)}}let Ne=typeof g.entry=="string"?r.facts?.[lt(g.entry)]:void 0;Ne&&F.append(ub(N,g.settings??{},Ne,m)),x.append(F)}),s.append(x),w.length||s.append(we("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),b.length){let g=we("div",{class:"tune-slot-held"},we("p",{class:"tune-slot-title"},"Hidden")),S=we("ul",{class:"tune-slot-list"});for(let N of b){let V={...p,id:N.id},F=it(N),q=we("li",{tabindex:"0","data-piece":N.id,"aria-label":`${F}, hidden. Press Enter to show it.`}),Y=()=>m({t:"show",piece:V},q,N.id),me=ko("Show",`Show ${F}`);me.addEventListener("click",Y),q.addEventListener("keydown",Ne=>{Ne.key==="Enter"&&Ne.target===q&&(Ne.preventDefault(),Y())}),q.append(we("span",{class:"tune-slot-name"},F),we("div",{class:"tune-piece-tools"},me)),S.append(q)}g.append(S),s.append(g)}if(o.spec().layout?.boxes[Ht(l.part,t.slot)]){let g=we("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),S=we("div",{},g);g.addEventListener("click",()=>m({t:"reset",slot:p},S)),s.append(S)}if(Ir?.startsWith(`${u}/`)){let g=Ir.slice(u.length+1);Ir=null,[...s.querySelectorAll("li[data-piece]")].find(S=>S.dataset.piece===g)?.focus()}};a()}function pb(e,t,o,n){let r=we("div",{class:"tune-cell"}),s={section:e.section,slot:e.slot},i=l=>({t:"drop",piece:e,target:{kind:"cell",slot:s,cell:{...t,...l}}}),a=[["Column",t.c,1,o-t.w+1,l=>i({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>i({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,p,d,u]of a){let h=we("div",{class:"tune-row tune-stepper"},we("span",{},l)),m=ko("\u2212",`${l} down`,c<=p),f=ko("+",`${l} up`,c>=d);m.addEventListener("click",()=>n(u(c-1),h,e.id)),f.addEventListener("click",()=>n(u(c+1),h,e.id)),h.append(m,we("output",{"aria-label":l},String(c)),f),r.append(h)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=we("div",{class:"tune-row"}),d=we("select",{"aria-label":c});d.append(we("option",{value:""},"Fill its cells"),...fo.map(u=>we("option",{value:u},db[u]))),d.value=t[l]??"",d.addEventListener("change",()=>n({t:"align",piece:e,[l]:d.value||void 0},p,e.id)),p.append(we("label",{},c),d),r.append(p)}return r}function ub(e,t,o,n){let r=we("details",{class:"tune-slot-piece"},we("summary",{},"Which facts show, and their words")),s=i=>{let a=structuredClone(t);i(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:e,settings:a.hide||a.labels?a:null},r)};for(let i of o){let a=we("div",{class:"tune-slot-fact"}),l=we("input",{type:"checkbox","aria-label":`Show ${i.label}`});l.checked=!t.hide?.includes(i.role),l.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(l.checked?p.delete(i.role):p.add(i.role),o.every(d=>p.has(d.role))){l.checked=!0;let d=r.querySelector(":scope > .tune-slot-error");d||r.append(d=we("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}s(d=>d.hide=o.map(u=>u.role).filter(u=>p.has(u)))});let c=we("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();s(d=>{let u={...d.labels??{}};p&&p!==i.label?u[i.role]=p:delete u[i.role],d.labels=u})}),a.append(l,c),r.append(a)}return r.append(we("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}var la="The layout's own",It=e=>`${e} px`,gn=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,ca=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],da=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],hc=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function rm(e,t){mb();let{el:o,row:n}=e,{now:r,set:s}=t,i=(M,z,X,ee,Z,Q,Ve,Me,je,re=!1)=>{let he=Math.min(Q,Math.max(Z,Math.round(ee/Ve)*Ve)),at=n(M,z,e.slider(Z,Q,Ve,X??he,Me,Dt=>{at.classList.remove("tune-unset"),s(Dr=>je(Dr,Dt))}));if(re&&at.querySelectorAll("wa-slider, input").forEach(Dt=>Dt.disabled=!0),X===void 0)at.classList.add("tune-unset");else if(!re){let Dt=o("button",{type:"button",class:"tune-link"},"Use the layout's own");Dt.addEventListener("click",()=>s(Dr=>je(Dr,void 0),!0)),at.append(Dt)}return at},a=(M,z,X,ee)=>n(M,z,e.checkbox(X,ee)),l=e.group("Fill",!1);e.color("Fill color",r.fill?.color,"",(M,z)=>M.fill=gn({...M.fill,color:z}));let c=r.fill?.layers??[],p=(M,z)=>M.fill=gn({...M.fill,layers:z.length?z:void 0});if(c.forEach((M,z)=>{let X=o("div",{class:"tune-layer-head"});X.append(o("strong",{},`Layer ${z+1}: ${M.kind==="gradient"?"gradient":"picture"}`));let ee=re=>()=>s(he=>{let at=[...he.fill?.layers??[]],[Dt]=at.splice(z,1);at.splice(re,0,Dt),p(he,at)},!0);for(let[re,he,at]of[["Up",z-1,z===0],["Down",z+1,z===c.length-1]]){let Dt=o("button",{type:"button",class:"tune-link"},re);Dt.disabled=at,Dt.addEventListener("click",ee(he)),X.append(Dt)}let Z=o("button",{type:"button",class:"tune-link"},"Remove");Z.addEventListener("click",()=>s(re=>p(re,(re.fill?.layers??[]).filter((he,at)=>at!==z)),!0)),X.append(Z),l.append(X);let Q=(re,he=!1)=>s(at=>re(at.fill.layers[z]),he);if(M.kind==="gradient"){e.gradient(l,M.gradient,(re,he)=>Q(at=>at.kind==="gradient"&&re(at.gradient),he));return}let Ve=o("input",{type:"url",class:"tune-text",placeholder:"https://",value:M.url,"aria-label":"Picture address"}),Me=o("p",{class:"tune-note"});Ve.addEventListener("change",()=>{let re=Ve.value.trim();Me.textContent=Ga(re)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",Ga(re)&&Q(he=>he.kind==="image"&&(he.url=re))}),n(l,"Picture address",Ve).append(Me);let je=typeof M.size=="string"?M.size:"pct";n(l,"Picture size",e.select([...Object.entries(Bd).map(([re,he])=>({value:re,label:he})),{value:"pct",label:"A size I pick"}],je,re=>Q(he=>he.kind==="image"&&(he.size=re==="pct"?{pct:100}:re),!0))),typeof M.size!="string"&&n(l,"Size",e.slider(10,400,5,M.size.pct,re=>`${re} %`,re=>Q(he=>he.kind==="image"&&(he.size={pct:re})))),n(l,"Across",e.slider(0,100,1,M.x,re=>`${re} %`,re=>Q(he=>he.kind==="image"&&(he.x=re)))),n(l,"Down",e.slider(0,100,1,M.y,re=>`${re} %`,re=>Q(he=>he.kind==="image"&&(he.y=re)))),n(l,"Repeat",e.select(Object.entries(Dd).map(([re,he])=>({value:re,label:he})),M.repeat,re=>Q(he=>he.kind==="image"&&(he.repeat=re)))),n(l,"Stays put while scrolling",e.checkbox(!!M.fixed,re=>Q(he=>he.kind==="image"&&(re?he.fixed=!0:delete he.fixed)))),n(l,"Picture strength",e.slider(0,100,5,Math.round((M.strength??1)*100),re=>`${re} %`,re=>Q(he=>he.kind==="image"&&(re>=100?delete he.strength:he.strength=re/100))))}),c.length<Fd){let M=o("div",{class:"tune-actions"}),z=(ee,Z)=>{let Q=o("button",{type:"button",class:"pv-btn"},ee);Q.addEventListener("click",()=>s(Ve=>p(Ve,[...Ve.fill?.layers??[],Z()]),!0)),M.append(Q)},X=t.roles;z("Add a gradient",()=>({kind:"gradient",gradient:{from:X.accent,to:X.surface,angle:135,shape:"linear",stops:[{color:X.accent,at:0},{color:X.surface,at:100}]}})),z("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),l.append(M),l.append(o("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=r.borders,h=!ca.some(([M])=>u?.[M])&&!t.memo.has(`split:border:${t.id}`),m=(M,z)=>{let X=u?.[M];n(d,z,e.select([{value:"",label:la},...Object.entries(ja).map(([ee,Z])=>({value:ee,label:Z}))],X?X.width===0?"none":X.style:"",ee=>s(Z=>{let Q={...Z.borders};ee?Q[M]=ee==="none"?{width:0,style:"none",color:"border"}:{width:Q[M]?.width||2,style:ee,color:Q[M]?.color??"border"}:delete Q[M],Z.borders=gn(Q)},!0))),X&&X.width>0&&(n(d,`${z} width`,e.slider(1,Id,1,X.width,It,ee=>s(Z=>Z.borders[M].width=ee))),e.color(`${z} color`,X.color,t.roles.border,(ee,Z)=>ee.borders[M].color=Z??"border"))};if(a(d,"Same on every side",h,M=>s(z=>{M?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let X=z.borders;if(X)if(M){let ee=X.all??ca.map(([Z])=>X[Z]).find(Boolean);z.borders=ee?{all:ee}:void 0}else X.all&&(z.borders=Object.fromEntries(ca.map(([ee])=>[ee,{...X.all}])))},!0)),h)m("all","Border");else for(let[M,z]of ca)m(M,`${z} border`);let f=r.outline;n(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(ja).filter(([M])=>M!=="none").map(([M,z])=>({value:M,label:z}))],f?.style??"",M=>s(z=>z.outline=M?{width:z.outline?.width??2,style:M,color:z.outline?.color??"accent",offset:z.outline?.offset??2}:void 0,!0))),f&&(n(d,"Outline width",e.slider(0,10,1,f.width,It,M=>s(z=>z.outline.width=M))),n(d,"Outline gap",e.slider(-10,20,1,f.offset,It,M=>s(z=>z.outline.offset=M))),e.color("Outline color",f.color,t.roles.accent,(M,z)=>M.outline.color=z??"accent"));let v=e.group("Corners",!1),x=r.corners,w=!da.some(([M])=>x?.[M]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);a(v,"Same on every corner",w,M=>s(z=>{if(M?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!z.corners)return;let X=z.corners??{},ee=X.all??da.map(([Z])=>X[Z]).find(Z=>Z!==void 0)??t.seen.radius;z.corners=M?{all:ee}:Object.fromEntries(da.map(([Z])=>[Z,X[Z]??ee]))},!0));let b=M=>(z,X)=>z.corners=gn({...z.corners,[M]:X});if(w)i(v,"Corners",x?.all,t.seen.radius,0,qa,1,It,b("all"));else for(let[M,z]of da)i(v,z,x?.[M],x?.all??t.seen.radius,0,qa,1,It,b(M));let g=e.group("Shadow",!1),S=r.shadows;if(n(g,"Shadow",e.select([{value:"",label:la},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],S===void 0?"":S.length?"own":"none",M=>s(z=>z.shadows=M===""?void 0:M==="none"?[]:z.shadows?.length?z.shadows:[nm()],!0))),(S??[]).forEach((M,z)=>{let X=(Me,je=!1)=>s(re=>Me(re.shadows[z]),je),ee=o("div",{class:"tune-layer-head"});ee.append(o("strong",{},`Shadow ${z+1}`));let Z=o("button",{type:"button",class:"tune-link"},"Remove");Z.addEventListener("click",()=>s(Me=>Me.shadows=Me.shadows.filter((je,re)=>re!==z),!0)),ee.append(Z),g.append(ee);let Q=n(g,"Where it falls",e.slider(0,359,1,M.angle,Me=>`${Me}\xB0`,Me=>{Ve.set(Me),X(je=>je.angle=Me)})),Ve=hb(o,M.angle,Me=>{let je=Q.querySelector("input.tune-num");je&&(je.value=String(Me));let re=Q.querySelector("wa-slider");re&&(re.value=Me),X(he=>he.angle=Me)});Q.prepend(Ve.node),n(g,"Distance",e.slider(0,60,1,M.distance,It,Me=>X(je=>je.distance=Me))),n(g,"Softness",e.slider(0,80,1,M.blur,It,Me=>X(je=>je.blur=Me))),n(g,"Spread",e.slider(-20,40,1,M.spread,It,Me=>X(je=>je.spread=Me))),n(g,"Strength",e.slider(0,100,1,Math.round(M.strength*100),Me=>`${Me} %`,Me=>X(je=>je.strength=Me/100))),e.color("Shadow color",M.color,"#000000",(Me,je)=>Me.shadows[z].color=je??{light:"#000000",dark:"#000000"}),n(g,"Inside the box",e.checkbox(!!M.inset,Me=>X(je=>Me?je.inset=!0:delete je.inset)))}),S?.length&&S.length<zd){let M=o("button",{type:"button",class:"pv-btn"},"Add another shadow");M.addEventListener("click",()=>s(z=>z.shadows=[...z.shadows??[],nm()],!0)),g.append(M)}let N=e.group("Spacing",!1),V=r.padding,F=!hc.some(([M])=>V?.[M]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);a(N,"Same room on every side",F,M=>s(z=>{if(M?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!z.padding)return;let X=z.padding??{};z.padding=M?{all:X.t??X.l??X.all??t.seen.padY}:{t:X.all??t.seen.padY,r:X.all??t.seen.padX,b:X.all??t.seen.padY,l:X.all??t.seen.padX}},!0));let q=M=>(z,X)=>z.padding=gn({...z.padding,[M]:X});if(F)i(N,"Room inside",V?.all,t.seen.padY,0,Ua,1,It,q("all"));else for(let[M,z]of hc)i(N,`Room inside, ${z.toLowerCase()}`,V?.[M],M==="l"||M==="r"?t.seen.padX:t.seen.padY,0,Ua,1,It,q(M));for(let[M,z]of hc)i(N,`Room outside, ${z.toLowerCase()}`,r.margin?.[M],0,0,Nd,1,It,(X,ee)=>X.margin=gn({...X.margin,[M]:ee}));let Y=e.group("Size",!1),me=r.box;if(t.framed){if(Y.append(o("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),me){let M=o("button",{type:"button",class:"tune-link"},"Clear the old size settings");M.addEventListener("click",()=>s(z=>delete z.box,!0)),Y.append(M)}}else{let M=Z=>Q=>{let Ve={...Q.box};Z(Ve),Q.box=gn(Ve)},z=me?.w;n(Y,"Width",e.select([{value:"",label:la},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],z===void 0?"":z==="auto"?"auto":"px"in z?"px":"pct",Z=>s(M(Q=>Q.w=Z===""?void 0:Z==="auto"?"auto":Z==="px"?{px:Math.max(Ho[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),z&&z!=="auto"&&"px"in z&&n(Y,"Width in pixels",e.slider(Ho[0],Qr,1,z.px,It,Z=>s(M(Q=>Q.w={px:Z})))),z&&z!=="auto"&&"pct"in z&&n(Y,"Share",e.slider(1,100,1,z.pct,Z=>`${Z} %`,Z=>s(M(Q=>Q.w={pct:Z}))));let X=me?.h,ee=e.select([{value:"",label:la},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],X===void 0?"":X==="auto"?"auto":"px",Z=>s(M(Q=>Q.h=Z===""?void 0:Z==="auto"?"auto":{px:120}),!0));ee.disabled=t.guarded,n(Y,"Height",ee),X&&X!=="auto"&&!t.guarded&&n(Y,"Height in pixels",e.slider(1,Qr,1,X.px,It,Z=>s(M(Q=>Q.h={px:Z})))),i(Y,"Least height",me?.minH,0,0,Qr,1,It,(Z,Q)=>M(Ve=>Ve.minH=Q)(Z)),i(Y,"Most width",me?.maxW,t.seen.width??600,Ho[0],Qr,1,It,(Z,Q)=>M(Ve=>Ve.maxW=Q)(Z)),Y.append(o("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let Ne=e.group("Effects",!1),xe=["blur","rotate"];for(let[M,z]of Object.entries(Hd)){let X=t.guarded&&xe.includes(M),ee=M==="brightness"||M==="contrast"||M==="saturate"?100:0;i(Ne,z.label,r.effects?.[M],ee,z.min,z.max,1,Z=>`${Z} ${z.unit}`,(Z,Q)=>Z.effects=gn({...Z.effects,[M]:Q}),X)}return t.guarded&&Ne.append(o("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),Ne}var nm=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function hb(e,t,o){let n=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),r=e("span",{class:"tune-dial-dot","aria-hidden":"true"});n.append(r);let s=t,i=l=>{s=(Math.round(l)%360+360)%360,n.setAttribute("aria-valuenow",String(s)),n.setAttribute("aria-valuetext",`${s} degrees`),r.style.transform=`rotate(${s}deg) translateX(14px)`};i(t);let a=l=>{let c=n.getBoundingClientRect();i(Math.atan2(l.clientY-(c.top+c.height/2),l.clientX-(c.left+c.width/2))*180/Math.PI),o(s)};return n.addEventListener("pointerdown",l=>{n.setPointerCapture(l.pointerId),a(l);let c=p=>a(p);n.addEventListener("pointermove",c),n.addEventListener("pointerup",()=>n.removeEventListener("pointermove",c),{once:!0})}),n.addEventListener("keydown",l=>{let c=l.shiftKey?15:5;if(l.key==="ArrowRight"||l.key==="ArrowUp")i(s+c);else if(l.key==="ArrowLeft"||l.key==="ArrowDown")i(s-c);else return;l.preventDefault(),o(s)}),{node:n,set:i}}var fb=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function mb(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=fb,document.head.append(e)}function pa(e){return e.split(/[:(]/)[0].trim()}var fc=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function gb(e,t,o){let n=fc(o);if(!n.length)return 0;let r=[fc(pa(t)),fc(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],s=0;for(let i of r){if(!i.length)continue;if(i.join(" ")===n.join(" "))return 1;let a=i.filter(l=>n.includes(l)).length;s=Math.max(s,a/Math.max(i.length,n.length))}return s}function sm(e,t,o={}){let n={},r=new Set;for(let[i,a]of Object.entries(o))i in e&&(n[i]=a,r.add(a));let s=[];for(let[i,a]of Object.entries(e))if(!(i in n||i.startsWith("field_")))for(let l of t){let c=gb(i,a.label,l.name);c>=.5&&s.push({role:i,id:l.id,s:c})}s.sort((i,a)=>a.s-i.s);for(let i of s)i.role in n||r.has(i.id)||(n[i.role]=i.id,r.add(i.id));return n}function im(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var bb={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function am(e,t){return Object.entries(e).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),s=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),i=n.label.indexOf(":"),a=r||i<0?"":n.label.slice(i+1).trim();return{role:o,name:s,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:bb[n.kind],field:r?Number(r[1]):t[o]??null}})}var zs=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function lm(e,t){let o=t.filter(s=>s.field!==null),n=t.filter(s=>s.field===null),r=s=>`<li><h3>${zs(s.name)}${s.field!==null?` <span class="num">field ${s.field}</span>`:""}</h3>${s.about?`<p>${zs(s.about)}</p>`:""}<p class="kind">${zs(s.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${zs(e)}: field sheet</title>
<style>
body { margin: 0 auto; max-width: 720px; padding: 24px 16px; font: 16px/1.55 system-ui, sans-serif; color: #1f2328; background: #fff; }
h1 { font-size: 1.6rem; margin: 0 0 8px; }
h2 { font-size: 1.2rem; margin: 28px 0 8px; }
h3 { font-size: 1.05rem; margin: 0 0 4px; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
li { border: 1px solid #d0d7de; border-radius: 8px; padding: 12px 14px; }
li p { margin: 0 0 4px; }
.num { font-weight: 400; color: #57606a; }
.kind { color: #57606a; }
.lead { color: #57606a; }
</style>
</head>
<body>
<h1>${zs(e)}: field sheet</h1>
<p class="lead">The custom profile fields this skin uses. Every field is optional: a field a member leaves blank hides on the board. Set up fields in your Admin CP, under Custom Profile Fields.</p>
${n.length?`<h2>Fields to make</h2>
<p>Your board has no field for these yet. Make each one, then put its number into the skin builder.</p>
<ul>
${n.map(r).join(`
`)}
</ul>`:""}
${o.length?`<h2>Fields already on your board</h2>
<p>The skin reads these field numbers.</p>
<ul>
${o.map(r).join(`
`)}
</ul>`:""}
${t.length?"":"<p>This skin uses no custom profile fields.</p>"}
</body>
</html>
`}var zt=4.5,cm=12,mc=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function bn(e,t,o){let n=o??e.tokens.themes[t];if(!n)return null;let r=e.tokens.panelOpacity[t];return{...n,panel:Lo(n.background,n.panel??n.surface,r.panel),card:Lo(n.background,n.card??n.surfaceAlt,r.card)}}function dm(e){let t=[],o=[...["light","dark"].map(n=>({label:n,name:n,roles:bn(e,n)})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,name:n.base,roles:bn(e,n.base,n.colors)}))];for(let{label:n,name:r,roles:s}of o){if(!s)continue;for(let[a,l]of mc){let c=ot(s[a],s[l]);c<zt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: ${a} on ${l} is ${c.toFixed(2)}:1, needs ${zt}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[r]:void 0;if(i){let a=Wt(i);a.forEach((l,c)=>{let p=c===0?"start":c===a.length-1?"end":`color ${c+1}`,d=ot(s.text,l.color);d<zt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: text on the gradient's ${p} ${p.startsWith("color")?"":"color "}is ${d.toFixed(2)}:1, needs ${zt}:1`.replace("  "," ")})})}for(let[a,l]of Object.entries(e.tokens.groupColors)){let c=typeof l=="string"?l:l[r];for(let p of["background","surface"]){let d=ot(c,s[p]);d<zt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: group ${a} color on ${p} is ${d.toFixed(2)}:1, needs ${zt}:1`})}}for(let a of e.tokens.prefixes){let l=ot(a.color,s.surface);l<zt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: prefix "${a.label}" on surface is ${l.toFixed(2)}:1, needs ${zt}:1`})}}return t.push(...wb(e)),t}function Fs(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=bn(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??Lo(n.border,n.text,.5):n[t]??null}function ua(e,t,o,n){let r=e.tokens.elements?.[t];if(!r||r.hide||!e.tokens.themes[o])return null;let s=r.fill?.layers??[],i=s.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),a=s.some(d=>d.kind==="image");if(!r.color&&!r.fill?.color&&!i.length&&!r.textGradient)return null;let l=a?[]:i.length?i.flatMap(d=>Wt(d).map(u=>u.color)):r.fill?.color?[Fs(e,r.fill.color,o)]:[],c=l.length&&l.every(Boolean)?l:n?.behind?[n.behind]:[];if(!c.length)return null;if(r.textGradient){let d=Wt(r.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>ot(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=r.color?Fs(e,r.color,o):n?.color||bn(e,o).text;return p?{ratio:Math.min(...c.map(d=>ot(p,d))),fg:p,bgs:c}:null}function wb(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let r=ua(e,n,o);r&&r.ratio<zt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${zt}:1`})}return t}function vb(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function pm(e){let t=vb(e);return t+1e-9<cm?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${cm}px`}]:[]}var yb=e=>({check:"copyright",severity:"hard",message:e});function xb(e,t,o){let n=Gn(e);if(n==="gradient"){let r=e.tokens.backdrop?.gradient?.[t];if(r)return Wt(r).map((s,i,a)=>({what:i===0?"the gradient's start":i===a.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:s.color}))}if(n==="photo"){let s=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:s,photo:!0}]}return[{what:"the page background",color:o}]}function um(e){let t=[],o=[...["light","dark"].map(n=>({label:n,base:n,own:void 0})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,base:n.base,own:n.colors}))];for(let{label:n,base:r,own:s}of o){let i=bn(e,r,s);if(!i)continue;let a=s??e.tokens.themes[r],l=e.tokens.panelOpacity[r].panel;for(let c of xb(e,r,a.background)){let p=Lo(c.color,a.panel??a.surface,l);for(let[d,u]of[["words",i.text],["links",i.link]]){let h=ot(u,p);if(h<zt){let m=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,f=`${n} theme: Jcink's copyright ${d} on ${m} are ${h.toFixed(2)}:1, need ${zt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${f}. Check it over the real photo`}:yb(f))}}}}return t}var fm=/^#[0-9a-f]{6}$/,kb=e=>fm.test(e);function ha(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),fm.test(t)?t:null}function hm(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,r=(t&255)/255,s=Math.max(o,n,r),i=s-Math.min(o,n,r),a=0;return i&&(s===o?a=(n-r)/i%6:s===n?a=(r-o)/i+2:a=(o-n)/i+4,a*=60,a<0&&(a+=360)),{h:a,s:s?i/s:0,v:s}}function fa(e,t,o){let n=r=>{let s=(r+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(s,4-s,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function Sb(e,t=7){let o=vr(e);return Array.from({length:t},(n,r)=>fi({...o,l:92-77*r/(t-1)}))}function Cb(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&kb(o)).slice(0,12):[]}catch{return[]}}var wt=(e,t={},o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return o!==void 0&&(n.textContent=o),n},ma=null;function Qn(e){let t=ha(e.value)??"#000000",o=hm(t),n=wt("div",{class:"cp"}),r=wt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),s=wt("span",{class:"cp-chip","aria-hidden":"true"}),i=wt("span",{class:"cp-code"});r.append(s,i);let a=wt("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,n.append(r,a);let l=wt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=wt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let p=wt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=wt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=wt("div",{class:"cp-tools"});u.append(d);let h=window.EyeDropper;if(h){let F=wt("button",{type:"button",class:"cp-small"},"Pick from screen");F.addEventListener("click",()=>{new h().open().then(q=>{let Y=ha(q.sRGBHex);Y&&g(Y)}).catch(()=>{})}),u.append(F)}let m=wt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),f=wt("div",{class:"cp-reuse"}),v=wt("p",{class:"cp-contrast","aria-live":"polite"}),x=wt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,p,u,wt("p",{class:"cp-head"},"Lighter and darker"),m,f,v,x);let w=(F,q)=>{let Y=wt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${q} ${F}`,"aria-label":`${q} ${F}`});return Y.style.background=F,F===t&&Y.setAttribute("aria-current","true"),Y.addEventListener("click",()=>g(F)),Y};function b(F=!1){s.style.background=t,i.textContent=t,r.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${fa(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),F||(p.value=String(Math.round(o.h))),document.activeElement!==d&&(d.value=t),m.replaceChildren(...Sb(t).map((Y,me)=>w(Y,me<3?"Lighter":me>3?"Darker":"Middle")));let q=e.against?.();if(q){let Y=ot(t,q.hex);v.textContent=`Against ${q.label}: ${Y.toFixed(1)} to 1. ${Y>=4.5?"Easy to read.":Y>=3?"Fine for big text only.":"Hard to read."}`,v.className=`cp-contrast ${Y>=4.5?"cp-ok":"cp-low"}`}else v.textContent=""}function g(F,q){t=F,o=q??hm(F),b(!!q),e.onInput(t)}function S(){f.replaceChildren();let F=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",Cb().map(q=>({label:"Mood color",hex:q}))]];for(let[q,Y]of F){let me=new Set,Ne=Y.flatMap(M=>{let z=ha(M.hex);return!z||me.has(z)?[]:(me.add(z),[{label:M.label,hex:z}])});if(!Ne.length)continue;let xe=wt("div",{class:"cp-swatches",role:"list","aria-label":q});xe.append(...Ne.map(M=>w(M.hex,M.label))),f.append(wt("p",{class:"cp-head"},q),xe)}}let N=F=>{let q=l.getBoundingClientRect(),Y=Math.min(1,Math.max(0,(F.clientX-q.left)/q.width)),me=1-Math.min(1,Math.max(0,(F.clientY-q.top)/q.height)),Ne={h:o.h,s:Y,v:me};g(fa(Ne.h,Y,me),Ne)};l.addEventListener("pointerdown",F=>{l.setPointerCapture(F.pointerId),N(F)}),l.addEventListener("pointermove",F=>{l.hasPointerCapture(F.pointerId)&&N(F)}),l.addEventListener("keydown",F=>{let q=F.shiftKey?.1:.02,Y={...o};if(F.key==="ArrowLeft")Y.s=Math.max(0,Y.s-q);else if(F.key==="ArrowRight")Y.s=Math.min(1,Y.s+q);else if(F.key==="ArrowUp")Y.v=Math.min(1,Y.v+q);else if(F.key==="ArrowDown")Y.v=Math.max(0,Y.v-q);else return;F.preventDefault(),g(fa(Y.h,Y.s,Y.v),Y)}),p.addEventListener("input",()=>{let F={...o,h:Number(p.value)};g(fa(F.h,F.s,F.v),F)}),d.addEventListener("input",()=>{let F=ha(d.value);d.setAttribute("aria-invalid",F?"false":"true"),F&&F!==t&&g(F)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let V=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),ma===V&&(ma=null)};return r.addEventListener("click",()=>{if(!a.hidden)return V();ma?.(),ma=V,S(),b(),a.hidden=!1,r.setAttribute("aria-expanded","true"),e.onOpen?.()}),x.addEventListener("click",()=>{V(),r.focus()}),a.addEventListener("keydown",F=>{F.key==="Escape"&&(V(),r.focus())}),b(),n}var er=(e,t,o)=>Math.max(t,Math.min(o,e));function tr(e,t,o){let n=vr(e);return fi({l:t(n.l),a:n.a*o,b:n.b*o})}function mm(e,t){let o=t==="dark",n=o?.8:.6,r=vr(e.background).l,s=o?er(100-r,6,16):er(100-r,92,97),i=p=>Math.abs(vr(p).l-r),a={...e};a.background=tr(e.background,()=>s,n);for(let p of["surface","panel"]){let d=e[p];d&&(a[p]=tr(d,()=>o?er(s+i(d)*1.2,s,26):er(s+i(d)*1.2,s,100),n))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(a[p]=tr(d,()=>o?er(s+i(d)*1.2,s+3,30):er(s-i(d)*.4,82,s-3),n))}let l=(p,d)=>u=>er(100-u,p,d);a.border=tr(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(a.borderStrong=tr(e.borderStrong,o?l(32,58):l(55,78),n)),a.text=tr(e.text,o?l(82,94):l(8,22),n),a.textMuted=tr(e.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(p=>!!p);return a.text=yr(a.text,c,7),a.textMuted=yr(a.textMuted,c,4.5),a.link=yr(e.link,c,4.5),a.accent=yr(e.accent,[a.background,a.surface],3),a.onAccent=yr(e.onAccent,[a.accent],4.5),a}var Eb={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},gc={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},or={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Lb={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},gm={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},So={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},bm=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],wm=["panel","card","borderStrong"],$b={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},Ab={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},Mb={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Tb={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},ga=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function T(e,t={},o){let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return o!==void 0&&(n.textContent=o),n}function Ye(e,t={},o){let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return o!==void 0&&(n.textContent=o),n}var Rb=0;function K(e,t,o){let n=T("div",{class:"tune-row"});n.dataset.find=t;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=t;else if(r)r.setAttribute("label",t);else{let s=`tune-${++Rb}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=s,n.append(T("label",{for:s},t))}return n.append(o),e.append(n),n}var bc="(max-width: 699px)",Ft="__none";function Se(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",r=Ye("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let i of n?e.slice(1):e)r.append(Ye("wa-option",{value:i.value||Ft},i.label));return(i=>{let a=i||(n?"":Ft);r.setAttribute("value",a),r.value=a})(t),r.addEventListener("change",()=>o(r.value===Ft?"":r.value)),r}function Je(e,t,o,n,r,s){let i=T("span",{class:"tune-slider"}),a=Ye("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=T("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=T("output",{}),p=(String(o).split(".")[1]??"").length,d=u=>{let h=r(u),m=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=m?m[1]:h};return l.value=String(n),d(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),d(u),s(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(p));l.value=String(h),a.value=h,d(h),s(h)}),i.append(a,l,c),i}function zr(e,t){let o=Ye("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function vm(e,t,o,n){let r=Ye("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return r.append(Ye("wa-icon",{name:e,label:t})),r.disabled=o,r.addEventListener("click",n),r}function Ns(e,t,o,n){let r=Ye("wa-details",{class:e,summary:t,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",s=>s.target===r&&n(!0)),r.addEventListener("wa-hide",s=>s.target===r&&n(!1))),r}function Bs(e,t,o,n){let r=T("div",{class:"tune-grad"}),s=T("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});s.style.background=Un({...t,shape:"linear",angle:90}),r.append(s);let i=(l,c)=>{l.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=Wt(l);l.from=p[0].color,l.to=p[p.length-1].color},a=Wt(t);if(a.forEach((l,c)=>{let p=T("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(T("span",{class:"tune-grad-name"},d),Qn({label:d,value:l.color,palette:n,onInput:h=>o(m=>{let f=Wt(m);f[c].color=h,i(m,f)})}));let u=Je(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>o(m=>{let f=Wt(m);f[c].at=h,i(m,f)}));if(u.classList.add("tune-grad-at"),p.append(u),a.length>2){let h=T("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),h.addEventListener("click",()=>o(m=>{let f=Wt(m);f.splice(c,1),i(m,f)},!0)),p.append(h)}r.append(p)}),a.length<bd){let l=T("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let p=Wt(c),d=0;for(let f=1;f<p.length;f++)p[f].at-p[f-1].at>p[d+1].at-p[d].at&&(d=f-1);let u=p[d],h=p[d+1],m=[1,3,5].map(f=>Math.round((parseInt(u.color.slice(f,f+2),16)+parseInt(h.color.slice(f,f+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${m.join("")}`,at:(u.at+h.at)/2}),i(c,p)},!0)),r.append(l)}K(r,"Shape",Se([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&K(r,t.shape==="conic"?"Starting angle":"Direction",Je(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(K(r,"Center, left to right",Je(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),K(r,"Center, top to bottom",Je(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(r)}function ym(e,t){let o={},n=new Set,r="skin",s="",i=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>sr());let c=matchMedia(bc);c.addEventListener("change",()=>sr());let p=null,d=null,u=null,h=null;function m(E,k,O,$){let L=`${r}:${k}`,_=n.has(L)||!a.has(r)&&!E.querySelector("wa-details.tune-group");_&&n.add(L);let j=Ns("tune-group",k,_,W=>W?n.add(L):n.delete(L));return $&&j.append(T("p",{class:"tune-also"},`Also changes: ${$}.`)),O&&j.append(T("p",{class:"tune-note"},O)),E.append(j),j}function f(E,k,O){let $=Ye("wa-select",{size:"small",value:E||Ft});k&&$.append(Ye("wa-option",{value:Ft},typeof k=="string"?k:"Same as body text"));let L=t.fonts.some(_=>_.fonts.includes(E??""));E&&!L&&$.append(Ye("wa-option",{value:E},E));for(let _ of t.fonts){$.append(T("small",{},_.label));for(let j of _.fonts)$.append(Ye("wa-option",{value:j},j))}return $.value=E||Ft,$.addEventListener("change",()=>O($.value===Ft?"":$.value)),$}let v=!1;function x(){if(v)return;v=!0;let E=t.fonts.flatMap($=>$.fonts),k=[...new Set(E.join(""))].join(""),O=document.createElement("link");O.rel="stylesheet",O.href=`https://fonts.googleapis.com/css2?${E.map($=>`family=${encodeURIComponent($).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(k)}&display=swap`,document.head.append(O)}function w(E,k,O){let $=T("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),L=Ye("wa-select",{size:"small",value:E.font||Ft,class:"tune-words-font","aria-label":"Font"});L.append(Ye("wa-option",{value:Ft},"The layout's font"));for(let le of t.fonts){L.append(T("small",{},le.label));for(let se of le.fonts){let _e=Ye("wa-option",{value:se},se);_e.style.fontFamily=`"${se}", system-ui, sans-serif`,L.append(_e)}}E.font&&!t.fonts.some(le=>le.fonts.includes(E.font))&&L.append(Ye("wa-option",{value:E.font},E.font)),L.value=E.font||Ft,E.font&&(L.style.fontFamily=`"${E.font}", system-ui, sans-serif`),L.addEventListener("wa-show",x),L.addEventListener("pointerenter",x,{once:!0}),L.addEventListener("focusin",x,{once:!0}),L.addEventListener("change",()=>O(le=>le.font=L.value===Ft?void 0:L.value,!0)),$.append(L);let _=T("div",{class:"tune-words-strip"}),j=(le,se,_e,tt)=>{let pt=Ye("wa-button",{size:"small",appearance:_e?"accent":"outlined",variant:_e?"brand":"neutral",class:"tune-icon-btn",title:se});return pt.setAttribute("aria-pressed",String(_e)),pt.append(Ye("wa-icon",{name:le,label:se})),pt.addEventListener("click",tt),pt},W=Ye("wa-button-group",{label:"Bold, italic, underline"}),P=(E.weight??k.weight)>=600;W.append(j("text-b","Bold",P,()=>O(le=>le.weight=P?400:700,!0)),j("text-italic","Italic",E.italic===!0,()=>O(le=>le.italic=E.italic?void 0:!0,!0)),j("text-underline","Underline",E.underline===!0,()=>O(le=>le.underline=E.underline?void 0:!0,!0))),_.append(W);let A=Ye("wa-select",{size:"small",value:E.case??Ft,class:"tune-words-case","aria-label":"Letters",title:"Letters"});A.append(Ye("wa-option",{value:Ft},"Aa"));for(let[le,se]of Object.entries(Ld))A.append(Ye("wa-option",{value:le},se));A.value=E.case??Ft,A.addEventListener("change",()=>O(le=>le.case=A.value===Ft?void 0:A.value,!0)),_.append(A);let H=Ye("wa-button-group",{label:"Line up"});for(let[le,se]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let _e=E.align===le;H.append(j(se,`Line up: ${$d[le]}`,_e,()=>O(tt=>tt.align=_e?void 0:le,!0)))}_.append(H);let U=E.size??(Math.round(k.size)||16),ne=T("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),J=T("output",{"aria-live":"polite"},`${U} px`);E.size===void 0&&J.classList.add("tune-unset-out");let ie=le=>O(se=>se.size=Math.min(Jr[1],Math.max(Jr[0],U+le)),!0);if(ne.append(vm("minus","Smaller text",U<=Jr[0],()=>ie(-1)),J,vm("plus","Bigger text",U>=Jr[1],()=>ie(1))),_.append(ne),$.append(_),E.size!==void 0||E.font||E.weight!==void 0||E.italic!==void 0||E.underline!==void 0||E.case||E.align){let le=T("button",{type:"button",class:"tune-link"},"Words back to the layout's own");le.addEventListener("click",()=>O(se=>{for(let _e of["size","font","weight","italic","underline","case","align"])delete se[_e]},!0)),$.append(le)}return $}function b(E,k){let O=T("section",{class:"tune-inspect","aria-label":"The element you picked"}),$=O,L={layout:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},_=n.has("insp-tab:style")||k.phone&&!n.has("insp-tab:layout")?"style":"layout",j=(I,B,te=L.style)=>{let ae=`insp:${I}`,pe=Ns("tune-inspect-group",I,n.has(ae)||B&&!n.has(`!${ae}`),Be=>{n.delete(Be?`!${ae}`:ae),n.add(Be?ae:`!${ae}`)});return te.append(pe),$=pe,pe},W=T("div",{class:"tune-inspect-head"}),P=k.name.indexOf(": "),A=T("div");A.append(T("h3",{},P>0?k.name.slice(0,P):k.name)),P>0&&A.append(T("p",{class:"tune-note tune-inspect-what"},k.name.slice(P+2))),W.append(A);let H=T("button",{type:"button",class:"pv-btn"},"Done");H.addEventListener("click",()=>t.pick?.(null)),W.append(H),$.append(W);let U=T("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[I,B]of[["layout","Layout"],["style","Style"]]){let te=T("button",{type:"button",role:"tab",id:`tune-tab-${I}`,"aria-controls":`tune-pane-${I}`,"aria-selected":String(I===_)},B);te.tabIndex=I===_?0:-1,te.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${I}`);for(let[ae,pe]of Object.entries(L))pe.hidden=ae!==I;for(let ae of U.querySelectorAll("[role=tab]")){let pe=ae===te;ae.setAttribute("aria-selected",String(pe)),ae.tabIndex=pe?0:-1}}),te.addEventListener("keydown",ae=>{if(ae.key!=="ArrowLeft"&&ae.key!=="ArrowRight")return;let pe=U.querySelector(`[role=tab]:not(#${te.id})`);pe.click(),pe.focus()}),U.append(te)}O.append(U);for(let[I,B]of Object.entries(L))B.setAttribute("aria-labelledby",`tune-tab-${I}`),B.hidden=I!==_,O.append(B);if($=L.layout,!k.phone&&k.piece){let[I,B,...te]=k.piece.split("/"),ae=te.join("/"),pe=t.parts.find(R=>R.id===t.spec().parts[I]?.part),Be=pe?.slots?.[B];if(!Be&&B===Ts&&pe){let R=T("div",{class:"tune-inspect-place"});R.append(T("p",{class:"tune-inspect-sub"},"Where it sits in the header")),em(R,{section:I,slot:B,id:ae},{spec:t.spec,dispatch:D=>t.dispatch(D)},t.lib,{shade:q,shaded:Y,headerImage:{get:()=>t.spec().images.header??"",set:D=>D&&!/^https:\/\/[^\s"'<>()]+$/.test(D)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(oe=>{D?oe.images.header=D:delete oe.images.header},!0),null)}}),L.layout.append(R)}if(Be){let R=T("div",{class:"tune-inspect-place"});R.append(T("p",{class:"tune-inspect-sub"},`Where it sits in ${Be.label.replace(/^The /,"the ")}`)),F(R,I,B,Be,ae);let D=T("button",{type:"button",class:"tune-link"},`Every piece in ${Be.label.replace(/^The /,"the ")}`);D.addEventListener("click",()=>{let ge=gm[I];ge&&(r=ge),n.add(`${r}:Layout`),sr(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),R.append(D);let oe=t.splitParts?.(k.piece)??[];if(oe.length){let ge=k.piece,be=T("button",{type:"button",class:"pv-btn"},"Split into pieces");be.addEventListener("click",()=>t.splitPiece?.(ge)),R.append(T("p",{class:"tune-note"},`Split it into ${oe.join(", ")}, so each moves on its own.`),be)}L.layout.append(R);let ue=io(t.spec(),t.lib).parts[t.spec().parts[I].part]?.slots[B]?.template,ze=Vo(I,ue??""),Qe=T("details",{class:"tune-inspect-layers",open:""});Qe.append(T("summary",{},"Layers")),dc(Qe,ze,{spec:t.spec,dispatch:ge=>t.dispatch(ge),select:ge=>ge&&t.selectPiece?.(ge),selected:()=>k.piece??null},io(t.spec(),t.lib)),L.layout.append(Qe)}}let ne=k.address,J=t.spec().tokens.elements?.[ne]??{},ie=t.theme(),le=t.spec().tokens.themes[ie],se=(I,B=!1)=>t.change(te=>{let ae=te.tokens.elements??={},pe=ae[ne]??={};I(pe);for(let Be of Object.keys(pe))pe[Be]===void 0&&delete pe[Be];Object.keys(pe).length||delete ae[ne],Object.keys(ae).length||delete te.tokens.elements},B),_e=I=>I===""?void 0:I;if(K(L.layout,"Hide it",zr(!!J.hide,I=>se(B=>B.hide=I||void 0))),k.phone&&(L.layout.append(T("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),k.piece)){let[I,B]=k.piece.split("/"),te=io(t.spec(),t.lib).parts[t.spec().parts[I]?.part??""]?.slots[B]?.template;if(te){let ae=T("details",{class:"tune-inspect-layers",open:""});ae.append(T("summary",{},"Layers")),dc(ae,Vo(I,te),{spec:t.spec,dispatch:pe=>t.dispatch(pe),select:pe=>pe&&t.selectPiece?.(pe),selected:()=>k.piece??null,phone:!0},io(t.spec(),t.lib)),L.layout.append(ae)}}let tt=(I,B,te,ae)=>{let pe=B===void 0?"":typeof B=="string"?B:"own";K($,I,Se([{value:"",label:"The layout's own"},...Object.entries(hr).map(([Be,R])=>({value:Be,label:R.label})),{value:"own",label:"A color of my own"}],pe,Be=>se(R=>{if(Be==="own"){let D=/^#[0-9a-f]{6}$/i.test(te)?te.toLowerCase():le.accent;ae(R,{light:D,dark:D})}else ae(R,_e(Be))},!0))),B&&typeof B!="string"&&K($,`${I}, ${ie} theme`,Qn({label:I,value:B[ie],palette:me,onInput:Be=>se(R=>ae(R,{...B,[ie]:Be}))}))};j("Colors",!1),k.now.words!==!1&&tt("Text color",J.color,k.now.color,(I,B)=>I.color=B),$.append(T("p",{class:"tune-note"},/ornament/i.test(k.name)?t.spec().tokens.ornament.family==="none"?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let pt=T("div",{class:"tune-warnings","aria-live":"polite"});$.append(pt),d=()=>{if(pt.textContent="",k.now.words===!1)return;let I=t.spec(),B=t.theme(),te=ua(I,ne,B,k.seen?.theme===B?k.seen:void 0);if(!te)return;let ae=te.ratio.toFixed(2);if(te.ratio>=zt){pt.append(T("p",{class:"tune-ok"},`Easy to read: ${ae} to 1.`));return}pt.append(T("p",{class:"tune-warn-head"},`This text may be hard to read: ${ae} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let pe=I.tokens.elements?.[ne]??{},Be=B==="light"?"dark":"light",R=(be,Xe)=>{let Oe=I.tokens.themes[Be]?Fs(I,be,Be):null;return B==="light"?{light:Xe,dark:Oe??Xe}:{light:Oe??Xe,dark:Xe}},D=T("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),oe=new Set,ue=(be,Xe,Oe,st)=>{if(!Xe||oe.has(be+Xe+Oe))return;oe.add(be+Xe+Oe);let At=T("button",{type:"button",class:"tune-choice"}),Qt=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Qt.style.color=Xe,Qt.style.background=Oe,At.append(Qt,T("span",{},be)),At.addEventListener("click",()=>se(st,!0)),D.append(At)},ze=te.bgs[0],Qe=te.bgs.every(be=>ot(be,"#000000")<ot(be,"#ffffff"));if(te.letters){pt.append(T("p",{class:"tune-note"},"The hardest part is the gradient color "+te.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[be,Xe,Oe]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",Qe?"#ffffff":"#000000",7]]){let st=Mn(te.fg,te.bgs,Xe,Oe);st&&ue(be,st,ze,At=>At.color=R(pe.color,st))}let ge=!pe.fill?.layers?.length&&pe.fill?.color?Fs(I,pe.fill.color,B):null;if(ge){let be=ot(te.fg,"#000000")<ot(te.fg,"#ffffff"),Xe=Mn(ge,[te.fg],be?"#ffffff":"#000000");Xe&&ue(be?"Lighter fill":"Darker fill",te.fg,Xe,Oe=>Oe.fill={...Oe.fill,color:R(pe.fill?.color,Xe)})}D.childElementCount&&(pt.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),pt.append(D))},d(),j("Words",!k.now.pic).hidden=k.now.words===!1,L.style.prepend($),$.append(w(J,k.now,se));let Vr=(I,B,te,ae,pe,Be,R)=>{let D=J[B]??Math.min(ae,Math.max(te,Math.round(Be/pe)*pe)),oe=K($,I,Je(te,ae,pe,D,R,ue=>{oe.classList.remove("tune-unset"),se(ze=>ze[B]=ue)}));if(J[B]===void 0)oe.classList.add("tune-unset");else{let ue=T("button",{type:"button",class:"tune-link"},"Use the layout's own");ue.addEventListener("click",()=>se(ze=>delete ze[B],!0)),oe.append(ue)}},jr=Ns("tune-inspect-group tune-more","More word settings",n.has("insp:more"),I=>I?n.add("insp:more"):n.delete("insp:more"));$.append(jr);let Wr=$;$=jr,K($,"Weight",Se([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(I=>({value:String(I),label:Eb[I]??String(I)}))],J.weight?String(J.weight):"",I=>se(B=>B.weight=I?Number(I):void 0))),Vr("Letter spacing","spacing",-2,20,.5,k.now.spacing,I=>`${I} px`),Vr("Line height","lineHeight",.8,3,.05,k.now.lineHeight||1.4,I=>`${I}\xD7`),$=Wr;let Ur=Ns("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(J.textGradient||J.stroke||J.textShadow),I=>I?n.add("insp:fx"):n.delete("insp:fx"));$.append(Ur),$=Ur,K($,"Gradient letters",zr(!!J.textGradient,I=>se(B=>{I?B.textGradient={from:le.accent,to:le.text,angle:90,shape:"linear",stops:[{color:le.accent,at:0},{color:le.text,at:100}]}:delete B.textGradient},!0))),J.textGradient&&($.append(T("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),Bs($,J.textGradient,(I,B)=>se(te=>I(te.textGradient),B),me));let vt=J.stroke?.width??0;if(K($,"Outline",Je(0,Md,.5,vt,I=>I?`${I} px`:"None",I=>se(B=>{I?B.stroke={width:I,color:B.stroke?.color??"text"}:delete B.stroke},!!I!=!!vt))),J.stroke&&tt("Outline color",J.stroke.color,le.text,(I,B)=>I.stroke={width:I.stroke?.width??1,color:B??"text"}),K($,"Text shadow",Se([{value:"",label:"None"},...Object.entries(Ad).map(([I,B])=>({value:I,label:B}))],J.textShadow??"",I=>se(B=>B.textShadow=_e(I)))),$=Wr,k.now.pic){if(j("Picture",!0),K($,"Shape",Se([{value:"",label:"The layout's own"},...Object.entries(Od).map(([I,B])=>({value:I,label:B}))],J.ratio??"",I=>se(B=>B.ratio=_e(I),!0))),!k.now.framed){let I=Math.round(Math.min(Ho[1],Math.max(Ho[0],k.now.width||200))),B=J.box?.w&&J.box.w!=="auto"&&"px"in J.box.w?J.box.w.px:void 0,te=K($,"Width",Je(Ho[0],Ho[1],1,B??I,ae=>`${ae} px`,ae=>{te.classList.remove("tune-unset"),se(pe=>pe.box={...pe.box,w:{px:ae}})}));if(B===void 0)te.classList.add("tune-unset");else{let ae=T("button",{type:"button",class:"tune-link"},"Use the layout's own");ae.addEventListener("click",()=>se(pe=>{let{w:Be,...R}=pe.box??{};pe.box=Object.keys(R).length?R:void 0},!0)),te.append(ae)}}K($,"What stays in view",Se([{value:"",label:"The layout's own"},...Object.entries(Pd).map(([I,B])=>({value:I,label:B}))],J.focus??"",I=>se(B=>B.focus=_e(I),!0))),$.append(T("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),L.style.prepend($)}if($=rm({el:T,row:K,select:Se,slider:Je,checkbox:zr,group:(I,B)=>j(I,B),color:(I,B,te,ae)=>tt(I,B,te,ae),gradient:(I,B,te)=>Bs(I,B,te,me)},{now:J,seen:{padX:k.now.padX,padY:k.now.padY,radius:k.now.radius,width:k.now.width},roles:{accent:le.accent,surface:le.surface,text:le.text,border:le.border},set:se,guarded:!!k.now.guard,framed:!!k.now.framed,memo:n,id:ne}),K($,"Edge shape",Se([{value:"",label:"Straight (the layout's own)"},...Object.entries(Td).map(([I,B])=>({value:I,label:B}))],J.edge?.shape??"",I=>se(B=>{I?B.edge={shape:I,side:B.edge?.side??"bottom",size:B.edge?.size??12}:delete B.edge},!0))),J.edge){let I=J.edge;K($,"Shaped side",Se(Object.entries(Rd).map(([B,te])=>({value:B,label:te})),I.side,B=>se(te=>te.edge={...I,side:B}))),K($,"Edge size",Je(Wa[0],Wa[1],1,I.size,B=>`${B} px`,B=>se(te=>te.edge={...te.edge,size:B}))),$.append(T("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}K($,"Texture",Se([{value:"",label:"None"},...Object.entries(_d).map(([I,B])=>({value:I,label:B}))],J.texture?.kind??"",I=>se(B=>{I?B.texture={kind:I,strength:B.texture?.strength??.12}:delete B.texture},!0))),J.texture&&K($,"Texture strength",Je(3,50,1,Math.round(J.texture.strength*100),I=>`${I} %`,I=>se(B=>B.texture={...B.texture,strength:I/100})));{let I=K($,"How solid",Je(10,100,5,Math.round((J.opacity??(k.now.opacity||1))*100),B=>`${B} %`,B=>{I.classList.remove("tune-unset"),se(te=>te.opacity=B/100)}));J.opacity===void 0&&I.classList.add("tune-unset")}let yn=T("div",{class:"tune-inspect-foot"});k.parents.length&&K(yn,"Pick the box around it",Se([{value:"",label:"Choose a bigger box\u2026"},...k.parents.map(I=>({value:I.address,label:I.name}))],"",I=>I&&t.pick?.(I))),L.layout.append(yn),O.append(T("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let ir=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");ir.disabled=!t.spec().tokens.elements?.[ne],ir.addEventListener("click",()=>t.change(I=>{delete I.tokens.elements?.[ne],I.tokens.elements&&!Object.keys(I.tokens.elements).length&&delete I.tokens.elements},!0)),O.append(ir),E.append(O)}function g(E,k,O,$){let L=[],_=mc.filter(([ie])=>ie===E).map(([,ie])=>ie),j=_.map(ie=>k[ie]),W=k[$[0]??_[0]],P=(ie,le,se,_e,tt)=>{!se||L.some(pt=>pt.role===le&&pt.color===se)||L.push({label:ie,role:le,color:se,fg:_e,bg:tt})},A=So[E].toLowerCase(),H=Mn(k[E],j,"#000000"),U=Mn(k[E],j,"#ffffff");P(`Darker ${A}`,E,H,H??"",W),P(`Lighter ${A}`,E,U,U??"",W);let ne=j.every(ie=>ot(ie,"#000000")<ot(ie,"#ffffff")),J=Mn(k[E],j,ne?"#ffffff":"#000000",7);P(`Extra clear ${A}`,E,J,J??"",W);for(let ie of $){if(ie==="panel"||ie==="card"||!O[ie])continue;let le=ot(k[E],"#000000")<ot(k[E],"#ffffff"),se=Mn(O[ie],[k[E]],le?"#ffffff":"#000000");P(`${le?"Lighter":"Darker"} ${So[ie].toLowerCase()}`,ie,se,k[E],se??"")}return L}function S(){let E=t.spec(),k=t.theme();if(d?.(),p){p.textContent="";let O=dm(E).filter($=>$.message.startsWith(`${k} theme`));if(!O.length)h=null,p.append(T("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(T("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let $=T("ul",{class:"tune-warn"}),L=bn(E,k),_=E.tokens.themes[k],j=new Map;for(let W of O){let P=W.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(P&&P[1]in So){let A=P[1];j.set(A,[...j.get(A)??[],P[2]]),$.append(T("li",{},`${So[A]} on ${So[P[2]].toLowerCase()}: ${P[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(P=W.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let A=P[1],H=T("li",{},`Text you styled yourself, on its fill: ${P[2]} to 1. `);if(t.pick){let U=T("button",{type:"button",class:"tune-link"},"Show it");U.addEventListener("click",()=>t.pick?.(A)),H.append(U)}$.append(H)}else $.append(T("li",{},W.message.replace(/^\w+ theme: /,"")))}p.append($),h&&!j.has(h)&&(h=null);for(let[W,P]of j){let A=T("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===W)},`Fix ${So[W].toLowerCase()}`);A.addEventListener("click",()=>{h=h===W?null:W,S()}),p.append(A)}if(h){let W=h,P=T("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${So[W].toLowerCase()}`});P.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let H of g(W,L,_,j.get(W))){let U=T("button",{type:"button",class:"tune-choice"}),ne=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");ne.style.color=H.fg,ne.style.background=H.bg,U.append(ne,T("span",{},H.label)),U.addEventListener("click",()=>{h=null,t.change(J=>{J.tokens.themes[k][H.role]=H.color},!0)}),P.append(U)}let A=T("button",{type:"button",class:"pv-btn"},"Keep my colors");A.addEventListener("click",()=>{h=null,S()}),P.append(A),p.append(P)}}}if(p){let O=um(E).filter($=>$.severity==="hard");if(O.length){let $=T("div",{class:"tune-copyright",role:"status"});$.append(T("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let L=T("ul");for(let _ of O)L.append(T("li",{},_.message.replace("Jcink's copyright ","")));$.append(L),p.prepend($)}}if(u){let O=pm(E);u.textContent=O.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!O.length}}let N;function V(E,k){let $=t.spec().parts[k],L="navigation.none",_=T("div",{class:"tune-part"});if(k==="navigation"&&t.parts.some(P=>P.id===L)){let P=$.part===L,A=T("label",{class:"tune-check"});A.append(zr(P,H=>t.change(U=>{if(H){N=U.parts.navigation;let ne=U.parts.navigation.modifiers.phonebar;U.parts.navigation={part:L,modifiers:ne===void 0?{}:{phonebar:ne}}}else U.parts.navigation=N??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),_.append(A)}let j=t.parts.filter(P=>P.section===k&&P.id!==L);$.part!==L&&K(_,gc[k],Se(j.map(P=>({value:P.id,label:P.name})),$.part,P=>t.change(A=>{let H=t.parts.find(_e=>_e.id===P)?.modifiers??{},U=Object.fromEntries(Object.entries(A.parts[k].modifiers).filter(([_e,tt])=>H[_e]?.values.includes(tt))),ne=A.parts[k].part;A.parts[k]={part:P,modifiers:U};let J=A.layout?.boxes??{},ie=`slot:${ne}/`,le=t.lib.parts[P]?.slots??{},se=[];for(let _e of Object.keys(J)){let tt=_e.startsWith(ie)?_e.slice(ie.length):null;tt===null||!(tt in le)||(J[Ht(P,tt)]=J[_e],se.push(Ht(P,tt)))}if(ai(A),qd(A,t.lib),se.length&&pi(A,t.lib).length)for(let _e of se)delete A.layout?.boxes[_e];A.layout&&ii(A.layout)&&delete A.layout},!0)));let W=t.parts.find(P=>P.id===$.part);for(let[P,A]of Object.entries(W?.modifiers??{})){let H=$.modifiers[P]??A.default;K(_,A.label,Se(A.values.map(U=>({value:String(U),label:Tb[String(U)]??ga(U)})),String(H),U=>t.change(ne=>{let J=A.values.find(ie=>String(ie)===U);ne.parts[k].modifiers[P]=J}))).classList.add("tune-sub")}for(let[P,A]of Object.entries(W?.slots??{}))F(_,k,P,A);E.append(_)}function F(E,k,O,$,L){om(E,L!==void 0?{section:k,slot:O,id:L}:{section:k,slot:O},{spec:t.spec,dispatch:j=>t.dispatch(j)},io(t.spec(),t.lib),{label:$.label,...$.facts?{facts:$.facts}:{},shade:q,shaded:Y})}function q(E){t.change(k=>{let O=k.tokens.elements??={};O[E]={...O[E],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function Y(E){return!!t.spec().tokens.elements?.[E]?.fill?.color}function me(){let E=t.spec().tokens.themes[t.theme()];return E?[...bm,...wm].flatMap(k=>E[k]?[{label:So[k],hex:E[k]}]:[]):[]}function Ne(E){let k=t.spec().tokens.toggle??{spot:"corner",look:"icon"},O=($,L=!1)=>t.change(_=>$(_.tokens.toggle??={spot:"corner",look:"icon"}),L);if(K(E,"Toggle sits",Se([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],k.spot,$=>O(L=>L.spot=$))).classList.add("tune-sub"),K(E,"Toggle shows",Se([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],k.look,$=>O(L=>L.look=$,!0))).classList.add("tune-sub"),k.look==="custom"){let $="An emoji, a word up to 12 letters, or an image address that starts with https://",L=T("p",{class:"tune-note"},$);for(let[_,j]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let W=T("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:_==="light"?"\u{1F319}":"\u2600\uFE0F"});W.value=k.custom?.[_]??"",W.addEventListener("change",()=>{let P=W.value.trim();if(P&&!pd(P)){L.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}L.textContent=$,O(A=>{A.custom??={},P?A.custom[_]=P:delete A.custom[_]})}),K(E,j,W).classList.add("tune-sub")}E.append(L)}E.append(T("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function xe(E,k){if(c.matches)return;let O=m(E,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let $ of k)V(O,$)}function M(E,k,O){let $=t.spec().tokens.typography,L=m(E,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",O);for(let _ of k)K(L,qc[_],f($.spotFonts?.[_],"Keep the skin's font",j=>t.change(W=>{let P=W.tokens.typography,A={...P.spotFonts??{}};j?A[_]=j:delete A[_],Object.keys(A).length?P.spotFonts=A:delete P.spotFonts})))}function z(E,k){let O=t.spec().tokens.shape,$=m(E,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let L of k){$.append(T("p",{class:"tune-sub-head"},Kc[L]));let _=O.corners?.[L]??{},j=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let W of Ws){let P=K($,Yc[W],Je(0,Zc,1,_[W]??O.radiusPx,A=>`${A}px`,A=>t.change(H=>{let U=H.tokens.shape.corners??={};(U[L]??={})[W]=A})));P.classList.add("tune-corner"),_[W]===void 0&&P.classList.add("tune-unset"),P.querySelector(".tune-slider").addEventListener("input",()=>{P.classList.remove("tune-unset"),j.disabled=!1})}j.disabled=!O.corners?.[L],j.addEventListener("click",()=>t.change(W=>{let P=W.tokens.shape.corners;P&&(delete P[L],Object.keys(P).length||delete W.tokens.shape.corners)},!0)),$.append(j)}}function X(E,k,O){let $=t.spec(),L=m(E,k==="small"?"Small pictures":nd[k],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,O),_=$.tokens.avatars?.[k]??{},j=(A,H)=>t.change(U=>{let ne=U.tokens.avatars??={},J=ne[k]??={};H?J[A]=H:delete J[A],Object.keys(J).length||delete ne[k],Object.keys(ne).length||delete U.tokens.avatars},!0),W=A=>[{value:"",label:"The layout's own"},...Object.entries(A).map(([H,U])=>({value:H,label:U}))];K(L,"Shape",Se(W(rd),_.shape??"",A=>j("shape",A))),K(L,"Frame",Se(W(sd),_.frame??"",A=>j("frame",A))),K(L,"Frame color",Se(W(id),_.frameColor??"",A=>j("frameColor",A))),K(L,"Keep in view",Se(W(ad),_.focus??"",A=>j("focus",A)));let P=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");P.disabled=!$.tokens.avatars?.[k],P.addEventListener("click",()=>t.change(A=>{A.tokens.avatars&&(delete A.tokens.avatars[k],Object.keys(A.tokens.avatars).length||delete A.tokens.avatars)},!0)),L.append(P)}function ee(E,k){let O=t.spec(),$=xd[k];if(!$.parts.includes(O.parts[$.section].part))return;let L=m(E,vd[k],k==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),_=O.tokens.covers?.[k],j=O.tokens.themes[O.tokens.themes.light?"light":"dark"],W=k==="header"?kd:[...wd],P=(A,H=!1)=>t.change(U=>A(U.tokens.covers[k]),H);if(K(L,"Fill",Se([{value:"",label:"The layout's own"},...W.map(A=>({value:A,label:yd[A]}))],_?.fill??"",A=>t.change(H=>{let U=H.tokens.covers??={};if(!A)delete U[k];else{let ne=U[k]??{fill:A};ne.fill=A,A==="color"&&(ne.color??=j.accent),A==="gradient"&&(ne.gradient??={from:j.accent,to:j.background,angle:180,shape:"linear",stops:[{color:j.accent,at:0},{color:j.background,at:100}]}),U[k]=ne}Object.keys(U).length||delete H.tokens.covers},!0))),!!_){if(_.fill==="image"){let A=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});A.value=_.image??"";let H="Upload it to your board's File Manager, then paste its address.",U=T("p",{class:"tune-note"},H);A.addEventListener("change",()=>{let ne=A.value.trim();if(ne&&!/^https:\/\/[^\s"'<>()]+$/.test(ne))return void(U.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");U.textContent=H,P(J=>{ne?J.image=ne:delete J.image},!0)}),K(L,"Picture address",A),L.append(U)}if(_.fill==="field"&&L.append(T("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),_.fill==="group"&&L.append(T("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),_.fill==="color"&&K(L,"Color",Qn({label:"Cover color",value:_.color??j.accent,palette:me,onInput:A=>P(H=>H.color=A)})),_.fill==="gradient"&&_.gradient&&Bs(L,_.gradient,(A,H)=>P(U=>A(U.gradient),H),me),_.fill==="blur"||_.fill==="field"||_.fill==="image"){let A=_.blur??(_.fill==="image"?0:24);K(L,"Blur",Je(0,40,1,A,H=>H?`${H}px`:"Sharp",H=>P(U=>U.blur=H)))}}}let Z={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Q(E,k,O,$="Ornaments"){let L=t.spec().tokens.ornament,_=m(E,$,"");if(L.family==="none"){_.append(T("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let j=L.places??Pr(L),W=A=>t.change(H=>{let U=structuredClone(H.tokens.ornament.places??Pr(H.tokens.ornament));A(U),H.tokens.ornament.places=U}),P=(A,H,U)=>{let ne=T("label",{class:"tune-check"});ne.append(zr(H,U),document.createTextNode(A)),_.append(ne)};for(let A of k)P(Z[A],j[A],H=>W(U=>U[A]=H));for(let A of O)P(`Corners on ${Mb[A].toLowerCase()}`,j.corners.includes(A),H=>W(U=>{U.corners=H?[...new Set([...U.corners,A])]:U.corners.filter(ne=>ne!==A)}))}function Ve(E){let k=t.spec(),O=t.theme(),$=m(E,"Board name","Your own words."),L=T("input",{type:"text",maxlength:"80"});L.value=k.board.name,L.addEventListener("input",()=>t.change(R=>R.board.name=L.value.trim()||"Your Board")),K($,"Name",L);let _=T("input",{type:"text",maxlength:"160"});_.value=k.board.tagline,_.addEventListener("input",()=>t.change(R=>R.board.tagline=_.value.trim())),K($,"Tagline",_);let j=m(E,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),W=k.tokens.themes,P=W.light&&W.dark?"both":W.light?"light":"dark";K(j,"This skin has",Se([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],P,R=>t.change(D=>{let oe=D.tokens.themes;for(let ue of["light","dark"]){let ze=ue==="light"?"dark":"light",Qe=R==="both"||R===ue;Qe&&!oe[ue]&&(oe[ue]=o[ue]??mm(oe[ze],ue)),!Qe&&oe[ue]&&(o[ue]=oe[ue],delete oe[ue])}oe[oe.defaultTheme]||(oe.defaultTheme=oe.light?"light":"dark")},!0))),P==="both"&&(K(j,"First theme",Se([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],W.defaultTheme,R=>t.change(D=>D.tokens.themes.defaultTheme=R))),Ne(j)),j.append(T("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let A=k.tokens.themes.extra??[],H=t.extra?.()??null,U=m(E,"Extra themes",`Up to ${Ba} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(A.forEach((R,D)=>{let oe=T("input",{type:"text",maxlength:String(dd),"aria-label":`Name of extra theme ${D+1}`});oe.value=R.name,oe.addEventListener("change",()=>{let ge=oe.value.replace(/[<>]/g,"").trim();ge&&ge!==R.name&&t.change(be=>be.tokens.themes.extra[D].name=ge,!0)}),K(U,`Theme ${D+1} name`,oe),K(U,"Built on",Se([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],R.base,ge=>t.change(be=>be.tokens.themes.extra[D].base=ge,!0)));let ue=T("div",{class:"tune-row tune-add"}),ze=T("button",{type:"button",class:"pv-btn"},H===D+1?"On screen":"View this theme");ze.setAttribute("aria-pressed",String(H===D+1)),ze.addEventListener("click",()=>t.viewExtra?.(H===D+1?null:D+1));let Qe=T("button",{type:"button",class:"pv-btn"},"Remove");Qe.addEventListener("click",()=>{H&&t.viewExtra?.(null),t.change(ge=>{ge.tokens.themes.extra.splice(D,1),ge.tokens.themes.extra.length||delete ge.tokens.themes.extra},!0)}),ue.append(ze,Qe),U.append(ue)}),A.length<Ba){let R=T("button",{type:"button",class:"pv-btn"},"Add a theme");R.addEventListener("click",()=>{let oe=A.length+1;t.change(ue=>{let ze=ue.tokens.themes,Qe=ze[O]?O:ze.defaultTheme;(ze.extra??=[]).push({name:`Theme ${oe+2}`,base:Qe,colors:JSON.parse(JSON.stringify(ze[Qe]))})},!0),t.viewExtra?.(oe)});let D=T("div",{class:"tune-row tune-add"});D.append(R),U.append(D)}P!=="both"&&A.length&&Ne(U);let ne=H?A[H-1]:void 0,J=R=>ne?R.tokens.themes.extra[H-1].colors:R.tokens.themes[O],ie=m(E,`Colors (${ne?ne.name:O} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),le=J(k),se=T("div",{class:"tune-colors"});for(let R of[...bm,...wm.filter(D=>le[D])]){let D=$b[R],oe=Qn({label:So[R],value:le[R],onInput:ue=>t.change(ze=>J(ze)[R]=ue),onOpen:()=>t.showColor?.(J(t.spec())[R],Ab[R]??"fill"),palette:me,against:()=>{let ue=D&&J(t.spec())[D];return ue?{label:So[D].toLowerCase(),hex:ue}:void 0}});K(se,So[R],oe)}ie.append(se),p=T("div",{class:"tune-warnings","aria-live":"polite"}),ie.append(p);let _e={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},tt={};try{let R=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let D of R.board?.groups??[])Number.isInteger(D.id)&&D.id>0&&D.id<1e3&&(tt[String(D.id)]=typeof D.name=="string"?D.name.slice(0,40):"")}catch{}let pt=m(E,`Member group colors (${O} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[R,D]of Object.entries(k.tokens.groupColors).sort((oe,ue)=>Number(oe[0])-Number(ue[0]))){let oe=Qn({label:`Group ${R}`,value:typeof D=="string"?D:D[O],onInput:ge=>t.change(be=>{let Xe=be.tokens.groupColors[R],Oe=typeof Xe=="string"?{light:Xe,dark:Xe}:{...Xe};Oe[O]=ge,be.tokens.groupColors[R]=Oe}),onOpen:()=>{let ge=t.spec().tokens.groupColors[R];ge&&t.showColor?.(typeof ge=="string"?ge:ge[O],"text")},palette:me,against:()=>({label:"panels",hex:t.spec().tokens.themes[O].surface})}),ue=tt[R]||_e[R],ze=K(pt,ue?`Group ${R} (${ue})`:`Group ${R}`,oe),Qe=T("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${R}`},"Remove");Qe.addEventListener("click",()=>t.change(ge=>delete ge.tokens.groupColors[R],!0)),ze.classList.add("tune-gc"),ze.append(Qe)}let Vr=T("div",{class:"tune-row tune-add"}),jr=T("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),Wr=T("button",{type:"button",class:"pv-btn"},"Add a group");Wr.addEventListener("click",()=>{let R=String(Math.trunc(Number(jr.value)));if(!/^[1-9]\d{0,2}$/.test(R)||R in k.tokens.groupColors)return;let D=k.tokens.themes[O].link;t.change(oe=>oe.tokens.groupColors[R]=D,!0)}),Vr.append(jr,Wr),pt.append(Vr);let Ur=Object.keys(tt).filter(R=>!(R in k.tokens.groupColors));if(Ur.length){let R=T("div",{class:"tune-row tune-add"});R.append(T("span",{class:"tune-note"},"From your brief:"));for(let D of Ur){let oe=T("button",{type:"button",class:"pv-btn"},tt[D]?`Add ${tt[D]} (${D})`:`Add group ${D}`);oe.addEventListener("click",()=>t.change(ue=>ue.tokens.groupColors[D]=k.tokens.themes[O].link,!0)),R.append(oe)}pt.append(R)}let vt=m(E,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${O} theme.`),yn=Gn(k);if(K(vt,"Behind the page",Se([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],yn,R=>t.change(D=>{let oe=D.tokens.backdrop??={kind:"plain"};if(oe.kind=R,R==="gradient"&&!oe.gradient){let ue=ze=>{let Qe=D.tokens.themes[ze]??D.tokens.themes[ze==="light"?"dark":"light"];return{from:Qe.background,to:Qe.surfaceAlt,angle:180,shape:"linear"}};oe.gradient={light:ue("light"),dark:ue("dark")}}},!0))),yn==="photo"||yn==="plain"&&k.tokens.backdrop?.kind!=="plain"){let R=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});R.value=k.images.background?.startsWith("blob:")?"":k.images.background??"";let D="Upload it to your board's File Manager, then paste its address.",oe=T("p",{class:"tune-note"},D);R.addEventListener("change",()=>{let ge=R.value.trim();if(ge&&!/^https:\/\/[^\s"'<>()]+$/.test(ge)){oe.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}oe.textContent=D,t.change(be=>{ge?be.images.background=ge:delete be.images.background,be.tokens.backdrop&&(be.tokens.backdrop.kind="photo")},!0)}),K(vt,"Background photo",R),vt.append(oe);let ue=T("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});ue.addEventListener("change",()=>{let ge=ue.files?.[0];ge&&t.change(be=>{be.images.background?.startsWith("blob:")&&URL.revokeObjectURL(be.images.background),be.images.background=URL.createObjectURL(ge),be.tokens.backdrop&&(be.tokens.backdrop.kind="photo")},!0)});let ze=T("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");ze.append(ue);let Qe=T("div",{class:"tune-row"});if(Qe.append(ze),vt.append(Qe),k.images.background?.startsWith("blob:")&&vt.append(T("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),k.images.background){let ge=k.tokens.backgroundDim[O];K(vt,"Photo brightness",Je(.1,1.5,.05,ge.brightness,Oe=>`${Math.round(Oe*100)}%`,Oe=>t.change(st=>st.tokens.backgroundDim[O].brightness=Oe))),K(vt,"Photo color",Je(0,2,.05,ge.saturation,Oe=>Oe===0?"Gray":`${Math.round(Oe*100)}%`,Oe=>t.change(st=>st.tokens.backgroundDim[O].saturation=Oe)));let be=k.tokens.backdrop?.overlay?.[O],Xe=k.tokens.themes[O];if(K(vt,`Over the photo (${O} theme)`,Se([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],be?be.gradient?"gradient":"color":"none",Oe=>t.change(st=>{let At=st.tokens.backdrop??={kind:"photo"},Qt=At.overlay??={};if(Oe==="none")delete Qt[O];else{let Ra=Qt[O]??{color:Xe.background,strength:.4};Oe==="gradient"?Ra.gradient??={from:Xe.background,to:Xe.text,angle:180,shape:"linear",stops:[{color:Xe.background,at:0},{color:Xe.text,at:100}]}:delete Ra.gradient,Qt[O]=Ra}Object.keys(Qt).length||delete At.overlay},!0))),be){let Oe=(st,At=!1)=>t.change(Qt=>st(Qt.tokens.backdrop.overlay[O]),At);be.gradient?Bs(vt,be.gradient,(st,At)=>Oe(Qt=>st(Qt.gradient),At),me):K(vt,"Overlay color",Qn({label:"Overlay color",value:be.color,palette:me,onInput:st=>Oe(At=>At.color=st)})),K(vt,"How strongly it covers the photo",Je(0,1,.05,be.strength,st=>`${Math.round(st*100)}%`,st=>Oe(At=>At.strength=st)))}}}yn==="gradient"&&Bs(vt,k.tokens.backdrop.gradient[O],(R,D)=>t.change(oe=>R(oe.tokens.backdrop.gradient[O]),D),me);let ir=k.tokens.panelOpacity[O];K(vt,"Cards",Je(0,1,.05,ir.card,R=>`${Math.round(R*100)}% solid`,R=>t.change(D=>D.tokens.panelOpacity[O].card=R))),K(vt,"Large panels",Je(0,1,.05,ir.panel,R=>`${Math.round(R*100)}% solid`,R=>t.change(D=>D.tokens.panelOpacity[O].panel=R))),vt.append(T("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let I=k.tokens.typography,B=m(E,"Fonts and sizes","Each area can also give single spots a font of their own.");K(B,"Headings",f(I.headingFont,!1,R=>t.change(D=>D.tokens.typography.headingFont=R))),K(B,"Body text",f(I.bodyFont,!1,R=>t.change(D=>D.tokens.typography.bodyFont=R))),K(B,"Labels and buttons",f(I.labelFont,!0,R=>t.change(D=>{R?D.tokens.typography.labelFont=R:delete D.tokens.typography.labelFont}))),K(B,"Text size",Je(13,20,.5,I.baseSizePx,R=>`${R}px`,R=>t.change(D=>D.tokens.typography.baseSizePx=R))),K(B,"Step between sizes",Je(1.1,1.4,.01,I.scaleRatio,R=>R.toFixed(2),R=>t.change(D=>D.tokens.typography.scaleRatio=R))),K(B,"Text size button",zr(k.tokens.extras.fontSizeToggle,R=>t.change(D=>D.tokens.extras.fontSizeToggle=R))),B.append(T("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),K(B,"Jcink copyright notice",Se(ed.map(R=>({value:R,label:td[R]})),I.copyrightSize??"jcink",R=>t.change(D=>{R==="jcink"?delete D.tokens.typography.copyrightSize:D.tokens.typography.copyrightSize=R}))),u=T("p",{class:"tune-warn-head",role:"status"}),B.append(u);let te=k.tokens.shape,ae=m(E,"Shape and spacing","Each area can also shape the corners of its own boxes.");K(ae,"Corner roundness",Je(0,32,1,te.radiusPx,R=>`${R}px`,R=>t.change(D=>D.tokens.shape.radiusPx=R))),K(ae,"Border width",Je(0,4,.5,te.borderWidthPx,R=>`${R}px`,R=>t.change(D=>D.tokens.shape.borderWidthPx=R))),K(ae,"Shadows",Se(["none","soft","strong"].map(R=>({value:R,label:ga(R)})),te.shadow,R=>t.change(D=>D.tokens.shape.shadow=R))),K(ae,"Spacing",Se([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],te.density,R=>t.change(D=>D.tokens.shape.density=R))),K(ae,"Page width",Se(Jc.map(R=>({value:R,label:Qc[R]})),te.pageWidth??"boxed",R=>t.change(D=>{R==="boxed"?delete D.tokens.shape.pageWidth:D.tokens.shape.pageWidth=R})));let pe=k.tokens.ornament,Be=m(E,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(K(Be,"Style",Se(Xl.map(R=>({value:R,label:R==="deco"?"Art Deco":ga(R)})),pe.family,R=>t.change(D=>{D.tokens.ornament.family=R,R!=="none"&&D.tokens.ornament.amount<=0&&!D.tokens.ornament.places&&(D.tokens.ornament.amount=.3)},!0))),pe.family!=="none"){K(Be,"Detail",Je(0,1,.05,pe.ornate??.5,oe=>oe<.34?"Plain":oe<.67?"Medium":"Ornate",oe=>t.change(ue=>ue.tokens.ornament.ornate=oe)));let R=T("button",{type:"button",class:"pv-btn"},"Try another design");R.addEventListener("click",()=>t.change(oe=>oe.tokens.ornament.seed=(oe.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let D=T("div",{class:"tune-row"});D.append(R),Be.append(D)}Q(E,["headings","marks"],[],"Ornaments on every heading"),Me(E),je(E)}function Me(E){let k=Object.entries(t.fieldRoles?.()??{}).filter(([P])=>!P.startsWith("field_"));if(!k.length)return;let O=t.spec(),$=im(),L=m(E,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),_=(P,A)=>t.change(H=>{A?H.fields[P]=A:delete H.fields[P]},!0);if($.length){let P=T("button",{type:"button",class:"pv-btn"},"Match my fields by name"),A=T("p",{class:"tune-note",role:"status"});P.addEventListener("click",()=>{let U=sm(Object.fromEntries(k),$);t.change(ne=>{for(let[J]of k)delete ne.fields[J];Object.assign(ne.fields,U)},!0),A.textContent=`Matched ${Object.keys(U).length} of ${k.length} spots. Check each one below.`});let H=T("div",{class:"tune-row"});H.append(P),L.append(H,A)}else{let P=T("p",{class:"tune-note"}),A=T("a",{href:"/skin-builder/brief/"},"your brief");P.append("List your board's fields in ",A," to pick them by name. Or type each field's number from your Admin CP."),L.append(P)}for(let[P,A]of k){let H=O.fields[P],U;if($.length){let J=[{value:"",label:"Not on my board"},...$.map(ie=>({value:String(ie.id),label:ie.name?`Field ${ie.id}: ${ie.name}`:`Field ${ie.id}`}))];H&&!$.some(ie=>ie.id===H)&&J.push({value:String(H),label:`Field ${H}`}),U=Se(J,H?String(H):"",ie=>_(P,ie?Number(ie):null))}else{let J=T("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});J.value=H?String(H):"",J.addEventListener("change",()=>{let ie=Math.trunc(Number(J.value));_(P,J.value.trim()&&ie>=1&&ie<=999?ie:null)}),U=J}let ne=K(L,pa(A.label),U);A.label!==pa(A.label)&&(ne.title=A.label)}let j=T("button",{type:"button",class:"pv-btn"},"Download field sheet");j.addEventListener("click",()=>{let P=t.spec(),A=lm(P.skinName,am(t.fieldRoles?.()??{},P.fields)),H=T("a",{href:URL.createObjectURL(new Blob([A],{type:"text/html"})),download:`${P.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(H),H.click(),H.remove(),setTimeout(()=>URL.revokeObjectURL(H.href),1e3)});let W=T("div",{class:"tune-row"});W.append(j),L.append(W)}function je(E){let k=t.spec().tokens.buttons??{},O=m(E,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),$=(L,_,j=!1)=>t.change(W=>{let P=W.tokens.buttons??={},A=P[L]??{show:"words"};_(A),A.show==="words"&&!A.words&&!A.emoji?delete P[L]:P[L]=A,Object.keys(P).length||delete W.tokens.buttons},j);for(let[L,_]of[["large","Topic and forum buttons"],["small","Post buttons"]]){O.append(T("p",{class:"tune-subhead"},_));for(let j of Us.filter(W=>kn[W].size===L)){let W=k[j],P=kn[j].label;K(O,P,Se(Object.keys(Da).map(H=>({value:H,label:Da[H]})),W?.show??"words",H=>$(j,U=>U.show=H,!0)));let A=W?.show??"words";if(A!=="emoji"){let H=T("input",{type:"text",maxlength:String(ud),placeholder:P});H.value=W?.words??"",H.addEventListener("change",()=>{let U=H.value.trim().replace(/[<>]/g,"");H.value=U,$(j,ne=>{U&&U!==P?ne.words=U:delete ne.words})}),K(O,"Words",H).classList.add("tune-sub")}if(A!=="words"){let H=T("p",{class:"tune-note"}),U=T("input",{type:"text",maxlength:"12",spellcheck:"false"});U.value=W?.emoji??"",U.addEventListener("change",()=>{let J=U.value.trim();if(J&&!Gs(J)){H.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}H.textContent=J?"":"Add an emoji. Until then the button shows its words.",$(j,ie=>{J?ie.emoji=J:delete ie.emoji})}),W?.emoji||(H.textContent="Add an emoji. Until then the button shows its words.");let ne=K(O,"Emoji",U);ne.classList.add("tune-sub"),H.id=`${U.id}-note`,U.setAttribute("aria-describedby",H.id),ne.after(H)}}}}function re(E){let k=t.spec().tokens.menuIcons,O=m(E,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(K(O,"Menu links show",Se([{value:"",label:"Words only (the layout's own)"},...Object.entries(ld).map(([L,_])=>({value:L,label:_}))],k?.show??"",L=>t.change(_=>{L?_.tokens.menuIcons={..._.tokens.menuIcons??{tile:"none"},show:L}:delete _.tokens.menuIcons},!0))),!k)return;K(O,"Tile",Se(Object.entries(cd).map(([L,_])=>({value:L,label:_})),k.tile,L=>t.change(_=>_.tokens.menuIcons.tile=L)));let $=k.size??(k.show==="icons"?20:16);K(O,"Icon size",Je(Na[0],Na[1],1,$,L=>`${L} px`,L=>t.change(_=>_.tokens.menuIcons.size=L)))}function he(E){xe(E,["header","navigation"]),M(E,["board","nav"]),re(E),z(E,["header","navigation"]),ee(E,"header"),Q(E,["header"],[])}function at(E){let k=t.spec().tokens.forumImages;xe(E,["index","boardStats"]),M(E,["category","forum"],"forum titles on the Topic list too");let O=m(E,"Forum images","Admins paste an image into each forum's description.");K(O,"Style",Se([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],k.style,L=>t.change(_=>_.tokens.forumImages.style=L))),K(O,"Shape",Se([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],k.shape,L=>t.change(_=>_.tokens.forumImages.shape=L))),!!t.parts.find(L=>L.id===t.spec().parts.index.part)?.slots?.row?.grid?O.append(T("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):K(O,"Where it sits",Se([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],k.place??"auto",L=>t.change(_=>_.tokens.forumImages.place=L))),K(O,"Keep in view",Se(["top","center","bottom"].map(L=>({value:L,label:ga(L)})),k.focus,L=>t.change(_=>_.tokens.forumImages.focus=L))),z(E,["category","forum","stats"]),X(E,"small","Header and menu, Topic list, Posts"),Q(E,[],["forums","stats"])}function Dt(E){xe(E,["topicList"]),M(E,["topic"]),z(E,["topic"]),Q(E,[],["topics"])}function Dr(E){xe(E,["postRow"]),M(E,["postname","posttext"]),z(E,["post","miniprofile"]),X(E,"post"),ee(E,"post"),Q(E,["posts"],["posts"])}function cg(E){xe(E,["profile"]),M(E,["profilename"]),z(E,["profile"]),X(E,"profile"),ee(E,"profile"),Q(E,[],["profile"])}function dg(E){xe(E,["memberList"]),M(E,["membername"]),z(E,["member"]),X(E,"member"),Q(E,[],["members"])}let Ma={skin:Ve,header:he,index:at,topics:Dt,posts:Dr,profile:cg,members:dg};function sr(){let E=e.scrollTop,k=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let O=()=>{e.scrollTop=E,Math.abs(window.scrollY-k)>1&&window.scrollTo(window.scrollX,k)};requestAnimationFrame(()=>{O(),requestAnimationFrame(()=>{O(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let $=T("div",{class:"tune-head"});$.append(T("h2",{},"Fine-tune")),e.append($),e.append(ug());let L=t.picked?.();if(L&&L.address!==s){s=L.address;let _=(L.piece??L.address).split(/[.@/]/)[0],j=gm[_];j&&j!==r&&(r=j,i.add(j))}if(L||(s=""),L&&b(e,L),c.matches&&e.append(T("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),l.matches){let _=Ye("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),j=T("div");for(let[W,P]of Object.entries(or)){_.append(Ye("wa-tab",{slot:"nav",panel:W},P));let A=Ye("wa-tab-panel",{name:W});W===r&&(j=T("div",{class:"tune-area",id:"tune-area","data-area":W}),A.append(j)),_.append(A)}_.addEventListener("wa-tab-show",W=>{let P=W.detail?.name;!P||P===r||!(P in or)||(r=P,Ta(P),setTimeout(()=>{sr(),e.querySelector(`wa-tab[panel="${P}"]`)?.focus()}))}),e.append(_),Ma[r](j),a.add(r)}else for(let[_,j]of Object.entries(or)){let W=Ns("tune-area-fold",j,i.has(_),H=>{H?(i.add(_),Ta(_)):i.delete(_)});W.setAttribute("appearance","outlined");let P=T("div",{class:"tune-area","data-area":_});W.append(P),e.append(W);let A=r;r=_,Ma[_](P),a.add(_),r=A}S()}let Hr=[],Qo="",pg={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Nc(E){for(let k=E.previousElementSibling;k;k=k.previousElementSibling)if(k.classList.contains("tune-sub-head"))return`${k.textContent}: ${E.dataset.find}`.trim();return(E.dataset.find??"").trim()}function Bc(){let E={open:new Set(n),area:r,warnBox:p,floorBox:u},k=[];for(let O of Object.keys(or)){let $=T("div");r=O;try{Ma[O]($)}catch{continue}for(let L of $.querySelectorAll("wa-details.tune-group")){let _=L.getAttribute("summary")??"";k.push({area:O,group:_,label:""});for(let j of L.querySelectorAll(".tune-row[data-find]")){let W=Nc(j);W&&!k.some(P=>P.area===O&&P.group===_&&P.label===W)&&k.push({area:O,group:_,label:W})}}}n.clear();for(let O of E.open)n.add(O);r=E.area,p=E.warnBox,u=E.floorBox,Hr=k}function Dc(E){let k=E.toLowerCase().split(/\s+/).filter(Boolean).map($=>pg[$]??$);if(!k.length)return[];let O=Hr.map($=>{let L=`${$.label} ${$.group} ${or[$.area]}`.toLowerCase();if(!k.every(j=>L.includes(j)))return null;let _=($.label||$.group).toLowerCase();return{f:$,score:k.every(j=>_.includes(j))?$.label?1:0:2}}).filter($=>!!$);return O.sort(($,L)=>$.score-L.score),O.slice(0,12).map($=>$.f)}function Hc(E){r=E.area,i.add(E.area),n.add(`${E.area}:${E.group}`),Qo="",Ta(E.area),sr(),setTimeout(()=>{let k=[...e.querySelectorAll(`.tune-area[data-area="${E.area}"] wa-details.tune-group`)].find($=>$.getAttribute("summary")===E.group);if(!k)return;k.open=!0;let O=E.label&&[...k.querySelectorAll(".tune-row[data-find]")].find($=>Nc($)===E.label)||k;O.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),O.classList.add("tune-found"),setTimeout(()=>O.classList.remove("tune-found"),2400),O.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function ug(){let E=T("div",{class:"tune-search",role:"search"}),k=T("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});k.value=Qo;let O=T("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),$=()=>{if(O.textContent="",!Qo.trim())return;let L=Dc(Qo);if(!L.length){O.append(T("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let _ of L){let j=T("button",{type:"button",class:"tune-search-hit"});j.append(T("span",{class:"tune-search-name"},_.label||_.group),T("span",{class:"tune-search-where"},_.label?`${or[_.area]} \u203A ${_.group}`:or[_.area])),j.addEventListener("click",()=>Hc(_)),j.addEventListener("keydown",W=>{let P=[...O.querySelectorAll(".tune-search-hit")],A=P.indexOf(j);if(W.key==="ArrowDown")(P[A+1]??P[0])?.focus();else if(W.key==="ArrowUp")(A===0?k:P[A-1])?.focus();else if(W.key==="Escape")k.focus();else return;W.preventDefault()}),O.append(j)}};return k.addEventListener("focus",()=>{Hr=[],setTimeout(()=>{Hr.length||Bc(),$()})}),k.addEventListener("input",()=>{Qo=k.value,Hr.length||Bc(),$()}),k.addEventListener("keydown",L=>{if(L.key==="Enter"){let _=Dc(Qo)[0];_&&Hc(_),L.preventDefault()}else L.key==="ArrowDown"?(O.querySelector(".tune-search-hit")?.focus(),L.preventDefault()):L.key==="Escape"&&Qo&&(Qo="",k.value="",$(),L.preventDefault())}),E.append(k,O),E}function Ta(E){let k=Lb[E];k&&t.showPage?.(k)}return{refresh:S,redraw:sr}}var _b="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Ob=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(_b)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Pb=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function xm(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Pb(o)}<\/script>`;return e.replace("</head>",()=>`${Ob}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var nr=e=>!!e&&typeof e=="object"&&!Array.isArray(e),wc={light:"#000000",dark:"#000000"},Ib={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:wc,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:wc,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:wc,strength:.25,inset:!0}]},zb={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function Fb(e){let t={};for(let[o,n]of Object.entries(e))switch(o){case"background":e.gradient||(t.fill?t.fill.color=n:t.fill={color:n});break;case"gradient":t.fill={...nr(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:n}]};break;case"padX":t.padding={...nr(t.padding)?t.padding:{},l:n,r:n};break;case"padY":t.padding={...nr(t.padding)?t.padding:{},t:n,b:n};break;case"border":{if(!nr(n))break;let{sides:r,...s}=n;t.borders={[zb[String(r)]??"all"]:s};break}case"radius":t.corners={all:n};break;case"width":t.box={w:{px:n}};break;case"shadow":t.shadows=structuredClone(Ib[String(n)]??[]);break;default:t[o]=n}return t}function km(e){let t=nr(e.tokens)?e.tokens:void 0;!t||!nr(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([o,n])=>[o,nr(n)?Fb(n):n])))}var Ds=2,Nb=3;var Sm=5,Jt={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},rr=class extends Error{},Ke=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Bb=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Cm=e=>uo.includes(e),Mm=e=>fo.includes(e)?e:void 0;function Tm(e,t){if(!Ke(e))throw new rr("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3&&o!==4&&o!==5)throw typeof o=="number"&&o>Sm?new rr(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new rr(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),r=new Set,s=d=>(o!==4&&o!==5&&km(d),d.specVersion=Sm,{spec:d,notes:[...r]});if(o===3||o===4||o===5){if(Hb(n,t)){let d=Ke(n.layout)?n.layout:null,u=d?.canvases;d&&delete d.canvases,Db(n),Am(n,t,r),vc(n),u!==void 0&&Ke(n.layout)&&(n.layout.canvases=u)}return ai(n),s(n)}if(o===2)return Am(n,t,r),vc(n),s(Lm(n));let i=Ke(n.parts)?n.parts:{},a={},l=t.migrations.filter(d=>d.version<=Ds);for(let d of et){let u=i[d];if(!Ke(u))continue;let h=t.parts[u.part];for(let m of l)Vb(u,m.slotRenames[u.part]??{},m.oldDefaults[u.part]??{},h,r);a[d]=jb(u,h,r)}for(let d of Em(a,t).values()){let u=0;for(let h of d){let m=a[h.section]?.slots?.[h.slot];if(m)for(let f of[...m.pieces,...m.held??[]])Fe(f.entry)||(f.id=`c${++u}`)}}for(let d of l){for(let u of et){let h=a[u];if(h){for(let[m,f]of Object.entries(d.retired[h.part]??{}))if(m in h.modifiers){if(h.modifiers[m]===!1){let v=t.parts[h.part];for(let[x,w]of Object.entries(v?.slots??{})){let b=h.slots?.[x]??Eo(w);if(!b.pieces.some(S=>S.id===f)&&!b.held?.some(S=>S.id===f))continue;let g={...b,pieces:b.pieces.filter(S=>S.id!==f)};b.held&&(g.held=b.held.filter(S=>S.id!==f)),yc(h,x,w,g)}r.add(Jt.retired)}delete h.modifiers[m]}}}Rm(n,d.addressRenames)}for(let d of Em(a,t).values()){let u=new Map;for(let m of d)for(let f of m.def.default)u.set(f,(u.get(f)??0)+1);let h=new Map;for(let m of d){let f=a[m.section],v=g=>{if(!Fe(g.entry))return!0;let S=(h.get(g.id)??0)+1;return h.set(g.id,S),S<=Math.max(1,u.get(g.id)??0)?!0:(r.add(Jt.dropped),!1)},x=m.arrangement,w=x.pieces.filter(v),b=x.held?.filter(v);(w.length!==x.pieces.length||b?.length!==x.held?.length)&&yc(f,m.slot,m.def,{...x,pieces:w,...b?{held:b}:{}})}}for(let d of et)a[d]&&(i[d]=a[d]);let c=n.moves;if(Ke(c))for(let d of Object.values(c))Ke(d)&&Array.isArray(d.order)&&r.add(Jt.order),Ke(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(Jt.elementNudges);delete n.moves;let p=n.tokens;if(Ke(p)&&"positions"in p){let d=p.positions;Ke(d)&&Object.keys(d).length&&r.add(Jt.positions),delete p.positions}return n.specVersion=Ds,n.libraryVersion=t.version,vc(n),s(Lm(n))}function Em(e,t){let o=new Map;for(let n of et){let r=e[n],s=r&&t.parts[r.part];if(!(!r||!s))for(let[i,a]of Object.entries(s.slots)){let l=a.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${a.template}`,c=o.get(l)??[];c.push({section:n,slot:i,def:a,arrangement:r.slots?.[i]??Eo(a)}),o.set(l,c)}}return o}function vc(e){let t=Ke(e.parts)?e.parts:{},o=Ke(e.layout)&&Ke(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t))if(Ke(r)){for(let[s,i]of Object.entries(r.slots??{})){let a=i.held??[],l=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=a.map(({cell:u,...h})=>{let m={...h,hidden:!0};return i.grid&&l<We&&(m.cell={c:1,w:i.grid.cols,r:++l,h:1}),m}),{held:p,...d}=i;o[Ht(r.part,s)]={...d,pieces:[...i.pieces,...c]}}delete r.slots}let n=Ke(e.layout)?e.layout.page:void 0;Object.keys(o).length||n?e.layout={boxes:o,...n?{page:n}:{}}:delete e.layout,e.specVersion=Nb}function Db(e){let t=Ke(e.parts)?e.parts:{},o=Ke(e.layout)&&Ke(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t)){if(!Ke(r))continue;let s=`slot:${r.part}/`;for(let[i,a]of Object.entries(o)){if(!i.startsWith(s))continue;let l=a.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(r.slots??={})[i.slice(s.length)]={...a,pieces:a.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let n=Ke(e.layout)?e.layout.page:void 0;n?e.layout={boxes:{},page:n}:delete e.layout,e.specVersion=Ds}function Hb(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:Ds;return t.migrations.some(n=>n.version>o)}function Lm(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function Vb(e,t,o,n,r){let s=new Map;for(let[i,a]of Object.entries(t))s.set(a,[...s.get(a)??[],i]);for(let[i,a]of s)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],p=d=>{if(Fe(d)&&c.includes(d))return r.add(Jt.dropped);c.push(d)};for(let d of a)for(let u of e.slots?.[d]??o[d]??[])p(u);if(!e.slots?.[i]){let d=new Set(a.flatMap(u=>o[u]??[]));(n?.slots[i]?.default??[]).forEach((u,h)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,Rt)}for(let c of a)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&r.add(Jt.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function jb(e,t,o){let n={part:e.part,modifiers:{...Ke(e.modifiers)?e.modifiers:{}}},r=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let s of r){let i=t?.slots[s];if(!i){(e.slots?.[s]?.length||e.grid?.[s]?.held?.length)&&o.add(Jt.dropped);continue}yc(n,s,i,Wb(i,e.slots?.[s],e.layout?.[s],e.grid?.[s],e.pieces?.[s],o))}return n}function yc(e,t,o,n){if(Bb(n,Eo(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function Wb(e,t,o,n,r,s){let i=[],a=new Set;(t??e.default).forEach((f,v)=>{let x=lt(f);if(!(e.kinds.includes(x)&&(Fe(f)?!Cm(x)&&!a.has(x):Cm(x))))return s.add(Jt.dropped);Fe(f)&&a.add(x),i.push({piece:$m({id:Fe(f)?x:"c0",entry:structuredClone(f)},r),index:v})}),o?.nudge&&Object.values(o.nudge).some(f=>Array.isArray(f)&&(f[0]||f[1]))&&s.add(Jt.nudges);let c=i.slice(0,Rt),p=(n?.held??[]).map(f=>f.entry).filter(f=>{let v=f!==void 0&&e.kinds.includes(lt(f))&&(!Fe(f)||!a.has(f));return v?Fe(f)&&a.add(f):s.add(Jt.dropped),v}).map(f=>$m({id:Fe(f)?f:"c0",entry:structuredClone(f)},r)).slice(0,Math.max(0,Rt-c.length)),d=e.grid??(n?Cn:void 0);if(d){let f={...fr(d)};return n&&(n.cols&&(f.cols=n.cols),n.rows&&(f.rows=n.rows),n.gapX!==void 0&&(f.gapX=n.gapX),n.gapY!==void 0&&(f.gapY=n.gapY),n.rowMin!==void 0&&(f.rowMin=n.rowMin)),{pieces:si(c.map(x=>x.piece),f.cols,d.place,(x,w)=>n?.cells?.[c[w].index]),grid:f,...p.length?{held:p}:{}}}p.length&&s.add(Jt.dropped);let u=Ub(c,o);if(u.every(f=>f.items.length===1&&!f.align))return{pieces:c.map(f=>f.piece)};let h=[],m=0;for(let f of u)for(let v=0;v<f.items.length;v+=12){let x=f.items.slice(v,v+12);m+=1;let w=x.length,b=Math.floor(12/w),g=1;x.forEach((S,N)=>{let V=N===w-1?13-g:b,F={c:g,w:V,r:m,h:1},q=f.align==="between"?N===0?"start":N===w-1?"end":"center":Mm(f.align);q&&(F.x=q),h.push({...S,cell:F}),g+=V})}return{pieces:h,grid:fr(Cn)}}function $m(e,t){let o=Fe(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function Ub(e,t){let o=[],n=0;return e.forEach(({piece:r,index:s},i)=>{let a=t?.row?.[s];for(i>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,s)=>{let i=t?.align?.[String(s)];(i==="between"||Mm(i))&&(r.align=i)}),o.filter(r=>r.items.length)}function Rm(e,t){let o=e.tokens;if(!Ke(o)||!Ke(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,s])=>[t[r]??r,s]))}function Am(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:Ds,r=t.migrations.filter(i=>i.version>n);if(!r.length)return;let s=Ke(e.parts)?e.parts:{};for(let i of r){for(let a of Object.values(s))if(Ke(a)){for(let[l,c]of Object.entries(i.slotRenames[a.part]??{})){let p=a.slots?.[l];if(p)if(delete a.slots[l],a.slots[c]){let d=a.slots[c],u=new Set([...d.pieces,...d.held??[]].map(m=>m.id)),h=[...p.pieces,...p.held??[]].filter(m=>!u.has(m.id)).map(({cell:m,...f})=>f);h.length<p.pieces.length+(p.held?.length??0)&&o.add(Jt.dropped),d.grid?d.held=[...d.held??[],...h].slice(0,Rt):d.pieces=[...d.pieces,...h].slice(0,Rt)}else a.slots[c]=p}for(let[l,c]of Object.entries(i.retired[a.part]??{}))if(!(!Ke(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let p of Object.values(a.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete a.modifiers[l]}}Rm(e,i.addressRenames)}e.libraryVersion=t.version}var ba=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var wa=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new ba;spec(){return this.current}dispatch(t){let o=cc(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}amend(t){let o=cc(this.current,t,this.lib);!o.ok||JSON.stringify(o.spec)===JSON.stringify(this.current)||(this.current=o.spec,this.onChange(this.current,"edit"))}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var Kb=["index","forum","topic","profile","members"],va=class extends Error{},Lt=()=>{throw new va},Et=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Lt(),Ct=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:Lt(),Sc=e=>typeof e=="number"&&Number.isFinite(e)?e:Lt(),xc=e=>typeof e=="boolean"?e:Lt(),Nt=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:Lt(),zo=(e,t)=>t.includes(e)?e:Lt();function Cc(e){let t=Et(e);return{section:zo(t.section,et),slot:Nt(t.slot,40,/^[\w-]+$/)}}function wn(e){let t=Et(e),o=Nt(t.id,200);return!ni.test(o)&&!mr.test(o)&&!mo.test(o)&&!Ae(o)&&Lt(),{...Cc(t),id:o}}function Yb(e){let t=Et(e);return t.piece!==void 0?{piece:wn(t.piece)}:{address:Nt(t.address,200,Va)}}var ya=Math.max(Do,ho);function Om(e){let t=Et(e),o={c:Ct(t.c,1,ya),w:Ct(t.w,1,ya),r:Ct(t.r,1,We),h:Ct(t.h,1,We)};return t.x!==void 0&&(o.x=zo(t.x,fo)),t.y!==void 0&&(o.y=zo(t.y,fo)),o}function Pm(e){let t=Nt(e,200);return!ni.test(t)&&!mr.test(t)&&!mo.test(t)&&!Ae(t)&&Lt(),t}function Im(e){let t=Et(e);return(!Array.isArray(t.cells)||t.cells.length>Rt)&&Lt(),{rows:Ct(t.rows,1,We),cells:t.cells.map(o=>({id:Pm(Et(o).id),cell:Om(Et(o).cell)}))}}function kc(e){let t=Et(e);return t.kind==="insert"?{kind:"insert",slot:Cc(t.slot),index:Ct(t.index,0,Rt)}:t.kind==="cell"?{kind:"cell",slot:Cc(t.slot),cell:Om(t.cell),...t.fine!==void 0?{fine:Im(t.fine)}:{}}:Lt()}function Zb(e){let t=Et(e);if(t.t==="addBox")return{t:"addBox",region:zo(t.region,eo),index:Ct(t.index,0,qr.length+8)};let o=typeof t.container=="string"&&Ia(t.container)?t.container:Lt();switch(t.t){case"removeBox":return Pa.test(o)?{t:"removeBox",container:o}:Lt();case"region":return{t:"region",container:o,region:zo(t.region,eo),index:Ct(t.index,0,qr.length+8)};case"size":{if(t.size===null)return{t:"size",container:o,size:null};let n=Et(t.size),r={};return n.width!==void 0&&(r.width=n.width==="full"?"full":{px:Ct(Et(n.width).px,200,2e3)}),n.align!==void 0&&(r.align=zo(n.align,["start","center","end"])),n.minHeight!==void 0&&(r.minHeight=Ct(n.minHeight,0,800)),{t:"size",container:o,size:r}}}return Lt()}function Jb(e){let t=Et(e),o={a:Nt(t.a,200,Va),tag:Nt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=Nt(t.text,200)),t.fg!==void 0&&(o.fg=Nt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Lt(),o.bg=t.bg.map(n=>Nt(n,200))),t.theme!==void 0&&(o.theme=zo(t.theme,["light","dark"])),t.now!==void 0){let n=Et(t.now);Object.keys(n).length>30&&Lt(),o.now=Object.fromEntries(Object.entries(n).map(([r,s])=>[Nt(r,30,/^\w+$/),typeof s=="number"?Sc(s):Nt(s,80)]))}return o}function zm(e){try{let t=Et(e),o=Ct(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:wn(t.piece),target:kc(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:kc(t.target)};case"dropEl":return{t:"dropEl",gen:o,el:Nt(t.el,200,ri),target:kc(t.target)};case"hideEl":return{t:"hideEl",gen:o,el:Nt(t.el,200,ri)};case"page":return{t:"page",gen:o,edit:Zb(t.edit)};case"resize":return{t:"resize",gen:o,piece:wn(t.piece),c:Ct(t.c,1,ya),r:Ct(t.r,1,We),w:Ct(t.w,1,ya),h:Ct(t.h,1,We),...t.fine!==void 0?{fine:Im(t.fine)}:{}};case"remove":return{t:"remove",gen:o,piece:wn(t.piece)};case"copy":return{t:"copy",gen:o,piece:wn(t.piece)};case"layer":return{t:"layer",gen:o,piece:wn(t.piece),to:zo(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:Yb(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return Lt();let r={t:"select",gen:o,ref:n,chain:t.chain.map(Jb)};return t.piece!==void 0&&t.piece!==null&&(r.piece=wn(t.piece)),t.open===!0&&(r.open=!0),r}case"scroll":{let n=Et(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Nt(n.value,200),offset:Sc(n.offset),top:Sc(n.top)}}}case"key":return{t:"key",gen:o,key:Nt(t.key,20),ctrl:xc(t.ctrl),meta:xc(t.meta),shift:xc(t.shift)};case"found":return{t:"found",gen:o,count:Ct(t.count,0,1e6)};case"lost":return{t:"lost",gen:o,piece:wn(t.piece)};case"go":return{t:"go",gen:o,page:zo(t.page,Kb)};case"fit":{let n=Array.isArray(t.sizes)&&t.sizes.length<=pr?t.sizes:Lt();return{t:"fit",gen:o,section:zo(t.section,et),sizes:n.map(r=>({id:Pm(Et(r).id),h:Ct(Et(r).h,1,Zr)}))}}default:return null}}catch(t){if(t instanceof va)return null;throw t}}var Qb=4e3,xa=class{constructor(t,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let s=o.cloneNode(!1);s.id=`${o.id}-b`,o.after(s),this.frames=[o,s],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(s),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),Qb)}toFrame(t,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),s=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(t-r.left)/s,y:(o-r.top)/s}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(r=>r.contentWindow===t.source);if(o<0)return;let n=zm(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var ew={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},tw={link:"Your own link",fact:"Your own fact",text:"Your own words"},Tt=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n},ka=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=Tt("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(Tt("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=Tt("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),o.append(this.note);let r=this.host.spec(),s=this.host.lib(),i=new Set(ew[this.host.page()]),a=[];for(let[l,c]of _t(r,s)){let p=c.filter(g=>i.has(g.section));if(!p.length)continue;let d=p[0].section,u=Tt("div",{class:"pv-drawer-group"},Tt("h3",{},this.host.componentName(l,d)));for(let g of p)for(let S of go(g.arrangement)){let N=this.chip(`\u21A9 ${it(S)}`,"pv-chip pv-chip-back"),V={section:g.section,slot:g.slot,id:S.id};this.drag(N,()=>({entry:null,kind:lt(S.entry),own:Fe(S.entry),piece:V})),u.append(N)}let h=new Set(br(c).filter(g=>Fe(g.entry)).map(g=>lt(g.entry))),m=[...new Set(p.flatMap(g=>g.def.kinds))],f=g=>to[g]??g,v=g=>p.some(S=>s.scope?.[S.def.blocks[g]??""]?.copyable!==!1),x=m.filter(g=>!uo.includes(g));for(let g of[...x.filter(S=>!h.has(S)),...x.filter(S=>h.has(S)&&v(S))]){let S=this.chip(h.has(g)?`${f(g)} (another)`:f(g),"pv-chip");S.dataset.kind=g;let N=p.map(V=>V.def.blocks[g]).find(V=>V);this.drag(S,()=>({entry:g,kind:g,own:!0,...N?{block:N}:{}})),u.append(S)}let w=p[0].def.template,b=new Map;for(let[,g]of _t(r,s))for(let S of g)for(let N of S.arrangement.pieces){let V=lt(N.entry),F=hd[V]??ro(S.def,N),q=F?s.scope?.[F]:void 0;!F||!q||!Fe(N.entry)||m.includes(V)||b.has(V)||!q.copyable||!q.fits.includes(w)||b.set(V,F)}for(let[g,S]of b){let N=this.chip(f(g),"pv-chip");N.dataset.kind=g,N.dataset.block=S,this.drag(N,()=>({entry:g,kind:g,own:!0,block:S})),u.append(N)}for(let[g,S]of Object.entries(Xs)){let N=s.scope?.[S];if(!N||m.includes(g)||!N.fits.includes(w))continue;let V=this.chip(f(g),"pv-chip pv-chip-shape");V.dataset.kind=g,V.dataset.block=S,this.drag(V,()=>({entry:g,kind:g,own:!0,block:S})),u.append(V)}for(let g of uo){if(!m.includes(g))continue;let S=this.made.get(`${l}:${g}`);if(S){let V=this.chip(`${it({entry:S})}`,"pv-chip pv-chip-own");this.drag(V,()=>({entry:S,kind:g,own:!1})),u.append(V)}let N=Tt("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===g)},`${tw[g]}\u2026`);N.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===g?null:{key:l,kind:g},this.draw()}),u.append(N),this.form?.key===l&&this.form.kind===g&&u.append(this.ownForm(l,g))}u.children.length>1&&a.push(u)}a.length||o.append(Tt("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}tapped(t){let o=this.note;o&&(o.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,o.classList.add("pv-drawer-held"),o.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>o.classList.remove("pv-drawer-held"),2500))}chip(t,o){return Tt("button",{type:"button",class:o},t)}ownForm(t,o){let n=Tt("form",{class:"pv-drawer-form"}),r=Tt("p",{class:"tune-note tune-slot-error",role:"alert"}),s=(a,l)=>{let c=Tt("input",l);return n.append(Tt("label",{class:"tune-row"},a,c)),c},i;if(o==="link"){let a=s("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=s("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>oo(a.value.trim())?lr(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=s("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=s("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>oo(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=Tt("textarea",{name:"text",maxlength:String(Ks),rows:"3",required:""});n.append(Tt("label",{class:"tune-row"},"Your words",a)),i=()=>cr(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${Ks} characters, with no < or >.`}return n.append(Tt("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",a=>{a.preventDefault();let l=i();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,s=n.clientX,i=n.clientY,a=null;try{t.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,p=(x,w)=>{let b=c.getBoundingClientRect();return x<b.left||x>b.right||w<b.top||w>b.bottom?{x:-1e5,y:-1e5}:l.toFrame(x,w)},d=x=>{if(x.pointerId===r){if(!a){if(Math.hypot(x.clientX-s,x.clientY-i)<4)return;let w=o();this.host.arm(w.entry,w.block),l.post({t:"armAdd",kind:w.kind,own:w.own,...w.block?{block:w.block}:{},...w.piece?{piece:w.piece}:{}}),a=Tt("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a),this.box.classList.add("pv-drawer-away")}a.style.left=`${x.clientX}px`,a.style.top=`${x.clientY}px`,l.post({t:"pointer",phase:"move",...p(x.clientX,x.clientY)})}},u=x=>{if(t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",m),removeEventListener("keydown",f,!0),removeEventListener("blur",v),!a){x&&this.tapped(t);return}a.remove(),x?(l.post({t:"pointer",phase:"up",...p(x.clientX,x.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=x=>x.pointerId===r&&u(x),m=x=>x.pointerId===r&&u(null),f=x=>{x.key==="Escape"&&a&&(x.preventDefault(),x.stopImmediatePropagation(),u(null))},v=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",m),addEventListener("keydown",f,!0),addEventListener("blur",v)})}};async function Hs(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function Fm(){try{return!!(await Hs("/api/me")).user}catch{return!1}}var Nm=()=>Hs("/api/skins"),Bm=e=>Hs(`/api/skins/${encodeURIComponent(e)}`),Dm=(e,t,o)=>Hs("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:Vm(t)})}),Hm=e=>Hs(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function Ec(e){return!!e.images.background?.startsWith("blob:")}function Vm(e){if(!Ec(e))return e;let t=structuredClone(e);return delete t.images.background,t}var Lc="musewith-preview-draft";function jm(){try{let e=JSON.parse(localStorage.getItem(Lc)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function Wm(e){try{localStorage.setItem(Lc,JSON.stringify({...e,spec:Vm(e.spec)}))}catch{}}function Sa(){try{localStorage.removeItem(Lc)}catch{}}var La=matchMedia(bc),ow="/skin-builder/preview/pack/",$c=new Map;function vn(e){return $c.has(e)||$c.set(e,fetch(`${ow}${e}?v=138218c5b104`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),$c.get(e)}var G={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},Mc=new Map,Bt,Nr=[],nw=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function rw(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${nw}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(s=>t[s]??s).join("")}${n}`)}var fe=e=>document.getElementById(e);function po(){let e=Mc.get(G.spec);if(!e){let t=(Nr.find(o=>o.id===G.spec)??Nr[0]).spec;Mc.set(G.spec,e=new wa(Bt,t,sw))}return e}var No=()=>po().spec(),Tc="load";function sw(e,t){Tc=t,t!=="load"&&Oc(),Fc(),t!=="look"&&(t!=="edit"&&Br(),Aa?.(),Fo())}function Rc(e,t=[]){try{let o=Tm(e,Bt),n=[...new Set([...t,...o.notes])];return n.length&&$t(n.join(" ")),o.spec}catch(o){return $t(o instanceof rr?o.message:"This skin couldn't be opened."),null}}var Jo,Fr=null,eg=null,tg=()=>!1,Ca=e=>`${e.section}/${e.slot}/${e.id}`;function iw(e){switch(e.t){case"scroll":G.scroll=e.anchor;return;case"select":if(!e.ref){if(!G.selected)return;Br(),Aa?.();return}G.selected=pw(e.chain,e.piece?Ca(e.piece):void 0),G.selectedRef=e.ref,ng?.();return;case"drop":{let t=G.selectedRef;t&&"piece"in t&&Ca(t.piece)===Ca(e.piece)&&(G.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Zo({t:"drop",piece:e.piece,target:e.target})&&(_c={...e.target.slot,id:e.piece.id});return}case"add":Fr&&e.target&&Zo({t:"add",entry:Fr.entry,...Fr.block?{block:Fr.block}:{},target:e.target}),Fr=null;return;case"resize":Zo({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":G.selected?.piece?.startsWith(Ca(e.piece))&&Br(),Zo({t:"remove",piece:e.piece});return;case"dropEl":Zo({t:"dropEl",el:e.el,target:e.target});return;case"page":Zo(e.edit);return;case"hideEl":Br(),Zo({t:"hideEl",el:e.el});return;case"layer":Zo({t:"layer",piece:e.piece,to:e.to});return;case"copy":Zo({t:"copy",piece:e.piece});return;case"key":tg({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":$t("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!Bo)return;let t=e.count===0?Bo.pages.shift():void 0;t?(G.page=t,G.scroll=null,Fo()):Bo=null;return}case"fit":(Tc==="edit"||Tc==="look")&&po().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":G.page=e.page,G.scroll=null,Fo();return}}function Zo(e){Bo=null;let t=po().dispatch(e);return t.ok?t.notes.length&&$t(t.notes.join(". ")+"."):$t(t.reason),t.ok}var _c=null,Te={id:"",spec:null,list:[],max:25,member:!1},$t=e=>fe("pv-save-status").textContent=e;function og(e){let t=fe("pv-status"),o=document.createElement("button");o.type="button",o.textContent="Refresh page",o.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",o),t.classList.add("pv-problem")}function Fc(){let e=Mc.get(G.spec);fe("pv-undo").disabled=!e?.canUndo(),fe("pv-redo").disabled=!e?.canRedo()}var Um;function Oc(){clearTimeout(Um),Um=setTimeout(()=>Wm({base:G.spec,...Te.id?{savedId:Te.id}:{},name:fe("pv-name").value,spec:No()}),400)}var Ac=()=>{};function $a(){if(fe("pv-back").textContent=Te.id?"Back to saved":"Start over",fe("pv-login").hidden=Te.member,fe("pv-save-tools").hidden=!Te.member,!Te.member)return;fe("pv-save").textContent=Te.id?"Save changes":"Save",fe("pv-save-new").hidden=!Te.id,fe("pv-delete").hidden=!Te.id;let e=fe("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:Te.list.length?`Your saved skins (${Te.list.length} of ${Te.max})`:"No saved skins yet"}),...Te.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=Te.id,e.disabled=!Te.list.length}async function Pc(){let e=await Nm();Te.list=e.skins,Te.max=e.max}async function Gm(e,t){$t("Opening\u2026");try{let o=await Bm(e);$t(`Opened ${o.name}.`);let n=Rc(o.spec,o.notes);if(!n)return;Te.id=o.id,Te.spec=structuredClone(n),fe("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Sa(),po().load(n,!0)}catch(o){$t(o.message)}$a(),t(),Fo()}async function qm(e){let t=fe("pv-name"),o=t.value.trim()||No().board.name;t.value=o;let n=No();$t("Saving\u2026");try{let r=await Dm(o,n,e?void 0:Te.id||void 0);Te.id=r.id,Te.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await Pc(),Sa(),$t(`Saved ${r.name}.${Ec(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){$t(r.message)}$a()}var Bo=null;function Xm(){Bo&&Jo.post({t:"find",hex:Bo.hex,kind:Bo.kind})}var ng;function Br(){G.selected=null,G.selectedRef=null}var rg=new Map;function sg(e){let[t,o,...n]=e.split("/"),r=n.join("/");return!t||!o||!r||!et.includes(t)?null:{section:t,slot:o,id:r}}function aw(e){let t=sg(e);if(!t)return[];let o=No().parts[t.section],n=io(No(),Bt).parts[o.part]?.slots[t.slot];if(!n)return[];let r=so(No(),t.section,n,t.slot).pieces.find(s=>s.id===t.id);return!r||typeof r.entry!="string"?[]:(qs[r.entry]??[]).filter(s=>n.kinds.includes(s))}var ig={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},lw={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function ag(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[r,s]=t.split("/");return s==="wrapper"?cw[r.split(".")[0]]??"Page":ig[s]??"Page"}let o=t.replace(/~\d+$/,""),n=rg.get(o)??Bt.scope?.[o]?.kind;return n?to[n]??"Piece":"Piece"}var cw={header:"Header",navigation:"Menu"};function Km(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${ag(e.a)}: ${lw[e.tag]??"box"}${o?` "${o}"`:""}`}function lg(e){let t=r=>"#"+r.map(s=>Math.max(0,Math.min(255,Math.round(s))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var Ic=e=>{let t=lg(e);return t&&t.alpha>0?t.hex:""};function dw(e){if(!Array.isArray(e))return"";let t=e.map(n=>lg(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=Lo(o,t[n].hex,Math.min(1,t[n].alpha));return o}function Ym(e,t){let o=Ic(String(e.fg??"")),n=dw(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function pw(e,t){let o=e[0],n=o.now??{},r=s=>typeof n[s]=="number"&&Number.isFinite(n[s])?n[s]:0;return{address:o.a,name:Km(o),parents:e.slice(1).map(s=>({address:s.a,name:Km(s),seen:Ym(s,o.theme)})),seen:Ym(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:Ic(String(n.color??"")),background:Ic(String(n.background??"")),width:r("width"),pic:n.pic===1,words:n.words!==0,guard:n.guard===1,framed:n.framed===1},phone:G.width==="phone",...t?{piece:t}:{}}}var Zm=0,uw=0;function hw(e,t){for(let o of["header","navigation"])fw(e,t,o)}function fw(e,t,o){let n=e.parts[o]?.part;if(!n||!Ys(o,n))return;let r=lo(n),s=e.layout?.canvases?.[r]??Bt.canvases?.[r],i=Bt.parts[n];if(!s||!i)return;let a=Object.entries(i.slots).filter(([d,u])=>u.template==="wrapper"&&!/^box-/.test(d)&&!u.list);for(let[d]of a)delete t[`${o}/${d}`];let l=Object.entries(i.slots).filter(([,d])=>d.template==="wrapper"&&d.list),c=s.pieces.filter(d=>!d.hidden&&Hl(d,G.viewer)),p=Object.fromEntries(c.map(d=>[d.id,Ut(d)]).filter(([,d])=>d!==0));t[`${o}/main`]={component:Vo(o,"wrapper"),takes:[...new Set([...a,...l].flatMap(([,d])=>d.kinds).concat(i.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:n,cols:ho,fine:!0,cells:c.map(d=>({id:d.id,cell:{c:d.frame.x+1,r:d.frame.y+1,w:d.frame.w,h:d.frame.h}})),sizes:Object.fromEntries(Object.keys(to).map(d=>[d,Zn[d]?{w:Zn[d].w,h:Math.max(1,Math.round(Zn[d].w*ur/ho/Zn[d].ratio/8))}:{w:d in Xs?6:12,h:1}])),...Object.keys(p).length?{layers:p}:{},pieceBlocks:Object.fromEntries(c.flatMap(d=>{let u=typeof d.entry=="string"?d.entry:d.entry.kind,h=d.block??[...a,...l].map(([,m])=>m.blocks[u]).find(Boolean);return h?[[d.id,h]]:[]})),canvas:{...e.layout?.canvases?.[r]?{}:{pre:!0},panels:c.filter(Ee).map(d=>d.id)}}}function mw(e,t,o=""){let n=_c;_c=null;let r={};for(let[,s]of _t(e,Bt))for(let{section:i,slot:a,def:l,arrangement:c}of s){let p={component:Vo(i,l.template),takes:l.kinds,template:l.template,mode:c.grid?"grid":"flow",axis:l.axis,part:e.parts[i]?.part},d=Object.fromEntries(c.pieces.flatMap(h=>{let m=ro(l,h);return m?[[h.id,m]]:[]}));Object.keys(d).length&&(p.pieceBlocks=d),c.lined&&(p.lined=!0),c.grid?.fine&&(p.fine=!0);let u=c.grid||c.lined?c:ns(c,l);if(u.grid){p.cols=u.grid.cols;let h=u.pieces.filter(v=>!v.hidden);p.cells=h.map(v=>({id:v.id,cell:v.cell}));let m=Object.fromEntries(h.filter(v=>v.layer).map(v=>[v.id,v.layer]));Object.keys(m).length&&(p.layers=m);let f=l.grid?.place??l.layout?.cells??{};p.sizes=Object.fromEntries(Object.entries(f).map(([v,x])=>[v,{w:x.w,h:x.h}]))}r[`${i}/${a}`]=p}return hw(e,r),{gen:t,mode:G.width==="phone"||La.matches?"pick":"edit",slots:r,scope:ww(),...Bt.elements?{elements:gw(o)}:{},page:ui(e,Bt),nav:An(e,Bt),names:to,selected:G.selectedRef??(G.selected?{address:G.selected.address}:null),scroll:G.scroll,...n?{landed:n}:{}}}function gw(e){let t={};for(let o of e.matchAll(/data-mw-el="([^"]+)"/g)){let n=o[1].replace(/~\d{1,2}@/,"@"),r=Bt.elements?.[n];r&&(t[n]=r)}return t}var bw=null;function ww(){return bw??=Object.fromEntries(Object.entries(Bt.scope??{}).map(([e,t])=>[e,sa(t)]))}var zc={},Aa=null;async function Fo(){let e=++Zm,t=fe("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let o=No();Fc();let[n,r,s]=await Promise.all([vn("base.json"),vn(`pages/${G.page}.json`),vn("blocks.json")]),i=Object.values(o.parts).map(v=>v.part),a={};await Promise.all(i.map(async v=>a[v]=await vn(`parts/${v}.json`)));for(let v of Object.values(a))for(let x of Object.values(v.manifest.slots??{}))for(let[w,b]of Object.entries(x.blocks))b&&rg.set(b,w);if(e!==Zm)return;let l={};for(let v of et){let x=a[o.parts[v].part];Object.assign(l,Rf(Qi(x.manifest,o.layout?.page),gr(o,v),w=>x.blocks[w]?.fields??s[w]?.fields))}_f(o.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(zc)&&(zc=l,Aa?.());let c=o.tokens.themes,p=!!c.light,d=!!c.dark;G.theme==="dark"&&!d&&(G.theme="light"),G.theme==="light"&&!p&&(G.theme="dark");for(let v of document.querySelectorAll("[data-theme-pick]")){let x=v.dataset.themePick;v.hidden=x==="dark"?!d:!p}let u=G.extra?o.tokens.themes.extra?.[G.extra-1]:void 0;G.extra&&!u&&(G.extra=null);let h=Ff(o,{base:n,page:r,parts:a,blocks:s},G.page,{theme:u?u.base:G.theme,extra:u?G.extra:void 0,markPieces:!0,inspect:!0}).html,m=G.viewer==="member"?rw(h):h.replaceAll("<!--mw:me-->",""),f=++uw;Jo.show(xm(Hf(Df(m).html),mw(o,f,m),'"use strict";(()=>{var un=Object.defineProperty;var pn=(t,e,n)=>e in t?un(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>pn(t,typeof e!="symbol"?e+"":e,n);var it=["top","under","left","right","bottom"],st=["header","navigation","crumbs"],lt=/^box:c([1-9]\\d?)$/;var Q=t=>lt.test(t),Ne=t=>st.includes(t)||Q(t);var at={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},fn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},me=t=>Q(t)?"Your box":fn[t];function ct(t,e){return Q(t)?[...it]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var De="[data-mw-el],[data-mw-piece]";function G(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var mn=t=>`${t.section}/${t.slot}/${t.id}`;function Be(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(De)??null}function j(t){let e=G(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function J(t,e){let[n,o]="piece"in e?["data-mw-piece",mn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function O(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=O(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function le(t,e){return e.find(n=>{let o=O(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function U(t){return t.parentElement?.closest(De)??null}var he=t=>t.hasAttribute("data-mw-lock");function dt(t,e){let n=t.defaultView,o=s=>{let i=J(t,s),l=e();if(l){let a=i.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return le(n,i)},r=s=>{let i=s??t.body;return i?[...i.querySelectorAll(De)].filter(l=>U(l)===s&&O(l)).map(j):[]};return{parent:s=>{let i=o(s),l=i&&U(i);return l?j(l):null},children:s=>r(s?o(s):null),exists:s=>{let i=o(s);return!!i&&!!O(i)},locked:s=>{let i=o(s);return!i||he(i)}}}var ut=10;function q(t){let e=t?.getAttribute("data-mw-container");return e&&Ne(e)?e:null}function pt(t){let e=t.getElementById("innerwrapper"),n=e&&O(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,s=o("adend")??r,i=t.defaultView;return{board:n,ad:r,adEnd:s,view:{w:i.innerWidth,h:i.innerHeight}}}function hn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function gn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Ge=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function gt(t,e,n,o){if(!pt(t))return null;let r=Object.keys(n.regions).find(s=>n.regions[s].includes(e));return{kind:"page",track:(s,i)=>{let l=pt(t),a=l&&hn(l,s,i);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=gn(l,a);if(!ct(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${me(e)} can\'t go in ${at[a]}`}},edit:null};let h=n.regions[a].filter(w=>w!==e).map(w=>({o:w,b:Ge(t,w)&&O(Ge(t,w))})),m=h.filter(w=>!!w.b),g=m.filter(w=>(w.b.top+w.b.bottom)/2<i).length,f=m[g]?.b,y=m[m.length-1]?.b,k=f?f.top:y?y.bottom:(d.top+d.bottom)/2,E=f??y??d,v={left:E.left,right:E.right,top:k-2,bottom:k+2},T=r===a&&m.length===h.length&&g===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:v},edit:T?null:{t:"region",container:e,region:a,index:g}}}}}function bn(t,e,n,o,r){let s=a=>Math.round(a/ut)*ut,i={...r??{}};if(t==="s")return i.minHeight=Math.max(0,Math.min(800,s(o-e.top))),i.minHeight||delete i.minHeight,i;let l=t==="e"?n-e.left:e.right-n;return i.width={px:Math.max(200,Math.min(2e3,s(l)))},i}function bt(t,e,n,o){let r=Ge(t,e),s=r&&O(r);if(!s)return null;let i=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=bn(n,s,l,a,i),h=n==="s"?{...s,bottom:s.top+Math.max(d.minHeight??0,4)}:n==="e"?{...s,right:s.left+d.width.px}:{...s,left:s.right-d.width.px},m=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:h,label:m},edit:{t:"size",container:e,size:d}}}}}function xt(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Fe=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var xn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},go=Object.keys(xn);var We=24;var ee=400,N=8;var ae=48,F=N;var ge=1280;var yt=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var wt=/^[a-z][a-z0-9-]{0,31}$/,be=/^c\\d+$/;var St=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var Et=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,kt=t=>t.startsWith("el:")&&Et.test(t.slice(3));var Mt=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var ye=class extends Error{},ne=()=>{throw new ye},we=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:ne();var Rt=t=>typeof t=="number"&&Number.isFinite(t)?t:ne(),kn=t=>typeof t=="boolean"?t:ne(),te=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:ne(),xe=(t,e)=>e.includes(t)?t:ne();function Mn(t){let e=we(t);return{section:xe(e.section,Fe),slot:te(e.slot,40,/^[\\w-]+$/)}}function vt(t){let e=we(t),n=te(e.id,200);return!wt.test(n)&&!be.test(n)&&!St.test(n)&&!kt(n)&&ne(),{...Mn(e),id:n}}function Rn(t){let e=we(t);return e.piece!==void 0?{piece:vt(e.piece)}:{address:te(e.address,200,yt)}}var Yo=Math.max(We,ae);function At(t,e){try{let n=we(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:te(n.kind,40,/^[\\w-]+$/),own:kn(n.own)};return n.piece!==void 0&&(o.piece=vt(n.piece)),n.block!==void 0&&(o.block=te(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:xe(n.phase,["move","up","cancel"]),x:Rt(n.x),y:Rt(n.y)};case"find":return{t:"find",gen:e,hex:te(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:xe(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:Rn(n.ref)};case"step":return{t:"step",gen:e,key:xe(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof ye)return null;throw n}}var vn={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},An=["wrapper","profile","memberlist_row","mini_profile","post_row"],B="Can\'t go here.";function He(t,e){if(t.fields&&!An.includes(e))return`${B} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${B} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?vn[n]:void 0;return o?`${B} This piece shows ${o}.`:`${B} This spot does not take this piece.`}var Se=12,oe=24,_t=48,Cn={w:4,h:1},Xe=(t,e)=>t.section===e.section&&t.slot===e.slot,Ee=t=>(t.right-t.left)*(t.bottom-t.top),Lt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Tn(t){let e={left:t.left-Se,top:t.top-Se,right:t.right+Se,bottom:t.bottom+Se};if(e.bottom-e.top<oe){let n=(e.top+e.bottom)/2;e.top=n-oe/2,e.bottom=n+oe/2}if(e.right-e.left<oe){let n=(e.left+e.right)/2;e.left=n-oe/2,e.right=n+oe/2}return e}var Pt=(t,e,n)=>{let o=!!n?.piece&&Xe(n.piece,t.slot),r=Tn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function ce(t,e,n){let o=e.el;if(o){if(!t.template)return`${B} This spot does not take this piece.`;if(!o.fits.includes(t.template))return He({fits:o.fits},t.template);if(o.from&&!Mt(o.from).includes(t.template))return`${B} It stays with the rest of its template.`;let s=`${t.part}/${t.slot.slot}`;return o.inner?.includes(s)?`${B} That spot is inside it.`:o.stay&&!o.stay.includes(s)?`${B} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${B} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${B} This spot does not take this piece.`:r.fits.includes(t.template)?null:He(r,t.template)}function _n(t,e,n,o){return!(!Pt(t,e,n)||ce(t,n,o)||n.self?.some(r=>Lt(t.rect,r)))}function $t(t,e,n,o){let r=t.filter(s=>Pt(s,e,n)&&!n.self?.some(i=>Lt(s.rect,i))).map(s=>({at:s,reason:ce(s,n,o)})).filter(s=>!!s.reason);return r.sort((s,i)=>i.at.depth-s.at.depth||Ee(s.at.rect)-Ee(i.at.rect)),r[0]??null}function It(t,e,n,o){let r=t.filter(a=>_n(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||Ee(a.rect)-Ee(d.rect));let s=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom,i=r[0];if(i.empty){let a=i,d=m=>m.left>a.rect.left+2&&m.top<=a.rect.top+2&&m.bottom>a.rect.top,h=r.find(m=>!m.empty&&m.depth>=a.depth&&s(m.base??m.rect)&&d(m.base??m.rect));h&&(i=h)}if(!i.empty&&!s(i.base??i.rect)&&t.some(a=>a!==i&&a.depth>=i.depth&&s(a.rect)&&ce(a,n,o)))return null;let l=i.mode==="grid"||i.xs?In(i,e,n):Pn(i,e,n);return l.kind==="cell"&&i.fine&&(l.fine=i.fine),{target:l,at:i}}function Ln(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function Pn(t,e,n){let o=n.piece&&Xe(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(s=>s.id!==o&&Ln(s.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Ct(t,e){let n=0,o=1/0;return t.forEach(([r,s],i)=>{let l=e<r?r-e:e>s?e-s:0;l<o&&(o=l,n=i)}),n+1}function Tt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var $n=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function ze(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&$n(o.cell,e)).map(o=>o.id)}function In(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],s=o.length,i=r.length,l=!!n.piece&&Xe(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,h=l&&n.size?n.size:t.sizes?.[n.kind]??Cn,m=t.fineRows&&!l?{w:h.w,h:Math.max(1,Math.round(d/N))}:h,g=Math.max(1,Math.min(s,m.w)),f=Math.max(1,Math.min(i,m.h)),y=(C,P)=>l&&n.grab?n.grab:[Math.floor((C-1)/2),Math.floor((P-1)/2)],k=Ct(o,e.x),E=Ct(r,e.y),v=l?n.corner:void 0,T=(C,P)=>v?{c:Math.max(1,Math.min(s-C+1,Tt(o,v.x))),w:C,r:Math.max(1,Math.min(i-P+1,Tt(r,v.y))),h:P}:{c:Math.max(1,Math.min(s-C+1,k-Math.min(y(C,P)[0],C-1))),w:C,r:Math.max(1,Math.min(i-P+1,E-Math.min(y(C,P)[1],P-1))),h:P},w=T(g,f);if(!l&&!ze(t,{c:k,w:1,r:E,h:1}).length){for(;g>1&&ze(t,w=T(g,f)).length;)g--;for(;!t.fineRows&&f>1&&ze(t,w=T(g,f)).length;)f--;w=T(g,f)}return{kind:"cell",slot:t.slot,cell:w}}var On=4;function de(t,e){let n=0,o=1/0;return t.forEach(([r,s],i)=>{let l=e<r?r-e:e>s?e-s:0;l<o&&(o=l,n=i)}),n+1}function ue(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],s=e[Math.min(e.length,n.r)-1],i=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:s[0],right:r[1],bottom:i[1]}}var Ot=(t,e)=>t.section===e.section&&t.slot===e.slot;function Nn(t,e,n,o,r,s){let i=t.filter(y=>y.empty&&!ce(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=s?$t(t,s,o,r):null;return{target:null,spots:i,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],k=e.ys??[[e.rect.top,e.rect.bottom]],E={target:n,spots:i,box:ue(y,k,n.cell)},v=o.piece&&Ot(o.piece,e.slot)?o.piece.id:void 0,T=e.cells?.length?e.cells.filter(C=>C.id!==v).map(C=>ue(y,k,C.cell)):e.pieces.filter(C=>C.id!==v).map(C=>C.rect),w=Dn(E.box,e.rect,T);w.length&&(E.guides=w);{let C=k[0][0],P=k[Math.max(0,k.length-1-(e.spare??2))][1];E.grid=y.map(([I,X])=>({left:I,right:X,top:C,bottom:Math.max(P,C+24)}))}return E}let l=o.piece&&Ot(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:i,box:e.rect};let d=3,h=a[n.index],m=a[n.index-1];if(e.axis==="column"){let y=h?h.rect.top-d:m.rect.bottom+d,k=(h??m).rect;return{target:n,spots:i,bar:{left:k.left,right:k.right,top:y-2,bottom:y+2}}}let g=(h??m).rect,f=h?g.left-d:g.right+d;return{target:n,spots:i,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var Ke=2;function Dn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],s=d=>[d.top,(d.top+d.bottom)/2,d.bottom],i=new Set,l=d=>{let h=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;i.has(h)||(i.add(h),o.push(d))};for(let d of n){for(let h of r(t))for(let m of r(d))Math.abs(h-m)<=Ke&&l({left:m-.5,right:m+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let h of s(t))for(let m of s(d))Math.abs(h-m)<=Ke&&l({top:m-.5,bottom:m+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let a=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-a)<=Ke&&l({left:a-.5,right:a+.5,top:e.top,bottom:e.bottom}),o}function Bn(t,e,n,o,r,s){let{c:i,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(i,Math.min(r,n))),e.includes("w")&&(i=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(s,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:i,r:l,w:a-i+1,h:d-l+1}}function Gn(t,e,n,o,r){let s=t.c,i=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&i-s+1<o&&(e.includes("w")?s=Math.max(1,i-o+1):i=Math.min(n,s+o-1)),r&&(s=Math.min(s,r.c),l=Math.min(l,r.r),i=Math.max(i,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:s,r:l,w:i-s+1,h:a-l+1}}var ke=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,s=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",s&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<On)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let s=this.now,i=this.grab,l=this.pageEdit;if(this.end(r&&i.kind==="move"&&!!s?.target),!(!r||!s)){if(i.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(i.kind==="resize"){let a=s.size;a&&(a.c!==i.cell.c||a.r!==i.cell.r||a.w!==i.cell.w||a.h!==i.cell.h)&&this.host.send({t:"resize",piece:i.piece,c:a.c,r:a.r,w:a.w,h:a.h,...i.fine?{fine:i.fine}:{}});return}s.target&&(i.kind==="move"?this.host.send(i.el||!i.piece?{t:"dropEl",el:i.el,target:s.target}:{t:"drop",piece:i.piece,target:s.target}):this.host.send({t:"add",target:s.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=Gn(Bn(o.cell,o.edge,de(o.xs,e),de(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:ue(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,s=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},i=this.host.scope?.(),l=It(this.scene,s,o.info,i);this.now=Nn(this.scene,l?.at??null,l?.target??null,o.info,i,s)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Fn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Nt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Fn,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),s=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,i=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&i.length<60;a++){let d=l[a],h=o.getComputedStyle(d);if(h.display==="none"||h.visibility==="hidden")continue;let m=d.getBoundingClientRect();if(m.width<2||m.height<2)continue;let g=!1;n==="text"?g=h.color===s&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(h.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&h.getPropertyValue(`border-${f.toLowerCase()}-color`)===s):g=h.backgroundColor===s&&!i.some(f=>f.contains(d)),g&&i.push(d)}for(let a of i)a.setAttribute("data-mw-found","");return i[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>i.forEach(a=>a.removeAttribute("data-mw-found")),3e3),i.length}var Dt=4,Bt=6,Me=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];function Gt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),s=0,i=0;for(let l=o.nextNode();l&&i<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++i>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let h=0;for(let m of r.getClientRects())h+=m.width;s=Math.max(s,h)}}return s}function Ft(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let s=r.getBoundingClientRect();if(!s.height)continue;let i=r.ownerDocument.createRange();i.selectNodeContents(r);let l=[...i.getClientRects()].reduce((m,g)=>g.height>0?Math.max(m,g.bottom):m,s.bottom),a=Math.ceil((l-s.top-Dt)/F),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),h=d?Number(d[1]):Math.round(s.height/F);a>h&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function Wt(t){let e=null,n=[],o={dx:0,dy:0},r,s=a=>n.push({el:a,style:a.getAttribute("style")}),i=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,h){if(e!==a){clearTimeout(r),i(),e=a,s(a);let m=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=m.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(s(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=a.style;m.getComputedStyle(a).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:h},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(i,1500):i())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var Ht="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Wn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function zt(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let s=(r.getAttribute("href")??"").trim(),i=s.toLowerCase();if(!i||i.startsWith("#")||i.startsWith("javascript:"))return;o.preventDefault();let l=Wn(s);l?e(l):n(Ht,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(Ht,o.target.getBoundingClientRect().bottom)},!0)}var V="#c2185b",Hn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${V};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${V};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${V};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${V};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${V};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${V};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${V};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Re=["n","ne","e","se","s","sw","w","nw"];function K(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var ve=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=Hn;let o=(a,d,h,m="")=>{let g=e.createElement(a);return g.id=d,m&&(g.textContent=m),h.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let s=o("div","tools",this.root);this.ghosts=o("div","ghosts",s),this.sel=o("div","sel",s);let i={};for(let a of Re){let d=o("button",`h-${a}`,s);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,i[a]=d}let l=o("div","tb",s);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",s),handles:i},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(Xt(e,"forward")),this.tools.backward.append(Xt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:s,move:i,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let w of Object.values(s))w.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,K(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let w of n.others){let C=a.createElement("div");K(C,w),this.ghosts.appendChild(C)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,i.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:h,backward:m}=this.tools;h.disabled=!!n.stack&&!n.stack.up,m.disabled=!!n.stack&&!n.stack.down,h.title=h.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",m.title=m.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let w of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])w.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let k=s.n.offsetWidth||24,E=e.right-e.left<40||e.bottom-e.top<40?k/2:0,v={w:e.left-E,c:(e.left+e.right)/2,e:e.right+E},T={n:e.top-E,c:(e.top+e.bottom)/2,s:e.bottom+E};for(let w of n.edges??Re){let C=w.includes("w")?v.w:w.includes("e")?v.e:v.c,P=w.includes("n")?T.n:w.includes("s")?T.s:T.c,I=s[w];I.style.display="flex",I.style.left=`${C-k/2}px`,I.style.top=`${P-k/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,s)=>{let i=o.createElement("button");return i.textContent=r,i.dataset.level=String(s+1),i})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let s=r.bottom+4;e.style.top=`${s+e.offsetHeight<o.innerHeight?s:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let s=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-s-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,K(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");K(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",K(r,o),this.grid.appendChild(r)}e.bar&&K(this.bar,e.bar),e.box&&K(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(K(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function Xt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(i,l,a)=>{let d=t.createElementNS(n,"rect");for(let[h,m]of Object.entries({x:i,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":V}))d.setAttribute(h,String(m));return d},s=t.createElementNS(n,"path");s.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[i,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))s.setAttribute(i,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),s):o.append(r(2,2,!0),r(6,6,!1),s),o}var zn=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}\';function Xn(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function Kn(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=Xn(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Ae=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function Vn(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ve(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:Vn(t)+(o?` in ${o}`:"")}function Kt(t,e){let n=t.document,o=[];for(let l=Ae(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:Kn(t,l)}),!(o.length>12));l=Ae(l.parentElement));if(!o.length)return o;let r=Ae(e),s=t.getComputedStyle(r),i=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:i(s.fontSize),weight:i(s.fontWeight),spacing:i(s.letterSpacing),lineHeight:s.lineHeight==="normal"?1.3:i(s.lineHeight)/(i(s.fontSize)||16),padX:i(s.paddingLeft),padY:i(s.paddingTop),radius:i(s.borderTopLeftRadius),opacity:i(s.opacity),color:s.color,background:s.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||s.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function Vt(t,e,n,o){let r=t.defaultView,s=t.createElement("style");s.setAttribute("data-mw-frame",""),s.textContent=zn,t.head.append(s);let i=null,l=(a,d,h)=>{if(a===n.host){n.showTag(null);return}let m=o()?null:Ae(a);m!==i&&(i?.removeAttribute("data-mw-hover"),i=m,i?.setAttribute("data-mw-hover","")),n.showTag(m?Ve(m,e.names):null,d,h)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function Yt(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ye={w:160,wMax:480},Ut=40,re=12;function je(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],s=(o[o.length-1]??t.ys[0])[1],i=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((s-r)/N));if(a+re>ee)return;for(let h=0;h<a;h++)i.push([r+h*N,r+(h+1)*N]);let d=(t.cells??[]).map(({id:h,cell:m})=>{let g=o[Math.min(o.length,m.r)-1]??t.ys[0],f=o[Math.min(o.length,m.r+m.h-1)-1]??g,y=Math.max(1,Math.min(a,Math.round((g[0]-r)/N)+1)),k=Math.max(1,Math.min(ee-y+1,Math.round((f[1]-g[0])/N)));return{id:h,cell:{...m,r:y,h:k}}});t.cells=d,t.fine={rows:a,cells:d}}let l=i[i.length-1][1];for(let a=0;a<re;a++)i.push([l+a*N,l+(a+1)*N]);t.ys=i,t.spare=re,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+re*N)}}var W="data-mw-piece";function Z(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var Yn=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function Ce(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(W)&&e++;return e}function jn(t){let[e,n]=t.split("/");return{section:e,slot:n}}function qt(t,e){let n=[];for(let o of t){let r=o.getAttribute(W);if(!r||!r.startsWith(e+"/"))continue;let s=Z(o);s&&n.push({id:r.slice(e.length+1),rect:s,el:o})}return n}function Te(t,e,n,o,r){return{slot:jn(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function jt(t,e,n,o,r){let s=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],i=s.length?s:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return i.map(a=>{let d=[l,l+a];return l+=a+o,d})}function Ue(t,e,n,o){let r=Z(t);if(!r)return null;let s=t.ownerDocument.defaultView.getComputedStyle(t),i=v=>parseFloat(v)||0,l=r.left+i(s.paddingLeft)+i(s.borderLeftWidth),a=r.top+i(s.paddingTop)+i(s.borderTopWidth),d=r.right-r.left-i(s.paddingLeft)-i(s.paddingRight),h=r.bottom-r.top-i(s.paddingTop)-i(s.paddingBottom),m=i(s.columnGap),g=i(s.rowGap),f=(n.cells??[]).reduce((v,T)=>Math.max(v,T.cell.r+T.cell.h-1),1),y=jt(s.gridTemplateColumns,l,d,m,n.cols??12),k=jt(s.gridTemplateRows,a,h,g,f);for(let v=0;v<2;v++){let T=k[k.length-1][1];k.push([T+g,T+g+Ut])}let E=Te(e,n,o,{...r,bottom:Math.max(r.bottom,k[k.length-1][1])},Ce(t));return E.base=r,E.pieces=qt([...t.children],e).map(({id:v,rect:T})=>({id:v,rect:T})),E.xs=y,E.ys=k,E.cells=n.cells??[],je(E,n,2),E}function _e(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(s,i)=>[t+i*(r+o),t+i*(r+o)+r])}function Un(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=_e(t.rect.left,t.rect.right,e.cols,8),t.ys=qn(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+Ut])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,je(t,e,2)}function qn(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(h=>h.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let s=_e(t.rect.top,t.rect.bottom,n,6),i=[];for(let l=1;l<=n;l++){let a=i[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??s[l-1][0],a+1),h=r[l]??(o[l+1]!==void 0?o[l+1]-6:s[l-1][1]);h<=d&&(h=d+8),i.push([d,h])}return i}function Zn(t,e,n,o){let r=Z(t);if(!r)return null;let s=t.hasAttribute("data-mw-canvas-pre"),i=t.ownerDocument.defaultView.getComputedStyle(t),l=E=>parseFloat(E)||0,a=r.left,d=r.right,h=r.top;if(s){a+=l(i.paddingLeft)+l(i.borderLeftWidth),d-=l(i.paddingRight)+l(i.borderRightWidth),h+=l(i.paddingTop)+l(i.borderTopWidth);let E=d-a;E>ge&&(a+=(E-ge)/2,d=a+ge)}let m=n.cols??ae,g=(n.cells??[]).reduce((E,v)=>Math.max(E,v.cell.r+v.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-h)/F)),y=(d-a)/m,k=Te(e,n,o,{left:a,top:h,right:d,bottom:h+f*F},Ce(t));if(k.base={...k.rect},k.pieces=[...t.querySelectorAll(`[${W}^="${e}/"]`)].flatMap(E=>{let v=Z(E);return v?[{id:E.getAttribute(W).slice(e.length+1),rect:v}]:[]}),k.xs=Array.from({length:m},(E,v)=>[a+v*y,a+(v+1)*y]),k.ys=Array.from({length:f+re},(E,v)=>[h+v*F,h+(v+1)*F]),k.spare=re,k.fineRows=!0,k.cells=n.cells??[],s){let E=new Map([...t.querySelectorAll(`[${W}^="${e}/"]`)].map(T=>[T.getAttribute(W).slice(e.length+1),T.getAttribute("data-mw-kind")??""])),v=k.pieces.map(({id:T,rect:w})=>{let C=Me.includes(E.get(T)??""),P=Math.max(1,Math.min(m,C?Math.ceil((w.right-w.left+Bt)/y):Math.round((w.right-w.left)/y))),I=Math.max(1,Math.round((w.left-a)/y)+1),X=Math.min(I,Math.max(1,m-Math.round((w.right-w.left)/y)+1)),fe=Math.max(1,Math.min(P,m-X+1)),D=Math.max(1,Math.round((w.top-h)/F)+1),H=(w.bottom-w.top)/F;return{id:T,cell:{c:X,w:fe,r:D,h:Math.max(1,C?Math.ceil(H-.05):Math.round(H))}}});for(let T of t.querySelectorAll(`[${W}^="${e}/"]`)){let w=T.parentElement?.closest(`[${W}^="${e}/"]`),C=v.find(I=>I.id===T.getAttribute(W).slice(e.length+1)),P=w&&v.find(I=>I.id===w.getAttribute(W).slice(e.length+1));C&&P&&(C.cell=Qn(C.cell,P.cell))}k.cells=[...v,...k.cells.filter(T=>!v.some(w=>w.id===T.id))],k.fine={rows:f,cells:v}}return k.rect={...k.rect,bottom:k.ys[k.ys.length-1][1]},k}function Qn(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function qe(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let s=r.getAttribute("data-mw-canvas"),i=e.slots[s],l=i?.canvas&&Zn(r,s,i,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let s=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),i=s&&e.slots[s[1]];if(!s||!i)continue;let l=s[1],a=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&a.push(g);let d=qt(a,l),h=Yn(d.map(g=>g.rect));if(!h)continue;let m=Te(l,i,e,h,Ce(r));m.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),Un(m,i),n.push(m)}for(let r of t.querySelectorAll("[data-mw-grid]")){let s=r.getAttribute("data-mw-grid"),i=e.slots[s],l=i&&Ue(r,s,i,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let s=r.getAttribute("data-mw-slot"),i=e.slots[s];if(!i)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:Ye.w,h=Math.max(Ye.w,Math.min(Ye.wMax,d)),m=Te(s,i,e,{left:l.left,top:l.top,right:l.left+h,bottom:l.top+_t},Ce(r));if(i.mode==="flow"&&!i.lined&&i.cols){m.xs=_e(m.rect.left,m.rect.right,i.cols,8),m.ys=[[m.rect.top,m.rect.bottom]],m.cells=[];let g=m.rect;je(m,i,0),m.rect=g}m.empty=!0,n.push(m)}return Jn(n.filter(r=>r.empty)),n}function Jn(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:s}=n.rect,i=(s-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(i+4),right:r+a*(i+4)+i},l.xs&&(l.xs=_e(l.rect.left,l.rect.right,l.xs.length,8))})}}var Zt=["data-mw-piece","data-mw-el"];function eo(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function to(t,e,n,o){let r=0;for(let s of t.querySelectorAll(`[${e}]`)){if(s===o)return r;s.getAttribute(e)===n&&r++}return 0}function no(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!Zt.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||eo(e,r))continue;let s=Zt.find(l=>r.hasAttribute(l)),i=r.getAttribute(s);return{value:`${s==="data-mw-piece"?"p":"e"}:${i}#${to(t,s,i,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function oo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function Qt(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",s=[...t.querySelectorAll(`[${r}]`)].filter(i=>i.getAttribute(r)===o[2])[Number(o[3])];if(s){let i=s.getBoundingClientRect().top-e.offset,l=oo(n,s);l?l.scrollTop+=i:n.scrollBy(0,i);return}}n.scrollTo(0,e.top)}function Jt(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(no(t)),100)},!0)}var pe=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Le=(t,e)=>pe(t)===pe(e);function en(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function tn(t,e,n){let o=t.children(e?t.parent(e):null).filter(s=>!t.locked(s));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(s=>Le(s,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function Ze(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:en(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?en(n,n.parent(o)):null};case"tab":return{selected:tn(n,o,1)};case"shiftTab":return{selected:tn(n,o,-1)};case"enter":return o?{selected:n.children(o).find(s=>!n.locked(s))??o}:{selected:null};case"redraw":return{selected:o}}}var Qe=-2,ro=1500,io=4;function so(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),s=n.mode==="edit",i=new ve(o),l=!1,a=Wt(o),d=new ke({scene:()=>a.without(()=>qe(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{i.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(D(y,!1),y=null),i.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),Pe())}}),h=()=>d.state==="dragging";d.listen(t),Yt(o,c=>r({t:"key",...c})),zt(o,c=>r({t:"go",page:c}),(c,u)=>i.note(c,u));let m=Vt(o,n,i,h),g=null,f=null,y=null,k=dt(o,()=>f),E=c=>c?.closest("[data-mw-piece]")??null,v=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,T=c=>Ve(c,n.names),w=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],C=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&w(u)?.movable?u:null},P=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&w(u)?.movable===!1},I=(c,u)=>{let p=w(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},X=c=>{let u=C(c);if(!u)return null;let p=G(E(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=Z(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...S?{self:[S]}:{}}}},fe=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=Kt(t,f);if(!u.length)return;let p=G(E(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function D(c,u=!0){let p=c?j(c):null,b=!Le(p,g)||c!==f;g=p,f=c,i.toggleMenu(!1),Pe(),u&&b&&fe()}function H(c){let u=Ze({selected:g},c,k).selected;if(!u)return D(null);let p=J(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;D(b??le(t,p))}function Pe(){if(h())return;let c=f&&f.isConnected?O(f):null;if(!f||!c){i.showSelection(null);return}let u=q(f);if(u){let A=s&&!!n.page;i.showSelection(c,{name:me(u).replace(/^The /,""),chain:[],move:A,remove:A&&Q(u),addBox:A,handles:A,edges:["e","w","s"],sizing:A,layers:!1,copy:!1,others:[],ref:pe(g)});return}let p=E(f),b=p===f,S=b?null:C(f),x=!b&&P(f),R=J(o,j(f)).filter(A=>A!==f).map(O).filter(A=>!!A),M=[];for(let A=U(f);A&&M.length<12;A=U(A))!he(A)&&O(A)&&M.push(T(A));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!S&&_.push(`Moves the ${T(p)}`),R.length&&_.push(`Changes every one (${R.length+1})`),i.showSelection(c,{name:T(f),chain:M,move:s&&!x&&(S?!!X(f):!!p&&!!$e(p,c.left,c.top)),remove:s&&!x&&(!!S||!!p),handles:s&&b&&!!et(p,"se"),layers:s&&!S&&!!p&&(!!v(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:nn(p)}:{},copy:s&&!S&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:R,ref:pe(g)})}let nn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=M=>["plate","namepanel"].includes(M.getAttribute("data-mw-kind")??""),S=M=>parseInt(t.getComputedStyle(M).zIndex,10)||0,x=c.getBoundingClientRect(),R=M=>p.hasAttribute("data-mw-canvas")?M.closest("[data-mw-canvas]")===p:M.parentElement===p;for(let M of p.querySelectorAll("[data-mw-piece]")){if(M===c||!R(M)||M.contains(c)||c.contains(M)||b(M)!==b(c))continue;let _=M.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let A=!!(c.compareDocumentPosition(M)&Node.DOCUMENT_POSITION_FOLLOWING);S(M)>S(c)||S(M)===S(c)&&A?u.up=!0:u.down=!0}return u},Je=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=v(c);return S?Ue(S,b,p,n):qe(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(R=>R.id===u.id))??null},$e=(c,u,p)=>{let b=G(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,R=Z(c),M={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!be.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...R?{self:[R]}:{}}};b.id.startsWith("el:")&&w(b.id.slice(3))&&(M.info.el=I(b.id.slice(3),S.template));let _=S.cells?.some($=>$.id===b.id)?Je(c,b,S):null,A=_?.cells?.find($=>$.id===b.id)?.cell;return A&&_?.xs&&_.ys&&(M.info.size={w:A.w,h:A.h},M.info.cells=ue(_.xs,_.ys,A),M.info.grab=[Math.max(0,Math.min(A.w-1,de(_.xs,u)-A.c)),Math.max(0,Math.min(A.h-1,de(_.ys,p)-A.r))]),M},et=(c,u)=>{let p=G(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(M=>M.id===p.id)?Je(c,p,b):null,x=S?.cells?.find(M=>M.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let R={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(R,on(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),R},on=(c,u,p,b,S,x)=>{let R={},M=S.length?S[0][1]-S[0][0]:0,_=Gt(c);if(M>0&&_>0&&(R.least=Math.max(1,Math.ceil(_/M))),x){let A=b.filter($=>$.id!==u&&$.cell.c>=p.c&&$.cell.r>=p.r&&$.cell.c+$.cell.w<=p.c+p.w&&$.cell.r+$.cell.h<=p.r+p.h).map($=>$.cell);if(A.length){let $=Math.min(...A.map(z=>z.c)),se=Math.min(...A.map(z=>z.r));R.hold={c:$,r:se,w:Math.max(...A.map(z=>z.c+z.w))-$,h:Math.max(...A.map(z=>z.r+z.h))-se}}}return R},tt=(c,u)=>{let p=q(f);return!!p&&!!n.page&&Y(u,gt(o,p,n.page,n.nav??"bar"),c)},Y=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},nt=()=>{if(P(f))return;let c=q(f);if(c){s&&Q(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=C(f);if(s&&u&&E(f)!==f){r({t:"hideEl",el:u}),D(null,!1);return}let p=G(E(f)?.getAttribute("data-mw-piece")??null);!s||!p||(r({t:"remove",piece:p}),D(null,!1))};if(s){let{move:c,trash:u,handles:p}=i.tools;c.addEventListener("pointerdown",x=>{let R=E(f);x.button===0&&(P(f)||tt(c,x)||(f&&C(f)?Y(x,X(f),c):R&&Y(x,$e(R,x.clientX,x.clientY),c)))});for(let x of Re)p[x].addEventListener("pointerdown",R=>{let M=E(f),_=q(f);R.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?Y(R,bt(o,_,x,n.page),p[x]):R.button===0&&M&&M===f&&Y(R,et(M,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",R=>d.lost(R.pointerId));u.addEventListener("click",()=>nt());let b=x=>{let R=q(f);R&&n.page&&r({t:"page",edit:xt(n.page,R,x)})};i.tools.full.addEventListener("click",()=>b("full")),i.tools.alStart.addEventListener("click",()=>b("start")),i.tools.alCenter.addEventListener("click",()=>b("center")),i.tools.alEnd.addEventListener("click",()=>b("end")),i.tools.addBox.addEventListener("click",()=>{let x=q(f),R=n.page,M=x&&R&&Object.keys(R.regions).find(_=>R.regions[_].includes(x));M&&r({t:"page",edit:{t:"addBox",region:M,index:R.regions[M].indexOf(x)+1}})});let S=x=>{let R=G(E(f)?.getAttribute("data-mw-piece")??null);R&&r({t:"layer",piece:R,to:x})};i.tools.copy.addEventListener("click",()=>ot()),i.tools.forward.addEventListener("click",()=>S("forward")),i.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===i.host||d.state!=="idle")return;let R=Be(x.target);if(!R)return;let M=f&&(f===R||f.contains(R));if(M&&P(f))return;if(f===R&&tt(null,x)){y=null;return}if(M&&C(f)){y=null,Y(x,X(f),null);return}let _=M?E(f):null,A=_??E(R);A&&(y=_?null:A,Y(x,$e(A,x.clientX,x.clientY),null)||(y=null))},!0)}let Ie={x:0,y:0};o.addEventListener("pointerdown",c=>Ie={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===i.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-Ie.x,c.clientY-Ie.y)>io)return;let u=Be(c.target);if(!u)return H({t:"background"});let p=Ze({selected:g},{t:"click",target:j(u)},k).selected,b=u;for(;b&&p&&!Le(j(b),p);)b=U(b);D(p?b:null)},!0);let{name:rn,parent:sn,settings:ln,menu:an}=i.tools;rn.addEventListener("click",()=>i.toggleMenu()),sn.addEventListener("click",()=>H({t:"escape"})),ln.addEventListener("click",()=>fe(!0)),an.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=U(p),p&&!he(p)&&O(p)&&b++;p&&D(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)H({t:"escape"});else if(u==="Tab"&&g)H({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)H({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&s)nt();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&s)ot();else if(u.startsWith("Arrow")&&g&&s)cn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function ot(){let c=G(E(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function cn(c,u){let p=E(f),b=G(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find($=>$.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let R=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,M=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let $=x.w+R,se=x.h+M;$>=1&&se>=1&&x.c+$-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:$,h:se});return}let _=x.c+R,A=x.r+M;_<1||A<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:A}}})}let Oe=0,rt=()=>{Oe||(Oe=t.requestAnimationFrame(()=>{Oe=0,d.state==="idle"&&Pe()}))};t.addEventListener("scroll",rt,!0),t.addEventListener("resize",rt),o.addEventListener("pointermove",c=>m.hover(c.target,c.clientX,c.clientY),!0);let ie=null,dn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=At(c.data,n.gen);if(u){if(u.t==="select")D(u.ref?le(t,J(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")H({t:"escape"});else if(u.t==="find")r({t:"found",count:Nt(o,u.hex,u.kind)});else if(u.t==="armAdd")ie=s?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")ie=null,d.cancel();else if(d.state==="idle"&&ie&&u.phase==="move"){let p=dn(ie);p&&d.press(Qe,u.x,u.y,p,!0)}else u.phase==="move"?d.move(Qe,u.x,u.y):(ie=null,d.release(Qe,u.x,u.y))}}),Jt(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,ro))])).then(()=>{if(Qt(o,n.scroll),n.selected){let c=le(t,J(o,n.selected));c&&O(c)?D(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>lo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),s)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Ft(c,u,Me);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function lo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,s=n.top+n.height/2;if(r<0||s<0||r>t.innerWidth||s>t.innerHeight)return!0;let i=t.document.elementFromPoint(r,s);return!!i&&(i===e||e.contains(i)||i.closest("mw-overlay")!==null)}so(window);})();\n'),f),Ea(),t.textContent=""}catch(o){console.error(o),og("The preview didn't load. Please refresh the page and try again.")}eg?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===G.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(!G.extra&&o.dataset.themePick===G.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===G.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===G.width))}var Jm={desktop:1280,tablet:768,phone:375};function Ea(){let e=fe("pv-fit"),t=fe("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),s=G.width==="desktop"?Math.max(r,Jm.desktop):Jm[G.width],i=r<s,a=i&&!G.zoom?r/s:1,l=Math.round(innerHeight*(La.matches?.42:.8));for(let c of Jo.all())c.style.width=`${s}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(r,s*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",i&&G.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(G.zoom)),t.textContent=G.zoom?"Fit to screen":"Zoom in"}var Qm,vw=()=>{clearTimeout(Qm),Qm=setTimeout(()=>{Fo()},180)};async function yw(){let[e,t,o,n]=await Promise.all([vn("specs.json"),vn("parts.json"),vn("fonts.json"),vn("library.json")]);Bt=n,Nr=e,Jo=new xa(fe("pv-fit"),fe("pv-frame"),iw,Xm);let r=fe("pv-spec");for(let b of e)r.append(Object.assign(document.createElement("option"),{value:b.id,textContent:b.name}));e.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(fe("pv-base"),{hidden:!1,textContent:e[0].name})),G.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(G.theme="dark");let s=ym(fe("pv-tune"),{parts:t,lib:Bt,dispatch(b){Bo=null;let g=po().dispatch(b);return g.ok&&g.notes.length&&$t(g.notes.join(". ")+"."),g},fonts:o.groups,spec:No,theme:()=>{let b=No().tokens.themes;return b[G.theme]||(G.theme=b.light?"light":"dark"),G.theme},extra:()=>G.extra,viewExtra(b){G.extra=b,s.redraw(),Fo()},change(b,g){Bo=null,po().look("panel",b),g?s.redraw():s.refresh(),vw()},fieldRoles:()=>zc,picked:()=>G.selected,splitParts:b=>aw(b).map(g=>to[g]),splitPiece:b=>{let g=sg(b);if(!g)return;Br();let S=po().dispatch({t:"split",piece:g});S.ok||($t(S.reason),s.redraw())},selectPiece(b){Jo.post({t:"select",ref:{piece:b}})},pick(b){if(!b){Br(),Jo.post({t:"select",ref:null}),s.redraw();return}let g=G.selected;if(g?.address===b){s.redraw();return}let S=g?g.parents.findIndex(N=>N.address===b):-1;g&&S>=0?G.selected={address:b,name:g.parents[S].name,parents:g.parents.slice(S+1),now:{...g.now,padX:0,padY:0,radius:0,color:"",background:""},seen:g.parents[S].seen,phone:g.phone}:G.selected={address:b,name:ag(b),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:G.width==="phone"},G.selectedRef={address:b},Jo.post({t:"select",ref:{address:b}}),s.redraw()},showColor(b,g){Bo={hex:b,kind:g,pages:["index","topic","profile","forum","members"].filter(S=>S!==G.page)},Xm()},showPage(b){G.page!==b&&(G.page=b,G.scroll=null,Fo())},reset(){Ac()}});Aa=()=>s.redraw(),eg=new ka(fe("pv-add"),fe("pv-drawer"),{spec:No,lib:()=>Bt,page:()=>G.page,phone:()=>G.width==="phone"||La.matches,stage:()=>Jo,componentName:(b,g)=>b==="wrapper"?"Header and menu":ig[b.split(":")[1]??""]??gc[g],arm:(b,g)=>Fr=b?{entry:b,...g?{block:g}:{}}:null}),Ac=()=>{let b=Te.spec??(Nr.find(g=>g.id===G.spec)??Nr[0]).spec;po().load(b),Sa()},fe("pv-back").addEventListener("click",()=>Ac()),addEventListener("keydown",b=>{b.key==="Escape"&&G.selected&&!b.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&Jo.post({t:"step",key:"Escape"})});let i=()=>s.redraw();Te.member=await Fm();let a=new URLSearchParams(location.search).get("skin"),l=jm();if(Te.member){await Pc().catch(()=>{});let b=a??l?.savedId;if(b&&Te.list.some(g=>g.id===b)){await Gm(b,i);let g=l&&l.savedId===b?Rc(l.spec):null;l&&g&&(po().load(g),fe("pv-name").value=l.name,$t("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!Te.id&&l&&!l.savedId&&Nr.some(b=>b.id===l.base)?Rc(l.spec):null;l&&c&&(G.spec=l.base,r.value=l.base,po().load(c,!0),fe("pv-name").value=l.name,$t(Te.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),$a(),fe("pv-name").addEventListener("input",Oc),fe("pv-save").addEventListener("click",()=>{qm(!1)}),fe("pv-save-new").addEventListener("click",()=>{qm(!0)}),fe("pv-saved").addEventListener("change",b=>{let g=b.target.value;g&&Gm(g,i)}),fe("pv-delete").addEventListener("click",async()=>{let b=fe("pv-name").value||"this skin";if(!(!Te.id||!confirm(`Delete ${b}? This can't be undone.`))){try{await Hm(Te.id),Te.id="",Te.spec=null,history.replaceState(null,"",location.pathname),await Pc(),Oc(),$t(`Deleted ${b}. What's on screen stays until you leave or press Undo all changes.`)}catch(g){$t(g.message)}$a()}}),fe("pv-zoom").addEventListener("click",()=>{G.zoom=!G.zoom,Ea()}),new ResizeObserver(()=>Ea()).observe(fe("pv-fit").parentElement);let p=()=>Ea();La.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=fe("pv-a11y-btn"),m=fe("pv-a11y-menu");for(let b of m.querySelectorAll("input[data-a11y]")){let g=b.dataset.a11y;b.checked=!!u[g],document.body.classList.toggle(`pv-${g}`,b.checked),b.addEventListener("change",()=>{u[g]=b.checked,document.body.classList.toggle(`pv-${g}`,b.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let f=b=>{m.hidden=!b,h.setAttribute("aria-expanded",String(b))};h.addEventListener("click",()=>{f(m.hasAttribute("hidden")),m.hidden||m.querySelector("input")?.focus()}),m.addEventListener("keydown",b=>{b.key==="Escape"&&(f(!1),h.focus())}),addEventListener("pointerdown",b=>{!m.hidden&&!b.target.closest?.(".pv-a11y")&&f(!1)});let v="musewith-preview-tips";try{fe("pv-tips").hidden=localStorage.getItem(v)==="seen"}catch{fe("pv-tips").hidden=!1}fe("pv-tips-ok").addEventListener("click",()=>{fe("pv-tips").hidden=!0;try{localStorage.setItem(v,"seen")}catch{}});let x=b=>b?po().undo():po().redo();fe("pv-undo").addEventListener("click",()=>x(!0)),fe("pv-redo").addEventListener("click",()=>x(!1));let w=b=>{if(!(b.ctrlKey||b.metaKey))return!1;let g=b.key.toLowerCase();if(g==="z")x(!b.shiftKey);else if(g==="y")x(!1);else return!1;return!0};addEventListener("keydown",b=>{let g=b.target;g&&(g.closest("input, textarea, [contenteditable]")||g.tagName==="WA-INPUT")||w(b)&&b.preventDefault()}),tg=w,Fc(),ng=()=>{if(s.redraw(),fe("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let b=document.querySelector(".tune-inspect h3");b&&(b.tabIndex=-1,b.focus())}},r.addEventListener("change",()=>{G.spec=r.value,G.scroll=null,s.redraw(),Fo()}),document.addEventListener("click",b=>{let g=b.target.closest(".pv-tools button, .pv-framebar button");if(g){if(g.dataset.page)G.page=g.dataset.page,G.scroll=null;else if(g.dataset.themePick)G.theme=g.dataset.themePick,G.extra=null;else if(g.dataset.viewer)G.viewer=g.dataset.viewer;else if(g.dataset.width)G.width=g.dataset.width,G.zoom=!1;else return;s.redraw(),Fo()}}),await Fo(),s.redraw()}yw().catch(e=>{console.error(e),og("The builder didn't load. Please refresh the page and try again.")});})();
