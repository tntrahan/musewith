"use strict";(()=>{var Sn=["top","under","left","right","bottom"],jr=["header","navigation","crumbs"];var al=e=>e&&"side"in e?"side":"bar",er={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},No={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"};function ws(e,t){return e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function Wr(e,t){let o={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(o.top=["header"],o[t.side==="right"?"right":"left"]=["navigation"]):o.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:o}}function tr(e,t){let o=[];for(let n of jr){let r=Sn.filter(i=>e.regions[i].includes(n));r.length!==1?o.push(`${No[n]} must sit in exactly one region`):ws(n,t).includes(r[0])||o.push(`${No[n]} can't go in ${er[r[0]]}`)}for(let n of Sn)new Set(e.regions[n]).size!==e.regions[n].length&&o.push(`A container shows twice in ${er[n]}`);for(let[n,r]of Object.entries(e.sizes??{}))typeof r?.width=="object"&&(r.width.px<200||r.width.px>2e3)&&o.push(`${No[n]}: width runs 200 to 2000 px`),r?.minHeight!==void 0&&(r.minHeight<0||r.minHeight>800)&&o.push(`${No[n]}: height runs 0 to 800 px`);for(let n of["left","right"]){let r=e.sideWidth?.[n];r!==void 0&&(r<140||r>480)&&o.push(`The ${n} side runs 140 to 480 px wide`)}return o}function ll(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }');for(let[o,n]of Object.entries(e.sizes??{})){let r=[];n.width==="full"?r.push("width: 100%","max-width: none"):n.width&&r.push("width: 100%",`max-width: min(100%, ${n.width.px}px)`,"box-sizing: border-box"),n.align&&r.push(`margin-left: ${n.align==="start"?"0":"auto"}`,`margin-right: ${n.align==="end"?"0":"auto"}`),n.minHeight&&r.push(`min-height: ${n.minHeight}px`),r.length&&t.push(`.mw-c-${o} { ${r.map(i=>`${i} !important`).join("; ")}; }`)}for(let o of["left","right"]){let n=e.sideWidth?.[o];n&&t.push(`@media (min-width: 601px) { .mwz-${o} { width: ${n}px; } .mw-navigation-side-${o} { --sidebar-width: ${n}px; --rail-width: ${n}px; } }`)}return t.join(`
`)}function Ur(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(o,n,r="")=>/\sclass=(["'])/.test(r)?`<${n}${r.replace(/\sclass=(["'])/,(i,s)=>` class=${s}mw-c-${t} `)}>`:`<${n} class="mw-c-${t}"${r}>`)}var Ie=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],cl={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},dl={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},pl={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},qr=["topLeft","topRight","bottomRight","bottomLeft"],ul={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},hl=120,ml={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},fl={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},gl={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},bl={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},wl={top:"Top",center:"Center",bottom:"Bottom"};var vl={both:"Icons and words",icons:"Icons only"},yl={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},vs=[14,32];function xl(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Bo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Gr=Object.keys(Bo),ys={words:"Words",emoji:"Emoji",both:"Emoji and words"},kl=30;function Kr(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var Ut={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Xr={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},so=["fact","link","text"],Sl={pill:"Pill",box:"Box",line:"Plain line"},Cl={pill:"Pill",button:"Button",text:"Plain text link"},Ph=40,Ll=999;function Cn(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var Zr=400;function Ln(e){return e.trim().length>0&&e.length<=Zr&&!/[<>]/.test(e)}function qt(e){return e.trim().length>0&&e.length<=Ph&&!/[<>]/.test(e)}var mt=24,El=5;var $l=["blur","field","image","color","gradient","group"],Al={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},Ml={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Tl={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},Rl=["image","color","gradient"];var $t=24,En=10,De=24,$n=64,Yr=400,zt=["start","center","end"];var xs=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var Jr={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},_l={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},Ol={left:"Left",center:"Center",right:"Right",justify:"Both edges"},Pl={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},zl={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},Il={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Fl=4,Nl={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},Bl={bottom:"Bottom",top:"Top",both:"Top and bottom"},ks=[4,48],Dl={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"},Hl=["all","top","right","bottom","left"],or=[12,120],Vl={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},nr=[24,1200],jl={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Ss=80,Wl=12,Ul=200;var Do={cols:12,gapX:8,gapY:6,place:{}},Qr=(e,t,o,n)=>{let r=Math.round(Number(e));return Number.isFinite(r)?Math.max(t,Math.min(o,r)):n},ql=e=>zt.includes(e)?e:void 0;function ei(e,t){if(!e)return null;let o=Qr(e.c,1,t,0);if(!o)return null;let n={c:o,w:Qr(e.w,1,t-o+1,1),r:Qr(e.r,1,De,1),h:Qr(e.h,1,De,1)},r=ql(e.x),i=ql(e.y);return r&&(n.x=r),i&&(n.y=i),n}var Ho=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,rr=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function ti(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${Ih(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var zh=40;function Ih(e){if(e.fill)return"";let t=rr(e.cells),o=new Set;for(let i of e.cells)for(let s=i.r;s<i.r+i.h;s++)o.add(s);let n=[],r=!1;for(let i=1;i<=t;i++)o.has(i)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(zh,e.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function oi(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Cs(e,t,o=12){let n={};if(t==="column")e.forEach((i,s)=>n[i]={c:1,w:o,r:s+1,h:1});else for(let i=0,s=1;i<e.length;i+=o,s++){let a=e.slice(i,i+o),l=Math.floor(o/a.length),c=1;a.forEach((d,p)=>{let u=p===a.length-1?o-c+1:l;n[d]={c,w:u,r:s,h:1},c+=u})}let r=Object.values(n).reduce((i,s)=>Math.max(i,s.r+s.h-1),1);return{cols:o,rows:r,cells:n}}function Gl(e,t,o,n=[]){let r=e[t];return r?r.fits.includes(o):n.includes(o)}var Ls=/^[a-z][a-z0-9-]{0,31}$/,ar=/^c\d+$/,Fh=19,ao=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,Nh=e=>ao.exec(e)?.[1]??e,ni=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Me=e=>e.startsWith("el:")&&ni.test(e.slice(3)),ir="el",Gt=(e,t)=>`slot:${e}/${t}`;var jo=e=>e.pieces.filter(t=>!t.hidden),lo=e=>e.pieces.filter(t=>t.hidden),Bh=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:jo(e)}:e,Ue=e=>typeof e=="string"?e:e.kind,_e=e=>typeof e=="string",Dh=e=>so.includes(e),At=(e,t)=>t.block??e.blocks[Ue(t.entry)];function Es(e,t,o){let n=Ue(o.entry),r=At(t,o);if(!r)return`does not take "${n}"`;if(!e.scope)return t.kinds.includes(n)&&!o.block?null:`does not take "${n}"`;let i=e.scope[r];return i?i.kind!==n?`block "${r}" is not a ${n}`:Gl(e.scope,r,t.template)?null:`"${n}" cannot go in ${t.template}`:`has no block "${r}"`}function Wo(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var Lo=(e,t)=>e.r-t.r||e.c-t.c,Hh=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function An(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function ri(e,t,o,n=r=>r.cell){let r=[],i=[];e.forEach((s,a)=>{let l=n(s,a),c=ei(l!==void 0?l:o[Ue(s.entry)],t);c&&!r.some(d=>Ho(d.cell,c))?r.push({...s,cell:c}):i.push(s)});for(let s of i){let a=Hh(r.map(l=>l.cell))+1;a>De||r.push({...s,cell:{c:1,w:t,r:a,h:1}})}return r.sort((s,a)=>Lo(s.cell,a.cell))}function lr(e,t){let o=jo(e).map(({cell:p,layer:u,...m})=>m),n=lo(e).map(({cell:p,layer:u,...m})=>m);if(t.grid)return{pieces:[...ri(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:An(t.grid)};let r=t.layout??Cs(t.default,t.axis),i=o.filter(p=>_e(p.entry)).map(p=>p.id),s=t.default.filter(p=>i.includes(p)),l=i.every((p,u)=>p===s[u]&&r.cells[p])?r:Cs(o.map(p=>p.id),t.axis,r.cols),c=o.reduce((p,u)=>l.cells[u.id]?Math.max(p,l.cells[u.id].r+l.cells[u.id].h-1):p,0),d=o.map(p=>({...p,cell:{...l.cells[p.id]??{c:1,w:r.cols,r:++c,h:1}}}));return d.sort((p,u)=>Lo(p.cell,u.cell)),{pieces:[...d,...n],grid:{...An(Do),cols:r.cols}}}function Kt(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:ri(t,e.grid.cols,e.grid.place,()=>{}),grid:An(e.grid)}:{pieces:t}}function Uo(e,t,o,n){let r=e.parts[t];return(r&&e.layout?.boxes[Gt(r.part,n)])??Kt(o)}function Vh(e,t){let o=e.parts[t],n={};if(!o)return n;let r=`slot:${o.part}/`;for(let[i,s]of Object.entries(e.layout?.boxes??{}))i.startsWith(r)&&(n[i.slice(r.length)]=s);return n}function Mn(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(Vh(e,t)).map(([r,i])=>[r,Bh(i)]));return Object.keys(n).length?{...o,slots:n}:o}function sr(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],!Object.keys(e.layout.boxes).length&&!e.layout.page&&delete e.layout)}function ii(e){let t=new Set(Object.values(e.parts).map(n=>n?.part)),o=n=>{let r=/^([\w-]+\.[\w-]+)\//.exec(n)?.[1];return!!r&&!t.has(r)};for(let n of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(n);if(r&&!t.has(r[1])||n.startsWith("el:")&&o(n.slice(3))){sr(e,n,null);continue}let i=e.layout.boxes[n];i.pieces.some(s=>Me(s.id)&&o(s.id.slice(3)))&&sr(e,n,{...i,pieces:i.pieces.filter(s=>!(Me(s.id)&&o(s.id.slice(3))))})}}function dt(e,t){let o=new Map;for(let n of Ie){let r=e.parts[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=Wo(n,a.template),c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:Uo(e,n,a,s)}),o.set(l,c)}}return o}function jh(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function si(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}function ai(e,t){let o=new Set(e.map(n=>n.id));if(!o.has(t))return t;for(let n=2;n<=Fh;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return null}var qo=e=>e.flatMap(t=>t.arrangement.pieces),Wh=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],li=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function Uh(e,t,o){let n=o.split("@")[0],r=n.replace(/~\d{1,2}$/,""),i=/~(\d{1,2})$/.exec(n)?.[1];for(let[,s]of dt(e,t))for(let{def:a,arrangement:l}of s)for(let c of l.pieces)if(At(a,c)===r&&(i?c.id.endsWith(`~${i}`):!ao.test(c.id)))return a.template;return null}function $s(e,t,o,n,r,i){let s=li(t,o);if(!s)return`has no element ${o}`;if(!s.movable)return"stays where it is";if(!s.fits.includes(i.template))return`cannot go in ${i.template}`;let a=s.home??Uh(e,t,o);return a&&!Wh(a).includes(i.template)?`stays in ${a}`:s.inner?.includes(`${n}/${r}`)||s.home===null&&s.inner?.includes(r)?"cannot move inside itself":s.stay&&!s.stay.includes(`${n}/${r}`)?"is read by a script where it is":null}function As(e,t){for(let[o,n]of Object.entries(e.layout?.boxes??{})){let r=n.pieces.find(i=>i.id===`el:${t}`);if(r)return{key:o,piece:r}}return null}function ci(e,t,o){let n=[],r=new Map;for(let a of Ie){let l=e.parts[a];if(!l)continue;let c=t.parts[l.part];if(!c){n.push(`${a}: unknown part ${l.part}`);continue}c.section!==a&&n.push(`${a}: ${l.part} is a ${c.section} part`),r.set(l.part,a)}for(let a of Object.keys(e.layout?.boxes??{})){if(a.startsWith("el:")){Me(a)||n.push(`unknown box "${a}"`);continue}let l=/^slot:([^/]+)\/([\w-]+)$/.exec(a);l?r.has(l[1])?t.parts[l[1]]?.slots[l[2]]||n.push(`${l[1]} has no slot "${l[2]}"`):n.push(`box "${a}": ${l[1]} is not picked`):n.push(`unknown box "${a}"`)}for(let[a,l]of dt(e,t))o&&!o.has(a)||n.push(...qh(a,l,t));let i=new Set;for(let[a,l]of Object.entries(e.layout?.boxes??{})){let c=/^slot:([^/]+)\/([\w-]+)$/.exec(a);for(let d of l.pieces){if(!Me(d.id))continue;i.has(d.id)&&n.push(`"${d.id}" sits in two boxes`),i.add(d.id);let p=c?t.parts[c[1]]?.slots[c[2]]:void 0;if(c&&p&&t.elements){let u=$s(e,t,d.id.slice(3),c[1],c[2],p);u&&n.push(`${a}: ${d.id} ${u}`)}!c&&!d.hidden&&n.push(`${a}: elements only rest hidden here`)}}let s=e.layout?.page;return s&&n.push(...tr(s,Vo(e,t))),n}function Vo(e,t){let o=e.parts.navigation;return o&&t.parts[o.part]?.options?.includes("side")?"side":"bar"}function Kl(e,t){let o=e.layout?.page;if(!o||!tr(o,Vo(e,t)).length)return;let n=e.parts.navigation?.modifiers??{};o.regions=Wr(Vo(e,t),{place:n.place,side:n.side}).regions}function qh(e,t,o){let n=[],r=jh(t),i=new Map,s=new Set;for(let{section:a,slot:l,def:c,arrangement:d}of t){let p=`${a}/${l}`,u=d.pieces;u.length>mt&&n.push(`${p}: more than ${mt} pieces`);let m=new Set;for(let h of u){let f=Ue(h.entry);if(Me(h.id)||f===ir){(!Me(h.id)||f!==ir)&&n.push(`${p}: element piece "${h.id}" is malformed`),m.has(h.id)&&n.push(`${p}: id "${h.id}" is used twice`),m.add(h.id);continue}let C=Es(o,c,h);C&&n.push(`${p}: ${C}`),h.block&&h.block===c.blocks[f]&&n.push(`${p}: "${h.id}" names the block it has anyway`),_e(h.entry)?(Dh(f)&&n.push(`${p}: "${f}" needs its settings`),(Nh(h.id)!==f||!(Ls.test(h.id)||ao.test(h.id)))&&n.push(`${p}: piece "${f}" has id "${h.id}"`),h.id!==f&&o.scope?.[At(c,h)??""]?.copyable===!1&&n.push(`${p}: "${f}" cannot be copied`),i.set(h.id,(i.get(h.id)??0)+1)):(ar.test(h.id)||n.push(`${p}: buyer-made piece has id "${h.id}"`),s.has(h.id)&&n.push(`${e}: id "${h.id}" is used twice`),s.add(h.id),h.settings&&n.push(`${p}: "${h.id}" takes no settings`)),m.has(h.id)&&n.push(`${p}: id "${h.id}" is used twice`),m.add(h.id)}if(d.grid){let h=d.grid;h.cols>=1&&h.cols<=$t||n.push(`${p}: ${h.cols} columns`),h.rows!==void 0&&!(h.rows>=1&&h.rows<=De)&&n.push(`${p}: ${h.rows} rows`),h.gapX>=0&&h.gapX<=$n&&h.gapY>=0&&h.gapY<=$n||n.push(`${p}: gaps out of range`),h.rowMin>=0&&h.rowMin<=Yr||n.push(`${p}: row height out of range`),d.lined&&n.push(`${p}: a grid cannot be lined up`);let f=jo(d);f.forEach((v,E)=>{let k=v.cell;if(!k)return n.push(`${p}: "${v.id}" has no cell`);(k.c<1||k.w<1||k.c+k.w-1>h.cols||k.r<1||k.h<1||k.r+k.h-1>De)&&n.push(`${p}: "${v.id}" sits outside the grid`);let w=f[E-1]?.cell;w&&Lo(w,k)>0&&n.push(`${p}: pieces are not in reading order`)});for(let v of lo(d)){let E=v.cell;E&&(E.c<1||E.w<1||E.c+E.w-1>h.cols||E.r<1||E.h<1||E.r+E.h-1>De)&&n.push(`${p}: "${v.id}" sits outside the grid`)}for(let v of d.pieces)v.layer!==void 0&&!(Number.isInteger(v.layer)&&Math.abs(v.layer)<=En)&&n.push(`${p}: "${v.id}" has layer ${v.layer}`);let C=d.pieces.findIndex(v=>v.hidden);C>=0&&d.pieces.slice(C).some(v=>!v.hidden)&&n.push(`${p}: hidden pieces come last`)}else{for(let h of d.pieces)h.cell&&n.push(`${p}: "${h.id}" has a cell in a flow spot`);for(let h of d.pieces)h.layer!==void 0&&n.push(`${p}: "${h.id}" has a layer in a flow spot`)}}for(let[a,l]of i)l>Math.max(1,r.get(a)??0)&&n.push(`${e}: "${a}" shows ${l} times`);return n}var cr=class extends Error{},Xl=(e,t)=>Vo(e,t);function di(e,t){if(e.layout?.page)return e.layout.page;let o=e.parts.navigation?.modifiers??{};return Wr(Xl(e,t),{place:o.place,side:o.side})}var Gh=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Kh(e,t,o){o.sizes&&!Object.keys(o.sizes).length&&delete o.sizes,o.sideWidth&&!Object.keys(o.sideWidth).length&&delete o.sideWidth;let{page:n,...r}=e.layout??{boxes:{}},i={...e,layout:r};if(!o.sizes&&!o.sideWidth&&Gh(o.regions,di(i,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=o}function Zl(e,t,o,n){let r=Xl(e,o),i=structuredClone(di(e,o));switch(t.t){case"region":{if(!ws(t.container,r).includes(t.region))throw new cr(`${No[t.container]} can't go in ${er[t.region]}`);for(let l of Sn)i.regions[l]=i.regions[l].filter(c=>c!==t.container);let a=i.regions[t.region];if(a.splice(Math.max(0,Math.min(t.index,a.length)),0,t.container),t.container==="navigation"&&r==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}n.push(`${No[t.container]} moved to ${er[t.region]}`);break}case"size":{let a={...i.sizes??{}};t.size&&Object.keys(t.size).length?a[t.container]=t.size:delete a[t.container],i.sizes=a;break}case"sideWidth":{let a={...i.sideWidth??{}};t.px===null?delete a[t.side]:a[t.side]=Math.round(t.px),i.sideWidth=a;break}}let s=tr(i,r);if(s.length)throw new cr(s[0]);Kh(e,o,i)}var Yl=e=>e instanceof cr;function pi(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Tn(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Ms(e){let{r:t,g:o,b:n}=pi(e);return .2126*Tn(t)+.7152*Tn(o)+.0722*Tn(n)}function qe(e,t){let o=Ms(e),n=Ms(t),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function Rn(e){let{r:t,g:o,b:n}=pi(e),r=Tn(t),i=Tn(o),s=Tn(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,d=h=>h>.008856?Math.cbrt(h):7.787*h+16/116,p=d(a),u=d(l),m=d(c);return{l:116*u-16,a:500*(p-u),b:200*(u-m)}}function Jl({r:e,g:t,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function Eo(e,t,o){let n=pi(e),r=pi(t);return Jl({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function _n(e,t,o=4.5){let r=t.every(i=>Ms(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=Eo(e,r,i/100);if(t.every(a=>qe(s,a)>=o))return s}return r}function Go(e,t,o,n=4.5){for(let r=0;r<=100;r++){let i=Eo(e,o,r/100);if(t.every(s=>qe(i,s)>=n))return i}return null}function ui(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,i=r(o)*.95047,s=r(t),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,d,p]=l.map(u=>{let m=Math.max(0,Math.min(1,u));return 255*(m<=.0031308?12.92*m:1.055*m**(1/2.4)-.055)});return Jl({r:c,g:d,b:p})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ql=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ec=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var hi=globalThis,mi=hi.ShadowRoot&&(hi.ShadyCSS===void 0||hi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ts=Symbol(),tc=new WeakMap,dr=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==Ts)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(mi&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=tc.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&tc.set(o,t))}return t}toString(){return this.cssText}},oc=e=>new dr(typeof e=="string"?e:e+"",void 0,Ts),se=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[i+1],e[0]);return new dr(o,e,Ts)},nc=(e,t)=>{if(mi)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),r=hi.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,e.appendChild(n)}},Rs=mi?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return oc(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Xh,defineProperty:Zh,getOwnPropertyDescriptor:Yh,getOwnPropertyNames:Jh,getOwnPropertySymbols:Qh,getPrototypeOf:em}=Object,fi=globalThis,rc=fi.trustedTypes,tm=rc?rc.emptyScript:"",om=fi.reactiveElementPolyfillSupport,pr=(e,t)=>e,ur={toAttribute(e,t){switch(t){case Boolean:e=e?tm:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},gi=(e,t)=>!Xh(e,t),ic={attribute:!0,type:String,converter:ur,reflect:!1,useDefault:!1,hasChanged:gi};Symbol.metadata??=Symbol("metadata"),fi.litPropertyMetadata??=new WeakMap;var co=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=ic){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(t,n,o);r!==void 0&&Zh(this.prototype,t,r)}}static getPropertyDescriptor(t,o,n){let{get:r,set:i}=Yh(this.prototype,t)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ic}static _$Ei(){if(this.hasOwnProperty(pr("elementProperties")))return;let t=em(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(pr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(pr("properties"))){let o=this.properties,n=[...Jh(o),...Qh(o)];for(let r of n)this.createProperty(r,o[r])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let r of n)o.unshift(Rs(r))}else t!==void 0&&o.push(Rs(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return nc(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:ur).toAttribute(o,n.type);this._$Em=t,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(t,o){let n=this.constructor,r=n._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:ur;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,o,n,r=!1,i){if(t!==void 0){let s=this.constructor;if(r===!1&&(i=this[t]),n??=s.getPropertyOptions(t),!((n.hasChanged??gi)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??o??this[t]),i!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};co.elementStyles=[],co.shadowRootOptions={mode:"open"},co[pr("elementProperties")]=new Map,co[pr("finalized")]=new Map,om?.({ReactiveElement:co}),(fi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Os=globalThis,sc=e=>e,bi=Os.trustedTypes,ac=bi?bi.createPolicy("lit-html",{createHTML:e=>e}):void 0,Ps="$lit$",po=`lit$${Math.random().toFixed(9).slice(2)}$`,zs="?"+po,nm=`<${zs}>`,Zo=document,mr=()=>Zo.createComment(""),fr=e=>e===null||typeof e!="object"&&typeof e!="function",Is=Array.isArray,hc=e=>Is(e)||typeof e?.[Symbol.iterator]=="function",_s=`[ 	
\f\r]`,hr=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,lc=/-->/g,cc=/>/g,Ko=RegExp(`>|${_s}(?:([^\\s"'>=/]+)(${_s}*=${_s}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),dc=/'/g,pc=/"/g,mc=/^(?:script|style|textarea|title)$/i,Fs=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),Q=Fs(1),fc=Fs(2),gc=Fs(3),Qe=Symbol.for("lit-noChange"),Le=Symbol.for("lit-nothing"),uc=new WeakMap,Xo=Zo.createTreeWalker(Zo,129);function bc(e,t){if(!Is(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return ac!==void 0?ac.createHTML(t):t}var wc=(e,t)=>{let o=e.length-1,n=[],r,i=t===2?"<svg>":t===3?"<math>":"",s=hr;for(let a=0;a<o;a++){let l=e[a],c,d,p=-1,u=0;for(;u<l.length&&(s.lastIndex=u,d=s.exec(l),d!==null);)u=s.lastIndex,s===hr?d[1]==="!--"?s=lc:d[1]!==void 0?s=cc:d[2]!==void 0?(mc.test(d[2])&&(r=RegExp("</"+d[2],"g")),s=Ko):d[3]!==void 0&&(s=Ko):s===Ko?d[0]===">"?(s=r??hr,p=-1):d[1]===void 0?p=-2:(p=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?Ko:d[3]==='"'?pc:dc):s===pc||s===dc?s=Ko:s===lc||s===cc?s=hr:(s=Ko,r=void 0);let m=s===Ko&&e[a+1].startsWith("/>")?" ":"";i+=s===hr?l+nm:p>=0?(n.push(c),l.slice(0,p)+Ps+l.slice(p)+po+m):l+po+(p===-2?a:m)}return[bc(e,i+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},gr=class e{constructor({strings:t,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=t.length-1,l=this.parts,[c,d]=wc(t,o);if(this.el=e.createElement(c,n),Xo.currentNode=this.el.content,o===2||o===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=Xo.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(Ps)){let u=d[s++],m=r.getAttribute(p).split(po),h=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:h[2],strings:m,ctor:h[1]==="."?vi:h[1]==="?"?yi:h[1]==="@"?xi:Jo}),r.removeAttribute(p)}else p.startsWith(po)&&(l.push({type:6,index:i}),r.removeAttribute(p));if(mc.test(r.tagName)){let p=r.textContent.split(po),u=p.length-1;if(u>0){r.textContent=bi?bi.emptyScript:"";for(let m=0;m<u;m++)r.append(p[m],mr()),Xo.nextNode(),l.push({type:2,index:++i});r.append(p[u],mr())}}}else if(r.nodeType===8)if(r.data===zs)l.push({type:2,index:i});else{let p=-1;for(;(p=r.data.indexOf(po,p+1))!==-1;)l.push({type:7,index:i}),p+=po.length-1}i++}}static createElement(t,o){let n=Zo.createElement("template");return n.innerHTML=t,n}};function Yo(e,t,o=e,n){if(t===Qe)return t;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=fr(t)?void 0:t._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(e),r._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(t=Yo(e,r._$AS(e,t.values),r,n)),t}var wi=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,r=(t?.creationScope??Zo).importNode(o,!0);Xo.currentNode=r;let i=Xo.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new On(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new ki(i,this,t)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=Xo.nextNode(),s++)}return Xo.currentNode=Zo,r}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},On=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,r){this.type=2,this._$AH=Le,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=Yo(this,t,o),fr(t)?t===Le||t==null||t===""?(this._$AH!==Le&&this._$AR(),this._$AH=Le):t!==this._$AH&&t!==Qe&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):hc(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Le&&fr(this._$AH)?this._$AA.nextSibling.data=t:this.T(Zo.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,r=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=gr.createElement(bc(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new wi(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(t){let o=uc.get(t.strings);return o===void 0&&uc.set(t.strings,o=new gr(t)),o}k(t){Is(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of t)r===o.length?o.push(n=new e(this.O(mr()),this.O(mr()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=sc(t).nextSibling;sc(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Jo=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,r,i){this.type=1,this._$AH=Le,this._$AN=void 0,this.element=t,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Le}_$AI(t,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)t=Yo(this,t,o,0),s=!fr(t)||t!==this._$AH&&t!==Qe,s&&(this._$AH=t);else{let a=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=Yo(this,a[n+l],o,l),c===Qe&&(c=this._$AH[l]),s||=!fr(c)||c!==this._$AH[l],c===Le?t=Le:t!==Le&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(t)}j(t){t===Le?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},vi=class extends Jo{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Le?void 0:t}},yi=class extends Jo{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Le)}},xi=class extends Jo{constructor(t,o,n,r,i){super(t,o,n,r,i),this.type=5}_$AI(t,o=this){if((t=Yo(this,t,o,0)??Le)===Qe)return;let n=this._$AH,r=t===Le&&n!==Le||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==Le&&(n===Le||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ki=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){Yo(this,t)}},vc={M:Ps,P:po,A:zs,C:1,L:wc,R:wi,D:hc,V:Yo,I:On,H:Jo,N:yi,U:xi,B:vi,F:ki},rm=Os.litHtmlPolyfillSupport;rm?.(gr,On),(Os.litHtmlVersions??=[]).push("3.3.3");var yc=(e,t,o)=>{let n=o?.renderBefore??t,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new On(t.insertBefore(mr(),i),i,void 0,o??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ns=globalThis,$o=class extends co{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=yc(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Qe}};$o._$litElement$=!0,$o.finalized=!0,Ns.litElementHydrateSupport?.({LitElement:$o});var im=Ns.litElementPolyfillSupport;im?.({LitElement:$o});(Ns.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xc=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function sm(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Qo(e,t,o="vertical",n="smooth"){let r=sm(e,t),i=r.top+t.scrollTop,s=r.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,d=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?t.scrollTo({left:s,behavior:n}):s+e.clientWidth>l&&t.scrollTo({left:s-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?t.scrollTo({top:i,behavior:n}):i+e.clientHeight>d&&t.scrollTo({top:i-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ae(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,r)=>{let{update:i}=n,s=Array.isArray(e)?e:[e];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),p=this[c];d!==p&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](d,p)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var am=Object.defineProperty,lm=Object.getOwnPropertyDescriptor,kc=e=>{throw TypeError(e)},g=(e,t,o,n)=>{for(var r=n>1?void 0:n?lm(t,o):t,i=e.length-1,s;i>=0;i--)(s=e[i])&&(r=(n?s(t,o,r):s(r))||r);return n&&r&&am(t,o,r),r},Sc=(e,t,o)=>t.has(e)||kc("Cannot "+o),Cc=(e,t,o)=>(Sc(e,t,"read from private field"),o?o.call(e):t.get(e)),Lc=(e,t,o)=>t.has(e)?kc("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),Ec=(e,t,o,n)=>(Sc(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var xe=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var cm={attribute:!0,type:String,converter:ur,reflect:!1,hasChanged:gi},dm=(e=cm,t,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),i.set(o.name,e),n==="accessor"){let{name:s}=o;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(s,l,e,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,e,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];t.call(this,a),this.requestUpdate(s,l,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function S(e){return(t,o)=>typeof o=="object"?dm(e,t,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Fe(e){return S({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var en=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ne(e,t){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(e)??null;if(t){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return en(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return en(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pm=se`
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
`,um=/;\s+$/;function hm(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function $c(e){let{property:t,value:o,element:n}=e;if(o){let r=n.getAttribute("style")||"";r&&(r.match(um)||(r+=";"),r+=" ");let i=`${t}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var Si,Ee=class extends $o{constructor(){super(),Lc(this,Si,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[pm,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){Cc(this,Si)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Ec(this,Si,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=$c({property:hm(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=$c({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};Si=new WeakMap;g([S()],Ee.prototype,"dir",2);g([S()],Ee.prototype,"lang",2);g([S({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ee.prototype,"didSSR",2);var Bs=new Set,Pn=new Map,uo,Ds="ltr",Hs="en",Ac=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Ac){let e=new MutationObserver(Mc);Ds=document.documentElement.dir||"ltr",Hs=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function br(...e){e.map(t=>{let o=t.$code.toLowerCase();Pn.has(o)?Pn.set(o,Object.assign(Object.assign({},Pn.get(o)),t)):Pn.set(o,t),uo||(uo=t)}),Mc()}function Mc(){Ac&&(Ds=document.documentElement.dir||"ltr",Hs=document.documentElement.lang||navigator.language),[...Bs.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Ci=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Bs.add(this.host)}hostDisconnected(){Bs.delete(this.host)}dir(){return`${this.host.dir||Ds}`.toLowerCase()}lang(){let t=`${this.host.lang||Hs}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return uo?uo.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=Pn.get(`${i}-${s}`),l=Pn.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(t,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[t]||i&&i[t]||o.includeFallback&&uo&&uo[t])}term(t,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[t])i=n[t];else if(r&&r[t])i=r[t];else if(uo&&uo[t])i=uo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof i=="function"?i(...o):i}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tc={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};br(Tc);var Rc=Tc;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ge=class extends Ci{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};br(Rc);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var kt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ao=e=>(...t)=>({_$litDirective$:e,values:t}),Xt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $e=Ao(class extends Xt{constructor(e){if(super(e),e.type!==kt.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let r=!!t[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Qe}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gt=class extends Ee{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new Ge(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Qo(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")s=this.focusableTabs[0];else if(e.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&Qo(s,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,r=e+n;for(;e<this.tabs.length;){if(o=this.tabs[r]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&Qo(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new Ql({name:o.panel})),this.dispatchEvent(new ec({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return Q`
      <div
        part="base tab-group"
        class=${$e({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?Q`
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

          ${this.hasScrollControls?Q`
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
    `}};gt.css=xc;g([ne(".tab-group")],gt.prototype,"tabGroup",2);g([ne(".body slot")],gt.prototype,"defaultSlot",2);g([ne(".nav")],gt.prototype,"nav",2);g([Fe()],gt.prototype,"hasScrollControls",2);g([S({reflect:!0})],gt.prototype,"active",2);g([S()],gt.prototype,"placement",2);g([S()],gt.prototype,"activation",2);g([S({attribute:"without-scroll-controls",type:Boolean})],gt.prototype,"withoutScrollControls",2);g([ae("active")],gt.prototype,"updateActiveTab",1);g([ae("withoutScrollControls",{waitUntilFirstUpdate:!0})],gt.prototype,"updateScrollControls",1);gt=g([xe("wa-tab-group")],gt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _c=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mm=0,Mo=class extends Ee{constructor(){super(...arguments),this.attrId=++mm,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return Q`
      <div
        part="base tab-panel"
        class=${$e({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Mo.css=_c;g([S({reflect:!0})],Mo.prototype,"name",2);g([S({type:Boolean,reflect:!0})],Mo.prototype,"active",2);g([S({reflect:!0})],Mo.prototype,"role",2);g([ae("active")],Mo.prototype,"handleActiveChange",1);Mo=g([xe("wa-tab-panel")],Mo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oc=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fm=0,St=class extends Ee{constructor(){super(...arguments),this.attrId=++fm,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,Q`
      <div
        part="base tab"
        class=${$e({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};St.css=Oc;g([ne(".tab")],St.prototype,"tab",2);g([S({reflect:!0})],St.prototype,"panel",2);g([S({type:Boolean,reflect:!0})],St.prototype,"active",2);g([S({type:Boolean,reflect:!0})],St.prototype,"disabled",2);g([S({type:Number,reflect:!0})],St.prototype,"tabIndex",2);g([S({reflect:!0})],St.prototype,"slot",2);g([S({reflect:!0})],St.prototype,"role",2);g([ae("active")],St.prototype,"handleActiveChange",1);g([ae("disabled")],St.prototype,"handleDisabledChange",1);St=g([xe("wa-tab")],St);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Li=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let r in t.validity){if(r==="valid")continue;let i=r;t.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ei=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gm=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),Ze=class extends Ee{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Ei))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[gm()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of e){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};Ze.formAssociated=!0;g([S({reflect:!0})],Ze.prototype,"name",2);g([S({type:Boolean})],Ze.prototype,"disabled",2);g([S({state:!0,attribute:!1})],Ze.prototype,"valueHasChanged",2);g([S({state:!0,attribute:!1})],Ze.prototype,"hasInteracted",2);g([S({attribute:"custom-error",reflect:!0})],Ze.prototype,"customError",2);g([S({attribute:!1,state:!0,type:Object})],Ze.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pc={small:"s",medium:"m",large:"l"},zc=new Set;function Zt(e,t){t in Pc&&!zc.has(`${e}:${t}`)&&(zc.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Pc[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var To=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yt=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ic=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $i=se`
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
 */var pt=e=>e??Le;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Nc=Symbol.for(""),bm=e=>{if(e?.r===Nc)return e?._$litStatic$};var Vs=(e,...t)=>({_$litStatic$:t.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Nc}),Fc=new Map,js=e=>(t,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=t[c];c<n&&(i=o[c],(r=bm(i))!==void 0);)l+=r+t[++c],d=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(t[n]),d){let p=s.join("$$lit$$");(t=Fc.get(p))===void 0&&(s.raw=s,Fc.set(p,t=s)),o=a}return e(t,...o)},Ai=js(Q),Bb=js(fc),Db=js(gc);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ue=class extends Ze{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new To(this,"[default]","start","end"),this.localize=new Ge(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Li()]}handleSizeChange(){Zt(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),e.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===e&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Ei)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,r=!1;[...e].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,t||(t=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?Vs`a`:Vs`button`;return Ai`
      <${t}
        part="base button"
        class=${$e({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${pt(e?void 0:this.disabled)}
        type=${pt(e?void 0:this.type)}
        title=${this.title}
        name=${pt(e?void 0:this.name)}
        value=${pt(e?void 0:this.value)}
        href=${pt(e?this.href:void 0)}
        target=${pt(e?this.target:void 0)}
        download=${pt(e?this.download:void 0)}
        rel=${pt(e&&this.rel?this.rel:void 0)}
        role=${pt(e?void 0:"button")}
        aria-disabled=${pt(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Ai`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Ai`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};ue.shadowRootOptions={...Ze.shadowRootOptions,delegatesFocus:!0};ue.css=[Ic,$i,Yt];g([ne(".button")],ue.prototype,"button",2);g([ne("slot:not([name])")],ue.prototype,"labelSlot",2);g([Fe()],ue.prototype,"invalid",2);g([Fe()],ue.prototype,"isIconButton",2);g([S()],ue.prototype,"title",2);g([S({reflect:!0})],ue.prototype,"variant",2);g([S({reflect:!0})],ue.prototype,"appearance",2);g([S({reflect:!0})],ue.prototype,"size",2);g([ae("size")],ue.prototype,"handleSizeChange",1);g([S({attribute:"with-caret",type:Boolean,reflect:!0})],ue.prototype,"withCaret",2);g([S({attribute:"with-start",type:Boolean})],ue.prototype,"withStart",2);g([S({attribute:"with-end",type:Boolean})],ue.prototype,"withEnd",2);g([S({type:Boolean})],ue.prototype,"disabled",2);g([S({type:Boolean,reflect:!0})],ue.prototype,"loading",2);g([S({type:Boolean,reflect:!0})],ue.prototype,"pill",2);g([S()],ue.prototype,"type",2);g([S({reflect:!0})],ue.prototype,"name",2);g([S({reflect:!0})],ue.prototype,"value",2);g([S({reflect:!0})],ue.prototype,"href",2);g([S()],ue.prototype,"target",2);g([S()],ue.prototype,"rel",2);g([S()],ue.prototype,"download",2);g([S({attribute:"formaction"})],ue.prototype,"formAction",2);g([S({attribute:"formenctype"})],ue.prototype,"formEnctype",2);g([S({attribute:"formmethod"})],ue.prototype,"formMethod",2);g([S({attribute:"formnovalidate",type:Boolean})],ue.prototype,"formNoValidate",2);g([S({attribute:"formtarget"})],ue.prototype,"formTarget",2);g([ae("disabled",{waitUntilFirstUpdate:!0})],ue.prototype,"handleDisabledChange",1);g([ae("href")],ue.prototype,"handleHrefChange",1);g([ae("loading",{waitUntilFirstUpdate:!0})],ue.prototype,"handleLoadingChange",1);ue=g([xe("wa-button")],ue);ue.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bc=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ws=class extends Ee{constructor(){super(...arguments),this.localize=new Ge(this)}render(){return Q`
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
    `}};Ws.css=Bc;Ws=g([xe("wa-spinner")],Ws);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dc=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hc=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vc=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Us="",qs="";function Ro(){return Us||(Us=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Us}function wr(){return qs||(qs=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),qs}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wm="",Gs="";function jc(){return wm.replace(/\/$/,"")}function vm(e){Gs=e}function Wc(){if(!Gs){let e=document.querySelector("[data-fa-kit-code]");e&&vm(e.getAttribute("data-fa-kit-code")||"")}return Gs}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uc="7.3.0";function Ks(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function ym(e,t,o){let n=Ks(e,t,o),r=jc();if(r)return`${r}/${n}/${e}.svg`;let i=Wc();return i.length>0?`https://ka-p.fontawesome.com/releases/v${Uc}/svgs/${n}/${e}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${Uc}/svgs/${n}/${e}.svg`}var xm={name:"default",resolver:(e,t,o)=>ym(e,t||Ro(),o||wr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||Ro(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...e.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),t.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},qc=xm;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gc={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function km(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var vr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Kc=new Map,Sm={name:"system",resolver:(e,t="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[e]??(vr[o]??vr.solid)[e]??vr.regular[e]??vr.regular["circle-question"];return l?km(l):""},r=Ks(e,Ro(),wr()),i=Gc[r];if(!i)return n();let s=Kc.get(r);return s||(s=i().then(a=>a.default,()=>{}),Kc.set(r,s)),s.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},yr=Sm;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mi=[qc,yr],Xs=new Set;function Zs(e){Xs.add(e)}function Ys(e){Xs.delete(e)}function xr(e){return Mi.find(t=>t.name===e)}function Ti(e,t){Xc(e),Mi.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),Xs.forEach(o=>{o.library===e&&o.setIcon()})}function Xc(e){Mi=Mi.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:B3}=vc;var Zc=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var Yc=e=>e.strings===void 0;var Cm={},Jc=(e,t=Cm)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kr=Symbol(),Ri=Symbol(),Js,Qs=new Map,Ye=class extends Ee{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=Q`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?kr:Ri}catch{return Ri}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return kr;Js||(Js=new DOMParser);let s=Js.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):kr}catch{return kr}}}connectedCallback(){super.connectedCallback(),Zs(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Ys(this)}async getIconSource(){let e=xr(this.library),t=this.family||Ro();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?xr(this.library):void 0;if(!e){this.svg=null;return}let n=Qs.get(e);n||(n=this.resolveIcon(e,o),Qs.set(e,n));let r=await n;r===Ri&&Qs.delete(e);let i=await this.getIconSource();if(e===i.url){if(Zc(r)){this.svg=r;return}switch(r){case Ri:case kr:this.svg=null,this.dispatchEvent(new Dc);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Hc)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=xr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:Q`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Ye.css=Vc;g([Fe()],Ye.prototype,"svg",2);g([S({reflect:!0})],Ye.prototype,"name",2);g([S({reflect:!0})],Ye.prototype,"family",2);g([S({reflect:!0})],Ye.prototype,"variant",2);g([S({reflect:!0})],Ye.prototype,"canvas",2);g([S({attribute:"auto-width",type:Boolean,reflect:!0})],Ye.prototype,"autoWidth",2);g([S({attribute:"swap-opacity",type:Boolean,reflect:!0})],Ye.prototype,"swapOpacity",2);g([S()],Ye.prototype,"src",2);g([S()],Ye.prototype,"label",2);g([S({reflect:!0})],Ye.prototype,"library",2);g([S({type:Number,reflect:!0})],Ye.prototype,"rotate",2);g([S({type:String,reflect:!0})],Ye.prototype,"flip",2);g([S({type:String,reflect:!0})],Ye.prototype,"animation",2);g([ae("label")],Ye.prototype,"handleLabelChange",1);g([ae(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Ye.prototype,"setIcon",1);Ye=g([xe("wa-icon")],Ye);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qc=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ed=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var td=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zn=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var In=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fn=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nn=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bn=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tn=[];function _i(e){Dn(e),tn.push(e)}function Dn(e){for(let t=tn.length-1;t>=0;t--)if(tn[t]===e){tn.splice(t,1);break}}function Oi(e){return tn.length>0&&tn[tn.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ho(e,t){return new Promise(o=>{function n(r){r.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function ea(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function Hn(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function ta(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Sr=class extends Xt{constructor(t){if(super(t),this.it=Le,t.type!==kt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Le||t==null)return this._t=void 0,this.it=t;if(t===Qe)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Sr.directiveName="unsafeHTML",Sr.resultType=1;var od=Ao(Sr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var he=class extends Ze{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new To(this,"hint","label"),this.localize=new Ge(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>Q`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&Oi(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):e.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):e.key==="Home"?s=0:e.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(e.key?.length===1||e.key==="Backspace"){let r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[td({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Zt(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),_i(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Dn(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new ed),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Qo(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(t.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of t)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=t.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?od(o):o:null}else if(t===this.maxOptionsVisible)return Q`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new In;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Hn(this.popup.popup,"show"),this.currentOption&&Qo(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Bn)}else{let e=new Fn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Hn(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Nn)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,ho(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,ho(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return Q`
      <div
        part="form-control"
        class=${$e({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${$e({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${$e({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?Q`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?Q`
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
          class=${$e({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};he.css=[Qc,zn,Yt];g([ne(".select")],he.prototype,"popup",2);g([ne(".combobox")],he.prototype,"combobox",2);g([ne(".display-input")],he.prototype,"displayInput",2);g([ne(".value-input")],he.prototype,"valueInput",2);g([ne(".listbox")],he.prototype,"listbox",2);g([Fe()],he.prototype,"displayLabel",2);g([Fe()],he.prototype,"currentOption",2);g([Fe()],he.prototype,"selectedOptions",2);g([S({reflect:!0})],he.prototype,"name",2);g([S({attribute:!1})],he.prototype,"defaultValue",1);g([S({attribute:"value",reflect:!1})],he.prototype,"value",1);g([S({reflect:!0})],he.prototype,"size",2);g([ae("size")],he.prototype,"handleSizeChange",1);g([S()],he.prototype,"placeholder",2);g([S({type:Boolean,reflect:!0})],he.prototype,"multiple",2);g([S({attribute:"max-options-visible",type:Number})],he.prototype,"maxOptionsVisible",2);g([S({type:Boolean})],he.prototype,"disabled",2);g([S({attribute:"with-clear",type:Boolean})],he.prototype,"withClear",2);g([S({type:Boolean,reflect:!0})],he.prototype,"open",2);g([S({reflect:!0})],he.prototype,"appearance",2);g([S({type:Boolean,reflect:!0})],he.prototype,"pill",2);g([S()],he.prototype,"label",2);g([S({reflect:!0})],he.prototype,"placement",2);g([S({attribute:"hint"})],he.prototype,"hint",2);g([S({attribute:"with-label",type:Boolean})],he.prototype,"withLabel",2);g([S({attribute:"with-hint",type:Boolean})],he.prototype,"withHint",2);g([S({type:Boolean,reflect:!0})],he.prototype,"required",2);g([S({attribute:!1})],he.prototype,"getTag",2);g([ae("disabled",{waitUntilFirstUpdate:!0})],he.prototype,"handleDisabledChange",1);g([ae("value",{waitUntilFirstUpdate:!0})],he.prototype,"handleValueChange",1);g([ae("open",{waitUntilFirstUpdate:!0})],he.prototype,"handleOpenChange",1);he=g([xe("wa-select")],he);he.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nd=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rd=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mo=class extends Ee{constructor(){super(...arguments),this.localize=new Ge(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Zt(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new nd)}render(){return Q`
      <slot part="content" class="content"></slot>

      ${this.withRemove?Q`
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
    `}};mo.css=[rd,$i,Yt];g([S({reflect:!0})],mo.prototype,"variant",2);g([S({reflect:!0})],mo.prototype,"appearance",2);g([S({reflect:!0})],mo.prototype,"size",2);g([ae("size")],mo.prototype,"handleSizeChange",1);g([S({type:Boolean,reflect:!0})],mo.prototype,"pill",2);g([S({attribute:"with-remove",type:Boolean})],mo.prototype,"withRemove",2);mo=g([xe("wa-tag")],mo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var id=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Cr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(r=>Cr(r,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return Cr(r,--t)}return t>-1?Cr(n,--t):n.textContent??""}return o.hasChildNodes()?Cr(o.childNodes,--t):""}var It=class extends Ee{constructor(){super(...arguments),this.localize=new Ge(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Cr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Le):Q`
      ${e?Q`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:Q`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};It.css=id;g([ne(".label")],It.prototype,"defaultSlot",2);g([Fe()],It.prototype,"current",2);g([S({reflect:!0})],It.prototype,"value",2);g([S({type:Boolean})],It.prototype,"disabled",2);g([S({type:Boolean,attribute:!1})],It.prototype,"selected",2);g([S({type:Boolean,attribute:"selected"})],It.prototype,"defaultSelected",2);g([S()],It.prototype,"label",1);It=g([xe("wa-option")],It);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sd=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ad=se`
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
`;var Jt=Math.min,Ft=Math.max,Er=Math.round,$r=Math.floor,Qt=e=>({x:e,y:e}),Lm={left:"right",right:"left",bottom:"top",top:"bottom"};function oa(e,t,o){return Ft(e,Jt(t,o))}function on(e,t){return typeof e=="function"?e(t):e}function _o(e){return e.split("-")[0]}function nn(e){return e.split("-")[1]}function na(e){return e==="x"?"y":"x"}function zi(e){return e==="y"?"height":"width"}function eo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Ii(e){return na(eo(e))}function dd(e,t,o){o===void 0&&(o=!1);let n=nn(e),r=Ii(e),i=zi(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Lr(s)),[s,Lr(s)]}function pd(e){let t=Lr(e);return[Pi(e),t,Pi(t)]}function Pi(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var ld=["left","right"],cd=["right","left"],Em=["top","bottom"],$m=["bottom","top"];function Am(e,t,o){switch(e){case"top":case"bottom":return o?t?cd:ld:t?ld:cd;case"left":case"right":return t?Em:$m;default:return[]}}function ud(e,t,o,n){let r=nn(e),i=Am(_o(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Pi)))),i}function Lr(e){let t=_o(e);return Lm[t]+e.slice(t.length)}function Mm(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function ra(e){return typeof e!="number"?Mm(e):{top:e,right:e,bottom:e,left:e}}function rn(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}function hd(e,t,o){let{reference:n,floating:r}=e,i=eo(t),s=Ii(t),a=zi(s),l=_o(t),c=i==="y",d=n.x+n.width/2-r.width/2,p=n.y+n.height/2-r.height/2,u=n[a]/2-r[a]/2,m;switch(l){case"top":m={x:d,y:n.y-r.height};break;case"bottom":m={x:d,y:n.y+n.height};break;case"right":m={x:n.x+n.width,y:p};break;case"left":m={x:n.x-r.width,y:p};break;default:m={x:n.x,y:n.y}}let h=nn(t);return h&&(m[s]+=u*(h==="end"?1:-1)*(o&&c?-1:1)),m}async function md(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:p="floating",altBoundary:u=!1,padding:m=0}=on(t,e),h=ra(m),C=a[u?p==="floating"?"reference":"floating":p],v=rn(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(C)))==null||o?C:C.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),E=p==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,k=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),w=await(i.isElement==null?void 0:i.isElement(k))&&await(i.getScale==null?void 0:i.getScale(k))||{x:1,y:1},F=rn(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:E,offsetParent:k,strategy:l}):E);return{top:(v.top-F.top+h.top)/w.y,bottom:(F.bottom-v.bottom+h.bottom)/w.y,left:(v.left-F.left+h.left)/w.x,right:(F.right-v.right+h.right)/w.x}}var Tm=50,fd=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:md},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:d,y:p}=hd(c,n,l),u=n,m=0,h={};for(let f=0;f<i.length;f++){let C=i[f];if(!C)continue;let{name:v,fn:E}=C,{x:k,y:w,data:F,reset:D}=await E({x:d,y:p,initialPlacement:n,placement:u,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});d=k??d,p=w??p,h[v]={...h[v],...F},D&&m<Tm&&(m++,typeof D=="object"&&(D.placement&&(u=D.placement),D.rects&&(c=D.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):D.rects),{x:d,y:p}=hd(c,u,l)),f=-1)}return{x:d,y:p,placement:u,strategy:r,middlewareData:h}},gd=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:d=0}=on(e,t)||{};if(c==null)return{};let p=ra(d),u={x:o,y:n},m=Ii(r),h=zi(m),f=await s.getDimensions(c),C=m==="y",v=C?"top":"left",E=C?"bottom":"right",k=C?"clientHeight":"clientWidth",w=i.reference[h]+i.reference[m]-u[m]-i.floating[h],F=u[m]-i.reference[m],D=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),W=D?D[k]:0;(!W||!await(s.isElement==null?void 0:s.isElement(D)))&&(W=a.floating[k]||i.floating[h]);let P=w/2-F/2,U=W/2-f[h]/2-1,K=Jt(p[v],U),Ce=Jt(p[E],U),Ae=W-f[h]-Ce,de=W/2-f[h]/2+P,pe=oa(K,de,Ae),Re=!l.arrow&&nn(r)!=null&&de!==pe&&i.reference[h]/2-(de<K?K:Ce)-f[h]/2<0,yt=Re?de<K?de-K:de-Ae:0;return{[m]:u[m]+yt,data:{[m]:pe,centerOffset:de-pe-yt,...Re&&{alignmentOffset:yt}},reset:Re}}});var bd=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:d=!0,crossAxis:p=!0,fallbackPlacements:u,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:f=!0,...C}=on(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let v=_o(r),E=eo(a),k=_o(a)===a,w=await(l.isRTL==null?void 0:l.isRTL(c.floating)),F=u||(k||!f?[Lr(a)]:pd(a)),D=h!=="none";!u&&D&&F.push(...ud(a,f,h,w));let W=[a,...F],P=await l.detectOverflow(t,C),U=[],K=((n=i.flip)==null?void 0:n.overflows)||[];if(d&&U.push(P[v]),p){let pe=dd(r,s,w);U.push(P[pe[0]],P[pe[1]])}if(K=[...K,{placement:r,overflows:U}],!U.every(pe=>pe<=0)){var Ce,Ae;let pe=(((Ce=i.flip)==null?void 0:Ce.index)||0)+1,Re=W[pe];if(Re&&(!(p==="alignment"?E!==eo(Re):!1)||K.every(He=>eo(He.placement)===E?He.overflows[0]>0:!0)))return{data:{index:pe,overflows:K},reset:{placement:Re}};let yt=(Ae=K.filter(we=>we.overflows[0]<=0).sort((we,He)=>we.overflows[1]-He.overflows[1])[0])==null?void 0:Ae.placement;if(!yt)switch(m){case"bestFit":{var de;let we=(de=K.filter(He=>{if(D){let rt=eo(He.placement);return rt===E||rt==="y"}return!0}).map(He=>[He.placement,He.overflows.filter(rt=>rt>0).reduce((rt,yn)=>rt+yn,0)]).sort((He,rt)=>He[1]-rt[1])[0])==null?void 0:de[0];we&&(yt=we);break}case"initialPlacement":yt=a;break}if(r!==yt)return{reset:{placement:yt}}}return{}}}};var Rm=new Set(["left","top"]);async function _m(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=_o(o),a=nn(o),l=eo(o)==="y",c=Rm.has(s)?-1:1,d=i&&l?-1:1,p=on(t,e),{mainAxis:u,crossAxis:m,alignmentAxis:h}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return a&&typeof h=="number"&&(m=a==="end"?h*-1:h),l?{x:m*d,y:u*c}:{x:u*c,y:m*d}}var wd=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await _m(t,e);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},vd=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:E=>{let{x:k,y:w}=E;return{x:k,y:w}}},...c}=on(e,t),d={x:o,y:n},p=await i.detectOverflow(t,c),u=eo(r),m=na(u),h=d[m],f=d[u],C=(E,k)=>oa(k+p[E==="y"?"top":"left"],k,k-p[E==="y"?"bottom":"right"]);s&&(h=C(m,h)),a&&(f=C(u,f));let v=l.fn({...t,[m]:h,[u]:f});return{...v,data:{x:v.x-o,y:v.y-n,enabled:{[m]:s,[u]:a}}}}}};var yd=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...a}=on(e,t),l=await r.detectOverflow(t,a),c=_o(o),d=nn(o),p=eo(o)==="y",{width:u,height:m}=n.floating,h,f;c==="top"||c==="bottom"?(h=c,f=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(f=c,h=d==="end"?"top":"bottom");let C=m-l.top-l.bottom,v=u-l.left-l.right,E=Jt(m-l[h],C),k=Jt(u-l[f],v),w=t.middlewareData.shift,F=!w,D=E,W=k;w!=null&&w.enabled.x&&(W=v),w!=null&&w.enabled.y&&(D=C),F&&!d&&(p?W=u-2*Ft(l.left,l.right):D=m-2*Ft(l.top,l.bottom)),await s({...t,availableWidth:W,availableHeight:D});let P=await r.getDimensions(i.floating);return u!==P.width||m!==P.height?{reset:{rects:!0}}:{}}}};function Fi(){return typeof window<"u"}function an(e){return kd(e)?(e.nodeName||"").toLowerCase():"#document"}function ut(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function to(e){var t;return(t=(kd(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function kd(e){return Fi()?e instanceof Node||e instanceof ut(e).Node:!1}function Nt(e){return Fi()?e instanceof Element||e instanceof ut(e).Element:!1}function go(e){return Fi()?e instanceof HTMLElement||e instanceof ut(e).HTMLElement:!1}function xd(e){return!Fi()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ut(e).ShadowRoot}function Ar(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Bt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function Sd(e){return/^(table|td|th)$/.test(an(e))}function Mr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Om=/transform|translate|scale|rotate|perspective|filter/,Pm=/paint|layout|strict|content/,sn=e=>!!e&&e!=="none",ia;function Vn(e){let t=Nt(e)?Bt(e):e;return sn(t.transform)||sn(t.translate)||sn(t.scale)||sn(t.rotate)||sn(t.perspective)||!Ni()&&(sn(t.backdropFilter)||sn(t.filter))||Om.test(t.willChange||"")||Pm.test(t.contain||"")}function Cd(e){let t=Oo(e);for(;go(t)&&!jn(t);){if(Vn(t))return t;if(Mr(t))return null;t=Oo(t)}return null}function Ni(){return ia==null&&(ia=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ia}function jn(e){return/^(html|body|#document)$/.test(an(e))}function Bt(e){return ut(e).getComputedStyle(e)}function Tr(e){return Nt(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Oo(e){if(an(e)==="html")return e;let t=e.assignedSlot||e.parentNode||xd(e)&&e.host||to(e);return xd(t)?t.host:t}function Ld(e){let t=Oo(e);return jn(t)?(e.ownerDocument||e).body:go(t)&&Ar(t)?t:Ld(t)}function fo(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=Ld(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=ut(r);if(i){let a=Bi(s);return t.concat(s,s.visualViewport||[],Ar(r)?r:[],a&&o?fo(a):[])}else return t.concat(r,fo(r,[],o))}function Bi(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Ad(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=go(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,a=Er(o)!==i||Er(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function aa(e){return Nt(e)?e:e.contextElement}function Wn(e){let t=aa(e);if(!go(t))return Qt(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=Ad(t),s=(i?Er(o.width):o.width)/n,a=(i?Er(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var zm=Qt(0);function Md(e){let t=ut(e);return!Ni()||!t.visualViewport?zm:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Im(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===ut(e)}function ln(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=aa(e),s=Qt(1);t&&(n?Nt(n)&&(s=Wn(n)):s=Wn(e));let a=Im(i,o,n)?Md(i):Qt(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,p=r.height/s.y;if(i&&n){let u=ut(i),m=Nt(n)?ut(n):n,h=u,f=Bi(h);for(;f&&m!==h;){let C=Wn(f),v=f.getBoundingClientRect(),E=Bt(f),k=v.left+(f.clientLeft+parseFloat(E.paddingLeft))*C.x,w=v.top+(f.clientTop+parseFloat(E.paddingTop))*C.y;l*=C.x,c*=C.y,d*=C.x,p*=C.y,l+=k,c+=w,h=ut(f),f=Bi(h)}}return rn({width:d,height:p,x:l,y:c})}function Di(e,t){let o=Tr(e).scrollLeft;return t?t.left+o:ln(to(e)).left+o}function Td(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Di(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function Fm(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=to(n),a=t?Mr(t.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=Qt(1),d=Qt(0),p=go(n);if((p||!i)&&((an(n)!=="body"||Ar(s))&&(l=Tr(n)),p)){let m=ln(n);c=Wn(n),d.x=m.x+n.clientLeft,d.y=m.y+n.clientTop}let u=s&&!p&&!i?Td(s,l):Qt(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+u.x,y:o.y*c.y-l.scrollTop*c.y+d.y+u.y}}function Nm(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Bm(e){let t=Tr(e),o=e.ownerDocument.body,n=Ft(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Ft(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+Di(e),s=-t.scrollTop;return Bt(o).direction==="rtl"&&(i+=Ft(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var Dm=25;function Hm(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=ut(e),i=to(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let u=!Ni()||t==="fixed";n?u||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,u&&(c=s.offsetLeft,d=s.offsetTop))}if(Di(i)<=0){let u=i.ownerDocument,m=u.body,h=getComputedStyle(m),f=u.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,C=Math.abs(i.clientWidth-m.clientWidth-f),v=getComputedStyle(i).scrollbarGutter==="stable both-edges"?C/2:C;v<=Dm&&(a-=v)}return{width:a,height:l,x:c,y:d}}function Vm(e,t){let o=ln(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Wn(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function Ed(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=Hm(e,o,t);else if(t==="document")n=Bm(to(e));else if(Nt(t))n=Vm(t,o);else{let r=Md(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return rn(n)}function jm(e,t){let o=t.get(e);if(o)return o;let n=fo(e,[],!1).filter(a=>Nt(a)&&an(a)!=="body"),r=null,i=Bt(e).position==="fixed",s=i?Oo(e):e;for(;Nt(s)&&!jn(s);){let a=Bt(s),l=Vn(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(p=>p!==s):r=a,s=Oo(s)}return t.set(e,n),n}function Wm(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Mr(t)?[]:jm(t,this._c):[].concat(o),n],a=Ed(t,s[0],r),l=a.top,c=a.right,d=a.bottom,p=a.left;for(let u=1;u<s.length;u++){let m=Ed(t,s[u],r);l=Ft(m.top,l),c=Jt(m.right,c),d=Jt(m.bottom,d),p=Ft(m.left,p)}return{width:c-p,height:d-l,x:p,y:l}}function Um(e){let{width:t,height:o}=Ad(e);return{width:t,height:o}}function qm(e,t,o){let n=go(t),r=to(t),i=o==="fixed",s=ln(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=Qt(0);if((n||!i)&&((an(t)!=="body"||Ar(r))&&(a=Tr(t)),n)){let u=ln(t,!0,i,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!n&&r&&(l.x=Di(r));let c=r&&!n&&!i?Td(r,a):Qt(0),d=s.left+a.scrollLeft-l.x-c.x,p=s.top+a.scrollTop-l.y-c.y;return{x:d,y:p,width:s.width,height:s.height}}function sa(e){return Bt(e).position==="static"}function $d(e,t){if(!go(e)||Bt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return to(e)===o&&(o=o.ownerDocument.body),o}function Rd(e,t){let o=ut(e);if(Mr(e))return o;if(!go(e)){let r=Oo(e);for(;r&&!jn(r);){if(Nt(r)&&!sa(r))return r;r=Oo(r)}return o}let n=$d(e,t);for(;n&&Sd(n)&&sa(n);)n=$d(n,t);return n&&jn(n)&&sa(n)&&!Vn(n)?o:n||Cd(e)||o}var Gm=async function(e){let t=this.getOffsetParent||Rd,o=this.getDimensions,n=await o(e.floating);return{reference:qm(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function Km(e){return Bt(e).direction==="rtl"}var Rr={convertOffsetParentRelativeRectToViewportRelativeRect:Fm,getDocumentElement:to,getClippingRect:Wm,getOffsetParent:Rd,getElementRects:Gm,getClientRects:Nm,getDimensions:Um,getScale:Wn,isElement:Nt,isRTL:Km};function _d(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Xm(e,t,o){let n=null,r,i=to(e);function s(){var d;clearTimeout(r),(d=n)==null||d.disconnect(),n=null}function a(d,p){d===void 0&&(d=!1),p===void 0&&(p=1),s();let u=e.getBoundingClientRect(),{left:m,top:h,width:f,height:C}=u;if(d||t(),!f||!C)return;let v=$r(h),E=$r(i.clientWidth-(m+f)),k=$r(i.clientHeight-(h+C)),w=$r(m),D={rootMargin:-v+"px "+-E+"px "+-k+"px "+-w+"px",threshold:Ft(0,Jt(1,p))||1},W=!0;function P(U){let K=U[0].intersectionRatio;if(!_d(u,e.getBoundingClientRect()))return a();if(K!==p){if(!W)return a();K?a(!1,K):r=setTimeout(()=>{a(!1,1e-7)},1e3)}W=!1}try{n=new IntersectionObserver(P,{...D,root:i.ownerDocument})}catch{n=new IntersectionObserver(P,D)}n.observe(e)}let l=ut(e),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function Od(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=aa(e),d=r||i?[...c?fo(c):[],...t?fo(t):[]]:[];d.forEach(v=>{r&&v.addEventListener("scroll",o),i&&v.addEventListener("resize",o)});let p=c&&a?Xm(c,o,i):null,u=-1,m=null;s&&(m=new ResizeObserver(v=>{let[E]=v;E&&E.target===c&&m&&t&&(m.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var k;(k=m)==null||k.observe(t)})),o()}),c&&!l&&m.observe(c),t&&m.observe(t));let h,f=l?ln(e):null;l&&C();function C(){let v=ln(e);f&&!_d(f,v)&&o(),f=v,h=requestAnimationFrame(C)}return o(),()=>{var v;d.forEach(E=>{r&&E.removeEventListener("scroll",o),i&&E.removeEventListener("resize",o)}),p?.(),(v=m)==null||v.disconnect(),m=null,l&&cancelAnimationFrame(h)}}var Pd=wd;var zd=vd,Id=bd,la=yd;var Fd=gd;var Nd=(e,t,o)=>{let n=new Map,r=o??{},i={...Rr,...r.platform,_c:n};return fd(e,t,{...r,platform:i})};function Bd(e){return Zm(e)}function ca(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function Zm(e){for(let t=e;t;t=ca(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=ca(e);t;t=ca(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||Vn(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Dd(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var Ym=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ke=class extends Ee{constructor(){super(...arguments),this.localize=new Ge(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,d=0;o?e.top<t.top?(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):e.left<t.left?(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom):(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Ym,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Dd(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Od(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[Pd({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(la({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Dd(this.anchor)&&this.boundary==="scroll"&&(t=fo(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(Id({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(zd({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(la({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(Fd({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Rr.getOffsetParent(n,Bd):Rr.getOffsetParent;Nd(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Rr,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,d=i.arrow.y,p="",u="",m="",h="";if(this.arrowPlacement==="start"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?f:"",h=a?"":f}else if(this.arrowPlacement==="end"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":f,h=a?f:"",m=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(h=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(h=typeof c=="number"?`${c}px`:"",p=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:p,right:u,bottom:m,left:h,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new sd)}render(){return Q`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${$e({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${$e({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?Q`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};ke.css=ad;g([ne(".popup")],ke.prototype,"popup",2);g([ne(".arrow")],ke.prototype,"arrowEl",2);g([S({attribute:!1,type:Boolean})],ke.prototype,"SUPPORTS_POPOVER",2);g([S()],ke.prototype,"anchor",2);g([S({type:Boolean,reflect:!0})],ke.prototype,"active",2);g([S({reflect:!0})],ke.prototype,"placement",2);g([S()],ke.prototype,"boundary",2);g([S({type:Number})],ke.prototype,"distance",2);g([S({type:Number})],ke.prototype,"skidding",2);g([S({type:Boolean})],ke.prototype,"arrow",2);g([S({attribute:"arrow-placement"})],ke.prototype,"arrowPlacement",2);g([S({attribute:"arrow-padding",type:Number})],ke.prototype,"arrowPadding",2);g([S({type:Boolean})],ke.prototype,"flip",2);g([S({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],ke.prototype,"flipFallbackPlacements",2);g([S({attribute:"flip-fallback-strategy"})],ke.prototype,"flipFallbackStrategy",2);g([S({type:Object})],ke.prototype,"flipBoundary",2);g([S({attribute:"flip-padding",type:Number})],ke.prototype,"flipPadding",2);g([S({type:Boolean})],ke.prototype,"shift",2);g([S({type:Object})],ke.prototype,"shiftBoundary",2);g([S({attribute:"shift-padding",type:Number})],ke.prototype,"shiftPadding",2);g([S({attribute:"auto-size"})],ke.prototype,"autoSize",2);g([S()],ke.prototype,"sync",2);g([S({type:Object})],ke.prototype,"autoSizeBoundary",2);g([S({attribute:"auto-size-padding",type:Number})],ke.prototype,"autoSizePadding",2);g([S({attribute:"hover-bridge",type:Boolean})],ke.prototype,"hoverBridge",2);ke=g([xe("wa-popup")],ke);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hd=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oo=class extends Ee{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){Hi(e.target)?.classList.add("button-focus")}handleBlur(e){Hi(e.target)?.classList.remove("button-focus")}handleMouseOver(e){Hi(e.target)?.classList.add("button-hover")}handleMouseOut(e){Hi(e.target)?.classList.remove("button-hover")}render(){return Q`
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
    `}};oo.css=[Hd];g([ne("slot")],oo.prototype,"defaultSlot",2);g([Fe()],oo.prototype,"disableRole",2);g([Fe()],oo.prototype,"hasOutlined",2);g([S()],oo.prototype,"label",2);g([S({reflect:!0})],oo.prototype,"orientation",2);g([ae(["label","disableRole"])],oo.prototype,"handleLabelChange",1);oo=g([xe("wa-button-group")],oo);function Hi(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vd=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var st=class extends Ee{constructor(){super(...arguments),this.localize=new Ge(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof Ze?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new In;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=ta(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ea(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Bn)}else{let t=new Fn;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=ta(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ea(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Nn)}}async show(){if(!(this.open||this.disabled))return this.open=!0,ho(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,ho(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return Q`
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
          class=${$e({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};st.css=Vd;g([ne("details")],st.prototype,"details",2);g([ne("summary")],st.prototype,"header",2);g([ne(".body")],st.prototype,"body",2);g([ne(".expand-icon-slot")],st.prototype,"expandIconSlot",2);g([Fe()],st.prototype,"isAnimating",2);g([S({type:Boolean,reflect:!0})],st.prototype,"open",2);g([S()],st.prototype,"summary",2);g([S({reflect:!0})],st.prototype,"name",2);g([S({type:Boolean,reflect:!0})],st.prototype,"disabled",2);g([S({reflect:!0})],st.prototype,"appearance",2);g([S({attribute:"icon-placement",reflect:!0})],st.prototype,"iconPlacement",2);g([ae("open",{waitUntilFirstUpdate:!0})],st.prototype,"handleOpenChange",1);st=g([xe("wa-details")],st);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jd=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*da(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*da(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Wd(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&tf(t)})}var Jm=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Qm=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),ef=e=>{let t=e?.localName;if(!t||!!!Jm.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!Qm.get(n)};function tf(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(ef).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function of(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var pa=typeof window<"u"&&"ontouchstart"in window,_r=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!pa&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&of(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),pa&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),pa&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var Ud="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var qd=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=Ud[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ct(e,t,o){let n=r=>Object.is(r,-0)?0:r;return e<t?n(t):e>o?n(o):n(e)}function Gd(e=""){return`${e}${qd()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Kd="important",nf=" !"+Kd,cn=Ao(class extends Xt{constructor(e){if(super(e),e.type!==kt.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let r=t[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(nf);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?Kd:""):o[n]=r}}return Qe}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ua(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var rf=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(e.isRange){let n=e.minValue,r=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let i=ua(n,e.min,e.step),s=ua(r,e.min,e.step);if(i||s){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=i?n:r;return t.message=o(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&ua(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),le=class extends Ze{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new To(this,"hint","label"),this.localize=new Ge(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,rf()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return Ct(t,this.min,this.max)}let e=this._value??this.defaultValue;return Ct(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Zt(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new _r(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new _r(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new _r(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new _r(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=Ct(this.minValue,this.min,this.maxValue),this.maxValue=Ct(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=Ct(e,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(r(t),r(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?t:e,p=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},m=(n||o?p.end-d:d-p.start)/p.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*m)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":e.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":Wd(e,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=Ct(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of da())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=Ct(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=Ct(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=this.hasSlotController.test("reference"),i=$e({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)s.push(this.getPercentageFromValue(u));let a=Q`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${$e({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=Q`
      <div
        id="hint"
        part="hint"
        class=${$e({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?Q`
          <div id="markers" part="markers">
            ${s.map(u=>Q`<span part="marker" class="marker" style=${cn({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",d=r?Q`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",p=(u,m)=>this.withTooltip?Q`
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
                ${typeof this.valueFormatter=="function"?this.valueFormatter(m):this.localize.number(m)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){let u=Ct(this.getPercentageFromValue(this.minValue),0,100),m=Ct(this.getPercentageFromValue(this.maxValue),0,100);return Q`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${cn({"--start":`${Math.min(u,m)}%`,"--end":`${Math.max(u,m)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${cn({"--position":`${u}%`})}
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
              style=${cn({"--position":`${m}%`})}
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

          ${d} ${l}
        </div>

        ${p("thumb-min",this.minValue)} ${p("thumb-max",this.maxValue)}
      `}else{let u=Ct(this.getPercentageFromValue(this.value),0,100),m=Ct(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return Q`
        ${a}

        <div
          id="slider"
          part="slider"
          class=${i}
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
              style=${cn({"--start":`${m}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${cn({"--position":`${u}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${p("thumb",this.value)}
      `}}};le.formAssociated=!0;le.observeSlots=!0;le.css=[Yt,zn,jd];g([ne("#slider")],le.prototype,"slider",2);g([ne("#thumb")],le.prototype,"thumb",2);g([ne("#thumb-min")],le.prototype,"thumbMin",2);g([ne("#thumb-max")],le.prototype,"thumbMax",2);g([ne("#track")],le.prototype,"track",2);g([ne("#tooltip")],le.prototype,"tooltip",2);g([S()],le.prototype,"label",2);g([S({attribute:"hint"})],le.prototype,"hint",2);g([S({reflect:!0})],le.prototype,"name",2);g([S({type:Number,attribute:"min-value"})],le.prototype,"minValue",2);g([S({type:Number,attribute:"max-value"})],le.prototype,"maxValue",2);g([S({attribute:"value",reflect:!0,type:Number})],le.prototype,"defaultValue",2);g([Fe()],le.prototype,"value",1);g([S({type:Boolean,reflect:!0})],le.prototype,"range",2);g([S({type:Boolean})],le.prototype,"disabled",2);g([S({type:Boolean,reflect:!0})],le.prototype,"readonly",2);g([S({reflect:!0})],le.prototype,"orientation",2);g([S({reflect:!0})],le.prototype,"size",2);g([ae("size")],le.prototype,"handleSizeChange",1);g([S({attribute:"indicator-offset",type:Number})],le.prototype,"indicatorOffset",2);g([S({type:Number})],le.prototype,"min",2);g([S({type:Number})],le.prototype,"max",2);g([S({type:Number})],le.prototype,"step",2);g([S({type:Boolean})],le.prototype,"autofocus",2);g([S({attribute:"tooltip-distance",type:Number})],le.prototype,"tooltipDistance",2);g([S({attribute:"tooltip-placement",reflect:!0})],le.prototype,"tooltipPlacement",2);g([S({attribute:"with-markers",type:Boolean})],le.prototype,"withMarkers",2);g([S({attribute:"with-tooltip",type:Boolean})],le.prototype,"withTooltip",2);g([S({attribute:"with-label",type:Boolean})],le.prototype,"withLabel",2);g([S({attribute:"with-hint",type:Boolean})],le.prototype,"withHint",2);g([S({attribute:!1})],le.prototype,"valueFormatter",2);le=g([xe("wa-slider")],le);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xd=se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Zd(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var Ne=class extends Ee{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&Oi(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&Zd(this.anchor,t)),n=!!(t&&Zd(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Gd("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Dn(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let r=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==t);r.length>0?e.setAttribute("aria-labelledby",r.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new In;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),_i(this)),this.body.hidden=!1,this.popup.active=!0,await Hn(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Bn)}else{let e=new Fn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Dn(this),await Hn(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Nn)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,ho(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,ho(this,"wa-after-hide")}render(){return Q`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${$e({tooltip:!0,"tooltip-open":this.open})}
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
    `}};Ne.css=Xd;Ne.dependencies={"wa-popup":ke};g([ne("slot:not([name])")],Ne.prototype,"defaultSlot",2);g([ne(".body")],Ne.prototype,"body",2);g([ne("wa-popup")],Ne.prototype,"popup",2);g([S()],Ne.prototype,"placement",2);g([S({type:Boolean,reflect:!0})],Ne.prototype,"disabled",2);g([S({type:Number})],Ne.prototype,"distance",2);g([S({type:Boolean,reflect:!0})],Ne.prototype,"open",2);g([S({type:Number})],Ne.prototype,"skidding",2);g([S({attribute:"show-delay",type:Number})],Ne.prototype,"showDelay",2);g([S({attribute:"hide-delay",type:Number})],Ne.prototype,"hideDelay",2);g([S()],Ne.prototype,"trigger",2);g([S({attribute:"without-arrow",type:Boolean,reflect:!0})],Ne.prototype,"withoutArrow",2);g([S()],Ne.prototype,"for",2);g([Fe()],Ne.prototype,"anchor",2);g([ae("open",{waitUntilFirstUpdate:!0})],Ne.prototype,"handleOpenChange",1);g([ae("for")],Ne.prototype,"handleForChange",1);g([ae(["distance","placement","skidding"])],Ne.prototype,"handleOptionsChange",1);g([ae("disabled")],Ne.prototype,"handleDisabledChange",1);Ne=g([xe("wa-tooltip")],Ne);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yd=se`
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
 */var Jd=Ao(class extends Xt{constructor(e){if(super(e),e.type!==kt.PROPERTY&&e.type!==kt.ATTRIBUTE&&e.type!==kt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Yc(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Qe||t===Le)return t;let o=e.element,n=e.name;if(e.type===kt.PROPERTY){if(t===o[n])return Qe}else if(e.type===kt.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return Qe}else if(e.type===kt.ATTRIBUTE&&o.getAttribute(n)===t+"")return Qe;return Jc(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ke=class extends Ze{constructor(){super(...arguments),this.hasSlotController=new To(this,"hint"),this.localize=new Ge(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Li()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Zt(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:Jd(this.checked);return Q`
      <label
        part="base switch"
        class=${$e({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${pt(this.name)}
          value=${pt(this.value)}
          .checked=${pt(n)}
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
        class=${$e({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};Ke.shadowRootOptions={...Ze.shadowRootOptions,delegatesFocus:!0};Ke.css=[zn,Yt,Yd];g([ne('input[type="checkbox"]')],Ke.prototype,"input",2);g([S()],Ke.prototype,"title",2);g([S({reflect:!0})],Ke.prototype,"name",2);g([S({reflect:!0})],Ke.prototype,"value",1);g([S({reflect:!0})],Ke.prototype,"size",2);g([ae("size")],Ke.prototype,"handleSizeChange",1);g([S({type:Boolean})],Ke.prototype,"disabled",2);g([S({type:Boolean,attribute:!1})],Ke.prototype,"checked",1);g([S({type:Boolean,attribute:"checked",reflect:!0})],Ke.prototype,"defaultChecked",2);g([S({type:Boolean,reflect:!0})],Ke.prototype,"required",2);g([S({attribute:"hint"})],Ke.prototype,"hint",2);g([S({attribute:"with-hint",type:Boolean})],Ke.prototype,"withHint",2);g([ae(["checked","defaultChecked"])],Ke.prototype,"handleStateChange",1);g([ae("disabled",{waitUntilFirstUpdate:!0})],Ke.prototype,"handleDisabledChange",1);Ke=g([xe("wa-switch")],Ke);Ke.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qd='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var ep='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var tp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var op='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var np='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var rp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var ip='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var sp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var ap='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var lp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var cp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var dp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var pp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var up='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var hp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var mp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var fp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var gp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var bp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var wp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var vp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var yp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var xp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var kp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Sp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Cp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Lp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Ep='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Vi={"chevron-down":Qd,"chevron-up":ep,"chevron-left":tp,"chevron-right":op,check:np,xmark:rp,"circle-xmark":ip,minus:sp,plus:ap,eye:lp,"eye-slash":cp,"grip-vertical":dp,ellipsis:pp,"arrow-up":up,"arrow-down":hp,"arrow-left":mp,"arrow-right":fp,trash:gp,pencil:bp,undo:wp,"text-b":vp,"text-italic":yp,"text-underline":xp,"text-aa":kp,"text-align-left":Sp,"text-align-center":Cp,"text-align-right":Lp,"text-align-justify":Ep},$p=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;Ti("system",{resolver:(e,t,o,n)=>Vi[e]?$p(Vi[e]):yr.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});Ti("default",{resolver:e=>$p(Vi[e]??Vi.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Ap=matchMedia("(prefers-color-scheme: dark)"),Mp=()=>document.documentElement.classList.toggle("wa-dark",Ap.matches);Mp();Ap.addEventListener("change",Mp);var ha={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Tp(e,t){return!ha[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Rp(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var Pf=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,zf={round:"999px",soft:"8px",square:"0"};function _p(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,i]of Object.entries(ha))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${Pf(i)};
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
}`),e.tile!=="none"){let r=t?"0":"0.4em 0.75em",i=t?`
  width: calc(var(--mw-ic-size) + 16px) !important;
  height: calc(var(--mw-ic-size) + 16px) !important;`:"";n.push(`[data-mw-icon] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  padding: ${r} !important;${i}
  background: color-mix(in srgb, var(--color-primary) 14%, transparent) !important;
  border-radius: ${zf[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function Po(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ma(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function Op(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function Pp(e,t,o){if(o.includes("|"))return o.split("|").some(n=>Pp(e,t,n));if(o.startsWith("raw:"))return Op(t,o).trim()!=="";if(o.startsWith("field:"))return ma(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function dn(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=e;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>Pp(t,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return Op(o,s);if(s==="board.name")return Po(t.board.name);if(s==="board.tagline")return Po(t.board.tagline);if(s.startsWith("field:")){let a=ma(t,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=ma(t,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function Ip(e){return new Set(Object.keys(e.tokens.elements??{}))}var fa=e=>`[data-mw-el="${e}"]`;function ji(e,t){return typeof e=="string"?Jr[e].css:e[t]}var If={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},Ff={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},Nf={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},Bf={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},Mt=e=>`${Math.round(e*100)/100}px`,Df=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function Hf(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${Df(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${Mt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,n]=Bf[e.case];t.push(`${o}: ${n}`),e.case==="small"&&t.push("text-transform: none")}return e.spacing!==void 0&&t.push(`letter-spacing: ${Mt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),e.padX!==void 0&&t.push(`padding-left: ${Mt(e.padX)}`,`padding-right: ${Mt(e.padX)}`),e.padY!==void 0&&t.push(`padding-top: ${Mt(e.padY)}`,`padding-bottom: ${Mt(e.padY)}`),e.radius!==void 0&&t.push(`border-radius: ${Mt(e.radius)}`),e.shadow&&t.push(`box-shadow: ${If[e.shadow]}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`),e.textShadow&&t.push(e.textGradient?`filter: ${Nf[e.textShadow]}`:`text-shadow: ${Ff[e.textShadow]}`),e.width!==void 0&&t.push(`width: ${Mt(e.width)}`,"max-width: 100%"),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${Vf[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&e.radius===void 0&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...qf(e)),t}var Vf={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function jf(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.width!==void 0)&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function ga(e,t,o){let n=[];e.color&&n.push(`color: ${ji(e.color,t)}`);let r=o??pn,i=!e.gradient&&e.background?ji(e.background,t):void 0,s=[];if(e.textGradient&&s.push({image:r(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of Wf(e.texture,t))s.push({image:a,size:l,clip:"padding-box"});if(e.gradient&&s.push({image:r(e.gradient),size:"auto",clip:"padding-box"}),!s.length)i&&n.push(`background: ${i}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),i&&n.push(`background-color: ${i}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`,"background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}if(e.stroke&&n.push(`-webkit-text-stroke: ${Mt(e.stroke.width*2)} ${ji(e.stroke.color,t)}`,"paint-order: stroke fill"),e.border){let a=e.border,l=`${Mt(a.width)} ${a.style} ${ji(a.color,t)}`;n.push(a.sides==="all"?`border: ${l}`:`border-${a.sides}: ${l}`)}return n}function Wf(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,r=Math.round(e.strength*2*100)/100,i=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Fp(i),"160px 160px"]]}}}var Fp=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Uf={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function zp(e,t){let o=`<path d='${Uf[e]}'/>`;return Fp(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function qf(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,r=`${zp(t.shape,!0)} top center / ${n} repeat-x`,i=`${zp(t.shape,!1)} bottom center / ${n} repeat-x`,s=(d,p)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${p}px) no-repeat`,a=t.side==="bottom"?[i,s("top",o-1)]:t.side==="top"?[r,s("bottom",o-1)]:[r,i,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=(e.padY??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${Mt(c)}`),t.side!=="bottom"&&l.push(`padding-top: ${Mt(c)}`),l}var ba=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Np(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[i,s]of Object.entries(e.tokens.elements??{}))if(t.push(ba(fa(i),[...Hf(s),...ga(s,n)])),t.push(ba(`${fa(i)} img`,jf(s))),o[r]){let a=ga(s,n).join(),l=ga(s,r);l.join()!==a&&t.push(ba(`:root[data-theme="${r}"] ${fa(i)}`,l))}return t.filter(Boolean)}function Wi(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function Ui(e){return`${Math.round(e*1e3)/10}%`}function Or(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function Tt(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function pn(e,t=1){let o=i=>t>=1?i:`color-mix(in srgb, ${i} ${Ui(t)}, transparent)`,n=Tt(e).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${r}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function Gf(e){let t=[];for(let[o,n]of Object.entries(e)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${bt(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${pn(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&t.push(`#logo .mw-box-header {
  ${s.replace(";"," !important;")}
}`);continue}let a=`.mw-cover-${o}`;if(n.fill==="blur"){n.blur!==void 0&&t.push(`${a} .mw-cover-back img {
  filter: ${i} !important;
}`);continue}if(n.fill==="field"){t.push(`${a}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),t.push(`${a}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${i};
}`),n.blur!==void 0&&t.push(`${a}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${i} !important;
}`);continue}s&&(t.push(`${a} .mw-cover-back img {
  display: none !important;
}`),t.push(`${a} .mw-cover-back {
  ${s}
  filter: ${n.fill==="image"?i:"none"};
}`))}return t}function Kf(e){if(e.gradient)return pn(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${Ui(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function wa(e,t,o,n,r){return[...n?[`--bg-image: ${pn(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...r&&!n?[`--bg-image: ${Kf(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${Ui(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${Ui(o.panel)}, transparent);`]}var Xf={compact:.75,cozy:1,spacious:1.3},Zf={none:0,soft:.08,strong:.25};function bt(e){return`${Math.round(e*100)/100}px`}function Bp(e){let t=e.tokens,o=t.typography,n=Xf[t.shape.density],r=Zf[t.shape.shadow],i=[`--font-decorative: ${Wi(o.headingFont)}, serif;`,`--font-display: ${Wi(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${Wi(o.bodyFont)}, sans-serif;`,`--font-size-base: ${bt(o.baseSizePx)};`,`--font-size-small: ${bt(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${bt(o.baseSizePx)};`,`--font-size-large: ${bt(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${bt(4*n)};`,`--spacing-sm: ${bt(8*n)};`,`--spacing-md: ${bt(16*n)};`,`--spacing-lg: ${bt(24*n)};`,`--spacing-xl: ${bt(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${bt(t.shape.radiusPx)};`,`--radius-md: ${bt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${bt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${e.images.background&&Or(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],s=t.themes,a=s[s.defaultTheme],l=[],c=[],d=t.backgroundDim,p=f=>Or(e)==="gradient"?t.backdrop.gradient[f]:void 0,u=f=>{let C=t.backdrop?.overlay?.[f];return C&&e.images.background&&Or(e)==="photo"&&C.strength>0?{photo:e.images.background,layer:C}:void 0};l.push(`:root {
  ${[...i,...wa(a,d[s.defaultTheme],t.panelOpacity[s.defaultTheme],p(s.defaultTheme),u(s.defaultTheme))].join(`
  `)}
}`);for(let f of["light","dark"]){let C=s[f];C&&l.push(`:root[data-theme="${f}"] {
  ${wa(C,d[f],t.panelOpacity[f],p(f),u(f)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let f of["light","dark"]){let C=s[f];l.push(`@media (prefers-color-scheme: ${f}) {
  :root:has(#redirect-screen) {
    ${wa(C,d[f],t.panelOpacity[f],p(f),u(f)).join(`
    `)}
  }
}`)}let m=f=>Object.entries(t.groupColors).map(([C,v])=>`--group-${C}: ${typeof v=="string"?v:v[f]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${m(s.defaultTheme).join(`
  `)}
}`);for(let f of["light","dark"])s[f]&&l.push(`:root[data-theme="${f}"] {
  ${m(f).join(`
  `)}
}`)}for(let f of Object.keys(t.groupColors)){let C=`.group-${f}`;l.push(`${C},
${C} a:link,
${C} a:visited,
${C} a:hover,
${C} a:focus,
${C} a:active {
  color: var(--group-${f});
}`)}l.push(...Gf(t.covers??{})),l.push(..._p(t.menuIcons)),c.push(...Np(e));let h={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[f,C]of Object.entries(t.shape.corners??{})){let v=qr.filter(w=>C[w]!==void 0);if(!v.length)continue;let E=v.map(w=>`  border-${h[w]}-radius: ${bt(C[w])} !important;`).join(`
`),k=f==="header"||f==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${f} {
${E}${k}
}`)}for(let[f,C]of Object.entries(t.avatars??{})){let v=Jf(C);v.length&&l.push(`.mw-av-${f} img:not([aria-hidden="true"] img) {
${v.map(E=>`  ${E} !important;`).join(`
`)}
}`)}for(let[f,C]of Object.entries(t.typography.spotFonts??{})){let v=dl[f];v&&l.push(`${v} {
  font-family: ${Wi(C)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function Dp(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var Yf={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function Jf(e){let t=[],o=`var(${Yf[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var ya=["none","botanical","celestial","deco","minimal"];function Qf(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ye=e=>Number(e.toFixed(2));function Rt(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function tt(e,t,o,n,r){let i=o*Math.PI/180,s=e+Math.cos(i)*n,a=t+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,d=Math.cos(i)*l,p=(e+s)/2,u=(t+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${ye(e)} ${ye(t)} Q${ye(p+c)} ${ye(u+d)} ${ye(s)} ${ye(a)} Q${ye(p-c)} ${ye(u-d)} ${ye(e)} ${ye(t)}Z"/>`;let m=-Math.sin(i)*.45,h=Math.cos(i)*.45,f=(C,v,E)=>`M${ye(e+C)} ${ye(t+v)} Q${ye(p+c*E+C)} ${ye(u+d*E+v)} ${ye(s)} ${ye(a)} L${ye(e+C)} ${ye(t+v)}Z`;return`<path fill="#000" stroke="none" d="${f(m,h,1)} ${f(-m,-h,-1)}"/>`}function va(e,t,o){return`M${ye(e-o)} ${ye(t)} a${o} ${o} 0 1 0 ${ye(o*2)} 0 a${o} ${o} 0 1 0 ${ye(-o*2)} 0Z`}function Un(e,t,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:r,p=(s+c*180/o)*Math.PI/180;a.push(`${ye(e+Math.cos(p)*d)} ${ye(t+Math.sin(p)*d)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${va(e,t,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function e0(e,t){let o=t>.6,n=1+Math.round(t*3),r=e()<.5,i=e()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=tt(12,16,-60,9,o)+tt(12,12,-120,9,o):s+=tt(12,18,-35,8,o)+tt(12,14,-145,8,o)+tt(12,10,-90,7,o),r&&t>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let p=d*(70/(n+1));a+=tt(100-p-10,10,-150-e()*20,8,o),a+=tt(100+p+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)a+=tt(100,12,-90,10,o)+tt(100,12,-45,9,o)+tt(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=tt(100,16,-60,12,o)+tt(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=tt(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${va(100,12,3)} ${va(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=tt(6,30,-20,9,o)+tt(18,8,70,9,o),t>.4&&(c+=tt(9,18,-45,8,o)+tt(30,6,30,8,o)),{divider:Rt(200,24,a),mark:Rt(24,24,s),corner:Rt(48,48,c)}}function t0(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+Un(19,6,4,2.6,.9):Un(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),i=2+Math.round(t*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let d=14+c*(62/i);s+=Un(d,12+(e()-.5)*6,4,1.8+e()*1.4,.7),s+=Un(200-d,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':Un(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let d=c/l,p=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,u=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=Un(p,u,4,c%2?2:3.2,.9)}return{divider:Rt(200,24,s),mark:Rt(24,24,r),corner:Rt(48,48,a)}}function o0(e,t){let o=3+Math.round(t*4),n=e()<.6,r=(d,p,u)=>{let h="";for(let f=0;f<o;f++){let C=Math.PI-f*Math.PI/o-(f===0?0:.035),v=Math.PI-(f+1)*Math.PI/o+(f===o-1?0:.07/2);h+=`M${ye(d)} ${ye(p)} L${ye(d+Math.cos(C)*u)} ${ye(p-Math.sin(C)*u)} A${u} ${u} 0 0 1 ${ye(d+Math.cos(v)*u)} ${ye(p-Math.sin(v)*u)}Z `}return`<path fill="#000" stroke="none" d="${h.trim()}"/>`},i=(d,p,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${p-u} L${d+u} ${p} L${d} ${p+u} L${d-u} ${p}Z M${d} ${p-u/2} L${d+u/2} ${p} L${d} ${p+u/2} L${d-u/2} ${p}Z M${d} ${p-u/5} L${d+u/5} ${p} L${d} ${p+u/5} L${d-u/5} ${p}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let d=0;d<l;d++){let p=4+d*6;c+=`<path stroke-width="1.2" d="M${p} 44 V${p} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:Rt(200,24,a),mark:Rt(24,24,s),corner:Rt(48,48,c)}}function n0(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:Rt(200,24,i),mark:Rt(24,24,r),corner:Rt(48,48,s)}}function Hp(e){let t=e.family;if(!ya.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=Qf(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),r=t==="botanical"?e0(o,n):t==="celestial"?t0(o,n):t==="deco"?o0(o,n):n0(o,n);return{...r,corner:r0(r.corner)}}function r0(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${ye(Number(o)*1.9)}"`)}var i0=["forums","posts","profile","topics","members","stats"];function Pr(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=s0(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...i0]:[]}}function Vp(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function s0(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var a0=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function jp(e,t){return a0.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function qi(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function l0(e,t,o){let n=t.modifiers??{};for(let i of Object.keys(o))if(!(i in n))throw new Error(`${t.id} has no option "${i}"`);let r=t.bodyClass?[t.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${t.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${e.toLowerCase()}-${i}-${String(a)}`)}return r}function c0(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var d0=["above","under","left","right","footer"];function p0(e){let t=Object.fromEntries(d0.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(t[`zone-${r}`]+=i),"")),...t}}function Wp(e,t,o,n=!1){let r=(h,f)=>n?h.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(C,v,E)=>`<${v} data-mw-container="${f}"${/\sdata-mw-el=/.test(E)?"":` data-mw-el="page.${f}@0"`}${E}>`):h,i={...o,navigation:r(o.navigation,"navigation"),crumbs:r(o.crumbs,"crumbs")},s=p0(i.header),a=h=>`      <div id="logo"${n?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${h}
      </div>`,l=e.layout?.page;if(!l)return{...s,...c0(e,t,i.navigation),logo:a(s.header),crumbs:i.crumbs};let c=al(t.modifiers),d={header:Ur(a(s.header),"header"),navigation:Ur(i.navigation,"navigation"),crumbs:Ur(i.crumbs,"crumbs")},p=h=>h.map(f=>d[f]).join(`
`),u={...s,navigation:"","navigation-below":"",logo:"",crumbs:""},m=[...l.regions.top];c==="side"?u.navigation=d.navigation:m[0]==="navigation"&&(u.navigation=d[m.shift()]),u.logo=p(m),u.crumbs=p(l.regions.under);for(let h of["left","right"]){let f=l.regions[h].filter(k=>!(k==="navigation"&&c==="side"));if(!f.length)continue;let C=`zone-${h}`,v=`<aside class="mwz mwz-side mwz-${h}" aria-label="${h==="left"?"Left":"Right"} side">`,E=u[C]&&/<aside\b[^>]*>/.exec(u[C]);u[C]=E?u[C].replace(E[0],`${E[0]}${p(f)}`):`${v}${p(f)}</aside>`}return l.regions.bottom.length&&(u["zone-footer"]=`${p(l.regions.bottom)}${u["zone-footer"]}`),u}function u0(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function Up(e,t,o){let n=[],r=Ie.flatMap(v=>l0(v,t[v].manifest,e.parts[v].modifiers));for(let v of Ie)r.push(`mw-part-${v}-${e.parts[v].part.split(".").pop()}`);let i=e.tokens.forumImages,s=i.style==="auto"?t.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?t.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",d=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let p=e.tokens.ornament,u=Hp(p);u&&r.push(`mw-ornament-${p.family}`,...Vp(Pr(p)));for(let[v,E]of Object.entries(u??{})){let k=jp(v,E);k&&n.push({check:"ornament",message:k})}let m=u?`:root {
  --orn-divider: ${qi(u.divider)};
  --orn-mark: ${qi(u.mark)};
  --orn-corner: ${qi(u.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,h=e.tokens.themes,f={"theme-init":o.themeInit.trim(),"fonts-href":Dp(e),"body-class":r.join(" "),"theme-toggle":h.light&&h.dark?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":dn(o.baseJs,e,{"default-theme":h.defaultTheme,"toggle-config":u0(e)}).trim(),"native-script":o.nativeJs.trim()};return{css:[Bp(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...Ie.map(v=>t[v].css),...e.layout?.page?[ll(e.layout.page)]:[]].join(`
`),bodyClasses:r,raw:f,issues:n}}var h0=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),xa=new Set(["script","style","textarea","title"]),m0=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),f0=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function un(e,t,o){let n=e.indexOf(o,t);return n<0?e.length:n+o.length}function g0(e,t){let o=t+1;for(;o<e.length;){let n=e[o];if(e.startsWith("<!--",o))o=un(e,o+4,"-->");else if(e.startsWith("{{",o))o=un(e,o+2,"}}");else if(n==='"'||n==="'"){let r=o+1;for(;r<e.length&&e[r]!==n;)r=e.startsWith("<!--",r)?un(e,r+4,"-->"):r+1;o=r+1}else{if(n===">")return o;o++}}return e.length-1}function b0(e,t){let o=[],n=new Map,r=[],i=[0],s=[],a="",l=d=>{a&&(o.push({k:"text",s:a}),r.push(s.map(p=>p.tok)),a=""),r.push(s.map(p=>p.tok)),o.push(d)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let D=un(e,c+4,"-->");a+=e.slice(c,D),c=D;continue}if(e.startsWith("<%",c)){let D=un(e,c+2,"%>");l({k:"raw",s:e.slice(c,D)}),c=D;continue}if(e.startsWith("{{",c)){let D=un(e,c+2,"}}"),W=e.slice(c,D),P=/^\{\{slot:([\w-]+)\}\}$/.exec(W),U=/^\{\{#(if|unless) /.exec(W),K=/^\{\{\/(if|unless)\}\}$/.exec(W);P?l({k:"slot",name:P[1]}):U?l({k:"ifo",s:W,kind:U[1]}):K?l({k:"ifc",s:W,kind:K[1]}):a+=W,c=D;continue}if(e[c]!=="<"){a+=e[c],c++;continue}let d=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(d){let D=d[1].toLowerCase(),W=s.map(P=>P.tag).lastIndexOf(D);W>=0?(l({k:"close",s:d[0],tag:D}),n.set(s[W].tok,o.length-1),s.length=W,i.length=W+1):a+=d[0],c+=d[0].length;continue}let p=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!p){a+=e[c],c++;continue}let u=p[1].toLowerCase(),m=g0(e,c),h=e.slice(c,m+1),f=h0.has(u)||/\/\s*>$/.test(h),C=s[s.length-1],v=s.length,E=i[v];i[v]=E+1;let k=C?`${C.path}.${E}`:String(E),w=(C?.locked??!1)||f0(h),F=!w&&!m0.has(u)&&!u.startsWith("mw-")&&!(C&&C.tag==="svg")?`${t}@${k}`:null;if(c=m+1,xa.has(u)||u==="svg"){let D=u==="svg"?"</svg>":`</${u}`,W=e.indexOf(D,c),P=W<0?e.length:W,U=W<0?e.length:u==="svg"?W+6:un(e,W,">");l({k:"open",s:h,tag:u,self:!1,inner:e.slice(c,P),close:e.slice(P,U),addr:F,jcink:w}),xa.has(u)&&(i.length=v+1),c=U;continue}l({k:"open",s:h,tag:u,self:f,addr:F,jcink:w}),f||(s.push({tag:u,path:k,locked:w,tok:o.length-1}),i.length=v+2,i[v+1]=0)}return l({k:"text",s:""}),{toks:o,closes:n,elStack:r}}var w0=(e,t)=>e.length===t.length&&e.every((o,n)=>o===t[n]);function v0(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function qp(e){return e.some(t=>t.t==="text"&&v0(t.raw)||t.t==="if"&&qp(t.kids))}function Gp(e,t){let{toks:o,closes:n,elStack:r}=b0(e,t),i=new Set,s=new Set,a=[];o.forEach((m,h)=>{if(m.k==="ifo")a.push({tok:h,kind:m.kind});else if(m.k==="ifc"){let f=a.map(k=>k.kind).lastIndexOf(m.kind);if(f<0)return;let C=a[f].tok;a.length=f;let v=r[C],E=r[h];if(w0(v,E))i.add(C),i.add(h);else for(let k of[...v.filter(w=>!E.includes(w)),...E.filter(w=>!v.includes(w))])s.add(k)}});let l=[],c=[],d=()=>c.length?c[c.length-1].node.kids:l,p=m=>{if(!m)return;let h=d(),f=h[h.length-1];f?.t==="text"?f.raw+=m:h.push({t:"text",raw:m})},u=[];o.forEach((m,h)=>{switch(m.k){case"text":p(m.s);break;case"raw":d().push({t:"raw",raw:m.s});break;case"slot":d().push({t:"slot",name:m.name});break;case"ifo":if(!i.has(h))p(m.s);else{let f={t:"if",open:m.s,close:"",kids:[]};d().push(f),c.push({node:f,tok:h})}break;case"ifc":if(!i.has(h))p(m.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let f=c.pop();f.node.close=m.s}break;case"open":{let f={t:"el",tag:m.tag,open:m.s,close:"",kids:[],addr:m.addr,locked:m.jcink?"jcink":null};d().push(f),u.push({node:f,tok:h}),m.inner!==void 0?(m.inner&&f.kids.push({t:"raw",raw:m.inner}),f.close=m.close??"",xa.has(m.tag)&&!f.locked&&(f.locked="script")):m.self||c.push({node:f,tok:h});break}case"close":{let f=c.pop();for(;f&&!(f.node.t==="el"&&n.get(f.tok)===h);)f=c.pop();f&&(f.node.close=m.s);break}}});for(let{node:m,tok:h}of u)m.locked||(s.has(h)?m.locked="if-span":qp(m.kids)&&(m.locked="text-box"));return l}function ka(e){let t="";for(let o of e)o.t==="text"||o.t==="raw"?t+=o.raw:o.t==="slot"?t+=`{{slot:${o.name}}}`:t+=o.open+ka(o.kids)+o.close;return t}var La=e=>`<mw-elp a="${e}"></mw-elp>`,y0=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),x0=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),k0=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function S0(e){let t=new Set;for(let o of Object.values(e))for(let n of o.pieces)Me(n.id)&&t.add(n.id.slice(3));return t}var C0=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Sa=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function Ca(e,t,o,n,r,i,s){let a=l=>{let c=n.length;for(;c>0&&n[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let p=Sa(l.open,"a");p&&s.set(p,{tree:e,node:l,chain:o,siblings:t,tpl:r,tplStart:a(r)});continue}let c=Sa(l.open,"data-mw-el"),d=C0(c,r);c&&!i.has(c)&&i.set(c,{tree:e,node:l,chain:o,siblings:t,tpl:d,tplStart:a(d)}),Ca(e,l.kids,[...o,l],[...n,d],d,i,s)}else l.t==="if"&&Ca(e,l.kids,[...o,l],[...n,r],r,i,s)}function L0(e,t,o){if(!t&&!o)return e;let n=/^<([a-zA-Z][\w:-]*)/.exec(e),r=e.slice(n[0].length);if(o){let i=/\sstyle="([^"]*)"/.exec(r);i?r=r.replace(i[0],` style="${o};${i[1]}"`):t=`${t} style="${o}"`.trim()}return`<${n[1]}${t?` ${t}`:""}${r}`}function E0(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),o=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:o}}function Kp(e,t,o,n){let r=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(r=0;r<e.chain.length&&r<t.chain.length&&e.chain[r]===t.chain[r];)r++;let i={...e.node,open:L0(e.node.open,o,n)},s=y0.has(e.node.tag)?"span":"div";for(let a=e.chain.length-1;a>=r;a--){let l=e.chain[a];if(l.t==="if")i={t:"if",open:l.open,close:l.close,kids:[i]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(i={t:"el",tag:s,open:`<${s} class="${c}" style="display:contents">`,close:`</${s}>`,kids:[i],addr:null,locked:null})}}return i}function Xp(e,t){for(let o=e.length-1;o>=0;o--){let n=e[o];n.t!=="el"&&n.t!=="if"||(Xp(n.kids,t),n.t==="if"&&t.has(n)&&n.kids.every(r=>r.t==="text"&&!r.raw.trim())&&e.splice(o,1))}}var $0=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function Ea(e,t){let o=S0(t),n=Object.entries(t).filter(([d])=>d.startsWith("el:"));if(!o.size&&!n.length)return e;let r={},i=new Map,s=new Map;for(let[d,p]of Object.entries(e))!p.includes("data-mw-el=")&&!p.includes("<mw-elp")||(r[d]=Gp(p,d),Ca(d,r[d],[],[],"",i,s));if(!Object.keys(r).length)return e;for(let d of o){let p=i.get(d);if(!p)continue;let u=[s.get(d),...n.filter(([,m])=>m.pieces.some(h=>h.id===`el:${d}`)).map(([m])=>i.get(m.slice(3)))];for(let m of u)if(m&&(m.node===p.node||m.chain.includes(p.node)))throw new Error(`${d} cannot move inside itself`)}let a=[];for(let[d,p]of n){let u=i.get(d.slice(3));if(!u)continue;let m=p.pieces.filter(v=>!v.hidden&&Me(v.id)&&i.has(v.id.slice(3)));if(m.length&&(u.node.locked||x0.has(u.node.tag)||k0.has(u.node.tag)))throw new Error(`${d} cannot hold other elements`);let h={t:"raw",raw:""},f=u.node.kids.findIndex(v=>v.t==="el"&&p.pieces.some(E=>E.id===`el:${Sa(v.open,"data-mw-el")}`));u.node.kids.splice(f>=0?f:u.node.kids.length,0,h);let C={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};a.push({into:u.node.kids,at:h,node:()=>A0(p,m,(v,E,k)=>Kp(i.get(v.id.slice(3)),C,E,k))})}for(let[d,p]of s){let u=i.get(d),{attrs:m,style:h}=E0(p.node.open);a.push({into:p.siblings,at:p.node,node:()=>u?Kp(u,p,m,h):{t:"text",raw:""}})}let l=new Set;for(let d of o){let p=i.get(d);if(p){$0(p);for(let u of p.chain)u.t==="if"&&l.add(u)}}for(let d of Object.values(r))Xp(d,l);for(let d of a){let p=d.into.indexOf(d.at);p>=0&&d.into.splice(p,1,d.node())}let c={...e};for(let[d,p]of Object.entries(r))c[d]=ka(p);return c}function A0(e,t,o){let n=()=>({t:"text",raw:`
`}),r=l=>l.flatMap((c,d)=>d?[n(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:r(t.map(l=>o(l,"","")))};let i=t.map(l=>l.cell).filter(Boolean),s={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,rr(i)),fill:!1,gapX:e.grid.gapX,gapY:e.grid.gapY,rowMin:e.grid.rowMin,cells:i},a=t.map(l=>{if(!l.cell)return o(l,"","");let{attrs:c,style:d}=oi(l.cell,l.layer);return o(l,c,d)});return{t:"el",tag:"div",open:ti(s,void 0,!0),close:"</div>",kids:[n(),...r(a),n()],addr:null,locked:null}}function Zp(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{}}}var Yp=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),Jp=e=>typeof e=="string"?e:e.kind;function M0(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function Qp(e,t,o,n){let r=(s,a)=>{let l=o(s);return e.template==="wrapper"&&(l=Tp(l,Jp(s.entry))),a&&(l=a(l)),n&&(l=M0(l,`data-mw-piece="${n}/${s.id}" data-mw-kind="${Jp(s.entry)}"`)),l};if(t.grid){if(!t.pieces.length&&!n)return"";let s=t.grid,a=e.grid??Do,l=t.pieces.map(p=>p.cell),c={cols:s.cols,rows:Math.max(s.rows??1,rr(l)),fill:!!a.fill&&!!e.grid,gapX:s.gapX,gapY:s.gapY,rowMin:s.rowMin,cells:l},d=t.pieces.map(p=>r(p,u=>{let{attrs:m,style:h}=oi(p.cell,p.layer);return T0(u,m,h)}));return Yp(e,[`${ti(c,n,!e.grid)}
${d.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(s=>r(s));return Yp(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function T0(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?`${o};${r[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${s}"${i}${n[3]}>`+e.slice(n.index+n[0].length)}var eu=/\{\{label:(\w+)\|([^}]*)\}\}/g,R0=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function _0(e){return[...e.matchAll(eu)].map(t=>({role:t[1],label:t[2]}))}function tu(e,t,o){let n=new Set(t.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${e} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!qt(r))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(r=>o.hide?.includes(r.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function O0(e,t){let o=new Set(t?.hide??[]);return e.replace(R0,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(eu,(n,r,i)=>t?.labels?.[r]!==void 0?Po(t.labels[r]):i)}function P0(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>t?.labels?.[r]!==void 0?Po(t.labels[r]):i)}var Gi=e=>typeof e=="string"?e:e.kind,z0=e=>so.includes(e),I0={fact:"fact",link:"link"},ou=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function F0(e,t){let o=Gi(t);return ou(t)?I0[o]:e.blocks[o]}var Ki=(e,t)=>t.block??F0(e,t.entry),N0=e=>e.block?`b:${e.block}`:ou(e.entry)?`${Gi(e.entry)}-styled`:Gi(e.entry);function nu(e,t,o){let n=ao.exec(o)?.[2];return n?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${n}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(r,i,s)=>`${i}="${s}-${n}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(r,i,s)=>`${i}="${s.split(/\s+/).map(a=>`${a}-${n}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(r,i,s)=>`${i}="#${s}-${n}"`):e}function B0(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!Ln(e.text))throw new Error("Bad words for a text piece");return}if(!qt(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=Ll))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!Cn(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?Sl:Cl;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function ru(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(t.kind==="text"){if(s==="text")return Po(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return Po(t.label);if(s==="style")return t.style?` mwb-s-${t.style}`:"";if(s==="href"&&t.kind==="link")return Po(t.href);if(s==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${t.kind}`)})}var D0=/\{\{slot:([\w-]+)\}\}/g;function Xi(e,t){let o=e.slots??{};for(let r of Object.keys(t.slots??{}))if(!(r in o))throw new Error(`${e.id} has no slot "${r}"`);let n={};for(let[r,i]of Object.entries(o)){let s=t.slots?.[r]??Kt(Zp(i));if(s.pieces.length>mt)throw new Error(`${e.id} slot "${r}" holds more than ${mt} pieces`);let a=new Set;for(let l of s.pieces){let c=Gi(l.entry);if(Me(l.id)){if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id);continue}if(!(c in Ut))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!i.blocks[c])throw new Error(`${e.id} slot "${r}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(z0(c)){B0(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id)}if(s.grid){for(let l of s.pieces)if(!l.cell)throw new Error(`${e.id} slot "${r}": "${l.id}" has no cell`)}n[r]=s}return n}function H0(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function iu(e,t,o,n,r,i=!1){let s=Xi(o,n),a=e,l=new Set;for(;/\{\{slot:/.test(a);)if(a=a.replace(D0,(d,p)=>{if(l.has(p)&&t!=="wrapper")throw new Error(`${o.id} slot "${p}" shows twice`);return l.add(p),c(p)}),l.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return a;function c(d){let p=H0(o,d,t);return Qp(p,s[d],u=>{if(Me(u.id))return La(u.id.slice(3));let m=Ki(p,u),h=nu(r(m),m,u.id);return typeof u.entry!="string"?ru(h,u.entry,f=>`<!-- |field_${f}| -->`):(u.settings&&tu(`${o.id} slot "${d}" ${u.entry}`,_0(h),u.settings),O0(h,u.settings))},i?`${o.section}/${d}`:void 0)}}function su(e,t,o,n=!1,r=()=>{}){if(!e.includes("<mw-slotset"))return e;let i=Xi(t,o);return e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(s,a,l)=>{let c=new Map;for(let h of l.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))c.set(h[1],h[2]);let d=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],p=d?JSON.parse(d):{},u=i[a];if(!u)throw new Error(`${t.id} has no slot "${a}"`);let m=t.slots[a];return Qp(m,u,h=>{if(Me(h.id))return La(h.id.slice(3));let f=Ki(m,h),C=nu(c.get(N0(h))??(h.block?r(h.block):void 0)??"",f,h.id);return typeof h.entry!="string"?ru(C,h.entry,v=>p[v]??""):(h.settings&&tu(`${t.id} slot "${a}" ${h.entry}`,[...C.matchAll(/<mw-f k="(\w+)">/g)].map(v=>({role:v[1],label:""})),h.settings),P0(C,h.settings))},n?`${t.section}/${a}`:void 0)})}function au(e,t,o,n){if(!e.slots)return t;let r=Xi(e,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)Me(c.id)||i.add(Ki(e.slots[a],c));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[t,...s].join(`
`):t}function lu(e,t,o){let n={...e.fields};if(!e.slots)return n;let r=Xi(e,t);for(let[i,s]of Object.entries(r))for(let a of s.pieces){if(Me(a.id))continue;let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[d,p]of Object.entries(o(Ki(e.slots[i],a))??{}))c?.hide?.includes(d)||(n[d]=c?.labels?.[d]?{...p,label:c.labels[d]}:p);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function cu(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var du=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function pu(e){let t=Bo[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function V0(e,t){let o=Bo[e],n=du(t?.words?.trim()||o.label),r=t?.emoji?.trim(),i=t&&r&&Kr(r)?t.show:"words";if(i==="words"&&n===o.label)return pu(e);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${du(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${e}'>${l}${c}</${s}>`}function uu(e,t){if(!t)return e;for(let o of Gr){let n=V0(o,t[o]),r=pu(o);n!==r&&(e=j0(e,r,n))}return e}function j0(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var W0=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function hu(e,t){return t==="all"?e:e.replace(W0,(o,n)=>t.has(n)?o:"")}function mu(e,t,o,n={}){let r={};for(let C of Ie){let v=e.parts[C].part,E=t.parts[v];if(!E)throw new Error(`Preview data for ${v} is not loaded`);if(E.manifest.section!==C)throw new Error(`${v} is a ${E.manifest.section} part, not ${C}`);r[C]=E}let i=Object.fromEntries(Ie.map(C=>{let v=r[C];return[C,{manifest:v.manifest,css:au(v.manifest,v.css,Mn(e,C),E=>v.blocks[E]?.css??t.blocks?.[E]?.css??"")}]})),s=Up(e,i,{...t.base,wrapper:""}),a=C=>r[C].pages[o],l={...t.page.cores,"core-CSS":`<style>
${s.css}
</style>`};if(n.markPieces){let C=v=>`<mw-mark data-k="${v}" style="display:block;height:0;margin:0"></mw-mark>`;l["core-BOARD_HEADER"]=`${C("ad")}${l["core-BOARD_HEADER"]??""}${C("adend")}`}let c=e.layout?.boxes??{},d={};for(let C of["header","navigation"]){let v=Ie.find(w=>r[w].manifest.slot===C),E=v?a(v)?.wrapper:void 0;if(!v||!E)continue;let k=r[v];d[C]=iu(E,"wrapper",k.manifest,Mn(e,v),w=>t.page.blocks?.[w]??k.blocks[w]?.html??t.blocks?.[w]?.html??"",n.markPieces)}let p=Ea(d,c),u=C=>p[C]!==void 0?dn(p[C],e,l):"",m=Ie.map(C=>{let v=a(C)?.crumbs;return v?dn(v,e,l):""}).join(""),h=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(C,v,E)=>{let k=a(v),w=k?.regions[Number(E)];if(w===void 0)throw new Error(`${r[v].manifest.id} has no region ${E} on the ${o} page`);let F=v,D=su(w,r[F].manifest,Mn(e,F),n.markPieces,W=>t.blocks?.[W]?.html);return dn(Ea({r:D},c).r,e,k.values)}),f=dn(t.page.shell,e,{...s.raw,...l,"core-BOARD":h,...Wp(e,r.navigation.manifest,{header:u("header"),navigation:u("navigation"),crumbs:m},n.markPieces),"license-comment":""});return f=hu(f,n.inspect?"all":Ip(e)),e.tokens.menuIcons||(f=Rp(f)),f=uu(f,e.tokens.buttons),n.theme&&(f=f.replace("<html",`<html data-theme="${n.theme}"`)),{html:f,issues:s.issues}}var fu="A-Za-z0-9_-",$a=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,Zi=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function gu(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function bu(e,t=Math.random){let o=new Set;for(let u of e.matchAll($a))for(let m of u[3].split(/\s+/))m&&o.add(m);let n=new Set,r=[];for(let u of e.matchAll(Zi)){gu(u[2],m=>(n.add(m),m));for(let m of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(m[1])}let i=e.replace(Zi,"").replace($a," "),s=u=>new RegExp(`(^|[^${fu}])${u.replace(/[-]/g,"\\-")}($|[^${fu}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(h=>u.includes(h))||s(u))continue;let m;do m="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(m));c.add(m),l.set(u,m),a[m]=u}let d=u=>l.get(u)??u;return{html:e.replace($a,(u,m,h,f)=>`${m}${h}${f.split(/(\s+)/).map(d).join("")}${h}`).replace(Zi,(u,m,h,f)=>m+gu(h,d)+f),map:a}}function wu(e){return e.replace(Zi,(t,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}var U0={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},q0=["wrapper","profile","memberlist_row","mini_profile","post_row"],no="Can't go here.";function Yi(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function Aa(e,t){if(e.fields&&!q0.includes(t))return`${no} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${no} This piece only works in the page frame.`;let o=e.fits.find(r=>r!==t)??e.fits[0],n=o?U0[o]:void 0;return n?`${no} This piece shows ${n}.`:`${no} This spot does not take this piece.`}var Ji=class extends Error{},re=e=>{throw new Ji(e)};function et(e){let t=e.entry;return typeof t=="string"?Ut[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function xu(e,t,o){let n=structuredClone(e),r=[],i=new Set;try{Oa(n,t,o,r,i)}catch(a){if(a instanceof Ji||Yl(a))return{ok:!1,reason:a.message};throw a}let s=ci(n,o,i);return s.length?{ok:!1,reason:s[0]}:{ok:!0,spec:n,notes:r}}function vu(e,t,o){let n=/^slot:([^/]+)\/([\w-]+)$/.exec(o);if(!n)return null;let r=t.parts[n[1]]?.section;return r&&e.parts[r]?.part===n[1]?{section:r,slot:n[2]}:null}function Ma(e,t,o){let n=o(e.layout?.boxes[t]?.pieces??[]);sr(e,t,n.length?{pieces:n}:null)}function ot(e,t,o,n){let r=e.parts[t.section],i=r&&o.parts[r.part]?.slots[t.slot];if(!r||!i)return re(`There is no spot "${t.slot}" here`);let s=Wo(t.section,i.template);return n.add(s),{spec:e,ref:t,pick:r,def:i,a:structuredClone(Uo(e,t.section,i,t.slot)),component:s,lib:o}}function nt(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,r)=>Lo(n.cell,r.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;sr(e.spec,Gt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Kt(e.def))?null:t)}function Ra(e){e.a.grid||(e.a.lined&&re("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=lr(e.a,e.def))}var ku=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),_a=(e,t)=>e.section===t.section&&e.slot===t.slot;function bo(e,t){let o=e.a.pieces.findIndex(r=>r.id===t);if(o<0)return re("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function yu(e,t){let o=bo(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:r,layer:i,...s}=o.piece;return s}function Ta(e,t,o){e.a.pieces.some(a=>a.id===t.id)&&re(`${et(t)} is already in this spot`);let n=Me(t.id)?G0(e,t.id.slice(3)):K0(e.lib,e.def,t);if(n&&re(n),o.kind==="insert"){e.a.grid&&re("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(d=>!d.hidden),l=Math.max(0,Math.min(a.length,Math.round(o.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}Ra(e);let r=ei(o.cell,e.a.grid.cols),i=o.cell;if(!r||r.c!==i.c||r.w!==i.w||r.r!==i.r||r.h!==i.h||r.r+r.h-1>De)return re("That place is outside the grid");let s=Cu(e.a.pieces,r);e.a.pieces.push({...t,cell:r,...s?{layer:s}:{}})}function G0(e,t){let o=$s(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return o?o.startsWith("cannot go in")?Aa({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):o.startsWith("stays in")?`${no} It stays with the rest of its template.`:o==="cannot move inside itself"?`${no} That spot is inside it.`:o.startsWith("is read by a script")?`${no} The skin's script looks for it where it is.`:`${no} This part stays where it is.`:null}function K0(e,t,o){if(!Es(e,t,o))return null;let n=At(t,o),r=n?e.scope?.[n]:void 0;return r?Aa(Yi(r),t.template):`${no} This spot does not take ${et(o)}.`}function Su(e,t){return(dt(e.spec,e.lib).get(e.component)??[]).flatMap(n=>n.arrangement.pieces.filter(r=>!(t&&_a(n,t.slot)&&r.id===t.id)))}function X0(e,t,o,n,r){let i=Ue(e.entry),s=At(t.def,e),{block:a,...l}=e,c=o.def.blocks[i]?l:{...l,...s?{block:s}:{}};At(o.def,c)!==s&&c.settings&&(delete c.settings,r.push(`${et(c)} takes this spot's look, so its settings start fresh`));let d=Su(o,{slot:n,id:n.id});if(d.some(p=>p.id===c.id)){let p=_e(c.entry)?ai(d,i):si(d);if(!p)return re(`This part of the skin has ${et(c)} as many times as it can`);c.id=p}return c}function Z0(e,t){let o=e.grid.cols,n=e.pieces.filter(i=>!i.hidden&&i.cell).map(i=>i.cell),r={...t,c:t.c+t.w};return r.c+r.w-1<=o&&!n.some(i=>Ho(i,r))?r:{...t,r:Math.min(De-t.h+1,ku(e.pieces)+1)}}function Cu(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&Ho(n.cell,t));return o.length?Math.min(En,Math.max(...o.map(n=>n.layer??0))+1):0}function Y0(e,t,o,n,r){let i=Math.floor(t/e),s=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-s+1:i,d={c:s,w:c,r:o,h:1};return n&&(d.x=n),r&&(d.y=r),s+=c,d})}function Oa(e,t,o,n,r){switch(t.t){case"region":case"size":case"sideWidth":return Zl(e,t,o,n);case"drop":{let i=ot(e,t.piece,o,r),s=_a(t.piece,t.target.slot),a=s?i:ot(e,t.target.slot,o,r),l=yu(i,t.piece.id),c=s||Me(l.id)?l:X0(l,i,a,t.piece,n);Ta(a,c,t.target),nt(i),s||nt(a);return}case"add":{let i=ot(e,t.target.slot,o,r),s=structuredClone(t.entry);_e(s)||(s.kind==="link"?qt(s.label)&&Cn(s.href):s.kind==="fact"?qt(s.label)&&Number.isInteger(s.field)&&s.field>0:Ln(s.text))||re("That piece needs its words checked");let a=dt(e,o).get(i.component)??[],l=Ue(s),c=_e(s)?ai(qo(a),l):si(qo(a));if(!c)return re(`This part of the skin has ${et({entry:s})} as many times as it can`);let d=i.def.blocks[l]?void 0:t.block??a.map(u=>u.def.blocks[l]).find(u=>u);Ta(i,{id:c,entry:s,...d?{block:d}:{}},t.target),nt(i);return}case"copy":{let i=ot(e,t.piece,o,r),s=bo(i,t.piece.id);s.list!=="pieces"&&re("Show it first");let a=At(i.def,s.piece);a&&o.scope?.[a]?.copyable===!1&&re(`${et(s.piece)} holds a spot of its own, so it can't be copied`);let l=Su(i),c=_e(s.piece.entry)?ai(l,Ue(s.piece.entry)):si(l);if(!c)return re(`This part of the skin has ${et(s.piece)} as many times as it can`);let{cell:d,layer:p,hidden:u,...m}=structuredClone(s.piece),h={...m,id:c};if(i.a.grid&&d){let f=Z0(i.a,d),C=Cu(i.a.pieces,f);i.a.pieces.push({...h,cell:f,...C?{layer:C}:{}})}else i.a.pieces.splice(s.i+1,0,h);n.push(`${et(h)} copied`),nt(i);return}case"resize":{let i=ot(e,t.piece,o,r);Ra(i);let s=bo(i,t.piece.id);s.list!=="pieces"&&re("Show it first");let a=s.piece.cell,l={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(l.c<1||l.r<1)&&re("It does not fit there"),(l.w<1||l.h<1||l.c+l.w-1>i.a.grid.cols||l.r+l.h-1>De)&&re("It does not fit there"),s.piece.cell=l,nt(i);return}case"align":{let i=ot(e,t.piece,o,r);Ra(i);let s=bo(i,t.piece.id);s.list!=="pieces"&&re("Show it first");let a={...s.piece.cell};for(let l of["x","y"]){if(!(l in t))continue;let c=t[l];c===void 0?delete a[l]:zt.includes(c)?a[l]=c:re("Unknown line-up")}s.piece.cell=a,nt(i);return}case"remove":{let i=ot(e,t.piece,o,r);if(Me(t.piece.id)){let s=bo(i,t.piece.id);i.a.pieces[s.i]={...s.piece,hidden:!0}}else yu(i,t.piece.id);nt(i);return}case"dropEl":{if(!o.elements)return re("This library cannot move elements");let i=As(e,t.el),s=i&&vu(e,o,i.key);if(s)return Oa(e,{t:"drop",piece:{...s,id:`el:${t.el}`},target:t.target},o,n,r);i&&Ma(e,i.key,l=>l.filter(c=>c.id!==`el:${t.el}`));let a=ot(e,t.target.slot,o,r);Ta(a,{id:`el:${t.el}`,entry:ir},t.target),nt(a);return}case"hideEl":case"showEl":{let i=As(e,t.el),s=i&&vu(e,o,i.key);if(s)return Oa(e,{t:t.t==="hideEl"?"hide":"show",piece:{...s,id:`el:${t.el}`}},o,n,r);let a=`el:${t.el}`;if(t.t==="showEl"){if(!i)return re("It shows already");Ma(e,i.key,c=>c.filter(d=>d.id!==a));return}if(i)return re("It is hidden already");if(!o.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return re("This part stays where it is");let l=t.el.replace(/\.\d+$/,"");if(l===t.el)return re("Hide the whole piece instead");Ma(e,`el:${l}`,c=>[...c,{id:a,entry:ir,hidden:!0}]);return}case"hide":case"show":{let i=ot(e,t.piece,o,r),s=bo(i,t.piece.id);if(s.list==="held"==(t.t==="hide"))return re(t.t==="hide"?"It is hidden already":"It shows already");let a={...s.piece};t.t==="hide"?a.hidden=!0:(delete a.hidden,i.a.grid&&(!a.cell||a.cell.c+a.cell.w-1>i.a.grid.cols)&&(a.cell={c:1,w:i.a.grid.cols,r:Math.min(De,ku(i.a.pieces)+1),h:1})),i.a.pieces[s.i]=a,nt(i);return}case"layer":{let i=ot(e,t.piece,o,r);if(!i.a.grid)return re("Only pieces placed freely stack");let s=bo(i,t.piece.id);s.list!=="pieces"&&re("Show it first");let a=s.piece.layer??0,l=i.a.pieces.filter(p=>p!==s.piece&&!p.hidden).map(p=>p.layer??0),c={front:Math.max(a,...l.map(p=>p+1)),back:Math.min(a,...l.map(p=>p-1)),forward:a+1,backward:a-1}[t.to],d=Math.max(-En,Math.min(En,c));if(d===a)return re(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");s.piece.layer=d,nt(i);return}case"freeUp":{let i=ot(e,t.slot,o,r);if(i.a.grid)return re("This spot already places pieces freely");let{lined:s,...a}=i.a;i.a=lr(a,i.def),nt(i);return}case"lineUp":{let i=ot(e,t.slot,o,r);if(!i.a.grid&&i.a.lined)return re("This spot already keeps its pieces in a line");let s=({cell:l,layer:c,...d})=>d,a=i.a.pieces.filter(l=>!l.hidden);i.a.grid&&a.sort((l,c)=>Lo(l.cell,c.cell)),i.a={pieces:[...a.map(s),...i.a.pieces.filter(l=>l.hidden).map(s)],lined:!0},nt(i);return}case"finer":{let i=ot(e,t.slot,o,r);if(!i.a.grid)return re("Turn on Place freely first");if(i.a.grid.cols*2>$t)return re("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let s of i.a.pieces)s.cell&&(s.cell={...s.cell,c:s.cell.c*2-1,w:s.cell.w*2});nt(i);return}case"split":{let i=ot(e,t.piece,o,r),s=bo(i,t.piece.id);s.list!=="pieces"&&re("Show it first");let a=Ue(s.piece.entry),l=Xr[a];if(!l)return re(`${et(s.piece)} does not split`);let c=dt(e,o).get(i.component)??[],d=new Set(qo(c).map(u=>u.id)),p=l.filter(u=>i.def.kinds.includes(u)&&!d.has(u));if(p.length||re("Nothing to split into here"),i.a.grid){let u=s.piece.cell;u.w<p.length&&re(`Make it at least ${p.length} columns wide first`);let m=Y0(p.length,u.w,u.r,"start").map(h=>({...h,c:h.c+u.c-1,h:u.h}));i.a.pieces.splice(s.i,1,...p.map((h,f)=>({id:h,entry:h,cell:m[f]})))}else i.a.pieces.splice(s.i,1,...p.map(u=>({id:u,entry:u})));nt(i);return}case"settings":{let i=ot(e,t.piece,o,r),s=bo(i,t.piece.id);_e(s.piece.entry)||re("Edit this piece's words instead");let a=t.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete s.piece.settings;else{a.hide&&!a.hide.every(c=>/^\w+$/.test(c))&&re("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([c,d])=>/^\w+$/.test(c)&&qt(d))&&re("A label needs 1 to 40 characters, with no < or >");let l={};a.hide?.length&&(l.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(l.labels={...a.labels}),s.piece.settings=l}nt(i);return}case"box":{let i=ot(e,t.slot,o,r);if(!i.a.grid)return re("Turn on Place freely first");let s={...i.a.grid},a=t.box,l=(c,d,p)=>c===void 0||Number.isInteger(c)&&c>=d&&c<=p;if((!l(a.cols,1,$t)||!l(a.rows,1,De)||!l(a.gapX,0,$n)||!l(a.gapY,0,$n)||!l(a.rowMin,0,Yr))&&re("That setting is out of range"),a.rows!==void 0&&(s.rows=a.rows),"rows"in a&&a.rows===void 0&&delete s.rows,a.gapX!==void 0&&(s.gapX=a.gapX),a.gapY!==void 0&&(s.gapY=a.gapY),a.rowMin!==void 0&&(s.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==s.cols){let c=s.cols,d=a.cols,p=u=>{let m=Math.min(d,Math.floor((u.c-1)*d/c)+1),h=Math.max(1,Math.min(d-m+1,Math.round(u.w*d/c)));return{...u,c:m,w:h}};s.cols=d;for(let u of i.a.pieces)u.cell&&(u.cell=p(u.cell))}i.a.grid=s,nt(i);return}case"reset":{let i=ot(e,t.slot,o,r),s=(dt(e,o).get(i.component)??[]).filter(u=>!_a(u,t.slot)),a=new Map;for(let u of dt(e,o).get(i.component)??[])for(let m of u.def.default)a.set(m,(a.get(m)??0)+1);let l=new Map;for(let u of qo(s))_e(u.entry)&&l.set(u.id,(l.get(u.id)??0)+1);let c=Kt(i.def),d=u=>(l.get(u.id)??0)<Math.max(1,a.get(u.id)??0),p=c.pieces.filter(u=>!d(u));for(let u of p)n.push(`${et(u)} stays where you put it`);i.a={...c,pieces:c.pieces.filter(d)},nt(i);return}}}var Lu=/image|portrait|avatar|picture|photo/,J0={start:"Start",center:"Middle",end:"End"},qn=null,oe=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n};function Dt(e,t,o=!1){let n=oe("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function Eu(e,t,o,n,r={}){let i=oe("div",{class:"tune-slot"});e.append(i);let s="id"in t?t.id:null,a=()=>{i.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let d={section:t.section,slot:t.slot},p=Uo(o.spec(),t.section,c,t.slot),u=`${d.section}/${d.slot}`,m=r.label??c.label;i.classList.toggle("tune-grid",!!p.grid);let h=(w,F,D)=>{let W=o.dispatch(w);if(!W.ok){let P=F.querySelector(":scope > .tune-slot-error");P||F.append(P=oe("p",{class:"tune-note tune-slot-error",role:"alert"})),P.textContent=W.reason;return}D&&(qn=`${u}/${D}`),i.isConnected&&a()};i.append(oe("p",{class:"tune-slot-title"},`${m}: ${p.grid?"pieces placed freely":"pieces in order"}`));let f=oe("div",{class:"tune-row tune-slot-free"}),C=oe("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(C.checked=!!p.grid,C.addEventListener("change",()=>h(C.checked?{t:"freeUp",slot:d}:{t:"lineUp",slot:d},f)),f.append(C,oe("label",{for:C.id},"Place freely")),p.grid&&p.grid.cols*2<=$t){let w=Dt("Finer grid",`Finer grid: ${p.grid.cols*2} columns`);w.addEventListener("click",()=>h({t:"finer",slot:d},f)),f.append(w)}i.append(f),!p.grid&&!p.lined&&i.append(oe("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let v=oe("ol",{class:"tune-slot-list"}),E=jo(p),k=lo(p);if((!s||!E.some(w=>w.id===s))&&(s=E[0]?.id??null),E.forEach((w,F)=>{let D={...d,id:w.id},W=et(w),P=oe("li",{tabindex:"0","data-piece":w.id,"aria-label":W});"id"in t&&w.id===t.id&&P.classList.add("tune-slot-focus"),P.append(oe("span",{class:"tune-slot-name"},W));let U=oe("div",{class:"tune-piece-tools"});if(p.grid){if(w.id!==s){let de=Dt("Place",`Place ${W}`);de.addEventListener("click",()=>{s=w.id,qn=`${u}/${w.id}`,a()}),U.append(de)}}else{let de=Dt("\u2191",`Move ${W} up`,F===0),pe=Dt("\u2193",`Move ${W} down`,F===E.length-1);de.addEventListener("click",()=>h({t:"drop",piece:D,target:{kind:"insert",slot:d,index:F-1}},P)),pe.addEventListener("click",()=>h({t:"drop",piece:D,target:{kind:"insert",slot:d,index:F+1}},P)),U.append(de,pe)}let K=Dt("Hide",`Hide ${W}`);K.addEventListener("click",()=>h({t:"hide",piece:D},P));let Ce=Dt("Take out",`Take out ${W}`);if(Ce.addEventListener("click",()=>h({t:"remove",piece:D},P)),U.append(K,Ce),P.append(U),P.addEventListener("keydown",de=>{if(de.target!==P)return;let pe=w.cell,Re=null;if(!p.grid)de.key==="ArrowUp"&&F>0&&(Re={t:"drop",piece:D,target:{kind:"insert",slot:d,index:F-1}}),de.key==="ArrowDown"&&F<E.length-1&&(Re={t:"drop",piece:D,target:{kind:"insert",slot:d,index:F+1}});else if(pe){let we={ArrowLeft:{c:pe.c-1},ArrowRight:{c:pe.c+1},ArrowUp:{r:pe.r-1},ArrowDown:{r:pe.r+1}}[de.key];we&&(Re={t:"drop",piece:D,target:{kind:"cell",slot:d,cell:{...pe,...we}}})}Re&&(de.preventDefault(),h(Re,P,w.id))}),p.grid&&w.cell&&w.id===s){P.append(Q0(D,w.cell,p.grid.cols,h));let de=oe("div",{class:"tune-row tune-slot-layer"},oe("span",{},`Layer ${w.layer??0}`));for(let[we,He]of[["forward","Bring forward"],["backward","Send back"]]){let rt=Dt(He,`${He}: ${W}`);rt.addEventListener("click",()=>h({t:"layer",piece:D,to:we},de,D.id)),de.append(rt)}P.append(de);let pe=Ue(w.entry),Re=E.filter(we=>we!==w&&we.cell&&Ho(we.cell,w.cell)).map(we=>Ue(we.entry));if(Lu.test(pe)?null:Re.some(we=>Lu.test(we))?w:null){let we=oe("div",{class:"tune-slot-advice",role:"note"},oe("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),He=c.blocks[pe]?`${c.blocks[pe]}@0`:null;if(He&&r.shade){let rt=r.shaded?.(He)??!1,yn=Dt(rt?"Shade added":"Add a shade behind the words","Add a shade behind the words",rt);yn.addEventListener("click",()=>{r.shade(He),qn=`${u}/${w.id}`,a()}),we.append(yn)}P.append(we)}}let Ae=typeof w.entry=="string"?r.facts?.[Ue(w.entry)]:void 0;Ae&&P.append(eg(D,w.settings??{},Ae,h)),v.append(P)}),i.append(v),E.length||i.append(oe("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),k.length){let w=oe("div",{class:"tune-slot-held"},oe("p",{class:"tune-slot-title"},"Hidden")),F=oe("ul",{class:"tune-slot-list"});for(let D of k){let W={...d,id:D.id},P=et(D),U=oe("li",{tabindex:"0","data-piece":D.id,"aria-label":`${P}, hidden. Press Enter to show it.`}),K=()=>h({t:"show",piece:W},U,D.id),Ce=Dt("Show",`Show ${P}`);Ce.addEventListener("click",K),U.addEventListener("keydown",Ae=>{Ae.key==="Enter"&&Ae.target===U&&(Ae.preventDefault(),K())}),U.append(oe("span",{class:"tune-slot-name"},P),oe("div",{class:"tune-piece-tools"},Ce)),F.append(U)}w.append(F),i.append(w)}if(o.spec().layout?.boxes[Gt(l.part,t.slot)]){let w=oe("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),F=oe("div",{},w);w.addEventListener("click",()=>h({t:"reset",slot:d},F)),i.append(F)}if(qn?.startsWith(`${u}/`)){let w=qn.slice(u.length+1);qn=null,[...i.querySelectorAll("li[data-piece]")].find(F=>F.dataset.piece===w)?.focus()}};a()}function Q0(e,t,o,n){let r=oe("div",{class:"tune-cell"}),i={section:e.section,slot:e.slot},s=l=>({t:"drop",piece:e,target:{kind:"cell",slot:i,cell:{...t,...l}}}),a=[["Column",t.c,1,o-t.w+1,l=>s({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>s({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,d,p,u]of a){let m=oe("div",{class:"tune-row tune-stepper"},oe("span",{},l)),h=Dt("\u2212",`${l} down`,c<=d),f=Dt("+",`${l} up`,c>=p);h.addEventListener("click",()=>n(u(c-1),m,e.id)),f.addEventListener("click",()=>n(u(c+1),m,e.id)),m.append(h,oe("output",{"aria-label":l},String(c)),f),r.append(m)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let d=oe("div",{class:"tune-row"}),p=oe("select",{"aria-label":c});p.append(oe("option",{value:""},"Fill its cells"),...zt.map(u=>oe("option",{value:u},J0[u]))),p.value=t[l]??"",p.addEventListener("change",()=>n({t:"align",piece:e,[l]:p.value||void 0},d,e.id)),d.append(oe("label",{},c),p),r.append(d)}return r}function eg(e,t,o,n){let r=oe("details",{class:"tune-slot-piece"},oe("summary",{},"Which facts show, and their words")),i=s=>{let a=structuredClone(t);s(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:e,settings:a.hide||a.labels?a:null},r)};for(let s of o){let a=oe("div",{class:"tune-slot-fact"}),l=oe("input",{type:"checkbox","aria-label":`Show ${s.label}`});l.checked=!t.hide?.includes(s.role),l.addEventListener("change",()=>{let d=new Set(t.hide??[]);if(l.checked?d.delete(s.role):d.add(s.role),o.every(p=>d.has(p.role))){l.checked=!0;let p=r.querySelector(":scope > .tune-slot-error");p||r.append(p=oe("p",{class:"tune-note tune-slot-error",role:"alert"})),p.textContent="Keep at least one fact. To show none, take the piece out.";return}i(p=>p.hide=o.map(u=>u.role).filter(u=>d.has(u)))});let c=oe("input",{type:"text",maxlength:"40",placeholder:s.label,"aria-label":`Words for ${s.label}`});c.value=t.labels?.[s.role]??"",c.addEventListener("change",()=>{let d=c.value.trim();i(p=>{let u={...p.labels??{}};d&&d!==s.label?u[s.role]=d:delete u[s.role],p.labels=u})}),a.append(l,c),r.append(a)}return r.append(oe("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}var Xe=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n},tg=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function Pa(e,t){let o=li(e,t);return o?.cls?tg(o.cls.split(/\s+/)[0]):o?.tag?`${o.tag} element`:"Element"}var hn=(e,t)=>Me(t.id)?Pa(e,t.id.slice(3)):et(t);function $u(e,t,o,n){let r=Xe("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(r);let i=()=>{r.replaceChildren();let s=dt(o.spec(),n).get(t)??[],a=o.selected(),l=(p,u)=>{let m=o.dispatch(p);if(!m.ok){u.append(Xe("p",{class:"tune-note tune-slot-error",role:"alert"},m.reason));return}i()},c=new Set;for(let{section:p,slot:u,def:m,arrangement:h}of s){c.add(m.template);let f=Xe("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Xe("span",{class:"tune-layers-label"},m.label)),C=Xe("ul",{role:"group"});f.append(C);let v=jo(h);h.grid&&v.sort((E,k)=>Lo(E.cell,k.cell));for(let E of v){let k={section:p,slot:u,id:E.id},w=`${p}/${u}/${E.id}`,F=Xe("li",{role:"treeitem",class:"tune-layers-row","data-piece":w});a===w&&F.setAttribute("aria-selected","true");let D=Xe("button",{type:"button",class:"tune-link"},hn(n,E));D.addEventListener("click",()=>o.select(k));let W=Xe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${hn(n,E)}`},"Hide");if(W.addEventListener("click",()=>l(Me(E.id)?{t:"hideEl",el:E.id.slice(3)}:{t:"hide",piece:k},F)),F.append(D,W),h.grid){let P=Xe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${hn(n,E)} forward`},"\u2191");P.addEventListener("click",()=>l({t:"layer",piece:k,to:"forward"},F));let U=Xe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${hn(n,E)} back`},"\u2193");U.addEventListener("click",()=>l({t:"layer",piece:k,to:"backward"},F)),F.append(P,U)}if(ar.test(E.id)||ao.test(E.id)){let P=Xe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${hn(n,E)}`},"Delete");P.addEventListener("click",()=>l({t:"remove",piece:k},F)),F.append(P)}C.append(F)}for(let E of lo(h)){let k={section:p,slot:u,id:E.id},w=Xe("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${p}/${u}/${E.id}`}),F=Xe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${hn(n,E)}`},"Show");F.addEventListener("click",()=>l(Me(E.id)?{t:"showEl",el:E.id.slice(3)}:{t:"show",piece:k},w)),w.append(Xe("span",{},`${hn(n,E)} (hidden)`),F),C.append(w)}r.append(f)}let d=[];for(let[p,u]of Object.entries(o.spec().layout?.boxes??{}))if(p.startsWith("el:"))for(let m of lo(u)){let h=li(n,m.id.slice(3));h&&h.fits.some(f=>c.has(f))&&d.push(m.id.slice(3))}if(d.length){let p=Xe("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Xe("span",{class:"tune-layers-label"},"Hidden parts")),u=Xe("ul",{role:"group"});for(let m of d){let h=Xe("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":m}),f=Xe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${Pa(n,m)}`},"Show");f.addEventListener("click",()=>l({t:"showEl",el:m},h)),h.append(Xe("span",{},`${Pa(n,m)} (hidden)`),f),u.append(h)}p.append(u),r.append(p)}};return i(),{draw:i}}function Qi(e){return e.split(/[:(]/)[0].trim()}var za=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function og(e,t,o){let n=za(o);if(!n.length)return 0;let r=[za(Qi(t)),za(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function Au(e,t,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in e&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(e))if(!(s in n||s.startsWith("field_")))for(let l of t){let c=og(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function Mu(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var ng={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Tu(e,t){return Object.entries(e).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:ng[n.kind],field:r?Number(r[1]):t[o]??null}})}var zr=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Ru(e,t){let o=t.filter(i=>i.field!==null),n=t.filter(i=>i.field===null),r=i=>`<li><h3>${zr(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${zr(i.about)}</p>`:""}<p class="kind">${zr(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${zr(e)}: field sheet</title>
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
<h1>${zr(e)}: field sheet</h1>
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
`}var _t=4.5,_u=12,Ia=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Fr(e,t){let o=e.tokens.themes[t];if(!o)return null;let n=e.tokens.panelOpacity[t];return{...o,panel:Eo(o.background,o.panel??o.surface,n.panel),card:Eo(o.background,o.card??o.surfaceAlt,n.card)}}function Ou(e){let t=[];for(let o of["light","dark"]){let n=Fr(e,o);if(!n)continue;for(let[i,s]of Ia){let a=qe(n[i],n[s]);a<_t&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${i} on ${s} is ${a.toFixed(2)}:1, needs ${_t}:1`})}let r=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[o]:void 0;if(r){let i=Tt(r);i.forEach((s,a)=>{let l=a===0?"start":a===i.length-1?"end":`color ${a+1}`,c=qe(n.text,s.color);c<_t&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${_t}:1`.replace("  "," ")})})}for(let[i,s]of Object.entries(e.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=qe(a,n[l]);c<_t&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${i} color on ${l} is ${c.toFixed(2)}:1, needs ${_t}:1`})}}for(let i of e.tokens.prefixes){let s=qe(i.color,n.surface);s<_t&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${i.label}" on surface is ${s.toFixed(2)}:1, needs ${_t}:1`})}}return t.push(...rg(e)),t}function Ir(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=Fr(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??Eo(n.border,n.text,.5):n[t]??null}function Fa(e,t,o,n){let r=e.tokens.elements?.[t];if(!r||r.hide||!e.tokens.themes[o]||!r.color&&!r.background&&!r.gradient&&!r.textGradient)return null;let i=r.gradient?Tt(r.gradient).map(l=>l.color):r.background?[Ir(e,r.background,o)]:[],s=i.length&&i.every(Boolean)?i:n?.behind?[n.behind]:[];if(!s.length)return null;if(r.textGradient){let l=Tt(r.textGradient).map(c=>({fg:c.color,ratio:Math.min(...s.map(d=>qe(c.color,d)))})).sort((c,d)=>c.ratio-d.ratio)[0];return{ratio:l.ratio,fg:l.fg,bgs:s,letters:!0}}let a=r.color?Ir(e,r.color,o):n?.color||Fr(e,o).text;return a?{ratio:Math.min(...s.map(l=>qe(a,l))),fg:a,bgs:s}:null}function rg(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let r=Fa(e,n,o);r&&r.ratio<_t&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${_t}:1`})}return t}function ig(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Pu(e){let t=ig(e);return t+1e-9<_u?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${_u}px`}]:[]}var Iu=/^#[0-9a-f]{6}$/,sg=e=>Iu.test(e);function es(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),Iu.test(t)?t:null}function zu(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,r=(t&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function ts(e,t,o){let n=r=>{let i=(r+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function ag(e,t=7){let o=Rn(e);return Array.from({length:t},(n,r)=>ui({...o,l:92-77*r/(t-1)}))}function lg(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&sg(o)).slice(0,12):[]}catch{return[]}}var Je=(e,t={},o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},os=null;function mn(e){let t=es(e.value)??"#000000",o=zu(t),n=Je("div",{class:"cp"}),r=Je("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),i=Je("span",{class:"cp-chip","aria-hidden":"true"}),s=Je("span",{class:"cp-code"});r.append(i,s);let a=Je("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,n.append(r,a);let l=Je("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Je("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=Je("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),p=Je("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=Je("div",{class:"cp-tools"});u.append(p);let m=window.EyeDropper;if(m){let P=Je("button",{type:"button",class:"cp-small"},"Pick from screen");P.addEventListener("click",()=>{new m().open().then(U=>{let K=es(U.sRGBHex);K&&w(K)}).catch(()=>{})}),u.append(P)}let h=Je("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),f=Je("div",{class:"cp-reuse"}),C=Je("p",{class:"cp-contrast","aria-live":"polite"}),v=Je("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,u,Je("p",{class:"cp-head"},"Lighter and darker"),h,f,C,v);let E=(P,U)=>{let K=Je("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${U} ${P}`,"aria-label":`${U} ${P}`});return K.style.background=P,P===t&&K.setAttribute("aria-current","true"),K.addEventListener("click",()=>w(P)),K};function k(P=!1){i.style.background=t,s.textContent=t,r.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${ts(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),P||(d.value=String(Math.round(o.h))),document.activeElement!==p&&(p.value=t),h.replaceChildren(...ag(t).map((K,Ce)=>E(K,Ce<3?"Lighter":Ce>3?"Darker":"Middle")));let U=e.against?.();if(U){let K=qe(t,U.hex);C.textContent=`Against ${U.label}: ${K.toFixed(1)} to 1. ${K>=4.5?"Easy to read.":K>=3?"Fine for big text only.":"Hard to read."}`,C.className=`cp-contrast ${K>=4.5?"cp-ok":"cp-low"}`}else C.textContent=""}function w(P,U){t=P,o=U??zu(P),k(!!U),e.onInput(t)}function F(){f.replaceChildren();let P=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",lg().map(U=>({label:"Mood color",hex:U}))]];for(let[U,K]of P){let Ce=new Set,Ae=K.flatMap(pe=>{let Re=es(pe.hex);return!Re||Ce.has(Re)?[]:(Ce.add(Re),[{label:pe.label,hex:Re}])});if(!Ae.length)continue;let de=Je("div",{class:"cp-swatches",role:"list","aria-label":U});de.append(...Ae.map(pe=>E(pe.hex,pe.label))),f.append(Je("p",{class:"cp-head"},U),de)}}let D=P=>{let U=l.getBoundingClientRect(),K=Math.min(1,Math.max(0,(P.clientX-U.left)/U.width)),Ce=1-Math.min(1,Math.max(0,(P.clientY-U.top)/U.height)),Ae={h:o.h,s:K,v:Ce};w(ts(Ae.h,K,Ce),Ae)};l.addEventListener("pointerdown",P=>{l.setPointerCapture(P.pointerId),D(P)}),l.addEventListener("pointermove",P=>{l.hasPointerCapture(P.pointerId)&&D(P)}),l.addEventListener("keydown",P=>{let U=P.shiftKey?.1:.02,K={...o};if(P.key==="ArrowLeft")K.s=Math.max(0,K.s-U);else if(P.key==="ArrowRight")K.s=Math.min(1,K.s+U);else if(P.key==="ArrowUp")K.v=Math.min(1,K.v+U);else if(P.key==="ArrowDown")K.v=Math.max(0,K.v-U);else return;P.preventDefault(),w(ts(K.h,K.s,K.v),K)}),d.addEventListener("input",()=>{let P={...o,h:Number(d.value)};w(ts(P.h,P.s,P.v),P)}),p.addEventListener("input",()=>{let P=es(p.value);p.setAttribute("aria-invalid",P?"false":"true"),P&&P!==t&&w(P)}),p.addEventListener("blur",()=>{p.value=t,p.setAttribute("aria-invalid","false")});let W=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),os===W&&(os=null)};return r.addEventListener("click",()=>{if(!a.hidden)return W();os?.(),os=W,F(),k(),a.hidden=!1,r.setAttribute("aria-expanded","true"),e.onOpen?.()}),v.addEventListener("click",()=>{W(),r.focus()}),a.addEventListener("keydown",P=>{P.key==="Escape"&&(W(),r.focus())}),k(),n}var fn=(e,t,o)=>Math.max(t,Math.min(o,e));function gn(e,t,o){let n=Rn(e);return ui({l:t(n.l),a:n.a*o,b:n.b*o})}function Fu(e,t){let o=t==="dark",n=o?.8:.6,r=Rn(e.background).l,i=o?fn(100-r,6,16):fn(100-r,92,97),s=d=>Math.abs(Rn(d).l-r),a={...e};a.background=gn(e.background,()=>i,n);for(let d of["surface","panel"]){let p=e[d];p&&(a[d]=gn(p,()=>o?fn(i+s(p)*1.2,i,26):fn(i+s(p)*1.2,i,100),n))}for(let d of["surfaceAlt","card"]){let p=e[d];p&&(a[d]=gn(p,()=>o?fn(i+s(p)*1.2,i+3,30):fn(i-s(p)*.4,82,i-3),n))}let l=(d,p)=>u=>fn(100-u,d,p);a.border=gn(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(a.borderStrong=gn(e.borderStrong,o?l(32,58):l(55,78),n)),a.text=gn(e.text,o?l(82,94):l(8,22),n),a.textMuted=gn(e.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=_n(a.text,c,7),a.textMuted=_n(a.textMuted,c,4.5),a.link=_n(e.link,c,4.5),a.accent=_n(e.accent,[a.background,a.surface],3),a.onAccent=_n(e.onAccent,[a.accent],4.5),a}var cg={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Na={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},bn={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},dg={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Nu={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Ht={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Bu=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Du=["panel","card","borderStrong"],pg={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},ug={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},hg={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},mg={above:"Above the header",below:"Under the header",tworows:"Two rows"},ns=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function _(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function Te(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var fg=0;function j(e,t,o){let n=_("div",{class:"tune-row"});n.dataset.find=t;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=t;else if(r)r.setAttribute("label",t);else{let i=`tune-${++fg}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(_("label",{for:i},t))}return n.append(o),e.append(n),n}var Ba="(max-width: 699px)",ht="__none";function ce(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",r=Te("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?e.slice(1):e)r.append(Te("wa-option",{value:s.value||ht},s.label));return(s=>{let a=s||(n?"":ht);r.setAttribute("value",a),r.value=a})(t),r.addEventListener("change",()=>o(r.value===ht?"":r.value)),r}function Oe(e,t,o,n,r,i){let s=_("span",{class:"tune-slider"}),a=Te("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=_("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=_("output",{}),d=(String(o).split(".")[1]??"").length,p=u=>{let m=r(u),h=m.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=h?h[1]:m};return l.value=String(n),p(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),p(u),i(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let m=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(d));l.value=String(m),a.value=m,p(m),i(m)}),s.append(a,l,c),s}function Nr(e,t){let o=Te("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function Hu(e,t,o,n){let r=Te("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return r.append(Te("wa-icon",{name:e,label:t})),r.disabled=o,r.addEventListener("click",n),r}function Br(e,t,o,n){let r=Te("wa-details",{class:e,summary:t,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function Dr(e,t,o,n){let r=_("div",{class:"tune-grad"}),i=_("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=pn({...t,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(p=>({color:p.color,at:Math.round(p.at)}));let d=Tt(l);l.from=d[0].color,l.to=d[d.length-1].color},a=Tt(t);if(a.forEach((l,c)=>{let d=_("div",{class:"tune-grad-stop"}),p=`Color ${c+1}`;d.append(_("span",{class:"tune-grad-name"},p),mn({label:p,value:l.color,palette:n,onInput:m=>o(h=>{let f=Tt(h);f[c].color=m,s(h,f)})}));let u=Oe(0,100,1,l.at,m=>`${Math.round(m)}%`,m=>o(h=>{let f=Tt(h);f[c].at=m,s(h,f)}));if(u.classList.add("tune-grad-at"),d.append(u),a.length>2){let m=_("button",{type:"button",class:"pv-btn tune-small"},"Remove");m.setAttribute("aria-label",`Remove ${p.toLowerCase()}`),m.addEventListener("click",()=>o(h=>{let f=Tt(h);f.splice(c,1),s(h,f)},!0)),d.append(m)}r.append(d)}),a.length<El){let l=_("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=Tt(c),p=0;for(let f=1;f<d.length;f++)d[f].at-d[f-1].at>d[p+1].at-d[p].at&&(p=f-1);let u=d[p],m=d[p+1],h=[1,3,5].map(f=>Math.round((parseInt(u.color.slice(f,f+2),16)+parseInt(m.color.slice(f,f+2),16))/2).toString(16).padStart(2,"0"));d.splice(p+1,0,{color:`#${h.join("")}`,at:(u.at+m.at)/2}),s(c,d)},!0)),r.append(l)}j(r,"Shape",ce([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&j(r,t.shape==="conic"?"Starting angle":"Direction",Oe(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(j(r,"Center, left to right",Oe(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),j(r,"Center, top to bottom",Oe(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(r)}function Vu(e,t){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>xn());let c=matchMedia(Ba);c.addEventListener("change",()=>xn());let d=null,p=null,u=null,m=null;function h(L,x,O,$){let A=`${r}:${x}`,R=n.has(A)||!a.has(r)&&!L.querySelector("wa-details.tune-group");R&&n.add(A);let z=Br("tune-group",x,R,N=>N?n.add(A):n.delete(A));return $&&z.append(_("p",{class:"tune-also"},`Also changes: ${$}.`)),O&&z.append(_("p",{class:"tune-note"},O)),L.append(z),z}function f(L,x,O){let $=Te("wa-select",{size:"small",value:L||ht});x&&$.append(Te("wa-option",{value:ht},typeof x=="string"?x:"Same as body text"));let A=t.fonts.some(R=>R.fonts.includes(L??""));L&&!A&&$.append(Te("wa-option",{value:L},L));for(let R of t.fonts){$.append(_("small",{},R.label));for(let z of R.fonts)$.append(Te("wa-option",{value:z},z))}return $.value=L||ht,$.addEventListener("change",()=>O($.value===ht?"":$.value)),$}let C=!1;function v(){if(C)return;C=!0;let L=t.fonts.flatMap($=>$.fonts),x=[...new Set(L.join(""))].join(""),O=document.createElement("link");O.rel="stylesheet",O.href=`https://fonts.googleapis.com/css2?${L.map($=>`family=${encodeURIComponent($).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(x)}&display=swap`,document.head.append(O)}function E(L,x,O){let $=_("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),A=Te("wa-select",{size:"small",value:L.font||ht,class:"tune-words-font","aria-label":"Font"});A.append(Te("wa-option",{value:ht},"The layout's font"));for(let J of t.fonts){A.append(_("small",{},J.label));for(let X of J.fonts){let ge=Te("wa-option",{value:X},X);ge.style.fontFamily=`"${X}", system-ui, sans-serif`,A.append(ge)}}L.font&&!t.fonts.some(J=>J.fonts.includes(L.font))&&A.append(Te("wa-option",{value:L.font},L.font)),A.value=L.font||ht,L.font&&(A.style.fontFamily=`"${L.font}", system-ui, sans-serif`),A.addEventListener("wa-show",v),A.addEventListener("pointerenter",v,{once:!0}),A.addEventListener("focusin",v,{once:!0}),A.addEventListener("change",()=>O(J=>J.font=A.value===ht?void 0:A.value,!0)),$.append(A);let R=_("div",{class:"tune-words-strip"}),z=(J,X,ge,Ve)=>{let ve=Te("wa-button",{size:"small",appearance:ge?"accent":"outlined",variant:ge?"brand":"neutral",class:"tune-icon-btn",title:X});return ve.setAttribute("aria-pressed",String(ge)),ve.append(Te("wa-icon",{name:J,label:X})),ve.addEventListener("click",Ve),ve},N=Te("wa-button-group",{label:"Bold, italic, underline"}),T=(L.weight??x.weight)>=600;N.append(z("text-b","Bold",T,()=>O(J=>J.weight=T?400:700,!0)),z("text-italic","Italic",L.italic===!0,()=>O(J=>J.italic=L.italic?void 0:!0,!0)),z("text-underline","Underline",L.underline===!0,()=>O(J=>J.underline=L.underline?void 0:!0,!0))),R.append(N);let M=Te("wa-select",{size:"small",value:L.case??ht,class:"tune-words-case","aria-label":"Letters",title:"Letters"});M.append(Te("wa-option",{value:ht},"Aa"));for(let[J,X]of Object.entries(_l))M.append(Te("wa-option",{value:J},X));M.value=L.case??ht,M.addEventListener("change",()=>O(J=>J.case=M.value===ht?void 0:M.value,!0)),R.append(M);let I=Te("wa-button-group",{label:"Line up"});for(let[J,X]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let ge=L.align===J;I.append(z(X,`Line up: ${Ol[J]}`,ge,()=>O(Ve=>Ve.align=ge?void 0:J,!0)))}R.append(I);let H=L.size??(Math.round(x.size)||16),Z=_("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),V=_("output",{"aria-live":"polite"},`${H} px`);L.size===void 0&&V.classList.add("tune-unset-out");let Y=J=>O(X=>X.size=Math.min(or[1],Math.max(or[0],H+J)),!0);if(Z.append(Hu("minus","Smaller text",H<=or[0],()=>Y(-1)),V,Hu("plus","Bigger text",H>=or[1],()=>Y(1))),R.append(Z),$.append(R),L.size!==void 0||L.font||L.weight!==void 0||L.italic!==void 0||L.underline!==void 0||L.case||L.align){let J=_("button",{type:"button",class:"tune-link"},"Words back to the layout's own");J.addEventListener("click",()=>O(X=>{for(let ge of["size","font","weight","italic","underline","case","align"])delete X[ge]},!0)),$.append(J)}return $}function k(L,x){let O=_("section",{class:"tune-inspect","aria-label":"The element you picked"}),$=O,A={layout:_("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:_("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},R=n.has("insp-tab:style")||x.phone&&!n.has("insp-tab:layout")?"style":"layout",z=(b,y,B=A.style)=>{let G=`insp:${b}`,te=Br("tune-inspect-group",b,n.has(G)||y&&!n.has(`!${G}`),me=>{n.delete(me?`!${G}`:G),n.add(me?G:`!${G}`)});B.append(te),$=te},N=_("div",{class:"tune-inspect-head"}),T=x.name.indexOf(": "),M=_("div");M.append(_("h3",{},T>0?x.name.slice(0,T):x.name)),T>0&&M.append(_("p",{class:"tune-note tune-inspect-what"},x.name.slice(T+2))),N.append(M);let I=_("button",{type:"button",class:"pv-btn"},"Done");I.addEventListener("click",()=>t.pick?.(null)),N.append(I),$.append(N);let H=_("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[b,y]of[["layout","Layout"],["style","Style"]]){let B=_("button",{type:"button",role:"tab",id:`tune-tab-${b}`,"aria-controls":`tune-pane-${b}`,"aria-selected":String(b===R)},y);B.tabIndex=b===R?0:-1,B.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${b}`);for(let[G,te]of Object.entries(A))te.hidden=G!==b;for(let G of H.querySelectorAll("[role=tab]")){let te=G===B;G.setAttribute("aria-selected",String(te)),G.tabIndex=te?0:-1}}),B.addEventListener("keydown",G=>{if(G.key!=="ArrowLeft"&&G.key!=="ArrowRight")return;let te=H.querySelector(`[role=tab]:not(#${B.id})`);te.click(),te.focus()}),H.append(B)}O.append(H);for(let[b,y]of Object.entries(A))y.setAttribute("aria-labelledby",`tune-tab-${b}`),y.hidden=b!==R,O.append(y);if($=A.layout,!x.phone&&x.piece){let[b,y,...B]=x.piece.split("/"),G=B.join("/"),me=t.parts.find(ie=>ie.id===t.spec().parts[b]?.part)?.slots?.[y];if(me){let ie=_("div",{class:"tune-inspect-place"});ie.append(_("p",{class:"tune-inspect-sub"},`Where it sits in ${me.label.replace(/^The /,"the ")}`)),P(ie,b,y,me,G);let fe=_("button",{type:"button",class:"tune-link"},`Every piece in ${me.label.replace(/^The /,"the ")}`);fe.addEventListener("click",()=>{let Be=Nu[b];Be&&(r=Be),n.add(`${r}:Layout`),xn(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),ie.append(fe);let je=t.splitParts?.(x.piece)??[];if(je.length){let Be=x.piece,We=_("button",{type:"button",class:"pv-btn"},"Split into pieces");We.addEventListener("click",()=>t.splitPiece?.(Be)),ie.append(_("p",{class:"tune-note"},`Split it into ${je.join(", ")}, so each moves on its own.`),We)}A.layout.append(ie);let Se=t.lib.parts[t.spec().parts[b].part]?.slots[y]?.template,ze=Wo(b,Se??""),it=_("details",{class:"tune-inspect-layers",open:""});it.append(_("summary",{},"Layers")),$u(it,ze,{spec:t.spec,dispatch:Be=>t.dispatch(Be),select:Be=>Be&&t.selectPiece?.(Be),selected:()=>x.piece??null},t.lib),A.layout.append(it)}}let Z=x.address,V=t.spec().tokens.elements?.[Z]??{},Y=t.theme(),J=t.spec().tokens.themes[Y],X=(b,y=!1)=>t.change(B=>{let G=B.tokens.elements??={},te=G[Z]??={};b(te);for(let me of Object.keys(te))te[me]===void 0&&delete te[me];Object.keys(te).length||delete G[Z],Object.keys(G).length||delete B.tokens.elements},y),ge=b=>b===""?void 0:b;j(A.layout,"Hide it",Nr(!!V.hide,b=>X(y=>y.hide=b||void 0))),x.phone&&A.layout.append(_("p",{class:"tune-note"},"Moving things needs a tablet or computer."));let Ve=(b,y,B,G)=>{let te=y===void 0?"":typeof y=="string"?y:"own";j($,b,ce([{value:"",label:"The layout's own"},...Object.entries(Jr).map(([me,ie])=>({value:me,label:ie.label})),{value:"own",label:"A color of my own"}],te,me=>X(ie=>{if(me==="own"){let fe=/^#[0-9a-f]{6}$/i.test(B)?B.toLowerCase():J.accent;G(ie,{light:fe,dark:fe})}else G(ie,ge(me))},!0))),y&&typeof y!="string"&&j($,`${b}, ${Y} theme`,mn({label:b,value:y[Y],palette:U,onInput:me=>X(ie=>G(ie,{...y,[Y]:me}))}))};z("Colors",!1),Ve("Text color",V.color,x.now.color,(b,y)=>b.color=y),Ve("Fill",V.gradient?void 0:V.background,x.now.background,(b,y)=>{b.background=y,delete b.gradient}),j($,"Gradient fill",Nr(!!V.gradient,b=>X(y=>{b?y.gradient={from:J.accent,to:J.surface,angle:135,shape:"linear",stops:[{color:J.accent,at:0},{color:J.surface,at:100}]}:delete y.gradient},!0))),V.gradient&&Dr($,V.gradient,(b,y)=>X(B=>b(B.gradient),y),U);let ve=_("div",{class:"tune-warnings","aria-live":"polite"});$.append(ve),p=()=>{ve.textContent="";let b=t.spec(),y=t.theme(),B=Fa(b,Z,y,x.seen?.theme===y?x.seen:void 0);if(!B)return;let G=B.ratio.toFixed(2);if(B.ratio>=_t){ve.append(_("p",{class:"tune-ok"},`Easy to read: ${G} to 1.`));return}ve.append(_("p",{class:"tune-warn-head"},`This text may be hard to read: ${G} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let te=b.tokens.elements?.[Z]??{},me=y==="light"?"dark":"light",ie=(We,ct)=>{let Wt=b.tokens.themes[me]?Ir(b,We,me):null;return y==="light"?{light:ct,dark:Wt??ct}:{light:Wt??ct,dark:ct}},fe=_("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),je=new Set,Se=(We,ct,Wt,Jn)=>{if(!ct||je.has(We+ct+Wt))return;je.add(We+ct+Wt);let Qn=_("button",{type:"button",class:"tune-choice"}),bs=_("span",{class:"tune-sample","aria-hidden":"true"},"Aa");bs.style.color=ct,bs.style.background=Wt,Qn.append(bs,_("span",{},We)),Qn.addEventListener("click",()=>X(Jn,!0)),fe.append(Qn)},ze=B.bgs[0],it=B.bgs.every(We=>qe(We,"#000000")<qe(We,"#ffffff"));if(B.letters){ve.append(_("p",{class:"tune-note"},"The hardest part is the gradient color "+B.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[We,ct,Wt]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",it?"#ffffff":"#000000",7]]){let Jn=Go(B.fg,B.bgs,ct,Wt);Jn&&Se(We,Jn,ze,Qn=>Qn.color=ie(te.color,Jn))}let Be=!te.gradient&&te.background?Ir(b,te.background,y):null;if(Be){let We=qe(B.fg,"#000000")<qe(B.fg,"#ffffff"),ct=Go(Be,[B.fg],We?"#ffffff":"#000000");ct&&Se(We?"Lighter fill":"Darker fill",B.fg,ct,Wt=>Wt.background=ie(te.background,ct))}fe.childElementCount&&(ve.append(_("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),ve.append(fe))},p(),z("Words",!x.now.pic),A.style.prepend($),$.append(E(V,x.now,X));let jt=(b,y,B,G,te,me,ie)=>{let fe=V[y]??Math.min(G,Math.max(B,Math.round(me/te)*te)),je=j($,b,Oe(B,G,te,fe,ie,Se=>{je.classList.remove("tune-unset"),X(ze=>ze[y]=Se)}));if(V[y]===void 0)je.classList.add("tune-unset");else{let Se=_("button",{type:"button",class:"tune-link"},"Use the layout's own");Se.addEventListener("click",()=>X(ze=>delete ze[y],!0)),je.append(Se)}},Yn=Br("tune-inspect-group tune-more","More word settings",n.has("insp:more"),b=>b?n.add("insp:more"):n.delete("insp:more"));$.append(Yn);let Co=$;$=Yn,j($,"Weight",ce([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(b=>({value:String(b),label:cg[b]??String(b)}))],V.weight?String(V.weight):"",b=>X(y=>y.weight=b?Number(b):void 0))),jt("Letter spacing","spacing",-2,20,.5,x.now.spacing,b=>`${b} px`),jt("Line height","lineHeight",.8,3,.05,x.now.lineHeight||1.4,b=>`${b}\xD7`),$=Co;let io=Br("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(V.textGradient||V.stroke||V.textShadow),b=>b?n.add("insp:fx"):n.delete("insp:fx"));$.append(io),$=io,j($,"Gradient letters",Nr(!!V.textGradient,b=>X(y=>{b?y.textGradient={from:J.accent,to:J.text,angle:90,shape:"linear",stops:[{color:J.accent,at:0},{color:J.text,at:100}]}:delete y.textGradient},!0))),V.textGradient&&($.append(_("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),Dr($,V.textGradient,(b,y)=>X(B=>b(B.textGradient),y),U));let Io=V.stroke?.width??0;if(j($,"Outline",Oe(0,Fl,.5,Io,b=>b?`${b} px`:"None",b=>X(y=>{b?y.stroke={width:b,color:y.stroke?.color??"text"}:delete y.stroke},!!b!=!!Io))),V.stroke&&Ve("Outline color",V.stroke.color,J.text,(b,y)=>b.stroke={width:b.stroke?.width??1,color:y??"text"}),j($,"Text shadow",ce([{value:"",label:"None"},...Object.entries(Il).map(([b,y])=>({value:b,label:y}))],V.textShadow??"",b=>X(y=>y.textShadow=ge(b)))),$=Co,x.now.pic){z("Picture",!0),j($,"Shape",ce([{value:"",label:"The layout's own"},...Object.entries(Vl).map(([b,y])=>({value:b,label:y}))],V.ratio??"",b=>X(y=>y.ratio=ge(b),!0)));{let b=Math.round(Math.min(nr[1],Math.max(nr[0],x.now.width||200))),y=j($,"Width",Oe(nr[0],nr[1],1,V.width??b,B=>`${B} px`,B=>{y.classList.remove("tune-unset"),X(G=>G.width=B)}));if(V.width===void 0)y.classList.add("tune-unset");else{let B=_("button",{type:"button",class:"tune-link"},"Use the layout's own");B.addEventListener("click",()=>X(G=>delete G.width,!0)),y.append(B)}}j($,"What stays in view",ce([{value:"",label:"The layout's own"},...Object.entries(jl).map(([b,y])=>({value:b,label:y}))],V.focus??"",b=>X(y=>y.focus=ge(b),!0))),$.append(_("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),A.style.prepend($)}z("Shape and box",!1),jt("Room at the sides","padX",0,Ss,1,x.now.padX,b=>`${b} px`),jt("Room above and below","padY",0,Ss,1,x.now.padY,b=>`${b} px`);let xt=V.border;if(j($,"Border",ce([{value:"",label:"The layout's own"},...Object.entries(Pl).map(([b,y])=>({value:b,label:y})),{value:"none",label:"No border"}],xt?xt.width===0?"none":xt.style:"",b=>X(y=>{b?b==="none"?y.border={width:0,style:"solid",color:"border",sides:"all"}:y.border={width:y.border?.width||2,style:b,color:y.border?.color??"border",sides:y.border?.sides??"all"}:delete y.border},!0))),xt&&xt.width>0&&(j($,"Border width",Oe(1,Wl,1,xt.width,b=>`${b} px`,b=>X(y=>y.border.width=b))),j($,"Border on",ce(Hl.map(b=>({value:b,label:b==="all"?"Every side":`The ${b} only`})),xt.sides,b=>X(y=>y.border.sides=b))),Ve("Border color",xt.color,J.border,(b,y)=>b.border.color=y??"border")),jt("Corners","radius",0,Ul,1,x.now.radius,b=>`${b} px`),j($,"Edge shape",ce([{value:"",label:"Straight (the layout's own)"},...Object.entries(Nl).map(([b,y])=>({value:b,label:y}))],V.edge?.shape??"",b=>X(y=>{b?y.edge={shape:b,side:y.edge?.side??"bottom",size:y.edge?.size??12}:delete y.edge},!0))),V.edge){let b=V.edge;j($,"Shaped side",ce(Object.entries(Bl).map(([y,B])=>({value:y,label:B})),b.side,y=>X(B=>B.edge={...b,side:y}))),j($,"Edge size",Oe(ks[0],ks[1],1,b.size,y=>`${y} px`,y=>X(B=>B.edge={...B.edge,size:y}))),$.append(_("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}j($,"Texture",ce([{value:"",label:"None"},...Object.entries(Dl).map(([b,y])=>({value:b,label:y}))],V.texture?.kind??"",b=>X(y=>{b?y.texture={kind:b,strength:y.texture?.strength??.12}:delete y.texture},!0))),V.texture&&j($,"Texture strength",Oe(3,50,1,Math.round(V.texture.strength*100),b=>`${b} %`,b=>X(y=>y.texture={...y.texture,strength:b/100}))),j($,"Shadow",ce([{value:"",label:"The layout's own"},...Object.entries(zl).map(([b,y])=>({value:b,label:y}))],V.shadow??"",b=>X(y=>y.shadow=ge(b))));{let b=j($,"How solid",Oe(10,100,5,Math.round((V.opacity??(x.now.opacity||1))*100),y=>`${y} %`,y=>{b.classList.remove("tune-unset"),X(B=>B.opacity=y/100)}));V.opacity===void 0&&b.classList.add("tune-unset")}let kn=_("div",{class:"tune-inspect-foot"});x.parents.length&&j(kn,"Pick the box around it",ce([{value:"",label:"Choose a bigger box\u2026"},...x.parents.map(b=>({value:b.address,label:b.name}))],"",b=>b&&t.pick?.(b))),A.layout.append(kn),O.append(_("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let Fo=_("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");Fo.disabled=!t.spec().tokens.elements?.[Z],Fo.addEventListener("click",()=>t.change(b=>{delete b.tokens.elements?.[Z],b.tokens.elements&&!Object.keys(b.tokens.elements).length&&delete b.tokens.elements},!0)),O.append(Fo),L.append(O)}function w(L,x,O,$){let A=[],R=Ia.filter(([Y])=>Y===L).map(([,Y])=>Y),z=R.map(Y=>x[Y]),N=x[$[0]??R[0]],T=(Y,J,X,ge,Ve)=>{!X||A.some(ve=>ve.role===J&&ve.color===X)||A.push({label:Y,role:J,color:X,fg:ge,bg:Ve})},M=Ht[L].toLowerCase(),I=Go(x[L],z,"#000000"),H=Go(x[L],z,"#ffffff");T(`Darker ${M}`,L,I,I??"",N),T(`Lighter ${M}`,L,H,H??"",N);let Z=z.every(Y=>qe(Y,"#000000")<qe(Y,"#ffffff")),V=Go(x[L],z,Z?"#ffffff":"#000000",7);T(`Extra clear ${M}`,L,V,V??"",N);for(let Y of $){if(Y==="panel"||Y==="card"||!O[Y])continue;let J=qe(x[L],"#000000")<qe(x[L],"#ffffff"),X=Go(O[Y],[x[L]],J?"#ffffff":"#000000");T(`${J?"Lighter":"Darker"} ${Ht[Y].toLowerCase()}`,Y,X,x[L],X??"")}return A}function F(){let L=t.spec(),x=t.theme();if(p?.(),d){d.textContent="";let O=Ou(L).filter($=>$.message.startsWith(`${x} theme`));if(!O.length)m=null,d.append(_("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(_("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let $=_("ul",{class:"tune-warn"}),A=Fr(L,x),R=L.tokens.themes[x],z=new Map;for(let N of O){let T=N.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(T&&T[1]in Ht){let M=T[1];z.set(M,[...z.get(M)??[],T[2]]),$.append(_("li",{},`${Ht[M]} on ${Ht[T[2]].toLowerCase()}: ${T[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(T=N.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let M=T[1],I=_("li",{},`Text you styled yourself, on its fill: ${T[2]} to 1. `);if(t.pick){let H=_("button",{type:"button",class:"tune-link"},"Show it");H.addEventListener("click",()=>t.pick?.(M)),I.append(H)}$.append(I)}else $.append(_("li",{},N.message.replace(/^\w+ theme: /,"")))}d.append($),m&&!z.has(m)&&(m=null);for(let[N,T]of z){let M=_("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(m===N)},`Fix ${Ht[N].toLowerCase()}`);M.addEventListener("click",()=>{m=m===N?null:N,F()}),d.append(M)}if(m){let N=m,T=_("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Ht[N].toLowerCase()}`});T.append(_("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let I of w(N,A,R,z.get(N))){let H=_("button",{type:"button",class:"tune-choice"}),Z=_("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Z.style.color=I.fg,Z.style.background=I.bg,H.append(Z,_("span",{},I.label)),H.addEventListener("click",()=>{m=null,t.change(V=>{V.tokens.themes[x][I.role]=I.color},!0)}),T.append(H)}let M=_("button",{type:"button",class:"pv-btn"},"Keep my colors");M.addEventListener("click",()=>{m=null,F()}),T.append(M),d.append(T)}}}if(u){let O=Pu(L);u.textContent=O.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!O.length}}let D;function W(L,x){let $=t.spec().parts[x],A="navigation.none",R=_("div",{class:"tune-part"});if(x==="navigation"&&t.parts.some(T=>T.id===A)){let T=$.part===A,M=_("label",{class:"tune-check"});M.append(Nr(T,I=>t.change(H=>{if(I){D=H.parts.navigation;let Z=H.parts.navigation.modifiers.phonebar;H.parts.navigation={part:A,modifiers:Z===void 0?{}:{phonebar:Z}}}else H.parts.navigation=D??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),R.append(M)}let z=t.parts.filter(T=>T.section===x&&T.id!==A);$.part!==A&&j(R,Na[x],ce(z.map(T=>({value:T.id,label:T.name})),$.part,T=>t.change(M=>{let I=t.parts.find(ge=>ge.id===T)?.modifiers??{},H=Object.fromEntries(Object.entries(M.parts[x].modifiers).filter(([ge,Ve])=>I[ge]?.values.includes(Ve))),Z=M.parts[x].part;M.parts[x]={part:T,modifiers:H};let V=M.layout?.boxes??{},Y=`slot:${Z}/`,J=t.lib.parts[T]?.slots??{},X=[];for(let ge of Object.keys(V)){let Ve=ge.startsWith(Y)?ge.slice(Y.length):null;Ve===null||!(Ve in J)||(V[Gt(T,Ve)]=V[ge],X.push(Gt(T,Ve)))}if(ii(M),Kl(M,t.lib),X.length&&ci(M,t.lib).length)for(let ge of X)delete M.layout?.boxes[ge];M.layout&&!Object.keys(M.layout.boxes).length&&!M.layout.page&&delete M.layout},!0)));let N=t.parts.find(T=>T.id===$.part);for(let[T,M]of Object.entries(N?.modifiers??{})){let I=$.modifiers[T]??M.default;j(R,M.label,ce(M.values.map(H=>({value:String(H),label:mg[String(H)]??ns(H)})),String(I),H=>t.change(Z=>{let V=M.values.find(Y=>String(Y)===H);Z.parts[x].modifiers[T]=V}))).classList.add("tune-sub")}for(let[T,M]of Object.entries(N?.slots??{}))P(R,x,T,M);L.append(R)}function P(L,x,O,$,A){Eu(L,A!==void 0?{section:x,slot:O,id:A}:{section:x,slot:O},{spec:t.spec,dispatch:z=>t.dispatch(z)},t.lib,{label:$.label,...$.facts?{facts:$.facts}:{},shade:z=>t.change(N=>{let T=N.tokens.elements??={};T[z]={...T[z],background:"surface",padX:8,padY:4,radius:4}}),shaded:z=>!!t.spec().tokens.elements?.[z]?.background})}function U(){let L=t.spec().tokens.themes[t.theme()];return L?[...Bu,...Du].flatMap(x=>L[x]?[{label:Ht[x],hex:L[x]}]:[]):[]}function K(L){let x=t.spec().tokens.toggle??{spot:"corner",look:"icon"},O=($,A=!1)=>t.change(R=>$(R.tokens.toggle??={spot:"corner",look:"icon"}),A);if(j(L,"Toggle sits",ce([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],x.spot,$=>O(A=>A.spot=$))).classList.add("tune-sub"),j(L,"Toggle shows",ce([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],x.look,$=>O(A=>A.look=$,!0))).classList.add("tune-sub"),x.look==="custom"){let $="An emoji, a word up to 12 letters, or an image address that starts with https://",A=_("p",{class:"tune-note"},$);for(let[R,z]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let N=_("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:R==="light"?"\u{1F319}":"\u2600\uFE0F"});N.value=x.custom?.[R]??"",N.addEventListener("change",()=>{let T=N.value.trim();if(T&&!xl(T)){A.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}A.textContent=$,O(M=>{M.custom??={},T?M.custom[R]=T:delete M.custom[R]})}),j(L,z,N).classList.add("tune-sub")}L.append(A)}L.append(_("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Ce(L,x){if(c.matches)return;let O=h(L,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let $ of x)W(O,$)}function Ae(L,x,O){let $=t.spec().tokens.typography,A=h(L,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",O);for(let R of x)j(A,cl[R],f($.spotFonts?.[R],"Keep the skin's font",z=>t.change(N=>{let T=N.tokens.typography,M={...T.spotFonts??{}};z?M[R]=z:delete M[R],Object.keys(M).length?T.spotFonts=M:delete T.spotFonts})))}function de(L,x){let O=t.spec().tokens.shape,$=h(L,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let A of x){$.append(_("p",{class:"tune-sub-head"},pl[A]));let R=O.corners?.[A]??{},z=_("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let N of qr){let T=j($,ul[N],Oe(0,hl,1,R[N]??O.radiusPx,M=>`${M}px`,M=>t.change(I=>{let H=I.tokens.shape.corners??={};(H[A]??={})[N]=M})));T.classList.add("tune-corner"),R[N]===void 0&&T.classList.add("tune-unset"),T.querySelector(".tune-slider").addEventListener("input",()=>{T.classList.remove("tune-unset"),z.disabled=!1})}z.disabled=!O.corners?.[A],z.addEventListener("click",()=>t.change(N=>{let T=N.tokens.shape.corners;T&&(delete T[A],Object.keys(T).length||delete N.tokens.shape.corners)},!0)),$.append(z)}}function pe(L,x,O){let $=t.spec(),A=h(L,x==="small"?"Small pictures":ml[x],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,O),R=$.tokens.avatars?.[x]??{},z=(M,I)=>t.change(H=>{let Z=H.tokens.avatars??={},V=Z[x]??={};I?V[M]=I:delete V[M],Object.keys(V).length||delete Z[x],Object.keys(Z).length||delete H.tokens.avatars},!0),N=M=>[{value:"",label:"The layout's own"},...Object.entries(M).map(([I,H])=>({value:I,label:H}))];j(A,"Shape",ce(N(fl),R.shape??"",M=>z("shape",M))),j(A,"Frame",ce(N(gl),R.frame??"",M=>z("frame",M))),j(A,"Frame color",ce(N(bl),R.frameColor??"",M=>z("frameColor",M))),j(A,"Keep in view",ce(N(wl),R.focus??"",M=>z("focus",M)));let T=_("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");T.disabled=!$.tokens.avatars?.[x],T.addEventListener("click",()=>t.change(M=>{M.tokens.avatars&&(delete M.tokens.avatars[x],Object.keys(M.tokens.avatars).length||delete M.tokens.avatars)},!0)),A.append(T)}function Re(L,x){let O=t.spec(),$=Tl[x];if(!$.parts.includes(O.parts[$.section].part))return;let A=h(L,Al[x],x==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),R=O.tokens.covers?.[x],z=O.tokens.themes[O.tokens.themes.light?"light":"dark"],N=x==="header"?Rl:[...$l],T=(M,I=!1)=>t.change(H=>M(H.tokens.covers[x]),I);if(j(A,"Fill",ce([{value:"",label:"The layout's own"},...N.map(M=>({value:M,label:Ml[M]}))],R?.fill??"",M=>t.change(I=>{let H=I.tokens.covers??={};if(!M)delete H[x];else{let Z=H[x]??{fill:M};Z.fill=M,M==="color"&&(Z.color??=z.accent),M==="gradient"&&(Z.gradient??={from:z.accent,to:z.background,angle:180,shape:"linear",stops:[{color:z.accent,at:0},{color:z.background,at:100}]}),H[x]=Z}Object.keys(H).length||delete I.tokens.covers},!0))),!!R){if(R.fill==="image"){let M=_("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});M.value=R.image??"";let I="Upload it to your board's File Manager, then paste its address.",H=_("p",{class:"tune-note"},I);M.addEventListener("change",()=>{let Z=M.value.trim();if(Z&&!/^https:\/\/[^\s"'<>()]+$/.test(Z))return void(H.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");H.textContent=I,T(V=>{Z?V.image=Z:delete V.image},!0)}),j(A,"Picture address",M),A.append(H)}if(R.fill==="field"&&A.append(_("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),R.fill==="group"&&A.append(_("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),R.fill==="color"&&j(A,"Color",mn({label:"Cover color",value:R.color??z.accent,palette:U,onInput:M=>T(I=>I.color=M)})),R.fill==="gradient"&&R.gradient&&Dr(A,R.gradient,(M,I)=>T(H=>M(H.gradient),I),U),R.fill==="blur"||R.fill==="field"||R.fill==="image"){let M=R.blur??(R.fill==="image"?0:24);j(A,"Blur",Oe(0,40,1,M,I=>I?`${I}px`:"Sharp",I=>T(H=>H.blur=I)))}}}let yt={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function we(L,x,O,$="Ornaments"){let A=t.spec().tokens.ornament,R=h(L,$,"");if(A.family==="none"){R.append(_("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let z=A.places??Pr(A),N=M=>t.change(I=>{let H=structuredClone(I.tokens.ornament.places??Pr(I.tokens.ornament));M(H),I.tokens.ornament.places=H}),T=(M,I,H)=>{let Z=_("label",{class:"tune-check"});Z.append(Nr(I,H),document.createTextNode(M)),R.append(Z)};for(let M of x)T(yt[M],z[M],I=>N(H=>H[M]=I));for(let M of O)T(`Corners on ${hg[M].toLowerCase()}`,z.corners.includes(M),I=>N(H=>{H.corners=I?[...new Set([...H.corners,M])]:H.corners.filter(Z=>Z!==M)}))}function He(L){let x=t.spec(),O=t.theme(),$=h(L,"Board name","Your own words."),A=_("input",{type:"text",maxlength:"80"});A.value=x.board.name,A.addEventListener("input",()=>t.change(b=>b.board.name=A.value.trim()||"Your Board")),j($,"Name",A);let R=_("input",{type:"text",maxlength:"160"});R.value=x.board.tagline,R.addEventListener("input",()=>t.change(b=>b.board.tagline=R.value.trim())),j($,"Tagline",R);let z=h(L,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),N=x.tokens.themes,T=N.light&&N.dark?"both":N.light?"light":"dark";j(z,"This skin has",ce([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],T,b=>t.change(y=>{let B=y.tokens.themes;for(let G of["light","dark"]){let te=G==="light"?"dark":"light",me=b==="both"||b===G;me&&!B[G]&&(B[G]=o[G]??Fu(B[te],G)),!me&&B[G]&&(o[G]=B[G],delete B[G])}B[B.defaultTheme]||(B.defaultTheme=B.light?"light":"dark")},!0))),T==="both"&&(j(z,"First theme",ce([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],N.defaultTheme,b=>t.change(y=>y.tokens.themes.defaultTheme=b))),K(z)),z.append(_("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let M=h(L,`Colors (${O} theme)`,"Switch the view to Light or Dark to edit that theme."),I=x.tokens.themes[O],H=_("div",{class:"tune-colors"});for(let b of[...Bu,...Du.filter(y=>I[y])]){let y=pg[b],B=mn({label:Ht[b],value:I[b],onInput:G=>t.change(te=>te.tokens.themes[O][b]=G),onOpen:()=>t.showColor?.(t.spec().tokens.themes[O][b],ug[b]??"fill"),palette:U,against:()=>{let G=y&&t.spec().tokens.themes[O]?.[y];return G?{label:Ht[y].toLowerCase(),hex:G}:void 0}});j(H,Ht[b],B)}M.append(H),d=_("div",{class:"tune-warnings","aria-live":"polite"}),M.append(d);let Z={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},V={};try{let b=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let y of b.board?.groups??[])Number.isInteger(y.id)&&y.id>0&&y.id<1e3&&(V[String(y.id)]=typeof y.name=="string"?y.name.slice(0,40):"")}catch{}let Y=h(L,`Member group colors (${O} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[b,y]of Object.entries(x.tokens.groupColors).sort((B,G)=>Number(B[0])-Number(G[0]))){let B=mn({label:`Group ${b}`,value:typeof y=="string"?y:y[O],onInput:ie=>t.change(fe=>{let je=fe.tokens.groupColors[b],Se=typeof je=="string"?{light:je,dark:je}:{...je};Se[O]=ie,fe.tokens.groupColors[b]=Se}),onOpen:()=>{let ie=t.spec().tokens.groupColors[b];ie&&t.showColor?.(typeof ie=="string"?ie:ie[O],"text")},palette:U,against:()=>({label:"panels",hex:t.spec().tokens.themes[O].surface})}),G=V[b]||Z[b],te=j(Y,G?`Group ${b} (${G})`:`Group ${b}`,B),me=_("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${b}`},"Remove");me.addEventListener("click",()=>t.change(ie=>delete ie.tokens.groupColors[b],!0)),te.classList.add("tune-gc"),te.append(me)}let J=_("div",{class:"tune-row tune-add"}),X=_("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),ge=_("button",{type:"button",class:"pv-btn"},"Add a group");ge.addEventListener("click",()=>{let b=String(Math.trunc(Number(X.value)));if(!/^[1-9]\d{0,2}$/.test(b)||b in x.tokens.groupColors)return;let y=x.tokens.themes[O].link;t.change(B=>B.tokens.groupColors[b]=y,!0)}),J.append(X,ge),Y.append(J);let Ve=Object.keys(V).filter(b=>!(b in x.tokens.groupColors));if(Ve.length){let b=_("div",{class:"tune-row tune-add"});b.append(_("span",{class:"tune-note"},"From your brief:"));for(let y of Ve){let B=_("button",{type:"button",class:"pv-btn"},V[y]?`Add ${V[y]} (${y})`:`Add group ${y}`);B.addEventListener("click",()=>t.change(G=>G.tokens.groupColors[y]=x.tokens.themes[O].link,!0)),b.append(B)}Y.append(b)}let ve=h(L,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${O} theme.`),jt=Or(x);if(j(ve,"Behind the page",ce([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],jt,b=>t.change(y=>{let B=y.tokens.backdrop??={kind:"plain"};if(B.kind=b,b==="gradient"&&!B.gradient){let G=te=>{let me=y.tokens.themes[te]??y.tokens.themes[te==="light"?"dark":"light"];return{from:me.background,to:me.surfaceAlt,angle:180,shape:"linear"}};B.gradient={light:G("light"),dark:G("dark")}}},!0))),jt==="photo"||jt==="plain"&&x.tokens.backdrop?.kind!=="plain"){let b=_("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});b.value=x.images.background?.startsWith("blob:")?"":x.images.background??"";let y="Upload it to your board's File Manager, then paste its address.",B=_("p",{class:"tune-note"},y);b.addEventListener("change",()=>{let ie=b.value.trim();if(ie&&!/^https:\/\/[^\s"'<>()]+$/.test(ie)){B.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}B.textContent=y,t.change(fe=>{ie?fe.images.background=ie:delete fe.images.background,fe.tokens.backdrop&&(fe.tokens.backdrop.kind="photo")},!0)}),j(ve,"Background photo",b),ve.append(B);let G=_("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});G.addEventListener("change",()=>{let ie=G.files?.[0];ie&&t.change(fe=>{fe.images.background?.startsWith("blob:")&&URL.revokeObjectURL(fe.images.background),fe.images.background=URL.createObjectURL(ie),fe.tokens.backdrop&&(fe.tokens.backdrop.kind="photo")},!0)});let te=_("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");te.append(G);let me=_("div",{class:"tune-row"});if(me.append(te),ve.append(me),x.images.background?.startsWith("blob:")&&ve.append(_("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),x.images.background){let ie=x.tokens.backgroundDim[O];j(ve,"Photo brightness",Oe(.1,1.5,.05,ie.brightness,Se=>`${Math.round(Se*100)}%`,Se=>t.change(ze=>ze.tokens.backgroundDim[O].brightness=Se))),j(ve,"Photo color",Oe(0,2,.05,ie.saturation,Se=>Se===0?"Gray":`${Math.round(Se*100)}%`,Se=>t.change(ze=>ze.tokens.backgroundDim[O].saturation=Se)));let fe=x.tokens.backdrop?.overlay?.[O],je=x.tokens.themes[O];if(j(ve,`Over the photo (${O} theme)`,ce([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],fe?fe.gradient?"gradient":"color":"none",Se=>t.change(ze=>{let it=ze.tokens.backdrop??={kind:"photo"},Be=it.overlay??={};if(Se==="none")delete Be[O];else{let We=Be[O]??{color:je.background,strength:.4};Se==="gradient"?We.gradient??={from:je.background,to:je.text,angle:180,shape:"linear",stops:[{color:je.background,at:0},{color:je.text,at:100}]}:delete We.gradient,Be[O]=We}Object.keys(Be).length||delete it.overlay},!0))),fe){let Se=(ze,it=!1)=>t.change(Be=>ze(Be.tokens.backdrop.overlay[O]),it);fe.gradient?Dr(ve,fe.gradient,(ze,it)=>Se(Be=>ze(Be.gradient),it),U):j(ve,"Overlay color",mn({label:"Overlay color",value:fe.color,palette:U,onInput:ze=>Se(it=>it.color=ze)})),j(ve,"How strongly it covers the photo",Oe(0,1,.05,fe.strength,ze=>`${Math.round(ze*100)}%`,ze=>Se(it=>it.strength=ze)))}}}jt==="gradient"&&Dr(ve,x.tokens.backdrop.gradient[O],(b,y)=>t.change(B=>b(B.tokens.backdrop.gradient[O]),y),U);let Yn=x.tokens.panelOpacity[O];j(ve,"Cards",Oe(0,1,.05,Yn.card,b=>`${Math.round(b*100)}% solid`,b=>t.change(y=>y.tokens.panelOpacity[O].card=b))),j(ve,"Large panels",Oe(0,1,.05,Yn.panel,b=>`${Math.round(b*100)}% solid`,b=>t.change(y=>y.tokens.panelOpacity[O].panel=b))),ve.append(_("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let Co=x.tokens.typography,io=h(L,"Fonts and sizes","Each area can also give single spots a font of their own.");j(io,"Headings",f(Co.headingFont,!1,b=>t.change(y=>y.tokens.typography.headingFont=b))),j(io,"Body text",f(Co.bodyFont,!1,b=>t.change(y=>y.tokens.typography.bodyFont=b))),j(io,"Labels and buttons",f(Co.labelFont,!0,b=>t.change(y=>{b?y.tokens.typography.labelFont=b:delete y.tokens.typography.labelFont}))),j(io,"Text size",Oe(13,20,.5,Co.baseSizePx,b=>`${b}px`,b=>t.change(y=>y.tokens.typography.baseSizePx=b))),j(io,"Step between sizes",Oe(1.1,1.4,.01,Co.scaleRatio,b=>b.toFixed(2),b=>t.change(y=>y.tokens.typography.scaleRatio=b))),u=_("p",{class:"tune-warn-head",role:"status"}),io.append(u);let Io=x.tokens.shape,xt=h(L,"Shape and spacing","Each area can also shape the corners of its own boxes.");j(xt,"Corner roundness",Oe(0,32,1,Io.radiusPx,b=>`${b}px`,b=>t.change(y=>y.tokens.shape.radiusPx=b))),j(xt,"Border width",Oe(0,4,.5,Io.borderWidthPx,b=>`${b}px`,b=>t.change(y=>y.tokens.shape.borderWidthPx=b))),j(xt,"Shadows",ce(["none","soft","strong"].map(b=>({value:b,label:ns(b)})),Io.shadow,b=>t.change(y=>y.tokens.shape.shadow=b))),j(xt,"Spacing",ce([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],Io.density,b=>t.change(y=>y.tokens.shape.density=b)));let kn=x.tokens.ornament,Fo=h(L,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(j(Fo,"Style",ce(ya.map(b=>({value:b,label:b==="deco"?"Art Deco":ns(b)})),kn.family,b=>t.change(y=>{y.tokens.ornament.family=b,b!=="none"&&y.tokens.ornament.amount<=0&&!y.tokens.ornament.places&&(y.tokens.ornament.amount=.3)},!0))),kn.family!=="none"){j(Fo,"Detail",Oe(0,1,.05,kn.ornate??.5,B=>B<.34?"Plain":B<.67?"Medium":"Ornate",B=>t.change(G=>G.tokens.ornament.ornate=B)));let b=_("button",{type:"button",class:"pv-btn"},"Try another design");b.addEventListener("click",()=>t.change(B=>B.tokens.ornament.seed=(B.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let y=_("div",{class:"tune-row"});y.append(b),Fo.append(y)}we(L,["headings","marks"],[],"Ornaments on every heading"),rt(L),yn(L)}function rt(L){let x=Object.entries(t.fieldRoles?.()??{}).filter(([T])=>!T.startsWith("field_"));if(!x.length)return;let O=t.spec(),$=Mu(),A=h(L,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),R=(T,M)=>t.change(I=>{M?I.fields[T]=M:delete I.fields[T]},!0);if($.length){let T=_("button",{type:"button",class:"pv-btn"},"Match my fields by name"),M=_("p",{class:"tune-note",role:"status"});T.addEventListener("click",()=>{let H=Au(Object.fromEntries(x),$);t.change(Z=>{for(let[V]of x)delete Z.fields[V];Object.assign(Z.fields,H)},!0),M.textContent=`Matched ${Object.keys(H).length} of ${x.length} spots. Check each one below.`});let I=_("div",{class:"tune-row"});I.append(T),A.append(I,M)}else{let T=_("p",{class:"tune-note"}),M=_("a",{href:"/skin-builder/brief/"},"your brief");T.append("List your board's fields in ",M," to pick them by name. Or type each field's number from your Admin CP."),A.append(T)}for(let[T,M]of x){let I=O.fields[T],H;if($.length){let V=[{value:"",label:"Not on my board"},...$.map(Y=>({value:String(Y.id),label:Y.name?`Field ${Y.id}: ${Y.name}`:`Field ${Y.id}`}))];I&&!$.some(Y=>Y.id===I)&&V.push({value:String(I),label:`Field ${I}`}),H=ce(V,I?String(I):"",Y=>R(T,Y?Number(Y):null))}else{let V=_("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});V.value=I?String(I):"",V.addEventListener("change",()=>{let Y=Math.trunc(Number(V.value));R(T,V.value.trim()&&Y>=1&&Y<=999?Y:null)}),H=V}let Z=j(A,Qi(M.label),H);M.label!==Qi(M.label)&&(Z.title=M.label)}let z=_("button",{type:"button",class:"pv-btn"},"Download field sheet");z.addEventListener("click",()=>{let T=t.spec(),M=Ru(T.skinName,Tu(t.fieldRoles?.()??{},T.fields)),I=_("a",{href:URL.createObjectURL(new Blob([M],{type:"text/html"})),download:`${T.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(I),I.click(),I.remove(),setTimeout(()=>URL.revokeObjectURL(I.href),1e3)});let N=_("div",{class:"tune-row"});N.append(z),A.append(N)}function yn(L){let x=t.spec().tokens.buttons??{},O=h(L,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),$=(A,R,z=!1)=>t.change(N=>{let T=N.tokens.buttons??={},M=T[A]??{show:"words"};R(M),M.show==="words"&&!M.words&&!M.emoji?delete T[A]:T[A]=M,Object.keys(T).length||delete N.tokens.buttons},z);for(let[A,R]of[["large","Topic and forum buttons"],["small","Post buttons"]]){O.append(_("p",{class:"tune-subhead"},R));for(let z of Gr.filter(N=>Bo[N].size===A)){let N=x[z],T=Bo[z].label;j(O,T,ce(Object.keys(ys).map(I=>({value:I,label:ys[I]})),N?.show??"words",I=>$(z,H=>H.show=I,!0)));let M=N?.show??"words";if(M!=="emoji"){let I=_("input",{type:"text",maxlength:String(kl),placeholder:T});I.value=N?.words??"",I.addEventListener("change",()=>{let H=I.value.trim().replace(/[<>]/g,"");I.value=H,$(z,Z=>{H&&H!==T?Z.words=H:delete Z.words})}),j(O,"Words",I).classList.add("tune-sub")}if(M!=="words"){let I=_("p",{class:"tune-note"}),H=_("input",{type:"text",maxlength:"12",spellcheck:"false"});H.value=N?.emoji??"",H.addEventListener("change",()=>{let V=H.value.trim();if(V&&!Kr(V)){I.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}I.textContent=V?"":"Add an emoji. Until then the button shows its words.",$(z,Y=>{V?Y.emoji=V:delete Y.emoji})}),N?.emoji||(I.textContent="Add an emoji. Until then the button shows its words.");let Z=j(O,"Emoji",H);Z.classList.add("tune-sub"),I.id=`${H.id}-note`,H.setAttribute("aria-describedby",I.id),Z.after(I)}}}}function Lh(L){let x=t.spec().tokens.menuIcons,O=h(L,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(j(O,"Menu links show",ce([{value:"",label:"Words only (the layout's own)"},...Object.entries(vl).map(([A,R])=>({value:A,label:R}))],x?.show??"",A=>t.change(R=>{A?R.tokens.menuIcons={...R.tokens.menuIcons??{tile:"none"},show:A}:delete R.tokens.menuIcons},!0))),!x)return;j(O,"Tile",ce(Object.entries(yl).map(([A,R])=>({value:A,label:R})),x.tile,A=>t.change(R=>R.tokens.menuIcons.tile=A)));let $=x.size??(x.show==="icons"?20:16);j(O,"Icon size",Oe(vs[0],vs[1],1,$,A=>`${A} px`,A=>t.change(R=>R.tokens.menuIcons.size=A)))}function Eh(L){Ce(L,["header","navigation"]),Ae(L,["board","nav"]),Lh(L),de(L,["header","navigation"]),Re(L,"header"),we(L,["header"],[])}function $h(L){let x=t.spec().tokens.forumImages;Ce(L,["index","boardStats"]),Ae(L,["category","forum"],"forum titles on the Topic list too");let O=h(L,"Forum images","Admins paste an image into each forum's description.");j(O,"Style",ce([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],x.style,A=>t.change(R=>R.tokens.forumImages.style=A))),j(O,"Shape",ce([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],x.shape,A=>t.change(R=>R.tokens.forumImages.shape=A))),!!t.parts.find(A=>A.id===t.spec().parts.index.part)?.slots?.row?.grid?O.append(_("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):j(O,"Where it sits",ce([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],x.place??"auto",A=>t.change(R=>R.tokens.forumImages.place=A))),j(O,"Keep in view",ce(["top","center","bottom"].map(A=>({value:A,label:ns(A)})),x.focus,A=>t.change(R=>R.tokens.forumImages.focus=A))),de(L,["category","forum","stats"]),pe(L,"small","Header and menu, Topic list, Posts"),we(L,[],["forums","stats"])}function Ah(L){Ce(L,["topicList"]),Ae(L,["topic"]),de(L,["topic"]),we(L,[],["topics"])}function Mh(L){Ce(L,["postRow"]),Ae(L,["postname","posttext"]),de(L,["post","miniprofile"]),pe(L,"post"),Re(L,"post"),we(L,["posts"],["posts"])}function Th(L){Ce(L,["profile"]),Ae(L,["profilename"]),de(L,["profile"]),pe(L,"profile"),Re(L,"profile"),we(L,[],["profile"])}function Rh(L){Ce(L,["memberList"]),Ae(L,["membername"]),de(L,["member"]),pe(L,"member"),we(L,[],["members"])}let fs={skin:He,header:Eh,index:$h,topics:Ah,posts:Mh,profile:Th,members:Rh};function xn(){let L=e.scrollTop,x=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let O=()=>{e.scrollTop=L,Math.abs(window.scrollY-x)>1&&window.scrollTo(window.scrollX,x)};requestAnimationFrame(()=>{O(),requestAnimationFrame(()=>{O(),e.style.minHeight=""})}),e.textContent="",d=null,u=null,p=null;let $=_("div",{class:"tune-head"});$.append(_("h2",{},"Fine-tune")),e.append($),e.append(Oh());let A=t.picked?.();if(A&&A.address!==i){i=A.address;let R=(A.piece??A.address).split(/[.@/]/)[0],z=Nu[R];z&&z!==r&&(r=z,s.add(z))}if(A||(i=""),A&&k(e,A),c.matches&&e.append(_("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let R=Te("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),z=_("div");for(let[N,T]of Object.entries(bn)){R.append(Te("wa-tab",{slot:"nav",panel:N},T));let M=Te("wa-tab-panel",{name:N});N===r&&(z=_("div",{class:"tune-area",id:"tune-area","data-area":N}),M.append(z)),R.append(M)}R.addEventListener("wa-tab-show",N=>{let T=N.detail?.name;!T||T===r||!(T in bn)||(r=T,gs(T),setTimeout(()=>{xn(),e.querySelector(`wa-tab[panel="${T}"]`)?.focus()}))}),e.append(R),fs[r](z),a.add(r)}else for(let[R,z]of Object.entries(bn)){let N=Br("tune-area-fold",z,s.has(R),I=>{I?(s.add(R),gs(R)):s.delete(R)});N.setAttribute("appearance","outlined");let T=_("div",{class:"tune-area","data-area":R});N.append(T),e.append(N);let M=r;r=R,fs[R](T),a.add(R),r=M}F()}let Zn=[],So="",_h={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function nl(L){for(let x=L.previousElementSibling;x;x=x.previousElementSibling)if(x.classList.contains("tune-sub-head"))return`${x.textContent}: ${L.dataset.find}`.trim();return(L.dataset.find??"").trim()}function rl(){let L={open:new Set(n),area:r,warnBox:d,floorBox:u},x=[];for(let O of Object.keys(bn)){let $=_("div");r=O;try{fs[O]($)}catch{continue}for(let A of $.querySelectorAll("wa-details.tune-group")){let R=A.getAttribute("summary")??"";x.push({area:O,group:R,label:""});for(let z of A.querySelectorAll(".tune-row[data-find]")){let N=nl(z);N&&!x.some(T=>T.area===O&&T.group===R&&T.label===N)&&x.push({area:O,group:R,label:N})}}}n.clear();for(let O of L.open)n.add(O);r=L.area,d=L.warnBox,u=L.floorBox,Zn=x}function il(L){let x=L.toLowerCase().split(/\s+/).filter(Boolean).map($=>_h[$]??$);if(!x.length)return[];let O=Zn.map($=>{let A=`${$.label} ${$.group} ${bn[$.area]}`.toLowerCase();if(!x.every(z=>A.includes(z)))return null;let R=($.label||$.group).toLowerCase();return{f:$,score:x.every(z=>R.includes(z))?$.label?1:0:2}}).filter($=>!!$);return O.sort(($,A)=>$.score-A.score),O.slice(0,12).map($=>$.f)}function sl(L){r=L.area,s.add(L.area),n.add(`${L.area}:${L.group}`),So="",gs(L.area),xn(),setTimeout(()=>{let x=[...e.querySelectorAll(`.tune-area[data-area="${L.area}"] wa-details.tune-group`)].find($=>$.getAttribute("summary")===L.group);if(!x)return;x.open=!0;let O=L.label&&[...x.querySelectorAll(".tune-row[data-find]")].find($=>nl($)===L.label)||x;O.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),O.classList.add("tune-found"),setTimeout(()=>O.classList.remove("tune-found"),2400),O.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function Oh(){let L=_("div",{class:"tune-search",role:"search"}),x=_("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});x.value=So;let O=_("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),$=()=>{if(O.textContent="",!So.trim())return;let A=il(So);if(!A.length){O.append(_("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let R of A){let z=_("button",{type:"button",class:"tune-search-hit"});z.append(_("span",{class:"tune-search-name"},R.label||R.group),_("span",{class:"tune-search-where"},R.label?`${bn[R.area]} \u203A ${R.group}`:bn[R.area])),z.addEventListener("click",()=>sl(R)),z.addEventListener("keydown",N=>{let T=[...O.querySelectorAll(".tune-search-hit")],M=T.indexOf(z);if(N.key==="ArrowDown")(T[M+1]??T[0])?.focus();else if(N.key==="ArrowUp")(M===0?x:T[M-1])?.focus();else if(N.key==="Escape")x.focus();else return;N.preventDefault()}),O.append(z)}};return x.addEventListener("focus",()=>{Zn=[],setTimeout(()=>{Zn.length||rl(),$()})}),x.addEventListener("input",()=>{So=x.value,Zn.length||rl(),$()}),x.addEventListener("keydown",A=>{if(A.key==="Enter"){let R=il(So)[0];R&&sl(R),A.preventDefault()}else A.key==="ArrowDown"?(O.querySelector(".tune-search-hit")?.focus(),A.preventDefault()):A.key==="Escape"&&So&&(So="",x.value="",$(),A.preventDefault())}),L.append(x,O),L}function gs(L){let x=dg[L];x&&t.showPage?.(x)}return{refresh:F,redraw:xn}}var gg="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",bg=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(gg)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,wg=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function ju(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${wg(o)}<\/script>`;return e.replace("</head>",()=>`${bg}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var Hr=2,Xu=3,Lt={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},wn=class extends Error{},Pe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),vg=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Wu=e=>so.includes(e),Zu=e=>zt.includes(e)?e:void 0;function Yu(e,t){if(!Pe(e))throw new wn("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3)throw typeof o=="number"&&o>Xu?new wn(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new wn(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),r=new Set;if(o===3)return xg(n,t)&&(yg(n),Ku(n,t,r),Da(n)),ii(n),{spec:n,notes:[...r]};if(o===2)return Ku(n,t,r),Da(n),{spec:qu(n),notes:[...r]};let i=Pe(n.parts)?n.parts:{},s={},a=t.migrations.filter(d=>d.version<=Hr);for(let d of Ie){let p=i[d];if(!Pe(p))continue;let u=t.parts[p.part];for(let m of a)kg(p,m.slotRenames[p.part]??{},m.oldDefaults[p.part]??{},u,r);s[d]=Sg(p,u,r)}for(let d of Uu(s,t).values()){let p=0;for(let u of d){let m=s[u.section]?.slots?.[u.slot];if(m)for(let h of[...m.pieces,...m.held??[]])_e(h.entry)||(h.id=`c${++p}`)}}for(let d of a){for(let p of Ie){let u=s[p];if(u){for(let[m,h]of Object.entries(d.retired[u.part]??{}))if(m in u.modifiers){if(u.modifiers[m]===!1){let f=t.parts[u.part];for(let[C,v]of Object.entries(f?.slots??{})){let E=u.slots?.[C]??Kt(v);if(!E.pieces.some(w=>w.id===h)&&!E.held?.some(w=>w.id===h))continue;let k={...E,pieces:E.pieces.filter(w=>w.id!==h)};E.held&&(k.held=E.held.filter(w=>w.id!==h)),Ha(u,C,v,k)}r.add(Lt.retired)}delete u.modifiers[m]}}}Ju(n,d.addressRenames)}for(let d of Uu(s,t).values()){let p=new Map;for(let m of d)for(let h of m.def.default)p.set(h,(p.get(h)??0)+1);let u=new Map;for(let m of d){let h=s[m.section],f=k=>{if(!_e(k.entry))return!0;let w=(u.get(k.id)??0)+1;return u.set(k.id,w),w<=Math.max(1,p.get(k.id)??0)?!0:(r.add(Lt.dropped),!1)},C=m.arrangement,v=C.pieces.filter(f),E=C.held?.filter(f);(v.length!==C.pieces.length||E?.length!==C.held?.length)&&Ha(h,m.slot,m.def,{...C,pieces:v,...E?{held:E}:{}})}}for(let d of Ie)s[d]&&(i[d]=s[d]);let l=n.moves;if(Pe(l))for(let d of Object.values(l))Pe(d)&&Array.isArray(d.order)&&r.add(Lt.order),Pe(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(Lt.elementNudges);delete n.moves;let c=n.tokens;if(Pe(c)&&"positions"in c){let d=c.positions;Pe(d)&&Object.keys(d).length&&r.add(Lt.positions),delete c.positions}return n.specVersion=Hr,n.libraryVersion=t.version,Da(n),{spec:qu(n),notes:[...r]}}function Uu(e,t){let o=new Map;for(let n of Ie){let r=e[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=a.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${a.template}`,c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:r.slots?.[s]??Kt(a)}),o.set(l,c)}}return o}function Da(e){let t=Pe(e.parts)?e.parts:{},o=Pe(e.layout)&&Pe(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t))if(Pe(r)){for(let[i,s]of Object.entries(r.slots??{})){let a=s.held??[],l=s.grid?s.pieces.reduce((u,m)=>Math.max(u,m.cell?m.cell.r+m.cell.h-1:0),0):0,c=a.map(({cell:u,...m})=>{let h={...m,hidden:!0};return s.grid&&l<De&&(h.cell={c:1,w:s.grid.cols,r:++l,h:1}),h}),{held:d,...p}=s;o[Gt(r.part,i)]={...p,pieces:[...s.pieces,...c]}}delete r.slots}let n=Pe(e.layout)?e.layout.page:void 0;Object.keys(o).length||n?e.layout={boxes:o,...n?{page:n}:{}}:delete e.layout,e.specVersion=Xu}function yg(e){let t=Pe(e.parts)?e.parts:{},o=Pe(e.layout)&&Pe(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t)){if(!Pe(r))continue;let i=`slot:${r.part}/`;for(let[s,a]of Object.entries(o)){if(!s.startsWith(i))continue;let l=a.pieces.filter(c=>c.hidden).map(({cell:c,hidden:d,...p})=>p);(r.slots??={})[s.slice(i.length)]={...a,pieces:a.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let n=Pe(e.layout)?e.layout.page:void 0;n?e.layout={boxes:{},page:n}:delete e.layout,e.specVersion=Hr}function xg(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:Hr;return t.migrations.some(n=>n.version>o)}function qu(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function kg(e,t,o,n,r){let i=new Map;for(let[s,a]of Object.entries(t))i.set(a,[...i.get(a)??[],s]);for(let[s,a]of i)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[s]??[]],d=p=>{if(_e(p)&&c.includes(p))return r.add(Lt.dropped);c.push(p)};for(let p of a)for(let u of e.slots?.[p]??o[p]??[])d(u);if(!e.slots?.[s]){let p=new Set(a.flatMap(u=>o[u]??[]));(n?.slots[s]?.default??[]).forEach((u,m)=>{!p.has(u)&&!c.includes(u)&&c.splice(Math.min(m,c.length),0,u)})}(e.slots??={})[s]=c.slice(0,mt)}for(let c of a)e.pieces?.[c]&&(e.pieces[s]={...e.pieces[c],...e.pieces[s]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&r.add(Lt.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function Sg(e,t,o){let n={part:e.part,modifiers:{...Pe(e.modifiers)?e.modifiers:{}}},r=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let i of r){let s=t?.slots[i];if(!s){(e.slots?.[i]?.length||e.grid?.[i]?.held?.length)&&o.add(Lt.dropped);continue}Ha(n,i,s,Cg(s,e.slots?.[i],e.layout?.[i],e.grid?.[i],e.pieces?.[i],o))}return n}function Ha(e,t,o,n){if(vg(n,Kt(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function Cg(e,t,o,n,r,i){let s=[],a=new Set;(t??e.default).forEach((f,C)=>{let v=Ue(f);if(!(e.kinds.includes(v)&&(_e(f)?!Wu(v)&&!a.has(v):Wu(v))))return i.add(Lt.dropped);_e(f)&&a.add(v),s.push({piece:Gu({id:_e(f)?v:"c0",entry:structuredClone(f)},r),index:C})}),o?.nudge&&Object.values(o.nudge).some(f=>Array.isArray(f)&&(f[0]||f[1]))&&i.add(Lt.nudges);let c=s.slice(0,mt),d=(n?.held??[]).map(f=>f.entry).filter(f=>{let C=f!==void 0&&e.kinds.includes(Ue(f))&&(!_e(f)||!a.has(f));return C?_e(f)&&a.add(f):i.add(Lt.dropped),C}).map(f=>Gu({id:_e(f)?f:"c0",entry:structuredClone(f)},r)).slice(0,Math.max(0,mt-c.length)),p=e.grid??(n?Do:void 0);if(p){let f={...An(p)};return n&&(n.cols&&(f.cols=n.cols),n.rows&&(f.rows=n.rows),n.gapX!==void 0&&(f.gapX=n.gapX),n.gapY!==void 0&&(f.gapY=n.gapY),n.rowMin!==void 0&&(f.rowMin=n.rowMin)),{pieces:ri(c.map(v=>v.piece),f.cols,p.place,(v,E)=>n?.cells?.[c[E].index]),grid:f,...d.length?{held:d}:{}}}d.length&&i.add(Lt.dropped);let u=Lg(c,o);if(u.every(f=>f.items.length===1&&!f.align))return{pieces:c.map(f=>f.piece)};let m=[],h=0;for(let f of u)for(let C=0;C<f.items.length;C+=12){let v=f.items.slice(C,C+12);h+=1;let E=v.length,k=Math.floor(12/E),w=1;v.forEach((F,D)=>{let W=D===E-1?13-w:k,P={c:w,w:W,r:h,h:1},U=f.align==="between"?D===0?"start":D===E-1?"end":"center":Zu(f.align);U&&(P.x=U),m.push({...F,cell:P}),w+=W})}return{pieces:m,grid:An(Do)}}function Gu(e,t){let o=_e(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function Lg(e,t){let o=[],n=0;return e.forEach(({piece:r,index:i},s)=>{let a=t?.row?.[i];for(s>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,i)=>{let s=t?.align?.[String(i)];(s==="between"||Zu(s))&&(r.align=s)}),o.filter(r=>r.items.length)}function Ju(e,t){let o=e.tokens;if(!Pe(o)||!Pe(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,i])=>[t[r]??r,i]))}function Ku(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:Hr,r=t.migrations.filter(s=>s.version>n);if(!r.length)return;let i=Pe(e.parts)?e.parts:{};for(let s of r){for(let a of Object.values(i))if(Pe(a)){for(let[l,c]of Object.entries(s.slotRenames[a.part]??{})){let d=a.slots?.[l];if(d)if(delete a.slots[l],a.slots[c]){let p=a.slots[c],u=new Set([...p.pieces,...p.held??[]].map(h=>h.id)),m=[...d.pieces,...d.held??[]].filter(h=>!u.has(h.id)).map(({cell:h,...f})=>f);m.length<d.pieces.length+(d.held?.length??0)&&o.add(Lt.dropped),p.grid?p.held=[...p.held??[],...m].slice(0,mt):p.pieces=[...p.pieces,...m].slice(0,mt)}else a.slots[c]=d}for(let[l,c]of Object.entries(s.retired[a.part]??{}))if(!(!Pe(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let d of Object.values(a.slots??{}))d.pieces=d.pieces.filter(p=>p.id!==c),d.held&&(d.held=d.held.filter(p=>p.id!==c));delete a.modifiers[l]}}Ju(e,s.addressRenames)}e.libraryVersion=t.version}var rs=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var is=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new rs;spec(){return this.current}dispatch(t){let o=xu(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var Mg=["index","forum","topic","profile","members"],ss=class extends Error{},Pt=()=>{throw new ss},Ot=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Pt(),vt=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:Pt(),Wa=e=>typeof e=="number"&&Number.isFinite(e)?e:Pt(),Va=e=>typeof e=="boolean"?e:Pt(),wt=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:Pt(),wo=(e,t)=>t.includes(e)?e:Pt();function Ua(e){let t=Ot(e);return{section:wo(t.section,Ie),slot:wt(t.slot,40,/^[\w-]+$/)}}function vn(e){let t=Ot(e),o=wt(t.id,200);return!Ls.test(o)&&!ar.test(o)&&!ao.test(o)&&!Me(o)&&Pt(),{...Ua(t),id:o}}function Tg(e){let t=Ot(e);return t.piece!==void 0?{piece:vn(t.piece)}:{address:wt(t.address,200,xs)}}function Rg(e){let t=Ot(e),o={c:vt(t.c,1,$t),w:vt(t.w,1,$t),r:vt(t.r,1,De),h:vt(t.h,1,De)};return t.x!==void 0&&(o.x=wo(t.x,zt)),t.y!==void 0&&(o.y=wo(t.y,zt)),o}function ja(e){let t=Ot(e);return t.kind==="insert"?{kind:"insert",slot:Ua(t.slot),index:vt(t.index,0,mt)}:t.kind==="cell"?{kind:"cell",slot:Ua(t.slot),cell:Rg(t.cell)}:Pt()}function _g(e){let t=Ot(e),o=wo(t.container,jr);switch(t.t){case"region":return{t:"region",container:o,region:wo(t.region,Sn),index:vt(t.index,0,jr.length)};case"size":{if(t.size===null)return{t:"size",container:o,size:null};let n=Ot(t.size),r={};return n.width!==void 0&&(r.width=n.width==="full"?"full":{px:vt(Ot(n.width).px,200,2e3)}),n.align!==void 0&&(r.align=wo(n.align,["start","center","end"])),n.minHeight!==void 0&&(r.minHeight=vt(n.minHeight,0,800)),{t:"size",container:o,size:r}}}return Pt()}function Og(e){let t=Ot(e),o={a:wt(t.a,200,xs),tag:wt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=wt(t.text,200)),t.fg!==void 0&&(o.fg=wt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Pt(),o.bg=t.bg.map(n=>wt(n,200))),t.theme!==void 0&&(o.theme=wo(t.theme,["light","dark"])),t.now!==void 0){let n=Ot(t.now);Object.keys(n).length>30&&Pt(),o.now=Object.fromEntries(Object.entries(n).map(([r,i])=>[wt(r,30,/^\w+$/),typeof i=="number"?Wa(i):wt(i,80)]))}return o}function Qu(e){try{let t=Ot(e),o=vt(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:vn(t.piece),target:ja(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:ja(t.target)};case"dropEl":return{t:"dropEl",gen:o,el:wt(t.el,200,ni),target:ja(t.target)};case"hideEl":return{t:"hideEl",gen:o,el:wt(t.el,200,ni)};case"page":return{t:"page",gen:o,edit:_g(t.edit)};case"resize":return{t:"resize",gen:o,piece:vn(t.piece),c:vt(t.c,1,$t),r:vt(t.r,1,De),w:vt(t.w,1,$t),h:vt(t.h,1,De)};case"remove":return{t:"remove",gen:o,piece:vn(t.piece)};case"copy":return{t:"copy",gen:o,piece:vn(t.piece)};case"layer":return{t:"layer",gen:o,piece:vn(t.piece),to:wo(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:Tg(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return Pt();let r={t:"select",gen:o,ref:n,chain:t.chain.map(Og)};return t.piece!==void 0&&t.piece!==null&&(r.piece=vn(t.piece)),t.open===!0&&(r.open=!0),r}case"scroll":{let n=Ot(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:wt(n.value,200),offset:Wa(n.offset),top:Wa(n.top)}}}case"key":return{t:"key",gen:o,key:wt(t.key,20),ctrl:Va(t.ctrl),meta:Va(t.meta),shift:Va(t.shift)};case"found":return{t:"found",gen:o,count:vt(t.count,0,1e6)};case"go":return{t:"go",gen:o,page:wo(t.page,Mg)};default:return null}}catch(t){if(t instanceof ss)return null;throw t}}var Pg=4e3,as=class{constructor(t,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let i=o.cloneNode(!1);i.id=`${o.id}-b`,o.after(i),this.frames=[o,i],t.style.position="relative";for(let s of this.frames)Object.assign(s.style,{position:"absolute",top:"0",left:"0"});this.hide(i),addEventListener("message",s=>this.receive(s))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),Pg)}toFrame(t,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),i=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(t-r.left)/i,y:(o-r.top)/i}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(r=>r.contentWindow===t.source);if(o<0)return;let n=Qu(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var zg={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},Ig={link:"Your own link",fact:"Your own fact",text:"Your own words"},at=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n},ls=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=at("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(at("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}o.append(at("p",{class:"small pv-drawer-note"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."));let r=this.host.spec(),i=this.host.lib(),s=new Set(zg[this.host.page()]),a=[];for(let[l,c]of dt(r,i)){let d=c.filter(w=>s.has(w.section));if(!d.length)continue;let p=d[0].section,u=at("div",{class:"pv-drawer-group"},at("h3",{},this.host.componentName(l,p)));for(let w of d)for(let F of lo(w.arrangement)){let D=this.chip(`\u21A9 ${et(F)}`,"pv-chip pv-chip-back"),W={section:w.section,slot:w.slot,id:F.id};this.drag(D,()=>({entry:null,kind:Ue(F.entry),own:_e(F.entry),piece:W})),u.append(D)}let m=new Set(qo(c).filter(w=>_e(w.entry)).map(w=>Ue(w.entry))),h=[...new Set(d.flatMap(w=>w.def.kinds))],f=w=>Ut[w]??w,C=w=>d.some(F=>i.scope?.[F.def.blocks[w]??""]?.copyable!==!1),v=h.filter(w=>!so.includes(w));for(let w of[...v.filter(F=>!m.has(F)),...v.filter(F=>m.has(F)&&C(F))]){let F=this.chip(m.has(w)?`${f(w)} (another)`:f(w),"pv-chip");F.dataset.kind=w;let D=d.map(W=>W.def.blocks[w]).find(W=>W);this.drag(F,()=>({entry:w,kind:w,own:!0,...D?{block:D}:{}})),u.append(F)}let E=d[0].def.template,k=new Map;for(let[,w]of dt(r,i))for(let F of w)for(let D of F.arrangement.pieces){let W=Ue(D.entry),P=At(F.def,D),U=P?i.scope?.[P]:void 0;!P||!U||!_e(D.entry)||h.includes(W)||k.has(W)||!U.copyable||!U.fits.includes(E)||k.set(W,P)}for(let[w,F]of k){let D=this.chip(f(w),"pv-chip");D.dataset.kind=w,D.dataset.block=F,this.drag(D,()=>({entry:w,kind:w,own:!0,block:F})),u.append(D)}for(let w of so){if(!h.includes(w))continue;let F=this.made.get(`${l}:${w}`);if(F){let W=this.chip(`${et({entry:F})}`,"pv-chip pv-chip-own");this.drag(W,()=>({entry:F,kind:w,own:!1})),u.append(W)}let D=at("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===w)},`${Ig[w]}\u2026`);D.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===w?null:{key:l,kind:w},this.draw()}),u.append(D),this.form?.key===l&&this.form.kind===w&&u.append(this.ownForm(l,w))}u.children.length>1&&a.push(u)}a.length||o.append(at("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}chip(t,o){return at("button",{type:"button",class:o},t)}ownForm(t,o){let n=at("form",{class:"pv-drawer-form"}),r=at("p",{class:"tune-note tune-slot-error",role:"alert"}),i=(a,l)=>{let c=at("input",l);return n.append(at("label",{class:"tune-row"},a,c)),c},s;if(o==="link"){let a=i("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});s=()=>qt(a.value.trim())?Cn(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=i("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});s=()=>qt(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=at("textarea",{name:"text",maxlength:String(Zr),rows:"3",required:""});n.append(at("label",{class:"tune-row"},"Your words",a)),s=()=>Ln(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${Zr} characters, with no < or >.`}return n.append(at("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",a=>{a.preventDefault();let l=s();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,i=n.clientX,s=n.clientY,a=null;try{t.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,d=(v,E)=>{let k=c.getBoundingClientRect();return v<k.left||v>k.right||E<k.top||E>k.bottom?{x:-1e5,y:-1e5}:l.toFrame(v,E)},p=v=>{if(v.pointerId===r){if(!a){if(Math.hypot(v.clientX-i,v.clientY-s)<4)return;let E=o();this.host.arm(E.entry,E.block),l.post({t:"armAdd",kind:E.kind,own:E.own,...E.block?{block:E.block}:{},...E.piece?{piece:E.piece}:{}}),a=at("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a)}a.style.left=`${v.clientX}px`,a.style.top=`${v.clientY}px`,l.post({t:"pointer",phase:"move",...d(v.clientX,v.clientY)})}},u=v=>{t.removeEventListener("pointermove",p),t.removeEventListener("pointerup",m),t.removeEventListener("pointercancel",h),removeEventListener("keydown",f,!0),removeEventListener("blur",C),a&&(a.remove(),v?l.post({t:"pointer",phase:"up",...d(v.clientX,v.clientY)}):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0})))},m=v=>v.pointerId===r&&u(v),h=v=>v.pointerId===r&&u(null),f=v=>{v.key==="Escape"&&a&&(v.preventDefault(),v.stopImmediatePropagation(),u(null))},C=()=>u(null);t.addEventListener("pointermove",p),t.addEventListener("pointerup",m),t.addEventListener("pointercancel",h),addEventListener("keydown",f,!0),addEventListener("blur",C)})}};async function Vr(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function eh(){try{return!!(await Vr("/api/me")).user}catch{return!1}}var th=()=>Vr("/api/skins"),oh=e=>Vr(`/api/skins/${encodeURIComponent(e)}`),nh=(e,t,o)=>Vr("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:ih(t)})}),rh=e=>Vr(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function qa(e){return!!e.images.background?.startsWith("blob:")}function ih(e){if(!qa(e))return e;let t=structuredClone(e);return delete t.images.background,t}var Ga="musewith-preview-draft";function sh(){try{let e=JSON.parse(localStorage.getItem(Ga)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function ah(e){try{localStorage.setItem(Ga,JSON.stringify({...e,spec:ih(e.spec)}))}catch{}}function cs(){try{localStorage.removeItem(Ga)}catch{}}var us=matchMedia(Ba),Fg="/skin-builder/preview/pack/",Ka=new Map;function zo(e){return Ka.has(e)||Ka.set(e,fetch(Fg+e).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),Ka.get(e)}var q={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},Za=new Map,Et,Kn=[];function Ng(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>t[i]??i).join("")}${n}`)}var ee=e=>document.getElementById(e);function Vt(){let e=Za.get(q.spec);if(!e){let t=(Kn.find(o=>o.id===q.spec)??Kn[0]).spec;Za.set(q.spec,e=new is(Et,t,Bg))}return e}var ko=()=>Vt().spec();function Bg(e,t){t!=="load"&&Ja(),ol(),t!=="look"&&(t!=="edit"&&Xn(),ms?.(),xo())}function Ya(e,t=[]){try{let o=Yu(e,Et),n=[...new Set([...t,...o.notes])];return n.length&&lt(n.join(" ")),o.spec}catch(o){return lt(o instanceof wn?o.message:"This skin couldn't be opened."),null}}var yo,Gn=null,bh=null,wh=()=>!1,ds=e=>`${e.section}/${e.slot}/${e.id}`;function Dg(e){switch(e.t){case"scroll":q.scroll=e.anchor;return;case"select":if(!e.ref){if(!q.selected)return;Xn(),ms?.();return}q.selected=Ug(e.chain,e.piece?ds(e.piece):void 0),q.selectedRef=e.ref,vh?.();return;case"drop":{let t=q.selectedRef;t&&"piece"in t&&ds(t.piece)===ds(e.piece)&&(q.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),vo({t:"drop",piece:e.piece,target:e.target});return}case"add":Gn&&e.target&&vo({t:"add",entry:Gn.entry,...Gn.block?{block:Gn.block}:{},target:e.target}),Gn=null;return;case"resize":vo({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h});return;case"remove":q.selected?.piece?.startsWith(ds(e.piece))&&Xn(),vo({t:"remove",piece:e.piece});return;case"dropEl":vo({t:"dropEl",el:e.el,target:e.target});return;case"page":vo(e.edit);return;case"hideEl":Xn(),vo({t:"hideEl",el:e.el});return;case"layer":vo({t:"layer",piece:e.piece,to:e.to});return;case"copy":vo({t:"copy",piece:e.piece});return;case"key":wh({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"found":{if(!ro)return;let t=e.count===0?ro.pages.shift():void 0;t?(q.page=t,q.scroll=null,xo()):ro=null;return}case"go":q.page=e.page,q.scroll=null,xo();return}}function vo(e){ro=null;let t=Vt().dispatch(e);t.ok?t.notes.length&&lt(t.notes.join(". ")+"."):lt(t.reason)}var be={id:"",spec:null,list:[],max:25,member:!1},lt=e=>ee("pv-save-status").textContent=e;function ol(){let e=Za.get(q.spec);ee("pv-undo").disabled=!e?.canUndo(),ee("pv-redo").disabled=!e?.canRedo()}var lh;function Ja(){clearTimeout(lh),lh=setTimeout(()=>ah({base:q.spec,...be.id?{savedId:be.id}:{},name:ee("pv-name").value,spec:ko()}),400)}var Xa=()=>{};function hs(){if(ee("pv-back").textContent=be.id?"Back to saved":"Start over",ee("pv-login").hidden=be.member,ee("pv-save-tools").hidden=!be.member,!be.member)return;ee("pv-save").textContent=be.id?"Save changes":"Save",ee("pv-save-new").hidden=!be.id,ee("pv-delete").hidden=!be.id;let e=ee("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:be.list.length?`Your saved skins (${be.list.length} of ${be.max})`:"No saved skins yet"}),...be.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=be.id,e.disabled=!be.list.length}async function Qa(){let e=await th();be.list=e.skins,be.max=e.max}async function ch(e,t){lt("Opening\u2026");try{let o=await oh(e);lt(`Opened ${o.name}.`);let n=Ya(o.spec,o.notes);if(!n)return;be.id=o.id,be.spec=structuredClone(n),ee("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),cs(),Vt().load(n,!0)}catch(o){lt(o.message)}hs(),t(),xo()}async function dh(e){let t=ee("pv-name"),o=t.value.trim()||ko().board.name;t.value=o;let n=ko();lt("Saving\u2026");try{let r=await nh(o,n,e?void 0:be.id||void 0);be.id=r.id,be.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await Qa(),cs(),lt(`Saved ${r.name}.${qa(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){lt(r.message)}hs()}var ro=null;function ph(){ro&&yo.post({t:"find",hex:ro.hex,kind:ro.kind})}var vh;function Xn(){q.selected=null,q.selectedRef=null}var yh=new Map;function xh(e){let[t,o,...n]=e.split("/"),r=n.join("/");return!t||!o||!r||!Ie.includes(t)?null:{section:t,slot:o,id:r}}function Hg(e){let t=xh(e);if(!t)return[];let o=ko().parts[t.section],n=Et.parts[o.part]?.slots[t.slot];if(!n)return[];let r=Uo(ko(),t.section,n,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(Xr[r.entry]??[]).filter(i=>n.kinds.includes(i))}var kh={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},Vg={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Sh(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[r,i]=t.split("/");return i==="wrapper"?jg[r.split(".")[0]]??"Page":kh[i]??"Page"}let o=t.replace(/~\d+$/,""),n=yh.get(o)??Et.scope?.[o]?.kind;return n?Ut[n]??"Piece":"Piece"}var jg={header:"Header",navigation:"Menu"};function uh(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${Sh(e.a)}: ${Vg[e.tag]??"box"}${o?` "${o}"`:""}`}function Ch(e){let t=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var el=e=>{let t=Ch(e);return t&&t.alpha>0?t.hex:""};function Wg(e){if(!Array.isArray(e))return"";let t=e.map(n=>Ch(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=Eo(o,t[n].hex,Math.min(1,t[n].alpha));return o}function hh(e,t){let o=el(String(e.fg??"")),n=Wg(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function Ug(e,t){let o=e[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:uh(o),parents:e.slice(1).map(i=>({address:i.a,name:uh(i),seen:hh(i,o.theme)})),seen:hh(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:el(String(n.color??"")),background:el(String(n.background??"")),width:r("width"),pic:n.pic===1},phone:q.width==="phone",...t?{piece:t}:{}}}var mh=0,qg=0;function Gg(e,t,o=""){let n={};for(let[,r]of dt(e,Et))for(let{section:i,slot:s,def:a,arrangement:l}of r){let c={component:Wo(i,a.template),takes:a.kinds,template:a.template,mode:l.grid?"grid":"flow",axis:a.axis,part:e.parts[i]?.part},d=Object.fromEntries(l.pieces.flatMap(u=>{let m=At(a,u);return m?[[u.id,m]]:[]}));Object.keys(d).length&&(c.pieceBlocks=d),l.lined&&(c.lined=!0);let p=l.grid||l.lined?l:lr(l,a);if(p.grid){c.cols=p.grid.cols;let u=p.pieces.filter(f=>!f.hidden);c.cells=u.map(f=>({id:f.id,cell:f.cell}));let m=Object.fromEntries(u.filter(f=>f.layer).map(f=>[f.id,f.layer]));Object.keys(m).length&&(c.layers=m);let h=a.grid?.place??a.layout?.cells??{};c.sizes=Object.fromEntries(Object.entries(h).map(([f,C])=>[f,{w:C.w,h:C.h}]))}n[`${i}/${s}`]=c}return{gen:t,mode:q.width==="phone"||us.matches?"pick":"edit",slots:n,scope:Zg(),...Et.elements?{elements:Kg(o)}:{},page:di(e,Et),nav:Vo(e,Et),names:Ut,selected:q.selectedRef??(q.selected?{address:q.selected.address}:null),scroll:q.scroll}}function Kg(e){let t={};for(let o of e.matchAll(/data-mw-el="([^"]+)"/g)){let n=o[1].replace(/~\d{1,2}@/,"@"),r=Et.elements?.[n];r&&(t[n]=r)}return t}var Xg=null;function Zg(){return Xg??=Object.fromEntries(Object.entries(Et.scope??{}).map(([e,t])=>[e,Yi(t)]))}var tl={},ms=null;async function xo(){let e=++mh,t=ee("pv-status");t.textContent="Loading\u2026";try{let o=ko();ol();let[n,r,i]=await Promise.all([zo("base.json"),zo(`pages/${q.page}.json`),zo("blocks.json")]),s=Object.values(o.parts).map(f=>f.part),a={};await Promise.all(s.map(async f=>a[f]=await zo(`parts/${f}.json`)));for(let f of Object.values(a))for(let C of Object.values(f.manifest.slots??{}))for(let[v,E]of Object.entries(C.blocks))E&&yh.set(E,v);if(e!==mh)return;let l={};for(let f of Ie){let C=a[o.parts[f].part];Object.assign(l,lu(C.manifest,Mn(o,f),v=>C.blocks[v]?.fields??i[v]?.fields))}cu(o.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(tl)&&(tl=l,ms?.());let c=o.tokens.themes,d=!!c.light,p=!!c.dark;q.theme==="dark"&&!p&&(q.theme="light"),q.theme==="light"&&!d&&(q.theme="dark");for(let f of document.querySelectorAll("[data-theme-pick]")){let C=f.dataset.themePick;f.hidden=C==="dark"?!p:!d}let u=mu(o,{base:n,page:r,parts:a,blocks:i},q.page,{theme:q.theme,markPieces:!0,inspect:!0}).html,m=q.viewer==="member"?Ng(u):u,h=++qg;yo.show(ju(wu(bu(m).html),Gg(o,h,m),'"use strict";(()=>{var Bt=Object.defineProperty;var Ht=(n,e,t)=>e in n?Bt(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var R=(n,e,t)=>Ht(n,typeof e!="symbol"?e+"":e,t);var ye=["header","navigation","crumbs"];var Fe={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},J={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"};function Xe(n,e){return n==="header"?["top","under","left","right"]:n==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var we="[data-mw-el],[data-mw-piece]";function I(n){let e=n&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(n);return e?{section:e[1],slot:e[2],id:e[3]}:null}var zt=n=>`${n.section}/${n.slot}/${n.id}`;function Se(n){return(n&&n.nodeType===1?n:n?.parentElement??null)?.closest?.(we)??null}function G(n){let e=I(n.getAttribute("data-mw-piece"));return e?{piece:e}:{address:n.getAttribute("data-mw-el")}}function F(n,e){let[t,o]="piece"in e?["data-mw-piece",zt(e.piece)]:["data-mw-el",e.address];return[...n.querySelectorAll(`[${t}]`)].filter(r=>r.getAttribute(t)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function _(n){let e=n.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let t=null;for(let o of n.children){let r=_(o);r&&(t=t?{left:Math.min(t.left,r.left),top:Math.min(t.top,r.top),right:Math.max(t.right,r.right),bottom:Math.max(t.bottom,r.bottom)}:r)}return t}function j(n,e){return e.find(t=>{let o=_(t);return o&&o.bottom>0&&o.top<n.innerHeight})??e[0]??null}function B(n){return n.parentElement?.closest(we)??null}var ee=n=>n.hasAttribute("data-mw-lock");function Ke(n,e){let t=n.defaultView,o=i=>{let s=F(n,i),l=e();if(l){let c=s.find(f=>f===l||f.contains(l)||l.contains(f));if(c)return c}return j(t,s)},r=i=>{let s=i??n.body;return s?[...s.querySelectorAll(we)].filter(l=>B(l)===i&&_(l)).map(G):[]};return{parent:i=>{let s=o(i),l=s&&B(s);return l?G(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!_(s)},locked:i=>{let s=o(i);return!s||ee(s)}}}var Ye=10;function U(n){let e=n?.getAttribute("data-mw-container");return e&&ye.includes(e)?e:null}function Ve(n){let e=n.getElementById("innerwrapper"),t=e&&_(e);if(!t)return null;let o=l=>n.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??t.top,i=o("adend")??r,s=n.defaultView;return{board:t,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function Wt(n,e,t){let o=n.board;return e<o.left?"left":e>o.right?"right":t>o.bottom?"bottom":t<n.ad?"top":t<o.top?"under":null}function Ft(n,e){let t=n.board;switch(e){case"top":return{left:t.left,right:t.right,top:Math.max(0,n.ad-40),bottom:n.ad};case"under":return{left:t.left,right:t.right,top:n.adEnd,bottom:Math.max(n.adEnd+4,t.top)};case"bottom":return{left:t.left,right:t.right,top:t.bottom,bottom:t.bottom+40};case"left":return{left:Math.max(0,t.left-160),right:t.left,top:t.top,bottom:t.bottom};case"right":return{left:t.right,right:Math.min(n.view.w,t.right+160),top:t.top,bottom:t.bottom}}}var Ee=(n,e)=>n.querySelector(`[data-mw-container="${e}"]`);function Ze(n,e,t,o){if(!Ve(n))return null;let r=Object.keys(t.regions).find(i=>t.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=Ve(n),c=l&&Wt(l,i,s);if(!l||!c)return{fb:{target:null,spots:[]},edit:null};let f=Ft(l,c);if(!Xe(e,o).includes(c))return{fb:{target:null,spots:[],refused:{...f,reason:`${J[e]} can\'t go in ${Fe[c]}`}},edit:null};let b=t.regions[c].filter(v=>v!==e).map(v=>({o:v,b:Ee(n,v)&&_(Ee(n,v))})),m=b.filter(v=>!!v.b),d=m.filter(v=>(v.b.top+v.b.bottom)/2<s).length,S=m[d]?.b,y=m[m.length-1]?.b,x=S?S.top:y?y.bottom:(f.top+f.bottom)/2,L=S??y??f,k={left:L.left,right:L.right,top:x-2,bottom:x+2},M=r===c&&m.length===b.length&&d===t.regions[c].indexOf(e);return{fb:{target:null,spots:[],bar:k},edit:M?null:{t:"region",container:e,region:c,index:d}}}}}function Xt(n,e,t,o,r){let i=c=>Math.round(c/Ye)*Ye,s={...r??{}};if(n==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=n==="e"?t-e.left:e.right-t;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function Qe(n,e,t,o){let r=Ee(n,e),i=r&&_(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,c)=>{let f=Xt(t,i,l,c,s),b=t==="s"?{...i,bottom:i.top+Math.max(f.minHeight??0,4)}:t==="e"?{...i,right:i.left+f.width.px}:{...i,left:i.right-f.width.px},m=t==="s"?`${f.minHeight??0} px tall`:`${f.width.px} px wide`;return{fb:{target:null,spots:[],box:b,label:m},edit:{t:"size",container:e,size:f}}}}}function Je(n,e,t){let o={...n.sizes?.[e]??{}};return t==="full"?o.width==="full"?delete o.width:o.width="full":o.align===t?delete o.align:o.align=t,{t:"size",container:e,size:Object.keys(o).length?o:null}}var ke=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var Kt={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Gn=Object.keys(Kt);var et=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var nt=/^[a-z][a-z0-9-]{0,31}$/,te=/^c\\d+$/;var ot=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var rt=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,it=n=>n.startsWith("el:")&&rt.test(n.slice(3));var st=n=>n==="post_row"||n==="mini_profile"?["post_row","mini_profile"]:[n];var oe=class extends Error{},K=()=>{throw new oe},re=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:K();var lt=n=>typeof n=="number"&&Number.isFinite(n)?n:K(),Ut=n=>typeof n=="boolean"?n:K(),X=(n,e,t)=>typeof n=="string"&&n.length<=e&&(!t||t.test(n))?n:K(),ne=(n,e)=>e.includes(n)?n:K();function qt(n){let e=re(n);return{section:ne(e.section,ke),slot:X(e.slot,40,/^[\\w-]+$/)}}function at(n){let e=re(n),t=X(e.id,200);return!nt.test(t)&&!te.test(t)&&!ot.test(t)&&!it(t)&&K(),{...qt(e),id:t}}function Zt(n){let e=re(n);return e.piece!==void 0?{piece:at(e.piece)}:{address:X(e.address,200,et)}}function ct(n,e){try{let t=re(n);if(t.gen!==e)return null;switch(t.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:X(t.kind,40,/^[\\w-]+$/),own:Ut(t.own)};return t.piece!==void 0&&(o.piece=at(t.piece)),t.block!==void 0&&(o.block=X(t.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:ne(t.phase,["move","up","cancel"]),x:lt(t.x),y:lt(t.y)};case"find":return{t:"find",gen:e,hex:X(t.hex,7,/^#[0-9a-fA-F]{6}$/),kind:ne(t.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:t.ref===null?null:Zt(t.ref)};case"step":return{t:"step",gen:e,key:ne(t.key,["Escape"])};default:return null}}catch(t){if(t instanceof oe)return null;throw t}}var Qt={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Jt=["wrapper","profile","memberlist_row","mini_profile","post_row"],P="Can\'t go here.";function Re(n,e){if(n.fields&&!Jt.includes(e))return`${P} Profile fields only show in posts, profiles, the member list and the page frame.`;if(n.frame)return`${P} This piece only works in the page frame.`;let t=n.fits.find(r=>r!==e)??n.fits[0],o=t?Qt[t]:void 0;return o?`${P} This piece shows ${o}.`:`${P} This spot does not take this piece.`}var ie=12,Y=24,pt=48,en={w:4,h:1},ut=(n,e)=>n.section===e.section&&n.slot===e.slot,se=n=>(n.right-n.left)*(n.bottom-n.top),ft=(n,e)=>n.left>=e.left-1&&n.right<=e.right+1&&n.top>=e.top-1&&n.bottom<=e.bottom+1;function tn(n){let e={left:n.left-ie,top:n.top-ie,right:n.right+ie,bottom:n.bottom+ie};if(e.bottom-e.top<Y){let t=(e.top+e.bottom)/2;e.top=t-Y/2,e.bottom=t+Y/2}if(e.right-e.left<Y){let t=(e.left+e.right)/2;e.left=t-Y/2,e.right=t+Y/2}return e}var mt=(n,e)=>{let t=tn(n.rect);return e.x>=t.left&&e.x<=t.right&&e.y>=t.top&&e.y<=t.bottom};function le(n,e,t){let o=e.el;if(o){if(!n.template)return`${P} This spot does not take this piece.`;if(!o.fits.includes(n.template))return Re({fits:o.fits},n.template);if(o.from&&!st(o.from).includes(n.template))return`${P} It stays with the rest of its template.`;let i=`${n.part}/${n.slot.slot}`;return o.inner?.includes(i)?`${P} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${P} The skin\'s script looks for it where it is.`:null}if(n.takes.includes(e.kind))return null;if(!e.block)return`${P} This spot does not take this piece.`;let r=t?.[e.block];return!r||!n.template?`${P} This spot does not take this piece.`:r.fits.includes(n.template)?null:Re(r,n.template)}function nn(n,e,t,o){return!(!mt(n,e)||le(n,t,o)||t.self?.some(r=>ft(n.rect,r)))}function gt(n,e,t,o){let r=n.filter(i=>mt(i,e)&&!t.self?.some(s=>ft(i.rect,s))).map(i=>({at:i,reason:le(i,t,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||se(i.at.rect)-se(s.at.rect)),r[0]??null}function ht(n,e,t,o){let r=n.filter(s=>nn(s,e,t,o));if(!r.length)return null;r.sort((s,l)=>l.depth-s.depth||se(s.rect)-se(l.rect));let i=r[0];return{target:i.mode==="grid"||i.xs?ln(i,e,t):rn(i,e,t),at:i}}function on(n,e,t){return t==="column"?(n.top+n.bottom)/2<e.y:e.y>n.bottom?!0:e.y<n.top?!1:(n.left+n.right)/2<e.x}function rn(n,e,t){let o=t.piece&&ut(t.piece,n.slot)?t.piece.id:void 0,r=n.pieces.filter(i=>i.id!==o&&on(i.rect,e,n.axis)).length;return{kind:"insert",slot:n.slot,index:r}}function dt(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,t=s)}),t+1}var sn=(n,e)=>n.c<e.c+e.w&&e.c<n.c+n.w&&n.r<e.r+e.h&&e.r<n.r+n.h;function Te(n,e,t){return(n.cells??[]).filter(o=>o.id!==t&&sn(o.cell,e)).map(o=>o.id)}function ln(n,e,t){let o=n.xs??[[n.rect.left,n.rect.right]],r=n.ys??[[n.rect.top,n.rect.bottom]],i=o.length,s=r.length,l=!!t.piece&&ut(t.piece,n.slot),c=l?t.piece.id:void 0,f=l&&t.size?t.size:n.sizes?.[t.kind]??en,b=l&&t.grab?t.grab:[0,0],m=Math.max(1,Math.min(i,f.w)),d=Math.max(1,Math.min(s,f.h)),S=dt(o,e.x),y=dt(r,e.y),x=(k,M)=>({c:Math.max(1,Math.min(i-k+1,S-Math.min(b[0],k-1))),w:k,r:Math.max(1,Math.min(s-M+1,y-Math.min(b[1],M-1))),h:M}),L=x(m,d);if(!l&&!Te(n,{c:S,w:1,r:y,h:1}).length){for(;m>1&&Te(n,L=x(m,d)).length;)m--;for(;d>1&&Te(n,L=x(m,d)).length;)d--;L=x(m,d)}return{kind:"cell",slot:n.slot,cell:L}}var an=4;function q(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,t=s)}),t+1}function bt(n,e,t){let o=n[Math.min(n.length,t.c)-1],r=n[Math.min(n.length,t.c+t.w-1)-1],i=e[Math.min(e.length,t.r)-1],s=e[Math.min(e.length,t.r+t.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var cn=(n,e)=>n.section===e.section&&n.slot===e.slot;function dn(n,e,t,o,r,i){let s=n.filter(y=>y.empty&&!le(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!t||!e){let y=i?gt(n,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(t.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],x=e.ys??[[e.rect.top,e.rect.bottom]],L={target:t,spots:s,box:bt(y,x,t.cell)};if(e.mode==="flow"){let k=x[0][0],M=x[Math.max(0,x.length-3)][1];L.grid=y.map(([v,$])=>({left:v,right:$,top:k,bottom:Math.max(M,k+24)}))}return L}let l=o.piece&&cn(o.piece,e.slot)?o.piece.id:void 0,c=e.pieces.filter(y=>y.id!==l);if(!c.length)return{target:t,spots:s,box:e.rect};let f=3,b=c[t.index],m=c[t.index-1];if(e.axis==="column"){let y=b?b.rect.top-f:m.rect.bottom+f,x=(b??m).rect;return{target:t,spots:s,bar:{left:x.left,right:x.right,top:y-2,bottom:y+2}}}let d=(b??m).rect,S=b?d.left-f:d.right+f;return{target:t,spots:s,bar:{left:S-2,right:S+2,top:d.top,bottom:d.bottom}}}function pn(n,e,t,o,r,i){let{c:s,r:l}=n,c=n.c+n.w-1,f=n.r+n.h-1;return e.includes("e")&&(c=Math.max(s,Math.min(r,t))),e.includes("w")&&(s=Math.min(c,Math.max(1,t))),e.includes("s")&&(f=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(f,Math.max(1,o))),{...n,c:s,r:l,w:c-s+1,h:f-l+1}}var ae=class{constructor(e){R(this,"host",e);R(this,"state","idle");R(this,"pointer",-1);R(this,"from",{x:0,y:0});R(this,"grab",null);R(this,"scene",[]);R(this,"now",null);R(this,"pageEdit",null)}press(e,t,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:t,y:o},this.grab=r,this.state="pressed",i&&this.begin(t,o),!0)}move(e,t,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(t-this.from.x,o-this.from.y)<an)return;this.begin(t,o);return}this.track(t,o)}}release(e,t,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(t,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let c=i.size;c&&(c.c!==s.cell.c||c.r!==s.cell.r||c.w!==s.cell.w||c.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:c.c,r:c.r,w:c.w,h:c.h});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",t=>this.move(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointerup",t=>this.release(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointercancel",t=>{t.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",t=>{t.key==="Escape"&&this.state!=="idle"&&(t.preventDefault(),t.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,t){this.state="dragging",this.scene=this.host.scene(),this.track(e,t)}track(e,t){let o=this.grab;if(o.kind==="page"){let r=o.track(e,t);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=pn(o.cell,o.edge,q(o.xs,e),q(o.ys,t),o.xs.length,o.ys.length);this.now={target:null,spots:[],box:bt(o.xs,o.ys,r),size:r}}else{let r=this.host.scope?.(),i=ht(this.scene,{x:e,y:t},o.info,r);this.now=dn(this.scene,i?.at??null,i?.target??null,o.info,r,{x:e,y:t})}this.host.draw(this.now)}end(){this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var un="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function xt(n,e,t){let o=n.defaultView;if(!n.querySelector("style[data-mw-find]")){let c=n.createElement("style");c.setAttribute("data-mw-find",""),c.textContent=un,n.head.appendChild(c)}for(let c of n.querySelectorAll("[data-mw-found]"))c.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=n.body.getElementsByTagName("*");for(let c=0;c<l.length&&s.length<60;c++){let f=l[c],b=o.getComputedStyle(f);if(b.display==="none"||b.visibility==="hidden")continue;let m=f.getBoundingClientRect();if(m.width<2||m.height<2)continue;let d=!1;t==="text"?d=b.color===i&&[...f.childNodes].some(S=>S.nodeType===3&&!!S.textContent?.trim()):t==="line"?d=["Top","Right","Bottom","Left"].some(S=>parseFloat(b.getPropertyValue(`border-${S.toLowerCase()}-width`))>0&&b.getPropertyValue(`border-${S.toLowerCase()}-color`)===i):d=b.backgroundColor===i&&!s.some(S=>S.contains(f)),d&&s.push(f)}for(let c of s)c.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(c=>c.removeAttribute("data-mw-found")),3e3),s.length}var yt="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function fn(n){let e;try{e=new URL(n,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let t=e.searchParams,o=t.get("act");return t.get("showforum")?"forum":t.get("showtopic")?"topic":t.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function wt(n,e,t){n.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=fn(i);l?e(l):t(yt,o.clientY)},!0),n.addEventListener("submit",o=>{o.preventDefault(),t(yt,o.target.getBoundingClientRect().bottom)},!0)}var H="#c2185b",mn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${H};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${H};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${H};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${H};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${H};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${H};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${H};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,ce=["n","ne","e","se","s","sw","w","nw"];function z(n,e){n.style.display="block",n.style.left=`${e.left}px`,n.style.top=`${e.top}px`,n.style.width=`${Math.max(0,e.right-e.left)}px`,n.style.height=`${Math.max(0,e.bottom-e.top)}px`}var de=class{constructor(e){R(this,"host");R(this,"root");R(this,"tools");R(this,"tag");R(this,"sel");R(this,"ghosts");R(this,"tbnote");R(this,"view",null);R(this,"bar");R(this,"box");R(this,"grid");R(this,"spots");R(this,"boxWords");R(this,"refused");R(this,"refusedWords");R(this,"noteEl");R(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let t=e.createElement("style");t.textContent=mn;let o=(c,f,b,m="")=>{let d=e.createElement(c);return d.id=f,m&&(d.textContent=m),b.appendChild(d),d};this.root.appendChild(t);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let c of ce){let f=o("button",`h-${c}`,i);f.className="h",f.dataset.edge=c,f.title="Drag to resize",f.style.cursor=`${c}-resize`,s[c]=f}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l,"\\u2B06"),backward:o("button","backward",l,"\\u2B07"),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,t=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?t:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!t){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let c=this.host.ownerDocument,f=c.defaultView;this.sel.dataset.ref=t.ref,z(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of t.others){let M=c.createElement("div");z(M,k),this.ghosts.appendChild(M)}this.tools.name.textContent=t.name,this.tools.parent.disabled=!t.chain.length,s.hidden=!t.move,l.hidden=!t.remove,this.tools.forward.hidden=this.tools.backward.hidden=!t.layers,this.tools.copy.hidden=!t.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!t.sizing;this.tbnote.textContent=t.note??"",this.tbnote.style.display=t.note?"block":"none",o.style.display="flex";let b=o.offsetWidth,m=o.offsetHeight,d=e.top-m-6;if(d<2&&(d=e.top<2&&e.bottom>m+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(f.innerWidth-b-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(f.innerHeight-m-2,d))}px`,r.style.display!=="none"&&this.placeMenu(),!t.handles)return;let S=i.n.offsetWidth||24,y=e.right-e.left<40||e.bottom-e.top<40?S/2:0,x={w:e.left-y,c:(e.left+e.right)/2,e:e.right+y},L={n:e.top-y,c:(e.top+e.bottom)/2,s:e.bottom+y};for(let k of t.edges??ce){let M=k.includes("w")?x.w:k.includes("e")?x.e:x.c,v=k.includes("n")?L.n:k.includes("s")?L.s:L.c,$=i[k];$.style.display="flex",$.style.left=`${M-S/2}px`,$.style.top=`${v-S/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:t}=this.tools;if(!e||!this.view?.chain.length){t.style.display="none";return}let o=this.host.ownerDocument;t.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),t.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:t}=this.tools,o=this.host.ownerDocument.defaultView,r=t.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,t=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,t+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,t){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,t+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let t=this.host.ownerDocument;for(let o of e.spots){let r=t.createElement("div");r.dataset.slot=o.key,z(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=t.createElement("div");z(r,o),this.grid.appendChild(r)}e.bar&&z(this.bar,e.bar),e.box&&z(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(z(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};var gn="[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}";function hn(n){if(n==="transparent")return 0;let e=n.indexOf("/");return e>=0?parseFloat(n.slice(e+1)):n.startsWith("rgba(")?parseFloat(n.slice(5,-1).split(",")[3]):1}function bn(n,e){let t=[];for(;e;e=e.parentElement){let o=n.getComputedStyle(e).backgroundColor,r=hn(o);if(r>0&&t.push(o),r>=1)return t}return t.push("rgb(255, 255, 255)"),t}var pe=n=>{let e=n;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function xn(n){let e=n.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?"Words":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Me(n,e){let t=n.closest("[data-mw-piece]"),o=t&&e[t.getAttribute("data-mw-kind")??""];return t===n&&o?o:xn(n)+(o?` in ${o}`:"")}function St(n,e){let t=n.document,o=[];for(let l=pe(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:n.getComputedStyle(l).color,bg:bn(n,l)}),!(o.length>12));l=pe(l.parentElement));if(!o.length)return o;let r=pe(e),i=n.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=t.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0},o}function Et(n,e,t,o){let r=n.defaultView,i=n.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=gn,n.head.append(i);let s=null,l=(c,f,b)=>{if(c===t.host){t.showTag(null);return}let m=o()?null:pe(c);m!==s&&(s?.removeAttribute("data-mw-hover"),s=m,s?.setAttribute("data-mw-hover","")),t.showTag(m?Me(m,e.names):null,f,b)};return n.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",c=>{c.preventDefault(),c.stopImmediatePropagation()},!0),{hover:l}}function kt(n,e){for(let t of["contextmenu","copy","cut","dragstart"])n.addEventListener(t,o=>o.preventDefault(),!0);n.addEventListener("keydown",t=>{let o=t.key.toLowerCase();(t.ctrlKey||t.metaKey)&&(o==="z"||o==="y")&&(t.preventDefault(),e({key:t.key,ctrl:t.ctrlKey,meta:t.metaKey,shift:t.shiftKey}))},!0)}var Ae={w:160,wMax:480},Tt=40,Mt="data-mw-piece";function Z(n){let e=n.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var yn=n=>n.length?n.reduce((e,t)=>({left:Math.min(e.left,t.left),top:Math.min(e.top,t.top),right:Math.max(e.right,t.right),bottom:Math.max(e.bottom,t.bottom)})):null;function Le(n){let e=0;for(let t=n.parentElement;t;t=t.parentElement)t.hasAttribute(Mt)&&e++;return e}function wn(n){let[e,t]=n.split("/");return{section:e,slot:t}}function At(n,e){let t=[];for(let o of n){let r=o.getAttribute(Mt);if(!r||!r.startsWith(e+"/"))continue;let i=Z(o);i&&t.push({id:r.slice(e.length+1),rect:i,el:o})}return t}function ve(n,e,t,o,r){return{slot:wn(n),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function Rt(n,e,t,o,r){let i=n&&n!=="none"?n.split(/\\s+/).map(c=>parseFloat(c)).filter(c=>Number.isFinite(c)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(t-o*(r-1))/Math.max(1,r)),l=e;return s.map(c=>{let f=[l,l+c];return l+=c+o,f})}function Ce(n,e,t,o){let r=Z(n);if(!r)return null;let i=n.ownerDocument.defaultView.getComputedStyle(n),s=k=>parseFloat(k)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),c=r.top+s(i.paddingTop)+s(i.borderTopWidth),f=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),b=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),m=s(i.columnGap),d=s(i.rowGap),S=(t.cells??[]).reduce((k,M)=>Math.max(k,M.cell.r+M.cell.h-1),1),y=Rt(i.gridTemplateColumns,l,f,m,t.cols??12),x=Rt(i.gridTemplateRows,c,b,d,S);for(let k=0;k<2;k++){let M=x[x.length-1][1];x.push([M+d,M+d+Tt])}let L=ve(e,t,o,{...r,bottom:Math.max(r.bottom,x[x.length-1][1])},Le(n));return L.pieces=At([...n.children],e).map(({id:k,rect:M})=>({id:k,rect:M})),L.xs=y,L.ys=x,L.cells=t.cells??[],L}function ue(n,e,t,o){let r=Math.max(1,(e-n-o*(t-1))/t);return Array.from({length:t},(i,s)=>[n+s*(r+o),n+s*(r+o)+r])}function Sn(n,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let t=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);n.xs=ue(n.rect.left,n.rect.right,e.cols,8),n.ys=En(n,e.cells,t);for(let o=0;o<2;o++){let r=n.ys[n.ys.length-1][1];n.ys.push([r+6,r+6+Tt])}n.cells=e.cells}function En(n,e,t){let o=Array(t+2).fill(void 0),r=Array(t+2).fill(void 0);for(let l of n.pieces){let c=e.find(b=>b.id===l.id)?.cell;if(!c)continue;o[c.r]=Math.min(o[c.r]??1/0,l.rect.top);let f=c.r+c.h-1;r[f]=Math.max(r[f]??-1/0,l.rect.bottom)}let i=ue(n.rect.top,n.rect.bottom,t,6),s=[];for(let l=1;l<=t;l++){let c=s[l-2]?.[1]??n.rect.top-6,f=Math.max(o[l]??i[l-1][0],c+1),b=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);b<=f&&(b=f+8),s.push([f,b])}return s}function _e(n,e){let t=[],o=n.createTreeWalker(n.body??n.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],c=[];for(let d=r.nextSibling;d&&!(d.nodeType===8&&d.data.trim()==="/mw-slot");d=d.nextSibling)d.nodeType===1&&c.push(d);let f=At(c,l),b=yn(f.map(d=>d.rect));if(!b)continue;let m=ve(l,s,e,b,Le(r));m.pieces=f.map(({id:d,rect:S})=>({id:d,rect:S})),Sn(m,s),t.push(m)}for(let r of n.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Ce(r,i,s,e);l&&t.push(l)}for(let r of n.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let c=r.parentElement;for(;c&&n.defaultView.getComputedStyle(c).display==="contents";)c=c.parentElement;let f=c?c.getBoundingClientRect().right-l.left:Ae.w,b=Math.max(Ae.w,Math.min(Ae.wMax,f)),m=ve(i,s,e,{left:l.left,top:l.top,right:l.left+b,bottom:l.top+pt},Le(r));s.mode==="flow"&&!s.lined&&s.cols&&(m.xs=ue(m.rect.left,m.rect.right,s.cols,8),m.ys=[[m.rect.top,m.rect.bottom]],m.cells=[]),m.empty=!0,t.push(m)}return kn(t.filter(r=>r.empty)),t}function kn(n){let e=new Set;for(let t of n){if(e.has(t))continue;let o=n.filter(l=>Math.abs(l.rect.left-t.rect.left)<1&&Math.abs(l.rect.top-t.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=t.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,c)=>{l.rect={...l.rect,left:r+c*(s+4),right:r+c*(s+4)+s},l.xs&&(l.xs=ue(l.rect.left,l.rect.right,l.xs.length,8))})}}var Lt=["data-mw-piece","data-mw-el"];function Rn(n,e){for(let t=e;t;t=t.parentElement){let o=n.getComputedStyle(t).position;if(o==="fixed"||o==="sticky")return!0}return!1}function Tn(n,e,t,o){let r=0;for(let i of n.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===t&&r++}return 0}function Mn(n){let e=n.defaultView,t=e.scrollY;for(let o of[.15,.3,.5]){let r=n.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!Lt.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||Rn(e,r))continue;let i=Lt.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${Tn(n,i,s,r)}`,offset:r.getBoundingClientRect().top,top:t}}return{value:null,offset:0,top:t}}function An(n,e){for(let t=e.parentElement;t&&t!==t.ownerDocument.body&&t!==t.ownerDocument.documentElement;t=t.parentElement){let o=n.getComputedStyle(t).overflowY;if((o==="auto"||o==="scroll")&&t.scrollHeight>t.clientHeight)return t}return null}function vt(n,e){if(!e)return;let t=n.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...n.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=An(t,i);l?l.scrollTop+=s:t.scrollBy(0,s);return}}t.scrollTo(0,e.top)}function Ct(n,e){let t;n.addEventListener("scroll",()=>{clearTimeout(t),t=setTimeout(()=>e(Mn(n)),100)},!0)}var Q=n=>n?"address"in n?`a:${n.address}`:`p:${n.piece.section}/${n.piece.slot}/${n.piece.id}`:"",fe=(n,e)=>Q(n)===Q(e);function _t(n,e){let t=e;for(let o=0;t&&o<64;o++){if(n.exists(t)&&!n.locked(t))return t;t=n.parent(t)}return null}function Pt(n,e,t){let o=n.children(e?n.parent(e):null).filter(i=>!n.locked(i));if(!o.length)return e;if(!e)return t===1?o[0]:o[o.length-1];let r=o.findIndex(i=>fe(i,e));return r<0?o[0]:o[(r+t+o.length)%o.length]}function Pe(n,e,t){let o=n.selected&&t.exists(n.selected)?n.selected:null;switch(e.t){case"click":return{selected:_t(t,e.target)};case"background":return{selected:null};case"escape":return{selected:o?_t(t,t.parent(o)):null};case"tab":return{selected:Pt(t,o,1)};case"shiftTab":return{selected:Pt(t,o,-1)};case"enter":return o?{selected:t.children(o).find(i=>!t.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var $e=-2,Ln=1500,vn=4;function Cn(n){let e=n.__MW;if(!e)return;let t=e,o=n.document,r=a=>n.parent.postMessage({...a,gen:t.gen},"*"),i=t.mode==="edit",s=new de(o),l=!1,c=new ae({scene:()=>_e(o,t),scope:()=>t.scope,send:a=>r(a),draw:a=>{s.draw(a),a?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,S&&(O(S,!1),S=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),ge())}}),f=()=>c.state==="dragging";c.listen(n),kt(o,a=>r({t:"key",...a})),wt(o,a=>r({t:"go",page:a}),(a,p)=>s.note(a,p));let b=Et(o,t,s,f),m=null,d=null,S=null,y=Ke(o,()=>d),x=a=>a?.closest("[data-mw-piece]")??null,L=a=>a.parentElement?.hasAttribute("data-mw-grid")?a.parentElement:null,k=a=>Me(a,t.names),M=a=>t.elements?.[a.replace(/~\\d{1,2}@/,"@")],v=a=>{if(!a||a.hasAttribute("data-mw-piece"))return null;let p=a.getAttribute("data-mw-el");return p&&M(p)?.movable?p:null},$=a=>{let p=a&&!a.hasAttribute("data-mw-piece")?a.getAttribute("data-mw-el"):null;return!!p&&M(p)?.movable===!1},Ie=(a,p)=>{let u=M(a);return{address:a,fits:u.fits,from:u.home??p,...u.inner?{inner:u.inner}:{},...u.stay?{stay:u.stay}:{}}},me=a=>{let p=v(a);if(!p)return null;let u=I(x(a)?.getAttribute("data-mw-piece")??null),g=u?t.slots[`${u.section}/${u.slot}`]?.template??null:null,E=Z(a);return{kind:"move",piece:null,el:p,info:{kind:"el",own:!0,el:Ie(p,g),...E?{self:[E]}:{}}}},Oe=(a=!1)=>{if(!m||!d){r({t:"select",ref:null,chain:[]});return}let p=St(n,d);if(!p.length)return;let u=I(x(d)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:m,chain:p,...u?{piece:u}:{},...a?{open:!0}:{}})};function O(a,p=!0){let u=a?G(a):null,g=!fe(u,m)||a!==d;m=u,d=a,s.toggleMenu(!1),ge(),p&&g&&Oe()}function W(a){let p=Pe({selected:m},a,y).selected;if(!p)return O(null);let u=F(o,p),g=d?u.find(E=>E.contains(d)||d.contains(E)):void 0;O(g??j(n,u))}function ge(){if(f())return;let a=d&&d.isConnected?_(d):null;if(!d||!a){s.showSelection(null);return}let p=U(d);if(p){let T=i&&!!t.page;s.showSelection(a,{name:J[p].replace(/^The /,""),chain:[],move:T,remove:!1,handles:T,edges:["e","w","s"],sizing:T,layers:!1,copy:!1,others:[],ref:Q(m)});return}let u=x(d),g=u===d,E=g?null:v(d),h=!g&&$(d),w=F(o,G(d)).filter(T=>T!==d).map(_).filter(T=>!!T),C=[];for(let T=B(d);T&&C.length<12;T=B(T))!ee(T)&&_(T)&&C.push(k(T));let A=[];h?A.push("Moves with the words around it"):u&&!g&&!E&&A.push(`Moves the ${k(u)}`),w.length&&A.push(`Changes every one (${w.length+1})`),s.showSelection(a,{name:k(d),chain:C,move:i&&!h&&(E?!!me(d):!!u&&!!he(u,a.left,a.top)),remove:i&&!h&&(!!E||!!u),handles:i&&g&&!!Ne(u,"se"),layers:i&&!E&&!!u&&!!L(u),copy:i&&!E&&!!u,...A.length?{note:A.join(" \\xB7 ")}:{},others:w,ref:Q(m)})}let De=(a,p,u)=>{let g=`${p.section}/${p.slot}`,E=L(a);return E?Ce(E,g,u,t):_e(o,t).find(h=>h.xs&&`${h.slot.section}/${h.slot.slot}`===g&&h.pieces.some(w=>w.id===p.id))??null},he=(a,p,u)=>{let g=I(a.getAttribute("data-mw-piece")),E=g&&t.slots[`${g.section}/${g.slot}`];if(!g||!E)return null;let h=a.getAttribute("data-mw-kind")??g.id,w=Z(a),C={kind:"move",piece:g,info:{piece:g,component:E.component,kind:h,own:!te.test(g.id),...E.pieceBlocks?.[g.id]?{block:E.pieceBlocks[g.id]}:{},...w?{self:[w]}:{}}};g.id.startsWith("el:")&&M(g.id.slice(3))&&(C.info.el=Ie(g.id.slice(3),E.template));let A=E.cells?.find(N=>N.id===g.id)?.cell,T=A&&De(a,g,E);return A&&T?.xs&&T.ys&&(C.info.size={w:A.w,h:A.h},C.info.grab=[Math.max(0,Math.min(A.w-1,q(T.xs,p)-A.c)),Math.max(0,Math.min(A.h-1,q(T.ys,u)-A.r))]),C},Ne=(a,p)=>{let u=I(a.getAttribute("data-mw-piece")),g=u&&t.slots[`${u.section}/${u.slot}`],E=g?.cells?.find(w=>w.id===u.id)?.cell,h=u&&g&&E&&De(a,u,g);return h&&h.xs&&h.ys?{kind:"resize",piece:u,cell:E,edge:p,xs:h.xs,ys:h.ys.slice(0,-1)}:null},Ge=(a,p)=>{let u=U(d);return!!u&&!!t.page&&D(p,Ze(o,u,t.page,t.nav??"bar"),a)},D=(a,p,u)=>{if(!p||!c.press(a.pointerId,a.clientX,a.clientY,p))return!1;a.preventDefault(),n.focus();try{u?.setPointerCapture(a.pointerId)}catch{}return!0},Be=()=>{if($(d))return;let a=v(d);if(i&&a&&x(d)!==d){r({t:"hideEl",el:a}),O(null,!1);return}let p=I(x(d)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),O(null,!1))};if(i){let{move:a,trash:p,handles:u}=s.tools;a.addEventListener("pointerdown",h=>{let w=x(d);h.button===0&&($(d)||Ge(a,h)||(d&&v(d)?D(h,me(d),a):w&&D(h,he(w,h.clientX,h.clientY),a)))});for(let h of ce)u[h].addEventListener("pointerdown",w=>{let C=x(d),A=U(d);w.button===0&&A&&t.page&&(h==="e"||h==="w"||h==="s")?D(w,Qe(o,A,h,t.page),u[h]):w.button===0&&C&&C===d&&D(w,Ne(C,h),u[h])});for(let h of[a,...Object.values(u)])h.addEventListener("lostpointercapture",w=>c.lost(w.pointerId));p.addEventListener("click",()=>Be());let g=h=>{let w=U(d);w&&t.page&&r({t:"page",edit:Je(t.page,w,h)})};s.tools.full.addEventListener("click",()=>g("full")),s.tools.alStart.addEventListener("click",()=>g("start")),s.tools.alCenter.addEventListener("click",()=>g("center")),s.tools.alEnd.addEventListener("click",()=>g("end"));let E=h=>{let w=I(x(d)?.getAttribute("data-mw-piece")??null);w&&r({t:"layer",piece:w,to:h})};s.tools.copy.addEventListener("click",()=>He()),s.tools.forward.addEventListener("click",()=>E("forward")),s.tools.backward.addEventListener("click",()=>E("backward")),o.addEventListener("pointerdown",h=>{if(h.button!==0||h.target===s.host||c.state!=="idle")return;let w=Se(h.target);if(!w)return;let C=d&&(d===w||d.contains(w));if(C&&$(d))return;if(d===w&&Ge(null,h)){S=null;return}if(C&&v(d)){S=null,D(h,me(d),null);return}let A=C?x(d):null,T=A??x(w);T&&(S=A?null:T,D(h,he(T,h.clientX,h.clientY),null)||(S=null))},!0)}let be={x:0,y:0};o.addEventListener("pointerdown",a=>be={x:a.clientX,y:a.clientY},!0),n.addEventListener("click",a=>{if(a.target===s.host){l=!1;return}if(a.preventDefault(),a.stopImmediatePropagation(),S=null,l){l=!1;return}if(Math.hypot(a.clientX-be.x,a.clientY-be.y)>vn)return;let p=Se(a.target);if(!p)return W({t:"background"});let u=Pe({selected:m},{t:"click",target:G(p)},y).selected,g=p;for(;g&&u&&!fe(G(g),u);)g=B(g);O(u?g:null)},!0);let{name:$t,parent:It,settings:Ot,menu:Dt}=s.tools;$t.addEventListener("click",()=>s.toggleMenu()),It.addEventListener("click",()=>W({t:"escape"})),Ot.addEventListener("click",()=>Oe(!0)),Dt.addEventListener("click",a=>{let p=Number(a.composedPath()[0]?.dataset?.level??0),u=d;for(let g=0;u&&g<p;)u=B(u),u&&!ee(u)&&_(u)&&g++;u&&O(u)}),n.addEventListener("keydown",a=>{if(c.state!=="idle")return;let p=a.key;if(p==="Escape"&&m)W({t:"escape"});else if(p==="Tab"&&m)W({t:a.shiftKey?"shiftTab":"tab"});else if(p==="Enter"&&m)W({t:"enter"});else if((p==="Delete"||p==="Backspace")&&m&&i)Be();else if(p.toLowerCase()==="d"&&(a.ctrlKey||a.metaKey)&&m&&i)He();else if(p.startsWith("Arrow")&&m&&i)Nt(p,a.shiftKey);else return;a.preventDefault(),a.stopImmediatePropagation()},!0);function He(){let a=I(x(d)?.getAttribute("data-mw-piece")??null);a&&r({t:"copy",piece:a})}function Nt(a,p){let u=x(d),g=I(u?.getAttribute("data-mw-piece")??null),E=g&&t.slots[`${g.section}/${g.slot}`],h=E?.cells?.find(N=>N.id===g.id)?.cell;if(!g||!E||!h||!E.cols)return;let w=a==="ArrowLeft"?-1:a==="ArrowRight"?1:0,C=a==="ArrowUp"?-1:a==="ArrowDown"?1:0;if(p){let N=h.w+w,We=h.h+C;N>=1&&We>=1&&h.c+N-1<=E.cols&&r({t:"resize",piece:g,c:h.c,r:h.r,w:N,h:We});return}let A=h.c+w,T=h.r+C;A<1||T<1||A+h.w-1>E.cols||r({t:"drop",piece:g,target:{kind:"cell",slot:{section:g.section,slot:g.slot},cell:{...h,c:A,r:T}}})}let xe=0,ze=()=>{xe||(xe=n.requestAnimationFrame(()=>{xe=0,c.state==="idle"&&ge()}))};n.addEventListener("scroll",ze,!0),n.addEventListener("resize",ze),o.addEventListener("pointermove",a=>b.hover(a.target,a.clientX,a.clientY),!0);let V=null,Gt=a=>{let p=a.block?{block:a.block}:{};if(!a.piece)return{kind:"add",info:{kind:a.kind,own:a.own,...p}};let u=t.slots[`${a.piece.section}/${a.piece.slot}`],g=u?.pieceBlocks?.[a.piece.id];return u?{kind:"move",piece:a.piece,info:{piece:a.piece,component:u.component,kind:a.kind,own:a.own,...g?{block:g}:p}}:null};n.addEventListener("message",a=>{if(a.source!==n.parent)return;let p=ct(a.data,t.gen);if(p){if(p.t==="select")O(p.ref?j(n,F(o,p.ref)):null,!!p.ref&&"piece"in p.ref);else if(p.t==="step")W({t:"escape"});else if(p.t==="find")r({t:"found",count:xt(o,p.hex,p.kind)});else if(p.t==="armAdd")V=i?{kind:p.kind,own:p.own,...p.block?{block:p.block}:{},...p.piece?{piece:p.piece}:{}}:null;else if(p.t==="pointer")if(p.phase==="cancel")V=null,c.cancel();else if(c.state==="idle"&&V&&p.phase==="move"){let u=Gt(V);u&&c.press($e,p.x,p.y,u,!0)}else p.phase==="move"?c.move($e,p.x,p.y):(V=null,c.release($e,p.x,p.y))}}),Ct(o,a=>r({t:"scroll",anchor:a})),new Promise(a=>o.readyState==="complete"?a():n.addEventListener("load",()=>a())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(a=>setTimeout(a,Ln))])).then(()=>{if(vt(o,t.scroll),t.selected){let a=j(n,F(o,t.selected));a&&_(a)?O(a,!1):r({t:"select",ref:null,chain:[]})}r({t:"ready"})})}Cn(window);})();\n'),h),ps(),t.textContent=""}catch(o){console.error(o),t.textContent="The preview didn't load. Please refresh the page and try again."}bh?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===q.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===q.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===q.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===q.width))}var fh={desktop:1280,tablet:768,phone:375};function ps(){let e=ee("pv-fit"),t=ee("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),i=q.width==="desktop"?Math.max(r,fh.desktop):fh[q.width],s=r<i,a=s&&!q.zoom?r/i:1,l=Math.round(innerHeight*(us.matches?.42:.8));for(let c of yo.all())c.style.width=`${i}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(r,i*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",s&&q.zoom),t.hidden=!s,t.setAttribute("aria-pressed",String(q.zoom)),t.textContent=q.zoom?"Fit to screen":"Zoom in"}var gh,Yg=()=>{clearTimeout(gh),gh=setTimeout(()=>{xo()},180)};async function Jg(){let[e,t,o,n]=await Promise.all([zo("specs.json"),zo("parts.json"),zo("fonts.json"),zo("library.json")]);Et=n,Kn=e,yo=new as(ee("pv-fit"),ee("pv-frame"),Dg,ph);let r=ee("pv-spec");for(let k of e)r.append(Object.assign(document.createElement("option"),{value:k.id,textContent:k.name}));e.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(ee("pv-base"),{hidden:!1,textContent:e[0].name})),q.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(q.theme="dark");let i=Vu(ee("pv-tune"),{parts:t,lib:Et,dispatch(k){ro=null;let w=Vt().dispatch(k);return w.ok&&w.notes.length&&lt(w.notes.join(". ")+"."),w},fonts:o.groups,spec:ko,theme:()=>{let k=ko().tokens.themes;return k[q.theme]||(q.theme=k.light?"light":"dark"),q.theme},change(k,w){ro=null,Vt().look("panel",k),w?i.redraw():i.refresh(),Yg()},fieldRoles:()=>tl,picked:()=>q.selected,splitParts:k=>Hg(k).map(w=>Ut[w]),splitPiece:k=>{let w=xh(k);if(!w)return;Xn();let F=Vt().dispatch({t:"split",piece:w});F.ok||(lt(F.reason),i.redraw())},selectPiece(k){yo.post({t:"select",ref:{piece:k}})},pick(k){if(!k){Xn(),yo.post({t:"select",ref:null}),i.redraw();return}let w=q.selected;if(w?.address===k){i.redraw();return}let F=w?w.parents.findIndex(D=>D.address===k):-1;w&&F>=0?q.selected={address:k,name:w.parents[F].name,parents:w.parents.slice(F+1),now:{...w.now,padX:0,padY:0,radius:0,color:"",background:""},seen:w.parents[F].seen,phone:w.phone}:q.selected={address:k,name:Sh(k),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:q.width==="phone"},q.selectedRef={address:k},yo.post({t:"select",ref:{address:k}}),i.redraw()},showColor(k,w){ro={hex:k,kind:w,pages:["index","topic","profile","forum","members"].filter(F=>F!==q.page)},ph()},showPage(k){q.page!==k&&(q.page=k,q.scroll=null,xo())},reset(){Xa()}});ms=()=>i.redraw(),bh=new ls(ee("pv-add"),ee("pv-drawer"),{spec:ko,lib:()=>Et,page:()=>q.page,phone:()=>q.width==="phone"||us.matches,stage:()=>yo,componentName:(k,w)=>k==="wrapper"?"Header and menu":kh[k.split(":")[1]??""]??Na[w],arm:(k,w)=>Gn=k?{entry:k,...w?{block:w}:{}}:null}),Xa=()=>{let k=be.spec??(Kn.find(w=>w.id===q.spec)??Kn[0]).spec;Vt().load(k),cs()},ee("pv-back").addEventListener("click",()=>Xa()),addEventListener("keydown",k=>{k.key==="Escape"&&q.selected&&!k.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&yo.post({t:"step",key:"Escape"})});let s=()=>i.redraw();be.member=await eh();let a=new URLSearchParams(location.search).get("skin"),l=sh();if(be.member){await Qa().catch(()=>{});let k=a??l?.savedId;if(k&&be.list.some(w=>w.id===k)){await ch(k,s);let w=l&&l.savedId===k?Ya(l.spec):null;l&&w&&(Vt().load(w),ee("pv-name").value=l.name,lt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!be.id&&l&&!l.savedId&&Kn.some(k=>k.id===l.base)?Ya(l.spec):null;l&&c&&(q.spec=l.base,r.value=l.base,Vt().load(c,!0),ee("pv-name").value=l.name,lt(be.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),hs(),ee("pv-name").addEventListener("input",Ja),ee("pv-save").addEventListener("click",()=>{dh(!1)}),ee("pv-save-new").addEventListener("click",()=>{dh(!0)}),ee("pv-saved").addEventListener("change",k=>{let w=k.target.value;w&&ch(w,s)}),ee("pv-delete").addEventListener("click",async()=>{let k=ee("pv-name").value||"this skin";if(!(!be.id||!confirm(`Delete ${k}? This can't be undone.`))){try{await rh(be.id),be.id="",be.spec=null,history.replaceState(null,"",location.pathname),await Qa(),Ja(),lt(`Deleted ${k}. What's on screen stays until you leave or press Undo all changes.`)}catch(w){lt(w.message)}hs()}}),ee("pv-zoom").addEventListener("click",()=>{q.zoom=!q.zoom,ps()}),new ResizeObserver(()=>ps()).observe(ee("pv-fit").parentElement);let d=()=>ps();us.addEventListener("change",d),d();let p="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(p)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let m=ee("pv-a11y-btn"),h=ee("pv-a11y-menu");for(let k of h.querySelectorAll("input[data-a11y]")){let w=k.dataset.a11y;k.checked=!!u[w],document.body.classList.toggle(`pv-${w}`,k.checked),k.addEventListener("change",()=>{u[w]=k.checked,document.body.classList.toggle(`pv-${w}`,k.checked);try{localStorage.setItem(p,JSON.stringify(u))}catch{}})}let f=k=>{h.hidden=!k,m.setAttribute("aria-expanded",String(k))};m.addEventListener("click",()=>{f(h.hasAttribute("hidden")),h.hidden||h.querySelector("input")?.focus()}),h.addEventListener("keydown",k=>{k.key==="Escape"&&(f(!1),m.focus())}),addEventListener("pointerdown",k=>{!h.hidden&&!k.target.closest?.(".pv-a11y")&&f(!1)});let C="musewith-preview-tips";try{ee("pv-tips").hidden=localStorage.getItem(C)==="seen"}catch{ee("pv-tips").hidden=!1}ee("pv-tips-ok").addEventListener("click",()=>{ee("pv-tips").hidden=!0;try{localStorage.setItem(C,"seen")}catch{}});let v=k=>k?Vt().undo():Vt().redo();ee("pv-undo").addEventListener("click",()=>v(!0)),ee("pv-redo").addEventListener("click",()=>v(!1));let E=k=>{if(!(k.ctrlKey||k.metaKey))return!1;let w=k.key.toLowerCase();if(w==="z")v(!k.shiftKey);else if(w==="y")v(!1);else return!1;return!0};addEventListener("keydown",k=>{let w=k.target;w&&(w.closest("input, textarea, [contenteditable]")||w.tagName==="WA-INPUT")||E(k)&&k.preventDefault()}),wh=E,ol(),vh=()=>{if(i.redraw(),ee("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let k=document.querySelector(".tune-inspect h3");k&&(k.tabIndex=-1,k.focus())}},r.addEventListener("change",()=>{q.spec=r.value,q.scroll=null,i.redraw(),xo()}),document.addEventListener("click",k=>{let w=k.target.closest(".pv-tools button, .pv-framebar button");if(w){if(w.dataset.page)q.page=w.dataset.page,q.scroll=null;else if(w.dataset.themePick)q.theme=w.dataset.themePick;else if(w.dataset.viewer)q.viewer=w.dataset.viewer;else if(w.dataset.width)q.width=w.dataset.width,q.zoom=!1;else return;i.redraw(),xo()}}),await xo(),i.redraw()}Jg();})();
