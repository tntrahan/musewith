"use strict";(()=>{var Kt=["top","under","left","right","bottom"],Cr=["header","navigation","crumbs"],Zs=/^box:c([1-9]\d?)$/;var Er=e=>Zs.test(e),Js=e=>Cr.includes(e)||Er(e),Vo=e=>`box-${e.slice(4)}`,Ks=e=>`mw-c-${e.replace(":","-")}`;var oc=e=>e&&"side"in e?"side":"bar",Wn={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Ys={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},Sr=e=>Er(e)?"Your box":Ys[e],cn=e=>e?Kt.flatMap(t=>e.regions[t].filter(Er)):[];function nc(e){let t=new Set(cn(e));if(t.size>=8)return null;for(let o=1;;o++)if(!t.has(`box:c${o}`))return`box:c${o}`}function Qs(e,t){return Er(e)?[...Kt]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function mi(e,t){let o={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(o.top=["header"],o[t.side==="right"?"right":"left"]=["navigation"]):o.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:o}}function Lr(e,t){let o=[];for(let i of Cr){let s=Kt.filter(a=>e.regions[a].includes(i));s.length!==1?o.push(`${Ys[i]} must sit in exactly one region`):Qs(i,t).includes(s[0])||o.push(`${Ys[i]} can't go in ${Wn[s[0]]}`)}let n=Kt.flatMap(i=>e.regions[i]);for(let i of n)Js(i)||o.push(`There is no container "${i}"`);let r=n.filter(Er);new Set(r).size!==r.length&&o.push("A box shows twice"),r.length>8&&o.push("At most 8 boxes");for(let i of Kt)new Set(e.regions[i]).size!==e.regions[i].length&&o.push(`A container shows twice in ${Wn[i]}`);for(let[i,s]of Object.entries(e.sizes??{}))n.includes(i)||o.push(`Sizes for "${i}", which is not on the page`),typeof s?.width=="object"&&(s.width.px<200||s.width.px>2e3)&&o.push(`${Sr(i)}: width runs 200 to 2000 px`),s?.minHeight!==void 0&&(s.minHeight<0||s.minHeight>800)&&o.push(`${Sr(i)}: height runs 0 to 800 px`);for(let i of["left","right"]){let s=e.sideWidth?.[i];s!==void 0&&(s<140||s>480)&&o.push(`The ${i} side runs 140 to 480 px wide`)}return o}function rc(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),cn(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[o,n]of Object.entries(e.sizes??{})){let r=[];n.width==="full"?r.push("width: 100%","max-width: none"):n.width&&r.push("width: 100%",`max-width: min(100%, ${n.width.px}px)`,"box-sizing: border-box"),n.align&&r.push(`margin-left: ${n.align==="start"?"0":"auto"}`,`margin-right: ${n.align==="end"?"0":"auto"}`),n.minHeight&&r.push(`min-height: ${n.minHeight}px`),r.length&&t.push(`.${Ks(o)} { ${r.map(i=>`${i} !important`).join("; ")}; }`)}for(let o of["left","right"]){let n=e.sideWidth?.[o];n&&t.push(`@media (min-width: 601px) { .mwz-${o} { width: ${n}px; } .mw-navigation-side-${o} { --sidebar-width: ${n}px; --rail-width: ${n}px; } }`)}return t.join(`
`)}function $r(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(o,n,r="")=>/\sclass=(["'])/.test(r)?`<${n}${r.replace(/\sclass=(["'])/,(i,s)=>` class=${s}${Ks(t)} `)}>`:`<${n} class="${Ks(t)}"${r}>`)}function ic(e){return cn(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${Vo(t)}}}</div><!--/mw-box-->`).join("")}var sc=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,fi={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var tt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],ac={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},lc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},cc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},gi=["topLeft","topRight","bottomRight","bottomLeft"],dc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},pc=120,uc=["boxed","wide","full"],hc={boxed:"Boxed",wide:"Wide",full:"Full screen"},ea={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},mc=["jcink","larger","largest"],fc={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},gc={larger:12,largest:14},bc={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},wc={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},vc={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},yc={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},xc={top:"Top",center:"Center",bottom:"Bottom"};var kc={both:"Icons and words",icons:"Icons only"},Sc={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},ta=[14,32];var oa=3,Cc=24;function Ec(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var dn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},bi=Object.keys(dn),na={words:"Words",emoji:"Emoji",both:"Emoji and words"},Lc=30;function wi(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var to={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},vi={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},oo=["fact","link","text"],$c={pill:"Pill",box:"Box",line:"Plain line"},Ac={pill:"Pill",button:"Button",text:"Plain text link"},pf=40,Mc=999;function Un(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var yi=400;function Gn(e){return e.trim().length>0&&e.length<=yi&&!/[<>]/.test(e)}function mo(e){return e.trim().length>0&&e.length<=pf&&!/[<>]/.test(e)}var Tt=24,Tc=5;var Rc=["blur","field","image","color","gradient","group"],_c={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},Oc={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Pc={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},Ic=["image","color","gradient"],Yt=24,pn=10,zc=99,qe=400,ra=8,qn=64,ia=48,sa=ra;var Fc=1280,Nc=-1;var xi=400,no=["start","center","end"];var aa=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var Xn={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},Bc={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},Dc={left:"Left",center:"Center",right:"Right",justify:"Both edges"},la={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},Hc={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Vc=4,jc={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},Wc={bottom:"Bottom",top:"Top",both:"Top and bottom"},ca=[4,48],Uc={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var Ar=[12,120],Gc={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},To=[24,1200],qc={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},da=80,Xc=20,Kc=4,Yc=3,Zc=80,Mr=2e3,Jc={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Qc={none:"Once",both:"Tiled",x:"Across",y:"Down"},ed={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function pa(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var ua=200;var un={cols:12,gapX:8,gapY:6,place:{}};function Si(e){return e.fine?{gapY:0,rowMin:ra,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var ki=(e,t,o,n)=>{let r=Math.round(Number(e));return Number.isFinite(r)?Math.max(t,Math.min(o,r)):n},td=e=>no.includes(e)?e:void 0;function Ci(e,t){if(!e)return null;let o=ki(e.c,1,t,0);if(!o)return null;let n={c:o,w:ki(e.w,1,t-o+1,1),r:ki(e.r,1,qe,1),h:ki(e.h,1,qe,1)},r=td(e.x),i=td(e.y);return r&&(n.x=r),i&&(n.y=i),n}var hn=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Tr=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function mn(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var nd=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function rd(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(o=>o.phone&&!o.hidden))}var od=(e,t,o)=>e&&t?`${e}${o}${t}`:e||t;function Ei(e){let t=mn(e.phone);if(!e.cell)return t;let o=mf(e.cell,e.layer);return{attrs:od(o.attrs,t.attrs," "),style:od(o.style,t.style,";")}}function Li(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${hf(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var uf=40;function hf(e){if(e.fill||e.fine)return"";let t=Tr(e.cells),o=new Set;for(let i of e.cells)for(let s=i.r;s<i.r+i.h;s++)o.add(s);let n=[],r=!1;for(let i=1;i<=t;i++)o.has(i)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(uf,e.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function mf(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function ha(e,t,o=12){let n={};if(t==="column")e.forEach((i,s)=>n[i]={c:1,w:o,r:s+1,h:1});else for(let i=0,s=1;i<e.length;i+=o,s++){let a=e.slice(i,i+o),l=Math.floor(o/a.length),c=1;a.forEach((p,d)=>{let u=d===a.length-1?o-c+1:l;n[p]={c,w:u,r:s,h:1},c+=u})}let r=Object.values(n).reduce((i,s)=>Math.max(i,s.r+s.h-1),1);return{cols:o,rows:r,cells:n}}function id(e,t,o,n=[]){let r=e[t];return r?r.fits.includes(o):n.includes(o)}var $i=/^[a-z][a-z0-9-]{0,31}$/,Yn=/^c\d+$/,ff=19,ro=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,gf=e=>ro.exec(e)?.[1]??e,Ai=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Ne=e=>e.startsWith("el:")&&Ai.test(e.slice(3)),Rr="el",Zt=(e,t)=>`slot:${e}/${t}`;var fo=e=>e.pieces.filter(t=>!t.hidden),Ro=e=>e.pieces.filter(t=>t.hidden),bf=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:fo(e)}:e,st=e=>typeof e=="string"?e:e.kind,Xe=e=>typeof e=="string",wf=e=>oo.includes(e),Jt=(e,t)=>t.block??e.blocks[st(t.entry)];function ma(e,t,o){let n=st(o.entry),r=Jt(t,o);if(!r)return`does not take "${n}"`;if(!e.scope)return t.kinds.includes(n)&&!o.block?null:`does not take "${n}"`;let i=e.scope[r];return i?i.kind!==n?`block "${r}" is not a ${n}`:id(e.scope,r,t.template)?null:`"${n}" cannot go in ${t.template}`:`has no block "${r}"`}function jo(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var Wo=(e,t)=>e.r-t.r||e.c-t.c,vf=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Kn(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function Mi(e,t,o,n=r=>r.cell){let r=[],i=[];e.forEach((s,a)=>{let l=n(s,a),c=Ci(l!==void 0?l:o[st(s.entry)],t);c&&!r.some(p=>hn(p.cell,c))?r.push({...s,cell:c}):i.push(s)});for(let s of i){let a=vf(r.map(l=>l.cell))+1;a>qe||r.push({...s,cell:{c:1,w:t,r:a,h:1}})}return r.sort((s,a)=>Wo(s.cell,a.cell))}function Or(e,t){let o=fo(e).map(({cell:d,layer:u,...m})=>m),n=Ro(e).map(({cell:d,layer:u,...m})=>m);if(t.grid)return{pieces:[...Mi(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:Kn(t.grid)};let r=t.layout??ha(t.default,t.axis),i=o.filter(d=>Xe(d.entry)).map(d=>d.id),s=t.default.filter(d=>i.includes(d)),l=i.every((d,u)=>d===s[u]&&r.cells[d])?r:ha(o.map(d=>d.id),t.axis,r.cols),c=o.reduce((d,u)=>l.cells[u.id]?Math.max(d,l.cells[u.id].r+l.cells[u.id].h-1):d,0),p=o.map(d=>({...d,cell:{...l.cells[d.id]??{c:1,w:r.cols,r:++c,h:1}}}));return p.sort((d,u)=>Wo(d.cell,u.cell)),{pieces:[...p,...n],grid:{...Kn(un),cols:r.cols}}}function go(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:Mi(t,e.grid.cols,e.grid.place,()=>{}),grid:Kn(e.grid)}:{pieces:t}}function gn(e,t,o,n){let r=e.parts[t];return(r&&e.layout?.boxes[Zt(r.part,n)])??go(o)}function yf(e,t){let o=e.parts[t],n={};if(!o)return n;let r=`slot:${o.part}/`;for(let[i,s]of Object.entries(e.layout?.boxes??{}))i.startsWith(r)&&(n[i.slice(r.length)]=s);return n}function Zn(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(yf(e,t)).map(([s,a])=>[s,bf(a)])),r=e.layout?.canvases?.[`${o.part}/main`],i=Object.keys(n).length?{...o,slots:n}:o;return r?{...i,canvas:r}:i}function _r(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],Ti(e.layout)&&delete e.layout)}var Ti=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function Ri(e){let t=new Set(Object.values(e.parts).map(r=>r?.part)),o=r=>{let i=/^([\w-]+\.[\w-]+)\//.exec(r)?.[1];return!!i&&!t.has(i)};for(let r of Object.keys(e.layout?.boxes??{})){let i=/^slot:([^/]+)\//.exec(r);if(i&&!t.has(i[1])||r.startsWith("el:")&&o(r.slice(3))){_r(e,r,null);continue}let s=e.layout.boxes[r];s.pieces.some(a=>Ne(a.id)&&o(a.id.slice(3)))&&_r(e,r,{...s,pieces:s.pieces.filter(a=>!(Ne(a.id)&&o(a.id.slice(3))))})}let n=e.layout?.canvases;if(n){for(let r of Object.keys(n))t.has(r.slice(0,r.lastIndexOf("/")))||delete n[r];Object.keys(n).length||delete e.layout.canvases,Ti(e.layout)&&delete e.layout}}function Qt(e,t){let o=cn(e.layout?.page),n=e.parts.header?.part,r=n?t.parts[n]:void 0;if(!o.length||!n||!r||o.every(s=>r.slots[Vo(s)]))return t;let i={...r.slots};for(let s of o)i[Vo(s)]={...fi,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[n]:{...r,slots:i}}}}function Rt(e,t){let o=Qt(e,t),n=new Map;for(let r of tt){let i=e.parts[r],s=i&&o.parts[i.part];if(!(!i||!s))for(let[a,l]of Object.entries(s.slots)){let c=jo(r,l.template),p=n.get(c)??[];p.push({section:r,slot:a,def:l,arrangement:gn(e,r,l,a)}),n.set(c,p)}}return n}function xf(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function _i(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}function Oi(e,t){let o=new Set(e.map(n=>n.id));if(!o.has(t))return t;for(let n=2;n<=ff;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return null}var bn=e=>e.flatMap(t=>t.arrangement.pieces),kf=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Pi=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function Sf(e,t,o){let n=o.split("@")[0],r=n.replace(/~\d{1,2}$/,""),i=/~(\d{1,2})$/.exec(n)?.[1];for(let[,s]of Rt(e,t))for(let{def:a,arrangement:l}of s)for(let c of l.pieces)if(Jt(a,c)===r&&(i?c.id.endsWith(`~${i}`):!ro.test(c.id)))return a.template;return null}function fa(e,t,o,n,r,i){let s=Pi(t,o);if(!s)return`has no element ${o}`;if(!s.movable)return"stays where it is";if(!s.fits.includes(i.template))return`cannot go in ${i.template}`;let a=s.home??Sf(e,t,o);return a&&!kf(a).includes(i.template)?`stays in ${a}`:s.inner?.includes(`${n}/${r}`)||s.home===null&&s.inner?.includes(r)?"cannot move inside itself":s.stay&&!s.stay.includes(`${n}/${r}`)?"is read by a script where it is":null}function ga(e,t){for(let[o,n]of Object.entries(e.layout?.boxes??{})){let r=n.pieces.find(i=>i.id===`el:${t}`);if(r)return{key:o,piece:r}}return null}function Ii(e,t,o){let n=Qt(e,t),r=[],i=new Map;for(let l of tt){let c=e.parts[l];if(!c)continue;let p=n.parts[c.part];if(!p){r.push(`${l}: unknown part ${c.part}`);continue}p.section!==l&&r.push(`${l}: ${c.part} is a ${p.section} part`),i.set(c.part,l)}for(let l of Object.keys(e.layout?.boxes??{})){if(l.startsWith("el:")){Ne(l)||r.push(`unknown box "${l}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(l);c?i.has(c[1])?n.parts[c[1]]?.slots[c[2]]||r.push(`${c[1]} has no slot "${c[2]}"`):r.push(`box "${l}": ${c[1]} is not picked`):r.push(`unknown box "${l}"`)}for(let[l,c]of Rt(e,n))o&&!o.has(l)||r.push(...Cf(l,c,n));let s=new Set;for(let[l,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(l);for(let d of c.pieces){if(!Ne(d.id))continue;s.has(d.id)&&r.push(`"${d.id}" sits in two boxes`),s.add(d.id);let u=p?n.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&n.elements){let m=fa(e,n,d.id.slice(3),p[1],p[2],u);m&&r.push(`${l}: ${d.id} ${m}`)}!p&&!d.hidden&&r.push(`${l}: elements only rest hidden here`)}}let a=e.layout?.page;return a&&r.push(...Lr(a,fn(e,n))),r}function fn(e,t){let o=e.parts.navigation;return o&&t.parts[o.part]?.options?.includes("side")?"side":"bar"}function sd(e,t){let o=e.layout?.page;if(!o||!Lr(o,fn(e,t)).length)return;let n=e.parts.navigation?.modifiers??{};o.regions=mi(fn(e,t),{place:n.place,side:n.side}).regions}function Cf(e,t,o){let n=[],r=xf(t),i=new Map,s=new Set;for(let{section:a,slot:l,def:c,arrangement:p}of t){let d=`${a}/${l}`,u=p.pieces;u.length>Tt&&n.push(`${d}: more than ${Tt} pieces`);let m=new Set;for(let h of u){let f=st(h.entry);if(Ne(h.id)||f===Rr){(!Ne(h.id)||f!==Rr)&&n.push(`${d}: element piece "${h.id}" is malformed`),m.has(h.id)&&n.push(`${d}: id "${h.id}" is used twice`),m.add(h.id);continue}let y=ma(o,c,h);y&&n.push(`${d}: ${y}`),h.block&&h.block===c.blocks[f]&&n.push(`${d}: "${h.id}" names the block it has anyway`),Xe(h.entry)?(wf(f)&&n.push(`${d}: "${f}" needs its settings`),(gf(h.id)!==f||!($i.test(h.id)||ro.test(h.id)))&&n.push(`${d}: piece "${f}" has id "${h.id}"`),h.id!==f&&o.scope?.[Jt(c,h)??""]?.copyable===!1&&n.push(`${d}: "${f}" cannot be copied`),i.set(h.id,(i.get(h.id)??0)+1)):(Yn.test(h.id)||n.push(`${d}: buyer-made piece has id "${h.id}"`),s.has(h.id)&&n.push(`${e}: id "${h.id}" is used twice`),s.add(h.id),h.settings&&n.push(`${d}: "${h.id}" takes no settings`)),m.has(h.id)&&n.push(`${d}: id "${h.id}" is used twice`),m.add(h.id)}for(let h of p.pieces){let f=h.phone;f&&(!f.hide&&f.order===void 0&&n.push(`${d}: "${h.id}" has an empty phone rule`),f.order!==void 0&&!(Number.isInteger(f.order)&&f.order>=0&&f.order<=zc)&&n.push(`${d}: "${h.id}" has phone order ${f.order}`))}if(p.grid){let h=p.grid;h.cols>=1&&h.cols<=Yt||n.push(`${d}: ${h.cols} columns`),h.rows!==void 0&&!(h.rows>=1&&h.rows<=qe)&&n.push(`${d}: ${h.rows} rows`),h.gapX>=0&&h.gapX<=qn&&h.gapY>=0&&h.gapY<=qn||n.push(`${d}: gaps out of range`),h.rowMin>=0&&h.rowMin<=xi||n.push(`${d}: row height out of range`),p.lined&&n.push(`${d}: a grid cannot be lined up`);let f=fo(p);f.forEach((b,x)=>{let v=b.cell;if(!v)return n.push(`${d}: "${b.id}" has no cell`);(v.c<1||v.w<1||v.c+v.w-1>h.cols||v.r<1||v.h<1||v.r+v.h-1>qe)&&n.push(`${d}: "${b.id}" sits outside the grid`);let w=f[x-1]?.cell;w&&Wo(w,v)>0&&n.push(`${d}: pieces are not in reading order`)});for(let b of Ro(p)){let x=b.cell;x&&(x.c<1||x.w<1||x.c+x.w-1>h.cols||x.r<1||x.h<1||x.r+x.h-1>qe)&&n.push(`${d}: "${b.id}" sits outside the grid`)}for(let b of p.pieces)b.layer!==void 0&&!(Number.isInteger(b.layer)&&Math.abs(b.layer)<=pn)&&n.push(`${d}: "${b.id}" has layer ${b.layer}`);let y=p.pieces.findIndex(b=>b.hidden);y>=0&&p.pieces.slice(y).some(b=>!b.hidden)&&n.push(`${d}: hidden pieces come last`)}else{for(let h of p.pieces)h.cell&&n.push(`${d}: "${h.id}" has a cell in a flow spot`);for(let h of p.pieces)h.layer!==void 0&&n.push(`${d}: "${h.id}" has a layer in a flow spot`)}}for(let[a,l]of i)l>Math.max(1,r.get(a)??0)&&n.push(`${e}: "${a}" shows ${l} times`);return n}var Uo=class extends Error{},ad=(e,t)=>fn(e,t);function zi(e,t){if(e.layout?.page)return e.layout.page;let o=e.parts.navigation?.modifiers??{};return mi(ad(e,t),{place:o.place,side:o.side})}var Ef=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Lf(e,t,o){o.sizes&&!Object.keys(o.sizes).length&&delete o.sizes,o.sideWidth&&!Object.keys(o.sideWidth).length&&delete o.sideWidth;let{page:n,...r}=e.layout??{boxes:{}},i={...e,layout:r};if(!o.sizes&&!o.sideWidth&&Ef(o.regions,zi(i,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=o}function ld(e,t,o,n){let r=ad(e,o),i=structuredClone(zi(e,o));switch(t.t){case"region":{if(!Qs(t.container,r).includes(t.region))throw new Uo(`${Sr(t.container)} can't go in ${Wn[t.region]}`);for(let l of Kt)i.regions[l]=i.regions[l].filter(c=>c!==t.container);let a=i.regions[t.region];if(a.splice(Math.max(0,Math.min(t.index,a.length)),0,t.container),t.container==="navigation"&&r==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}n.push(`${Sr(t.container)} moved to ${Wn[t.region]}`);break}case"size":{let a={...i.sizes??{}};t.size&&Object.keys(t.size).length?a[t.container]=t.size:delete a[t.container],i.sizes=a;break}case"addBox":{let a=nc(i);if(!a)throw new Uo("A page holds 8 boxes at most");let l=i.regions[t.region];l.splice(Math.max(0,Math.min(t.index,l.length)),0,a),n.push(`A new box in ${Wn[t.region]}`);break}case"removeBox":{if(!Kt.some(p=>i.regions[p].includes(t.container)))throw new Uo("That box is not on the page");let a=e.parts.header?.part,l=a?Zt(a,Vo(t.container)):"",c=e.layout?.boxes[l];if(c&&fo(c).length)throw new Uo("Move its pieces out first");for(let p of Kt)i.regions[p]=i.regions[p].filter(d=>d!==t.container);i.sizes&&delete i.sizes[t.container],c&&delete e.layout.boxes[l];break}case"sideWidth":{let a={...i.sideWidth??{}};t.px===null?delete a[t.side]:a[t.side]=Math.round(t.px),i.sideWidth=a;break}}let s=Lr(i,r);if(s.length)throw new Uo(s[0]);Lf(e,o,i)}var cd=e=>e instanceof Uo;function Fi(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Jn(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function ba(e){let{r:t,g:o,b:n}=Fi(e);return .2126*Jn(t)+.7152*Jn(o)+.0722*Jn(n)}function ot(e,t){let o=ba(e),n=ba(t),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function Qn(e){let{r:t,g:o,b:n}=Fi(e),r=Jn(t),i=Jn(o),s=Jn(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,p=h=>h>.008856?Math.cbrt(h):7.787*h+16/116,d=p(a),u=p(l),m=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-m)}}function dd({r:e,g:t,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function bo(e,t,o){let n=Fi(e),r=Fi(t);return dd({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function er(e,t,o=4.5){let r=t.every(i=>ba(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=bo(e,r,i/100);if(t.every(a=>ot(s,a)>=o))return s}return r}function wn(e,t,o,n=4.5){for(let r=0;r<=100;r++){let i=bo(e,o,r/100);if(t.every(s=>ot(i,s)>=n))return i}return null}function Ni(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,i=r(o)*.95047,s=r(t),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,p,d]=l.map(u=>{let m=Math.max(0,Math.min(1,u));return 255*(m<=.0031308?12.92*m:1.055*m**(1/2.4)-.055)});return dd({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pd=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ud=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Bi=globalThis,Di=Bi.ShadowRoot&&(Bi.ShadyCSS===void 0||Bi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,wa=Symbol(),hd=new WeakMap,Pr=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==wa)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(Di&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=hd.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&hd.set(o,t))}return t}toString(){return this.cssText}},md=e=>new Pr(typeof e=="string"?e:e+"",void 0,wa),we=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[i+1],e[0]);return new Pr(o,e,wa)},fd=(e,t)=>{if(Di)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),r=Bi.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,e.appendChild(n)}},va=Di?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return md(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:$f,defineProperty:Af,getOwnPropertyDescriptor:Mf,getOwnPropertyNames:Tf,getOwnPropertySymbols:Rf,getPrototypeOf:_f}=Object,Hi=globalThis,gd=Hi.trustedTypes,Of=gd?gd.emptyScript:"",Pf=Hi.reactiveElementPolyfillSupport,Ir=(e,t)=>e,zr={toAttribute(e,t){switch(t){case Boolean:e=e?Of:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},Vi=(e,t)=>!$f(e,t),bd={attribute:!0,type:String,converter:zr,reflect:!1,useDefault:!1,hasChanged:Vi};Symbol.metadata??=Symbol("metadata"),Hi.litPropertyMetadata??=new WeakMap;var _o=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=bd){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(t,n,o);r!==void 0&&Af(this.prototype,t,r)}}static getPropertyDescriptor(t,o,n){let{get:r,set:i}=Mf(this.prototype,t)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??bd}static _$Ei(){if(this.hasOwnProperty(Ir("elementProperties")))return;let t=_f(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ir("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ir("properties"))){let o=this.properties,n=[...Tf(o),...Rf(o)];for(let r of n)this.createProperty(r,o[r])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let r of n)o.unshift(va(r))}else t!==void 0&&o.push(va(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return fd(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:zr).toAttribute(o,n.type);this._$Em=t,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(t,o){let n=this.constructor,r=n._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:zr;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,o,n,r=!1,i){if(t!==void 0){let s=this.constructor;if(r===!1&&(i=this[t]),n??=s.getPropertyOptions(t),!((n.hasChanged??Vi)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??o??this[t]),i!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};_o.elementStyles=[],_o.shadowRootOptions={mode:"open"},_o[Ir("elementProperties")]=new Map,_o[Ir("finalized")]=new Map,Pf?.({ReactiveElement:_o}),(Hi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var xa=globalThis,wd=e=>e,ji=xa.trustedTypes,vd=ji?ji.createPolicy("lit-html",{createHTML:e=>e}):void 0,ka="$lit$",Oo=`lit$${Math.random().toFixed(9).slice(2)}$`,Sa="?"+Oo,If=`<${Sa}>`,xn=document,Nr=()=>xn.createComment(""),Br=e=>e===null||typeof e!="object"&&typeof e!="function",Ca=Array.isArray,Ed=e=>Ca(e)||typeof e?.[Symbol.iterator]=="function",ya=`[ 	
\f\r]`,Fr=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,yd=/-->/g,xd=/>/g,vn=RegExp(`>|${ya}(?:([^\\s"'>=/]+)(${ya}*=${ya}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),kd=/'/g,Sd=/"/g,Ld=/^(?:script|style|textarea|title)$/i,Ea=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),ae=Ea(1),$d=Ea(2),Ad=Ea(3),vt=Symbol.for("lit-noChange"),je=Symbol.for("lit-nothing"),Cd=new WeakMap,yn=xn.createTreeWalker(xn,129);function Md(e,t){if(!Ca(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return vd!==void 0?vd.createHTML(t):t}var Td=(e,t)=>{let o=e.length-1,n=[],r,i=t===2?"<svg>":t===3?"<math>":"",s=Fr;for(let a=0;a<o;a++){let l=e[a],c,p,d=-1,u=0;for(;u<l.length&&(s.lastIndex=u,p=s.exec(l),p!==null);)u=s.lastIndex,s===Fr?p[1]==="!--"?s=yd:p[1]!==void 0?s=xd:p[2]!==void 0?(Ld.test(p[2])&&(r=RegExp("</"+p[2],"g")),s=vn):p[3]!==void 0&&(s=vn):s===vn?p[0]===">"?(s=r??Fr,d=-1):p[1]===void 0?d=-2:(d=s.lastIndex-p[2].length,c=p[1],s=p[3]===void 0?vn:p[3]==='"'?Sd:kd):s===Sd||s===kd?s=vn:s===yd||s===xd?s=Fr:(s=vn,r=void 0);let m=s===vn&&e[a+1].startsWith("/>")?" ":"";i+=s===Fr?l+If:d>=0?(n.push(c),l.slice(0,d)+ka+l.slice(d)+Oo+m):l+Oo+(d===-2?a:m)}return[Md(e,i+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Dr=class e{constructor({strings:t,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=t.length-1,l=this.parts,[c,p]=Td(t,o);if(this.el=e.createElement(c,n),yn.currentNode=this.el.content,o===2||o===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=yn.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let d of r.getAttributeNames())if(d.endsWith(ka)){let u=p[s++],m=r.getAttribute(d).split(Oo),h=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:h[2],strings:m,ctor:h[1]==="."?Ui:h[1]==="?"?Gi:h[1]==="@"?qi:Sn}),r.removeAttribute(d)}else d.startsWith(Oo)&&(l.push({type:6,index:i}),r.removeAttribute(d));if(Ld.test(r.tagName)){let d=r.textContent.split(Oo),u=d.length-1;if(u>0){r.textContent=ji?ji.emptyScript:"";for(let m=0;m<u;m++)r.append(d[m],Nr()),yn.nextNode(),l.push({type:2,index:++i});r.append(d[u],Nr())}}}else if(r.nodeType===8)if(r.data===Sa)l.push({type:2,index:i});else{let d=-1;for(;(d=r.data.indexOf(Oo,d+1))!==-1;)l.push({type:7,index:i}),d+=Oo.length-1}i++}}static createElement(t,o){let n=xn.createElement("template");return n.innerHTML=t,n}};function kn(e,t,o=e,n){if(t===vt)return t;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=Br(t)?void 0:t._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(e),r._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(t=kn(e,r._$AS(e,t.values),r,n)),t}var Wi=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,r=(t?.creationScope??xn).importNode(o,!0);yn.currentNode=r;let i=yn.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new tr(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new Xi(i,this,t)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=yn.nextNode(),s++)}return yn.currentNode=xn,r}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},tr=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,r){this.type=2,this._$AH=je,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=kn(this,t,o),Br(t)?t===je||t==null||t===""?(this._$AH!==je&&this._$AR(),this._$AH=je):t!==this._$AH&&t!==vt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ed(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==je&&Br(this._$AH)?this._$AA.nextSibling.data=t:this.T(xn.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,r=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Dr.createElement(Md(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new Wi(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(t){let o=Cd.get(t.strings);return o===void 0&&Cd.set(t.strings,o=new Dr(t)),o}k(t){Ca(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of t)r===o.length?o.push(n=new e(this.O(Nr()),this.O(Nr()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=wd(t).nextSibling;wd(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Sn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,r,i){this.type=1,this._$AH=je,this._$AN=void 0,this.element=t,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=je}_$AI(t,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)t=kn(this,t,o,0),s=!Br(t)||t!==this._$AH&&t!==vt,s&&(this._$AH=t);else{let a=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=kn(this,a[n+l],o,l),c===vt&&(c=this._$AH[l]),s||=!Br(c)||c!==this._$AH[l],c===je?t=je:t!==je&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(t)}j(t){t===je?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ui=class extends Sn{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===je?void 0:t}},Gi=class extends Sn{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==je)}},qi=class extends Sn{constructor(t,o,n,r,i){super(t,o,n,r,i),this.type=5}_$AI(t,o=this){if((t=kn(this,t,o,0)??je)===vt)return;let n=this._$AH,r=t===je&&n!==je||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==je&&(n===je||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Xi=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){kn(this,t)}},Rd={M:ka,P:Oo,A:Sa,C:1,L:Td,R:Wi,D:Ed,V:kn,I:tr,H:Sn,N:Gi,U:qi,B:Ui,F:Xi},zf=xa.litHtmlPolyfillSupport;zf?.(Dr,tr),(xa.litHtmlVersions??=[]).push("3.3.3");var _d=(e,t,o)=>{let n=o?.renderBefore??t,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new tr(t.insertBefore(Nr(),i),i,void 0,o??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var La=globalThis,Go=class extends _o{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=_d(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return vt}};Go._$litElement$=!0,Go.finalized=!0,La.litElementHydrateSupport?.({LitElement:Go});var Ff=La.litElementPolyfillSupport;Ff?.({LitElement:Go});(La.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Od=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Nf(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Cn(e,t,o="vertical",n="smooth"){let r=Nf(e,t),i=r.top+t.scrollTop,s=r.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?t.scrollTo({left:s,behavior:n}):s+e.clientWidth>l&&t.scrollTo({left:s-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?t.scrollTo({top:i,behavior:n}):i+e.clientHeight>p&&t.scrollTo({top:i-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ye(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,r)=>{let{update:i}=n,s=Array.isArray(e)?e:[e];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let p=a.get(c),d=this[c];p!==d&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](p,d)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bf=Object.defineProperty,Df=Object.getOwnPropertyDescriptor,Pd=e=>{throw TypeError(e)},g=(e,t,o,n)=>{for(var r=n>1?void 0:n?Df(t,o):t,i=e.length-1,s;i>=0;i--)(s=e[i])&&(r=(n?s(t,o,r):s(r))||r);return n&&r&&Bf(t,o,r),r},Id=(e,t,o)=>t.has(e)||Pd("Cannot "+o),zd=(e,t,o)=>(Id(e,t,"read from private field"),o?o.call(e):t.get(e)),Fd=(e,t,o)=>t.has(e)?Pd("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),Nd=(e,t,o,n)=>(Id(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Pe=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Hf={attribute:!0,type:String,converter:zr,reflect:!1,hasChanged:Vi},Vf=(e=Hf,t,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),i.set(o.name,e),n==="accessor"){let{name:s}=o;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(s,l,e,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,e,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];t.call(this,a),this.requestUpdate(s,l,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function S(e){return(t,o)=>typeof o=="object"?Vf(e,t,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function nt(e){return S({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var En=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function be(e,t){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(e)??null;if(t){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return En(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return En(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jf=we`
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
`,Wf=/;\s+$/;function Uf(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Bd(e){let{property:t,value:o,element:n}=e;if(o){let r=n.getAttribute("style")||"";r&&(r.match(Wf)||(r+=";"),r+=" ");let i=`${t}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var Ki,We=class extends Go{constructor(){super(),Fd(this,Ki,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[jf,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){zd(this,Ki)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Nd(this,Ki,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=Bd({property:Uf(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=Bd({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};Ki=new WeakMap;g([S()],We.prototype,"dir",2);g([S()],We.prototype,"lang",2);g([S({type:Boolean,reflect:!0,attribute:"did-ssr"})],We.prototype,"didSSR",2);var $a=new Set,or=new Map,Po,Aa="ltr",Ma="en",Dd=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Dd){let e=new MutationObserver(Hd);Aa=document.documentElement.dir||"ltr",Ma=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Hr(...e){e.map(t=>{let o=t.$code.toLowerCase();or.has(o)?or.set(o,Object.assign(Object.assign({},or.get(o)),t)):or.set(o,t),Po||(Po=t)}),Hd()}function Hd(){Dd&&(Aa=document.documentElement.dir||"ltr",Ma=document.documentElement.lang||navigator.language),[...$a.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Yi=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){$a.add(this.host)}hostDisconnected(){$a.delete(this.host)}dir(){return`${this.host.dir||Aa}`.toLowerCase()}lang(){let t=`${this.host.lang||Ma}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return Po?Po.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=or.get(`${i}-${s}`),l=or.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(t,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[t]||i&&i[t]||o.includeFallback&&Po&&Po[t])}term(t,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[t])i=n[t];else if(r&&r[t])i=r[t];else if(Po&&Po[t])i=Po[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof i=="function"?i(...o):i}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vd={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Hr(Vd);var jd=Vd;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var at=class extends Yi{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Hr(jd);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Vt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},qo=e=>(...t)=>({_$litDirective$:e,values:t}),wo=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ue=qo(class extends wo{constructor(e){if(super(e),e.type!==Vt.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let r=!!t[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return vt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dt=class extends We{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new at(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Cn(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")s=this.focusableTabs[0];else if(e.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&Cn(s,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,r=e+n;for(;e<this.tabs.length;){if(o=this.tabs[r]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&Cn(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new pd({name:o.panel})),this.dispatchEvent(new ud({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ae`
      <div
        part="base tab-group"
        class=${Ue({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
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
    `}};Dt.css=Od;g([be(".tab-group")],Dt.prototype,"tabGroup",2);g([be(".body slot")],Dt.prototype,"defaultSlot",2);g([be(".nav")],Dt.prototype,"nav",2);g([nt()],Dt.prototype,"hasScrollControls",2);g([S({reflect:!0})],Dt.prototype,"active",2);g([S()],Dt.prototype,"placement",2);g([S()],Dt.prototype,"activation",2);g([S({attribute:"without-scroll-controls",type:Boolean})],Dt.prototype,"withoutScrollControls",2);g([ye("active")],Dt.prototype,"updateActiveTab",1);g([ye("withoutScrollControls",{waitUntilFirstUpdate:!0})],Dt.prototype,"updateScrollControls",1);Dt=g([Pe("wa-tab-group")],Dt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wd=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gf=0,Xo=class extends We{constructor(){super(...arguments),this.attrId=++Gf,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return ae`
      <div
        part="base tab-panel"
        class=${Ue({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Xo.css=Wd;g([S({reflect:!0})],Xo.prototype,"name",2);g([S({type:Boolean,reflect:!0})],Xo.prototype,"active",2);g([S({reflect:!0})],Xo.prototype,"role",2);g([ye("active")],Xo.prototype,"handleActiveChange",1);Xo=g([Pe("wa-tab-panel")],Xo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ud=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qf=0,jt=class extends We{constructor(){super(...arguments),this.attrId=++qf,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,ae`
      <div
        part="base tab"
        class=${Ue({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};jt.css=Ud;g([be(".tab")],jt.prototype,"tab",2);g([S({reflect:!0})],jt.prototype,"panel",2);g([S({type:Boolean,reflect:!0})],jt.prototype,"active",2);g([S({type:Boolean,reflect:!0})],jt.prototype,"disabled",2);g([S({type:Number,reflect:!0})],jt.prototype,"tabIndex",2);g([S({reflect:!0})],jt.prototype,"slot",2);g([S({reflect:!0})],jt.prototype,"role",2);g([ye("active")],jt.prototype,"handleActiveChange",1);g([ye("disabled")],jt.prototype,"handleDisabledChange",1);jt=g([Pe("wa-tab")],jt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zi=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let r in t.validity){if(r==="valid")continue;let i=r;t.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ji=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xf=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),dt=class extends We{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Ji))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Xf()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of e){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};dt.formAssociated=!0;g([S({reflect:!0})],dt.prototype,"name",2);g([S({type:Boolean})],dt.prototype,"disabled",2);g([S({state:!0,attribute:!1})],dt.prototype,"valueHasChanged",2);g([S({state:!0,attribute:!1})],dt.prototype,"hasInteracted",2);g([S({attribute:"custom-error",reflect:!0})],dt.prototype,"customError",2);g([S({attribute:!1,state:!0,type:Object})],dt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gd={small:"s",medium:"m",large:"l"},qd=new Set;function vo(e,t){t in Gd&&!qd.has(`${e}:${t}`)&&(qd.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Gd[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ko=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yo=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xd=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qi=we`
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
 */var _t=e=>e??je;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Yd=Symbol.for(""),Kf=e=>{if(e?.r===Yd)return e?._$litStatic$};var Ta=(e,...t)=>({_$litStatic$:t.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Yd}),Kd=new Map,Ra=e=>(t,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,p=!1;for(;c<n;){for(l=t[c];c<n&&(i=o[c],(r=Kf(i))!==void 0);)l+=r+t[++c],p=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(t[n]),p){let d=s.join("$$lit$$");(t=Kd.get(d))===void 0&&(s.raw=s,Kd.set(d,t=s)),o=a}return e(t,...o)},es=Ra(ae),V3=Ra($d),j3=Ra(Ad);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ce=class extends dt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Ko(this,"[default]","start","end"),this.localize=new at(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Zi()]}handleSizeChange(){vo(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),e.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===e&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Ji)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,r=!1;[...e].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,t||(t=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?Ta`a`:Ta`button`;return es`
      <${t}
        part="base button"
        class=${Ue({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${_t(e?void 0:this.disabled)}
        type=${_t(e?void 0:this.type)}
        title=${this.title}
        name=${_t(e?void 0:this.name)}
        value=${_t(e?void 0:this.value)}
        href=${_t(e?this.href:void 0)}
        target=${_t(e?this.target:void 0)}
        download=${_t(e?this.download:void 0)}
        rel=${_t(e&&this.rel?this.rel:void 0)}
        role=${_t(e?void 0:"button")}
        aria-disabled=${_t(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?es`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?es`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Ce.shadowRootOptions={...dt.shadowRootOptions,delegatesFocus:!0};Ce.css=[Xd,Qi,yo];g([be(".button")],Ce.prototype,"button",2);g([be("slot:not([name])")],Ce.prototype,"labelSlot",2);g([nt()],Ce.prototype,"invalid",2);g([nt()],Ce.prototype,"isIconButton",2);g([S()],Ce.prototype,"title",2);g([S({reflect:!0})],Ce.prototype,"variant",2);g([S({reflect:!0})],Ce.prototype,"appearance",2);g([S({reflect:!0})],Ce.prototype,"size",2);g([ye("size")],Ce.prototype,"handleSizeChange",1);g([S({attribute:"with-caret",type:Boolean,reflect:!0})],Ce.prototype,"withCaret",2);g([S({attribute:"with-start",type:Boolean})],Ce.prototype,"withStart",2);g([S({attribute:"with-end",type:Boolean})],Ce.prototype,"withEnd",2);g([S({type:Boolean})],Ce.prototype,"disabled",2);g([S({type:Boolean,reflect:!0})],Ce.prototype,"loading",2);g([S({type:Boolean,reflect:!0})],Ce.prototype,"pill",2);g([S()],Ce.prototype,"type",2);g([S({reflect:!0})],Ce.prototype,"name",2);g([S({reflect:!0})],Ce.prototype,"value",2);g([S({reflect:!0})],Ce.prototype,"href",2);g([S()],Ce.prototype,"target",2);g([S()],Ce.prototype,"rel",2);g([S()],Ce.prototype,"download",2);g([S({attribute:"formaction"})],Ce.prototype,"formAction",2);g([S({attribute:"formenctype"})],Ce.prototype,"formEnctype",2);g([S({attribute:"formmethod"})],Ce.prototype,"formMethod",2);g([S({attribute:"formnovalidate",type:Boolean})],Ce.prototype,"formNoValidate",2);g([S({attribute:"formtarget"})],Ce.prototype,"formTarget",2);g([ye("disabled",{waitUntilFirstUpdate:!0})],Ce.prototype,"handleDisabledChange",1);g([ye("href")],Ce.prototype,"handleHrefChange",1);g([ye("loading",{waitUntilFirstUpdate:!0})],Ce.prototype,"handleLoadingChange",1);Ce=g([Pe("wa-button")],Ce);Ce.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zd=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _a=class extends We{constructor(){super(...arguments),this.localize=new at(this)}render(){return ae`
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
    `}};_a.css=Zd;_a=g([Pe("wa-spinner")],_a);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jd=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qd=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ep=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oa="",Pa="";function Yo(){return Oa||(Oa=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Oa}function Vr(){return Pa||(Pa=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Pa}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yf="",Ia="";function tp(){return Yf.replace(/\/$/,"")}function Zf(e){Ia=e}function op(){if(!Ia){let e=document.querySelector("[data-fa-kit-code]");e&&Zf(e.getAttribute("data-fa-kit-code")||"")}return Ia}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var np="7.3.0";function za(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function Jf(e,t,o){let n=za(e,t,o),r=tp();if(r)return`${r}/${n}/${e}.svg`;let i=op();return i.length>0?`https://ka-p.fontawesome.com/releases/v${np}/svgs/${n}/${e}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${np}/svgs/${n}/${e}.svg`}var Qf={name:"default",resolver:(e,t,o)=>Jf(e,t||Yo(),o||Vr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||Yo(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...e.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),t.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},rp=Qf;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ip={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function e0(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var jr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},sp=new Map,t0={name:"system",resolver:(e,t="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[e]??(jr[o]??jr.solid)[e]??jr.regular[e]??jr.regular["circle-question"];return l?e0(l):""},r=za(e,Yo(),Vr()),i=ip[r];if(!i)return n();let s=sp.get(r);return s||(s=i().then(a=>a.default,()=>{}),sp.set(r,s)),s.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Wr=t0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ts=[rp,Wr],Fa=new Set;function Na(e){Fa.add(e)}function Ba(e){Fa.delete(e)}function Ur(e){return ts.find(t=>t.name===e)}function os(e,t){ap(e),ts.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),Fa.forEach(o=>{o.library===e&&o.setIcon()})}function ap(e){ts=ts.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Vv}=Rd;var lp=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var cp=e=>e.strings===void 0;var o0={},dp=(e,t=o0)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gr=Symbol(),ns=Symbol(),Da,Ha=new Map,pt=class extends We{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=ae`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?Gr:ns}catch{return ns}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Gr;Da||(Da=new DOMParser);let s=Da.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Gr}catch{return Gr}}}connectedCallback(){super.connectedCallback(),Na(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Ba(this)}async getIconSource(){let e=Ur(this.library),t=this.family||Yo();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?Ur(this.library):void 0;if(!e){this.svg=null;return}let n=Ha.get(e);n||(n=this.resolveIcon(e,o),Ha.set(e,n));let r=await n;r===ns&&Ha.delete(e);let i=await this.getIconSource();if(e===i.url){if(lp(r)){this.svg=r;return}switch(r){case ns:case Gr:this.svg=null,this.dispatchEvent(new Jd);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Qd)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Ur(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:ae`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};pt.css=ep;g([nt()],pt.prototype,"svg",2);g([S({reflect:!0})],pt.prototype,"name",2);g([S({reflect:!0})],pt.prototype,"family",2);g([S({reflect:!0})],pt.prototype,"variant",2);g([S({reflect:!0})],pt.prototype,"canvas",2);g([S({attribute:"auto-width",type:Boolean,reflect:!0})],pt.prototype,"autoWidth",2);g([S({attribute:"swap-opacity",type:Boolean,reflect:!0})],pt.prototype,"swapOpacity",2);g([S()],pt.prototype,"src",2);g([S()],pt.prototype,"label",2);g([S({reflect:!0})],pt.prototype,"library",2);g([S({type:Number,reflect:!0})],pt.prototype,"rotate",2);g([S({type:String,reflect:!0})],pt.prototype,"flip",2);g([S({type:String,reflect:!0})],pt.prototype,"animation",2);g([ye("label")],pt.prototype,"handleLabelChange",1);g([ye(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],pt.prototype,"setIcon",1);pt=g([Pe("wa-icon")],pt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pp=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var up=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hp=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nr=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rr=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ir=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sr=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ar=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ln=[];function rs(e){lr(e),Ln.push(e)}function lr(e){for(let t=Ln.length-1;t>=0;t--)if(Ln[t]===e){Ln.splice(t,1);break}}function is(e){return Ln.length>0&&Ln[Ln.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Io(e,t){return new Promise(o=>{function n(r){r.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Va(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function cr(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function ja(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var qr=class extends wo{constructor(t){if(super(t),this.it=je,t.type!==Vt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===je||t==null)return this._t=void 0,this.it=t;if(t===vt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};qr.directiveName="unsafeHTML",qr.resultType=1;var mp=qo(qr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ee=class extends dt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Ko(this,"hint","label"),this.localize=new at(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>ae`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&is(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):e.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):e.key==="Home"?s=0:e.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(e.key?.length===1||e.key==="Backspace"){let r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[hp({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){vo(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),rs(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),lr(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new up),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Cn(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(t.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of t)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=t.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?mp(o):o:null}else if(t===this.maxOptionsVisible)return ae`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new rr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await cr(this.popup.popup,"show"),this.currentOption&&Cn(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new ar)}else{let e=new ir;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await cr(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new sr)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Io(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Io(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return ae`
      <div
        part="form-control"
        class=${Ue({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${Ue({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${Ue({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
          class=${Ue({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};Ee.css=[pp,nr,yo];g([be(".select")],Ee.prototype,"popup",2);g([be(".combobox")],Ee.prototype,"combobox",2);g([be(".display-input")],Ee.prototype,"displayInput",2);g([be(".value-input")],Ee.prototype,"valueInput",2);g([be(".listbox")],Ee.prototype,"listbox",2);g([nt()],Ee.prototype,"displayLabel",2);g([nt()],Ee.prototype,"currentOption",2);g([nt()],Ee.prototype,"selectedOptions",2);g([S({reflect:!0})],Ee.prototype,"name",2);g([S({attribute:!1})],Ee.prototype,"defaultValue",1);g([S({attribute:"value",reflect:!1})],Ee.prototype,"value",1);g([S({reflect:!0})],Ee.prototype,"size",2);g([ye("size")],Ee.prototype,"handleSizeChange",1);g([S()],Ee.prototype,"placeholder",2);g([S({type:Boolean,reflect:!0})],Ee.prototype,"multiple",2);g([S({attribute:"max-options-visible",type:Number})],Ee.prototype,"maxOptionsVisible",2);g([S({type:Boolean})],Ee.prototype,"disabled",2);g([S({attribute:"with-clear",type:Boolean})],Ee.prototype,"withClear",2);g([S({type:Boolean,reflect:!0})],Ee.prototype,"open",2);g([S({reflect:!0})],Ee.prototype,"appearance",2);g([S({type:Boolean,reflect:!0})],Ee.prototype,"pill",2);g([S()],Ee.prototype,"label",2);g([S({reflect:!0})],Ee.prototype,"placement",2);g([S({attribute:"hint"})],Ee.prototype,"hint",2);g([S({attribute:"with-label",type:Boolean})],Ee.prototype,"withLabel",2);g([S({attribute:"with-hint",type:Boolean})],Ee.prototype,"withHint",2);g([S({type:Boolean,reflect:!0})],Ee.prototype,"required",2);g([S({attribute:!1})],Ee.prototype,"getTag",2);g([ye("disabled",{waitUntilFirstUpdate:!0})],Ee.prototype,"handleDisabledChange",1);g([ye("value",{waitUntilFirstUpdate:!0})],Ee.prototype,"handleValueChange",1);g([ye("open",{waitUntilFirstUpdate:!0})],Ee.prototype,"handleOpenChange",1);Ee=g([Pe("wa-select")],Ee);Ee.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fp=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gp=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zo=class extends We{constructor(){super(...arguments),this.localize=new at(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){vo(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new fp)}render(){return ae`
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
    `}};zo.css=[gp,Qi,yo];g([S({reflect:!0})],zo.prototype,"variant",2);g([S({reflect:!0})],zo.prototype,"appearance",2);g([S({reflect:!0})],zo.prototype,"size",2);g([ye("size")],zo.prototype,"handleSizeChange",1);g([S({type:Boolean,reflect:!0})],zo.prototype,"pill",2);g([S({attribute:"with-remove",type:Boolean})],zo.prototype,"withRemove",2);zo=g([Pe("wa-tag")],zo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bp=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Xr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(r=>Xr(r,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return Xr(r,--t)}return t>-1?Xr(n,--t):n.textContent??""}return o.hasChildNodes()?Xr(o.childNodes,--t):""}var io=class extends We{constructor(){super(...arguments),this.localize=new at(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Xr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),je):ae`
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
    `}};io.css=bp;g([be(".label")],io.prototype,"defaultSlot",2);g([nt()],io.prototype,"current",2);g([S({reflect:!0})],io.prototype,"value",2);g([S({type:Boolean})],io.prototype,"disabled",2);g([S({type:Boolean,attribute:!1})],io.prototype,"selected",2);g([S({type:Boolean,attribute:"selected"})],io.prototype,"defaultSelected",2);g([S()],io.prototype,"label",1);io=g([Pe("wa-option")],io);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wp=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vp=we`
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
`;var xo=Math.min,so=Math.max,Yr=Math.round,Zr=Math.floor,ko=e=>({x:e,y:e}),n0={left:"right",right:"left",bottom:"top",top:"bottom"};function Wa(e,t,o){return so(e,xo(t,o))}function $n(e,t){return typeof e=="function"?e(t):e}function Zo(e){return e.split("-")[0]}function An(e){return e.split("-")[1]}function Ua(e){return e==="x"?"y":"x"}function as(e){return e==="y"?"height":"width"}function So(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function ls(e){return Ua(So(e))}function kp(e,t,o){o===void 0&&(o=!1);let n=An(e),r=ls(e),i=as(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Kr(s)),[s,Kr(s)]}function Sp(e){let t=Kr(e);return[ss(e),t,ss(t)]}function ss(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var yp=["left","right"],xp=["right","left"],r0=["top","bottom"],i0=["bottom","top"];function s0(e,t,o){switch(e){case"top":case"bottom":return o?t?xp:yp:t?yp:xp;case"left":case"right":return t?r0:i0;default:return[]}}function Cp(e,t,o,n){let r=An(e),i=s0(Zo(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(ss)))),i}function Kr(e){let t=Zo(e);return n0[t]+e.slice(t.length)}function a0(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Ga(e){return typeof e!="number"?a0(e):{top:e,right:e,bottom:e,left:e}}function Mn(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}function Ep(e,t,o){let{reference:n,floating:r}=e,i=So(t),s=ls(t),a=as(s),l=Zo(t),c=i==="y",p=n.x+n.width/2-r.width/2,d=n.y+n.height/2-r.height/2,u=n[a]/2-r[a]/2,m;switch(l){case"top":m={x:p,y:n.y-r.height};break;case"bottom":m={x:p,y:n.y+n.height};break;case"right":m={x:n.x+n.width,y:d};break;case"left":m={x:n.x-r.width,y:d};break;default:m={x:n.x,y:n.y}}let h=An(t);return h&&(m[s]+=u*(h==="end"?1:-1)*(o&&c?-1:1)),m}async function Lp(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:m=0}=$n(t,e),h=Ga(m),y=a[u?d==="floating"?"reference":"floating":d],b=Mn(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(y)))==null||o?y:y.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),x=d==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,v=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),w=await(i.isElement==null?void 0:i.isElement(v))&&await(i.getScale==null?void 0:i.getScale(v))||{x:1,y:1},R=Mn(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:x,offsetParent:v,strategy:l}):x);return{top:(b.top-R.top+h.top)/w.y,bottom:(R.bottom-b.bottom+h.bottom)/w.y,left:(b.left-R.left+h.left)/w.x,right:(R.right-b.right+h.right)/w.x}}var l0=50,$p=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:Lp},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:d}=Ep(c,n,l),u=n,m=0,h={};for(let f=0;f<i.length;f++){let y=i[f];if(!y)continue;let{name:b,fn:x}=y,{x:v,y:w,data:R,reset:D}=await x({x:p,y:d,initialPlacement:n,placement:u,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});p=v??p,d=w??d,h[b]={...h[b],...R},D&&m<l0&&(m++,typeof D=="object"&&(D.placement&&(u=D.placement),D.rects&&(c=D.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):D.rects),{x:p,y:d}=Ep(c,u,l)),f=-1)}return{x:p,y:d,placement:u,strategy:r,middlewareData:h}},Ap=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:p=0}=$n(e,t)||{};if(c==null)return{};let d=Ga(p),u={x:o,y:n},m=ls(r),h=as(m),f=await s.getDimensions(c),y=m==="y",b=y?"top":"left",x=y?"bottom":"right",v=y?"clientHeight":"clientWidth",w=i.reference[h]+i.reference[m]-u[m]-i.floating[h],R=u[m]-i.reference[m],D=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),U=D?D[v]:0;(!U||!await(s.isElement==null?void 0:s.isElement(D)))&&(U=a.floating[v]||i.floating[h]);let z=w/2-R/2,G=U/2-f[h]/2-1,Y=xo(d[b],G),ve=xo(d[x],G),Se=U-f[h]-ve,se=U/2-f[h]/2+z,he=Wa(Y,se,Se),De=!l.arrow&&An(r)!=null&&se!==he&&i.reference[h]/2-(se<Y?Y:ve)-f[h]/2<0,xt=De?se<Y?se-Y:se-Se:0;return{[m]:u[m]+xt,data:{[m]:he,centerOffset:se-he-xt,...De&&{alignmentOffset:xt}},reset:De}}});var Mp=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:f=!0,...y}=$n(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let b=Zo(r),x=So(a),v=Zo(a)===a,w=await(l.isRTL==null?void 0:l.isRTL(c.floating)),R=u||(v||!f?[Kr(a)]:Sp(a)),D=h!=="none";!u&&D&&R.push(...Cp(a,f,h,w));let U=[a,...R],z=await l.detectOverflow(t,y),G=[],Y=((n=i.flip)==null?void 0:n.overflows)||[];if(p&&G.push(z[b]),d){let he=kp(r,s,w);G.push(z[he[0]],z[he[1]])}if(Y=[...Y,{placement:r,overflows:G}],!G.every(he=>he<=0)){var ve,Se;let he=(((ve=i.flip)==null?void 0:ve.index)||0)+1,De=U[he];if(De&&(!(d==="alignment"?x!==So(De):!1)||Y.every(T=>So(T.placement)===x?T.overflows[0]>0:!0)))return{data:{index:he,overflows:Y},reset:{placement:De}};let xt=(Se=Y.filter(Me=>Me.overflows[0]<=0).sort((Me,T)=>Me.overflows[1]-T.overflows[1])[0])==null?void 0:Se.placement;if(!xt)switch(m){case"bestFit":{var se;let Me=(se=Y.filter(T=>{if(D){let F=So(T.placement);return F===x||F==="y"}return!0}).map(T=>[T.placement,T.overflows.filter(F=>F>0).reduce((F,Z)=>F+Z,0)]).sort((T,F)=>T[1]-F[1])[0])==null?void 0:se[0];Me&&(xt=Me);break}case"initialPlacement":xt=a;break}if(r!==xt)return{reset:{placement:xt}}}return{}}}};var c0=new Set(["left","top"]);async function d0(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Zo(o),a=An(o),l=So(o)==="y",c=c0.has(s)?-1:1,p=i&&l?-1:1,d=$n(t,e),{mainAxis:u,crossAxis:m,alignmentAxis:h}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof h=="number"&&(m=a==="end"?h*-1:h),l?{x:m*p,y:u*c}:{x:u*c,y:m*p}}var Tp=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await d0(t,e);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Rp=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:x=>{let{x:v,y:w}=x;return{x:v,y:w}}},...c}=$n(e,t),p={x:o,y:n},d=await i.detectOverflow(t,c),u=So(r),m=Ua(u),h=p[m],f=p[u],y=(x,v)=>Wa(v+d[x==="y"?"top":"left"],v,v-d[x==="y"?"bottom":"right"]);s&&(h=y(m,h)),a&&(f=y(u,f));let b=l.fn({...t,[m]:h,[u]:f});return{...b,data:{x:b.x-o,y:b.y-n,enabled:{[m]:s,[u]:a}}}}}};var _p=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...a}=$n(e,t),l=await r.detectOverflow(t,a),c=Zo(o),p=An(o),d=So(o)==="y",{width:u,height:m}=n.floating,h,f;c==="top"||c==="bottom"?(h=c,f=p===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(f=c,h=p==="end"?"top":"bottom");let y=m-l.top-l.bottom,b=u-l.left-l.right,x=xo(m-l[h],y),v=xo(u-l[f],b),w=t.middlewareData.shift,R=!w,D=x,U=v;w!=null&&w.enabled.x&&(U=b),w!=null&&w.enabled.y&&(D=y),R&&!p&&(d?U=u-2*so(l.left,l.right):D=m-2*so(l.top,l.bottom)),await s({...t,availableWidth:U,availableHeight:D});let z=await r.getDimensions(i.floating);return u!==z.width||m!==z.height?{reset:{rects:!0}}:{}}}};function cs(){return typeof window<"u"}function Rn(e){return Pp(e)?(e.nodeName||"").toLowerCase():"#document"}function Ot(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Co(e){var t;return(t=(Pp(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Pp(e){return cs()?e instanceof Node||e instanceof Ot(e).Node:!1}function ao(e){return cs()?e instanceof Element||e instanceof Ot(e).Element:!1}function No(e){return cs()?e instanceof HTMLElement||e instanceof Ot(e).HTMLElement:!1}function Op(e){return!cs()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Ot(e).ShadowRoot}function Jr(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=lo(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function Ip(e){return/^(table|td|th)$/.test(Rn(e))}function Qr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var p0=/transform|translate|scale|rotate|perspective|filter/,u0=/paint|layout|strict|content/,Tn=e=>!!e&&e!=="none",qa;function dr(e){let t=ao(e)?lo(e):e;return Tn(t.transform)||Tn(t.translate)||Tn(t.scale)||Tn(t.rotate)||Tn(t.perspective)||!ds()&&(Tn(t.backdropFilter)||Tn(t.filter))||p0.test(t.willChange||"")||u0.test(t.contain||"")}function zp(e){let t=Jo(e);for(;No(t)&&!pr(t);){if(dr(t))return t;if(Qr(t))return null;t=Jo(t)}return null}function ds(){return qa==null&&(qa=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),qa}function pr(e){return/^(html|body|#document)$/.test(Rn(e))}function lo(e){return Ot(e).getComputedStyle(e)}function ei(e){return ao(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Jo(e){if(Rn(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Op(e)&&e.host||Co(e);return Op(t)?t.host:t}function Fp(e){let t=Jo(e);return pr(t)?(e.ownerDocument||e).body:No(t)&&Jr(t)?t:Fp(t)}function Fo(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=Fp(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Ot(r);if(i){let a=ps(s);return t.concat(s,s.visualViewport||[],Jr(r)?r:[],a&&o?Fo(a):[])}else return t.concat(r,Fo(r,[],o))}function ps(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Dp(e){let t=lo(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=No(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,a=Yr(o)!==i||Yr(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function Ka(e){return ao(e)?e:e.contextElement}function ur(e){let t=Ka(e);if(!No(t))return ko(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=Dp(t),s=(i?Yr(o.width):o.width)/n,a=(i?Yr(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var h0=ko(0);function Hp(e){let t=Ot(e);return!ds()||!t.visualViewport?h0:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function m0(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Ot(e)}function _n(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Ka(e),s=ko(1);t&&(n?ao(n)&&(s=ur(n)):s=ur(e));let a=m0(i,o,n)?Hp(i):ko(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,p=r.width/s.x,d=r.height/s.y;if(i&&n){let u=Ot(i),m=ao(n)?Ot(n):n,h=u,f=ps(h);for(;f&&m!==h;){let y=ur(f),b=f.getBoundingClientRect(),x=lo(f),v=b.left+(f.clientLeft+parseFloat(x.paddingLeft))*y.x,w=b.top+(f.clientTop+parseFloat(x.paddingTop))*y.y;l*=y.x,c*=y.y,p*=y.x,d*=y.y,l+=v,c+=w,h=Ot(f),f=ps(h)}}return Mn({width:p,height:d,x:l,y:c})}function us(e,t){let o=ei(e).scrollLeft;return t?t.left+o:_n(Co(e)).left+o}function Vp(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-us(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function f0(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=Co(n),a=t?Qr(t.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=ko(1),p=ko(0),d=No(n);if((d||!i)&&((Rn(n)!=="body"||Jr(s))&&(l=ei(n)),d)){let m=_n(n);c=ur(n),p.x=m.x+n.clientLeft,p.y=m.y+n.clientTop}let u=s&&!d&&!i?Vp(s,l):ko(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+p.x+u.x,y:o.y*c.y-l.scrollTop*c.y+p.y+u.y}}function g0(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function b0(e){let t=ei(e),o=e.ownerDocument.body,n=so(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=so(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+us(e),s=-t.scrollTop;return lo(o).direction==="rtl"&&(i+=so(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var w0=25;function v0(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Ot(e),i=Co(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,p=0;if(s){let u=!ds()||t==="fixed";n?u||(c=-s.offsetLeft,p=-s.offsetTop):(a=s.width,l=s.height,u&&(c=s.offsetLeft,p=s.offsetTop))}if(us(i)<=0){let u=i.ownerDocument,m=u.body,h=getComputedStyle(m),f=u.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,y=Math.abs(i.clientWidth-m.clientWidth-f),b=getComputedStyle(i).scrollbarGutter==="stable both-edges"?y/2:y;b<=w0&&(a-=b)}return{width:a,height:l,x:c,y:p}}function y0(e,t){let o=_n(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=ur(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function Np(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=v0(e,o,t);else if(t==="document")n=b0(Co(e));else if(ao(t))n=y0(t,o);else{let r=Hp(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Mn(n)}function x0(e,t){let o=t.get(e);if(o)return o;let n=Fo(e,[],!1).filter(a=>ao(a)&&Rn(a)!=="body"),r=null,i=lo(e).position==="fixed",s=i?Jo(e):e;for(;ao(s)&&!pr(s);){let a=lo(s),l=dr(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(d=>d!==s):r=a,s=Jo(s)}return t.set(e,n),n}function k0(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Qr(t)?[]:x0(t,this._c):[].concat(o),n],a=Np(t,s[0],r),l=a.top,c=a.right,p=a.bottom,d=a.left;for(let u=1;u<s.length;u++){let m=Np(t,s[u],r);l=so(m.top,l),c=xo(m.right,c),p=xo(m.bottom,p),d=so(m.left,d)}return{width:c-d,height:p-l,x:d,y:l}}function S0(e){let{width:t,height:o}=Dp(e);return{width:t,height:o}}function C0(e,t,o){let n=No(t),r=Co(t),i=o==="fixed",s=_n(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=ko(0);if((n||!i)&&((Rn(t)!=="body"||Jr(r))&&(a=ei(t)),n)){let u=_n(t,!0,i,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!n&&r&&(l.x=us(r));let c=r&&!n&&!i?Vp(r,a):ko(0),p=s.left+a.scrollLeft-l.x-c.x,d=s.top+a.scrollTop-l.y-c.y;return{x:p,y:d,width:s.width,height:s.height}}function Xa(e){return lo(e).position==="static"}function Bp(e,t){if(!No(e)||lo(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Co(e)===o&&(o=o.ownerDocument.body),o}function jp(e,t){let o=Ot(e);if(Qr(e))return o;if(!No(e)){let r=Jo(e);for(;r&&!pr(r);){if(ao(r)&&!Xa(r))return r;r=Jo(r)}return o}let n=Bp(e,t);for(;n&&Ip(n)&&Xa(n);)n=Bp(n,t);return n&&pr(n)&&Xa(n)&&!dr(n)?o:n||zp(e)||o}var E0=async function(e){let t=this.getOffsetParent||jp,o=this.getDimensions,n=await o(e.floating);return{reference:C0(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function L0(e){return lo(e).direction==="rtl"}var ti={convertOffsetParentRelativeRectToViewportRelativeRect:f0,getDocumentElement:Co,getClippingRect:k0,getOffsetParent:jp,getElementRects:E0,getClientRects:g0,getDimensions:S0,getScale:ur,isElement:ao,isRTL:L0};function Wp(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function $0(e,t,o){let n=null,r,i=Co(e);function s(){var p;clearTimeout(r),(p=n)==null||p.disconnect(),n=null}function a(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),s();let u=e.getBoundingClientRect(),{left:m,top:h,width:f,height:y}=u;if(p||t(),!f||!y)return;let b=Zr(h),x=Zr(i.clientWidth-(m+f)),v=Zr(i.clientHeight-(h+y)),w=Zr(m),D={rootMargin:-b+"px "+-x+"px "+-v+"px "+-w+"px",threshold:so(0,xo(1,d))||1},U=!0;function z(G){let Y=G[0].intersectionRatio;if(!Wp(u,e.getBoundingClientRect()))return a();if(Y!==d){if(!U)return a();Y?a(!1,Y):r=setTimeout(()=>{a(!1,1e-7)},1e3)}U=!1}try{n=new IntersectionObserver(z,{...D,root:i.ownerDocument})}catch{n=new IntersectionObserver(z,D)}n.observe(e)}let l=Ot(e),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function Up(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=Ka(e),p=r||i?[...c?Fo(c):[],...t?Fo(t):[]]:[];p.forEach(b=>{r&&b.addEventListener("scroll",o),i&&b.addEventListener("resize",o)});let d=c&&a?$0(c,o,i):null,u=-1,m=null;s&&(m=new ResizeObserver(b=>{let[x]=b;x&&x.target===c&&m&&t&&(m.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var v;(v=m)==null||v.observe(t)})),o()}),c&&!l&&m.observe(c),t&&m.observe(t));let h,f=l?_n(e):null;l&&y();function y(){let b=_n(e);f&&!Wp(f,b)&&o(),f=b,h=requestAnimationFrame(y)}return o(),()=>{var b;p.forEach(x=>{r&&x.removeEventListener("scroll",o),i&&x.removeEventListener("resize",o)}),d?.(),(b=m)==null||b.disconnect(),m=null,l&&cancelAnimationFrame(h)}}var Gp=Tp;var qp=Rp,Xp=Mp,Ya=_p;var Kp=Ap;var Yp=(e,t,o)=>{let n=new Map,r=o??{},i={...ti,...r.platform,_c:n};return $p(e,t,{...r,platform:i})};function Zp(e){return A0(e)}function Za(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function A0(e){for(let t=e;t;t=Za(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Za(e);t;t=Za(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||dr(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Jp(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var M0=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Ie=class extends We{constructor(){super(...arguments),this.localize=new at(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,p=0;o?e.top<t.top?(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,p=t.top):(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,p=e.top):e.left<t.left?(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,p=t.bottom):(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=M0,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Jp(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Up(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[Gp({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Ya({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Jp(this.anchor)&&this.boundary==="scroll"&&(t=Fo(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(Xp({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(qp({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Ya({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(Kp({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>ti.getOffsetParent(n,Zp):ti.getOffsetParent;Yp(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...ti,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,p=i.arrow.y,d="",u="",m="",h="";if(this.arrowPlacement==="start"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?f:"",h=a?"":f}else if(this.arrowPlacement==="end"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":f,h=a?f:"",m=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(h=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(h=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:m,left:h,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new wp)}render(){return ae`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${Ue({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${Ue({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?ae`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Ie.css=vp;g([be(".popup")],Ie.prototype,"popup",2);g([be(".arrow")],Ie.prototype,"arrowEl",2);g([S({attribute:!1,type:Boolean})],Ie.prototype,"SUPPORTS_POPOVER",2);g([S()],Ie.prototype,"anchor",2);g([S({type:Boolean,reflect:!0})],Ie.prototype,"active",2);g([S({reflect:!0})],Ie.prototype,"placement",2);g([S()],Ie.prototype,"boundary",2);g([S({type:Number})],Ie.prototype,"distance",2);g([S({type:Number})],Ie.prototype,"skidding",2);g([S({type:Boolean})],Ie.prototype,"arrow",2);g([S({attribute:"arrow-placement"})],Ie.prototype,"arrowPlacement",2);g([S({attribute:"arrow-padding",type:Number})],Ie.prototype,"arrowPadding",2);g([S({type:Boolean})],Ie.prototype,"flip",2);g([S({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Ie.prototype,"flipFallbackPlacements",2);g([S({attribute:"flip-fallback-strategy"})],Ie.prototype,"flipFallbackStrategy",2);g([S({type:Object})],Ie.prototype,"flipBoundary",2);g([S({attribute:"flip-padding",type:Number})],Ie.prototype,"flipPadding",2);g([S({type:Boolean})],Ie.prototype,"shift",2);g([S({type:Object})],Ie.prototype,"shiftBoundary",2);g([S({attribute:"shift-padding",type:Number})],Ie.prototype,"shiftPadding",2);g([S({attribute:"auto-size"})],Ie.prototype,"autoSize",2);g([S()],Ie.prototype,"sync",2);g([S({type:Object})],Ie.prototype,"autoSizeBoundary",2);g([S({attribute:"auto-size-padding",type:Number})],Ie.prototype,"autoSizePadding",2);g([S({attribute:"hover-bridge",type:Boolean})],Ie.prototype,"hoverBridge",2);Ie=g([Pe("wa-popup")],Ie);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qp=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Eo=class extends We{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){hs(e.target)?.classList.add("button-focus")}handleBlur(e){hs(e.target)?.classList.remove("button-focus")}handleMouseOver(e){hs(e.target)?.classList.add("button-hover")}handleMouseOut(e){hs(e.target)?.classList.remove("button-hover")}render(){return ae`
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
    `}};Eo.css=[Qp];g([be("slot")],Eo.prototype,"defaultSlot",2);g([nt()],Eo.prototype,"disableRole",2);g([nt()],Eo.prototype,"hasOutlined",2);g([S()],Eo.prototype,"label",2);g([S({reflect:!0})],Eo.prototype,"orientation",2);g([ye(["label","disableRole"])],Eo.prototype,"handleLabelChange",1);Eo=g([Pe("wa-button-group")],Eo);function hs(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eu=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Et=class extends We{constructor(){super(...arguments),this.localize=new at(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof dt?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new rr;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=ja(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Va(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new ar)}else{let t=new ir;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=ja(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Va(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new sr)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Io(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Io(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ae`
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
          class=${Ue({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};Et.css=eu;g([be("details")],Et.prototype,"details",2);g([be("summary")],Et.prototype,"header",2);g([be(".body")],Et.prototype,"body",2);g([be(".expand-icon-slot")],Et.prototype,"expandIconSlot",2);g([nt()],Et.prototype,"isAnimating",2);g([S({type:Boolean,reflect:!0})],Et.prototype,"open",2);g([S()],Et.prototype,"summary",2);g([S({reflect:!0})],Et.prototype,"name",2);g([S({type:Boolean,reflect:!0})],Et.prototype,"disabled",2);g([S({reflect:!0})],Et.prototype,"appearance",2);g([S({attribute:"icon-placement",reflect:!0})],Et.prototype,"iconPlacement",2);g([ye("open",{waitUntilFirstUpdate:!0})],Et.prototype,"handleOpenChange",1);Et=g([Pe("wa-details")],Et);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tu=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Ja(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Ja(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ou(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&O0(t)})}var T0=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),R0=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),_0=e=>{let t=e?.localName;if(!t||!!!T0.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!R0.get(n)};function O0(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(_0).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function P0(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Qa=typeof window<"u"&&"ontouchstart"in window,oi=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!Qa&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&P0(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Qa&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Qa&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var nu="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var ru=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=nu[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Wt(e,t,o){let n=r=>Object.is(r,-0)?0:r;return e<t?n(t):e>o?n(o):n(e)}function iu(e=""){return`${e}${ru()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var su="important",I0=" !"+su,On=qo(class extends wo{constructor(e){if(super(e),e.type!==Vt.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let r=t[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(I0);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?su:""):o[n]=r}}return vt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function el(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var z0=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(e.isRange){let n=e.minValue,r=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let i=el(n,e.min,e.step),s=el(r,e.min,e.step);if(i||s){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=i?n:r;return t.message=o(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&el(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),ke=class extends dt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Ko(this,"hint","label"),this.localize=new at(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,z0()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return Wt(t,this.min,this.max)}let e=this._value??this.defaultValue;return Wt(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){vo(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new oi(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new oi(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new oi(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let p=l>c!==s&&!a||l<c&&a;this.activeThumb=p?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new oi(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=Wt(this.minValue,this.min,this.maxValue),this.maxValue=Wt(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=Wt(e,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(r(t),r(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,p=n?t:e,d=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},m=(n||o?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*m)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":e.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":ou(e,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=Wt(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Ja())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=Wt(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=Wt(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=this.hasSlotController.test("reference"),i=Ue({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)s.push(this.getPercentageFromValue(u));let a=ae`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Ue({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=ae`
      <div
        id="hint"
        part="hint"
        class=${Ue({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?ae`
          <div id="markers" part="markers">
            ${s.map(u=>ae`<span part="marker" class="marker" style=${On({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",p=r?ae`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",d=(u,m)=>this.withTooltip?ae`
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
          `:"";if(this.isRange){let u=Wt(this.getPercentageFromValue(this.minValue),0,100),m=Wt(this.getPercentageFromValue(this.maxValue),0,100);return ae`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${On({"--start":`${Math.min(u,m)}%`,"--end":`${Math.max(u,m)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${On({"--position":`${u}%`})}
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
              style=${On({"--position":`${m}%`})}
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
      `}else{let u=Wt(this.getPercentageFromValue(this.value),0,100),m=Wt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return ae`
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
              style=${On({"--start":`${m}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${On({"--position":`${u}%`})}></span>
          </div>

          ${p} ${l}
        </div>

        ${d("thumb",this.value)}
      `}}};ke.formAssociated=!0;ke.observeSlots=!0;ke.css=[yo,nr,tu];g([be("#slider")],ke.prototype,"slider",2);g([be("#thumb")],ke.prototype,"thumb",2);g([be("#thumb-min")],ke.prototype,"thumbMin",2);g([be("#thumb-max")],ke.prototype,"thumbMax",2);g([be("#track")],ke.prototype,"track",2);g([be("#tooltip")],ke.prototype,"tooltip",2);g([S()],ke.prototype,"label",2);g([S({attribute:"hint"})],ke.prototype,"hint",2);g([S({reflect:!0})],ke.prototype,"name",2);g([S({type:Number,attribute:"min-value"})],ke.prototype,"minValue",2);g([S({type:Number,attribute:"max-value"})],ke.prototype,"maxValue",2);g([S({attribute:"value",reflect:!0,type:Number})],ke.prototype,"defaultValue",2);g([nt()],ke.prototype,"value",1);g([S({type:Boolean,reflect:!0})],ke.prototype,"range",2);g([S({type:Boolean})],ke.prototype,"disabled",2);g([S({type:Boolean,reflect:!0})],ke.prototype,"readonly",2);g([S({reflect:!0})],ke.prototype,"orientation",2);g([S({reflect:!0})],ke.prototype,"size",2);g([ye("size")],ke.prototype,"handleSizeChange",1);g([S({attribute:"indicator-offset",type:Number})],ke.prototype,"indicatorOffset",2);g([S({type:Number})],ke.prototype,"min",2);g([S({type:Number})],ke.prototype,"max",2);g([S({type:Number})],ke.prototype,"step",2);g([S({type:Boolean})],ke.prototype,"autofocus",2);g([S({attribute:"tooltip-distance",type:Number})],ke.prototype,"tooltipDistance",2);g([S({attribute:"tooltip-placement",reflect:!0})],ke.prototype,"tooltipPlacement",2);g([S({attribute:"with-markers",type:Boolean})],ke.prototype,"withMarkers",2);g([S({attribute:"with-tooltip",type:Boolean})],ke.prototype,"withTooltip",2);g([S({attribute:"with-label",type:Boolean})],ke.prototype,"withLabel",2);g([S({attribute:"with-hint",type:Boolean})],ke.prototype,"withHint",2);g([S({attribute:!1})],ke.prototype,"valueFormatter",2);ke=g([Pe("wa-slider")],ke);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var au=we`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function lu(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var rt=class extends We{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&is(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&lu(this.anchor,t)),n=!!(t&&lu(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=iu("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),lr(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let r=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==t);r.length>0?e.setAttribute("aria-labelledby",r.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new rr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),rs(this)),this.body.hidden=!1,this.popup.active=!0,await cr(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new ar)}else{let e=new ir;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),lr(this),await cr(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new sr)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Io(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Io(this,"wa-after-hide")}render(){return ae`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${Ue({tooltip:!0,"tooltip-open":this.open})}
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
    `}};rt.css=au;rt.dependencies={"wa-popup":Ie};g([be("slot:not([name])")],rt.prototype,"defaultSlot",2);g([be(".body")],rt.prototype,"body",2);g([be("wa-popup")],rt.prototype,"popup",2);g([S()],rt.prototype,"placement",2);g([S({type:Boolean,reflect:!0})],rt.prototype,"disabled",2);g([S({type:Number})],rt.prototype,"distance",2);g([S({type:Boolean,reflect:!0})],rt.prototype,"open",2);g([S({type:Number})],rt.prototype,"skidding",2);g([S({attribute:"show-delay",type:Number})],rt.prototype,"showDelay",2);g([S({attribute:"hide-delay",type:Number})],rt.prototype,"hideDelay",2);g([S()],rt.prototype,"trigger",2);g([S({attribute:"without-arrow",type:Boolean,reflect:!0})],rt.prototype,"withoutArrow",2);g([S()],rt.prototype,"for",2);g([nt()],rt.prototype,"anchor",2);g([ye("open",{waitUntilFirstUpdate:!0})],rt.prototype,"handleOpenChange",1);g([ye("for")],rt.prototype,"handleForChange",1);g([ye(["distance","placement","skidding"])],rt.prototype,"handleOptionsChange",1);g([ye("disabled")],rt.prototype,"handleDisabledChange",1);rt=g([Pe("wa-tooltip")],rt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cu=we`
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
 */var du=qo(class extends wo{constructor(e){if(super(e),e.type!==Vt.PROPERTY&&e.type!==Vt.ATTRIBUTE&&e.type!==Vt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!cp(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===vt||t===je)return t;let o=e.element,n=e.name;if(e.type===Vt.PROPERTY){if(t===o[n])return vt}else if(e.type===Vt.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return vt}else if(e.type===Vt.ATTRIBUTE&&o.getAttribute(n)===t+"")return vt;return dp(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lt=class extends dt{constructor(){super(...arguments),this.hasSlotController=new Ko(this,"hint"),this.localize=new at(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Zi()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){vo(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:du(this.checked);return ae`
      <label
        part="base switch"
        class=${Ue({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${_t(this.name)}
          value=${_t(this.value)}
          .checked=${_t(n)}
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
        class=${Ue({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};lt.shadowRootOptions={...dt.shadowRootOptions,delegatesFocus:!0};lt.css=[nr,yo,cu];g([be('input[type="checkbox"]')],lt.prototype,"input",2);g([S()],lt.prototype,"title",2);g([S({reflect:!0})],lt.prototype,"name",2);g([S({reflect:!0})],lt.prototype,"value",1);g([S({reflect:!0})],lt.prototype,"size",2);g([ye("size")],lt.prototype,"handleSizeChange",1);g([S({type:Boolean})],lt.prototype,"disabled",2);g([S({type:Boolean,attribute:!1})],lt.prototype,"checked",1);g([S({type:Boolean,attribute:"checked",reflect:!0})],lt.prototype,"defaultChecked",2);g([S({type:Boolean,reflect:!0})],lt.prototype,"required",2);g([S({attribute:"hint"})],lt.prototype,"hint",2);g([S({attribute:"with-hint",type:Boolean})],lt.prototype,"withHint",2);g([ye(["checked","defaultChecked"])],lt.prototype,"handleStateChange",1);g([ye("disabled",{waitUntilFirstUpdate:!0})],lt.prototype,"handleDisabledChange",1);lt=g([Pe("wa-switch")],lt);lt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var uu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var hu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var mu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var fu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var gu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var bu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var wu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var vu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var yu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var xu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var ku='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Su='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Cu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Eu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Lu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var $u='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Au='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Mu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Tu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Ru='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var _u='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Ou='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var Pu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Iu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var zu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Fu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Nu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var ms={"chevron-down":pu,"chevron-up":uu,"chevron-left":hu,"chevron-right":mu,check:fu,xmark:gu,"circle-xmark":bu,minus:wu,plus:vu,eye:yu,"eye-slash":xu,"grip-vertical":ku,ellipsis:Su,"arrow-up":Cu,"arrow-down":Eu,"arrow-left":Lu,"arrow-right":$u,trash:Au,pencil:Mu,undo:Tu,"text-b":Ru,"text-italic":_u,"text-underline":Ou,"text-aa":Pu,"text-align-left":Iu,"text-align-center":zu,"text-align-right":Fu,"text-align-justify":Nu},Bu=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;os("system",{resolver:(e,t,o,n)=>ms[e]?Bu(ms[e]):Wr.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});os("default",{resolver:e=>Bu(ms[e]??ms.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Du=matchMedia("(prefers-color-scheme: dark)"),Hu=()=>document.documentElement.classList.toggle("wa-dark",Du.matches);Hu();Du.addEventListener("change",Hu);var tl={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function ol(e,t){return!tl[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Vu(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var pg=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,ug={round:"999px",soft:"8px",square:"0"};function ju(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,i]of Object.entries(tl))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${pg(i)};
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
  border-radius: ${ug[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function Qo(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function nl(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function Wu(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function Uu(e,t,o){if(o.includes("|"))return o.split("|").some(n=>Uu(e,t,n));if(o.startsWith("raw:"))return Wu(t,o).trim()!=="";if(o.startsWith("field:"))return nl(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function en(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=e;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>Uu(t,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return Wu(o,s);if(s==="board.name")return Qo(t.board.name);if(s==="board.tagline")return Qo(t.board.tagline);if(s.startsWith("field:")){let a=nl(t,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=nl(t,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function Ku(e){return new Set(Object.keys(e.tokens.elements??{}))}var rl=e=>`[data-mw-el="${e}"]`;function ni(e,t){return typeof e=="string"?Xn[e].css:e[t]}var hg={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},mg={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},fg={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},yt=e=>`${Math.round(e*100)/100}px`,gg=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function bg(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${gg(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${yt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[n,r]=fg[e.case];t.push(`${n}: ${r}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${yt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...qu("padding",e.padding,Gu)),t.push(...qu("margin",e.margin,Gu)),t.push(...vg(e.corners)),e.shadows&&!Yu(e.shadows)&&t.push(`box-shadow: ${Zu(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let o=kg(e.effects);return e.textShadow&&e.textGradient?o.unshift(mg[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${hg[e.textShadow]}`),o.length&&t.push(`filter: ${o.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${yt(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${yt(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...xg(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${Lg[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...Tg(e)),t}var Gu=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function qu(e,t,o){return t?o.flatMap(([n,r])=>t[n]!==void 0?[`${e}${r}: ${yt(t[n])}`]:[]):[]}var wg=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function vg(e){return e?wg.flatMap(([t,o])=>e[t]!==void 0?[`${o}: ${yt(e[t])}`]:[]):[]}var yg=["all","top","right","bottom","left"];function xg(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${yt(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${yt(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${yt(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${yt(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${yt(e.minH)}`),t}function kg(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${yt(e.blur)})`);for(let o of["brightness","contrast","saturate","grayscale","sepia"])e[o]!==void 0&&t.push(`${o}(${e[o]}%)`);return t}var fs=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},Yu=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function Sg(e,t,o){let n=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${Xn[e].css} ${n}%, transparent)`;let r=e[o].replace("#",""),i=r.length===3?[...r].map(c=>c+c).join(""):r.slice(0,6),[s,a,l]=[0,2,4].map(c=>parseInt(i.slice(c,c+2),16));return`rgba(${s}, ${a}, ${l}, ${Math.round(t*100)/100})`}function Zu(e,t){return e.length?e.map(o=>{let n=o.angle*Math.PI/180,r=[fs(Math.cos(n)*o.distance),fs(Math.sin(n)*o.distance),fs(o.blur)];return o.spread&&r.push(fs(o.spread)),`${o.inset?"inset ":""}${r.join(" ")} ${Sg(o.color,o.strength,t)}`}).join(", "):"none"}var Cg={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},Eg=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,Lg={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function $g(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function il(e,t,o){let n=[];e.color&&n.push(`color: ${ni(e.color,t)}`);let r=o??Pn,i=e.fill?.color?ni(e.fill.color,t):void 0,s=[];if(e.textGradient&&s.push({image:r(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of Ag(e.texture,t))s.push({image:a,size:l,clip:"padding-box"});for(let a of e.fill?.layers??[]){if(a.kind==="gradient"){s.push({image:r(a.gradient),size:"auto",clip:"padding-box"});continue}if(a.strength!==void 0&&a.strength<1){let c=`color-mix(in srgb, ${i??Xn.surface.css} ${Math.round((1-a.strength)*100)}%, transparent)`;s.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let l=typeof a.size=="string"?a.size:`${a.size.pct}%`;s.push({image:Eg(a.url),size:l,clip:"padding-box",position:`${a.x}% ${a.y}%`,repeat:Cg[a.repeat],attach:a.fixed?"fixed":"scroll"})}if(!s.length)i&&n.push(`background: ${i}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),i&&n.push(`background-color: ${i}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`),s.some(a=>a.position)?(n.push(`background-repeat: ${s.map(a=>a.repeat??"repeat").join(", ")}`,`background-position: ${s.map(a=>a.position??"0 0").join(", ")}`),s.some(a=>a.attach==="fixed")&&n.push(`background-attachment: ${s.map(a=>a.attach??"scroll").join(", ")}`)):n.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&n.push(`-webkit-text-stroke: ${yt(e.stroke.width*2)} ${ni(e.stroke.color,t)}`,"paint-order: stroke fill");for(let a of yg){let l=e.borders?.[a];l&&n.push(`${a==="all"?"border":`border-${a}`}: ${yt(l.width)} ${l.style} ${ni(l.color,t)}`)}return e.outline&&n.push(`outline: ${yt(e.outline.width)} ${e.outline.style} ${ni(e.outline.color,t)}`,`outline-offset: ${yt(e.outline.offset)}`),e.shadows&&Yu(e.shadows)&&n.push(`box-shadow: ${Zu(e.shadows,t)}`),n}function Ag(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,r=Math.round(e.strength*2*100)/100,i=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Ju(i),"160px 160px"]]}}}var Ju=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Mg={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Xu(e,t){let o=`<path d='${Mg[e]}'/>`;return Ju(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function Tg(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,r=`${Xu(t.shape,!0)} top center / ${n} repeat-x`,i=`${Xu(t.shape,!1)} bottom center / ${n} repeat-x`,s=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,a=t.side==="bottom"?[i,s("top",o-1)]:t.side==="top"?[r,s("bottom",o-1)]:[r,i,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${yt(c("b"))}`),t.side!=="bottom"&&l.push(`padding-top: ${yt(c("t"))}`),l}var sl=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Qu(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[i,s]of Object.entries(e.tokens.elements??{}))if(t.push(sl(rl(i),[...bg(s),...il(s,n)])),t.push(sl(`${rl(i)} img`,$g(s))),o[r]){let a=il(s,n).join(),l=il(s,r);l.join()!==a&&t.push(sl(`:root[data-theme="${r}"] ${rl(i)}`,l))}return t.filter(Boolean)}function gs(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function ws(e){return`${Math.round(e*1e3)/10}%`}function In(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function Ht(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function Pn(e,t=1){let o=i=>t>=1?i:`color-mix(in srgb, ${i} ${ws(t)}, transparent)`,n=Ht(e).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${r}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function Rg(e){let t=[];for(let[o,n]of Object.entries(e)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${ut(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Pn(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&t.push(`#logo .mw-box-header {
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
}`))}return t}function _g(e){if(e.gradient)return Pn(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${ws(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function bs(e,t,o,n,r){return[...n?[`--bg-image: ${Pn(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...r&&!n?[`--bg-image: ${_g(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${ws(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${ws(o.panel)}, transparent);`]}var Og={compact:.75,cozy:1,spacious:1.3},Pg={none:0,soft:.08,strong:.25};function ut(e){return`${Math.round(e*100)/100}px`}function th(e){let t=e.tokens,o=t.typography,n=Og[t.shape.density],r=Pg[t.shape.shadow],i=[`--font-decorative: ${gs(o.headingFont)}, serif;`,`--font-display: ${gs(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${gs(o.bodyFont)}, sans-serif;`,`--font-size-base: ${ut(o.baseSizePx)};`,`--font-size-small: ${ut(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${ut(o.baseSizePx)};`,`--font-size-large: ${ut(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${ut(4*n)};`,`--spacing-sm: ${ut(8*n)};`,`--spacing-md: ${ut(16*n)};`,`--spacing-lg: ${ut(24*n)};`,`--spacing-xl: ${ut(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${ea[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${ea[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${ut(t.shape.radiusPx)};`,`--radius-md: ${ut(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${ut(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${e.images.background&&In(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],s=t.themes,a=s[s.defaultTheme],l=[],c=[],p=t.backgroundDim,d=y=>In(e)==="gradient"?t.backdrop.gradient[y]:void 0,u=y=>{let b=t.backdrop?.overlay?.[y];return b&&e.images.background&&In(e)==="photo"&&b.strength>0?{photo:e.images.background,layer:b}:void 0};l.push(`:root {
  ${[...i,...bs(a,p[s.defaultTheme],t.panelOpacity[s.defaultTheme],d(s.defaultTheme),u(s.defaultTheme))].join(`
  `)}
}`);for(let y of["light","dark"]){let b=s[y];b&&l.push(`:root[data-theme="${y}"] {
  ${bs(b,p[y],t.panelOpacity[y],d(y),u(y)).join(`
  `)}
}`)}if((s.extra??[]).forEach((y,b)=>{l.push(`:root[data-mw-theme="x${b+1}"] {
  ${bs(y.colors,p[y.base],t.panelOpacity[y.base],d(y.base),u(y.base)).join(`
  `)}
}`)}),s.light&&s.dark)for(let y of["light","dark"]){let b=s[y];l.push(`@media (prefers-color-scheme: ${y}) {
  :root:has(#redirect-screen) {
    ${bs(b,p[y],t.panelOpacity[y],d(y),u(y)).join(`
    `)}
  }
}`)}let m=y=>Object.entries(t.groupColors).map(([b,x])=>`--group-${b}: ${typeof x=="string"?x:x[y]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${m(s.defaultTheme).join(`
  `)}
}`);for(let y of["light","dark"])s[y]&&l.push(`:root[data-theme="${y}"] {
  ${m(y).join(`
  `)}
}`)}for(let y of Object.keys(t.groupColors)){let b=`.group-${y}`;l.push(`${b},
${b} a:link,
${b} a:visited,
${b} a:hover,
${b} a:focus,
${b} a:active {
  color: var(--group-${y});
}`)}l.push(...Rg(t.covers??{})),l.push(...ju(t.menuIcons)),c.push(...Qu(e));let h={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[y,b]of Object.entries(t.shape.corners??{})){let x=gi.filter(R=>b[R]!==void 0);if(!x.length)continue;let v=x.map(R=>`  border-${h[R]}-radius: ${ut(b[R])} !important;`).join(`
`),w=y==="header"||y==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${y} {
${v}${w}
}`)}for(let[y,b]of Object.entries(t.avatars??{})){let x=zg(b);x.length&&l.push(`.mw-av-${y} img:not([aria-hidden="true"] img) {
${x.map(v=>`  ${v} !important;`).join(`
`)}
}`)}for(let[y,b]of Object.entries(t.typography.spotFonts??{})){let x=lc[y];x&&l.push(`${x} {
  font-family: ${gs(b)}, var(--font-body) !important;
}`)}l.push(...c);let f=t.typography.copyrightSize;return f&&f!=="jcink"&&l.push(`.copyright {
  font-size: ${gc[f]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(eh.forEach((y,b)=>{l.push(`:root[data-mw-size="${b+1}"] {
  font-size: ${y*100}%;
  --font-size-base: ${ut(o.baseSizePx*y)};
  --font-size-small: ${ut(o.baseSizePx/o.scaleRatio*y)};
  --font-size-medium: ${ut(o.baseSizePx*y)};
  --font-size-large: ${ut(o.baseSizePx*o.scaleRatio*y)};
}`)}),l.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${eh.map((y,b)=>`  :root[data-mw-size="${b+1}"] body {
    font-size: ${ut(14*y)};
  }`).join(`
`)}
}`),l.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),l.join(`

`)+`
`}var eh=[1.125,1.25];function oh(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var Ig={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function zg(e){let t=[],o=`var(${Ig[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var Fg=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),al=new Set(["script","style","textarea","title"]),Ng=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),Bg=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function zn(e,t,o){let n=e.indexOf(o,t);return n<0?e.length:n+o.length}function Dg(e,t){let o=t+1;for(;o<e.length;){let n=e[o];if(e.startsWith("<!--",o))o=zn(e,o+4,"-->");else if(e.startsWith("{{",o))o=zn(e,o+2,"}}");else if(n==='"'||n==="'"){let r=o+1;for(;r<e.length&&e[r]!==n;)r=e.startsWith("<!--",r)?zn(e,r+4,"-->"):r+1;o=r+1}else{if(n===">")return o;o++}}return e.length-1}function Hg(e,t){let o=[],n=new Map,r=[],i=[0],s=[],a="",l=p=>{a&&(o.push({k:"text",s:a}),r.push(s.map(d=>d.tok)),a=""),r.push(s.map(d=>d.tok)),o.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let D=zn(e,c+4,"-->");a+=e.slice(c,D),c=D;continue}if(e.startsWith("<%",c)){let D=zn(e,c+2,"%>");l({k:"raw",s:e.slice(c,D)}),c=D;continue}if(e.startsWith("{{",c)){let D=zn(e,c+2,"}}"),U=e.slice(c,D),z=/^\{\{slot:([\w-]+)\}\}$/.exec(U),G=/^\{\{#(if|unless) /.exec(U),Y=/^\{\{\/(if|unless)\}\}$/.exec(U);z?l({k:"slot",name:z[1]}):G?l({k:"ifo",s:U,kind:G[1]}):Y?l({k:"ifc",s:U,kind:Y[1]}):a+=U,c=D;continue}if(e[c]!=="<"){a+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let D=p[1].toLowerCase(),U=s.map(z=>z.tag).lastIndexOf(D);U>=0?(l({k:"close",s:p[0],tag:D}),n.set(s[U].tok,o.length-1),s.length=U,i.length=U+1):a+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){a+=e[c],c++;continue}let u=d[1].toLowerCase(),m=Dg(e,c),h=e.slice(c,m+1),f=Fg.has(u)||/\/\s*>$/.test(h),y=s[s.length-1],b=s.length,x=i[b];i[b]=x+1;let v=y?`${y.path}.${x}`:String(x),w=(y?.locked??!1)||Bg(h),R=!w&&!Ng.has(u)&&!u.startsWith("mw-")&&!(y&&y.tag==="svg")?`${t}@${v}`:null;if(c=m+1,al.has(u)||u==="svg"){let D=u==="svg"?"</svg>":`</${u}`,U=e.indexOf(D,c),z=U<0?e.length:U,G=U<0?e.length:u==="svg"?U+6:zn(e,U,">");l({k:"open",s:h,tag:u,self:!1,inner:e.slice(c,z),close:e.slice(z,G),addr:R,jcink:w}),al.has(u)&&(i.length=b+1),c=G;continue}l({k:"open",s:h,tag:u,self:f,addr:R,jcink:w}),f||(s.push({tag:u,path:v,locked:w,tok:o.length-1}),i.length=b+2,i[b+1]=0)}return l({k:"text",s:""}),{toks:o,closes:n,elStack:r}}var Vg=(e,t)=>e.length===t.length&&e.every((o,n)=>o===t[n]);function jg(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function nh(e){return e.some(t=>t.t==="text"&&jg(t.raw)||t.t==="if"&&nh(t.kids))}function ri(e,t){let{toks:o,closes:n,elStack:r}=Hg(e,t),i=new Set,s=new Set,a=[];o.forEach((m,h)=>{if(m.k==="ifo")a.push({tok:h,kind:m.kind});else if(m.k==="ifc"){let f=a.map(v=>v.kind).lastIndexOf(m.kind);if(f<0)return;let y=a[f].tok;a.length=f;let b=r[y],x=r[h];if(Vg(b,x))i.add(y),i.add(h);else for(let v of[...b.filter(w=>!x.includes(w)),...x.filter(w=>!b.includes(w))])s.add(v)}});let l=[],c=[],p=()=>c.length?c[c.length-1].node.kids:l,d=m=>{if(!m)return;let h=p(),f=h[h.length-1];f?.t==="text"?f.raw+=m:h.push({t:"text",raw:m})},u=[];o.forEach((m,h)=>{switch(m.k){case"text":d(m.s);break;case"raw":p().push({t:"raw",raw:m.s});break;case"slot":p().push({t:"slot",name:m.name});break;case"ifo":if(!i.has(h))d(m.s);else{let f={t:"if",open:m.s,close:"",kids:[]};p().push(f),c.push({node:f,tok:h})}break;case"ifc":if(!i.has(h))d(m.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let f=c.pop();f.node.close=m.s}break;case"open":{let f={t:"el",tag:m.tag,open:m.s,close:"",kids:[],addr:m.addr,locked:m.jcink?"jcink":null};p().push(f),u.push({node:f,tok:h}),m.inner!==void 0?(m.inner&&f.kids.push({t:"raw",raw:m.inner}),f.close=m.close??"",al.has(m.tag)&&!f.locked&&(f.locked="script")):m.self||c.push({node:f,tok:h});break}case"close":{let f=c.pop();for(;f&&!(f.node.t==="el"&&n.get(f.tok)===h);)f=c.pop();f&&(f.node.close=m.s);break}}});for(let{node:m,tok:h}of u)m.locked||(s.has(h)?m.locked="if-span":nh(m.kids)&&(m.locked="text-box"));return l}function ll(e){let t="";for(let o of e)o.t==="text"||o.t==="raw"?t+=o.raw:o.t==="slot"?t+=`{{slot:${o.name}}}`:t+=o.open+ll(o.kids)+o.close;return t}var Wg=["plate","namepanel"],Ug=e=>typeof e.entry=="string"?e.entry:e.entry.kind,tn=e=>Wg.includes(Ug(e)),vs=e=>e.layer??(tn(e)?Nc:0);var Gg=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,qg=e=>e.y+e.h;function cl(e,t){let o=e.pieces.find(n=>n.id===t);return!o||!tn(o)?[]:e.pieces.filter(n=>n.id!==t&&!n.hidden&&Gg(n.frame,o.frame)).map(n=>n.id)}function rh(e){return e.map((t,o)=>({p:t,i:o})).sort((t,o)=>vs(t.p)-vs(o.p)||Number(tn(o.p))-Number(tn(t.p))||t.i-o.i).map(t=>t.p)}function ih(e){let t=e.pieces.filter(a=>!a.hidden),o=(a,l)=>a.frame.y-l.frame.y||a.frame.x-l.frame.x,n=new Map,r=t.filter(tn).sort((a,l)=>l.frame.w*l.frame.h-a.frame.w*a.frame.h);for(let a of r)for(let l of cl(e,a.id))n.set(l,a.id);let i=[],s=a=>{i.push(a.id);for(let l of t.filter(c=>n.get(c.id)===a.id).sort(o))s(l)};for(let a of t.filter(l=>!n.has(l.id)).sort(o))s(a);return i}function sh(e){let t=Math.max(0,...e.pieces.filter(o=>!o.hidden).map(o=>qg(o.frame)));return Math.max(t,e.height??0)}function ah(e,t,o){let n=ri(e,t),r=n.findIndex(l=>l.t==="el");if(r<0)throw new Error(`${t}: the wrapper has no outer element`);let i=n[r],s=l=>l.map(c=>c.t==="text"||c.t==="raw"?c.raw:"").join(""),a=new Map;ys(i.kids,[],a);for(let l=0;l<4;l++)for(let c of o){let p=a.get(c.slot);if(!p||a.has(c.holds))continue;let d=new Map;ys(ri(c.html,`${t} block`),[],d);let u=d.get(c.holds);u&&a.set(c.holds,[...p,...u])}return{open:i.open,close:i.close,before:s(n.slice(0,r)),after:s(n.slice(r+1)),chains:a}}function ys(e,t,o){for(let n of e)n.t==="slot"?o.set(n.name,t):n.t==="el"?ys(n.kids,[...t,n],o):n.t==="if"&&ys(n.kids,t,o)}var Xg=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,Kg=new Set(["a","span","strong","em","b","i","small","label"]);function Yg(e,t){let o=t;for(let n=e.length-1;n>=0;n--){let r=Xg(e[n].open);if(!r)continue;let i=Kg.has(e[n].tag)?"span":"div";o=`<${i} class="${r}" style="display:contents">${o}</${i}>`}return o}function Zg(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?`${o};${r[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${s}"${i}${n[3]}>`+e.slice(n.index+n[0].length)}function Jg(e){let t=ih(e),o=new Map,n=new Map;for(let i of e.pieces)tn(i)&&!i.hidden&&n.set(i.id,cl(e,i.id));let r=1;for(let i of t){if(o.has(i))continue;let s=n.get(i)?.filter(a=>t.includes(a))??[];if(s.length){o.set(i,{row:r,span:s.length});continue}o.set(i,{row:r,span:1}),r++}return o}function lh(e,t,o,n){let r=t.pieces.filter(c=>!c.hidden),i=Jg(t),s=rh(r).map(c=>{let{html:p,chain:d}=o(c),u=c.frame,m=[`grid-area: ${u.y+1} / ${u.x+1} / span ${u.h} / span ${u.w}`,`z-index: ${vs(c)}`];c.ratio&&m.push(`aspect-ratio: ${c.ratio}`);let h=i.get(c.id);h&&m.push(`--mw-pr: ${h.row}`,`--mw-ps: ${h.span}`);let f=mn(c.phone?{hide:c.phone.hide}:void 0),y=typeof c.entry=="string"?c.entry:c.entry.kind,b=["data-mw-cp",tn(c)?"data-mw-panel":"",f.attrs,n?`data-mw-piece="${n}/${c.id}" data-mw-kind="${y}"`:""].filter(Boolean).join(" ");return Yg(d,Zg(p,b,m.join("; ")))}),a=e.open.replace(/^<([a-zA-Z][\w-]*)/,c=>`${c} data-mw-canvas-root`),l=`<div class="mw-canvas"${n?` data-mw-canvas="${n}"`:""} style="--mw-rows: ${sh(t)}">`;return`${e.before}${a}
${l}
${s.join(`
`)}
</div>
${e.close}${e.after}`}var ch=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(${ia}, minmax(0, 1fr));
  grid-auto-rows: ${sa}px;
  min-height: calc(var(--mw-rows) * ${sa}px);
  max-width: ${Fc}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

[data-mw-cp] {
  min-width: 0;
  margin: 0 !important;
  box-sizing: border-box;
  position: relative;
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
`;function dh(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var ph=`/* Mini profile on a toggle: the button and the closed state. */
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
`,uh=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var Qg=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,e1=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,hh=e=>[...e.includes("mw-index-categories-tabs")?[Qg]:[],...e.includes("mw-index-categories-fold")?[e1]:[]];var pl=["none","botanical","celestial","deco","minimal"];function t1(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Re=e=>Number(e.toFixed(2));function eo(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function kt(e,t,o,n,r){let i=o*Math.PI/180,s=e+Math.cos(i)*n,a=t+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,p=Math.cos(i)*l,d=(e+s)/2,u=(t+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${Re(e)} ${Re(t)} Q${Re(d+c)} ${Re(u+p)} ${Re(s)} ${Re(a)} Q${Re(d-c)} ${Re(u-p)} ${Re(e)} ${Re(t)}Z"/>`;let m=-Math.sin(i)*.45,h=Math.cos(i)*.45,f=(y,b,x)=>`M${Re(e+y)} ${Re(t+b)} Q${Re(d+c*x+y)} ${Re(u+p*x+b)} ${Re(s)} ${Re(a)} L${Re(e+y)} ${Re(t+b)}Z`;return`<path fill="#000" stroke="none" d="${f(m,h,1)} ${f(-m,-h,-1)}"/>`}function dl(e,t,o){return`M${Re(e-o)} ${Re(t)} a${o} ${o} 0 1 0 ${Re(o*2)} 0 a${o} ${o} 0 1 0 ${Re(-o*2)} 0Z`}function hr(e,t,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let p=c%2===0?n:r,d=(s+c*180/o)*Math.PI/180;a.push(`${Re(e+Math.cos(d)*p)} ${Re(t+Math.sin(d)*p)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${dl(e,t,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function o1(e,t){let o=t>.6,n=1+Math.round(t*3),r=e()<.5,i=e()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=kt(12,16,-60,9,o)+kt(12,12,-120,9,o):s+=kt(12,18,-35,8,o)+kt(12,14,-145,8,o)+kt(12,10,-90,7,o),r&&t>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=n;p++){let d=p*(70/(n+1));a+=kt(100-d-10,10,-150-e()*20,8,o),a+=kt(100+d+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)a+=kt(100,12,-90,10,o)+kt(100,12,-45,9,o)+kt(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=kt(100,16,-60,12,o)+kt(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)a+=kt(100,12,-90+p*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${dl(100,12,3)} ${dl(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=kt(6,30,-20,9,o)+kt(18,8,70,9,o),t>.4&&(c+=kt(9,18,-45,8,o)+kt(30,6,30,8,o)),{divider:eo(200,24,a),mark:eo(24,24,s),corner:eo(48,48,c)}}function n1(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+hr(19,6,4,2.6,.9):hr(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),i=2+Math.round(t*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let p=14+c*(62/i);s+=hr(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),s+=hr(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':hr(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let p=c/l,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;a+=hr(d,u,4,c%2?2:3.2,.9)}return{divider:eo(200,24,s),mark:eo(24,24,r),corner:eo(48,48,a)}}function r1(e,t){let o=3+Math.round(t*4),n=e()<.6,r=(p,d,u)=>{let h="";for(let f=0;f<o;f++){let y=Math.PI-f*Math.PI/o-(f===0?0:.035),b=Math.PI-(f+1)*Math.PI/o+(f===o-1?0:.07/2);h+=`M${Re(p)} ${Re(d)} L${Re(p+Math.cos(y)*u)} ${Re(d-Math.sin(y)*u)} A${u} ${u} 0 0 1 ${Re(p+Math.cos(b)*u)} ${Re(d-Math.sin(b)*u)}Z `}return`<path fill="#000" stroke="none" d="${h.trim()}"/>`},i=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let p=0;p<l;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:eo(200,24,a),mark:eo(24,24,s),corner:eo(48,48,c)}}function i1(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:eo(200,24,i),mark:eo(24,24,r),corner:eo(48,48,s)}}function mh(e){let t=e.family;if(!pl.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=t1(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),r=t==="botanical"?o1(o,n):t==="celestial"?n1(o,n):t==="deco"?r1(o,n):i1(o,n);return{...r,corner:s1(r.corner)}}function s1(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${Re(Number(o)*1.9)}"`)}var a1=["forums","posts","profile","topics","members","stats"];function ii(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=l1(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...a1]:[]}}function fh(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function l1(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var c1=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function gh(e,t){return c1.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function xs(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function d1(e,t,o){let n=t.modifiers??{};for(let i of Object.keys(o))if(!(i in n))throw new Error(`${t.id} has no option "${i}"`);let r=t.bodyClass?[t.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${t.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${e.toLowerCase()}-${i}-${String(a)}`)}return r}function p1(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var u1=["above","under","left","right","footer"];function h1(e){let t=Object.fromEntries(u1.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(t[`zone-${r}`]+=i),"")),...t}}function bh(e,t,o,n=!1){let r=(b,x)=>n?b.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(v,w,R)=>`<${w} data-mw-container="${x}"${/\sdata-mw-el=/.test(R)?"":` data-mw-el="page.${x.replace(":","-")}@0"`}${R}>`):b,i={},s=b=>n&&!b.includes("data-mw-piece")?b.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):b,a=o.header.replace(sc,(b,x,v)=>(i[x]=$r(r(s(v),x),x),"")),l={...o,header:a,navigation:r(o.navigation,"navigation"),crumbs:r(o.crumbs,"crumbs")},c=h1(l.header),p=b=>`      <div id="logo"${n?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${b}
      </div>`,d=e.layout?.page;if(!d)return{...c,...p1(e,t,l.navigation),logo:p(c.header),crumbs:l.crumbs};let u=oc(t.modifiers),m={...i,header:$r(p(c.header),"header"),navigation:$r(l.navigation,"navigation"),crumbs:$r(l.crumbs,"crumbs")},h=b=>b.map(x=>m[x]??"").join(`
`),f={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},y=[...d.regions.top];u==="side"?f.navigation=m.navigation:y[0]==="navigation"&&(f.navigation=m[y.shift()]),f.logo=h(y),f.crumbs=h(d.regions.under);for(let b of["left","right"]){let x=d.regions[b].filter(D=>!(D==="navigation"&&u==="side"));if(!x.length)continue;let v=`zone-${b}`,w=`<aside class="mwz mwz-side mwz-${b}" aria-label="${b==="left"?"Left":"Right"} side">`,R=f[v]&&/<aside\b[^>]*>/.exec(f[v]);f[v]=R?f[v].replace(R[0],`${R[0]}${h(x)}`):`${w}${h(x)}</aside>`}return d.regions.bottom.length&&(f["zone-footer"]=`${h(d.regions.bottom)}${f["zone-footer"]}`),f}function m1(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=(e.tokens.themes.extra??[]).map((r,i)=>({id:`x${i+1}`,name:r.name,base:r.base})),n=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...o.length?{extras:o,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(n).slice(1,-1).replace(/</g,"\\u003c")}function f1(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((n,r)=>[`x${r+1}`,n.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function g1(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function b1(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let o=e.tokens.themes,r=o.light&&o.dark||o.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+en(t.textSizeJs,e,{"size-spot":r}).trim()}function wh(e,t,o){let n=[],r=tt.flatMap(b=>d1(b,t[b].manifest,e.parts[b].modifiers));for(let b of tt)r.push(`mw-part-${b}-${e.parts[b].part.split(".").pop()}`);let i=e.tokens.forumImages,s=i.style==="auto"?t.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?t.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",p=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let d=e.tokens.ornament,u=mh(d);u&&r.push(`mw-ornament-${d.family}`,...fh(ii(d)));for(let[b,x]of Object.entries(u??{})){let v=gh(b,x);v&&n.push({check:"ornament",message:v})}let m=u?`:root {
  --orn-divider: ${xs(u.divider)};
  --orn-mark: ${xs(u.mark)};
  --orn-corner: ${xs(u.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,h=e.tokens.themes,f={"theme-init":o.themeInit.trim()+f1(e)+g1(e),"fonts-href":oh(e),"body-class":r.join(" "),"theme-toggle":h.light&&h.dark||h.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":en(o.baseJs,e,{"default-theme":h.defaultTheme,"toggle-config":m1(e)}).trim()+b1(e,o),"native-script":o.nativeJs.trim()};return{css:[th(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...tt.map(b=>t[b].css),...e.layout?.page?[rc(e.layout.page)]:[],...rd(e)?[nd]:[],...dh(e)?[ch]:[],...uh(r)?[ph]:[],...hh(r)].join(`
`),bodyClasses:r,raw:f,issues:n}}function ks(e,t){let o=e.section==="header"?cn(t):[];if(!o.length)return e;let n=Object.fromEntries(o.map(r=>[Vo(r),{...fi,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...n}}}var ml=e=>`<mw-elp a="${e}"></mw-elp>`,w1=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),v1=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),y1=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function x1(e){let t=new Set;for(let o of Object.values(e))for(let n of o.pieces)Ne(n.id)&&t.add(n.id.slice(3));return t}var k1=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,ul=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function hl(e,t,o,n,r,i,s){let a=l=>{let c=n.length;for(;c>0&&n[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let d=ul(l.open,"a");d&&s.set(d,{tree:e,node:l,chain:o,siblings:t,tpl:r,tplStart:a(r)});continue}let c=ul(l.open,"data-mw-el"),p=k1(c,r);c&&!i.has(c)&&i.set(c,{tree:e,node:l,chain:o,siblings:t,tpl:p,tplStart:a(p)}),hl(e,l.kids,[...o,l],[...n,p],p,i,s)}else l.t==="if"&&hl(e,l.kids,[...o,l],[...n,r],r,i,s)}function S1(e,t,o){if(!t&&!o)return e;let n=/^<([a-zA-Z][\w:-]*)/.exec(e),r=e.slice(n[0].length);if(o){let i=/\sstyle="([^"]*)"/.exec(r);i?r=r.replace(i[0],` style="${o};${i[1]}"`):t=`${t} style="${o}"`.trim()}return`<${n[1]}${t?` ${t}`:""}${r}`}function C1(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),o=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:o}}function vh(e,t,o,n){let r=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(r=0;r<e.chain.length&&r<t.chain.length&&e.chain[r]===t.chain[r];)r++;let i={...e.node,open:S1(e.node.open,o,n)},s=w1.has(e.node.tag)?"span":"div";for(let a=e.chain.length-1;a>=r;a--){let l=e.chain[a];if(l.t==="if")i={t:"if",open:l.open,close:l.close,kids:[i]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(i={t:"el",tag:s,open:`<${s} class="${c}" style="display:contents">`,close:`</${s}>`,kids:[i],addr:null,locked:null})}}return i}function yh(e,t){for(let o=e.length-1;o>=0;o--){let n=e[o];n.t!=="el"&&n.t!=="if"||(yh(n.kids,t),n.t==="if"&&t.has(n)&&n.kids.every(r=>r.t==="text"&&!r.raw.trim())&&e.splice(o,1))}}var E1=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function fl(e,t){let o=x1(t),n=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!o.size&&!n.length)return e;let r={},i=new Map,s=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(r[p]=ri(d,p),hl(p,r[p],[],[],"",i,s));if(!Object.keys(r).length)return e;for(let p of o){let d=i.get(p);if(!d)continue;let u=[s.get(p),...n.filter(([,m])=>m.pieces.some(h=>h.id===`el:${p}`)).map(([m])=>i.get(m.slice(3)))];for(let m of u)if(m&&(m.node===d.node||m.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let a=[];for(let[p,d]of n){let u=i.get(p.slice(3));if(!u)continue;let m=d.pieces.filter(b=>!b.hidden&&Ne(b.id)&&i.has(b.id.slice(3)));if(m.length&&(u.node.locked||v1.has(u.node.tag)||y1.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let h={t:"raw",raw:""},f=u.node.kids.findIndex(b=>b.t==="el"&&d.pieces.some(x=>x.id===`el:${ul(b.open,"data-mw-el")}`));u.node.kids.splice(f>=0?f:u.node.kids.length,0,h);let y={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};a.push({into:u.node.kids,at:h,node:()=>L1(d,m,(b,x,v)=>vh(i.get(b.id.slice(3)),y,x,v))})}for(let[p,d]of s){let u=i.get(p),{attrs:m,style:h}=C1(d.node.open);a.push({into:d.siblings,at:d.node,node:()=>u?vh(u,d,m,h):{t:"text",raw:""}})}let l=new Set;for(let p of o){let d=i.get(p);if(d){E1(d);for(let u of d.chain)u.t==="if"&&l.add(u)}}for(let p of Object.values(r))yh(p,l);for(let p of a){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(r))c[p]=ll(d);return c}function L1(e,t,o){let n=()=>({t:"text",raw:`
`}),r=l=>l.flatMap((c,p)=>p?[n(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:r(t.map(l=>{let{attrs:c,style:p}=mn(l.phone);return o(l,c,p)}))};let i=t.map(l=>l.cell).filter(Boolean),s={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,Tr(i)),fill:!1,gapX:e.grid.gapX,...Si(e.grid),cells:i},a=t.map(l=>{let{attrs:c,style:p}=Ei(l);return o(l,c,p)});return{t:"el",tag:"div",open:Li(s,void 0,!0),close:"</div>",kids:[n(),...r(a),n()],addr:null,locked:null}}function xh(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{}}}var kh=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),Sh=e=>typeof e=="string"?e:e.kind;function $1(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function Eh(e,t,o,n){let r=(s,a)=>{let l=o(s);return e.template==="wrapper"&&(l=ol(l,Sh(s.entry))),a&&(l=a(l)),n&&(l=$1(l,`data-mw-piece="${n}/${s.id}" data-mw-kind="${Sh(s.entry)}"`)),l};if(t.grid){if(!t.pieces.length&&!n)return"";let s=t.grid,a=e.grid??un,l=t.pieces.map(d=>d.cell),c={cols:s.cols,rows:Math.max(s.rows??1,Tr(l)),fill:!!a.fill&&!!e.grid,gapX:s.gapX,...Si(s),cells:l},p=t.pieces.map(d=>r(d,u=>{let{attrs:m,style:h}=Ei(d);return Ch(u,m,h)}));return kh(e,[`${Li(c,n,!e.grid)}
${p.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(s=>r(s,a=>{let{attrs:l,style:c}=mn(s.phone);return l?Ch(a,l,c):a}));return kh(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function Ch(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?o?`${o};${r[1]}`:r[1]:o;return e.slice(0,n.index)+`<${n[1]} ${t}${s?` style="${s}"`:""}${i}${n[3]}>`+e.slice(n.index+n[0].length)}var Lh=/\{\{label:(\w+)\|([^}]*)\}\}/g,A1=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function $h(e){return[...e.matchAll(Lh)].map(t=>({role:t[1],label:t[2]}))}function gl(e,t,o){let n=new Set(t.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${e} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!mo(r))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(r=>o.hide?.includes(r.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function Ah(e,t){let o=new Set(t?.hide??[]);return e.replace(A1,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(Lh,(n,r,i)=>t?.labels?.[r]!==void 0?Qo(t.labels[r]):i)}function M1(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>t?.labels?.[r]!==void 0?Qo(t.labels[r]):i)}var si=e=>typeof e=="string"?e:e.kind,Mh=e=>oo.includes(e),T1={fact:"fact",link:"link"},Th=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function R1(e,t){let o=si(t);return Th(t)?T1[o]:e.blocks[o]}var ai=(e,t)=>t.block??R1(e,t.entry),_1=e=>e.block?`b:${e.block}`:Th(e.entry)?`${si(e.entry)}-styled`:si(e.entry);function bl(e,t,o){let n=ro.exec(o)?.[2];return n?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${n}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(r,i,s)=>`${i}="${s}-${n}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(r,i,s)=>`${i}="${s.split(/\s+/).map(a=>`${a}-${n}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(r,i,s)=>`${i}="#${s}-${n}"`):e}function Rh(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!Gn(e.text))throw new Error("Bad words for a text piece");return}if(!mo(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=Mc))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!Un(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?$c:Ac;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function wl(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(t.kind==="text"){if(s==="text")return Qo(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return Qo(t.label);if(s==="style")return t.style?` mwb-s-${t.style}`:"";if(s==="href"&&t.kind==="link")return Qo(t.href);if(s==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${t.kind}`)})}var O1=/\{\{slot:([\w-]+)\}\}/g;function Ss(e,t){let o=e.slots??{};for(let r of Object.keys(t.slots??{}))if(!(r in o))throw new Error(`${e.id} has no slot "${r}"`);let n={};for(let[r,i]of Object.entries(o)){let s=t.slots?.[r]??go(xh(i));if(s.pieces.length>Tt)throw new Error(`${e.id} slot "${r}" holds more than ${Tt} pieces`);let a=new Set;for(let l of s.pieces){let c=si(l.entry);if(Ne(l.id)){if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id);continue}if(!(c in to))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!i.blocks[c])throw new Error(`${e.id} slot "${r}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(Mh(c)){Rh(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id)}if(s.grid){for(let l of s.pieces)if(!l.cell)throw new Error(`${e.id} slot "${r}": "${l.id}" has no cell`)}n[r]=s}return n}function P1(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function _h(e,t,o,n,r,i=!1){if(t==="wrapper"&&n.canvas)return I1(e,o,n.canvas,r,i);let s=Ss(o,n),a=e,l=new Set;for(;/\{\{slot:/.test(a);)if(a=a.replace(O1,(p,d)=>{if(l.has(d)&&t!=="wrapper")throw new Error(`${o.id} slot "${d}" shows twice`);return l.add(d),c(d)}),l.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return a;function c(p){let d=P1(o,p,t);return Eh(d,s[p],u=>{if(Ne(u.id))return ml(u.id.slice(3));let m=ai(d,u),h=bl(r(m),m,u.id);return typeof u.entry!="string"?wl(h,u.entry,f=>`<!-- |field_${f}| -->`):(u.settings&&gl(`${o.id} slot "${p}" ${u.entry}`,$h(h),u.settings),Ah(h,u.settings))},i?`${o.section}/${p}`:void 0)}}function I1(e,t,o,n,r){let i=t.slots??{},s=[];for(let[d,u]of Object.entries(i))for(let m of Object.values(u.blocks)){let h=n(m),f=/\{\{slot:([\w-]+)\}\}/.exec(h);f&&s.push({slot:d,holds:f[1],html:h})}let a=ah(e,t.id,s),l=d=>Object.keys(i).find(u=>i[u].default.includes(d))??Object.keys(i).find(u=>!!i[u].blocks[d]),c=new Set;return lh(a,o,d=>{if(c.has(d.id))throw new Error(`${t.id} canvas holds "${d.id}" twice`);c.add(d.id);let u=si(d.entry);if(u===d.id&&i[d.id]&&a.chains.get(d.id)?.length){let x=a.chains.get(d.id),v=x[x.length-1];return{html:`${v.open}${v.close||`</${v.tag}>`}`,chain:x.slice(0,-1)}}if(Ne(d.id))throw new Error(`${t.id} canvas: moved elements are not on canvases yet`);if(!(u in to))throw new Error(`Unknown piece "${u}"`);let m=d.block?Object.keys(i)[0]:l(u),h=m?i[m]:void 0;if(!m||!h||!d.block&&!h.blocks[u])throw new Error(`${t.id} has no place for "${u}"`);if(d.block&&!/^[\w-]+$/.test(d.block))throw new Error(`Bad block id ${d.block}`);let y=ai(h,d),b=bl(n(y),y,d.id).replace(/\s*\{\{slot:[\w-]+\}\}\s*/g,"");if(Mh(u))Rh(d.entry),b=wl(b,d.entry,x=>`<!-- |field_${x}| -->`);else{if(typeof d.entry!="string")throw new Error(`"${u}" takes no settings`);d.settings&&gl(`${t.id} canvas ${d.entry}`,$h(b),d.settings),b=Ah(b,d.settings)}return{html:ol(b,u),chain:a.chains.get(m)??[]}},r?`${t.section}/main`:void 0)}function Oh(e,t,o,n=!1,r=()=>{}){if(!e.includes("<mw-slotset"))return e;let i=Ss(t,o);return e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(s,a,l)=>{let c=new Map;for(let h of l.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))c.set(h[1],h[2]);let p=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],d=p?JSON.parse(p):{},u=i[a];if(!u)throw new Error(`${t.id} has no slot "${a}"`);let m=t.slots[a];return Eh(m,u,h=>{if(Ne(h.id))return ml(h.id.slice(3));let f=ai(m,h),y=bl(c.get(_1(h))??(h.block?r(h.block):void 0)??"",f,h.id);return typeof h.entry!="string"?wl(y,h.entry,b=>d[b]??""):(h.settings&&gl(`${t.id} slot "${a}" ${h.entry}`,[...y.matchAll(/<mw-f k="(\w+)">/g)].map(b=>({role:b[1],label:""})),h.settings),M1(y,h.settings))},n?`${t.section}/${a}`:void 0)})}function Ph(e,t,o,n){if(!e.slots)return t;let r=Ss(e,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)Ne(c.id)||i.add(ai(e.slots[a],c));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[t,...s].join(`
`):t}function Ih(e,t,o){let n={...e.fields};if(!e.slots)return n;let r=Ss(e,t);for(let[i,s]of Object.entries(r))for(let a of s.pieces){if(Ne(a.id))continue;let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[p,d]of Object.entries(o(ai(e.slots[i],a))??{}))c?.hide?.includes(p)||(n[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function zh(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var Fh=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Nh(e){let t=dn[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function z1(e,t){let o=dn[e],n=Fh(t?.words?.trim()||o.label),r=t?.emoji?.trim(),i=t&&r&&wi(r)?t.show:"words";if(i==="words"&&n===o.label)return Nh(e);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Fh(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${e}'>${l}${c}</${s}>`}function Bh(e,t){if(!t)return e;for(let o of bi){let n=z1(o,t[o]),r=Nh(o);n!==r&&(e=F1(e,r,n))}return e}function F1(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var N1=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function Dh(e,t){return t==="all"?e:e.replace(N1,(o,n)=>t.has(n)?o:"")}function Hh(e,t,o,n={}){let r={};for(let x of tt){let v=e.parts[x].part,w=t.parts[v];if(!w)throw new Error(`Preview data for ${v} is not loaded`);if(w.manifest.section!==x)throw new Error(`${v} is a ${w.manifest.section} part, not ${x}`);r[x]=w}let i=e.layout?.page,s=ic(i);s&&(r.header={...r.header,manifest:ks(r.header.manifest,i)});let a=Object.fromEntries(tt.map(x=>{let v=r[x];return[x,{manifest:v.manifest,css:Ph(v.manifest,v.css,Zn(e,x),w=>v.blocks[w]?.css??t.blocks?.[w]?.css??"")}]})),l=wh(e,a,{...t.base,wrapper:""}),c=x=>r[x].pages[o],p={...t.page.cores,"core-CSS":`<style>
${l.css}
</style>`};if(n.markPieces){let x=v=>`<mw-mark data-k="${v}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${x("ad")}${p["core-BOARD_HEADER"]??""}${x("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${x("cr")}${p["core-COPYRIGHT"]}${x("crend")}`)}let d=e.layout?.boxes??{},u={};for(let x of["header","navigation"]){let v=tt.find(U=>r[U].manifest.slot===x),w=v?c(v)?.wrapper:void 0,R=w!==void 0&&v==="header"?w+s:w;if(!v||!R)continue;let D=r[v];u[x]=_h(R,"wrapper",D.manifest,Zn(e,v),U=>t.page.blocks?.[U]??D.blocks[U]?.html??t.blocks?.[U]?.html??"",n.markPieces)}let m=fl(u,d),h=x=>m[x]!==void 0?en(m[x],e,p):"",f=tt.map(x=>{let v=c(x)?.crumbs;return v?en(v,e,p):""}).join(""),y=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(x,v,w)=>{let R=c(v),D=R?.regions[Number(w)];if(D===void 0)throw new Error(`${r[v].manifest.id} has no region ${w} on the ${o} page`);let U=v,z=Oh(D,r[U].manifest,Zn(e,U),n.markPieces,G=>t.blocks?.[G]?.html);return en(fl({r:z},d).r,e,R.values)}),b=en(t.page.shell,e,{...l.raw,...p,"core-BOARD":y,...bh(e,r.navigation.manifest,{header:h("header"),navigation:h("navigation"),crumbs:f},n.markPieces),"license-comment":""});return b=Dh(b,n.inspect?"all":Ku(e)),e.tokens.menuIcons||(b=Vu(b)),b=Bh(b,e.tokens.buttons),n.theme&&(b=b.replace("<html",`<html data-theme="${n.theme}"${n.extra?` data-mw-theme="x${n.extra}"`:""}`)),{html:b,issues:l.issues}}var Vh="A-Za-z0-9_-",vl=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,Cs=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function jh(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function Wh(e,t=Math.random){let o=new Set;for(let u of e.matchAll(vl))for(let m of u[3].split(/\s+/))m&&o.add(m);let n=new Set,r=[];for(let u of e.matchAll(Cs)){jh(u[2],m=>(n.add(m),m));for(let m of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(m[1])}let i=e.replace(Cs,"").replace(vl," "),s=u=>new RegExp(`(^|[^${Vh}])${u.replace(/[-]/g,"\\-")}($|[^${Vh}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(h=>u.includes(h))||s(u))continue;let m;do m="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(m));c.add(m),l.set(u,m),a[m]=u}let p=u=>l.get(u)??u;return{html:e.replace(vl,(u,m,h,f)=>`${m}${h}${f.split(/(\s+)/).map(p).join("")}${h}`).replace(Cs,(u,m,h,f)=>m+jh(h,p)+f),map:a}}function Uh(e){return e.replace(Cs,(t,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}var B1={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},D1=["wrapper","profile","memberlist_row","mini_profile","post_row"],Lo="Can't go here.";function Es(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function yl(e,t){if(e.fields&&!D1.includes(t))return`${Lo} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${Lo} This piece only works in the page frame.`;let o=e.fits.find(r=>r!==t)??e.fits[0],n=o?B1[o]:void 0;return n?`${Lo} This piece shows ${n}.`:`${Lo} This spot does not take this piece.`}var Ls=class extends Error{},de=e=>{throw new Ls(e)};function ft(e){let t=e.entry;return typeof t=="string"?to[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function Yh(e,t,o){let n=structuredClone(e),r=[],i=new Set;try{El(n,t,Qt(n,o),r,i)}catch(a){if(a instanceof Ls||cd(a))return{ok:!1,reason:a.message};throw a}let s=Ii(n,o,i);return s.length?{ok:!1,reason:s[0]}:{ok:!0,spec:n,notes:r}}function Gh(e,t,o){let n=/^slot:([^/]+)\/([\w-]+)$/.exec(o);if(!n)return null;let r=t.parts[n[1]]?.section;return r&&e.parts[r]?.part===n[1]?{section:r,slot:n[2]}:null}function xl(e,t,o){let n=o(e.layout?.boxes[t]?.pieces??[]);_r(e,t,n.length?{pieces:n}:null)}function ht(e,t,o,n){let r=e.parts[t.section],i=r&&o.parts[r.part]?.slots[t.slot];if(!r||!i)return de(`There is no spot "${t.slot}" here`);let s=jo(t.section,i.template);return n.add(s),{spec:e,ref:t,pick:r,def:i,a:structuredClone(gn(e,t.section,i,t.slot)),component:s,lib:o}}function mt(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,r)=>Wo(n.cell,r.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;_r(e.spec,Zt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(go(e.def))?null:t)}function Sl(e){e.a.grid||(e.a.lined&&de("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=Or(e.a,e.def))}function Zh(e,t){let o=e.a.grid;if(!(!t||!o||o.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=qe||de("That place is outside the grid");for(let n of e.a.pieces){let r=t.cells.find(a=>a.id===n.id)?.cell;if(!n.cell||!r)continue;let i=Math.round(r.r),s=Math.round(r.h);i>=1&&s>=1&&i+s-1<=qe||de("That place is outside the grid"),n.cell={...n.cell,r:i,h:s}}e.a.grid={...o,rows:t.rows,fine:!0}}}var Jh=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),Cl=(e,t)=>e.section===t.section&&e.slot===t.slot;function co(e,t){let o=e.a.pieces.findIndex(r=>r.id===t);if(o<0)return de("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function qh(e){return e.filter(o=>!o.hidden&&!o.phone?.hide).map((o,n)=>({p:o,k:o.phone?.order??n,i:n})).sort((o,n)=>o.k-n.k||o.i-n.i).map(o=>o.p)}function Xh(e,t){let o=t.every((n,r)=>n===e.filter(i=>!i.hidden&&!i.phone?.hide)[r]);for(let n=0;n<e.length;n++){let r=e[n],i=t.indexOf(r),s={...r.phone?.hide?{hide:!0}:{},...!o&&i>=0?{order:i}:{}},a={...r};s.hide||s.order!==void 0?a.phone=s:delete a.phone,e[n]=a;let l=t.indexOf(r);l>=0&&(t[l]=a)}}function Kh(e,t){let o=co(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:r,layer:i,phone:s,...a}=o.piece;return s?.hide?{...a,phone:{hide:!0}}:a}function kl(e,t,o){e.a.pieces.some(a=>a.id===t.id)&&de(`${ft(t)} is already in this spot`);let n=Ne(t.id)?H1(e,t.id.slice(3)):V1(e.lib,e.def,t);if(n&&de(n),o.kind==="insert"){e.a.grid&&de("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(p=>!p.hidden),l=Math.max(0,Math.min(a.length,Math.round(o.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}Sl(e),Zh(e,o.fine);let r=Ci(o.cell,e.a.grid.cols),i=o.cell;if(!r||r.c!==i.c||r.w!==i.w||r.r!==i.r||r.h!==i.h||r.r+r.h-1>qe)return de("That place is outside the grid");let s=em(e.a.pieces,r);e.a.pieces.push({...t,cell:r,...s?{layer:s}:{}})}function H1(e,t){let o=fa(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return o?o.startsWith("cannot go in")?yl({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):o.startsWith("stays in")?`${Lo} It stays with the rest of its template.`:o==="cannot move inside itself"?`${Lo} That spot is inside it.`:o.startsWith("is read by a script")?`${Lo} The skin's script looks for it where it is.`:`${Lo} This part stays where it is.`:null}function V1(e,t,o){if(!ma(e,t,o))return null;let n=Jt(t,o),r=n?e.scope?.[n]:void 0;return r?yl(Es(r),t.template):`${Lo} This spot does not take ${ft(o)}.`}function Qh(e,t){return(Rt(e.spec,e.lib).get(e.component)??[]).flatMap(n=>n.arrangement.pieces.filter(r=>!(t&&Cl(n,t.slot)&&r.id===t.id)))}function j1(e,t,o,n,r){let i=st(e.entry),s=Jt(t.def,e),{block:a,...l}=e,c=o.def.blocks[i]?l:{...l,...s?{block:s}:{}};Jt(o.def,c)!==s&&c.settings&&(delete c.settings,r.push(`${ft(c)} takes this spot's look, so its settings start fresh`));let p=Qh(o,{slot:n,id:n.id});if(p.some(d=>d.id===c.id)){let d=Xe(c.entry)?Oi(p,i):_i(p);if(!d)return de(`This part of the skin has ${ft(c)} as many times as it can`);c.id=d}return c}function W1(e,t){let o=e.grid.cols,n=e.pieces.filter(i=>!i.hidden&&i.cell).map(i=>i.cell),r={...t,c:t.c+t.w};return r.c+r.w-1<=o&&!n.some(i=>hn(i,r))?r:{...t,r:Math.min(qe-t.h+1,Jh(e.pieces)+1)}}function em(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&hn(n.cell,t));return o.length?Math.min(pn,Math.max(...o.map(n=>n.layer??0))+1):0}function U1(e,t,o,n,r){let i=Math.floor(t/e),s=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-s+1:i,p={c:s,w:c,r:o,h:1};return n&&(p.x=n),r&&(p.y=r),s+=c,p})}function El(e,t,o,n,r){switch(t.t){case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return ld(e,t,o,n);case"drop":{let i=ht(e,t.piece,o,r),s=Cl(t.piece,t.target.slot),a=s?i:ht(e,t.target.slot,o,r),l=Kh(i,t.piece.id),c=s||Ne(l.id)?l:j1(l,i,a,t.piece,n);kl(a,c,t.target),mt(i),s||mt(a);return}case"add":{let i=ht(e,t.target.slot,o,r),s=structuredClone(t.entry);Xe(s)||(s.kind==="link"?mo(s.label)&&Un(s.href):s.kind==="fact"?mo(s.label)&&Number.isInteger(s.field)&&s.field>0:Gn(s.text))||de("That piece needs its words checked");let a=Rt(e,o).get(i.component)??[],l=st(s),c=Xe(s)?Oi(bn(a),l):_i(bn(a));if(!c)return de(`This part of the skin has ${ft({entry:s})} as many times as it can`);let p=i.def.blocks[l]?void 0:t.block??a.map(u=>u.def.blocks[l]).find(u=>u);kl(i,{id:c,entry:s,...p?{block:p}:{}},t.target),mt(i);return}case"copy":{let i=ht(e,t.piece,o,r),s=co(i,t.piece.id);s.list!=="pieces"&&de("Show it first");let a=Jt(i.def,s.piece);a&&o.scope?.[a]?.copyable===!1&&de(`${ft(s.piece)} holds a spot of its own, so it can't be copied`);let l=Qh(i),c=Xe(s.piece.entry)?Oi(l,st(s.piece.entry)):_i(l);if(!c)return de(`This part of the skin has ${ft(s.piece)} as many times as it can`);let{cell:p,layer:d,hidden:u,...m}=structuredClone(s.piece),h={...m,id:c};if(i.a.grid&&p){let f=W1(i.a,p),y=em(i.a.pieces,f);i.a.pieces.push({...h,cell:f,...y?{layer:y}:{}})}else i.a.pieces.splice(s.i+1,0,h);n.push(`${ft(h)} copied`),mt(i);return}case"resize":{let i=ht(e,t.piece,o,r);Sl(i),Zh(i,t.fine);let s=co(i,t.piece.id);s.list!=="pieces"&&de("Show it first");let a=s.piece.cell,l={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(l.c<1||l.r<1)&&de("It does not fit there"),(l.w<1||l.h<1||l.c+l.w-1>i.a.grid.cols||l.r+l.h-1>qe)&&de("It does not fit there"),s.piece.cell=l,mt(i);return}case"align":{let i=ht(e,t.piece,o,r);Sl(i);let s=co(i,t.piece.id);s.list!=="pieces"&&de("Show it first");let a={...s.piece.cell};for(let l of["x","y"]){if(!(l in t))continue;let c=t[l];c===void 0?delete a[l]:no.includes(c)?a[l]=c:de("Unknown line-up")}s.piece.cell=a,mt(i);return}case"remove":{let i=ht(e,t.piece,o,r);if(Ne(t.piece.id)){let s=co(i,t.piece.id);i.a.pieces[s.i]={...s.piece,hidden:!0}}else Kh(i,t.piece.id);mt(i);return}case"dropEl":{if(!o.elements)return de("This library cannot move elements");let i=ga(e,t.el),s=i&&Gh(e,o,i.key);if(s)return El(e,{t:"drop",piece:{...s,id:`el:${t.el}`},target:t.target},o,n,r);i&&xl(e,i.key,l=>l.filter(c=>c.id!==`el:${t.el}`));let a=ht(e,t.target.slot,o,r);kl(a,{id:`el:${t.el}`,entry:Rr},t.target),mt(a);return}case"hideEl":case"showEl":{let i=ga(e,t.el),s=i&&Gh(e,o,i.key);if(s)return El(e,{t:t.t==="hideEl"?"hide":"show",piece:{...s,id:`el:${t.el}`}},o,n,r);let a=`el:${t.el}`;if(t.t==="showEl"){if(!i)return de("It shows already");xl(e,i.key,c=>c.filter(p=>p.id!==a));return}if(i)return de("It is hidden already");if(!o.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return de("This part stays where it is");let l=t.el.replace(/\.\d+$/,"");if(l===t.el)return de("Hide the whole piece instead");xl(e,`el:${l}`,c=>[...c,{id:a,entry:Rr,hidden:!0}]);return}case"hide":case"show":{let i=ht(e,t.piece,o,r),s=co(i,t.piece.id);if(s.list==="held"==(t.t==="hide"))return de(t.t==="hide"?"It is hidden already":"It shows already");let a={...s.piece};t.t==="hide"?a.hidden=!0:(delete a.hidden,i.a.grid&&(!a.cell||a.cell.c+a.cell.w-1>i.a.grid.cols)&&(a.cell={c:1,w:i.a.grid.cols,r:Math.min(qe,Jh(i.a.pieces)+1),h:1})),i.a.pieces[s.i]=a,mt(i);return}case"layer":{let i=ht(e,t.piece,o,r);if(!i.a.grid)return de("Only pieces placed freely stack");let s=co(i,t.piece.id);s.list!=="pieces"&&de("Show it first");let a=s.piece.layer??0,l=i.a.pieces.filter(d=>d!==s.piece&&!d.hidden).map(d=>d.layer??0),c={front:Math.max(a,...l.map(d=>d+1)),back:Math.min(a,...l.map(d=>d-1)),forward:a+1,backward:a-1}[t.to],p=Math.max(-pn,Math.min(pn,c));if(p===a)return de(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");s.piece.layer=p,mt(i);return}case"phoneHide":{let i=ht(e,t.piece,o,r),s=co(i,t.piece.id);if(s.list==="held")return de("It is hidden everywhere already");if(!!s.piece.phone?.hide===t.hide)return de(t.hide?"It is hidden on phones already":"It shows on phones already");let a={...s.piece};t.hide?a.phone={hide:!0}:delete a.phone,i.a.pieces[s.i]=a,Xh(i.a.pieces,qh(i.a.pieces)),mt(i);return}case"phoneOrder":{let i=ht(e,t.piece,o,r),s=co(i,t.piece.id);if(s.list==="held"||s.piece.phone?.hide)return de("It does not show on phones");let a=qh(i.a.pieces),l=a.indexOf(s.piece),c=t.dir==="up"?l-1:l+1;if(c<0||c>=a.length)return de(t.dir==="up"?"It is first on phones already":"It is last on phones already");[a[l],a[c]]=[a[c],a[l]],Xh(i.a.pieces,a),mt(i);return}case"freeUp":{let i=ht(e,t.slot,o,r);if(i.a.grid)return de("This spot already places pieces freely");let{lined:s,...a}=i.a;i.a=Or(a,i.def),mt(i);return}case"lineUp":{let i=ht(e,t.slot,o,r);if(!i.a.grid&&i.a.lined)return de("This spot already keeps its pieces in a line");let s=({cell:l,layer:c,...p})=>p,a=i.a.pieces.filter(l=>!l.hidden);i.a.grid&&a.sort((l,c)=>Wo(l.cell,c.cell)),i.a={pieces:[...a.map(s),...i.a.pieces.filter(l=>l.hidden).map(s)],lined:!0},mt(i);return}case"finer":{let i=ht(e,t.slot,o,r);if(!i.a.grid)return de("Turn on Place freely first");if(i.a.grid.cols*2>Yt)return de("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let s of i.a.pieces)s.cell&&(s.cell={...s.cell,c:s.cell.c*2-1,w:s.cell.w*2});mt(i);return}case"split":{let i=ht(e,t.piece,o,r),s=co(i,t.piece.id);s.list!=="pieces"&&de("Show it first");let a=st(s.piece.entry),l=vi[a];if(!l)return de(`${ft(s.piece)} does not split`);let c=Rt(e,o).get(i.component)??[],p=new Set(bn(c).map(u=>u.id)),d=l.filter(u=>i.def.kinds.includes(u)&&!p.has(u));if(d.length||de("Nothing to split into here"),i.a.grid){let u=s.piece.cell;u.w<d.length&&de(`Make it at least ${d.length} columns wide first`);let m=U1(d.length,u.w,u.r,"start").map(h=>({...h,c:h.c+u.c-1,h:u.h}));i.a.pieces.splice(s.i,1,...d.map((h,f)=>({id:h,entry:h,cell:m[f]})))}else i.a.pieces.splice(s.i,1,...d.map(u=>({id:u,entry:u})));mt(i);return}case"settings":{let i=ht(e,t.piece,o,r),s=co(i,t.piece.id);Xe(s.piece.entry)||de("Edit this piece's words instead");let a=t.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete s.piece.settings;else{a.hide&&!a.hide.every(c=>/^\w+$/.test(c))&&de("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([c,p])=>/^\w+$/.test(c)&&mo(p))&&de("A label needs 1 to 40 characters, with no < or >");let l={};a.hide?.length&&(l.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(l.labels={...a.labels}),s.piece.settings=l}mt(i);return}case"box":{let i=ht(e,t.slot,o,r);if(!i.a.grid)return de("Turn on Place freely first");let s={...i.a.grid},a=t.box,l=(c,p,d)=>c===void 0||Number.isInteger(c)&&c>=p&&c<=d;if((!l(a.cols,1,Yt)||!l(a.rows,1,qe)||!l(a.gapX,0,qn)||!l(a.gapY,0,qn)||!l(a.rowMin,0,xi))&&de("That setting is out of range"),a.rows!==void 0&&(s.rows=a.rows),"rows"in a&&a.rows===void 0&&delete s.rows,a.gapX!==void 0&&(s.gapX=a.gapX),a.gapY!==void 0&&(s.gapY=a.gapY),a.rowMin!==void 0&&(s.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==s.cols){let c=s.cols,p=a.cols,d=u=>{let m=Math.min(p,Math.floor((u.c-1)*p/c)+1),h=Math.max(1,Math.min(p-m+1,Math.round(u.w*p/c)));return{...u,c:m,w:h}};s.cols=p;for(let u of i.a.pieces)u.cell&&(u.cell=d(u.cell))}i.a.grid=s,mt(i);return}case"reset":{let i=ht(e,t.slot,o,r),s=(Rt(e,o).get(i.component)??[]).filter(u=>!Cl(u,t.slot)),a=new Map;for(let u of Rt(e,o).get(i.component)??[])for(let m of u.def.default)a.set(m,(a.get(m)??0)+1);let l=new Map;for(let u of bn(s))Xe(u.entry)&&l.set(u.id,(l.get(u.id)??0)+1);let c=go(i.def),p=u=>(l.get(u.id)??0)<Math.max(1,a.get(u.id)??0),d=c.pieces.filter(u=>!p(u));for(let u of d)n.push(`${ft(u)} stays where you put it`);i.a={...c,pieces:c.pieces.filter(p)},mt(i);return}}}var tm=/image|portrait|avatar|picture|photo/,G1={start:"Start",center:"Middle",end:"End"},mr=null,ge=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n};function po(e,t,o=!1){let n=ge("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function om(e,t,o,n,r={}){let i=ge("div",{class:"tune-slot"});e.append(i);let s="id"in t?t.id:null,a=()=>{i.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let p={section:t.section,slot:t.slot},d=gn(o.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,m=r.label??c.label;i.classList.toggle("tune-grid",!!d.grid);let h=(w,R,D)=>{let U=o.dispatch(w);if(!U.ok){let z=R.querySelector(":scope > .tune-slot-error");z||R.append(z=ge("p",{class:"tune-note tune-slot-error",role:"alert"})),z.textContent=U.reason;return}D&&(mr=`${u}/${D}`),i.isConnected&&a()};i.append(ge("p",{class:"tune-slot-title"},`${m}: ${d.grid?"pieces placed freely":"pieces in order"}`));let f=ge("div",{class:"tune-row tune-slot-free"}),y=ge("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(y.checked=!!d.grid,y.addEventListener("change",()=>h(y.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},f)),f.append(y,ge("label",{for:y.id},"Place freely")),d.grid&&d.grid.cols*2<=Yt){let w=po("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);w.addEventListener("click",()=>h({t:"finer",slot:p},f)),f.append(w)}i.append(f),!d.grid&&!d.lined&&i.append(ge("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let b=ge("ol",{class:"tune-slot-list"}),x=fo(d),v=Ro(d);if((!s||!x.some(w=>w.id===s))&&(s=x[0]?.id??null),x.forEach((w,R)=>{let D={...p,id:w.id},U=ft(w),z=ge("li",{tabindex:"0","data-piece":w.id,"aria-label":U});"id"in t&&w.id===t.id&&z.classList.add("tune-slot-focus"),z.append(ge("span",{class:"tune-slot-name"},U));let G=ge("div",{class:"tune-piece-tools"});if(d.grid){if(w.id!==s){let se=po("Place",`Place ${U}`);se.addEventListener("click",()=>{s=w.id,mr=`${u}/${w.id}`,a()}),G.append(se)}}else{let se=po("\u2191",`Move ${U} up`,R===0),he=po("\u2193",`Move ${U} down`,R===x.length-1);se.addEventListener("click",()=>h({t:"drop",piece:D,target:{kind:"insert",slot:p,index:R-1}},z)),he.addEventListener("click",()=>h({t:"drop",piece:D,target:{kind:"insert",slot:p,index:R+1}},z)),G.append(se,he)}let Y=po("Hide",`Hide ${U}`);Y.addEventListener("click",()=>h({t:"hide",piece:D},z));let ve=po("Take out",`Take out ${U}`);if(ve.addEventListener("click",()=>h({t:"remove",piece:D},z)),G.append(Y,ve),z.append(G),z.addEventListener("keydown",se=>{if(se.target!==z)return;let he=w.cell,De=null;if(!d.grid)se.key==="ArrowUp"&&R>0&&(De={t:"drop",piece:D,target:{kind:"insert",slot:p,index:R-1}}),se.key==="ArrowDown"&&R<x.length-1&&(De={t:"drop",piece:D,target:{kind:"insert",slot:p,index:R+1}});else if(he){let Me={ArrowLeft:{c:he.c-1},ArrowRight:{c:he.c+1},ArrowUp:{r:he.r-1},ArrowDown:{r:he.r+1}}[se.key];Me&&(De={t:"drop",piece:D,target:{kind:"cell",slot:p,cell:{...he,...Me}}})}De&&(se.preventDefault(),h(De,z,w.id))}),d.grid&&w.cell&&w.id===s){z.append(q1(D,w.cell,d.grid.cols,h));let se=ge("div",{class:"tune-row tune-slot-layer"},ge("span",{},`Layer ${w.layer??0}`));for(let[Me,T]of[["forward","Bring forward"],["backward","Send back"]]){let F=po(T,`${T}: ${U}`);F.addEventListener("click",()=>h({t:"layer",piece:D,to:Me},se,D.id)),se.append(F)}z.append(se);let he=st(w.entry),De=x.filter(Me=>Me!==w&&Me.cell&&hn(Me.cell,w.cell)).map(Me=>st(Me.entry));if(tm.test(he)?null:De.some(Me=>tm.test(Me))?w:null){let Me=ge("div",{class:"tune-slot-advice",role:"note"},ge("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),T=c.blocks[he]?`${c.blocks[he]}@0`:null;if(T&&r.shade){let F=r.shaded?.(T)??!1,Z=po(F?"Shade added":"Add a shade behind the words","Add a shade behind the words",F);Z.addEventListener("click",()=>{r.shade(T),mr=`${u}/${w.id}`,a()}),Me.append(Z)}z.append(Me)}}let Se=typeof w.entry=="string"?r.facts?.[st(w.entry)]:void 0;Se&&z.append(X1(D,w.settings??{},Se,h)),b.append(z)}),i.append(b),x.length||i.append(ge("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),v.length){let w=ge("div",{class:"tune-slot-held"},ge("p",{class:"tune-slot-title"},"Hidden")),R=ge("ul",{class:"tune-slot-list"});for(let D of v){let U={...p,id:D.id},z=ft(D),G=ge("li",{tabindex:"0","data-piece":D.id,"aria-label":`${z}, hidden. Press Enter to show it.`}),Y=()=>h({t:"show",piece:U},G,D.id),ve=po("Show",`Show ${z}`);ve.addEventListener("click",Y),G.addEventListener("keydown",Se=>{Se.key==="Enter"&&Se.target===G&&(Se.preventDefault(),Y())}),G.append(ge("span",{class:"tune-slot-name"},z),ge("div",{class:"tune-piece-tools"},ve)),R.append(G)}w.append(R),i.append(w)}if(o.spec().layout?.boxes[Zt(l.part,t.slot)]){let w=ge("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),R=ge("div",{},w);w.addEventListener("click",()=>h({t:"reset",slot:p},R)),i.append(R)}if(mr?.startsWith(`${u}/`)){let w=mr.slice(u.length+1);mr=null,[...i.querySelectorAll("li[data-piece]")].find(R=>R.dataset.piece===w)?.focus()}};a()}function q1(e,t,o,n){let r=ge("div",{class:"tune-cell"}),i={section:e.section,slot:e.slot},s=l=>({t:"drop",piece:e,target:{kind:"cell",slot:i,cell:{...t,...l}}}),a=[["Column",t.c,1,o-t.w+1,l=>s({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>s({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,p,d,u]of a){let m=ge("div",{class:"tune-row tune-stepper"},ge("span",{},l)),h=po("\u2212",`${l} down`,c<=p),f=po("+",`${l} up`,c>=d);h.addEventListener("click",()=>n(u(c-1),m,e.id)),f.addEventListener("click",()=>n(u(c+1),m,e.id)),m.append(h,ge("output",{"aria-label":l},String(c)),f),r.append(m)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=ge("div",{class:"tune-row"}),d=ge("select",{"aria-label":c});d.append(ge("option",{value:""},"Fill its cells"),...no.map(u=>ge("option",{value:u},G1[u]))),d.value=t[l]??"",d.addEventListener("change",()=>n({t:"align",piece:e,[l]:d.value||void 0},p,e.id)),p.append(ge("label",{},c),d),r.append(p)}return r}function X1(e,t,o,n){let r=ge("details",{class:"tune-slot-piece"},ge("summary",{},"Which facts show, and their words")),i=s=>{let a=structuredClone(t);s(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:e,settings:a.hide||a.labels?a:null},r)};for(let s of o){let a=ge("div",{class:"tune-slot-fact"}),l=ge("input",{type:"checkbox","aria-label":`Show ${s.label}`});l.checked=!t.hide?.includes(s.role),l.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(l.checked?p.delete(s.role):p.add(s.role),o.every(d=>p.has(d.role))){l.checked=!0;let d=r.querySelector(":scope > .tune-slot-error");d||r.append(d=ge("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}i(d=>d.hide=o.map(u=>u.role).filter(u=>p.has(u)))});let c=ge("input",{type:"text",maxlength:"40",placeholder:s.label,"aria-label":`Words for ${s.label}`});c.value=t.labels?.[s.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();i(d=>{let u={...d.labels??{}};p&&p!==s.label?u[s.role]=p:delete u[s.role],d.labels=u})}),a.append(l,c),r.append(a)}return r.append(ge("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}var Be=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n},K1=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function Ll(e,t){let o=Pi(e,t);return o?.cls?K1(o.cls.split(/\s+/)[0]):o?.tag?`${o.tag} element`:"Element"}var on=(e,t)=>Ne(t.id)?Ll(e,t.id.slice(3)):ft(t);function $l(e,t,o,n){let r=Be("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(r);let i=()=>{r.replaceChildren();let s=Rt(o.spec(),n).get(t)??[],a=o.selected(),l=(d,u)=>{let m=o.dispatch(d);if(!m.ok){u.append(Be("p",{class:"tune-note tune-slot-error",role:"alert"},m.reason));return}i()},c=new Set;for(let{section:d,slot:u,def:m,arrangement:h}of s){c.add(m.template);let f=Be("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Be("span",{class:"tune-layers-label"},m.label)),y=Be("ul",{role:"group"});if(f.append(y),o.phone){let x=m.kinds.filter(v=>!oo.includes(v));if(x.length){let v=Be("select",{class:"tune-layers-add","aria-label":`Add a piece to ${m.label}`},Be("option",{value:""},"Add a piece\u2026"),...x.map(w=>Be("option",{value:w},ft({entry:w}))));v.addEventListener("change",()=>{let w=v.value;if(!w)return;let R=fo(h),D=h.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:h.grid.cols,r:Math.min(qe,R.reduce((U,z)=>Math.max(U,z.cell?z.cell.r+z.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:R.length};l({t:"add",entry:w,target:D},f)}),f.insertBefore(v,y)}}let b=fo(h);h.grid&&b.sort((x,v)=>Wo(x.cell,v.cell));for(let x of b){let v={section:d,slot:u,id:x.id},w=`${d}/${u}/${x.id}`,R=Be("li",{role:"treeitem",class:"tune-layers-row","data-piece":w});a===w&&R.setAttribute("aria-selected","true");let D=Be("button",{type:"button",class:"tune-link"},on(n,x));D.addEventListener("click",()=>o.select(v));let U=Be("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${on(n,x)}`},"Hide");if(U.addEventListener("click",()=>l(Ne(x.id)?{t:"hideEl",el:x.id.slice(3)}:{t:"hide",piece:v},R)),R.append(D,U),!Ne(x.id)){let z=on(n,x),G=!!x.phone?.hide,Y=Be("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(G),"aria-label":`${G?"Show":"Hide"} ${z} on phones`},G?"Show on phones":"Hide on phones");if(Y.addEventListener("click",()=>l({t:"phoneHide",piece:v,hide:!G},R)),R.append(Y),!G){let ve=Be("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${z} up on phones`},"Phone \u2191");ve.addEventListener("click",()=>l({t:"phoneOrder",piece:v,dir:"up"},R));let Se=Be("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${z} down on phones`},"Phone \u2193");Se.addEventListener("click",()=>l({t:"phoneOrder",piece:v,dir:"down"},R)),R.append(ve,Se)}if(o.phone&&(Xe(x.entry)||ro.test(x.id))){let ve=Be("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${z}`},"Copy");ve.addEventListener("click",()=>l({t:"copy",piece:v},R)),R.append(ve)}}if(h.grid&&!o.phone){let z=Be("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${on(n,x)} forward`},"\u2191");z.addEventListener("click",()=>l({t:"layer",piece:v,to:"forward"},R));let G=Be("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${on(n,x)} back`},"\u2193");G.addEventListener("click",()=>l({t:"layer",piece:v,to:"backward"},R)),R.append(z,G)}if(Yn.test(x.id)||ro.test(x.id)){let z=Be("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${on(n,x)}`},"Delete");z.addEventListener("click",()=>l({t:"remove",piece:v},R)),R.append(z)}y.append(R)}for(let x of Ro(h)){let v={section:d,slot:u,id:x.id},w=Be("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${x.id}`}),R=Be("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${on(n,x)}`},"Show");R.addEventListener("click",()=>l(Ne(x.id)?{t:"showEl",el:x.id.slice(3)}:{t:"show",piece:v},w)),w.append(Be("span",{},`${on(n,x)} (hidden)`),R),y.append(w)}r.append(f)}let p=[];for(let[d,u]of Object.entries(o.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let m of Ro(u)){let h=Pi(n,m.id.slice(3));h&&h.fits.some(f=>c.has(f))&&p.push(m.id.slice(3))}if(p.length){let d=Be("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Be("span",{class:"tune-layers-label"},"Hidden parts")),u=Be("ul",{role:"group"});for(let m of p){let h=Be("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":m}),f=Be("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${Ll(n,m)}`},"Show");f.addEventListener("click",()=>l({t:"showEl",el:m},h)),h.append(Be("span",{},`${Ll(n,m)} (hidden)`),f),u.append(h)}d.append(u),r.append(d)}};return i(),e.append(Be("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:i}}var $s="The layout's own",Pt=e=>`${e} px`,nn=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,As=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],Ms=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],Al=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function rm(e,t){J1();let{el:o,row:n}=e,{now:r,set:i}=t,s=(T,F,Z,Le,$e,ze,Mt,Ae,He,te=!1)=>{let le=Math.min(ze,Math.max($e,Math.round(Le/Mt)*Mt)),Ye=n(T,F,e.slider($e,ze,Mt,Z??le,Ae,bt=>{Ye.classList.remove("tune-unset"),i(qt=>He(qt,bt))}));if(te&&Ye.querySelectorAll("wa-slider, input").forEach(bt=>bt.disabled=!0),Z===void 0)Ye.classList.add("tune-unset");else if(!te){let bt=o("button",{type:"button",class:"tune-link"},"Use the layout's own");bt.addEventListener("click",()=>i(qt=>He(qt,void 0),!0)),Ye.append(bt)}return Ye},a=(T,F,Z,Le)=>n(T,F,e.checkbox(Z,Le)),l=e.group("Fill",!1);e.color("Fill color",r.fill?.color,"",(T,F)=>T.fill=nn({...T.fill,color:F}));let c=r.fill?.layers??[],p=(T,F)=>T.fill=nn({...T.fill,layers:F.length?F:void 0});if(c.forEach((T,F)=>{let Z=o("div",{class:"tune-layer-head"});Z.append(o("strong",{},`Layer ${F+1}: ${T.kind==="gradient"?"gradient":"picture"}`));let Le=te=>()=>i(le=>{let Ye=[...le.fill?.layers??[]],[bt]=Ye.splice(F,1);Ye.splice(te,0,bt),p(le,Ye)},!0);for(let[te,le,Ye]of[["Up",F-1,F===0],["Down",F+1,F===c.length-1]]){let bt=o("button",{type:"button",class:"tune-link"},te);bt.disabled=Ye,bt.addEventListener("click",Le(le)),Z.append(bt)}let $e=o("button",{type:"button",class:"tune-link"},"Remove");$e.addEventListener("click",()=>i(te=>p(te,(te.fill?.layers??[]).filter((le,Ye)=>Ye!==F)),!0)),Z.append($e),l.append(Z);let ze=(te,le=!1)=>i(Ye=>te(Ye.fill.layers[F]),le);if(T.kind==="gradient"){e.gradient(l,T.gradient,(te,le)=>ze(Ye=>Ye.kind==="gradient"&&te(Ye.gradient),le));return}let Mt=o("input",{type:"url",class:"tune-text",placeholder:"https://",value:T.url,"aria-label":"Picture address"}),Ae=o("p",{class:"tune-note"});Mt.addEventListener("change",()=>{let te=Mt.value.trim();Ae.textContent=pa(te)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",pa(te)&&ze(le=>le.kind==="image"&&(le.url=te))}),n(l,"Picture address",Mt).append(Ae);let He=typeof T.size=="string"?T.size:"pct";n(l,"Picture size",e.select([...Object.entries(Jc).map(([te,le])=>({value:te,label:le})),{value:"pct",label:"A size I pick"}],He,te=>ze(le=>le.kind==="image"&&(le.size=te==="pct"?{pct:100}:te),!0))),typeof T.size!="string"&&n(l,"Size",e.slider(10,400,5,T.size.pct,te=>`${te} %`,te=>ze(le=>le.kind==="image"&&(le.size={pct:te})))),n(l,"Across",e.slider(0,100,1,T.x,te=>`${te} %`,te=>ze(le=>le.kind==="image"&&(le.x=te)))),n(l,"Down",e.slider(0,100,1,T.y,te=>`${te} %`,te=>ze(le=>le.kind==="image"&&(le.y=te)))),n(l,"Repeat",e.select(Object.entries(Qc).map(([te,le])=>({value:te,label:le})),T.repeat,te=>ze(le=>le.kind==="image"&&(le.repeat=te)))),n(l,"Stays put while scrolling",e.checkbox(!!T.fixed,te=>ze(le=>le.kind==="image"&&(te?le.fixed=!0:delete le.fixed)))),n(l,"Picture strength",e.slider(0,100,5,Math.round((T.strength??1)*100),te=>`${te} %`,te=>ze(le=>le.kind==="image"&&(te>=100?delete le.strength:le.strength=te/100))))}),c.length<Yc){let T=o("div",{class:"tune-actions"}),F=(Le,$e)=>{let ze=o("button",{type:"button",class:"pv-btn"},Le);ze.addEventListener("click",()=>i(Mt=>p(Mt,[...Mt.fill?.layers??[],$e()]),!0)),T.append(ze)},Z=t.roles;F("Add a gradient",()=>({kind:"gradient",gradient:{from:Z.accent,to:Z.surface,angle:135,shape:"linear",stops:[{color:Z.accent,at:0},{color:Z.surface,at:100}]}})),F("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),l.append(T),l.append(o("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=r.borders,m=!As.some(([T])=>u?.[T])&&!t.memo.has(`split:border:${t.id}`),h=(T,F)=>{let Z=u?.[T];n(d,F,e.select([{value:"",label:$s},...Object.entries(la).map(([Le,$e])=>({value:Le,label:$e}))],Z?Z.width===0?"none":Z.style:"",Le=>i($e=>{let ze={...$e.borders};Le?ze[T]=Le==="none"?{width:0,style:"none",color:"border"}:{width:ze[T]?.width||2,style:Le,color:ze[T]?.color??"border"}:delete ze[T],$e.borders=nn(ze)},!0))),Z&&Z.width>0&&(n(d,`${F} width`,e.slider(1,Xc,1,Z.width,Pt,Le=>i($e=>$e.borders[T].width=Le))),e.color(`${F} color`,Z.color,t.roles.border,(Le,$e)=>Le.borders[T].color=$e??"border"))};if(a(d,"Same on every side",m,T=>i(F=>{T?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let Z=F.borders;if(Z)if(T){let Le=Z.all??As.map(([$e])=>Z[$e]).find(Boolean);F.borders=Le?{all:Le}:void 0}else Z.all&&(F.borders=Object.fromEntries(As.map(([Le])=>[Le,{...Z.all}])))},!0)),m)h("all","Border");else for(let[T,F]of As)h(T,`${F} border`);let f=r.outline;n(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(la).filter(([T])=>T!=="none").map(([T,F])=>({value:T,label:F}))],f?.style??"",T=>i(F=>F.outline=T?{width:F.outline?.width??2,style:T,color:F.outline?.color??"accent",offset:F.outline?.offset??2}:void 0,!0))),f&&(n(d,"Outline width",e.slider(0,10,1,f.width,Pt,T=>i(F=>F.outline.width=T))),n(d,"Outline gap",e.slider(-10,20,1,f.offset,Pt,T=>i(F=>F.outline.offset=T))),e.color("Outline color",f.color,t.roles.accent,(T,F)=>T.outline.color=F??"accent"));let y=e.group("Corners",!1),b=r.corners,x=!Ms.some(([T])=>b?.[T]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);a(y,"Same on every corner",x,T=>i(F=>{if(T?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!F.corners)return;let Z=F.corners??{},Le=Z.all??Ms.map(([$e])=>Z[$e]).find($e=>$e!==void 0)??t.seen.radius;F.corners=T?{all:Le}:Object.fromEntries(Ms.map(([$e])=>[$e,Z[$e]??Le]))},!0));let v=T=>(F,Z)=>F.corners=nn({...F.corners,[T]:Z});if(x)s(y,"Corners",b?.all,t.seen.radius,0,ua,1,Pt,v("all"));else for(let[T,F]of Ms)s(y,F,b?.[T],b?.all??t.seen.radius,0,ua,1,Pt,v(T));let w=e.group("Shadow",!1),R=r.shadows;if(n(w,"Shadow",e.select([{value:"",label:$s},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],R===void 0?"":R.length?"own":"none",T=>i(F=>F.shadows=T===""?void 0:T==="none"?[]:F.shadows?.length?F.shadows:[nm()],!0))),(R??[]).forEach((T,F)=>{let Z=(Ae,He=!1)=>i(te=>Ae(te.shadows[F]),He),Le=o("div",{class:"tune-layer-head"});Le.append(o("strong",{},`Shadow ${F+1}`));let $e=o("button",{type:"button",class:"tune-link"},"Remove");$e.addEventListener("click",()=>i(Ae=>Ae.shadows=Ae.shadows.filter((He,te)=>te!==F),!0)),Le.append($e),w.append(Le);let ze=n(w,"Where it falls",e.slider(0,359,1,T.angle,Ae=>`${Ae}\xB0`,Ae=>{Mt.set(Ae),Z(He=>He.angle=Ae)})),Mt=Y1(o,T.angle,Ae=>{let He=ze.querySelector("input.tune-num");He&&(He.value=String(Ae));let te=ze.querySelector("wa-slider");te&&(te.value=Ae),Z(le=>le.angle=Ae)});ze.prepend(Mt.node),n(w,"Distance",e.slider(0,60,1,T.distance,Pt,Ae=>Z(He=>He.distance=Ae))),n(w,"Softness",e.slider(0,80,1,T.blur,Pt,Ae=>Z(He=>He.blur=Ae))),n(w,"Spread",e.slider(-20,40,1,T.spread,Pt,Ae=>Z(He=>He.spread=Ae))),n(w,"Strength",e.slider(0,100,1,Math.round(T.strength*100),Ae=>`${Ae} %`,Ae=>Z(He=>He.strength=Ae/100))),e.color("Shadow color",T.color,"#000000",(Ae,He)=>Ae.shadows[F].color=He??{light:"#000000",dark:"#000000"}),n(w,"Inside the box",e.checkbox(!!T.inset,Ae=>Z(He=>Ae?He.inset=!0:delete He.inset)))}),R?.length&&R.length<Kc){let T=o("button",{type:"button",class:"pv-btn"},"Add another shadow");T.addEventListener("click",()=>i(F=>F.shadows=[...F.shadows??[],nm()],!0)),w.append(T)}let D=e.group("Spacing",!1),U=r.padding,z=!Al.some(([T])=>U?.[T]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);a(D,"Same room on every side",z,T=>i(F=>{if(T?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!F.padding)return;let Z=F.padding??{};F.padding=T?{all:Z.t??Z.l??Z.all??t.seen.padY}:{t:Z.all??t.seen.padY,r:Z.all??t.seen.padX,b:Z.all??t.seen.padY,l:Z.all??t.seen.padX}},!0));let G=T=>(F,Z)=>F.padding=nn({...F.padding,[T]:Z});if(z)s(D,"Room inside",U?.all,t.seen.padY,0,da,1,Pt,G("all"));else for(let[T,F]of Al)s(D,`Room inside, ${F.toLowerCase()}`,U?.[T],T==="l"||T==="r"?t.seen.padX:t.seen.padY,0,da,1,Pt,G(T));for(let[T,F]of Al)s(D,`Room outside, ${F.toLowerCase()}`,r.margin?.[T],0,0,Zc,1,Pt,(Z,Le)=>Z.margin=nn({...Z.margin,[T]:Le}));let Y=e.group("Size",!1),ve=r.box,Se=T=>F=>{let Z={...F.box};T(Z),F.box=nn(Z)},se=ve?.w;n(Y,"Width",e.select([{value:"",label:$s},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],se===void 0?"":se==="auto"?"auto":"px"in se?"px":"pct",T=>i(Se(F=>F.w=T===""?void 0:T==="auto"?"auto":T==="px"?{px:Math.max(To[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),se&&se!=="auto"&&"px"in se&&n(Y,"Width in pixels",e.slider(To[0],Mr,1,se.px,Pt,T=>i(Se(F=>F.w={px:T})))),se&&se!=="auto"&&"pct"in se&&n(Y,"Share",e.slider(1,100,1,se.pct,T=>`${T} %`,T=>i(Se(F=>F.w={pct:T}))));let he=ve?.h,De=e.select([{value:"",label:$s},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],he===void 0?"":he==="auto"?"auto":"px",T=>i(Se(F=>F.h=T===""?void 0:T==="auto"?"auto":{px:120}),!0));De.disabled=t.guarded,n(Y,"Height",De),he&&he!=="auto"&&!t.guarded&&n(Y,"Height in pixels",e.slider(1,Mr,1,he.px,Pt,T=>i(Se(F=>F.h={px:T})))),s(Y,"Least height",ve?.minH,0,0,Mr,1,Pt,(T,F)=>Se(Z=>Z.minH=F)(T)),s(Y,"Most width",ve?.maxW,t.seen.width??600,To[0],Mr,1,Pt,(T,F)=>Se(Z=>Z.maxW=F)(T)),Y.append(o("p",{class:"tune-note"},"On phones nothing runs wider than the screen."));let xt=e.group("Effects",!1),Me=["blur","rotate"];for(let[T,F]of Object.entries(ed)){let Z=t.guarded&&Me.includes(T),Le=T==="brightness"||T==="contrast"||T==="saturate"?100:0;s(xt,F.label,r.effects?.[T],Le,F.min,F.max,1,$e=>`${$e} ${F.unit}`,($e,ze)=>$e.effects=nn({...$e.effects,[T]:ze}),Z)}return t.guarded&&xt.append(o("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),xt}var nm=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function Y1(e,t,o){let n=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),r=e("span",{class:"tune-dial-dot","aria-hidden":"true"});n.append(r);let i=t,s=l=>{i=(Math.round(l)%360+360)%360,n.setAttribute("aria-valuenow",String(i)),n.setAttribute("aria-valuetext",`${i} degrees`),r.style.transform=`rotate(${i}deg) translateX(14px)`};s(t);let a=l=>{let c=n.getBoundingClientRect();s(Math.atan2(l.clientY-(c.top+c.height/2),l.clientX-(c.left+c.width/2))*180/Math.PI),o(i)};return n.addEventListener("pointerdown",l=>{n.setPointerCapture(l.pointerId),a(l);let c=p=>a(p);n.addEventListener("pointermove",c),n.addEventListener("pointerup",()=>n.removeEventListener("pointermove",c),{once:!0})}),n.addEventListener("keydown",l=>{let c=l.shiftKey?15:5;if(l.key==="ArrowRight"||l.key==="ArrowUp")s(i+c);else if(l.key==="ArrowLeft"||l.key==="ArrowDown")s(i-c);else return;l.preventDefault(),o(i)}),{node:n,set:s}}var Z1=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function J1(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=Z1,document.head.append(e)}function Ts(e){return e.split(/[:(]/)[0].trim()}var Ml=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function Q1(e,t,o){let n=Ml(o);if(!n.length)return 0;let r=[Ml(Ts(t)),Ml(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function im(e,t,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in e&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(e))if(!(s in n||s.startsWith("field_")))for(let l of t){let c=Q1(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function sm(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var e2={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function am(e,t){return Object.entries(e).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:e2[n.kind],field:r?Number(r[1]):t[o]??null}})}var li=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function lm(e,t){let o=t.filter(i=>i.field!==null),n=t.filter(i=>i.field===null),r=i=>`<li><h3>${li(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${li(i.about)}</p>`:""}<p class="kind">${li(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${li(e)}: field sheet</title>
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
<h1>${li(e)}: field sheet</h1>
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
`}var It=4.5,cm=12,Tl=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function rn(e,t,o){let n=o??e.tokens.themes[t];if(!n)return null;let r=e.tokens.panelOpacity[t];return{...n,panel:bo(n.background,n.panel??n.surface,r.panel),card:bo(n.background,n.card??n.surfaceAlt,r.card)}}function dm(e){let t=[],o=[...["light","dark"].map(n=>({label:n,name:n,roles:rn(e,n)})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,name:n.base,roles:rn(e,n.base,n.colors)}))];for(let{label:n,name:r,roles:i}of o){if(!i)continue;for(let[a,l]of Tl){let c=ot(i[a],i[l]);c<It&&t.push({check:"contrast",severity:"advice",message:`${n} theme: ${a} on ${l} is ${c.toFixed(2)}:1, needs ${It}:1`})}let s=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[r]:void 0;if(s){let a=Ht(s);a.forEach((l,c)=>{let p=c===0?"start":c===a.length-1?"end":`color ${c+1}`,d=ot(i.text,l.color);d<It&&t.push({check:"contrast",severity:"advice",message:`${n} theme: text on the gradient's ${p} ${p.startsWith("color")?"":"color "}is ${d.toFixed(2)}:1, needs ${It}:1`.replace("  "," ")})})}for(let[a,l]of Object.entries(e.tokens.groupColors)){let c=typeof l=="string"?l:l[r];for(let p of["background","surface"]){let d=ot(c,i[p]);d<It&&t.push({check:"contrast",severity:"advice",message:`${n} theme: group ${a} color on ${p} is ${d.toFixed(2)}:1, needs ${It}:1`})}}for(let a of e.tokens.prefixes){let l=ot(a.color,i.surface);l<It&&t.push({check:"contrast",severity:"advice",message:`${n} theme: prefix "${a.label}" on surface is ${l.toFixed(2)}:1, needs ${It}:1`})}}return t.push(...t2(e)),t}function ci(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=rn(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??bo(n.border,n.text,.5):n[t]??null}function Rs(e,t,o,n){let r=e.tokens.elements?.[t];if(!r||r.hide||!e.tokens.themes[o])return null;let i=r.fill?.layers??[],s=i.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),a=i.some(d=>d.kind==="image");if(!r.color&&!r.fill?.color&&!s.length&&!r.textGradient)return null;let l=a?[]:s.length?s.flatMap(d=>Ht(d).map(u=>u.color)):r.fill?.color?[ci(e,r.fill.color,o)]:[],c=l.length&&l.every(Boolean)?l:n?.behind?[n.behind]:[];if(!c.length)return null;if(r.textGradient){let d=Ht(r.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(m=>ot(u.color,m)))})).sort((u,m)=>u.ratio-m.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=r.color?ci(e,r.color,o):n?.color||rn(e,o).text;return p?{ratio:Math.min(...c.map(d=>ot(p,d))),fg:p,bgs:c}:null}function t2(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let r=Rs(e,n,o);r&&r.ratio<It&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${It}:1`})}return t}function o2(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function pm(e){let t=o2(e);return t+1e-9<cm?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${cm}px`}]:[]}var n2=e=>({check:"copyright",severity:"hard",message:e});function r2(e,t,o){let n=In(e);if(n==="gradient"){let r=e.tokens.backdrop?.gradient?.[t];if(r)return Ht(r).map((i,s,a)=>({what:s===0?"the gradient's start":s===a.length-1?"the gradient's end":`the gradient's color ${s+1}`,color:i.color}))}if(n==="photo"){let i=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:i,photo:!0}]}return[{what:"the page background",color:o}]}function um(e){let t=[],o=[...["light","dark"].map(n=>({label:n,base:n,own:void 0})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,base:n.base,own:n.colors}))];for(let{label:n,base:r,own:i}of o){let s=rn(e,r,i);if(!s)continue;let a=i??e.tokens.themes[r],l=e.tokens.panelOpacity[r].panel;for(let c of r2(e,r,a.background)){let p=bo(c.color,a.panel??a.surface,l);for(let[d,u]of[["words",s.text],["links",s.link]]){let m=ot(u,p);if(m<It){let h=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,f=`${n} theme: Jcink's copyright ${d} on ${h} are ${m.toFixed(2)}:1, need ${It}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${f}. Check it over the real photo`}:n2(f))}}}}return t}var mm=/^#[0-9a-f]{6}$/,i2=e=>mm.test(e);function _s(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),mm.test(t)?t:null}function hm(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,r=(t&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function Os(e,t,o){let n=r=>{let i=(r+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function s2(e,t=7){let o=Qn(e);return Array.from({length:t},(n,r)=>Ni({...o,l:92-77*r/(t-1)}))}function a2(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&i2(o)).slice(0,12):[]}catch{return[]}}var gt=(e,t={},o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},Ps=null;function Fn(e){let t=_s(e.value)??"#000000",o=hm(t),n=gt("div",{class:"cp"}),r=gt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),i=gt("span",{class:"cp-chip","aria-hidden":"true"}),s=gt("span",{class:"cp-code"});r.append(i,s);let a=gt("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,n.append(r,a);let l=gt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=gt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let p=gt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=gt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=gt("div",{class:"cp-tools"});u.append(d);let m=window.EyeDropper;if(m){let z=gt("button",{type:"button",class:"cp-small"},"Pick from screen");z.addEventListener("click",()=>{new m().open().then(G=>{let Y=_s(G.sRGBHex);Y&&w(Y)}).catch(()=>{})}),u.append(z)}let h=gt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),f=gt("div",{class:"cp-reuse"}),y=gt("p",{class:"cp-contrast","aria-live":"polite"}),b=gt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,p,u,gt("p",{class:"cp-head"},"Lighter and darker"),h,f,y,b);let x=(z,G)=>{let Y=gt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${G} ${z}`,"aria-label":`${G} ${z}`});return Y.style.background=z,z===t&&Y.setAttribute("aria-current","true"),Y.addEventListener("click",()=>w(z)),Y};function v(z=!1){i.style.background=t,s.textContent=t,r.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${Os(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),z||(p.value=String(Math.round(o.h))),document.activeElement!==d&&(d.value=t),h.replaceChildren(...s2(t).map((Y,ve)=>x(Y,ve<3?"Lighter":ve>3?"Darker":"Middle")));let G=e.against?.();if(G){let Y=ot(t,G.hex);y.textContent=`Against ${G.label}: ${Y.toFixed(1)} to 1. ${Y>=4.5?"Easy to read.":Y>=3?"Fine for big text only.":"Hard to read."}`,y.className=`cp-contrast ${Y>=4.5?"cp-ok":"cp-low"}`}else y.textContent=""}function w(z,G){t=z,o=G??hm(z),v(!!G),e.onInput(t)}function R(){f.replaceChildren();let z=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",a2().map(G=>({label:"Mood color",hex:G}))]];for(let[G,Y]of z){let ve=new Set,Se=Y.flatMap(he=>{let De=_s(he.hex);return!De||ve.has(De)?[]:(ve.add(De),[{label:he.label,hex:De}])});if(!Se.length)continue;let se=gt("div",{class:"cp-swatches",role:"list","aria-label":G});se.append(...Se.map(he=>x(he.hex,he.label))),f.append(gt("p",{class:"cp-head"},G),se)}}let D=z=>{let G=l.getBoundingClientRect(),Y=Math.min(1,Math.max(0,(z.clientX-G.left)/G.width)),ve=1-Math.min(1,Math.max(0,(z.clientY-G.top)/G.height)),Se={h:o.h,s:Y,v:ve};w(Os(Se.h,Y,ve),Se)};l.addEventListener("pointerdown",z=>{l.setPointerCapture(z.pointerId),D(z)}),l.addEventListener("pointermove",z=>{l.hasPointerCapture(z.pointerId)&&D(z)}),l.addEventListener("keydown",z=>{let G=z.shiftKey?.1:.02,Y={...o};if(z.key==="ArrowLeft")Y.s=Math.max(0,Y.s-G);else if(z.key==="ArrowRight")Y.s=Math.min(1,Y.s+G);else if(z.key==="ArrowUp")Y.v=Math.min(1,Y.v+G);else if(z.key==="ArrowDown")Y.v=Math.max(0,Y.v-G);else return;z.preventDefault(),w(Os(Y.h,Y.s,Y.v),Y)}),p.addEventListener("input",()=>{let z={...o,h:Number(p.value)};w(Os(z.h,z.s,z.v),z)}),d.addEventListener("input",()=>{let z=_s(d.value);d.setAttribute("aria-invalid",z?"false":"true"),z&&z!==t&&w(z)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let U=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),Ps===U&&(Ps=null)};return r.addEventListener("click",()=>{if(!a.hidden)return U();Ps?.(),Ps=U,R(),v(),a.hidden=!1,r.setAttribute("aria-expanded","true"),e.onOpen?.()}),b.addEventListener("click",()=>{U(),r.focus()}),a.addEventListener("keydown",z=>{z.key==="Escape"&&(U(),r.focus())}),v(),n}var Nn=(e,t,o)=>Math.max(t,Math.min(o,e));function Bn(e,t,o){let n=Qn(e);return Ni({l:t(n.l),a:n.a*o,b:n.b*o})}function fm(e,t){let o=t==="dark",n=o?.8:.6,r=Qn(e.background).l,i=o?Nn(100-r,6,16):Nn(100-r,92,97),s=p=>Math.abs(Qn(p).l-r),a={...e};a.background=Bn(e.background,()=>i,n);for(let p of["surface","panel"]){let d=e[p];d&&(a[p]=Bn(d,()=>o?Nn(i+s(d)*1.2,i,26):Nn(i+s(d)*1.2,i,100),n))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(a[p]=Bn(d,()=>o?Nn(i+s(d)*1.2,i+3,30):Nn(i-s(d)*.4,82,i-3),n))}let l=(p,d)=>u=>Nn(100-u,p,d);a.border=Bn(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(a.borderStrong=Bn(e.borderStrong,o?l(32,58):l(55,78),n)),a.text=Bn(e.text,o?l(82,94):l(8,22),n),a.textMuted=Bn(e.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(p=>!!p);return a.text=er(a.text,c,7),a.textMuted=er(a.textMuted,c,4.5),a.link=er(e.link,c,4.5),a.accent=er(e.accent,[a.background,a.surface],3),a.onAccent=er(e.onAccent,[a.accent],4.5),a}var l2={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Rl={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Dn={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},c2={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},gm={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},uo={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},bm=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],wm=["panel","card","borderStrong"],d2={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},p2={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},u2={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},h2={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},Is=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function A(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function Ze(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var m2=0;function X(e,t,o){let n=A("div",{class:"tune-row"});n.dataset.find=t;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=t;else if(r)r.setAttribute("label",t);else{let i=`tune-${++m2}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(A("label",{for:i},t))}return n.append(o),e.append(n),n}var _l="(max-width: 699px)",zt="__none";function xe(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",r=Ze("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?e.slice(1):e)r.append(Ze("wa-option",{value:s.value||zt},s.label));return(s=>{let a=s||(n?"":zt);r.setAttribute("value",a),r.value=a})(t),r.addEventListener("change",()=>o(r.value===zt?"":r.value)),r}function Je(e,t,o,n,r,i){let s=A("span",{class:"tune-slider"}),a=Ze("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=A("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=A("output",{}),p=(String(o).split(".")[1]??"").length,d=u=>{let m=r(u),h=m.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=h?h[1]:m};return l.value=String(n),d(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),d(u),i(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let m=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(p));l.value=String(m),a.value=m,d(m),i(m)}),s.append(a,l,c),s}function fr(e,t){let o=Ze("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function vm(e,t,o,n){let r=Ze("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return r.append(Ze("wa-icon",{name:e,label:t})),r.disabled=o,r.addEventListener("click",n),r}function di(e,t,o,n){let r=Ze("wa-details",{class:e,summary:t,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function pi(e,t,o,n){let r=A("div",{class:"tune-grad"}),i=A("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=Pn({...t,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=Ht(l);l.from=p[0].color,l.to=p[p.length-1].color},a=Ht(t);if(a.forEach((l,c)=>{let p=A("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(A("span",{class:"tune-grad-name"},d),Fn({label:d,value:l.color,palette:n,onInput:m=>o(h=>{let f=Ht(h);f[c].color=m,s(h,f)})}));let u=Je(0,100,1,l.at,m=>`${Math.round(m)}%`,m=>o(h=>{let f=Ht(h);f[c].at=m,s(h,f)}));if(u.classList.add("tune-grad-at"),p.append(u),a.length>2){let m=A("button",{type:"button",class:"pv-btn tune-small"},"Remove");m.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),m.addEventListener("click",()=>o(h=>{let f=Ht(h);f.splice(c,1),s(h,f)},!0)),p.append(m)}r.append(p)}),a.length<Tc){let l=A("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let p=Ht(c),d=0;for(let f=1;f<p.length;f++)p[f].at-p[f-1].at>p[d+1].at-p[d].at&&(d=f-1);let u=p[d],m=p[d+1],h=[1,3,5].map(f=>Math.round((parseInt(u.color.slice(f,f+2),16)+parseInt(m.color.slice(f,f+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${h.join("")}`,at:(u.at+m.at)/2}),s(c,p)},!0)),r.append(l)}X(r,"Shape",xe([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&X(r,t.shape==="conic"?"Starting angle":"Direction",Je(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(X(r,"Center, left to right",Je(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),X(r,"Center, top to bottom",Je(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(r)}function ym(e,t){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>Ye());let c=matchMedia(_l);c.addEventListener("change",()=>Ye());let p=null,d=null,u=null,m=null;function h(C,k,P,E){let L=`${r}:${k}`,O=n.has(L)||!a.has(r)&&!C.querySelector("wa-details.tune-group");O&&n.add(L);let H=di("tune-group",k,O,j=>j?n.add(L):n.delete(L));return E&&H.append(A("p",{class:"tune-also"},`Also changes: ${E}.`)),P&&H.append(A("p",{class:"tune-note"},P)),C.append(H),H}function f(C,k,P){let E=Ze("wa-select",{size:"small",value:C||zt});k&&E.append(Ze("wa-option",{value:zt},typeof k=="string"?k:"Same as body text"));let L=t.fonts.some(O=>O.fonts.includes(C??""));C&&!L&&E.append(Ze("wa-option",{value:C},C));for(let O of t.fonts){E.append(A("small",{},O.label));for(let H of O.fonts)E.append(Ze("wa-option",{value:H},H))}return E.value=C||zt,E.addEventListener("change",()=>P(E.value===zt?"":E.value)),E}let y=!1;function b(){if(y)return;y=!0;let C=t.fonts.flatMap(E=>E.fonts),k=[...new Set(C.join(""))].join(""),P=document.createElement("link");P.rel="stylesheet",P.href=`https://fonts.googleapis.com/css2?${C.map(E=>`family=${encodeURIComponent(E).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(k)}&display=swap`,document.head.append(P)}function x(C,k,P){let E=A("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),L=Ze("wa-select",{size:"small",value:C.font||zt,class:"tune-words-font","aria-label":"Font"});L.append(Ze("wa-option",{value:zt},"The layout's font"));for(let ie of t.fonts){L.append(A("small",{},ie.label));for(let oe of ie.fonts){let _e=Ze("wa-option",{value:oe},oe);_e.style.fontFamily=`"${oe}", system-ui, sans-serif`,L.append(_e)}}C.font&&!t.fonts.some(ie=>ie.fonts.includes(C.font))&&L.append(Ze("wa-option",{value:C.font},C.font)),L.value=C.font||zt,C.font&&(L.style.fontFamily=`"${C.font}", system-ui, sans-serif`),L.addEventListener("wa-show",b),L.addEventListener("pointerenter",b,{once:!0}),L.addEventListener("focusin",b,{once:!0}),L.addEventListener("change",()=>P(ie=>ie.font=L.value===zt?void 0:L.value,!0)),E.append(L);let O=A("div",{class:"tune-words-strip"}),H=(ie,oe,_e,et)=>{let ct=Ze("wa-button",{size:"small",appearance:_e?"accent":"outlined",variant:_e?"brand":"neutral",class:"tune-icon-btn",title:oe});return ct.setAttribute("aria-pressed",String(_e)),ct.append(Ze("wa-icon",{name:ie,label:oe})),ct.addEventListener("click",et),ct},j=Ze("wa-button-group",{label:"Bold, italic, underline"}),_=(C.weight??k.weight)>=600;j.append(H("text-b","Bold",_,()=>P(ie=>ie.weight=_?400:700,!0)),H("text-italic","Italic",C.italic===!0,()=>P(ie=>ie.italic=C.italic?void 0:!0,!0)),H("text-underline","Underline",C.underline===!0,()=>P(ie=>ie.underline=C.underline?void 0:!0,!0))),O.append(j);let $=Ze("wa-select",{size:"small",value:C.case??zt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});$.append(Ze("wa-option",{value:zt},"Aa"));for(let[ie,oe]of Object.entries(Bc))$.append(Ze("wa-option",{value:ie},oe));$.value=C.case??zt,$.addEventListener("change",()=>P(ie=>ie.case=$.value===zt?void 0:$.value,!0)),O.append($);let B=Ze("wa-button-group",{label:"Line up"});for(let[ie,oe]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let _e=C.align===ie;B.append(H(oe,`Line up: ${Dc[ie]}`,_e,()=>P(et=>et.align=_e?void 0:ie,!0)))}O.append(B);let W=C.size??(Math.round(k.size)||16),Q=A("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),K=A("output",{"aria-live":"polite"},`${W} px`);C.size===void 0&&K.classList.add("tune-unset-out");let ne=ie=>P(oe=>oe.size=Math.min(Ar[1],Math.max(Ar[0],W+ie)),!0);if(Q.append(vm("minus","Smaller text",W<=Ar[0],()=>ne(-1)),K,vm("plus","Bigger text",W>=Ar[1],()=>ne(1))),O.append(Q),E.append(O),C.size!==void 0||C.font||C.weight!==void 0||C.italic!==void 0||C.underline!==void 0||C.case||C.align){let ie=A("button",{type:"button",class:"tune-link"},"Words back to the layout's own");ie.addEventListener("click",()=>P(oe=>{for(let _e of["size","font","weight","italic","underline","case","align"])delete oe[_e]},!0)),E.append(ie)}return E}function v(C,k){let P=A("section",{class:"tune-inspect","aria-label":"The element you picked"}),E=P,L={layout:A("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:A("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},O=n.has("insp-tab:style")||k.phone&&!n.has("insp-tab:layout")?"style":"layout",H=(I,N,J=L.style)=>{let re=`insp:${I}`,pe=di("tune-inspect-group",I,n.has(re)||N&&!n.has(`!${re}`),Ve=>{n.delete(Ve?`!${re}`:re),n.add(Ve?re:`!${re}`)});return J.append(pe),E=pe,pe},j=A("div",{class:"tune-inspect-head"}),_=k.name.indexOf(": "),$=A("div");$.append(A("h3",{},_>0?k.name.slice(0,_):k.name)),_>0&&$.append(A("p",{class:"tune-note tune-inspect-what"},k.name.slice(_+2))),j.append($);let B=A("button",{type:"button",class:"pv-btn"},"Done");B.addEventListener("click",()=>t.pick?.(null)),j.append(B),E.append(j);let W=A("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[I,N]of[["layout","Layout"],["style","Style"]]){let J=A("button",{type:"button",role:"tab",id:`tune-tab-${I}`,"aria-controls":`tune-pane-${I}`,"aria-selected":String(I===O)},N);J.tabIndex=I===O?0:-1,J.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${I}`);for(let[re,pe]of Object.entries(L))pe.hidden=re!==I;for(let re of W.querySelectorAll("[role=tab]")){let pe=re===J;re.setAttribute("aria-selected",String(pe)),re.tabIndex=pe?0:-1}}),J.addEventListener("keydown",re=>{if(re.key!=="ArrowLeft"&&re.key!=="ArrowRight")return;let pe=W.querySelector(`[role=tab]:not(#${J.id})`);pe.click(),pe.focus()}),W.append(J)}P.append(W);for(let[I,N]of Object.entries(L))N.setAttribute("aria-labelledby",`tune-tab-${I}`),N.hidden=I!==O,P.append(N);if(E=L.layout,!k.phone&&k.piece){let[I,N,...J]=k.piece.split("/"),re=J.join("/"),Ve=t.parts.find(M=>M.id===t.spec().parts[I]?.part)?.slots?.[N];if(Ve){let M=A("div",{class:"tune-inspect-place"});M.append(A("p",{class:"tune-inspect-sub"},`Where it sits in ${Ve.label.replace(/^The /,"the ")}`)),z(M,I,N,Ve,re);let V=A("button",{type:"button",class:"tune-link"},`Every piece in ${Ve.label.replace(/^The /,"the ")}`);V.addEventListener("click",()=>{let me=gm[I];me&&(r=me),n.add(`${r}:Layout`),Ye(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),M.append(V);let ee=t.splitParts?.(k.piece)??[];if(ee.length){let me=k.piece,fe=A("button",{type:"button",class:"pv-btn"},"Split into pieces");fe.addEventListener("click",()=>t.splitPiece?.(me)),M.append(A("p",{class:"tune-note"},`Split it into ${ee.join(", ")}, so each moves on its own.`),fe)}L.layout.append(M);let ce=Qt(t.spec(),t.lib).parts[t.spec().parts[I].part]?.slots[N]?.template,Fe=jo(I,ce??""),Qe=A("details",{class:"tune-inspect-layers",open:""});Qe.append(A("summary",{},"Layers")),$l(Qe,Fe,{spec:t.spec,dispatch:me=>t.dispatch(me),select:me=>me&&t.selectPiece?.(me),selected:()=>k.piece??null},Qt(t.spec(),t.lib)),L.layout.append(Qe)}}let Q=k.address,K=t.spec().tokens.elements?.[Q]??{},ne=t.theme(),ie=t.spec().tokens.themes[ne],oe=(I,N=!1)=>t.change(J=>{let re=J.tokens.elements??={},pe=re[Q]??={};I(pe);for(let Ve of Object.keys(pe))pe[Ve]===void 0&&delete pe[Ve];Object.keys(pe).length||delete re[Q],Object.keys(re).length||delete J.tokens.elements},N),_e=I=>I===""?void 0:I;if(X(L.layout,"Hide it",fr(!!K.hide,I=>oe(N=>N.hide=I||void 0))),k.phone&&(L.layout.append(A("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),k.piece)){let[I,N]=k.piece.split("/"),J=Qt(t.spec(),t.lib).parts[t.spec().parts[I]?.part??""]?.slots[N]?.template;if(J){let re=A("details",{class:"tune-inspect-layers",open:""});re.append(A("summary",{},"Layers")),$l(re,jo(I,J),{spec:t.spec,dispatch:pe=>t.dispatch(pe),select:pe=>pe&&t.selectPiece?.(pe),selected:()=>k.piece??null,phone:!0},Qt(t.spec(),t.lib)),L.layout.append(re)}}let et=(I,N,J,re)=>{let pe=N===void 0?"":typeof N=="string"?N:"own";X(E,I,xe([{value:"",label:"The layout's own"},...Object.entries(Xn).map(([Ve,M])=>({value:Ve,label:M.label})),{value:"own",label:"A color of my own"}],pe,Ve=>oe(M=>{if(Ve==="own"){let V=/^#[0-9a-f]{6}$/i.test(J)?J.toLowerCase():ie.accent;re(M,{light:V,dark:V})}else re(M,_e(Ve))},!0))),N&&typeof N!="string"&&X(E,`${I}, ${ne} theme`,Fn({label:I,value:N[ne],palette:G,onInput:Ve=>oe(M=>re(M,{...N,[ne]:Ve}))}))};H("Colors",!1),et("Text color",K.color,k.now.color,(I,N)=>I.color=N),E.append(A("p",{class:"tune-note"},"The fill, its gradients and pictures are under Fill."));let ct=A("div",{class:"tune-warnings","aria-live":"polite"});E.append(ct),d=()=>{ct.textContent="";let I=t.spec(),N=t.theme(),J=Rs(I,Q,N,k.seen?.theme===N?k.seen:void 0);if(!J)return;let re=J.ratio.toFixed(2);if(J.ratio>=It){ct.append(A("p",{class:"tune-ok"},`Easy to read: ${re} to 1.`));return}ct.append(A("p",{class:"tune-warn-head"},`This text may be hard to read: ${re} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let pe=I.tokens.elements?.[Q]??{},Ve=N==="light"?"dark":"light",M=(fe,Ge)=>{let Oe=I.tokens.themes[Ve]?ci(I,fe,Ve):null;return N==="light"?{light:Ge,dark:Oe??Ge}:{light:Oe??Ge,dark:Ge}},V=A("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),ee=new Set,ce=(fe,Ge,Oe,it)=>{if(!Ge||ee.has(fe+Ge+Oe))return;ee.add(fe+Ge+Oe);let Ct=A("button",{type:"button",class:"tune-choice"}),Xt=A("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Xt.style.color=Ge,Xt.style.background=Oe,Ct.append(Xt,A("span",{},fe)),Ct.addEventListener("click",()=>oe(it,!0)),V.append(Ct)},Fe=J.bgs[0],Qe=J.bgs.every(fe=>ot(fe,"#000000")<ot(fe,"#ffffff"));if(J.letters){ct.append(A("p",{class:"tune-note"},"The hardest part is the gradient color "+J.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[fe,Ge,Oe]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",Qe?"#ffffff":"#000000",7]]){let it=wn(J.fg,J.bgs,Ge,Oe);it&&ce(fe,it,Fe,Ct=>Ct.color=M(pe.color,it))}let me=!pe.fill?.layers?.length&&pe.fill?.color?ci(I,pe.fill.color,N):null;if(me){let fe=ot(J.fg,"#000000")<ot(J.fg,"#ffffff"),Ge=wn(me,[J.fg],fe?"#ffffff":"#000000");Ge&&ce(fe?"Lighter fill":"Darker fill",J.fg,Ge,Oe=>Oe.fill={...Oe.fill,color:M(pe.fill?.color,Ge)})}V.childElementCount&&(ct.append(A("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),ct.append(V))},d(),H("Words",!k.now.pic),L.style.prepend(E),E.append(x(K,k.now,oe));let vr=(I,N,J,re,pe,Ve,M)=>{let V=K[N]??Math.min(re,Math.max(J,Math.round(Ve/pe)*pe)),ee=X(E,I,Je(J,re,pe,V,M,ce=>{ee.classList.remove("tune-unset"),oe(Fe=>Fe[N]=ce)}));if(K[N]===void 0)ee.classList.add("tune-unset");else{let ce=A("button",{type:"button",class:"tune-link"},"Use the layout's own");ce.addEventListener("click",()=>oe(Fe=>delete Fe[N],!0)),ee.append(ce)}},yr=di("tune-inspect-group tune-more","More word settings",n.has("insp:more"),I=>I?n.add("insp:more"):n.delete("insp:more"));E.append(yr);let xr=E;E=yr,X(E,"Weight",xe([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(I=>({value:String(I),label:l2[I]??String(I)}))],K.weight?String(K.weight):"",I=>oe(N=>N.weight=I?Number(I):void 0))),vr("Letter spacing","spacing",-2,20,.5,k.now.spacing,I=>`${I} px`),vr("Line height","lineHeight",.8,3,.05,k.now.lineHeight||1.4,I=>`${I}\xD7`),E=xr;let kr=di("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(K.textGradient||K.stroke||K.textShadow),I=>I?n.add("insp:fx"):n.delete("insp:fx"));E.append(kr),E=kr,X(E,"Gradient letters",fr(!!K.textGradient,I=>oe(N=>{I?N.textGradient={from:ie.accent,to:ie.text,angle:90,shape:"linear",stops:[{color:ie.accent,at:0},{color:ie.text,at:100}]}:delete N.textGradient},!0))),K.textGradient&&(E.append(A("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),pi(E,K.textGradient,(I,N)=>oe(J=>I(J.textGradient),N),G));let wt=K.stroke?.width??0;if(X(E,"Outline",Je(0,Vc,.5,wt,I=>I?`${I} px`:"None",I=>oe(N=>{I?N.stroke={width:I,color:N.stroke?.color??"text"}:delete N.stroke},!!I!=!!wt))),K.stroke&&et("Outline color",K.stroke.color,ie.text,(I,N)=>I.stroke={width:I.stroke?.width??1,color:N??"text"}),X(E,"Text shadow",xe([{value:"",label:"None"},...Object.entries(Hc).map(([I,N])=>({value:I,label:N}))],K.textShadow??"",I=>oe(N=>N.textShadow=_e(I)))),E=xr,k.now.pic){H("Picture",!0),X(E,"Shape",xe([{value:"",label:"The layout's own"},...Object.entries(Gc).map(([I,N])=>({value:I,label:N}))],K.ratio??"",I=>oe(N=>N.ratio=_e(I),!0)));{let I=Math.round(Math.min(To[1],Math.max(To[0],k.now.width||200))),N=K.box?.w&&K.box.w!=="auto"&&"px"in K.box.w?K.box.w.px:void 0,J=X(E,"Width",Je(To[0],To[1],1,N??I,re=>`${re} px`,re=>{J.classList.remove("tune-unset"),oe(pe=>pe.box={...pe.box,w:{px:re}})}));if(N===void 0)J.classList.add("tune-unset");else{let re=A("button",{type:"button",class:"tune-link"},"Use the layout's own");re.addEventListener("click",()=>oe(pe=>{let{w:Ve,...M}=pe.box??{};pe.box=Object.keys(M).length?M:void 0},!0)),J.append(re)}}X(E,"What stays in view",xe([{value:"",label:"The layout's own"},...Object.entries(qc).map(([I,N])=>({value:I,label:N}))],K.focus??"",I=>oe(N=>N.focus=_e(I),!0))),E.append(A("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),L.style.prepend(E)}if(E=rm({el:A,row:X,select:xe,slider:Je,checkbox:fr,group:(I,N)=>H(I,N),color:(I,N,J,re)=>et(I,N,J,re),gradient:(I,N,J)=>pi(I,N,J,G)},{now:K,seen:{padX:k.now.padX,padY:k.now.padY,radius:k.now.radius,width:k.now.width},roles:{accent:ie.accent,surface:ie.surface,text:ie.text,border:ie.border},set:oe,guarded:!!k.now.guard,memo:n,id:Q}),X(E,"Edge shape",xe([{value:"",label:"Straight (the layout's own)"},...Object.entries(jc).map(([I,N])=>({value:I,label:N}))],K.edge?.shape??"",I=>oe(N=>{I?N.edge={shape:I,side:N.edge?.side??"bottom",size:N.edge?.size??12}:delete N.edge},!0))),K.edge){let I=K.edge;X(E,"Shaped side",xe(Object.entries(Wc).map(([N,J])=>({value:N,label:J})),I.side,N=>oe(J=>J.edge={...I,side:N}))),X(E,"Edge size",Je(ca[0],ca[1],1,I.size,N=>`${N} px`,N=>oe(J=>J.edge={...J.edge,size:N}))),E.append(A("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}X(E,"Texture",xe([{value:"",label:"None"},...Object.entries(Uc).map(([I,N])=>({value:I,label:N}))],K.texture?.kind??"",I=>oe(N=>{I?N.texture={kind:I,strength:N.texture?.strength??.12}:delete N.texture},!0))),K.texture&&X(E,"Texture strength",Je(3,50,1,Math.round(K.texture.strength*100),I=>`${I} %`,I=>oe(N=>N.texture={...N.texture,strength:I/100})));{let I=X(E,"How solid",Je(10,100,5,Math.round((K.opacity??(k.now.opacity||1))*100),N=>`${N} %`,N=>{I.classList.remove("tune-unset"),oe(J=>J.opacity=N/100)}));K.opacity===void 0&&I.classList.add("tune-unset")}let ln=A("div",{class:"tune-inspect-foot"});k.parents.length&&X(ln,"Pick the box around it",xe([{value:"",label:"Choose a bigger box\u2026"},...k.parents.map(I=>({value:I.address,label:I.name}))],"",I=>I&&t.pick?.(I))),L.layout.append(ln),P.append(A("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let jn=A("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");jn.disabled=!t.spec().tokens.elements?.[Q],jn.addEventListener("click",()=>t.change(I=>{delete I.tokens.elements?.[Q],I.tokens.elements&&!Object.keys(I.tokens.elements).length&&delete I.tokens.elements},!0)),P.append(jn),C.append(P)}function w(C,k,P,E){let L=[],O=Tl.filter(([ne])=>ne===C).map(([,ne])=>ne),H=O.map(ne=>k[ne]),j=k[E[0]??O[0]],_=(ne,ie,oe,_e,et)=>{!oe||L.some(ct=>ct.role===ie&&ct.color===oe)||L.push({label:ne,role:ie,color:oe,fg:_e,bg:et})},$=uo[C].toLowerCase(),B=wn(k[C],H,"#000000"),W=wn(k[C],H,"#ffffff");_(`Darker ${$}`,C,B,B??"",j),_(`Lighter ${$}`,C,W,W??"",j);let Q=H.every(ne=>ot(ne,"#000000")<ot(ne,"#ffffff")),K=wn(k[C],H,Q?"#ffffff":"#000000",7);_(`Extra clear ${$}`,C,K,K??"",j);for(let ne of E){if(ne==="panel"||ne==="card"||!P[ne])continue;let ie=ot(k[C],"#000000")<ot(k[C],"#ffffff"),oe=wn(P[ne],[k[C]],ie?"#ffffff":"#000000");_(`${ie?"Lighter":"Darker"} ${uo[ne].toLowerCase()}`,ne,oe,k[C],oe??"")}return L}function R(){let C=t.spec(),k=t.theme();if(d?.(),p){p.textContent="";let P=dm(C).filter(E=>E.message.startsWith(`${k} theme`));if(!P.length)m=null,p.append(A("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(A("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let E=A("ul",{class:"tune-warn"}),L=rn(C,k),O=C.tokens.themes[k],H=new Map;for(let j of P){let _=j.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(_&&_[1]in uo){let $=_[1];H.set($,[...H.get($)??[],_[2]]),E.append(A("li",{},`${uo[$]} on ${uo[_[2]].toLowerCase()}: ${_[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(_=j.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let $=_[1],B=A("li",{},`Text you styled yourself, on its fill: ${_[2]} to 1. `);if(t.pick){let W=A("button",{type:"button",class:"tune-link"},"Show it");W.addEventListener("click",()=>t.pick?.($)),B.append(W)}E.append(B)}else E.append(A("li",{},j.message.replace(/^\w+ theme: /,"")))}p.append(E),m&&!H.has(m)&&(m=null);for(let[j,_]of H){let $=A("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(m===j)},`Fix ${uo[j].toLowerCase()}`);$.addEventListener("click",()=>{m=m===j?null:j,R()}),p.append($)}if(m){let j=m,_=A("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${uo[j].toLowerCase()}`});_.append(A("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let B of w(j,L,O,H.get(j))){let W=A("button",{type:"button",class:"tune-choice"}),Q=A("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Q.style.color=B.fg,Q.style.background=B.bg,W.append(Q,A("span",{},B.label)),W.addEventListener("click",()=>{m=null,t.change(K=>{K.tokens.themes[k][B.role]=B.color},!0)}),_.append(W)}let $=A("button",{type:"button",class:"pv-btn"},"Keep my colors");$.addEventListener("click",()=>{m=null,R()}),_.append($),p.append(_)}}}if(p){let P=um(C).filter(E=>E.severity==="hard");if(P.length){let E=A("div",{class:"tune-copyright",role:"status"});E.append(A("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let L=A("ul");for(let O of P)L.append(A("li",{},O.message.replace("Jcink's copyright ","")));E.append(L),p.prepend(E)}}if(u){let P=pm(C);u.textContent=P.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!P.length}}let D;function U(C,k){let E=t.spec().parts[k],L="navigation.none",O=A("div",{class:"tune-part"});if(k==="navigation"&&t.parts.some(_=>_.id===L)){let _=E.part===L,$=A("label",{class:"tune-check"});$.append(fr(_,B=>t.change(W=>{if(B){D=W.parts.navigation;let Q=W.parts.navigation.modifiers.phonebar;W.parts.navigation={part:L,modifiers:Q===void 0?{}:{phonebar:Q}}}else W.parts.navigation=D??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),O.append($)}let H=t.parts.filter(_=>_.section===k&&_.id!==L);E.part!==L&&X(O,Rl[k],xe(H.map(_=>({value:_.id,label:_.name})),E.part,_=>t.change($=>{let B=t.parts.find(_e=>_e.id===_)?.modifiers??{},W=Object.fromEntries(Object.entries($.parts[k].modifiers).filter(([_e,et])=>B[_e]?.values.includes(et))),Q=$.parts[k].part;$.parts[k]={part:_,modifiers:W};let K=$.layout?.boxes??{},ne=`slot:${Q}/`,ie=t.lib.parts[_]?.slots??{},oe=[];for(let _e of Object.keys(K)){let et=_e.startsWith(ne)?_e.slice(ne.length):null;et===null||!(et in ie)||(K[Zt(_,et)]=K[_e],oe.push(Zt(_,et)))}if(Ri($),sd($,t.lib),oe.length&&Ii($,t.lib).length)for(let _e of oe)delete $.layout?.boxes[_e];$.layout&&Ti($.layout)&&delete $.layout},!0)));let j=t.parts.find(_=>_.id===E.part);for(let[_,$]of Object.entries(j?.modifiers??{})){let B=E.modifiers[_]??$.default;X(O,$.label,xe($.values.map(W=>({value:String(W),label:h2[String(W)]??Is(W)})),String(B),W=>t.change(Q=>{let K=$.values.find(ne=>String(ne)===W);Q.parts[k].modifiers[_]=K}))).classList.add("tune-sub")}for(let[_,$]of Object.entries(j?.slots??{}))z(O,k,_,$);C.append(O)}function z(C,k,P,E,L){om(C,L!==void 0?{section:k,slot:P,id:L}:{section:k,slot:P},{spec:t.spec,dispatch:H=>t.dispatch(H)},Qt(t.spec(),t.lib),{label:E.label,...E.facts?{facts:E.facts}:{},shade:H=>t.change(j=>{let _=j.tokens.elements??={};_[H]={..._[H],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}}),shaded:H=>!!t.spec().tokens.elements?.[H]?.fill?.color})}function G(){let C=t.spec().tokens.themes[t.theme()];return C?[...bm,...wm].flatMap(k=>C[k]?[{label:uo[k],hex:C[k]}]:[]):[]}function Y(C){let k=t.spec().tokens.toggle??{spot:"corner",look:"icon"},P=(E,L=!1)=>t.change(O=>E(O.tokens.toggle??={spot:"corner",look:"icon"}),L);if(X(C,"Toggle sits",xe([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],k.spot,E=>P(L=>L.spot=E))).classList.add("tune-sub"),X(C,"Toggle shows",xe([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],k.look,E=>P(L=>L.look=E,!0))).classList.add("tune-sub"),k.look==="custom"){let E="An emoji, a word up to 12 letters, or an image address that starts with https://",L=A("p",{class:"tune-note"},E);for(let[O,H]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let j=A("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:O==="light"?"\u{1F319}":"\u2600\uFE0F"});j.value=k.custom?.[O]??"",j.addEventListener("change",()=>{let _=j.value.trim();if(_&&!Ec(_)){L.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}L.textContent=E,P($=>{$.custom??={},_?$.custom[O]=_:delete $.custom[O]})}),X(C,H,j).classList.add("tune-sub")}C.append(L)}C.append(A("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function ve(C,k){if(c.matches)return;let P=h(C,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let E of k)U(P,E)}function Se(C,k,P){let E=t.spec().tokens.typography,L=h(C,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",P);for(let O of k)X(L,ac[O],f(E.spotFonts?.[O],"Keep the skin's font",H=>t.change(j=>{let _=j.tokens.typography,$={..._.spotFonts??{}};H?$[O]=H:delete $[O],Object.keys($).length?_.spotFonts=$:delete _.spotFonts})))}function se(C,k){let P=t.spec().tokens.shape,E=h(C,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let L of k){E.append(A("p",{class:"tune-sub-head"},cc[L]));let O=P.corners?.[L]??{},H=A("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let j of gi){let _=X(E,dc[j],Je(0,pc,1,O[j]??P.radiusPx,$=>`${$}px`,$=>t.change(B=>{let W=B.tokens.shape.corners??={};(W[L]??={})[j]=$})));_.classList.add("tune-corner"),O[j]===void 0&&_.classList.add("tune-unset"),_.querySelector(".tune-slider").addEventListener("input",()=>{_.classList.remove("tune-unset"),H.disabled=!1})}H.disabled=!P.corners?.[L],H.addEventListener("click",()=>t.change(j=>{let _=j.tokens.shape.corners;_&&(delete _[L],Object.keys(_).length||delete j.tokens.shape.corners)},!0)),E.append(H)}}function he(C,k,P){let E=t.spec(),L=h(C,k==="small"?"Small pictures":bc[k],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,P),O=E.tokens.avatars?.[k]??{},H=($,B)=>t.change(W=>{let Q=W.tokens.avatars??={},K=Q[k]??={};B?K[$]=B:delete K[$],Object.keys(K).length||delete Q[k],Object.keys(Q).length||delete W.tokens.avatars},!0),j=$=>[{value:"",label:"The layout's own"},...Object.entries($).map(([B,W])=>({value:B,label:W}))];X(L,"Shape",xe(j(wc),O.shape??"",$=>H("shape",$))),X(L,"Frame",xe(j(vc),O.frame??"",$=>H("frame",$))),X(L,"Frame color",xe(j(yc),O.frameColor??"",$=>H("frameColor",$))),X(L,"Keep in view",xe(j(xc),O.focus??"",$=>H("focus",$)));let _=A("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");_.disabled=!E.tokens.avatars?.[k],_.addEventListener("click",()=>t.change($=>{$.tokens.avatars&&(delete $.tokens.avatars[k],Object.keys($.tokens.avatars).length||delete $.tokens.avatars)},!0)),L.append(_)}function De(C,k){let P=t.spec(),E=Pc[k];if(!E.parts.includes(P.parts[E.section].part))return;let L=h(C,_c[k],k==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),O=P.tokens.covers?.[k],H=P.tokens.themes[P.tokens.themes.light?"light":"dark"],j=k==="header"?Ic:[...Rc],_=($,B=!1)=>t.change(W=>$(W.tokens.covers[k]),B);if(X(L,"Fill",xe([{value:"",label:"The layout's own"},...j.map($=>({value:$,label:Oc[$]}))],O?.fill??"",$=>t.change(B=>{let W=B.tokens.covers??={};if(!$)delete W[k];else{let Q=W[k]??{fill:$};Q.fill=$,$==="color"&&(Q.color??=H.accent),$==="gradient"&&(Q.gradient??={from:H.accent,to:H.background,angle:180,shape:"linear",stops:[{color:H.accent,at:0},{color:H.background,at:100}]}),W[k]=Q}Object.keys(W).length||delete B.tokens.covers},!0))),!!O){if(O.fill==="image"){let $=A("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});$.value=O.image??"";let B="Upload it to your board's File Manager, then paste its address.",W=A("p",{class:"tune-note"},B);$.addEventListener("change",()=>{let Q=$.value.trim();if(Q&&!/^https:\/\/[^\s"'<>()]+$/.test(Q))return void(W.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");W.textContent=B,_(K=>{Q?K.image=Q:delete K.image},!0)}),X(L,"Picture address",$),L.append(W)}if(O.fill==="field"&&L.append(A("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),O.fill==="group"&&L.append(A("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),O.fill==="color"&&X(L,"Color",Fn({label:"Cover color",value:O.color??H.accent,palette:G,onInput:$=>_(B=>B.color=$)})),O.fill==="gradient"&&O.gradient&&pi(L,O.gradient,($,B)=>_(W=>$(W.gradient),B),G),O.fill==="blur"||O.fill==="field"||O.fill==="image"){let $=O.blur??(O.fill==="image"?0:24);X(L,"Blur",Je(0,40,1,$,B=>B?`${B}px`:"Sharp",B=>_(W=>W.blur=B)))}}}let xt={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Me(C,k,P,E="Ornaments"){let L=t.spec().tokens.ornament,O=h(C,E,"");if(L.family==="none"){O.append(A("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let H=L.places??ii(L),j=$=>t.change(B=>{let W=structuredClone(B.tokens.ornament.places??ii(B.tokens.ornament));$(W),B.tokens.ornament.places=W}),_=($,B,W)=>{let Q=A("label",{class:"tune-check"});Q.append(fr(B,W),document.createTextNode($)),O.append(Q)};for(let $ of k)_(xt[$],H[$],B=>j(W=>W[$]=B));for(let $ of P)_(`Corners on ${u2[$].toLowerCase()}`,H.corners.includes($),B=>j(W=>{W.corners=B?[...new Set([...W.corners,$])]:W.corners.filter(Q=>Q!==$)}))}function T(C){let k=t.spec(),P=t.theme(),E=h(C,"Board name","Your own words."),L=A("input",{type:"text",maxlength:"80"});L.value=k.board.name,L.addEventListener("input",()=>t.change(M=>M.board.name=L.value.trim()||"Your Board")),X(E,"Name",L);let O=A("input",{type:"text",maxlength:"160"});O.value=k.board.tagline,O.addEventListener("input",()=>t.change(M=>M.board.tagline=O.value.trim())),X(E,"Tagline",O);let H=h(C,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),j=k.tokens.themes,_=j.light&&j.dark?"both":j.light?"light":"dark";X(H,"This skin has",xe([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],_,M=>t.change(V=>{let ee=V.tokens.themes;for(let ce of["light","dark"]){let Fe=ce==="light"?"dark":"light",Qe=M==="both"||M===ce;Qe&&!ee[ce]&&(ee[ce]=o[ce]??fm(ee[Fe],ce)),!Qe&&ee[ce]&&(o[ce]=ee[ce],delete ee[ce])}ee[ee.defaultTheme]||(ee.defaultTheme=ee.light?"light":"dark")},!0))),_==="both"&&(X(H,"First theme",xe([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],j.defaultTheme,M=>t.change(V=>V.tokens.themes.defaultTheme=M))),Y(H)),H.append(A("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let $=k.tokens.themes.extra??[],B=t.extra?.()??null,W=h(C,"Extra themes",`Up to ${oa} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if($.forEach((M,V)=>{let ee=A("input",{type:"text",maxlength:String(Cc),"aria-label":`Name of extra theme ${V+1}`});ee.value=M.name,ee.addEventListener("change",()=>{let me=ee.value.replace(/[<>]/g,"").trim();me&&me!==M.name&&t.change(fe=>fe.tokens.themes.extra[V].name=me,!0)}),X(W,`Theme ${V+1} name`,ee),X(W,"Built on",xe([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],M.base,me=>t.change(fe=>fe.tokens.themes.extra[V].base=me,!0)));let ce=A("div",{class:"tune-row tune-add"}),Fe=A("button",{type:"button",class:"pv-btn"},B===V+1?"On screen":"View this theme");Fe.setAttribute("aria-pressed",String(B===V+1)),Fe.addEventListener("click",()=>t.viewExtra?.(B===V+1?null:V+1));let Qe=A("button",{type:"button",class:"pv-btn"},"Remove");Qe.addEventListener("click",()=>{B&&t.viewExtra?.(null),t.change(me=>{me.tokens.themes.extra.splice(V,1),me.tokens.themes.extra.length||delete me.tokens.themes.extra},!0)}),ce.append(Fe,Qe),W.append(ce)}),$.length<oa){let M=A("button",{type:"button",class:"pv-btn"},"Add a theme");M.addEventListener("click",()=>{let ee=$.length+1;t.change(ce=>{let Fe=ce.tokens.themes,Qe=Fe[P]?P:Fe.defaultTheme;(Fe.extra??=[]).push({name:`Theme ${ee+2}`,base:Qe,colors:JSON.parse(JSON.stringify(Fe[Qe]))})},!0),t.viewExtra?.(ee)});let V=A("div",{class:"tune-row tune-add"});V.append(M),W.append(V)}_!=="both"&&$.length&&Y(W);let Q=B?$[B-1]:void 0,K=M=>Q?M.tokens.themes.extra[B-1].colors:M.tokens.themes[P],ne=h(C,`Colors (${Q?Q.name:P} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),ie=K(k),oe=A("div",{class:"tune-colors"});for(let M of[...bm,...wm.filter(V=>ie[V])]){let V=d2[M],ee=Fn({label:uo[M],value:ie[M],onInput:ce=>t.change(Fe=>K(Fe)[M]=ce),onOpen:()=>t.showColor?.(K(t.spec())[M],p2[M]??"fill"),palette:G,against:()=>{let ce=V&&K(t.spec())[V];return ce?{label:uo[V].toLowerCase(),hex:ce}:void 0}});X(oe,uo[M],ee)}ne.append(oe),p=A("div",{class:"tune-warnings","aria-live":"polite"}),ne.append(p);let _e={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},et={};try{let M=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let V of M.board?.groups??[])Number.isInteger(V.id)&&V.id>0&&V.id<1e3&&(et[String(V.id)]=typeof V.name=="string"?V.name.slice(0,40):"")}catch{}let ct=h(C,`Member group colors (${P} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[M,V]of Object.entries(k.tokens.groupColors).sort((ee,ce)=>Number(ee[0])-Number(ce[0]))){let ee=Fn({label:`Group ${M}`,value:typeof V=="string"?V:V[P],onInput:me=>t.change(fe=>{let Ge=fe.tokens.groupColors[M],Oe=typeof Ge=="string"?{light:Ge,dark:Ge}:{...Ge};Oe[P]=me,fe.tokens.groupColors[M]=Oe}),onOpen:()=>{let me=t.spec().tokens.groupColors[M];me&&t.showColor?.(typeof me=="string"?me:me[P],"text")},palette:G,against:()=>({label:"panels",hex:t.spec().tokens.themes[P].surface})}),ce=et[M]||_e[M],Fe=X(ct,ce?`Group ${M} (${ce})`:`Group ${M}`,ee),Qe=A("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${M}`},"Remove");Qe.addEventListener("click",()=>t.change(me=>delete me.tokens.groupColors[M],!0)),Fe.classList.add("tune-gc"),Fe.append(Qe)}let vr=A("div",{class:"tune-row tune-add"}),yr=A("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),xr=A("button",{type:"button",class:"pv-btn"},"Add a group");xr.addEventListener("click",()=>{let M=String(Math.trunc(Number(yr.value)));if(!/^[1-9]\d{0,2}$/.test(M)||M in k.tokens.groupColors)return;let V=k.tokens.themes[P].link;t.change(ee=>ee.tokens.groupColors[M]=V,!0)}),vr.append(yr,xr),ct.append(vr);let kr=Object.keys(et).filter(M=>!(M in k.tokens.groupColors));if(kr.length){let M=A("div",{class:"tune-row tune-add"});M.append(A("span",{class:"tune-note"},"From your brief:"));for(let V of kr){let ee=A("button",{type:"button",class:"pv-btn"},et[V]?`Add ${et[V]} (${V})`:`Add group ${V}`);ee.addEventListener("click",()=>t.change(ce=>ce.tokens.groupColors[V]=k.tokens.themes[P].link,!0)),M.append(ee)}ct.append(M)}let wt=h(C,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${P} theme.`),ln=In(k);if(X(wt,"Behind the page",xe([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],ln,M=>t.change(V=>{let ee=V.tokens.backdrop??={kind:"plain"};if(ee.kind=M,M==="gradient"&&!ee.gradient){let ce=Fe=>{let Qe=V.tokens.themes[Fe]??V.tokens.themes[Fe==="light"?"dark":"light"];return{from:Qe.background,to:Qe.surfaceAlt,angle:180,shape:"linear"}};ee.gradient={light:ce("light"),dark:ce("dark")}}},!0))),ln==="photo"||ln==="plain"&&k.tokens.backdrop?.kind!=="plain"){let M=A("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});M.value=k.images.background?.startsWith("blob:")?"":k.images.background??"";let V="Upload it to your board's File Manager, then paste its address.",ee=A("p",{class:"tune-note"},V);M.addEventListener("change",()=>{let me=M.value.trim();if(me&&!/^https:\/\/[^\s"'<>()]+$/.test(me)){ee.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}ee.textContent=V,t.change(fe=>{me?fe.images.background=me:delete fe.images.background,fe.tokens.backdrop&&(fe.tokens.backdrop.kind="photo")},!0)}),X(wt,"Background photo",M),wt.append(ee);let ce=A("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});ce.addEventListener("change",()=>{let me=ce.files?.[0];me&&t.change(fe=>{fe.images.background?.startsWith("blob:")&&URL.revokeObjectURL(fe.images.background),fe.images.background=URL.createObjectURL(me),fe.tokens.backdrop&&(fe.tokens.backdrop.kind="photo")},!0)});let Fe=A("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Fe.append(ce);let Qe=A("div",{class:"tune-row"});if(Qe.append(Fe),wt.append(Qe),k.images.background?.startsWith("blob:")&&wt.append(A("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),k.images.background){let me=k.tokens.backgroundDim[P];X(wt,"Photo brightness",Je(.1,1.5,.05,me.brightness,Oe=>`${Math.round(Oe*100)}%`,Oe=>t.change(it=>it.tokens.backgroundDim[P].brightness=Oe))),X(wt,"Photo color",Je(0,2,.05,me.saturation,Oe=>Oe===0?"Gray":`${Math.round(Oe*100)}%`,Oe=>t.change(it=>it.tokens.backgroundDim[P].saturation=Oe)));let fe=k.tokens.backdrop?.overlay?.[P],Ge=k.tokens.themes[P];if(X(wt,`Over the photo (${P} theme)`,xe([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],fe?fe.gradient?"gradient":"color":"none",Oe=>t.change(it=>{let Ct=it.tokens.backdrop??={kind:"photo"},Xt=Ct.overlay??={};if(Oe==="none")delete Xt[P];else{let Xs=Xt[P]??{color:Ge.background,strength:.4};Oe==="gradient"?Xs.gradient??={from:Ge.background,to:Ge.text,angle:180,shape:"linear",stops:[{color:Ge.background,at:0},{color:Ge.text,at:100}]}:delete Xs.gradient,Xt[P]=Xs}Object.keys(Xt).length||delete Ct.overlay},!0))),fe){let Oe=(it,Ct=!1)=>t.change(Xt=>it(Xt.tokens.backdrop.overlay[P]),Ct);fe.gradient?pi(wt,fe.gradient,(it,Ct)=>Oe(Xt=>it(Xt.gradient),Ct),G):X(wt,"Overlay color",Fn({label:"Overlay color",value:fe.color,palette:G,onInput:it=>Oe(Ct=>Ct.color=it)})),X(wt,"How strongly it covers the photo",Je(0,1,.05,fe.strength,it=>`${Math.round(it*100)}%`,it=>Oe(Ct=>Ct.strength=it)))}}}ln==="gradient"&&pi(wt,k.tokens.backdrop.gradient[P],(M,V)=>t.change(ee=>M(ee.tokens.backdrop.gradient[P]),V),G);let jn=k.tokens.panelOpacity[P];X(wt,"Cards",Je(0,1,.05,jn.card,M=>`${Math.round(M*100)}% solid`,M=>t.change(V=>V.tokens.panelOpacity[P].card=M))),X(wt,"Large panels",Je(0,1,.05,jn.panel,M=>`${Math.round(M*100)}% solid`,M=>t.change(V=>V.tokens.panelOpacity[P].panel=M))),wt.append(A("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let I=k.tokens.typography,N=h(C,"Fonts and sizes","Each area can also give single spots a font of their own.");X(N,"Headings",f(I.headingFont,!1,M=>t.change(V=>V.tokens.typography.headingFont=M))),X(N,"Body text",f(I.bodyFont,!1,M=>t.change(V=>V.tokens.typography.bodyFont=M))),X(N,"Labels and buttons",f(I.labelFont,!0,M=>t.change(V=>{M?V.tokens.typography.labelFont=M:delete V.tokens.typography.labelFont}))),X(N,"Text size",Je(13,20,.5,I.baseSizePx,M=>`${M}px`,M=>t.change(V=>V.tokens.typography.baseSizePx=M))),X(N,"Step between sizes",Je(1.1,1.4,.01,I.scaleRatio,M=>M.toFixed(2),M=>t.change(V=>V.tokens.typography.scaleRatio=M))),X(N,"Text size button",fr(k.tokens.extras.fontSizeToggle,M=>t.change(V=>V.tokens.extras.fontSizeToggle=M))),N.append(A("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),X(N,"Jcink copyright notice",xe(mc.map(M=>({value:M,label:fc[M]})),I.copyrightSize??"jcink",M=>t.change(V=>{M==="jcink"?delete V.tokens.typography.copyrightSize:V.tokens.typography.copyrightSize=M}))),u=A("p",{class:"tune-warn-head",role:"status"}),N.append(u);let J=k.tokens.shape,re=h(C,"Shape and spacing","Each area can also shape the corners of its own boxes.");X(re,"Corner roundness",Je(0,32,1,J.radiusPx,M=>`${M}px`,M=>t.change(V=>V.tokens.shape.radiusPx=M))),X(re,"Border width",Je(0,4,.5,J.borderWidthPx,M=>`${M}px`,M=>t.change(V=>V.tokens.shape.borderWidthPx=M))),X(re,"Shadows",xe(["none","soft","strong"].map(M=>({value:M,label:Is(M)})),J.shadow,M=>t.change(V=>V.tokens.shape.shadow=M))),X(re,"Spacing",xe([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],J.density,M=>t.change(V=>V.tokens.shape.density=M))),X(re,"Page width",xe(uc.map(M=>({value:M,label:hc[M]})),J.pageWidth??"boxed",M=>t.change(V=>{M==="boxed"?delete V.tokens.shape.pageWidth:V.tokens.shape.pageWidth=M})));let pe=k.tokens.ornament,Ve=h(C,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(X(Ve,"Style",xe(pl.map(M=>({value:M,label:M==="deco"?"Art Deco":Is(M)})),pe.family,M=>t.change(V=>{V.tokens.ornament.family=M,M!=="none"&&V.tokens.ornament.amount<=0&&!V.tokens.ornament.places&&(V.tokens.ornament.amount=.3)},!0))),pe.family!=="none"){X(Ve,"Detail",Je(0,1,.05,pe.ornate??.5,ee=>ee<.34?"Plain":ee<.67?"Medium":"Ornate",ee=>t.change(ce=>ce.tokens.ornament.ornate=ee)));let M=A("button",{type:"button",class:"pv-btn"},"Try another design");M.addEventListener("click",()=>t.change(ee=>ee.tokens.ornament.seed=(ee.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let V=A("div",{class:"tune-row"});V.append(M),Ve.append(V)}Me(C,["headings","marks"],[],"Ornaments on every heading"),F(C),Z(C)}function F(C){let k=Object.entries(t.fieldRoles?.()??{}).filter(([_])=>!_.startsWith("field_"));if(!k.length)return;let P=t.spec(),E=sm(),L=h(C,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),O=(_,$)=>t.change(B=>{$?B.fields[_]=$:delete B.fields[_]},!0);if(E.length){let _=A("button",{type:"button",class:"pv-btn"},"Match my fields by name"),$=A("p",{class:"tune-note",role:"status"});_.addEventListener("click",()=>{let W=im(Object.fromEntries(k),E);t.change(Q=>{for(let[K]of k)delete Q.fields[K];Object.assign(Q.fields,W)},!0),$.textContent=`Matched ${Object.keys(W).length} of ${k.length} spots. Check each one below.`});let B=A("div",{class:"tune-row"});B.append(_),L.append(B,$)}else{let _=A("p",{class:"tune-note"}),$=A("a",{href:"/skin-builder/brief/"},"your brief");_.append("List your board's fields in ",$," to pick them by name. Or type each field's number from your Admin CP."),L.append(_)}for(let[_,$]of k){let B=P.fields[_],W;if(E.length){let K=[{value:"",label:"Not on my board"},...E.map(ne=>({value:String(ne.id),label:ne.name?`Field ${ne.id}: ${ne.name}`:`Field ${ne.id}`}))];B&&!E.some(ne=>ne.id===B)&&K.push({value:String(B),label:`Field ${B}`}),W=xe(K,B?String(B):"",ne=>O(_,ne?Number(ne):null))}else{let K=A("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});K.value=B?String(B):"",K.addEventListener("change",()=>{let ne=Math.trunc(Number(K.value));O(_,K.value.trim()&&ne>=1&&ne<=999?ne:null)}),W=K}let Q=X(L,Ts($.label),W);$.label!==Ts($.label)&&(Q.title=$.label)}let H=A("button",{type:"button",class:"pv-btn"},"Download field sheet");H.addEventListener("click",()=>{let _=t.spec(),$=lm(_.skinName,am(t.fieldRoles?.()??{},_.fields)),B=A("a",{href:URL.createObjectURL(new Blob([$],{type:"text/html"})),download:`${_.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(B.href),1e3)});let j=A("div",{class:"tune-row"});j.append(H),L.append(j)}function Z(C){let k=t.spec().tokens.buttons??{},P=h(C,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),E=(L,O,H=!1)=>t.change(j=>{let _=j.tokens.buttons??={},$=_[L]??{show:"words"};O($),$.show==="words"&&!$.words&&!$.emoji?delete _[L]:_[L]=$,Object.keys(_).length||delete j.tokens.buttons},H);for(let[L,O]of[["large","Topic and forum buttons"],["small","Post buttons"]]){P.append(A("p",{class:"tune-subhead"},O));for(let H of bi.filter(j=>dn[j].size===L)){let j=k[H],_=dn[H].label;X(P,_,xe(Object.keys(na).map(B=>({value:B,label:na[B]})),j?.show??"words",B=>E(H,W=>W.show=B,!0)));let $=j?.show??"words";if($!=="emoji"){let B=A("input",{type:"text",maxlength:String(Lc),placeholder:_});B.value=j?.words??"",B.addEventListener("change",()=>{let W=B.value.trim().replace(/[<>]/g,"");B.value=W,E(H,Q=>{W&&W!==_?Q.words=W:delete Q.words})}),X(P,"Words",B).classList.add("tune-sub")}if($!=="words"){let B=A("p",{class:"tune-note"}),W=A("input",{type:"text",maxlength:"12",spellcheck:"false"});W.value=j?.emoji??"",W.addEventListener("change",()=>{let K=W.value.trim();if(K&&!wi(K)){B.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}B.textContent=K?"":"Add an emoji. Until then the button shows its words.",E(H,ne=>{K?ne.emoji=K:delete ne.emoji})}),j?.emoji||(B.textContent="Add an emoji. Until then the button shows its words.");let Q=X(P,"Emoji",W);Q.classList.add("tune-sub"),B.id=`${W.id}-note`,W.setAttribute("aria-describedby",B.id),Q.after(B)}}}}function Le(C){let k=t.spec().tokens.menuIcons,P=h(C,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(X(P,"Menu links show",xe([{value:"",label:"Words only (the layout's own)"},...Object.entries(kc).map(([L,O])=>({value:L,label:O}))],k?.show??"",L=>t.change(O=>{L?O.tokens.menuIcons={...O.tokens.menuIcons??{tile:"none"},show:L}:delete O.tokens.menuIcons},!0))),!k)return;X(P,"Tile",xe(Object.entries(Sc).map(([L,O])=>({value:L,label:O})),k.tile,L=>t.change(O=>O.tokens.menuIcons.tile=L)));let E=k.size??(k.show==="icons"?20:16);X(P,"Icon size",Je(ta[0],ta[1],1,E,L=>`${L} px`,L=>t.change(O=>O.tokens.menuIcons.size=L)))}function $e(C){ve(C,["header","navigation"]),Se(C,["board","nav"]),Le(C),se(C,["header","navigation"]),De(C,"header"),Me(C,["header"],[])}function ze(C){let k=t.spec().tokens.forumImages;ve(C,["index","boardStats"]),Se(C,["category","forum"],"forum titles on the Topic list too");let P=h(C,"Forum images","Admins paste an image into each forum's description.");X(P,"Style",xe([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],k.style,L=>t.change(O=>O.tokens.forumImages.style=L))),X(P,"Shape",xe([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],k.shape,L=>t.change(O=>O.tokens.forumImages.shape=L))),!!t.parts.find(L=>L.id===t.spec().parts.index.part)?.slots?.row?.grid?P.append(A("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):X(P,"Where it sits",xe([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],k.place??"auto",L=>t.change(O=>O.tokens.forumImages.place=L))),X(P,"Keep in view",xe(["top","center","bottom"].map(L=>({value:L,label:Is(L)})),k.focus,L=>t.change(O=>O.tokens.forumImages.focus=L))),se(C,["category","forum","stats"]),he(C,"small","Header and menu, Topic list, Posts"),Me(C,[],["forums","stats"])}function Mt(C){ve(C,["topicList"]),Se(C,["topic"]),se(C,["topic"]),Me(C,[],["topics"])}function Ae(C){ve(C,["postRow"]),Se(C,["postname","posttext"]),se(C,["post","miniprofile"]),he(C,"post"),De(C,"post"),Me(C,["posts"],["posts"])}function He(C){ve(C,["profile"]),Se(C,["profilename"]),se(C,["profile"]),he(C,"profile"),De(C,"profile"),Me(C,[],["profile"])}function te(C){ve(C,["memberList"]),Se(C,["membername"]),se(C,["member"]),he(C,"member"),Me(C,[],["members"])}let le={skin:T,header:$e,index:ze,topics:Mt,posts:Ae,profile:He,members:te};function Ye(){let C=e.scrollTop,k=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let P=()=>{e.scrollTop=C,Math.abs(window.scrollY-k)>1&&window.scrollTo(window.scrollX,k)};requestAnimationFrame(()=>{P(),requestAnimationFrame(()=>{P(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let E=A("div",{class:"tune-head"});E.append(A("h2",{},"Fine-tune")),e.append(E),e.append(df());let L=t.picked?.();if(L&&L.address!==i){i=L.address;let O=(L.piece??L.address).split(/[.@/]/)[0],H=gm[O];H&&H!==r&&(r=H,s.add(H))}if(L||(i=""),L&&v(e,L),c.matches&&e.append(A("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),l.matches){let O=Ze("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),H=A("div");for(let[j,_]of Object.entries(Dn)){O.append(Ze("wa-tab",{slot:"nav",panel:j},_));let $=Ze("wa-tab-panel",{name:j});j===r&&(H=A("div",{class:"tune-area",id:"tune-area","data-area":j}),$.append(H)),O.append($)}O.addEventListener("wa-tab-show",j=>{let _=j.detail?.name;!_||_===r||!(_ in Dn)||(r=_,qs(_),setTimeout(()=>{Ye(),e.querySelector(`wa-tab[panel="${_}"]`)?.focus()}))}),e.append(O),le[r](H),a.add(r)}else for(let[O,H]of Object.entries(Dn)){let j=di("tune-area-fold",H,s.has(O),B=>{B?(s.add(O),qs(O)):s.delete(O)});j.setAttribute("appearance","outlined");let _=A("div",{class:"tune-area","data-area":O});j.append(_),e.append(j);let $=r;r=O,le[O](_),a.add(O),r=$}R()}let bt=[],qt="",cf={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Jl(C){for(let k=C.previousElementSibling;k;k=k.previousElementSibling)if(k.classList.contains("tune-sub-head"))return`${k.textContent}: ${C.dataset.find}`.trim();return(C.dataset.find??"").trim()}function Ql(){let C={open:new Set(n),area:r,warnBox:p,floorBox:u},k=[];for(let P of Object.keys(Dn)){let E=A("div");r=P;try{le[P](E)}catch{continue}for(let L of E.querySelectorAll("wa-details.tune-group")){let O=L.getAttribute("summary")??"";k.push({area:P,group:O,label:""});for(let H of L.querySelectorAll(".tune-row[data-find]")){let j=Jl(H);j&&!k.some(_=>_.area===P&&_.group===O&&_.label===j)&&k.push({area:P,group:O,label:j})}}}n.clear();for(let P of C.open)n.add(P);r=C.area,p=C.warnBox,u=C.floorBox,bt=k}function ec(C){let k=C.toLowerCase().split(/\s+/).filter(Boolean).map(E=>cf[E]??E);if(!k.length)return[];let P=bt.map(E=>{let L=`${E.label} ${E.group} ${Dn[E.area]}`.toLowerCase();if(!k.every(H=>L.includes(H)))return null;let O=(E.label||E.group).toLowerCase();return{f:E,score:k.every(H=>O.includes(H))?E.label?1:0:2}}).filter(E=>!!E);return P.sort((E,L)=>E.score-L.score),P.slice(0,12).map(E=>E.f)}function tc(C){r=C.area,s.add(C.area),n.add(`${C.area}:${C.group}`),qt="",qs(C.area),Ye(),setTimeout(()=>{let k=[...e.querySelectorAll(`.tune-area[data-area="${C.area}"] wa-details.tune-group`)].find(E=>E.getAttribute("summary")===C.group);if(!k)return;k.open=!0;let P=C.label&&[...k.querySelectorAll(".tune-row[data-find]")].find(E=>Jl(E)===C.label)||k;P.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),P.classList.add("tune-found"),setTimeout(()=>P.classList.remove("tune-found"),2400),P.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function df(){let C=A("div",{class:"tune-search",role:"search"}),k=A("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});k.value=qt;let P=A("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),E=()=>{if(P.textContent="",!qt.trim())return;let L=ec(qt);if(!L.length){P.append(A("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let O of L){let H=A("button",{type:"button",class:"tune-search-hit"});H.append(A("span",{class:"tune-search-name"},O.label||O.group),A("span",{class:"tune-search-where"},O.label?`${Dn[O.area]} \u203A ${O.group}`:Dn[O.area])),H.addEventListener("click",()=>tc(O)),H.addEventListener("keydown",j=>{let _=[...P.querySelectorAll(".tune-search-hit")],$=_.indexOf(H);if(j.key==="ArrowDown")(_[$+1]??_[0])?.focus();else if(j.key==="ArrowUp")($===0?k:_[$-1])?.focus();else if(j.key==="Escape")k.focus();else return;j.preventDefault()}),P.append(H)}};return k.addEventListener("focus",()=>{bt=[],setTimeout(()=>{bt.length||Ql(),E()})}),k.addEventListener("input",()=>{qt=k.value,bt.length||Ql(),E()}),k.addEventListener("keydown",L=>{if(L.key==="Enter"){let O=ec(qt)[0];O&&tc(O),L.preventDefault()}else L.key==="ArrowDown"?(P.querySelector(".tune-search-hit")?.focus(),L.preventDefault()):L.key==="Escape"&&qt&&(qt="",k.value="",E(),L.preventDefault())}),C.append(k,P),C}function qs(C){let k=c2[C];k&&t.showPage?.(k)}return{refresh:R,redraw:Ye}}var f2="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",g2=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(f2)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,b2=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function xm(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${b2(o)}<\/script>`;return e.replace("</head>",()=>`${g2}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var Hn=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Ol={light:"#000000",dark:"#000000"},w2={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:Ol,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:Ol,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:Ol,strength:.25,inset:!0}]},v2={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function y2(e){let t={};for(let[o,n]of Object.entries(e))switch(o){case"background":e.gradient||(t.fill?t.fill.color=n:t.fill={color:n});break;case"gradient":t.fill={...Hn(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:n}]};break;case"padX":t.padding={...Hn(t.padding)?t.padding:{},l:n,r:n};break;case"padY":t.padding={...Hn(t.padding)?t.padding:{},t:n,b:n};break;case"border":{if(!Hn(n))break;let{sides:r,...i}=n;t.borders={[v2[String(r)]??"all"]:i};break}case"radius":t.corners={all:n};break;case"width":t.box={w:{px:n}};break;case"shadow":t.shadows=structuredClone(w2[String(n)]??[]);break;default:t[o]=n}return t}function km(e){let t=Hn(e.tokens)?e.tokens:void 0;!t||!Hn(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([o,n])=>[o,Hn(n)?y2(n):n])))}var ui=2,x2=3;var Sm=5,Ut={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},Vn=class extends Error{},Ke=e=>!!e&&typeof e=="object"&&!Array.isArray(e),k2=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Cm=e=>oo.includes(e),Mm=e=>no.includes(e)?e:void 0;function Tm(e,t){if(!Ke(e))throw new Vn("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3&&o!==4&&o!==5)throw typeof o=="number"&&o>Sm?new Vn(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new Vn(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),r=new Set,i=d=>(o!==4&&o!==5&&km(d),d.specVersion=Sm,{spec:d,notes:[...r]});if(o===3||o===4||o===5){if(C2(n,t)){let d=Ke(n.layout)?n.layout:null,u=d?.canvases;d&&delete d.canvases,S2(n),Am(n,t,r),Pl(n),u!==void 0&&Ke(n.layout)&&(n.layout.canvases=u)}return Ri(n),i(n)}if(o===2)return Am(n,t,r),Pl(n),i(Lm(n));let s=Ke(n.parts)?n.parts:{},a={},l=t.migrations.filter(d=>d.version<=ui);for(let d of tt){let u=s[d];if(!Ke(u))continue;let m=t.parts[u.part];for(let h of l)E2(u,h.slotRenames[u.part]??{},h.oldDefaults[u.part]??{},m,r);a[d]=L2(u,m,r)}for(let d of Em(a,t).values()){let u=0;for(let m of d){let h=a[m.section]?.slots?.[m.slot];if(h)for(let f of[...h.pieces,...h.held??[]])Xe(f.entry)||(f.id=`c${++u}`)}}for(let d of l){for(let u of tt){let m=a[u];if(m){for(let[h,f]of Object.entries(d.retired[m.part]??{}))if(h in m.modifiers){if(m.modifiers[h]===!1){let y=t.parts[m.part];for(let[b,x]of Object.entries(y?.slots??{})){let v=m.slots?.[b]??go(x);if(!v.pieces.some(R=>R.id===f)&&!v.held?.some(R=>R.id===f))continue;let w={...v,pieces:v.pieces.filter(R=>R.id!==f)};v.held&&(w.held=v.held.filter(R=>R.id!==f)),Il(m,b,x,w)}r.add(Ut.retired)}delete m.modifiers[h]}}}Rm(n,d.addressRenames)}for(let d of Em(a,t).values()){let u=new Map;for(let h of d)for(let f of h.def.default)u.set(f,(u.get(f)??0)+1);let m=new Map;for(let h of d){let f=a[h.section],y=w=>{if(!Xe(w.entry))return!0;let R=(m.get(w.id)??0)+1;return m.set(w.id,R),R<=Math.max(1,u.get(w.id)??0)?!0:(r.add(Ut.dropped),!1)},b=h.arrangement,x=b.pieces.filter(y),v=b.held?.filter(y);(x.length!==b.pieces.length||v?.length!==b.held?.length)&&Il(f,h.slot,h.def,{...b,pieces:x,...v?{held:v}:{}})}}for(let d of tt)a[d]&&(s[d]=a[d]);let c=n.moves;if(Ke(c))for(let d of Object.values(c))Ke(d)&&Array.isArray(d.order)&&r.add(Ut.order),Ke(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(Ut.elementNudges);delete n.moves;let p=n.tokens;if(Ke(p)&&"positions"in p){let d=p.positions;Ke(d)&&Object.keys(d).length&&r.add(Ut.positions),delete p.positions}return n.specVersion=ui,n.libraryVersion=t.version,Pl(n),i(Lm(n))}function Em(e,t){let o=new Map;for(let n of tt){let r=e[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=a.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${a.template}`,c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:r.slots?.[s]??go(a)}),o.set(l,c)}}return o}function Pl(e){let t=Ke(e.parts)?e.parts:{},o=Ke(e.layout)&&Ke(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t))if(Ke(r)){for(let[i,s]of Object.entries(r.slots??{})){let a=s.held??[],l=s.grid?s.pieces.reduce((u,m)=>Math.max(u,m.cell?m.cell.r+m.cell.h-1:0),0):0,c=a.map(({cell:u,...m})=>{let h={...m,hidden:!0};return s.grid&&l<qe&&(h.cell={c:1,w:s.grid.cols,r:++l,h:1}),h}),{held:p,...d}=s;o[Zt(r.part,i)]={...d,pieces:[...s.pieces,...c]}}delete r.slots}let n=Ke(e.layout)?e.layout.page:void 0;Object.keys(o).length||n?e.layout={boxes:o,...n?{page:n}:{}}:delete e.layout,e.specVersion=x2}function S2(e){let t=Ke(e.parts)?e.parts:{},o=Ke(e.layout)&&Ke(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t)){if(!Ke(r))continue;let i=`slot:${r.part}/`;for(let[s,a]of Object.entries(o)){if(!s.startsWith(i))continue;let l=a.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(r.slots??={})[s.slice(i.length)]={...a,pieces:a.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let n=Ke(e.layout)?e.layout.page:void 0;n?e.layout={boxes:{},page:n}:delete e.layout,e.specVersion=ui}function C2(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:ui;return t.migrations.some(n=>n.version>o)}function Lm(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function E2(e,t,o,n,r){let i=new Map;for(let[s,a]of Object.entries(t))i.set(a,[...i.get(a)??[],s]);for(let[s,a]of i)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[s]??[]],p=d=>{if(Xe(d)&&c.includes(d))return r.add(Ut.dropped);c.push(d)};for(let d of a)for(let u of e.slots?.[d]??o[d]??[])p(u);if(!e.slots?.[s]){let d=new Set(a.flatMap(u=>o[u]??[]));(n?.slots[s]?.default??[]).forEach((u,m)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(m,c.length),0,u)})}(e.slots??={})[s]=c.slice(0,Tt)}for(let c of a)e.pieces?.[c]&&(e.pieces[s]={...e.pieces[c],...e.pieces[s]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&r.add(Ut.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function L2(e,t,o){let n={part:e.part,modifiers:{...Ke(e.modifiers)?e.modifiers:{}}},r=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let i of r){let s=t?.slots[i];if(!s){(e.slots?.[i]?.length||e.grid?.[i]?.held?.length)&&o.add(Ut.dropped);continue}Il(n,i,s,$2(s,e.slots?.[i],e.layout?.[i],e.grid?.[i],e.pieces?.[i],o))}return n}function Il(e,t,o,n){if(k2(n,go(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function $2(e,t,o,n,r,i){let s=[],a=new Set;(t??e.default).forEach((f,y)=>{let b=st(f);if(!(e.kinds.includes(b)&&(Xe(f)?!Cm(b)&&!a.has(b):Cm(b))))return i.add(Ut.dropped);Xe(f)&&a.add(b),s.push({piece:$m({id:Xe(f)?b:"c0",entry:structuredClone(f)},r),index:y})}),o?.nudge&&Object.values(o.nudge).some(f=>Array.isArray(f)&&(f[0]||f[1]))&&i.add(Ut.nudges);let c=s.slice(0,Tt),p=(n?.held??[]).map(f=>f.entry).filter(f=>{let y=f!==void 0&&e.kinds.includes(st(f))&&(!Xe(f)||!a.has(f));return y?Xe(f)&&a.add(f):i.add(Ut.dropped),y}).map(f=>$m({id:Xe(f)?f:"c0",entry:structuredClone(f)},r)).slice(0,Math.max(0,Tt-c.length)),d=e.grid??(n?un:void 0);if(d){let f={...Kn(d)};return n&&(n.cols&&(f.cols=n.cols),n.rows&&(f.rows=n.rows),n.gapX!==void 0&&(f.gapX=n.gapX),n.gapY!==void 0&&(f.gapY=n.gapY),n.rowMin!==void 0&&(f.rowMin=n.rowMin)),{pieces:Mi(c.map(b=>b.piece),f.cols,d.place,(b,x)=>n?.cells?.[c[x].index]),grid:f,...p.length?{held:p}:{}}}p.length&&i.add(Ut.dropped);let u=A2(c,o);if(u.every(f=>f.items.length===1&&!f.align))return{pieces:c.map(f=>f.piece)};let m=[],h=0;for(let f of u)for(let y=0;y<f.items.length;y+=12){let b=f.items.slice(y,y+12);h+=1;let x=b.length,v=Math.floor(12/x),w=1;b.forEach((R,D)=>{let U=D===x-1?13-w:v,z={c:w,w:U,r:h,h:1},G=f.align==="between"?D===0?"start":D===x-1?"end":"center":Mm(f.align);G&&(z.x=G),m.push({...R,cell:z}),w+=U})}return{pieces:m,grid:Kn(un)}}function $m(e,t){let o=Xe(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function A2(e,t){let o=[],n=0;return e.forEach(({piece:r,index:i},s)=>{let a=t?.row?.[i];for(s>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,i)=>{let s=t?.align?.[String(i)];(s==="between"||Mm(s))&&(r.align=s)}),o.filter(r=>r.items.length)}function Rm(e,t){let o=e.tokens;if(!Ke(o)||!Ke(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,i])=>[t[r]??r,i]))}function Am(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:ui,r=t.migrations.filter(s=>s.version>n);if(!r.length)return;let i=Ke(e.parts)?e.parts:{};for(let s of r){for(let a of Object.values(i))if(Ke(a)){for(let[l,c]of Object.entries(s.slotRenames[a.part]??{})){let p=a.slots?.[l];if(p)if(delete a.slots[l],a.slots[c]){let d=a.slots[c],u=new Set([...d.pieces,...d.held??[]].map(h=>h.id)),m=[...p.pieces,...p.held??[]].filter(h=>!u.has(h.id)).map(({cell:h,...f})=>f);m.length<p.pieces.length+(p.held?.length??0)&&o.add(Ut.dropped),d.grid?d.held=[...d.held??[],...m].slice(0,Tt):d.pieces=[...d.pieces,...m].slice(0,Tt)}else a.slots[c]=p}for(let[l,c]of Object.entries(s.retired[a.part]??{}))if(!(!Ke(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let p of Object.values(a.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete a.modifiers[l]}}Rm(e,s.addressRenames)}e.libraryVersion=t.version}var zs=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var Fs=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new zs;spec(){return this.current}dispatch(t){let o=Yh(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var _2=["index","forum","topic","profile","members"],Ns=class extends Error{},$t=()=>{throw new Ns},Nt=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:$t(),Lt=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:$t(),Nl=e=>typeof e=="number"&&Number.isFinite(e)?e:$t(),zl=e=>typeof e=="boolean"?e:$t(),Ft=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:$t(),Bo=(e,t)=>t.includes(e)?e:$t();function Bl(e){let t=Nt(e);return{section:Bo(t.section,tt),slot:Ft(t.slot,40,/^[\w-]+$/)}}function sn(e){let t=Nt(e),o=Ft(t.id,200);return!$i.test(o)&&!Yn.test(o)&&!ro.test(o)&&!Ne(o)&&$t(),{...Bl(t),id:o}}function O2(e){let t=Nt(e);return t.piece!==void 0?{piece:sn(t.piece)}:{address:Ft(t.address,200,aa)}}function Om(e){let t=Nt(e),o={c:Lt(t.c,1,Yt),w:Lt(t.w,1,Yt),r:Lt(t.r,1,qe),h:Lt(t.h,1,qe)};return t.x!==void 0&&(o.x=Bo(t.x,no)),t.y!==void 0&&(o.y=Bo(t.y,no)),o}function P2(e){let t=Ft(e,200);return!$i.test(t)&&!Yn.test(t)&&!ro.test(t)&&!Ne(t)&&$t(),t}function Pm(e){let t=Nt(e);return(!Array.isArray(t.cells)||t.cells.length>Tt)&&$t(),{rows:Lt(t.rows,1,qe),cells:t.cells.map(o=>({id:P2(Nt(o).id),cell:Om(Nt(o).cell)}))}}function Fl(e){let t=Nt(e);return t.kind==="insert"?{kind:"insert",slot:Bl(t.slot),index:Lt(t.index,0,Tt)}:t.kind==="cell"?{kind:"cell",slot:Bl(t.slot),cell:Om(t.cell),...t.fine!==void 0?{fine:Pm(t.fine)}:{}}:$t()}function I2(e){let t=Nt(e);if(t.t==="addBox")return{t:"addBox",region:Bo(t.region,Kt),index:Lt(t.index,0,Cr.length+8)};let o=typeof t.container=="string"&&Js(t.container)?t.container:$t();switch(t.t){case"removeBox":return Zs.test(o)?{t:"removeBox",container:o}:$t();case"region":return{t:"region",container:o,region:Bo(t.region,Kt),index:Lt(t.index,0,Cr.length+8)};case"size":{if(t.size===null)return{t:"size",container:o,size:null};let n=Nt(t.size),r={};return n.width!==void 0&&(r.width=n.width==="full"?"full":{px:Lt(Nt(n.width).px,200,2e3)}),n.align!==void 0&&(r.align=Bo(n.align,["start","center","end"])),n.minHeight!==void 0&&(r.minHeight=Lt(n.minHeight,0,800)),{t:"size",container:o,size:r}}}return $t()}function z2(e){let t=Nt(e),o={a:Ft(t.a,200,aa),tag:Ft(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=Ft(t.text,200)),t.fg!==void 0&&(o.fg=Ft(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&$t(),o.bg=t.bg.map(n=>Ft(n,200))),t.theme!==void 0&&(o.theme=Bo(t.theme,["light","dark"])),t.now!==void 0){let n=Nt(t.now);Object.keys(n).length>30&&$t(),o.now=Object.fromEntries(Object.entries(n).map(([r,i])=>[Ft(r,30,/^\w+$/),typeof i=="number"?Nl(i):Ft(i,80)]))}return o}function Im(e){try{let t=Nt(e),o=Lt(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:sn(t.piece),target:Fl(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:Fl(t.target)};case"dropEl":return{t:"dropEl",gen:o,el:Ft(t.el,200,Ai),target:Fl(t.target)};case"hideEl":return{t:"hideEl",gen:o,el:Ft(t.el,200,Ai)};case"page":return{t:"page",gen:o,edit:I2(t.edit)};case"resize":return{t:"resize",gen:o,piece:sn(t.piece),c:Lt(t.c,1,Yt),r:Lt(t.r,1,qe),w:Lt(t.w,1,Yt),h:Lt(t.h,1,qe),...t.fine!==void 0?{fine:Pm(t.fine)}:{}};case"remove":return{t:"remove",gen:o,piece:sn(t.piece)};case"copy":return{t:"copy",gen:o,piece:sn(t.piece)};case"layer":return{t:"layer",gen:o,piece:sn(t.piece),to:Bo(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:O2(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return $t();let r={t:"select",gen:o,ref:n,chain:t.chain.map(z2)};return t.piece!==void 0&&t.piece!==null&&(r.piece=sn(t.piece)),t.open===!0&&(r.open=!0),r}case"scroll":{let n=Nt(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Ft(n.value,200),offset:Nl(n.offset),top:Nl(n.top)}}}case"key":return{t:"key",gen:o,key:Ft(t.key,20),ctrl:zl(t.ctrl),meta:zl(t.meta),shift:zl(t.shift)};case"found":return{t:"found",gen:o,count:Lt(t.count,0,1e6)};case"lost":return{t:"lost",gen:o,piece:sn(t.piece)};case"go":return{t:"go",gen:o,page:Bo(t.page,_2)};default:return null}}catch(t){if(t instanceof Ns)return null;throw t}}var F2=4e3,Bs=class{constructor(t,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let i=o.cloneNode(!1);i.id=`${o.id}-b`,o.after(i),this.frames=[o,i],t.style.position="relative";for(let s of this.frames)Object.assign(s.style,{position:"absolute",top:"0",left:"0"});this.hide(i),addEventListener("message",s=>this.receive(s))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),F2)}toFrame(t,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),i=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(t-r.left)/i,y:(o-r.top)/i}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(r=>r.contentWindow===t.source);if(o<0)return;let n=Im(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var N2={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},B2={link:"Your own link",fact:"Your own fact",text:"Your own words"},At=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n},Ds=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=At("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(At("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}o.append(At("p",{class:"small pv-drawer-note"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."));let r=this.host.spec(),i=this.host.lib(),s=new Set(N2[this.host.page()]),a=[];for(let[l,c]of Rt(r,i)){let p=c.filter(w=>s.has(w.section));if(!p.length)continue;let d=p[0].section,u=At("div",{class:"pv-drawer-group"},At("h3",{},this.host.componentName(l,d)));for(let w of p)for(let R of Ro(w.arrangement)){let D=this.chip(`\u21A9 ${ft(R)}`,"pv-chip pv-chip-back"),U={section:w.section,slot:w.slot,id:R.id};this.drag(D,()=>({entry:null,kind:st(R.entry),own:Xe(R.entry),piece:U})),u.append(D)}let m=new Set(bn(c).filter(w=>Xe(w.entry)).map(w=>st(w.entry))),h=[...new Set(p.flatMap(w=>w.def.kinds))],f=w=>to[w]??w,y=w=>p.some(R=>i.scope?.[R.def.blocks[w]??""]?.copyable!==!1),b=h.filter(w=>!oo.includes(w));for(let w of[...b.filter(R=>!m.has(R)),...b.filter(R=>m.has(R)&&y(R))]){let R=this.chip(m.has(w)?`${f(w)} (another)`:f(w),"pv-chip");R.dataset.kind=w;let D=p.map(U=>U.def.blocks[w]).find(U=>U);this.drag(R,()=>({entry:w,kind:w,own:!0,...D?{block:D}:{}})),u.append(R)}let x=p[0].def.template,v=new Map;for(let[,w]of Rt(r,i))for(let R of w)for(let D of R.arrangement.pieces){let U=st(D.entry),z=Jt(R.def,D),G=z?i.scope?.[z]:void 0;!z||!G||!Xe(D.entry)||h.includes(U)||v.has(U)||!G.copyable||!G.fits.includes(x)||v.set(U,z)}for(let[w,R]of v){let D=this.chip(f(w),"pv-chip");D.dataset.kind=w,D.dataset.block=R,this.drag(D,()=>({entry:w,kind:w,own:!0,block:R})),u.append(D)}for(let w of oo){if(!h.includes(w))continue;let R=this.made.get(`${l}:${w}`);if(R){let U=this.chip(`${ft({entry:R})}`,"pv-chip pv-chip-own");this.drag(U,()=>({entry:R,kind:w,own:!1})),u.append(U)}let D=At("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===w)},`${B2[w]}\u2026`);D.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===w?null:{key:l,kind:w},this.draw()}),u.append(D),this.form?.key===l&&this.form.kind===w&&u.append(this.ownForm(l,w))}u.children.length>1&&a.push(u)}a.length||o.append(At("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}chip(t,o){return At("button",{type:"button",class:o},t)}ownForm(t,o){let n=At("form",{class:"pv-drawer-form"}),r=At("p",{class:"tune-note tune-slot-error",role:"alert"}),i=(a,l)=>{let c=At("input",l);return n.append(At("label",{class:"tune-row"},a,c)),c},s;if(o==="link"){let a=i("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});s=()=>mo(a.value.trim())?Un(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=i("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});s=()=>mo(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=At("textarea",{name:"text",maxlength:String(yi),rows:"3",required:""});n.append(At("label",{class:"tune-row"},"Your words",a)),s=()=>Gn(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${yi} characters, with no < or >.`}return n.append(At("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",a=>{a.preventDefault();let l=s();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,i=n.clientX,s=n.clientY,a=null;try{t.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,p=(b,x)=>{let v=c.getBoundingClientRect();return b<v.left||b>v.right||x<v.top||x>v.bottom?{x:-1e5,y:-1e5}:l.toFrame(b,x)},d=b=>{if(b.pointerId===r){if(!a){if(Math.hypot(b.clientX-i,b.clientY-s)<4)return;let x=o();this.host.arm(x.entry,x.block),l.post({t:"armAdd",kind:x.kind,own:x.own,...x.block?{block:x.block}:{},...x.piece?{piece:x.piece}:{}}),a=At("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a)}a.style.left=`${b.clientX}px`,a.style.top=`${b.clientY}px`,l.post({t:"pointer",phase:"move",...p(b.clientX,b.clientY)})}},u=b=>{t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",m),t.removeEventListener("pointercancel",h),removeEventListener("keydown",f,!0),removeEventListener("blur",y),a&&(a.remove(),b?l.post({t:"pointer",phase:"up",...p(b.clientX,b.clientY)}):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0})))},m=b=>b.pointerId===r&&u(b),h=b=>b.pointerId===r&&u(null),f=b=>{b.key==="Escape"&&a&&(b.preventDefault(),b.stopImmediatePropagation(),u(null))},y=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",m),t.addEventListener("pointercancel",h),addEventListener("keydown",f,!0),addEventListener("blur",y)})}};async function hi(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function zm(){try{return!!(await hi("/api/me")).user}catch{return!1}}var Fm=()=>hi("/api/skins"),Nm=e=>hi(`/api/skins/${encodeURIComponent(e)}`),Bm=(e,t,o)=>hi("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:Hm(t)})}),Dm=e=>hi(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function Dl(e){return!!e.images.background?.startsWith("blob:")}function Hm(e){if(!Dl(e))return e;let t=structuredClone(e);return delete t.images.background,t}var Hl="musewith-preview-draft";function Vm(){try{let e=JSON.parse(localStorage.getItem(Hl)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function jm(e){try{localStorage.setItem(Hl,JSON.stringify({...e,spec:Hm(e.spec)}))}catch{}}function Hs(){try{localStorage.removeItem(Hl)}catch{}}var Ws=matchMedia(_l),D2="/skin-builder/preview/pack/",Vl=new Map;function an(e){return Vl.has(e)||Vl.set(e,fetch(`${D2}${e}?v=9359fb15dbd8`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),Vl.get(e)}var q={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},Wl=new Map,Gt,br=[];function H2(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>t[i]??i).join("")}${n}`)}var ue=e=>document.getElementById(e);function ho(){let e=Wl.get(q.spec);if(!e){let t=(br.find(o=>o.id===q.spec)??br[0]).spec;Wl.set(q.spec,e=new Fs(Gt,t,V2))}return e}var Ao=()=>ho().spec();function V2(e,t){t!=="load"&&ql(),Zl(),t!=="look"&&(t!=="edit"&&wr(),Gs?.(),$o())}function Ul(e,t=[]){try{let o=Tm(e,Gt),n=[...new Set([...t,...o.notes])];return n.length&&St(n.join(" ")),o.spec}catch(o){return St(o instanceof Vn?o.message:"This skin couldn't be opened."),null}}var Ho,gr=null,Qm=null,ef=()=>!1,Vs=e=>`${e.section}/${e.slot}/${e.id}`;function j2(e){switch(e.t){case"scroll":q.scroll=e.anchor;return;case"select":if(!e.ref){if(!q.selected)return;wr(),Gs?.();return}q.selected=X2(e.chain,e.piece?Vs(e.piece):void 0),q.selectedRef=e.ref,of?.();return;case"drop":{let t=q.selectedRef;t&&"piece"in t&&Vs(t.piece)===Vs(e.piece)&&(q.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Do({t:"drop",piece:e.piece,target:e.target})&&(Gl={...e.target.slot,id:e.piece.id});return}case"add":gr&&e.target&&Do({t:"add",entry:gr.entry,...gr.block?{block:gr.block}:{},target:e.target}),gr=null;return;case"resize":Do({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":q.selected?.piece?.startsWith(Vs(e.piece))&&wr(),Do({t:"remove",piece:e.piece});return;case"dropEl":Do({t:"dropEl",el:e.el,target:e.target});return;case"page":Do(e.edit);return;case"hideEl":wr(),Do({t:"hideEl",el:e.el});return;case"layer":Do({t:"layer",piece:e.piece,to:e.to});return;case"copy":Do({t:"copy",piece:e.piece});return;case"key":ef({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":St("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!Mo)return;let t=e.count===0?Mo.pages.shift():void 0;t?(q.page=t,q.scroll=null,$o()):Mo=null;return}case"go":q.page=e.page,q.scroll=null,$o();return}}function Do(e){Mo=null;let t=ho().dispatch(e);return t.ok?t.notes.length&&St(t.notes.join(". ")+"."):St(t.reason),t.ok}var Gl=null,Te={id:"",spec:null,list:[],max:25,member:!1},St=e=>ue("pv-save-status").textContent=e;function tf(e){let t=ue("pv-status"),o=document.createElement("button");o.type="button",o.textContent="Refresh page",o.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",o),t.classList.add("pv-problem")}function Zl(){let e=Wl.get(q.spec);ue("pv-undo").disabled=!e?.canUndo(),ue("pv-redo").disabled=!e?.canRedo()}var Wm;function ql(){clearTimeout(Wm),Wm=setTimeout(()=>jm({base:q.spec,...Te.id?{savedId:Te.id}:{},name:ue("pv-name").value,spec:Ao()}),400)}var jl=()=>{};function Us(){if(ue("pv-back").textContent=Te.id?"Back to saved":"Start over",ue("pv-login").hidden=Te.member,ue("pv-save-tools").hidden=!Te.member,!Te.member)return;ue("pv-save").textContent=Te.id?"Save changes":"Save",ue("pv-save-new").hidden=!Te.id,ue("pv-delete").hidden=!Te.id;let e=ue("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:Te.list.length?`Your saved skins (${Te.list.length} of ${Te.max})`:"No saved skins yet"}),...Te.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=Te.id,e.disabled=!Te.list.length}async function Xl(){let e=await Fm();Te.list=e.skins,Te.max=e.max}async function Um(e,t){St("Opening\u2026");try{let o=await Nm(e);St(`Opened ${o.name}.`);let n=Ul(o.spec,o.notes);if(!n)return;Te.id=o.id,Te.spec=structuredClone(n),ue("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Hs(),ho().load(n,!0)}catch(o){St(o.message)}Us(),t(),$o()}async function Gm(e){let t=ue("pv-name"),o=t.value.trim()||Ao().board.name;t.value=o;let n=Ao();St("Saving\u2026");try{let r=await Bm(o,n,e?void 0:Te.id||void 0);Te.id=r.id,Te.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await Xl(),Hs(),St(`Saved ${r.name}.${Dl(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){St(r.message)}Us()}var Mo=null;function qm(){Mo&&Ho.post({t:"find",hex:Mo.hex,kind:Mo.kind})}var of;function wr(){q.selected=null,q.selectedRef=null}var nf=new Map;function rf(e){let[t,o,...n]=e.split("/"),r=n.join("/");return!t||!o||!r||!tt.includes(t)?null:{section:t,slot:o,id:r}}function W2(e){let t=rf(e);if(!t)return[];let o=Ao().parts[t.section],n=Qt(Ao(),Gt).parts[o.part]?.slots[t.slot];if(!n)return[];let r=gn(Ao(),t.section,n,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(vi[r.entry]??[]).filter(i=>n.kinds.includes(i))}var sf={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},U2={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function af(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[r,i]=t.split("/");return i==="wrapper"?G2[r.split(".")[0]]??"Page":sf[i]??"Page"}let o=t.replace(/~\d+$/,""),n=nf.get(o)??Gt.scope?.[o]?.kind;return n?to[n]??"Piece":"Piece"}var G2={header:"Header",navigation:"Menu"};function Xm(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${af(e.a)}: ${U2[e.tag]??"box"}${o?` "${o}"`:""}`}function lf(e){let t=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var Kl=e=>{let t=lf(e);return t&&t.alpha>0?t.hex:""};function q2(e){if(!Array.isArray(e))return"";let t=e.map(n=>lf(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=bo(o,t[n].hex,Math.min(1,t[n].alpha));return o}function Km(e,t){let o=Kl(String(e.fg??"")),n=q2(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function X2(e,t){let o=e[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:Xm(o),parents:e.slice(1).map(i=>({address:i.a,name:Xm(i),seen:Km(i,o.theme)})),seen:Km(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:Kl(String(n.color??"")),background:Kl(String(n.background??"")),width:r("width"),pic:n.pic===1,guard:n.guard===1},phone:q.width==="phone",...t?{piece:t}:{}}}var Ym=0,K2=0;function Y2(e,t,o=""){let n=Gl;Gl=null;let r={};for(let[,i]of Rt(e,Gt))for(let{section:s,slot:a,def:l,arrangement:c}of i){let p={component:jo(s,l.template),takes:l.kinds,template:l.template,mode:c.grid?"grid":"flow",axis:l.axis,part:e.parts[s]?.part},d=Object.fromEntries(c.pieces.flatMap(m=>{let h=Jt(l,m);return h?[[m.id,h]]:[]}));Object.keys(d).length&&(p.pieceBlocks=d),c.lined&&(p.lined=!0),c.grid?.fine&&(p.fine=!0);let u=c.grid||c.lined?c:Or(c,l);if(u.grid){p.cols=u.grid.cols;let m=u.pieces.filter(y=>!y.hidden);p.cells=m.map(y=>({id:y.id,cell:y.cell}));let h=Object.fromEntries(m.filter(y=>y.layer).map(y=>[y.id,y.layer]));Object.keys(h).length&&(p.layers=h);let f=l.grid?.place??l.layout?.cells??{};p.sizes=Object.fromEntries(Object.entries(f).map(([y,b])=>[y,{w:b.w,h:b.h}]))}r[`${s}/${a}`]=p}return{gen:t,mode:q.width==="phone"||Ws.matches?"pick":"edit",slots:r,scope:Q2(),...Gt.elements?{elements:Z2(o)}:{},page:zi(e,Gt),nav:fn(e,Gt),names:to,selected:q.selectedRef??(q.selected?{address:q.selected.address}:null),scroll:q.scroll,...n?{landed:n}:{}}}function Z2(e){let t={};for(let o of e.matchAll(/data-mw-el="([^"]+)"/g)){let n=o[1].replace(/~\d{1,2}@/,"@"),r=Gt.elements?.[n];r&&(t[n]=r)}return t}var J2=null;function Q2(){return J2??=Object.fromEntries(Object.entries(Gt.scope??{}).map(([e,t])=>[e,Es(t)]))}var Yl={},Gs=null;async function $o(){let e=++Ym,t=ue("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let o=Ao();Zl();let[n,r,i]=await Promise.all([an("base.json"),an(`pages/${q.page}.json`),an("blocks.json")]),s=Object.values(o.parts).map(y=>y.part),a={};await Promise.all(s.map(async y=>a[y]=await an(`parts/${y}.json`)));for(let y of Object.values(a))for(let b of Object.values(y.manifest.slots??{}))for(let[x,v]of Object.entries(b.blocks))v&&nf.set(v,x);if(e!==Ym)return;let l={};for(let y of tt){let b=a[o.parts[y].part];Object.assign(l,Ih(ks(b.manifest,o.layout?.page),Zn(o,y),x=>b.blocks[x]?.fields??i[x]?.fields))}zh(o.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(Yl)&&(Yl=l,Gs?.());let c=o.tokens.themes,p=!!c.light,d=!!c.dark;q.theme==="dark"&&!d&&(q.theme="light"),q.theme==="light"&&!p&&(q.theme="dark");for(let y of document.querySelectorAll("[data-theme-pick]")){let b=y.dataset.themePick;y.hidden=b==="dark"?!d:!p}let u=q.extra?o.tokens.themes.extra?.[q.extra-1]:void 0;q.extra&&!u&&(q.extra=null);let m=Hh(o,{base:n,page:r,parts:a,blocks:i},q.page,{theme:u?u.base:q.theme,extra:u?q.extra:void 0,markPieces:!0,inspect:!0}).html,h=q.viewer==="member"?H2(m):m,f=++K2;Ho.show(xm(Uh(Wh(h).html),Y2(o,f,h),'"use strict";(()=>{var Qt=Object.defineProperty;var Jt=(t,e,n)=>e in t?Qt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var A=(t,e,n)=>Jt(t,typeof e!="symbol"?e+"":e,n);var Qe=["top","under","left","right","bottom"],Je=["header","navigation","crumbs"],et=/^box:c([1-9]\\d?)$/;var K=t=>et.test(t),Te=t=>Je.includes(t)||K(t);var tt={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},en={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},se=t=>K(t)?"Your box":en[t];function nt(t,e){return K(t)?[...Qe]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Ae="[data-mw-el],[data-mw-piece]";function D(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var tn=t=>`${t.section}/${t.slot}/${t.id}`;function ve(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(Ae)??null}function z(t){let e=D(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function j(t,e){let[n,o]="piece"in e?["data-mw-piece",tn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function $(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=$(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function ee(t,e){return e.find(n=>{let o=$(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function W(t){return t.parentElement?.closest(Ae)??null}var le=t=>t.hasAttribute("data-mw-lock");function ot(t,e){let n=t.defaultView,o=i=>{let s=j(t,i),l=e();if(l){let c=s.find(d=>d===l||d.contains(l)||l.contains(d));if(c)return c}return ee(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(Ae)].filter(l=>W(l)===i&&$(l)).map(z):[]};return{parent:i=>{let s=o(i),l=s&&W(s);return l?z(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!$(s)},locked:i=>{let s=o(i);return!s||le(s)}}}var rt=10;function X(t){let e=t?.getAttribute("data-mw-container");return e&&Te(e)?e:null}function it(t){let e=t.getElementById("innerwrapper"),n=e&&$(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function nn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function on(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Le=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function ct(t,e,n,o){if(!it(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=it(t),c=l&&nn(l,i,s);if(!l||!c)return{fb:{target:null,spots:[]},edit:null};let d=on(l,c);if(!nt(e,o).includes(c))return{fb:{target:null,spots:[],refused:{...d,reason:`${se(e)} can\'t go in ${tt[c]}`}},edit:null};let g=n.regions[c].filter(L=>L!==e).map(L=>({o:L,b:Le(t,L)&&$(Le(t,L))})),h=g.filter(L=>!!L.b),m=h.filter(L=>(L.b.top+L.b.bottom)/2<s).length,p=h[m]?.b,y=h[h.length-1]?.b,R=p?p.top:y?y.bottom:(d.top+d.bottom)/2,E=p??y??d,k={left:E.left,right:E.right,top:R-2,bottom:R+2},v=r===c&&h.length===g.length&&m===n.regions[c].indexOf(e);return{fb:{target:null,spots:[],bar:k},edit:v?null:{t:"region",container:e,region:c,index:m}}}}}function rn(t,e,n,o,r){let i=c=>Math.round(c/rt)*rt,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function dt(t,e,n,o){let r=Le(t,e),i=r&&$(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,c)=>{let d=rn(n,i,l,c,s),g=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},h=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:g,label:h},edit:{t:"size",container:e,size:d}}}}}function ut(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var _e=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var sn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Jn=Object.keys(sn);var V=400,I=8;var pt=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var ft=/^[a-z][a-z0-9-]{0,31}$/,ae=/^c\\d+$/;var mt=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var ht=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,gt=t=>t.startsWith("el:")&&ht.test(t.slice(3));var bt=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var de=class extends Error{},q=()=>{throw new de},ue=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:q();var xt=t=>typeof t=="number"&&Number.isFinite(t)?t:q(),dn=t=>typeof t=="boolean"?t:q(),U=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:q(),ce=(t,e)=>e.includes(t)?t:q();function un(t){let e=ue(t);return{section:ce(e.section,_e),slot:U(e.slot,40,/^[\\w-]+$/)}}function yt(t){let e=ue(t),n=U(e.id,200);return!ft.test(n)&&!ae.test(n)&&!mt.test(n)&&!gt(n)&&q(),{...un(e),id:n}}function pn(t){let e=ue(t);return e.piece!==void 0?{piece:yt(e.piece)}:{address:U(e.address,200,pt)}}function wt(t,e){try{let n=ue(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:U(n.kind,40,/^[\\w-]+$/),own:dn(n.own)};return n.piece!==void 0&&(o.piece=yt(n.piece)),n.block!==void 0&&(o.block=U(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:ce(n.phase,["move","up","cancel"]),x:xt(n.x),y:xt(n.y)};case"find":return{t:"find",gen:e,hex:U(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:ce(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:pn(n.ref)};case"step":return{t:"step",gen:e,key:ce(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof de)return null;throw n}}var fn={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},mn=["wrapper","profile","memberlist_row","mini_profile","post_row"],O="Can\'t go here.";function Ce(t,e){if(t.fields&&!mn.includes(e))return`${O} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${O} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?fn[n]:void 0;return o?`${O} This piece shows ${o}.`:`${O} This spot does not take this piece.`}var pe=12,Z=24,kt=48,hn={w:4,h:1},$e=(t,e)=>t.section===e.section&&t.slot===e.slot,fe=t=>(t.right-t.left)*(t.bottom-t.top),Mt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function gn(t){let e={left:t.left-pe,top:t.top-pe,right:t.right+pe,bottom:t.bottom+pe};if(e.bottom-e.top<Z){let n=(e.top+e.bottom)/2;e.top=n-Z/2,e.bottom=n+Z/2}if(e.right-e.left<Z){let n=(e.left+e.right)/2;e.left=n-Z/2,e.right=n+Z/2}return e}var Rt=(t,e,n)=>{let o=!!n?.piece&&$e(n.piece,t.slot),r=gn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function me(t,e,n){let o=e.el;if(o){if(!t.template)return`${O} This spot does not take this piece.`;if(!o.fits.includes(t.template))return Ce({fits:o.fits},t.template);if(o.from&&!bt(o.from).includes(t.template))return`${O} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${O} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${O} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${O} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${O} This spot does not take this piece.`:r.fits.includes(t.template)?null:Ce(r,t.template)}function bn(t,e,n,o){return!(!Rt(t,e,n)||me(t,n,o)||n.self?.some(r=>Mt(t.rect,r)))}function Tt(t,e,n,o){let r=t.filter(i=>Rt(i,e,n)&&!n.self?.some(s=>Mt(i.rect,s))).map(i=>({at:i,reason:me(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||fe(i.at.rect)-fe(s.at.rect)),r[0]??null}function At(t,e,n,o){let r=t.filter(l=>bn(l,e,n,o));if(!r.length)return null;r.sort((l,c)=>c.depth-l.depth||fe(l.rect)-fe(c.rect));let i=r[0],s=i.mode==="grid"||i.xs?Sn(i,e,n):yn(i,e,n);return s.kind==="cell"&&i.fine&&(s.fine=i.fine),{target:s,at:i}}function xn(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function yn(t,e,n){let o=n.piece&&$e(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&xn(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function St(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Et(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var wn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function Pe(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&wn(o.cell,e)).map(o=>o.id)}function Sn(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&$e(n.piece,t.slot),c=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,g=l&&n.size?n.size:t.sizes?.[n.kind]??hn,h=t.fineRows&&!l?{w:g.w,h:Math.max(1,Math.round(d/I))}:g,m=Math.max(1,Math.min(i,h.w)),p=Math.max(1,Math.min(s,h.h)),y=(T,P)=>l&&n.grab?n.grab:[Math.floor((T-1)/2),Math.floor((P-1)/2)],R=St(o,e.x),E=St(r,e.y),k=l?n.corner:void 0,v=(T,P)=>k?{c:Math.max(1,Math.min(i-T+1,Et(o,k.x))),w:T,r:Math.max(1,Math.min(s-P+1,Et(r,k.y))),h:P}:{c:Math.max(1,Math.min(i-T+1,R-Math.min(y(T,P)[0],T-1))),w:T,r:Math.max(1,Math.min(s-P+1,E-Math.min(y(T,P)[1],P-1))),h:P},L=v(m,p);if(!l&&!Pe(t,{c:R,w:1,r:E,h:1}).length){for(;m>1&&Pe(t,L=v(m,p)).length;)m--;for(;!t.fineRows&&p>1&&Pe(t,L=v(m,p)).length;)p--;L=v(m,p)}return{kind:"cell",slot:t.slot,cell:L}}var En=4;function te(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function ne(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var vt=(t,e)=>t.section===e.section&&t.slot===e.slot;function kn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!me(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?Tt(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],R=e.ys??[[e.rect.top,e.rect.bottom]],E={target:n,spots:s,box:ne(y,R,n.cell)},k=o.piece&&vt(o.piece,e.slot)?o.piece.id:void 0,v=e.cells?.length?e.cells.filter(T=>T.id!==k).map(T=>ne(y,R,T.cell)):e.pieces.filter(T=>T.id!==k).map(T=>T.rect),L=Mn(E.box,e.rect,v);L.length&&(E.guides=L);{let T=R[0][0],P=R[Math.max(0,R.length-1-(e.spare??2))][1];E.grid=y.map(([ie,Q])=>({left:ie,right:Q,top:T,bottom:Math.max(P,T+24)}))}return E}let l=o.piece&&vt(o.piece,e.slot)?o.piece.id:void 0,c=e.pieces.filter(y=>y.id!==l);if(!c.length)return{target:n,spots:s,box:e.rect};let d=3,g=c[n.index],h=c[n.index-1];if(e.axis==="column"){let y=g?g.rect.top-d:h.rect.bottom+d,R=(g??h).rect;return{target:n,spots:s,bar:{left:R.left,right:R.right,top:y-2,bottom:y+2}}}let m=(g??h).rect,p=g?m.left-d:m.right+d;return{target:n,spots:s,bar:{left:p-2,right:p+2,top:m.top,bottom:m.bottom}}}var Ie=2;function Mn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],i=d=>[d.top,(d.top+d.bottom)/2,d.bottom],s=new Set,l=d=>{let g=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;s.has(g)||(s.add(g),o.push(d))};for(let d of n){for(let g of r(t))for(let h of r(d))Math.abs(g-h)<=Ie&&l({left:h-.5,right:h+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let g of i(t))for(let h of i(d))Math.abs(g-h)<=Ie&&l({top:h-.5,bottom:h+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let c=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-c)<=Ie&&l({left:c-.5,right:c+.5,top:e.top,bottom:e.bottom}),o}function Rn(t,e,n,o,r,i){let{c:s,r:l}=t,c=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(c=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(c,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:c-s+1,h:d-l+1}}var he=class{constructor(e){A(this,"host",e);A(this,"state","idle");A(this,"pointer",-1);A(this,"from",{x:0,y:0});A(this,"grab",null);A(this,"scene",[]);A(this,"now",null);A(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<En)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let c=i.size;c&&(c.c!==s.cell.c||c.r!==s.cell.r||c.w!==s.cell.w||c.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:c.c,r:c.r,w:c.w,h:c.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=Rn(o.cell,o.edge,te(o.xs,e),te(o.ys,n),o.xs.length,o.ys.length);this.now={target:null,spots:[],box:ne(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let c=o.info.cells??o.info.self?.[0];c&&(o.info.corner={x:c.left+e-this.from.x,y:c.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=At(this.scene,i,o.info,s);this.now=kn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Tn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Lt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let c=t.createElement("style");c.setAttribute("data-mw-find",""),c.textContent=Tn,t.head.appendChild(c)}for(let c of t.querySelectorAll("[data-mw-found]"))c.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let c=0;c<l.length&&s.length<60;c++){let d=l[c],g=o.getComputedStyle(d);if(g.display==="none"||g.visibility==="hidden")continue;let h=d.getBoundingClientRect();if(h.width<2||h.height<2)continue;let m=!1;n==="text"?m=g.color===i&&[...d.childNodes].some(p=>p.nodeType===3&&!!p.textContent?.trim()):n==="line"?m=["Top","Right","Bottom","Left"].some(p=>parseFloat(g.getPropertyValue(`border-${p.toLowerCase()}-width`))>0&&g.getPropertyValue(`border-${p.toLowerCase()}-color`)===i):m=g.backgroundColor===i&&!s.some(p=>p.contains(d)),m&&s.push(d)}for(let c of s)c.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(c=>c.removeAttribute("data-mw-found")),3e3),s.length}function _t(t){let e=null,n=[],o={dx:0,dy:0},r,i=c=>n.push({el:c,style:c.getAttribute("style")}),s=()=>{for(let c of n.reverse())c.style===null?c.el.removeAttribute("style"):c.el.setAttribute("style",c.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(c,d,g){if(e!==c){clearTimeout(r),s(),e=c,i(c);let h=t.defaultView;for(let p=c.parentElement;p&&p!==t.body&&p!==t.documentElement;p=p.parentElement){let y=h.getComputedStyle(p);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(p),p.style.setProperty("overflow","visible","important"),p.style.setProperty("contain","none","important"))}let m=c.style;h.getComputedStyle(c).position==="static"&&m.setProperty("position","relative","important"),m.setProperty("z-index","2147483000","important"),m.setProperty("pointer-events","none","important"),m.setProperty("opacity","0.88","important"),m.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),m.setProperty("cursor","grabbing","important"),m.setProperty("transition","none","important")}o={dx:d,dy:g},l()},end(c){clearTimeout(r),e&&(c?r=setTimeout(s,1500):s())},without(c){if(!e)return c();e.style.removeProperty("translate");try{return c()}finally{l()}}}}var Ct="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function An(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Pt(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=An(i);l?e(l):n(Ct,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(Ct,o.target.getBoundingClientRect().bottom)},!0)}var H="#c2185b",vn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${H};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${H};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${H};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${H};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${H};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${H};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${H};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,ge=["n","ne","e","se","s","sw","w","nw"];function G(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var be=class{constructor(e){A(this,"host");A(this,"root");A(this,"tools");A(this,"tag");A(this,"sel");A(this,"ghosts");A(this,"tbnote");A(this,"view",null);A(this,"bar");A(this,"box");A(this,"grid");A(this,"spots");A(this,"boxWords");A(this,"refused");A(this,"refusedWords");A(this,"noteEl");A(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=vn;let o=(c,d,g,h="")=>{let m=e.createElement(c);return m.id=d,h&&(m.textContent=h),g.appendChild(m),m};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let c of ge){let d=o("button",`h-${c}`,i);d.className="h",d.dataset.edge=c,d.title="Drag to resize",d.style.cursor=`${c}-resize`,s[c]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append($t(e,"forward")),this.tools.backward.append($t(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let c=this.host.ownerDocument,d=c.defaultView;this.sel.dataset.ref=n.ref,G(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of n.others){let v=c.createElement("div");G(v,k),this.ghosts.appendChild(v)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers,this.tools.copy.hidden=!n.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,h=o.offsetHeight,m=e.top-h-6;if(m<2&&(m=e.top<2&&e.bottom>h+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-h-2,m))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let p=i.n.offsetWidth||24,y=e.right-e.left<40||e.bottom-e.top<40?p/2:0,R={w:e.left-y,c:(e.left+e.right)/2,e:e.right+y},E={n:e.top-y,c:(e.top+e.bottom)/2,s:e.bottom+y};for(let k of n.edges??ge){let v=k.includes("w")?R.w:k.includes("e")?R.e:R.c,L=k.includes("n")?E.n:k.includes("s")?E.s:E.c,T=i[k];T.style.display="flex",T.style.left=`${v-p/2}px`,T.style.top=`${L-p/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,G(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");G(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",G(r,o),this.grid.appendChild(r)}e.bar&&G(this.bar,e.bar),e.box&&G(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(G(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function $t(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,c)=>{let d=t.createElementNS(n,"rect");for(let[g,h]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:c?"#fff":H}))d.setAttribute(g,String(h));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var Ln="[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}";function _n(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function Cn(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=_n(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var xe=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function Pn(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?"Words":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Oe(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:Pn(t)+(o?` in ${o}`:"")}function It(t,e){let n=t.document,o=[];for(let l=xe(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:Cn(t,l)}),!(o.length>12));l=xe(l.parentElement));if(!o.length)return o;let r=xe(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0},o}function Ot(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=Ln,t.head.append(i);let s=null,l=(c,d,g)=>{if(c===n.host){n.showTag(null);return}let h=o()?null:xe(c);h!==s&&(s?.removeAttribute("data-mw-hover"),s=h,s?.setAttribute("data-mw-hover","")),n.showTag(h?Oe(h,e.names):null,d,g)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",c=>{c.preventDefault(),c.stopImmediatePropagation()},!0),{hover:l}}function Dt(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var De={w:160,wMax:480},Bt=40,ye=12;function Ge(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let c=Math.max(1,Math.round((i-r)/I));if(c+ye>V)return;for(let g=0;g<c;g++)s.push([r+g*I,r+(g+1)*I]);let d=(t.cells??[]).map(({id:g,cell:h})=>{let m=o[Math.min(o.length,h.r)-1]??t.ys[0],p=o[Math.min(o.length,h.r+h.h-1)-1]??m,y=Math.max(1,Math.min(c,Math.round((m[0]-r)/I)+1)),R=Math.max(1,Math.min(V-y+1,Math.round((p[1]-m[0])/I)));return{id:g,cell:{...h,r:y,h:R}}});t.cells=d,t.fine={rows:c,cells:d}}let l=s[s.length-1][1];for(let c=0;c<ye;c++)s.push([l+c*I,l+(c+1)*I]);t.ys=s,t.spare=ye,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+ye*I)}}var Gt="data-mw-piece";function oe(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var $n=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function Ne(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(Gt)&&e++;return e}function In(t){let[e,n]=t.split("/");return{section:e,slot:n}}function Ht(t,e){let n=[];for(let o of t){let r=o.getAttribute(Gt);if(!r||!r.startsWith(e+"/"))continue;let i=oe(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Be(t,e,n,o,r){return{slot:In(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function Nt(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(c=>parseFloat(c)).filter(c=>Number.isFinite(c)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(c=>{let d=[l,l+c];return l+=c+o,d})}function He(t,e,n,o){let r=oe(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=k=>parseFloat(k)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),c=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),g=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),h=s(i.columnGap),m=s(i.rowGap),p=(n.cells??[]).reduce((k,v)=>Math.max(k,v.cell.r+v.cell.h-1),1),y=Nt(i.gridTemplateColumns,l,d,h,n.cols??12),R=Nt(i.gridTemplateRows,c,g,m,p);for(let k=0;k<2;k++){let v=R[R.length-1][1];R.push([v+m,v+m+Bt])}let E=Be(e,n,o,{...r,bottom:Math.max(r.bottom,R[R.length-1][1])},Ne(t));return E.base=r,E.pieces=Ht([...t.children],e).map(({id:k,rect:v})=>({id:k,rect:v})),E.xs=y,E.ys=R,E.cells=n.cells??[],Ge(E,n,2),E}function we(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function On(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=we(t.rect.left,t.rect.right,e.cols,8),t.ys=Dn(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+Bt])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,Ge(t,e,2)}function Dn(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let c=e.find(g=>g.id===l.id)?.cell;if(!c)continue;o[c.r]=Math.min(o[c.r]??1/0,l.rect.top);let d=c.r+c.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=we(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let c=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],c+1),g=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);g<=d&&(g=d+8),s.push([d,g])}return s}function Fe(t,e){let n=[],o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],c=[];for(let m=r.nextSibling;m&&!(m.nodeType===8&&m.data.trim()==="/mw-slot");m=m.nextSibling)m.nodeType===1&&c.push(m);let d=Ht(c,l),g=$n(d.map(m=>m.rect));if(!g)continue;let h=Be(l,s,e,g,Ne(r));h.pieces=d.map(({id:m,rect:p})=>({id:m,rect:p})),On(h,s),n.push(h)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&He(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let c=r.parentElement;for(;c&&t.defaultView.getComputedStyle(c).display==="contents";)c=c.parentElement;let d=c?c.getBoundingClientRect().right-l.left:De.w,g=Math.max(De.w,Math.min(De.wMax,d)),h=Be(i,s,e,{left:l.left,top:l.top,right:l.left+g,bottom:l.top+kt},Ne(r));if(s.mode==="flow"&&!s.lined&&s.cols){h.xs=we(h.rect.left,h.rect.right,s.cols,8),h.ys=[[h.rect.top,h.rect.bottom]],h.cells=[];let m=h.rect;Ge(h,s,0),h.rect=m}h.empty=!0,n.push(h)}return Nn(n.filter(r=>r.empty)),n}function Nn(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,c)=>{l.rect={...l.rect,left:r+c*(s+4),right:r+c*(s+4)+s},l.xs&&(l.xs=we(l.rect.left,l.rect.right,l.xs.length,8))})}}var Ft=["data-mw-piece","data-mw-el"];function Bn(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function Gn(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function Hn(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!Ft.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||Bn(e,r))continue;let i=Ft.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${Gn(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function Fn(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function zt(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=Fn(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function Wt(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(Hn(t)),100)},!0)}var re=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Se=(t,e)=>re(t)===re(e);function Xt(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function Yt(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>Se(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function ze(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:Xt(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?Xt(n,n.parent(o)):null};case"tab":return{selected:Yt(n,o,1)};case"shiftTab":return{selected:Yt(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var We=-2,zn=1500,Wn=4;function Xn(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=a=>t.parent.postMessage({...a,gen:n.gen},"*"),i=n.mode==="edit",s=new be(o),l=!1,c=_t(o),d=new he({scene:()=>c.without(()=>Fe(o,n)),follow:(a,u,f)=>c.follow(a,u,f),unfollow:a=>c.end(a),scope:()=>n.scope,send:a=>r(a),draw:a=>{s.draw(a),a?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(N(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),Ee())}}),g=()=>d.state==="dragging";d.listen(t),Dt(o,a=>r({t:"key",...a})),Pt(o,a=>r({t:"go",page:a}),(a,u)=>s.note(a,u));let h=Ot(o,n,s,g),m=null,p=null,y=null,R=ot(o,()=>p),E=a=>a?.closest("[data-mw-piece]")??null,k=a=>a.parentElement?.hasAttribute("data-mw-grid")?a.parentElement:null,v=a=>Oe(a,n.names),L=a=>n.elements?.[a.replace(/~\\d{1,2}@/,"@")],T=a=>{if(!a||a.hasAttribute("data-mw-piece"))return null;let u=a.getAttribute("data-mw-el");return u&&L(u)?.movable?u:null},P=a=>{let u=a&&!a.hasAttribute("data-mw-piece")?a.getAttribute("data-mw-el"):null;return!!u&&L(u)?.movable===!1},ie=(a,u)=>{let f=L(a);return{address:a,fits:f.fits,from:f.home??u,...f.inner?{inner:f.inner}:{},...f.stay?{stay:f.stay}:{}}},Q=a=>{let u=T(a);if(!u)return null;let f=D(E(a)?.getAttribute("data-mw-piece")??null),b=f?n.slots[`${f.section}/${f.slot}`]?.template??null:null,S=oe(a);return{kind:"move",piece:null,el:u,node:a,info:{kind:"el",own:!0,el:ie(u,b),...S?{self:[S]}:{}}}},Xe=(a=!1)=>{if(!m||!p){r({t:"select",ref:null,chain:[]});return}let u=It(t,p);if(!u.length)return;let f=D(E(p)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:m,chain:u,...f?{piece:f}:{},...a?{open:!0}:{}})};function N(a,u=!0){let f=a?z(a):null,b=!Se(f,m)||a!==p;m=f,p=a,s.toggleMenu(!1),Ee(),u&&b&&Xe()}function Y(a){let u=ze({selected:m},a,R).selected;if(!u)return N(null);let f=j(o,u),b=p?f.find(S=>S.contains(p)||p.contains(S)):void 0;N(b??ee(t,f))}function Ee(){if(g())return;let a=p&&p.isConnected?$(p):null;if(!p||!a){s.showSelection(null);return}let u=X(p);if(u){let M=i&&!!n.page;s.showSelection(a,{name:se(u).replace(/^The /,""),chain:[],move:M,remove:M&&K(u),addBox:M,handles:M,edges:["e","w","s"],sizing:M,layers:!1,copy:!1,others:[],ref:re(m)});return}let f=E(p),b=f===p,S=b?null:T(p),x=!b&&P(p),w=j(o,z(p)).filter(M=>M!==p).map($).filter(M=>!!M),C=[];for(let M=W(p);M&&C.length<12;M=W(M))!le(M)&&$(M)&&C.push(v(M));let _=[];x?_.push("Moves with the words around it"):f&&!b&&!S&&_.push(`Moves the ${v(f)}`),w.length&&_.push(`Changes every one (${w.length+1})`),s.showSelection(a,{name:v(p),chain:C,move:i&&!x&&(S?!!Q(p):!!f&&!!ke(f,a.left,a.top)),remove:i&&!x&&(!!S||!!f),handles:i&&b&&!!Ke(f,"se"),layers:i&&!S&&!!f&&!!k(f),copy:i&&!S&&!!f,..._.length?{note:_.join(" \\xB7 ")}:{},others:w,ref:re(m)})}let Ye=(a,u,f)=>{let b=`${u.section}/${u.slot}`,S=k(a);return S?He(S,b,f,n):Fe(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(w=>w.id===u.id))??null},ke=(a,u,f)=>{let b=D(a.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=a.getAttribute("data-mw-kind")??b.id,w=oe(a),C={kind:"move",piece:b,node:a,info:{piece:b,component:S.component,kind:x,own:!ae.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...w?{self:[w]}:{}}};b.id.startsWith("el:")&&L(b.id.slice(3))&&(C.info.el=ie(b.id.slice(3),S.template));let _=S.cells?.some(B=>B.id===b.id)?Ye(a,b,S):null,M=_?.cells?.find(B=>B.id===b.id)?.cell;return M&&_?.xs&&_.ys&&(C.info.size={w:M.w,h:M.h},C.info.cells=ne(_.xs,_.ys,M),C.info.grab=[Math.max(0,Math.min(M.w-1,te(_.xs,u)-M.c)),Math.max(0,Math.min(M.h-1,te(_.ys,f)-M.r))]),C},Ke=(a,u)=>{let f=D(a.getAttribute("data-mw-piece")),b=f&&n.slots[`${f.section}/${f.slot}`],S=f&&b?.cells?.some(w=>w.id===f.id)?Ye(a,f,b):null,x=S?.cells?.find(w=>w.id===f.id)?.cell;return S&&x&&S.xs&&S.ys?{kind:"resize",piece:f,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}}:null},je=(a,u)=>{let f=X(p);return!!f&&!!n.page&&F(u,ct(o,f,n.page,n.nav??"bar"),a)},F=(a,u,f)=>{if(!u||!d.press(a.pointerId,a.clientX,a.clientY,u))return!1;a.preventDefault(),t.focus();try{f?.setPointerCapture(a.pointerId)}catch{}return!0},Ve=()=>{if(P(p))return;let a=X(p);if(a){i&&K(a)&&r({t:"page",edit:{t:"removeBox",container:a}});return}let u=T(p);if(i&&u&&E(p)!==p){r({t:"hideEl",el:u}),N(null,!1);return}let f=D(E(p)?.getAttribute("data-mw-piece")??null);!i||!f||(r({t:"remove",piece:f}),N(null,!1))};if(i){let{move:a,trash:u,handles:f}=s.tools;a.addEventListener("pointerdown",x=>{let w=E(p);x.button===0&&(P(p)||je(a,x)||(p&&T(p)?F(x,Q(p),a):w&&F(x,ke(w,x.clientX,x.clientY),a)))});for(let x of ge)f[x].addEventListener("pointerdown",w=>{let C=E(p),_=X(p);w.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?F(w,dt(o,_,x,n.page),f[x]):w.button===0&&C&&C===p&&F(w,Ke(C,x),f[x])});for(let x of[a,...Object.values(f)])x.addEventListener("lostpointercapture",w=>d.lost(w.pointerId));u.addEventListener("click",()=>Ve());let b=x=>{let w=X(p);w&&n.page&&r({t:"page",edit:ut(n.page,w,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=X(p),w=n.page,C=x&&w&&Object.keys(w.regions).find(_=>w.regions[_].includes(x));C&&r({t:"page",edit:{t:"addBox",region:C,index:w.regions[C].indexOf(x)+1}})});let S=x=>{let w=D(E(p)?.getAttribute("data-mw-piece")??null);w&&r({t:"layer",piece:w,to:x})};s.tools.copy.addEventListener("click",()=>Ue()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let w=ve(x.target);if(!w)return;let C=p&&(p===w||p.contains(w));if(C&&P(p))return;if(p===w&&je(null,x)){y=null;return}if(C&&T(p)){y=null,F(x,Q(p),null);return}let _=C?E(p):null,M=_??E(w);M&&(y=_?null:M,F(x,ke(M,x.clientX,x.clientY),null)||(y=null))},!0)}let Me={x:0,y:0};o.addEventListener("pointerdown",a=>Me={x:a.clientX,y:a.clientY},!0),t.addEventListener("click",a=>{if(a.target===s.host){l=!1;return}if(a.preventDefault(),a.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(a.clientX-Me.x,a.clientY-Me.y)>Wn)return;let u=ve(a.target);if(!u)return Y({t:"background"});let f=ze({selected:m},{t:"click",target:z(u)},R).selected,b=u;for(;b&&f&&!Se(z(b),f);)b=W(b);N(f?b:null)},!0);let{name:Kt,parent:jt,settings:Vt,menu:Ut}=s.tools;Kt.addEventListener("click",()=>s.toggleMenu()),jt.addEventListener("click",()=>Y({t:"escape"})),Vt.addEventListener("click",()=>Xe(!0)),Ut.addEventListener("click",a=>{let u=Number(a.composedPath()[0]?.dataset?.level??0),f=p;for(let b=0;f&&b<u;)f=W(f),f&&!le(f)&&$(f)&&b++;f&&N(f)}),t.addEventListener("keydown",a=>{if(d.state!=="idle")return;let u=a.key;if(u==="Escape"&&m)Y({t:"escape"});else if(u==="Tab"&&m)Y({t:a.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&m)Y({t:"enter"});else if((u==="Delete"||u==="Backspace")&&m&&i)Ve();else if(u.toLowerCase()==="d"&&(a.ctrlKey||a.metaKey)&&m&&i)Ue();else if(u.startsWith("Arrow")&&m&&i)qt(u,a.shiftKey);else return;a.preventDefault(),a.stopImmediatePropagation()},!0);function Ue(){let a=D(E(p)?.getAttribute("data-mw-piece")??null);a&&r({t:"copy",piece:a})}function qt(a,u){let f=E(p),b=D(f?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find(B=>B.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let w=a==="ArrowLeft"?-1:a==="ArrowRight"?1:0,C=a==="ArrowUp"?-1:a==="ArrowDown"?1:0;if(u){let B=x.w+w,Ze=x.h+C;B>=1&&Ze>=1&&x.c+B-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:B,h:Ze});return}let _=x.c+w,M=x.r+C;_<1||M<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:M}}})}let Re=0,qe=()=>{Re||(Re=t.requestAnimationFrame(()=>{Re=0,d.state==="idle"&&Ee()}))};t.addEventListener("scroll",qe,!0),t.addEventListener("resize",qe),o.addEventListener("pointermove",a=>h.hover(a.target,a.clientX,a.clientY),!0);let J=null,Zt=a=>{let u=a.block?{block:a.block}:{};if(!a.piece)return{kind:"add",info:{kind:a.kind,own:a.own,...u}};let f=n.slots[`${a.piece.section}/${a.piece.slot}`],b=f?.pieceBlocks?.[a.piece.id];return f?{kind:"move",piece:a.piece,info:{piece:a.piece,component:f.component,kind:a.kind,own:a.own,...b?{block:b}:u}}:null};t.addEventListener("message",a=>{if(a.source!==t.parent)return;let u=wt(a.data,n.gen);if(u){if(u.t==="select")N(u.ref?ee(t,j(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")Y({t:"escape"});else if(u.t==="find")r({t:"found",count:Lt(o,u.hex,u.kind)});else if(u.t==="armAdd")J=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")J=null,d.cancel();else if(d.state==="idle"&&J&&u.phase==="move"){let f=Zt(J);f&&d.press(We,u.x,u.y,f,!0)}else u.phase==="move"?d.move(We,u.x,u.y):(J=null,d.release(We,u.x,u.y))}}),Wt(o,a=>r({t:"scroll",anchor:a})),new Promise(a=>o.readyState==="complete"?a():t.addEventListener("load",()=>a())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(a=>setTimeout(a,zn))])).then(()=>{if(zt(o,n.scroll),n.selected){let a=ee(t,j(o,n.selected));a&&$(a)?N(a,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let a=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(f=>f.getAttribute("data-mw-piece")===`${a.section}/${a.slot}/${a.id}`).some(f=>Yn(t,f))||r({t:"lost",piece:a})}r({t:"ready"})})}function Yn(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}Xn(window);})();\n'),f),js(),t.textContent=""}catch(o){console.error(o),tf("The preview didn't load. Please refresh the page and try again.")}Qm?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===q.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(!q.extra&&o.dataset.themePick===q.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===q.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===q.width))}var Zm={desktop:1280,tablet:768,phone:375};function js(){let e=ue("pv-fit"),t=ue("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),i=q.width==="desktop"?Math.max(r,Zm.desktop):Zm[q.width],s=r<i,a=s&&!q.zoom?r/i:1,l=Math.round(innerHeight*(Ws.matches?.42:.8));for(let c of Ho.all())c.style.width=`${i}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(r,i*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",s&&q.zoom),t.hidden=!s,t.setAttribute("aria-pressed",String(q.zoom)),t.textContent=q.zoom?"Fit to screen":"Zoom in"}var Jm,eb=()=>{clearTimeout(Jm),Jm=setTimeout(()=>{$o()},180)};async function tb(){let[e,t,o,n]=await Promise.all([an("specs.json"),an("parts.json"),an("fonts.json"),an("library.json")]);Gt=n,br=e,Ho=new Bs(ue("pv-fit"),ue("pv-frame"),j2,qm);let r=ue("pv-spec");for(let v of e)r.append(Object.assign(document.createElement("option"),{value:v.id,textContent:v.name}));e.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(ue("pv-base"),{hidden:!1,textContent:e[0].name})),q.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(q.theme="dark");let i=ym(ue("pv-tune"),{parts:t,lib:Gt,dispatch(v){Mo=null;let w=ho().dispatch(v);return w.ok&&w.notes.length&&St(w.notes.join(". ")+"."),w},fonts:o.groups,spec:Ao,theme:()=>{let v=Ao().tokens.themes;return v[q.theme]||(q.theme=v.light?"light":"dark"),q.theme},extra:()=>q.extra,viewExtra(v){q.extra=v,i.redraw(),$o()},change(v,w){Mo=null,ho().look("panel",v),w?i.redraw():i.refresh(),eb()},fieldRoles:()=>Yl,picked:()=>q.selected,splitParts:v=>W2(v).map(w=>to[w]),splitPiece:v=>{let w=rf(v);if(!w)return;wr();let R=ho().dispatch({t:"split",piece:w});R.ok||(St(R.reason),i.redraw())},selectPiece(v){Ho.post({t:"select",ref:{piece:v}})},pick(v){if(!v){wr(),Ho.post({t:"select",ref:null}),i.redraw();return}let w=q.selected;if(w?.address===v){i.redraw();return}let R=w?w.parents.findIndex(D=>D.address===v):-1;w&&R>=0?q.selected={address:v,name:w.parents[R].name,parents:w.parents.slice(R+1),now:{...w.now,padX:0,padY:0,radius:0,color:"",background:""},seen:w.parents[R].seen,phone:w.phone}:q.selected={address:v,name:af(v),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:q.width==="phone"},q.selectedRef={address:v},Ho.post({t:"select",ref:{address:v}}),i.redraw()},showColor(v,w){Mo={hex:v,kind:w,pages:["index","topic","profile","forum","members"].filter(R=>R!==q.page)},qm()},showPage(v){q.page!==v&&(q.page=v,q.scroll=null,$o())},reset(){jl()}});Gs=()=>i.redraw(),Qm=new Ds(ue("pv-add"),ue("pv-drawer"),{spec:Ao,lib:()=>Gt,page:()=>q.page,phone:()=>q.width==="phone"||Ws.matches,stage:()=>Ho,componentName:(v,w)=>v==="wrapper"?"Header and menu":sf[v.split(":")[1]??""]??Rl[w],arm:(v,w)=>gr=v?{entry:v,...w?{block:w}:{}}:null}),jl=()=>{let v=Te.spec??(br.find(w=>w.id===q.spec)??br[0]).spec;ho().load(v),Hs()},ue("pv-back").addEventListener("click",()=>jl()),addEventListener("keydown",v=>{v.key==="Escape"&&q.selected&&!v.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&Ho.post({t:"step",key:"Escape"})});let s=()=>i.redraw();Te.member=await zm();let a=new URLSearchParams(location.search).get("skin"),l=Vm();if(Te.member){await Xl().catch(()=>{});let v=a??l?.savedId;if(v&&Te.list.some(w=>w.id===v)){await Um(v,s);let w=l&&l.savedId===v?Ul(l.spec):null;l&&w&&(ho().load(w),ue("pv-name").value=l.name,St("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!Te.id&&l&&!l.savedId&&br.some(v=>v.id===l.base)?Ul(l.spec):null;l&&c&&(q.spec=l.base,r.value=l.base,ho().load(c,!0),ue("pv-name").value=l.name,St(Te.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Us(),ue("pv-name").addEventListener("input",ql),ue("pv-save").addEventListener("click",()=>{Gm(!1)}),ue("pv-save-new").addEventListener("click",()=>{Gm(!0)}),ue("pv-saved").addEventListener("change",v=>{let w=v.target.value;w&&Um(w,s)}),ue("pv-delete").addEventListener("click",async()=>{let v=ue("pv-name").value||"this skin";if(!(!Te.id||!confirm(`Delete ${v}? This can't be undone.`))){try{await Dm(Te.id),Te.id="",Te.spec=null,history.replaceState(null,"",location.pathname),await Xl(),ql(),St(`Deleted ${v}. What's on screen stays until you leave or press Undo all changes.`)}catch(w){St(w.message)}Us()}}),ue("pv-zoom").addEventListener("click",()=>{q.zoom=!q.zoom,js()}),new ResizeObserver(()=>js()).observe(ue("pv-fit").parentElement);let p=()=>js();Ws.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let m=ue("pv-a11y-btn"),h=ue("pv-a11y-menu");for(let v of h.querySelectorAll("input[data-a11y]")){let w=v.dataset.a11y;v.checked=!!u[w],document.body.classList.toggle(`pv-${w}`,v.checked),v.addEventListener("change",()=>{u[w]=v.checked,document.body.classList.toggle(`pv-${w}`,v.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let f=v=>{h.hidden=!v,m.setAttribute("aria-expanded",String(v))};m.addEventListener("click",()=>{f(h.hasAttribute("hidden")),h.hidden||h.querySelector("input")?.focus()}),h.addEventListener("keydown",v=>{v.key==="Escape"&&(f(!1),m.focus())}),addEventListener("pointerdown",v=>{!h.hidden&&!v.target.closest?.(".pv-a11y")&&f(!1)});let y="musewith-preview-tips";try{ue("pv-tips").hidden=localStorage.getItem(y)==="seen"}catch{ue("pv-tips").hidden=!1}ue("pv-tips-ok").addEventListener("click",()=>{ue("pv-tips").hidden=!0;try{localStorage.setItem(y,"seen")}catch{}});let b=v=>v?ho().undo():ho().redo();ue("pv-undo").addEventListener("click",()=>b(!0)),ue("pv-redo").addEventListener("click",()=>b(!1));let x=v=>{if(!(v.ctrlKey||v.metaKey))return!1;let w=v.key.toLowerCase();if(w==="z")b(!v.shiftKey);else if(w==="y")b(!1);else return!1;return!0};addEventListener("keydown",v=>{let w=v.target;w&&(w.closest("input, textarea, [contenteditable]")||w.tagName==="WA-INPUT")||x(v)&&v.preventDefault()}),ef=x,Zl(),of=()=>{if(i.redraw(),ue("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let v=document.querySelector(".tune-inspect h3");v&&(v.tabIndex=-1,v.focus())}},r.addEventListener("change",()=>{q.spec=r.value,q.scroll=null,i.redraw(),$o()}),document.addEventListener("click",v=>{let w=v.target.closest(".pv-tools button, .pv-framebar button");if(w){if(w.dataset.page)q.page=w.dataset.page,q.scroll=null;else if(w.dataset.themePick)q.theme=w.dataset.themePick,q.extra=null;else if(w.dataset.viewer)q.viewer=w.dataset.viewer;else if(w.dataset.width)q.width=w.dataset.width,q.zoom=!1;else return;i.redraw(),$o()}}),await $o(),i.redraw()}tb().catch(e=>{console.error(e),tf("The builder didn't load. Please refresh the page and try again.")});})();
