"use strict";(()=>{var oo=["top","under","left","right","bottom"],Wr=["header","navigation","crumbs"],$a=/^box:c([1-9]\d?)$/;var Ur=e=>$a.test(e),Aa=e=>Wr.includes(e)||Ur(e),on=e=>`box-${e.slice(4)}`,Ea=e=>`mw-c-${e.replace(":","-")}`;var Oc=e=>e&&"side"in e?"side":"bar",rr={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},La={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},jr=e=>Ur(e)?"Your box":La[e],xn=e=>e?oo.flatMap(t=>e.regions[t].filter(Ur)):[];function Pc(e){let t=new Set(xn(e));if(t.size>=8)return null;for(let o=1;;o++)if(!t.has(`box:c${o}`))return`box:c${o}`}function Ma(e,t){return Ur(e)?[...oo]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function Bs(e,t){let o={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(o.top=["header"],o[t.side==="right"?"right":"left"]=["navigation"]):o.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:o}}function Gr(e,t){let o=[];for(let s of Wr){let i=oo.filter(a=>e.regions[a].includes(s));i.length!==1?o.push(`${La[s]} must sit in exactly one region`):Ma(s,t).includes(i[0])||o.push(`${La[s]} can't go in ${rr[i[0]]}`)}let n=oo.flatMap(s=>e.regions[s]);for(let s of n)Aa(s)||o.push(`There is no container "${s}"`);let r=n.filter(Ur);new Set(r).size!==r.length&&o.push("A box shows twice"),r.length>8&&o.push("At most 8 boxes");for(let s of oo)new Set(e.regions[s]).size!==e.regions[s].length&&o.push(`A container shows twice in ${rr[s]}`);for(let[s,i]of Object.entries(e.sizes??{}))n.includes(s)||o.push(`Sizes for "${s}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&o.push(`${jr(s)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&o.push(`${jr(s)}: height runs 0 to 800 px`);for(let s of["left","right"]){let i=e.sideWidth?.[s];i!==void 0&&(i<140||i>480)&&o.push(`The ${s} side runs 140 to 480 px wide`)}return o}function Ic(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),xn(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[o,n]of Object.entries(e.sizes??{})){let r=[];n.width==="full"?r.push("width: 100%","max-width: none"):n.width&&r.push("width: 100%",`max-width: min(100%, ${n.width.px}px)`,"box-sizing: border-box"),n.align&&r.push(`margin-left: ${n.align==="start"?"0":"auto"}`,`margin-right: ${n.align==="end"?"0":"auto"}`),n.minHeight&&r.push(`min-height: ${n.minHeight}px`),r.length&&t.push(`.${Ea(o)} { ${r.map(s=>`${s} !important`).join("; ")}; }`)}for(let o of["left","right"]){let n=e.sideWidth?.[o];n&&t.push(`@media (min-width: 601px) { .mwz-${o} { width: ${n}px; } .mw-navigation-side-${o} { --sidebar-width: ${n}px; --rail-width: ${n}px; } }`)}return t.join(`
`)}function qr(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(o,n,r="")=>/\sclass=(["'])/.test(r)?`<${n}${r.replace(/\sclass=(["'])/,(s,i)=>` class=${i}${Ea(t)} `)}>`:`<${n} class="${Ea(t)}"${r}>`)}function zc(e){return xn(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${on(t)}}}</div><!--/mw-box-->`).join("")}var Fc=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,Ds={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var tt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Nc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Bc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Dc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},Hs=["topLeft","topRight","bottomRight","bottomLeft"],Hc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Vc=120,jc=["boxed","wide","full"],Wc={boxed:"Boxed",wide:"Wide",full:"Full screen"},Ta={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},Uc=["jcink","larger","largest"],Gc={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},qc={larger:12,largest:14},Xc={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},Kc={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},Yc={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},Zc={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Jc={top:"Top",center:"Center",bottom:"Bottom"};var Qc={both:"Icons and words",icons:"Icons only"},ed={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Ra=[14,32];var _a=3,td=24;function od(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var kn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Vs=Object.keys(kn),Oa={words:"Words",emoji:"Emoji",both:"Emoji and words"},nd=30;function js(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var no={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Ws={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},Us={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line"},rd={divider:"hd-divider"},fo=["fact","link","text"],sd={pill:"Pill",box:"Box",line:"Plain line"},id={pill:"Pill",button:"Button",text:"Plain text link"},Km=40,ad=999;function sr(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var Gs=400;function ir(e){return e.trim().length>0&&e.length<=Gs&&!/[<>]/.test(e)}function ro(e){return e.trim().length>0&&e.length<=Km&&!/[<>]/.test(e)}var It=24,ld=5;var cd=["blur","field","image","color","gradient","group"],dd={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},pd={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},ud={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},hd=["image","color","gradient"],jo=24,so=10,fd=99,Ue=400,Pa=8,ar=64,Lo=48,lr=Pa,Xr=Ue,cr=60,qs=1280,md=-1,gd=6,Xs=400,mo=["start","center","end"];var Ia=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var dr={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},bd={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},wd={left:"Left",center:"Center",right:"Right",justify:"Both edges"},za={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},vd={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},yd=4,xd={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},kd={bottom:"Bottom",top:"Top",both:"Top and bottom"},Fa=[4,48],Sd={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var Kr=[12,120],Cd={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},Wo=[24,1200],Ed={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Na=80,Ld=20,$d=4,Ad=3,Md=80,Yr=2e3,Td={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Rd={none:"Once",both:"Tiled",x:"Across",y:"Down"},_d={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function Ba(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var Da=200;var Sn={cols:12,gapX:8,gapY:6,place:{}};function Ys(e){return e.fine?{gapY:0,rowMin:Pa,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var Ks=(e,t,o,n)=>{let r=Math.round(Number(e));return Number.isFinite(r)?Math.max(t,Math.min(o,r)):n},Od=e=>mo.includes(e)?e:void 0;function Zs(e,t){if(!e)return null;let o=Ks(e.c,1,t,0);if(!o)return null;let n={c:o,w:Ks(e.w,1,t-o+1,1),r:Ks(e.r,1,Ue,1),h:Ks(e.h,1,Ue,1)},r=Od(e.x),s=Od(e.y);return r&&(n.x=r),s&&(n.y=s),n}var Cn=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Zr=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function En(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var Id=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function zd(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(o=>o.phone&&!o.hidden))}var Pd=(e,t,o)=>e&&t?`${e}${o}${t}`:e||t;function Js(e){let t=En(e.phone);if(!e.cell)return t;let o=Jm(e.cell,e.layer);return{attrs:Pd(o.attrs,t.attrs," "),style:Pd(o.style,t.style,";")}}function Qs(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${Zm(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var Ym=40;function Zm(e){if(e.fill||e.fine)return"";let t=Zr(e.cells),o=new Set;for(let s of e.cells)for(let i=s.r;i<s.r+s.h;i++)o.add(i);let n=[],r=!1;for(let s=1;s<=t;s++)o.has(s)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(Ym,e.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function Jm(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Ha(e,t,o=12){let n={};if(t==="column")e.forEach((s,i)=>n[s]={c:1,w:o,r:i+1,h:1});else for(let s=0,i=1;s<e.length;s+=o,i++){let a=e.slice(s,s+o),l=Math.floor(o/a.length),c=1;a.forEach((p,d)=>{let u=d===a.length-1?o-c+1:l;n[p]={c,w:u,r:i,h:1},c+=u})}let r=Object.values(n).reduce((s,i)=>Math.max(s,i.r+i.h-1),1);return{cols:o,rows:r,cells:n}}function Fd(e,t,o,n=[]){let r=e[t];return r?r.fits.includes(o):n.includes(o)}var ei=/^[a-z][a-z0-9-]{0,31}$/,ur=/^c\d+$/,Qm=19,go=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,eg=e=>go.exec(e)?.[1]??e,ti=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Ae=e=>e.startsWith("el:")&&ti.test(e.slice(3)),Ln="el",Wt=(e,t)=>`slot:${e}/${t}`;var $o=e=>e.pieces.filter(t=>!t.hidden),bo=e=>e.pieces.filter(t=>t.hidden),tg=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:$o(e)}:e,ct=e=>typeof e=="string"?e:e.kind,He=e=>typeof e=="string",og=e=>fo.includes(e),io=(e,t)=>t.block??e.blocks[ct(t.entry)];function Qr(e,t,o){let n=ct(o.entry),r=io(t,o);if(!r)return`does not take "${n}"`;if(!e.scope)return t.kinds.includes(n)&&!o.block?null:`does not take "${n}"`;let s=e.scope[r];return s?s.kind!==n?`block "${r}" is not a ${n}`:Fd(e.scope,r,t.template)?null:`"${n}" cannot go in ${t.template}`:`has no block "${r}"`}function Uo(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var nn=(e,t)=>e.r-t.r||e.c-t.c,ng=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function pr(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function oi(e,t,o,n=r=>r.cell){let r=[],s=[];e.forEach((i,a)=>{let l=n(i,a),c=Zs(l!==void 0?l:o[ct(i.entry)],t);c&&!r.some(p=>Cn(p.cell,c))?r.push({...i,cell:c}):s.push(i)});for(let i of s){let a=ng(r.map(l=>l.cell))+1;a>Ue||r.push({...i,cell:{c:1,w:t,r:a,h:1}})}return r.sort((i,a)=>nn(i.cell,a.cell))}function es(e,t){let o=$o(e).map(({cell:d,layer:u,...h})=>h),n=bo(e).map(({cell:d,layer:u,...h})=>h);if(t.grid)return{pieces:[...oi(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:pr(t.grid)};let r=t.layout??Ha(t.default,t.axis),s=o.filter(d=>He(d.entry)).map(d=>d.id),i=t.default.filter(d=>s.includes(d)),l=s.every((d,u)=>d===i[u]&&r.cells[d])?r:Ha(o.map(d=>d.id),t.axis,r.cols),c=o.reduce((d,u)=>l.cells[u.id]?Math.max(d,l.cells[u.id].r+l.cells[u.id].h-1):d,0),p=o.map(d=>({...d,cell:{...l.cells[d.id]??{c:1,w:r.cols,r:++c,h:1}}}));return p.sort((d,u)=>nn(d.cell,u.cell)),{pieces:[...p,...n],grid:{...pr(Sn),cols:r.cols}}}function Ao(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:oi(t,e.grid.cols,e.grid.place,()=>{}),grid:pr(e.grid)}:{pieces:t}}function ao(e,t,o,n){let r=e.parts[t];return(r&&e.layout?.boxes[Wt(r.part,n)])??Ao(o)}function rg(e,t){let o=e.parts[t],n={};if(!o)return n;let r=`slot:${o.part}/`;for(let[s,i]of Object.entries(e.layout?.boxes??{}))s.startsWith(r)&&(n[s.slice(r.length)]=i);return n}function hr(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(rg(e,t)).map(([i,a])=>[i,tg(a)])),r=e.layout?.canvases?.[`${o.part}/main`],s=Object.keys(n).length?{...o,slots:n}:o;return r?{...s,canvas:r}:s}function Jr(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],ni(e.layout)&&delete e.layout)}var ni=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function ri(e){let t=new Set(Object.values(e.parts).map(r=>r?.part)),o=r=>{let s=/^([\w-]+\.[\w-]+)\//.exec(r)?.[1];return!!s&&!t.has(s)};for(let r of Object.keys(e.layout?.boxes??{})){let s=/^slot:([^/]+)\//.exec(r);if(s&&!t.has(s[1])||r.startsWith("el:")&&o(r.slice(3))){Jr(e,r,null);continue}let i=e.layout.boxes[r];i.pieces.some(a=>Ae(a.id)&&o(a.id.slice(3)))&&Jr(e,r,{...i,pieces:i.pieces.filter(a=>!(Ae(a.id)&&o(a.id.slice(3))))})}let n=e.layout?.canvases;if(n){for(let r of Object.keys(n))t.has(r.slice(0,r.lastIndexOf("/")))||delete n[r];Object.keys(n).length||delete e.layout.canvases,ni(e.layout)&&delete e.layout}}function lo(e,t){let o=xn(e.layout?.page),n=e.parts.header?.part,r=n?t.parts[n]:void 0;if(!o.length||!n||!r||o.every(i=>r.slots[on(i)]))return t;let s={...r.slots};for(let i of o)s[on(i)]={...Ds,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[n]:{...r,slots:s}}}}function zt(e,t){let o=lo(e,t),n=new Map;for(let r of tt){let s=e.parts[r],i=s&&o.parts[s.part];if(!(!s||!i))for(let[a,l]of Object.entries(i.slots)){let c=Uo(r,l.template),p=n.get(c)??[];p.push({section:r,slot:a,def:l,arrangement:ao(e,r,l,a)}),n.set(c,p)}}return n}function sg(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function si(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}function ii(e,t){let o=new Set(e.map(n=>n.id));if(!o.has(t))return t;for(let n=2;n<=Qm;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return null}var An=e=>e.flatMap(t=>t.arrangement.pieces),ig=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],ai=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function ag(e,t,o){let n=o.split("@")[0],r=n.replace(/~\d{1,2}$/,""),s=/~(\d{1,2})$/.exec(n)?.[1];for(let[,i]of zt(e,t))for(let{def:a,arrangement:l}of i)for(let c of l.pieces)if(io(a,c)===r&&(s?c.id.endsWith(`~${s}`):!go.test(c.id)))return a.template;return null}function ts(e,t,o,n,r,s){let i=ai(t,o);if(!i)return`has no element ${o}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(s.template))return`cannot go in ${s.template}`;let a=i.home??ag(e,t,o);return a&&!ig(a).includes(s.template)?`stays in ${a}`:i.inner?.includes(`${n}/${r}`)||i.home===null&&i.inner?.includes(r)?"cannot move inside itself":i.stay&&!i.stay.includes(`${n}/${r}`)?"is read by a script where it is":null}function os(e,t){for(let[o,n]of Object.entries(e.layout?.boxes??{})){let r=n.pieces.find(s=>s.id===`el:${t}`);if(r)return{key:o,piece:r}}return null}function li(e,t,o){let n=lo(e,t),r=[],s=new Map;for(let l of tt){let c=e.parts[l];if(!c)continue;let p=n.parts[c.part];if(!p){r.push(`${l}: unknown part ${c.part}`);continue}p.section!==l&&r.push(`${l}: ${c.part} is a ${p.section} part`),s.set(c.part,l)}for(let l of Object.keys(e.layout?.boxes??{})){if(l.startsWith("el:")){Ae(l)||r.push(`unknown box "${l}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(l);c?s.has(c[1])?n.parts[c[1]]?.slots[c[2]]||r.push(`${c[1]} has no slot "${c[2]}"`):r.push(`box "${l}": ${c[1]} is not picked`):r.push(`unknown box "${l}"`)}for(let[l,c]of zt(e,n))o&&!o.has(l)||r.push(...lg(l,c,n));let i=new Set;for(let[l,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(l);for(let d of c.pieces){if(!Ae(d.id))continue;i.has(d.id)&&r.push(`"${d.id}" sits in two boxes`),i.add(d.id);let u=p?n.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&n.elements){let h=ts(e,n,d.id.slice(3),p[1],p[2],u);h&&r.push(`${l}: ${d.id} ${h}`)}!p&&!d.hidden&&r.push(`${l}: elements only rest hidden here`)}}for(let[l,c]of Object.entries(e.layout?.canvases??{}))for(let p of c.pieces)Ae(p.id)&&(i.has(p.id)&&r.push(`"${p.id}" sits in two boxes`),i.add(p.id),n.elements&&!n.elements[p.id.slice(3).replace(/~\d{1,2}@/,"@")]&&r.push(`canvas ${l}: ${p.id} is no element`));let a=e.layout?.page;return a&&r.push(...Gr(a,$n(e,n))),r}function $n(e,t){let o=e.parts.navigation;return o&&t.parts[o.part]?.options?.includes("side")?"side":"bar"}function Nd(e,t){let o=e.layout?.page;if(!o||!Gr(o,$n(e,t)).length)return;let n=e.parts.navigation?.modifiers??{};o.regions=Bs($n(e,t),{place:n.place,side:n.side}).regions}function lg(e,t,o){let n=[],r=sg(t),s=new Map,i=new Set;for(let{section:a,slot:l,def:c,arrangement:p}of t){let d=`${a}/${l}`,u=p.pieces;u.length>It&&n.push(`${d}: more than ${It} pieces`);let h=new Set;for(let f of u){let m=ct(f.entry);if(Ae(f.id)||m===Ln){(!Ae(f.id)||m!==Ln)&&n.push(`${d}: element piece "${f.id}" is malformed`),h.has(f.id)&&n.push(`${d}: id "${f.id}" is used twice`),h.add(f.id);continue}let x=Qr(o,c,f);x&&n.push(`${d}: ${x}`),f.block&&f.block===c.blocks[m]&&n.push(`${d}: "${f.id}" names the block it has anyway`),He(f.entry)?(og(m)&&n.push(`${d}: "${m}" needs its settings`),(eg(f.id)!==m||!(ei.test(f.id)||go.test(f.id)))&&n.push(`${d}: piece "${m}" has id "${f.id}"`),f.id!==m&&o.scope?.[io(c,f)??""]?.copyable===!1&&n.push(`${d}: "${m}" cannot be copied`),s.set(f.id,(s.get(f.id)??0)+1)):(ur.test(f.id)||n.push(`${d}: buyer-made piece has id "${f.id}"`),i.has(f.id)&&n.push(`${e}: id "${f.id}" is used twice`),i.add(f.id),f.settings&&n.push(`${d}: "${f.id}" takes no settings`)),h.has(f.id)&&n.push(`${d}: id "${f.id}" is used twice`),h.add(f.id)}for(let f of p.pieces){let m=f.phone;m&&(!m.hide&&m.order===void 0&&n.push(`${d}: "${f.id}" has an empty phone rule`),m.order!==void 0&&!(Number.isInteger(m.order)&&m.order>=0&&m.order<=fd)&&n.push(`${d}: "${f.id}" has phone order ${m.order}`))}if(p.grid){let f=p.grid;f.cols>=1&&f.cols<=jo||n.push(`${d}: ${f.cols} columns`),f.rows!==void 0&&!(f.rows>=1&&f.rows<=Ue)&&n.push(`${d}: ${f.rows} rows`),f.gapX>=0&&f.gapX<=ar&&f.gapY>=0&&f.gapY<=ar||n.push(`${d}: gaps out of range`),f.rowMin>=0&&f.rowMin<=Xs||n.push(`${d}: row height out of range`),p.lined&&n.push(`${d}: a grid cannot be lined up`);let m=$o(p);m.forEach((g,y)=>{let v=g.cell;if(!v)return n.push(`${d}: "${g.id}" has no cell`);(v.c<1||v.w<1||v.c+v.w-1>f.cols||v.r<1||v.h<1||v.r+v.h-1>Ue)&&n.push(`${d}: "${g.id}" sits outside the grid`);let b=m[y-1]?.cell;b&&nn(b,v)>0&&n.push(`${d}: pieces are not in reading order`)});for(let g of bo(p)){let y=g.cell;y&&(y.c<1||y.w<1||y.c+y.w-1>f.cols||y.r<1||y.h<1||y.r+y.h-1>Ue)&&n.push(`${d}: "${g.id}" sits outside the grid`)}for(let g of p.pieces)g.layer!==void 0&&!(Number.isInteger(g.layer)&&Math.abs(g.layer)<=so)&&n.push(`${d}: "${g.id}" has layer ${g.layer}`);let x=p.pieces.findIndex(g=>g.hidden);x>=0&&p.pieces.slice(x).some(g=>!g.hidden)&&n.push(`${d}: hidden pieces come last`)}else{for(let f of p.pieces)f.cell&&n.push(`${d}: "${f.id}" has a cell in a flow spot`);for(let f of p.pieces)f.layer!==void 0&&n.push(`${d}: "${f.id}" has a layer in a flow spot`)}}for(let[a,l]of s)l>Math.max(1,r.get(a)??0)&&n.push(`${e}: "${a}" shows ${l} times`);return n}var rn=class extends Error{},Bd=(e,t)=>$n(e,t);function ci(e,t){if(e.layout?.page)return e.layout.page;let o=e.parts.navigation?.modifiers??{};return Bs(Bd(e,t),{place:o.place,side:o.side})}var cg=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function dg(e,t,o){o.sizes&&!Object.keys(o.sizes).length&&delete o.sizes,o.sideWidth&&!Object.keys(o.sideWidth).length&&delete o.sideWidth;let{page:n,...r}=e.layout??{boxes:{}},s={...e,layout:r};if(!o.sizes&&!o.sideWidth&&cg(o.regions,ci(s,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=o}function Dd(e,t,o,n){let r=Bd(e,o),s=structuredClone(ci(e,o));switch(t.t){case"region":{if(!Ma(t.container,r).includes(t.region))throw new rn(`${jr(t.container)} can't go in ${rr[t.region]}`);for(let l of oo)s.regions[l]=s.regions[l].filter(c=>c!==t.container);let a=s.regions[t.region];if(a.splice(Math.max(0,Math.min(t.index,a.length)),0,t.container),t.container==="navigation"&&r==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}n.push(`${jr(t.container)} moved to ${rr[t.region]}`);break}case"size":{let a={...s.sizes??{}};t.size&&Object.keys(t.size).length?a[t.container]=t.size:delete a[t.container],s.sizes=a;break}case"addBox":{let a=Pc(s);if(!a)throw new rn("A page holds 8 boxes at most");let l=s.regions[t.region];l.splice(Math.max(0,Math.min(t.index,l.length)),0,a),n.push(`A new box in ${rr[t.region]}`);break}case"removeBox":{if(!oo.some(p=>s.regions[p].includes(t.container)))throw new rn("That box is not on the page");let a=e.parts.header?.part,l=a?Wt(a,on(t.container)):"",c=e.layout?.boxes[l];if(c&&$o(c).length)throw new rn("Move its pieces out first");for(let p of oo)s.regions[p]=s.regions[p].filter(d=>d!==t.container);s.sizes&&delete s.sizes[t.container],c&&delete e.layout.boxes[l];break}case"sideWidth":{let a={...s.sideWidth??{}};t.px===null?delete a[t.side]:a[t.side]=Math.round(t.px),s.sideWidth=a;break}}let i=Gr(s,r);if(i.length)throw new rn(i[0]);dg(e,o,s)}var Hd=e=>e instanceof rn;function di(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function fr(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Va(e){let{r:t,g:o,b:n}=di(e);return .2126*fr(t)+.7152*fr(o)+.0722*fr(n)}function nt(e,t){let o=Va(e),n=Va(t),[r,s]=o>=n?[o,n]:[n,o];return(r+.05)/(s+.05)}function mr(e){let{r:t,g:o,b:n}=di(e),r=fr(t),s=fr(o),i=fr(n),a=(r*.4124+s*.3576+i*.1805)/.95047,l=r*.2126+s*.7152+i*.0722,c=(r*.0193+s*.1192+i*.9505)/1.08883,p=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,d=p(a),u=p(l),h=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-h)}}function Vd({r:e,g:t,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function Mo(e,t,o){let n=di(e),r=di(t);return Vd({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function gr(e,t,o=4.5){let r=t.every(s=>Va(s)<.18)?"#ffffff":"#000000";for(let s=0;s<=100;s++){let i=Mo(e,r,s/100);if(t.every(a=>nt(i,a)>=o))return i}return r}function Mn(e,t,o,n=4.5){for(let r=0;r<=100;r++){let s=Mo(e,o,r/100);if(t.every(i=>nt(s,i)>=n))return s}return null}function pi(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,s=r(o)*.95047,i=r(t),a=r(n)*1.08883,l=[s*3.2406+i*-1.5372+a*-.4986,s*-.9689+i*1.8758+a*.0415,s*.0557+i*-.204+a*1.057],[c,p,d]=l.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return Vd({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jd=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wd=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ui=globalThis,hi=ui.ShadowRoot&&(ui.ShadyCSS===void 0||ui.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ja=Symbol(),Ud=new WeakMap,ns=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==ja)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(hi&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=Ud.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Ud.set(o,t))}return t}toString(){return this.cssText}},Gd=e=>new ns(typeof e=="string"?e:e+"",void 0,ja),ve=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,r,s)=>n+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[s+1],e[0]);return new ns(o,e,ja)},qd=(e,t)=>{if(hi)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),r=ui.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,e.appendChild(n)}},Wa=hi?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return Gd(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:pg,defineProperty:ug,getOwnPropertyDescriptor:hg,getOwnPropertyNames:fg,getOwnPropertySymbols:mg,getPrototypeOf:gg}=Object,fi=globalThis,Xd=fi.trustedTypes,bg=Xd?Xd.emptyScript:"",wg=fi.reactiveElementPolyfillSupport,rs=(e,t)=>e,ss={toAttribute(e,t){switch(t){case Boolean:e=e?bg:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},mi=(e,t)=>!pg(e,t),Kd={attribute:!0,type:String,converter:ss,reflect:!1,useDefault:!1,hasChanged:mi};Symbol.metadata??=Symbol("metadata"),fi.litPropertyMetadata??=new WeakMap;var Go=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=Kd){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(t,n,o);r!==void 0&&ug(this.prototype,t,r)}}static getPropertyDescriptor(t,o,n){let{get:r,set:s}=hg(this.prototype,t)??{get(){return this[o]},set(i){this[o]=i}};return{get:r,set(i){let a=r?.call(this);s?.call(this,i),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Kd}static _$Ei(){if(this.hasOwnProperty(rs("elementProperties")))return;let t=gg(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(rs("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(rs("properties"))){let o=this.properties,n=[...fg(o),...mg(o)];for(let r of n)this.createProperty(r,o[r])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let r of n)o.unshift(Wa(r))}else t!==void 0&&o.push(Wa(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return qd(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){let s=(n.converter?.toAttribute!==void 0?n.converter:ss).toAttribute(o,n.type);this._$Em=t,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(t,o){let n=this.constructor,r=n._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let s=n.getPropertyOptions(r),i=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:ss;this._$Em=r;let a=i.fromAttribute(o,s.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,o,n,r=!1,s){if(t!==void 0){let i=this.constructor;if(r===!1&&(s=this[t]),n??=i.getPropertyOptions(t),!((n.hasChanged??mi)(s,o)||n.useDefault&&n.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:r,wrapped:s},i){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??o??this[t]),s!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,s]of n){let{wrapped:i}=s,a=this[r];i!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,s,a)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};Go.elementStyles=[],Go.shadowRootOptions={mode:"open"},Go[rs("elementProperties")]=new Map,Go[rs("finalized")]=new Map,wg?.({ReactiveElement:Go}),(fi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ga=globalThis,Yd=e=>e,gi=Ga.trustedTypes,Zd=gi?gi.createPolicy("lit-html",{createHTML:e=>e}):void 0,qa="$lit$",qo=`lit$${Math.random().toFixed(9).slice(2)}$`,Xa="?"+qo,vg=`<${Xa}>`,_n=document,as=()=>_n.createComment(""),ls=e=>e===null||typeof e!="object"&&typeof e!="function",Ka=Array.isArray,np=e=>Ka(e)||typeof e?.[Symbol.iterator]=="function",Ua=`[ 	
\f\r]`,is=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Jd=/-->/g,Qd=/>/g,Tn=RegExp(`>|${Ua}(?:([^\\s"'>=/]+)(${Ua}*=${Ua}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ep=/'/g,tp=/"/g,rp=/^(?:script|style|textarea|title)$/i,Ya=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),ae=Ya(1),sp=Ya(2),ip=Ya(3),xt=Symbol.for("lit-noChange"),Ge=Symbol.for("lit-nothing"),op=new WeakMap,Rn=_n.createTreeWalker(_n,129);function ap(e,t){if(!Ka(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Zd!==void 0?Zd.createHTML(t):t}var lp=(e,t)=>{let o=e.length-1,n=[],r,s=t===2?"<svg>":t===3?"<math>":"",i=is;for(let a=0;a<o;a++){let l=e[a],c,p,d=-1,u=0;for(;u<l.length&&(i.lastIndex=u,p=i.exec(l),p!==null);)u=i.lastIndex,i===is?p[1]==="!--"?i=Jd:p[1]!==void 0?i=Qd:p[2]!==void 0?(rp.test(p[2])&&(r=RegExp("</"+p[2],"g")),i=Tn):p[3]!==void 0&&(i=Tn):i===Tn?p[0]===">"?(i=r??is,d=-1):p[1]===void 0?d=-2:(d=i.lastIndex-p[2].length,c=p[1],i=p[3]===void 0?Tn:p[3]==='"'?tp:ep):i===tp||i===ep?i=Tn:i===Jd||i===Qd?i=is:(i=Tn,r=void 0);let h=i===Tn&&e[a+1].startsWith("/>")?" ":"";s+=i===is?l+vg:d>=0?(n.push(c),l.slice(0,d)+qa+l.slice(d)+qo+h):l+qo+(d===-2?a:h)}return[ap(e,s+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},cs=class e{constructor({strings:t,_$litType$:o},n){let r;this.parts=[];let s=0,i=0,a=t.length-1,l=this.parts,[c,p]=lp(t,o);if(this.el=e.createElement(c,n),Rn.currentNode=this.el.content,o===2||o===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=Rn.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let d of r.getAttributeNames())if(d.endsWith(qa)){let u=p[i++],h=r.getAttribute(d).split(qo),f=/([.?@])?(.*)/.exec(u);l.push({type:1,index:s,name:f[2],strings:h,ctor:f[1]==="."?wi:f[1]==="?"?vi:f[1]==="@"?yi:Pn}),r.removeAttribute(d)}else d.startsWith(qo)&&(l.push({type:6,index:s}),r.removeAttribute(d));if(rp.test(r.tagName)){let d=r.textContent.split(qo),u=d.length-1;if(u>0){r.textContent=gi?gi.emptyScript:"";for(let h=0;h<u;h++)r.append(d[h],as()),Rn.nextNode(),l.push({type:2,index:++s});r.append(d[u],as())}}}else if(r.nodeType===8)if(r.data===Xa)l.push({type:2,index:s});else{let d=-1;for(;(d=r.data.indexOf(qo,d+1))!==-1;)l.push({type:7,index:s}),d+=qo.length-1}s++}}static createElement(t,o){let n=_n.createElement("template");return n.innerHTML=t,n}};function On(e,t,o=e,n){if(t===xt)return t;let r=n!==void 0?o._$Co?.[n]:o._$Cl,s=ls(t)?void 0:t._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(e),r._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(t=On(e,r._$AS(e,t.values),r,n)),t}var bi=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,r=(t?.creationScope??_n).importNode(o,!0);Rn.currentNode=r;let s=Rn.nextNode(),i=0,a=0,l=n[0];for(;l!==void 0;){if(i===l.index){let c;l.type===2?c=new br(s,s.nextSibling,this,t):l.type===1?c=new l.ctor(s,l.name,l.strings,this,t):l.type===6&&(c=new xi(s,this,t)),this._$AV.push(c),l=n[++a]}i!==l?.index&&(s=Rn.nextNode(),i++)}return Rn.currentNode=_n,r}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},br=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,r){this.type=2,this._$AH=Ge,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=On(this,t,o),ls(t)?t===Ge||t==null||t===""?(this._$AH!==Ge&&this._$AR(),this._$AH=Ge):t!==this._$AH&&t!==xt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):np(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ge&&ls(this._$AH)?this._$AA.nextSibling.data=t:this.T(_n.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,r=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=cs.createElement(ap(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let s=new bi(r,this),i=s.u(this.options);s.p(o),this.T(i),this._$AH=s}}_$AC(t){let o=op.get(t.strings);return o===void 0&&op.set(t.strings,o=new cs(t)),o}k(t){Ka(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let s of t)r===o.length?o.push(n=new e(this.O(as()),this.O(as()),this,this.options)):n=o[r],n._$AI(s),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=Yd(t).nextSibling;Yd(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Pn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,r,s){this.type=1,this._$AH=Ge,this._$AN=void 0,this.element=t,this.name=o,this._$AM=r,this.options=s,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Ge}_$AI(t,o=this,n,r){let s=this.strings,i=!1;if(s===void 0)t=On(this,t,o,0),i=!ls(t)||t!==this._$AH&&t!==xt,i&&(this._$AH=t);else{let a=t,l,c;for(t=s[0],l=0;l<s.length-1;l++)c=On(this,a[n+l],o,l),c===xt&&(c=this._$AH[l]),i||=!ls(c)||c!==this._$AH[l],c===Ge?t=Ge:t!==Ge&&(t+=(c??"")+s[l+1]),this._$AH[l]=c}i&&!r&&this.j(t)}j(t){t===Ge?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},wi=class extends Pn{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ge?void 0:t}},vi=class extends Pn{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ge)}},yi=class extends Pn{constructor(t,o,n,r,s){super(t,o,n,r,s),this.type=5}_$AI(t,o=this){if((t=On(this,t,o,0)??Ge)===xt)return;let n=this._$AH,r=t===Ge&&n!==Ge||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,s=t!==Ge&&(n===Ge||r);r&&this.element.removeEventListener(this.name,this,n),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},xi=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){On(this,t)}},cp={M:qa,P:qo,A:Xa,C:1,L:lp,R:bi,D:np,V:On,I:br,H:Pn,N:vi,U:yi,B:wi,F:xi},yg=Ga.litHtmlPolyfillSupport;yg?.(cs,br),(Ga.litHtmlVersions??=[]).push("3.3.3");var dp=(e,t,o)=>{let n=o?.renderBefore??t,r=n._$litPart$;if(r===void 0){let s=o?.renderBefore??null;n._$litPart$=r=new br(t.insertBefore(as(),s),s,void 0,o??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Za=globalThis,sn=class extends Go{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=dp(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return xt}};sn._$litElement$=!0,sn.finalized=!0,Za.litElementHydrateSupport?.({LitElement:sn});var xg=Za.litElementPolyfillSupport;xg?.({LitElement:sn});(Za.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pp=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function kg(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function In(e,t,o="vertical",n="smooth"){let r=kg(e,t),s=r.top+t.scrollTop,i=r.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(i<a?t.scrollTo({left:i,behavior:n}):i+e.clientWidth>l&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(s<c?t.scrollTo({top:s,behavior:n}):s+e.clientHeight>p&&t.scrollTo({top:s-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ye(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,r)=>{let{update:s}=n,i=Array.isArray(e)?e:[e];n.update=function(a){i.forEach(l=>{let c=l;if(a.has(c)){let p=a.get(c),d=this[c];p!==d&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](p,d)}}),s.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sg=Object.defineProperty,Cg=Object.getOwnPropertyDescriptor,up=e=>{throw TypeError(e)},w=(e,t,o,n)=>{for(var r=n>1?void 0:n?Cg(t,o):t,s=e.length-1,i;s>=0;s--)(i=e[s])&&(r=(n?i(t,o,r):i(r))||r);return n&&r&&Sg(t,o,r),r},hp=(e,t,o)=>t.has(e)||up("Cannot "+o),fp=(e,t,o)=>(hp(e,t,"read from private field"),o?o.call(e):t.get(e)),mp=(e,t,o)=>t.has(e)?up("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),gp=(e,t,o,n)=>(hp(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ze=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Eg={attribute:!0,type:String,converter:ss,reflect:!1,hasChanged:mi},Lg=(e=Eg,t,o)=>{let{kind:n,metadata:r}=o,s=globalThis.litPropertyMetadata.get(r);if(s===void 0&&globalThis.litPropertyMetadata.set(r,s=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),s.set(o.name,e),n==="accessor"){let{name:i}=o;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(i,l,e,!0,a)},init(a){return a!==void 0&&this.C(i,void 0,e,a),a}}}if(n==="setter"){let{name:i}=o;return function(a){let l=this[i];t.call(this,a),this.requestUpdate(i,l,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function S(e){return(t,o)=>typeof o=="object"?Lg(e,t,o):((n,r,s)=>{let i=r.hasOwnProperty(s);return r.constructor.createProperty(s,n),i?Object.getOwnPropertyDescriptor(r,s):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function rt(e){return S({...e,state:!0,attribute:!1})}/**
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
 */function we(e,t){return(o,n,r)=>{let s=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return zn(o,n,{get(){let l=i.call(this);return l===void 0&&(l=s(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return zn(o,n,{get(){return s(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $g=ve`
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
`,Ag=/;\s+$/;function Mg(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function bp(e){let{property:t,value:o,element:n}=e;if(o){let r=n.getAttribute("style")||"";r&&(r.match(Ag)||(r+=";"),r+=" ");let s=`${t}: ${o}`;return r.includes(s)?void 0:`${r}${s};`}return null}var ki,qe=class extends sn{constructor(){super(),mp(this,ki,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[$g,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){fp(this,ki)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),gp(this,ki,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=bp({property:Mg(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=bp({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};ki=new WeakMap;w([S()],qe.prototype,"dir",2);w([S()],qe.prototype,"lang",2);w([S({type:Boolean,reflect:!0,attribute:"did-ssr"})],qe.prototype,"didSSR",2);var Ja=new Set,wr=new Map,Xo,Qa="ltr",el="en",wp=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(wp){let e=new MutationObserver(vp);Qa=document.documentElement.dir||"ltr",el=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function ds(...e){e.map(t=>{let o=t.$code.toLowerCase();wr.has(o)?wr.set(o,Object.assign(Object.assign({},wr.get(o)),t)):wr.set(o,t),Xo||(Xo=t)}),vp()}function vp(){wp&&(Qa=document.documentElement.dir||"ltr",el=document.documentElement.lang||navigator.language),[...Ja.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Si=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Ja.add(this.host)}hostDisconnected(){Ja.delete(this.host)}dir(){return`${this.host.dir||Qa}`.toLowerCase()}lang(){let t=`${this.host.lang||el}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return Xo?Xo.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let s=r.language.toLowerCase(),i=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=wr.get(`${s}-${i}`),l=wr.get(s);return{locale:r,language:s,region:i,primary:a,secondary:l}}exists(t,o){var n;let{primary:r,secondary:s}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[t]||s&&s[t]||o.includeFallback&&Xo&&Xo[t])}term(t,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),s;if(n&&n[t])s=n[t];else if(r&&r[t])s=r[t];else if(Xo&&Xo[t])s=Xo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof s=="function"?s(...o):s}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yp={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};ds(yp);var xp=yp;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dt=class extends Si{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};ds(xp);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Zt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},an=e=>(...t)=>({_$litDirective$:e,values:t}),To=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Xe=an(class extends To{constructor(e){if(super(e),e.type!==Zt.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let r=!!t[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return xt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gt=class extends qe{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new dt(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&In(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.tabs.find(a=>a.matches(":focus")),s=this.localize.dir()==="rtl",i=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(s?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);i=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(s?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);i=this.findNextFocusableTab(a,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===i?0:-1}),["top","bottom"].includes(this.placement)&&In(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,r=e+n;for(;e<this.tabs.length;){if(o=this.tabs[r]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&In(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new jd({name:o.panel})),this.dispatchEvent(new Wd({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ae`
      <div
        part="base tab-group"
        class=${Xe({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?ae`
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

          ${this.hasScrollControls?ae`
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
    `}};Gt.css=pp;w([we(".tab-group")],Gt.prototype,"tabGroup",2);w([we(".body slot")],Gt.prototype,"defaultSlot",2);w([we(".nav")],Gt.prototype,"nav",2);w([rt()],Gt.prototype,"hasScrollControls",2);w([S({reflect:!0})],Gt.prototype,"active",2);w([S()],Gt.prototype,"placement",2);w([S()],Gt.prototype,"activation",2);w([S({attribute:"without-scroll-controls",type:Boolean})],Gt.prototype,"withoutScrollControls",2);w([ye("active")],Gt.prototype,"updateActiveTab",1);w([ye("withoutScrollControls",{waitUntilFirstUpdate:!0})],Gt.prototype,"updateScrollControls",1);Gt=w([ze("wa-tab-group")],Gt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kp=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tg=0,ln=class extends qe{constructor(){super(...arguments),this.attrId=++Tg,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return ae`
      <div
        part="base tab-panel"
        class=${Xe({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};ln.css=kp;w([S({reflect:!0})],ln.prototype,"name",2);w([S({type:Boolean,reflect:!0})],ln.prototype,"active",2);w([S({reflect:!0})],ln.prototype,"role",2);w([ye("active")],ln.prototype,"handleActiveChange",1);ln=w([ze("wa-tab-panel")],ln);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sp=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rg=0,Jt=class extends qe{constructor(){super(...arguments),this.attrId=++Rg,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,ae`
      <div
        part="base tab"
        class=${Xe({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Jt.css=Sp;w([we(".tab")],Jt.prototype,"tab",2);w([S({reflect:!0})],Jt.prototype,"panel",2);w([S({type:Boolean,reflect:!0})],Jt.prototype,"active",2);w([S({type:Boolean,reflect:!0})],Jt.prototype,"disabled",2);w([S({type:Number,reflect:!0})],Jt.prototype,"tabIndex",2);w([S({reflect:!0})],Jt.prototype,"slot",2);w([S({reflect:!0})],Jt.prototype,"role",2);w([ye("active")],Jt.prototype,"handleActiveChange",1);w([ye("disabled")],Jt.prototype,"handleDisabledChange",1);Jt=w([ze("wa-tab")],Jt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ci=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let r in t.validity){if(r==="valid")continue;let s=r;t.validity[s]&&o.invalidKeys.push(s)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ei=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _g=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),ht=class extends qe{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Ei))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[_g()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of e){let{isValid:s,message:i,invalidKeys:a}=r.checkValidity(this);s||(n||(n=i),a?.length>=0&&a.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};ht.formAssociated=!0;w([S({reflect:!0})],ht.prototype,"name",2);w([S({type:Boolean})],ht.prototype,"disabled",2);w([S({state:!0,attribute:!1})],ht.prototype,"valueHasChanged",2);w([S({state:!0,attribute:!1})],ht.prototype,"hasInteracted",2);w([S({attribute:"custom-error",reflect:!0})],ht.prototype,"customError",2);w([S({attribute:!1,state:!0,type:Object})],ht.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cp={small:"s",medium:"m",large:"l"},Ep=new Set;function Ro(e,t){t in Cp&&!Ep.has(`${e}:${t}`)&&(Ep.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Cp[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cn=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _o=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lp=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Li=ve`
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
 */var Ft=e=>e??Ge;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ap=Symbol.for(""),Og=e=>{if(e?.r===Ap)return e?._$litStatic$};var tl=(e,...t)=>({_$litStatic$:t.reduce((o,n,r)=>o+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Ap}),$p=new Map,ol=e=>(t,...o)=>{let n=o.length,r,s,i=[],a=[],l,c=0,p=!1;for(;c<n;){for(l=t[c];c<n&&(s=o[c],(r=Og(s))!==void 0);)l+=r+t[++c],p=!0;c!==n&&a.push(s),i.push(l),c++}if(c===n&&i.push(t[n]),p){let d=i.join("$$lit$$");(t=$p.get(d))===void 0&&(i.raw=i,$p.set(d,t=i)),o=a}return e(t,...o)},$i=ol(ae),Hv=ol(sp),Vv=ol(ip);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Se=class extends ht{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new cn(this,"[default]","start","end"),this.localize=new dt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Ci()]}handleSizeChange(){Ro(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),e.defaultPrevented))return;let s=this.constructLightDOMButton();this.parentElement?.append(s),s.click(),s.remove()},r=s=>{s===e&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Ei)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,r=!1;[...e].forEach(s=>{if(s.nodeType===Node.ELEMENT_NODE){let i=s;i.localName==="wa-icon"?(o=!0,t||(t=i.label!==void 0)):r=!0}else s.nodeType===Node.TEXT_NODE&&(s.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?tl`a`:tl`button`;return $i`
      <${t}
        part="base button"
        class=${Xe({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Ft(e?void 0:this.disabled)}
        type=${Ft(e?void 0:this.type)}
        title=${this.title}
        name=${Ft(e?void 0:this.name)}
        value=${Ft(e?void 0:this.value)}
        href=${Ft(e?this.href:void 0)}
        target=${Ft(e?this.target:void 0)}
        download=${Ft(e?this.download:void 0)}
        rel=${Ft(e&&this.rel?this.rel:void 0)}
        role=${Ft(e?void 0:"button")}
        aria-disabled=${Ft(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?$i`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?$i`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Se.shadowRootOptions={...ht.shadowRootOptions,delegatesFocus:!0};Se.css=[Lp,Li,_o];w([we(".button")],Se.prototype,"button",2);w([we("slot:not([name])")],Se.prototype,"labelSlot",2);w([rt()],Se.prototype,"invalid",2);w([rt()],Se.prototype,"isIconButton",2);w([S()],Se.prototype,"title",2);w([S({reflect:!0})],Se.prototype,"variant",2);w([S({reflect:!0})],Se.prototype,"appearance",2);w([S({reflect:!0})],Se.prototype,"size",2);w([ye("size")],Se.prototype,"handleSizeChange",1);w([S({attribute:"with-caret",type:Boolean,reflect:!0})],Se.prototype,"withCaret",2);w([S({attribute:"with-start",type:Boolean})],Se.prototype,"withStart",2);w([S({attribute:"with-end",type:Boolean})],Se.prototype,"withEnd",2);w([S({type:Boolean})],Se.prototype,"disabled",2);w([S({type:Boolean,reflect:!0})],Se.prototype,"loading",2);w([S({type:Boolean,reflect:!0})],Se.prototype,"pill",2);w([S()],Se.prototype,"type",2);w([S({reflect:!0})],Se.prototype,"name",2);w([S({reflect:!0})],Se.prototype,"value",2);w([S({reflect:!0})],Se.prototype,"href",2);w([S()],Se.prototype,"target",2);w([S()],Se.prototype,"rel",2);w([S()],Se.prototype,"download",2);w([S({attribute:"formaction"})],Se.prototype,"formAction",2);w([S({attribute:"formenctype"})],Se.prototype,"formEnctype",2);w([S({attribute:"formmethod"})],Se.prototype,"formMethod",2);w([S({attribute:"formnovalidate",type:Boolean})],Se.prototype,"formNoValidate",2);w([S({attribute:"formtarget"})],Se.prototype,"formTarget",2);w([ye("disabled",{waitUntilFirstUpdate:!0})],Se.prototype,"handleDisabledChange",1);w([ye("href")],Se.prototype,"handleHrefChange",1);w([ye("loading",{waitUntilFirstUpdate:!0})],Se.prototype,"handleLoadingChange",1);Se=w([ze("wa-button")],Se);Se.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mp=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nl=class extends qe{constructor(){super(...arguments),this.localize=new dt(this)}render(){return ae`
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
    `}};nl.css=Mp;nl=w([ze("wa-spinner")],nl);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tp=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rp=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _p=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rl="",sl="";function dn(){return rl||(rl=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),rl}function ps(){return sl||(sl=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),sl}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pg="",il="";function Op(){return Pg.replace(/\/$/,"")}function Ig(e){il=e}function Pp(){if(!il){let e=document.querySelector("[data-fa-kit-code]");e&&Ig(e.getAttribute("data-fa-kit-code")||"")}return il}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ip="7.3.0";function al(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function zg(e,t,o){let n=al(e,t,o),r=Op();if(r)return`${r}/${n}/${e}.svg`;let s=Pp();return s.length>0?`https://ka-p.fontawesome.com/releases/v${Ip}/svgs/${n}/${e}.svg?token=${encodeURIComponent(s)}`:`https://ka-f.fontawesome.com/releases/v${Ip}/svgs/${n}/${e}.svg`}var Fg={name:"default",resolver:(e,t,o)=>zg(e,t||dn(),o||ps()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||dn(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...e.querySelectorAll("path")],s=r.find(a=>!a.hasAttribute("opacity")),i=r.find(a=>a.hasAttribute("opacity"));if(!s||!i)return;if(s.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&s&&i){let a=i.getAttribute("opacity")||"0.4";s.style.setProperty("--path-opacity",a),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},zp=Fg;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fp={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ng(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var us={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Np=new Map,Bg={name:"system",resolver:(e,t="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[e]??(us[o]??us.solid)[e]??us.regular[e]??us.regular["circle-question"];return l?Ng(l):""},r=al(e,dn(),ps()),s=Fp[r];if(!s)return n();let i=Np.get(r);return i||(i=s().then(a=>a.default,()=>{}),Np.set(r,i)),i.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},hs=Bg;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ai=[zp,hs],ll=new Set;function cl(e){ll.add(e)}function dl(e){ll.delete(e)}function fs(e){return Ai.find(t=>t.name===e)}function Mi(e,t){Bp(e),Ai.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),ll.forEach(o=>{o.library===e&&o.setIcon()})}function Bp(e){Ai=Ai.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:H4}=cp;var Dp=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var Hp=e=>e.strings===void 0;var Dg={},Vp=(e,t=Dg)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ms=Symbol(),Ti=Symbol(),pl,ul=new Map,ft=class extends qe{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=ae`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?ms:Ti}catch{return Ti}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return ms;pl||(pl=new DOMParser);let i=pl.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):ms}catch{return ms}}}connectedCallback(){super.connectedCallback(),cl(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),dl(this)}async getIconSource(){let e=fs(this.library),t=this.family||dn();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?fs(this.library):void 0;if(!e){this.svg=null;return}let n=ul.get(e);n||(n=this.resolveIcon(e,o),ul.set(e,n));let r=await n;r===Ti&&ul.delete(e);let s=await this.getIconSource();if(e===s.url){if(Dp(r)){this.svg=r;return}switch(r){case Ti:case ms:this.svg=null,this.dispatchEvent(new Tp);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Rp)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=fs(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:ae`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};ft.css=_p;w([rt()],ft.prototype,"svg",2);w([S({reflect:!0})],ft.prototype,"name",2);w([S({reflect:!0})],ft.prototype,"family",2);w([S({reflect:!0})],ft.prototype,"variant",2);w([S({reflect:!0})],ft.prototype,"canvas",2);w([S({attribute:"auto-width",type:Boolean,reflect:!0})],ft.prototype,"autoWidth",2);w([S({attribute:"swap-opacity",type:Boolean,reflect:!0})],ft.prototype,"swapOpacity",2);w([S()],ft.prototype,"src",2);w([S()],ft.prototype,"label",2);w([S({reflect:!0})],ft.prototype,"library",2);w([S({type:Number,reflect:!0})],ft.prototype,"rotate",2);w([S({type:String,reflect:!0})],ft.prototype,"flip",2);w([S({type:String,reflect:!0})],ft.prototype,"animation",2);w([ye("label")],ft.prototype,"handleLabelChange",1);w([ye(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],ft.prototype,"setIcon",1);ft=w([ze("wa-icon")],ft);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jp=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wp=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Up=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(r){let s={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(s.message=typeof n.message=="function"?n.message(r):n.message||"",s.isValid=!1,s.invalidKeys.push("valueMissing")),s}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vr=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yr=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xr=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kr=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sr=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fn=[];function Ri(e){Cr(e),Fn.push(e)}function Cr(e){for(let t=Fn.length-1;t>=0;t--)if(Fn[t]===e){Fn.splice(t,1);break}}function _i(e){return Fn.length>0&&Fn[Fn.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ko(e,t){return new Promise(o=>{function n(r){r.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function hl(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function Er(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function fl(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var gs=class extends To{constructor(t){if(super(t),this.it=Ge,t.type!==Zt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ge||t==null)return this._t=void 0,this.it=t;if(t===xt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};gs.directiveName="unsafeHTML",gs.resultType=1;var Gp=an(gs);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ce=class extends ht{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new cn(this,"hint","label"),this.localize=new dt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>ae`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&_i(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.getAllOptions(),s=r.indexOf(this.currentOption),i=Math.max(0,s);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=s+1,i>r.length-1&&(i=0)):e.key==="ArrowUp"?(i=s-1,i<0&&(i=r.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=r.length-1),this.setCurrentOption(r[i])}if(e.key?.length===1||e.key==="Backspace"){let r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let s of r)if(s.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(s);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[Up({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Ro(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Ri(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Cr(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Wp),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(s=>s.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&In(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return i.hasAttribute("selected")||i.defaultSelected||i.selected||l?.includes(i.value)}return i.selected}),o=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())o.has(i)||this.selectionOrder.delete(i);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,r++);this.selectedOptions=t.sort((i,a)=>{let l=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let s=new Set(this.selectedOptions.map(i=>i.value));if(s.size>0||this._value){let i=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...s),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?Gp(o):o:null}else if(t===this.maxOptionsVisible)return ae`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new yr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Er(this.popup.popup,"show"),this.currentOption&&In(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Sr)}else{let e=new xr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Er(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new kr)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Ko(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Ko(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return ae`
      <div
        part="form-control"
        class=${Xe({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${Xe({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${Xe({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?ae`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?ae`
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
          class=${Xe({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};Ce.css=[jp,vr,_o];w([we(".select")],Ce.prototype,"popup",2);w([we(".combobox")],Ce.prototype,"combobox",2);w([we(".display-input")],Ce.prototype,"displayInput",2);w([we(".value-input")],Ce.prototype,"valueInput",2);w([we(".listbox")],Ce.prototype,"listbox",2);w([rt()],Ce.prototype,"displayLabel",2);w([rt()],Ce.prototype,"currentOption",2);w([rt()],Ce.prototype,"selectedOptions",2);w([S({reflect:!0})],Ce.prototype,"name",2);w([S({attribute:!1})],Ce.prototype,"defaultValue",1);w([S({attribute:"value",reflect:!1})],Ce.prototype,"value",1);w([S({reflect:!0})],Ce.prototype,"size",2);w([ye("size")],Ce.prototype,"handleSizeChange",1);w([S()],Ce.prototype,"placeholder",2);w([S({type:Boolean,reflect:!0})],Ce.prototype,"multiple",2);w([S({attribute:"max-options-visible",type:Number})],Ce.prototype,"maxOptionsVisible",2);w([S({type:Boolean})],Ce.prototype,"disabled",2);w([S({attribute:"with-clear",type:Boolean})],Ce.prototype,"withClear",2);w([S({type:Boolean,reflect:!0})],Ce.prototype,"open",2);w([S({reflect:!0})],Ce.prototype,"appearance",2);w([S({type:Boolean,reflect:!0})],Ce.prototype,"pill",2);w([S()],Ce.prototype,"label",2);w([S({reflect:!0})],Ce.prototype,"placement",2);w([S({attribute:"hint"})],Ce.prototype,"hint",2);w([S({attribute:"with-label",type:Boolean})],Ce.prototype,"withLabel",2);w([S({attribute:"with-hint",type:Boolean})],Ce.prototype,"withHint",2);w([S({type:Boolean,reflect:!0})],Ce.prototype,"required",2);w([S({attribute:!1})],Ce.prototype,"getTag",2);w([ye("disabled",{waitUntilFirstUpdate:!0})],Ce.prototype,"handleDisabledChange",1);w([ye("value",{waitUntilFirstUpdate:!0})],Ce.prototype,"handleValueChange",1);w([ye("open",{waitUntilFirstUpdate:!0})],Ce.prototype,"handleOpenChange",1);Ce=w([ze("wa-select")],Ce);Ce.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qp=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xp=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yo=class extends qe{constructor(){super(...arguments),this.localize=new dt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Ro(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new qp)}render(){return ae`
      <slot part="content" class="content"></slot>

      ${this.withRemove?ae`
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
    `}};Yo.css=[Xp,Li,_o];w([S({reflect:!0})],Yo.prototype,"variant",2);w([S({reflect:!0})],Yo.prototype,"appearance",2);w([S({reflect:!0})],Yo.prototype,"size",2);w([ye("size")],Yo.prototype,"handleSizeChange",1);w([S({type:Boolean,reflect:!0})],Yo.prototype,"pill",2);w([S({attribute:"with-remove",type:Boolean})],Yo.prototype,"withRemove",2);Yo=w([ze("wa-tag")],Yo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kp=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function bs(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(r=>bs(r,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return bs(r,--t)}return t>-1?bs(n,--t):n.textContent??""}return o.hasChildNodes()?bs(o.childNodes,--t):""}var wo=class extends qe{constructor(){super(...arguments),this.localize=new dt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=bs(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Ge):ae`
      ${e?ae`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:ae`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};wo.css=Kp;w([we(".label")],wo.prototype,"defaultSlot",2);w([rt()],wo.prototype,"current",2);w([S({reflect:!0})],wo.prototype,"value",2);w([S({type:Boolean})],wo.prototype,"disabled",2);w([S({type:Boolean,attribute:!1})],wo.prototype,"selected",2);w([S({type:Boolean,attribute:"selected"})],wo.prototype,"defaultSelected",2);w([S()],wo.prototype,"label",1);wo=w([ze("wa-option")],wo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yp=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zp=ve`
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
`;var Oo=Math.min,vo=Math.max,vs=Math.round,ys=Math.floor,Po=e=>({x:e,y:e}),Hg={left:"right",right:"left",bottom:"top",top:"bottom"};function ml(e,t,o){return vo(e,Oo(t,o))}function Nn(e,t){return typeof e=="function"?e(t):e}function pn(e){return e.split("-")[0]}function Bn(e){return e.split("-")[1]}function gl(e){return e==="x"?"y":"x"}function Pi(e){return e==="y"?"height":"width"}function Io(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Ii(e){return gl(Io(e))}function eu(e,t,o){o===void 0&&(o=!1);let n=Bn(e),r=Ii(e),s=Pi(r),i=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[s]>t.floating[s]&&(i=ws(i)),[i,ws(i)]}function tu(e){let t=ws(e);return[Oi(e),t,Oi(t)]}function Oi(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Jp=["left","right"],Qp=["right","left"],Vg=["top","bottom"],jg=["bottom","top"];function Wg(e,t,o){switch(e){case"top":case"bottom":return o?t?Qp:Jp:t?Jp:Qp;case"left":case"right":return t?Vg:jg;default:return[]}}function ou(e,t,o,n){let r=Bn(e),s=Wg(pn(e),o==="start",n);return r&&(s=s.map(i=>i+"-"+r),t&&(s=s.concat(s.map(Oi)))),s}function ws(e){let t=pn(e);return Hg[t]+e.slice(t.length)}function Ug(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function bl(e){return typeof e!="number"?Ug(e):{top:e,right:e,bottom:e,left:e}}function Dn(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}function nu(e,t,o){let{reference:n,floating:r}=e,s=Io(t),i=Ii(t),a=Pi(i),l=pn(t),c=s==="y",p=n.x+n.width/2-r.width/2,d=n.y+n.height/2-r.height/2,u=n[a]/2-r[a]/2,h;switch(l){case"top":h={x:p,y:n.y-r.height};break;case"bottom":h={x:p,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:d};break;case"left":h={x:n.x-r.width,y:d};break;default:h={x:n.x,y:n.y}}let f=Bn(t);return f&&(h[i]+=u*(f==="end"?1:-1)*(o&&c?-1:1)),h}async function ru(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:s,rects:i,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:h=0}=Nn(t,e),f=bl(h),x=a[u?d==="floating"?"reference":"floating":d],g=Dn(await s.getClippingRect({element:(o=await(s.isElement==null?void 0:s.isElement(x)))==null||o?x:x.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),y=d==="floating"?{x:n,y:r,width:i.floating.width,height:i.floating.height}:i.reference,v=await(s.getOffsetParent==null?void 0:s.getOffsetParent(a.floating)),b=await(s.isElement==null?void 0:s.isElement(v))&&await(s.getScale==null?void 0:s.getScale(v))||{x:1,y:1},A=Dn(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:v,strategy:l}):y);return{top:(g.top-A.top+f.top)/b.y,bottom:(A.bottom-g.bottom+f.bottom)/b.y,left:(g.left-A.left+f.left)/b.x,right:(A.right-g.right+f.right)/b.x}}var Gg=50,su=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:s=[],platform:i}=o,a=i.detectOverflow?i:{...i,detectOverflow:ru},l=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:d}=nu(c,n,l),u=n,h=0,f={};for(let m=0;m<s.length;m++){let x=s[m];if(!x)continue;let{name:g,fn:y}=x,{x:v,y:b,data:A,reset:B}=await y({x:p,y:d,initialPlacement:n,placement:u,strategy:r,middlewareData:f,rects:c,platform:a,elements:{reference:e,floating:t}});p=v??p,d=b??d,f[g]={...f[g],...A},B&&h<Gg&&(h++,typeof B=="object"&&(B.placement&&(u=B.placement),B.rects&&(c=B.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:r}):B.rects),{x:p,y:d}=nu(c,u,l)),m=-1)}return{x:p,y:d,placement:u,strategy:r,middlewareData:f}},iu=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:s,platform:i,elements:a,middlewareData:l}=t,{element:c,padding:p=0}=Nn(e,t)||{};if(c==null)return{};let d=bl(p),u={x:o,y:n},h=Ii(r),f=Pi(h),m=await i.getDimensions(c),x=h==="y",g=x?"top":"left",y=x?"bottom":"right",v=x?"clientHeight":"clientWidth",b=s.reference[f]+s.reference[h]-u[h]-s.floating[f],A=u[h]-s.reference[h],B=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),j=B?B[v]:0;(!j||!await(i.isElement==null?void 0:i.isElement(B)))&&(j=a.floating[v]||s.floating[f]);let F=b/2-A/2,X=j/2-m[f]/2-1,Y=Oo(d[g],X),fe=Oo(d[y],X),Te=j-m[f]-fe,ie=j/2-m[f]/2+F,ue=ml(Y,ie,Te),Oe=!l.arrow&&Bn(r)!=null&&ie!==ue&&s.reference[f]/2-(ie<Y?Y:fe)-m[f]/2<0,at=Oe?ie<Y?ie-Y:ie-Te:0;return{[h]:u[h]+at,data:{[h]:ue,centerOffset:ie-ue-at,...Oe&&{alignmentOffset:at}},reset:Oe}}});var au=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:s,rects:i,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:m=!0,...x}=Nn(e,t);if((o=s.arrow)!=null&&o.alignmentOffset)return{};let g=pn(r),y=Io(a),v=pn(a)===a,b=await(l.isRTL==null?void 0:l.isRTL(c.floating)),A=u||(v||!m?[ws(a)]:tu(a)),B=f!=="none";!u&&B&&A.push(...ou(a,m,f,b));let j=[a,...A],F=await l.detectOverflow(t,x),X=[],Y=((n=s.flip)==null?void 0:n.overflows)||[];if(p&&X.push(F[g]),d){let ue=eu(r,i,b);X.push(F[ue[0]],F[ue[1]])}if(Y=[...Y,{placement:r,overflows:X}],!X.every(ue=>ue<=0)){var fe,Te;let ue=(((fe=s.flip)==null?void 0:fe.index)||0)+1,Oe=j[ue];if(Oe&&(!(d==="alignment"?y!==Io(Oe):!1)||Y.every(R=>Io(R.placement)===y?R.overflows[0]>0:!0)))return{data:{index:ue,overflows:Y},reset:{placement:Oe}};let at=(Te=Y.filter(Ne=>Ne.overflows[0]<=0).sort((Ne,R)=>Ne.overflows[1]-R.overflows[1])[0])==null?void 0:Te.placement;if(!at)switch(h){case"bestFit":{var ie;let Ne=(ie=Y.filter(R=>{if(B){let z=Io(R.placement);return z===y||z==="y"}return!0}).map(R=>[R.placement,R.overflows.filter(z=>z>0).reduce((z,Z)=>z+Z,0)]).sort((R,z)=>R[1]-z[1])[0])==null?void 0:ie[0];Ne&&(at=Ne);break}case"initialPlacement":at=a;break}if(r!==at)return{reset:{placement:at}}}return{}}}};var qg=new Set(["left","top"]);async function Xg(e,t){let{placement:o,platform:n,elements:r}=e,s=await(n.isRTL==null?void 0:n.isRTL(r.floating)),i=pn(o),a=Bn(o),l=Io(o)==="y",c=qg.has(i)?-1:1,p=s&&l?-1:1,d=Nn(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof f=="number"&&(h=a==="end"?f*-1:f),l?{x:h*p,y:u*c}:{x:u*c,y:h*p}}var lu=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:s,placement:i,middlewareData:a}=t,l=await Xg(t,e);return i===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:s+l.y,data:{...l,placement:i}}}}},cu=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:s}=t,{mainAxis:i=!0,crossAxis:a=!1,limiter:l={fn:y=>{let{x:v,y:b}=y;return{x:v,y:b}}},...c}=Nn(e,t),p={x:o,y:n},d=await s.detectOverflow(t,c),u=Io(r),h=gl(u),f=p[h],m=p[u],x=(y,v)=>ml(v+d[y==="y"?"top":"left"],v,v-d[y==="y"?"bottom":"right"]);i&&(f=x(h,f)),a&&(m=x(u,m));let g=l.fn({...t,[h]:f,[u]:m});return{...g,data:{x:g.x-o,y:g.y-n,enabled:{[h]:i,[u]:a}}}}}};var du=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:s}=t,{apply:i=()=>{},...a}=Nn(e,t),l=await r.detectOverflow(t,a),c=pn(o),p=Bn(o),d=Io(o)==="y",{width:u,height:h}=n.floating,f,m;c==="top"||c==="bottom"?(f=c,m=p===(await(r.isRTL==null?void 0:r.isRTL(s.floating))?"start":"end")?"left":"right"):(m=c,f=p==="end"?"top":"bottom");let x=h-l.top-l.bottom,g=u-l.left-l.right,y=Oo(h-l[f],x),v=Oo(u-l[m],g),b=t.middlewareData.shift,A=!b,B=y,j=v;b!=null&&b.enabled.x&&(j=g),b!=null&&b.enabled.y&&(B=x),A&&!p&&(d?j=u-2*vo(l.left,l.right):B=h-2*vo(l.top,l.bottom)),await i({...t,availableWidth:j,availableHeight:B});let F=await r.getDimensions(s.floating);return u!==F.width||h!==F.height?{reset:{rects:!0}}:{}}}};function zi(){return typeof window<"u"}function Vn(e){return uu(e)?(e.nodeName||"").toLowerCase():"#document"}function Nt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function zo(e){var t;return(t=(uu(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function uu(e){return zi()?e instanceof Node||e instanceof Nt(e).Node:!1}function yo(e){return zi()?e instanceof Element||e instanceof Nt(e).Element:!1}function Jo(e){return zi()?e instanceof HTMLElement||e instanceof Nt(e).HTMLElement:!1}function pu(e){return!zi()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Nt(e).ShadowRoot}function xs(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=xo(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function hu(e){return/^(table|td|th)$/.test(Vn(e))}function ks(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Kg=/transform|translate|scale|rotate|perspective|filter/,Yg=/paint|layout|strict|content/,Hn=e=>!!e&&e!=="none",wl;function Lr(e){let t=yo(e)?xo(e):e;return Hn(t.transform)||Hn(t.translate)||Hn(t.scale)||Hn(t.rotate)||Hn(t.perspective)||!Fi()&&(Hn(t.backdropFilter)||Hn(t.filter))||Kg.test(t.willChange||"")||Yg.test(t.contain||"")}function fu(e){let t=un(e);for(;Jo(t)&&!$r(t);){if(Lr(t))return t;if(ks(t))return null;t=un(t)}return null}function Fi(){return wl==null&&(wl=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),wl}function $r(e){return/^(html|body|#document)$/.test(Vn(e))}function xo(e){return Nt(e).getComputedStyle(e)}function Ss(e){return yo(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function un(e){if(Vn(e)==="html")return e;let t=e.assignedSlot||e.parentNode||pu(e)&&e.host||zo(e);return pu(t)?t.host:t}function mu(e){let t=un(e);return $r(t)?(e.ownerDocument||e).body:Jo(t)&&xs(t)?t:mu(t)}function Zo(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=mu(e),s=r===((n=e.ownerDocument)==null?void 0:n.body),i=Nt(r);if(s){let a=Ni(i);return t.concat(i,i.visualViewport||[],xs(r)?r:[],a&&o?Zo(a):[])}else return t.concat(r,Zo(r,[],o))}function Ni(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function wu(e){let t=xo(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Jo(e),s=r?e.offsetWidth:o,i=r?e.offsetHeight:n,a=vs(o)!==s||vs(n)!==i;return a&&(o=s,n=i),{width:o,height:n,$:a}}function yl(e){return yo(e)?e:e.contextElement}function Ar(e){let t=yl(e);if(!Jo(t))return Po(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:s}=wu(t),i=(s?vs(o.width):o.width)/n,a=(s?vs(o.height):o.height)/r;return(!i||!Number.isFinite(i))&&(i=1),(!a||!Number.isFinite(a))&&(a=1),{x:i,y:a}}var Zg=Po(0);function vu(e){let t=Nt(e);return!Fi()||!t.visualViewport?Zg:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Jg(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Nt(e)}function jn(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),s=yl(e),i=Po(1);t&&(n?yo(n)&&(i=Ar(n)):i=Ar(e));let a=Jg(s,o,n)?vu(s):Po(0),l=(r.left+a.x)/i.x,c=(r.top+a.y)/i.y,p=r.width/i.x,d=r.height/i.y;if(s&&n){let u=Nt(s),h=yo(n)?Nt(n):n,f=u,m=Ni(f);for(;m&&h!==f;){let x=Ar(m),g=m.getBoundingClientRect(),y=xo(m),v=g.left+(m.clientLeft+parseFloat(y.paddingLeft))*x.x,b=g.top+(m.clientTop+parseFloat(y.paddingTop))*x.y;l*=x.x,c*=x.y,p*=x.x,d*=x.y,l+=v,c+=b,f=Nt(m),m=Ni(f)}}return Dn({width:p,height:d,x:l,y:c})}function Bi(e,t){let o=Ss(e).scrollLeft;return t?t.left+o:jn(zo(e)).left+o}function yu(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Bi(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function Qg(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,s=r==="fixed",i=zo(n),a=t?ks(t.floating):!1;if(n===i||a&&s)return o;let l={scrollLeft:0,scrollTop:0},c=Po(1),p=Po(0),d=Jo(n);if((d||!s)&&((Vn(n)!=="body"||xs(i))&&(l=Ss(n)),d)){let h=jn(n);c=Ar(n),p.x=h.x+n.clientLeft,p.y=h.y+n.clientTop}let u=i&&!d&&!s?yu(i,l):Po(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+p.x+u.x,y:o.y*c.y-l.scrollTop*c.y+p.y+u.y}}function e0(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function t0(e){let t=Ss(e),o=e.ownerDocument.body,n=vo(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=vo(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),s=-t.scrollLeft+Bi(e),i=-t.scrollTop;return xo(o).direction==="rtl"&&(s+=vo(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:s,y:i}}var o0=25;function n0(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Nt(e),s=zo(e),i=r.visualViewport,a=s.clientWidth,l=s.clientHeight,c=0,p=0;if(i){let u=!Fi()||t==="fixed";n?u||(c=-i.offsetLeft,p=-i.offsetTop):(a=i.width,l=i.height,u&&(c=i.offsetLeft,p=i.offsetTop))}if(Bi(s)<=0){let u=s.ownerDocument,h=u.body,f=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,x=Math.abs(s.clientWidth-h.clientWidth-m),g=getComputedStyle(s).scrollbarGutter==="stable both-edges"?x/2:x;g<=o0&&(a-=g)}return{width:a,height:l,x:c,y:p}}function r0(e,t){let o=jn(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,s=Ar(e),i=e.clientWidth*s.x,a=e.clientHeight*s.y,l=r*s.x,c=n*s.y;return{width:i,height:a,x:l,y:c}}function gu(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=n0(e,o,t);else if(t==="document")n=t0(zo(e));else if(yo(t))n=r0(t,o);else{let r=vu(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Dn(n)}function s0(e,t){let o=t.get(e);if(o)return o;let n=Zo(e,[],!1).filter(a=>yo(a)&&Vn(a)!=="body"),r=null,s=xo(e).position==="fixed",i=s?un(e):e;for(;yo(i)&&!$r(i);){let a=xo(i),l=Lr(i),c=r?r.position:s?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(d=>d!==i):r=a,i=un(i)}return t.set(e,n),n}function i0(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,i=[...o==="clippingAncestors"?ks(t)?[]:s0(t,this._c):[].concat(o),n],a=gu(t,i[0],r),l=a.top,c=a.right,p=a.bottom,d=a.left;for(let u=1;u<i.length;u++){let h=gu(t,i[u],r);l=vo(h.top,l),c=Oo(h.right,c),p=Oo(h.bottom,p),d=vo(h.left,d)}return{width:c-d,height:p-l,x:d,y:l}}function a0(e){let{width:t,height:o}=wu(e);return{width:t,height:o}}function l0(e,t,o){let n=Jo(t),r=zo(t),s=o==="fixed",i=jn(e,!0,s,t),a={scrollLeft:0,scrollTop:0},l=Po(0);if((n||!s)&&((Vn(t)!=="body"||xs(r))&&(a=Ss(t)),n)){let u=jn(t,!0,s,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!n&&r&&(l.x=Bi(r));let c=r&&!n&&!s?yu(r,a):Po(0),p=i.left+a.scrollLeft-l.x-c.x,d=i.top+a.scrollTop-l.y-c.y;return{x:p,y:d,width:i.width,height:i.height}}function vl(e){return xo(e).position==="static"}function bu(e,t){if(!Jo(e)||xo(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return zo(e)===o&&(o=o.ownerDocument.body),o}function xu(e,t){let o=Nt(e);if(ks(e))return o;if(!Jo(e)){let r=un(e);for(;r&&!$r(r);){if(yo(r)&&!vl(r))return r;r=un(r)}return o}let n=bu(e,t);for(;n&&hu(n)&&vl(n);)n=bu(n,t);return n&&$r(n)&&vl(n)&&!Lr(n)?o:n||fu(e)||o}var c0=async function(e){let t=this.getOffsetParent||xu,o=this.getDimensions,n=await o(e.floating);return{reference:l0(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function d0(e){return xo(e).direction==="rtl"}var Cs={convertOffsetParentRelativeRectToViewportRelativeRect:Qg,getDocumentElement:zo,getClippingRect:i0,getOffsetParent:xu,getElementRects:c0,getClientRects:e0,getDimensions:a0,getScale:Ar,isElement:yo,isRTL:d0};function ku(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function p0(e,t,o){let n=null,r,s=zo(e);function i(){var p;clearTimeout(r),(p=n)==null||p.disconnect(),n=null}function a(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),i();let u=e.getBoundingClientRect(),{left:h,top:f,width:m,height:x}=u;if(p||t(),!m||!x)return;let g=ys(f),y=ys(s.clientWidth-(h+m)),v=ys(s.clientHeight-(f+x)),b=ys(h),B={rootMargin:-g+"px "+-y+"px "+-v+"px "+-b+"px",threshold:vo(0,Oo(1,d))||1},j=!0;function F(X){let Y=X[0].intersectionRatio;if(!ku(u,e.getBoundingClientRect()))return a();if(Y!==d){if(!j)return a();Y?a(!1,Y):r=setTimeout(()=>{a(!1,1e-7)},1e3)}j=!1}try{n=new IntersectionObserver(F,{...B,root:s.ownerDocument})}catch{n=new IntersectionObserver(F,B)}n.observe(e)}let l=Nt(e),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),i()}}function Su(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:s=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=yl(e),p=r||s?[...c?Zo(c):[],...t?Zo(t):[]]:[];p.forEach(g=>{r&&g.addEventListener("scroll",o),s&&g.addEventListener("resize",o)});let d=c&&a?p0(c,o,s):null,u=-1,h=null;i&&(h=new ResizeObserver(g=>{let[y]=g;y&&y.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var v;(v=h)==null||v.observe(t)})),o()}),c&&!l&&h.observe(c),t&&h.observe(t));let f,m=l?jn(e):null;l&&x();function x(){let g=jn(e);m&&!ku(m,g)&&o(),m=g,f=requestAnimationFrame(x)}return o(),()=>{var g;p.forEach(y=>{r&&y.removeEventListener("scroll",o),s&&y.removeEventListener("resize",o)}),d?.(),(g=h)==null||g.disconnect(),h=null,l&&cancelAnimationFrame(f)}}var Cu=lu;var Eu=cu,Lu=au,xl=du;var $u=iu;var Au=(e,t,o)=>{let n=new Map,r=o??{},s={...Cs,...r.platform,_c:n};return su(e,t,{...r,platform:s})};function Mu(e){return u0(e)}function kl(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function u0(e){for(let t=e;t;t=kl(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=kl(e);t;t=kl(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||Lr(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Tu(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var h0=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Fe=class extends qe{constructor(){super(...arguments),this.localize=new dt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,s=0,i=0,a=0,l=0,c=0,p=0;o?e.top<t.top?(n=e.left,r=e.bottom,s=e.right,i=e.bottom,a=t.left,l=t.top,c=t.right,p=t.top):(n=t.left,r=t.bottom,s=t.right,i=t.bottom,a=e.left,l=e.top,c=e.right,p=e.top):e.left<t.left?(n=e.right,r=e.top,s=t.left,i=t.top,a=e.right,l=e.bottom,c=t.left,p=t.bottom):(n=t.right,r=t.top,s=e.left,i=e.top,a=t.right,l=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${s}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=h0,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Tu(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Su(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[Cu({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(xl({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",s=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=s?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Tu(this.anchor)&&this.boundary==="scroll"&&(t=Zo(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(Lu({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(Eu({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(xl({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push($u({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Cs.getOffsetParent(n,Mu):Cs.getOffsetParent;Au(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Cs,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:s,placement:i})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=s.arrow.x,p=s.arrow.y,d="",u="",h="",f="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?m:"",f=a?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":m,f=a?m:"",h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:h,left:f,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Yp)}render(){return ae`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${Xe({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${Xe({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?ae`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Fe.css=Zp;w([we(".popup")],Fe.prototype,"popup",2);w([we(".arrow")],Fe.prototype,"arrowEl",2);w([S({attribute:!1,type:Boolean})],Fe.prototype,"SUPPORTS_POPOVER",2);w([S()],Fe.prototype,"anchor",2);w([S({type:Boolean,reflect:!0})],Fe.prototype,"active",2);w([S({reflect:!0})],Fe.prototype,"placement",2);w([S()],Fe.prototype,"boundary",2);w([S({type:Number})],Fe.prototype,"distance",2);w([S({type:Number})],Fe.prototype,"skidding",2);w([S({type:Boolean})],Fe.prototype,"arrow",2);w([S({attribute:"arrow-placement"})],Fe.prototype,"arrowPlacement",2);w([S({attribute:"arrow-padding",type:Number})],Fe.prototype,"arrowPadding",2);w([S({type:Boolean})],Fe.prototype,"flip",2);w([S({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Fe.prototype,"flipFallbackPlacements",2);w([S({attribute:"flip-fallback-strategy"})],Fe.prototype,"flipFallbackStrategy",2);w([S({type:Object})],Fe.prototype,"flipBoundary",2);w([S({attribute:"flip-padding",type:Number})],Fe.prototype,"flipPadding",2);w([S({type:Boolean})],Fe.prototype,"shift",2);w([S({type:Object})],Fe.prototype,"shiftBoundary",2);w([S({attribute:"shift-padding",type:Number})],Fe.prototype,"shiftPadding",2);w([S({attribute:"auto-size"})],Fe.prototype,"autoSize",2);w([S()],Fe.prototype,"sync",2);w([S({type:Object})],Fe.prototype,"autoSizeBoundary",2);w([S({attribute:"auto-size-padding",type:Number})],Fe.prototype,"autoSizePadding",2);w([S({attribute:"hover-bridge",type:Boolean})],Fe.prototype,"hoverBridge",2);Fe=w([ze("wa-popup")],Fe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ru=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fo=class extends qe{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){Di(e.target)?.classList.add("button-focus")}handleBlur(e){Di(e.target)?.classList.remove("button-focus")}handleMouseOver(e){Di(e.target)?.classList.add("button-hover")}handleMouseOut(e){Di(e.target)?.classList.remove("button-hover")}render(){return ae`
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
    `}};Fo.css=[Ru];w([we("slot")],Fo.prototype,"defaultSlot",2);w([rt()],Fo.prototype,"disableRole",2);w([rt()],Fo.prototype,"hasOutlined",2);w([S()],Fo.prototype,"label",2);w([S({reflect:!0})],Fo.prototype,"orientation",2);w([ye(["label","disableRole"])],Fo.prototype,"handleLabelChange",1);Fo=w([ze("wa-button-group")],Fo);function Di(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _u=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rt=class extends qe{constructor(){super(...arguments),this.localize=new dt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof ht?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new yr;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=fl(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await hl(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Sr)}else{let t=new xr;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=fl(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await hl(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new kr)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Ko(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Ko(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ae`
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
          class=${Xe({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};Rt.css=_u;w([we("details")],Rt.prototype,"details",2);w([we("summary")],Rt.prototype,"header",2);w([we(".body")],Rt.prototype,"body",2);w([we(".expand-icon-slot")],Rt.prototype,"expandIconSlot",2);w([rt()],Rt.prototype,"isAnimating",2);w([S({type:Boolean,reflect:!0})],Rt.prototype,"open",2);w([S()],Rt.prototype,"summary",2);w([S({reflect:!0})],Rt.prototype,"name",2);w([S({type:Boolean,reflect:!0})],Rt.prototype,"disabled",2);w([S({reflect:!0})],Rt.prototype,"appearance",2);w([S({attribute:"icon-placement",reflect:!0})],Rt.prototype,"iconPlacement",2);w([ye("open",{waitUntilFirstUpdate:!0})],Rt.prototype,"handleOpenChange",1);Rt=w([ze("wa-details")],Rt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ou=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Sl(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Sl(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Pu(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&b0(t)})}var f0=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),m0=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),g0=e=>{let t=e?.localName;if(!t||!!!f0.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!m0.get(n)};function b0(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(g0).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function w0(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Cl=typeof window<"u"&&"ontouchstart"in window,Es=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!Cl&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&w0(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Cl&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Cl&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var Iu="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var zu=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=Iu[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qt(e,t,o){let n=r=>Object.is(r,-0)?0:r;return e<t?n(t):e>o?n(o):n(e)}function Fu(e=""){return`${e}${zu()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Nu="important",v0=" !"+Nu,Wn=an(class extends To{constructor(e){if(super(e),e.type!==Zt.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let r=t[n];if(r!=null){this.ft.add(n);let s=typeof r=="string"&&r.endsWith(v0);n.includes("-")||s?o.setProperty(n,s?r.slice(0,-11):r,s?Nu:""):o[n]=r}}return xt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function El(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var y0=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,r,s,i)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(s),a.step=String(i),a.value=String(n),a.checkValidity(),a.validationMessage};if(e.isRange){let n=e.minValue,r=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let s=El(n,e.min,e.step),i=El(r,e.min,e.step);if(s||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=s?n:r;return t.message=o(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&El(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),ke=class extends ht{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new cn(this,"hint","label"),this.localize=new dt(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,y0()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return Qt(t,this.min,this.max)}let e=this._value??this.defaultValue;return Qt(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Ro(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new Es(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Es(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Es(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),r=Math.abs(n-this.minValue),s=Math.abs(n-this.maxValue);if(r===s)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let p=l>c!==i&&!a||l<c&&a;this.activeThumb=p?"max":"min"}else this.activeThumb=r<=s?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Es(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=Qt(this.minValue,this.min,this.maxValue),this.maxValue=Qt(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=Qt(e,o,n);let r=s=>(String(s).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(r(t),r(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:s,bottom:i,left:a,height:l,width:c}=this.trackBoundingClientRect,p=n?t:e,d=n?{start:r,end:i,size:l}:{start:a,end:s,size:c},h=(n||o?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let s=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(s);break;case"PageDown":e.preventDefault();let i=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(i);break;case"Enter":Pu(e,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=Qt(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Sl())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=Qt(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=Qt(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=this.hasSlotController.test("reference"),s=Xe({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let a=ae`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Xe({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=ae`
      <div
        id="hint"
        part="hint"
        class=${Xe({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?ae`
          <div id="markers" part="markers">
            ${i.map(u=>ae`<span part="marker" class="marker" style=${Wn({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",p=r?ae`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",d=(u,h)=>this.withTooltip?ae`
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
          `:"";if(this.isRange){let u=Qt(this.getPercentageFromValue(this.minValue),0,100),h=Qt(this.getPercentageFromValue(this.maxValue),0,100);return ae`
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
      `}else{let u=Qt(this.getPercentageFromValue(this.value),0,100),h=Qt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return ae`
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
      `}}};ke.formAssociated=!0;ke.observeSlots=!0;ke.css=[_o,vr,Ou];w([we("#slider")],ke.prototype,"slider",2);w([we("#thumb")],ke.prototype,"thumb",2);w([we("#thumb-min")],ke.prototype,"thumbMin",2);w([we("#thumb-max")],ke.prototype,"thumbMax",2);w([we("#track")],ke.prototype,"track",2);w([we("#tooltip")],ke.prototype,"tooltip",2);w([S()],ke.prototype,"label",2);w([S({attribute:"hint"})],ke.prototype,"hint",2);w([S({reflect:!0})],ke.prototype,"name",2);w([S({type:Number,attribute:"min-value"})],ke.prototype,"minValue",2);w([S({type:Number,attribute:"max-value"})],ke.prototype,"maxValue",2);w([S({attribute:"value",reflect:!0,type:Number})],ke.prototype,"defaultValue",2);w([rt()],ke.prototype,"value",1);w([S({type:Boolean,reflect:!0})],ke.prototype,"range",2);w([S({type:Boolean})],ke.prototype,"disabled",2);w([S({type:Boolean,reflect:!0})],ke.prototype,"readonly",2);w([S({reflect:!0})],ke.prototype,"orientation",2);w([S({reflect:!0})],ke.prototype,"size",2);w([ye("size")],ke.prototype,"handleSizeChange",1);w([S({attribute:"indicator-offset",type:Number})],ke.prototype,"indicatorOffset",2);w([S({type:Number})],ke.prototype,"min",2);w([S({type:Number})],ke.prototype,"max",2);w([S({type:Number})],ke.prototype,"step",2);w([S({type:Boolean})],ke.prototype,"autofocus",2);w([S({attribute:"tooltip-distance",type:Number})],ke.prototype,"tooltipDistance",2);w([S({attribute:"tooltip-placement",reflect:!0})],ke.prototype,"tooltipPlacement",2);w([S({attribute:"with-markers",type:Boolean})],ke.prototype,"withMarkers",2);w([S({attribute:"with-tooltip",type:Boolean})],ke.prototype,"withTooltip",2);w([S({attribute:"with-label",type:Boolean})],ke.prototype,"withLabel",2);w([S({attribute:"with-hint",type:Boolean})],ke.prototype,"withHint",2);w([S({attribute:!1})],ke.prototype,"valueFormatter",2);ke=w([ze("wa-slider")],ke);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bu=ve`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Du(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var st=class extends qe{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&_i(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&Du(this.anchor,t)),n=!!(t&&Du(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Fu("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Cr(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let r=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(s=>s!==t);r.length>0?e.setAttribute("aria-labelledby",r.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new yr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Ri(this)),this.body.hidden=!1,this.popup.active=!0,await Er(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Sr)}else{let e=new xr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Cr(this),await Er(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new kr)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Ko(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Ko(this,"wa-after-hide")}render(){return ae`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${Xe({tooltip:!0,"tooltip-open":this.open})}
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
    `}};st.css=Bu;st.dependencies={"wa-popup":Fe};w([we("slot:not([name])")],st.prototype,"defaultSlot",2);w([we(".body")],st.prototype,"body",2);w([we("wa-popup")],st.prototype,"popup",2);w([S()],st.prototype,"placement",2);w([S({type:Boolean,reflect:!0})],st.prototype,"disabled",2);w([S({type:Number})],st.prototype,"distance",2);w([S({type:Boolean,reflect:!0})],st.prototype,"open",2);w([S({type:Number})],st.prototype,"skidding",2);w([S({attribute:"show-delay",type:Number})],st.prototype,"showDelay",2);w([S({attribute:"hide-delay",type:Number})],st.prototype,"hideDelay",2);w([S()],st.prototype,"trigger",2);w([S({attribute:"without-arrow",type:Boolean,reflect:!0})],st.prototype,"withoutArrow",2);w([S()],st.prototype,"for",2);w([rt()],st.prototype,"anchor",2);w([ye("open",{waitUntilFirstUpdate:!0})],st.prototype,"handleOpenChange",1);w([ye("for")],st.prototype,"handleForChange",1);w([ye(["distance","placement","skidding"])],st.prototype,"handleOptionsChange",1);w([ye("disabled")],st.prototype,"handleDisabledChange",1);st=w([ze("wa-tooltip")],st);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hu=ve`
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
 */var Vu=an(class extends To{constructor(e){if(super(e),e.type!==Zt.PROPERTY&&e.type!==Zt.ATTRIBUTE&&e.type!==Zt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Hp(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===xt||t===Ge)return t;let o=e.element,n=e.name;if(e.type===Zt.PROPERTY){if(t===o[n])return xt}else if(e.type===Zt.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return xt}else if(e.type===Zt.ATTRIBUTE&&o.getAttribute(n)===t+"")return xt;return Vp(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pt=class extends ht{constructor(){super(...arguments),this.hasSlotController=new cn(this,"hint"),this.localize=new dt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Ci()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Ro(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:Vu(this.checked);return ae`
      <label
        part="base switch"
        class=${Xe({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Ft(this.name)}
          value=${Ft(this.value)}
          .checked=${Ft(n)}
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
        class=${Xe({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};pt.shadowRootOptions={...ht.shadowRootOptions,delegatesFocus:!0};pt.css=[vr,_o,Hu];w([we('input[type="checkbox"]')],pt.prototype,"input",2);w([S()],pt.prototype,"title",2);w([S({reflect:!0})],pt.prototype,"name",2);w([S({reflect:!0})],pt.prototype,"value",1);w([S({reflect:!0})],pt.prototype,"size",2);w([ye("size")],pt.prototype,"handleSizeChange",1);w([S({type:Boolean})],pt.prototype,"disabled",2);w([S({type:Boolean,attribute:!1})],pt.prototype,"checked",1);w([S({type:Boolean,attribute:"checked",reflect:!0})],pt.prototype,"defaultChecked",2);w([S({type:Boolean,reflect:!0})],pt.prototype,"required",2);w([S({attribute:"hint"})],pt.prototype,"hint",2);w([S({attribute:"with-hint",type:Boolean})],pt.prototype,"withHint",2);w([ye(["checked","defaultChecked"])],pt.prototype,"handleStateChange",1);w([ye("disabled",{waitUntilFirstUpdate:!0})],pt.prototype,"handleDisabledChange",1);pt=w([ze("wa-switch")],pt);pt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ju='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Wu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Uu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Gu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var qu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Xu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Ku='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Yu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Zu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Ju='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Qu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var eh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var th='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var oh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var nh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var rh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var sh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var ih='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var ah='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var lh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var ch='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var dh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var ph='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var uh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var hh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var fh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var mh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var gh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Hi={"chevron-down":ju,"chevron-up":Wu,"chevron-left":Uu,"chevron-right":Gu,check:qu,xmark:Xu,"circle-xmark":Ku,minus:Yu,plus:Zu,eye:Ju,"eye-slash":Qu,"grip-vertical":eh,ellipsis:th,"arrow-up":oh,"arrow-down":nh,"arrow-left":rh,"arrow-right":sh,trash:ih,pencil:ah,undo:lh,"text-b":ch,"text-italic":dh,"text-underline":ph,"text-aa":uh,"text-align-left":hh,"text-align-center":fh,"text-align-right":mh,"text-align-justify":gh},bh=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;Mi("system",{resolver:(e,t,o,n)=>Hi[e]?bh(Hi[e]):hs.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});Mi("default",{resolver:e=>bh(Hi[e]??Hi.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var wh=matchMedia("(prefers-color-scheme: dark)"),vh=()=>document.documentElement.classList.toggle("wa-dark",wh.matches);vh();wh.addEventListener("change",vh);var Ll={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function $l(e,t){return!Ll[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function yh(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var K0=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Y0={round:"999px",soft:"8px",square:"0"};function xh(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,s]of Object.entries(Ll))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${K0(s)};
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
  border-radius: ${Y0[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function hn(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Al(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function kh(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function Sh(e,t,o){if(o.includes("|"))return o.split("|").some(n=>Sh(e,t,n));if(o.startsWith("raw:"))return kh(t,o).trim()!=="";if(o.startsWith("field:"))return Al(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function fn(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=e;for(let s="";s!==r;)s=r,r=r.replace(n,(i,a,l,c)=>Sh(t,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(s,i)=>{if(i.startsWith("raw:"))return kh(o,i);if(i==="board.name")return hn(t.board.name);if(i==="board.tagline")return hn(t.board.tagline);if(i.startsWith("field:")){let a=Al(t,i.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(i.startsWith("fieldlink:")){let a=Al(t,i.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function $h(e){return new Set(Object.keys(e.tokens.elements??{}))}var Ml=e=>`[data-mw-el="${e}"]`;function Ls(e,t){return typeof e=="string"?dr[e].css:e[t]}var Z0={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},J0={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},Q0={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},kt=e=>`${Math.round(e*100)/100}px`,e1=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function t1(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${e1(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${kt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[n,r]=Q0[e.case];t.push(`${n}: ${r}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${kt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...Eh("padding",e.padding,Ch)),t.push(...Eh("margin",e.margin,Ch)),t.push(...n1(e.corners)),e.shadows&&!Ah(e.shadows)&&t.push(`box-shadow: ${Mh(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let o=i1(e.effects);return e.textShadow&&e.textGradient?o.unshift(J0[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${Z0[e.textShadow]}`),o.length&&t.push(`filter: ${o.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${kt(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${kt(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...s1(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${d1[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...f1(e)),t}var Ch=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function Eh(e,t,o){return t?o.flatMap(([n,r])=>t[n]!==void 0?[`${e}${r}: ${kt(t[n])}`]:[]):[]}var o1=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function n1(e){return e?o1.flatMap(([t,o])=>e[t]!==void 0?[`${o}: ${kt(e[t])}`]:[]):[]}var r1=["all","top","right","bottom","left"];function s1(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${kt(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${kt(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${kt(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${kt(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${kt(e.minH)}`),t}function i1(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${kt(e.blur)})`);for(let o of["brightness","contrast","saturate","grayscale","sepia"])e[o]!==void 0&&t.push(`${o}(${e[o]}%)`);return t}var Vi=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},Ah=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function a1(e,t,o){let n=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${dr[e].css} ${n}%, transparent)`;let r=e[o].replace("#",""),s=r.length===3?[...r].map(c=>c+c).join(""):r.slice(0,6),[i,a,l]=[0,2,4].map(c=>parseInt(s.slice(c,c+2),16));return`rgba(${i}, ${a}, ${l}, ${Math.round(t*100)/100})`}function Mh(e,t){return e.length?e.map(o=>{let n=o.angle*Math.PI/180,r=[Vi(Math.cos(n)*o.distance),Vi(Math.sin(n)*o.distance),Vi(o.blur)];return o.spread&&r.push(Vi(o.spread)),`${o.inset?"inset ":""}${r.join(" ")} ${a1(o.color,o.strength,t)}`}).join(", "):"none"}var l1={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},c1=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,d1={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function p1(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Tl(e,t,o){let n=[];e.color&&n.push(`color: ${Ls(e.color,t)}`);let r=o??Un,s=e.fill?.color?Ls(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:r(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of u1(e.texture,t))i.push({image:a,size:l,clip:"padding-box"});for(let a of e.fill?.layers??[]){if(a.kind==="gradient"){i.push({image:r(a.gradient),size:"auto",clip:"padding-box"});continue}if(a.strength!==void 0&&a.strength<1){let c=`color-mix(in srgb, ${s??dr.surface.css} ${Math.round((1-a.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let l=typeof a.size=="string"?a.size:`${a.size.pct}%`;i.push({image:c1(a.url),size:l,clip:"padding-box",position:`${a.x}% ${a.y}%`,repeat:l1[a.repeat],attach:a.fixed?"fixed":"scroll"})}if(!i.length)s&&n.push(`background: ${s}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),s&&n.push(`background-color: ${s}`),n.push(`background-image: ${i.map(a=>a.image).join(", ")}`),n.push(`background-size: ${i.map(a=>a.size).join(", ")}`),i.some(a=>a.position)?(n.push(`background-repeat: ${i.map(a=>a.repeat??"repeat").join(", ")}`,`background-position: ${i.map(a=>a.position??"0 0").join(", ")}`),i.some(a=>a.attach==="fixed")&&n.push(`background-attachment: ${i.map(a=>a.attach??"scroll").join(", ")}`)):n.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=i.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&n.push(`-webkit-text-stroke: ${kt(e.stroke.width*2)} ${Ls(e.stroke.color,t)}`,"paint-order: stroke fill");for(let a of r1){let l=e.borders?.[a];l&&n.push(`${a==="all"?"border":`border-${a}`}: ${kt(l.width)} ${l.style} ${Ls(l.color,t)}`)}return e.outline&&n.push(`outline: ${kt(e.outline.width)} ${e.outline.style} ${Ls(e.outline.color,t)}`,`outline-offset: ${kt(e.outline.offset)}`),e.shadows&&Ah(e.shadows)&&n.push(`box-shadow: ${Mh(e.shadows,t)}`),n}function u1(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,r=Math.round(e.strength*2*100)/100,s=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Th(s),"160px 160px"]]}}}var Th=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,h1={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Lh(e,t){let o=`<path d='${h1[e]}'/>`;return Th(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function f1(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,r=`${Lh(t.shape,!0)} top center / ${n} repeat-x`,s=`${Lh(t.shape,!1)} bottom center / ${n} repeat-x`,i=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,a=t.side==="bottom"?[s,i("top",o-1)]:t.side==="top"?[r,i("bottom",o-1)]:[r,s,i("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${kt(c("b"))}`),t.side!=="bottom"&&l.push(`padding-top: ${kt(c("t"))}`),l}var Rl=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Rh(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[s,i]of Object.entries(e.tokens.elements??{}))if(t.push(Rl(Ml(s),[...t1(i),...Tl(i,n)])),t.push(Rl(`${Ml(s)} img`,p1(i))),o[r]){let a=Tl(i,n).join(),l=Tl(i,r);l.join()!==a&&t.push(Rl(`:root[data-theme="${r}"] ${Ml(s)}`,l))}return t.filter(Boolean)}function ji(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function Ui(e){return`${Math.round(e*1e3)/10}%`}function Gn(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function qt(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function Un(e,t=1){let o=s=>t>=1?s:`color-mix(in srgb, ${s} ${Ui(t)}, transparent)`,n=qt(e).map(s=>`${o(s.color)} ${Math.round(s.at*10)/10}%`).join(", "),r=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${r}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function m1(e){let t=[];for(let[o,n]of Object.entries(e)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),s=r?`blur(${mt(r)}) saturate(1.1) var(--bg-filter)`:"none",i=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Un(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){i&&t.push(`#logo .mw-box-header {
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
}`))}return t}function g1(e){if(e.gradient)return Un(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${Ui(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Wi(e,t,o,n,r){return[...n?[`--bg-image: ${Un(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...r&&!n?[`--bg-image: ${g1(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${Ui(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${Ui(o.panel)}, transparent);`]}var b1={compact:.75,cozy:1,spacious:1.3},w1={none:0,soft:.08,strong:.25};function mt(e){return`${Math.round(e*100)/100}px`}function Oh(e){let t=e.tokens,o=t.typography,n=b1[t.shape.density],r=w1[t.shape.shadow],s=[`--font-decorative: ${ji(o.headingFont)}, serif;`,`--font-display: ${ji(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${ji(o.bodyFont)}, sans-serif;`,`--font-size-base: ${mt(o.baseSizePx)};`,`--font-size-small: ${mt(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${mt(o.baseSizePx)};`,`--font-size-large: ${mt(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${mt(4*n)};`,`--spacing-sm: ${mt(8*n)};`,`--spacing-md: ${mt(16*n)};`,`--spacing-lg: ${mt(24*n)};`,`--spacing-xl: ${mt(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${Ta[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${Ta[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${mt(t.shape.radiusPx)};`,`--radius-md: ${mt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${mt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${e.images.background&&Gn(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,a=i[i.defaultTheme],l=[],c=[],p=t.backgroundDim,d=x=>Gn(e)==="gradient"?t.backdrop.gradient[x]:void 0,u=x=>{let g=t.backdrop?.overlay?.[x];return g&&e.images.background&&Gn(e)==="photo"&&g.strength>0?{photo:e.images.background,layer:g}:void 0};l.push(`:root {
  ${[...s,...Wi(a,p[i.defaultTheme],t.panelOpacity[i.defaultTheme],d(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let x of["light","dark"]){let g=i[x];g&&l.push(`:root[data-theme="${x}"] {
  ${Wi(g,p[x],t.panelOpacity[x],d(x),u(x)).join(`
  `)}
}`)}if((i.extra??[]).forEach((x,g)=>{l.push(`:root[data-mw-theme="x${g+1}"] {
  ${Wi(x.colors,p[x.base],t.panelOpacity[x.base],d(x.base),u(x.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let x of["light","dark"]){let g=i[x];l.push(`@media (prefers-color-scheme: ${x}) {
  :root:has(#redirect-screen) {
    ${Wi(g,p[x],t.panelOpacity[x],d(x),u(x)).join(`
    `)}
  }
}`)}let h=x=>Object.entries(t.groupColors).map(([g,y])=>`--group-${g}: ${typeof y=="string"?y:y[x]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${h(i.defaultTheme).join(`
  `)}
}`);for(let x of["light","dark"])i[x]&&l.push(`:root[data-theme="${x}"] {
  ${h(x).join(`
  `)}
}`)}for(let x of Object.keys(t.groupColors)){let g=`.group-${x}`;l.push(`${g},
${g} a:link,
${g} a:visited,
${g} a:hover,
${g} a:focus,
${g} a:active {
  color: var(--group-${x});
}`)}l.push(...m1(t.covers??{})),l.push(...xh(t.menuIcons)),c.push(...Rh(e));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[x,g]of Object.entries(t.shape.corners??{})){let y=Hs.filter(A=>g[A]!==void 0);if(!y.length)continue;let v=y.map(A=>`  border-${f[A]}-radius: ${mt(g[A])} !important;`).join(`
`),b=x==="header"||x==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${x} {
${v}${b}
}`)}for(let[x,g]of Object.entries(t.avatars??{})){let y=y1(g);y.length&&l.push(`.mw-av-${x} img:not([aria-hidden="true"] img) {
${y.map(v=>`  ${v} !important;`).join(`
`)}
}`)}for(let[x,g]of Object.entries(t.typography.spotFonts??{})){let y=Bc[x];y&&l.push(`${y} {
  font-family: ${ji(g)}, var(--font-body) !important;
}`)}l.push(...c);let m=t.typography.copyrightSize;return m&&m!=="jcink"&&l.push(`.copyright {
  font-size: ${qc[m]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(_h.forEach((x,g)=>{l.push(`:root[data-mw-size="${g+1}"] {
  font-size: ${x*100}%;
  --font-size-base: ${mt(o.baseSizePx*x)};
  --font-size-small: ${mt(o.baseSizePx/o.scaleRatio*x)};
  --font-size-medium: ${mt(o.baseSizePx*x)};
  --font-size-large: ${mt(o.baseSizePx*o.scaleRatio*x)};
}`)}),l.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${_h.map((x,g)=>`  :root[data-mw-size="${g+1}"] body {
    font-size: ${mt(14*x)};
  }`).join(`
`)}
}`),l.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),l.join(`

`)+`
`}var _h=[1.125,1.25];function Ph(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var v1={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function y1(e){let t=[],o=`var(${v1[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var x1=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),_l=new Set(["script","style","textarea","title"]),k1=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),S1=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function qn(e,t,o){let n=e.indexOf(o,t);return n<0?e.length:n+o.length}function C1(e,t){let o=t+1;for(;o<e.length;){let n=e[o];if(e.startsWith("<!--",o))o=qn(e,o+4,"-->");else if(e.startsWith("{{",o))o=qn(e,o+2,"}}");else if(n==='"'||n==="'"){let r=o+1;for(;r<e.length&&e[r]!==n;)r=e.startsWith("<!--",r)?qn(e,r+4,"-->"):r+1;o=r+1}else{if(n===">")return o;o++}}return e.length-1}function E1(e,t){let o=[],n=new Map,r=[],s=[0],i=[],a="",l=p=>{a&&(o.push({k:"text",s:a}),r.push(i.map(d=>d.tok)),a=""),r.push(i.map(d=>d.tok)),o.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let B=qn(e,c+4,"-->");a+=e.slice(c,B),c=B;continue}if(e.startsWith("<%",c)){let B=qn(e,c+2,"%>");l({k:"raw",s:e.slice(c,B)}),c=B;continue}if(e.startsWith("{{",c)){let B=qn(e,c+2,"}}"),j=e.slice(c,B),F=/^\{\{slot:([\w-]+)\}\}$/.exec(j),X=/^\{\{#(if|unless) /.exec(j),Y=/^\{\{\/(if|unless)\}\}$/.exec(j);F?l({k:"slot",name:F[1]}):X?l({k:"ifo",s:j,kind:X[1]}):Y?l({k:"ifc",s:j,kind:Y[1]}):a+=j,c=B;continue}if(e[c]!=="<"){a+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let B=p[1].toLowerCase(),j=i.map(F=>F.tag).lastIndexOf(B);j>=0?(l({k:"close",s:p[0],tag:B}),n.set(i[j].tok,o.length-1),i.length=j,s.length=j+1):a+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){a+=e[c],c++;continue}let u=d[1].toLowerCase(),h=C1(e,c),f=e.slice(c,h+1),m=x1.has(u)||/\/\s*>$/.test(f),x=i[i.length-1],g=i.length,y=s[g];s[g]=y+1;let v=x?`${x.path}.${y}`:String(y),b=(x?.locked??!1)||S1(f),A=!b&&!k1.has(u)&&!u.startsWith("mw-")&&!(x&&x.tag==="svg")?`${t}@${v}`:null;if(c=h+1,_l.has(u)||u==="svg"){let B=u==="svg"?"</svg>":`</${u}`,j=e.indexOf(B,c),F=j<0?e.length:j,X=j<0?e.length:u==="svg"?j+6:qn(e,j,">");l({k:"open",s:f,tag:u,self:!1,inner:e.slice(c,F),close:e.slice(F,X),addr:A,jcink:b}),_l.has(u)&&(s.length=g+1),c=X;continue}l({k:"open",s:f,tag:u,self:m,addr:A,jcink:b}),m||(i.push({tag:u,path:v,locked:b,tok:o.length-1}),s.length=g+2,s[g+1]=0)}return l({k:"text",s:""}),{toks:o,closes:n,elStack:r}}var L1=(e,t)=>e.length===t.length&&e.every((o,n)=>o===t[n]);function $1(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function Ih(e){return e.some(t=>t.t==="text"&&$1(t.raw)||t.t==="if"&&Ih(t.kids))}function $s(e,t){let{toks:o,closes:n,elStack:r}=E1(e,t),s=new Set,i=new Set,a=[];o.forEach((h,f)=>{if(h.k==="ifo")a.push({tok:f,kind:h.kind});else if(h.k==="ifc"){let m=a.map(v=>v.kind).lastIndexOf(h.kind);if(m<0)return;let x=a[m].tok;a.length=m;let g=r[x],y=r[f];if(L1(g,y))s.add(x),s.add(f);else for(let v of[...g.filter(b=>!y.includes(b)),...y.filter(b=>!g.includes(b))])i.add(v)}});let l=[],c=[],p=()=>c.length?c[c.length-1].node.kids:l,d=h=>{if(!h)return;let f=p(),m=f[f.length-1];m?.t==="text"?m.raw+=h:f.push({t:"text",raw:h})},u=[];o.forEach((h,f)=>{switch(h.k){case"text":d(h.s);break;case"raw":p().push({t:"raw",raw:h.s});break;case"slot":p().push({t:"slot",name:h.name});break;case"ifo":if(!s.has(f))d(h.s);else{let m={t:"if",open:h.s,close:"",kids:[]};p().push(m),c.push({node:m,tok:f})}break;case"ifc":if(!s.has(f))d(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let m=c.pop();m.node.close=h.s}break;case"open":{let m={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};p().push(m),u.push({node:m,tok:f}),h.inner!==void 0?(h.inner&&m.kids.push({t:"raw",raw:h.inner}),m.close=h.close??"",_l.has(h.tag)&&!m.locked&&(m.locked="script")):h.self||c.push({node:m,tok:f});break}case"close":{let m=c.pop();for(;m&&!(m.node.t==="el"&&n.get(m.tok)===f);)m=c.pop();m&&(m.node.close=h.s);break}}});for(let{node:h,tok:f}of u)h.locked||(i.has(f)?h.locked="if-span":Ih(h.kids)&&(h.locked="text-box"));return l}function Mr(e){let t="";for(let o of e)o.t==="text"||o.t==="raw"?t+=o.raw:o.t==="slot"?t+=`{{slot:${o.name}}}`:t+=o.open+Mr(o.kids)+o.close;return t}var As="main",co=e=>`${e}/${As}`;var Ol=["plate","namepanel"],A1=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Me=e=>Ol.includes(A1(e));var zh=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],Xt=e=>e.layer??(Me(e)?md:0);function Kt(e,t=Lo){let o=Math.max(1,Math.min(t,Math.round(e.w))),n=Math.max(1,Math.min(Xr,Math.round(e.h))),r=Math.max(0,Math.min(t-o,Math.round(e.x))),s=Math.max(0,Math.min(Xr-n,Math.round(e.y)));return{x:r,y:s,w:o,h:n}}var M1=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,Pl=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Tr=e=>e.y+e.h;function Xn(e,t){let o=e.pieces.find(n=>n.id===t);return!o||!Me(o)?[]:e.pieces.filter(n=>n.id!==t&&!n.hidden&&Pl(n.frame,o.frame)).map(n=>n.id)}function Il(e,t,o){let n=e.find(p=>p.id===t);if(!n)return e;let r=Tr(n.frame)-Tr(o);if(r<=0)return e;let s=e.map(p=>({...p,frame:{...p.frame}})),i=new Map(e.map(p=>[p.id,p.frame])),a=new Set([t]),l=[{...o,x:n.frame.x,w:n.frame.w}],c=p=>{a.add(p.id),l.push(i.get(p.id)),p.frame.y+=r};for(;l.length;){let p=l.shift();for(let d of s){if(a.has(d.id)||d.hidden)continue;let u=i.get(d.id);if(!(u.y<Tr(p)||!M1(u,p))&&(c(d),Me(d)))for(let h of Xn({pieces:e},d.id)){let f=s.find(m=>m.id===h);a.has(h)||c(f)}}}return s}function Fh(e){return e.map((t,o)=>({p:t,i:o})).sort((t,o)=>Xt(t.p)-Xt(o.p)||Number(Me(o.p))-Number(Me(t.p))||t.i-o.i).map(t=>t.p)}function Nh(e){let t=e.pieces.filter(a=>!a.hidden),o=(a,l)=>a.frame.y-l.frame.y||a.frame.x-l.frame.x,n=new Map,r=t.filter(Me).sort((a,l)=>l.frame.w*l.frame.h-a.frame.w*a.frame.h);for(let a of r)for(let l of Xn(e,a.id))n.set(l,a.id);let s=[],i=a=>{s.push(a.id);for(let l of t.filter(c=>n.get(c.id)===a.id).sort(o))i(l)};for(let a of t.filter(l=>!n.has(l.id)).sort(o))i(a);return s}function Bh(e){let t=Math.max(0,...e.pieces.filter(o=>!o.hidden).map(o=>Tr(o.frame)));return Math.max(t,e.height??0)}function Ms(e,t){return Me(e)?Math.max(-so,Math.min(-1,t)):Math.max(0,Math.min(so,t))}function zl(e,t,o){let n=$s(e,t),r=n.findIndex(a=>a.t==="el");if(r<0)throw new Error(`${t}: the wrapper has no outer element`);let s=n[r],i=new Map;Gi(s.kids,[],i);for(let a=0;a<4;a++)for(let l of o){let c=i.get(l.slot);if(!c||i.has(l.holds))continue;let p=new Map;Gi($s(l.html,`${t} block`),[],p);let d=p.get(l.holds);d&&i.set(l.holds,[...c,...d])}return{open:s.open,close:s.close,before:Mr(n.slice(0,r)),after:Mr(n.slice(r+1)),chains:i}}function Gi(e,t,o){for(let n of e)n.t==="slot"?o.set(n.name,t):n.t==="el"?Gi(n.kids,[...t,n],o):n.t==="if"&&Gi(n.kids,t,o)}var T1=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,R1=new Set(["a","span","strong","em","b","i","small","label"]);function _1(e,t){let o=t;for(let n=e.length-1;n>=0;n--){let r=T1(e[n].open);if(!r)continue;let s=R1.has(e[n].tag)?"span":"div";o=`<${s} class="${r}" style="display:contents">${o}</${s}>`}return o}function O1(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),s=r?n[2].replace(r[0],""):n[2],i=r?`${o};${r[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${i}"${s}${n[3]}>`+e.slice(n.index+n[0].length)}var P1=["welcome"],I1=24,z1=e=>Math.max(1,Math.min(gd,Math.floor(e*lr/I1)));function F1(e){let t=Nh(e),o=new Map,n=new Map;for(let s of e.pieces)Me(s)&&!s.hidden&&n.set(s.id,Xn(e,s.id));let r=1;for(let s of t){if(o.has(s))continue;let i=n.get(s)?.filter(a=>t.includes(a))??[];if(i.length){o.set(s,{row:r,span:i.length});continue}o.set(s,{row:r,span:1}),r++}return o}function Dh(e,t,o,n){let r=t.pieces.filter(c=>!c.hidden),s=F1(t),i=Fh(r).map(c=>{let{html:p,chain:d}=o(c),u=c.frame,h=[`grid-area: ${u.y+1} / ${u.x+1} / span ${u.h} / span ${u.w}`,`z-index: ${Xt(c)}`];c.ratio&&h.push(`aspect-ratio: ${c.ratio}`);let f=s.get(c.id);f&&h.push(`--mw-pr: ${f.row}`,`--mw-ps: ${f.span}`);let m=En(c.phone?{hide:c.phone.hide}:void 0),x=typeof c.entry=="string"?c.entry:c.entry.kind,g=P1.includes(x)?z1(u.h):0;g&&h.push("display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${g}`,"overflow: hidden","overflow-wrap: anywhere");let y=["data-mw-cp",Me(c)?"data-mw-panel":"",zh.includes(x)?"data-mw-words":"",g?`data-mw-room="${g}"`:"",m.attrs,n?`data-mw-piece="${n}/${c.id}" data-mw-kind="${x}"`:""].filter(Boolean).join(" ");return _1(d,O1(p,y,h.join("; ")))}),a=e.open.replace(/^<([a-zA-Z][\w-]*)/,c=>`${c} data-mw-canvas-root`),l=`<div class="mw-canvas"${n?` data-mw-canvas="${n}"`:""} style="--mw-rows: ${Bh(t)}">`;return`${e.before}${a}
${l}
${i.join(`
`)}
</div>
${e.close}${e.after}`}var Hh=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(${Lo}, minmax(0, 1fr));
  grid-auto-rows: ${lr}px;
  min-height: calc(var(--mw-rows) * ${lr}px);
  max-width: ${qs}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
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
`;function Vh(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var jh=`/* Mini profile on a toggle: the button and the closed state. */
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
`,Wh=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var N1=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,B1=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,Uh=e=>[...e.includes("mw-index-categories-tabs")?[N1]:[],...e.includes("mw-index-categories-fold")?[B1]:[]];var Nl=["none","botanical","celestial","deco","minimal"];function D1(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var _e=e=>Number(e.toFixed(2));function po(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function St(e,t,o,n,r){let s=o*Math.PI/180,i=e+Math.cos(s)*n,a=t+Math.sin(s)*n,l=n*.38,c=-Math.sin(s)*l,p=Math.cos(s)*l,d=(e+i)/2,u=(t+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${_e(e)} ${_e(t)} Q${_e(d+c)} ${_e(u+p)} ${_e(i)} ${_e(a)} Q${_e(d-c)} ${_e(u-p)} ${_e(e)} ${_e(t)}Z"/>`;let h=-Math.sin(s)*.45,f=Math.cos(s)*.45,m=(x,g,y)=>`M${_e(e+x)} ${_e(t+g)} Q${_e(d+c*y+x)} ${_e(u+p*y+g)} ${_e(i)} ${_e(a)} L${_e(e+x)} ${_e(t+g)}Z`;return`<path fill="#000" stroke="none" d="${m(h,f,1)} ${m(-h,-f,-1)}"/>`}function Fl(e,t,o){return`M${_e(e-o)} ${_e(t)} a${o} ${o} 0 1 0 ${_e(o*2)} 0 a${o} ${o} 0 1 0 ${_e(-o*2)} 0Z`}function Rr(e,t,o,n,r,s=0,i=-90){let a=[];for(let c=0;c<o*2;c++){let p=c%2===0?n:r,d=(i+c*180/o)*Math.PI/180;a.push(`${_e(e+Math.cos(d)*p)} ${_e(t+Math.sin(d)*p)}`)}let l=`M${a.join(" L")}Z`;return s>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${Fl(e,t,s)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function H1(e,t){let o=t>.6,n=1+Math.round(t*3),r=e()<.5,s=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';s===1?i+=St(12,16,-60,9,o)+St(12,12,-120,9,o):i+=St(12,18,-35,8,o)+St(12,14,-145,8,o)+St(12,10,-90,7,o),r&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=n;p++){let d=p*(70/(n+1));a+=St(100-d-10,10,-150-e()*20,8,o),a+=St(100+d+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)a+=St(100,12,-90,10,o)+St(100,12,-45,9,o)+St(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=St(100,16,-60,12,o)+St(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)a+=St(100,12,-90+p*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Fl(100,12,3)} ${Fl(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=St(6,30,-20,9,o)+St(18,8,70,9,o),t>.4&&(c+=St(9,18,-45,8,o)+St(30,6,30,8,o)),{divider:po(200,24,a),mark:po(24,24,i),corner:po(48,48,c)}}function V1(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+Rr(19,6,4,2.6,.9):Rr(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),s=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<s;c++){let p=14+c*(62/s);i+=Rr(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=Rr(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':Rr(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let p=c/l,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;a+=Rr(d,u,4,c%2?2:3.2,.9)}return{divider:po(200,24,i),mark:po(24,24,r),corner:po(48,48,a)}}function j1(e,t){let o=3+Math.round(t*4),n=e()<.6,r=(p,d,u)=>{let f="";for(let m=0;m<o;m++){let x=Math.PI-m*Math.PI/o-(m===0?0:.035),g=Math.PI-(m+1)*Math.PI/o+(m===o-1?0:.07/2);f+=`M${_e(p)} ${_e(d)} L${_e(p+Math.cos(x)*u)} ${_e(d-Math.sin(x)*u)} A${u} ${u} 0 0 1 ${_e(p+Math.cos(g)*u)} ${_e(d-Math.sin(g)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},s=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,i=n?r(12,20,10):s(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):s(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let p=0;p<l;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:po(200,24,a),mark:po(24,24,i),corner:po(48,48,c)}}function W1(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),s='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(s+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(s+=n(94,12,1)+n(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:po(200,24,s),mark:po(24,24,r),corner:po(48,48,i)}}function Gh(e){let t=e.family;if(!Nl.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=D1(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),r=t==="botanical"?H1(o,n):t==="celestial"?V1(o,n):t==="deco"?j1(o,n):W1(o,n);return{...r,corner:U1(r.corner)}}function U1(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${_e(Number(o)*1.9)}"`)}var G1=["forums","posts","profile","topics","members","stats"];function _r(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=q1(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...G1]:[]}}function qh(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function q1(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var X1=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Xh(e,t){return X1.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function qi(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function K1(e,t,o){let n=t.modifiers??{};for(let s of Object.keys(o))if(!(s in n))throw new Error(`${t.id} has no option "${s}"`);let r=t.bodyClass?[t.bodyClass]:[];for(let[s,i]of Object.entries(n)){let a=o[s]??i.default;if(!i.values.includes(a))throw new Error(`${t.id} option "${s}" must be one of ${i.values.join(", ")}, not ${String(a)}`);r.push(`mw-${e.toLowerCase()}-${s}-${String(a)}`)}return r}function Y1(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var Z1=["above","under","left","right","footer"];function J1(e){let t=Object.fromEntries(Z1.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,s)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(s)||(t[`zone-${r}`]+=s),"")),...t}}function Kh(e,t,o,n=!1){let r=(g,y)=>n?g.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(v,b,A)=>`<${b} data-mw-container="${y}"${/\sdata-mw-el=/.test(A)?"":` data-mw-el="page.${y.replace(":","-")}@0"`}${A}>`):g,s={},i=g=>n&&!g.includes("data-mw-piece")?g.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):g,a=o.header.replace(Fc,(g,y,v)=>(s[y]=qr(r(i(v),y),y),"")),l={...o,header:a,navigation:r(o.navigation,"navigation"),crumbs:r(o.crumbs,"crumbs")},c=J1(l.header),p=g=>`      <div id="logo"${n?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${g}
      </div>`,d=e.layout?.page;if(!d)return{...c,...Y1(e,t,l.navigation),logo:p(c.header),crumbs:l.crumbs};let u=Oc(t.modifiers),h={...s,header:qr(p(c.header),"header"),navigation:qr(l.navigation,"navigation"),crumbs:qr(l.crumbs,"crumbs")},f=g=>g.map(y=>h[y]??"").join(`
`),m={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},x=[...d.regions.top];u==="side"?m.navigation=h.navigation:x[0]==="navigation"&&(m.navigation=h[x.shift()]),m.logo=f(x),m.crumbs=f(d.regions.under);for(let g of["left","right"]){let y=d.regions[g].filter(B=>!(B==="navigation"&&u==="side"));if(!y.length)continue;let v=`zone-${g}`,b=`<aside class="mwz mwz-side mwz-${g}" aria-label="${g==="left"?"Left":"Right"} side">`,A=m[v]&&/<aside\b[^>]*>/.exec(m[v]);m[v]=A?m[v].replace(A[0],`${A[0]}${f(y)}`):`${b}${f(y)}</aside>`}return d.regions.bottom.length&&(m["zone-footer"]=`${f(d.regions.bottom)}${m["zone-footer"]}`),m}function Q1(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=(e.tokens.themes.extra??[]).map((r,s)=>({id:`x${s+1}`,name:r.name,base:r.base})),n=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...o.length?{extras:o,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(n).slice(1,-1).replace(/</g,"\\u003c")}function e2(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((n,r)=>[`x${r+1}`,n.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function t2(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function o2(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let o=e.tokens.themes,r=o.light&&o.dark||o.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+fn(t.textSizeJs,e,{"size-spot":r}).trim()}function Yh(e,t,o){let n=[],r=tt.flatMap(y=>K1(y,t[y].manifest,e.parts[y].modifiers));for(let y of tt)r.push(`mw-part-${y}-${e.parts[y].part.split(".").pop()}`);let s=e.tokens.forumImages,i=s.style==="auto"?t.index.manifest.forumImageDefault??"banner":s.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=s.place==="auto"||!s.place?t.index.manifest.forumImagePlace??"auto":s.place,c=l==="left"||l==="right"||l==="alternate",p=s.shape==="auto"?c&&i!=="thumbnail"?"landscape":a[i]:s.shape;r.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${s.focus}`,`mw-forumimg-place-${l}`);let d=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(y=>y.pieces.some(v=>!v.hidden&&(typeof v.entry=="string"?v.entry:v.id)==="divider")),h=Gh(u&&d.amount<=0&&!d.places?{...d,places:_r(d)}:d);h&&r.push(`mw-ornament-${d.family}`,...qh(_r(d)));for(let[y,v]of Object.entries(h??{})){let b=Xh(y,v);b&&n.push({check:"ornament",message:b})}let f=h?`:root {
  --orn-divider: ${qi(h.divider)};
  --orn-mark: ${qi(h.mark)};
  --orn-corner: ${qi(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,m=e.tokens.themes,x={"theme-init":o.themeInit.trim()+e2(e)+t2(e),"fonts-href":Ph(e),"body-class":r.join(" "),"theme-toggle":m.light&&m.dark||m.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":fn(o.baseJs,e,{"default-theme":m.defaultTheme,"toggle-config":Q1(e)}).trim()+o2(e,o),"native-script":o.nativeJs.trim()};return{css:[Oh(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,f+o.css.ornament,...tt.map(y=>t[y].css),...e.layout?.page?[Ic(e.layout.page)]:[],...zd(e)?[Id]:[],...Vh(e)?[Hh]:[],...Wh(r)?[jh]:[],...Uh(r)].join(`
`),bodyClasses:r,raw:x,issues:n}}function Xi(e,t){let o=e.section==="header"?xn(t):[];if(!o.length)return e;let n=Object.fromEntries(o.map(r=>[on(r),{...Ds,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...n}}}var Ki=e=>`<mw-elp a="${e}"></mw-elp>`,n2=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),r2=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),s2=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function Jh(e){let t=e?.boxes??{},o=Object.entries(e?.canvases??{}).map(([n,r])=>[`canvas:${n}`,{pieces:r.pieces.filter(s=>Ae(s.id)).map(s=>({id:s.id,entry:"el",...s.hidden?{hidden:!0}:{}}))}]).filter(([,n])=>n.pieces.length);return o.length?{...t,...Object.fromEntries(o)}:t}function i2(e){let t=new Set;for(let o of Object.values(e))for(let n of o.pieces)Ae(n.id)&&t.add(n.id.slice(3));return t}var a2=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Bl=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function Dl(e,t,o,n,r,s,i){let a=l=>{let c=n.length;for(;c>0&&n[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let d=Bl(l.open,"a");d&&i.set(d,{tree:e,node:l,chain:o,siblings:t,tpl:r,tplStart:a(r)});continue}let c=Bl(l.open,"data-mw-el"),p=a2(c,r);c&&!s.has(c)&&s.set(c,{tree:e,node:l,chain:o,siblings:t,tpl:p,tplStart:a(p)}),Dl(e,l.kids,[...o,l],[...n,p],p,s,i)}else l.t==="if"&&Dl(e,l.kids,[...o,l],[...n,r],r,s,i)}function l2(e,t,o){if(!t&&!o)return e;let n=/^<([a-zA-Z][\w:-]*)/.exec(e),r=e.slice(n[0].length);if(o){let s=/\sstyle="([^"]*)"/.exec(r);s?r=r.replace(s[0],` style="${o};${s[1]}"`):t=`${t} style="${o}"`.trim()}return`<${n[1]}${t?` ${t}`:""}${r}`}function c2(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),o=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:o}}function Zh(e,t,o,n){let r=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(r=0;r<e.chain.length&&r<t.chain.length&&e.chain[r]===t.chain[r];)r++;let s={...e.node,open:l2(e.node.open,o,n)},i=n2.has(e.node.tag)?"span":"div";for(let a=e.chain.length-1;a>=r;a--){let l=e.chain[a];if(l.t==="if")s={t:"if",open:l.open,close:l.close,kids:[s]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(s={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[s],addr:null,locked:null})}}return s}function Qh(e,t){for(let o=e.length-1;o>=0;o--){let n=e[o];n.t!=="el"&&n.t!=="if"||(Qh(n.kids,t),n.t==="if"&&t.has(n)&&n.kids.every(r=>r.t==="text"&&!r.raw.trim())&&e.splice(o,1))}}var d2=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function Hl(e,t){let o=i2(t),n=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!o.size&&!n.length)return e;let r={},s=new Map,i=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(r[p]=$s(d,p),Dl(p,r[p],[],[],"",s,i));if(!Object.keys(r).length)return e;for(let p of o){let d=s.get(p);if(!d)continue;let u=[i.get(p),...n.filter(([,h])=>h.pieces.some(f=>f.id===`el:${p}`)).map(([h])=>s.get(h.slice(3)))];for(let h of u)if(h&&(h.node===d.node||h.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let a=[];for(let[p,d]of n){let u=s.get(p.slice(3));if(!u)continue;let h=d.pieces.filter(g=>!g.hidden&&Ae(g.id)&&s.has(g.id.slice(3)));if(h.length&&(u.node.locked||r2.has(u.node.tag)||s2.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let f={t:"raw",raw:""},m=u.node.kids.findIndex(g=>g.t==="el"&&d.pieces.some(y=>y.id===`el:${Bl(g.open,"data-mw-el")}`));u.node.kids.splice(m>=0?m:u.node.kids.length,0,f);let x={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};a.push({into:u.node.kids,at:f,node:()=>p2(d,h,(g,y,v)=>Zh(s.get(g.id.slice(3)),x,y,v))})}for(let[p,d]of i){let u=s.get(p),{attrs:h,style:f}=c2(d.node.open);a.push({into:d.siblings,at:d.node,node:()=>u?Zh(u,d,h,f):{t:"text",raw:""}})}let l=new Set;for(let p of o){let d=s.get(p);if(d){d2(d);for(let u of d.chain)u.t==="if"&&l.add(u)}}for(let p of Object.values(r))Qh(p,l);for(let p of a){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(r))c[p]=Mr(d);return c}function p2(e,t,o){let n=()=>({t:"text",raw:`
`}),r=l=>l.flatMap((c,p)=>p?[n(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:r(t.map(l=>{let{attrs:c,style:p}=En(l.phone);return o(l,c,p)}))};let s=t.map(l=>l.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,Zr(s)),fill:!1,gapX:e.grid.gapX,...Ys(e.grid),cells:s},a=t.map(l=>{let{attrs:c,style:p}=Js(l);return o(l,c,p)});return{t:"el",tag:"div",open:Qs(i,void 0,!0),close:"</div>",kids:[n(),...r(a),n()],addr:null,locked:null}}function ef(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{}}}var tf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),of=e=>typeof e=="string"?e:e.kind;function u2(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function rf(e,t,o,n,r){let s=(a,l)=>{let c=o(a);e.template==="wrapper"&&(c=$l(c,of(a.entry))),l&&(c=l(c));let p=r??n;return p&&(c=u2(c,`data-mw-piece="${p}/${a.id}" data-mw-kind="${of(a.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!n)return"";let a=t.grid,l=e.grid??Sn,c=t.pieces.map(u=>u.cell),p={cols:a.cols,rows:Math.max(a.rows??1,Zr(c)),fill:!!l.fill&&!!e.grid,gapX:a.gapX,...Ys(a),cells:c},d=t.pieces.map(u=>s(u,h=>{let{attrs:f,style:m}=Js(u);return nf(h,f,m)}));return tf(e,[`${Qs(p,n,!e.grid)}
${d.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(a=>s(a,l=>{let{attrs:c,style:p}=En(a.phone);return c?nf(l,c,p):l}));return tf(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function nf(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),s=r?n[2].replace(r[0],""):n[2],i=r?o?`${o};${r[1]}`:r[1]:o;return e.slice(0,n.index)+`<${n[1]} ${t}${i?` style="${i}"`:""}${s}${n[3]}>`+e.slice(n.index+n[0].length)}var sf=/\{\{label:(\w+)\|([^}]*)\}\}/g,h2=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function af(e){return[...e.matchAll(sf)].map(t=>({role:t[1],label:t[2]}))}function Vl(e,t,o){let n=new Set(t.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${e} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!ro(r))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(r=>o.hide?.includes(r.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function lf(e,t){let o=new Set(t?.hide??[]);return e.replace(h2,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(sf,(n,r,s)=>t?.labels?.[r]!==void 0?hn(t.labels[r]):s)}function f2(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,s)=>o.has(r)?"":s).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,s)=>t?.labels?.[r]!==void 0?hn(t.labels[r]):s)}var Ts=e=>typeof e=="string"?e:e.kind,cf=e=>fo.includes(e),m2={fact:"fact",link:"link"},df=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function g2(e,t){let o=Ts(t);return df(t)?m2[o]:e.blocks[o]}var Rs=(e,t)=>t.block??g2(e,t.entry),b2=e=>e.block?`b:${e.block}`:df(e.entry)?`${Ts(e.entry)}-styled`:Ts(e.entry);function jl(e,t,o){let n=go.exec(o)?.[2];return n?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${n}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(r,s,i)=>`${s}="${i}-${n}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(r,s,i)=>`${s}="${i.split(/\s+/).map(a=>`${a}-${n}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(r,s,i)=>`${s}="#${i}-${n}"`):e}function pf(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!ir(e.text))throw new Error("Bad words for a text piece");return}if(!ro(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=ad))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!sr(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?sd:id;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function Wl(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,s)=>{let i=r??s;if(t.kind==="text"){if(i==="text")return hn(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return hn(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return hn(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var w2=/\{\{slot:([\w-]+)\}\}/g;function Yi(e,t){let o=e.slots??{};for(let r of Object.keys(t.slots??{}))if(!(r in o))throw new Error(`${e.id} has no slot "${r}"`);let n={};for(let[r,s]of Object.entries(o)){let i=t.slots?.[r]??Ao(ef(s));if(i.pieces.length>It)throw new Error(`${e.id} slot "${r}" holds more than ${It} pieces`);let a=new Set;for(let l of i.pieces){let c=Ts(l.entry);if(Ae(l.id)){if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id);continue}if(!(c in no))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!s.blocks[c])throw new Error(`${e.id} slot "${r}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(cf(c)){pf(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id)}if(i.grid){for(let l of i.pieces)if(!l.cell)throw new Error(`${e.id} slot "${r}": "${l.id}" has no cell`)}n[r]=i}return n}function v2(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function uf(e,t,o,n,r,s=!1){let i=t==="wrapper"&&!!n.canvas;i&&(e=y2(e,o,n.canvas,r,s));let a=Yi(o,n),l=s&&!i&&t==="wrapper"&&o.section==="header"&&Object.keys(o.slots??{}).length>0,c=f=>l&&!/^box-/.test(f),p=`${o.section}/main`;if(l){let f=zl(e,o.id,[]).chains;for(let m of Object.keys(o.slots??{})){let x=Ol.includes(m)?f.get(m)?.at(-1):void 0;x&&e.includes(x.open)&&(e=e.replace(x.open,x.open.replace(/^<[a-zA-Z][\w-]*/,g=>`${g} data-mw-piece="${p}/${m}" data-mw-kind="${m}"`)))}}let d=e,u=new Set;for(;/\{\{slot:/.test(d);)if(d=d.replace(w2,(f,m)=>{if(u.has(m)&&t!=="wrapper")throw new Error(`${o.id} slot "${m}" shows twice`);return u.add(m),h(m)}),u.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return l?d.replace(/<([a-zA-Z][\w-]*)/,f=>`${f} data-mw-canvas="${p}" data-mw-canvas-pre`):d;function h(f){let m=v2(o,f,t);return rf(m,a[f],x=>{if(Ae(x.id))return Ki(x.id.slice(3));let g=Rs(m,x),y=jl(r(g),g,x.id);return typeof x.entry!="string"?Wl(y,x.entry,v=>`<!-- |field_${v}| -->`):(x.settings&&Vl(`${o.id} slot "${f}" ${x.entry}`,af(y),x.settings),lf(y,x.settings))},s&&!c(f)?`${o.section}/${f}`:void 0,c(f)?p:void 0)}}function y2(e,t,o,n,r){let s=t.slots??{},i=[];for(let[d,u]of Object.entries(s))for(let h of Object.values(u.blocks)){let f=n(h),m=/\{\{slot:([\w-]+)\}\}/.exec(f);m&&i.push({slot:d,holds:m[1],html:f})}let a=zl(e,t.id,i),l=d=>Object.keys(s).find(u=>s[u].default.includes(d))??Object.keys(s).find(u=>!!s[u].blocks[d]),c=new Set;return Dh(a,o,d=>{if(c.has(d.id))throw new Error(`${t.id} canvas holds "${d.id}" twice`);c.add(d.id);let u=Ts(d.entry);if(u===d.id&&s[d.id]&&a.chains.get(d.id)?.length){let y=a.chains.get(d.id),v=y[y.length-1];return{html:`${v.open}${v.close||`</${v.tag}>`}`,chain:y.slice(0,-1)}}if(Ae(d.id))return{html:Ki(d.id.slice(3)),chain:[]};if(!(u in no))throw new Error(`Unknown piece "${u}"`);let h=d.block?Object.keys(s)[0]:l(u),f=h?s[h]:void 0;if(!h||!f||!d.block&&!f.blocks[u])throw new Error(`${t.id} has no place for "${u}"`);if(d.block&&!/^[\w-]+$/.test(d.block))throw new Error(`Bad block id ${d.block}`);let x=Rs(f,d),g=jl(n(x),x,d.id).replace(/\s*\{\{slot:[\w-]+\}\}\s*/g,"");if(cf(u))pf(d.entry),g=Wl(g,d.entry,y=>`<!-- |field_${y}| -->`);else{if(typeof d.entry!="string")throw new Error(`"${u}" takes no settings`);d.settings&&Vl(`${t.id} canvas ${d.entry}`,af(g),d.settings),g=lf(g,d.settings)}return{html:$l(g,u),chain:a.chains.get(h)??[]}},r?`${t.section}/main`:void 0)}function hf(e,t,o,n=!1,r=()=>{}){if(!e.includes("<mw-slotset"))return e;let s=Yi(t,o);return e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(i,a,l)=>{let c=new Map;for(let f of l.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))c.set(f[1],f[2]);let p=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],d=p?JSON.parse(p):{},u=s[a];if(!u)throw new Error(`${t.id} has no slot "${a}"`);let h=t.slots[a];return rf(h,u,f=>{if(Ae(f.id))return Ki(f.id.slice(3));let m=Rs(h,f),x=jl(c.get(b2(f))??(f.block?r(f.block):void 0)??"",m,f.id);return typeof f.entry!="string"?Wl(x,f.entry,g=>d[g]??""):(f.settings&&Vl(`${t.id} slot "${a}" ${f.entry}`,[...x.matchAll(/<mw-f k="(\w+)">/g)].map(g=>({role:g[1],label:""})),f.settings),f2(x,f.settings))},n?`${t.section}/${a}`:void 0)})}function ff(e,t,o,n){if(!e.slots)return t;let r=Yi(e,o),s=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)Ae(c.id)||s.add(Rs(e.slots[a],c));for(let a of o.canvas?.pieces??[])a.block&&!a.hidden&&/^[\w-]+$/.test(a.block)&&s.add(a.block);let i=[...s].sort().map(n).filter(a=>a.trim());return i.length?[t,...i].join(`
`):t}function mf(e,t,o){let n={...e.fields};if(!e.slots)return n;let r=Yi(e,t);for(let[s,i]of Object.entries(r))for(let a of i.pieces){if(Ae(a.id))continue;let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[p,d]of Object.entries(o(Rs(e.slots[s],a))??{}))c?.hide?.includes(p)||(n[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function gf(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var bf=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function wf(e){let t=kn[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function x2(e,t){let o=kn[e],n=bf(t?.words?.trim()||o.label),r=t?.emoji?.trim(),s=t&&r&&js(r)?t.show:"words";if(s==="words"&&n===o.label)return wf(e);let i=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",s==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=s==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${bf(r)}</span>`,c=s==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:s==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${i} class='${a}' data-mw-btn='${e}'>${l}${c}</${i}>`}function vf(e,t){if(!t)return e;for(let o of Vs){let n=x2(o,t[o]),r=wf(o);n!==r&&(e=k2(e,r,n))}return e}function k2(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var S2=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function yf(e,t){return t==="all"?e:e.replace(S2,(o,n)=>t.has(n)?o:"")}function xf(e,t,o,n={}){let r={};for(let y of tt){let v=e.parts[y].part,b=t.parts[v];if(!b)throw new Error(`Preview data for ${v} is not loaded`);if(b.manifest.section!==y)throw new Error(`${v} is a ${b.manifest.section} part, not ${y}`);r[y]=b}let s=e.layout?.page,i=zc(s);i&&(r.header={...r.header,manifest:Xi(r.header.manifest,s)});let a=Object.fromEntries(tt.map(y=>{let v=r[y];return[y,{manifest:v.manifest,css:ff(v.manifest,v.css,hr(e,y),b=>v.blocks[b]?.css??t.blocks?.[b]?.css??"")}]})),l=Yh(e,a,{...t.base,wrapper:""}),c=y=>r[y].pages[o],p={...t.page.cores,"core-CSS":`<style>
${l.css}
</style>`};if(n.markPieces){let y=v=>`<mw-mark data-k="${v}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${y("ad")}${p["core-BOARD_HEADER"]??""}${y("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${y("cr")}${p["core-COPYRIGHT"]}${y("crend")}`)}let d=Jh(e.layout),u={};for(let y of["header","navigation"]){let v=tt.find(j=>r[j].manifest.slot===y),b=v?c(v)?.wrapper:void 0,A=b!==void 0&&v==="header"?b+i:b;if(!v||!A)continue;let B=r[v];u[y]=uf(A,"wrapper",B.manifest,hr(e,v),j=>t.page.blocks?.[j]??B.blocks[j]?.html??t.blocks?.[j]?.html??"",n.markPieces)}let h=Hl(u,d),f=y=>h[y]!==void 0?fn(h[y],e,p):"",m=tt.map(y=>{let v=c(y)?.crumbs;return v?fn(v,e,p):""}).join(""),x=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(y,v,b)=>{let A=c(v),B=A?.regions[Number(b)];if(B===void 0)throw new Error(`${r[v].manifest.id} has no region ${b} on the ${o} page`);let j=v,F=hf(B,r[j].manifest,hr(e,j),n.markPieces,X=>t.blocks?.[X]?.html);return fn(Hl({r:F},d).r,e,A.values)}),g=fn(t.page.shell,e,{...l.raw,...p,"core-BOARD":x,...Kh(e,r.navigation.manifest,{header:f("header"),navigation:f("navigation"),crumbs:m},n.markPieces),"license-comment":""});return g=yf(g,n.inspect?"all":$h(e)),e.tokens.menuIcons||(g=yh(g)),g=vf(g,e.tokens.buttons),n.theme&&(g=g.replace("<html",`<html data-theme="${n.theme}"${n.extra?` data-mw-theme="x${n.extra}"`:""}`)),{html:g,issues:l.issues}}var kf="A-Za-z0-9_-",Ul=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,Zi=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function Sf(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function Cf(e,t=Math.random){let o=new Set;for(let u of e.matchAll(Ul))for(let h of u[3].split(/\s+/))h&&o.add(h);let n=new Set,r=[];for(let u of e.matchAll(Zi)){Sf(u[2],h=>(n.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(h[1])}let s=e.replace(Zi,"").replace(Ul," "),i=u=>new RegExp(`(^|[^${kf}])${u.replace(/[-]/g,"\\-")}($|[^${kf}])`).test(s),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(f=>u.includes(f))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(u,h),a[h]=u}let p=u=>l.get(u)??u;return{html:e.replace(Ul,(u,h,f,m)=>`${h}${f}${m.split(/(\s+)/).map(p).join("")}${f}`).replace(Zi,(u,h,f,m)=>h+Sf(f,p)+m),map:a}}function Ef(e){return e.replace(Zi,(t,o,n,r)=>{let s=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return o+s.replace(/\n\s*\n+/g,`
`).trim()+r})}var _s=class extends Error{},Ye=e=>{throw new _s(e)},Kn=e=>e?.slot===As,C2=19,E2=.25,L2=4,$2=qs/Lo;function Yn(e,t){return Object.entries(e.parts[t]?.slots??{}).filter(([o,n])=>n.template==="wrapper"&&!/^box-/.test(o))}function Yt(e,t,o,n){let r=e.parts[t]?.part;if(!r)return Ye("There is no part here");let s=co(r),i=e.layout?.canvases?.[s];return{key:s,part:r,section:t,canvas:structuredClone(i??A2(e,t,r,s,o,n))}}function A2(e,t,o,n,r,s){let i=r.canvases?.[n];if(!i)return Ye("This header can't be placed freely yet");let a=structuredClone(i);for(let d of s?.cells??[]){let u=a.pieces.find(f=>f.id===d.id),h=Kt({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h});u?u.frame=h:a.pieces.push({id:d.id,entry:d.id,frame:h})}let l=new Map(a.pieces.map(d=>[d.id,d])),c=[],p=Math.max(0,...a.pieces.map(d=>Tr(d.frame)));for(let[d,u]of Yn(r,o))for(let h of ao(e,t,u,d).pieces){if(Ae(h.id)||c.some(x=>x.id===h.id))continue;let f=l.get(h.id),m=f?{...f.frame}:{x:0,y:p,w:12,h:4};f||(p+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:m,...f?.ratio?{ratio:f.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{}})}for(let d of a.pieces)Me(d)&&r.parts[o]?.slots[d.id]&&!c.some(u=>u.id===d.id)&&c.push(structuredClone(d));for(let[d]of Yn(r,o))delete e.layout?.boxes[Wt(o,d)];return{pieces:c}}function Lf(e,t,o){let n=e.layout?.canvases?.[t];n&&(n.pieces=n.pieces.filter(r=>r.id!==o))}function _t(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function uo(e,t){return e.canvas.pieces.find(o=>o.id===t)??Ye("That piece is gone")}function M2(e,t,o){if(Me(o)&&e.parts[t]?.slots[o.id])return null;let n=Yn(e,t).map(([,r])=>Qr(e,r,o));return n.includes(null)?null:n[0]??"does not take it"}var ql=(e,t)=>e.ratio?Math.max(1,Math.round(t*$2/e.ratio/lr)):void 0;function $f(e,t,o,n){let r=uo(e,t),s=Me(r)?Xn(e.canvas,t):[],i=r.frame;r.frame=Kt({...i,x:o,y:n});let a=r.frame.x-i.x,l=r.frame.y-i.y;for(let p of s){let d=uo(e,p);d.frame=Kt({...d.frame,x:d.frame.x+a,y:d.frame.y+l})}let c=e.canvas.pieces.filter(p=>p!==r&&!p.hidden&&!s.includes(p.id)&&Me(p)===Me(r)&&Ji(p.frame,r.frame)).map(Xt);c.length&&Math.max(...c)>=Xt(r)&&(r.layer=Ms(r,Math.max(...c)+1),(r.layer===0||Me(r)&&r.layer===-1)&&delete r.layer)}var T2=e=>new Set(e.canvas.pieces.map(t=>t.id));function Gl(e,t){let o=T2(e);if(He(t)){if(!o.has(t))return t;for(let n=2;n<=C2;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return Ye("The header has this piece as many times as it can")}for(let n=1;n<=cr;n++)if(!o.has(`c${n}`))return`c${n}`;return Ye("The header holds as many pieces as it can")}function Af(e,t,o,n){n.kind!=="cell"&&Ye("Drop it on the header where it shows");let r=M2(t,e.part,o);r&&Ye(`The header ${r}`),e.canvas.pieces.length>=cr&&Ye("The header holds as many pieces as it can");let s=n.cell;o.frame=Kt({x:s.c-1,y:s.r-1,w:s.w,h:ql(o,s.w)??s.h}),o.layer=Ms(o,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!Me(i)&&Ji(i.frame,o.frame)).map(Xt))+1),(o.layer===0||Me(o)&&o.layer===-1)&&delete o.layer,e.canvas.pieces.push(o)}var Ji=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function R2(e,t){for(let[o,n]of Object.entries(e.parts)){if(!n)continue;let r=co(n.part),s=e.layout?.canvases?.[r]?.pieces.find(i=>i.id===`el:${t}`);if(s)return{section:o,key:r,piece:s}}return null}function _2(e,t,o,n){let r=Yn(t,n),s=t.elements?.[o.replace(/~\d{1,2}@/,"@")];if(r.some(([l])=>s?.inner?.includes(`${n}/${l}`)))return"That spot is inside it";let i=r.map(([l,c])=>ts(e,t,o,n,l,c));if(i.includes(null))return null;let a=i[0]??"";return a.startsWith("stays in")?"It stays with the rest of its template":a.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function O2(e,t){let o=os(e,t);if(!o||!e.layout)return;let n=e.layout.boxes[o.key];n.pieces=n.pieces.filter(r=>r.id!==`el:${t}`),o.key.startsWith("el:")&&!n.pieces.length&&delete e.layout.boxes[o.key]}function Mf(e,t,o,n,r){let s="piece"in t?t.piece:void 0,i="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let a=R2(e,t.el);if(t.t==="dropEl"&&Kn(t.target.slot)){t.target.kind!=="cell"&&Ye("Drop it on the header where it shows");let l=t.target,c=Yt(e,l.slot.section,o,l.fine);if(a&&a.key===c.key)return $f(c,`el:${t.el}`,l.cell.c-1,l.cell.r-1),_t(e,c),!0;o.elements||Ye("This library cannot move elements");let p=_2(e,o,t.el,c.part);p&&Ye(p),c.canvas.pieces.length>=cr&&Ye("The header holds as many pieces as it can"),a&&Lf(e,a.key,`el:${t.el}`),O2(e,t.el);let d={id:`el:${t.el}`,entry:Ln,frame:Kt({x:l.cell.c-1,y:l.cell.r-1,w:l.cell.w,h:l.cell.h})};return d.layer=Ms(d,Math.max(-1,...c.canvas.pieces.filter(u=>!u.hidden&&!Me(u)&&Ji(u.frame,d.frame)).map(Xt))+1),d.layer===0&&delete d.layer,c.canvas.pieces.push(d),_t(e,c),!0}return a?t.t==="dropEl"?(Lf(e,a.key,`el:${t.el}`),!1):((t.t==="hideEl"?a.piece.hidden:!a.piece.hidden)&&Ye(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?a.piece.hidden=!0:delete a.piece.hidden,!0):!1}if(!Kn(s)&&!Kn(i?.slot)&&!(t.t==="reset"&&Kn(t.slot))&&t.t!=="fit")return!1;switch(t.t){case"drop":{if(Kn(s)&&Kn(i.slot)){s.section!==i.slot.section&&Ye("It stays in its own header"),i.kind!=="cell"&&Ye("Drop it on the header where it shows");let c=i,p=Yt(e,s.section,o,c.fine);return $f(p,s.id,c.cell.c-1,c.cell.r-1),_t(e,p),!0}if(Kn(i.slot)){let c=r(t.piece);c||Ye("That piece is gone");let p=Yt(e,i.slot.section,o,i.kind==="cell"?i.fine:void 0),d=typeof c.entry=="string"?c.entry:c.entry.kind,u=o.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],h=Yn(o,p.part).some(([,x])=>x.blocks[d]),f=c.block??(h?void 0:u?.blocks[d]),m={id:Gl(p,c.entry),entry:structuredClone(c.entry),frame:{x:0,y:0,w:1,h:1},...f?{block:f}:{},...c.settings?{settings:structuredClone(c.settings)}:{}};return Af(p,o,m,i),_t(e,p),n({t:"remove",piece:t.piece}),!0}let a=Yt(e,s.section,o),l=uo(a,s.id);return Ae(l.id)?(a.canvas.pieces=a.canvas.pieces.filter(c=>c!==l),_t(e,a),n({t:"dropEl",el:l.id.slice(3),target:i}),!0):(Me(l)&&o.parts[a.part]?.slots[l.id]&&Ye("This panel belongs to the header"),a.canvas.pieces=a.canvas.pieces.filter(c=>c!==l),_t(e,a),n({t:"add",entry:l.entry,...l.block?{block:l.block}:{},target:i}),!0)}case"add":{let a=Yt(e,t.target.slot.section,o,t.target.kind==="cell"?t.target.fine:void 0),l=structuredClone(t.entry);return Af(a,o,{id:Gl(a,l),entry:l,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{}},t.target),_t(e,a),!0}case"resize":{let a=Yt(e,t.piece.section,o,t.fine),l=uo(a,t.piece.id),c=t.c??l.frame.x+1,p=t.r??l.frame.y+1,d=Kt({x:c-1,y:p-1,w:t.w,h:t.h}),u=ql(l,d.w);if(u&&(d=Kt({...d,h:u})),Me(l)){let h=Xn(a.canvas,l.id).map(f=>uo(a,f).frame);if(h.length&&!h.every(f=>Pl(f,d))){let f=Math.min(d.x,...h.map(y=>y.x)),m=Math.min(d.y,...h.map(y=>y.y)),x=Math.max(d.x+d.w,...h.map(y=>y.x+y.w)),g=Math.max(d.y+d.h,...h.map(y=>y.y+y.h));d=Kt({x:f,y:m,w:x-f,h:g-m})}}return l.frame=d,_t(e,a),!0}case"fit":{let a=e.parts[t.section]?.part;if(!a||!e.layout?.canvases?.[co(a)])return!0;let l=Yt(e,t.section,o),c=l.canvas.pieces;for(let{id:p,h:d}of t.sizes){let u=c.find(f=>f.id===p);if(!u||!Number.isInteger(d)||d<=u.frame.h)continue;let h=u.frame;c=c.map(f=>f===u?{...f,frame:Kt({...h,h:d})}:f),c=Il(c,p,h)}return l.canvas.pieces=c.map(p=>({...p,frame:Kt(p.frame)})),_t(e,l),!0}case"ratio":{let a=Yt(e,t.piece.section,o),l=uo(a,t.piece.id);Me(l)&&Ye("A panel takes its shape from its frame");let c=l.frame;t.ratio===null?delete l.ratio:t.ratio>=E2&&t.ratio<=L2?l.ratio=t.ratio:Ye("That shape is too narrow or too wide");let p=ql(l,c.w);return p&&(l.frame=Kt({...c,h:p}),a.canvas.pieces=Il(a.canvas.pieces,l.id,c).map(d=>({...d,frame:Kt(d.frame)}))),_t(e,a),!0}case"remove":{let a=Yt(e,t.piece.section,o),l=uo(a,t.piece.id);return Ae(l.id)?l.hidden=!0:a.canvas.pieces=a.canvas.pieces.filter(c=>c!==l),_t(e,a),!0}case"hide":case"show":{let a=Yt(e,t.piece.section,o),l=uo(a,t.piece.id);return t.t==="hide"?l.hidden=!0:delete l.hidden,_t(e,a),!0}case"layer":{let a=Yt(e,t.piece.section,o),l=uo(a,t.piece.id),c=a.canvas.pieces.filter(m=>m!==l&&!m.hidden&&Me(m)===Me(l)).map(Xt),p=Xt(l),d=a.canvas.pieces.filter(m=>m!==l&&!m.hidden&&Me(m)===Me(l)&&Ji(m.frame,l.frame)).map(Xt),u=d.filter(m=>m>=p),h=d.filter(m=>m<=p);t.to==="forward"&&!u.length&&Ye("Nothing it overlaps is in front of it"),t.to==="backward"&&!h.length&&Ye("Nothing it overlaps is behind it");let f=t.to==="front"?Math.max(p,...c)+1:t.to==="back"?Math.min(p,...c)-1:t.to==="forward"?Math.min(...u)+1:Math.max(...h)-1;return l.layer=Ms(l,Math.max(-so,Math.min(so,f))),_t(e,a),!0}case"copy":{let a=Yt(e,t.piece.section,o),l=uo(a,t.piece.id);Me(l)&&o.parts[a.part]?.slots[l.id]&&Ye("This panel belongs to the header, so it can't be copied");let c=Gl(a,l.entry);return a.canvas.pieces.push({...structuredClone(l),id:c,frame:Kt({...l.frame,x:l.frame.x+2,y:l.frame.y+2})}),_t(e,a),!0}case"settings":{let a=Yt(e,t.piece.section,o),l=uo(a,t.piece.id);He(l.entry)||Ye("Edit this piece's words instead");let c=t.settings;if(!c||!c.hide?.length&&!(c.labels&&Object.keys(c.labels).length))delete l.settings;else{c.hide&&!c.hide.every(d=>/^\w+$/.test(d))&&Ye("Unknown fact"),c.labels&&!Object.entries(c.labels).every(([d,u])=>/^\w+$/.test(d)&&ro(u))&&Ye("A label needs 1 to 40 characters, with no < or >");let p={};c.hide?.length&&(p.hide=[...c.hide]),c.labels&&Object.keys(c.labels).length&&(p.labels={...c.labels}),l.settings=p}return _t(e,a),!0}case"phoneHide":{let a=Yt(e,t.piece.section,o),l=uo(a,t.piece.id);return t.hide?l.phone={...l.phone,hide:!0}:l.phone&&(delete l.phone.hide,Object.keys(l.phone).length||delete l.phone),_t(e,a),!0}case"reset":{let a=e.parts[t.slot.section]?.part;return a&&delete e.layout?.canvases?.[co(a)],e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return Ye("The header places its pieces freely already")}}var Xl=/image|portrait|avatar|picture|photo/,P2=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],Ct=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n};function I2(e,t,o,n){let r=e.parts[o]?.part;if(!r)return null;let s=co(r);return(e.layout?.canvases?.[s]??t.canvases?.[s])?.pieces.find(a=>a.id===n)??null}var Kl=e=>typeof e.entry=="string"?e.entry:e.entry.kind,z2=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function F2(e,t,o){if(o.block)return o.block;for(let n of Object.values(e.parts[t]?.slots??{}))if(n.blocks[Kl(o)])return n.blocks[Kl(o)];return null}function Tf(e,t,o,n,r={}){let s=Ct("div",{class:"tune-slot tune-canvas-card"});e.append(s);let i=()=>{s.replaceChildren();let a=I2(o.spec(),n,t.section,t.id),l=a?typeof a.entry=="string"?a.entry:a.entry.kind:t.id;s.append(Ct("p",{class:"tune-note"},"Drag it anywhere in the header. Drag a handle to resize it."));let c=(g,y)=>{let v=o.dispatch(g);if(!v.ok){let b=y.querySelector(":scope > .tune-slot-error");b||y.append(b=Ct("p",{class:"tune-note tune-slot-error",role:"alert"})),b.textContent=v.reason;return}s.isConnected&&i()};if(Xl.test(l)&&!(a&&Me(a))){let g=Ct("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});g.append(Ct("span",{class:"tune-slot-name"},"Shape"));for(let y of P2){let v=y.ratio===null?!a?.ratio:!!a?.ratio&&Math.abs(a.ratio-y.ratio)<.001,b=Ct("button",{type:"button",class:"pv-btn tune-small","data-ratio":y.ratio===null?"own":String(+y.ratio.toFixed(4)),"aria-pressed":String(v)},y.label);b.addEventListener("click",()=>c({t:"ratio",piece:t,ratio:y.ratio},g)),g.append(b)}s.append(g)}let p=o.spec().parts[t.section]?.part,d=p?(o.spec().layout?.canvases?.[co(p)]??n.canvases?.[co(p)])?.pieces??[]:[];if(a&&p&&!Xl.test(l)&&!Me(a)&&d.some(g=>g!==a&&!g.hidden&&Xl.test(Kl(g))&&!Me(g)&&z2(g.frame,a.frame))){let g=Ct("div",{class:"tune-slot-advice",role:"note"},Ct("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),y=F2(n,p,a);if(y&&r.shade){let v=`${y}@0`,b=r.shaded?.(v)??!1,A=Ct("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},b?"Shade added":"Add a shade behind the words");A.disabled=b,A.addEventListener("click",()=>{r.shade(v),s.isConnected&&i()}),g.append(A)}s.append(g)}let u=Ct("div",{class:"tune-row tune-canvas-layer"}),h=Ct("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),f=Ct("button",{type:"button",class:"pv-btn tune-small"},"Send back");h.addEventListener("click",()=>c({t:"layer",piece:t,to:"forward"},u)),f.addEventListener("click",()=>c({t:"layer",piece:t,to:"backward"},u)),u.append(h,f),s.append(u);let x=!!(p&&o.spec().layout?.canvases?.[co(p)])||!p?d.filter(g=>g.hidden):Yn(n,p).flatMap(([g,y])=>bo(ao(o.spec(),t.section,y,g)));if(x.length){let g=Ct("ul",{class:"tune-slot-held"});for(let y of x){let v=typeof y.entry=="string"?y.entry:y.entry.kind,b=Ct("li",{"data-piece":y.id},Ct("span",{class:"tune-slot-name"},v)),A=Ct("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${v}`},"Show");A.addEventListener("click",()=>c({t:"show",piece:{section:t.section,slot:t.slot,id:y.id}},b)),b.append(A),g.append(b)}s.append(Ct("p",{class:"tune-slot-title"},"Taken off the header"),g)}};i()}var N2={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},B2=["wrapper","profile","memberlist_row","mini_profile","post_row"],No="Can't go here.";function Qi(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function Yl(e,t){if(e.fields&&!B2.includes(t))return`${No} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${No} This piece only works in the page frame.`;let o=e.fits.find(r=>r!==t)??e.fits[0],n=o?N2[o]:void 0;return n?`${No} This piece shows ${n}.`:`${No} This spot does not take this piece.`}var ta=class extends Error{},ce=e=>{throw new ta(e)};function wt(e){let t=e.entry;return typeof t=="string"?no[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function tc(e,t,o){let n=structuredClone(e),r=[],s=new Set;try{ea(n,t,lo(n,o),r,s)}catch(a){if(a instanceof ta||a instanceof _s||Hd(a))return{ok:!1,reason:a.message};throw a}let i=li(n,o,s);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:n,notes:r}}function Rf(e,t,o){let n=/^slot:([^/]+)\/([\w-]+)$/.exec(o);if(!n)return null;let r=t.parts[n[1]]?.section;return r&&e.parts[r]?.part===n[1]?{section:r,slot:n[2]}:null}function Zl(e,t,o){let n=o(e.layout?.boxes[t]?.pieces??[]);Jr(e,t,n.length?{pieces:n}:null)}function gt(e,t,o,n){let r=e.parts[t.section],s=r&&o.parts[r.part]?.slots[t.slot];if(!r||!s)return ce(`There is no spot "${t.slot}" here`);let i=Uo(t.section,s.template);return n.add(i),{spec:e,ref:t,pick:r,def:s,a:structuredClone(ao(e,t.section,s,t.slot)),component:i,lib:o}}function bt(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,r)=>nn(n.cell,r.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;Jr(e.spec,Wt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Ao(e.def))?null:t)}function Ql(e){e.a.grid||(e.a.lined&&ce("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=es(e.a,e.def))}function If(e,t){let o=e.a.grid;if(!(!t||!o||o.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=Ue||ce("That place is outside the grid");for(let n of e.a.pieces){let r=t.cells.find(a=>a.id===n.id)?.cell;if(!n.cell||!r)continue;let s=Math.round(r.r),i=Math.round(r.h);s>=1&&i>=1&&s+i-1<=Ue||ce("That place is outside the grid"),n.cell={...n.cell,r:s,h:i}}e.a.grid={...o,rows:t.rows,fine:!0}}}var zf=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),ec=(e,t)=>e.section===t.section&&e.slot===t.slot;function ko(e,t){let o=e.a.pieces.findIndex(r=>r.id===t);if(o<0)return ce("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function _f(e){return e.filter(o=>!o.hidden&&!o.phone?.hide).map((o,n)=>({p:o,k:o.phone?.order??n,i:n})).sort((o,n)=>o.k-n.k||o.i-n.i).map(o=>o.p)}function Of(e,t){let o=t.every((n,r)=>n===e.filter(s=>!s.hidden&&!s.phone?.hide)[r]);for(let n=0;n<e.length;n++){let r=e[n],s=t.indexOf(r),i={...r.phone?.hide?{hide:!0}:{},...!o&&s>=0?{order:s}:{}},a={...r};i.hide||i.order!==void 0?a.phone=i:delete a.phone,e[n]=a;let l=t.indexOf(r);l>=0&&(t[l]=a)}}function Pf(e,t){let o=ko(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:r,layer:s,phone:i,...a}=o.piece;return i?.hide?{...a,phone:{hide:!0}}:a}function Jl(e,t,o){e.a.pieces.some(a=>a.id===t.id)&&ce(`${wt(t)} is already in this spot`);let n=Ae(t.id)?D2(e,t.id.slice(3)):H2(e.lib,e.def,t);if(n&&ce(n),o.kind==="insert"){e.a.grid&&ce("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(p=>!p.hidden),l=Math.max(0,Math.min(a.length,Math.round(o.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}Ql(e),If(e,o.fine);let r=Zs(o.cell,e.a.grid.cols),s=o.cell;if(!r||r.c!==s.c||r.w!==s.w||r.r!==s.r||r.h!==s.h||r.r+r.h-1>Ue)return ce("That place is outside the grid");let i=Nf(e.a.pieces,r);e.a.pieces.push({...t,cell:r,...i?{layer:i}:{}})}function D2(e,t){let o=ts(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return o?o.startsWith("cannot go in")?Yl({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):o.startsWith("stays in")?`${No} It stays with the rest of its template.`:o==="cannot move inside itself"?`${No} That spot is inside it.`:o.startsWith("is read by a script")?`${No} The skin's script looks for it where it is.`:`${No} This part stays where it is.`:null}function H2(e,t,o){if(!Qr(e,t,o))return null;let n=io(t,o),r=n?e.scope?.[n]:void 0;return r?Yl(Qi(r),t.template):`${No} This spot does not take ${wt(o)}.`}function Ff(e,t){return(zt(e.spec,e.lib).get(e.component)??[]).flatMap(n=>n.arrangement.pieces.filter(r=>!(t&&ec(n,t.slot)&&r.id===t.id)))}function V2(e,t,o,n,r){let s=ct(e.entry),i=io(t.def,e),{block:a,...l}=e,c=o.def.blocks[s]?l:{...l,...i?{block:i}:{}};io(o.def,c)!==i&&c.settings&&(delete c.settings,r.push(`${wt(c)} takes this spot's look, so its settings start fresh`));let p=Ff(o,{slot:n,id:n.id});if(p.some(d=>d.id===c.id)){let d=He(c.entry)?ii(p,s):si(p);if(!d)return ce(`This part of the skin has ${wt(c)} as many times as it can`);c.id=d}return c}function j2(e,t){let o=e.grid.cols,n=e.pieces.filter(s=>!s.hidden&&s.cell).map(s=>s.cell),r={...t,c:t.c+t.w};return r.c+r.w-1<=o&&!n.some(s=>Cn(s,r))?r:{...t,r:Math.min(Ue-t.h+1,zf(e.pieces)+1)}}function Nf(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&Cn(n.cell,t));return o.length?Math.min(so,Math.max(...o.map(n=>n.layer??0))+1):0}function W2(e,t,o,n,r){let s=Math.floor(t/e),i=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-i+1:s,p={c:i,w:c,r:o,h:1};return n&&(p.x=n),r&&(p.y=r),i+=c,p})}function ea(e,t,o,n,r){if(!Mf(e,t,o,i=>ea(e,i,o,n,r),i=>{let a=e.parts[i.section],l=a&&o.parts[a.part]?.slots[i.slot];return l?ao(e,i.section,l,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return ce("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return Dd(e,t,o,n);case"drop":{let i=gt(e,t.piece,o,r),a=ec(t.piece,t.target.slot),l=a?i:gt(e,t.target.slot,o,r),c=Pf(i,t.piece.id),p=a||Ae(c.id)?c:V2(c,i,l,t.piece,n);Jl(l,p,t.target),bt(i),a||bt(l);return}case"add":{let i=gt(e,t.target.slot,o,r),a=structuredClone(t.entry);He(a)||(a.kind==="link"?ro(a.label)&&sr(a.href):a.kind==="fact"?ro(a.label)&&Number.isInteger(a.field)&&a.field>0:ir(a.text))||ce("That piece needs its words checked");let l=zt(e,o).get(i.component)??[],c=ct(a),p=He(a)?ii(An(l),c):si(An(l));if(!p)return ce(`This part of the skin has ${wt({entry:a})} as many times as it can`);let d=i.def.blocks[c]?void 0:t.block??l.map(h=>h.def.blocks[c]).find(h=>h);Jl(i,{id:p,entry:a,...d?{block:d}:{}},t.target),bt(i);return}case"copy":{let i=gt(e,t.piece,o,r),a=ko(i,t.piece.id);a.list!=="pieces"&&ce("Show it first");let l=io(i.def,a.piece);l&&o.scope?.[l]?.copyable===!1&&ce(`${wt(a.piece)} holds a spot of its own, so it can't be copied`);let c=Ff(i),p=He(a.piece.entry)?ii(c,ct(a.piece.entry)):si(c);if(!p)return ce(`This part of the skin has ${wt(a.piece)} as many times as it can`);let{cell:d,layer:u,hidden:h,...f}=structuredClone(a.piece),m={...f,id:p};if(i.a.grid&&d){let x=j2(i.a,d),g=Nf(i.a.pieces,x);i.a.pieces.push({...m,cell:x,...g?{layer:g}:{}})}else i.a.pieces.splice(a.i+1,0,m);n.push(`${wt(m)} copied`),bt(i);return}case"resize":{let i=gt(e,t.piece,o,r);Ql(i),If(i,t.fine);let a=ko(i,t.piece.id);a.list!=="pieces"&&ce("Show it first");let l=a.piece.cell,c={...l,c:Math.round(t.c??l.c),r:Math.round(t.r??l.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&ce("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>Ue)&&ce("It does not fit there"),a.piece.cell=c,bt(i);return}case"align":{let i=gt(e,t.piece,o,r);Ql(i);let a=ko(i,t.piece.id);a.list!=="pieces"&&ce("Show it first");let l={...a.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let p=t[c];p===void 0?delete l[c]:mo.includes(p)?l[c]=p:ce("Unknown line-up")}a.piece.cell=l,bt(i);return}case"remove":{let i=gt(e,t.piece,o,r);if(Ae(t.piece.id)){let a=ko(i,t.piece.id);i.a.pieces[a.i]={...a.piece,hidden:!0}}else Pf(i,t.piece.id);bt(i);return}case"dropEl":{if(!o.elements)return ce("This library cannot move elements");let i=os(e,t.el),a=i&&Rf(e,o,i.key);if(a)return ea(e,{t:"drop",piece:{...a,id:`el:${t.el}`},target:t.target},o,n,r);i&&Zl(e,i.key,c=>c.filter(p=>p.id!==`el:${t.el}`));let l=gt(e,t.target.slot,o,r);Jl(l,{id:`el:${t.el}`,entry:Ln},t.target),bt(l);return}case"hideEl":case"showEl":{let i=os(e,t.el),a=i&&Rf(e,o,i.key);if(a)return ea(e,{t:t.t==="hideEl"?"hide":"show",piece:{...a,id:`el:${t.el}`}},o,n,r);let l=`el:${t.el}`;if(t.t==="showEl"){if(!i)return ce("It shows already");Zl(e,i.key,p=>p.filter(d=>d.id!==l));return}if(i)return ce("It is hidden already");if(!o.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return ce("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return ce("Hide the whole piece instead");Zl(e,`el:${c}`,p=>[...p,{id:l,entry:Ln,hidden:!0}]);return}case"hide":case"show":{let i=gt(e,t.piece,o,r),a=ko(i,t.piece.id);if(a.list==="held"==(t.t==="hide"))return ce(t.t==="hide"?"It is hidden already":"It shows already");let l={...a.piece};t.t==="hide"?l.hidden=!0:(delete l.hidden,i.a.grid&&(!l.cell||l.cell.c+l.cell.w-1>i.a.grid.cols)&&(l.cell={c:1,w:i.a.grid.cols,r:Math.min(Ue,zf(i.a.pieces)+1),h:1})),i.a.pieces[a.i]=l,bt(i);return}case"layer":{let i=gt(e,t.piece,o,r);if(!i.a.grid)return ce("Only pieces placed freely stack");let a=ko(i,t.piece.id);a.list!=="pieces"&&ce("Show it first");let l=a.piece.layer??0,c=i.a.pieces.filter(u=>u!==a.piece&&!u.hidden).map(u=>u.layer??0),p={front:Math.max(l,...c.map(u=>u+1)),back:Math.min(l,...c.map(u=>u-1)),forward:l+1,backward:l-1}[t.to],d=Math.max(-so,Math.min(so,p));if(d===l)return ce(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");a.piece.layer=d,bt(i);return}case"phoneHide":{let i=gt(e,t.piece,o,r),a=ko(i,t.piece.id);if(a.list==="held")return ce("It is hidden everywhere already");if(!!a.piece.phone?.hide===t.hide)return ce(t.hide?"It is hidden on phones already":"It shows on phones already");let l={...a.piece};t.hide?l.phone={hide:!0}:delete l.phone,i.a.pieces[a.i]=l,Of(i.a.pieces,_f(i.a.pieces)),bt(i);return}case"phoneOrder":{let i=gt(e,t.piece,o,r),a=ko(i,t.piece.id);if(a.list==="held"||a.piece.phone?.hide)return ce("It does not show on phones");let l=_f(i.a.pieces),c=l.indexOf(a.piece),p=t.dir==="up"?c-1:c+1;if(p<0||p>=l.length)return ce(t.dir==="up"?"It is first on phones already":"It is last on phones already");[l[c],l[p]]=[l[p],l[c]],Of(i.a.pieces,l),bt(i);return}case"freeUp":{let i=gt(e,t.slot,o,r);if(i.a.grid)return ce("This spot already places pieces freely");let{lined:a,...l}=i.a;i.a=es(l,i.def),bt(i);return}case"lineUp":{let i=gt(e,t.slot,o,r);if(!i.a.grid&&i.a.lined)return ce("This spot already keeps its pieces in a line");let a=({cell:c,layer:p,...d})=>d,l=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&l.sort((c,p)=>nn(c.cell,p.cell)),i.a={pieces:[...l.map(a),...i.a.pieces.filter(c=>c.hidden).map(a)],lined:!0},bt(i);return}case"finer":{let i=gt(e,t.slot,o,r);if(!i.a.grid)return ce("Turn on Place freely first");if(i.a.grid.cols*2>jo)return ce("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let a of i.a.pieces)a.cell&&(a.cell={...a.cell,c:a.cell.c*2-1,w:a.cell.w*2});bt(i);return}case"split":{let i=gt(e,t.piece,o,r),a=ko(i,t.piece.id);a.list!=="pieces"&&ce("Show it first");let l=ct(a.piece.entry),c=Ws[l];if(!c)return ce(`${wt(a.piece)} does not split`);let p=zt(e,o).get(i.component)??[],d=new Set(An(p).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!d.has(h));if(u.length||ce("Nothing to split into here"),i.a.grid){let h=a.piece.cell;h.w<u.length&&ce(`Make it at least ${u.length} columns wide first`);let f=W2(u.length,h.w,h.r,"start").map(m=>({...m,c:m.c+h.c-1,h:h.h}));i.a.pieces.splice(a.i,1,...u.map((m,x)=>({id:m,entry:m,cell:f[x]})))}else i.a.pieces.splice(a.i,1,...u.map(h=>({id:h,entry:h})));bt(i);return}case"settings":{let i=gt(e,t.piece,o,r),a=ko(i,t.piece.id);He(a.piece.entry)||ce("Edit this piece's words instead");let l=t.settings;if(!l||!l.hide?.length&&!(l.labels&&Object.keys(l.labels).length))delete a.piece.settings;else{l.hide&&!l.hide.every(p=>/^\w+$/.test(p))&&ce("Unknown fact"),l.labels&&!Object.entries(l.labels).every(([p,d])=>/^\w+$/.test(p)&&ro(d))&&ce("A label needs 1 to 40 characters, with no < or >");let c={};l.hide?.length&&(c.hide=[...l.hide]),l.labels&&Object.keys(l.labels).length&&(c.labels={...l.labels}),a.piece.settings=c}bt(i);return}case"box":{let i=gt(e,t.slot,o,r);if(!i.a.grid)return ce("Turn on Place freely first");let a={...i.a.grid},l=t.box,c=(p,d,u)=>p===void 0||Number.isInteger(p)&&p>=d&&p<=u;if((!c(l.cols,1,jo)||!c(l.rows,1,Ue)||!c(l.gapX,0,ar)||!c(l.gapY,0,ar)||!c(l.rowMin,0,Xs))&&ce("That setting is out of range"),l.rows!==void 0&&(a.rows=l.rows),"rows"in l&&l.rows===void 0&&delete a.rows,l.gapX!==void 0&&(a.gapX=l.gapX),l.gapY!==void 0&&(a.gapY=l.gapY),l.rowMin!==void 0&&(a.rowMin=l.rowMin),l.cols!==void 0&&l.cols!==a.cols){let p=a.cols,d=l.cols,u=h=>{let f=Math.min(d,Math.floor((h.c-1)*d/p)+1),m=Math.max(1,Math.min(d-f+1,Math.round(h.w*d/p)));return{...h,c:f,w:m}};a.cols=d;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=a,bt(i);return}case"reset":{let i=gt(e,t.slot,o,r),a=(zt(e,o).get(i.component)??[]).filter(h=>!ec(h,t.slot)),l=new Map;for(let h of zt(e,o).get(i.component)??[])for(let f of h.def.default)l.set(f,(l.get(f)??0)+1);let c=new Map;for(let h of An(a))He(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let p=Ao(i.def),d=h=>(c.get(h.id)??0)<Math.max(1,l.get(h.id)??0),u=p.pieces.filter(h=>!d(h));for(let h of u)n.push(`${wt(h)} stays where you put it`);i.a={...p,pieces:p.pieces.filter(d)},bt(i);return}}}var Bf=/image|portrait|avatar|picture|photo/,U2={start:"Start",center:"Middle",end:"End"},Or=null,be=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n};function So(e,t,o=!1){let n=be("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function Df(e,t,o,n,r={}){let s=be("div",{class:"tune-slot"});e.append(s);let i="id"in t?t.id:null,a=()=>{s.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let p={section:t.section,slot:t.slot},d=ao(o.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,h=r.label??c.label;s.classList.toggle("tune-grid",!!d.grid);let f=(b,A,B)=>{let j=o.dispatch(b);if(!j.ok){let F=A.querySelector(":scope > .tune-slot-error");F||A.append(F=be("p",{class:"tune-note tune-slot-error",role:"alert"})),F.textContent=j.reason;return}B&&(Or=`${u}/${B}`),s.isConnected&&a()};s.append(be("p",{class:"tune-slot-title"},`${h}: ${d.grid?"pieces placed freely":"pieces in order"}`));let m=be("div",{class:"tune-row tune-slot-free"}),x=be("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(x.checked=!!d.grid,x.addEventListener("change",()=>f(x.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},m)),m.append(x,be("label",{for:x.id},"Place freely")),d.grid&&d.grid.cols*2<=jo){let b=So("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);b.addEventListener("click",()=>f({t:"finer",slot:p},m)),m.append(b)}s.append(m),!d.grid&&!d.lined&&s.append(be("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let g=be("ol",{class:"tune-slot-list"}),y=$o(d),v=bo(d);if((!i||!y.some(b=>b.id===i))&&(i=y[0]?.id??null),y.forEach((b,A)=>{let B={...p,id:b.id},j=wt(b),F=be("li",{tabindex:"0","data-piece":b.id,"aria-label":j});"id"in t&&b.id===t.id&&F.classList.add("tune-slot-focus"),F.append(be("span",{class:"tune-slot-name"},j));let X=be("div",{class:"tune-piece-tools"});if(d.grid){if(b.id!==i){let ie=So("Place",`Place ${j}`);ie.addEventListener("click",()=>{i=b.id,Or=`${u}/${b.id}`,a()}),X.append(ie)}}else{let ie=So("\u2191",`Move ${j} up`,A===0),ue=So("\u2193",`Move ${j} down`,A===y.length-1);ie.addEventListener("click",()=>f({t:"drop",piece:B,target:{kind:"insert",slot:p,index:A-1}},F)),ue.addEventListener("click",()=>f({t:"drop",piece:B,target:{kind:"insert",slot:p,index:A+1}},F)),X.append(ie,ue)}let Y=So("Hide",`Hide ${j}`);Y.addEventListener("click",()=>f({t:"hide",piece:B},F));let fe=So("Take out",`Take out ${j}`);if(fe.addEventListener("click",()=>f({t:"remove",piece:B},F)),X.append(Y,fe),F.append(X),F.addEventListener("keydown",ie=>{if(ie.target!==F)return;let ue=b.cell,Oe=null;if(!d.grid)ie.key==="ArrowUp"&&A>0&&(Oe={t:"drop",piece:B,target:{kind:"insert",slot:p,index:A-1}}),ie.key==="ArrowDown"&&A<y.length-1&&(Oe={t:"drop",piece:B,target:{kind:"insert",slot:p,index:A+1}});else if(ue){let Ne={ArrowLeft:{c:ue.c-1},ArrowRight:{c:ue.c+1},ArrowUp:{r:ue.r-1},ArrowDown:{r:ue.r+1}}[ie.key];Ne&&(Oe={t:"drop",piece:B,target:{kind:"cell",slot:p,cell:{...ue,...Ne}}})}Oe&&(ie.preventDefault(),f(Oe,F,b.id))}),d.grid&&b.cell&&b.id===i){F.append(G2(B,b.cell,d.grid.cols,f));let ie=be("div",{class:"tune-row tune-slot-layer"},be("span",{},`Layer ${b.layer??0}`));for(let[Ne,R]of[["forward","Bring forward"],["backward","Send back"]]){let z=So(R,`${R}: ${j}`);z.addEventListener("click",()=>f({t:"layer",piece:B,to:Ne},ie,B.id)),ie.append(z)}F.append(ie);let ue=ct(b.entry),Oe=y.filter(Ne=>Ne!==b&&Ne.cell&&Cn(Ne.cell,b.cell)).map(Ne=>ct(Ne.entry));if(Bf.test(ue)?null:Oe.some(Ne=>Bf.test(Ne))?b:null){let Ne=be("div",{class:"tune-slot-advice",role:"note"},be("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),R=c.blocks[ue]?`${c.blocks[ue]}@0`:null;if(R&&r.shade){let z=r.shaded?.(R)??!1,Z=So(z?"Shade added":"Add a shade behind the words","Add a shade behind the words",z);Z.addEventListener("click",()=>{r.shade(R),Or=`${u}/${b.id}`,a()}),Ne.append(Z)}F.append(Ne)}}let Te=typeof b.entry=="string"?r.facts?.[ct(b.entry)]:void 0;Te&&F.append(q2(B,b.settings??{},Te,f)),g.append(F)}),s.append(g),y.length||s.append(be("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),v.length){let b=be("div",{class:"tune-slot-held"},be("p",{class:"tune-slot-title"},"Hidden")),A=be("ul",{class:"tune-slot-list"});for(let B of v){let j={...p,id:B.id},F=wt(B),X=be("li",{tabindex:"0","data-piece":B.id,"aria-label":`${F}, hidden. Press Enter to show it.`}),Y=()=>f({t:"show",piece:j},X,B.id),fe=So("Show",`Show ${F}`);fe.addEventListener("click",Y),X.addEventListener("keydown",Te=>{Te.key==="Enter"&&Te.target===X&&(Te.preventDefault(),Y())}),X.append(be("span",{class:"tune-slot-name"},F),be("div",{class:"tune-piece-tools"},fe)),A.append(X)}b.append(A),s.append(b)}if(o.spec().layout?.boxes[Wt(l.part,t.slot)]){let b=be("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),A=be("div",{},b);b.addEventListener("click",()=>f({t:"reset",slot:p},A)),s.append(A)}if(Or?.startsWith(`${u}/`)){let b=Or.slice(u.length+1);Or=null,[...s.querySelectorAll("li[data-piece]")].find(A=>A.dataset.piece===b)?.focus()}};a()}function G2(e,t,o,n){let r=be("div",{class:"tune-cell"}),s={section:e.section,slot:e.slot},i=l=>({t:"drop",piece:e,target:{kind:"cell",slot:s,cell:{...t,...l}}}),a=[["Column",t.c,1,o-t.w+1,l=>i({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>i({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,p,d,u]of a){let h=be("div",{class:"tune-row tune-stepper"},be("span",{},l)),f=So("\u2212",`${l} down`,c<=p),m=So("+",`${l} up`,c>=d);f.addEventListener("click",()=>n(u(c-1),h,e.id)),m.addEventListener("click",()=>n(u(c+1),h,e.id)),h.append(f,be("output",{"aria-label":l},String(c)),m),r.append(h)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=be("div",{class:"tune-row"}),d=be("select",{"aria-label":c});d.append(be("option",{value:""},"Fill its cells"),...mo.map(u=>be("option",{value:u},U2[u]))),d.value=t[l]??"",d.addEventListener("change",()=>n({t:"align",piece:e,[l]:d.value||void 0},p,e.id)),p.append(be("label",{},c),d),r.append(p)}return r}function q2(e,t,o,n){let r=be("details",{class:"tune-slot-piece"},be("summary",{},"Which facts show, and their words")),s=i=>{let a=structuredClone(t);i(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:e,settings:a.hide||a.labels?a:null},r)};for(let i of o){let a=be("div",{class:"tune-slot-fact"}),l=be("input",{type:"checkbox","aria-label":`Show ${i.label}`});l.checked=!t.hide?.includes(i.role),l.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(l.checked?p.delete(i.role):p.add(i.role),o.every(d=>p.has(d.role))){l.checked=!0;let d=r.querySelector(":scope > .tune-slot-error");d||r.append(d=be("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}s(d=>d.hide=o.map(u=>u.role).filter(u=>p.has(u)))});let c=be("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();s(d=>{let u={...d.labels??{}};p&&p!==i.label?u[i.role]=p:delete u[i.role],d.labels=u})}),a.append(l,c),r.append(a)}return r.append(be("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}var je=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n},X2=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function oc(e,t){let o=ai(e,t);return o?.cls?X2(o.cls.split(/\s+/)[0]):o?.tag?`${o.tag} element`:"Element"}var mn=(e,t)=>Ae(t.id)?oc(e,t.id.slice(3)):wt(t);function nc(e,t,o,n){let r=je("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(r);let s=()=>{r.replaceChildren();let i=zt(o.spec(),n).get(t)??[],a=o.selected(),l=(d,u)=>{let h=o.dispatch(d);if(!h.ok){u.append(je("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}s()},c=new Set;for(let{section:d,slot:u,def:h,arrangement:f}of i){c.add(h.template);let m=je("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},je("span",{class:"tune-layers-label"},h.label)),x=je("ul",{role:"group"});if(m.append(x),o.phone){let y=h.kinds.filter(v=>!fo.includes(v));if(y.length){let v=je("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},je("option",{value:""},"Add a piece\u2026"),...y.map(b=>je("option",{value:b},wt({entry:b}))));v.addEventListener("change",()=>{let b=v.value;if(!b)return;let A=$o(f),B=f.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:f.grid.cols,r:Math.min(Ue,A.reduce((j,F)=>Math.max(j,F.cell?F.cell.r+F.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:A.length};l({t:"add",entry:b,target:B},m)}),m.insertBefore(v,x)}}let g=$o(f);f.grid&&g.sort((y,v)=>nn(y.cell,v.cell));for(let y of g){let v={section:d,slot:u,id:y.id},b=`${d}/${u}/${y.id}`,A=je("li",{role:"treeitem",class:"tune-layers-row","data-piece":b});a===b&&A.setAttribute("aria-selected","true");let B=je("button",{type:"button",class:"tune-link"},mn(n,y));B.addEventListener("click",()=>o.select(v));let j=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${mn(n,y)}`},"Hide");if(j.addEventListener("click",()=>l(Ae(y.id)?{t:"hideEl",el:y.id.slice(3)}:{t:"hide",piece:v},A)),A.append(B,j),!Ae(y.id)){let F=mn(n,y),X=!!y.phone?.hide,Y=je("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(X),"aria-label":`${X?"Show":"Hide"} ${F} on phones`},X?"Show on phones":"Hide on phones");if(Y.addEventListener("click",()=>l({t:"phoneHide",piece:v,hide:!X},A)),A.append(Y),!X){let fe=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${F} up on phones`},"Phone \u2191");fe.addEventListener("click",()=>l({t:"phoneOrder",piece:v,dir:"up"},A));let Te=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${F} down on phones`},"Phone \u2193");Te.addEventListener("click",()=>l({t:"phoneOrder",piece:v,dir:"down"},A)),A.append(fe,Te)}if(o.phone&&(He(y.entry)||go.test(y.id))){let fe=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${F}`},"Copy");fe.addEventListener("click",()=>l({t:"copy",piece:v},A)),A.append(fe)}}if(f.grid&&!o.phone){let F=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${mn(n,y)} forward`},"\u2191");F.addEventListener("click",()=>l({t:"layer",piece:v,to:"forward"},A));let X=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${mn(n,y)} back`},"\u2193");X.addEventListener("click",()=>l({t:"layer",piece:v,to:"backward"},A)),A.append(F,X)}if(ur.test(y.id)||go.test(y.id)){let F=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${mn(n,y)}`},"Delete");F.addEventListener("click",()=>l({t:"remove",piece:v},A)),A.append(F)}x.append(A)}for(let y of bo(f)){let v={section:d,slot:u,id:y.id},b=je("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${y.id}`}),A=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${mn(n,y)}`},"Show");A.addEventListener("click",()=>l(Ae(y.id)?{t:"showEl",el:y.id.slice(3)}:{t:"show",piece:v},b)),b.append(je("span",{},`${mn(n,y)} (hidden)`),A),x.append(b)}r.append(m)}let p=[];for(let[d,u]of Object.entries(o.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let h of bo(u)){let f=ai(n,h.id.slice(3));f&&f.fits.some(m=>c.has(m))&&p.push(h.id.slice(3))}if(p.length){let d=je("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},je("span",{class:"tune-layers-label"},"Hidden parts")),u=je("ul",{role:"group"});for(let h of p){let f=je("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),m=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${oc(n,h)}`},"Show");m.addEventListener("click",()=>l({t:"showEl",el:h},f)),f.append(je("span",{},`${oc(n,h)} (hidden)`),m),u.append(f)}d.append(u),r.append(d)}};return s(),e.append(je("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:s}}var oa="The layout's own",Bt=e=>`${e} px`,gn=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,na=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],ra=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],rc=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function Vf(e,t){Z2();let{el:o,row:n}=e,{now:r,set:s}=t,i=(R,z,Z,Ee,Le,Be,Pt,$e,We,te=!1)=>{let pe=Math.min(Be,Math.max(Le,Math.round(Ee/Pt)*Pt)),lt=n(R,z,e.slider(Le,Be,Pt,Z??pe,$e,Mt=>{lt.classList.remove("tune-unset"),s(Eo=>We(Eo,Mt))}));if(te&&lt.querySelectorAll("wa-slider, input").forEach(Mt=>Mt.disabled=!0),Z===void 0)lt.classList.add("tune-unset");else if(!te){let Mt=o("button",{type:"button",class:"tune-link"},"Use the layout's own");Mt.addEventListener("click",()=>s(Eo=>We(Eo,void 0),!0)),lt.append(Mt)}return lt},a=(R,z,Z,Ee)=>n(R,z,e.checkbox(Z,Ee)),l=e.group("Fill",!1);e.color("Fill color",r.fill?.color,"",(R,z)=>R.fill=gn({...R.fill,color:z}));let c=r.fill?.layers??[],p=(R,z)=>R.fill=gn({...R.fill,layers:z.length?z:void 0});if(c.forEach((R,z)=>{let Z=o("div",{class:"tune-layer-head"});Z.append(o("strong",{},`Layer ${z+1}: ${R.kind==="gradient"?"gradient":"picture"}`));let Ee=te=>()=>s(pe=>{let lt=[...pe.fill?.layers??[]],[Mt]=lt.splice(z,1);lt.splice(te,0,Mt),p(pe,lt)},!0);for(let[te,pe,lt]of[["Up",z-1,z===0],["Down",z+1,z===c.length-1]]){let Mt=o("button",{type:"button",class:"tune-link"},te);Mt.disabled=lt,Mt.addEventListener("click",Ee(pe)),Z.append(Mt)}let Le=o("button",{type:"button",class:"tune-link"},"Remove");Le.addEventListener("click",()=>s(te=>p(te,(te.fill?.layers??[]).filter((pe,lt)=>lt!==z)),!0)),Z.append(Le),l.append(Z);let Be=(te,pe=!1)=>s(lt=>te(lt.fill.layers[z]),pe);if(R.kind==="gradient"){e.gradient(l,R.gradient,(te,pe)=>Be(lt=>lt.kind==="gradient"&&te(lt.gradient),pe));return}let Pt=o("input",{type:"url",class:"tune-text",placeholder:"https://",value:R.url,"aria-label":"Picture address"}),$e=o("p",{class:"tune-note"});Pt.addEventListener("change",()=>{let te=Pt.value.trim();$e.textContent=Ba(te)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",Ba(te)&&Be(pe=>pe.kind==="image"&&(pe.url=te))}),n(l,"Picture address",Pt).append($e);let We=typeof R.size=="string"?R.size:"pct";n(l,"Picture size",e.select([...Object.entries(Td).map(([te,pe])=>({value:te,label:pe})),{value:"pct",label:"A size I pick"}],We,te=>Be(pe=>pe.kind==="image"&&(pe.size=te==="pct"?{pct:100}:te),!0))),typeof R.size!="string"&&n(l,"Size",e.slider(10,400,5,R.size.pct,te=>`${te} %`,te=>Be(pe=>pe.kind==="image"&&(pe.size={pct:te})))),n(l,"Across",e.slider(0,100,1,R.x,te=>`${te} %`,te=>Be(pe=>pe.kind==="image"&&(pe.x=te)))),n(l,"Down",e.slider(0,100,1,R.y,te=>`${te} %`,te=>Be(pe=>pe.kind==="image"&&(pe.y=te)))),n(l,"Repeat",e.select(Object.entries(Rd).map(([te,pe])=>({value:te,label:pe})),R.repeat,te=>Be(pe=>pe.kind==="image"&&(pe.repeat=te)))),n(l,"Stays put while scrolling",e.checkbox(!!R.fixed,te=>Be(pe=>pe.kind==="image"&&(te?pe.fixed=!0:delete pe.fixed)))),n(l,"Picture strength",e.slider(0,100,5,Math.round((R.strength??1)*100),te=>`${te} %`,te=>Be(pe=>pe.kind==="image"&&(te>=100?delete pe.strength:pe.strength=te/100))))}),c.length<Ad){let R=o("div",{class:"tune-actions"}),z=(Ee,Le)=>{let Be=o("button",{type:"button",class:"pv-btn"},Ee);Be.addEventListener("click",()=>s(Pt=>p(Pt,[...Pt.fill?.layers??[],Le()]),!0)),R.append(Be)},Z=t.roles;z("Add a gradient",()=>({kind:"gradient",gradient:{from:Z.accent,to:Z.surface,angle:135,shape:"linear",stops:[{color:Z.accent,at:0},{color:Z.surface,at:100}]}})),z("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),l.append(R),l.append(o("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=r.borders,h=!na.some(([R])=>u?.[R])&&!t.memo.has(`split:border:${t.id}`),f=(R,z)=>{let Z=u?.[R];n(d,z,e.select([{value:"",label:oa},...Object.entries(za).map(([Ee,Le])=>({value:Ee,label:Le}))],Z?Z.width===0?"none":Z.style:"",Ee=>s(Le=>{let Be={...Le.borders};Ee?Be[R]=Ee==="none"?{width:0,style:"none",color:"border"}:{width:Be[R]?.width||2,style:Ee,color:Be[R]?.color??"border"}:delete Be[R],Le.borders=gn(Be)},!0))),Z&&Z.width>0&&(n(d,`${z} width`,e.slider(1,Ld,1,Z.width,Bt,Ee=>s(Le=>Le.borders[R].width=Ee))),e.color(`${z} color`,Z.color,t.roles.border,(Ee,Le)=>Ee.borders[R].color=Le??"border"))};if(a(d,"Same on every side",h,R=>s(z=>{R?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let Z=z.borders;if(Z)if(R){let Ee=Z.all??na.map(([Le])=>Z[Le]).find(Boolean);z.borders=Ee?{all:Ee}:void 0}else Z.all&&(z.borders=Object.fromEntries(na.map(([Ee])=>[Ee,{...Z.all}])))},!0)),h)f("all","Border");else for(let[R,z]of na)f(R,`${z} border`);let m=r.outline;n(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(za).filter(([R])=>R!=="none").map(([R,z])=>({value:R,label:z}))],m?.style??"",R=>s(z=>z.outline=R?{width:z.outline?.width??2,style:R,color:z.outline?.color??"accent",offset:z.outline?.offset??2}:void 0,!0))),m&&(n(d,"Outline width",e.slider(0,10,1,m.width,Bt,R=>s(z=>z.outline.width=R))),n(d,"Outline gap",e.slider(-10,20,1,m.offset,Bt,R=>s(z=>z.outline.offset=R))),e.color("Outline color",m.color,t.roles.accent,(R,z)=>R.outline.color=z??"accent"));let x=e.group("Corners",!1),g=r.corners,y=!ra.some(([R])=>g?.[R]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);a(x,"Same on every corner",y,R=>s(z=>{if(R?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!z.corners)return;let Z=z.corners??{},Ee=Z.all??ra.map(([Le])=>Z[Le]).find(Le=>Le!==void 0)??t.seen.radius;z.corners=R?{all:Ee}:Object.fromEntries(ra.map(([Le])=>[Le,Z[Le]??Ee]))},!0));let v=R=>(z,Z)=>z.corners=gn({...z.corners,[R]:Z});if(y)i(x,"Corners",g?.all,t.seen.radius,0,Da,1,Bt,v("all"));else for(let[R,z]of ra)i(x,z,g?.[R],g?.all??t.seen.radius,0,Da,1,Bt,v(R));let b=e.group("Shadow",!1),A=r.shadows;if(n(b,"Shadow",e.select([{value:"",label:oa},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],A===void 0?"":A.length?"own":"none",R=>s(z=>z.shadows=R===""?void 0:R==="none"?[]:z.shadows?.length?z.shadows:[Hf()],!0))),(A??[]).forEach((R,z)=>{let Z=($e,We=!1)=>s(te=>$e(te.shadows[z]),We),Ee=o("div",{class:"tune-layer-head"});Ee.append(o("strong",{},`Shadow ${z+1}`));let Le=o("button",{type:"button",class:"tune-link"},"Remove");Le.addEventListener("click",()=>s($e=>$e.shadows=$e.shadows.filter((We,te)=>te!==z),!0)),Ee.append(Le),b.append(Ee);let Be=n(b,"Where it falls",e.slider(0,359,1,R.angle,$e=>`${$e}\xB0`,$e=>{Pt.set($e),Z(We=>We.angle=$e)})),Pt=K2(o,R.angle,$e=>{let We=Be.querySelector("input.tune-num");We&&(We.value=String($e));let te=Be.querySelector("wa-slider");te&&(te.value=$e),Z(pe=>pe.angle=$e)});Be.prepend(Pt.node),n(b,"Distance",e.slider(0,60,1,R.distance,Bt,$e=>Z(We=>We.distance=$e))),n(b,"Softness",e.slider(0,80,1,R.blur,Bt,$e=>Z(We=>We.blur=$e))),n(b,"Spread",e.slider(-20,40,1,R.spread,Bt,$e=>Z(We=>We.spread=$e))),n(b,"Strength",e.slider(0,100,1,Math.round(R.strength*100),$e=>`${$e} %`,$e=>Z(We=>We.strength=$e/100))),e.color("Shadow color",R.color,"#000000",($e,We)=>$e.shadows[z].color=We??{light:"#000000",dark:"#000000"}),n(b,"Inside the box",e.checkbox(!!R.inset,$e=>Z(We=>$e?We.inset=!0:delete We.inset)))}),A?.length&&A.length<$d){let R=o("button",{type:"button",class:"pv-btn"},"Add another shadow");R.addEventListener("click",()=>s(z=>z.shadows=[...z.shadows??[],Hf()],!0)),b.append(R)}let B=e.group("Spacing",!1),j=r.padding,F=!rc.some(([R])=>j?.[R]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);a(B,"Same room on every side",F,R=>s(z=>{if(R?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!z.padding)return;let Z=z.padding??{};z.padding=R?{all:Z.t??Z.l??Z.all??t.seen.padY}:{t:Z.all??t.seen.padY,r:Z.all??t.seen.padX,b:Z.all??t.seen.padY,l:Z.all??t.seen.padX}},!0));let X=R=>(z,Z)=>z.padding=gn({...z.padding,[R]:Z});if(F)i(B,"Room inside",j?.all,t.seen.padY,0,Na,1,Bt,X("all"));else for(let[R,z]of rc)i(B,`Room inside, ${z.toLowerCase()}`,j?.[R],R==="l"||R==="r"?t.seen.padX:t.seen.padY,0,Na,1,Bt,X(R));for(let[R,z]of rc)i(B,`Room outside, ${z.toLowerCase()}`,r.margin?.[R],0,0,Md,1,Bt,(Z,Ee)=>Z.margin=gn({...Z.margin,[R]:Ee}));let Y=e.group("Size",!1),fe=r.box,Te=R=>z=>{let Z={...z.box};R(Z),z.box=gn(Z)},ie=fe?.w;n(Y,"Width",e.select([{value:"",label:oa},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],ie===void 0?"":ie==="auto"?"auto":"px"in ie?"px":"pct",R=>s(Te(z=>z.w=R===""?void 0:R==="auto"?"auto":R==="px"?{px:Math.max(Wo[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),ie&&ie!=="auto"&&"px"in ie&&n(Y,"Width in pixels",e.slider(Wo[0],Yr,1,ie.px,Bt,R=>s(Te(z=>z.w={px:R})))),ie&&ie!=="auto"&&"pct"in ie&&n(Y,"Share",e.slider(1,100,1,ie.pct,R=>`${R} %`,R=>s(Te(z=>z.w={pct:R}))));let ue=fe?.h,Oe=e.select([{value:"",label:oa},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],ue===void 0?"":ue==="auto"?"auto":"px",R=>s(Te(z=>z.h=R===""?void 0:R==="auto"?"auto":{px:120}),!0));Oe.disabled=t.guarded,n(Y,"Height",Oe),ue&&ue!=="auto"&&!t.guarded&&n(Y,"Height in pixels",e.slider(1,Yr,1,ue.px,Bt,R=>s(Te(z=>z.h={px:R})))),i(Y,"Least height",fe?.minH,0,0,Yr,1,Bt,(R,z)=>Te(Z=>Z.minH=z)(R)),i(Y,"Most width",fe?.maxW,t.seen.width??600,Wo[0],Yr,1,Bt,(R,z)=>Te(Z=>Z.maxW=z)(R)),Y.append(o("p",{class:"tune-note"},"On phones nothing runs wider than the screen."));let at=e.group("Effects",!1),Ne=["blur","rotate"];for(let[R,z]of Object.entries(_d)){let Z=t.guarded&&Ne.includes(R),Ee=R==="brightness"||R==="contrast"||R==="saturate"?100:0;i(at,z.label,r.effects?.[R],Ee,z.min,z.max,1,Le=>`${Le} ${z.unit}`,(Le,Be)=>Le.effects=gn({...Le.effects,[R]:Be}),Z)}return t.guarded&&at.append(o("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),at}var Hf=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function K2(e,t,o){let n=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),r=e("span",{class:"tune-dial-dot","aria-hidden":"true"});n.append(r);let s=t,i=l=>{s=(Math.round(l)%360+360)%360,n.setAttribute("aria-valuenow",String(s)),n.setAttribute("aria-valuetext",`${s} degrees`),r.style.transform=`rotate(${s}deg) translateX(14px)`};i(t);let a=l=>{let c=n.getBoundingClientRect();i(Math.atan2(l.clientY-(c.top+c.height/2),l.clientX-(c.left+c.width/2))*180/Math.PI),o(s)};return n.addEventListener("pointerdown",l=>{n.setPointerCapture(l.pointerId),a(l);let c=p=>a(p);n.addEventListener("pointermove",c),n.addEventListener("pointerup",()=>n.removeEventListener("pointermove",c),{once:!0})}),n.addEventListener("keydown",l=>{let c=l.shiftKey?15:5;if(l.key==="ArrowRight"||l.key==="ArrowUp")i(s+c);else if(l.key==="ArrowLeft"||l.key==="ArrowDown")i(s-c);else return;l.preventDefault(),o(s)}),{node:n,set:i}}var Y2=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function Z2(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=Y2,document.head.append(e)}function sa(e){return e.split(/[:(]/)[0].trim()}var sc=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function J2(e,t,o){let n=sc(o);if(!n.length)return 0;let r=[sc(sa(t)),sc(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],s=0;for(let i of r){if(!i.length)continue;if(i.join(" ")===n.join(" "))return 1;let a=i.filter(l=>n.includes(l)).length;s=Math.max(s,a/Math.max(i.length,n.length))}return s}function jf(e,t,o={}){let n={},r=new Set;for(let[i,a]of Object.entries(o))i in e&&(n[i]=a,r.add(a));let s=[];for(let[i,a]of Object.entries(e))if(!(i in n||i.startsWith("field_")))for(let l of t){let c=J2(i,a.label,l.name);c>=.5&&s.push({role:i,id:l.id,s:c})}s.sort((i,a)=>a.s-i.s);for(let i of s)i.role in n||r.has(i.id)||(n[i.role]=i.id,r.add(i.id));return n}function Wf(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var Q2={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Uf(e,t){return Object.entries(e).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),s=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),i=n.label.indexOf(":"),a=r||i<0?"":n.label.slice(i+1).trim();return{role:o,name:s,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Q2[n.kind],field:r?Number(r[1]):t[o]??null}})}var Os=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Gf(e,t){let o=t.filter(s=>s.field!==null),n=t.filter(s=>s.field===null),r=s=>`<li><h3>${Os(s.name)}${s.field!==null?` <span class="num">field ${s.field}</span>`:""}</h3>${s.about?`<p>${Os(s.about)}</p>`:""}<p class="kind">${Os(s.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Os(e)}: field sheet</title>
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
<h1>${Os(e)}: field sheet</h1>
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
`}var Dt=4.5,qf=12,ic=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function bn(e,t,o){let n=o??e.tokens.themes[t];if(!n)return null;let r=e.tokens.panelOpacity[t];return{...n,panel:Mo(n.background,n.panel??n.surface,r.panel),card:Mo(n.background,n.card??n.surfaceAlt,r.card)}}function Xf(e){let t=[],o=[...["light","dark"].map(n=>({label:n,name:n,roles:bn(e,n)})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,name:n.base,roles:bn(e,n.base,n.colors)}))];for(let{label:n,name:r,roles:s}of o){if(!s)continue;for(let[a,l]of ic){let c=nt(s[a],s[l]);c<Dt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: ${a} on ${l} is ${c.toFixed(2)}:1, needs ${Dt}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[r]:void 0;if(i){let a=qt(i);a.forEach((l,c)=>{let p=c===0?"start":c===a.length-1?"end":`color ${c+1}`,d=nt(s.text,l.color);d<Dt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: text on the gradient's ${p} ${p.startsWith("color")?"":"color "}is ${d.toFixed(2)}:1, needs ${Dt}:1`.replace("  "," ")})})}for(let[a,l]of Object.entries(e.tokens.groupColors)){let c=typeof l=="string"?l:l[r];for(let p of["background","surface"]){let d=nt(c,s[p]);d<Dt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: group ${a} color on ${p} is ${d.toFixed(2)}:1, needs ${Dt}:1`})}}for(let a of e.tokens.prefixes){let l=nt(a.color,s.surface);l<Dt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: prefix "${a.label}" on surface is ${l.toFixed(2)}:1, needs ${Dt}:1`})}}return t.push(...eb(e)),t}function Ps(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=bn(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??Mo(n.border,n.text,.5):n[t]??null}function ia(e,t,o,n){let r=e.tokens.elements?.[t];if(!r||r.hide||!e.tokens.themes[o])return null;let s=r.fill?.layers??[],i=s.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),a=s.some(d=>d.kind==="image");if(!r.color&&!r.fill?.color&&!i.length&&!r.textGradient)return null;let l=a?[]:i.length?i.flatMap(d=>qt(d).map(u=>u.color)):r.fill?.color?[Ps(e,r.fill.color,o)]:[],c=l.length&&l.every(Boolean)?l:n?.behind?[n.behind]:[];if(!c.length)return null;if(r.textGradient){let d=qt(r.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>nt(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=r.color?Ps(e,r.color,o):n?.color||bn(e,o).text;return p?{ratio:Math.min(...c.map(d=>nt(p,d))),fg:p,bgs:c}:null}function eb(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let r=ia(e,n,o);r&&r.ratio<Dt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${Dt}:1`})}return t}function tb(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Kf(e){let t=tb(e);return t+1e-9<qf?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${qf}px`}]:[]}var ob=e=>({check:"copyright",severity:"hard",message:e});function nb(e,t,o){let n=Gn(e);if(n==="gradient"){let r=e.tokens.backdrop?.gradient?.[t];if(r)return qt(r).map((s,i,a)=>({what:i===0?"the gradient's start":i===a.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:s.color}))}if(n==="photo"){let s=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:s,photo:!0}]}return[{what:"the page background",color:o}]}function Yf(e){let t=[],o=[...["light","dark"].map(n=>({label:n,base:n,own:void 0})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,base:n.base,own:n.colors}))];for(let{label:n,base:r,own:s}of o){let i=bn(e,r,s);if(!i)continue;let a=s??e.tokens.themes[r],l=e.tokens.panelOpacity[r].panel;for(let c of nb(e,r,a.background)){let p=Mo(c.color,a.panel??a.surface,l);for(let[d,u]of[["words",i.text],["links",i.link]]){let h=nt(u,p);if(h<Dt){let f=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,m=`${n} theme: Jcink's copyright ${d} on ${f} are ${h.toFixed(2)}:1, need ${Dt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${m}. Check it over the real photo`}:ob(m))}}}}return t}var Jf=/^#[0-9a-f]{6}$/,rb=e=>Jf.test(e);function aa(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),Jf.test(t)?t:null}function Zf(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,r=(t&255)/255,s=Math.max(o,n,r),i=s-Math.min(o,n,r),a=0;return i&&(s===o?a=(n-r)/i%6:s===n?a=(r-o)/i+2:a=(o-n)/i+4,a*=60,a<0&&(a+=360)),{h:a,s:s?i/s:0,v:s}}function la(e,t,o){let n=r=>{let s=(r+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(s,4-s,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function sb(e,t=7){let o=mr(e);return Array.from({length:t},(n,r)=>pi({...o,l:92-77*r/(t-1)}))}function ib(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&rb(o)).slice(0,12):[]}catch{return[]}}var vt=(e,t={},o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return o!==void 0&&(n.textContent=o),n},ca=null;function Zn(e){let t=aa(e.value)??"#000000",o=Zf(t),n=vt("div",{class:"cp"}),r=vt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),s=vt("span",{class:"cp-chip","aria-hidden":"true"}),i=vt("span",{class:"cp-code"});r.append(s,i);let a=vt("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,n.append(r,a);let l=vt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=vt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let p=vt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=vt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=vt("div",{class:"cp-tools"});u.append(d);let h=window.EyeDropper;if(h){let F=vt("button",{type:"button",class:"cp-small"},"Pick from screen");F.addEventListener("click",()=>{new h().open().then(X=>{let Y=aa(X.sRGBHex);Y&&b(Y)}).catch(()=>{})}),u.append(F)}let f=vt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=vt("div",{class:"cp-reuse"}),x=vt("p",{class:"cp-contrast","aria-live":"polite"}),g=vt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,p,u,vt("p",{class:"cp-head"},"Lighter and darker"),f,m,x,g);let y=(F,X)=>{let Y=vt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${X} ${F}`,"aria-label":`${X} ${F}`});return Y.style.background=F,F===t&&Y.setAttribute("aria-current","true"),Y.addEventListener("click",()=>b(F)),Y};function v(F=!1){s.style.background=t,i.textContent=t,r.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${la(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),F||(p.value=String(Math.round(o.h))),document.activeElement!==d&&(d.value=t),f.replaceChildren(...sb(t).map((Y,fe)=>y(Y,fe<3?"Lighter":fe>3?"Darker":"Middle")));let X=e.against?.();if(X){let Y=nt(t,X.hex);x.textContent=`Against ${X.label}: ${Y.toFixed(1)} to 1. ${Y>=4.5?"Easy to read.":Y>=3?"Fine for big text only.":"Hard to read."}`,x.className=`cp-contrast ${Y>=4.5?"cp-ok":"cp-low"}`}else x.textContent=""}function b(F,X){t=F,o=X??Zf(F),v(!!X),e.onInput(t)}function A(){m.replaceChildren();let F=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",ib().map(X=>({label:"Mood color",hex:X}))]];for(let[X,Y]of F){let fe=new Set,Te=Y.flatMap(ue=>{let Oe=aa(ue.hex);return!Oe||fe.has(Oe)?[]:(fe.add(Oe),[{label:ue.label,hex:Oe}])});if(!Te.length)continue;let ie=vt("div",{class:"cp-swatches",role:"list","aria-label":X});ie.append(...Te.map(ue=>y(ue.hex,ue.label))),m.append(vt("p",{class:"cp-head"},X),ie)}}let B=F=>{let X=l.getBoundingClientRect(),Y=Math.min(1,Math.max(0,(F.clientX-X.left)/X.width)),fe=1-Math.min(1,Math.max(0,(F.clientY-X.top)/X.height)),Te={h:o.h,s:Y,v:fe};b(la(Te.h,Y,fe),Te)};l.addEventListener("pointerdown",F=>{l.setPointerCapture(F.pointerId),B(F)}),l.addEventListener("pointermove",F=>{l.hasPointerCapture(F.pointerId)&&B(F)}),l.addEventListener("keydown",F=>{let X=F.shiftKey?.1:.02,Y={...o};if(F.key==="ArrowLeft")Y.s=Math.max(0,Y.s-X);else if(F.key==="ArrowRight")Y.s=Math.min(1,Y.s+X);else if(F.key==="ArrowUp")Y.v=Math.min(1,Y.v+X);else if(F.key==="ArrowDown")Y.v=Math.max(0,Y.v-X);else return;F.preventDefault(),b(la(Y.h,Y.s,Y.v),Y)}),p.addEventListener("input",()=>{let F={...o,h:Number(p.value)};b(la(F.h,F.s,F.v),F)}),d.addEventListener("input",()=>{let F=aa(d.value);d.setAttribute("aria-invalid",F?"false":"true"),F&&F!==t&&b(F)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let j=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),ca===j&&(ca=null)};return r.addEventListener("click",()=>{if(!a.hidden)return j();ca?.(),ca=j,A(),v(),a.hidden=!1,r.setAttribute("aria-expanded","true"),e.onOpen?.()}),g.addEventListener("click",()=>{j(),r.focus()}),a.addEventListener("keydown",F=>{F.key==="Escape"&&(j(),r.focus())}),v(),n}var Jn=(e,t,o)=>Math.max(t,Math.min(o,e));function Qn(e,t,o){let n=mr(e);return pi({l:t(n.l),a:n.a*o,b:n.b*o})}function Qf(e,t){let o=t==="dark",n=o?.8:.6,r=mr(e.background).l,s=o?Jn(100-r,6,16):Jn(100-r,92,97),i=p=>Math.abs(mr(p).l-r),a={...e};a.background=Qn(e.background,()=>s,n);for(let p of["surface","panel"]){let d=e[p];d&&(a[p]=Qn(d,()=>o?Jn(s+i(d)*1.2,s,26):Jn(s+i(d)*1.2,s,100),n))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(a[p]=Qn(d,()=>o?Jn(s+i(d)*1.2,s+3,30):Jn(s-i(d)*.4,82,s-3),n))}let l=(p,d)=>u=>Jn(100-u,p,d);a.border=Qn(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(a.borderStrong=Qn(e.borderStrong,o?l(32,58):l(55,78),n)),a.text=Qn(e.text,o?l(82,94):l(8,22),n),a.textMuted=Qn(e.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(p=>!!p);return a.text=gr(a.text,c,7),a.textMuted=gr(a.textMuted,c,4.5),a.link=gr(e.link,c,4.5),a.accent=gr(e.accent,[a.background,a.surface],3),a.onAccent=gr(e.onAccent,[a.accent],4.5),a}var ab={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},ac={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},er={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},lb={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},em={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Co={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},tm=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],om=["panel","card","borderStrong"],cb={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},db={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},pb={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},ub={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},da=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function M(e,t={},o){let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return o!==void 0&&(n.textContent=o),n}function Je(e,t={},o){let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return o!==void 0&&(n.textContent=o),n}var hb=0;function q(e,t,o){let n=M("div",{class:"tune-row"});n.dataset.find=t;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=t;else if(r)r.setAttribute("label",t);else{let s=`tune-${++hb}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=s,n.append(M("label",{for:s},t))}return n.append(o),e.append(n),n}var lc="(max-width: 699px)",Ht="__none";function xe(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",r=Je("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let i of n?e.slice(1):e)r.append(Je("wa-option",{value:i.value||Ht},i.label));return(i=>{let a=i||(n?"":Ht);r.setAttribute("value",a),r.value=a})(t),r.addEventListener("change",()=>o(r.value===Ht?"":r.value)),r}function Qe(e,t,o,n,r,s){let i=M("span",{class:"tune-slider"}),a=Je("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=M("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=M("output",{}),p=(String(o).split(".")[1]??"").length,d=u=>{let h=r(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return l.value=String(n),d(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),d(u),s(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(p));l.value=String(h),a.value=h,d(h),s(h)}),i.append(a,l,c),i}function Pr(e,t){let o=Je("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function nm(e,t,o,n){let r=Je("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return r.append(Je("wa-icon",{name:e,label:t})),r.disabled=o,r.addEventListener("click",n),r}function Is(e,t,o,n){let r=Je("wa-details",{class:e,summary:t,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",s=>s.target===r&&n(!0)),r.addEventListener("wa-hide",s=>s.target===r&&n(!1))),r}function zs(e,t,o,n){let r=M("div",{class:"tune-grad"}),s=M("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});s.style.background=Un({...t,shape:"linear",angle:90}),r.append(s);let i=(l,c)=>{l.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=qt(l);l.from=p[0].color,l.to=p[p.length-1].color},a=qt(t);if(a.forEach((l,c)=>{let p=M("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(M("span",{class:"tune-grad-name"},d),Zn({label:d,value:l.color,palette:n,onInput:h=>o(f=>{let m=qt(f);m[c].color=h,i(f,m)})}));let u=Qe(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>o(f=>{let m=qt(f);m[c].at=h,i(f,m)}));if(u.classList.add("tune-grad-at"),p.append(u),a.length>2){let h=M("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),h.addEventListener("click",()=>o(f=>{let m=qt(f);m.splice(c,1),i(f,m)},!0)),p.append(h)}r.append(p)}),a.length<ld){let l=M("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let p=qt(c),d=0;for(let m=1;m<p.length;m++)p[m].at-p[m-1].at>p[d+1].at-p[d].at&&(d=m-1);let u=p[d],h=p[d+1],f=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),i(c,p)},!0)),r.append(l)}q(r,"Shape",xe([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&q(r,t.shape==="conic"?"Starting angle":"Direction",Qe(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(q(r,"Center, left to right",Qe(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),q(r,"Center, top to bottom",Qe(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(r)}function rm(e,t){let o={},n=new Set,r="skin",s="",i=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>Eo());let c=matchMedia(lc);c.addEventListener("change",()=>Eo());let p=null,d=null,u=null,h=null;function f(C,k,O,L){let E=`${r}:${k}`,_=n.has(E)||!a.has(r)&&!C.querySelector("wa-details.tune-group");_&&n.add(E);let V=Is("tune-group",k,_,W=>W?n.add(E):n.delete(E));return L&&V.append(M("p",{class:"tune-also"},`Also changes: ${L}.`)),O&&V.append(M("p",{class:"tune-note"},O)),C.append(V),V}function m(C,k,O){let L=Je("wa-select",{size:"small",value:C||Ht});k&&L.append(Je("wa-option",{value:Ht},typeof k=="string"?k:"Same as body text"));let E=t.fonts.some(_=>_.fonts.includes(C??""));C&&!E&&L.append(Je("wa-option",{value:C},C));for(let _ of t.fonts){L.append(M("small",{},_.label));for(let V of _.fonts)L.append(Je("wa-option",{value:V},V))}return L.value=C||Ht,L.addEventListener("change",()=>O(L.value===Ht?"":L.value)),L}let x=!1;function g(){if(x)return;x=!0;let C=t.fonts.flatMap(L=>L.fonts),k=[...new Set(C.join(""))].join(""),O=document.createElement("link");O.rel="stylesheet",O.href=`https://fonts.googleapis.com/css2?${C.map(L=>`family=${encodeURIComponent(L).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(k)}&display=swap`,document.head.append(O)}function y(C,k,O){let L=M("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),E=Je("wa-select",{size:"small",value:C.font||Ht,class:"tune-words-font","aria-label":"Font"});E.append(Je("wa-option",{value:Ht},"The layout's font"));for(let se of t.fonts){E.append(M("small",{},se.label));for(let oe of se.fonts){let Pe=Je("wa-option",{value:oe},oe);Pe.style.fontFamily=`"${oe}", system-ui, sans-serif`,E.append(Pe)}}C.font&&!t.fonts.some(se=>se.fonts.includes(C.font))&&E.append(Je("wa-option",{value:C.font},C.font)),E.value=C.font||Ht,C.font&&(E.style.fontFamily=`"${C.font}", system-ui, sans-serif`),E.addEventListener("wa-show",g),E.addEventListener("pointerenter",g,{once:!0}),E.addEventListener("focusin",g,{once:!0}),E.addEventListener("change",()=>O(se=>se.font=E.value===Ht?void 0:E.value,!0)),L.append(E);let _=M("div",{class:"tune-words-strip"}),V=(se,oe,Pe,ot)=>{let ut=Je("wa-button",{size:"small",appearance:Pe?"accent":"outlined",variant:Pe?"brand":"neutral",class:"tune-icon-btn",title:oe});return ut.setAttribute("aria-pressed",String(Pe)),ut.append(Je("wa-icon",{name:se,label:oe})),ut.addEventListener("click",ot),ut},W=Je("wa-button-group",{label:"Bold, italic, underline"}),P=(C.weight??k.weight)>=600;W.append(V("text-b","Bold",P,()=>O(se=>se.weight=P?400:700,!0)),V("text-italic","Italic",C.italic===!0,()=>O(se=>se.italic=C.italic?void 0:!0,!0)),V("text-underline","Underline",C.underline===!0,()=>O(se=>se.underline=C.underline?void 0:!0,!0))),_.append(W);let $=Je("wa-select",{size:"small",value:C.case??Ht,class:"tune-words-case","aria-label":"Letters",title:"Letters"});$.append(Je("wa-option",{value:Ht},"Aa"));for(let[se,oe]of Object.entries(bd))$.append(Je("wa-option",{value:se},oe));$.value=C.case??Ht,$.addEventListener("change",()=>O(se=>se.case=$.value===Ht?void 0:$.value,!0)),_.append($);let D=Je("wa-button-group",{label:"Line up"});for(let[se,oe]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let Pe=C.align===se;D.append(V(oe,`Line up: ${wd[se]}`,Pe,()=>O(ot=>ot.align=Pe?void 0:se,!0)))}_.append(D);let U=C.size??(Math.round(k.size)||16),Q=M("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),K=M("output",{"aria-live":"polite"},`${U} px`);C.size===void 0&&K.classList.add("tune-unset-out");let ne=se=>O(oe=>oe.size=Math.min(Kr[1],Math.max(Kr[0],U+se)),!0);if(Q.append(nm("minus","Smaller text",U<=Kr[0],()=>ne(-1)),K,nm("plus","Bigger text",U>=Kr[1],()=>ne(1))),_.append(Q),L.append(_),C.size!==void 0||C.font||C.weight!==void 0||C.italic!==void 0||C.underline!==void 0||C.case||C.align){let se=M("button",{type:"button",class:"tune-link"},"Words back to the layout's own");se.addEventListener("click",()=>O(oe=>{for(let Pe of["size","font","weight","italic","underline","case","align"])delete oe[Pe]},!0)),L.append(se)}return L}function v(C,k){let O=M("section",{class:"tune-inspect","aria-label":"The element you picked"}),L=O,E={layout:M("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:M("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},_=n.has("insp-tab:style")||k.phone&&!n.has("insp-tab:layout")?"style":"layout",V=(I,N,J=E.style)=>{let re=`insp:${I}`,le=Is("tune-inspect-group",I,n.has(re)||N&&!n.has(`!${re}`),Ve=>{n.delete(Ve?`!${re}`:re),n.add(Ve?re:`!${re}`)});return J.append(le),L=le,le},W=M("div",{class:"tune-inspect-head"}),P=k.name.indexOf(": "),$=M("div");$.append(M("h3",{},P>0?k.name.slice(0,P):k.name)),P>0&&$.append(M("p",{class:"tune-note tune-inspect-what"},k.name.slice(P+2))),W.append($);let D=M("button",{type:"button",class:"pv-btn"},"Done");D.addEventListener("click",()=>t.pick?.(null)),W.append(D),L.append(W);let U=M("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[I,N]of[["layout","Layout"],["style","Style"]]){let J=M("button",{type:"button",role:"tab",id:`tune-tab-${I}`,"aria-controls":`tune-pane-${I}`,"aria-selected":String(I===_)},N);J.tabIndex=I===_?0:-1,J.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${I}`);for(let[re,le]of Object.entries(E))le.hidden=re!==I;for(let re of U.querySelectorAll("[role=tab]")){let le=re===J;re.setAttribute("aria-selected",String(le)),re.tabIndex=le?0:-1}}),J.addEventListener("keydown",re=>{if(re.key!=="ArrowLeft"&&re.key!=="ArrowRight")return;let le=U.querySelector(`[role=tab]:not(#${J.id})`);le.click(),le.focus()}),U.append(J)}O.append(U);for(let[I,N]of Object.entries(E))N.setAttribute("aria-labelledby",`tune-tab-${I}`),N.hidden=I!==_,O.append(N);if(L=E.layout,!k.phone&&k.piece){let[I,N,...J]=k.piece.split("/"),re=J.join("/"),le=t.parts.find(T=>T.id===t.spec().parts[I]?.part),Ve=le?.slots?.[N];if(!Ve&&N===As&&le){let T=M("div",{class:"tune-inspect-place"});T.append(M("p",{class:"tune-inspect-sub"},"Where it sits in the header")),Tf(T,{section:I,slot:N,id:re},{spec:t.spec,dispatch:H=>t.dispatch(H)},t.lib,{shade:X,shaded:Y}),E.layout.append(T)}if(Ve){let T=M("div",{class:"tune-inspect-place"});T.append(M("p",{class:"tune-inspect-sub"},`Where it sits in ${Ve.label.replace(/^The /,"the ")}`)),F(T,I,N,Ve,re);let H=M("button",{type:"button",class:"tune-link"},`Every piece in ${Ve.label.replace(/^The /,"the ")}`);H.addEventListener("click",()=>{let me=em[I];me&&(r=me),n.add(`${r}:Layout`),Eo(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),T.append(H);let ee=t.splitParts?.(k.piece)??[];if(ee.length){let me=k.piece,ge=M("button",{type:"button",class:"pv-btn"},"Split into pieces");ge.addEventListener("click",()=>t.splitPiece?.(me)),T.append(M("p",{class:"tune-note"},`Split it into ${ee.join(", ")}, so each moves on its own.`),ge)}E.layout.append(T);let de=lo(t.spec(),t.lib).parts[t.spec().parts[I].part]?.slots[N]?.template,De=Uo(I,de??""),et=M("details",{class:"tune-inspect-layers",open:""});et.append(M("summary",{},"Layers")),nc(et,De,{spec:t.spec,dispatch:me=>t.dispatch(me),select:me=>me&&t.selectPiece?.(me),selected:()=>k.piece??null},lo(t.spec(),t.lib)),E.layout.append(et)}}let Q=k.address,K=t.spec().tokens.elements?.[Q]??{},ne=t.theme(),se=t.spec().tokens.themes[ne],oe=(I,N=!1)=>t.change(J=>{let re=J.tokens.elements??={},le=re[Q]??={};I(le);for(let Ve of Object.keys(le))le[Ve]===void 0&&delete le[Ve];Object.keys(le).length||delete re[Q],Object.keys(re).length||delete J.tokens.elements},N),Pe=I=>I===""?void 0:I;if(q(E.layout,"Hide it",Pr(!!K.hide,I=>oe(N=>N.hide=I||void 0))),k.phone&&(E.layout.append(M("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),k.piece)){let[I,N]=k.piece.split("/"),J=lo(t.spec(),t.lib).parts[t.spec().parts[I]?.part??""]?.slots[N]?.template;if(J){let re=M("details",{class:"tune-inspect-layers",open:""});re.append(M("summary",{},"Layers")),nc(re,Uo(I,J),{spec:t.spec,dispatch:le=>t.dispatch(le),select:le=>le&&t.selectPiece?.(le),selected:()=>k.piece??null,phone:!0},lo(t.spec(),t.lib)),E.layout.append(re)}}let ot=(I,N,J,re)=>{let le=N===void 0?"":typeof N=="string"?N:"own";q(L,I,xe([{value:"",label:"The layout's own"},...Object.entries(dr).map(([Ve,T])=>({value:Ve,label:T.label})),{value:"own",label:"A color of my own"}],le,Ve=>oe(T=>{if(Ve==="own"){let H=/^#[0-9a-f]{6}$/i.test(J)?J.toLowerCase():se.accent;re(T,{light:H,dark:H})}else re(T,Pe(Ve))},!0))),N&&typeof N!="string"&&q(L,`${I}, ${ne} theme`,Zn({label:I,value:N[ne],palette:fe,onInput:Ve=>oe(T=>re(T,{...N,[ne]:Ve}))}))};V("Colors",!1),k.now.words!==!1&&ot("Text color",K.color,k.now.color,(I,N)=>I.color=N),L.append(M("p",{class:"tune-note"},/ornament/i.test(k.name)?t.spec().tokens.ornament.family==="none"?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let ut=M("div",{class:"tune-warnings","aria-live":"polite"});L.append(ut),d=()=>{if(ut.textContent="",k.now.words===!1)return;let I=t.spec(),N=t.theme(),J=ia(I,Q,N,k.seen?.theme===N?k.seen:void 0);if(!J)return;let re=J.ratio.toFixed(2);if(J.ratio>=Dt){ut.append(M("p",{class:"tune-ok"},`Easy to read: ${re} to 1.`));return}ut.append(M("p",{class:"tune-warn-head"},`This text may be hard to read: ${re} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let le=I.tokens.elements?.[Q]??{},Ve=N==="light"?"dark":"light",T=(ge,Ke)=>{let Ie=I.tokens.themes[Ve]?Ps(I,ge,Ve):null;return N==="light"?{light:Ke,dark:Ie??Ke}:{light:Ie??Ke,dark:Ke}},H=M("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),ee=new Set,de=(ge,Ke,Ie,it)=>{if(!Ke||ee.has(ge+Ke+Ie))return;ee.add(ge+Ke+Ie);let Tt=M("button",{type:"button",class:"tune-choice"}),to=M("span",{class:"tune-sample","aria-hidden":"true"},"Aa");to.style.color=Ke,to.style.background=Ie,Tt.append(to,M("span",{},ge)),Tt.addEventListener("click",()=>oe(it,!0)),H.append(Tt)},De=J.bgs[0],et=J.bgs.every(ge=>nt(ge,"#000000")<nt(ge,"#ffffff"));if(J.letters){ut.append(M("p",{class:"tune-note"},"The hardest part is the gradient color "+J.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[ge,Ke,Ie]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",et?"#ffffff":"#000000",7]]){let it=Mn(J.fg,J.bgs,Ke,Ie);it&&de(ge,it,De,Tt=>Tt.color=T(le.color,it))}let me=!le.fill?.layers?.length&&le.fill?.color?Ps(I,le.fill.color,N):null;if(me){let ge=nt(J.fg,"#000000")<nt(J.fg,"#ffffff"),Ke=Mn(me,[J.fg],ge?"#ffffff":"#000000");Ke&&de(ge?"Lighter fill":"Darker fill",J.fg,Ke,Ie=>Ie.fill={...Ie.fill,color:T(le.fill?.color,Ke)})}H.childElementCount&&(ut.append(M("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),ut.append(H))},d(),V("Words",!k.now.pic).hidden=k.now.words===!1,E.style.prepend(L),L.append(y(K,k.now,oe));let Br=(I,N,J,re,le,Ve,T)=>{let H=K[N]??Math.min(re,Math.max(J,Math.round(Ve/le)*le)),ee=q(L,I,Qe(J,re,le,H,T,de=>{ee.classList.remove("tune-unset"),oe(De=>De[N]=de)}));if(K[N]===void 0)ee.classList.add("tune-unset");else{let de=M("button",{type:"button",class:"tune-link"},"Use the layout's own");de.addEventListener("click",()=>oe(De=>delete De[N],!0)),ee.append(de)}},Dr=Is("tune-inspect-group tune-more","More word settings",n.has("insp:more"),I=>I?n.add("insp:more"):n.delete("insp:more"));L.append(Dr);let Hr=L;L=Dr,q(L,"Weight",xe([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(I=>({value:String(I),label:ab[I]??String(I)}))],K.weight?String(K.weight):"",I=>oe(N=>N.weight=I?Number(I):void 0))),Br("Letter spacing","spacing",-2,20,.5,k.now.spacing,I=>`${I} px`),Br("Line height","lineHeight",.8,3,.05,k.now.lineHeight||1.4,I=>`${I}\xD7`),L=Hr;let Vr=Is("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(K.textGradient||K.stroke||K.textShadow),I=>I?n.add("insp:fx"):n.delete("insp:fx"));L.append(Vr),L=Vr,q(L,"Gradient letters",Pr(!!K.textGradient,I=>oe(N=>{I?N.textGradient={from:se.accent,to:se.text,angle:90,shape:"linear",stops:[{color:se.accent,at:0},{color:se.text,at:100}]}:delete N.textGradient},!0))),K.textGradient&&(L.append(M("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),zs(L,K.textGradient,(I,N)=>oe(J=>I(J.textGradient),N),fe));let yt=K.stroke?.width??0;if(q(L,"Outline",Qe(0,yd,.5,yt,I=>I?`${I} px`:"None",I=>oe(N=>{I?N.stroke={width:I,color:N.stroke?.color??"text"}:delete N.stroke},!!I!=!!yt))),K.stroke&&ot("Outline color",K.stroke.color,se.text,(I,N)=>I.stroke={width:I.stroke?.width??1,color:N??"text"}),q(L,"Text shadow",xe([{value:"",label:"None"},...Object.entries(vd).map(([I,N])=>({value:I,label:N}))],K.textShadow??"",I=>oe(N=>N.textShadow=Pe(I)))),L=Hr,k.now.pic){V("Picture",!0),q(L,"Shape",xe([{value:"",label:"The layout's own"},...Object.entries(Cd).map(([I,N])=>({value:I,label:N}))],K.ratio??"",I=>oe(N=>N.ratio=Pe(I),!0)));{let I=Math.round(Math.min(Wo[1],Math.max(Wo[0],k.now.width||200))),N=K.box?.w&&K.box.w!=="auto"&&"px"in K.box.w?K.box.w.px:void 0,J=q(L,"Width",Qe(Wo[0],Wo[1],1,N??I,re=>`${re} px`,re=>{J.classList.remove("tune-unset"),oe(le=>le.box={...le.box,w:{px:re}})}));if(N===void 0)J.classList.add("tune-unset");else{let re=M("button",{type:"button",class:"tune-link"},"Use the layout's own");re.addEventListener("click",()=>oe(le=>{let{w:Ve,...T}=le.box??{};le.box=Object.keys(T).length?T:void 0},!0)),J.append(re)}}q(L,"What stays in view",xe([{value:"",label:"The layout's own"},...Object.entries(Ed).map(([I,N])=>({value:I,label:N}))],K.focus??"",I=>oe(N=>N.focus=Pe(I),!0))),L.append(M("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),E.style.prepend(L)}if(L=Vf({el:M,row:q,select:xe,slider:Qe,checkbox:Pr,group:(I,N)=>V(I,N),color:(I,N,J,re)=>ot(I,N,J,re),gradient:(I,N,J)=>zs(I,N,J,fe)},{now:K,seen:{padX:k.now.padX,padY:k.now.padY,radius:k.now.radius,width:k.now.width},roles:{accent:se.accent,surface:se.surface,text:se.text,border:se.border},set:oe,guarded:!!k.now.guard,memo:n,id:Q}),q(L,"Edge shape",xe([{value:"",label:"Straight (the layout's own)"},...Object.entries(xd).map(([I,N])=>({value:I,label:N}))],K.edge?.shape??"",I=>oe(N=>{I?N.edge={shape:I,side:N.edge?.side??"bottom",size:N.edge?.size??12}:delete N.edge},!0))),K.edge){let I=K.edge;q(L,"Shaped side",xe(Object.entries(kd).map(([N,J])=>({value:N,label:J})),I.side,N=>oe(J=>J.edge={...I,side:N}))),q(L,"Edge size",Qe(Fa[0],Fa[1],1,I.size,N=>`${N} px`,N=>oe(J=>J.edge={...J.edge,size:N}))),L.append(M("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}q(L,"Texture",xe([{value:"",label:"None"},...Object.entries(Sd).map(([I,N])=>({value:I,label:N}))],K.texture?.kind??"",I=>oe(N=>{I?N.texture={kind:I,strength:N.texture?.strength??.12}:delete N.texture},!0))),K.texture&&q(L,"Texture strength",Qe(3,50,1,Math.round(K.texture.strength*100),I=>`${I} %`,I=>oe(N=>N.texture={...N.texture,strength:I/100})));{let I=q(L,"How solid",Qe(10,100,5,Math.round((K.opacity??(k.now.opacity||1))*100),N=>`${N} %`,N=>{I.classList.remove("tune-unset"),oe(J=>J.opacity=N/100)}));K.opacity===void 0&&I.classList.add("tune-unset")}let yn=M("div",{class:"tune-inspect-foot"});k.parents.length&&q(yn,"Pick the box around it",xe([{value:"",label:"Choose a bigger box\u2026"},...k.parents.map(I=>({value:I.address,label:I.name}))],"",I=>I&&t.pick?.(I))),E.layout.append(yn),O.append(M("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let nr=M("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");nr.disabled=!t.spec().tokens.elements?.[Q],nr.addEventListener("click",()=>t.change(I=>{delete I.tokens.elements?.[Q],I.tokens.elements&&!Object.keys(I.tokens.elements).length&&delete I.tokens.elements},!0)),O.append(nr),C.append(O)}function b(C,k,O,L){let E=[],_=ic.filter(([ne])=>ne===C).map(([,ne])=>ne),V=_.map(ne=>k[ne]),W=k[L[0]??_[0]],P=(ne,se,oe,Pe,ot)=>{!oe||E.some(ut=>ut.role===se&&ut.color===oe)||E.push({label:ne,role:se,color:oe,fg:Pe,bg:ot})},$=Co[C].toLowerCase(),D=Mn(k[C],V,"#000000"),U=Mn(k[C],V,"#ffffff");P(`Darker ${$}`,C,D,D??"",W),P(`Lighter ${$}`,C,U,U??"",W);let Q=V.every(ne=>nt(ne,"#000000")<nt(ne,"#ffffff")),K=Mn(k[C],V,Q?"#ffffff":"#000000",7);P(`Extra clear ${$}`,C,K,K??"",W);for(let ne of L){if(ne==="panel"||ne==="card"||!O[ne])continue;let se=nt(k[C],"#000000")<nt(k[C],"#ffffff"),oe=Mn(O[ne],[k[C]],se?"#ffffff":"#000000");P(`${se?"Lighter":"Darker"} ${Co[ne].toLowerCase()}`,ne,oe,k[C],oe??"")}return E}function A(){let C=t.spec(),k=t.theme();if(d?.(),p){p.textContent="";let O=Xf(C).filter(L=>L.message.startsWith(`${k} theme`));if(!O.length)h=null,p.append(M("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(M("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let L=M("ul",{class:"tune-warn"}),E=bn(C,k),_=C.tokens.themes[k],V=new Map;for(let W of O){let P=W.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(P&&P[1]in Co){let $=P[1];V.set($,[...V.get($)??[],P[2]]),L.append(M("li",{},`${Co[$]} on ${Co[P[2]].toLowerCase()}: ${P[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(P=W.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let $=P[1],D=M("li",{},`Text you styled yourself, on its fill: ${P[2]} to 1. `);if(t.pick){let U=M("button",{type:"button",class:"tune-link"},"Show it");U.addEventListener("click",()=>t.pick?.($)),D.append(U)}L.append(D)}else L.append(M("li",{},W.message.replace(/^\w+ theme: /,"")))}p.append(L),h&&!V.has(h)&&(h=null);for(let[W,P]of V){let $=M("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===W)},`Fix ${Co[W].toLowerCase()}`);$.addEventListener("click",()=>{h=h===W?null:W,A()}),p.append($)}if(h){let W=h,P=M("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Co[W].toLowerCase()}`});P.append(M("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let D of b(W,E,_,V.get(W))){let U=M("button",{type:"button",class:"tune-choice"}),Q=M("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Q.style.color=D.fg,Q.style.background=D.bg,U.append(Q,M("span",{},D.label)),U.addEventListener("click",()=>{h=null,t.change(K=>{K.tokens.themes[k][D.role]=D.color},!0)}),P.append(U)}let $=M("button",{type:"button",class:"pv-btn"},"Keep my colors");$.addEventListener("click",()=>{h=null,A()}),P.append($),p.append(P)}}}if(p){let O=Yf(C).filter(L=>L.severity==="hard");if(O.length){let L=M("div",{class:"tune-copyright",role:"status"});L.append(M("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let E=M("ul");for(let _ of O)E.append(M("li",{},_.message.replace("Jcink's copyright ","")));L.append(E),p.prepend(L)}}if(u){let O=Kf(C);u.textContent=O.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!O.length}}let B;function j(C,k){let L=t.spec().parts[k],E="navigation.none",_=M("div",{class:"tune-part"});if(k==="navigation"&&t.parts.some(P=>P.id===E)){let P=L.part===E,$=M("label",{class:"tune-check"});$.append(Pr(P,D=>t.change(U=>{if(D){B=U.parts.navigation;let Q=U.parts.navigation.modifiers.phonebar;U.parts.navigation={part:E,modifiers:Q===void 0?{}:{phonebar:Q}}}else U.parts.navigation=B??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),_.append($)}let V=t.parts.filter(P=>P.section===k&&P.id!==E);L.part!==E&&q(_,ac[k],xe(V.map(P=>({value:P.id,label:P.name})),L.part,P=>t.change($=>{let D=t.parts.find(Pe=>Pe.id===P)?.modifiers??{},U=Object.fromEntries(Object.entries($.parts[k].modifiers).filter(([Pe,ot])=>D[Pe]?.values.includes(ot))),Q=$.parts[k].part;$.parts[k]={part:P,modifiers:U};let K=$.layout?.boxes??{},ne=`slot:${Q}/`,se=t.lib.parts[P]?.slots??{},oe=[];for(let Pe of Object.keys(K)){let ot=Pe.startsWith(ne)?Pe.slice(ne.length):null;ot===null||!(ot in se)||(K[Wt(P,ot)]=K[Pe],oe.push(Wt(P,ot)))}if(ri($),Nd($,t.lib),oe.length&&li($,t.lib).length)for(let Pe of oe)delete $.layout?.boxes[Pe];$.layout&&ni($.layout)&&delete $.layout},!0)));let W=t.parts.find(P=>P.id===L.part);for(let[P,$]of Object.entries(W?.modifiers??{})){let D=L.modifiers[P]??$.default;q(_,$.label,xe($.values.map(U=>({value:String(U),label:ub[String(U)]??da(U)})),String(D),U=>t.change(Q=>{let K=$.values.find(ne=>String(ne)===U);Q.parts[k].modifiers[P]=K}))).classList.add("tune-sub")}for(let[P,$]of Object.entries(W?.slots??{}))F(_,k,P,$);C.append(_)}function F(C,k,O,L,E){Df(C,E!==void 0?{section:k,slot:O,id:E}:{section:k,slot:O},{spec:t.spec,dispatch:V=>t.dispatch(V)},lo(t.spec(),t.lib),{label:L.label,...L.facts?{facts:L.facts}:{},shade:X,shaded:Y})}function X(C){t.change(k=>{let O=k.tokens.elements??={};O[C]={...O[C],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function Y(C){return!!t.spec().tokens.elements?.[C]?.fill?.color}function fe(){let C=t.spec().tokens.themes[t.theme()];return C?[...tm,...om].flatMap(k=>C[k]?[{label:Co[k],hex:C[k]}]:[]):[]}function Te(C){let k=t.spec().tokens.toggle??{spot:"corner",look:"icon"},O=(L,E=!1)=>t.change(_=>L(_.tokens.toggle??={spot:"corner",look:"icon"}),E);if(q(C,"Toggle sits",xe([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],k.spot,L=>O(E=>E.spot=L))).classList.add("tune-sub"),q(C,"Toggle shows",xe([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],k.look,L=>O(E=>E.look=L,!0))).classList.add("tune-sub"),k.look==="custom"){let L="An emoji, a word up to 12 letters, or an image address that starts with https://",E=M("p",{class:"tune-note"},L);for(let[_,V]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let W=M("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:_==="light"?"\u{1F319}":"\u2600\uFE0F"});W.value=k.custom?.[_]??"",W.addEventListener("change",()=>{let P=W.value.trim();if(P&&!od(P)){E.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}E.textContent=L,O($=>{$.custom??={},P?$.custom[_]=P:delete $.custom[_]})}),q(C,V,W).classList.add("tune-sub")}C.append(E)}C.append(M("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function ie(C,k){if(c.matches)return;let O=f(C,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let L of k)j(O,L)}function ue(C,k,O){let L=t.spec().tokens.typography,E=f(C,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",O);for(let _ of k)q(E,Nc[_],m(L.spotFonts?.[_],"Keep the skin's font",V=>t.change(W=>{let P=W.tokens.typography,$={...P.spotFonts??{}};V?$[_]=V:delete $[_],Object.keys($).length?P.spotFonts=$:delete P.spotFonts})))}function Oe(C,k){let O=t.spec().tokens.shape,L=f(C,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let E of k){L.append(M("p",{class:"tune-sub-head"},Dc[E]));let _=O.corners?.[E]??{},V=M("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let W of Hs){let P=q(L,Hc[W],Qe(0,Vc,1,_[W]??O.radiusPx,$=>`${$}px`,$=>t.change(D=>{let U=D.tokens.shape.corners??={};(U[E]??={})[W]=$})));P.classList.add("tune-corner"),_[W]===void 0&&P.classList.add("tune-unset"),P.querySelector(".tune-slider").addEventListener("input",()=>{P.classList.remove("tune-unset"),V.disabled=!1})}V.disabled=!O.corners?.[E],V.addEventListener("click",()=>t.change(W=>{let P=W.tokens.shape.corners;P&&(delete P[E],Object.keys(P).length||delete W.tokens.shape.corners)},!0)),L.append(V)}}function at(C,k,O){let L=t.spec(),E=f(C,k==="small"?"Small pictures":Xc[k],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,O),_=L.tokens.avatars?.[k]??{},V=($,D)=>t.change(U=>{let Q=U.tokens.avatars??={},K=Q[k]??={};D?K[$]=D:delete K[$],Object.keys(K).length||delete Q[k],Object.keys(Q).length||delete U.tokens.avatars},!0),W=$=>[{value:"",label:"The layout's own"},...Object.entries($).map(([D,U])=>({value:D,label:U}))];q(E,"Shape",xe(W(Kc),_.shape??"",$=>V("shape",$))),q(E,"Frame",xe(W(Yc),_.frame??"",$=>V("frame",$))),q(E,"Frame color",xe(W(Zc),_.frameColor??"",$=>V("frameColor",$))),q(E,"Keep in view",xe(W(Jc),_.focus??"",$=>V("focus",$)));let P=M("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");P.disabled=!L.tokens.avatars?.[k],P.addEventListener("click",()=>t.change($=>{$.tokens.avatars&&(delete $.tokens.avatars[k],Object.keys($.tokens.avatars).length||delete $.tokens.avatars)},!0)),E.append(P)}function Ne(C,k){let O=t.spec(),L=ud[k];if(!L.parts.includes(O.parts[L.section].part))return;let E=f(C,dd[k],k==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),_=O.tokens.covers?.[k],V=O.tokens.themes[O.tokens.themes.light?"light":"dark"],W=k==="header"?hd:[...cd],P=($,D=!1)=>t.change(U=>$(U.tokens.covers[k]),D);if(q(E,"Fill",xe([{value:"",label:"The layout's own"},...W.map($=>({value:$,label:pd[$]}))],_?.fill??"",$=>t.change(D=>{let U=D.tokens.covers??={};if(!$)delete U[k];else{let Q=U[k]??{fill:$};Q.fill=$,$==="color"&&(Q.color??=V.accent),$==="gradient"&&(Q.gradient??={from:V.accent,to:V.background,angle:180,shape:"linear",stops:[{color:V.accent,at:0},{color:V.background,at:100}]}),U[k]=Q}Object.keys(U).length||delete D.tokens.covers},!0))),!!_){if(_.fill==="image"){let $=M("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});$.value=_.image??"";let D="Upload it to your board's File Manager, then paste its address.",U=M("p",{class:"tune-note"},D);$.addEventListener("change",()=>{let Q=$.value.trim();if(Q&&!/^https:\/\/[^\s"'<>()]+$/.test(Q))return void(U.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");U.textContent=D,P(K=>{Q?K.image=Q:delete K.image},!0)}),q(E,"Picture address",$),E.append(U)}if(_.fill==="field"&&E.append(M("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),_.fill==="group"&&E.append(M("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),_.fill==="color"&&q(E,"Color",Zn({label:"Cover color",value:_.color??V.accent,palette:fe,onInput:$=>P(D=>D.color=$)})),_.fill==="gradient"&&_.gradient&&zs(E,_.gradient,($,D)=>P(U=>$(U.gradient),D),fe),_.fill==="blur"||_.fill==="field"||_.fill==="image"){let $=_.blur??(_.fill==="image"?0:24);q(E,"Blur",Qe(0,40,1,$,D=>D?`${D}px`:"Sharp",D=>P(U=>U.blur=D)))}}}let R={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function z(C,k,O,L="Ornaments"){let E=t.spec().tokens.ornament,_=f(C,L,"");if(E.family==="none"){_.append(M("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let V=E.places??_r(E),W=$=>t.change(D=>{let U=structuredClone(D.tokens.ornament.places??_r(D.tokens.ornament));$(U),D.tokens.ornament.places=U}),P=($,D,U)=>{let Q=M("label",{class:"tune-check"});Q.append(Pr(D,U),document.createTextNode($)),_.append(Q)};for(let $ of k)P(R[$],V[$],D=>W(U=>U[$]=D));for(let $ of O)P(`Corners on ${pb[$].toLowerCase()}`,V.corners.includes($),D=>W(U=>{U.corners=D?[...new Set([...U.corners,$])]:U.corners.filter(Q=>Q!==$)}))}function Z(C){let k=t.spec(),O=t.theme(),L=f(C,"Board name","Your own words."),E=M("input",{type:"text",maxlength:"80"});E.value=k.board.name,E.addEventListener("input",()=>t.change(T=>T.board.name=E.value.trim()||"Your Board")),q(L,"Name",E);let _=M("input",{type:"text",maxlength:"160"});_.value=k.board.tagline,_.addEventListener("input",()=>t.change(T=>T.board.tagline=_.value.trim())),q(L,"Tagline",_);let V=f(C,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),W=k.tokens.themes,P=W.light&&W.dark?"both":W.light?"light":"dark";q(V,"This skin has",xe([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],P,T=>t.change(H=>{let ee=H.tokens.themes;for(let de of["light","dark"]){let De=de==="light"?"dark":"light",et=T==="both"||T===de;et&&!ee[de]&&(ee[de]=o[de]??Qf(ee[De],de)),!et&&ee[de]&&(o[de]=ee[de],delete ee[de])}ee[ee.defaultTheme]||(ee.defaultTheme=ee.light?"light":"dark")},!0))),P==="both"&&(q(V,"First theme",xe([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],W.defaultTheme,T=>t.change(H=>H.tokens.themes.defaultTheme=T))),Te(V)),V.append(M("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let $=k.tokens.themes.extra??[],D=t.extra?.()??null,U=f(C,"Extra themes",`Up to ${_a} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if($.forEach((T,H)=>{let ee=M("input",{type:"text",maxlength:String(td),"aria-label":`Name of extra theme ${H+1}`});ee.value=T.name,ee.addEventListener("change",()=>{let me=ee.value.replace(/[<>]/g,"").trim();me&&me!==T.name&&t.change(ge=>ge.tokens.themes.extra[H].name=me,!0)}),q(U,`Theme ${H+1} name`,ee),q(U,"Built on",xe([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],T.base,me=>t.change(ge=>ge.tokens.themes.extra[H].base=me,!0)));let de=M("div",{class:"tune-row tune-add"}),De=M("button",{type:"button",class:"pv-btn"},D===H+1?"On screen":"View this theme");De.setAttribute("aria-pressed",String(D===H+1)),De.addEventListener("click",()=>t.viewExtra?.(D===H+1?null:H+1));let et=M("button",{type:"button",class:"pv-btn"},"Remove");et.addEventListener("click",()=>{D&&t.viewExtra?.(null),t.change(me=>{me.tokens.themes.extra.splice(H,1),me.tokens.themes.extra.length||delete me.tokens.themes.extra},!0)}),de.append(De,et),U.append(de)}),$.length<_a){let T=M("button",{type:"button",class:"pv-btn"},"Add a theme");T.addEventListener("click",()=>{let ee=$.length+1;t.change(de=>{let De=de.tokens.themes,et=De[O]?O:De.defaultTheme;(De.extra??=[]).push({name:`Theme ${ee+2}`,base:et,colors:JSON.parse(JSON.stringify(De[et]))})},!0),t.viewExtra?.(ee)});let H=M("div",{class:"tune-row tune-add"});H.append(T),U.append(H)}P!=="both"&&$.length&&Te(U);let Q=D?$[D-1]:void 0,K=T=>Q?T.tokens.themes.extra[D-1].colors:T.tokens.themes[O],ne=f(C,`Colors (${Q?Q.name:O} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),se=K(k),oe=M("div",{class:"tune-colors"});for(let T of[...tm,...om.filter(H=>se[H])]){let H=cb[T],ee=Zn({label:Co[T],value:se[T],onInput:de=>t.change(De=>K(De)[T]=de),onOpen:()=>t.showColor?.(K(t.spec())[T],db[T]??"fill"),palette:fe,against:()=>{let de=H&&K(t.spec())[H];return de?{label:Co[H].toLowerCase(),hex:de}:void 0}});q(oe,Co[T],ee)}ne.append(oe),p=M("div",{class:"tune-warnings","aria-live":"polite"}),ne.append(p);let Pe={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},ot={};try{let T=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of T.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(ot[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let ut=f(C,`Member group colors (${O} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[T,H]of Object.entries(k.tokens.groupColors).sort((ee,de)=>Number(ee[0])-Number(de[0]))){let ee=Zn({label:`Group ${T}`,value:typeof H=="string"?H:H[O],onInput:me=>t.change(ge=>{let Ke=ge.tokens.groupColors[T],Ie=typeof Ke=="string"?{light:Ke,dark:Ke}:{...Ke};Ie[O]=me,ge.tokens.groupColors[T]=Ie}),onOpen:()=>{let me=t.spec().tokens.groupColors[T];me&&t.showColor?.(typeof me=="string"?me:me[O],"text")},palette:fe,against:()=>({label:"panels",hex:t.spec().tokens.themes[O].surface})}),de=ot[T]||Pe[T],De=q(ut,de?`Group ${T} (${de})`:`Group ${T}`,ee),et=M("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${T}`},"Remove");et.addEventListener("click",()=>t.change(me=>delete me.tokens.groupColors[T],!0)),De.classList.add("tune-gc"),De.append(et)}let Br=M("div",{class:"tune-row tune-add"}),Dr=M("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),Hr=M("button",{type:"button",class:"pv-btn"},"Add a group");Hr.addEventListener("click",()=>{let T=String(Math.trunc(Number(Dr.value)));if(!/^[1-9]\d{0,2}$/.test(T)||T in k.tokens.groupColors)return;let H=k.tokens.themes[O].link;t.change(ee=>ee.tokens.groupColors[T]=H,!0)}),Br.append(Dr,Hr),ut.append(Br);let Vr=Object.keys(ot).filter(T=>!(T in k.tokens.groupColors));if(Vr.length){let T=M("div",{class:"tune-row tune-add"});T.append(M("span",{class:"tune-note"},"From your brief:"));for(let H of Vr){let ee=M("button",{type:"button",class:"pv-btn"},ot[H]?`Add ${ot[H]} (${H})`:`Add group ${H}`);ee.addEventListener("click",()=>t.change(de=>de.tokens.groupColors[H]=k.tokens.themes[O].link,!0)),T.append(ee)}ut.append(T)}let yt=f(C,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${O} theme.`),yn=Gn(k);if(q(yt,"Behind the page",xe([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],yn,T=>t.change(H=>{let ee=H.tokens.backdrop??={kind:"plain"};if(ee.kind=T,T==="gradient"&&!ee.gradient){let de=De=>{let et=H.tokens.themes[De]??H.tokens.themes[De==="light"?"dark":"light"];return{from:et.background,to:et.surfaceAlt,angle:180,shape:"linear"}};ee.gradient={light:de("light"),dark:de("dark")}}},!0))),yn==="photo"||yn==="plain"&&k.tokens.backdrop?.kind!=="plain"){let T=M("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});T.value=k.images.background?.startsWith("blob:")?"":k.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",ee=M("p",{class:"tune-note"},H);T.addEventListener("change",()=>{let me=T.value.trim();if(me&&!/^https:\/\/[^\s"'<>()]+$/.test(me)){ee.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}ee.textContent=H,t.change(ge=>{me?ge.images.background=me:delete ge.images.background,ge.tokens.backdrop&&(ge.tokens.backdrop.kind="photo")},!0)}),q(yt,"Background photo",T),yt.append(ee);let de=M("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});de.addEventListener("change",()=>{let me=de.files?.[0];me&&t.change(ge=>{ge.images.background?.startsWith("blob:")&&URL.revokeObjectURL(ge.images.background),ge.images.background=URL.createObjectURL(me),ge.tokens.backdrop&&(ge.tokens.backdrop.kind="photo")},!0)});let De=M("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");De.append(de);let et=M("div",{class:"tune-row"});if(et.append(De),yt.append(et),k.images.background?.startsWith("blob:")&&yt.append(M("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),k.images.background){let me=k.tokens.backgroundDim[O];q(yt,"Photo brightness",Qe(.1,1.5,.05,me.brightness,Ie=>`${Math.round(Ie*100)}%`,Ie=>t.change(it=>it.tokens.backgroundDim[O].brightness=Ie))),q(yt,"Photo color",Qe(0,2,.05,me.saturation,Ie=>Ie===0?"Gray":`${Math.round(Ie*100)}%`,Ie=>t.change(it=>it.tokens.backgroundDim[O].saturation=Ie)));let ge=k.tokens.backdrop?.overlay?.[O],Ke=k.tokens.themes[O];if(q(yt,`Over the photo (${O} theme)`,xe([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],ge?ge.gradient?"gradient":"color":"none",Ie=>t.change(it=>{let Tt=it.tokens.backdrop??={kind:"photo"},to=Tt.overlay??={};if(Ie==="none")delete to[O];else{let Ca=to[O]??{color:Ke.background,strength:.4};Ie==="gradient"?Ca.gradient??={from:Ke.background,to:Ke.text,angle:180,shape:"linear",stops:[{color:Ke.background,at:0},{color:Ke.text,at:100}]}:delete Ca.gradient,to[O]=Ca}Object.keys(to).length||delete Tt.overlay},!0))),ge){let Ie=(it,Tt=!1)=>t.change(to=>it(to.tokens.backdrop.overlay[O]),Tt);ge.gradient?zs(yt,ge.gradient,(it,Tt)=>Ie(to=>it(to.gradient),Tt),fe):q(yt,"Overlay color",Zn({label:"Overlay color",value:ge.color,palette:fe,onInput:it=>Ie(Tt=>Tt.color=it)})),q(yt,"How strongly it covers the photo",Qe(0,1,.05,ge.strength,it=>`${Math.round(it*100)}%`,it=>Ie(Tt=>Tt.strength=it)))}}}yn==="gradient"&&zs(yt,k.tokens.backdrop.gradient[O],(T,H)=>t.change(ee=>T(ee.tokens.backdrop.gradient[O]),H),fe);let nr=k.tokens.panelOpacity[O];q(yt,"Cards",Qe(0,1,.05,nr.card,T=>`${Math.round(T*100)}% solid`,T=>t.change(H=>H.tokens.panelOpacity[O].card=T))),q(yt,"Large panels",Qe(0,1,.05,nr.panel,T=>`${Math.round(T*100)}% solid`,T=>t.change(H=>H.tokens.panelOpacity[O].panel=T))),yt.append(M("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let I=k.tokens.typography,N=f(C,"Fonts and sizes","Each area can also give single spots a font of their own.");q(N,"Headings",m(I.headingFont,!1,T=>t.change(H=>H.tokens.typography.headingFont=T))),q(N,"Body text",m(I.bodyFont,!1,T=>t.change(H=>H.tokens.typography.bodyFont=T))),q(N,"Labels and buttons",m(I.labelFont,!0,T=>t.change(H=>{T?H.tokens.typography.labelFont=T:delete H.tokens.typography.labelFont}))),q(N,"Text size",Qe(13,20,.5,I.baseSizePx,T=>`${T}px`,T=>t.change(H=>H.tokens.typography.baseSizePx=T))),q(N,"Step between sizes",Qe(1.1,1.4,.01,I.scaleRatio,T=>T.toFixed(2),T=>t.change(H=>H.tokens.typography.scaleRatio=T))),q(N,"Text size button",Pr(k.tokens.extras.fontSizeToggle,T=>t.change(H=>H.tokens.extras.fontSizeToggle=T))),N.append(M("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),q(N,"Jcink copyright notice",xe(Uc.map(T=>({value:T,label:Gc[T]})),I.copyrightSize??"jcink",T=>t.change(H=>{T==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=T}))),u=M("p",{class:"tune-warn-head",role:"status"}),N.append(u);let J=k.tokens.shape,re=f(C,"Shape and spacing","Each area can also shape the corners of its own boxes.");q(re,"Corner roundness",Qe(0,32,1,J.radiusPx,T=>`${T}px`,T=>t.change(H=>H.tokens.shape.radiusPx=T))),q(re,"Border width",Qe(0,4,.5,J.borderWidthPx,T=>`${T}px`,T=>t.change(H=>H.tokens.shape.borderWidthPx=T))),q(re,"Shadows",xe(["none","soft","strong"].map(T=>({value:T,label:da(T)})),J.shadow,T=>t.change(H=>H.tokens.shape.shadow=T))),q(re,"Spacing",xe([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],J.density,T=>t.change(H=>H.tokens.shape.density=T))),q(re,"Page width",xe(jc.map(T=>({value:T,label:Wc[T]})),J.pageWidth??"boxed",T=>t.change(H=>{T==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=T})));let le=k.tokens.ornament,Ve=f(C,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(q(Ve,"Style",xe(Nl.map(T=>({value:T,label:T==="deco"?"Art Deco":da(T)})),le.family,T=>t.change(H=>{H.tokens.ornament.family=T,T!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),le.family!=="none"){q(Ve,"Detail",Qe(0,1,.05,le.ornate??.5,ee=>ee<.34?"Plain":ee<.67?"Medium":"Ornate",ee=>t.change(de=>de.tokens.ornament.ornate=ee)));let T=M("button",{type:"button",class:"pv-btn"},"Try another design");T.addEventListener("click",()=>t.change(ee=>ee.tokens.ornament.seed=(ee.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=M("div",{class:"tune-row"});H.append(T),Ve.append(H)}z(C,["headings","marks"],[],"Ornaments on every heading"),Ee(C),Le(C)}function Ee(C){let k=Object.entries(t.fieldRoles?.()??{}).filter(([P])=>!P.startsWith("field_"));if(!k.length)return;let O=t.spec(),L=Wf(),E=f(C,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),_=(P,$)=>t.change(D=>{$?D.fields[P]=$:delete D.fields[P]},!0);if(L.length){let P=M("button",{type:"button",class:"pv-btn"},"Match my fields by name"),$=M("p",{class:"tune-note",role:"status"});P.addEventListener("click",()=>{let U=jf(Object.fromEntries(k),L);t.change(Q=>{for(let[K]of k)delete Q.fields[K];Object.assign(Q.fields,U)},!0),$.textContent=`Matched ${Object.keys(U).length} of ${k.length} spots. Check each one below.`});let D=M("div",{class:"tune-row"});D.append(P),E.append(D,$)}else{let P=M("p",{class:"tune-note"}),$=M("a",{href:"/skin-builder/brief/"},"your brief");P.append("List your board's fields in ",$," to pick them by name. Or type each field's number from your Admin CP."),E.append(P)}for(let[P,$]of k){let D=O.fields[P],U;if(L.length){let K=[{value:"",label:"Not on my board"},...L.map(ne=>({value:String(ne.id),label:ne.name?`Field ${ne.id}: ${ne.name}`:`Field ${ne.id}`}))];D&&!L.some(ne=>ne.id===D)&&K.push({value:String(D),label:`Field ${D}`}),U=xe(K,D?String(D):"",ne=>_(P,ne?Number(ne):null))}else{let K=M("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});K.value=D?String(D):"",K.addEventListener("change",()=>{let ne=Math.trunc(Number(K.value));_(P,K.value.trim()&&ne>=1&&ne<=999?ne:null)}),U=K}let Q=q(E,sa($.label),U);$.label!==sa($.label)&&(Q.title=$.label)}let V=M("button",{type:"button",class:"pv-btn"},"Download field sheet");V.addEventListener("click",()=>{let P=t.spec(),$=Gf(P.skinName,Uf(t.fieldRoles?.()??{},P.fields)),D=M("a",{href:URL.createObjectURL(new Blob([$],{type:"text/html"})),download:`${P.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(D),D.click(),D.remove(),setTimeout(()=>URL.revokeObjectURL(D.href),1e3)});let W=M("div",{class:"tune-row"});W.append(V),E.append(W)}function Le(C){let k=t.spec().tokens.buttons??{},O=f(C,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),L=(E,_,V=!1)=>t.change(W=>{let P=W.tokens.buttons??={},$=P[E]??{show:"words"};_($),$.show==="words"&&!$.words&&!$.emoji?delete P[E]:P[E]=$,Object.keys(P).length||delete W.tokens.buttons},V);for(let[E,_]of[["large","Topic and forum buttons"],["small","Post buttons"]]){O.append(M("p",{class:"tune-subhead"},_));for(let V of Vs.filter(W=>kn[W].size===E)){let W=k[V],P=kn[V].label;q(O,P,xe(Object.keys(Oa).map(D=>({value:D,label:Oa[D]})),W?.show??"words",D=>L(V,U=>U.show=D,!0)));let $=W?.show??"words";if($!=="emoji"){let D=M("input",{type:"text",maxlength:String(nd),placeholder:P});D.value=W?.words??"",D.addEventListener("change",()=>{let U=D.value.trim().replace(/[<>]/g,"");D.value=U,L(V,Q=>{U&&U!==P?Q.words=U:delete Q.words})}),q(O,"Words",D).classList.add("tune-sub")}if($!=="words"){let D=M("p",{class:"tune-note"}),U=M("input",{type:"text",maxlength:"12",spellcheck:"false"});U.value=W?.emoji??"",U.addEventListener("change",()=>{let K=U.value.trim();if(K&&!js(K)){D.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}D.textContent=K?"":"Add an emoji. Until then the button shows its words.",L(V,ne=>{K?ne.emoji=K:delete ne.emoji})}),W?.emoji||(D.textContent="Add an emoji. Until then the button shows its words.");let Q=q(O,"Emoji",U);Q.classList.add("tune-sub"),D.id=`${U.id}-note`,U.setAttribute("aria-describedby",D.id),Q.after(D)}}}}function Be(C){let k=t.spec().tokens.menuIcons,O=f(C,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(q(O,"Menu links show",xe([{value:"",label:"Words only (the layout's own)"},...Object.entries(Qc).map(([E,_])=>({value:E,label:_}))],k?.show??"",E=>t.change(_=>{E?_.tokens.menuIcons={..._.tokens.menuIcons??{tile:"none"},show:E}:delete _.tokens.menuIcons},!0))),!k)return;q(O,"Tile",xe(Object.entries(ed).map(([E,_])=>({value:E,label:_})),k.tile,E=>t.change(_=>_.tokens.menuIcons.tile=E)));let L=k.size??(k.show==="icons"?20:16);q(O,"Icon size",Qe(Ra[0],Ra[1],1,L,E=>`${E} px`,E=>t.change(_=>_.tokens.menuIcons.size=E)))}function Pt(C){ie(C,["header","navigation"]),ue(C,["board","nav"]),Be(C),Oe(C,["header","navigation"]),Ne(C,"header"),z(C,["header"],[])}function $e(C){let k=t.spec().tokens.forumImages;ie(C,["index","boardStats"]),ue(C,["category","forum"],"forum titles on the Topic list too");let O=f(C,"Forum images","Admins paste an image into each forum's description.");q(O,"Style",xe([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],k.style,E=>t.change(_=>_.tokens.forumImages.style=E))),q(O,"Shape",xe([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],k.shape,E=>t.change(_=>_.tokens.forumImages.shape=E))),!!t.parts.find(E=>E.id===t.spec().parts.index.part)?.slots?.row?.grid?O.append(M("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):q(O,"Where it sits",xe([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],k.place??"auto",E=>t.change(_=>_.tokens.forumImages.place=E))),q(O,"Keep in view",xe(["top","center","bottom"].map(E=>({value:E,label:da(E)})),k.focus,E=>t.change(_=>_.tokens.forumImages.focus=E))),Oe(C,["category","forum","stats"]),at(C,"small","Header and menu, Topic list, Posts"),z(C,[],["forums","stats"])}function We(C){ie(C,["topicList"]),ue(C,["topic"]),Oe(C,["topic"]),z(C,[],["topics"])}function te(C){ie(C,["postRow"]),ue(C,["postname","posttext"]),Oe(C,["post","miniprofile"]),at(C,"post"),Ne(C,"post"),z(C,["posts"],["posts"])}function pe(C){ie(C,["profile"]),ue(C,["profilename"]),Oe(C,["profile"]),at(C,"profile"),Ne(C,"profile"),z(C,[],["profile"])}function lt(C){ie(C,["memberList"]),ue(C,["membername"]),Oe(C,["member"]),at(C,"member"),z(C,[],["members"])}let Mt={skin:Z,header:Pt,index:$e,topics:We,posts:te,profile:pe,members:lt};function Eo(){let C=e.scrollTop,k=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let O=()=>{e.scrollTop=C,Math.abs(window.scrollY-k)>1&&window.scrollTo(window.scrollX,k)};requestAnimationFrame(()=>{O(),requestAnimationFrame(()=>{O(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let L=M("div",{class:"tune-head"});L.append(M("h2",{},"Fine-tune")),e.append(L),e.append(Xm());let E=t.picked?.();if(E&&E.address!==s){s=E.address;let _=(E.piece??E.address).split(/[.@/]/)[0],V=em[_];V&&V!==r&&(r=V,i.add(V))}if(E||(s=""),E&&v(e,E),c.matches&&e.append(M("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),l.matches){let _=Je("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),V=M("div");for(let[W,P]of Object.entries(er)){_.append(Je("wa-tab",{slot:"nav",panel:W},P));let $=Je("wa-tab-panel",{name:W});W===r&&(V=M("div",{class:"tune-area",id:"tune-area","data-area":W}),$.append(V)),_.append($)}_.addEventListener("wa-tab-show",W=>{let P=W.detail?.name;!P||P===r||!(P in er)||(r=P,Sa(P),setTimeout(()=>{Eo(),e.querySelector(`wa-tab[panel="${P}"]`)?.focus()}))}),e.append(_),Mt[r](V),a.add(r)}else for(let[_,V]of Object.entries(er)){let W=Is("tune-area-fold",V,i.has(_),D=>{D?(i.add(_),Sa(_)):i.delete(_)});W.setAttribute("appearance","outlined");let P=M("div",{class:"tune-area","data-area":_});W.append(P),e.append(W);let $=r;r=_,Mt[_](P),a.add(_),r=$}A()}let Nr=[],tn="",qm={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Mc(C){for(let k=C.previousElementSibling;k;k=k.previousElementSibling)if(k.classList.contains("tune-sub-head"))return`${k.textContent}: ${C.dataset.find}`.trim();return(C.dataset.find??"").trim()}function Tc(){let C={open:new Set(n),area:r,warnBox:p,floorBox:u},k=[];for(let O of Object.keys(er)){let L=M("div");r=O;try{Mt[O](L)}catch{continue}for(let E of L.querySelectorAll("wa-details.tune-group")){let _=E.getAttribute("summary")??"";k.push({area:O,group:_,label:""});for(let V of E.querySelectorAll(".tune-row[data-find]")){let W=Mc(V);W&&!k.some(P=>P.area===O&&P.group===_&&P.label===W)&&k.push({area:O,group:_,label:W})}}}n.clear();for(let O of C.open)n.add(O);r=C.area,p=C.warnBox,u=C.floorBox,Nr=k}function Rc(C){let k=C.toLowerCase().split(/\s+/).filter(Boolean).map(L=>qm[L]??L);if(!k.length)return[];let O=Nr.map(L=>{let E=`${L.label} ${L.group} ${er[L.area]}`.toLowerCase();if(!k.every(V=>E.includes(V)))return null;let _=(L.label||L.group).toLowerCase();return{f:L,score:k.every(V=>_.includes(V))?L.label?1:0:2}}).filter(L=>!!L);return O.sort((L,E)=>L.score-E.score),O.slice(0,12).map(L=>L.f)}function _c(C){r=C.area,i.add(C.area),n.add(`${C.area}:${C.group}`),tn="",Sa(C.area),Eo(),setTimeout(()=>{let k=[...e.querySelectorAll(`.tune-area[data-area="${C.area}"] wa-details.tune-group`)].find(L=>L.getAttribute("summary")===C.group);if(!k)return;k.open=!0;let O=C.label&&[...k.querySelectorAll(".tune-row[data-find]")].find(L=>Mc(L)===C.label)||k;O.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),O.classList.add("tune-found"),setTimeout(()=>O.classList.remove("tune-found"),2400),O.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function Xm(){let C=M("div",{class:"tune-search",role:"search"}),k=M("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});k.value=tn;let O=M("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),L=()=>{if(O.textContent="",!tn.trim())return;let E=Rc(tn);if(!E.length){O.append(M("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let _ of E){let V=M("button",{type:"button",class:"tune-search-hit"});V.append(M("span",{class:"tune-search-name"},_.label||_.group),M("span",{class:"tune-search-where"},_.label?`${er[_.area]} \u203A ${_.group}`:er[_.area])),V.addEventListener("click",()=>_c(_)),V.addEventListener("keydown",W=>{let P=[...O.querySelectorAll(".tune-search-hit")],$=P.indexOf(V);if(W.key==="ArrowDown")(P[$+1]??P[0])?.focus();else if(W.key==="ArrowUp")($===0?k:P[$-1])?.focus();else if(W.key==="Escape")k.focus();else return;W.preventDefault()}),O.append(V)}};return k.addEventListener("focus",()=>{Nr=[],setTimeout(()=>{Nr.length||Tc(),L()})}),k.addEventListener("input",()=>{tn=k.value,Nr.length||Tc(),L()}),k.addEventListener("keydown",E=>{if(E.key==="Enter"){let _=Rc(tn)[0];_&&_c(_),E.preventDefault()}else E.key==="ArrowDown"?(O.querySelector(".tune-search-hit")?.focus(),E.preventDefault()):E.key==="Escape"&&tn&&(tn="",k.value="",L(),E.preventDefault())}),C.append(k,O),C}function Sa(C){let k=lb[C];k&&t.showPage?.(k)}return{refresh:A,redraw:Eo}}var fb="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",mb=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(fb)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,gb=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function sm(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${gb(o)}<\/script>`;return e.replace("</head>",()=>`${mb}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var tr=e=>!!e&&typeof e=="object"&&!Array.isArray(e),cc={light:"#000000",dark:"#000000"},bb={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:cc,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:cc,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:cc,strength:.25,inset:!0}]},wb={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function vb(e){let t={};for(let[o,n]of Object.entries(e))switch(o){case"background":e.gradient||(t.fill?t.fill.color=n:t.fill={color:n});break;case"gradient":t.fill={...tr(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:n}]};break;case"padX":t.padding={...tr(t.padding)?t.padding:{},l:n,r:n};break;case"padY":t.padding={...tr(t.padding)?t.padding:{},t:n,b:n};break;case"border":{if(!tr(n))break;let{sides:r,...s}=n;t.borders={[wb[String(r)]??"all"]:s};break}case"radius":t.corners={all:n};break;case"width":t.box={w:{px:n}};break;case"shadow":t.shadows=structuredClone(bb[String(n)]??[]);break;default:t[o]=n}return t}function im(e){let t=tr(e.tokens)?e.tokens:void 0;!t||!tr(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([o,n])=>[o,tr(n)?vb(n):n])))}var Fs=2,yb=3;var am=5,eo={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},or=class extends Error{},Ze=e=>!!e&&typeof e=="object"&&!Array.isArray(e),xb=(e,t)=>JSON.stringify(e)===JSON.stringify(t),lm=e=>fo.includes(e),hm=e=>mo.includes(e)?e:void 0;function fm(e,t){if(!Ze(e))throw new or("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3&&o!==4&&o!==5)throw typeof o=="number"&&o>am?new or(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new or(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),r=new Set,s=d=>(o!==4&&o!==5&&im(d),d.specVersion=am,{spec:d,notes:[...r]});if(o===3||o===4||o===5){if(Sb(n,t)){let d=Ze(n.layout)?n.layout:null,u=d?.canvases;d&&delete d.canvases,kb(n),um(n,t,r),dc(n),u!==void 0&&Ze(n.layout)&&(n.layout.canvases=u)}return ri(n),s(n)}if(o===2)return um(n,t,r),dc(n),s(dm(n));let i=Ze(n.parts)?n.parts:{},a={},l=t.migrations.filter(d=>d.version<=Fs);for(let d of tt){let u=i[d];if(!Ze(u))continue;let h=t.parts[u.part];for(let f of l)Cb(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},h,r);a[d]=Eb(u,h,r)}for(let d of cm(a,t).values()){let u=0;for(let h of d){let f=a[h.section]?.slots?.[h.slot];if(f)for(let m of[...f.pieces,...f.held??[]])He(m.entry)||(m.id=`c${++u}`)}}for(let d of l){for(let u of tt){let h=a[u];if(h){for(let[f,m]of Object.entries(d.retired[h.part]??{}))if(f in h.modifiers){if(h.modifiers[f]===!1){let x=t.parts[h.part];for(let[g,y]of Object.entries(x?.slots??{})){let v=h.slots?.[g]??Ao(y);if(!v.pieces.some(A=>A.id===m)&&!v.held?.some(A=>A.id===m))continue;let b={...v,pieces:v.pieces.filter(A=>A.id!==m)};v.held&&(b.held=v.held.filter(A=>A.id!==m)),pc(h,g,y,b)}r.add(eo.retired)}delete h.modifiers[f]}}}mm(n,d.addressRenames)}for(let d of cm(a,t).values()){let u=new Map;for(let f of d)for(let m of f.def.default)u.set(m,(u.get(m)??0)+1);let h=new Map;for(let f of d){let m=a[f.section],x=b=>{if(!He(b.entry))return!0;let A=(h.get(b.id)??0)+1;return h.set(b.id,A),A<=Math.max(1,u.get(b.id)??0)?!0:(r.add(eo.dropped),!1)},g=f.arrangement,y=g.pieces.filter(x),v=g.held?.filter(x);(y.length!==g.pieces.length||v?.length!==g.held?.length)&&pc(m,f.slot,f.def,{...g,pieces:y,...v?{held:v}:{}})}}for(let d of tt)a[d]&&(i[d]=a[d]);let c=n.moves;if(Ze(c))for(let d of Object.values(c))Ze(d)&&Array.isArray(d.order)&&r.add(eo.order),Ze(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(eo.elementNudges);delete n.moves;let p=n.tokens;if(Ze(p)&&"positions"in p){let d=p.positions;Ze(d)&&Object.keys(d).length&&r.add(eo.positions),delete p.positions}return n.specVersion=Fs,n.libraryVersion=t.version,dc(n),s(dm(n))}function cm(e,t){let o=new Map;for(let n of tt){let r=e[n],s=r&&t.parts[r.part];if(!(!r||!s))for(let[i,a]of Object.entries(s.slots)){let l=a.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${a.template}`,c=o.get(l)??[];c.push({section:n,slot:i,def:a,arrangement:r.slots?.[i]??Ao(a)}),o.set(l,c)}}return o}function dc(e){let t=Ze(e.parts)?e.parts:{},o=Ze(e.layout)&&Ze(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t))if(Ze(r)){for(let[s,i]of Object.entries(r.slots??{})){let a=i.held??[],l=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=a.map(({cell:u,...h})=>{let f={...h,hidden:!0};return i.grid&&l<Ue&&(f.cell={c:1,w:i.grid.cols,r:++l,h:1}),f}),{held:p,...d}=i;o[Wt(r.part,s)]={...d,pieces:[...i.pieces,...c]}}delete r.slots}let n=Ze(e.layout)?e.layout.page:void 0;Object.keys(o).length||n?e.layout={boxes:o,...n?{page:n}:{}}:delete e.layout,e.specVersion=yb}function kb(e){let t=Ze(e.parts)?e.parts:{},o=Ze(e.layout)&&Ze(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t)){if(!Ze(r))continue;let s=`slot:${r.part}/`;for(let[i,a]of Object.entries(o)){if(!i.startsWith(s))continue;let l=a.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(r.slots??={})[i.slice(s.length)]={...a,pieces:a.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let n=Ze(e.layout)?e.layout.page:void 0;n?e.layout={boxes:{},page:n}:delete e.layout,e.specVersion=Fs}function Sb(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:Fs;return t.migrations.some(n=>n.version>o)}function dm(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function Cb(e,t,o,n,r){let s=new Map;for(let[i,a]of Object.entries(t))s.set(a,[...s.get(a)??[],i]);for(let[i,a]of s)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],p=d=>{if(He(d)&&c.includes(d))return r.add(eo.dropped);c.push(d)};for(let d of a)for(let u of e.slots?.[d]??o[d]??[])p(u);if(!e.slots?.[i]){let d=new Set(a.flatMap(u=>o[u]??[]));(n?.slots[i]?.default??[]).forEach((u,h)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,It)}for(let c of a)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&r.add(eo.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function Eb(e,t,o){let n={part:e.part,modifiers:{...Ze(e.modifiers)?e.modifiers:{}}},r=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let s of r){let i=t?.slots[s];if(!i){(e.slots?.[s]?.length||e.grid?.[s]?.held?.length)&&o.add(eo.dropped);continue}pc(n,s,i,Lb(i,e.slots?.[s],e.layout?.[s],e.grid?.[s],e.pieces?.[s],o))}return n}function pc(e,t,o,n){if(xb(n,Ao(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function Lb(e,t,o,n,r,s){let i=[],a=new Set;(t??e.default).forEach((m,x)=>{let g=ct(m);if(!(e.kinds.includes(g)&&(He(m)?!lm(g)&&!a.has(g):lm(g))))return s.add(eo.dropped);He(m)&&a.add(g),i.push({piece:pm({id:He(m)?g:"c0",entry:structuredClone(m)},r),index:x})}),o?.nudge&&Object.values(o.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&s.add(eo.nudges);let c=i.slice(0,It),p=(n?.held??[]).map(m=>m.entry).filter(m=>{let x=m!==void 0&&e.kinds.includes(ct(m))&&(!He(m)||!a.has(m));return x?He(m)&&a.add(m):s.add(eo.dropped),x}).map(m=>pm({id:He(m)?m:"c0",entry:structuredClone(m)},r)).slice(0,Math.max(0,It-c.length)),d=e.grid??(n?Sn:void 0);if(d){let m={...pr(d)};return n&&(n.cols&&(m.cols=n.cols),n.rows&&(m.rows=n.rows),n.gapX!==void 0&&(m.gapX=n.gapX),n.gapY!==void 0&&(m.gapY=n.gapY),n.rowMin!==void 0&&(m.rowMin=n.rowMin)),{pieces:oi(c.map(g=>g.piece),m.cols,d.place,(g,y)=>n?.cells?.[c[y].index]),grid:m,...p.length?{held:p}:{}}}p.length&&s.add(eo.dropped);let u=$b(c,o);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],f=0;for(let m of u)for(let x=0;x<m.items.length;x+=12){let g=m.items.slice(x,x+12);f+=1;let y=g.length,v=Math.floor(12/y),b=1;g.forEach((A,B)=>{let j=B===y-1?13-b:v,F={c:b,w:j,r:f,h:1},X=m.align==="between"?B===0?"start":B===y-1?"end":"center":hm(m.align);X&&(F.x=X),h.push({...A,cell:F}),b+=j})}return{pieces:h,grid:pr(Sn)}}function pm(e,t){let o=He(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function $b(e,t){let o=[],n=0;return e.forEach(({piece:r,index:s},i)=>{let a=t?.row?.[s];for(i>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,s)=>{let i=t?.align?.[String(s)];(i==="between"||hm(i))&&(r.align=i)}),o.filter(r=>r.items.length)}function mm(e,t){let o=e.tokens;if(!Ze(o)||!Ze(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,s])=>[t[r]??r,s]))}function um(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:Fs,r=t.migrations.filter(i=>i.version>n);if(!r.length)return;let s=Ze(e.parts)?e.parts:{};for(let i of r){for(let a of Object.values(s))if(Ze(a)){for(let[l,c]of Object.entries(i.slotRenames[a.part]??{})){let p=a.slots?.[l];if(p)if(delete a.slots[l],a.slots[c]){let d=a.slots[c],u=new Set([...d.pieces,...d.held??[]].map(f=>f.id)),h=[...p.pieces,...p.held??[]].filter(f=>!u.has(f.id)).map(({cell:f,...m})=>m);h.length<p.pieces.length+(p.held?.length??0)&&o.add(eo.dropped),d.grid?d.held=[...d.held??[],...h].slice(0,It):d.pieces=[...d.pieces,...h].slice(0,It)}else a.slots[c]=p}for(let[l,c]of Object.entries(i.retired[a.part]??{}))if(!(!Ze(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let p of Object.values(a.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete a.modifiers[l]}}mm(e,i.addressRenames)}e.libraryVersion=t.version}var pa=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var ua=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new pa;spec(){return this.current}dispatch(t){let o=tc(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}amend(t){let o=tc(this.current,t,this.lib);!o.ok||JSON.stringify(o.spec)===JSON.stringify(this.current)||(this.current=o.spec,this.onChange(this.current,"edit"))}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var Rb=["index","forum","topic","profile","members"],ha=class extends Error{},$t=()=>{throw new ha},Lt=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:$t(),Et=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:$t(),fc=e=>typeof e=="number"&&Number.isFinite(e)?e:$t(),uc=e=>typeof e=="boolean"?e:$t(),Vt=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:$t(),Bo=(e,t)=>t.includes(e)?e:$t();function mc(e){let t=Lt(e);return{section:Bo(t.section,tt),slot:Vt(t.slot,40,/^[\w-]+$/)}}function wn(e){let t=Lt(e),o=Vt(t.id,200);return!ei.test(o)&&!ur.test(o)&&!go.test(o)&&!Ae(o)&&$t(),{...mc(t),id:o}}function _b(e){let t=Lt(e);return t.piece!==void 0?{piece:wn(t.piece)}:{address:Vt(t.address,200,Ia)}}var fa=Math.max(jo,Lo);function bm(e){let t=Lt(e),o={c:Et(t.c,1,fa),w:Et(t.w,1,fa),r:Et(t.r,1,Ue),h:Et(t.h,1,Ue)};return t.x!==void 0&&(o.x=Bo(t.x,mo)),t.y!==void 0&&(o.y=Bo(t.y,mo)),o}function wm(e){let t=Vt(e,200);return!ei.test(t)&&!ur.test(t)&&!go.test(t)&&!Ae(t)&&$t(),t}function vm(e){let t=Lt(e);return(!Array.isArray(t.cells)||t.cells.length>It)&&$t(),{rows:Et(t.rows,1,Ue),cells:t.cells.map(o=>({id:wm(Lt(o).id),cell:bm(Lt(o).cell)}))}}function hc(e){let t=Lt(e);return t.kind==="insert"?{kind:"insert",slot:mc(t.slot),index:Et(t.index,0,It)}:t.kind==="cell"?{kind:"cell",slot:mc(t.slot),cell:bm(t.cell),...t.fine!==void 0?{fine:vm(t.fine)}:{}}:$t()}function Ob(e){let t=Lt(e);if(t.t==="addBox")return{t:"addBox",region:Bo(t.region,oo),index:Et(t.index,0,Wr.length+8)};let o=typeof t.container=="string"&&Aa(t.container)?t.container:$t();switch(t.t){case"removeBox":return $a.test(o)?{t:"removeBox",container:o}:$t();case"region":return{t:"region",container:o,region:Bo(t.region,oo),index:Et(t.index,0,Wr.length+8)};case"size":{if(t.size===null)return{t:"size",container:o,size:null};let n=Lt(t.size),r={};return n.width!==void 0&&(r.width=n.width==="full"?"full":{px:Et(Lt(n.width).px,200,2e3)}),n.align!==void 0&&(r.align=Bo(n.align,["start","center","end"])),n.minHeight!==void 0&&(r.minHeight=Et(n.minHeight,0,800)),{t:"size",container:o,size:r}}}return $t()}function Pb(e){let t=Lt(e),o={a:Vt(t.a,200,Ia),tag:Vt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=Vt(t.text,200)),t.fg!==void 0&&(o.fg=Vt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&$t(),o.bg=t.bg.map(n=>Vt(n,200))),t.theme!==void 0&&(o.theme=Bo(t.theme,["light","dark"])),t.now!==void 0){let n=Lt(t.now);Object.keys(n).length>30&&$t(),o.now=Object.fromEntries(Object.entries(n).map(([r,s])=>[Vt(r,30,/^\w+$/),typeof s=="number"?fc(s):Vt(s,80)]))}return o}function ym(e){try{let t=Lt(e),o=Et(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:wn(t.piece),target:hc(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:hc(t.target)};case"dropEl":return{t:"dropEl",gen:o,el:Vt(t.el,200,ti),target:hc(t.target)};case"hideEl":return{t:"hideEl",gen:o,el:Vt(t.el,200,ti)};case"page":return{t:"page",gen:o,edit:Ob(t.edit)};case"resize":return{t:"resize",gen:o,piece:wn(t.piece),c:Et(t.c,1,fa),r:Et(t.r,1,Ue),w:Et(t.w,1,fa),h:Et(t.h,1,Ue),...t.fine!==void 0?{fine:vm(t.fine)}:{}};case"remove":return{t:"remove",gen:o,piece:wn(t.piece)};case"copy":return{t:"copy",gen:o,piece:wn(t.piece)};case"layer":return{t:"layer",gen:o,piece:wn(t.piece),to:Bo(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:_b(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return $t();let r={t:"select",gen:o,ref:n,chain:t.chain.map(Pb)};return t.piece!==void 0&&t.piece!==null&&(r.piece=wn(t.piece)),t.open===!0&&(r.open=!0),r}case"scroll":{let n=Lt(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Vt(n.value,200),offset:fc(n.offset),top:fc(n.top)}}}case"key":return{t:"key",gen:o,key:Vt(t.key,20),ctrl:uc(t.ctrl),meta:uc(t.meta),shift:uc(t.shift)};case"found":return{t:"found",gen:o,count:Et(t.count,0,1e6)};case"lost":return{t:"lost",gen:o,piece:wn(t.piece)};case"go":return{t:"go",gen:o,page:Bo(t.page,Rb)};case"fit":{let n=Array.isArray(t.sizes)&&t.sizes.length<=cr?t.sizes:$t();return{t:"fit",gen:o,section:Bo(t.section,tt),sizes:n.map(r=>({id:wm(Lt(r).id),h:Et(Lt(r).h,1,Xr)}))}}default:return null}}catch(t){if(t instanceof ha)return null;throw t}}var Ib=4e3,ma=class{constructor(t,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let s=o.cloneNode(!1);s.id=`${o.id}-b`,o.after(s),this.frames=[o,s],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(s),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),Ib)}toFrame(t,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),s=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(t-r.left)/s,y:(o-r.top)/s}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(r=>r.contentWindow===t.source);if(o<0)return;let n=ym(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var zb={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},Fb={link:"Your own link",fact:"Your own fact",text:"Your own words"},Ot=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n},ga=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=Ot("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(Ot("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}o.append(Ot("p",{class:"small pv-drawer-note"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."));let r=this.host.spec(),s=this.host.lib(),i=new Set(zb[this.host.page()]),a=[];for(let[l,c]of zt(r,s)){let p=c.filter(b=>i.has(b.section));if(!p.length)continue;let d=p[0].section,u=Ot("div",{class:"pv-drawer-group"},Ot("h3",{},this.host.componentName(l,d)));for(let b of p)for(let A of bo(b.arrangement)){let B=this.chip(`\u21A9 ${wt(A)}`,"pv-chip pv-chip-back"),j={section:b.section,slot:b.slot,id:A.id};this.drag(B,()=>({entry:null,kind:ct(A.entry),own:He(A.entry),piece:j})),u.append(B)}let h=new Set(An(c).filter(b=>He(b.entry)).map(b=>ct(b.entry))),f=[...new Set(p.flatMap(b=>b.def.kinds))],m=b=>no[b]??b,x=b=>p.some(A=>s.scope?.[A.def.blocks[b]??""]?.copyable!==!1),g=f.filter(b=>!fo.includes(b));for(let b of[...g.filter(A=>!h.has(A)),...g.filter(A=>h.has(A)&&x(A))]){let A=this.chip(h.has(b)?`${m(b)} (another)`:m(b),"pv-chip");A.dataset.kind=b;let B=p.map(j=>j.def.blocks[b]).find(j=>j);this.drag(A,()=>({entry:b,kind:b,own:!0,...B?{block:B}:{}})),u.append(A)}let y=p[0].def.template,v=new Map;for(let[,b]of zt(r,s))for(let A of b)for(let B of A.arrangement.pieces){let j=ct(B.entry),F=rd[j]??io(A.def,B),X=F?s.scope?.[F]:void 0;!F||!X||!He(B.entry)||f.includes(j)||v.has(j)||!X.copyable||!X.fits.includes(y)||v.set(j,F)}for(let[b,A]of v){let B=this.chip(m(b),"pv-chip");B.dataset.kind=b,B.dataset.block=A,this.drag(B,()=>({entry:b,kind:b,own:!0,block:A})),u.append(B)}for(let[b,A]of Object.entries(Us)){let B=s.scope?.[A];if(!B||f.includes(b)||!B.fits.includes(y))continue;let j=this.chip(m(b),"pv-chip pv-chip-shape");j.dataset.kind=b,j.dataset.block=A,this.drag(j,()=>({entry:b,kind:b,own:!0,block:A})),u.append(j)}for(let b of fo){if(!f.includes(b))continue;let A=this.made.get(`${l}:${b}`);if(A){let j=this.chip(`${wt({entry:A})}`,"pv-chip pv-chip-own");this.drag(j,()=>({entry:A,kind:b,own:!1})),u.append(j)}let B=Ot("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===b)},`${Fb[b]}\u2026`);B.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===b?null:{key:l,kind:b},this.draw()}),u.append(B),this.form?.key===l&&this.form.kind===b&&u.append(this.ownForm(l,b))}u.children.length>1&&a.push(u)}a.length||o.append(Ot("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}chip(t,o){return Ot("button",{type:"button",class:o},t)}ownForm(t,o){let n=Ot("form",{class:"pv-drawer-form"}),r=Ot("p",{class:"tune-note tune-slot-error",role:"alert"}),s=(a,l)=>{let c=Ot("input",l);return n.append(Ot("label",{class:"tune-row"},a,c)),c},i;if(o==="link"){let a=s("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=s("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>ro(a.value.trim())?sr(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=s("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=s("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>ro(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=Ot("textarea",{name:"text",maxlength:String(Gs),rows:"3",required:""});n.append(Ot("label",{class:"tune-row"},"Your words",a)),i=()=>ir(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${Gs} characters, with no < or >.`}return n.append(Ot("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",a=>{a.preventDefault();let l=i();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,s=n.clientX,i=n.clientY,a=null;try{t.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,p=(g,y)=>{let v=c.getBoundingClientRect();return g<v.left||g>v.right||y<v.top||y>v.bottom?{x:-1e5,y:-1e5}:l.toFrame(g,y)},d=g=>{if(g.pointerId===r){if(!a){if(Math.hypot(g.clientX-s,g.clientY-i)<4)return;let y=o();this.host.arm(y.entry,y.block),l.post({t:"armAdd",kind:y.kind,own:y.own,...y.block?{block:y.block}:{},...y.piece?{piece:y.piece}:{}}),a=Ot("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a)}a.style.left=`${g.clientX}px`,a.style.top=`${g.clientY}px`,l.post({t:"pointer",phase:"move",...p(g.clientX,g.clientY)})}},u=g=>{t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",f),removeEventListener("keydown",m,!0),removeEventListener("blur",x),a&&(a.remove(),g?l.post({t:"pointer",phase:"up",...p(g.clientX,g.clientY)}):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0})))},h=g=>g.pointerId===r&&u(g),f=g=>g.pointerId===r&&u(null),m=g=>{g.key==="Escape"&&a&&(g.preventDefault(),g.stopImmediatePropagation(),u(null))},x=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",f),addEventListener("keydown",m,!0),addEventListener("blur",x)})}};async function Ns(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function xm(){try{return!!(await Ns("/api/me")).user}catch{return!1}}var km=()=>Ns("/api/skins"),Sm=e=>Ns(`/api/skins/${encodeURIComponent(e)}`),Cm=(e,t,o)=>Ns("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:Lm(t)})}),Em=e=>Ns(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function gc(e){return!!e.images.background?.startsWith("blob:")}function Lm(e){if(!gc(e))return e;let t=structuredClone(e);return delete t.images.background,t}var bc="musewith-preview-draft";function $m(){try{let e=JSON.parse(localStorage.getItem(bc)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function Am(e){try{localStorage.setItem(bc,JSON.stringify({...e,spec:Lm(e.spec)}))}catch{}}function ba(){try{localStorage.removeItem(bc)}catch{}}var ya=matchMedia(lc),Nb="/skin-builder/preview/pack/",wc=new Map;function vn(e){return wc.has(e)||wc.set(e,fetch(`${Nb}${e}?v=defd1c972267`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),wc.get(e)}var G={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},yc=new Map,jt,zr=[];function Bb(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(s=>t[s]??s).join("")}${n}`)}var he=e=>document.getElementById(e);function ho(){let e=yc.get(G.spec);if(!e){let t=(zr.find(o=>o.id===G.spec)??zr[0]).spec;yc.set(G.spec,e=new ua(jt,t,Db))}return e}var Ho=()=>ho().spec(),xc="load";function Db(e,t){xc=t,t!=="load"&&Cc(),Ac(),t!=="look"&&(t!=="edit"&&Fr(),ka?.(),Do())}function kc(e,t=[]){try{let o=fm(e,jt),n=[...new Set([...t,...o.notes])];return n.length&&At(n.join(" ")),o.spec}catch(o){return At(o instanceof or?o.message:"This skin couldn't be opened."),null}}var en,Ir=null,Nm=null,Bm=()=>!1,wa=e=>`${e.section}/${e.slot}/${e.id}`;function Hb(e){switch(e.t){case"scroll":G.scroll=e.anchor;return;case"select":if(!e.ref){if(!G.selected)return;Fr(),ka?.();return}G.selected=Gb(e.chain,e.piece?wa(e.piece):void 0),G.selectedRef=e.ref,Hm?.();return;case"drop":{let t=G.selectedRef;t&&"piece"in t&&wa(t.piece)===wa(e.piece)&&(G.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Qo({t:"drop",piece:e.piece,target:e.target})&&(Sc={...e.target.slot,id:e.piece.id});return}case"add":Ir&&e.target&&Qo({t:"add",entry:Ir.entry,...Ir.block?{block:Ir.block}:{},target:e.target}),Ir=null;return;case"resize":Qo({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":G.selected?.piece?.startsWith(wa(e.piece))&&Fr(),Qo({t:"remove",piece:e.piece});return;case"dropEl":Qo({t:"dropEl",el:e.el,target:e.target});return;case"page":Qo(e.edit);return;case"hideEl":Fr(),Qo({t:"hideEl",el:e.el});return;case"layer":Qo({t:"layer",piece:e.piece,to:e.to});return;case"copy":Qo({t:"copy",piece:e.piece});return;case"key":Bm({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":At("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!Vo)return;let t=e.count===0?Vo.pages.shift():void 0;t?(G.page=t,G.scroll=null,Do()):Vo=null;return}case"fit":(xc==="edit"||xc==="look")&&ho().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":G.page=e.page,G.scroll=null,Do();return}}function Qo(e){Vo=null;let t=ho().dispatch(e);return t.ok?t.notes.length&&At(t.notes.join(". ")+"."):At(t.reason),t.ok}var Sc=null,Re={id:"",spec:null,list:[],max:25,member:!1},At=e=>he("pv-save-status").textContent=e;function Dm(e){let t=he("pv-status"),o=document.createElement("button");o.type="button",o.textContent="Refresh page",o.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",o),t.classList.add("pv-problem")}function Ac(){let e=yc.get(G.spec);he("pv-undo").disabled=!e?.canUndo(),he("pv-redo").disabled=!e?.canRedo()}var Mm;function Cc(){clearTimeout(Mm),Mm=setTimeout(()=>Am({base:G.spec,...Re.id?{savedId:Re.id}:{},name:he("pv-name").value,spec:Ho()}),400)}var vc=()=>{};function xa(){if(he("pv-back").textContent=Re.id?"Back to saved":"Start over",he("pv-login").hidden=Re.member,he("pv-save-tools").hidden=!Re.member,!Re.member)return;he("pv-save").textContent=Re.id?"Save changes":"Save",he("pv-save-new").hidden=!Re.id,he("pv-delete").hidden=!Re.id;let e=he("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:Re.list.length?`Your saved skins (${Re.list.length} of ${Re.max})`:"No saved skins yet"}),...Re.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=Re.id,e.disabled=!Re.list.length}async function Ec(){let e=await km();Re.list=e.skins,Re.max=e.max}async function Tm(e,t){At("Opening\u2026");try{let o=await Sm(e);At(`Opened ${o.name}.`);let n=kc(o.spec,o.notes);if(!n)return;Re.id=o.id,Re.spec=structuredClone(n),he("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),ba(),ho().load(n,!0)}catch(o){At(o.message)}xa(),t(),Do()}async function Rm(e){let t=he("pv-name"),o=t.value.trim()||Ho().board.name;t.value=o;let n=Ho();At("Saving\u2026");try{let r=await Cm(o,n,e?void 0:Re.id||void 0);Re.id=r.id,Re.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await Ec(),ba(),At(`Saved ${r.name}.${gc(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){At(r.message)}xa()}var Vo=null;function _m(){Vo&&en.post({t:"find",hex:Vo.hex,kind:Vo.kind})}var Hm;function Fr(){G.selected=null,G.selectedRef=null}var Vm=new Map;function jm(e){let[t,o,...n]=e.split("/"),r=n.join("/");return!t||!o||!r||!tt.includes(t)?null:{section:t,slot:o,id:r}}function Vb(e){let t=jm(e);if(!t)return[];let o=Ho().parts[t.section],n=lo(Ho(),jt).parts[o.part]?.slots[t.slot];if(!n)return[];let r=ao(Ho(),t.section,n,t.slot).pieces.find(s=>s.id===t.id);return!r||typeof r.entry!="string"?[]:(Ws[r.entry]??[]).filter(s=>n.kinds.includes(s))}var Wm={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},jb={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Um(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[r,s]=t.split("/");return s==="wrapper"?Wb[r.split(".")[0]]??"Page":Wm[s]??"Page"}let o=t.replace(/~\d+$/,""),n=Vm.get(o)??jt.scope?.[o]?.kind;return n?no[n]??"Piece":"Piece"}var Wb={header:"Header",navigation:"Menu"};function Om(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${Um(e.a)}: ${jb[e.tag]??"box"}${o?` "${o}"`:""}`}function Gm(e){let t=r=>"#"+r.map(s=>Math.max(0,Math.min(255,Math.round(s))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var Lc=e=>{let t=Gm(e);return t&&t.alpha>0?t.hex:""};function Ub(e){if(!Array.isArray(e))return"";let t=e.map(n=>Gm(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=Mo(o,t[n].hex,Math.min(1,t[n].alpha));return o}function Pm(e,t){let o=Lc(String(e.fg??"")),n=Ub(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function Gb(e,t){let o=e[0],n=o.now??{},r=s=>typeof n[s]=="number"&&Number.isFinite(n[s])?n[s]:0;return{address:o.a,name:Om(o),parents:e.slice(1).map(s=>({address:s.a,name:Om(s),seen:Pm(s,o.theme)})),seen:Pm(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:Lc(String(n.color??"")),background:Lc(String(n.background??"")),width:r("width"),pic:n.pic===1,words:n.words!==0,guard:n.guard===1},phone:G.width==="phone",...t?{piece:t}:{}}}var Im=0,qb=0;function Xb(e,t){let o=e.parts.header?.part,n=o&&co(o),r=n?e.layout?.canvases?.[n]??jt.canvases?.[n]:void 0,s=o?jt.parts[o]:void 0;if(!o||!r||!s)return;let i=Object.entries(s.slots).filter(([c,p])=>p.template==="wrapper"&&!/^box-/.test(c));for(let[c]of i)delete t[`header/${c}`];let a=r.pieces.filter(c=>!c.hidden),l=Object.fromEntries(a.map(c=>[c.id,Xt(c)]).filter(([,c])=>c!==0));t["header/main"]={component:Uo("header","wrapper"),takes:[...new Set(i.flatMap(([,c])=>c.kinds))],template:"wrapper",mode:"grid",axis:"row",part:o,cols:Lo,fine:!0,cells:a.map(c=>({id:c.id,cell:{c:c.frame.x+1,r:c.frame.y+1,w:c.frame.w,h:c.frame.h}})),sizes:Object.fromEntries(Object.keys(no).map(c=>[c,{w:c in Us?6:12,h:1}])),...Object.keys(l).length?{layers:l}:{},...a.some(c=>c.block)?{pieceBlocks:Object.fromEntries(a.flatMap(c=>c.block?[[c.id,c.block]]:[]))}:{},canvas:{...e.layout?.canvases?.[n]?{}:{pre:!0},panels:a.filter(Me).map(c=>c.id)}}}function Kb(e,t,o=""){let n=Sc;Sc=null;let r={};for(let[,s]of zt(e,jt))for(let{section:i,slot:a,def:l,arrangement:c}of s){let p={component:Uo(i,l.template),takes:l.kinds,template:l.template,mode:c.grid?"grid":"flow",axis:l.axis,part:e.parts[i]?.part},d=Object.fromEntries(c.pieces.flatMap(h=>{let f=io(l,h);return f?[[h.id,f]]:[]}));Object.keys(d).length&&(p.pieceBlocks=d),c.lined&&(p.lined=!0),c.grid?.fine&&(p.fine=!0);let u=c.grid||c.lined?c:es(c,l);if(u.grid){p.cols=u.grid.cols;let h=u.pieces.filter(x=>!x.hidden);p.cells=h.map(x=>({id:x.id,cell:x.cell}));let f=Object.fromEntries(h.filter(x=>x.layer).map(x=>[x.id,x.layer]));Object.keys(f).length&&(p.layers=f);let m=l.grid?.place??l.layout?.cells??{};p.sizes=Object.fromEntries(Object.entries(m).map(([x,g])=>[x,{w:g.w,h:g.h}]))}r[`${i}/${a}`]=p}return Xb(e,r),{gen:t,mode:G.width==="phone"||ya.matches?"pick":"edit",slots:r,scope:Jb(),...jt.elements?{elements:Yb(o)}:{},page:ci(e,jt),nav:$n(e,jt),names:no,selected:G.selectedRef??(G.selected?{address:G.selected.address}:null),scroll:G.scroll,...n?{landed:n}:{}}}function Yb(e){let t={};for(let o of e.matchAll(/data-mw-el="([^"]+)"/g)){let n=o[1].replace(/~\d{1,2}@/,"@"),r=jt.elements?.[n];r&&(t[n]=r)}return t}var Zb=null;function Jb(){return Zb??=Object.fromEntries(Object.entries(jt.scope??{}).map(([e,t])=>[e,Qi(t)]))}var $c={},ka=null;async function Do(){let e=++Im,t=he("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let o=Ho();Ac();let[n,r,s]=await Promise.all([vn("base.json"),vn(`pages/${G.page}.json`),vn("blocks.json")]),i=Object.values(o.parts).map(x=>x.part),a={};await Promise.all(i.map(async x=>a[x]=await vn(`parts/${x}.json`)));for(let x of Object.values(a))for(let g of Object.values(x.manifest.slots??{}))for(let[y,v]of Object.entries(g.blocks))v&&Vm.set(v,y);if(e!==Im)return;let l={};for(let x of tt){let g=a[o.parts[x].part];Object.assign(l,mf(Xi(g.manifest,o.layout?.page),hr(o,x),y=>g.blocks[y]?.fields??s[y]?.fields))}gf(o.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify($c)&&($c=l,ka?.());let c=o.tokens.themes,p=!!c.light,d=!!c.dark;G.theme==="dark"&&!d&&(G.theme="light"),G.theme==="light"&&!p&&(G.theme="dark");for(let x of document.querySelectorAll("[data-theme-pick]")){let g=x.dataset.themePick;x.hidden=g==="dark"?!d:!p}let u=G.extra?o.tokens.themes.extra?.[G.extra-1]:void 0;G.extra&&!u&&(G.extra=null);let h=xf(o,{base:n,page:r,parts:a,blocks:s},G.page,{theme:u?u.base:G.theme,extra:u?G.extra:void 0,markPieces:!0,inspect:!0}).html,f=G.viewer==="member"?Bb(h):h,m=++qb;en.show(sm(Ef(Cf(f).html),Kb(o,m,f),'"use strict";(()=>{var un=Object.defineProperty;var pn=(t,e,n)=>e in t?un(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var _=(t,e,n)=>pn(t,typeof e!="symbol"?e+"":e,n);var it=["top","under","left","right","bottom"],st=["header","navigation","crumbs"],lt=/^box:c([1-9]\\d?)$/;var Q=t=>lt.test(t),Ne=t=>st.includes(t)||Q(t);var at={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},fn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},me=t=>Q(t)?"Your box":fn[t];function ct(t,e){return Q(t)?[...it]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var De="[data-mw-el],[data-mw-piece]";function G(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var mn=t=>`${t.section}/${t.slot}/${t.id}`;function Be(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(De)??null}function j(t){let e=G(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function J(t,e){let[n,o]="piece"in e?["data-mw-piece",mn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function O(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=O(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function le(t,e){return e.find(n=>{let o=O(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function q(t){return t.parentElement?.closest(De)??null}var he=t=>t.hasAttribute("data-mw-lock");function dt(t,e){let n=t.defaultView,o=i=>{let s=J(t,i),l=e();if(l){let a=s.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return le(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(De)].filter(l=>q(l)===i&&O(l)).map(j):[]};return{parent:i=>{let s=o(i),l=s&&q(s);return l?j(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!O(s)},locked:i=>{let s=o(i);return!s||he(s)}}}var ut=10;function U(t){let e=t?.getAttribute("data-mw-container");return e&&Ne(e)?e:null}function pt(t){let e=t.getElementById("innerwrapper"),n=e&&O(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function hn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function gn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Ge=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function gt(t,e,n,o){if(!pt(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=pt(t),a=l&&hn(l,i,s);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=gn(l,a);if(!ct(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${me(e)} can\'t go in ${at[a]}`}},edit:null};let g=n.regions[a].filter(w=>w!==e).map(w=>({o:w,b:Ge(t,w)&&O(Ge(t,w))})),m=g.filter(w=>!!w.b),h=m.filter(w=>(w.b.top+w.b.bottom)/2<s).length,f=m[h]?.b,y=m[m.length-1]?.b,k=f?f.top:y?y.bottom:(d.top+d.bottom)/2,E=f??y??d,A={left:E.left,right:E.right,top:k-2,bottom:k+2},C=r===a&&m.length===g.length&&h===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:A},edit:C?null:{t:"region",container:e,region:a,index:h}}}}}function bn(t,e,n,o,r){let i=a=>Math.round(a/ut)*ut,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function bt(t,e,n,o){let r=Ge(t,e),i=r&&O(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=bn(n,i,l,a,s),g=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},m=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:g,label:m},edit:{t:"size",container:e,size:d}}}}}function xt(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Fe=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var xn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},go=Object.keys(xn);var He=24;var ee=400,N=8;var ae=48,F=N;var ge=1280;var yt=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var wt=/^[a-z][a-z0-9-]{0,31}$/,be=/^c\\d+$/;var St=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var Et=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,kt=t=>t.startsWith("el:")&&Et.test(t.slice(3));var Mt=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var ye=class extends Error{},ne=()=>{throw new ye},we=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:ne();var Rt=t=>typeof t=="number"&&Number.isFinite(t)?t:ne(),kn=t=>typeof t=="boolean"?t:ne(),te=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:ne(),xe=(t,e)=>e.includes(t)?t:ne();function Mn(t){let e=we(t);return{section:xe(e.section,Fe),slot:te(e.slot,40,/^[\\w-]+$/)}}function At(t){let e=we(t),n=te(e.id,200);return!wt.test(n)&&!be.test(n)&&!St.test(n)&&!kt(n)&&ne(),{...Mn(e),id:n}}function Rn(t){let e=we(t);return e.piece!==void 0?{piece:At(e.piece)}:{address:te(e.address,200,yt)}}var Yo=Math.max(He,ae);function vt(t,e){try{let n=we(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:te(n.kind,40,/^[\\w-]+$/),own:kn(n.own)};return n.piece!==void 0&&(o.piece=At(n.piece)),n.block!==void 0&&(o.block=te(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:xe(n.phase,["move","up","cancel"]),x:Rt(n.x),y:Rt(n.y)};case"find":return{t:"find",gen:e,hex:te(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:xe(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:Rn(n.ref)};case"step":return{t:"step",gen:e,key:xe(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof ye)return null;throw n}}var An={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},vn=["wrapper","profile","memberlist_row","mini_profile","post_row"],B="Can\'t go here.";function We(t,e){if(t.fields&&!vn.includes(e))return`${B} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${B} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?An[n]:void 0;return o?`${B} This piece shows ${o}.`:`${B} This spot does not take this piece.`}var Se=12,oe=24,Lt=48,Tn={w:4,h:1},Xe=(t,e)=>t.section===e.section&&t.slot===e.slot,Ee=t=>(t.right-t.left)*(t.bottom-t.top),_t=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Cn(t){let e={left:t.left-Se,top:t.top-Se,right:t.right+Se,bottom:t.bottom+Se};if(e.bottom-e.top<oe){let n=(e.top+e.bottom)/2;e.top=n-oe/2,e.bottom=n+oe/2}if(e.right-e.left<oe){let n=(e.left+e.right)/2;e.left=n-oe/2,e.right=n+oe/2}return e}var Pt=(t,e,n)=>{let o=!!n?.piece&&Xe(n.piece,t.slot),r=Cn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function ce(t,e,n){let o=e.el;if(o){if(!t.template)return`${B} This spot does not take this piece.`;if(!o.fits.includes(t.template))return We({fits:o.fits},t.template);if(o.from&&!Mt(o.from).includes(t.template))return`${B} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${B} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${B} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${B} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${B} This spot does not take this piece.`:r.fits.includes(t.template)?null:We(r,t.template)}function Ln(t,e,n,o){return!(!Pt(t,e,n)||ce(t,n,o)||n.self?.some(r=>_t(t.rect,r)))}function $t(t,e,n,o){let r=t.filter(i=>Pt(i,e,n)&&!n.self?.some(s=>_t(i.rect,s))).map(i=>({at:i,reason:ce(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||Ee(i.at.rect)-Ee(s.at.rect)),r[0]??null}function It(t,e,n,o){let r=t.filter(a=>Ln(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||Ee(a.rect)-Ee(d.rect));let i=r[0],s=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom;if(!i.empty&&!s(i.base??i.rect)&&t.some(a=>a!==i&&a.depth>=i.depth&&s(a.rect)&&ce(a,n,o)))return null;let l=i.mode==="grid"||i.xs?In(i,e,n):Pn(i,e,n);return l.kind==="cell"&&i.fine&&(l.fine=i.fine),{target:l,at:i}}function _n(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function Pn(t,e,n){let o=n.piece&&Xe(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&_n(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Tt(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Ct(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var $n=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function ze(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&$n(o.cell,e)).map(o=>o.id)}function In(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&Xe(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,g=l&&n.size?n.size:t.sizes?.[n.kind]??Tn,m=t.fineRows&&!l?{w:g.w,h:Math.max(1,Math.round(d/N))}:g,h=Math.max(1,Math.min(i,m.w)),f=Math.max(1,Math.min(s,m.h)),y=(T,P)=>l&&n.grab?n.grab:[Math.floor((T-1)/2),Math.floor((P-1)/2)],k=Tt(o,e.x),E=Tt(r,e.y),A=l?n.corner:void 0,C=(T,P)=>A?{c:Math.max(1,Math.min(i-T+1,Ct(o,A.x))),w:T,r:Math.max(1,Math.min(s-P+1,Ct(r,A.y))),h:P}:{c:Math.max(1,Math.min(i-T+1,k-Math.min(y(T,P)[0],T-1))),w:T,r:Math.max(1,Math.min(s-P+1,E-Math.min(y(T,P)[1],P-1))),h:P},w=C(h,f);if(!l&&!ze(t,{c:k,w:1,r:E,h:1}).length){for(;h>1&&ze(t,w=C(h,f)).length;)h--;for(;!t.fineRows&&f>1&&ze(t,w=C(h,f)).length;)f--;w=C(h,f)}return{kind:"cell",slot:t.slot,cell:w}}var On=4;function de(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function ue(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var Ot=(t,e)=>t.section===e.section&&t.slot===e.slot;function Nn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!ce(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?$t(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],k=e.ys??[[e.rect.top,e.rect.bottom]],E={target:n,spots:s,box:ue(y,k,n.cell)},A=o.piece&&Ot(o.piece,e.slot)?o.piece.id:void 0,C=e.cells?.length?e.cells.filter(T=>T.id!==A).map(T=>ue(y,k,T.cell)):e.pieces.filter(T=>T.id!==A).map(T=>T.rect),w=Dn(E.box,e.rect,C);w.length&&(E.guides=w);{let T=k[0][0],P=k[Math.max(0,k.length-1-(e.spare??2))][1];E.grid=y.map(([I,X])=>({left:I,right:X,top:T,bottom:Math.max(P,T+24)}))}return E}let l=o.piece&&Ot(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:s,box:e.rect};let d=3,g=a[n.index],m=a[n.index-1];if(e.axis==="column"){let y=g?g.rect.top-d:m.rect.bottom+d,k=(g??m).rect;return{target:n,spots:s,bar:{left:k.left,right:k.right,top:y-2,bottom:y+2}}}let h=(g??m).rect,f=g?h.left-d:h.right+d;return{target:n,spots:s,bar:{left:f-2,right:f+2,top:h.top,bottom:h.bottom}}}var Ke=2;function Dn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],i=d=>[d.top,(d.top+d.bottom)/2,d.bottom],s=new Set,l=d=>{let g=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;s.has(g)||(s.add(g),o.push(d))};for(let d of n){for(let g of r(t))for(let m of r(d))Math.abs(g-m)<=Ke&&l({left:m-.5,right:m+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let g of i(t))for(let m of i(d))Math.abs(g-m)<=Ke&&l({top:m-.5,bottom:m+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let a=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-a)<=Ke&&l({left:a-.5,right:a+.5,top:e.top,bottom:e.bottom}),o}function Bn(t,e,n,o,r,i){let{c:s,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:a-s+1,h:d-l+1}}function Gn(t,e,n,o,r){let i=t.c,s=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&s-i+1<o&&(e.includes("w")?i=Math.max(1,s-o+1):s=Math.min(n,i+o-1)),r&&(i=Math.min(i,r.c),l=Math.min(l,r.r),s=Math.max(s,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:i,r:l,w:s-i+1,h:a-l+1}}var ke=class{constructor(e){_(this,"host",e);_(this,"state","idle");_(this,"pointer",-1);_(this,"from",{x:0,y:0});_(this,"grab",null);_(this,"scene",[]);_(this,"now",null);_(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<On)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let a=i.size;a&&(a.c!==s.cell.c||a.r!==s.cell.r||a.w!==s.cell.w||a.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:a.c,r:a.r,w:a.w,h:a.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=Gn(Bn(o.cell,o.edge,de(o.xs,e),de(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:ue(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=It(this.scene,i,o.info,s);this.now=Nn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Fn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Nt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Fn,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let d=l[a],g=o.getComputedStyle(d);if(g.display==="none"||g.visibility==="hidden")continue;let m=d.getBoundingClientRect();if(m.width<2||m.height<2)continue;let h=!1;n==="text"?h=g.color===i&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?h=["Top","Right","Bottom","Left"].some(f=>parseFloat(g.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&g.getPropertyValue(`border-${f.toLowerCase()}-color`)===i):h=g.backgroundColor===i&&!s.some(f=>f.contains(d)),h&&s.push(d)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}var Dt=4,Bt=6,Me=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];function Gt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),i=0,s=0;for(let l=o.nextNode();l&&s<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++s>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let g=0;for(let m of r.getClientRects())g+=m.width;i=Math.max(i,g)}}return i}function Ft(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let i=r.getBoundingClientRect();if(!i.height)continue;let s=r.ownerDocument.createRange();s.selectNodeContents(r);let l=[...s.getClientRects()].reduce((m,h)=>h.height>0?Math.max(m,h.bottom):m,i.bottom),a=Math.ceil((l-i.top-Dt)/F),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),g=d?Number(d[1]):Math.round(i.height/F);a>g&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function Ht(t){let e=null,n=[],o={dx:0,dy:0},r,i=a=>n.push({el:a,style:a.getAttribute("style")}),s=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,g){if(e!==a){clearTimeout(r),s(),e=a,i(a);let m=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=m.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let h=a.style;m.getComputedStyle(a).position==="static"&&h.setProperty("position","relative","important"),h.setProperty("z-index","2147483000","important"),h.setProperty("pointer-events","none","important"),h.setProperty("opacity","0.88","important"),h.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),h.setProperty("cursor","grabbing","important"),h.setProperty("transition","none","important")}o={dx:d,dy:g},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(s,1500):s())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var Wt="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Hn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function zt(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=Hn(i);l?e(l):n(Wt,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(Wt,o.target.getBoundingClientRect().bottom)},!0)}var V="#c2185b",Wn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${V};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${V};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${V};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${V};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${V};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${V};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${V};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Re=["n","ne","e","se","s","sw","w","nw"];function K(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Ae=class{constructor(e){_(this,"host");_(this,"root");_(this,"tools");_(this,"tag");_(this,"sel");_(this,"ghosts");_(this,"tbnote");_(this,"view",null);_(this,"bar");_(this,"box");_(this,"grid");_(this,"spots");_(this,"boxWords");_(this,"refused");_(this,"refusedWords");_(this,"noteEl");_(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=Wn;let o=(a,d,g,m="")=>{let h=e.createElement(a);return h.id=d,m&&(h.textContent=m),g.appendChild(h),h};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of Re){let d=o("button",`h-${a}`,i);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,s[a]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(Xt(e,"forward")),this.tools.backward.append(Xt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let w of Object.values(i))w.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,K(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let w of n.others){let T=a.createElement("div");K(T,w),this.ghosts.appendChild(T)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:g,backward:m}=this.tools;g.disabled=!!n.stack&&!n.stack.up,m.disabled=!!n.stack&&!n.stack.down,g.title=g.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",m.title=m.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let w of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])w.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let h=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-h-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let k=i.n.offsetWidth||24,E=e.right-e.left<40||e.bottom-e.top<40?k/2:0,A={w:e.left-E,c:(e.left+e.right)/2,e:e.right+E},C={n:e.top-E,c:(e.top+e.bottom)/2,s:e.bottom+E};for(let w of n.edges??Re){let T=w.includes("w")?A.w:w.includes("e")?A.e:A.c,P=w.includes("n")?C.n:w.includes("s")?C.s:C.c,I=i[w];I.style.display="flex",I.style.left=`${T-k/2}px`,I.style.top=`${P-k/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,K(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");K(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",K(r,o),this.grid.appendChild(r)}e.bar&&K(this.bar,e.bar),e.box&&K(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(K(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function Xt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,a)=>{let d=t.createElementNS(n,"rect");for(let[g,m]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":V}))d.setAttribute(g,String(m));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var zn="[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}";function Xn(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function Kn(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=Xn(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var ve=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function Vn(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ve(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:Vn(t)+(o?` in ${o}`:"")}function Kt(t,e){let n=t.document,o=[];for(let l=ve(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:Kn(t,l)}),!(o.length>12));l=ve(l.parentElement));if(!o.length)return o;let r=ve(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0},o}function Vt(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=zn,t.head.append(i);let s=null,l=(a,d,g)=>{if(a===n.host){n.showTag(null);return}let m=o()?null:ve(a);m!==s&&(s?.removeAttribute("data-mw-hover"),s=m,s?.setAttribute("data-mw-hover","")),n.showTag(m?Ve(m,e.names):null,d,g)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function Yt(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ye={w:160,wMax:480},qt=40,re=12;function je(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((i-r)/N));if(a+re>ee)return;for(let g=0;g<a;g++)s.push([r+g*N,r+(g+1)*N]);let d=(t.cells??[]).map(({id:g,cell:m})=>{let h=o[Math.min(o.length,m.r)-1]??t.ys[0],f=o[Math.min(o.length,m.r+m.h-1)-1]??h,y=Math.max(1,Math.min(a,Math.round((h[0]-r)/N)+1)),k=Math.max(1,Math.min(ee-y+1,Math.round((f[1]-h[0])/N)));return{id:g,cell:{...m,r:y,h:k}}});t.cells=d,t.fine={rows:a,cells:d}}let l=s[s.length-1][1];for(let a=0;a<re;a++)s.push([l+a*N,l+(a+1)*N]);t.ys=s,t.spare=re,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+re*N)}}var H="data-mw-piece";function Z(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var Yn=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function Te(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(H)&&e++;return e}function jn(t){let[e,n]=t.split("/");return{section:e,slot:n}}function Ut(t,e){let n=[];for(let o of t){let r=o.getAttribute(H);if(!r||!r.startsWith(e+"/"))continue;let i=Z(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Ce(t,e,n,o,r){return{slot:jn(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function jt(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let d=[l,l+a];return l+=a+o,d})}function qe(t,e,n,o){let r=Z(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=A=>parseFloat(A)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),g=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),m=s(i.columnGap),h=s(i.rowGap),f=(n.cells??[]).reduce((A,C)=>Math.max(A,C.cell.r+C.cell.h-1),1),y=jt(i.gridTemplateColumns,l,d,m,n.cols??12),k=jt(i.gridTemplateRows,a,g,h,f);for(let A=0;A<2;A++){let C=k[k.length-1][1];k.push([C+h,C+h+qt])}let E=Ce(e,n,o,{...r,bottom:Math.max(r.bottom,k[k.length-1][1])},Te(t));return E.base=r,E.pieces=Ut([...t.children],e).map(({id:A,rect:C})=>({id:A,rect:C})),E.xs=y,E.ys=k,E.cells=n.cells??[],je(E,n,2),E}function Le(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function qn(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=Le(t.rect.left,t.rect.right,e.cols,8),t.ys=Un(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+qt])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,je(t,e,2)}function Un(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(g=>g.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=Le(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let a=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],a+1),g=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);g<=d&&(g=d+8),s.push([d,g])}return s}function Zn(t,e,n,o){let r=Z(t);if(!r)return null;let i=t.hasAttribute("data-mw-canvas-pre"),s=t.ownerDocument.defaultView.getComputedStyle(t),l=E=>parseFloat(E)||0,a=r.left,d=r.right,g=r.top;if(i){a+=l(s.paddingLeft)+l(s.borderLeftWidth),d-=l(s.paddingRight)+l(s.borderRightWidth),g+=l(s.paddingTop)+l(s.borderTopWidth);let E=d-a;E>ge&&(a+=(E-ge)/2,d=a+ge)}let m=n.cols??ae,h=(n.cells??[]).reduce((E,A)=>Math.max(E,A.cell.r+A.cell.h-1),1),f=Math.max(h,Math.ceil((r.bottom-g)/F)),y=(d-a)/m,k=Ce(e,n,o,{left:a,top:g,right:d,bottom:g+f*F},Te(t));if(k.base={...k.rect},k.pieces=[...t.querySelectorAll(`[${H}^="${e}/"]`)].flatMap(E=>{let A=Z(E);return A?[{id:E.getAttribute(H).slice(e.length+1),rect:A}]:[]}),k.xs=Array.from({length:m},(E,A)=>[a+A*y,a+(A+1)*y]),k.ys=Array.from({length:f+re},(E,A)=>[g+A*F,g+(A+1)*F]),k.spare=re,k.fineRows=!0,k.cells=n.cells??[],i){let E=new Map([...t.querySelectorAll(`[${H}^="${e}/"]`)].map(C=>[C.getAttribute(H).slice(e.length+1),C.getAttribute("data-mw-kind")??""])),A=k.pieces.map(({id:C,rect:w})=>{let T=Me.includes(E.get(C)??""),P=Math.max(1,Math.min(m,T?Math.ceil((w.right-w.left+Bt)/y):Math.round((w.right-w.left)/y))),I=Math.max(1,Math.round((w.left-a)/y)+1),X=Math.min(I,Math.max(1,m-Math.round((w.right-w.left)/y)+1)),fe=Math.max(1,Math.min(P,m-X+1)),D=Math.max(1,Math.round((w.top-g)/F)+1),W=(w.bottom-w.top)/F;return{id:C,cell:{c:X,w:fe,r:D,h:Math.max(1,T?Math.ceil(W-.05):Math.round(W))}}});for(let C of t.querySelectorAll(`[${H}^="${e}/"]`)){let w=C.parentElement?.closest(`[${H}^="${e}/"]`),T=A.find(I=>I.id===C.getAttribute(H).slice(e.length+1)),P=w&&A.find(I=>I.id===w.getAttribute(H).slice(e.length+1));T&&P&&(T.cell=Qn(T.cell,P.cell))}k.cells=[...A,...k.cells.filter(C=>!A.some(w=>w.id===C.id))],k.fine={rows:f,cells:A}}return k.rect={...k.rect,bottom:k.ys[k.ys.length-1][1]},k}function Qn(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function Ue(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let i=r.getAttribute("data-mw-canvas"),s=e.slots[i],l=s?.canvas&&Zn(r,i,s,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let h=r.nextSibling;h&&!(h.nodeType===8&&h.data.trim()==="/mw-slot");h=h.nextSibling)h.nodeType===1&&a.push(h);let d=Ut(a,l),g=Yn(d.map(h=>h.rect));if(!g)continue;let m=Ce(l,s,e,g,Te(r));m.pieces=d.map(({id:h,rect:f})=>({id:h,rect:f})),qn(m,s),n.push(m)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&qe(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:Ye.w,g=Math.max(Ye.w,Math.min(Ye.wMax,d)),m=Ce(i,s,e,{left:l.left,top:l.top,right:l.left+g,bottom:l.top+Lt},Te(r));if(s.mode==="flow"&&!s.lined&&s.cols){m.xs=Le(m.rect.left,m.rect.right,s.cols,8),m.ys=[[m.rect.top,m.rect.bottom]],m.cells=[];let h=m.rect;je(m,s,0),m.rect=h}m.empty=!0,n.push(m)}return Jn(n.filter(r=>r.empty)),n}function Jn(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=Le(l.rect.left,l.rect.right,l.xs.length,8))})}}var Zt=["data-mw-piece","data-mw-el"];function eo(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function to(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function no(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!Zt.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||eo(e,r))continue;let i=Zt.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${to(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function oo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function Qt(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=oo(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function Jt(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(no(t)),100)},!0)}var pe=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",_e=(t,e)=>pe(t)===pe(e);function en(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function tn(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>_e(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function Ze(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:en(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?en(n,n.parent(o)):null};case"tab":return{selected:tn(n,o,1)};case"shiftTab":return{selected:tn(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var Qe=-2,ro=1500,io=4;function so(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),i=n.mode==="edit",s=new Ae(o),l=!1,a=Ht(o),d=new ke({scene:()=>a.without(()=>Ue(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(D(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),Pe())}}),g=()=>d.state==="dragging";d.listen(t),Yt(o,c=>r({t:"key",...c})),zt(o,c=>r({t:"go",page:c}),(c,u)=>s.note(c,u));let m=Vt(o,n,s,g),h=null,f=null,y=null,k=dt(o,()=>f),E=c=>c?.closest("[data-mw-piece]")??null,A=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,C=c=>Ve(c,n.names),w=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],T=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&w(u)?.movable?u:null},P=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&w(u)?.movable===!1},I=(c,u)=>{let p=w(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},X=c=>{let u=T(c);if(!u)return null;let p=G(E(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=Z(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...S?{self:[S]}:{}}}},fe=(c=!1)=>{if(!h||!f){r({t:"select",ref:null,chain:[]});return}let u=Kt(t,f);if(!u.length)return;let p=G(E(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:h,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function D(c,u=!0){let p=c?j(c):null,b=!_e(p,h)||c!==f;h=p,f=c,s.toggleMenu(!1),Pe(),u&&b&&fe()}function W(c){let u=Ze({selected:h},c,k).selected;if(!u)return D(null);let p=J(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;D(b??le(t,p))}function Pe(){if(g())return;let c=f&&f.isConnected?O(f):null;if(!f||!c){s.showSelection(null);return}let u=U(f);if(u){let v=i&&!!n.page;s.showSelection(c,{name:me(u).replace(/^The /,""),chain:[],move:v,remove:v&&Q(u),addBox:v,handles:v,edges:["e","w","s"],sizing:v,layers:!1,copy:!1,others:[],ref:pe(h)});return}let p=E(f),b=p===f,S=b?null:T(f),x=!b&&P(f),R=J(o,j(f)).filter(v=>v!==f).map(O).filter(v=>!!v),M=[];for(let v=q(f);v&&M.length<12;v=q(v))!he(v)&&O(v)&&M.push(C(v));let L=[];x?L.push("Moves with the words around it"):p&&!b&&!S&&L.push(`Moves the ${C(p)}`),R.length&&L.push(`Changes every one (${R.length+1})`),s.showSelection(c,{name:C(f),chain:M,move:i&&!x&&(S?!!X(f):!!p&&!!$e(p,c.left,c.top)),remove:i&&!x&&(!!S||!!p),handles:i&&b&&!!et(p,"se"),layers:i&&!S&&!!p&&(!!A(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:nn(p)}:{},copy:i&&!S&&!!p,...L.length?{note:L.join(" \\xB7 ")}:{},others:R,ref:pe(h)})}let nn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=M=>["plate","namepanel"].includes(M.getAttribute("data-mw-kind")??""),S=M=>parseInt(t.getComputedStyle(M).zIndex,10)||0,x=c.getBoundingClientRect(),R=M=>p.hasAttribute("data-mw-canvas")?M.closest("[data-mw-canvas]")===p:M.parentElement===p;for(let M of p.querySelectorAll("[data-mw-piece]")){if(M===c||!R(M)||M.contains(c)||c.contains(M)||b(M)!==b(c))continue;let L=M.getBoundingClientRect();if(L.width<=0||L.height<=0||L.right<=x.left||L.left>=x.right||L.bottom<=x.top||L.top>=x.bottom)continue;let v=!!(c.compareDocumentPosition(M)&Node.DOCUMENT_POSITION_FOLLOWING);S(M)>S(c)||S(M)===S(c)&&v?u.up=!0:u.down=!0}return u},Je=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=A(c);return S?qe(S,b,p,n):Ue(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(R=>R.id===u.id))??null},$e=(c,u,p)=>{let b=G(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,R=Z(c),M={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!be.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...R?{self:[R]}:{}}};b.id.startsWith("el:")&&w(b.id.slice(3))&&(M.info.el=I(b.id.slice(3),S.template));let L=S.cells?.some($=>$.id===b.id)?Je(c,b,S):null,v=L?.cells?.find($=>$.id===b.id)?.cell;return v&&L?.xs&&L.ys&&(M.info.size={w:v.w,h:v.h},M.info.cells=ue(L.xs,L.ys,v),M.info.grab=[Math.max(0,Math.min(v.w-1,de(L.xs,u)-v.c)),Math.max(0,Math.min(v.h-1,de(L.ys,p)-v.r))]),M},et=(c,u)=>{let p=G(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(M=>M.id===p.id)?Je(c,p,b):null,x=S?.cells?.find(M=>M.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let R={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(R,on(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),R},on=(c,u,p,b,S,x)=>{let R={},M=S.length?S[0][1]-S[0][0]:0,L=Gt(c);if(M>0&&L>0&&(R.least=Math.max(1,Math.ceil(L/M))),x){let v=b.filter($=>$.id!==u&&$.cell.c>=p.c&&$.cell.r>=p.r&&$.cell.c+$.cell.w<=p.c+p.w&&$.cell.r+$.cell.h<=p.r+p.h).map($=>$.cell);if(v.length){let $=Math.min(...v.map(z=>z.c)),se=Math.min(...v.map(z=>z.r));R.hold={c:$,r:se,w:Math.max(...v.map(z=>z.c+z.w))-$,h:Math.max(...v.map(z=>z.r+z.h))-se}}}return R},tt=(c,u)=>{let p=U(f);return!!p&&!!n.page&&Y(u,gt(o,p,n.page,n.nav??"bar"),c)},Y=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},nt=()=>{if(P(f))return;let c=U(f);if(c){i&&Q(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=T(f);if(i&&u&&E(f)!==f){r({t:"hideEl",el:u}),D(null,!1);return}let p=G(E(f)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),D(null,!1))};if(i){let{move:c,trash:u,handles:p}=s.tools;c.addEventListener("pointerdown",x=>{let R=E(f);x.button===0&&(P(f)||tt(c,x)||(f&&T(f)?Y(x,X(f),c):R&&Y(x,$e(R,x.clientX,x.clientY),c)))});for(let x of Re)p[x].addEventListener("pointerdown",R=>{let M=E(f),L=U(f);R.button===0&&L&&n.page&&(x==="e"||x==="w"||x==="s")?Y(R,bt(o,L,x,n.page),p[x]):R.button===0&&M&&M===f&&Y(R,et(M,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",R=>d.lost(R.pointerId));u.addEventListener("click",()=>nt());let b=x=>{let R=U(f);R&&n.page&&r({t:"page",edit:xt(n.page,R,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=U(f),R=n.page,M=x&&R&&Object.keys(R.regions).find(L=>R.regions[L].includes(x));M&&r({t:"page",edit:{t:"addBox",region:M,index:R.regions[M].indexOf(x)+1}})});let S=x=>{let R=G(E(f)?.getAttribute("data-mw-piece")??null);R&&r({t:"layer",piece:R,to:x})};s.tools.copy.addEventListener("click",()=>ot()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let R=Be(x.target);if(!R)return;let M=f&&(f===R||f.contains(R));if(M&&P(f))return;if(f===R&&tt(null,x)){y=null;return}if(M&&T(f)){y=null,Y(x,X(f),null);return}let L=M?E(f):null,v=L??E(R);v&&(y=L?null:v,Y(x,$e(v,x.clientX,x.clientY),null)||(y=null))},!0)}let Ie={x:0,y:0};o.addEventListener("pointerdown",c=>Ie={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===s.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-Ie.x,c.clientY-Ie.y)>io)return;let u=Be(c.target);if(!u)return W({t:"background"});let p=Ze({selected:h},{t:"click",target:j(u)},k).selected,b=u;for(;b&&p&&!_e(j(b),p);)b=q(b);D(p?b:null)},!0);let{name:rn,parent:sn,settings:ln,menu:an}=s.tools;rn.addEventListener("click",()=>s.toggleMenu()),sn.addEventListener("click",()=>W({t:"escape"})),ln.addEventListener("click",()=>fe(!0)),an.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=q(p),p&&!he(p)&&O(p)&&b++;p&&D(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&h)W({t:"escape"});else if(u==="Tab"&&h)W({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&h)W({t:"enter"});else if((u==="Delete"||u==="Backspace")&&h&&i)nt();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&h&&i)ot();else if(u.startsWith("Arrow")&&h&&i)cn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function ot(){let c=G(E(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function cn(c,u){let p=E(f),b=G(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find($=>$.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let R=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,M=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let $=x.w+R,se=x.h+M;$>=1&&se>=1&&x.c+$-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:$,h:se});return}let L=x.c+R,v=x.r+M;L<1||v<1||L+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:L,r:v}}})}let Oe=0,rt=()=>{Oe||(Oe=t.requestAnimationFrame(()=>{Oe=0,d.state==="idle"&&Pe()}))};t.addEventListener("scroll",rt,!0),t.addEventListener("resize",rt),o.addEventListener("pointermove",c=>m.hover(c.target,c.clientX,c.clientY),!0);let ie=null,dn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=vt(c.data,n.gen);if(u){if(u.t==="select")D(u.ref?le(t,J(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")W({t:"escape"});else if(u.t==="find")r({t:"found",count:Nt(o,u.hex,u.kind)});else if(u.t==="armAdd")ie=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")ie=null,d.cancel();else if(d.state==="idle"&&ie&&u.phase==="move"){let p=dn(ie);p&&d.press(Qe,u.x,u.y,p,!0)}else u.phase==="move"?d.move(Qe,u.x,u.y):(ie=null,d.release(Qe,u.x,u.y))}}),Jt(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,ro))])).then(()=>{if(Qt(o,n.scroll),n.selected){let c=le(t,J(o,n.selected));c&&O(c)?D(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>lo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),i)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Ft(c,u,Me);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function lo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}so(window);})();\n'),m),va(),t.textContent=""}catch(o){console.error(o),Dm("The preview didn't load. Please refresh the page and try again.")}Nm?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===G.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(!G.extra&&o.dataset.themePick===G.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===G.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===G.width))}var zm={desktop:1280,tablet:768,phone:375};function va(){let e=he("pv-fit"),t=he("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),s=G.width==="desktop"?Math.max(r,zm.desktop):zm[G.width],i=r<s,a=i&&!G.zoom?r/s:1,l=Math.round(innerHeight*(ya.matches?.42:.8));for(let c of en.all())c.style.width=`${s}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(r,s*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",i&&G.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(G.zoom)),t.textContent=G.zoom?"Fit to screen":"Zoom in"}var Fm,Qb=()=>{clearTimeout(Fm),Fm=setTimeout(()=>{Do()},180)};async function ew(){let[e,t,o,n]=await Promise.all([vn("specs.json"),vn("parts.json"),vn("fonts.json"),vn("library.json")]);jt=n,zr=e,en=new ma(he("pv-fit"),he("pv-frame"),Hb,_m);let r=he("pv-spec");for(let v of e)r.append(Object.assign(document.createElement("option"),{value:v.id,textContent:v.name}));e.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(he("pv-base"),{hidden:!1,textContent:e[0].name})),G.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(G.theme="dark");let s=rm(he("pv-tune"),{parts:t,lib:jt,dispatch(v){Vo=null;let b=ho().dispatch(v);return b.ok&&b.notes.length&&At(b.notes.join(". ")+"."),b},fonts:o.groups,spec:Ho,theme:()=>{let v=Ho().tokens.themes;return v[G.theme]||(G.theme=v.light?"light":"dark"),G.theme},extra:()=>G.extra,viewExtra(v){G.extra=v,s.redraw(),Do()},change(v,b){Vo=null,ho().look("panel",v),b?s.redraw():s.refresh(),Qb()},fieldRoles:()=>$c,picked:()=>G.selected,splitParts:v=>Vb(v).map(b=>no[b]),splitPiece:v=>{let b=jm(v);if(!b)return;Fr();let A=ho().dispatch({t:"split",piece:b});A.ok||(At(A.reason),s.redraw())},selectPiece(v){en.post({t:"select",ref:{piece:v}})},pick(v){if(!v){Fr(),en.post({t:"select",ref:null}),s.redraw();return}let b=G.selected;if(b?.address===v){s.redraw();return}let A=b?b.parents.findIndex(B=>B.address===v):-1;b&&A>=0?G.selected={address:v,name:b.parents[A].name,parents:b.parents.slice(A+1),now:{...b.now,padX:0,padY:0,radius:0,color:"",background:""},seen:b.parents[A].seen,phone:b.phone}:G.selected={address:v,name:Um(v),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:G.width==="phone"},G.selectedRef={address:v},en.post({t:"select",ref:{address:v}}),s.redraw()},showColor(v,b){Vo={hex:v,kind:b,pages:["index","topic","profile","forum","members"].filter(A=>A!==G.page)},_m()},showPage(v){G.page!==v&&(G.page=v,G.scroll=null,Do())},reset(){vc()}});ka=()=>s.redraw(),Nm=new ga(he("pv-add"),he("pv-drawer"),{spec:Ho,lib:()=>jt,page:()=>G.page,phone:()=>G.width==="phone"||ya.matches,stage:()=>en,componentName:(v,b)=>v==="wrapper"?"Header and menu":Wm[v.split(":")[1]??""]??ac[b],arm:(v,b)=>Ir=v?{entry:v,...b?{block:b}:{}}:null}),vc=()=>{let v=Re.spec??(zr.find(b=>b.id===G.spec)??zr[0]).spec;ho().load(v),ba()},he("pv-back").addEventListener("click",()=>vc()),addEventListener("keydown",v=>{v.key==="Escape"&&G.selected&&!v.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&en.post({t:"step",key:"Escape"})});let i=()=>s.redraw();Re.member=await xm();let a=new URLSearchParams(location.search).get("skin"),l=$m();if(Re.member){await Ec().catch(()=>{});let v=a??l?.savedId;if(v&&Re.list.some(b=>b.id===v)){await Tm(v,i);let b=l&&l.savedId===v?kc(l.spec):null;l&&b&&(ho().load(b),he("pv-name").value=l.name,At("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!Re.id&&l&&!l.savedId&&zr.some(v=>v.id===l.base)?kc(l.spec):null;l&&c&&(G.spec=l.base,r.value=l.base,ho().load(c,!0),he("pv-name").value=l.name,At(Re.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),xa(),he("pv-name").addEventListener("input",Cc),he("pv-save").addEventListener("click",()=>{Rm(!1)}),he("pv-save-new").addEventListener("click",()=>{Rm(!0)}),he("pv-saved").addEventListener("change",v=>{let b=v.target.value;b&&Tm(b,i)}),he("pv-delete").addEventListener("click",async()=>{let v=he("pv-name").value||"this skin";if(!(!Re.id||!confirm(`Delete ${v}? This can't be undone.`))){try{await Em(Re.id),Re.id="",Re.spec=null,history.replaceState(null,"",location.pathname),await Ec(),Cc(),At(`Deleted ${v}. What's on screen stays until you leave or press Undo all changes.`)}catch(b){At(b.message)}xa()}}),he("pv-zoom").addEventListener("click",()=>{G.zoom=!G.zoom,va()}),new ResizeObserver(()=>va()).observe(he("pv-fit").parentElement);let p=()=>va();ya.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=he("pv-a11y-btn"),f=he("pv-a11y-menu");for(let v of f.querySelectorAll("input[data-a11y]")){let b=v.dataset.a11y;v.checked=!!u[b],document.body.classList.toggle(`pv-${b}`,v.checked),v.addEventListener("change",()=>{u[b]=v.checked,document.body.classList.toggle(`pv-${b}`,v.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let m=v=>{f.hidden=!v,h.setAttribute("aria-expanded",String(v))};h.addEventListener("click",()=>{m(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",v=>{v.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",v=>{!f.hidden&&!v.target.closest?.(".pv-a11y")&&m(!1)});let x="musewith-preview-tips";try{he("pv-tips").hidden=localStorage.getItem(x)==="seen"}catch{he("pv-tips").hidden=!1}he("pv-tips-ok").addEventListener("click",()=>{he("pv-tips").hidden=!0;try{localStorage.setItem(x,"seen")}catch{}});let g=v=>v?ho().undo():ho().redo();he("pv-undo").addEventListener("click",()=>g(!0)),he("pv-redo").addEventListener("click",()=>g(!1));let y=v=>{if(!(v.ctrlKey||v.metaKey))return!1;let b=v.key.toLowerCase();if(b==="z")g(!v.shiftKey);else if(b==="y")g(!1);else return!1;return!0};addEventListener("keydown",v=>{let b=v.target;b&&(b.closest("input, textarea, [contenteditable]")||b.tagName==="WA-INPUT")||y(v)&&v.preventDefault()}),Bm=y,Ac(),Hm=()=>{if(s.redraw(),he("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let v=document.querySelector(".tune-inspect h3");v&&(v.tabIndex=-1,v.focus())}},r.addEventListener("change",()=>{G.spec=r.value,G.scroll=null,s.redraw(),Do()}),document.addEventListener("click",v=>{let b=v.target.closest(".pv-tools button, .pv-framebar button");if(b){if(b.dataset.page)G.page=b.dataset.page,G.scroll=null;else if(b.dataset.themePick)G.theme=b.dataset.themePick,G.extra=null;else if(b.dataset.viewer)G.viewer=b.dataset.viewer;else if(b.dataset.width)G.width=b.dataset.width,G.zoom=!1;else return;s.redraw(),Do()}}),await Do(),s.redraw()}ew().catch(e=>{console.error(e),Dm("The builder didn't load. Please refresh the page and try again.")});})();
