"use strict";(()=>{var Ht=["top","under","left","right","bottom"],br=["header","navigation","crumbs"],Hs=/^box:c([1-9]\d?)$/;var wr=e=>Hs.test(e),Vs=e=>br.includes(e)||wr(e),Ho=e=>`box-${e.slice(4)}`,Ns=e=>`mw-c-${e.replace(":","-")}`;var Nl=e=>e&&"side"in e?"side":"bar",Nn={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Ds={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},gr=e=>wr(e)?"Your box":Ds[e],sn=e=>e?Ht.flatMap(t=>e.regions[t].filter(wr)):[];function Dl(e){let t=new Set(sn(e));if(t.size>=8)return null;for(let o=1;;o++)if(!t.has(`box:c${o}`))return`box:c${o}`}function js(e,t){return wr(e)?[...Ht]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function ci(e,t){let o={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(o.top=["header"],o[t.side==="right"?"right":"left"]=["navigation"]):o.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:o}}function vr(e,t){let o=[];for(let i of br){let s=Ht.filter(a=>e.regions[a].includes(i));s.length!==1?o.push(`${Ds[i]} must sit in exactly one region`):js(i,t).includes(s[0])||o.push(`${Ds[i]} can't go in ${Nn[s[0]]}`)}let n=Ht.flatMap(i=>e.regions[i]);for(let i of n)Vs(i)||o.push(`There is no container "${i}"`);let r=n.filter(wr);new Set(r).size!==r.length&&o.push("A box shows twice"),r.length>8&&o.push("At most 8 boxes");for(let i of Ht)new Set(e.regions[i]).size!==e.regions[i].length&&o.push(`A container shows twice in ${Nn[i]}`);for(let[i,s]of Object.entries(e.sizes??{}))n.includes(i)||o.push(`Sizes for "${i}", which is not on the page`),typeof s?.width=="object"&&(s.width.px<200||s.width.px>2e3)&&o.push(`${gr(i)}: width runs 200 to 2000 px`),s?.minHeight!==void 0&&(s.minHeight<0||s.minHeight>800)&&o.push(`${gr(i)}: height runs 0 to 800 px`);for(let i of["left","right"]){let s=e.sideWidth?.[i];s!==void 0&&(s<140||s>480)&&o.push(`The ${i} side runs 140 to 480 px wide`)}return o}function Hl(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),sn(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[o,n]of Object.entries(e.sizes??{})){let r=[];n.width==="full"?r.push("width: 100%","max-width: none"):n.width&&r.push("width: 100%",`max-width: min(100%, ${n.width.px}px)`,"box-sizing: border-box"),n.align&&r.push(`margin-left: ${n.align==="start"?"0":"auto"}`,`margin-right: ${n.align==="end"?"0":"auto"}`),n.minHeight&&r.push(`min-height: ${n.minHeight}px`),r.length&&t.push(`.${Ns(o)} { ${r.map(i=>`${i} !important`).join("; ")}; }`)}for(let o of["left","right"]){let n=e.sideWidth?.[o];n&&t.push(`@media (min-width: 601px) { .mwz-${o} { width: ${n}px; } .mw-navigation-side-${o} { --sidebar-width: ${n}px; --rail-width: ${n}px; } }`)}return t.join(`
`)}function yr(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(o,n,r="")=>/\sclass=(["'])/.test(r)?`<${n}${r.replace(/\sclass=(["'])/,(i,s)=>` class=${s}${Ns(t)} `)}>`:`<${n} class="${Ns(t)}"${r}>`)}function Vl(e){return sn(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${Ho(t)}}}</div><!--/mw-box-->`).join("")}var jl=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,di={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var Ze=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Wl={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Ul={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},ql={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},pi=["topLeft","topRight","bottomRight","bottomLeft"],Gl={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Xl=120,Kl=["boxed","wide","full"],Yl={boxed:"Boxed",wide:"Wide",full:"Full screen"},Ws={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},Zl={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},Jl={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},Ql={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},ec={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},tc={top:"Top",center:"Center",bottom:"Bottom"};var oc={both:"Icons and words",icons:"Icons only"},nc={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Us=[14,32];function rc(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var an={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},ui=Object.keys(an),qs={words:"Words",emoji:"Emoji",both:"Emoji and words"},ic=30;function hi(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var ao={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},mi={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},Zt=["fact","link","text"],sc={pill:"Pill",box:"Box",line:"Plain line"},ac={pill:"Pill",button:"Button",text:"Plain text link"},Mm=40,lc=999;function Dn(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var fi=400;function Hn(e){return e.trim().length>0&&e.length<=fi&&!/[<>]/.test(e)}function lo(e){return e.trim().length>0&&e.length<=Mm&&!/[<>]/.test(e)}var Mt=24,cc=5;var dc=["blur","field","image","color","gradient","group"],pc={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},uc={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},hc={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},mc=["image","color","gradient"],Vt=24,Vn=10,fc=99,Ye=24,jn=64,gi=400,Jt=["start","center","end"];var Gs=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var Wn={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},gc={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},bc={left:"Left",center:"Center",right:"Right",justify:"Both edges"},Xs={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},wc={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},vc=4,yc={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},xc={bottom:"Bottom",top:"Top",both:"Top and bottom"},Ks=[4,48],kc={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var xr=[12,120],Sc={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},Lo=[24,1200],Cc={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Ys=80,Lc=20,Ec=4,$c=3,Ac=80,kr=2e3,Mc={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Tc={none:"Once",both:"Tiled",x:"Across",y:"Down"},Rc={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function Zs(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var Js=200;var ln={cols:12,gapX:8,gapY:6,place:{}},bi=(e,t,o,n)=>{let r=Math.round(Number(e));return Number.isFinite(r)?Math.max(t,Math.min(o,r)):n},_c=e=>Jt.includes(e)?e:void 0;function wi(e,t){if(!e)return null;let o=bi(e.c,1,t,0);if(!o)return null;let n={c:o,w:bi(e.w,1,t-o+1,1),r:bi(e.r,1,Ye,1),h:bi(e.h,1,Ye,1)},r=_c(e.x),i=_c(e.y);return r&&(n.x=r),i&&(n.y=i),n}var cn=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Sr=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Cr(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var Pc=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function Ic(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(o=>o.phone&&!o.hidden))}var Oc=(e,t,o)=>e&&t?`${e}${o}${t}`:e||t;function vi(e){let t=Cr(e.phone);if(!e.cell)return t;let o=_m(e.cell,e.layer);return{attrs:Oc(o.attrs,t.attrs," "),style:Oc(o.style,t.style,";")}}function yi(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${Rm(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var Tm=40;function Rm(e){if(e.fill)return"";let t=Sr(e.cells),o=new Set;for(let i of e.cells)for(let s=i.r;s<i.r+i.h;s++)o.add(s);let n=[],r=!1;for(let i=1;i<=t;i++)o.has(i)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(Tm,e.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function _m(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Qs(e,t,o=12){let n={};if(t==="column")e.forEach((i,s)=>n[i]={c:1,w:o,r:s+1,h:1});else for(let i=0,s=1;i<e.length;i+=o,s++){let a=e.slice(i,i+o),l=Math.floor(o/a.length),c=1;a.forEach((p,d)=>{let u=d===a.length-1?o-c+1:l;n[p]={c,w:u,r:s,h:1},c+=u})}let r=Object.values(n).reduce((i,s)=>Math.max(i,s.r+s.h-1),1);return{cols:o,rows:r,cells:n}}function zc(e,t,o,n=[]){let r=e[t];return r?r.fits.includes(o):n.includes(o)}var ea=/^[a-z][a-z0-9-]{0,31}$/,$r=/^c\d+$/,Om=19,co=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,Pm=e=>co.exec(e)?.[1]??e,xi=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Ve=e=>e.startsWith("el:")&&xi.test(e.slice(3)),Lr="el",jt=(e,t)=>`slot:${e}/${t}`;var po=e=>e.pieces.filter(t=>!t.hidden),Eo=e=>e.pieces.filter(t=>t.hidden),Im=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:po(e)}:e,ot=e=>typeof e=="string"?e:e.kind,je=e=>typeof e=="string",zm=e=>Zt.includes(e),Wt=(e,t)=>t.block??e.blocks[ot(t.entry)];function ta(e,t,o){let n=ot(o.entry),r=Wt(t,o);if(!r)return`does not take "${n}"`;if(!e.scope)return t.kinds.includes(n)&&!o.block?null:`does not take "${n}"`;let i=e.scope[r];return i?i.kind!==n?`block "${r}" is not a ${n}`:zc(e.scope,r,t.template)?null:`"${n}" cannot go in ${t.template}`:`has no block "${r}"`}function Vo(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var jo=(e,t)=>e.r-t.r||e.c-t.c,Fm=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Un(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function ki(e,t,o,n=r=>r.cell){let r=[],i=[];e.forEach((s,a)=>{let l=n(s,a),c=wi(l!==void 0?l:o[ot(s.entry)],t);c&&!r.some(p=>cn(p.cell,c))?r.push({...s,cell:c}):i.push(s)});for(let s of i){let a=Fm(r.map(l=>l.cell))+1;a>Ye||r.push({...s,cell:{c:1,w:t,r:a,h:1}})}return r.sort((s,a)=>jo(s.cell,a.cell))}function Ar(e,t){let o=po(e).map(({cell:d,layer:u,...m})=>m),n=Eo(e).map(({cell:d,layer:u,...m})=>m);if(t.grid)return{pieces:[...ki(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:Un(t.grid)};let r=t.layout??Qs(t.default,t.axis),i=o.filter(d=>je(d.entry)).map(d=>d.id),s=t.default.filter(d=>i.includes(d)),l=i.every((d,u)=>d===s[u]&&r.cells[d])?r:Qs(o.map(d=>d.id),t.axis,r.cols),c=o.reduce((d,u)=>l.cells[u.id]?Math.max(d,l.cells[u.id].r+l.cells[u.id].h-1):d,0),p=o.map(d=>({...d,cell:{...l.cells[d.id]??{c:1,w:r.cols,r:++c,h:1}}}));return p.sort((d,u)=>jo(d.cell,u.cell)),{pieces:[...p,...n],grid:{...Un(ln),cols:r.cols}}}function uo(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:ki(t,e.grid.cols,e.grid.place,()=>{}),grid:Un(e.grid)}:{pieces:t}}function pn(e,t,o,n){let r=e.parts[t];return(r&&e.layout?.boxes[jt(r.part,n)])??uo(o)}function Bm(e,t){let o=e.parts[t],n={};if(!o)return n;let r=`slot:${o.part}/`;for(let[i,s]of Object.entries(e.layout?.boxes??{}))i.startsWith(r)&&(n[i.slice(r.length)]=s);return n}function qn(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(Bm(e,t)).map(([r,i])=>[r,Im(i)]));return Object.keys(n).length?{...o,slots:n}:o}function Er(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],!Object.keys(e.layout.boxes).length&&!e.layout.page&&delete e.layout)}function Si(e){let t=new Set(Object.values(e.parts).map(n=>n?.part)),o=n=>{let r=/^([\w-]+\.[\w-]+)\//.exec(n)?.[1];return!!r&&!t.has(r)};for(let n of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(n);if(r&&!t.has(r[1])||n.startsWith("el:")&&o(n.slice(3))){Er(e,n,null);continue}let i=e.layout.boxes[n];i.pieces.some(s=>Ve(s.id)&&o(s.id.slice(3)))&&Er(e,n,{...i,pieces:i.pieces.filter(s=>!(Ve(s.id)&&o(s.id.slice(3))))})}}function Ut(e,t){let o=sn(e.layout?.page),n=e.parts.header?.part,r=n?t.parts[n]:void 0;if(!o.length||!n||!r||o.every(s=>r.slots[Ho(s)]))return t;let i={...r.slots};for(let s of o)i[Ho(s)]={...di,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[n]:{...r,slots:i}}}}function St(e,t){let o=Ut(e,t),n=new Map;for(let r of Ze){let i=e.parts[r],s=i&&o.parts[i.part];if(!(!i||!s))for(let[a,l]of Object.entries(s.slots)){let c=Vo(r,l.template),p=n.get(c)??[];p.push({section:r,slot:a,def:l,arrangement:pn(e,r,l,a)}),n.set(c,p)}}return n}function Nm(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function Ci(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}function Li(e,t){let o=new Set(e.map(n=>n.id));if(!o.has(t))return t;for(let n=2;n<=Om;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return null}var un=e=>e.flatMap(t=>t.arrangement.pieces),Dm=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Ei=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function Hm(e,t,o){let n=o.split("@")[0],r=n.replace(/~\d{1,2}$/,""),i=/~(\d{1,2})$/.exec(n)?.[1];for(let[,s]of St(e,t))for(let{def:a,arrangement:l}of s)for(let c of l.pieces)if(Wt(a,c)===r&&(i?c.id.endsWith(`~${i}`):!co.test(c.id)))return a.template;return null}function oa(e,t,o,n,r,i){let s=Ei(t,o);if(!s)return`has no element ${o}`;if(!s.movable)return"stays where it is";if(!s.fits.includes(i.template))return`cannot go in ${i.template}`;let a=s.home??Hm(e,t,o);return a&&!Dm(a).includes(i.template)?`stays in ${a}`:s.inner?.includes(`${n}/${r}`)||s.home===null&&s.inner?.includes(r)?"cannot move inside itself":s.stay&&!s.stay.includes(`${n}/${r}`)?"is read by a script where it is":null}function na(e,t){for(let[o,n]of Object.entries(e.layout?.boxes??{})){let r=n.pieces.find(i=>i.id===`el:${t}`);if(r)return{key:o,piece:r}}return null}function $i(e,t,o){let n=Ut(e,t),r=[],i=new Map;for(let l of Ze){let c=e.parts[l];if(!c)continue;let p=n.parts[c.part];if(!p){r.push(`${l}: unknown part ${c.part}`);continue}p.section!==l&&r.push(`${l}: ${c.part} is a ${p.section} part`),i.set(c.part,l)}for(let l of Object.keys(e.layout?.boxes??{})){if(l.startsWith("el:")){Ve(l)||r.push(`unknown box "${l}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(l);c?i.has(c[1])?n.parts[c[1]]?.slots[c[2]]||r.push(`${c[1]} has no slot "${c[2]}"`):r.push(`box "${l}": ${c[1]} is not picked`):r.push(`unknown box "${l}"`)}for(let[l,c]of St(e,n))o&&!o.has(l)||r.push(...Vm(l,c,n));let s=new Set;for(let[l,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(l);for(let d of c.pieces){if(!Ve(d.id))continue;s.has(d.id)&&r.push(`"${d.id}" sits in two boxes`),s.add(d.id);let u=p?n.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&n.elements){let m=oa(e,n,d.id.slice(3),p[1],p[2],u);m&&r.push(`${l}: ${d.id} ${m}`)}!p&&!d.hidden&&r.push(`${l}: elements only rest hidden here`)}}let a=e.layout?.page;return a&&r.push(...vr(a,dn(e,n))),r}function dn(e,t){let o=e.parts.navigation;return o&&t.parts[o.part]?.options?.includes("side")?"side":"bar"}function Fc(e,t){let o=e.layout?.page;if(!o||!vr(o,dn(e,t)).length)return;let n=e.parts.navigation?.modifiers??{};o.regions=ci(dn(e,t),{place:n.place,side:n.side}).regions}function Vm(e,t,o){let n=[],r=Nm(t),i=new Map,s=new Set;for(let{section:a,slot:l,def:c,arrangement:p}of t){let d=`${a}/${l}`,u=p.pieces;u.length>Mt&&n.push(`${d}: more than ${Mt} pieces`);let m=new Set;for(let h of u){let f=ot(h.entry);if(Ve(h.id)||f===Lr){(!Ve(h.id)||f!==Lr)&&n.push(`${d}: element piece "${h.id}" is malformed`),m.has(h.id)&&n.push(`${d}: id "${h.id}" is used twice`),m.add(h.id);continue}let L=ta(o,c,h);L&&n.push(`${d}: ${L}`),h.block&&h.block===c.blocks[f]&&n.push(`${d}: "${h.id}" names the block it has anyway`),je(h.entry)?(zm(f)&&n.push(`${d}: "${f}" needs its settings`),(Pm(h.id)!==f||!(ea.test(h.id)||co.test(h.id)))&&n.push(`${d}: piece "${f}" has id "${h.id}"`),h.id!==f&&o.scope?.[Wt(c,h)??""]?.copyable===!1&&n.push(`${d}: "${f}" cannot be copied`),i.set(h.id,(i.get(h.id)??0)+1)):($r.test(h.id)||n.push(`${d}: buyer-made piece has id "${h.id}"`),s.has(h.id)&&n.push(`${e}: id "${h.id}" is used twice`),s.add(h.id),h.settings&&n.push(`${d}: "${h.id}" takes no settings`)),m.has(h.id)&&n.push(`${d}: id "${h.id}" is used twice`),m.add(h.id)}for(let h of p.pieces){let f=h.phone;f&&(!f.hide&&f.order===void 0&&n.push(`${d}: "${h.id}" has an empty phone rule`),f.order!==void 0&&!(Number.isInteger(f.order)&&f.order>=0&&f.order<=fc)&&n.push(`${d}: "${h.id}" has phone order ${f.order}`))}if(p.grid){let h=p.grid;h.cols>=1&&h.cols<=Vt||n.push(`${d}: ${h.cols} columns`),h.rows!==void 0&&!(h.rows>=1&&h.rows<=Ye)&&n.push(`${d}: ${h.rows} rows`),h.gapX>=0&&h.gapX<=jn&&h.gapY>=0&&h.gapY<=jn||n.push(`${d}: gaps out of range`),h.rowMin>=0&&h.rowMin<=gi||n.push(`${d}: row height out of range`),p.lined&&n.push(`${d}: a grid cannot be lined up`);let f=po(p);f.forEach((v,k)=>{let w=v.cell;if(!w)return n.push(`${d}: "${v.id}" has no cell`);(w.c<1||w.w<1||w.c+w.w-1>h.cols||w.r<1||w.h<1||w.r+w.h-1>Ye)&&n.push(`${d}: "${v.id}" sits outside the grid`);let b=f[k-1]?.cell;b&&jo(b,w)>0&&n.push(`${d}: pieces are not in reading order`)});for(let v of Eo(p)){let k=v.cell;k&&(k.c<1||k.w<1||k.c+k.w-1>h.cols||k.r<1||k.h<1||k.r+k.h-1>Ye)&&n.push(`${d}: "${v.id}" sits outside the grid`)}for(let v of p.pieces)v.layer!==void 0&&!(Number.isInteger(v.layer)&&Math.abs(v.layer)<=Vn)&&n.push(`${d}: "${v.id}" has layer ${v.layer}`);let L=p.pieces.findIndex(v=>v.hidden);L>=0&&p.pieces.slice(L).some(v=>!v.hidden)&&n.push(`${d}: hidden pieces come last`)}else{for(let h of p.pieces)h.cell&&n.push(`${d}: "${h.id}" has a cell in a flow spot`);for(let h of p.pieces)h.layer!==void 0&&n.push(`${d}: "${h.id}" has a layer in a flow spot`)}}for(let[a,l]of i)l>Math.max(1,r.get(a)??0)&&n.push(`${e}: "${a}" shows ${l} times`);return n}var Wo=class extends Error{},Bc=(e,t)=>dn(e,t);function Ai(e,t){if(e.layout?.page)return e.layout.page;let o=e.parts.navigation?.modifiers??{};return ci(Bc(e,t),{place:o.place,side:o.side})}var jm=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Wm(e,t,o){o.sizes&&!Object.keys(o.sizes).length&&delete o.sizes,o.sideWidth&&!Object.keys(o.sideWidth).length&&delete o.sideWidth;let{page:n,...r}=e.layout??{boxes:{}},i={...e,layout:r};if(!o.sizes&&!o.sideWidth&&jm(o.regions,Ai(i,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=o}function Nc(e,t,o,n){let r=Bc(e,o),i=structuredClone(Ai(e,o));switch(t.t){case"region":{if(!js(t.container,r).includes(t.region))throw new Wo(`${gr(t.container)} can't go in ${Nn[t.region]}`);for(let l of Ht)i.regions[l]=i.regions[l].filter(c=>c!==t.container);let a=i.regions[t.region];if(a.splice(Math.max(0,Math.min(t.index,a.length)),0,t.container),t.container==="navigation"&&r==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}n.push(`${gr(t.container)} moved to ${Nn[t.region]}`);break}case"size":{let a={...i.sizes??{}};t.size&&Object.keys(t.size).length?a[t.container]=t.size:delete a[t.container],i.sizes=a;break}case"addBox":{let a=Dl(i);if(!a)throw new Wo("A page holds 8 boxes at most");let l=i.regions[t.region];l.splice(Math.max(0,Math.min(t.index,l.length)),0,a),n.push(`A new box in ${Nn[t.region]}`);break}case"removeBox":{if(!Ht.some(p=>i.regions[p].includes(t.container)))throw new Wo("That box is not on the page");let a=e.parts.header?.part,l=a?jt(a,Ho(t.container)):"",c=e.layout?.boxes[l];if(c&&po(c).length)throw new Wo("Move its pieces out first");for(let p of Ht)i.regions[p]=i.regions[p].filter(d=>d!==t.container);i.sizes&&delete i.sizes[t.container],c&&delete e.layout.boxes[l];break}case"sideWidth":{let a={...i.sideWidth??{}};t.px===null?delete a[t.side]:a[t.side]=Math.round(t.px),i.sideWidth=a;break}}let s=vr(i,r);if(s.length)throw new Wo(s[0]);Wm(e,o,i)}var Dc=e=>e instanceof Wo;function Mi(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Gn(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function ra(e){let{r:t,g:o,b:n}=Mi(e);return .2126*Gn(t)+.7152*Gn(o)+.0722*Gn(n)}function nt(e,t){let o=ra(e),n=ra(t),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function Xn(e){let{r:t,g:o,b:n}=Mi(e),r=Gn(t),i=Gn(o),s=Gn(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,p=h=>h>.008856?Math.cbrt(h):7.787*h+16/116,d=p(a),u=p(l),m=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-m)}}function Hc({r:e,g:t,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function Uo(e,t,o){let n=Mi(e),r=Mi(t);return Hc({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function Kn(e,t,o=4.5){let r=t.every(i=>ra(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=Uo(e,r,i/100);if(t.every(a=>nt(s,a)>=o))return s}return r}function hn(e,t,o,n=4.5){for(let r=0;r<=100;r++){let i=Uo(e,o,r/100);if(t.every(s=>nt(i,s)>=n))return i}return null}function Ti(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,i=r(o)*.95047,s=r(t),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,p,d]=l.map(u=>{let m=Math.max(0,Math.min(1,u));return 255*(m<=.0031308?12.92*m:1.055*m**(1/2.4)-.055)});return Hc({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vc=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jc=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ri=globalThis,_i=Ri.ShadowRoot&&(Ri.ShadyCSS===void 0||Ri.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ia=Symbol(),Wc=new WeakMap,Mr=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==ia)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(_i&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=Wc.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Wc.set(o,t))}return t}toString(){return this.cssText}},Uc=e=>new Mr(typeof e=="string"?e:e+"",void 0,ia),ue=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[i+1],e[0]);return new Mr(o,e,ia)},qc=(e,t)=>{if(_i)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),r=Ri.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,e.appendChild(n)}},sa=_i?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return Uc(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Um,defineProperty:qm,getOwnPropertyDescriptor:Gm,getOwnPropertyNames:Xm,getOwnPropertySymbols:Km,getPrototypeOf:Ym}=Object,Oi=globalThis,Gc=Oi.trustedTypes,Zm=Gc?Gc.emptyScript:"",Jm=Oi.reactiveElementPolyfillSupport,Tr=(e,t)=>e,Rr={toAttribute(e,t){switch(t){case Boolean:e=e?Zm:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},Pi=(e,t)=>!Um(e,t),Xc={attribute:!0,type:String,converter:Rr,reflect:!1,useDefault:!1,hasChanged:Pi};Symbol.metadata??=Symbol("metadata"),Oi.litPropertyMetadata??=new WeakMap;var $o=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=Xc){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(t,n,o);r!==void 0&&qm(this.prototype,t,r)}}static getPropertyDescriptor(t,o,n){let{get:r,set:i}=Gm(this.prototype,t)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Xc}static _$Ei(){if(this.hasOwnProperty(Tr("elementProperties")))return;let t=Ym(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Tr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Tr("properties"))){let o=this.properties,n=[...Xm(o),...Km(o)];for(let r of n)this.createProperty(r,o[r])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let r of n)o.unshift(sa(r))}else t!==void 0&&o.push(sa(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return qc(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:Rr).toAttribute(o,n.type);this._$Em=t,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(t,o){let n=this.constructor,r=n._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Rr;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,o,n,r=!1,i){if(t!==void 0){let s=this.constructor;if(r===!1&&(i=this[t]),n??=s.getPropertyOptions(t),!((n.hasChanged??Pi)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??o??this[t]),i!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};$o.elementStyles=[],$o.shadowRootOptions={mode:"open"},$o[Tr("elementProperties")]=new Map,$o[Tr("finalized")]=new Map,Jm?.({ReactiveElement:$o}),(Oi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var la=globalThis,Kc=e=>e,Ii=la.trustedTypes,Yc=Ii?Ii.createPolicy("lit-html",{createHTML:e=>e}):void 0,ca="$lit$",Ao=`lit$${Math.random().toFixed(9).slice(2)}$`,da="?"+Ao,Qm=`<${da}>`,gn=document,Or=()=>gn.createComment(""),Pr=e=>e===null||typeof e!="object"&&typeof e!="function",pa=Array.isArray,od=e=>pa(e)||typeof e?.[Symbol.iterator]=="function",aa=`[ 	
\f\r]`,_r=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zc=/-->/g,Jc=/>/g,mn=RegExp(`>|${aa}(?:([^\\s"'>=/]+)(${aa}*=${aa}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Qc=/'/g,ed=/"/g,nd=/^(?:script|style|textarea|title)$/i,ua=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),ie=ua(1),rd=ua(2),id=ua(3),ft=Symbol.for("lit-noChange"),Be=Symbol.for("lit-nothing"),td=new WeakMap,fn=gn.createTreeWalker(gn,129);function sd(e,t){if(!pa(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Yc!==void 0?Yc.createHTML(t):t}var ad=(e,t)=>{let o=e.length-1,n=[],r,i=t===2?"<svg>":t===3?"<math>":"",s=_r;for(let a=0;a<o;a++){let l=e[a],c,p,d=-1,u=0;for(;u<l.length&&(s.lastIndex=u,p=s.exec(l),p!==null);)u=s.lastIndex,s===_r?p[1]==="!--"?s=Zc:p[1]!==void 0?s=Jc:p[2]!==void 0?(nd.test(p[2])&&(r=RegExp("</"+p[2],"g")),s=mn):p[3]!==void 0&&(s=mn):s===mn?p[0]===">"?(s=r??_r,d=-1):p[1]===void 0?d=-2:(d=s.lastIndex-p[2].length,c=p[1],s=p[3]===void 0?mn:p[3]==='"'?ed:Qc):s===ed||s===Qc?s=mn:s===Zc||s===Jc?s=_r:(s=mn,r=void 0);let m=s===mn&&e[a+1].startsWith("/>")?" ":"";i+=s===_r?l+Qm:d>=0?(n.push(c),l.slice(0,d)+ca+l.slice(d)+Ao+m):l+Ao+(d===-2?a:m)}return[sd(e,i+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Ir=class e{constructor({strings:t,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=t.length-1,l=this.parts,[c,p]=ad(t,o);if(this.el=e.createElement(c,n),fn.currentNode=this.el.content,o===2||o===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=fn.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let d of r.getAttributeNames())if(d.endsWith(ca)){let u=p[s++],m=r.getAttribute(d).split(Ao),h=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:h[2],strings:m,ctor:h[1]==="."?Fi:h[1]==="?"?Bi:h[1]==="@"?Ni:wn}),r.removeAttribute(d)}else d.startsWith(Ao)&&(l.push({type:6,index:i}),r.removeAttribute(d));if(nd.test(r.tagName)){let d=r.textContent.split(Ao),u=d.length-1;if(u>0){r.textContent=Ii?Ii.emptyScript:"";for(let m=0;m<u;m++)r.append(d[m],Or()),fn.nextNode(),l.push({type:2,index:++i});r.append(d[u],Or())}}}else if(r.nodeType===8)if(r.data===da)l.push({type:2,index:i});else{let d=-1;for(;(d=r.data.indexOf(Ao,d+1))!==-1;)l.push({type:7,index:i}),d+=Ao.length-1}i++}}static createElement(t,o){let n=gn.createElement("template");return n.innerHTML=t,n}};function bn(e,t,o=e,n){if(t===ft)return t;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=Pr(t)?void 0:t._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(e),r._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(t=bn(e,r._$AS(e,t.values),r,n)),t}var zi=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,r=(t?.creationScope??gn).importNode(o,!0);fn.currentNode=r;let i=fn.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new Yn(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new Di(i,this,t)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=fn.nextNode(),s++)}return fn.currentNode=gn,r}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},Yn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,r){this.type=2,this._$AH=Be,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=bn(this,t,o),Pr(t)?t===Be||t==null||t===""?(this._$AH!==Be&&this._$AR(),this._$AH=Be):t!==this._$AH&&t!==ft&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):od(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Be&&Pr(this._$AH)?this._$AA.nextSibling.data=t:this.T(gn.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,r=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Ir.createElement(sd(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new zi(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(t){let o=td.get(t.strings);return o===void 0&&td.set(t.strings,o=new Ir(t)),o}k(t){pa(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of t)r===o.length?o.push(n=new e(this.O(Or()),this.O(Or()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=Kc(t).nextSibling;Kc(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},wn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,r,i){this.type=1,this._$AH=Be,this._$AN=void 0,this.element=t,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Be}_$AI(t,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)t=bn(this,t,o,0),s=!Pr(t)||t!==this._$AH&&t!==ft,s&&(this._$AH=t);else{let a=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=bn(this,a[n+l],o,l),c===ft&&(c=this._$AH[l]),s||=!Pr(c)||c!==this._$AH[l],c===Be?t=Be:t!==Be&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(t)}j(t){t===Be?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Fi=class extends wn{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Be?void 0:t}},Bi=class extends wn{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Be)}},Ni=class extends wn{constructor(t,o,n,r,i){super(t,o,n,r,i),this.type=5}_$AI(t,o=this){if((t=bn(this,t,o,0)??Be)===ft)return;let n=this._$AH,r=t===Be&&n!==Be||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==Be&&(n===Be||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Di=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){bn(this,t)}},ld={M:ca,P:Ao,A:da,C:1,L:ad,R:zi,D:od,V:bn,I:Yn,H:wn,N:Bi,U:Ni,B:Fi,F:Di},ef=la.litHtmlPolyfillSupport;ef?.(Ir,Yn),(la.litHtmlVersions??=[]).push("3.3.3");var cd=(e,t,o)=>{let n=o?.renderBefore??t,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new Yn(t.insertBefore(Or(),i),i,void 0,o??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ha=globalThis,qo=class extends $o{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=cd(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ft}};qo._$litElement$=!0,qo.finalized=!0,ha.litElementHydrateSupport?.({LitElement:qo});var tf=ha.litElementPolyfillSupport;tf?.({LitElement:qo});(ha.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dd=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function of(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function vn(e,t,o="vertical",n="smooth"){let r=of(e,t),i=r.top+t.scrollTop,s=r.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?t.scrollTo({left:s,behavior:n}):s+e.clientWidth>l&&t.scrollTo({left:s-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?t.scrollTo({top:i,behavior:n}):i+e.clientHeight>p&&t.scrollTo({top:i-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function me(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,r)=>{let{update:i}=n,s=Array.isArray(e)?e:[e];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let p=a.get(c),d=this[c];p!==d&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](p,d)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nf=Object.defineProperty,rf=Object.getOwnPropertyDescriptor,pd=e=>{throw TypeError(e)},g=(e,t,o,n)=>{for(var r=n>1?void 0:n?rf(t,o):t,i=e.length-1,s;i>=0;i--)(s=e[i])&&(r=(n?s(t,o,r):s(r))||r);return n&&r&&nf(t,o,r),r},ud=(e,t,o)=>t.has(e)||pd("Cannot "+o),hd=(e,t,o)=>(ud(e,t,"read from private field"),o?o.call(e):t.get(e)),md=(e,t,o)=>t.has(e)?pd("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),fd=(e,t,o,n)=>(ud(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var _e=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var sf={attribute:!0,type:String,converter:Rr,reflect:!1,hasChanged:Pi},af=(e=sf,t,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),i.set(o.name,e),n==="accessor"){let{name:s}=o;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(s,l,e,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,e,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];t.call(this,a),this.requestUpdate(s,l,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function S(e){return(t,o)=>typeof o=="object"?af(e,t,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Je(e){return S({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var yn=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function pe(e,t){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(e)??null;if(t){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return yn(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return yn(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lf=ue`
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
`,cf=/;\s+$/;function df(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function gd(e){let{property:t,value:o,element:n}=e;if(o){let r=n.getAttribute("style")||"";r&&(r.match(cf)||(r+=";"),r+=" ");let i=`${t}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var Hi,Ne=class extends qo{constructor(){super(),md(this,Hi,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[lf,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){hd(this,Hi)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),fd(this,Hi,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=gd({property:df(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=gd({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};Hi=new WeakMap;g([S()],Ne.prototype,"dir",2);g([S()],Ne.prototype,"lang",2);g([S({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ne.prototype,"didSSR",2);var ma=new Set,Zn=new Map,Mo,fa="ltr",ga="en",bd=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(bd){let e=new MutationObserver(wd);fa=document.documentElement.dir||"ltr",ga=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function zr(...e){e.map(t=>{let o=t.$code.toLowerCase();Zn.has(o)?Zn.set(o,Object.assign(Object.assign({},Zn.get(o)),t)):Zn.set(o,t),Mo||(Mo=t)}),wd()}function wd(){bd&&(fa=document.documentElement.dir||"ltr",ga=document.documentElement.lang||navigator.language),[...ma.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Vi=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){ma.add(this.host)}hostDisconnected(){ma.delete(this.host)}dir(){return`${this.host.dir||fa}`.toLowerCase()}lang(){let t=`${this.host.lang||ga}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return Mo?Mo.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=Zn.get(`${i}-${s}`),l=Zn.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(t,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[t]||i&&i[t]||o.includeFallback&&Mo&&Mo[t])}term(t,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[t])i=n[t];else if(r&&r[t])i=r[t];else if(Mo&&Mo[t])i=Mo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof i=="function"?i(...o):i}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vd={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};zr(vd);var yd=vd;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rt=class extends Vi{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};zr(yd);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var It={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Go=e=>(...t)=>({_$litDirective$:e,values:t}),ho=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var De=Go(class extends ho{constructor(e){if(super(e),e.type!==It.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let r=!!t[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return ft}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rt=class extends Ne{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new rt(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&vn(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")s=this.focusableTabs[0];else if(e.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&vn(s,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,r=e+n;for(;e<this.tabs.length;){if(o=this.tabs[r]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&vn(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new Vc({name:o.panel})),this.dispatchEvent(new jc({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ie`
      <div
        part="base tab-group"
        class=${De({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?ie`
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

          ${this.hasScrollControls?ie`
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
    `}};Rt.css=dd;g([pe(".tab-group")],Rt.prototype,"tabGroup",2);g([pe(".body slot")],Rt.prototype,"defaultSlot",2);g([pe(".nav")],Rt.prototype,"nav",2);g([Je()],Rt.prototype,"hasScrollControls",2);g([S({reflect:!0})],Rt.prototype,"active",2);g([S()],Rt.prototype,"placement",2);g([S()],Rt.prototype,"activation",2);g([S({attribute:"without-scroll-controls",type:Boolean})],Rt.prototype,"withoutScrollControls",2);g([me("active")],Rt.prototype,"updateActiveTab",1);g([me("withoutScrollControls",{waitUntilFirstUpdate:!0})],Rt.prototype,"updateScrollControls",1);Rt=g([_e("wa-tab-group")],Rt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xd=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pf=0,Xo=class extends Ne{constructor(){super(...arguments),this.attrId=++pf,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return ie`
      <div
        part="base tab-panel"
        class=${De({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Xo.css=xd;g([S({reflect:!0})],Xo.prototype,"name",2);g([S({type:Boolean,reflect:!0})],Xo.prototype,"active",2);g([S({reflect:!0})],Xo.prototype,"role",2);g([me("active")],Xo.prototype,"handleActiveChange",1);Xo=g([_e("wa-tab-panel")],Xo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kd=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uf=0,zt=class extends Ne{constructor(){super(...arguments),this.attrId=++uf,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,ie`
      <div
        part="base tab"
        class=${De({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};zt.css=kd;g([pe(".tab")],zt.prototype,"tab",2);g([S({reflect:!0})],zt.prototype,"panel",2);g([S({type:Boolean,reflect:!0})],zt.prototype,"active",2);g([S({type:Boolean,reflect:!0})],zt.prototype,"disabled",2);g([S({type:Number,reflect:!0})],zt.prototype,"tabIndex",2);g([S({reflect:!0})],zt.prototype,"slot",2);g([S({reflect:!0})],zt.prototype,"role",2);g([me("active")],zt.prototype,"handleActiveChange",1);g([me("disabled")],zt.prototype,"handleDisabledChange",1);zt=g([_e("wa-tab")],zt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ji=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let r in t.validity){if(r==="valid")continue;let i=r;t.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wi=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hf=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),lt=class extends Ne{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Wi))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[hf()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of e){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};lt.formAssociated=!0;g([S({reflect:!0})],lt.prototype,"name",2);g([S({type:Boolean})],lt.prototype,"disabled",2);g([S({state:!0,attribute:!1})],lt.prototype,"valueHasChanged",2);g([S({state:!0,attribute:!1})],lt.prototype,"hasInteracted",2);g([S({attribute:"custom-error",reflect:!0})],lt.prototype,"customError",2);g([S({attribute:!1,state:!0,type:Object})],lt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sd={small:"s",medium:"m",large:"l"},Cd=new Set;function mo(e,t){t in Sd&&!Cd.has(`${e}:${t}`)&&(Cd.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Sd[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ko=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fo=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ld=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ui=ue`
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
 */var Ct=e=>e??Be;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $d=Symbol.for(""),mf=e=>{if(e?.r===$d)return e?._$litStatic$};var ba=(e,...t)=>({_$litStatic$:t.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:$d}),Ed=new Map,wa=e=>(t,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,p=!1;for(;c<n;){for(l=t[c];c<n&&(i=o[c],(r=mf(i))!==void 0);)l+=r+t[++c],p=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(t[n]),p){let d=s.join("$$lit$$");(t=Ed.get(d))===void 0&&(s.raw=s,Ed.set(d,t=s)),o=a}return e(t,...o)},qi=wa(ie),Y3=wa(rd),Z3=wa(id);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var we=class extends lt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Ko(this,"[default]","start","end"),this.localize=new rt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,ji()]}handleSizeChange(){mo(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),e.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===e&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Wi)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,r=!1;[...e].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,t||(t=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?ba`a`:ba`button`;return qi`
      <${t}
        part="base button"
        class=${De({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Ct(e?void 0:this.disabled)}
        type=${Ct(e?void 0:this.type)}
        title=${this.title}
        name=${Ct(e?void 0:this.name)}
        value=${Ct(e?void 0:this.value)}
        href=${Ct(e?this.href:void 0)}
        target=${Ct(e?this.target:void 0)}
        download=${Ct(e?this.download:void 0)}
        rel=${Ct(e&&this.rel?this.rel:void 0)}
        role=${Ct(e?void 0:"button")}
        aria-disabled=${Ct(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?qi`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?qi`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};we.shadowRootOptions={...lt.shadowRootOptions,delegatesFocus:!0};we.css=[Ld,Ui,fo];g([pe(".button")],we.prototype,"button",2);g([pe("slot:not([name])")],we.prototype,"labelSlot",2);g([Je()],we.prototype,"invalid",2);g([Je()],we.prototype,"isIconButton",2);g([S()],we.prototype,"title",2);g([S({reflect:!0})],we.prototype,"variant",2);g([S({reflect:!0})],we.prototype,"appearance",2);g([S({reflect:!0})],we.prototype,"size",2);g([me("size")],we.prototype,"handleSizeChange",1);g([S({attribute:"with-caret",type:Boolean,reflect:!0})],we.prototype,"withCaret",2);g([S({attribute:"with-start",type:Boolean})],we.prototype,"withStart",2);g([S({attribute:"with-end",type:Boolean})],we.prototype,"withEnd",2);g([S({type:Boolean})],we.prototype,"disabled",2);g([S({type:Boolean,reflect:!0})],we.prototype,"loading",2);g([S({type:Boolean,reflect:!0})],we.prototype,"pill",2);g([S()],we.prototype,"type",2);g([S({reflect:!0})],we.prototype,"name",2);g([S({reflect:!0})],we.prototype,"value",2);g([S({reflect:!0})],we.prototype,"href",2);g([S()],we.prototype,"target",2);g([S()],we.prototype,"rel",2);g([S()],we.prototype,"download",2);g([S({attribute:"formaction"})],we.prototype,"formAction",2);g([S({attribute:"formenctype"})],we.prototype,"formEnctype",2);g([S({attribute:"formmethod"})],we.prototype,"formMethod",2);g([S({attribute:"formnovalidate",type:Boolean})],we.prototype,"formNoValidate",2);g([S({attribute:"formtarget"})],we.prototype,"formTarget",2);g([me("disabled",{waitUntilFirstUpdate:!0})],we.prototype,"handleDisabledChange",1);g([me("href")],we.prototype,"handleHrefChange",1);g([me("loading",{waitUntilFirstUpdate:!0})],we.prototype,"handleLoadingChange",1);we=g([_e("wa-button")],we);we.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ad=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var va=class extends Ne{constructor(){super(...arguments),this.localize=new rt(this)}render(){return ie`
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
    `}};va.css=Ad;va=g([_e("wa-spinner")],va);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Md=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Td=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rd=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ya="",xa="";function Yo(){return ya||(ya=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),ya}function Fr(){return xa||(xa=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),xa}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ff="",ka="";function _d(){return ff.replace(/\/$/,"")}function gf(e){ka=e}function Od(){if(!ka){let e=document.querySelector("[data-fa-kit-code]");e&&gf(e.getAttribute("data-fa-kit-code")||"")}return ka}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pd="7.3.0";function Sa(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function bf(e,t,o){let n=Sa(e,t,o),r=_d();if(r)return`${r}/${n}/${e}.svg`;let i=Od();return i.length>0?`https://ka-p.fontawesome.com/releases/v${Pd}/svgs/${n}/${e}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${Pd}/svgs/${n}/${e}.svg`}var wf={name:"default",resolver:(e,t,o)=>bf(e,t||Yo(),o||Fr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||Yo(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...e.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),t.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},Id=wf;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zd={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function vf(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Br={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Fd=new Map,yf={name:"system",resolver:(e,t="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[e]??(Br[o]??Br.solid)[e]??Br.regular[e]??Br.regular["circle-question"];return l?vf(l):""},r=Sa(e,Yo(),Fr()),i=zd[r];if(!i)return n();let s=Fd.get(r);return s||(s=i().then(a=>a.default,()=>{}),Fd.set(r,s)),s.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Nr=yf;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gi=[Id,Nr],Ca=new Set;function La(e){Ca.add(e)}function Ea(e){Ca.delete(e)}function Dr(e){return Gi.find(t=>t.name===e)}function Xi(e,t){Bd(e),Gi.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),Ca.forEach(o=>{o.library===e&&o.setIcon()})}function Bd(e){Gi=Gi.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Yw}=ld;var Nd=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var Dd=e=>e.strings===void 0;var xf={},Hd=(e,t=xf)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hr=Symbol(),Ki=Symbol(),$a,Aa=new Map,ct=class extends Ne{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=ie`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?Hr:Ki}catch{return Ki}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Hr;$a||($a=new DOMParser);let s=$a.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Hr}catch{return Hr}}}connectedCallback(){super.connectedCallback(),La(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Ea(this)}async getIconSource(){let e=Dr(this.library),t=this.family||Yo();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?Dr(this.library):void 0;if(!e){this.svg=null;return}let n=Aa.get(e);n||(n=this.resolveIcon(e,o),Aa.set(e,n));let r=await n;r===Ki&&Aa.delete(e);let i=await this.getIconSource();if(e===i.url){if(Nd(r)){this.svg=r;return}switch(r){case Ki:case Hr:this.svg=null,this.dispatchEvent(new Md);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Td)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Dr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:ie`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};ct.css=Rd;g([Je()],ct.prototype,"svg",2);g([S({reflect:!0})],ct.prototype,"name",2);g([S({reflect:!0})],ct.prototype,"family",2);g([S({reflect:!0})],ct.prototype,"variant",2);g([S({reflect:!0})],ct.prototype,"canvas",2);g([S({attribute:"auto-width",type:Boolean,reflect:!0})],ct.prototype,"autoWidth",2);g([S({attribute:"swap-opacity",type:Boolean,reflect:!0})],ct.prototype,"swapOpacity",2);g([S()],ct.prototype,"src",2);g([S()],ct.prototype,"label",2);g([S({reflect:!0})],ct.prototype,"library",2);g([S({type:Number,reflect:!0})],ct.prototype,"rotate",2);g([S({type:String,reflect:!0})],ct.prototype,"flip",2);g([S({type:String,reflect:!0})],ct.prototype,"animation",2);g([me("label")],ct.prototype,"handleLabelChange",1);g([me(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],ct.prototype,"setIcon",1);ct=g([_e("wa-icon")],ct);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vd=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jd=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wd=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jn=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qn=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var er=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tr=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var or=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xn=[];function Yi(e){nr(e),xn.push(e)}function nr(e){for(let t=xn.length-1;t>=0;t--)if(xn[t]===e){xn.splice(t,1);break}}function Zi(e){return xn.length>0&&xn[xn.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function To(e,t){return new Promise(o=>{function n(r){r.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Ma(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function rr(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function Ta(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Vr=class extends ho{constructor(t){if(super(t),this.it=Be,t.type!==It.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Be||t==null)return this._t=void 0,this.it=t;if(t===ft)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Vr.directiveName="unsafeHTML",Vr.resultType=1;var Ud=Go(Vr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ve=class extends lt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Ko(this,"hint","label"),this.localize=new rt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>ie`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&Zi(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):e.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):e.key==="Home"?s=0:e.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(e.key?.length===1||e.key==="Backspace"){let r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[Wd({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){mo(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Yi(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),nr(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new jd),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&vn(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(t.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of t)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=t.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?Ud(o):o:null}else if(t===this.maxOptionsVisible)return ie`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Qn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await rr(this.popup.popup,"show"),this.currentOption&&vn(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new or)}else{let e=new er;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await rr(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new tr)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,To(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,To(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return ie`
      <div
        part="form-control"
        class=${De({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${De({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${De({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?ie`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?ie`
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
          class=${De({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};ve.css=[Vd,Jn,fo];g([pe(".select")],ve.prototype,"popup",2);g([pe(".combobox")],ve.prototype,"combobox",2);g([pe(".display-input")],ve.prototype,"displayInput",2);g([pe(".value-input")],ve.prototype,"valueInput",2);g([pe(".listbox")],ve.prototype,"listbox",2);g([Je()],ve.prototype,"displayLabel",2);g([Je()],ve.prototype,"currentOption",2);g([Je()],ve.prototype,"selectedOptions",2);g([S({reflect:!0})],ve.prototype,"name",2);g([S({attribute:!1})],ve.prototype,"defaultValue",1);g([S({attribute:"value",reflect:!1})],ve.prototype,"value",1);g([S({reflect:!0})],ve.prototype,"size",2);g([me("size")],ve.prototype,"handleSizeChange",1);g([S()],ve.prototype,"placeholder",2);g([S({type:Boolean,reflect:!0})],ve.prototype,"multiple",2);g([S({attribute:"max-options-visible",type:Number})],ve.prototype,"maxOptionsVisible",2);g([S({type:Boolean})],ve.prototype,"disabled",2);g([S({attribute:"with-clear",type:Boolean})],ve.prototype,"withClear",2);g([S({type:Boolean,reflect:!0})],ve.prototype,"open",2);g([S({reflect:!0})],ve.prototype,"appearance",2);g([S({type:Boolean,reflect:!0})],ve.prototype,"pill",2);g([S()],ve.prototype,"label",2);g([S({reflect:!0})],ve.prototype,"placement",2);g([S({attribute:"hint"})],ve.prototype,"hint",2);g([S({attribute:"with-label",type:Boolean})],ve.prototype,"withLabel",2);g([S({attribute:"with-hint",type:Boolean})],ve.prototype,"withHint",2);g([S({type:Boolean,reflect:!0})],ve.prototype,"required",2);g([S({attribute:!1})],ve.prototype,"getTag",2);g([me("disabled",{waitUntilFirstUpdate:!0})],ve.prototype,"handleDisabledChange",1);g([me("value",{waitUntilFirstUpdate:!0})],ve.prototype,"handleValueChange",1);g([me("open",{waitUntilFirstUpdate:!0})],ve.prototype,"handleOpenChange",1);ve=g([_e("wa-select")],ve);ve.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qd=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gd=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ro=class extends Ne{constructor(){super(...arguments),this.localize=new rt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){mo(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new qd)}render(){return ie`
      <slot part="content" class="content"></slot>

      ${this.withRemove?ie`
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
    `}};Ro.css=[Gd,Ui,fo];g([S({reflect:!0})],Ro.prototype,"variant",2);g([S({reflect:!0})],Ro.prototype,"appearance",2);g([S({reflect:!0})],Ro.prototype,"size",2);g([me("size")],Ro.prototype,"handleSizeChange",1);g([S({type:Boolean,reflect:!0})],Ro.prototype,"pill",2);g([S({attribute:"with-remove",type:Boolean})],Ro.prototype,"withRemove",2);Ro=g([_e("wa-tag")],Ro);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xd=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function jr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(r=>jr(r,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return jr(r,--t)}return t>-1?jr(n,--t):n.textContent??""}return o.hasChildNodes()?jr(o.childNodes,--t):""}var Qt=class extends Ne{constructor(){super(...arguments),this.localize=new rt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=jr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Be):ie`
      ${e?ie`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:ie`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Qt.css=Xd;g([pe(".label")],Qt.prototype,"defaultSlot",2);g([Je()],Qt.prototype,"current",2);g([S({reflect:!0})],Qt.prototype,"value",2);g([S({type:Boolean})],Qt.prototype,"disabled",2);g([S({type:Boolean,attribute:!1})],Qt.prototype,"selected",2);g([S({type:Boolean,attribute:"selected"})],Qt.prototype,"defaultSelected",2);g([S()],Qt.prototype,"label",1);Qt=g([_e("wa-option")],Qt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kd=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yd=ue`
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
`;var go=Math.min,eo=Math.max,Ur=Math.round,qr=Math.floor,bo=e=>({x:e,y:e}),kf={left:"right",right:"left",bottom:"top",top:"bottom"};function Ra(e,t,o){return eo(e,go(t,o))}function kn(e,t){return typeof e=="function"?e(t):e}function Zo(e){return e.split("-")[0]}function Sn(e){return e.split("-")[1]}function _a(e){return e==="x"?"y":"x"}function Qi(e){return e==="y"?"height":"width"}function wo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function es(e){return _a(wo(e))}function Qd(e,t,o){o===void 0&&(o=!1);let n=Sn(e),r=es(e),i=Qi(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Wr(s)),[s,Wr(s)]}function ep(e){let t=Wr(e);return[Ji(e),t,Ji(t)]}function Ji(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Zd=["left","right"],Jd=["right","left"],Sf=["top","bottom"],Cf=["bottom","top"];function Lf(e,t,o){switch(e){case"top":case"bottom":return o?t?Jd:Zd:t?Zd:Jd;case"left":case"right":return t?Sf:Cf;default:return[]}}function tp(e,t,o,n){let r=Sn(e),i=Lf(Zo(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Ji)))),i}function Wr(e){let t=Zo(e);return kf[t]+e.slice(t.length)}function Ef(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Oa(e){return typeof e!="number"?Ef(e):{top:e,right:e,bottom:e,left:e}}function Cn(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}function op(e,t,o){let{reference:n,floating:r}=e,i=wo(t),s=es(t),a=Qi(s),l=Zo(t),c=i==="y",p=n.x+n.width/2-r.width/2,d=n.y+n.height/2-r.height/2,u=n[a]/2-r[a]/2,m;switch(l){case"top":m={x:p,y:n.y-r.height};break;case"bottom":m={x:p,y:n.y+n.height};break;case"right":m={x:n.x+n.width,y:d};break;case"left":m={x:n.x-r.width,y:d};break;default:m={x:n.x,y:n.y}}let h=Sn(t);return h&&(m[s]+=u*(h==="end"?1:-1)*(o&&c?-1:1)),m}async function np(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:m=0}=kn(t,e),h=Oa(m),L=a[u?d==="floating"?"reference":"floating":d],v=Cn(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(L)))==null||o?L:L.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),k=d==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,w=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),b=await(i.isElement==null?void 0:i.isElement(w))&&await(i.getScale==null?void 0:i.getScale(w))||{x:1,y:1},_=Cn(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:k,offsetParent:w,strategy:l}):k);return{top:(v.top-_.top+h.top)/b.y,bottom:(_.bottom-v.bottom+h.bottom)/b.y,left:(v.left-_.left+h.left)/b.x,right:(_.right-v.right+h.right)/b.x}}var $f=50,rp=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:np},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:d}=op(c,n,l),u=n,m=0,h={};for(let f=0;f<i.length;f++){let L=i[f];if(!L)continue;let{name:v,fn:k}=L,{x:w,y:b,data:_,reset:N}=await k({x:p,y:d,initialPlacement:n,placement:u,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});p=w??p,d=b??d,h[v]={...h[v],..._},N&&m<$f&&(m++,typeof N=="object"&&(N.placement&&(u=N.placement),N.rects&&(c=N.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):N.rects),{x:p,y:d}=op(c,u,l)),f=-1)}return{x:p,y:d,placement:u,strategy:r,middlewareData:h}},ip=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:p=0}=kn(e,t)||{};if(c==null)return{};let d=Oa(p),u={x:o,y:n},m=es(r),h=Qi(m),f=await s.getDimensions(c),L=m==="y",v=L?"top":"left",k=L?"bottom":"right",w=L?"clientHeight":"clientWidth",b=i.reference[h]+i.reference[m]-u[m]-i.floating[h],_=u[m]-i.reference[m],N=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),W=N?N[w]:0;(!W||!await(s.isElement==null?void 0:s.isElement(N)))&&(W=a.floating[w]||i.floating[h]);let F=b/2-_/2,U=W/2-f[h]/2-1,Y=go(d[v],U),he=go(d[k],U),ge=W-f[h]-he,re=W/2-f[h]/2+F,ce=Ra(Y,re,ge),ze=!l.arrow&&Sn(r)!=null&&re!==ce&&i.reference[h]/2-(re<Y?Y:he)-f[h]/2<0,bt=ze?re<Y?re-Y:re-ge:0;return{[m]:u[m]+bt,data:{[m]:ce,centerOffset:re-ce-bt,...ze&&{alignmentOffset:bt}},reset:ze}}});var sp=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:f=!0,...L}=kn(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let v=Zo(r),k=wo(a),w=Zo(a)===a,b=await(l.isRTL==null?void 0:l.isRTL(c.floating)),_=u||(w||!f?[Wr(a)]:ep(a)),N=h!=="none";!u&&N&&_.push(...tp(a,f,h,b));let W=[a,..._],F=await l.detectOverflow(t,L),U=[],Y=((n=i.flip)==null?void 0:n.overflows)||[];if(p&&U.push(F[v]),d){let ce=Qd(r,s,b);U.push(F[ce[0]],F[ce[1]])}if(Y=[...Y,{placement:r,overflows:U}],!U.every(ce=>ce<=0)){var he,ge;let ce=(((he=i.flip)==null?void 0:he.index)||0)+1,ze=W[ce];if(ze&&(!(d==="alignment"?k!==wo(ze):!1)||Y.every(M=>wo(M.placement)===k?M.overflows[0]>0:!0)))return{data:{index:ce,overflows:Y},reset:{placement:ze}};let bt=(ge=Y.filter(Le=>Le.overflows[0]<=0).sort((Le,M)=>Le.overflows[1]-M.overflows[1])[0])==null?void 0:ge.placement;if(!bt)switch(m){case"bestFit":{var re;let Le=(re=Y.filter(M=>{if(N){let B=wo(M.placement);return B===k||B==="y"}return!0}).map(M=>[M.placement,M.overflows.filter(B=>B>0).reduce((B,J)=>B+J,0)]).sort((M,B)=>M[1]-B[1])[0])==null?void 0:re[0];Le&&(bt=Le);break}case"initialPlacement":bt=a;break}if(r!==bt)return{reset:{placement:bt}}}return{}}}};var Af=new Set(["left","top"]);async function Mf(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Zo(o),a=Sn(o),l=wo(o)==="y",c=Af.has(s)?-1:1,p=i&&l?-1:1,d=kn(t,e),{mainAxis:u,crossAxis:m,alignmentAxis:h}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof h=="number"&&(m=a==="end"?h*-1:h),l?{x:m*p,y:u*c}:{x:u*c,y:m*p}}var ap=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await Mf(t,e);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},lp=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:k=>{let{x:w,y:b}=k;return{x:w,y:b}}},...c}=kn(e,t),p={x:o,y:n},d=await i.detectOverflow(t,c),u=wo(r),m=_a(u),h=p[m],f=p[u],L=(k,w)=>Ra(w+d[k==="y"?"top":"left"],w,w-d[k==="y"?"bottom":"right"]);s&&(h=L(m,h)),a&&(f=L(u,f));let v=l.fn({...t,[m]:h,[u]:f});return{...v,data:{x:v.x-o,y:v.y-n,enabled:{[m]:s,[u]:a}}}}}};var cp=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...a}=kn(e,t),l=await r.detectOverflow(t,a),c=Zo(o),p=Sn(o),d=wo(o)==="y",{width:u,height:m}=n.floating,h,f;c==="top"||c==="bottom"?(h=c,f=p===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(f=c,h=p==="end"?"top":"bottom");let L=m-l.top-l.bottom,v=u-l.left-l.right,k=go(m-l[h],L),w=go(u-l[f],v),b=t.middlewareData.shift,_=!b,N=k,W=w;b!=null&&b.enabled.x&&(W=v),b!=null&&b.enabled.y&&(N=L),_&&!p&&(d?W=u-2*eo(l.left,l.right):N=m-2*eo(l.top,l.bottom)),await s({...t,availableWidth:W,availableHeight:N});let F=await r.getDimensions(i.floating);return u!==F.width||m!==F.height?{reset:{rects:!0}}:{}}}};function ts(){return typeof window<"u"}function En(e){return pp(e)?(e.nodeName||"").toLowerCase():"#document"}function Lt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function vo(e){var t;return(t=(pp(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function pp(e){return ts()?e instanceof Node||e instanceof Lt(e).Node:!1}function to(e){return ts()?e instanceof Element||e instanceof Lt(e).Element:!1}function Oo(e){return ts()?e instanceof HTMLElement||e instanceof Lt(e).HTMLElement:!1}function dp(e){return!ts()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Lt(e).ShadowRoot}function Gr(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=oo(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function up(e){return/^(table|td|th)$/.test(En(e))}function Xr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Tf=/transform|translate|scale|rotate|perspective|filter/,Rf=/paint|layout|strict|content/,Ln=e=>!!e&&e!=="none",Pa;function ir(e){let t=to(e)?oo(e):e;return Ln(t.transform)||Ln(t.translate)||Ln(t.scale)||Ln(t.rotate)||Ln(t.perspective)||!os()&&(Ln(t.backdropFilter)||Ln(t.filter))||Tf.test(t.willChange||"")||Rf.test(t.contain||"")}function hp(e){let t=Jo(e);for(;Oo(t)&&!sr(t);){if(ir(t))return t;if(Xr(t))return null;t=Jo(t)}return null}function os(){return Pa==null&&(Pa=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Pa}function sr(e){return/^(html|body|#document)$/.test(En(e))}function oo(e){return Lt(e).getComputedStyle(e)}function Kr(e){return to(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Jo(e){if(En(e)==="html")return e;let t=e.assignedSlot||e.parentNode||dp(e)&&e.host||vo(e);return dp(t)?t.host:t}function mp(e){let t=Jo(e);return sr(t)?(e.ownerDocument||e).body:Oo(t)&&Gr(t)?t:mp(t)}function _o(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=mp(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Lt(r);if(i){let a=ns(s);return t.concat(s,s.visualViewport||[],Gr(r)?r:[],a&&o?_o(a):[])}else return t.concat(r,_o(r,[],o))}function ns(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function bp(e){let t=oo(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oo(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,a=Ur(o)!==i||Ur(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function za(e){return to(e)?e:e.contextElement}function ar(e){let t=za(e);if(!Oo(t))return bo(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=bp(t),s=(i?Ur(o.width):o.width)/n,a=(i?Ur(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var _f=bo(0);function wp(e){let t=Lt(e);return!os()||!t.visualViewport?_f:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Of(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Lt(e)}function $n(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=za(e),s=bo(1);t&&(n?to(n)&&(s=ar(n)):s=ar(e));let a=Of(i,o,n)?wp(i):bo(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,p=r.width/s.x,d=r.height/s.y;if(i&&n){let u=Lt(i),m=to(n)?Lt(n):n,h=u,f=ns(h);for(;f&&m!==h;){let L=ar(f),v=f.getBoundingClientRect(),k=oo(f),w=v.left+(f.clientLeft+parseFloat(k.paddingLeft))*L.x,b=v.top+(f.clientTop+parseFloat(k.paddingTop))*L.y;l*=L.x,c*=L.y,p*=L.x,d*=L.y,l+=w,c+=b,h=Lt(f),f=ns(h)}}return Cn({width:p,height:d,x:l,y:c})}function rs(e,t){let o=Kr(e).scrollLeft;return t?t.left+o:$n(vo(e)).left+o}function vp(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-rs(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function Pf(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=vo(n),a=t?Xr(t.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=bo(1),p=bo(0),d=Oo(n);if((d||!i)&&((En(n)!=="body"||Gr(s))&&(l=Kr(n)),d)){let m=$n(n);c=ar(n),p.x=m.x+n.clientLeft,p.y=m.y+n.clientTop}let u=s&&!d&&!i?vp(s,l):bo(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+p.x+u.x,y:o.y*c.y-l.scrollTop*c.y+p.y+u.y}}function If(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function zf(e){let t=Kr(e),o=e.ownerDocument.body,n=eo(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=eo(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+rs(e),s=-t.scrollTop;return oo(o).direction==="rtl"&&(i+=eo(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var Ff=25;function Bf(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Lt(e),i=vo(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,p=0;if(s){let u=!os()||t==="fixed";n?u||(c=-s.offsetLeft,p=-s.offsetTop):(a=s.width,l=s.height,u&&(c=s.offsetLeft,p=s.offsetTop))}if(rs(i)<=0){let u=i.ownerDocument,m=u.body,h=getComputedStyle(m),f=u.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,L=Math.abs(i.clientWidth-m.clientWidth-f),v=getComputedStyle(i).scrollbarGutter==="stable both-edges"?L/2:L;v<=Ff&&(a-=v)}return{width:a,height:l,x:c,y:p}}function Nf(e,t){let o=$n(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=ar(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function fp(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=Bf(e,o,t);else if(t==="document")n=zf(vo(e));else if(to(t))n=Nf(t,o);else{let r=wp(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Cn(n)}function Df(e,t){let o=t.get(e);if(o)return o;let n=_o(e,[],!1).filter(a=>to(a)&&En(a)!=="body"),r=null,i=oo(e).position==="fixed",s=i?Jo(e):e;for(;to(s)&&!sr(s);){let a=oo(s),l=ir(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(d=>d!==s):r=a,s=Jo(s)}return t.set(e,n),n}function Hf(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Xr(t)?[]:Df(t,this._c):[].concat(o),n],a=fp(t,s[0],r),l=a.top,c=a.right,p=a.bottom,d=a.left;for(let u=1;u<s.length;u++){let m=fp(t,s[u],r);l=eo(m.top,l),c=go(m.right,c),p=go(m.bottom,p),d=eo(m.left,d)}return{width:c-d,height:p-l,x:d,y:l}}function Vf(e){let{width:t,height:o}=bp(e);return{width:t,height:o}}function jf(e,t,o){let n=Oo(t),r=vo(t),i=o==="fixed",s=$n(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=bo(0);if((n||!i)&&((En(t)!=="body"||Gr(r))&&(a=Kr(t)),n)){let u=$n(t,!0,i,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!n&&r&&(l.x=rs(r));let c=r&&!n&&!i?vp(r,a):bo(0),p=s.left+a.scrollLeft-l.x-c.x,d=s.top+a.scrollTop-l.y-c.y;return{x:p,y:d,width:s.width,height:s.height}}function Ia(e){return oo(e).position==="static"}function gp(e,t){if(!Oo(e)||oo(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return vo(e)===o&&(o=o.ownerDocument.body),o}function yp(e,t){let o=Lt(e);if(Xr(e))return o;if(!Oo(e)){let r=Jo(e);for(;r&&!sr(r);){if(to(r)&&!Ia(r))return r;r=Jo(r)}return o}let n=gp(e,t);for(;n&&up(n)&&Ia(n);)n=gp(n,t);return n&&sr(n)&&Ia(n)&&!ir(n)?o:n||hp(e)||o}var Wf=async function(e){let t=this.getOffsetParent||yp,o=this.getDimensions,n=await o(e.floating);return{reference:jf(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function Uf(e){return oo(e).direction==="rtl"}var Yr={convertOffsetParentRelativeRectToViewportRelativeRect:Pf,getDocumentElement:vo,getClippingRect:Hf,getOffsetParent:yp,getElementRects:Wf,getClientRects:If,getDimensions:Vf,getScale:ar,isElement:to,isRTL:Uf};function xp(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function qf(e,t,o){let n=null,r,i=vo(e);function s(){var p;clearTimeout(r),(p=n)==null||p.disconnect(),n=null}function a(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),s();let u=e.getBoundingClientRect(),{left:m,top:h,width:f,height:L}=u;if(p||t(),!f||!L)return;let v=qr(h),k=qr(i.clientWidth-(m+f)),w=qr(i.clientHeight-(h+L)),b=qr(m),N={rootMargin:-v+"px "+-k+"px "+-w+"px "+-b+"px",threshold:eo(0,go(1,d))||1},W=!0;function F(U){let Y=U[0].intersectionRatio;if(!xp(u,e.getBoundingClientRect()))return a();if(Y!==d){if(!W)return a();Y?a(!1,Y):r=setTimeout(()=>{a(!1,1e-7)},1e3)}W=!1}try{n=new IntersectionObserver(F,{...N,root:i.ownerDocument})}catch{n=new IntersectionObserver(F,N)}n.observe(e)}let l=Lt(e),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function kp(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=za(e),p=r||i?[...c?_o(c):[],...t?_o(t):[]]:[];p.forEach(v=>{r&&v.addEventListener("scroll",o),i&&v.addEventListener("resize",o)});let d=c&&a?qf(c,o,i):null,u=-1,m=null;s&&(m=new ResizeObserver(v=>{let[k]=v;k&&k.target===c&&m&&t&&(m.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var w;(w=m)==null||w.observe(t)})),o()}),c&&!l&&m.observe(c),t&&m.observe(t));let h,f=l?$n(e):null;l&&L();function L(){let v=$n(e);f&&!xp(f,v)&&o(),f=v,h=requestAnimationFrame(L)}return o(),()=>{var v;p.forEach(k=>{r&&k.removeEventListener("scroll",o),i&&k.removeEventListener("resize",o)}),d?.(),(v=m)==null||v.disconnect(),m=null,l&&cancelAnimationFrame(h)}}var Sp=ap;var Cp=lp,Lp=sp,Fa=cp;var Ep=ip;var $p=(e,t,o)=>{let n=new Map,r=o??{},i={...Yr,...r.platform,_c:n};return rp(e,t,{...r,platform:i})};function Ap(e){return Gf(e)}function Ba(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function Gf(e){for(let t=e;t;t=Ba(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Ba(e);t;t=Ba(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||ir(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Mp(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var Xf=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Oe=class extends Ne{constructor(){super(...arguments),this.localize=new rt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,p=0;o?e.top<t.top?(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,p=t.top):(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,p=e.top):e.left<t.left?(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,p=t.bottom):(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Xf,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Mp(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=kp(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[Sp({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Fa({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Mp(this.anchor)&&this.boundary==="scroll"&&(t=_o(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(Lp({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(Cp({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Fa({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(Ep({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Yr.getOffsetParent(n,Ap):Yr.getOffsetParent;$p(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Yr,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,p=i.arrow.y,d="",u="",m="",h="";if(this.arrowPlacement==="start"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?f:"",h=a?"":f}else if(this.arrowPlacement==="end"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":f,h=a?f:"",m=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(h=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(h=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:m,left:h,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Kd)}render(){return ie`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${De({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${De({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?ie`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Oe.css=Yd;g([pe(".popup")],Oe.prototype,"popup",2);g([pe(".arrow")],Oe.prototype,"arrowEl",2);g([S({attribute:!1,type:Boolean})],Oe.prototype,"SUPPORTS_POPOVER",2);g([S()],Oe.prototype,"anchor",2);g([S({type:Boolean,reflect:!0})],Oe.prototype,"active",2);g([S({reflect:!0})],Oe.prototype,"placement",2);g([S()],Oe.prototype,"boundary",2);g([S({type:Number})],Oe.prototype,"distance",2);g([S({type:Number})],Oe.prototype,"skidding",2);g([S({type:Boolean})],Oe.prototype,"arrow",2);g([S({attribute:"arrow-placement"})],Oe.prototype,"arrowPlacement",2);g([S({attribute:"arrow-padding",type:Number})],Oe.prototype,"arrowPadding",2);g([S({type:Boolean})],Oe.prototype,"flip",2);g([S({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Oe.prototype,"flipFallbackPlacements",2);g([S({attribute:"flip-fallback-strategy"})],Oe.prototype,"flipFallbackStrategy",2);g([S({type:Object})],Oe.prototype,"flipBoundary",2);g([S({attribute:"flip-padding",type:Number})],Oe.prototype,"flipPadding",2);g([S({type:Boolean})],Oe.prototype,"shift",2);g([S({type:Object})],Oe.prototype,"shiftBoundary",2);g([S({attribute:"shift-padding",type:Number})],Oe.prototype,"shiftPadding",2);g([S({attribute:"auto-size"})],Oe.prototype,"autoSize",2);g([S()],Oe.prototype,"sync",2);g([S({type:Object})],Oe.prototype,"autoSizeBoundary",2);g([S({attribute:"auto-size-padding",type:Number})],Oe.prototype,"autoSizePadding",2);g([S({attribute:"hover-bridge",type:Boolean})],Oe.prototype,"hoverBridge",2);Oe=g([_e("wa-popup")],Oe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tp=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yo=class extends Ne{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){is(e.target)?.classList.add("button-focus")}handleBlur(e){is(e.target)?.classList.remove("button-focus")}handleMouseOver(e){is(e.target)?.classList.add("button-hover")}handleMouseOut(e){is(e.target)?.classList.remove("button-hover")}render(){return ie`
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
    `}};yo.css=[Tp];g([pe("slot")],yo.prototype,"defaultSlot",2);g([Je()],yo.prototype,"disableRole",2);g([Je()],yo.prototype,"hasOutlined",2);g([S()],yo.prototype,"label",2);g([S({reflect:!0})],yo.prototype,"orientation",2);g([me(["label","disableRole"])],yo.prototype,"handleLabelChange",1);yo=g([_e("wa-button-group")],yo);function is(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rp=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vt=class extends Ne{constructor(){super(...arguments),this.localize=new rt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof lt?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Qn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=Ta(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Ma(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new or)}else{let t=new er;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=Ta(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Ma(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new tr)}}async show(){if(!(this.open||this.disabled))return this.open=!0,To(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,To(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ie`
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
          class=${De({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};vt.css=Rp;g([pe("details")],vt.prototype,"details",2);g([pe("summary")],vt.prototype,"header",2);g([pe(".body")],vt.prototype,"body",2);g([pe(".expand-icon-slot")],vt.prototype,"expandIconSlot",2);g([Je()],vt.prototype,"isAnimating",2);g([S({type:Boolean,reflect:!0})],vt.prototype,"open",2);g([S()],vt.prototype,"summary",2);g([S({reflect:!0})],vt.prototype,"name",2);g([S({type:Boolean,reflect:!0})],vt.prototype,"disabled",2);g([S({reflect:!0})],vt.prototype,"appearance",2);g([S({attribute:"icon-placement",reflect:!0})],vt.prototype,"iconPlacement",2);g([me("open",{waitUntilFirstUpdate:!0})],vt.prototype,"handleOpenChange",1);vt=g([_e("wa-details")],vt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _p=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Na(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Na(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Op(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&Jf(t)})}var Kf=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Yf=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Zf=e=>{let t=e?.localName;if(!t||!!!Kf.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!Yf.get(n)};function Jf(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(Zf).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qf(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Da=typeof window<"u"&&"ontouchstart"in window,Zr=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!Da&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&Qf(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Da&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Da&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var Pp="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Ip=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=Pp[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ft(e,t,o){let n=r=>Object.is(r,-0)?0:r;return e<t?n(t):e>o?n(o):n(e)}function zp(e=""){return`${e}${Ip()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Fp="important",e0=" !"+Fp,An=Go(class extends ho{constructor(e){if(super(e),e.type!==It.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let r=t[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(e0);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?Fp:""):o[n]=r}}return ft}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ha(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var t0=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(e.isRange){let n=e.minValue,r=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let i=Ha(n,e.min,e.step),s=Ha(r,e.min,e.step);if(i||s){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=i?n:r;return t.message=o(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&Ha(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),fe=class extends lt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Ko(this,"hint","label"),this.localize=new rt(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,t0()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return Ft(t,this.min,this.max)}let e=this._value??this.defaultValue;return Ft(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){mo(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new Zr(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Zr(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Zr(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let p=l>c!==s&&!a||l<c&&a;this.activeThumb=p?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Zr(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=Ft(this.minValue,this.min,this.maxValue),this.maxValue=Ft(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=Ft(e,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(r(t),r(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,p=n?t:e,d=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},m=(n||o?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*m)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":e.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":Op(e,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=Ft(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Na())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=Ft(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=Ft(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=this.hasSlotController.test("reference"),i=De({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)s.push(this.getPercentageFromValue(u));let a=ie`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${De({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=ie`
      <div
        id="hint"
        part="hint"
        class=${De({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?ie`
          <div id="markers" part="markers">
            ${s.map(u=>ie`<span part="marker" class="marker" style=${An({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",p=r?ie`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",d=(u,m)=>this.withTooltip?ie`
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
          `:"";if(this.isRange){let u=Ft(this.getPercentageFromValue(this.minValue),0,100),m=Ft(this.getPercentageFromValue(this.maxValue),0,100);return ie`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${An({"--start":`${Math.min(u,m)}%`,"--end":`${Math.max(u,m)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${An({"--position":`${u}%`})}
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
              style=${An({"--position":`${m}%`})}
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
      `}else{let u=Ft(this.getPercentageFromValue(this.value),0,100),m=Ft(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return ie`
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
              style=${An({"--start":`${m}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${An({"--position":`${u}%`})}></span>
          </div>

          ${p} ${l}
        </div>

        ${d("thumb",this.value)}
      `}}};fe.formAssociated=!0;fe.observeSlots=!0;fe.css=[fo,Jn,_p];g([pe("#slider")],fe.prototype,"slider",2);g([pe("#thumb")],fe.prototype,"thumb",2);g([pe("#thumb-min")],fe.prototype,"thumbMin",2);g([pe("#thumb-max")],fe.prototype,"thumbMax",2);g([pe("#track")],fe.prototype,"track",2);g([pe("#tooltip")],fe.prototype,"tooltip",2);g([S()],fe.prototype,"label",2);g([S({attribute:"hint"})],fe.prototype,"hint",2);g([S({reflect:!0})],fe.prototype,"name",2);g([S({type:Number,attribute:"min-value"})],fe.prototype,"minValue",2);g([S({type:Number,attribute:"max-value"})],fe.prototype,"maxValue",2);g([S({attribute:"value",reflect:!0,type:Number})],fe.prototype,"defaultValue",2);g([Je()],fe.prototype,"value",1);g([S({type:Boolean,reflect:!0})],fe.prototype,"range",2);g([S({type:Boolean})],fe.prototype,"disabled",2);g([S({type:Boolean,reflect:!0})],fe.prototype,"readonly",2);g([S({reflect:!0})],fe.prototype,"orientation",2);g([S({reflect:!0})],fe.prototype,"size",2);g([me("size")],fe.prototype,"handleSizeChange",1);g([S({attribute:"indicator-offset",type:Number})],fe.prototype,"indicatorOffset",2);g([S({type:Number})],fe.prototype,"min",2);g([S({type:Number})],fe.prototype,"max",2);g([S({type:Number})],fe.prototype,"step",2);g([S({type:Boolean})],fe.prototype,"autofocus",2);g([S({attribute:"tooltip-distance",type:Number})],fe.prototype,"tooltipDistance",2);g([S({attribute:"tooltip-placement",reflect:!0})],fe.prototype,"tooltipPlacement",2);g([S({attribute:"with-markers",type:Boolean})],fe.prototype,"withMarkers",2);g([S({attribute:"with-tooltip",type:Boolean})],fe.prototype,"withTooltip",2);g([S({attribute:"with-label",type:Boolean})],fe.prototype,"withLabel",2);g([S({attribute:"with-hint",type:Boolean})],fe.prototype,"withHint",2);g([S({attribute:!1})],fe.prototype,"valueFormatter",2);fe=g([_e("wa-slider")],fe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bp=ue`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Np(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var Qe=class extends Ne{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&Zi(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&Np(this.anchor,t)),n=!!(t&&Np(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=zp("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),nr(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let r=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==t);r.length>0?e.setAttribute("aria-labelledby",r.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Qn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Yi(this)),this.body.hidden=!1,this.popup.active=!0,await rr(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new or)}else{let e=new er;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),nr(this),await rr(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new tr)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,To(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,To(this,"wa-after-hide")}render(){return ie`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${De({tooltip:!0,"tooltip-open":this.open})}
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
    `}};Qe.css=Bp;Qe.dependencies={"wa-popup":Oe};g([pe("slot:not([name])")],Qe.prototype,"defaultSlot",2);g([pe(".body")],Qe.prototype,"body",2);g([pe("wa-popup")],Qe.prototype,"popup",2);g([S()],Qe.prototype,"placement",2);g([S({type:Boolean,reflect:!0})],Qe.prototype,"disabled",2);g([S({type:Number})],Qe.prototype,"distance",2);g([S({type:Boolean,reflect:!0})],Qe.prototype,"open",2);g([S({type:Number})],Qe.prototype,"skidding",2);g([S({attribute:"show-delay",type:Number})],Qe.prototype,"showDelay",2);g([S({attribute:"hide-delay",type:Number})],Qe.prototype,"hideDelay",2);g([S()],Qe.prototype,"trigger",2);g([S({attribute:"without-arrow",type:Boolean,reflect:!0})],Qe.prototype,"withoutArrow",2);g([S()],Qe.prototype,"for",2);g([Je()],Qe.prototype,"anchor",2);g([me("open",{waitUntilFirstUpdate:!0})],Qe.prototype,"handleOpenChange",1);g([me("for")],Qe.prototype,"handleForChange",1);g([me(["distance","placement","skidding"])],Qe.prototype,"handleOptionsChange",1);g([me("disabled")],Qe.prototype,"handleDisabledChange",1);Qe=g([_e("wa-tooltip")],Qe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dp=ue`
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
 */var Hp=Go(class extends ho{constructor(e){if(super(e),e.type!==It.PROPERTY&&e.type!==It.ATTRIBUTE&&e.type!==It.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Dd(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===ft||t===Be)return t;let o=e.element,n=e.name;if(e.type===It.PROPERTY){if(t===o[n])return ft}else if(e.type===It.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return ft}else if(e.type===It.ATTRIBUTE&&o.getAttribute(n)===t+"")return ft;return Hd(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var it=class extends lt{constructor(){super(...arguments),this.hasSlotController=new Ko(this,"hint"),this.localize=new rt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,ji()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){mo(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:Hp(this.checked);return ie`
      <label
        part="base switch"
        class=${De({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Ct(this.name)}
          value=${Ct(this.value)}
          .checked=${Ct(n)}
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
        class=${De({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};it.shadowRootOptions={...lt.shadowRootOptions,delegatesFocus:!0};it.css=[Jn,fo,Dp];g([pe('input[type="checkbox"]')],it.prototype,"input",2);g([S()],it.prototype,"title",2);g([S({reflect:!0})],it.prototype,"name",2);g([S({reflect:!0})],it.prototype,"value",1);g([S({reflect:!0})],it.prototype,"size",2);g([me("size")],it.prototype,"handleSizeChange",1);g([S({type:Boolean})],it.prototype,"disabled",2);g([S({type:Boolean,attribute:!1})],it.prototype,"checked",1);g([S({type:Boolean,attribute:"checked",reflect:!0})],it.prototype,"defaultChecked",2);g([S({type:Boolean,reflect:!0})],it.prototype,"required",2);g([S({attribute:"hint"})],it.prototype,"hint",2);g([S({attribute:"with-hint",type:Boolean})],it.prototype,"withHint",2);g([me(["checked","defaultChecked"])],it.prototype,"handleStateChange",1);g([me("disabled",{waitUntilFirstUpdate:!0})],it.prototype,"handleDisabledChange",1);it=g([_e("wa-switch")],it);it.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var jp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Wp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Up='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var qp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Gp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Xp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Kp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Yp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Zp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Jp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Qp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var eu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var tu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var ou='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var nu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var ru='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var iu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var su='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var au='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var lu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var cu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var du='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var pu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var uu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var hu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var mu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var fu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var ss={"chevron-down":Vp,"chevron-up":jp,"chevron-left":Wp,"chevron-right":Up,check:qp,xmark:Gp,"circle-xmark":Xp,minus:Kp,plus:Yp,eye:Zp,"eye-slash":Jp,"grip-vertical":Qp,ellipsis:eu,"arrow-up":tu,"arrow-down":ou,"arrow-left":nu,"arrow-right":ru,trash:iu,pencil:su,undo:au,"text-b":lu,"text-italic":cu,"text-underline":du,"text-aa":pu,"text-align-left":uu,"text-align-center":hu,"text-align-right":mu,"text-align-justify":fu},gu=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;Xi("system",{resolver:(e,t,o,n)=>ss[e]?gu(ss[e]):Nr.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});Xi("default",{resolver:e=>gu(ss[e]??ss.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var bu=matchMedia("(prefers-color-scheme: dark)"),wu=()=>document.documentElement.classList.toggle("wa-dark",bu.matches);wu();bu.addEventListener("change",wu);var Va={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function vu(e,t){return!Va[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function yu(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var T0=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,R0={round:"999px",soft:"8px",square:"0"};function xu(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,i]of Object.entries(Va))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${T0(i)};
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
  border-radius: ${R0[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function Qo(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ja(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function ku(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function Su(e,t,o){if(o.includes("|"))return o.split("|").some(n=>Su(e,t,n));if(o.startsWith("raw:"))return ku(t,o).trim()!=="";if(o.startsWith("field:"))return ja(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Mn(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=e;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>Su(t,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return ku(o,s);if(s==="board.name")return Qo(t.board.name);if(s==="board.tagline")return Qo(t.board.tagline);if(s.startsWith("field:")){let a=ja(t,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=ja(t,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function $u(e){return new Set(Object.keys(e.tokens.elements??{}))}var Wa=e=>`[data-mw-el="${e}"]`;function Jr(e,t){return typeof e=="string"?Wn[e].css:e[t]}var _0={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},O0={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},P0={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},gt=e=>`${Math.round(e*100)/100}px`,I0=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function z0(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${I0(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${gt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[n,r]=P0[e.case];t.push(`${n}: ${r}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${gt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...Lu("padding",e.padding,Cu)),t.push(...Lu("margin",e.margin,Cu)),t.push(...B0(e.corners)),e.shadows&&!Au(e.shadows)&&t.push(`box-shadow: ${Mu(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let o=H0(e.effects);return e.textShadow&&e.textGradient?o.unshift(O0[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${_0[e.textShadow]}`),o.length&&t.push(`filter: ${o.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${gt(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${gt(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...D0(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${U0[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...K0(e)),t}var Cu=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function Lu(e,t,o){return t?o.flatMap(([n,r])=>t[n]!==void 0?[`${e}${r}: ${gt(t[n])}`]:[]):[]}var F0=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function B0(e){return e?F0.flatMap(([t,o])=>e[t]!==void 0?[`${o}: ${gt(e[t])}`]:[]):[]}var N0=["all","top","right","bottom","left"];function D0(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${gt(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${gt(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${gt(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${gt(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${gt(e.minH)}`),t}function H0(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${gt(e.blur)})`);for(let o of["brightness","contrast","saturate","grayscale","sepia"])e[o]!==void 0&&t.push(`${o}(${e[o]}%)`);return t}var as=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},Au=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function V0(e,t,o){let n=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${Wn[e].css} ${n}%, transparent)`;let r=e[o].replace("#",""),i=r.length===3?[...r].map(c=>c+c).join(""):r.slice(0,6),[s,a,l]=[0,2,4].map(c=>parseInt(i.slice(c,c+2),16));return`rgba(${s}, ${a}, ${l}, ${Math.round(t*100)/100})`}function Mu(e,t){return e.length?e.map(o=>{let n=o.angle*Math.PI/180,r=[as(Math.cos(n)*o.distance),as(Math.sin(n)*o.distance),as(o.blur)];return o.spread&&r.push(as(o.spread)),`${o.inset?"inset ":""}${r.join(" ")} ${V0(o.color,o.strength,t)}`}).join(", "):"none"}var j0={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},W0=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,U0={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function q0(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Ua(e,t,o){let n=[];e.color&&n.push(`color: ${Jr(e.color,t)}`);let r=o??Tn,i=e.fill?.color?Jr(e.fill.color,t):void 0,s=[];if(e.textGradient&&s.push({image:r(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of G0(e.texture,t))s.push({image:a,size:l,clip:"padding-box"});for(let a of e.fill?.layers??[]){if(a.kind==="gradient"){s.push({image:r(a.gradient),size:"auto",clip:"padding-box"});continue}if(a.strength!==void 0&&a.strength<1){let c=`color-mix(in srgb, ${i??Wn.surface.css} ${Math.round((1-a.strength)*100)}%, transparent)`;s.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let l=typeof a.size=="string"?a.size:`${a.size.pct}%`;s.push({image:W0(a.url),size:l,clip:"padding-box",position:`${a.x}% ${a.y}%`,repeat:j0[a.repeat],attach:a.fixed?"fixed":"scroll"})}if(!s.length)i&&n.push(`background: ${i}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),i&&n.push(`background-color: ${i}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`),s.some(a=>a.position)?(n.push(`background-repeat: ${s.map(a=>a.repeat??"repeat").join(", ")}`,`background-position: ${s.map(a=>a.position??"0 0").join(", ")}`),s.some(a=>a.attach==="fixed")&&n.push(`background-attachment: ${s.map(a=>a.attach??"scroll").join(", ")}`)):n.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&n.push(`-webkit-text-stroke: ${gt(e.stroke.width*2)} ${Jr(e.stroke.color,t)}`,"paint-order: stroke fill");for(let a of N0){let l=e.borders?.[a];l&&n.push(`${a==="all"?"border":`border-${a}`}: ${gt(l.width)} ${l.style} ${Jr(l.color,t)}`)}return e.outline&&n.push(`outline: ${gt(e.outline.width)} ${e.outline.style} ${Jr(e.outline.color,t)}`,`outline-offset: ${gt(e.outline.offset)}`),e.shadows&&Au(e.shadows)&&n.push(`box-shadow: ${Mu(e.shadows,t)}`),n}function G0(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,r=Math.round(e.strength*2*100)/100,i=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Tu(i),"160px 160px"]]}}}var Tu=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,X0={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Eu(e,t){let o=`<path d='${X0[e]}'/>`;return Tu(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function K0(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,r=`${Eu(t.shape,!0)} top center / ${n} repeat-x`,i=`${Eu(t.shape,!1)} bottom center / ${n} repeat-x`,s=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,a=t.side==="bottom"?[i,s("top",o-1)]:t.side==="top"?[r,s("bottom",o-1)]:[r,i,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${gt(c("b"))}`),t.side!=="bottom"&&l.push(`padding-top: ${gt(c("t"))}`),l}var qa=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Ru(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[i,s]of Object.entries(e.tokens.elements??{}))if(t.push(qa(Wa(i),[...z0(s),...Ua(s,n)])),t.push(qa(`${Wa(i)} img`,q0(s))),o[r]){let a=Ua(s,n).join(),l=Ua(s,r);l.join()!==a&&t.push(qa(`:root[data-theme="${r}"] ${Wa(i)}`,l))}return t.filter(Boolean)}function ls(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function cs(e){return`${Math.round(e*1e3)/10}%`}function Qr(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function qt(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function Tn(e,t=1){let o=i=>t>=1?i:`color-mix(in srgb, ${i} ${cs(t)}, transparent)`,n=qt(e).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${r}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function Y0(e){let t=[];for(let[o,n]of Object.entries(e)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${_t(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Tn(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&t.push(`#logo .mw-box-header {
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
}`))}return t}function Z0(e){if(e.gradient)return Tn(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${cs(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Ga(e,t,o,n,r){return[...n?[`--bg-image: ${Tn(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...r&&!n?[`--bg-image: ${Z0(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${cs(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${cs(o.panel)}, transparent);`]}var J0={compact:.75,cozy:1,spacious:1.3},Q0={none:0,soft:.08,strong:.25};function _t(e){return`${Math.round(e*100)/100}px`}function _u(e){let t=e.tokens,o=t.typography,n=J0[t.shape.density],r=Q0[t.shape.shadow],i=[`--font-decorative: ${ls(o.headingFont)}, serif;`,`--font-display: ${ls(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${ls(o.bodyFont)}, sans-serif;`,`--font-size-base: ${_t(o.baseSizePx)};`,`--font-size-small: ${_t(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${_t(o.baseSizePx)};`,`--font-size-large: ${_t(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${_t(4*n)};`,`--spacing-sm: ${_t(8*n)};`,`--spacing-md: ${_t(16*n)};`,`--spacing-lg: ${_t(24*n)};`,`--spacing-xl: ${_t(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${Ws[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${Ws[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${_t(t.shape.radiusPx)};`,`--radius-md: ${_t(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${_t(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${e.images.background&&Qr(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],s=t.themes,a=s[s.defaultTheme],l=[],c=[],p=t.backgroundDim,d=f=>Qr(e)==="gradient"?t.backdrop.gradient[f]:void 0,u=f=>{let L=t.backdrop?.overlay?.[f];return L&&e.images.background&&Qr(e)==="photo"&&L.strength>0?{photo:e.images.background,layer:L}:void 0};l.push(`:root {
  ${[...i,...Ga(a,p[s.defaultTheme],t.panelOpacity[s.defaultTheme],d(s.defaultTheme),u(s.defaultTheme))].join(`
  `)}
}`);for(let f of["light","dark"]){let L=s[f];L&&l.push(`:root[data-theme="${f}"] {
  ${Ga(L,p[f],t.panelOpacity[f],d(f),u(f)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let f of["light","dark"]){let L=s[f];l.push(`@media (prefers-color-scheme: ${f}) {
  :root:has(#redirect-screen) {
    ${Ga(L,p[f],t.panelOpacity[f],d(f),u(f)).join(`
    `)}
  }
}`)}let m=f=>Object.entries(t.groupColors).map(([L,v])=>`--group-${L}: ${typeof v=="string"?v:v[f]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${m(s.defaultTheme).join(`
  `)}
}`);for(let f of["light","dark"])s[f]&&l.push(`:root[data-theme="${f}"] {
  ${m(f).join(`
  `)}
}`)}for(let f of Object.keys(t.groupColors)){let L=`.group-${f}`;l.push(`${L},
${L} a:link,
${L} a:visited,
${L} a:hover,
${L} a:focus,
${L} a:active {
  color: var(--group-${f});
}`)}l.push(...Y0(t.covers??{})),l.push(...xu(t.menuIcons)),c.push(...Ru(e));let h={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[f,L]of Object.entries(t.shape.corners??{})){let v=pi.filter(b=>L[b]!==void 0);if(!v.length)continue;let k=v.map(b=>`  border-${h[b]}-radius: ${_t(L[b])} !important;`).join(`
`),w=f==="header"||f==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${f} {
${k}${w}
}`)}for(let[f,L]of Object.entries(t.avatars??{})){let v=tg(L);v.length&&l.push(`.mw-av-${f} img:not([aria-hidden="true"] img) {
${v.map(k=>`  ${k} !important;`).join(`
`)}
}`)}for(let[f,L]of Object.entries(t.typography.spotFonts??{})){let v=Ul[f];v&&l.push(`${v} {
  font-family: ${ls(L)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function Ou(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var eg={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function tg(e){let t=[],o=`var(${eg[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var Pu=`/* Mini profile on a toggle: the button and the closed state. */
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
`,Iu=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var og=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,ng=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,zu=e=>[...e.includes("mw-index-categories-tabs")?[og]:[],...e.includes("mw-index-categories-fold")?[ng]:[]];var Ka=["none","botanical","celestial","deco","minimal"];function rg(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Re=e=>Number(e.toFixed(2));function Gt(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function wt(e,t,o,n,r){let i=o*Math.PI/180,s=e+Math.cos(i)*n,a=t+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,p=Math.cos(i)*l,d=(e+s)/2,u=(t+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${Re(e)} ${Re(t)} Q${Re(d+c)} ${Re(u+p)} ${Re(s)} ${Re(a)} Q${Re(d-c)} ${Re(u-p)} ${Re(e)} ${Re(t)}Z"/>`;let m=-Math.sin(i)*.45,h=Math.cos(i)*.45,f=(L,v,k)=>`M${Re(e+L)} ${Re(t+v)} Q${Re(d+c*k+L)} ${Re(u+p*k+v)} ${Re(s)} ${Re(a)} L${Re(e+L)} ${Re(t+v)}Z`;return`<path fill="#000" stroke="none" d="${f(m,h,1)} ${f(-m,-h,-1)}"/>`}function Xa(e,t,o){return`M${Re(e-o)} ${Re(t)} a${o} ${o} 0 1 0 ${Re(o*2)} 0 a${o} ${o} 0 1 0 ${Re(-o*2)} 0Z`}function lr(e,t,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let p=c%2===0?n:r,d=(s+c*180/o)*Math.PI/180;a.push(`${Re(e+Math.cos(d)*p)} ${Re(t+Math.sin(d)*p)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${Xa(e,t,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function ig(e,t){let o=t>.6,n=1+Math.round(t*3),r=e()<.5,i=e()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=wt(12,16,-60,9,o)+wt(12,12,-120,9,o):s+=wt(12,18,-35,8,o)+wt(12,14,-145,8,o)+wt(12,10,-90,7,o),r&&t>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=n;p++){let d=p*(70/(n+1));a+=wt(100-d-10,10,-150-e()*20,8,o),a+=wt(100+d+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)a+=wt(100,12,-90,10,o)+wt(100,12,-45,9,o)+wt(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=wt(100,16,-60,12,o)+wt(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)a+=wt(100,12,-90+p*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Xa(100,12,3)} ${Xa(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=wt(6,30,-20,9,o)+wt(18,8,70,9,o),t>.4&&(c+=wt(9,18,-45,8,o)+wt(30,6,30,8,o)),{divider:Gt(200,24,a),mark:Gt(24,24,s),corner:Gt(48,48,c)}}function sg(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+lr(19,6,4,2.6,.9):lr(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),i=2+Math.round(t*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let p=14+c*(62/i);s+=lr(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),s+=lr(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':lr(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let p=c/l,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;a+=lr(d,u,4,c%2?2:3.2,.9)}return{divider:Gt(200,24,s),mark:Gt(24,24,r),corner:Gt(48,48,a)}}function ag(e,t){let o=3+Math.round(t*4),n=e()<.6,r=(p,d,u)=>{let h="";for(let f=0;f<o;f++){let L=Math.PI-f*Math.PI/o-(f===0?0:.035),v=Math.PI-(f+1)*Math.PI/o+(f===o-1?0:.07/2);h+=`M${Re(p)} ${Re(d)} L${Re(p+Math.cos(L)*u)} ${Re(d-Math.sin(L)*u)} A${u} ${u} 0 0 1 ${Re(p+Math.cos(v)*u)} ${Re(d-Math.sin(v)*u)}Z `}return`<path fill="#000" stroke="none" d="${h.trim()}"/>`},i=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let p=0;p<l;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:Gt(200,24,a),mark:Gt(24,24,s),corner:Gt(48,48,c)}}function lg(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:Gt(200,24,i),mark:Gt(24,24,r),corner:Gt(48,48,s)}}function Fu(e){let t=e.family;if(!Ka.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=rg(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),r=t==="botanical"?ig(o,n):t==="celestial"?sg(o,n):t==="deco"?ag(o,n):lg(o,n);return{...r,corner:cg(r.corner)}}function cg(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${Re(Number(o)*1.9)}"`)}var dg=["forums","posts","profile","topics","members","stats"];function ei(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=pg(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...dg]:[]}}function Bu(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function pg(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var ug=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Nu(e,t){return ug.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function ds(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function hg(e,t,o){let n=t.modifiers??{};for(let i of Object.keys(o))if(!(i in n))throw new Error(`${t.id} has no option "${i}"`);let r=t.bodyClass?[t.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${t.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${e.toLowerCase()}-${i}-${String(a)}`)}return r}function mg(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var fg=["above","under","left","right","footer"];function gg(e){let t=Object.fromEntries(fg.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(t[`zone-${r}`]+=i),"")),...t}}function Du(e,t,o,n=!1){let r=(v,k)=>n?v.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(w,b,_)=>`<${b} data-mw-container="${k}"${/\sdata-mw-el=/.test(_)?"":` data-mw-el="page.${k.replace(":","-")}@0"`}${_}>`):v,i={},s=v=>n&&!v.includes("data-mw-piece")?v.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):v,a=o.header.replace(jl,(v,k,w)=>(i[k]=yr(r(s(w),k),k),"")),l={...o,header:a,navigation:r(o.navigation,"navigation"),crumbs:r(o.crumbs,"crumbs")},c=gg(l.header),p=v=>`      <div id="logo"${n?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${v}
      </div>`,d=e.layout?.page;if(!d)return{...c,...mg(e,t,l.navigation),logo:p(c.header),crumbs:l.crumbs};let u=Nl(t.modifiers),m={...i,header:yr(p(c.header),"header"),navigation:yr(l.navigation,"navigation"),crumbs:yr(l.crumbs,"crumbs")},h=v=>v.map(k=>m[k]??"").join(`
`),f={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},L=[...d.regions.top];u==="side"?f.navigation=m.navigation:L[0]==="navigation"&&(f.navigation=m[L.shift()]),f.logo=h(L),f.crumbs=h(d.regions.under);for(let v of["left","right"]){let k=d.regions[v].filter(N=>!(N==="navigation"&&u==="side"));if(!k.length)continue;let w=`zone-${v}`,b=`<aside class="mwz mwz-side mwz-${v}" aria-label="${v==="left"?"Left":"Right"} side">`,_=f[w]&&/<aside\b[^>]*>/.exec(f[w]);f[w]=_?f[w].replace(_[0],`${_[0]}${h(k)}`):`${b}${h(k)}</aside>`}return d.regions.bottom.length&&(f["zone-footer"]=`${h(d.regions.bottom)}${f["zone-footer"]}`),f}function bg(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function Hu(e,t,o){let n=[],r=Ze.flatMap(v=>hg(v,t[v].manifest,e.parts[v].modifiers));for(let v of Ze)r.push(`mw-part-${v}-${e.parts[v].part.split(".").pop()}`);let i=e.tokens.forumImages,s=i.style==="auto"?t.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?t.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",p=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let d=e.tokens.ornament,u=Fu(d);u&&r.push(`mw-ornament-${d.family}`,...Bu(ei(d)));for(let[v,k]of Object.entries(u??{})){let w=Nu(v,k);w&&n.push({check:"ornament",message:w})}let m=u?`:root {
  --orn-divider: ${ds(u.divider)};
  --orn-mark: ${ds(u.mark)};
  --orn-corner: ${ds(u.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,h=e.tokens.themes,f={"theme-init":o.themeInit.trim(),"fonts-href":Ou(e),"body-class":r.join(" "),"theme-toggle":h.light&&h.dark?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Mn(o.baseJs,e,{"default-theme":h.defaultTheme,"toggle-config":bg(e)}).trim(),"native-script":o.nativeJs.trim()};return{css:[_u(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...Ze.map(v=>t[v].css),...e.layout?.page?[Hl(e.layout.page)]:[],...Ic(e)?[Pc]:[],...Iu(r)?[Pu]:[],...zu(r)].join(`
`),bodyClasses:r,raw:f,issues:n}}function ps(e,t){let o=e.section==="header"?sn(t):[];if(!o.length)return e;let n=Object.fromEntries(o.map(r=>[Ho(r),{...di,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...n}}}var wg=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Ya=new Set(["script","style","textarea","title"]),vg=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),yg=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function Rn(e,t,o){let n=e.indexOf(o,t);return n<0?e.length:n+o.length}function xg(e,t){let o=t+1;for(;o<e.length;){let n=e[o];if(e.startsWith("<!--",o))o=Rn(e,o+4,"-->");else if(e.startsWith("{{",o))o=Rn(e,o+2,"}}");else if(n==='"'||n==="'"){let r=o+1;for(;r<e.length&&e[r]!==n;)r=e.startsWith("<!--",r)?Rn(e,r+4,"-->"):r+1;o=r+1}else{if(n===">")return o;o++}}return e.length-1}function kg(e,t){let o=[],n=new Map,r=[],i=[0],s=[],a="",l=p=>{a&&(o.push({k:"text",s:a}),r.push(s.map(d=>d.tok)),a=""),r.push(s.map(d=>d.tok)),o.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let N=Rn(e,c+4,"-->");a+=e.slice(c,N),c=N;continue}if(e.startsWith("<%",c)){let N=Rn(e,c+2,"%>");l({k:"raw",s:e.slice(c,N)}),c=N;continue}if(e.startsWith("{{",c)){let N=Rn(e,c+2,"}}"),W=e.slice(c,N),F=/^\{\{slot:([\w-]+)\}\}$/.exec(W),U=/^\{\{#(if|unless) /.exec(W),Y=/^\{\{\/(if|unless)\}\}$/.exec(W);F?l({k:"slot",name:F[1]}):U?l({k:"ifo",s:W,kind:U[1]}):Y?l({k:"ifc",s:W,kind:Y[1]}):a+=W,c=N;continue}if(e[c]!=="<"){a+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let N=p[1].toLowerCase(),W=s.map(F=>F.tag).lastIndexOf(N);W>=0?(l({k:"close",s:p[0],tag:N}),n.set(s[W].tok,o.length-1),s.length=W,i.length=W+1):a+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){a+=e[c],c++;continue}let u=d[1].toLowerCase(),m=xg(e,c),h=e.slice(c,m+1),f=wg.has(u)||/\/\s*>$/.test(h),L=s[s.length-1],v=s.length,k=i[v];i[v]=k+1;let w=L?`${L.path}.${k}`:String(k),b=(L?.locked??!1)||yg(h),_=!b&&!vg.has(u)&&!u.startsWith("mw-")&&!(L&&L.tag==="svg")?`${t}@${w}`:null;if(c=m+1,Ya.has(u)||u==="svg"){let N=u==="svg"?"</svg>":`</${u}`,W=e.indexOf(N,c),F=W<0?e.length:W,U=W<0?e.length:u==="svg"?W+6:Rn(e,W,">");l({k:"open",s:h,tag:u,self:!1,inner:e.slice(c,F),close:e.slice(F,U),addr:_,jcink:b}),Ya.has(u)&&(i.length=v+1),c=U;continue}l({k:"open",s:h,tag:u,self:f,addr:_,jcink:b}),f||(s.push({tag:u,path:w,locked:b,tok:o.length-1}),i.length=v+2,i[v+1]=0)}return l({k:"text",s:""}),{toks:o,closes:n,elStack:r}}var Sg=(e,t)=>e.length===t.length&&e.every((o,n)=>o===t[n]);function Cg(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function Vu(e){return e.some(t=>t.t==="text"&&Cg(t.raw)||t.t==="if"&&Vu(t.kids))}function ju(e,t){let{toks:o,closes:n,elStack:r}=kg(e,t),i=new Set,s=new Set,a=[];o.forEach((m,h)=>{if(m.k==="ifo")a.push({tok:h,kind:m.kind});else if(m.k==="ifc"){let f=a.map(w=>w.kind).lastIndexOf(m.kind);if(f<0)return;let L=a[f].tok;a.length=f;let v=r[L],k=r[h];if(Sg(v,k))i.add(L),i.add(h);else for(let w of[...v.filter(b=>!k.includes(b)),...k.filter(b=>!v.includes(b))])s.add(w)}});let l=[],c=[],p=()=>c.length?c[c.length-1].node.kids:l,d=m=>{if(!m)return;let h=p(),f=h[h.length-1];f?.t==="text"?f.raw+=m:h.push({t:"text",raw:m})},u=[];o.forEach((m,h)=>{switch(m.k){case"text":d(m.s);break;case"raw":p().push({t:"raw",raw:m.s});break;case"slot":p().push({t:"slot",name:m.name});break;case"ifo":if(!i.has(h))d(m.s);else{let f={t:"if",open:m.s,close:"",kids:[]};p().push(f),c.push({node:f,tok:h})}break;case"ifc":if(!i.has(h))d(m.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let f=c.pop();f.node.close=m.s}break;case"open":{let f={t:"el",tag:m.tag,open:m.s,close:"",kids:[],addr:m.addr,locked:m.jcink?"jcink":null};p().push(f),u.push({node:f,tok:h}),m.inner!==void 0?(m.inner&&f.kids.push({t:"raw",raw:m.inner}),f.close=m.close??"",Ya.has(m.tag)&&!f.locked&&(f.locked="script")):m.self||c.push({node:f,tok:h});break}case"close":{let f=c.pop();for(;f&&!(f.node.t==="el"&&n.get(f.tok)===h);)f=c.pop();f&&(f.node.close=m.s);break}}});for(let{node:m,tok:h}of u)m.locked||(s.has(h)?m.locked="if-span":Vu(m.kids)&&(m.locked="text-box"));return l}function Za(e){let t="";for(let o of e)o.t==="text"||o.t==="raw"?t+=o.raw:o.t==="slot"?t+=`{{slot:${o.name}}}`:t+=o.open+Za(o.kids)+o.close;return t}var el=e=>`<mw-elp a="${e}"></mw-elp>`,Lg=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),Eg=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),$g=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function Ag(e){let t=new Set;for(let o of Object.values(e))for(let n of o.pieces)Ve(n.id)&&t.add(n.id.slice(3));return t}var Mg=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Ja=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function Qa(e,t,o,n,r,i,s){let a=l=>{let c=n.length;for(;c>0&&n[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let d=Ja(l.open,"a");d&&s.set(d,{tree:e,node:l,chain:o,siblings:t,tpl:r,tplStart:a(r)});continue}let c=Ja(l.open,"data-mw-el"),p=Mg(c,r);c&&!i.has(c)&&i.set(c,{tree:e,node:l,chain:o,siblings:t,tpl:p,tplStart:a(p)}),Qa(e,l.kids,[...o,l],[...n,p],p,i,s)}else l.t==="if"&&Qa(e,l.kids,[...o,l],[...n,r],r,i,s)}function Tg(e,t,o){if(!t&&!o)return e;let n=/^<([a-zA-Z][\w:-]*)/.exec(e),r=e.slice(n[0].length);if(o){let i=/\sstyle="([^"]*)"/.exec(r);i?r=r.replace(i[0],` style="${o};${i[1]}"`):t=`${t} style="${o}"`.trim()}return`<${n[1]}${t?` ${t}`:""}${r}`}function Rg(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),o=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:o}}function Wu(e,t,o,n){let r=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(r=0;r<e.chain.length&&r<t.chain.length&&e.chain[r]===t.chain[r];)r++;let i={...e.node,open:Tg(e.node.open,o,n)},s=Lg.has(e.node.tag)?"span":"div";for(let a=e.chain.length-1;a>=r;a--){let l=e.chain[a];if(l.t==="if")i={t:"if",open:l.open,close:l.close,kids:[i]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(i={t:"el",tag:s,open:`<${s} class="${c}" style="display:contents">`,close:`</${s}>`,kids:[i],addr:null,locked:null})}}return i}function Uu(e,t){for(let o=e.length-1;o>=0;o--){let n=e[o];n.t!=="el"&&n.t!=="if"||(Uu(n.kids,t),n.t==="if"&&t.has(n)&&n.kids.every(r=>r.t==="text"&&!r.raw.trim())&&e.splice(o,1))}}var _g=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function tl(e,t){let o=Ag(t),n=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!o.size&&!n.length)return e;let r={},i=new Map,s=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(r[p]=ju(d,p),Qa(p,r[p],[],[],"",i,s));if(!Object.keys(r).length)return e;for(let p of o){let d=i.get(p);if(!d)continue;let u=[s.get(p),...n.filter(([,m])=>m.pieces.some(h=>h.id===`el:${p}`)).map(([m])=>i.get(m.slice(3)))];for(let m of u)if(m&&(m.node===d.node||m.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let a=[];for(let[p,d]of n){let u=i.get(p.slice(3));if(!u)continue;let m=d.pieces.filter(v=>!v.hidden&&Ve(v.id)&&i.has(v.id.slice(3)));if(m.length&&(u.node.locked||Eg.has(u.node.tag)||$g.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let h={t:"raw",raw:""},f=u.node.kids.findIndex(v=>v.t==="el"&&d.pieces.some(k=>k.id===`el:${Ja(v.open,"data-mw-el")}`));u.node.kids.splice(f>=0?f:u.node.kids.length,0,h);let L={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};a.push({into:u.node.kids,at:h,node:()=>Og(d,m,(v,k,w)=>Wu(i.get(v.id.slice(3)),L,k,w))})}for(let[p,d]of s){let u=i.get(p),{attrs:m,style:h}=Rg(d.node.open);a.push({into:d.siblings,at:d.node,node:()=>u?Wu(u,d,m,h):{t:"text",raw:""}})}let l=new Set;for(let p of o){let d=i.get(p);if(d){_g(d);for(let u of d.chain)u.t==="if"&&l.add(u)}}for(let p of Object.values(r))Uu(p,l);for(let p of a){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(r))c[p]=Za(d);return c}function Og(e,t,o){let n=()=>({t:"text",raw:`
`}),r=l=>l.flatMap((c,p)=>p?[n(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:r(t.map(l=>{let{attrs:c,style:p}=Cr(l.phone);return o(l,c,p)}))};let i=t.map(l=>l.cell).filter(Boolean),s={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,Sr(i)),fill:!1,gapX:e.grid.gapX,gapY:e.grid.gapY,rowMin:e.grid.rowMin,cells:i},a=t.map(l=>{let{attrs:c,style:p}=vi(l);return o(l,c,p)});return{t:"el",tag:"div",open:yi(s,void 0,!0),close:"</div>",kids:[n(),...r(a),n()],addr:null,locked:null}}function qu(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{}}}var Gu=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),Xu=e=>typeof e=="string"?e:e.kind;function Pg(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function Yu(e,t,o,n){let r=(s,a)=>{let l=o(s);return e.template==="wrapper"&&(l=vu(l,Xu(s.entry))),a&&(l=a(l)),n&&(l=Pg(l,`data-mw-piece="${n}/${s.id}" data-mw-kind="${Xu(s.entry)}"`)),l};if(t.grid){if(!t.pieces.length&&!n)return"";let s=t.grid,a=e.grid??ln,l=t.pieces.map(d=>d.cell),c={cols:s.cols,rows:Math.max(s.rows??1,Sr(l)),fill:!!a.fill&&!!e.grid,gapX:s.gapX,gapY:s.gapY,rowMin:s.rowMin,cells:l},p=t.pieces.map(d=>r(d,u=>{let{attrs:m,style:h}=vi(d);return Ku(u,m,h)}));return Gu(e,[`${yi(c,n,!e.grid)}
${p.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(s=>r(s,a=>{let{attrs:l,style:c}=Cr(s.phone);return l?Ku(a,l,c):a}));return Gu(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function Ku(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?o?`${o};${r[1]}`:r[1]:o;return e.slice(0,n.index)+`<${n[1]} ${t}${s?` style="${s}"`:""}${i}${n[3]}>`+e.slice(n.index+n[0].length)}var Zu=/\{\{label:(\w+)\|([^}]*)\}\}/g,Ig=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function zg(e){return[...e.matchAll(Zu)].map(t=>({role:t[1],label:t[2]}))}function Ju(e,t,o){let n=new Set(t.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${e} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!lo(r))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(r=>o.hide?.includes(r.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function Fg(e,t){let o=new Set(t?.hide??[]);return e.replace(Ig,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(Zu,(n,r,i)=>t?.labels?.[r]!==void 0?Qo(t.labels[r]):i)}function Bg(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>t?.labels?.[r]!==void 0?Qo(t.labels[r]):i)}var us=e=>typeof e=="string"?e:e.kind,Ng=e=>Zt.includes(e),Dg={fact:"fact",link:"link"},Qu=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function Hg(e,t){let o=us(t);return Qu(t)?Dg[o]:e.blocks[o]}var hs=(e,t)=>t.block??Hg(e,t.entry),Vg=e=>e.block?`b:${e.block}`:Qu(e.entry)?`${us(e.entry)}-styled`:us(e.entry);function eh(e,t,o){let n=co.exec(o)?.[2];return n?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${n}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(r,i,s)=>`${i}="${s}-${n}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(r,i,s)=>`${i}="${s.split(/\s+/).map(a=>`${a}-${n}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(r,i,s)=>`${i}="#${s}-${n}"`):e}function jg(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!Hn(e.text))throw new Error("Bad words for a text piece");return}if(!lo(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=lc))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!Dn(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?sc:ac;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function th(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(t.kind==="text"){if(s==="text")return Qo(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return Qo(t.label);if(s==="style")return t.style?` mwb-s-${t.style}`:"";if(s==="href"&&t.kind==="link")return Qo(t.href);if(s==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${t.kind}`)})}var Wg=/\{\{slot:([\w-]+)\}\}/g;function ms(e,t){let o=e.slots??{};for(let r of Object.keys(t.slots??{}))if(!(r in o))throw new Error(`${e.id} has no slot "${r}"`);let n={};for(let[r,i]of Object.entries(o)){let s=t.slots?.[r]??uo(qu(i));if(s.pieces.length>Mt)throw new Error(`${e.id} slot "${r}" holds more than ${Mt} pieces`);let a=new Set;for(let l of s.pieces){let c=us(l.entry);if(Ve(l.id)){if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id);continue}if(!(c in ao))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!i.blocks[c])throw new Error(`${e.id} slot "${r}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(Ng(c)){jg(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id)}if(s.grid){for(let l of s.pieces)if(!l.cell)throw new Error(`${e.id} slot "${r}": "${l.id}" has no cell`)}n[r]=s}return n}function Ug(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function oh(e,t,o,n,r,i=!1){let s=ms(o,n),a=e,l=new Set;for(;/\{\{slot:/.test(a);)if(a=a.replace(Wg,(p,d)=>{if(l.has(d)&&t!=="wrapper")throw new Error(`${o.id} slot "${d}" shows twice`);return l.add(d),c(d)}),l.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return a;function c(p){let d=Ug(o,p,t);return Yu(d,s[p],u=>{if(Ve(u.id))return el(u.id.slice(3));let m=hs(d,u),h=eh(r(m),m,u.id);return typeof u.entry!="string"?th(h,u.entry,f=>`<!-- |field_${f}| -->`):(u.settings&&Ju(`${o.id} slot "${p}" ${u.entry}`,zg(h),u.settings),Fg(h,u.settings))},i?`${o.section}/${p}`:void 0)}}function nh(e,t,o,n=!1,r=()=>{}){if(!e.includes("<mw-slotset"))return e;let i=ms(t,o);return e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(s,a,l)=>{let c=new Map;for(let h of l.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))c.set(h[1],h[2]);let p=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],d=p?JSON.parse(p):{},u=i[a];if(!u)throw new Error(`${t.id} has no slot "${a}"`);let m=t.slots[a];return Yu(m,u,h=>{if(Ve(h.id))return el(h.id.slice(3));let f=hs(m,h),L=eh(c.get(Vg(h))??(h.block?r(h.block):void 0)??"",f,h.id);return typeof h.entry!="string"?th(L,h.entry,v=>d[v]??""):(h.settings&&Ju(`${t.id} slot "${a}" ${h.entry}`,[...L.matchAll(/<mw-f k="(\w+)">/g)].map(v=>({role:v[1],label:""})),h.settings),Bg(L,h.settings))},n?`${t.section}/${a}`:void 0)})}function rh(e,t,o,n){if(!e.slots)return t;let r=ms(e,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)Ve(c.id)||i.add(hs(e.slots[a],c));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[t,...s].join(`
`):t}function ih(e,t,o){let n={...e.fields};if(!e.slots)return n;let r=ms(e,t);for(let[i,s]of Object.entries(r))for(let a of s.pieces){if(Ve(a.id))continue;let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[p,d]of Object.entries(o(hs(e.slots[i],a))??{}))c?.hide?.includes(p)||(n[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function sh(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var ah=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function lh(e){let t=an[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function qg(e,t){let o=an[e],n=ah(t?.words?.trim()||o.label),r=t?.emoji?.trim(),i=t&&r&&hi(r)?t.show:"words";if(i==="words"&&n===o.label)return lh(e);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${ah(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${e}'>${l}${c}</${s}>`}function ch(e,t){if(!t)return e;for(let o of ui){let n=qg(o,t[o]),r=lh(o);n!==r&&(e=Gg(e,r,n))}return e}function Gg(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var Xg=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function dh(e,t){return t==="all"?e:e.replace(Xg,(o,n)=>t.has(n)?o:"")}function ph(e,t,o,n={}){let r={};for(let k of Ze){let w=e.parts[k].part,b=t.parts[w];if(!b)throw new Error(`Preview data for ${w} is not loaded`);if(b.manifest.section!==k)throw new Error(`${w} is a ${b.manifest.section} part, not ${k}`);r[k]=b}let i=e.layout?.page,s=Vl(i);s&&(r.header={...r.header,manifest:ps(r.header.manifest,i)});let a=Object.fromEntries(Ze.map(k=>{let w=r[k];return[k,{manifest:w.manifest,css:rh(w.manifest,w.css,qn(e,k),b=>w.blocks[b]?.css??t.blocks?.[b]?.css??"")}]})),l=Hu(e,a,{...t.base,wrapper:""}),c=k=>r[k].pages[o],p={...t.page.cores,"core-CSS":`<style>
${l.css}
</style>`};if(n.markPieces){let k=w=>`<mw-mark data-k="${w}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${k("ad")}${p["core-BOARD_HEADER"]??""}${k("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${k("cr")}${p["core-COPYRIGHT"]}${k("crend")}`)}let d=e.layout?.boxes??{},u={};for(let k of["header","navigation"]){let w=Ze.find(W=>r[W].manifest.slot===k),b=w?c(w)?.wrapper:void 0,_=b!==void 0&&w==="header"?b+s:b;if(!w||!_)continue;let N=r[w];u[k]=oh(_,"wrapper",N.manifest,qn(e,w),W=>t.page.blocks?.[W]??N.blocks[W]?.html??t.blocks?.[W]?.html??"",n.markPieces)}let m=tl(u,d),h=k=>m[k]!==void 0?Mn(m[k],e,p):"",f=Ze.map(k=>{let w=c(k)?.crumbs;return w?Mn(w,e,p):""}).join(""),L=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(k,w,b)=>{let _=c(w),N=_?.regions[Number(b)];if(N===void 0)throw new Error(`${r[w].manifest.id} has no region ${b} on the ${o} page`);let W=w,F=nh(N,r[W].manifest,qn(e,W),n.markPieces,U=>t.blocks?.[U]?.html);return Mn(tl({r:F},d).r,e,_.values)}),v=Mn(t.page.shell,e,{...l.raw,...p,"core-BOARD":L,...Du(e,r.navigation.manifest,{header:h("header"),navigation:h("navigation"),crumbs:f},n.markPieces),"license-comment":""});return v=dh(v,n.inspect?"all":$u(e)),e.tokens.menuIcons||(v=yu(v)),v=ch(v,e.tokens.buttons),n.theme&&(v=v.replace("<html",`<html data-theme="${n.theme}"`)),{html:v,issues:l.issues}}var uh="A-Za-z0-9_-",ol=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,fs=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function hh(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function mh(e,t=Math.random){let o=new Set;for(let u of e.matchAll(ol))for(let m of u[3].split(/\s+/))m&&o.add(m);let n=new Set,r=[];for(let u of e.matchAll(fs)){hh(u[2],m=>(n.add(m),m));for(let m of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(m[1])}let i=e.replace(fs,"").replace(ol," "),s=u=>new RegExp(`(^|[^${uh}])${u.replace(/[-]/g,"\\-")}($|[^${uh}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(h=>u.includes(h))||s(u))continue;let m;do m="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(m));c.add(m),l.set(u,m),a[m]=u}let p=u=>l.get(u)??u;return{html:e.replace(ol,(u,m,h,f)=>`${m}${h}${f.split(/(\s+)/).map(p).join("")}${h}`).replace(fs,(u,m,h,f)=>m+hh(h,p)+f),map:a}}function fh(e){return e.replace(fs,(t,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}var Kg={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Yg=["wrapper","profile","memberlist_row","mini_profile","post_row"],xo="Can't go here.";function gs(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function nl(e,t){if(e.fields&&!Yg.includes(t))return`${xo} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${xo} This piece only works in the page frame.`;let o=e.fits.find(r=>r!==t)??e.fits[0],n=o?Kg[o]:void 0;return n?`${xo} This piece shows ${n}.`:`${xo} This spot does not take this piece.`}var bs=class extends Error{},ae=e=>{throw new bs(e)};function ut(e){let t=e.entry;return typeof t=="string"?ao[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function yh(e,t,o){let n=structuredClone(e),r=[],i=new Set;try{ll(n,t,Ut(n,o),r,i)}catch(a){if(a instanceof bs||Dc(a))return{ok:!1,reason:a.message};throw a}let s=$i(n,o,i);return s.length?{ok:!1,reason:s[0]}:{ok:!0,spec:n,notes:r}}function gh(e,t,o){let n=/^slot:([^/]+)\/([\w-]+)$/.exec(o);if(!n)return null;let r=t.parts[n[1]]?.section;return r&&e.parts[r]?.part===n[1]?{section:r,slot:n[2]}:null}function rl(e,t,o){let n=o(e.layout?.boxes[t]?.pieces??[]);Er(e,t,n.length?{pieces:n}:null)}function dt(e,t,o,n){let r=e.parts[t.section],i=r&&o.parts[r.part]?.slots[t.slot];if(!r||!i)return ae(`There is no spot "${t.slot}" here`);let s=Vo(t.section,i.template);return n.add(s),{spec:e,ref:t,pick:r,def:i,a:structuredClone(pn(e,t.section,i,t.slot)),component:s,lib:o}}function pt(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,r)=>jo(n.cell,r.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;Er(e.spec,jt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(uo(e.def))?null:t)}function sl(e){e.a.grid||(e.a.lined&&ae("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=Ar(e.a,e.def))}var xh=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),al=(e,t)=>e.section===t.section&&e.slot===t.slot;function no(e,t){let o=e.a.pieces.findIndex(r=>r.id===t);if(o<0)return ae("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function bh(e){return e.filter(o=>!o.hidden&&!o.phone?.hide).map((o,n)=>({p:o,k:o.phone?.order??n,i:n})).sort((o,n)=>o.k-n.k||o.i-n.i).map(o=>o.p)}function wh(e,t){let o=t.every((n,r)=>n===e.filter(i=>!i.hidden&&!i.phone?.hide)[r]);for(let n=0;n<e.length;n++){let r=e[n],i=t.indexOf(r),s={...r.phone?.hide?{hide:!0}:{},...!o&&i>=0?{order:i}:{}},a={...r};s.hide||s.order!==void 0?a.phone=s:delete a.phone,e[n]=a;let l=t.indexOf(r);l>=0&&(t[l]=a)}}function vh(e,t){let o=no(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:r,layer:i,phone:s,...a}=o.piece;return s?.hide?{...a,phone:{hide:!0}}:a}function il(e,t,o){e.a.pieces.some(a=>a.id===t.id)&&ae(`${ut(t)} is already in this spot`);let n=Ve(t.id)?Zg(e,t.id.slice(3)):Jg(e.lib,e.def,t);if(n&&ae(n),o.kind==="insert"){e.a.grid&&ae("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(p=>!p.hidden),l=Math.max(0,Math.min(a.length,Math.round(o.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}sl(e);let r=wi(o.cell,e.a.grid.cols),i=o.cell;if(!r||r.c!==i.c||r.w!==i.w||r.r!==i.r||r.h!==i.h||r.r+r.h-1>Ye)return ae("That place is outside the grid");let s=Sh(e.a.pieces,r);e.a.pieces.push({...t,cell:r,...s?{layer:s}:{}})}function Zg(e,t){let o=oa(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return o?o.startsWith("cannot go in")?nl({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):o.startsWith("stays in")?`${xo} It stays with the rest of its template.`:o==="cannot move inside itself"?`${xo} That spot is inside it.`:o.startsWith("is read by a script")?`${xo} The skin's script looks for it where it is.`:`${xo} This part stays where it is.`:null}function Jg(e,t,o){if(!ta(e,t,o))return null;let n=Wt(t,o),r=n?e.scope?.[n]:void 0;return r?nl(gs(r),t.template):`${xo} This spot does not take ${ut(o)}.`}function kh(e,t){return(St(e.spec,e.lib).get(e.component)??[]).flatMap(n=>n.arrangement.pieces.filter(r=>!(t&&al(n,t.slot)&&r.id===t.id)))}function Qg(e,t,o,n,r){let i=ot(e.entry),s=Wt(t.def,e),{block:a,...l}=e,c=o.def.blocks[i]?l:{...l,...s?{block:s}:{}};Wt(o.def,c)!==s&&c.settings&&(delete c.settings,r.push(`${ut(c)} takes this spot's look, so its settings start fresh`));let p=kh(o,{slot:n,id:n.id});if(p.some(d=>d.id===c.id)){let d=je(c.entry)?Li(p,i):Ci(p);if(!d)return ae(`This part of the skin has ${ut(c)} as many times as it can`);c.id=d}return c}function e1(e,t){let o=e.grid.cols,n=e.pieces.filter(i=>!i.hidden&&i.cell).map(i=>i.cell),r={...t,c:t.c+t.w};return r.c+r.w-1<=o&&!n.some(i=>cn(i,r))?r:{...t,r:Math.min(Ye-t.h+1,xh(e.pieces)+1)}}function Sh(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&cn(n.cell,t));return o.length?Math.min(Vn,Math.max(...o.map(n=>n.layer??0))+1):0}function t1(e,t,o,n,r){let i=Math.floor(t/e),s=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-s+1:i,p={c:s,w:c,r:o,h:1};return n&&(p.x=n),r&&(p.y=r),s+=c,p})}function ll(e,t,o,n,r){switch(t.t){case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return Nc(e,t,o,n);case"drop":{let i=dt(e,t.piece,o,r),s=al(t.piece,t.target.slot),a=s?i:dt(e,t.target.slot,o,r),l=vh(i,t.piece.id),c=s||Ve(l.id)?l:Qg(l,i,a,t.piece,n);il(a,c,t.target),pt(i),s||pt(a);return}case"add":{let i=dt(e,t.target.slot,o,r),s=structuredClone(t.entry);je(s)||(s.kind==="link"?lo(s.label)&&Dn(s.href):s.kind==="fact"?lo(s.label)&&Number.isInteger(s.field)&&s.field>0:Hn(s.text))||ae("That piece needs its words checked");let a=St(e,o).get(i.component)??[],l=ot(s),c=je(s)?Li(un(a),l):Ci(un(a));if(!c)return ae(`This part of the skin has ${ut({entry:s})} as many times as it can`);let p=i.def.blocks[l]?void 0:t.block??a.map(u=>u.def.blocks[l]).find(u=>u);il(i,{id:c,entry:s,...p?{block:p}:{}},t.target),pt(i);return}case"copy":{let i=dt(e,t.piece,o,r),s=no(i,t.piece.id);s.list!=="pieces"&&ae("Show it first");let a=Wt(i.def,s.piece);a&&o.scope?.[a]?.copyable===!1&&ae(`${ut(s.piece)} holds a spot of its own, so it can't be copied`);let l=kh(i),c=je(s.piece.entry)?Li(l,ot(s.piece.entry)):Ci(l);if(!c)return ae(`This part of the skin has ${ut(s.piece)} as many times as it can`);let{cell:p,layer:d,hidden:u,...m}=structuredClone(s.piece),h={...m,id:c};if(i.a.grid&&p){let f=e1(i.a,p),L=Sh(i.a.pieces,f);i.a.pieces.push({...h,cell:f,...L?{layer:L}:{}})}else i.a.pieces.splice(s.i+1,0,h);n.push(`${ut(h)} copied`),pt(i);return}case"resize":{let i=dt(e,t.piece,o,r);sl(i);let s=no(i,t.piece.id);s.list!=="pieces"&&ae("Show it first");let a=s.piece.cell,l={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(l.c<1||l.r<1)&&ae("It does not fit there"),(l.w<1||l.h<1||l.c+l.w-1>i.a.grid.cols||l.r+l.h-1>Ye)&&ae("It does not fit there"),s.piece.cell=l,pt(i);return}case"align":{let i=dt(e,t.piece,o,r);sl(i);let s=no(i,t.piece.id);s.list!=="pieces"&&ae("Show it first");let a={...s.piece.cell};for(let l of["x","y"]){if(!(l in t))continue;let c=t[l];c===void 0?delete a[l]:Jt.includes(c)?a[l]=c:ae("Unknown line-up")}s.piece.cell=a,pt(i);return}case"remove":{let i=dt(e,t.piece,o,r);if(Ve(t.piece.id)){let s=no(i,t.piece.id);i.a.pieces[s.i]={...s.piece,hidden:!0}}else vh(i,t.piece.id);pt(i);return}case"dropEl":{if(!o.elements)return ae("This library cannot move elements");let i=na(e,t.el),s=i&&gh(e,o,i.key);if(s)return ll(e,{t:"drop",piece:{...s,id:`el:${t.el}`},target:t.target},o,n,r);i&&rl(e,i.key,l=>l.filter(c=>c.id!==`el:${t.el}`));let a=dt(e,t.target.slot,o,r);il(a,{id:`el:${t.el}`,entry:Lr},t.target),pt(a);return}case"hideEl":case"showEl":{let i=na(e,t.el),s=i&&gh(e,o,i.key);if(s)return ll(e,{t:t.t==="hideEl"?"hide":"show",piece:{...s,id:`el:${t.el}`}},o,n,r);let a=`el:${t.el}`;if(t.t==="showEl"){if(!i)return ae("It shows already");rl(e,i.key,c=>c.filter(p=>p.id!==a));return}if(i)return ae("It is hidden already");if(!o.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return ae("This part stays where it is");let l=t.el.replace(/\.\d+$/,"");if(l===t.el)return ae("Hide the whole piece instead");rl(e,`el:${l}`,c=>[...c,{id:a,entry:Lr,hidden:!0}]);return}case"hide":case"show":{let i=dt(e,t.piece,o,r),s=no(i,t.piece.id);if(s.list==="held"==(t.t==="hide"))return ae(t.t==="hide"?"It is hidden already":"It shows already");let a={...s.piece};t.t==="hide"?a.hidden=!0:(delete a.hidden,i.a.grid&&(!a.cell||a.cell.c+a.cell.w-1>i.a.grid.cols)&&(a.cell={c:1,w:i.a.grid.cols,r:Math.min(Ye,xh(i.a.pieces)+1),h:1})),i.a.pieces[s.i]=a,pt(i);return}case"layer":{let i=dt(e,t.piece,o,r);if(!i.a.grid)return ae("Only pieces placed freely stack");let s=no(i,t.piece.id);s.list!=="pieces"&&ae("Show it first");let a=s.piece.layer??0,l=i.a.pieces.filter(d=>d!==s.piece&&!d.hidden).map(d=>d.layer??0),c={front:Math.max(a,...l.map(d=>d+1)),back:Math.min(a,...l.map(d=>d-1)),forward:a+1,backward:a-1}[t.to],p=Math.max(-Vn,Math.min(Vn,c));if(p===a)return ae(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");s.piece.layer=p,pt(i);return}case"phoneHide":{let i=dt(e,t.piece,o,r),s=no(i,t.piece.id);if(s.list==="held")return ae("It is hidden everywhere already");if(!!s.piece.phone?.hide===t.hide)return ae(t.hide?"It is hidden on phones already":"It shows on phones already");let a={...s.piece};t.hide?a.phone={hide:!0}:delete a.phone,i.a.pieces[s.i]=a,wh(i.a.pieces,bh(i.a.pieces)),pt(i);return}case"phoneOrder":{let i=dt(e,t.piece,o,r),s=no(i,t.piece.id);if(s.list==="held"||s.piece.phone?.hide)return ae("It does not show on phones");let a=bh(i.a.pieces),l=a.indexOf(s.piece),c=t.dir==="up"?l-1:l+1;if(c<0||c>=a.length)return ae(t.dir==="up"?"It is first on phones already":"It is last on phones already");[a[l],a[c]]=[a[c],a[l]],wh(i.a.pieces,a),pt(i);return}case"freeUp":{let i=dt(e,t.slot,o,r);if(i.a.grid)return ae("This spot already places pieces freely");let{lined:s,...a}=i.a;i.a=Ar(a,i.def),pt(i);return}case"lineUp":{let i=dt(e,t.slot,o,r);if(!i.a.grid&&i.a.lined)return ae("This spot already keeps its pieces in a line");let s=({cell:l,layer:c,...p})=>p,a=i.a.pieces.filter(l=>!l.hidden);i.a.grid&&a.sort((l,c)=>jo(l.cell,c.cell)),i.a={pieces:[...a.map(s),...i.a.pieces.filter(l=>l.hidden).map(s)],lined:!0},pt(i);return}case"finer":{let i=dt(e,t.slot,o,r);if(!i.a.grid)return ae("Turn on Place freely first");if(i.a.grid.cols*2>Vt)return ae("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let s of i.a.pieces)s.cell&&(s.cell={...s.cell,c:s.cell.c*2-1,w:s.cell.w*2});pt(i);return}case"split":{let i=dt(e,t.piece,o,r),s=no(i,t.piece.id);s.list!=="pieces"&&ae("Show it first");let a=ot(s.piece.entry),l=mi[a];if(!l)return ae(`${ut(s.piece)} does not split`);let c=St(e,o).get(i.component)??[],p=new Set(un(c).map(u=>u.id)),d=l.filter(u=>i.def.kinds.includes(u)&&!p.has(u));if(d.length||ae("Nothing to split into here"),i.a.grid){let u=s.piece.cell;u.w<d.length&&ae(`Make it at least ${d.length} columns wide first`);let m=t1(d.length,u.w,u.r,"start").map(h=>({...h,c:h.c+u.c-1,h:u.h}));i.a.pieces.splice(s.i,1,...d.map((h,f)=>({id:h,entry:h,cell:m[f]})))}else i.a.pieces.splice(s.i,1,...d.map(u=>({id:u,entry:u})));pt(i);return}case"settings":{let i=dt(e,t.piece,o,r),s=no(i,t.piece.id);je(s.piece.entry)||ae("Edit this piece's words instead");let a=t.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete s.piece.settings;else{a.hide&&!a.hide.every(c=>/^\w+$/.test(c))&&ae("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([c,p])=>/^\w+$/.test(c)&&lo(p))&&ae("A label needs 1 to 40 characters, with no < or >");let l={};a.hide?.length&&(l.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(l.labels={...a.labels}),s.piece.settings=l}pt(i);return}case"box":{let i=dt(e,t.slot,o,r);if(!i.a.grid)return ae("Turn on Place freely first");let s={...i.a.grid},a=t.box,l=(c,p,d)=>c===void 0||Number.isInteger(c)&&c>=p&&c<=d;if((!l(a.cols,1,Vt)||!l(a.rows,1,Ye)||!l(a.gapX,0,jn)||!l(a.gapY,0,jn)||!l(a.rowMin,0,gi))&&ae("That setting is out of range"),a.rows!==void 0&&(s.rows=a.rows),"rows"in a&&a.rows===void 0&&delete s.rows,a.gapX!==void 0&&(s.gapX=a.gapX),a.gapY!==void 0&&(s.gapY=a.gapY),a.rowMin!==void 0&&(s.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==s.cols){let c=s.cols,p=a.cols,d=u=>{let m=Math.min(p,Math.floor((u.c-1)*p/c)+1),h=Math.max(1,Math.min(p-m+1,Math.round(u.w*p/c)));return{...u,c:m,w:h}};s.cols=p;for(let u of i.a.pieces)u.cell&&(u.cell=d(u.cell))}i.a.grid=s,pt(i);return}case"reset":{let i=dt(e,t.slot,o,r),s=(St(e,o).get(i.component)??[]).filter(u=>!al(u,t.slot)),a=new Map;for(let u of St(e,o).get(i.component)??[])for(let m of u.def.default)a.set(m,(a.get(m)??0)+1);let l=new Map;for(let u of un(s))je(u.entry)&&l.set(u.id,(l.get(u.id)??0)+1);let c=uo(i.def),p=u=>(l.get(u.id)??0)<Math.max(1,a.get(u.id)??0),d=c.pieces.filter(u=>!p(u));for(let u of d)n.push(`${ut(u)} stays where you put it`);i.a={...c,pieces:c.pieces.filter(p)},pt(i);return}}}var Ch=/image|portrait|avatar|picture|photo/,o1={start:"Start",center:"Middle",end:"End"},cr=null,de=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n};function ro(e,t,o=!1){let n=de("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function Lh(e,t,o,n,r={}){let i=de("div",{class:"tune-slot"});e.append(i);let s="id"in t?t.id:null,a=()=>{i.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let p={section:t.section,slot:t.slot},d=pn(o.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,m=r.label??c.label;i.classList.toggle("tune-grid",!!d.grid);let h=(b,_,N)=>{let W=o.dispatch(b);if(!W.ok){let F=_.querySelector(":scope > .tune-slot-error");F||_.append(F=de("p",{class:"tune-note tune-slot-error",role:"alert"})),F.textContent=W.reason;return}N&&(cr=`${u}/${N}`),i.isConnected&&a()};i.append(de("p",{class:"tune-slot-title"},`${m}: ${d.grid?"pieces placed freely":"pieces in order"}`));let f=de("div",{class:"tune-row tune-slot-free"}),L=de("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(L.checked=!!d.grid,L.addEventListener("change",()=>h(L.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},f)),f.append(L,de("label",{for:L.id},"Place freely")),d.grid&&d.grid.cols*2<=Vt){let b=ro("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);b.addEventListener("click",()=>h({t:"finer",slot:p},f)),f.append(b)}i.append(f),!d.grid&&!d.lined&&i.append(de("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let v=de("ol",{class:"tune-slot-list"}),k=po(d),w=Eo(d);if((!s||!k.some(b=>b.id===s))&&(s=k[0]?.id??null),k.forEach((b,_)=>{let N={...p,id:b.id},W=ut(b),F=de("li",{tabindex:"0","data-piece":b.id,"aria-label":W});"id"in t&&b.id===t.id&&F.classList.add("tune-slot-focus"),F.append(de("span",{class:"tune-slot-name"},W));let U=de("div",{class:"tune-piece-tools"});if(d.grid){if(b.id!==s){let re=ro("Place",`Place ${W}`);re.addEventListener("click",()=>{s=b.id,cr=`${u}/${b.id}`,a()}),U.append(re)}}else{let re=ro("\u2191",`Move ${W} up`,_===0),ce=ro("\u2193",`Move ${W} down`,_===k.length-1);re.addEventListener("click",()=>h({t:"drop",piece:N,target:{kind:"insert",slot:p,index:_-1}},F)),ce.addEventListener("click",()=>h({t:"drop",piece:N,target:{kind:"insert",slot:p,index:_+1}},F)),U.append(re,ce)}let Y=ro("Hide",`Hide ${W}`);Y.addEventListener("click",()=>h({t:"hide",piece:N},F));let he=ro("Take out",`Take out ${W}`);if(he.addEventListener("click",()=>h({t:"remove",piece:N},F)),U.append(Y,he),F.append(U),F.addEventListener("keydown",re=>{if(re.target!==F)return;let ce=b.cell,ze=null;if(!d.grid)re.key==="ArrowUp"&&_>0&&(ze={t:"drop",piece:N,target:{kind:"insert",slot:p,index:_-1}}),re.key==="ArrowDown"&&_<k.length-1&&(ze={t:"drop",piece:N,target:{kind:"insert",slot:p,index:_+1}});else if(ce){let Le={ArrowLeft:{c:ce.c-1},ArrowRight:{c:ce.c+1},ArrowUp:{r:ce.r-1},ArrowDown:{r:ce.r+1}}[re.key];Le&&(ze={t:"drop",piece:N,target:{kind:"cell",slot:p,cell:{...ce,...Le}}})}ze&&(re.preventDefault(),h(ze,F,b.id))}),d.grid&&b.cell&&b.id===s){F.append(n1(N,b.cell,d.grid.cols,h));let re=de("div",{class:"tune-row tune-slot-layer"},de("span",{},`Layer ${b.layer??0}`));for(let[Le,M]of[["forward","Bring forward"],["backward","Send back"]]){let B=ro(M,`${M}: ${W}`);B.addEventListener("click",()=>h({t:"layer",piece:N,to:Le},re,N.id)),re.append(B)}F.append(re);let ce=ot(b.entry),ze=k.filter(Le=>Le!==b&&Le.cell&&cn(Le.cell,b.cell)).map(Le=>ot(Le.entry));if(Ch.test(ce)?null:ze.some(Le=>Ch.test(Le))?b:null){let Le=de("div",{class:"tune-slot-advice",role:"note"},de("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),M=c.blocks[ce]?`${c.blocks[ce]}@0`:null;if(M&&r.shade){let B=r.shaded?.(M)??!1,J=ro(B?"Shade added":"Add a shade behind the words","Add a shade behind the words",B);J.addEventListener("click",()=>{r.shade(M),cr=`${u}/${b.id}`,a()}),Le.append(J)}F.append(Le)}}let ge=typeof b.entry=="string"?r.facts?.[ot(b.entry)]:void 0;ge&&F.append(r1(N,b.settings??{},ge,h)),v.append(F)}),i.append(v),k.length||i.append(de("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),w.length){let b=de("div",{class:"tune-slot-held"},de("p",{class:"tune-slot-title"},"Hidden")),_=de("ul",{class:"tune-slot-list"});for(let N of w){let W={...p,id:N.id},F=ut(N),U=de("li",{tabindex:"0","data-piece":N.id,"aria-label":`${F}, hidden. Press Enter to show it.`}),Y=()=>h({t:"show",piece:W},U,N.id),he=ro("Show",`Show ${F}`);he.addEventListener("click",Y),U.addEventListener("keydown",ge=>{ge.key==="Enter"&&ge.target===U&&(ge.preventDefault(),Y())}),U.append(de("span",{class:"tune-slot-name"},F),de("div",{class:"tune-piece-tools"},he)),_.append(U)}b.append(_),i.append(b)}if(o.spec().layout?.boxes[jt(l.part,t.slot)]){let b=de("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),_=de("div",{},b);b.addEventListener("click",()=>h({t:"reset",slot:p},_)),i.append(_)}if(cr?.startsWith(`${u}/`)){let b=cr.slice(u.length+1);cr=null,[...i.querySelectorAll("li[data-piece]")].find(_=>_.dataset.piece===b)?.focus()}};a()}function n1(e,t,o,n){let r=de("div",{class:"tune-cell"}),i={section:e.section,slot:e.slot},s=l=>({t:"drop",piece:e,target:{kind:"cell",slot:i,cell:{...t,...l}}}),a=[["Column",t.c,1,o-t.w+1,l=>s({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>s({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,p,d,u]of a){let m=de("div",{class:"tune-row tune-stepper"},de("span",{},l)),h=ro("\u2212",`${l} down`,c<=p),f=ro("+",`${l} up`,c>=d);h.addEventListener("click",()=>n(u(c-1),m,e.id)),f.addEventListener("click",()=>n(u(c+1),m,e.id)),m.append(h,de("output",{"aria-label":l},String(c)),f),r.append(m)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=de("div",{class:"tune-row"}),d=de("select",{"aria-label":c});d.append(de("option",{value:""},"Fill its cells"),...Jt.map(u=>de("option",{value:u},o1[u]))),d.value=t[l]??"",d.addEventListener("change",()=>n({t:"align",piece:e,[l]:d.value||void 0},p,e.id)),p.append(de("label",{},c),d),r.append(p)}return r}function r1(e,t,o,n){let r=de("details",{class:"tune-slot-piece"},de("summary",{},"Which facts show, and their words")),i=s=>{let a=structuredClone(t);s(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:e,settings:a.hide||a.labels?a:null},r)};for(let s of o){let a=de("div",{class:"tune-slot-fact"}),l=de("input",{type:"checkbox","aria-label":`Show ${s.label}`});l.checked=!t.hide?.includes(s.role),l.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(l.checked?p.delete(s.role):p.add(s.role),o.every(d=>p.has(d.role))){l.checked=!0;let d=r.querySelector(":scope > .tune-slot-error");d||r.append(d=de("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}i(d=>d.hide=o.map(u=>u.role).filter(u=>p.has(u)))});let c=de("input",{type:"text",maxlength:"40",placeholder:s.label,"aria-label":`Words for ${s.label}`});c.value=t.labels?.[s.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();i(d=>{let u={...d.labels??{}};p&&p!==s.label?u[s.role]=p:delete u[s.role],d.labels=u})}),a.append(l,c),r.append(a)}return r.append(de("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}var Ie=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n},i1=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function cl(e,t){let o=Ei(e,t);return o?.cls?i1(o.cls.split(/\s+/)[0]):o?.tag?`${o.tag} element`:"Element"}var en=(e,t)=>Ve(t.id)?cl(e,t.id.slice(3)):ut(t);function dl(e,t,o,n){let r=Ie("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(r);let i=()=>{r.replaceChildren();let s=St(o.spec(),n).get(t)??[],a=o.selected(),l=(d,u)=>{let m=o.dispatch(d);if(!m.ok){u.append(Ie("p",{class:"tune-note tune-slot-error",role:"alert"},m.reason));return}i()},c=new Set;for(let{section:d,slot:u,def:m,arrangement:h}of s){c.add(m.template);let f=Ie("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Ie("span",{class:"tune-layers-label"},m.label)),L=Ie("ul",{role:"group"});if(f.append(L),o.phone){let k=m.kinds.filter(w=>!Zt.includes(w));if(k.length){let w=Ie("select",{class:"tune-layers-add","aria-label":`Add a piece to ${m.label}`},Ie("option",{value:""},"Add a piece\u2026"),...k.map(b=>Ie("option",{value:b},ut({entry:b}))));w.addEventListener("change",()=>{let b=w.value;if(!b)return;let _=po(h),N=h.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:h.grid.cols,r:Math.min(Ye,_.reduce((W,F)=>Math.max(W,F.cell?F.cell.r+F.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:_.length};l({t:"add",entry:b,target:N},f)}),f.insertBefore(w,L)}}let v=po(h);h.grid&&v.sort((k,w)=>jo(k.cell,w.cell));for(let k of v){let w={section:d,slot:u,id:k.id},b=`${d}/${u}/${k.id}`,_=Ie("li",{role:"treeitem",class:"tune-layers-row","data-piece":b});a===b&&_.setAttribute("aria-selected","true");let N=Ie("button",{type:"button",class:"tune-link"},en(n,k));N.addEventListener("click",()=>o.select(w));let W=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${en(n,k)}`},"Hide");if(W.addEventListener("click",()=>l(Ve(k.id)?{t:"hideEl",el:k.id.slice(3)}:{t:"hide",piece:w},_)),_.append(N,W),!Ve(k.id)){let F=en(n,k),U=!!k.phone?.hide,Y=Ie("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(U),"aria-label":`${U?"Show":"Hide"} ${F} on phones`},U?"Show on phones":"Hide on phones");if(Y.addEventListener("click",()=>l({t:"phoneHide",piece:w,hide:!U},_)),_.append(Y),!U){let he=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${F} up on phones`},"Phone \u2191");he.addEventListener("click",()=>l({t:"phoneOrder",piece:w,dir:"up"},_));let ge=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${F} down on phones`},"Phone \u2193");ge.addEventListener("click",()=>l({t:"phoneOrder",piece:w,dir:"down"},_)),_.append(he,ge)}if(o.phone&&(je(k.entry)||co.test(k.id))){let he=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${F}`},"Copy");he.addEventListener("click",()=>l({t:"copy",piece:w},_)),_.append(he)}}if(h.grid&&!o.phone){let F=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${en(n,k)} forward`},"\u2191");F.addEventListener("click",()=>l({t:"layer",piece:w,to:"forward"},_));let U=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${en(n,k)} back`},"\u2193");U.addEventListener("click",()=>l({t:"layer",piece:w,to:"backward"},_)),_.append(F,U)}if($r.test(k.id)||co.test(k.id)){let F=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${en(n,k)}`},"Delete");F.addEventListener("click",()=>l({t:"remove",piece:w},_)),_.append(F)}L.append(_)}for(let k of Eo(h)){let w={section:d,slot:u,id:k.id},b=Ie("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${k.id}`}),_=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${en(n,k)}`},"Show");_.addEventListener("click",()=>l(Ve(k.id)?{t:"showEl",el:k.id.slice(3)}:{t:"show",piece:w},b)),b.append(Ie("span",{},`${en(n,k)} (hidden)`),_),L.append(b)}r.append(f)}let p=[];for(let[d,u]of Object.entries(o.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let m of Eo(u)){let h=Ei(n,m.id.slice(3));h&&h.fits.some(f=>c.has(f))&&p.push(m.id.slice(3))}if(p.length){let d=Ie("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Ie("span",{class:"tune-layers-label"},"Hidden parts")),u=Ie("ul",{role:"group"});for(let m of p){let h=Ie("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":m}),f=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${cl(n,m)}`},"Show");f.addEventListener("click",()=>l({t:"showEl",el:m},h)),h.append(Ie("span",{},`${cl(n,m)} (hidden)`),f),u.append(h)}d.append(u),r.append(d)}};return i(),e.append(Ie("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:i}}var ws="The layout's own",Et=e=>`${e} px`,tn=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,vs=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],ys=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],pl=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function $h(e,t){l1();let{el:o,row:n}=e,{now:r,set:i}=t,s=(M,B,J,xe,ke,Pe,kt,Se,Fe,ee=!1)=>{let se=Math.min(Pe,Math.max(ke,Math.round(xe/kt)*kt)),We=n(M,B,e.slider(ke,Pe,kt,J??se,Se,mt=>{We.classList.remove("tune-unset"),i(Dt=>Fe(Dt,mt))}));if(ee&&We.querySelectorAll("wa-slider, input").forEach(mt=>mt.disabled=!0),J===void 0)We.classList.add("tune-unset");else if(!ee){let mt=o("button",{type:"button",class:"tune-link"},"Use the layout's own");mt.addEventListener("click",()=>i(Dt=>Fe(Dt,void 0),!0)),We.append(mt)}return We},a=(M,B,J,xe)=>n(M,B,e.checkbox(J,xe)),l=e.group("Fill",!1);e.color("Fill color",r.fill?.color,"",(M,B)=>M.fill=tn({...M.fill,color:B}));let c=r.fill?.layers??[],p=(M,B)=>M.fill=tn({...M.fill,layers:B.length?B:void 0});if(c.forEach((M,B)=>{let J=o("div",{class:"tune-layer-head"});J.append(o("strong",{},`Layer ${B+1}: ${M.kind==="gradient"?"gradient":"picture"}`));let xe=ee=>()=>i(se=>{let We=[...se.fill?.layers??[]],[mt]=We.splice(B,1);We.splice(ee,0,mt),p(se,We)},!0);for(let[ee,se,We]of[["Up",B-1,B===0],["Down",B+1,B===c.length-1]]){let mt=o("button",{type:"button",class:"tune-link"},ee);mt.disabled=We,mt.addEventListener("click",xe(se)),J.append(mt)}let ke=o("button",{type:"button",class:"tune-link"},"Remove");ke.addEventListener("click",()=>i(ee=>p(ee,(ee.fill?.layers??[]).filter((se,We)=>We!==B)),!0)),J.append(ke),l.append(J);let Pe=(ee,se=!1)=>i(We=>ee(We.fill.layers[B]),se);if(M.kind==="gradient"){e.gradient(l,M.gradient,(ee,se)=>Pe(We=>We.kind==="gradient"&&ee(We.gradient),se));return}let kt=o("input",{type:"url",class:"tune-text",placeholder:"https://",value:M.url,"aria-label":"Picture address"}),Se=o("p",{class:"tune-note"});kt.addEventListener("change",()=>{let ee=kt.value.trim();Se.textContent=Zs(ee)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",Zs(ee)&&Pe(se=>se.kind==="image"&&(se.url=ee))}),n(l,"Picture address",kt).append(Se);let Fe=typeof M.size=="string"?M.size:"pct";n(l,"Picture size",e.select([...Object.entries(Mc).map(([ee,se])=>({value:ee,label:se})),{value:"pct",label:"A size I pick"}],Fe,ee=>Pe(se=>se.kind==="image"&&(se.size=ee==="pct"?{pct:100}:ee),!0))),typeof M.size!="string"&&n(l,"Size",e.slider(10,400,5,M.size.pct,ee=>`${ee} %`,ee=>Pe(se=>se.kind==="image"&&(se.size={pct:ee})))),n(l,"Across",e.slider(0,100,1,M.x,ee=>`${ee} %`,ee=>Pe(se=>se.kind==="image"&&(se.x=ee)))),n(l,"Down",e.slider(0,100,1,M.y,ee=>`${ee} %`,ee=>Pe(se=>se.kind==="image"&&(se.y=ee)))),n(l,"Repeat",e.select(Object.entries(Tc).map(([ee,se])=>({value:ee,label:se})),M.repeat,ee=>Pe(se=>se.kind==="image"&&(se.repeat=ee)))),n(l,"Stays put while scrolling",e.checkbox(!!M.fixed,ee=>Pe(se=>se.kind==="image"&&(ee?se.fixed=!0:delete se.fixed)))),n(l,"Picture strength",e.slider(0,100,5,Math.round((M.strength??1)*100),ee=>`${ee} %`,ee=>Pe(se=>se.kind==="image"&&(ee>=100?delete se.strength:se.strength=ee/100))))}),c.length<$c){let M=o("div",{class:"tune-actions"}),B=(xe,ke)=>{let Pe=o("button",{type:"button",class:"pv-btn"},xe);Pe.addEventListener("click",()=>i(kt=>p(kt,[...kt.fill?.layers??[],ke()]),!0)),M.append(Pe)},J=t.roles;B("Add a gradient",()=>({kind:"gradient",gradient:{from:J.accent,to:J.surface,angle:135,shape:"linear",stops:[{color:J.accent,at:0},{color:J.surface,at:100}]}})),B("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),l.append(M),l.append(o("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=r.borders,m=!vs.some(([M])=>u?.[M])&&!t.memo.has(`split:border:${t.id}`),h=(M,B)=>{let J=u?.[M];n(d,B,e.select([{value:"",label:ws},...Object.entries(Xs).map(([xe,ke])=>({value:xe,label:ke}))],J?J.width===0?"none":J.style:"",xe=>i(ke=>{let Pe={...ke.borders};xe?Pe[M]=xe==="none"?{width:0,style:"none",color:"border"}:{width:Pe[M]?.width||2,style:xe,color:Pe[M]?.color??"border"}:delete Pe[M],ke.borders=tn(Pe)},!0))),J&&J.width>0&&(n(d,`${B} width`,e.slider(1,Lc,1,J.width,Et,xe=>i(ke=>ke.borders[M].width=xe))),e.color(`${B} color`,J.color,t.roles.border,(xe,ke)=>xe.borders[M].color=ke??"border"))};if(a(d,"Same on every side",m,M=>i(B=>{M?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let J=B.borders;if(J)if(M){let xe=J.all??vs.map(([ke])=>J[ke]).find(Boolean);B.borders=xe?{all:xe}:void 0}else J.all&&(B.borders=Object.fromEntries(vs.map(([xe])=>[xe,{...J.all}])))},!0)),m)h("all","Border");else for(let[M,B]of vs)h(M,`${B} border`);let f=r.outline;n(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(Xs).filter(([M])=>M!=="none").map(([M,B])=>({value:M,label:B}))],f?.style??"",M=>i(B=>B.outline=M?{width:B.outline?.width??2,style:M,color:B.outline?.color??"accent",offset:B.outline?.offset??2}:void 0,!0))),f&&(n(d,"Outline width",e.slider(0,10,1,f.width,Et,M=>i(B=>B.outline.width=M))),n(d,"Outline gap",e.slider(-10,20,1,f.offset,Et,M=>i(B=>B.outline.offset=M))),e.color("Outline color",f.color,t.roles.accent,(M,B)=>M.outline.color=B??"accent"));let L=e.group("Corners",!1),v=r.corners,k=!ys.some(([M])=>v?.[M]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);a(L,"Same on every corner",k,M=>i(B=>{if(M?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!B.corners)return;let J=B.corners??{},xe=J.all??ys.map(([ke])=>J[ke]).find(ke=>ke!==void 0)??t.seen.radius;B.corners=M?{all:xe}:Object.fromEntries(ys.map(([ke])=>[ke,J[ke]??xe]))},!0));let w=M=>(B,J)=>B.corners=tn({...B.corners,[M]:J});if(k)s(L,"Corners",v?.all,t.seen.radius,0,Js,1,Et,w("all"));else for(let[M,B]of ys)s(L,B,v?.[M],v?.all??t.seen.radius,0,Js,1,Et,w(M));let b=e.group("Shadow",!1),_=r.shadows;if(n(b,"Shadow",e.select([{value:"",label:ws},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],_===void 0?"":_.length?"own":"none",M=>i(B=>B.shadows=M===""?void 0:M==="none"?[]:B.shadows?.length?B.shadows:[Eh()],!0))),(_??[]).forEach((M,B)=>{let J=(Se,Fe=!1)=>i(ee=>Se(ee.shadows[B]),Fe),xe=o("div",{class:"tune-layer-head"});xe.append(o("strong",{},`Shadow ${B+1}`));let ke=o("button",{type:"button",class:"tune-link"},"Remove");ke.addEventListener("click",()=>i(Se=>Se.shadows=Se.shadows.filter((Fe,ee)=>ee!==B),!0)),xe.append(ke),b.append(xe);let Pe=n(b,"Where it falls",e.slider(0,359,1,M.angle,Se=>`${Se}\xB0`,Se=>{kt.set(Se),J(Fe=>Fe.angle=Se)})),kt=s1(o,M.angle,Se=>{let Fe=Pe.querySelector("input.tune-num");Fe&&(Fe.value=String(Se));let ee=Pe.querySelector("wa-slider");ee&&(ee.value=Se),J(se=>se.angle=Se)});Pe.prepend(kt.node),n(b,"Distance",e.slider(0,60,1,M.distance,Et,Se=>J(Fe=>Fe.distance=Se))),n(b,"Softness",e.slider(0,80,1,M.blur,Et,Se=>J(Fe=>Fe.blur=Se))),n(b,"Spread",e.slider(-20,40,1,M.spread,Et,Se=>J(Fe=>Fe.spread=Se))),n(b,"Strength",e.slider(0,100,1,Math.round(M.strength*100),Se=>`${Se} %`,Se=>J(Fe=>Fe.strength=Se/100))),e.color("Shadow color",M.color,"#000000",(Se,Fe)=>Se.shadows[B].color=Fe??{light:"#000000",dark:"#000000"}),n(b,"Inside the box",e.checkbox(!!M.inset,Se=>J(Fe=>Se?Fe.inset=!0:delete Fe.inset)))}),_?.length&&_.length<Ec){let M=o("button",{type:"button",class:"pv-btn"},"Add another shadow");M.addEventListener("click",()=>i(B=>B.shadows=[...B.shadows??[],Eh()],!0)),b.append(M)}let N=e.group("Spacing",!1),W=r.padding,F=!pl.some(([M])=>W?.[M]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);a(N,"Same room on every side",F,M=>i(B=>{if(M?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!B.padding)return;let J=B.padding??{};B.padding=M?{all:J.t??J.l??J.all??t.seen.padY}:{t:J.all??t.seen.padY,r:J.all??t.seen.padX,b:J.all??t.seen.padY,l:J.all??t.seen.padX}},!0));let U=M=>(B,J)=>B.padding=tn({...B.padding,[M]:J});if(F)s(N,"Room inside",W?.all,t.seen.padY,0,Ys,1,Et,U("all"));else for(let[M,B]of pl)s(N,`Room inside, ${B.toLowerCase()}`,W?.[M],M==="l"||M==="r"?t.seen.padX:t.seen.padY,0,Ys,1,Et,U(M));for(let[M,B]of pl)s(N,`Room outside, ${B.toLowerCase()}`,r.margin?.[M],0,0,Ac,1,Et,(J,xe)=>J.margin=tn({...J.margin,[M]:xe}));let Y=e.group("Size",!1),he=r.box,ge=M=>B=>{let J={...B.box};M(J),B.box=tn(J)},re=he?.w;n(Y,"Width",e.select([{value:"",label:ws},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],re===void 0?"":re==="auto"?"auto":"px"in re?"px":"pct",M=>i(ge(B=>B.w=M===""?void 0:M==="auto"?"auto":M==="px"?{px:Math.max(Lo[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),re&&re!=="auto"&&"px"in re&&n(Y,"Width in pixels",e.slider(Lo[0],kr,1,re.px,Et,M=>i(ge(B=>B.w={px:M})))),re&&re!=="auto"&&"pct"in re&&n(Y,"Share",e.slider(1,100,1,re.pct,M=>`${M} %`,M=>i(ge(B=>B.w={pct:M}))));let ce=he?.h,ze=e.select([{value:"",label:ws},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],ce===void 0?"":ce==="auto"?"auto":"px",M=>i(ge(B=>B.h=M===""?void 0:M==="auto"?"auto":{px:120}),!0));ze.disabled=t.guarded,n(Y,"Height",ze),ce&&ce!=="auto"&&!t.guarded&&n(Y,"Height in pixels",e.slider(1,kr,1,ce.px,Et,M=>i(ge(B=>B.h={px:M})))),s(Y,"Least height",he?.minH,0,0,kr,1,Et,(M,B)=>ge(J=>J.minH=B)(M)),s(Y,"Most width",he?.maxW,t.seen.width??600,Lo[0],kr,1,Et,(M,B)=>ge(J=>J.maxW=B)(M)),Y.append(o("p",{class:"tune-note"},"On phones nothing runs wider than the screen."));let bt=e.group("Effects",!1),Le=["blur","rotate"];for(let[M,B]of Object.entries(Rc)){let J=t.guarded&&Le.includes(M),xe=M==="brightness"||M==="contrast"||M==="saturate"?100:0;s(bt,B.label,r.effects?.[M],xe,B.min,B.max,1,ke=>`${ke} ${B.unit}`,(ke,Pe)=>ke.effects=tn({...ke.effects,[M]:Pe}),J)}return t.guarded&&bt.append(o("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),bt}var Eh=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function s1(e,t,o){let n=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),r=e("span",{class:"tune-dial-dot","aria-hidden":"true"});n.append(r);let i=t,s=l=>{i=(Math.round(l)%360+360)%360,n.setAttribute("aria-valuenow",String(i)),n.setAttribute("aria-valuetext",`${i} degrees`),r.style.transform=`rotate(${i}deg) translateX(14px)`};s(t);let a=l=>{let c=n.getBoundingClientRect();s(Math.atan2(l.clientY-(c.top+c.height/2),l.clientX-(c.left+c.width/2))*180/Math.PI),o(i)};return n.addEventListener("pointerdown",l=>{n.setPointerCapture(l.pointerId),a(l);let c=p=>a(p);n.addEventListener("pointermove",c),n.addEventListener("pointerup",()=>n.removeEventListener("pointermove",c),{once:!0})}),n.addEventListener("keydown",l=>{let c=l.shiftKey?15:5;if(l.key==="ArrowRight"||l.key==="ArrowUp")s(i+c);else if(l.key==="ArrowLeft"||l.key==="ArrowDown")s(i-c);else return;l.preventDefault(),o(i)}),{node:n,set:s}}var a1=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function l1(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=a1,document.head.append(e)}function xs(e){return e.split(/[:(]/)[0].trim()}var ul=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function c1(e,t,o){let n=ul(o);if(!n.length)return 0;let r=[ul(xs(t)),ul(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function Ah(e,t,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in e&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(e))if(!(s in n||s.startsWith("field_")))for(let l of t){let c=c1(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function Mh(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var d1={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Th(e,t){return Object.entries(e).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:d1[n.kind],field:r?Number(r[1]):t[o]??null}})}var ti=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Rh(e,t){let o=t.filter(i=>i.field!==null),n=t.filter(i=>i.field===null),r=i=>`<li><h3>${ti(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${ti(i.about)}</p>`:""}<p class="kind">${ti(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ti(e)}: field sheet</title>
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
<h1>${ti(e)}: field sheet</h1>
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
`}var Xt=4.5,_h=12,hl=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function ni(e,t){let o=e.tokens.themes[t];if(!o)return null;let n=e.tokens.panelOpacity[t];return{...o,panel:Uo(o.background,o.panel??o.surface,n.panel),card:Uo(o.background,o.card??o.surfaceAlt,n.card)}}function Oh(e){let t=[];for(let o of["light","dark"]){let n=ni(e,o);if(!n)continue;for(let[i,s]of hl){let a=nt(n[i],n[s]);a<Xt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${i} on ${s} is ${a.toFixed(2)}:1, needs ${Xt}:1`})}let r=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[o]:void 0;if(r){let i=qt(r);i.forEach((s,a)=>{let l=a===0?"start":a===i.length-1?"end":`color ${a+1}`,c=nt(n.text,s.color);c<Xt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${Xt}:1`.replace("  "," ")})})}for(let[i,s]of Object.entries(e.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=nt(a,n[l]);c<Xt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${i} color on ${l} is ${c.toFixed(2)}:1, needs ${Xt}:1`})}}for(let i of e.tokens.prefixes){let s=nt(i.color,n.surface);s<Xt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${i.label}" on surface is ${s.toFixed(2)}:1, needs ${Xt}:1`})}}return t.push(...p1(e)),t}function oi(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=ni(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??Uo(n.border,n.text,.5):n[t]??null}function ml(e,t,o,n){let r=e.tokens.elements?.[t];if(!r||r.hide||!e.tokens.themes[o])return null;let i=r.fill?.layers??[],s=i.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),a=i.some(d=>d.kind==="image");if(!r.color&&!r.fill?.color&&!s.length&&!r.textGradient)return null;let l=a?[]:s.length?s.flatMap(d=>qt(d).map(u=>u.color)):r.fill?.color?[oi(e,r.fill.color,o)]:[],c=l.length&&l.every(Boolean)?l:n?.behind?[n.behind]:[];if(!c.length)return null;if(r.textGradient){let d=qt(r.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(m=>nt(u.color,m)))})).sort((u,m)=>u.ratio-m.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=r.color?oi(e,r.color,o):n?.color||ni(e,o).text;return p?{ratio:Math.min(...c.map(d=>nt(p,d))),fg:p,bgs:c}:null}function p1(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let r=ml(e,n,o);r&&r.ratio<Xt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${Xt}:1`})}return t}function u1(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Ph(e){let t=u1(e);return t+1e-9<_h?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${_h}px`}]:[]}var zh=/^#[0-9a-f]{6}$/,h1=e=>zh.test(e);function ks(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),zh.test(t)?t:null}function Ih(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,r=(t&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function Ss(e,t,o){let n=r=>{let i=(r+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function m1(e,t=7){let o=Xn(e);return Array.from({length:t},(n,r)=>Ti({...o,l:92-77*r/(t-1)}))}function f1(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&h1(o)).slice(0,12):[]}catch{return[]}}var ht=(e,t={},o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},Cs=null;function _n(e){let t=ks(e.value)??"#000000",o=Ih(t),n=ht("div",{class:"cp"}),r=ht("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),i=ht("span",{class:"cp-chip","aria-hidden":"true"}),s=ht("span",{class:"cp-code"});r.append(i,s);let a=ht("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,n.append(r,a);let l=ht("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=ht("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let p=ht("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=ht("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=ht("div",{class:"cp-tools"});u.append(d);let m=window.EyeDropper;if(m){let F=ht("button",{type:"button",class:"cp-small"},"Pick from screen");F.addEventListener("click",()=>{new m().open().then(U=>{let Y=ks(U.sRGBHex);Y&&b(Y)}).catch(()=>{})}),u.append(F)}let h=ht("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),f=ht("div",{class:"cp-reuse"}),L=ht("p",{class:"cp-contrast","aria-live":"polite"}),v=ht("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,p,u,ht("p",{class:"cp-head"},"Lighter and darker"),h,f,L,v);let k=(F,U)=>{let Y=ht("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${U} ${F}`,"aria-label":`${U} ${F}`});return Y.style.background=F,F===t&&Y.setAttribute("aria-current","true"),Y.addEventListener("click",()=>b(F)),Y};function w(F=!1){i.style.background=t,s.textContent=t,r.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${Ss(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),F||(p.value=String(Math.round(o.h))),document.activeElement!==d&&(d.value=t),h.replaceChildren(...m1(t).map((Y,he)=>k(Y,he<3?"Lighter":he>3?"Darker":"Middle")));let U=e.against?.();if(U){let Y=nt(t,U.hex);L.textContent=`Against ${U.label}: ${Y.toFixed(1)} to 1. ${Y>=4.5?"Easy to read.":Y>=3?"Fine for big text only.":"Hard to read."}`,L.className=`cp-contrast ${Y>=4.5?"cp-ok":"cp-low"}`}else L.textContent=""}function b(F,U){t=F,o=U??Ih(F),w(!!U),e.onInput(t)}function _(){f.replaceChildren();let F=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",f1().map(U=>({label:"Mood color",hex:U}))]];for(let[U,Y]of F){let he=new Set,ge=Y.flatMap(ce=>{let ze=ks(ce.hex);return!ze||he.has(ze)?[]:(he.add(ze),[{label:ce.label,hex:ze}])});if(!ge.length)continue;let re=ht("div",{class:"cp-swatches",role:"list","aria-label":U});re.append(...ge.map(ce=>k(ce.hex,ce.label))),f.append(ht("p",{class:"cp-head"},U),re)}}let N=F=>{let U=l.getBoundingClientRect(),Y=Math.min(1,Math.max(0,(F.clientX-U.left)/U.width)),he=1-Math.min(1,Math.max(0,(F.clientY-U.top)/U.height)),ge={h:o.h,s:Y,v:he};b(Ss(ge.h,Y,he),ge)};l.addEventListener("pointerdown",F=>{l.setPointerCapture(F.pointerId),N(F)}),l.addEventListener("pointermove",F=>{l.hasPointerCapture(F.pointerId)&&N(F)}),l.addEventListener("keydown",F=>{let U=F.shiftKey?.1:.02,Y={...o};if(F.key==="ArrowLeft")Y.s=Math.max(0,Y.s-U);else if(F.key==="ArrowRight")Y.s=Math.min(1,Y.s+U);else if(F.key==="ArrowUp")Y.v=Math.min(1,Y.v+U);else if(F.key==="ArrowDown")Y.v=Math.max(0,Y.v-U);else return;F.preventDefault(),b(Ss(Y.h,Y.s,Y.v),Y)}),p.addEventListener("input",()=>{let F={...o,h:Number(p.value)};b(Ss(F.h,F.s,F.v),F)}),d.addEventListener("input",()=>{let F=ks(d.value);d.setAttribute("aria-invalid",F?"false":"true"),F&&F!==t&&b(F)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let W=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),Cs===W&&(Cs=null)};return r.addEventListener("click",()=>{if(!a.hidden)return W();Cs?.(),Cs=W,_(),w(),a.hidden=!1,r.setAttribute("aria-expanded","true"),e.onOpen?.()}),v.addEventListener("click",()=>{W(),r.focus()}),a.addEventListener("keydown",F=>{F.key==="Escape"&&(W(),r.focus())}),w(),n}var On=(e,t,o)=>Math.max(t,Math.min(o,e));function Pn(e,t,o){let n=Xn(e);return Ti({l:t(n.l),a:n.a*o,b:n.b*o})}function Fh(e,t){let o=t==="dark",n=o?.8:.6,r=Xn(e.background).l,i=o?On(100-r,6,16):On(100-r,92,97),s=p=>Math.abs(Xn(p).l-r),a={...e};a.background=Pn(e.background,()=>i,n);for(let p of["surface","panel"]){let d=e[p];d&&(a[p]=Pn(d,()=>o?On(i+s(d)*1.2,i,26):On(i+s(d)*1.2,i,100),n))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(a[p]=Pn(d,()=>o?On(i+s(d)*1.2,i+3,30):On(i-s(d)*.4,82,i-3),n))}let l=(p,d)=>u=>On(100-u,p,d);a.border=Pn(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(a.borderStrong=Pn(e.borderStrong,o?l(32,58):l(55,78),n)),a.text=Pn(e.text,o?l(82,94):l(8,22),n),a.textMuted=Pn(e.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(p=>!!p);return a.text=Kn(a.text,c,7),a.textMuted=Kn(a.textMuted,c,4.5),a.link=Kn(e.link,c,4.5),a.accent=Kn(e.accent,[a.background,a.surface],3),a.onAccent=Kn(e.onAccent,[a.accent],4.5),a}var g1={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},fl={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},In={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},b1={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Bh={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},io={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Nh=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Dh=["panel","card","borderStrong"],w1={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},v1={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},y1={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},x1={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},Ls=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function T(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function qe(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var k1=0;function X(e,t,o){let n=T("div",{class:"tune-row"});n.dataset.find=t;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=t;else if(r)r.setAttribute("label",t);else{let i=`tune-${++k1}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(T("label",{for:i},t))}return n.append(o),e.append(n),n}var gl="(max-width: 699px)",$t="__none";function ye(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",r=qe("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?e.slice(1):e)r.append(qe("wa-option",{value:s.value||$t},s.label));return(s=>{let a=s||(n?"":$t);r.setAttribute("value",a),r.value=a})(t),r.addEventListener("change",()=>o(r.value===$t?"":r.value)),r}function Ge(e,t,o,n,r,i){let s=T("span",{class:"tune-slider"}),a=qe("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=T("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=T("output",{}),p=(String(o).split(".")[1]??"").length,d=u=>{let m=r(u),h=m.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=h?h[1]:m};return l.value=String(n),d(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),d(u),i(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let m=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(p));l.value=String(m),a.value=m,d(m),i(m)}),s.append(a,l,c),s}function ri(e,t){let o=qe("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function Hh(e,t,o,n){let r=qe("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return r.append(qe("wa-icon",{name:e,label:t})),r.disabled=o,r.addEventListener("click",n),r}function ii(e,t,o,n){let r=qe("wa-details",{class:e,summary:t,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function si(e,t,o,n){let r=T("div",{class:"tune-grad"}),i=T("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=Tn({...t,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=qt(l);l.from=p[0].color,l.to=p[p.length-1].color},a=qt(t);if(a.forEach((l,c)=>{let p=T("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(T("span",{class:"tune-grad-name"},d),_n({label:d,value:l.color,palette:n,onInput:m=>o(h=>{let f=qt(h);f[c].color=m,s(h,f)})}));let u=Ge(0,100,1,l.at,m=>`${Math.round(m)}%`,m=>o(h=>{let f=qt(h);f[c].at=m,s(h,f)}));if(u.classList.add("tune-grad-at"),p.append(u),a.length>2){let m=T("button",{type:"button",class:"pv-btn tune-small"},"Remove");m.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),m.addEventListener("click",()=>o(h=>{let f=qt(h);f.splice(c,1),s(h,f)},!0)),p.append(m)}r.append(p)}),a.length<cc){let l=T("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let p=qt(c),d=0;for(let f=1;f<p.length;f++)p[f].at-p[f-1].at>p[d+1].at-p[d].at&&(d=f-1);let u=p[d],m=p[d+1],h=[1,3,5].map(f=>Math.round((parseInt(u.color.slice(f,f+2),16)+parseInt(m.color.slice(f,f+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${h.join("")}`,at:(u.at+m.at)/2}),s(c,p)},!0)),r.append(l)}X(r,"Shape",ye([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&X(r,t.shape==="conic"?"Starting angle":"Direction",Ge(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(X(r,"Center, left to right",Ge(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),X(r,"Center, top to bottom",Ge(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(r)}function Vh(e,t){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>We());let c=matchMedia(gl);c.addEventListener("change",()=>We());let p=null,d=null,u=null,m=null;function h(C,x,P,A){let E=`${r}:${x}`,O=n.has(E)||!a.has(r)&&!C.querySelector("wa-details.tune-group");O&&n.add(E);let D=ii("tune-group",x,O,V=>V?n.add(E):n.delete(E));return A&&D.append(T("p",{class:"tune-also"},`Also changes: ${A}.`)),P&&D.append(T("p",{class:"tune-note"},P)),C.append(D),D}function f(C,x,P){let A=qe("wa-select",{size:"small",value:C||$t});x&&A.append(qe("wa-option",{value:$t},typeof x=="string"?x:"Same as body text"));let E=t.fonts.some(O=>O.fonts.includes(C??""));C&&!E&&A.append(qe("wa-option",{value:C},C));for(let O of t.fonts){A.append(T("small",{},O.label));for(let D of O.fonts)A.append(qe("wa-option",{value:D},D))}return A.value=C||$t,A.addEventListener("change",()=>P(A.value===$t?"":A.value)),A}let L=!1;function v(){if(L)return;L=!0;let C=t.fonts.flatMap(A=>A.fonts),x=[...new Set(C.join(""))].join(""),P=document.createElement("link");P.rel="stylesheet",P.href=`https://fonts.googleapis.com/css2?${C.map(A=>`family=${encodeURIComponent(A).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(x)}&display=swap`,document.head.append(P)}function k(C,x,P){let A=T("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),E=qe("wa-select",{size:"small",value:C.font||$t,class:"tune-words-font","aria-label":"Font"});E.append(qe("wa-option",{value:$t},"The layout's font"));for(let ne of t.fonts){E.append(T("small",{},ne.label));for(let oe of ne.fonts){let $e=qe("wa-option",{value:oe},oe);$e.style.fontFamily=`"${oe}", system-ui, sans-serif`,E.append($e)}}C.font&&!t.fonts.some(ne=>ne.fonts.includes(C.font))&&E.append(qe("wa-option",{value:C.font},C.font)),E.value=C.font||$t,C.font&&(E.style.fontFamily=`"${C.font}", system-ui, sans-serif`),E.addEventListener("wa-show",v),E.addEventListener("pointerenter",v,{once:!0}),E.addEventListener("focusin",v,{once:!0}),E.addEventListener("change",()=>P(ne=>ne.font=E.value===$t?void 0:E.value,!0)),A.append(E);let O=T("div",{class:"tune-words-strip"}),D=(ne,oe,$e,st)=>{let Ae=qe("wa-button",{size:"small",appearance:$e?"accent":"outlined",variant:$e?"brand":"neutral",class:"tune-icon-btn",title:oe});return Ae.setAttribute("aria-pressed",String($e)),Ae.append(qe("wa-icon",{name:ne,label:oe})),Ae.addEventListener("click",st),Ae},V=qe("wa-button-group",{label:"Bold, italic, underline"}),R=(C.weight??x.weight)>=600;V.append(D("text-b","Bold",R,()=>P(ne=>ne.weight=R?400:700,!0)),D("text-italic","Italic",C.italic===!0,()=>P(ne=>ne.italic=C.italic?void 0:!0,!0)),D("text-underline","Underline",C.underline===!0,()=>P(ne=>ne.underline=C.underline?void 0:!0,!0))),O.append(V);let $=qe("wa-select",{size:"small",value:C.case??$t,class:"tune-words-case","aria-label":"Letters",title:"Letters"});$.append(qe("wa-option",{value:$t},"Aa"));for(let[ne,oe]of Object.entries(gc))$.append(qe("wa-option",{value:ne},oe));$.value=C.case??$t,$.addEventListener("change",()=>P(ne=>ne.case=$.value===$t?void 0:$.value,!0)),O.append($);let H=qe("wa-button-group",{label:"Line up"});for(let[ne,oe]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let $e=C.align===ne;H.append(D(oe,`Line up: ${bc[ne]}`,$e,()=>P(st=>st.align=$e?void 0:ne,!0)))}O.append(H);let j=C.size??(Math.round(x.size)||16),Q=T("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),G=T("output",{"aria-live":"polite"},`${j} px`);C.size===void 0&&G.classList.add("tune-unset-out");let te=ne=>P(oe=>oe.size=Math.min(xr[1],Math.max(xr[0],j+ne)),!0);if(Q.append(Hh("minus","Smaller text",j<=xr[0],()=>te(-1)),G,Hh("plus","Bigger text",j>=xr[1],()=>te(1))),O.append(Q),A.append(O),C.size!==void 0||C.font||C.weight!==void 0||C.italic!==void 0||C.underline!==void 0||C.case||C.align){let ne=T("button",{type:"button",class:"tune-link"},"Words back to the layout's own");ne.addEventListener("click",()=>P(oe=>{for(let $e of["size","font","weight","italic","underline","case","align"])delete oe[$e]},!0)),A.append(ne)}return A}function w(C,x){let P=T("section",{class:"tune-inspect","aria-label":"The element you picked"}),A=P,E={layout:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},O=n.has("insp-tab:style")||x.phone&&!n.has("insp-tab:layout")?"style":"layout",D=(I,y,z=E.style)=>{let q=`insp:${I}`,K=ii("tune-inspect-group",I,n.has(q)||y&&!n.has(`!${q}`),be=>{n.delete(be?`!${q}`:q),n.add(be?q:`!${q}`)});return z.append(K),A=K,K},V=T("div",{class:"tune-inspect-head"}),R=x.name.indexOf(": "),$=T("div");$.append(T("h3",{},R>0?x.name.slice(0,R):x.name)),R>0&&$.append(T("p",{class:"tune-note tune-inspect-what"},x.name.slice(R+2))),V.append($);let H=T("button",{type:"button",class:"pv-btn"},"Done");H.addEventListener("click",()=>t.pick?.(null)),V.append(H),A.append(V);let j=T("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[I,y]of[["layout","Layout"],["style","Style"]]){let z=T("button",{type:"button",role:"tab",id:`tune-tab-${I}`,"aria-controls":`tune-pane-${I}`,"aria-selected":String(I===O)},y);z.tabIndex=I===O?0:-1,z.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${I}`);for(let[q,K]of Object.entries(E))K.hidden=q!==I;for(let q of j.querySelectorAll("[role=tab]")){let K=q===z;q.setAttribute("aria-selected",String(K)),q.tabIndex=K?0:-1}}),z.addEventListener("keydown",q=>{if(q.key!=="ArrowLeft"&&q.key!=="ArrowRight")return;let K=j.querySelector(`[role=tab]:not(#${z.id})`);K.click(),K.focus()}),j.append(z)}P.append(j);for(let[I,y]of Object.entries(E))y.setAttribute("aria-labelledby",`tune-tab-${I}`),y.hidden=I!==O,P.append(y);if(A=E.layout,!x.phone&&x.piece){let[I,y,...z]=x.piece.split("/"),q=z.join("/"),be=t.parts.find(Ce=>Ce.id===t.spec().parts[I]?.part)?.slots?.[y];if(be){let Ce=T("div",{class:"tune-inspect-place"});Ce.append(T("p",{class:"tune-inspect-sub"},`Where it sits in ${be.label.replace(/^The /,"the ")}`)),F(Ce,I,y,be,q);let Me=T("button",{type:"button",class:"tune-link"},`Every piece in ${be.label.replace(/^The /,"the ")}`);Me.addEventListener("click",()=>{let Ke=Bh[I];Ke&&(r=Ke),n.add(`${r}:Layout`),We(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),Ce.append(Me);let Te=t.splitParts?.(x.piece)??[];if(Te.length){let Ke=x.piece,Ue=T("button",{type:"button",class:"pv-btn"},"Split into pieces");Ue.addEventListener("click",()=>t.splitPiece?.(Ke)),Ce.append(T("p",{class:"tune-note"},`Split it into ${Te.join(", ")}, so each moves on its own.`),Ue)}E.layout.append(Ce);let tt=Ut(t.spec(),t.lib).parts[t.spec().parts[I].part]?.slots[y]?.template,He=Vo(I,tt??""),et=T("details",{class:"tune-inspect-layers",open:""});et.append(T("summary",{},"Layers")),dl(et,He,{spec:t.spec,dispatch:Ke=>t.dispatch(Ke),select:Ke=>Ke&&t.selectPiece?.(Ke),selected:()=>x.piece??null},Ut(t.spec(),t.lib)),E.layout.append(et)}}let Q=x.address,G=t.spec().tokens.elements?.[Q]??{},te=t.theme(),ne=t.spec().tokens.themes[te],oe=(I,y=!1)=>t.change(z=>{let q=z.tokens.elements??={},K=q[Q]??={};I(K);for(let be of Object.keys(K))K[be]===void 0&&delete K[be];Object.keys(K).length||delete q[Q],Object.keys(q).length||delete z.tokens.elements},y),$e=I=>I===""?void 0:I;if(X(E.layout,"Hide it",ri(!!G.hide,I=>oe(y=>y.hide=I||void 0))),x.phone&&(E.layout.append(T("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),x.piece)){let[I,y]=x.piece.split("/"),z=Ut(t.spec(),t.lib).parts[t.spec().parts[I]?.part??""]?.slots[y]?.template;if(z){let q=T("details",{class:"tune-inspect-layers",open:""});q.append(T("summary",{},"Layers")),dl(q,Vo(I,z),{spec:t.spec,dispatch:K=>t.dispatch(K),select:K=>K&&t.selectPiece?.(K),selected:()=>x.piece??null,phone:!0},Ut(t.spec(),t.lib)),E.layout.append(q)}}let st=(I,y,z,q)=>{let K=y===void 0?"":typeof y=="string"?y:"own";X(A,I,ye([{value:"",label:"The layout's own"},...Object.entries(Wn).map(([be,Ce])=>({value:be,label:Ce.label})),{value:"own",label:"A color of my own"}],K,be=>oe(Ce=>{if(be==="own"){let Me=/^#[0-9a-f]{6}$/i.test(z)?z.toLowerCase():ne.accent;q(Ce,{light:Me,dark:Me})}else q(Ce,$e(be))},!0))),y&&typeof y!="string"&&X(A,`${I}, ${te} theme`,_n({label:I,value:y[te],palette:U,onInput:be=>oe(Ce=>q(Ce,{...y,[te]:be}))}))};D("Colors",!1),st("Text color",G.color,x.now.color,(I,y)=>I.color=y),A.append(T("p",{class:"tune-note"},"The fill, its gradients and pictures are under Fill."));let Ae=T("div",{class:"tune-warnings","aria-live":"polite"});A.append(Ae),d=()=>{Ae.textContent="";let I=t.spec(),y=t.theme(),z=ml(I,Q,y,x.seen?.theme===y?x.seen:void 0);if(!z)return;let q=z.ratio.toFixed(2);if(z.ratio>=Xt){Ae.append(T("p",{class:"tune-ok"},`Easy to read: ${q} to 1.`));return}Ae.append(T("p",{class:"tune-warn-head"},`This text may be hard to read: ${q} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let K=I.tokens.elements?.[Q]??{},be=y==="light"?"dark":"light",Ce=(Ue,at)=>{let Yt=I.tokens.themes[be]?oi(I,Ue,be):null;return y==="light"?{light:at,dark:Yt??at}:{light:Yt??at,dark:at}},Me=T("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),Te=new Set,tt=(Ue,at,Yt,mr)=>{if(!at||Te.has(Ue+at+Yt))return;Te.add(Ue+at+Yt);let fr=T("button",{type:"button",class:"tune-choice"}),Bs=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Bs.style.color=at,Bs.style.background=Yt,fr.append(Bs,T("span",{},Ue)),fr.addEventListener("click",()=>oe(mr,!0)),Me.append(fr)},He=z.bgs[0],et=z.bgs.every(Ue=>nt(Ue,"#000000")<nt(Ue,"#ffffff"));if(z.letters){Ae.append(T("p",{class:"tune-note"},"The hardest part is the gradient color "+z.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Ue,at,Yt]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",et?"#ffffff":"#000000",7]]){let mr=hn(z.fg,z.bgs,at,Yt);mr&&tt(Ue,mr,He,fr=>fr.color=Ce(K.color,mr))}let Ke=!K.fill?.layers?.length&&K.fill?.color?oi(I,K.fill.color,y):null;if(Ke){let Ue=nt(z.fg,"#000000")<nt(z.fg,"#ffffff"),at=hn(Ke,[z.fg],Ue?"#ffffff":"#000000");at&&tt(Ue?"Lighter fill":"Darker fill",z.fg,at,Yt=>Yt.fill={...Yt.fill,color:Ce(K.fill?.color,at)})}Me.childElementCount&&(Ae.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),Ae.append(Me))},d(),D("Words",!x.now.pic),E.style.prepend(A),A.append(k(G,x.now,oe));let nn=(I,y,z,q,K,be,Ce)=>{let Me=G[y]??Math.min(q,Math.max(z,Math.round(be/K)*K)),Te=X(A,I,Ge(z,q,K,Me,Ce,tt=>{Te.classList.remove("tune-unset"),oe(He=>He[y]=tt)}));if(G[y]===void 0)Te.classList.add("tune-unset");else{let tt=T("button",{type:"button",class:"tune-link"},"Use the layout's own");tt.addEventListener("click",()=>oe(He=>delete He[y],!0)),Te.append(tt)}},hr=ii("tune-inspect-group tune-more","More word settings",n.has("insp:more"),I=>I?n.add("insp:more"):n.delete("insp:more"));A.append(hr);let Bo=A;A=hr,X(A,"Weight",ye([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(I=>({value:String(I),label:g1[I]??String(I)}))],G.weight?String(G.weight):"",I=>oe(y=>y.weight=I?Number(I):void 0))),nn("Letter spacing","spacing",-2,20,.5,x.now.spacing,I=>`${I} px`),nn("Line height","lineHeight",.8,3,.05,x.now.lineHeight||1.4,I=>`${I}\xD7`),A=Bo;let Co=ii("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(G.textGradient||G.stroke||G.textShadow),I=>I?n.add("insp:fx"):n.delete("insp:fx"));A.append(Co),A=Co,X(A,"Gradient letters",ri(!!G.textGradient,I=>oe(y=>{I?y.textGradient={from:ne.accent,to:ne.text,angle:90,shape:"linear",stops:[{color:ne.accent,at:0},{color:ne.text,at:100}]}:delete y.textGradient},!0))),G.textGradient&&(A.append(T("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),si(A,G.textGradient,(I,y)=>oe(z=>I(z.textGradient),y),U));let No=G.stroke?.width??0;if(X(A,"Outline",Ge(0,vc,.5,No,I=>I?`${I} px`:"None",I=>oe(y=>{I?y.stroke={width:I,color:y.stroke?.color??"text"}:delete y.stroke},!!I!=!!No))),G.stroke&&st("Outline color",G.stroke.color,ne.text,(I,y)=>I.stroke={width:I.stroke?.width??1,color:y??"text"}),X(A,"Text shadow",ye([{value:"",label:"None"},...Object.entries(wc).map(([I,y])=>({value:I,label:y}))],G.textShadow??"",I=>oe(y=>y.textShadow=$e(I)))),A=Bo,x.now.pic){D("Picture",!0),X(A,"Shape",ye([{value:"",label:"The layout's own"},...Object.entries(Sc).map(([I,y])=>({value:I,label:y}))],G.ratio??"",I=>oe(y=>y.ratio=$e(I),!0)));{let I=Math.round(Math.min(Lo[1],Math.max(Lo[0],x.now.width||200))),y=G.box?.w&&G.box.w!=="auto"&&"px"in G.box.w?G.box.w.px:void 0,z=X(A,"Width",Ge(Lo[0],Lo[1],1,y??I,q=>`${q} px`,q=>{z.classList.remove("tune-unset"),oe(K=>K.box={...K.box,w:{px:q}})}));if(y===void 0)z.classList.add("tune-unset");else{let q=T("button",{type:"button",class:"tune-link"},"Use the layout's own");q.addEventListener("click",()=>oe(K=>{let{w:be,...Ce}=K.box??{};K.box=Object.keys(Ce).length?Ce:void 0},!0)),z.append(q)}}X(A,"What stays in view",ye([{value:"",label:"The layout's own"},...Object.entries(Cc).map(([I,y])=>({value:I,label:y}))],G.focus??"",I=>oe(y=>y.focus=$e(I),!0))),A.append(T("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),E.style.prepend(A)}if(A=$h({el:T,row:X,select:ye,slider:Ge,checkbox:ri,group:(I,y)=>D(I,y),color:(I,y,z,q)=>st(I,y,z,q),gradient:(I,y,z)=>si(I,y,z,U)},{now:G,seen:{padX:x.now.padX,padY:x.now.padY,radius:x.now.radius,width:x.now.width},roles:{accent:ne.accent,surface:ne.surface,text:ne.text,border:ne.border},set:oe,guarded:!!x.now.guard,memo:n,id:Q}),X(A,"Edge shape",ye([{value:"",label:"Straight (the layout's own)"},...Object.entries(yc).map(([I,y])=>({value:I,label:y}))],G.edge?.shape??"",I=>oe(y=>{I?y.edge={shape:I,side:y.edge?.side??"bottom",size:y.edge?.size??12}:delete y.edge},!0))),G.edge){let I=G.edge;X(A,"Shaped side",ye(Object.entries(xc).map(([y,z])=>({value:y,label:z})),I.side,y=>oe(z=>z.edge={...I,side:y}))),X(A,"Edge size",Ge(Ks[0],Ks[1],1,I.size,y=>`${y} px`,y=>oe(z=>z.edge={...z.edge,size:y}))),A.append(T("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}X(A,"Texture",ye([{value:"",label:"None"},...Object.entries(kc).map(([I,y])=>({value:I,label:y}))],G.texture?.kind??"",I=>oe(y=>{I?y.texture={kind:I,strength:y.texture?.strength??.12}:delete y.texture},!0))),G.texture&&X(A,"Texture strength",Ge(3,50,1,Math.round(G.texture.strength*100),I=>`${I} %`,I=>oe(y=>y.texture={...y.texture,strength:I/100})));{let I=X(A,"How solid",Ge(10,100,5,Math.round((G.opacity??(x.now.opacity||1))*100),y=>`${y} %`,y=>{I.classList.remove("tune-unset"),oe(z=>z.opacity=y/100)}));G.opacity===void 0&&I.classList.add("tune-unset")}let Do=T("div",{class:"tune-inspect-foot"});x.parents.length&&X(Do,"Pick the box around it",ye([{value:"",label:"Choose a bigger box\u2026"},...x.parents.map(I=>({value:I.address,label:I.name}))],"",I=>I&&t.pick?.(I))),E.layout.append(Do),P.append(T("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let rn=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");rn.disabled=!t.spec().tokens.elements?.[Q],rn.addEventListener("click",()=>t.change(I=>{delete I.tokens.elements?.[Q],I.tokens.elements&&!Object.keys(I.tokens.elements).length&&delete I.tokens.elements},!0)),P.append(rn),C.append(P)}function b(C,x,P,A){let E=[],O=hl.filter(([te])=>te===C).map(([,te])=>te),D=O.map(te=>x[te]),V=x[A[0]??O[0]],R=(te,ne,oe,$e,st)=>{!oe||E.some(Ae=>Ae.role===ne&&Ae.color===oe)||E.push({label:te,role:ne,color:oe,fg:$e,bg:st})},$=io[C].toLowerCase(),H=hn(x[C],D,"#000000"),j=hn(x[C],D,"#ffffff");R(`Darker ${$}`,C,H,H??"",V),R(`Lighter ${$}`,C,j,j??"",V);let Q=D.every(te=>nt(te,"#000000")<nt(te,"#ffffff")),G=hn(x[C],D,Q?"#ffffff":"#000000",7);R(`Extra clear ${$}`,C,G,G??"",V);for(let te of A){if(te==="panel"||te==="card"||!P[te])continue;let ne=nt(x[C],"#000000")<nt(x[C],"#ffffff"),oe=hn(P[te],[x[C]],ne?"#ffffff":"#000000");R(`${ne?"Lighter":"Darker"} ${io[te].toLowerCase()}`,te,oe,x[C],oe??"")}return E}function _(){let C=t.spec(),x=t.theme();if(d?.(),p){p.textContent="";let P=Oh(C).filter(A=>A.message.startsWith(`${x} theme`));if(!P.length)m=null,p.append(T("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(T("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let A=T("ul",{class:"tune-warn"}),E=ni(C,x),O=C.tokens.themes[x],D=new Map;for(let V of P){let R=V.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(R&&R[1]in io){let $=R[1];D.set($,[...D.get($)??[],R[2]]),A.append(T("li",{},`${io[$]} on ${io[R[2]].toLowerCase()}: ${R[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(R=V.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let $=R[1],H=T("li",{},`Text you styled yourself, on its fill: ${R[2]} to 1. `);if(t.pick){let j=T("button",{type:"button",class:"tune-link"},"Show it");j.addEventListener("click",()=>t.pick?.($)),H.append(j)}A.append(H)}else A.append(T("li",{},V.message.replace(/^\w+ theme: /,"")))}p.append(A),m&&!D.has(m)&&(m=null);for(let[V,R]of D){let $=T("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(m===V)},`Fix ${io[V].toLowerCase()}`);$.addEventListener("click",()=>{m=m===V?null:V,_()}),p.append($)}if(m){let V=m,R=T("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${io[V].toLowerCase()}`});R.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let H of b(V,E,O,D.get(V))){let j=T("button",{type:"button",class:"tune-choice"}),Q=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Q.style.color=H.fg,Q.style.background=H.bg,j.append(Q,T("span",{},H.label)),j.addEventListener("click",()=>{m=null,t.change(G=>{G.tokens.themes[x][H.role]=H.color},!0)}),R.append(j)}let $=T("button",{type:"button",class:"pv-btn"},"Keep my colors");$.addEventListener("click",()=>{m=null,_()}),R.append($),p.append(R)}}}if(u){let P=Ph(C);u.textContent=P.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!P.length}}let N;function W(C,x){let A=t.spec().parts[x],E="navigation.none",O=T("div",{class:"tune-part"});if(x==="navigation"&&t.parts.some(R=>R.id===E)){let R=A.part===E,$=T("label",{class:"tune-check"});$.append(ri(R,H=>t.change(j=>{if(H){N=j.parts.navigation;let Q=j.parts.navigation.modifiers.phonebar;j.parts.navigation={part:E,modifiers:Q===void 0?{}:{phonebar:Q}}}else j.parts.navigation=N??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),O.append($)}let D=t.parts.filter(R=>R.section===x&&R.id!==E);A.part!==E&&X(O,fl[x],ye(D.map(R=>({value:R.id,label:R.name})),A.part,R=>t.change($=>{let H=t.parts.find($e=>$e.id===R)?.modifiers??{},j=Object.fromEntries(Object.entries($.parts[x].modifiers).filter(([$e,st])=>H[$e]?.values.includes(st))),Q=$.parts[x].part;$.parts[x]={part:R,modifiers:j};let G=$.layout?.boxes??{},te=`slot:${Q}/`,ne=t.lib.parts[R]?.slots??{},oe=[];for(let $e of Object.keys(G)){let st=$e.startsWith(te)?$e.slice(te.length):null;st===null||!(st in ne)||(G[jt(R,st)]=G[$e],oe.push(jt(R,st)))}if(Si($),Fc($,t.lib),oe.length&&$i($,t.lib).length)for(let $e of oe)delete $.layout?.boxes[$e];$.layout&&!Object.keys($.layout.boxes).length&&!$.layout.page&&delete $.layout},!0)));let V=t.parts.find(R=>R.id===A.part);for(let[R,$]of Object.entries(V?.modifiers??{})){let H=A.modifiers[R]??$.default;X(O,$.label,ye($.values.map(j=>({value:String(j),label:x1[String(j)]??Ls(j)})),String(H),j=>t.change(Q=>{let G=$.values.find(te=>String(te)===j);Q.parts[x].modifiers[R]=G}))).classList.add("tune-sub")}for(let[R,$]of Object.entries(V?.slots??{}))F(O,x,R,$);C.append(O)}function F(C,x,P,A,E){Lh(C,E!==void 0?{section:x,slot:P,id:E}:{section:x,slot:P},{spec:t.spec,dispatch:D=>t.dispatch(D)},Ut(t.spec(),t.lib),{label:A.label,...A.facts?{facts:A.facts}:{},shade:D=>t.change(V=>{let R=V.tokens.elements??={};R[D]={...R[D],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}}),shaded:D=>!!t.spec().tokens.elements?.[D]?.fill?.color})}function U(){let C=t.spec().tokens.themes[t.theme()];return C?[...Nh,...Dh].flatMap(x=>C[x]?[{label:io[x],hex:C[x]}]:[]):[]}function Y(C){let x=t.spec().tokens.toggle??{spot:"corner",look:"icon"},P=(A,E=!1)=>t.change(O=>A(O.tokens.toggle??={spot:"corner",look:"icon"}),E);if(X(C,"Toggle sits",ye([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],x.spot,A=>P(E=>E.spot=A))).classList.add("tune-sub"),X(C,"Toggle shows",ye([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],x.look,A=>P(E=>E.look=A,!0))).classList.add("tune-sub"),x.look==="custom"){let A="An emoji, a word up to 12 letters, or an image address that starts with https://",E=T("p",{class:"tune-note"},A);for(let[O,D]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let V=T("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:O==="light"?"\u{1F319}":"\u2600\uFE0F"});V.value=x.custom?.[O]??"",V.addEventListener("change",()=>{let R=V.value.trim();if(R&&!rc(R)){E.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}E.textContent=A,P($=>{$.custom??={},R?$.custom[O]=R:delete $.custom[O]})}),X(C,D,V).classList.add("tune-sub")}C.append(E)}C.append(T("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function he(C,x){if(c.matches)return;let P=h(C,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let A of x)W(P,A)}function ge(C,x,P){let A=t.spec().tokens.typography,E=h(C,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",P);for(let O of x)X(E,Wl[O],f(A.spotFonts?.[O],"Keep the skin's font",D=>t.change(V=>{let R=V.tokens.typography,$={...R.spotFonts??{}};D?$[O]=D:delete $[O],Object.keys($).length?R.spotFonts=$:delete R.spotFonts})))}function re(C,x){let P=t.spec().tokens.shape,A=h(C,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let E of x){A.append(T("p",{class:"tune-sub-head"},ql[E]));let O=P.corners?.[E]??{},D=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let V of pi){let R=X(A,Gl[V],Ge(0,Xl,1,O[V]??P.radiusPx,$=>`${$}px`,$=>t.change(H=>{let j=H.tokens.shape.corners??={};(j[E]??={})[V]=$})));R.classList.add("tune-corner"),O[V]===void 0&&R.classList.add("tune-unset"),R.querySelector(".tune-slider").addEventListener("input",()=>{R.classList.remove("tune-unset"),D.disabled=!1})}D.disabled=!P.corners?.[E],D.addEventListener("click",()=>t.change(V=>{let R=V.tokens.shape.corners;R&&(delete R[E],Object.keys(R).length||delete V.tokens.shape.corners)},!0)),A.append(D)}}function ce(C,x,P){let A=t.spec(),E=h(C,x==="small"?"Small pictures":Zl[x],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,P),O=A.tokens.avatars?.[x]??{},D=($,H)=>t.change(j=>{let Q=j.tokens.avatars??={},G=Q[x]??={};H?G[$]=H:delete G[$],Object.keys(G).length||delete Q[x],Object.keys(Q).length||delete j.tokens.avatars},!0),V=$=>[{value:"",label:"The layout's own"},...Object.entries($).map(([H,j])=>({value:H,label:j}))];X(E,"Shape",ye(V(Jl),O.shape??"",$=>D("shape",$))),X(E,"Frame",ye(V(Ql),O.frame??"",$=>D("frame",$))),X(E,"Frame color",ye(V(ec),O.frameColor??"",$=>D("frameColor",$))),X(E,"Keep in view",ye(V(tc),O.focus??"",$=>D("focus",$)));let R=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");R.disabled=!A.tokens.avatars?.[x],R.addEventListener("click",()=>t.change($=>{$.tokens.avatars&&(delete $.tokens.avatars[x],Object.keys($.tokens.avatars).length||delete $.tokens.avatars)},!0)),E.append(R)}function ze(C,x){let P=t.spec(),A=hc[x];if(!A.parts.includes(P.parts[A.section].part))return;let E=h(C,pc[x],x==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),O=P.tokens.covers?.[x],D=P.tokens.themes[P.tokens.themes.light?"light":"dark"],V=x==="header"?mc:[...dc],R=($,H=!1)=>t.change(j=>$(j.tokens.covers[x]),H);if(X(E,"Fill",ye([{value:"",label:"The layout's own"},...V.map($=>({value:$,label:uc[$]}))],O?.fill??"",$=>t.change(H=>{let j=H.tokens.covers??={};if(!$)delete j[x];else{let Q=j[x]??{fill:$};Q.fill=$,$==="color"&&(Q.color??=D.accent),$==="gradient"&&(Q.gradient??={from:D.accent,to:D.background,angle:180,shape:"linear",stops:[{color:D.accent,at:0},{color:D.background,at:100}]}),j[x]=Q}Object.keys(j).length||delete H.tokens.covers},!0))),!!O){if(O.fill==="image"){let $=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});$.value=O.image??"";let H="Upload it to your board's File Manager, then paste its address.",j=T("p",{class:"tune-note"},H);$.addEventListener("change",()=>{let Q=$.value.trim();if(Q&&!/^https:\/\/[^\s"'<>()]+$/.test(Q))return void(j.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");j.textContent=H,R(G=>{Q?G.image=Q:delete G.image},!0)}),X(E,"Picture address",$),E.append(j)}if(O.fill==="field"&&E.append(T("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),O.fill==="group"&&E.append(T("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),O.fill==="color"&&X(E,"Color",_n({label:"Cover color",value:O.color??D.accent,palette:U,onInput:$=>R(H=>H.color=$)})),O.fill==="gradient"&&O.gradient&&si(E,O.gradient,($,H)=>R(j=>$(j.gradient),H),U),O.fill==="blur"||O.fill==="field"||O.fill==="image"){let $=O.blur??(O.fill==="image"?0:24);X(E,"Blur",Ge(0,40,1,$,H=>H?`${H}px`:"Sharp",H=>R(j=>j.blur=H)))}}}let bt={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Le(C,x,P,A="Ornaments"){let E=t.spec().tokens.ornament,O=h(C,A,"");if(E.family==="none"){O.append(T("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let D=E.places??ei(E),V=$=>t.change(H=>{let j=structuredClone(H.tokens.ornament.places??ei(H.tokens.ornament));$(j),H.tokens.ornament.places=j}),R=($,H,j)=>{let Q=T("label",{class:"tune-check"});Q.append(ri(H,j),document.createTextNode($)),O.append(Q)};for(let $ of x)R(bt[$],D[$],H=>V(j=>j[$]=H));for(let $ of P)R(`Corners on ${y1[$].toLowerCase()}`,D.corners.includes($),H=>V(j=>{j.corners=H?[...new Set([...j.corners,$])]:j.corners.filter(Q=>Q!==$)}))}function M(C){let x=t.spec(),P=t.theme(),A=h(C,"Board name","Your own words."),E=T("input",{type:"text",maxlength:"80"});E.value=x.board.name,E.addEventListener("input",()=>t.change(y=>y.board.name=E.value.trim()||"Your Board")),X(A,"Name",E);let O=T("input",{type:"text",maxlength:"160"});O.value=x.board.tagline,O.addEventListener("input",()=>t.change(y=>y.board.tagline=O.value.trim())),X(A,"Tagline",O);let D=h(C,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),V=x.tokens.themes,R=V.light&&V.dark?"both":V.light?"light":"dark";X(D,"This skin has",ye([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],R,y=>t.change(z=>{let q=z.tokens.themes;for(let K of["light","dark"]){let be=K==="light"?"dark":"light",Ce=y==="both"||y===K;Ce&&!q[K]&&(q[K]=o[K]??Fh(q[be],K)),!Ce&&q[K]&&(o[K]=q[K],delete q[K])}q[q.defaultTheme]||(q.defaultTheme=q.light?"light":"dark")},!0))),R==="both"&&(X(D,"First theme",ye([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],V.defaultTheme,y=>t.change(z=>z.tokens.themes.defaultTheme=y))),Y(D)),D.append(T("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let $=h(C,`Colors (${P} theme)`,"Switch the view to Light or Dark to edit that theme."),H=x.tokens.themes[P],j=T("div",{class:"tune-colors"});for(let y of[...Nh,...Dh.filter(z=>H[z])]){let z=w1[y],q=_n({label:io[y],value:H[y],onInput:K=>t.change(be=>be.tokens.themes[P][y]=K),onOpen:()=>t.showColor?.(t.spec().tokens.themes[P][y],v1[y]??"fill"),palette:U,against:()=>{let K=z&&t.spec().tokens.themes[P]?.[z];return K?{label:io[z].toLowerCase(),hex:K}:void 0}});X(j,io[y],q)}$.append(j),p=T("div",{class:"tune-warnings","aria-live":"polite"}),$.append(p);let Q={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},G={};try{let y=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let z of y.board?.groups??[])Number.isInteger(z.id)&&z.id>0&&z.id<1e3&&(G[String(z.id)]=typeof z.name=="string"?z.name.slice(0,40):"")}catch{}let te=h(C,`Member group colors (${P} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[y,z]of Object.entries(x.tokens.groupColors).sort((q,K)=>Number(q[0])-Number(K[0]))){let q=_n({label:`Group ${y}`,value:typeof z=="string"?z:z[P],onInput:Me=>t.change(Te=>{let tt=Te.tokens.groupColors[y],He=typeof tt=="string"?{light:tt,dark:tt}:{...tt};He[P]=Me,Te.tokens.groupColors[y]=He}),onOpen:()=>{let Me=t.spec().tokens.groupColors[y];Me&&t.showColor?.(typeof Me=="string"?Me:Me[P],"text")},palette:U,against:()=>({label:"panels",hex:t.spec().tokens.themes[P].surface})}),K=G[y]||Q[y],be=X(te,K?`Group ${y} (${K})`:`Group ${y}`,q),Ce=T("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${y}`},"Remove");Ce.addEventListener("click",()=>t.change(Me=>delete Me.tokens.groupColors[y],!0)),be.classList.add("tune-gc"),be.append(Ce)}let ne=T("div",{class:"tune-row tune-add"}),oe=T("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),$e=T("button",{type:"button",class:"pv-btn"},"Add a group");$e.addEventListener("click",()=>{let y=String(Math.trunc(Number(oe.value)));if(!/^[1-9]\d{0,2}$/.test(y)||y in x.tokens.groupColors)return;let z=x.tokens.themes[P].link;t.change(q=>q.tokens.groupColors[y]=z,!0)}),ne.append(oe,$e),te.append(ne);let st=Object.keys(G).filter(y=>!(y in x.tokens.groupColors));if(st.length){let y=T("div",{class:"tune-row tune-add"});y.append(T("span",{class:"tune-note"},"From your brief:"));for(let z of st){let q=T("button",{type:"button",class:"pv-btn"},G[z]?`Add ${G[z]} (${z})`:`Add group ${z}`);q.addEventListener("click",()=>t.change(K=>K.tokens.groupColors[z]=x.tokens.themes[P].link,!0)),y.append(q)}te.append(y)}let Ae=h(C,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${P} theme.`),nn=Qr(x);if(X(Ae,"Behind the page",ye([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],nn,y=>t.change(z=>{let q=z.tokens.backdrop??={kind:"plain"};if(q.kind=y,y==="gradient"&&!q.gradient){let K=be=>{let Ce=z.tokens.themes[be]??z.tokens.themes[be==="light"?"dark":"light"];return{from:Ce.background,to:Ce.surfaceAlt,angle:180,shape:"linear"}};q.gradient={light:K("light"),dark:K("dark")}}},!0))),nn==="photo"||nn==="plain"&&x.tokens.backdrop?.kind!=="plain"){let y=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});y.value=x.images.background?.startsWith("blob:")?"":x.images.background??"";let z="Upload it to your board's File Manager, then paste its address.",q=T("p",{class:"tune-note"},z);y.addEventListener("change",()=>{let Me=y.value.trim();if(Me&&!/^https:\/\/[^\s"'<>()]+$/.test(Me)){q.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}q.textContent=z,t.change(Te=>{Me?Te.images.background=Me:delete Te.images.background,Te.tokens.backdrop&&(Te.tokens.backdrop.kind="photo")},!0)}),X(Ae,"Background photo",y),Ae.append(q);let K=T("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});K.addEventListener("change",()=>{let Me=K.files?.[0];Me&&t.change(Te=>{Te.images.background?.startsWith("blob:")&&URL.revokeObjectURL(Te.images.background),Te.images.background=URL.createObjectURL(Me),Te.tokens.backdrop&&(Te.tokens.backdrop.kind="photo")},!0)});let be=T("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");be.append(K);let Ce=T("div",{class:"tune-row"});if(Ce.append(be),Ae.append(Ce),x.images.background?.startsWith("blob:")&&Ae.append(T("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),x.images.background){let Me=x.tokens.backgroundDim[P];X(Ae,"Photo brightness",Ge(.1,1.5,.05,Me.brightness,He=>`${Math.round(He*100)}%`,He=>t.change(et=>et.tokens.backgroundDim[P].brightness=He))),X(Ae,"Photo color",Ge(0,2,.05,Me.saturation,He=>He===0?"Gray":`${Math.round(He*100)}%`,He=>t.change(et=>et.tokens.backgroundDim[P].saturation=He)));let Te=x.tokens.backdrop?.overlay?.[P],tt=x.tokens.themes[P];if(X(Ae,`Over the photo (${P} theme)`,ye([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],Te?Te.gradient?"gradient":"color":"none",He=>t.change(et=>{let Ke=et.tokens.backdrop??={kind:"photo"},Ue=Ke.overlay??={};if(He==="none")delete Ue[P];else{let at=Ue[P]??{color:tt.background,strength:.4};He==="gradient"?at.gradient??={from:tt.background,to:tt.text,angle:180,shape:"linear",stops:[{color:tt.background,at:0},{color:tt.text,at:100}]}:delete at.gradient,Ue[P]=at}Object.keys(Ue).length||delete Ke.overlay},!0))),Te){let He=(et,Ke=!1)=>t.change(Ue=>et(Ue.tokens.backdrop.overlay[P]),Ke);Te.gradient?si(Ae,Te.gradient,(et,Ke)=>He(Ue=>et(Ue.gradient),Ke),U):X(Ae,"Overlay color",_n({label:"Overlay color",value:Te.color,palette:U,onInput:et=>He(Ke=>Ke.color=et)})),X(Ae,"How strongly it covers the photo",Ge(0,1,.05,Te.strength,et=>`${Math.round(et*100)}%`,et=>He(Ke=>Ke.strength=et)))}}}nn==="gradient"&&si(Ae,x.tokens.backdrop.gradient[P],(y,z)=>t.change(q=>y(q.tokens.backdrop.gradient[P]),z),U);let hr=x.tokens.panelOpacity[P];X(Ae,"Cards",Ge(0,1,.05,hr.card,y=>`${Math.round(y*100)}% solid`,y=>t.change(z=>z.tokens.panelOpacity[P].card=y))),X(Ae,"Large panels",Ge(0,1,.05,hr.panel,y=>`${Math.round(y*100)}% solid`,y=>t.change(z=>z.tokens.panelOpacity[P].panel=y))),Ae.append(T("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let Bo=x.tokens.typography,Co=h(C,"Fonts and sizes","Each area can also give single spots a font of their own.");X(Co,"Headings",f(Bo.headingFont,!1,y=>t.change(z=>z.tokens.typography.headingFont=y))),X(Co,"Body text",f(Bo.bodyFont,!1,y=>t.change(z=>z.tokens.typography.bodyFont=y))),X(Co,"Labels and buttons",f(Bo.labelFont,!0,y=>t.change(z=>{y?z.tokens.typography.labelFont=y:delete z.tokens.typography.labelFont}))),X(Co,"Text size",Ge(13,20,.5,Bo.baseSizePx,y=>`${y}px`,y=>t.change(z=>z.tokens.typography.baseSizePx=y))),X(Co,"Step between sizes",Ge(1.1,1.4,.01,Bo.scaleRatio,y=>y.toFixed(2),y=>t.change(z=>z.tokens.typography.scaleRatio=y))),u=T("p",{class:"tune-warn-head",role:"status"}),Co.append(u);let No=x.tokens.shape,Do=h(C,"Shape and spacing","Each area can also shape the corners of its own boxes.");X(Do,"Corner roundness",Ge(0,32,1,No.radiusPx,y=>`${y}px`,y=>t.change(z=>z.tokens.shape.radiusPx=y))),X(Do,"Border width",Ge(0,4,.5,No.borderWidthPx,y=>`${y}px`,y=>t.change(z=>z.tokens.shape.borderWidthPx=y))),X(Do,"Shadows",ye(["none","soft","strong"].map(y=>({value:y,label:Ls(y)})),No.shadow,y=>t.change(z=>z.tokens.shape.shadow=y))),X(Do,"Spacing",ye([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],No.density,y=>t.change(z=>z.tokens.shape.density=y))),X(Do,"Page width",ye(Kl.map(y=>({value:y,label:Yl[y]})),No.pageWidth??"boxed",y=>t.change(z=>{y==="boxed"?delete z.tokens.shape.pageWidth:z.tokens.shape.pageWidth=y})));let rn=x.tokens.ornament,I=h(C,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(X(I,"Style",ye(Ka.map(y=>({value:y,label:y==="deco"?"Art Deco":Ls(y)})),rn.family,y=>t.change(z=>{z.tokens.ornament.family=y,y!=="none"&&z.tokens.ornament.amount<=0&&!z.tokens.ornament.places&&(z.tokens.ornament.amount=.3)},!0))),rn.family!=="none"){X(I,"Detail",Ge(0,1,.05,rn.ornate??.5,q=>q<.34?"Plain":q<.67?"Medium":"Ornate",q=>t.change(K=>K.tokens.ornament.ornate=q)));let y=T("button",{type:"button",class:"pv-btn"},"Try another design");y.addEventListener("click",()=>t.change(q=>q.tokens.ornament.seed=(q.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let z=T("div",{class:"tune-row"});z.append(y),I.append(z)}Le(C,["headings","marks"],[],"Ornaments on every heading"),B(C),J(C)}function B(C){let x=Object.entries(t.fieldRoles?.()??{}).filter(([R])=>!R.startsWith("field_"));if(!x.length)return;let P=t.spec(),A=Mh(),E=h(C,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),O=(R,$)=>t.change(H=>{$?H.fields[R]=$:delete H.fields[R]},!0);if(A.length){let R=T("button",{type:"button",class:"pv-btn"},"Match my fields by name"),$=T("p",{class:"tune-note",role:"status"});R.addEventListener("click",()=>{let j=Ah(Object.fromEntries(x),A);t.change(Q=>{for(let[G]of x)delete Q.fields[G];Object.assign(Q.fields,j)},!0),$.textContent=`Matched ${Object.keys(j).length} of ${x.length} spots. Check each one below.`});let H=T("div",{class:"tune-row"});H.append(R),E.append(H,$)}else{let R=T("p",{class:"tune-note"}),$=T("a",{href:"/skin-builder/brief/"},"your brief");R.append("List your board's fields in ",$," to pick them by name. Or type each field's number from your Admin CP."),E.append(R)}for(let[R,$]of x){let H=P.fields[R],j;if(A.length){let G=[{value:"",label:"Not on my board"},...A.map(te=>({value:String(te.id),label:te.name?`Field ${te.id}: ${te.name}`:`Field ${te.id}`}))];H&&!A.some(te=>te.id===H)&&G.push({value:String(H),label:`Field ${H}`}),j=ye(G,H?String(H):"",te=>O(R,te?Number(te):null))}else{let G=T("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});G.value=H?String(H):"",G.addEventListener("change",()=>{let te=Math.trunc(Number(G.value));O(R,G.value.trim()&&te>=1&&te<=999?te:null)}),j=G}let Q=X(E,xs($.label),j);$.label!==xs($.label)&&(Q.title=$.label)}let D=T("button",{type:"button",class:"pv-btn"},"Download field sheet");D.addEventListener("click",()=>{let R=t.spec(),$=Rh(R.skinName,Th(t.fieldRoles?.()??{},R.fields)),H=T("a",{href:URL.createObjectURL(new Blob([$],{type:"text/html"})),download:`${R.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(H),H.click(),H.remove(),setTimeout(()=>URL.revokeObjectURL(H.href),1e3)});let V=T("div",{class:"tune-row"});V.append(D),E.append(V)}function J(C){let x=t.spec().tokens.buttons??{},P=h(C,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),A=(E,O,D=!1)=>t.change(V=>{let R=V.tokens.buttons??={},$=R[E]??{show:"words"};O($),$.show==="words"&&!$.words&&!$.emoji?delete R[E]:R[E]=$,Object.keys(R).length||delete V.tokens.buttons},D);for(let[E,O]of[["large","Topic and forum buttons"],["small","Post buttons"]]){P.append(T("p",{class:"tune-subhead"},O));for(let D of ui.filter(V=>an[V].size===E)){let V=x[D],R=an[D].label;X(P,R,ye(Object.keys(qs).map(H=>({value:H,label:qs[H]})),V?.show??"words",H=>A(D,j=>j.show=H,!0)));let $=V?.show??"words";if($!=="emoji"){let H=T("input",{type:"text",maxlength:String(ic),placeholder:R});H.value=V?.words??"",H.addEventListener("change",()=>{let j=H.value.trim().replace(/[<>]/g,"");H.value=j,A(D,Q=>{j&&j!==R?Q.words=j:delete Q.words})}),X(P,"Words",H).classList.add("tune-sub")}if($!=="words"){let H=T("p",{class:"tune-note"}),j=T("input",{type:"text",maxlength:"12",spellcheck:"false"});j.value=V?.emoji??"",j.addEventListener("change",()=>{let G=j.value.trim();if(G&&!hi(G)){H.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}H.textContent=G?"":"Add an emoji. Until then the button shows its words.",A(D,te=>{G?te.emoji=G:delete te.emoji})}),V?.emoji||(H.textContent="Add an emoji. Until then the button shows its words.");let Q=X(P,"Emoji",j);Q.classList.add("tune-sub"),H.id=`${j.id}-note`,j.setAttribute("aria-describedby",H.id),Q.after(H)}}}}function xe(C){let x=t.spec().tokens.menuIcons,P=h(C,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(X(P,"Menu links show",ye([{value:"",label:"Words only (the layout's own)"},...Object.entries(oc).map(([E,O])=>({value:E,label:O}))],x?.show??"",E=>t.change(O=>{E?O.tokens.menuIcons={...O.tokens.menuIcons??{tile:"none"},show:E}:delete O.tokens.menuIcons},!0))),!x)return;X(P,"Tile",ye(Object.entries(nc).map(([E,O])=>({value:E,label:O})),x.tile,E=>t.change(O=>O.tokens.menuIcons.tile=E)));let A=x.size??(x.show==="icons"?20:16);X(P,"Icon size",Ge(Us[0],Us[1],1,A,E=>`${E} px`,E=>t.change(O=>O.tokens.menuIcons.size=E)))}function ke(C){he(C,["header","navigation"]),ge(C,["board","nav"]),xe(C),re(C,["header","navigation"]),ze(C,"header"),Le(C,["header"],[])}function Pe(C){let x=t.spec().tokens.forumImages;he(C,["index","boardStats"]),ge(C,["category","forum"],"forum titles on the Topic list too");let P=h(C,"Forum images","Admins paste an image into each forum's description.");X(P,"Style",ye([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],x.style,E=>t.change(O=>O.tokens.forumImages.style=E))),X(P,"Shape",ye([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],x.shape,E=>t.change(O=>O.tokens.forumImages.shape=E))),!!t.parts.find(E=>E.id===t.spec().parts.index.part)?.slots?.row?.grid?P.append(T("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):X(P,"Where it sits",ye([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],x.place??"auto",E=>t.change(O=>O.tokens.forumImages.place=E))),X(P,"Keep in view",ye(["top","center","bottom"].map(E=>({value:E,label:Ls(E)})),x.focus,E=>t.change(O=>O.tokens.forumImages.focus=E))),re(C,["category","forum","stats"]),ce(C,"small","Header and menu, Topic list, Posts"),Le(C,[],["forums","stats"])}function kt(C){he(C,["topicList"]),ge(C,["topic"]),re(C,["topic"]),Le(C,[],["topics"])}function Se(C){he(C,["postRow"]),ge(C,["postname","posttext"]),re(C,["post","miniprofile"]),ce(C,"post"),ze(C,"post"),Le(C,["posts"],["posts"])}function Fe(C){he(C,["profile"]),ge(C,["profilename"]),re(C,["profile"]),ce(C,"profile"),ze(C,"profile"),Le(C,[],["profile"])}function ee(C){he(C,["memberList"]),ge(C,["membername"]),re(C,["member"]),ce(C,"member"),Le(C,[],["members"])}let se={skin:M,header:ke,index:Pe,topics:kt,posts:Se,profile:Fe,members:ee};function We(){let C=e.scrollTop,x=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let P=()=>{e.scrollTop=C,Math.abs(window.scrollY-x)>1&&window.scrollTo(window.scrollX,x)};requestAnimationFrame(()=>{P(),requestAnimationFrame(()=>{P(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let A=T("div",{class:"tune-head"});A.append(T("h2",{},"Fine-tune")),e.append(A),e.append(Am());let E=t.picked?.();if(E&&E.address!==i){i=E.address;let O=(E.piece??E.address).split(/[.@/]/)[0],D=Bh[O];D&&D!==r&&(r=D,s.add(D))}if(E||(i=""),E&&w(e,E),c.matches&&e.append(T("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),l.matches){let O=qe("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),D=T("div");for(let[V,R]of Object.entries(In)){O.append(qe("wa-tab",{slot:"nav",panel:V},R));let $=qe("wa-tab-panel",{name:V});V===r&&(D=T("div",{class:"tune-area",id:"tune-area","data-area":V}),$.append(D)),O.append($)}O.addEventListener("wa-tab-show",V=>{let R=V.detail?.name;!R||R===r||!(R in In)||(r=R,Fs(R),setTimeout(()=>{We(),e.querySelector(`wa-tab[panel="${R}"]`)?.focus()}))}),e.append(O),se[r](D),a.add(r)}else for(let[O,D]of Object.entries(In)){let V=ii("tune-area-fold",D,s.has(O),H=>{H?(s.add(O),Fs(O)):s.delete(O)});V.setAttribute("appearance","outlined");let R=T("div",{class:"tune-area","data-area":O});V.append(R),e.append(V);let $=r;r=O,se[O](R),a.add(O),r=$}_()}let mt=[],Dt="",$m={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Il(C){for(let x=C.previousElementSibling;x;x=x.previousElementSibling)if(x.classList.contains("tune-sub-head"))return`${x.textContent}: ${C.dataset.find}`.trim();return(C.dataset.find??"").trim()}function zl(){let C={open:new Set(n),area:r,warnBox:p,floorBox:u},x=[];for(let P of Object.keys(In)){let A=T("div");r=P;try{se[P](A)}catch{continue}for(let E of A.querySelectorAll("wa-details.tune-group")){let O=E.getAttribute("summary")??"";x.push({area:P,group:O,label:""});for(let D of E.querySelectorAll(".tune-row[data-find]")){let V=Il(D);V&&!x.some(R=>R.area===P&&R.group===O&&R.label===V)&&x.push({area:P,group:O,label:V})}}}n.clear();for(let P of C.open)n.add(P);r=C.area,p=C.warnBox,u=C.floorBox,mt=x}function Fl(C){let x=C.toLowerCase().split(/\s+/).filter(Boolean).map(A=>$m[A]??A);if(!x.length)return[];let P=mt.map(A=>{let E=`${A.label} ${A.group} ${In[A.area]}`.toLowerCase();if(!x.every(D=>E.includes(D)))return null;let O=(A.label||A.group).toLowerCase();return{f:A,score:x.every(D=>O.includes(D))?A.label?1:0:2}}).filter(A=>!!A);return P.sort((A,E)=>A.score-E.score),P.slice(0,12).map(A=>A.f)}function Bl(C){r=C.area,s.add(C.area),n.add(`${C.area}:${C.group}`),Dt="",Fs(C.area),We(),setTimeout(()=>{let x=[...e.querySelectorAll(`.tune-area[data-area="${C.area}"] wa-details.tune-group`)].find(A=>A.getAttribute("summary")===C.group);if(!x)return;x.open=!0;let P=C.label&&[...x.querySelectorAll(".tune-row[data-find]")].find(A=>Il(A)===C.label)||x;P.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),P.classList.add("tune-found"),setTimeout(()=>P.classList.remove("tune-found"),2400),P.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function Am(){let C=T("div",{class:"tune-search",role:"search"}),x=T("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});x.value=Dt;let P=T("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),A=()=>{if(P.textContent="",!Dt.trim())return;let E=Fl(Dt);if(!E.length){P.append(T("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let O of E){let D=T("button",{type:"button",class:"tune-search-hit"});D.append(T("span",{class:"tune-search-name"},O.label||O.group),T("span",{class:"tune-search-where"},O.label?`${In[O.area]} \u203A ${O.group}`:In[O.area])),D.addEventListener("click",()=>Bl(O)),D.addEventListener("keydown",V=>{let R=[...P.querySelectorAll(".tune-search-hit")],$=R.indexOf(D);if(V.key==="ArrowDown")(R[$+1]??R[0])?.focus();else if(V.key==="ArrowUp")($===0?x:R[$-1])?.focus();else if(V.key==="Escape")x.focus();else return;V.preventDefault()}),P.append(D)}};return x.addEventListener("focus",()=>{mt=[],setTimeout(()=>{mt.length||zl(),A()})}),x.addEventListener("input",()=>{Dt=x.value,mt.length||zl(),A()}),x.addEventListener("keydown",E=>{if(E.key==="Enter"){let O=Fl(Dt)[0];O&&Bl(O),E.preventDefault()}else E.key==="ArrowDown"?(P.querySelector(".tune-search-hit")?.focus(),E.preventDefault()):E.key==="Escape"&&Dt&&(Dt="",x.value="",A(),E.preventDefault())}),C.append(x,P),C}function Fs(C){let x=b1[C];x&&t.showPage?.(x)}return{refresh:_,redraw:We}}var S1="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",C1=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(S1)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,L1=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function jh(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${L1(o)}<\/script>`;return e.replace("</head>",()=>`${C1}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var zn=e=>!!e&&typeof e=="object"&&!Array.isArray(e),bl={light:"#000000",dark:"#000000"},E1={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:bl,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:bl,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:bl,strength:.25,inset:!0}]},$1={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function A1(e){let t={};for(let[o,n]of Object.entries(e))switch(o){case"background":e.gradient||(t.fill?t.fill.color=n:t.fill={color:n});break;case"gradient":t.fill={...zn(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:n}]};break;case"padX":t.padding={...zn(t.padding)?t.padding:{},l:n,r:n};break;case"padY":t.padding={...zn(t.padding)?t.padding:{},t:n,b:n};break;case"border":{if(!zn(n))break;let{sides:r,...i}=n;t.borders={[$1[String(r)]??"all"]:i};break}case"radius":t.corners={all:n};break;case"width":t.box={w:{px:n}};break;case"shadow":t.shadows=structuredClone(E1[String(n)]??[]);break;default:t[o]=n}return t}function Wh(e){let t=zn(e.tokens)?e.tokens:void 0;!t||!zn(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([o,n])=>[o,zn(n)?A1(n):n])))}var ai=2,M1=3,Uh=4,Bt={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},Fn=class extends Error{},Xe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),T1=(e,t)=>JSON.stringify(e)===JSON.stringify(t),qh=e=>Zt.includes(e),Zh=e=>Jt.includes(e)?e:void 0;function Jh(e,t){if(!Xe(e))throw new Fn("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3&&o!==4)throw typeof o=="number"&&o>Uh?new Fn(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new Fn(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),r=new Set,i=d=>(o!==4&&Wh(d),d.specVersion=Uh,{spec:d,notes:[...r]});if(o===3||o===4)return _1(n,t)&&(R1(n),Yh(n,t,r),wl(n)),Si(n),i(n);if(o===2)return Yh(n,t,r),wl(n),i(Xh(n));let s=Xe(n.parts)?n.parts:{},a={},l=t.migrations.filter(d=>d.version<=ai);for(let d of Ze){let u=s[d];if(!Xe(u))continue;let m=t.parts[u.part];for(let h of l)O1(u,h.slotRenames[u.part]??{},h.oldDefaults[u.part]??{},m,r);a[d]=P1(u,m,r)}for(let d of Gh(a,t).values()){let u=0;for(let m of d){let h=a[m.section]?.slots?.[m.slot];if(h)for(let f of[...h.pieces,...h.held??[]])je(f.entry)||(f.id=`c${++u}`)}}for(let d of l){for(let u of Ze){let m=a[u];if(m){for(let[h,f]of Object.entries(d.retired[m.part]??{}))if(h in m.modifiers){if(m.modifiers[h]===!1){let L=t.parts[m.part];for(let[v,k]of Object.entries(L?.slots??{})){let w=m.slots?.[v]??uo(k);if(!w.pieces.some(_=>_.id===f)&&!w.held?.some(_=>_.id===f))continue;let b={...w,pieces:w.pieces.filter(_=>_.id!==f)};w.held&&(b.held=w.held.filter(_=>_.id!==f)),vl(m,v,k,b)}r.add(Bt.retired)}delete m.modifiers[h]}}}Qh(n,d.addressRenames)}for(let d of Gh(a,t).values()){let u=new Map;for(let h of d)for(let f of h.def.default)u.set(f,(u.get(f)??0)+1);let m=new Map;for(let h of d){let f=a[h.section],L=b=>{if(!je(b.entry))return!0;let _=(m.get(b.id)??0)+1;return m.set(b.id,_),_<=Math.max(1,u.get(b.id)??0)?!0:(r.add(Bt.dropped),!1)},v=h.arrangement,k=v.pieces.filter(L),w=v.held?.filter(L);(k.length!==v.pieces.length||w?.length!==v.held?.length)&&vl(f,h.slot,h.def,{...v,pieces:k,...w?{held:w}:{}})}}for(let d of Ze)a[d]&&(s[d]=a[d]);let c=n.moves;if(Xe(c))for(let d of Object.values(c))Xe(d)&&Array.isArray(d.order)&&r.add(Bt.order),Xe(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(Bt.elementNudges);delete n.moves;let p=n.tokens;if(Xe(p)&&"positions"in p){let d=p.positions;Xe(d)&&Object.keys(d).length&&r.add(Bt.positions),delete p.positions}return n.specVersion=ai,n.libraryVersion=t.version,wl(n),i(Xh(n))}function Gh(e,t){let o=new Map;for(let n of Ze){let r=e[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=a.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${a.template}`,c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:r.slots?.[s]??uo(a)}),o.set(l,c)}}return o}function wl(e){let t=Xe(e.parts)?e.parts:{},o=Xe(e.layout)&&Xe(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t))if(Xe(r)){for(let[i,s]of Object.entries(r.slots??{})){let a=s.held??[],l=s.grid?s.pieces.reduce((u,m)=>Math.max(u,m.cell?m.cell.r+m.cell.h-1:0),0):0,c=a.map(({cell:u,...m})=>{let h={...m,hidden:!0};return s.grid&&l<Ye&&(h.cell={c:1,w:s.grid.cols,r:++l,h:1}),h}),{held:p,...d}=s;o[jt(r.part,i)]={...d,pieces:[...s.pieces,...c]}}delete r.slots}let n=Xe(e.layout)?e.layout.page:void 0;Object.keys(o).length||n?e.layout={boxes:o,...n?{page:n}:{}}:delete e.layout,e.specVersion=M1}function R1(e){let t=Xe(e.parts)?e.parts:{},o=Xe(e.layout)&&Xe(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t)){if(!Xe(r))continue;let i=`slot:${r.part}/`;for(let[s,a]of Object.entries(o)){if(!s.startsWith(i))continue;let l=a.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(r.slots??={})[s.slice(i.length)]={...a,pieces:a.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let n=Xe(e.layout)?e.layout.page:void 0;n?e.layout={boxes:{},page:n}:delete e.layout,e.specVersion=ai}function _1(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:ai;return t.migrations.some(n=>n.version>o)}function Xh(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function O1(e,t,o,n,r){let i=new Map;for(let[s,a]of Object.entries(t))i.set(a,[...i.get(a)??[],s]);for(let[s,a]of i)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[s]??[]],p=d=>{if(je(d)&&c.includes(d))return r.add(Bt.dropped);c.push(d)};for(let d of a)for(let u of e.slots?.[d]??o[d]??[])p(u);if(!e.slots?.[s]){let d=new Set(a.flatMap(u=>o[u]??[]));(n?.slots[s]?.default??[]).forEach((u,m)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(m,c.length),0,u)})}(e.slots??={})[s]=c.slice(0,Mt)}for(let c of a)e.pieces?.[c]&&(e.pieces[s]={...e.pieces[c],...e.pieces[s]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&r.add(Bt.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function P1(e,t,o){let n={part:e.part,modifiers:{...Xe(e.modifiers)?e.modifiers:{}}},r=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let i of r){let s=t?.slots[i];if(!s){(e.slots?.[i]?.length||e.grid?.[i]?.held?.length)&&o.add(Bt.dropped);continue}vl(n,i,s,I1(s,e.slots?.[i],e.layout?.[i],e.grid?.[i],e.pieces?.[i],o))}return n}function vl(e,t,o,n){if(T1(n,uo(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function I1(e,t,o,n,r,i){let s=[],a=new Set;(t??e.default).forEach((f,L)=>{let v=ot(f);if(!(e.kinds.includes(v)&&(je(f)?!qh(v)&&!a.has(v):qh(v))))return i.add(Bt.dropped);je(f)&&a.add(v),s.push({piece:Kh({id:je(f)?v:"c0",entry:structuredClone(f)},r),index:L})}),o?.nudge&&Object.values(o.nudge).some(f=>Array.isArray(f)&&(f[0]||f[1]))&&i.add(Bt.nudges);let c=s.slice(0,Mt),p=(n?.held??[]).map(f=>f.entry).filter(f=>{let L=f!==void 0&&e.kinds.includes(ot(f))&&(!je(f)||!a.has(f));return L?je(f)&&a.add(f):i.add(Bt.dropped),L}).map(f=>Kh({id:je(f)?f:"c0",entry:structuredClone(f)},r)).slice(0,Math.max(0,Mt-c.length)),d=e.grid??(n?ln:void 0);if(d){let f={...Un(d)};return n&&(n.cols&&(f.cols=n.cols),n.rows&&(f.rows=n.rows),n.gapX!==void 0&&(f.gapX=n.gapX),n.gapY!==void 0&&(f.gapY=n.gapY),n.rowMin!==void 0&&(f.rowMin=n.rowMin)),{pieces:ki(c.map(v=>v.piece),f.cols,d.place,(v,k)=>n?.cells?.[c[k].index]),grid:f,...p.length?{held:p}:{}}}p.length&&i.add(Bt.dropped);let u=z1(c,o);if(u.every(f=>f.items.length===1&&!f.align))return{pieces:c.map(f=>f.piece)};let m=[],h=0;for(let f of u)for(let L=0;L<f.items.length;L+=12){let v=f.items.slice(L,L+12);h+=1;let k=v.length,w=Math.floor(12/k),b=1;v.forEach((_,N)=>{let W=N===k-1?13-b:w,F={c:b,w:W,r:h,h:1},U=f.align==="between"?N===0?"start":N===k-1?"end":"center":Zh(f.align);U&&(F.x=U),m.push({..._,cell:F}),b+=W})}return{pieces:m,grid:Un(ln)}}function Kh(e,t){let o=je(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function z1(e,t){let o=[],n=0;return e.forEach(({piece:r,index:i},s)=>{let a=t?.row?.[i];for(s>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,i)=>{let s=t?.align?.[String(i)];(s==="between"||Zh(s))&&(r.align=s)}),o.filter(r=>r.items.length)}function Qh(e,t){let o=e.tokens;if(!Xe(o)||!Xe(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,i])=>[t[r]??r,i]))}function Yh(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:ai,r=t.migrations.filter(s=>s.version>n);if(!r.length)return;let i=Xe(e.parts)?e.parts:{};for(let s of r){for(let a of Object.values(i))if(Xe(a)){for(let[l,c]of Object.entries(s.slotRenames[a.part]??{})){let p=a.slots?.[l];if(p)if(delete a.slots[l],a.slots[c]){let d=a.slots[c],u=new Set([...d.pieces,...d.held??[]].map(h=>h.id)),m=[...p.pieces,...p.held??[]].filter(h=>!u.has(h.id)).map(({cell:h,...f})=>f);m.length<p.pieces.length+(p.held?.length??0)&&o.add(Bt.dropped),d.grid?d.held=[...d.held??[],...m].slice(0,Mt):d.pieces=[...d.pieces,...m].slice(0,Mt)}else a.slots[c]=p}for(let[l,c]of Object.entries(s.retired[a.part]??{}))if(!(!Xe(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let p of Object.values(a.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete a.modifiers[l]}}Qh(e,s.addressRenames)}e.libraryVersion=t.version}var Es=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var $s=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new Es;spec(){return this.current}dispatch(t){let o=yh(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var D1=["index","forum","topic","profile","members"],As=class extends Error{},Pt=()=>{throw new As},Kt=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Pt(),At=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:Pt(),kl=e=>typeof e=="number"&&Number.isFinite(e)?e:Pt(),yl=e=>typeof e=="boolean"?e:Pt(),Ot=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:Pt(),Po=(e,t)=>t.includes(e)?e:Pt();function Sl(e){let t=Kt(e);return{section:Po(t.section,Ze),slot:Ot(t.slot,40,/^[\w-]+$/)}}function Bn(e){let t=Kt(e),o=Ot(t.id,200);return!ea.test(o)&&!$r.test(o)&&!co.test(o)&&!Ve(o)&&Pt(),{...Sl(t),id:o}}function H1(e){let t=Kt(e);return t.piece!==void 0?{piece:Bn(t.piece)}:{address:Ot(t.address,200,Gs)}}function V1(e){let t=Kt(e),o={c:At(t.c,1,Vt),w:At(t.w,1,Vt),r:At(t.r,1,Ye),h:At(t.h,1,Ye)};return t.x!==void 0&&(o.x=Po(t.x,Jt)),t.y!==void 0&&(o.y=Po(t.y,Jt)),o}function xl(e){let t=Kt(e);return t.kind==="insert"?{kind:"insert",slot:Sl(t.slot),index:At(t.index,0,Mt)}:t.kind==="cell"?{kind:"cell",slot:Sl(t.slot),cell:V1(t.cell)}:Pt()}function j1(e){let t=Kt(e);if(t.t==="addBox")return{t:"addBox",region:Po(t.region,Ht),index:At(t.index,0,br.length+8)};let o=typeof t.container=="string"&&Vs(t.container)?t.container:Pt();switch(t.t){case"removeBox":return Hs.test(o)?{t:"removeBox",container:o}:Pt();case"region":return{t:"region",container:o,region:Po(t.region,Ht),index:At(t.index,0,br.length+8)};case"size":{if(t.size===null)return{t:"size",container:o,size:null};let n=Kt(t.size),r={};return n.width!==void 0&&(r.width=n.width==="full"?"full":{px:At(Kt(n.width).px,200,2e3)}),n.align!==void 0&&(r.align=Po(n.align,["start","center","end"])),n.minHeight!==void 0&&(r.minHeight=At(n.minHeight,0,800)),{t:"size",container:o,size:r}}}return Pt()}function W1(e){let t=Kt(e),o={a:Ot(t.a,200,Gs),tag:Ot(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=Ot(t.text,200)),t.fg!==void 0&&(o.fg=Ot(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Pt(),o.bg=t.bg.map(n=>Ot(n,200))),t.theme!==void 0&&(o.theme=Po(t.theme,["light","dark"])),t.now!==void 0){let n=Kt(t.now);Object.keys(n).length>30&&Pt(),o.now=Object.fromEntries(Object.entries(n).map(([r,i])=>[Ot(r,30,/^\w+$/),typeof i=="number"?kl(i):Ot(i,80)]))}return o}function tm(e){try{let t=Kt(e),o=At(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:Bn(t.piece),target:xl(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:xl(t.target)};case"dropEl":return{t:"dropEl",gen:o,el:Ot(t.el,200,xi),target:xl(t.target)};case"hideEl":return{t:"hideEl",gen:o,el:Ot(t.el,200,xi)};case"page":return{t:"page",gen:o,edit:j1(t.edit)};case"resize":return{t:"resize",gen:o,piece:Bn(t.piece),c:At(t.c,1,Vt),r:At(t.r,1,Ye),w:At(t.w,1,Vt),h:At(t.h,1,Ye)};case"remove":return{t:"remove",gen:o,piece:Bn(t.piece)};case"copy":return{t:"copy",gen:o,piece:Bn(t.piece)};case"layer":return{t:"layer",gen:o,piece:Bn(t.piece),to:Po(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:H1(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return Pt();let r={t:"select",gen:o,ref:n,chain:t.chain.map(W1)};return t.piece!==void 0&&t.piece!==null&&(r.piece=Bn(t.piece)),t.open===!0&&(r.open=!0),r}case"scroll":{let n=Kt(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Ot(n.value,200),offset:kl(n.offset),top:kl(n.top)}}}case"key":return{t:"key",gen:o,key:Ot(t.key,20),ctrl:yl(t.ctrl),meta:yl(t.meta),shift:yl(t.shift)};case"found":return{t:"found",gen:o,count:At(t.count,0,1e6)};case"go":return{t:"go",gen:o,page:Po(t.page,D1)};default:return null}}catch(t){if(t instanceof As)return null;throw t}}var U1=4e3,Ms=class{constructor(t,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let i=o.cloneNode(!1);i.id=`${o.id}-b`,o.after(i),this.frames=[o,i],t.style.position="relative";for(let s of this.frames)Object.assign(s.style,{position:"absolute",top:"0",left:"0"});this.hide(i),addEventListener("message",s=>this.receive(s))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),U1)}toFrame(t,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),i=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(t-r.left)/i,y:(o-r.top)/i}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(r=>r.contentWindow===t.source);if(o<0)return;let n=tm(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var q1={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},G1={link:"Your own link",fact:"Your own fact",text:"Your own words"},yt=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n},Ts=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=yt("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(yt("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}o.append(yt("p",{class:"small pv-drawer-note"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."));let r=this.host.spec(),i=this.host.lib(),s=new Set(q1[this.host.page()]),a=[];for(let[l,c]of St(r,i)){let p=c.filter(b=>s.has(b.section));if(!p.length)continue;let d=p[0].section,u=yt("div",{class:"pv-drawer-group"},yt("h3",{},this.host.componentName(l,d)));for(let b of p)for(let _ of Eo(b.arrangement)){let N=this.chip(`\u21A9 ${ut(_)}`,"pv-chip pv-chip-back"),W={section:b.section,slot:b.slot,id:_.id};this.drag(N,()=>({entry:null,kind:ot(_.entry),own:je(_.entry),piece:W})),u.append(N)}let m=new Set(un(c).filter(b=>je(b.entry)).map(b=>ot(b.entry))),h=[...new Set(p.flatMap(b=>b.def.kinds))],f=b=>ao[b]??b,L=b=>p.some(_=>i.scope?.[_.def.blocks[b]??""]?.copyable!==!1),v=h.filter(b=>!Zt.includes(b));for(let b of[...v.filter(_=>!m.has(_)),...v.filter(_=>m.has(_)&&L(_))]){let _=this.chip(m.has(b)?`${f(b)} (another)`:f(b),"pv-chip");_.dataset.kind=b;let N=p.map(W=>W.def.blocks[b]).find(W=>W);this.drag(_,()=>({entry:b,kind:b,own:!0,...N?{block:N}:{}})),u.append(_)}let k=p[0].def.template,w=new Map;for(let[,b]of St(r,i))for(let _ of b)for(let N of _.arrangement.pieces){let W=ot(N.entry),F=Wt(_.def,N),U=F?i.scope?.[F]:void 0;!F||!U||!je(N.entry)||h.includes(W)||w.has(W)||!U.copyable||!U.fits.includes(k)||w.set(W,F)}for(let[b,_]of w){let N=this.chip(f(b),"pv-chip");N.dataset.kind=b,N.dataset.block=_,this.drag(N,()=>({entry:b,kind:b,own:!0,block:_})),u.append(N)}for(let b of Zt){if(!h.includes(b))continue;let _=this.made.get(`${l}:${b}`);if(_){let W=this.chip(`${ut({entry:_})}`,"pv-chip pv-chip-own");this.drag(W,()=>({entry:_,kind:b,own:!1})),u.append(W)}let N=yt("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===b)},`${G1[b]}\u2026`);N.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===b?null:{key:l,kind:b},this.draw()}),u.append(N),this.form?.key===l&&this.form.kind===b&&u.append(this.ownForm(l,b))}u.children.length>1&&a.push(u)}a.length||o.append(yt("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}chip(t,o){return yt("button",{type:"button",class:o},t)}ownForm(t,o){let n=yt("form",{class:"pv-drawer-form"}),r=yt("p",{class:"tune-note tune-slot-error",role:"alert"}),i=(a,l)=>{let c=yt("input",l);return n.append(yt("label",{class:"tune-row"},a,c)),c},s;if(o==="link"){let a=i("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});s=()=>lo(a.value.trim())?Dn(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=i("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});s=()=>lo(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=yt("textarea",{name:"text",maxlength:String(fi),rows:"3",required:""});n.append(yt("label",{class:"tune-row"},"Your words",a)),s=()=>Hn(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${fi} characters, with no < or >.`}return n.append(yt("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",a=>{a.preventDefault();let l=s();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,i=n.clientX,s=n.clientY,a=null;try{t.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,p=(v,k)=>{let w=c.getBoundingClientRect();return v<w.left||v>w.right||k<w.top||k>w.bottom?{x:-1e5,y:-1e5}:l.toFrame(v,k)},d=v=>{if(v.pointerId===r){if(!a){if(Math.hypot(v.clientX-i,v.clientY-s)<4)return;let k=o();this.host.arm(k.entry,k.block),l.post({t:"armAdd",kind:k.kind,own:k.own,...k.block?{block:k.block}:{},...k.piece?{piece:k.piece}:{}}),a=yt("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a)}a.style.left=`${v.clientX}px`,a.style.top=`${v.clientY}px`,l.post({t:"pointer",phase:"move",...p(v.clientX,v.clientY)})}},u=v=>{t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",m),t.removeEventListener("pointercancel",h),removeEventListener("keydown",f,!0),removeEventListener("blur",L),a&&(a.remove(),v?l.post({t:"pointer",phase:"up",...p(v.clientX,v.clientY)}):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0})))},m=v=>v.pointerId===r&&u(v),h=v=>v.pointerId===r&&u(null),f=v=>{v.key==="Escape"&&a&&(v.preventDefault(),v.stopImmediatePropagation(),u(null))},L=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",m),t.addEventListener("pointercancel",h),addEventListener("keydown",f,!0),addEventListener("blur",L)})}};async function li(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function om(){try{return!!(await li("/api/me")).user}catch{return!1}}var nm=()=>li("/api/skins"),rm=e=>li(`/api/skins/${encodeURIComponent(e)}`),im=(e,t,o)=>li("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:am(t)})}),sm=e=>li(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function Cl(e){return!!e.images.background?.startsWith("blob:")}function am(e){if(!Cl(e))return e;let t=structuredClone(e);return delete t.images.background,t}var Ll="musewith-preview-draft";function lm(){try{let e=JSON.parse(localStorage.getItem(Ll)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function cm(e){try{localStorage.setItem(Ll,JSON.stringify({...e,spec:am(e.spec)}))}catch{}}function Rs(){try{localStorage.removeItem(Ll)}catch{}}var Ps=matchMedia(gl),X1="/skin-builder/preview/pack/",El=new Map;function on(e){return El.has(e)||El.set(e,fetch(X1+e).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),El.get(e)}var Z={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},Al=new Map,Nt,pr=[];function K1(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>t[i]??i).join("")}${n}`)}var le=e=>document.getElementById(e);function so(){let e=Al.get(Z.spec);if(!e){let t=(pr.find(o=>o.id===Z.spec)??pr[0]).spec;Al.set(Z.spec,e=new $s(Nt,t,Y1))}return e}var ko=()=>so().spec();function Y1(e,t){t!=="load"&&Tl(),Pl(),t!=="look"&&(t!=="edit"&&ur(),zs?.(),Fo())}function Ml(e,t=[]){try{let o=Jh(e,Nt),n=[...new Set([...t,...o.notes])];return n.length&&xt(n.join(" ")),o.spec}catch(o){return xt(o instanceof Fn?o.message:"This skin couldn't be opened."),null}}var zo,dr=null,vm=null,ym=()=>!1,_s=e=>`${e.section}/${e.slot}/${e.id}`;function Z1(e){switch(e.t){case"scroll":Z.scroll=e.anchor;return;case"select":if(!e.ref){if(!Z.selected)return;ur(),zs?.();return}Z.selected=o2(e.chain,e.piece?_s(e.piece):void 0),Z.selectedRef=e.ref,xm?.();return;case"drop":{let t=Z.selectedRef;t&&"piece"in t&&_s(t.piece)===_s(e.piece)&&(Z.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Io({t:"drop",piece:e.piece,target:e.target});return}case"add":dr&&e.target&&Io({t:"add",entry:dr.entry,...dr.block?{block:dr.block}:{},target:e.target}),dr=null;return;case"resize":Io({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h});return;case"remove":Z.selected?.piece?.startsWith(_s(e.piece))&&ur(),Io({t:"remove",piece:e.piece});return;case"dropEl":Io({t:"dropEl",el:e.el,target:e.target});return;case"page":Io(e.edit);return;case"hideEl":ur(),Io({t:"hideEl",el:e.el});return;case"layer":Io({t:"layer",piece:e.piece,to:e.to});return;case"copy":Io({t:"copy",piece:e.piece});return;case"key":ym({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"found":{if(!So)return;let t=e.count===0?So.pages.shift():void 0;t?(Z.page=t,Z.scroll=null,Fo()):So=null;return}case"go":Z.page=e.page,Z.scroll=null,Fo();return}}function Io(e){So=null;let t=so().dispatch(e);t.ok?t.notes.length&&xt(t.notes.join(". ")+"."):xt(t.reason)}var Ee={id:"",spec:null,list:[],max:25,member:!1},xt=e=>le("pv-save-status").textContent=e;function Pl(){let e=Al.get(Z.spec);le("pv-undo").disabled=!e?.canUndo(),le("pv-redo").disabled=!e?.canRedo()}var dm;function Tl(){clearTimeout(dm),dm=setTimeout(()=>cm({base:Z.spec,...Ee.id?{savedId:Ee.id}:{},name:le("pv-name").value,spec:ko()}),400)}var $l=()=>{};function Is(){if(le("pv-back").textContent=Ee.id?"Back to saved":"Start over",le("pv-login").hidden=Ee.member,le("pv-save-tools").hidden=!Ee.member,!Ee.member)return;le("pv-save").textContent=Ee.id?"Save changes":"Save",le("pv-save-new").hidden=!Ee.id,le("pv-delete").hidden=!Ee.id;let e=le("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:Ee.list.length?`Your saved skins (${Ee.list.length} of ${Ee.max})`:"No saved skins yet"}),...Ee.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=Ee.id,e.disabled=!Ee.list.length}async function Rl(){let e=await nm();Ee.list=e.skins,Ee.max=e.max}async function pm(e,t){xt("Opening\u2026");try{let o=await rm(e);xt(`Opened ${o.name}.`);let n=Ml(o.spec,o.notes);if(!n)return;Ee.id=o.id,Ee.spec=structuredClone(n),le("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Rs(),so().load(n,!0)}catch(o){xt(o.message)}Is(),t(),Fo()}async function um(e){let t=le("pv-name"),o=t.value.trim()||ko().board.name;t.value=o;let n=ko();xt("Saving\u2026");try{let r=await im(o,n,e?void 0:Ee.id||void 0);Ee.id=r.id,Ee.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await Rl(),Rs(),xt(`Saved ${r.name}.${Cl(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){xt(r.message)}Is()}var So=null;function hm(){So&&zo.post({t:"find",hex:So.hex,kind:So.kind})}var xm;function ur(){Z.selected=null,Z.selectedRef=null}var km=new Map;function Sm(e){let[t,o,...n]=e.split("/"),r=n.join("/");return!t||!o||!r||!Ze.includes(t)?null:{section:t,slot:o,id:r}}function J1(e){let t=Sm(e);if(!t)return[];let o=ko().parts[t.section],n=Ut(ko(),Nt).parts[o.part]?.slots[t.slot];if(!n)return[];let r=pn(ko(),t.section,n,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(mi[r.entry]??[]).filter(i=>n.kinds.includes(i))}var Cm={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},Q1={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Lm(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[r,i]=t.split("/");return i==="wrapper"?e2[r.split(".")[0]]??"Page":Cm[i]??"Page"}let o=t.replace(/~\d+$/,""),n=km.get(o)??Nt.scope?.[o]?.kind;return n?ao[n]??"Piece":"Piece"}var e2={header:"Header",navigation:"Menu"};function mm(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${Lm(e.a)}: ${Q1[e.tag]??"box"}${o?` "${o}"`:""}`}function Em(e){let t=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var _l=e=>{let t=Em(e);return t&&t.alpha>0?t.hex:""};function t2(e){if(!Array.isArray(e))return"";let t=e.map(n=>Em(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=Uo(o,t[n].hex,Math.min(1,t[n].alpha));return o}function fm(e,t){let o=_l(String(e.fg??"")),n=t2(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function o2(e,t){let o=e[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:mm(o),parents:e.slice(1).map(i=>({address:i.a,name:mm(i),seen:fm(i,o.theme)})),seen:fm(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:_l(String(n.color??"")),background:_l(String(n.background??"")),width:r("width"),pic:n.pic===1,guard:n.guard===1},phone:Z.width==="phone",...t?{piece:t}:{}}}var gm=0,n2=0;function r2(e,t,o=""){let n={};for(let[,r]of St(e,Nt))for(let{section:i,slot:s,def:a,arrangement:l}of r){let c={component:Vo(i,a.template),takes:a.kinds,template:a.template,mode:l.grid?"grid":"flow",axis:a.axis,part:e.parts[i]?.part},p=Object.fromEntries(l.pieces.flatMap(u=>{let m=Wt(a,u);return m?[[u.id,m]]:[]}));Object.keys(p).length&&(c.pieceBlocks=p),l.lined&&(c.lined=!0);let d=l.grid||l.lined?l:Ar(l,a);if(d.grid){c.cols=d.grid.cols;let u=d.pieces.filter(f=>!f.hidden);c.cells=u.map(f=>({id:f.id,cell:f.cell}));let m=Object.fromEntries(u.filter(f=>f.layer).map(f=>[f.id,f.layer]));Object.keys(m).length&&(c.layers=m);let h=a.grid?.place??a.layout?.cells??{};c.sizes=Object.fromEntries(Object.entries(h).map(([f,L])=>[f,{w:L.w,h:L.h}]))}n[`${i}/${s}`]=c}return{gen:t,mode:Z.width==="phone"||Ps.matches?"pick":"edit",slots:n,scope:a2(),...Nt.elements?{elements:i2(o)}:{},page:Ai(e,Nt),nav:dn(e,Nt),names:ao,selected:Z.selectedRef??(Z.selected?{address:Z.selected.address}:null),scroll:Z.scroll}}function i2(e){let t={};for(let o of e.matchAll(/data-mw-el="([^"]+)"/g)){let n=o[1].replace(/~\d{1,2}@/,"@"),r=Nt.elements?.[n];r&&(t[n]=r)}return t}var s2=null;function a2(){return s2??=Object.fromEntries(Object.entries(Nt.scope??{}).map(([e,t])=>[e,gs(t)]))}var Ol={},zs=null;async function Fo(){let e=++gm,t=le("pv-status");t.textContent="Loading\u2026";try{let o=ko();Pl();let[n,r,i]=await Promise.all([on("base.json"),on(`pages/${Z.page}.json`),on("blocks.json")]),s=Object.values(o.parts).map(f=>f.part),a={};await Promise.all(s.map(async f=>a[f]=await on(`parts/${f}.json`)));for(let f of Object.values(a))for(let L of Object.values(f.manifest.slots??{}))for(let[v,k]of Object.entries(L.blocks))k&&km.set(k,v);if(e!==gm)return;let l={};for(let f of Ze){let L=a[o.parts[f].part];Object.assign(l,ih(ps(L.manifest,o.layout?.page),qn(o,f),v=>L.blocks[v]?.fields??i[v]?.fields))}sh(o.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(Ol)&&(Ol=l,zs?.());let c=o.tokens.themes,p=!!c.light,d=!!c.dark;Z.theme==="dark"&&!d&&(Z.theme="light"),Z.theme==="light"&&!p&&(Z.theme="dark");for(let f of document.querySelectorAll("[data-theme-pick]")){let L=f.dataset.themePick;f.hidden=L==="dark"?!d:!p}let u=ph(o,{base:n,page:r,parts:a,blocks:i},Z.page,{theme:Z.theme,markPieces:!0,inspect:!0}).html,m=Z.viewer==="member"?K1(u):u,h=++n2;zo.show(jh(fh(mh(m).html),r2(o,h,m),'"use strict";(()=>{var Wt=Object.defineProperty;var Xt=(n,e,t)=>e in n?Wt(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var R=(n,e,t)=>Xt(n,typeof e!="symbol"?e+"":e,t);var Xe=["top","under","left","right","bottom"],Ke=["header","navigation","crumbs"],Ye=/^box:c([1-9]\\d?)$/;var X=n=>Ye.test(n),we=n=>Ke.includes(n)||X(n);var je={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Kt={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},ee=n=>X(n)?"Your box":Kt[n];function Ve(n,e){return X(n)?[...Xe]:n==="header"?["top","under","left","right"]:n==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Se="[data-mw-el],[data-mw-piece]";function I(n){let e=n&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(n);return e?{section:e[1],slot:e[2],id:e[3]}:null}var Yt=n=>`${n.section}/${n.slot}/${n.id}`;function Ee(n){return(n&&n.nodeType===1?n:n?.parentElement??null)?.closest?.(Se)??null}function N(n){let e=I(n.getAttribute("data-mw-piece"));return e?{piece:e}:{address:n.getAttribute("data-mw-el")}}function K(n,e){let[t,o]="piece"in e?["data-mw-piece",Yt(e.piece)]:["data-mw-el",e.address];return[...n.querySelectorAll(`[${t}]`)].filter(r=>r.getAttribute(t)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function C(n){let e=n.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let t=null;for(let o of n.children){let r=C(o);r&&(t=t?{left:Math.min(t.left,r.left),top:Math.min(t.top,r.top),right:Math.max(t.right,r.right),bottom:Math.max(t.bottom,r.bottom)}:r)}return t}function q(n,e){return e.find(t=>{let o=C(t);return o&&o.bottom>0&&o.top<n.innerHeight})??e[0]??null}function G(n){return n.parentElement?.closest(Se)??null}var te=n=>n.hasAttribute("data-mw-lock");function Ue(n,e){let t=n.defaultView,o=i=>{let s=K(n,i),l=e();if(l){let c=s.find(f=>f===l||f.contains(l)||l.contains(f));if(c)return c}return q(t,s)},r=i=>{let s=i??n.body;return s?[...s.querySelectorAll(Se)].filter(l=>G(l)===i&&C(l)).map(N):[]};return{parent:i=>{let s=o(i),l=s&&G(s);return l?N(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!C(s)},locked:i=>{let s=o(i);return!s||te(s)}}}var qe=10;function H(n){let e=n?.getAttribute("data-mw-container");return e&&we(e)?e:null}function Ze(n){let e=n.getElementById("innerwrapper"),t=e&&C(e);if(!t)return null;let o=l=>n.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??t.top,i=o("adend")??r,s=n.defaultView;return{board:t,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function jt(n,e,t){let o=n.board;return e<o.left?"left":e>o.right?"right":t>o.bottom?"bottom":t<n.ad?"top":t<o.top?"under":null}function Vt(n,e){let t=n.board;switch(e){case"top":return{left:t.left,right:t.right,top:Math.max(0,n.ad-40),bottom:n.ad};case"under":return{left:t.left,right:t.right,top:n.adEnd,bottom:Math.max(n.adEnd+4,t.top)};case"bottom":return{left:t.left,right:t.right,top:t.bottom,bottom:t.bottom+40};case"left":return{left:Math.max(0,t.left-160),right:t.left,top:t.top,bottom:t.bottom};case"right":return{left:t.right,right:Math.min(n.view.w,t.right+160),top:t.top,bottom:t.bottom}}}var ke=(n,e)=>n.querySelector(`[data-mw-container="${e}"]`);function tt(n,e,t,o){if(!Ze(n))return null;let r=Object.keys(t.regions).find(i=>t.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=Ze(n),c=l&&jt(l,i,s);if(!l||!c)return{fb:{target:null,spots:[]},edit:null};let f=Vt(l,c);if(!Ve(e,o).includes(c))return{fb:{target:null,spots:[],refused:{...f,reason:`${ee(e)} can\'t go in ${je[c]}`}},edit:null};let b=t.regions[c].filter(_=>_!==e).map(_=>({o:_,b:ke(n,_)&&C(ke(n,_))})),m=b.filter(_=>!!_.b),d=m.filter(_=>(_.b.top+_.b.bottom)/2<s).length,S=m[d]?.b,w=m[m.length-1]?.b,y=S?S.top:w?w.bottom:(f.top+f.bottom)/2,L=S??w??f,k={left:L.left,right:L.right,top:y-2,bottom:y+2},A=r===c&&m.length===b.length&&d===t.regions[c].indexOf(e);return{fb:{target:null,spots:[],bar:k},edit:A?null:{t:"region",container:e,region:c,index:d}}}}}function Ut(n,e,t,o,r){let i=c=>Math.round(c/qe)*qe,s={...r??{}};if(n==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=n==="e"?t-e.left:e.right-t;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function nt(n,e,t,o){let r=ke(n,e),i=r&&C(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,c)=>{let f=Ut(t,i,l,c,s),b=t==="s"?{...i,bottom:i.top+Math.max(f.minHeight??0,4)}:t==="e"?{...i,right:i.left+f.width.px}:{...i,left:i.right-f.width.px},m=t==="s"?`${f.minHeight??0} px tall`:`${f.width.px} px wide`;return{fb:{target:null,spots:[],box:b,label:m},edit:{t:"size",container:e,size:f}}}}}function ot(n,e,t){let o={...n.sizes?.[e]??{}};return t==="full"?o.width==="full"?delete o.width:o.width="full":o.align===t?delete o.align:o.align=t,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Te=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var qt={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Wn=Object.keys(qt);var rt=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var st=/^[a-z][a-z0-9-]{0,31}$/,ne=/^c\\d+$/;var lt=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var at=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,ct=n=>n.startsWith("el:")&&at.test(n.slice(3));var dt=n=>n==="post_row"||n==="mini_profile"?["post_row","mini_profile"]:[n];var re=class extends Error{},j=()=>{throw new re},ie=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:j();var pt=n=>typeof n=="number"&&Number.isFinite(n)?n:j(),en=n=>typeof n=="boolean"?n:j(),Y=(n,e,t)=>typeof n=="string"&&n.length<=e&&(!t||t.test(n))?n:j(),oe=(n,e)=>e.includes(n)?n:j();function tn(n){let e=ie(n);return{section:oe(e.section,Te),slot:Y(e.slot,40,/^[\\w-]+$/)}}function ut(n){let e=ie(n),t=Y(e.id,200);return!st.test(t)&&!ne.test(t)&&!lt.test(t)&&!ct(t)&&j(),{...tn(e),id:t}}function nn(n){let e=ie(n);return e.piece!==void 0?{piece:ut(e.piece)}:{address:Y(e.address,200,rt)}}function ft(n,e){try{let t=ie(n);if(t.gen!==e)return null;switch(t.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:Y(t.kind,40,/^[\\w-]+$/),own:en(t.own)};return t.piece!==void 0&&(o.piece=ut(t.piece)),t.block!==void 0&&(o.block=Y(t.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:oe(t.phase,["move","up","cancel"]),x:pt(t.x),y:pt(t.y)};case"find":return{t:"find",gen:e,hex:Y(t.hex,7,/^#[0-9a-fA-F]{6}$/),kind:oe(t.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:t.ref===null?null:nn(t.ref)};case"step":return{t:"step",gen:e,key:oe(t.key,["Escape"])};default:return null}}catch(t){if(t instanceof re)return null;throw t}}var on={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},rn=["wrapper","profile","memberlist_row","mini_profile","post_row"],$="Can\'t go here.";function Re(n,e){if(n.fields&&!rn.includes(e))return`${$} Profile fields only show in posts, profiles, the member list and the page frame.`;if(n.frame)return`${$} This piece only works in the page frame.`;let t=n.fits.find(r=>r!==e)??n.fits[0],o=t?on[t]:void 0;return o?`${$} This piece shows ${o}.`:`${$} This spot does not take this piece.`}var se=12,V=24,gt=48,sn={w:4,h:1},ht=(n,e)=>n.section===e.section&&n.slot===e.slot,le=n=>(n.right-n.left)*(n.bottom-n.top),bt=(n,e)=>n.left>=e.left-1&&n.right<=e.right+1&&n.top>=e.top-1&&n.bottom<=e.bottom+1;function ln(n){let e={left:n.left-se,top:n.top-se,right:n.right+se,bottom:n.bottom+se};if(e.bottom-e.top<V){let t=(e.top+e.bottom)/2;e.top=t-V/2,e.bottom=t+V/2}if(e.right-e.left<V){let t=(e.left+e.right)/2;e.left=t-V/2,e.right=t+V/2}return e}var xt=(n,e)=>{let t=ln(n.rect);return e.x>=t.left&&e.x<=t.right&&e.y>=t.top&&e.y<=t.bottom};function ae(n,e,t){let o=e.el;if(o){if(!n.template)return`${$} This spot does not take this piece.`;if(!o.fits.includes(n.template))return Re({fits:o.fits},n.template);if(o.from&&!dt(o.from).includes(n.template))return`${$} It stays with the rest of its template.`;let i=`${n.part}/${n.slot.slot}`;return o.inner?.includes(i)?`${$} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${$} The skin\'s script looks for it where it is.`:null}if(n.takes.includes(e.kind))return null;if(!e.block)return`${$} This spot does not take this piece.`;let r=t?.[e.block];return!r||!n.template?`${$} This spot does not take this piece.`:r.fits.includes(n.template)?null:Re(r,n.template)}function an(n,e,t,o){return!(!xt(n,e)||ae(n,t,o)||t.self?.some(r=>bt(n.rect,r)))}function yt(n,e,t,o){let r=n.filter(i=>xt(i,e)&&!t.self?.some(s=>bt(i.rect,s))).map(i=>({at:i,reason:ae(i,t,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||le(i.at.rect)-le(s.at.rect)),r[0]??null}function wt(n,e,t,o){let r=n.filter(s=>an(s,e,t,o));if(!r.length)return null;r.sort((s,l)=>l.depth-s.depth||le(s.rect)-le(l.rect));let i=r[0];return{target:i.mode==="grid"||i.xs?un(i,e,t):dn(i,e,t),at:i}}function cn(n,e,t){return t==="column"?(n.top+n.bottom)/2<e.y:e.y>n.bottom?!0:e.y<n.top?!1:(n.left+n.right)/2<e.x}function dn(n,e,t){let o=t.piece&&ht(t.piece,n.slot)?t.piece.id:void 0,r=n.pieces.filter(i=>i.id!==o&&cn(i.rect,e,n.axis)).length;return{kind:"insert",slot:n.slot,index:r}}function mt(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,t=s)}),t+1}var pn=(n,e)=>n.c<e.c+e.w&&e.c<n.c+n.w&&n.r<e.r+e.h&&e.r<n.r+n.h;function Me(n,e,t){return(n.cells??[]).filter(o=>o.id!==t&&pn(o.cell,e)).map(o=>o.id)}function un(n,e,t){let o=n.xs??[[n.rect.left,n.rect.right]],r=n.ys??[[n.rect.top,n.rect.bottom]],i=o.length,s=r.length,l=!!t.piece&&ht(t.piece,n.slot),c=l?t.piece.id:void 0,f=l&&t.size?t.size:n.sizes?.[t.kind]??sn,b=l&&t.grab?t.grab:[0,0],m=Math.max(1,Math.min(i,f.w)),d=Math.max(1,Math.min(s,f.h)),S=mt(o,e.x),w=mt(r,e.y),y=(k,A)=>({c:Math.max(1,Math.min(i-k+1,S-Math.min(b[0],k-1))),w:k,r:Math.max(1,Math.min(s-A+1,w-Math.min(b[1],A-1))),h:A}),L=y(m,d);if(!l&&!Me(n,{c:S,w:1,r:w,h:1}).length){for(;m>1&&Me(n,L=y(m,d)).length;)m--;for(;d>1&&Me(n,L=y(m,d)).length;)d--;L=y(m,d)}return{kind:"cell",slot:n.slot,cell:L}}var fn=4;function Z(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,t=s)}),t+1}function St(n,e,t){let o=n[Math.min(n.length,t.c)-1],r=n[Math.min(n.length,t.c+t.w-1)-1],i=e[Math.min(e.length,t.r)-1],s=e[Math.min(e.length,t.r+t.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var mn=(n,e)=>n.section===e.section&&n.slot===e.slot;function gn(n,e,t,o,r,i){let s=n.filter(w=>w.empty&&!ae(w,o,r)).map(w=>({...w.rect,key:`${w.slot.section}/${w.slot.slot}`}));if(!t||!e){let w=i?yt(n,i,o,r):null;return{target:null,spots:s,...w?{refused:{...w.at.rect,reason:w.reason}}:{}}}if(t.kind==="cell"){let w=e.xs??[[e.rect.left,e.rect.right]],y=e.ys??[[e.rect.top,e.rect.bottom]],L={target:t,spots:s,box:St(w,y,t.cell)};if(e.mode==="flow"){let k=y[0][0],A=y[Math.max(0,y.length-3)][1];L.grid=w.map(([_,P])=>({left:_,right:P,top:k,bottom:Math.max(A,k+24)}))}return L}let l=o.piece&&mn(o.piece,e.slot)?o.piece.id:void 0,c=e.pieces.filter(w=>w.id!==l);if(!c.length)return{target:t,spots:s,box:e.rect};let f=3,b=c[t.index],m=c[t.index-1];if(e.axis==="column"){let w=b?b.rect.top-f:m.rect.bottom+f,y=(b??m).rect;return{target:t,spots:s,bar:{left:y.left,right:y.right,top:w-2,bottom:w+2}}}let d=(b??m).rect,S=b?d.left-f:d.right+f;return{target:t,spots:s,bar:{left:S-2,right:S+2,top:d.top,bottom:d.bottom}}}function hn(n,e,t,o,r,i){let{c:s,r:l}=n,c=n.c+n.w-1,f=n.r+n.h-1;return e.includes("e")&&(c=Math.max(s,Math.min(r,t))),e.includes("w")&&(s=Math.min(c,Math.max(1,t))),e.includes("s")&&(f=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(f,Math.max(1,o))),{...n,c:s,r:l,w:c-s+1,h:f-l+1}}var ce=class{constructor(e){R(this,"host",e);R(this,"state","idle");R(this,"pointer",-1);R(this,"from",{x:0,y:0});R(this,"grab",null);R(this,"scene",[]);R(this,"now",null);R(this,"pageEdit",null)}press(e,t,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:t,y:o},this.grab=r,this.state="pressed",i&&this.begin(t,o),!0)}move(e,t,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(t-this.from.x,o-this.from.y)<fn)return;this.begin(t,o);return}this.track(t,o)}}release(e,t,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(t,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let c=i.size;c&&(c.c!==s.cell.c||c.r!==s.cell.r||c.w!==s.cell.w||c.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:c.c,r:c.r,w:c.w,h:c.h});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",t=>this.move(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointerup",t=>this.release(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointercancel",t=>{t.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",t=>{t.key==="Escape"&&this.state!=="idle"&&(t.preventDefault(),t.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,t){this.state="dragging",this.scene=this.host.scene(),this.track(e,t)}track(e,t){let o=this.grab;if(o.kind==="page"){let r=o.track(e,t);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=hn(o.cell,o.edge,Z(o.xs,e),Z(o.ys,t),o.xs.length,o.ys.length);this.now={target:null,spots:[],box:St(o.xs,o.ys,r),size:r}}else{let r=this.host.scope?.(),i=wt(this.scene,{x:e,y:t},o.info,r);this.now=gn(this.scene,i?.at??null,i?.target??null,o.info,r,{x:e,y:t})}this.host.draw(this.now)}end(){this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var bn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Et(n,e,t){let o=n.defaultView;if(!n.querySelector("style[data-mw-find]")){let c=n.createElement("style");c.setAttribute("data-mw-find",""),c.textContent=bn,n.head.appendChild(c)}for(let c of n.querySelectorAll("[data-mw-found]"))c.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=n.body.getElementsByTagName("*");for(let c=0;c<l.length&&s.length<60;c++){let f=l[c],b=o.getComputedStyle(f);if(b.display==="none"||b.visibility==="hidden")continue;let m=f.getBoundingClientRect();if(m.width<2||m.height<2)continue;let d=!1;t==="text"?d=b.color===i&&[...f.childNodes].some(S=>S.nodeType===3&&!!S.textContent?.trim()):t==="line"?d=["Top","Right","Bottom","Left"].some(S=>parseFloat(b.getPropertyValue(`border-${S.toLowerCase()}-width`))>0&&b.getPropertyValue(`border-${S.toLowerCase()}-color`)===i):d=b.backgroundColor===i&&!s.some(S=>S.contains(f)),d&&s.push(f)}for(let c of s)c.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(c=>c.removeAttribute("data-mw-found")),3e3),s.length}var kt="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function xn(n){let e;try{e=new URL(n,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let t=e.searchParams,o=t.get("act");return t.get("showforum")?"forum":t.get("showtopic")?"topic":t.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Tt(n,e,t){n.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=xn(i);l?e(l):t(kt,o.clientY)},!0),n.addEventListener("submit",o=>{o.preventDefault(),t(kt,o.target.getBoundingClientRect().bottom)},!0)}var z="#c2185b",yn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${z};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${z};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${z};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${z};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${z};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${z};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${z};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,de=["n","ne","e","se","s","sw","w","nw"];function F(n,e){n.style.display="block",n.style.left=`${e.left}px`,n.style.top=`${e.top}px`,n.style.width=`${Math.max(0,e.right-e.left)}px`,n.style.height=`${Math.max(0,e.bottom-e.top)}px`}var pe=class{constructor(e){R(this,"host");R(this,"root");R(this,"tools");R(this,"tag");R(this,"sel");R(this,"ghosts");R(this,"tbnote");R(this,"view",null);R(this,"bar");R(this,"box");R(this,"grid");R(this,"spots");R(this,"boxWords");R(this,"refused");R(this,"refusedWords");R(this,"noteEl");R(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let t=e.createElement("style");t.textContent=yn;let o=(c,f,b,m="")=>{let d=e.createElement(c);return d.id=f,m&&(d.textContent=m),b.appendChild(d),d};this.root.appendChild(t);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let c of de){let f=o("button",`h-${c}`,i);f.className="h",f.dataset.edge=c,f.title="Drag to resize",f.style.cursor=`${c}-resize`,s[c]=f}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l,"\\u2B06"),backward:o("button","backward",l,"\\u2B07"),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,t=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?t:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!t){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let c=this.host.ownerDocument,f=c.defaultView;this.sel.dataset.ref=t.ref,F(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of t.others){let A=c.createElement("div");F(A,k),this.ghosts.appendChild(A)}this.tools.name.textContent=t.name,this.tools.parent.disabled=!t.chain.length,s.hidden=!t.move,l.hidden=!t.remove,this.tools.forward.hidden=this.tools.backward.hidden=!t.layers,this.tools.copy.hidden=!t.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!t.sizing;this.tools.addBox.hidden=!t.addBox,this.tbnote.textContent=t.note??"",this.tbnote.style.display=t.note?"block":"none",o.style.display="flex";let b=o.offsetWidth,m=o.offsetHeight,d=e.top-m-6;if(d<2&&(d=e.top<2&&e.bottom>m+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(f.innerWidth-b-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(f.innerHeight-m-2,d))}px`,r.style.display!=="none"&&this.placeMenu(),!t.handles)return;let S=i.n.offsetWidth||24,w=e.right-e.left<40||e.bottom-e.top<40?S/2:0,y={w:e.left-w,c:(e.left+e.right)/2,e:e.right+w},L={n:e.top-w,c:(e.top+e.bottom)/2,s:e.bottom+w};for(let k of t.edges??de){let A=k.includes("w")?y.w:k.includes("e")?y.e:y.c,_=k.includes("n")?L.n:k.includes("s")?L.s:L.c,P=i[k];P.style.display="flex",P.style.left=`${A-S/2}px`,P.style.top=`${_-S/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:t}=this.tools;if(!e||!this.view?.chain.length){t.style.display="none";return}let o=this.host.ownerDocument;t.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),t.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:t}=this.tools,o=this.host.ownerDocument.defaultView,r=t.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,t=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,t+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,t){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,t+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let t=this.host.ownerDocument;for(let o of e.spots){let r=t.createElement("div");r.dataset.slot=o.key,F(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=t.createElement("div");F(r,o),this.grid.appendChild(r)}e.bar&&F(this.bar,e.bar),e.box&&F(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(F(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};var wn="[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}";function Sn(n){if(n==="transparent")return 0;let e=n.indexOf("/");return e>=0?parseFloat(n.slice(e+1)):n.startsWith("rgba(")?parseFloat(n.slice(5,-1).split(",")[3]):1}function En(n,e){let t=[];for(;e;e=e.parentElement){let o=n.getComputedStyle(e).backgroundColor,r=Sn(o);if(r>0&&t.push(o),r>=1)return t}return t.push("rgb(255, 255, 255)"),t}var ue=n=>{let e=n;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function kn(n){let e=n.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?"Words":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ae(n,e){let t=n.closest("[data-mw-piece]"),o=t&&e[t.getAttribute("data-mw-kind")??""];return t===n&&o?o:kn(n)+(o?` in ${o}`:"")}function Rt(n,e){let t=n.document,o=[];for(let l=ue(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:n.getComputedStyle(l).color,bg:En(n,l)}),!(o.length>12));l=ue(l.parentElement));if(!o.length)return o;let r=ue(e),i=n.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=t.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0},o}function Mt(n,e,t,o){let r=n.defaultView,i=n.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=wn,n.head.append(i);let s=null,l=(c,f,b)=>{if(c===t.host){t.showTag(null);return}let m=o()?null:ue(c);m!==s&&(s?.removeAttribute("data-mw-hover"),s=m,s?.setAttribute("data-mw-hover","")),t.showTag(m?Ae(m,e.names):null,f,b)};return n.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",c=>{c.preventDefault(),c.stopImmediatePropagation()},!0),{hover:l}}function At(n,e){for(let t of["contextmenu","copy","cut","dragstart"])n.addEventListener(t,o=>o.preventDefault(),!0);n.addEventListener("keydown",t=>{let o=t.key.toLowerCase();(t.ctrlKey||t.metaKey)&&(o==="z"||o==="y")&&(t.preventDefault(),e({key:t.key,ctrl:t.ctrlKey,meta:t.metaKey,shift:t.shiftKey}))},!0)}var Le={w:160,wMax:480},vt=40,_t="data-mw-piece";function Q(n){let e=n.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var Tn=n=>n.length?n.reduce((e,t)=>({left:Math.min(e.left,t.left),top:Math.min(e.top,t.top),right:Math.max(e.right,t.right),bottom:Math.max(e.bottom,t.bottom)})):null;function ve(n){let e=0;for(let t=n.parentElement;t;t=t.parentElement)t.hasAttribute(_t)&&e++;return e}function Rn(n){let[e,t]=n.split("/");return{section:e,slot:t}}function Ct(n,e){let t=[];for(let o of n){let r=o.getAttribute(_t);if(!r||!r.startsWith(e+"/"))continue;let i=Q(o);i&&t.push({id:r.slice(e.length+1),rect:i,el:o})}return t}function _e(n,e,t,o,r){return{slot:Rn(n),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function Lt(n,e,t,o,r){let i=n&&n!=="none"?n.split(/\\s+/).map(c=>parseFloat(c)).filter(c=>Number.isFinite(c)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(t-o*(r-1))/Math.max(1,r)),l=e;return s.map(c=>{let f=[l,l+c];return l+=c+o,f})}function Ce(n,e,t,o){let r=Q(n);if(!r)return null;let i=n.ownerDocument.defaultView.getComputedStyle(n),s=k=>parseFloat(k)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),c=r.top+s(i.paddingTop)+s(i.borderTopWidth),f=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),b=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),m=s(i.columnGap),d=s(i.rowGap),S=(t.cells??[]).reduce((k,A)=>Math.max(k,A.cell.r+A.cell.h-1),1),w=Lt(i.gridTemplateColumns,l,f,m,t.cols??12),y=Lt(i.gridTemplateRows,c,b,d,S);for(let k=0;k<2;k++){let A=y[y.length-1][1];y.push([A+d,A+d+vt])}let L=_e(e,t,o,{...r,bottom:Math.max(r.bottom,y[y.length-1][1])},ve(n));return L.pieces=Ct([...n.children],e).map(({id:k,rect:A})=>({id:k,rect:A})),L.xs=w,L.ys=y,L.cells=t.cells??[],L}function fe(n,e,t,o){let r=Math.max(1,(e-n-o*(t-1))/t);return Array.from({length:t},(i,s)=>[n+s*(r+o),n+s*(r+o)+r])}function Mn(n,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let t=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);n.xs=fe(n.rect.left,n.rect.right,e.cols,8),n.ys=An(n,e.cells,t);for(let o=0;o<2;o++){let r=n.ys[n.ys.length-1][1];n.ys.push([r+6,r+6+vt])}n.cells=e.cells}function An(n,e,t){let o=Array(t+2).fill(void 0),r=Array(t+2).fill(void 0);for(let l of n.pieces){let c=e.find(b=>b.id===l.id)?.cell;if(!c)continue;o[c.r]=Math.min(o[c.r]??1/0,l.rect.top);let f=c.r+c.h-1;r[f]=Math.max(r[f]??-1/0,l.rect.bottom)}let i=fe(n.rect.top,n.rect.bottom,t,6),s=[];for(let l=1;l<=t;l++){let c=s[l-2]?.[1]??n.rect.top-6,f=Math.max(o[l]??i[l-1][0],c+1),b=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);b<=f&&(b=f+8),s.push([f,b])}return s}function $e(n,e){let t=[],o=n.createTreeWalker(n.body??n.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],c=[];for(let d=r.nextSibling;d&&!(d.nodeType===8&&d.data.trim()==="/mw-slot");d=d.nextSibling)d.nodeType===1&&c.push(d);let f=Ct(c,l),b=Tn(f.map(d=>d.rect));if(!b)continue;let m=_e(l,s,e,b,ve(r));m.pieces=f.map(({id:d,rect:S})=>({id:d,rect:S})),Mn(m,s),t.push(m)}for(let r of n.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Ce(r,i,s,e);l&&t.push(l)}for(let r of n.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let c=r.parentElement;for(;c&&n.defaultView.getComputedStyle(c).display==="contents";)c=c.parentElement;let f=c?c.getBoundingClientRect().right-l.left:Le.w,b=Math.max(Le.w,Math.min(Le.wMax,f)),m=_e(i,s,e,{left:l.left,top:l.top,right:l.left+b,bottom:l.top+gt},ve(r));s.mode==="flow"&&!s.lined&&s.cols&&(m.xs=fe(m.rect.left,m.rect.right,s.cols,8),m.ys=[[m.rect.top,m.rect.bottom]],m.cells=[]),m.empty=!0,t.push(m)}return Ln(t.filter(r=>r.empty)),t}function Ln(n){let e=new Set;for(let t of n){if(e.has(t))continue;let o=n.filter(l=>Math.abs(l.rect.left-t.rect.left)<1&&Math.abs(l.rect.top-t.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=t.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,c)=>{l.rect={...l.rect,left:r+c*(s+4),right:r+c*(s+4)+s},l.xs&&(l.xs=fe(l.rect.left,l.rect.right,l.xs.length,8))})}}var $t=["data-mw-piece","data-mw-el"];function vn(n,e){for(let t=e;t;t=t.parentElement){let o=n.getComputedStyle(t).position;if(o==="fixed"||o==="sticky")return!0}return!1}function _n(n,e,t,o){let r=0;for(let i of n.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===t&&r++}return 0}function Cn(n){let e=n.defaultView,t=e.scrollY;for(let o of[.15,.3,.5]){let r=n.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!$t.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||vn(e,r))continue;let i=$t.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${_n(n,i,s,r)}`,offset:r.getBoundingClientRect().top,top:t}}return{value:null,offset:0,top:t}}function $n(n,e){for(let t=e.parentElement;t&&t!==t.ownerDocument.body&&t!==t.ownerDocument.documentElement;t=t.parentElement){let o=n.getComputedStyle(t).overflowY;if((o==="auto"||o==="scroll")&&t.scrollHeight>t.clientHeight)return t}return null}function Pt(n,e){if(!e)return;let t=n.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...n.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=$n(t,i);l?l.scrollTop+=s:t.scrollBy(0,s);return}}t.scrollTo(0,e.top)}function It(n,e){let t;n.addEventListener("scroll",()=>{clearTimeout(t),t=setTimeout(()=>e(Cn(n)),100)},!0)}var J=n=>n?"address"in n?`a:${n.address}`:`p:${n.piece.section}/${n.piece.slot}/${n.piece.id}`:"",me=(n,e)=>J(n)===J(e);function Ot(n,e){let t=e;for(let o=0;t&&o<64;o++){if(n.exists(t)&&!n.locked(t))return t;t=n.parent(t)}return null}function Dt(n,e,t){let o=n.children(e?n.parent(e):null).filter(i=>!n.locked(i));if(!o.length)return e;if(!e)return t===1?o[0]:o[o.length-1];let r=o.findIndex(i=>me(i,e));return r<0?o[0]:o[(r+t+o.length)%o.length]}function Pe(n,e,t){let o=n.selected&&t.exists(n.selected)?n.selected:null;switch(e.t){case"click":return{selected:Ot(t,e.target)};case"background":return{selected:null};case"escape":return{selected:o?Ot(t,t.parent(o)):null};case"tab":return{selected:Dt(t,o,1)};case"shiftTab":return{selected:Dt(t,o,-1)};case"enter":return o?{selected:t.children(o).find(i=>!t.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var Ie=-2,Pn=1500,In=4;function On(n){let e=n.__MW;if(!e)return;let t=e,o=n.document,r=a=>n.parent.postMessage({...a,gen:t.gen},"*"),i=t.mode==="edit",s=new pe(o),l=!1,c=new ce({scene:()=>$e(o,t),scope:()=>t.scope,send:a=>r(a),draw:a=>{s.draw(a),a?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,S&&(O(S,!1),S=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),he())}}),f=()=>c.state==="dragging";c.listen(n),At(o,a=>r({t:"key",...a})),Tt(o,a=>r({t:"go",page:a}),(a,p)=>s.note(a,p));let b=Mt(o,t,s,f),m=null,d=null,S=null,w=Ue(o,()=>d),y=a=>a?.closest("[data-mw-piece]")??null,L=a=>a.parentElement?.hasAttribute("data-mw-grid")?a.parentElement:null,k=a=>Ae(a,t.names),A=a=>t.elements?.[a.replace(/~\\d{1,2}@/,"@")],_=a=>{if(!a||a.hasAttribute("data-mw-piece"))return null;let p=a.getAttribute("data-mw-el");return p&&A(p)?.movable?p:null},P=a=>{let p=a&&!a.hasAttribute("data-mw-piece")?a.getAttribute("data-mw-el"):null;return!!p&&A(p)?.movable===!1},Oe=(a,p)=>{let u=A(a);return{address:a,fits:u.fits,from:u.home??p,...u.inner?{inner:u.inner}:{},...u.stay?{stay:u.stay}:{}}},ge=a=>{let p=_(a);if(!p)return null;let u=I(y(a)?.getAttribute("data-mw-piece")??null),h=u?t.slots[`${u.section}/${u.slot}`]?.template??null:null,E=Q(a);return{kind:"move",piece:null,el:p,info:{kind:"el",own:!0,el:Oe(p,h),...E?{self:[E]}:{}}}},De=(a=!1)=>{if(!m||!d){r({t:"select",ref:null,chain:[]});return}let p=Rt(n,d);if(!p.length)return;let u=I(y(d)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:m,chain:p,...u?{piece:u}:{},...a?{open:!0}:{}})};function O(a,p=!0){let u=a?N(a):null,h=!me(u,m)||a!==d;m=u,d=a,s.toggleMenu(!1),he(),p&&h&&De()}function W(a){let p=Pe({selected:m},a,w).selected;if(!p)return O(null);let u=K(o,p),h=d?u.find(E=>E.contains(d)||d.contains(E)):void 0;O(h??q(n,u))}function he(){if(f())return;let a=d&&d.isConnected?C(d):null;if(!d||!a){s.showSelection(null);return}let p=H(d);if(p){let T=i&&!!t.page;s.showSelection(a,{name:ee(p).replace(/^The /,""),chain:[],move:T,remove:T&&X(p),addBox:T,handles:T,edges:["e","w","s"],sizing:T,layers:!1,copy:!1,others:[],ref:J(m)});return}let u=y(d),h=u===d,E=h?null:_(d),g=!h&&P(d),x=K(o,N(d)).filter(T=>T!==d).map(C).filter(T=>!!T),v=[];for(let T=G(d);T&&v.length<12;T=G(T))!te(T)&&C(T)&&v.push(k(T));let M=[];g?M.push("Moves with the words around it"):u&&!h&&!E&&M.push(`Moves the ${k(u)}`),x.length&&M.push(`Changes every one (${x.length+1})`),s.showSelection(a,{name:k(d),chain:v,move:i&&!g&&(E?!!ge(d):!!u&&!!be(u,a.left,a.top)),remove:i&&!g&&(!!E||!!u),handles:i&&h&&!!Ne(u,"se"),layers:i&&!E&&!!u&&!!L(u),copy:i&&!E&&!!u,...M.length?{note:M.join(" \\xB7 ")}:{},others:x,ref:J(m)})}let Be=(a,p,u)=>{let h=`${p.section}/${p.slot}`,E=L(a);return E?Ce(E,h,u,t):$e(o,t).find(g=>g.xs&&`${g.slot.section}/${g.slot.slot}`===h&&g.pieces.some(x=>x.id===p.id))??null},be=(a,p,u)=>{let h=I(a.getAttribute("data-mw-piece")),E=h&&t.slots[`${h.section}/${h.slot}`];if(!h||!E)return null;let g=a.getAttribute("data-mw-kind")??h.id,x=Q(a),v={kind:"move",piece:h,info:{piece:h,component:E.component,kind:g,own:!ne.test(h.id),...E.pieceBlocks?.[h.id]?{block:E.pieceBlocks[h.id]}:{},...x?{self:[x]}:{}}};h.id.startsWith("el:")&&A(h.id.slice(3))&&(v.info.el=Oe(h.id.slice(3),E.template));let M=E.cells?.find(B=>B.id===h.id)?.cell,T=M&&Be(a,h,E);return M&&T?.xs&&T.ys&&(v.info.size={w:M.w,h:M.h},v.info.grab=[Math.max(0,Math.min(M.w-1,Z(T.xs,p)-M.c)),Math.max(0,Math.min(M.h-1,Z(T.ys,u)-M.r))]),v},Ne=(a,p)=>{let u=I(a.getAttribute("data-mw-piece")),h=u&&t.slots[`${u.section}/${u.slot}`],E=h?.cells?.find(x=>x.id===u.id)?.cell,g=u&&h&&E&&Be(a,u,h);return g&&g.xs&&g.ys?{kind:"resize",piece:u,cell:E,edge:p,xs:g.xs,ys:g.ys.slice(0,-1)}:null},Ge=(a,p)=>{let u=H(d);return!!u&&!!t.page&&D(p,tt(o,u,t.page,t.nav??"bar"),a)},D=(a,p,u)=>{if(!p||!c.press(a.pointerId,a.clientX,a.clientY,p))return!1;a.preventDefault(),n.focus();try{u?.setPointerCapture(a.pointerId)}catch{}return!0},He=()=>{if(P(d))return;let a=H(d);if(a){i&&X(a)&&r({t:"page",edit:{t:"removeBox",container:a}});return}let p=_(d);if(i&&p&&y(d)!==d){r({t:"hideEl",el:p}),O(null,!1);return}let u=I(y(d)?.getAttribute("data-mw-piece")??null);!i||!u||(r({t:"remove",piece:u}),O(null,!1))};if(i){let{move:a,trash:p,handles:u}=s.tools;a.addEventListener("pointerdown",g=>{let x=y(d);g.button===0&&(P(d)||Ge(a,g)||(d&&_(d)?D(g,ge(d),a):x&&D(g,be(x,g.clientX,g.clientY),a)))});for(let g of de)u[g].addEventListener("pointerdown",x=>{let v=y(d),M=H(d);x.button===0&&M&&t.page&&(g==="e"||g==="w"||g==="s")?D(x,nt(o,M,g,t.page),u[g]):x.button===0&&v&&v===d&&D(x,Ne(v,g),u[g])});for(let g of[a,...Object.values(u)])g.addEventListener("lostpointercapture",x=>c.lost(x.pointerId));p.addEventListener("click",()=>He());let h=g=>{let x=H(d);x&&t.page&&r({t:"page",edit:ot(t.page,x,g)})};s.tools.full.addEventListener("click",()=>h("full")),s.tools.alStart.addEventListener("click",()=>h("start")),s.tools.alCenter.addEventListener("click",()=>h("center")),s.tools.alEnd.addEventListener("click",()=>h("end")),s.tools.addBox.addEventListener("click",()=>{let g=H(d),x=t.page,v=g&&x&&Object.keys(x.regions).find(M=>x.regions[M].includes(g));v&&r({t:"page",edit:{t:"addBox",region:v,index:x.regions[v].indexOf(g)+1}})});let E=g=>{let x=I(y(d)?.getAttribute("data-mw-piece")??null);x&&r({t:"layer",piece:x,to:g})};s.tools.copy.addEventListener("click",()=>ze()),s.tools.forward.addEventListener("click",()=>E("forward")),s.tools.backward.addEventListener("click",()=>E("backward")),o.addEventListener("pointerdown",g=>{if(g.button!==0||g.target===s.host||c.state!=="idle")return;let x=Ee(g.target);if(!x)return;let v=d&&(d===x||d.contains(x));if(v&&P(d))return;if(d===x&&Ge(null,g)){S=null;return}if(v&&_(d)){S=null,D(g,ge(d),null);return}let M=v?y(d):null,T=M??y(x);T&&(S=M?null:T,D(g,be(T,g.clientX,g.clientY),null)||(S=null))},!0)}let xe={x:0,y:0};o.addEventListener("pointerdown",a=>xe={x:a.clientX,y:a.clientY},!0),n.addEventListener("click",a=>{if(a.target===s.host){l=!1;return}if(a.preventDefault(),a.stopImmediatePropagation(),S=null,l){l=!1;return}if(Math.hypot(a.clientX-xe.x,a.clientY-xe.y)>In)return;let p=Ee(a.target);if(!p)return W({t:"background"});let u=Pe({selected:m},{t:"click",target:N(p)},w).selected,h=p;for(;h&&u&&!me(N(h),u);)h=G(h);O(u?h:null)},!0);let{name:Bt,parent:Nt,settings:Gt,menu:Ht}=s.tools;Bt.addEventListener("click",()=>s.toggleMenu()),Nt.addEventListener("click",()=>W({t:"escape"})),Gt.addEventListener("click",()=>De(!0)),Ht.addEventListener("click",a=>{let p=Number(a.composedPath()[0]?.dataset?.level??0),u=d;for(let h=0;u&&h<p;)u=G(u),u&&!te(u)&&C(u)&&h++;u&&O(u)}),n.addEventListener("keydown",a=>{if(c.state!=="idle")return;let p=a.key;if(p==="Escape"&&m)W({t:"escape"});else if(p==="Tab"&&m)W({t:a.shiftKey?"shiftTab":"tab"});else if(p==="Enter"&&m)W({t:"enter"});else if((p==="Delete"||p==="Backspace")&&m&&i)He();else if(p.toLowerCase()==="d"&&(a.ctrlKey||a.metaKey)&&m&&i)ze();else if(p.startsWith("Arrow")&&m&&i)zt(p,a.shiftKey);else return;a.preventDefault(),a.stopImmediatePropagation()},!0);function ze(){let a=I(y(d)?.getAttribute("data-mw-piece")??null);a&&r({t:"copy",piece:a})}function zt(a,p){let u=y(d),h=I(u?.getAttribute("data-mw-piece")??null),E=h&&t.slots[`${h.section}/${h.slot}`],g=E?.cells?.find(B=>B.id===h.id)?.cell;if(!h||!E||!g||!E.cols)return;let x=a==="ArrowLeft"?-1:a==="ArrowRight"?1:0,v=a==="ArrowUp"?-1:a==="ArrowDown"?1:0;if(p){let B=g.w+x,We=g.h+v;B>=1&&We>=1&&g.c+B-1<=E.cols&&r({t:"resize",piece:h,c:g.c,r:g.r,w:B,h:We});return}let M=g.c+x,T=g.r+v;M<1||T<1||M+g.w-1>E.cols||r({t:"drop",piece:h,target:{kind:"cell",slot:{section:h.section,slot:h.slot},cell:{...g,c:M,r:T}}})}let ye=0,Fe=()=>{ye||(ye=n.requestAnimationFrame(()=>{ye=0,c.state==="idle"&&he()}))};n.addEventListener("scroll",Fe,!0),n.addEventListener("resize",Fe),o.addEventListener("pointermove",a=>b.hover(a.target,a.clientX,a.clientY),!0);let U=null,Ft=a=>{let p=a.block?{block:a.block}:{};if(!a.piece)return{kind:"add",info:{kind:a.kind,own:a.own,...p}};let u=t.slots[`${a.piece.section}/${a.piece.slot}`],h=u?.pieceBlocks?.[a.piece.id];return u?{kind:"move",piece:a.piece,info:{piece:a.piece,component:u.component,kind:a.kind,own:a.own,...h?{block:h}:p}}:null};n.addEventListener("message",a=>{if(a.source!==n.parent)return;let p=ft(a.data,t.gen);if(p){if(p.t==="select")O(p.ref?q(n,K(o,p.ref)):null,!!p.ref&&"piece"in p.ref);else if(p.t==="step")W({t:"escape"});else if(p.t==="find")r({t:"found",count:Et(o,p.hex,p.kind)});else if(p.t==="armAdd")U=i?{kind:p.kind,own:p.own,...p.block?{block:p.block}:{},...p.piece?{piece:p.piece}:{}}:null;else if(p.t==="pointer")if(p.phase==="cancel")U=null,c.cancel();else if(c.state==="idle"&&U&&p.phase==="move"){let u=Ft(U);u&&c.press(Ie,p.x,p.y,u,!0)}else p.phase==="move"?c.move(Ie,p.x,p.y):(U=null,c.release(Ie,p.x,p.y))}}),It(o,a=>r({t:"scroll",anchor:a})),new Promise(a=>o.readyState==="complete"?a():n.addEventListener("load",()=>a())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(a=>setTimeout(a,Pn))])).then(()=>{if(Pt(o,t.scroll),t.selected){let a=q(n,K(o,t.selected));a&&C(a)?O(a,!1):r({t:"select",ref:null,chain:[]})}r({t:"ready"})})}On(window);})();\n'),h),Os(),t.textContent=""}catch(o){console.error(o),t.textContent="The preview didn't load. Please refresh the page and try again."}vm?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===Z.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===Z.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===Z.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===Z.width))}var bm={desktop:1280,tablet:768,phone:375};function Os(){let e=le("pv-fit"),t=le("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),i=Z.width==="desktop"?Math.max(r,bm.desktop):bm[Z.width],s=r<i,a=s&&!Z.zoom?r/i:1,l=Math.round(innerHeight*(Ps.matches?.42:.8));for(let c of zo.all())c.style.width=`${i}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(r,i*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",s&&Z.zoom),t.hidden=!s,t.setAttribute("aria-pressed",String(Z.zoom)),t.textContent=Z.zoom?"Fit to screen":"Zoom in"}var wm,l2=()=>{clearTimeout(wm),wm=setTimeout(()=>{Fo()},180)};async function c2(){let[e,t,o,n]=await Promise.all([on("specs.json"),on("parts.json"),on("fonts.json"),on("library.json")]);Nt=n,pr=e,zo=new Ms(le("pv-fit"),le("pv-frame"),Z1,hm);let r=le("pv-spec");for(let w of e)r.append(Object.assign(document.createElement("option"),{value:w.id,textContent:w.name}));e.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(le("pv-base"),{hidden:!1,textContent:e[0].name})),Z.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(Z.theme="dark");let i=Vh(le("pv-tune"),{parts:t,lib:Nt,dispatch(w){So=null;let b=so().dispatch(w);return b.ok&&b.notes.length&&xt(b.notes.join(". ")+"."),b},fonts:o.groups,spec:ko,theme:()=>{let w=ko().tokens.themes;return w[Z.theme]||(Z.theme=w.light?"light":"dark"),Z.theme},change(w,b){So=null,so().look("panel",w),b?i.redraw():i.refresh(),l2()},fieldRoles:()=>Ol,picked:()=>Z.selected,splitParts:w=>J1(w).map(b=>ao[b]),splitPiece:w=>{let b=Sm(w);if(!b)return;ur();let _=so().dispatch({t:"split",piece:b});_.ok||(xt(_.reason),i.redraw())},selectPiece(w){zo.post({t:"select",ref:{piece:w}})},pick(w){if(!w){ur(),zo.post({t:"select",ref:null}),i.redraw();return}let b=Z.selected;if(b?.address===w){i.redraw();return}let _=b?b.parents.findIndex(N=>N.address===w):-1;b&&_>=0?Z.selected={address:w,name:b.parents[_].name,parents:b.parents.slice(_+1),now:{...b.now,padX:0,padY:0,radius:0,color:"",background:""},seen:b.parents[_].seen,phone:b.phone}:Z.selected={address:w,name:Lm(w),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:Z.width==="phone"},Z.selectedRef={address:w},zo.post({t:"select",ref:{address:w}}),i.redraw()},showColor(w,b){So={hex:w,kind:b,pages:["index","topic","profile","forum","members"].filter(_=>_!==Z.page)},hm()},showPage(w){Z.page!==w&&(Z.page=w,Z.scroll=null,Fo())},reset(){$l()}});zs=()=>i.redraw(),vm=new Ts(le("pv-add"),le("pv-drawer"),{spec:ko,lib:()=>Nt,page:()=>Z.page,phone:()=>Z.width==="phone"||Ps.matches,stage:()=>zo,componentName:(w,b)=>w==="wrapper"?"Header and menu":Cm[w.split(":")[1]??""]??fl[b],arm:(w,b)=>dr=w?{entry:w,...b?{block:b}:{}}:null}),$l=()=>{let w=Ee.spec??(pr.find(b=>b.id===Z.spec)??pr[0]).spec;so().load(w),Rs()},le("pv-back").addEventListener("click",()=>$l()),addEventListener("keydown",w=>{w.key==="Escape"&&Z.selected&&!w.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&zo.post({t:"step",key:"Escape"})});let s=()=>i.redraw();Ee.member=await om();let a=new URLSearchParams(location.search).get("skin"),l=lm();if(Ee.member){await Rl().catch(()=>{});let w=a??l?.savedId;if(w&&Ee.list.some(b=>b.id===w)){await pm(w,s);let b=l&&l.savedId===w?Ml(l.spec):null;l&&b&&(so().load(b),le("pv-name").value=l.name,xt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!Ee.id&&l&&!l.savedId&&pr.some(w=>w.id===l.base)?Ml(l.spec):null;l&&c&&(Z.spec=l.base,r.value=l.base,so().load(c,!0),le("pv-name").value=l.name,xt(Ee.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Is(),le("pv-name").addEventListener("input",Tl),le("pv-save").addEventListener("click",()=>{um(!1)}),le("pv-save-new").addEventListener("click",()=>{um(!0)}),le("pv-saved").addEventListener("change",w=>{let b=w.target.value;b&&pm(b,s)}),le("pv-delete").addEventListener("click",async()=>{let w=le("pv-name").value||"this skin";if(!(!Ee.id||!confirm(`Delete ${w}? This can't be undone.`))){try{await sm(Ee.id),Ee.id="",Ee.spec=null,history.replaceState(null,"",location.pathname),await Rl(),Tl(),xt(`Deleted ${w}. What's on screen stays until you leave or press Undo all changes.`)}catch(b){xt(b.message)}Is()}}),le("pv-zoom").addEventListener("click",()=>{Z.zoom=!Z.zoom,Os()}),new ResizeObserver(()=>Os()).observe(le("pv-fit").parentElement);let p=()=>Os();Ps.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let m=le("pv-a11y-btn"),h=le("pv-a11y-menu");for(let w of h.querySelectorAll("input[data-a11y]")){let b=w.dataset.a11y;w.checked=!!u[b],document.body.classList.toggle(`pv-${b}`,w.checked),w.addEventListener("change",()=>{u[b]=w.checked,document.body.classList.toggle(`pv-${b}`,w.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let f=w=>{h.hidden=!w,m.setAttribute("aria-expanded",String(w))};m.addEventListener("click",()=>{f(h.hasAttribute("hidden")),h.hidden||h.querySelector("input")?.focus()}),h.addEventListener("keydown",w=>{w.key==="Escape"&&(f(!1),m.focus())}),addEventListener("pointerdown",w=>{!h.hidden&&!w.target.closest?.(".pv-a11y")&&f(!1)});let L="musewith-preview-tips";try{le("pv-tips").hidden=localStorage.getItem(L)==="seen"}catch{le("pv-tips").hidden=!1}le("pv-tips-ok").addEventListener("click",()=>{le("pv-tips").hidden=!0;try{localStorage.setItem(L,"seen")}catch{}});let v=w=>w?so().undo():so().redo();le("pv-undo").addEventListener("click",()=>v(!0)),le("pv-redo").addEventListener("click",()=>v(!1));let k=w=>{if(!(w.ctrlKey||w.metaKey))return!1;let b=w.key.toLowerCase();if(b==="z")v(!w.shiftKey);else if(b==="y")v(!1);else return!1;return!0};addEventListener("keydown",w=>{let b=w.target;b&&(b.closest("input, textarea, [contenteditable]")||b.tagName==="WA-INPUT")||k(w)&&w.preventDefault()}),ym=k,Pl(),xm=()=>{if(i.redraw(),le("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let w=document.querySelector(".tune-inspect h3");w&&(w.tabIndex=-1,w.focus())}},r.addEventListener("change",()=>{Z.spec=r.value,Z.scroll=null,i.redraw(),Fo()}),document.addEventListener("click",w=>{let b=w.target.closest(".pv-tools button, .pv-framebar button");if(b){if(b.dataset.page)Z.page=b.dataset.page,Z.scroll=null;else if(b.dataset.themePick)Z.theme=b.dataset.themePick;else if(b.dataset.viewer)Z.viewer=b.dataset.viewer;else if(b.dataset.width)Z.width=b.dataset.width,Z.zoom=!1;else return;i.redraw(),Fo()}}),await Fo(),i.redraw()}c2();})();
