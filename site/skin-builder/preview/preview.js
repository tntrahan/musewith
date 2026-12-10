"use strict";(()=>{var co=["top","under","left","right","bottom"],rr=["header","navigation","crumbs"],Qa=/^box:c([1-9]\d?)$/;var ir=e=>Qa.test(e),el=e=>rr.includes(e)||ir(e),hn=e=>`box-${e.slice(4)}`,Ya=e=>`mw-c-${e.replace(":","-")}`;var gd=e=>e&&"side"in e?"side":"bar",gs={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Ja={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},sr=e=>ir(e)?"Your box":Ja[e],In=e=>e?co.flatMap(t=>e.regions[t].filter(ir)):[];function bd(e){let t=new Set(In(e));if(t.size>=8)return null;for(let o=1;;o++)if(!t.has(`box:c${o}`))return`box:c${o}`}function tl(e,t){return ir(e)?[...co]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function ii(e,t){let o={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(o.top=["header"],o[t.side==="right"?"right":"left"]=["navigation"]):o.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:o}}function ar(e,t){let o=[];for(let r of rr){let i=co.filter(a=>e.regions[a].includes(r));i.length!==1?o.push(`${Ja[r]} must sit in exactly one region`):tl(r,t).includes(i[0])||o.push(`${Ja[r]} can't go in ${gs[i[0]]}`)}let n=co.flatMap(r=>e.regions[r]);for(let r of n)el(r)||o.push(`There is no container "${r}"`);let s=n.filter(ir);new Set(s).size!==s.length&&o.push("A box shows twice"),s.length>8&&o.push("At most 8 boxes");for(let r of co)new Set(e.regions[r]).size!==e.regions[r].length&&o.push(`A container shows twice in ${gs[r]}`);for(let[r,i]of Object.entries(e.sizes??{}))n.includes(r)||o.push(`Sizes for "${r}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&o.push(`${sr(r)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&o.push(`${sr(r)}: height runs 0 to 800 px`);for(let r of["left","right"]){let i=e.sideWidth?.[r];i!==void 0&&(i<140||i>480)&&o.push(`The ${r} side runs 140 to 480 px wide`)}return o}function wd(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),In(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[o,n]of Object.entries(e.sizes??{})){let s=[];n.width==="full"?s.push("width: 100%","max-width: none"):n.width&&s.push("width: 100%",`max-width: min(100%, ${n.width.px}px)`,"box-sizing: border-box"),n.align&&s.push(`margin-left: ${n.align==="start"?"0":"auto"}`,`margin-right: ${n.align==="end"?"0":"auto"}`),n.minHeight&&s.push(`min-height: ${n.minHeight}px`),s.length&&t.push(`.${Ya(o)} { ${s.map(r=>`${r} !important`).join("; ")}; }`)}for(let o of["left","right"]){let n=e.sideWidth?.[o];n&&t.push(`@media (min-width: 601px) { .mwz-${o} { width: ${n}px; } .mw-navigation-side-${o} { --sidebar-width: ${n}px; --rail-width: ${n}px; } }`)}return t.join(`
`)}function lr(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(o,n,s="")=>/\sclass=(["'])/.test(s)?`<${n}${s.replace(/\sclass=(["'])/,(r,i)=>` class=${i}${Ya(t)} `)}>`:`<${n} class="${Ya(t)}"${s}>`)}function vd(e){return In(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${hn(t)}}}</div><!--/mw-box-->`).join("")}var yd=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,ai={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var Je=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],xd={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},kd={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Sd={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},li=["topLeft","topRight","bottomRight","bottomLeft"],Cd={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Ed=120,$d=["boxed","wide","full"],Ld={boxed:"Boxed",wide:"Wide",full:"Full screen"},ol={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},Ad=["jcink","larger","largest"],Md={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},Td={larger:12,largest:14},Od={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},Rd={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},_d={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},Pd={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Id={top:"Top",center:"Center",bottom:"Bottom"};var zd={both:"Icons and words",icons:"Icons only"},Fd={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},nl=[14,32];var sl=3,Nd=24;function Bd(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var zn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},ci=Object.keys(zn),rl={words:"Words",emoji:"Emoji",both:"Emoji and words"},Dd=30;function di(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var Xt={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},pi={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},cr={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line"},Hd={divider:"hd-divider"},yo=["fact","link","text"],Vd={pill:"Pill",box:"Box",line:"Plain line"},jd={pill:"Pill",button:"Button",text:"Plain text link"},qg=40,Wd=999;function bs(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var ui=400;function ws(e){return e.trim().length>0&&e.length<=ui&&!/[<>]/.test(e)}function po(e){return e.trim().length>0&&e.length<=qg&&!/[<>]/.test(e)}var zt=24,Ud=5;var Gd=["blur","field","image","color","gradient","group"],Zd={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},qd={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Xd={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},Kd=["image","color","gradient"],Jo=24,uo=10,Yd=99,Ge=400,il=8,vs=64,Xg=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed","navigation.sidebar","navigation.rail"],hi=(e,t)=>e==="header"||e==="navigation"&&Xg.includes(t),fi={post:"Post text and signature",miniprofile:"Mini profile",boardmenu:"Board menu",moremenu:"More menu",tabs:"Tabs",closebutton:"Close button",guestbuttons:"Guest buttons",switchspot:"Account switcher",statsspot:"Stats"},Ft=48,fn=il,dr=Ge,ys=60,pr=1280;var Kg=280,Jd=e=>e===Ft?pr:Kg,Qd=-1,ep=6,mi=400,xo=["start","center","end"];var al=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var xs={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},tp={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},op={left:"Left",center:"Center",right:"Right",justify:"Both edges"},ll={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},np={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},sp=4,rp={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},ip={bottom:"Bottom",top:"Top",both:"Top and bottom"},cl=[4,48],ap={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var ur=[12,120],lp={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},Qo=[24,1200],cp={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},dl=80,dp=20,pp=4,up=3,hp=80,hr=2e3,fp={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},mp={none:"Once",both:"Tiled",x:"Across",y:"Down"},gp={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function pl(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var ul=200;var Fn={cols:12,gapX:8,gapY:6,place:{}};function bi(e){return e.fine?{gapY:0,rowMin:il,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var gi=(e,t,o,n)=>{let s=Math.round(Number(e));return Number.isFinite(s)?Math.max(t,Math.min(o,s)):n},bp=e=>xo.includes(e)?e:void 0;function wi(e,t){if(!e)return null;let o=gi(e.c,1,t,0);if(!o)return null;let n={c:o,w:gi(e.w,1,t-o+1,1),r:gi(e.r,1,Ge,1),h:gi(e.h,1,Ge,1)},s=bp(e.x),r=bp(e.y);return s&&(n.x=s),r&&(n.y=r),n}var Nn=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,fr=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Bn(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var vp=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function yp(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(o=>o.phone&&!o.hidden))}var wp=(e,t,o)=>e&&t?`${e}${o}${t}`:e||t;function vi(e){let t=Bn(e.phone);if(!e.cell)return t;let o=Qg(e.cell,e.layer);return{attrs:wp(o.attrs,t.attrs," "),style:wp(o.style,t.style,";")}}function yi(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${Jg(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var Yg=40;function Jg(e){if(e.fill||e.fine)return"";let t=fr(e.cells),o=new Set;for(let r of e.cells)for(let i=r.r;i<r.r+r.h;i++)o.add(i);let n=[],s=!1;for(let r=1;r<=t;r++)o.has(r)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(Yg,e.rowMin)}px`),s=!0);return s?`;--mw-trows:${n.join(" ")}`:""}function Qg(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function hl(e,t,o=12){let n={};if(t==="column")e.forEach((r,i)=>n[r]={c:1,w:o,r:i+1,h:1});else for(let r=0,i=1;r<e.length;r+=o,i++){let a=e.slice(r,r+o),l=Math.floor(o/a.length),c=1;a.forEach((d,p)=>{let u=p===a.length-1?o-c+1:l;n[d]={c,w:u,r:i,h:1},c+=u})}let s=Object.values(n).reduce((r,i)=>Math.max(r,i.r+i.h-1),1);return{cols:o,rows:s,cells:n}}function xi(e,t,o,n=[]){let s=e[t];return s?s.fits.includes(o):n.includes(o)}var $t="main",xp=e=>`${e}/${$t}`;var ki=e=>!!e&&/^(?:main|top|c[123]|bottom|mini)$/.test(e);var fl=(e,t)=>!t||!e.who||e.who===t,en=(e,t)=>!e.who||!t.who||e.who===t.who,et=e=>e.cols??Ft,Dn={myavatar:{w:2,ratio:1}},ml=["plate","namepanel"],e0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Ee=e=>ml.includes(e0(e));var kp=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],Bt=e=>e.layer??(Ee(e)?Qd:0);function kt(e,t=Ft){let o=Math.max(1,Math.min(t,Math.round(e.w))),n=Math.max(1,Math.min(dr,Math.round(e.h))),s=Math.max(0,Math.min(t-o,Math.round(e.x))),r=Math.max(0,Math.min(dr-n,Math.round(e.y)));return{x:s,y:r,w:o,h:n}}var Sp=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,gl=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Nt=e=>e.y+e.h;function mn(e,t){let o=e.pieces.find(n=>n.id===t);return!o||!Ee(o)?[]:e.pieces.filter(n=>n.id!==t&&!n.hidden&&gl(n.frame,o.frame)).map(n=>n.id)}function bl(e,t,o){let n=e.find(d=>d.id===t);if(!n)return e;let s=Nt(n.frame)-Nt(o);if(s<=0)return e;let r=e.map(d=>({...d,frame:{...d.frame}})),i=new Map(e.map(d=>[d.id,d.frame])),a=new Set([t]),l=[{...o,x:n.frame.x,w:n.frame.w}],c=d=>{a.add(d.id),l.push(i.get(d.id)),d.frame.y+=s};for(;l.length;){let d=l.shift();for(let p of r){if(a.has(p.id)||p.hidden||!en(p,n))continue;let u=i.get(p.id);if(!(u.y<Nt(d)||!Sp(u,d))&&(c(p),Ee(p)))for(let h of mn({pieces:e},p.id)){let m=r.find(f=>f.id===h);a.has(h)||c(m)}}}return r}function Cp(e,t){let o=e.map(i=>({...i,frame:{...i.frame}})),n=new Set(o.filter(Ee).flatMap(i=>[i.id,...mn({pieces:o},i.id)])),s=(i,a)=>o.some(l=>l!==a&&!l.hidden&&en(l,a)&&l.frame.x<i.x+i.w&&i.x<l.frame.x+l.frame.w&&l.frame.y<i.y+i.h&&i.y<l.frame.y+l.frame.h),r=o.filter(i=>!i.hidden&&!n.has(i.id)&&en(i,t)&&i.frame.y>=Nt(t.frame)&&Sp(i.frame,t.frame)).sort((i,a)=>i.frame.y-a.frame.y||i.frame.x-a.frame.x);for(let i of r){let a=0;for(let l=1;l<=t.frame.h&&i.frame.y-l>=0&&!s({...i.frame,y:i.frame.y-l},i);l++)a=l;i.frame.y-=a}return o}function Ep(e){return e.map((t,o)=>({p:t,i:o})).sort((t,o)=>Bt(t.p)-Bt(o.p)||Number(Ee(o.p))-Number(Ee(t.p))||t.i-o.i).map(t=>t.p)}function Si(e){let t=e.pieces.filter(a=>!a.hidden),o=(a,l)=>a.frame.y-l.frame.y||a.frame.x-l.frame.x,n=new Map,s=t.filter(Ee).sort((a,l)=>l.frame.w*l.frame.h-a.frame.w*a.frame.h);for(let a of s)for(let l of mn(e,a.id))n.set(l,a.id);let r=[],i=a=>{r.push(a.id);for(let l of t.filter(c=>n.get(c.id)===a.id).sort(o))i(l)};for(let a of t.filter(l=>!n.has(l.id)).sort(o))i(a);return r}function mr(e,t){let o=Math.max(0,...e.pieces.filter(n=>!n.hidden&&fl(n,t)).map(n=>Nt(n.frame)));return Math.max(o,e.height??0)}function gr(e,t){return Ee(e)?Math.max(-uo,Math.min(-1,t)):Math.max(0,Math.min(uo,t))}var ks=Ft;var oo=["c1","c2","c3"],Kt=["top","c1","c2","c3","bottom","mini"],Ro={top:"Top bar",c1:"First column",c2:"Second column",c3:"Third column",bottom:"Bottom bar",mini:"Mini profile"},$p=12,tn=(e,t)=>t==="mini"?"mini_profile":e,gn=(e,t)=>e==="mini"==(t==="mini"),Oo=8,wl={postRow:"post_row",profile:"profile"},t0=["postRow.foundation","postRow.side","postRow.top","postRow.editorial","profile.single","profile.split"],br=e=>t0.includes(e),Lp=e=>Kt.includes(e),Ap=(e,t)=>`${e}/${t}`,o0=["post","miniprofile","fields","about","history","writer","oocnotes","accountfacts"],n0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,_o=e=>o0.includes(n0(e));function Po(e,t){return Kt.filter(o=>!!e?.[Ap(t,o)])}function Ci(e,t){return oo.flatMap(o=>{let n=e?.[Ap(t,o)];return n?[et(n)]:[]})}function vl(e,t,o){if(t<0||t>=e.length-1)return e;let n=e[t],s=e[t+1],r=Math.max(Oo-n,Math.min(s-Oo,Math.round(o))),i=[...e];return i[t]=n+r,i[t+1]=s-r,i}function Mp(e,t){return{...e,cols:t,pieces:e.pieces.map(o=>({...o,frame:kt(o.frame,t)}))}}var s0=e=>[e.y,Nt(e)-1];function yl(e,t,o,n=!1){let s={...o},r=!1,i=e.pieces.find(a=>a.id===t);for(let a=0;a<20;a++){let l=e.pieces.find(c=>{if(c.id===t||c.hidden||!_o(c)||i&&!en(i,c))return!1;let d=s.x<c.frame.x+c.frame.w&&c.frame.x<s.x+s.w,[p,u]=s0(c.frame);return s.y<=u&&p<Nt(s)&&(d||n)});if(!l)break;s={...s,y:Nt(l.frame)},r=!0}return{frame:s,moved:r}}function Tp(e,t,o){let n=new Set(e.pieces.filter(a=>!a.hidden&&_o(a)).map(a=>Nt(a.frame)));if(!n.size)return;let s=[],r=0,i=()=>{r&&s.push(r===1?`${o}px`:`repeat(${r}, ${o}px)`),r=0};for(let a=1;a<=t;a++)n.has(a)?(i(),s.push(`minmax(${o}px, auto)`)):r++;return i(),s.join(" ")}var Ei=/^[a-z][a-z0-9-]{0,31}$/,Cs=/^c\d+$/,r0=19,ko=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,i0=e=>ko.exec(e)?.[1]??e,$i=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,ke=e=>e.startsWith("el:")&&$i.test(e.slice(3)),Hn="el",Dt=(e,t)=>`slot:${e}/${t}`;var Io=e=>e.pieces.filter(t=>!t.hidden),So=e=>e.pieces.filter(t=>t.hidden),a0=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:Io(e)}:e,dt=e=>typeof e=="string"?e:e.kind,He=e=>typeof e=="string",l0=e=>yo.includes(e),ho=(e,t)=>t.block??e.blocks[dt(t.entry)];function vr(e,t,o){let n=dt(o.entry),s=ho(t,o);if(!s)return`does not take "${n}"`;if(!e.scope)return t.kinds.includes(n)&&!o.block?null:`does not take "${n}"`;let r=e.scope[s];return r?r.kind!==n?`block "${s}" is not a ${n}`:xi(e.scope,s,t.template)?null:`"${n}" cannot go in ${t.template}`:`has no block "${s}"`}function zo(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var bn=(e,t)=>e.r-t.r||e.c-t.c,c0=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Ss(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function Li(e,t,o,n=s=>s.cell){let s=[],r=[];e.forEach((i,a)=>{let l=n(i,a),c=wi(l!==void 0?l:o[dt(i.entry)],t);c&&!s.some(d=>Nn(d.cell,c))?s.push({...i,cell:c}):r.push(i)});for(let i of r){let a=c0(s.map(l=>l.cell))+1;a>Ge||s.push({...i,cell:{c:1,w:t,r:a,h:1}})}return s.sort((i,a)=>bn(i.cell,a.cell))}function yr(e,t){let o=Io(e).map(({cell:p,layer:u,...h})=>h),n=So(e).map(({cell:p,layer:u,...h})=>h);if(t.grid)return{pieces:[...Li(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:Ss(t.grid)};let s=t.layout??hl(t.default,t.axis),r=o.filter(p=>He(p.entry)).map(p=>p.id),i=t.default.filter(p=>r.includes(p)),l=r.every((p,u)=>p===i[u]&&s.cells[p])?s:hl(o.map(p=>p.id),t.axis,s.cols),c=o.reduce((p,u)=>l.cells[u.id]?Math.max(p,l.cells[u.id].r+l.cells[u.id].h-1):p,0),d=o.map(p=>({...p,cell:{...l.cells[p.id]??{c:1,w:s.cols,r:++c,h:1}}}));return d.sort((p,u)=>bn(p.cell,u.cell)),{pieces:[...d,...n],grid:{...Ss(Fn),cols:s.cols}}}function Fo(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:Li(t,e.grid.cols,e.grid.place,()=>{}),grid:Ss(e.grid)}:{pieces:t}}function no(e,t,o,n){let s=e.parts[t];return(s&&e.layout?.boxes[Dt(s.part,n)])??Fo(o)}function d0(e,t){let o=e.parts[t],n={};if(!o)return n;let s=`slot:${o.part}/`;for(let[r,i]of Object.entries(e.layout?.boxes??{}))r.startsWith(s)&&(n[r.slice(s.length)]=i);return n}function Es(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(d0(e,t)).map(([l,c])=>[l,a0(c)])),s=e.layout?.canvases?.[`${o.part}/main`],r=Object.keys(n).length?{...o,slots:n}:o,i=Object.fromEntries(Kt.flatMap(l=>{let c=e.layout?.canvases?.[`${o.part}/${l}`];return c?[[l,c]]:[]})),a=Object.keys(i).length?{...r,zones:i}:r;return s?{...a,canvas:s}:a}function wr(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],Ai(e.layout)&&delete e.layout)}var Ai=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function Mi(e){let t=new Set(Object.values(e.parts).map(s=>s?.part)),o=s=>{let r=/^([\w-]+\.[\w-]+)\//.exec(s)?.[1];return!!r&&!t.has(r)};for(let s of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(s);if(r&&!t.has(r[1])||s.startsWith("el:")&&o(s.slice(3))){wr(e,s,null);continue}let i=e.layout.boxes[s];i.pieces.some(a=>ke(a.id)&&o(a.id.slice(3)))&&wr(e,s,{...i,pieces:i.pieces.filter(a=>!(ke(a.id)&&o(a.id.slice(3))))})}let n=e.layout?.canvases;if(n){for(let s of Object.keys(n))t.has(s.slice(0,s.lastIndexOf("/")))||delete n[s];Object.keys(n).length||delete e.layout.canvases,Ai(e.layout)&&delete e.layout}}function fo(e,t){let o=In(e.layout?.page),n=e.parts.header?.part,s=n?t.parts[n]:void 0;if(!o.length||!n||!s||o.every(i=>s.slots[hn(i)]))return t;let r={...s.slots};for(let i of o)r[hn(i)]={...ai,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[n]:{...s,slots:r}}}}function Ht(e,t){let o=fo(e,t),n=new Map;for(let s of Je){let r=e.parts[s],i=r&&o.parts[r.part];if(!(!r||!i))for(let[a,l]of Object.entries(i.slots)){let c=zo(s,l.template),d=n.get(c)??[];d.push({section:s,slot:a,def:l,arrangement:no(e,s,l,a)}),n.set(c,d)}}return n}function p0(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function Ti(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}function Oi(e,t){let o=new Set(e.map(n=>n.id));if(!o.has(t))return t;for(let n=2;n<=r0;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return null}var $s=e=>e.flatMap(t=>t.arrangement.pieces),u0=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Ri=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function h0(e,t,o){let n=o.split("@")[0],s=n.replace(/~\d{1,2}$/,""),r=/~(\d{1,2})$/.exec(n)?.[1];for(let[,i]of Ht(e,t))for(let{def:a,arrangement:l}of i)for(let c of l.pieces)if(ho(a,c)===s&&(r?c.id.endsWith(`~${r}`):!ko.test(c.id)))return a.template;return null}function xr(e,t,o,n,s,r){let i=Ri(t,o);if(!i)return`has no element ${o}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(r.template))return`cannot go in ${r.template}`;let a=i.home??h0(e,t,o);return a&&!u0(a).includes(r.template)?`stays in ${a}`:i.inner?.includes(`${n}/${s}`)||i.home===null&&i.inner?.includes(s)?"cannot move inside itself":i.stay&&!i.stay.includes(`${n}/${s}`)?"is read by a script where it is":null}function kr(e,t){for(let[o,n]of Object.entries(e.layout?.boxes??{})){let s=n.pieces.find(r=>r.id===`el:${t}`);if(s)return{key:o,piece:s}}return null}function _i(e,t,o){let n=fo(e,t),s=[],r=new Map;for(let l of Je){let c=e.parts[l];if(!c)continue;let d=n.parts[c.part];if(!d){s.push(`${l}: unknown part ${c.part}`);continue}d.section!==l&&s.push(`${l}: ${c.part} is a ${d.section} part`),r.set(c.part,l)}for(let l of Object.keys(e.layout?.boxes??{})){if(l.startsWith("el:")){ke(l)||s.push(`unknown box "${l}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(l);c?r.has(c[1])?n.parts[c[1]]?.slots[c[2]]||s.push(`${c[1]} has no slot "${c[2]}"`):s.push(`box "${l}": ${c[1]} is not picked`):s.push(`unknown box "${l}"`)}for(let[l,c]of Ht(e,n)){if(o&&!o.has(l))continue;let{kept:d}=xl(e,c);s.push(...f0(l,d,n,c))}let i=new Set;for(let[l,c]of Object.entries(e.layout?.boxes??{})){let d=/^slot:([^/]+)\/([\w-]+)$/.exec(l);for(let p of c.pieces){if(!ke(p.id))continue;i.has(p.id)&&s.push(`"${p.id}" sits in two boxes`),i.add(p.id);let u=d?n.parts[d[1]]?.slots[d[2]]:void 0;if(d&&u&&n.elements){let h=xr(e,n,p.id.slice(3),d[1],d[2],u);h&&s.push(`${l}: ${p.id} ${h}`)}!d&&!p.hidden&&s.push(`${l}: elements only rest hidden here`)}}for(let[l,c]of Object.entries(e.layout?.canvases??{}))for(let d of c.pieces)ke(d.id)&&(i.has(d.id)&&s.push(`"${d.id}" sits in two boxes`),i.add(d.id),n.elements&&!n.elements[d.id.slice(3).replace(/~\d{1,2}@/,"@")]&&s.push(`canvas ${l}: ${d.id} is no element`));let a=e.layout?.page;return a&&s.push(...ar(a,Vn(e,n))),s}function Vn(e,t){let o=e.parts.navigation;return o&&t.parts[o.part]?.options?.includes("side")?"side":"bar"}function Op(e,t){let o=e.layout?.page;if(!o||!ar(o,Vn(e,t)).length)return;let n=e.parts.navigation?.modifiers??{};o.regions=ii(Vn(e,t),{place:n.place,side:n.side}).regions}function xl(e,t){let o=a=>e.layout?.canvases?.[`${e.parts[a]?.part}/main`],n=a=>Kt.flatMap(l=>e.layout?.canvases?.[`${e.parts[a]?.part}/${l}`]??[]),s=a=>!!wl[a.section]&&Kt.some(l=>!!e.layout?.canvases?.[`${e.parts[a.section]?.part}/${l}`]&&tn(wl[a.section],l)===a.def.template),r=a=>s(a)||!!o(a.section)&&a.def.template==="wrapper"&&!/^box-/.test(a.slot)&&!a.def.list,i=[...new Set(t.filter(r).map(a=>a.section))];return{kept:t.filter(a=>!r(a)),drawn:i.flatMap(a=>[...o(a)?.pieces??[],...n(a).flatMap(l=>l.pieces)].map(l=>l.id))}}function f0(e,t,o,n=t){let s=[],r=p0(n),i=new Map,a=new Set;for(let{section:l,slot:c,def:d,arrangement:p}of t){let u=`${l}/${c}`,h=p.pieces;h.length>zt&&s.push(`${u}: more than ${zt} pieces`);let m=new Set;for(let f of h){let g=dt(f.entry);if(ke(f.id)||g===Hn){(!ke(f.id)||g!==Hn)&&s.push(`${u}: element piece "${f.id}" is malformed`),m.has(f.id)&&s.push(`${u}: id "${f.id}" is used twice`),m.add(f.id);continue}let v=vr(o,d,f);v&&s.push(`${u}: ${v}`),f.block&&f.block===d.blocks[g]&&s.push(`${u}: "${f.id}" names the block it has anyway`),He(f.entry)?(l0(g)&&s.push(`${u}: "${g}" needs its settings`),(i0(f.id)!==g||!(Ei.test(f.id)||ko.test(f.id)))&&s.push(`${u}: piece "${g}" has id "${f.id}"`),f.id!==g&&o.scope?.[ho(d,f)??""]?.copyable===!1&&s.push(`${u}: "${g}" cannot be copied`),i.set(f.id,(i.get(f.id)??0)+1)):(Cs.test(f.id)||s.push(`${u}: buyer-made piece has id "${f.id}"`),a.has(f.id)&&s.push(`${e}: id "${f.id}" is used twice`),a.add(f.id),f.settings&&s.push(`${u}: "${f.id}" takes no settings`)),m.has(f.id)&&s.push(`${u}: id "${f.id}" is used twice`),m.add(f.id)}for(let f of p.pieces){let g=f.phone;g&&(!g.hide&&g.order===void 0&&s.push(`${u}: "${f.id}" has an empty phone rule`),g.order!==void 0&&!(Number.isInteger(g.order)&&g.order>=0&&g.order<=Yd)&&s.push(`${u}: "${f.id}" has phone order ${g.order}`))}if(p.grid){let f=p.grid;f.cols>=1&&f.cols<=Jo||s.push(`${u}: ${f.cols} columns`),f.rows!==void 0&&!(f.rows>=1&&f.rows<=Ge)&&s.push(`${u}: ${f.rows} rows`),f.gapX>=0&&f.gapX<=vs&&f.gapY>=0&&f.gapY<=vs||s.push(`${u}: gaps out of range`),f.rowMin>=0&&f.rowMin<=mi||s.push(`${u}: row height out of range`),p.lined&&s.push(`${u}: a grid cannot be lined up`);let g=Io(p);g.forEach((y,w)=>{let b=y.cell;if(!b)return s.push(`${u}: "${y.id}" has no cell`);(b.c<1||b.w<1||b.c+b.w-1>f.cols||b.r<1||b.h<1||b.r+b.h-1>Ge)&&s.push(`${u}: "${y.id}" sits outside the grid`);let k=g[w-1]?.cell;k&&bn(k,b)>0&&s.push(`${u}: pieces are not in reading order`)});for(let y of So(p)){let w=y.cell;w&&(w.c<1||w.w<1||w.c+w.w-1>f.cols||w.r<1||w.h<1||w.r+w.h-1>Ge)&&s.push(`${u}: "${y.id}" sits outside the grid`)}for(let y of p.pieces)y.layer!==void 0&&!(Number.isInteger(y.layer)&&Math.abs(y.layer)<=uo)&&s.push(`${u}: "${y.id}" has layer ${y.layer}`);let v=p.pieces.findIndex(y=>y.hidden);v>=0&&p.pieces.slice(v).some(y=>!y.hidden)&&s.push(`${u}: hidden pieces come last`)}else{for(let f of p.pieces)f.cell&&s.push(`${u}: "${f.id}" has a cell in a flow spot`);for(let f of p.pieces)f.layer!==void 0&&s.push(`${u}: "${f.id}" has a layer in a flow spot`)}}for(let[l,c]of i)c>Math.max(1,r.get(l)??0)&&s.push(`${e}: "${l}" shows ${c} times`);return s}var wn=class extends Error{},Rp=(e,t)=>Vn(e,t);function Pi(e,t){if(e.layout?.page)return e.layout.page;let o=e.parts.navigation?.modifiers??{};return ii(Rp(e,t),{place:o.place,side:o.side})}var m0=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function g0(e,t,o){o.sizes&&!Object.keys(o.sizes).length&&delete o.sizes,o.sideWidth&&!Object.keys(o.sideWidth).length&&delete o.sideWidth;let{page:n,...s}=e.layout??{boxes:{}},r={...e,layout:s};if(!o.sizes&&!o.sideWidth&&m0(o.regions,Pi(r,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=o}function _p(e,t,o,n){let s=Rp(e,o),r=structuredClone(Pi(e,o));switch(t.t){case"region":{if(!tl(t.container,s).includes(t.region))throw new wn(`${sr(t.container)} can't go in ${gs[t.region]}`);for(let l of co)r.regions[l]=r.regions[l].filter(c=>c!==t.container);let a=r.regions[t.region];if(a.splice(Math.max(0,Math.min(t.index,a.length)),0,t.container),t.container==="navigation"&&s==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}n.push(`${sr(t.container)} moved to ${gs[t.region]}`);break}case"size":{let a={...r.sizes??{}};t.size&&Object.keys(t.size).length?a[t.container]=t.size:delete a[t.container],r.sizes=a;break}case"addBox":{let a=bd(r);if(!a)throw new wn("A page holds 8 boxes at most");let l=r.regions[t.region];l.splice(Math.max(0,Math.min(t.index,l.length)),0,a),n.push(`A new box in ${gs[t.region]}`);break}case"removeBox":{if(!co.some(d=>r.regions[d].includes(t.container)))throw new wn("That box is not on the page");let a=e.parts.header?.part,l=a?Dt(a,hn(t.container)):"",c=e.layout?.boxes[l];if(c&&Io(c).length)throw new wn("Move its pieces out first");for(let d of co)r.regions[d]=r.regions[d].filter(p=>p!==t.container);r.sizes&&delete r.sizes[t.container],c&&delete e.layout.boxes[l];break}case"sideWidth":{let a={...r.sideWidth??{}};t.px===null?delete a[t.side]:a[t.side]=Math.round(t.px),r.sideWidth=a;break}}let i=ar(r,s);if(i.length)throw new wn(i[0]);g0(e,o,r)}var Pp=e=>e instanceof wn;function Ii(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Ls(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function kl(e){let{r:t,g:o,b:n}=Ii(e);return .2126*Ls(t)+.7152*Ls(o)+.0722*Ls(n)}function ot(e,t){let o=kl(e),n=kl(t),[s,r]=o>=n?[o,n]:[n,o];return(s+.05)/(r+.05)}function As(e){let{r:t,g:o,b:n}=Ii(e),s=Ls(t),r=Ls(o),i=Ls(n),a=(s*.4124+r*.3576+i*.1805)/.95047,l=s*.2126+r*.7152+i*.0722,c=(s*.0193+r*.1192+i*.9505)/1.08883,d=m=>m>.008856?Math.cbrt(m):7.787*m+16/116,p=d(a),u=d(l),h=d(c);return{l:116*u-16,a:500*(p-u),b:200*(u-h)}}function Ip({r:e,g:t,b:o}){let n=s=>Math.round(Math.max(0,Math.min(255,s))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function No(e,t,o){let n=Ii(e),s=Ii(t);return Ip({r:n.r+(s.r-n.r)*o,g:n.g+(s.g-n.g)*o,b:n.b+(s.b-n.b)*o})}function Ms(e,t,o=4.5){let s=t.every(r=>kl(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let i=No(e,s,r/100);if(t.every(a=>ot(i,a)>=o))return i}return s}function jn(e,t,o,n=4.5){for(let s=0;s<=100;s++){let r=No(e,o,s/100);if(t.every(i=>ot(r,i)>=n))return r}return null}function zi(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,s=u=>u**3>.008856?u**3:(u-16/116)/7.787,r=s(o)*.95047,i=s(t),a=s(n)*1.08883,l=[r*3.2406+i*-1.5372+a*-.4986,r*-.9689+i*1.8758+a*.0415,r*.0557+i*-.204+a*1.057],[c,d,p]=l.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return Ip({r:c,g:d,b:p})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zp=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fp=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Fi=globalThis,Ni=Fi.ShadowRoot&&(Fi.ShadyCSS===void 0||Fi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Sl=Symbol(),Np=new WeakMap,Sr=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==Sl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(Ni&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=Np.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Np.set(o,t))}return t}toString(){return this.cssText}},Bp=e=>new Sr(typeof e=="string"?e:e+"",void 0,Sl),xe=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,s,r)=>n+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[r+1],e[0]);return new Sr(o,e,Sl)},Dp=(e,t)=>{if(Ni)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),s=Fi.litNonce;s!==void 0&&n.setAttribute("nonce",s),n.textContent=o.cssText,e.appendChild(n)}},Cl=Ni?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return Bp(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:b0,defineProperty:w0,getOwnPropertyDescriptor:v0,getOwnPropertyNames:y0,getOwnPropertySymbols:x0,getPrototypeOf:k0}=Object,Bi=globalThis,Hp=Bi.trustedTypes,S0=Hp?Hp.emptyScript:"",C0=Bi.reactiveElementPolyfillSupport,Cr=(e,t)=>e,Er={toAttribute(e,t){switch(t){case Boolean:e=e?S0:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},Di=(e,t)=>!b0(e,t),Vp={attribute:!0,type:String,converter:Er,reflect:!1,useDefault:!1,hasChanged:Di};Symbol.metadata??=Symbol("metadata"),Bi.litPropertyMetadata??=new WeakMap;var on=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=Vp){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),s=this.getPropertyDescriptor(t,n,o);s!==void 0&&w0(this.prototype,t,s)}}static getPropertyDescriptor(t,o,n){let{get:s,set:r}=v0(this.prototype,t)??{get(){return this[o]},set(i){this[o]=i}};return{get:s,set(i){let a=s?.call(this);r?.call(this,i),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Vp}static _$Ei(){if(this.hasOwnProperty(Cr("elementProperties")))return;let t=k0(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Cr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Cr("properties"))){let o=this.properties,n=[...y0(o),...x0(o)];for(let s of n)this.createProperty(s,o[s])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,s]of o)this.elementProperties.set(n,s)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let s=this._$Eu(o,n);s!==void 0&&this._$Eh.set(s,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let s of n)o.unshift(Cl(s))}else t!==void 0&&o.push(Cl(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Dp(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,n);if(s!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:Er).toAttribute(o,n.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,o){let n=this.constructor,s=n._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=n.getPropertyOptions(s),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Er;this._$Em=s;let a=i.fromAttribute(o,r.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,o,n,s=!1,r){if(t!==void 0){let i=this.constructor;if(s===!1&&(r=this[t]),n??=i.getPropertyOptions(t),!((n.hasChanged??Di)(r,o)||n.useDefault&&n.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:s,wrapped:r},i){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??o??this[t]),r!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[s,r]of n){let{wrapped:i}=r,a=this[s];i!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,r,a)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};on.elementStyles=[],on.shadowRootOptions={mode:"open"},on[Cr("elementProperties")]=new Map,on[Cr("finalized")]=new Map,C0?.({ReactiveElement:on}),(Bi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $l=globalThis,jp=e=>e,Hi=$l.trustedTypes,Wp=Hi?Hi.createPolicy("lit-html",{createHTML:e=>e}):void 0,Ll="$lit$",nn=`lit$${Math.random().toFixed(9).slice(2)}$`,Al="?"+nn,E0=`<${Al}>`,Gn=document,Lr=()=>Gn.createComment(""),Ar=e=>e===null||typeof e!="object"&&typeof e!="function",Ml=Array.isArray,Kp=e=>Ml(e)||typeof e?.[Symbol.iterator]=="function",El=`[ 	
\f\r]`,$r=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Up=/-->/g,Gp=/>/g,Wn=RegExp(`>|${El}(?:([^\\s"'>=/]+)(${El}*=${El}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Zp=/'/g,qp=/"/g,Yp=/^(?:script|style|textarea|title)$/i,Tl=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),ue=Tl(1),Jp=Tl(2),Qp=Tl(3),St=Symbol.for("lit-noChange"),Ze=Symbol.for("lit-nothing"),Xp=new WeakMap,Un=Gn.createTreeWalker(Gn,129);function eu(e,t){if(!Ml(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Wp!==void 0?Wp.createHTML(t):t}var tu=(e,t)=>{let o=e.length-1,n=[],s,r=t===2?"<svg>":t===3?"<math>":"",i=$r;for(let a=0;a<o;a++){let l=e[a],c,d,p=-1,u=0;for(;u<l.length&&(i.lastIndex=u,d=i.exec(l),d!==null);)u=i.lastIndex,i===$r?d[1]==="!--"?i=Up:d[1]!==void 0?i=Gp:d[2]!==void 0?(Yp.test(d[2])&&(s=RegExp("</"+d[2],"g")),i=Wn):d[3]!==void 0&&(i=Wn):i===Wn?d[0]===">"?(i=s??$r,p=-1):d[1]===void 0?p=-2:(p=i.lastIndex-d[2].length,c=d[1],i=d[3]===void 0?Wn:d[3]==='"'?qp:Zp):i===qp||i===Zp?i=Wn:i===Up||i===Gp?i=$r:(i=Wn,s=void 0);let h=i===Wn&&e[a+1].startsWith("/>")?" ":"";r+=i===$r?l+E0:p>=0?(n.push(c),l.slice(0,p)+Ll+l.slice(p)+nn+h):l+nn+(p===-2?a:h)}return[eu(e,r+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Mr=class e{constructor({strings:t,_$litType$:o},n){let s;this.parts=[];let r=0,i=0,a=t.length-1,l=this.parts,[c,d]=tu(t,o);if(this.el=e.createElement(c,n),Un.currentNode=this.el.content,o===2||o===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=Un.nextNode())!==null&&l.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(Ll)){let u=d[i++],h=s.getAttribute(p).split(nn),m=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:m[2],strings:h,ctor:m[1]==="."?ji:m[1]==="?"?Wi:m[1]==="@"?Ui:qn}),s.removeAttribute(p)}else p.startsWith(nn)&&(l.push({type:6,index:r}),s.removeAttribute(p));if(Yp.test(s.tagName)){let p=s.textContent.split(nn),u=p.length-1;if(u>0){s.textContent=Hi?Hi.emptyScript:"";for(let h=0;h<u;h++)s.append(p[h],Lr()),Un.nextNode(),l.push({type:2,index:++r});s.append(p[u],Lr())}}}else if(s.nodeType===8)if(s.data===Al)l.push({type:2,index:r});else{let p=-1;for(;(p=s.data.indexOf(nn,p+1))!==-1;)l.push({type:7,index:r}),p+=nn.length-1}r++}}static createElement(t,o){let n=Gn.createElement("template");return n.innerHTML=t,n}};function Zn(e,t,o=e,n){if(t===St)return t;let s=n!==void 0?o._$Co?.[n]:o._$Cl,r=Ar(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(e),s._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=s:o._$Cl=s),s!==void 0&&(t=Zn(e,s._$AS(e,t.values),s,n)),t}var Vi=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,s=(t?.creationScope??Gn).importNode(o,!0);Un.currentNode=s;let r=Un.nextNode(),i=0,a=0,l=n[0];for(;l!==void 0;){if(i===l.index){let c;l.type===2?c=new Ts(r,r.nextSibling,this,t):l.type===1?c=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(c=new Gi(r,this,t)),this._$AV.push(c),l=n[++a]}i!==l?.index&&(r=Un.nextNode(),i++)}return Un.currentNode=Gn,s}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},Ts=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,s){this.type=2,this._$AH=Ze,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=Zn(this,t,o),Ar(t)?t===Ze||t==null||t===""?(this._$AH!==Ze&&this._$AR(),this._$AH=Ze):t!==this._$AH&&t!==St&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Kp(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ze&&Ar(this._$AH)?this._$AA.nextSibling.data=t:this.T(Gn.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,s=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Mr.createElement(eu(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===s)this._$AH.p(o);else{let r=new Vi(s,this),i=r.u(this.options);r.p(o),this.T(i),this._$AH=r}}_$AC(t){let o=Xp.get(t.strings);return o===void 0&&Xp.set(t.strings,o=new Mr(t)),o}k(t){Ml(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,s=0;for(let r of t)s===o.length?o.push(n=new e(this.O(Lr()),this.O(Lr()),this,this.options)):n=o[s],n._$AI(r),s++;s<o.length&&(this._$AR(n&&n._$AB.nextSibling,s),o.length=s)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=jp(t).nextSibling;jp(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},qn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,s,r){this.type=1,this._$AH=Ze,this._$AN=void 0,this.element=t,this.name=o,this._$AM=s,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Ze}_$AI(t,o=this,n,s){let r=this.strings,i=!1;if(r===void 0)t=Zn(this,t,o,0),i=!Ar(t)||t!==this._$AH&&t!==St,i&&(this._$AH=t);else{let a=t,l,c;for(t=r[0],l=0;l<r.length-1;l++)c=Zn(this,a[n+l],o,l),c===St&&(c=this._$AH[l]),i||=!Ar(c)||c!==this._$AH[l],c===Ze?t=Ze:t!==Ze&&(t+=(c??"")+r[l+1]),this._$AH[l]=c}i&&!s&&this.j(t)}j(t){t===Ze?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ji=class extends qn{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ze?void 0:t}},Wi=class extends qn{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ze)}},Ui=class extends qn{constructor(t,o,n,s,r){super(t,o,n,s,r),this.type=5}_$AI(t,o=this){if((t=Zn(this,t,o,0)??Ze)===St)return;let n=this._$AH,s=t===Ze&&n!==Ze||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,r=t!==Ze&&(n===Ze||s);s&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Gi=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){Zn(this,t)}},ou={M:Ll,P:nn,A:Al,C:1,L:tu,R:Vi,D:Kp,V:Zn,I:Ts,H:qn,N:Wi,U:Ui,B:ji,F:Gi},$0=$l.litHtmlPolyfillSupport;$0?.(Mr,Ts),($l.litHtmlVersions??=[]).push("3.3.3");var nu=(e,t,o)=>{let n=o?.renderBefore??t,s=n._$litPart$;if(s===void 0){let r=o?.renderBefore??null;n._$litPart$=s=new Ts(t.insertBefore(Lr(),r),r,void 0,o??{})}return s._$AI(e),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ol=globalThis,vn=class extends on{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=nu(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return St}};vn._$litElement$=!0,vn.finalized=!0,Ol.litElementHydrateSupport?.({LitElement:vn});var L0=Ol.litElementPolyfillSupport;L0?.({LitElement:vn});(Ol.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var su=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function A0(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Xn(e,t,o="vertical",n="smooth"){let s=A0(e,t),r=s.top+t.scrollTop,i=s.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,d=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(i<a?t.scrollTo({left:i,behavior:n}):i+e.clientWidth>l&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(r<c?t.scrollTo({top:r,behavior:n}):r+e.clientHeight>d&&t.scrollTo({top:r-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Se(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,s)=>{let{update:r}=n,i=Array.isArray(e)?e:[e];n.update=function(a){i.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),p=this[c];d!==p&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[s](d,p)}}),r.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var M0=Object.defineProperty,T0=Object.getOwnPropertyDescriptor,ru=e=>{throw TypeError(e)},x=(e,t,o,n)=>{for(var s=n>1?void 0:n?T0(t,o):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(s=(n?i(t,o,s):i(s))||s);return n&&s&&M0(t,o,s),s},iu=(e,t,o)=>t.has(e)||ru("Cannot "+o),au=(e,t,o)=>(iu(e,t,"read from private field"),o?o.call(e):t.get(e)),lu=(e,t,o)=>t.has(e)?ru("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),cu=(e,t,o,n)=>(iu(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Fe=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var O0={attribute:!0,type:String,converter:Er,reflect:!1,hasChanged:Di},R0=(e=O0,t,o)=>{let{kind:n,metadata:s}=o,r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(o.name,e),n==="accessor"){let{name:i}=o;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(i,l,e,!0,a)},init(a){return a!==void 0&&this.C(i,void 0,e,a),a}}}if(n==="setter"){let{name:i}=o;return function(a){let l=this[i];t.call(this,a),this.requestUpdate(i,l,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function C(e){return(t,o)=>typeof o=="object"?R0(e,t,o):((n,s,r)=>{let i=s.hasOwnProperty(r);return s.constructor.createProperty(r,n),i?Object.getOwnPropertyDescriptor(s,r):void 0})(e,t,o)}/**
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
 */var Kn=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ye(e,t){return(o,n,s)=>{let r=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:a}=typeof n=="object"?o:s??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return Kn(o,n,{get(){let l=i.call(this);return l===void 0&&(l=r(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Kn(o,n,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _0=xe`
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
`,P0=/;\s+$/;function I0(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function du(e){let{property:t,value:o,element:n}=e;if(o){let s=n.getAttribute("style")||"";s&&(s.match(P0)||(s+=";"),s+=" ");let r=`${t}: ${o}`;return s.includes(r)?void 0:`${s}${r};`}return null}var Zi,qe=class extends vn{constructor(){super(),lu(this,Zi,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[_0,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){au(this,Zi)||(this.constructor.elementProperties.forEach((n,s)=>{n.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),cu(this,Zi,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=du({property:I0(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=du({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};Zi=new WeakMap;x([C()],qe.prototype,"dir",2);x([C()],qe.prototype,"lang",2);x([C({type:Boolean,reflect:!0,attribute:"did-ssr"})],qe.prototype,"didSSR",2);var Rl=new Set,Os=new Map,sn,_l="ltr",Pl="en",pu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(pu){let e=new MutationObserver(uu);_l=document.documentElement.dir||"ltr",Pl=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Tr(...e){e.map(t=>{let o=t.$code.toLowerCase();Os.has(o)?Os.set(o,Object.assign(Object.assign({},Os.get(o)),t)):Os.set(o,t),sn||(sn=t)}),uu()}function uu(){pu&&(_l=document.documentElement.dir||"ltr",Pl=document.documentElement.lang||navigator.language),[...Rl.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var qi=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Rl.add(this.host)}hostDisconnected(){Rl.delete(this.host)}dir(){return`${this.host.dir||_l}`.toLowerCase()}lang(){let t=`${this.host.lang||Pl}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return sn?sn.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let s;try{s=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=s.language.toLowerCase(),i=(n=(o=s.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=Os.get(`${r}-${i}`),l=Os.get(r);return{locale:s,language:r,region:i,primary:a,secondary:l}}exists(t,o){var n;let{primary:s,secondary:r}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(s&&s[t]||r&&r[t]||o.includeFallback&&sn&&sn[t])}term(t,...o){let{primary:n,secondary:s}=this.getTranslationData(this.lang()),r;if(n&&n[t])r=n[t];else if(s&&s[t])r=s[t];else if(sn&&sn[t])r=sn[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...o):r}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hu={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Tr(hu);var fu=hu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pt=class extends qi{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Tr(fu);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var so={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},yn=e=>(...t)=>({_$litDirective$:e,values:t}),Bo=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Xe=yn(class extends Bo{constructor(e){if(super(e),e.type!==so.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let s=!!t[n];s===this.st.has(n)||this.nt?.has(n)||(s?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return St}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jt=class extends qe{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new pt(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(s=>s.attributeName==="active"&&s.target.tagName.toLowerCase()==="wa-tab").map(s=>s.target).find(s=>s.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Xn(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.tabs.find(a=>a.matches(":focus")),r=this.localize.dir()==="rtl",i=null;if(s?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===s);i=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===s);i=this.findNextFocusableTab(a,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===i?0:-1}),["top","bottom"].includes(this.placement)&&Xn(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,s=e+n;for(;e<this.tabs.length;){if(o=this.tabs[s]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;s+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&Xn(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new zp({name:o.panel})),this.dispatchEvent(new Fp({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ue`
      <div
        part="base tab-group"
        class=${Xe({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?ue`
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

          ${this.hasScrollControls?ue`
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
    `}};Jt.css=su;x([ye(".tab-group")],Jt.prototype,"tabGroup",2);x([ye(".body slot")],Jt.prototype,"defaultSlot",2);x([ye(".nav")],Jt.prototype,"nav",2);x([nt()],Jt.prototype,"hasScrollControls",2);x([C({reflect:!0})],Jt.prototype,"active",2);x([C()],Jt.prototype,"placement",2);x([C()],Jt.prototype,"activation",2);x([C({attribute:"without-scroll-controls",type:Boolean})],Jt.prototype,"withoutScrollControls",2);x([Se("active")],Jt.prototype,"updateActiveTab",1);x([Se("withoutScrollControls",{waitUntilFirstUpdate:!0})],Jt.prototype,"updateScrollControls",1);Jt=x([Fe("wa-tab-group")],Jt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mu=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var z0=0,xn=class extends qe{constructor(){super(...arguments),this.attrId=++z0,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return ue`
      <div
        part="base tab-panel"
        class=${Xe({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};xn.css=mu;x([C({reflect:!0})],xn.prototype,"name",2);x([C({type:Boolean,reflect:!0})],xn.prototype,"active",2);x([C({reflect:!0})],xn.prototype,"role",2);x([Se("active")],xn.prototype,"handleActiveChange",1);xn=x([Fe("wa-tab-panel")],xn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gu=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var F0=0,ro=class extends qe{constructor(){super(...arguments),this.attrId=++F0,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,ue`
      <div
        part="base tab"
        class=${Xe({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};ro.css=gu;x([ye(".tab")],ro.prototype,"tab",2);x([C({reflect:!0})],ro.prototype,"panel",2);x([C({type:Boolean,reflect:!0})],ro.prototype,"active",2);x([C({type:Boolean,reflect:!0})],ro.prototype,"disabled",2);x([C({type:Number,reflect:!0})],ro.prototype,"tabIndex",2);x([C({reflect:!0})],ro.prototype,"slot",2);x([C({reflect:!0})],ro.prototype,"role",2);x([Se("active")],ro.prototype,"handleActiveChange",1);x([Se("disabled")],ro.prototype,"handleDisabledChange",1);ro=x([Fe("wa-tab")],ro);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xi=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let s in t.validity){if(s==="valid")continue;let r=s;t.validity[r]&&o.invalidKeys.push(r)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ki=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var N0=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),mt=class extends qe{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Ki))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[N0()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let s of e){let{isValid:r,message:i,invalidKeys:a}=s.checkValidity(this);r||(n||(n=i),a?.length>=0&&a.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};mt.formAssociated=!0;x([C({reflect:!0})],mt.prototype,"name",2);x([C({type:Boolean})],mt.prototype,"disabled",2);x([C({state:!0,attribute:!1})],mt.prototype,"valueHasChanged",2);x([C({state:!0,attribute:!1})],mt.prototype,"hasInteracted",2);x([C({attribute:"custom-error",reflect:!0})],mt.prototype,"customError",2);x([C({attribute:!1,state:!0,type:Object})],mt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bu={small:"s",medium:"m",large:"l"},wu=new Set;function Do(e,t){t in bu&&!wu.has(`${e}:${t}`)&&(wu.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${bu[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kn=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ho=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vu=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yi=xe`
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
 */var Vt=e=>e??Ze;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var xu=Symbol.for(""),B0=e=>{if(e?.r===xu)return e?._$litStatic$};var Il=(e,...t)=>({_$litStatic$:t.reduce((o,n,s)=>o+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[s+1],e[0]),r:xu}),yu=new Map,zl=e=>(t,...o)=>{let n=o.length,s,r,i=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=t[c];c<n&&(r=o[c],(s=B0(r))!==void 0);)l+=s+t[++c],d=!0;c!==n&&a.push(r),i.push(l),c++}if(c===n&&i.push(t[n]),d){let p=i.join("$$lit$$");(t=yu.get(p))===void 0&&(i.raw=i,yu.set(p,t=i)),o=a}return e(t,...o)},Ji=zl(ue),iy=zl(Jp),ay=zl(Qp);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ae=class extends mt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new kn(this,"[default]","start","end"),this.localize=new pt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Xi()]}handleSizeChange(){Do(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",s),e.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},s=r=>{r===e&&n()};window.addEventListener("click",s),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Ki)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,s=!1;[...e].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let i=r;i.localName==="wa-icon"?(o=!0,t||(t=i.label!==void 0)):s=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!s,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?Il`a`:Il`button`;return Ji`
      <${t}
        part="base button"
        class=${Xe({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Vt(e?void 0:this.disabled)}
        type=${Vt(e?void 0:this.type)}
        title=${this.title}
        name=${Vt(e?void 0:this.name)}
        value=${Vt(e?void 0:this.value)}
        href=${Vt(e?this.href:void 0)}
        target=${Vt(e?this.target:void 0)}
        download=${Vt(e?this.download:void 0)}
        rel=${Vt(e&&this.rel?this.rel:void 0)}
        role=${Vt(e?void 0:"button")}
        aria-disabled=${Vt(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Ji`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Ji`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Ae.shadowRootOptions={...mt.shadowRootOptions,delegatesFocus:!0};Ae.css=[vu,Yi,Ho];x([ye(".button")],Ae.prototype,"button",2);x([ye("slot:not([name])")],Ae.prototype,"labelSlot",2);x([nt()],Ae.prototype,"invalid",2);x([nt()],Ae.prototype,"isIconButton",2);x([C()],Ae.prototype,"title",2);x([C({reflect:!0})],Ae.prototype,"variant",2);x([C({reflect:!0})],Ae.prototype,"appearance",2);x([C({reflect:!0})],Ae.prototype,"size",2);x([Se("size")],Ae.prototype,"handleSizeChange",1);x([C({attribute:"with-caret",type:Boolean,reflect:!0})],Ae.prototype,"withCaret",2);x([C({attribute:"with-start",type:Boolean})],Ae.prototype,"withStart",2);x([C({attribute:"with-end",type:Boolean})],Ae.prototype,"withEnd",2);x([C({type:Boolean})],Ae.prototype,"disabled",2);x([C({type:Boolean,reflect:!0})],Ae.prototype,"loading",2);x([C({type:Boolean,reflect:!0})],Ae.prototype,"pill",2);x([C()],Ae.prototype,"type",2);x([C({reflect:!0})],Ae.prototype,"name",2);x([C({reflect:!0})],Ae.prototype,"value",2);x([C({reflect:!0})],Ae.prototype,"href",2);x([C()],Ae.prototype,"target",2);x([C()],Ae.prototype,"rel",2);x([C()],Ae.prototype,"download",2);x([C({attribute:"formaction"})],Ae.prototype,"formAction",2);x([C({attribute:"formenctype"})],Ae.prototype,"formEnctype",2);x([C({attribute:"formmethod"})],Ae.prototype,"formMethod",2);x([C({attribute:"formnovalidate",type:Boolean})],Ae.prototype,"formNoValidate",2);x([C({attribute:"formtarget"})],Ae.prototype,"formTarget",2);x([Se("disabled",{waitUntilFirstUpdate:!0})],Ae.prototype,"handleDisabledChange",1);x([Se("href")],Ae.prototype,"handleHrefChange",1);x([Se("loading",{waitUntilFirstUpdate:!0})],Ae.prototype,"handleLoadingChange",1);Ae=x([Fe("wa-button")],Ae);Ae.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ku=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fl=class extends qe{constructor(){super(...arguments),this.localize=new pt(this)}render(){return ue`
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
    `}};Fl.css=ku;Fl=x([Fe("wa-spinner")],Fl);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Su=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cu=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Eu=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nl="",Bl="";function Sn(){return Nl||(Nl=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Nl}function Or(){return Bl||(Bl=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Bl}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var D0="",Dl="";function $u(){return D0.replace(/\/$/,"")}function H0(e){Dl=e}function Lu(){if(!Dl){let e=document.querySelector("[data-fa-kit-code]");e&&H0(e.getAttribute("data-fa-kit-code")||"")}return Dl}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Au="7.3.0";function Hl(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function V0(e,t,o){let n=Hl(e,t,o),s=$u();if(s)return`${s}/${n}/${e}.svg`;let r=Lu();return r.length>0?`https://ka-p.fontawesome.com/releases/v${Au}/svgs/${n}/${e}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${Au}/svgs/${n}/${e}.svg`}var j0={name:"default",resolver:(e,t,o)=>V0(e,t||Sn(),o||Or()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||Sn(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let s=[...e.querySelectorAll("path")],r=s.find(a=>!a.hasAttribute("opacity")),i=s.find(a=>a.hasAttribute("opacity"));if(!r||!i)return;if(r.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&r&&i){let a=i.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",a),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},Mu=j0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tu={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function W0(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Rr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Ou=new Map,U0={name:"system",resolver:(e,t="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[e]??(Rr[o]??Rr.solid)[e]??Rr.regular[e]??Rr.regular["circle-question"];return l?W0(l):""},s=Hl(e,Sn(),Or()),r=Tu[s];if(!r)return n();let i=Ou.get(s);return i||(i=r().then(a=>a.default,()=>{}),Ou.set(s,i)),i.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},_r=U0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qi=[Mu,_r],Vl=new Set;function jl(e){Vl.add(e)}function Wl(e){Vl.delete(e)}function Pr(e){return Qi.find(t=>t.name===e)}function ea(e,t){Ru(e),Qi.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),Vl.forEach(o=>{o.library===e&&o.setIcon()})}function Ru(e){Qi=Qi.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:i6}=ou;var _u=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var Pu=e=>e.strings===void 0;var G0={},Iu=(e,t=G0)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ir=Symbol(),ta=Symbol(),Ul,Gl=new Map,gt=class extends qe{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=ue`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?Ir:ta}catch{return ta}try{let n=document.createElement("div");n.innerHTML=await o.text();let s=n.firstElementChild;if(s?.tagName?.toLowerCase()!=="svg")return Ir;Ul||(Ul=new DOMParser);let i=Ul.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):Ir}catch{return Ir}}}connectedCallback(){super.connectedCallback(),jl(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Wl(this)}async getIconSource(){let e=Pr(this.library),t=this.family||Sn();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?Pr(this.library):void 0;if(!e){this.svg=null;return}let n=Gl.get(e);n||(n=this.resolveIcon(e,o),Gl.set(e,n));let s=await n;s===ta&&Gl.delete(e);let r=await this.getIconSource();if(e===r.url){if(_u(s)){this.svg=s;return}switch(s){case ta:case Ir:this.svg=null,this.dispatchEvent(new Su);break;default:this.svg=s.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Cu)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Pr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:ue`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};gt.css=Eu;x([nt()],gt.prototype,"svg",2);x([C({reflect:!0})],gt.prototype,"name",2);x([C({reflect:!0})],gt.prototype,"family",2);x([C({reflect:!0})],gt.prototype,"variant",2);x([C({reflect:!0})],gt.prototype,"canvas",2);x([C({attribute:"auto-width",type:Boolean,reflect:!0})],gt.prototype,"autoWidth",2);x([C({attribute:"swap-opacity",type:Boolean,reflect:!0})],gt.prototype,"swapOpacity",2);x([C()],gt.prototype,"src",2);x([C()],gt.prototype,"label",2);x([C({reflect:!0})],gt.prototype,"library",2);x([C({type:Number,reflect:!0})],gt.prototype,"rotate",2);x([C({type:String,reflect:!0})],gt.prototype,"flip",2);x([C({type:String,reflect:!0})],gt.prototype,"animation",2);x([Se("label")],gt.prototype,"handleLabelChange",1);x([Se(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],gt.prototype,"setIcon",1);gt=x([Fe("wa-icon")],gt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zu=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fu=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nu=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(s){let r={message:"",isValid:!0,invalidKeys:[]};return(s.required??s.hasAttribute("required"))&&!s[o]&&(r.message=typeof n.message=="function"?n.message(s):n.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rs=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _s=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ps=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Is=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zs=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yn=[];function oa(e){Fs(e),Yn.push(e)}function Fs(e){for(let t=Yn.length-1;t>=0;t--)if(Yn[t]===e){Yn.splice(t,1);break}}function na(e){return Yn.length>0&&Yn[Yn.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function rn(e,t){return new Promise(o=>{function n(s){s.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Zl(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function Ns(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function ql(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var zr=class extends Bo{constructor(t){if(super(t),this.it=Ze,t.type!==so.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ze||t==null)return this._t=void 0,this.it=t;if(t===St)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};zr.directiveName="unsafeHTML",zr.resultType=1;var Bu=yn(zr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Me=class extends mt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new kn(this,"hint","label"),this.localize=new pt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>ue`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&na(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.getAllOptions(),r=s.indexOf(this.currentOption),i=Math.max(0,r);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=r+1,i>s.length-1&&(i=0)):e.key==="ArrowUp"?(i=r-1,i<0&&(i=s.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=s.length-1),this.setCurrentOption(s[i])}if(e.key?.length===1||e.key==="Backspace"){let s=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let r of s)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[Nu({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Do(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),oa(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Fs(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Fu),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let s=n.dataset.value;o=this.selectedOptions.find(r=>r.value===s)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Xn(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return i.hasAttribute("selected")||i.defaultSelected||i.selected||l?.includes(i.value)}return i.selected}),o=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())o.has(i)||this.selectionOrder.delete(i);let s=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,s++);this.selectedOptions=t.sort((i,a)=>{let l=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let r=new Set(this.selectedOptions.map(i=>i.value));if(r.size>0||this._value){let i=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...r),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?Bu(o):o:null}else if(t===this.maxOptionsVisible)return ue`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new _s;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Ns(this.popup.popup,"show"),this.currentOption&&Xn(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new zs)}else{let e=new Ps;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Ns(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Is)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,rn(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,rn(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,s=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return ue`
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
              ${this.multiple&&this.hasUpdated?ue`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${s?ue`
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
    `}};Me.css=[zu,Rs,Ho];x([ye(".select")],Me.prototype,"popup",2);x([ye(".combobox")],Me.prototype,"combobox",2);x([ye(".display-input")],Me.prototype,"displayInput",2);x([ye(".value-input")],Me.prototype,"valueInput",2);x([ye(".listbox")],Me.prototype,"listbox",2);x([nt()],Me.prototype,"displayLabel",2);x([nt()],Me.prototype,"currentOption",2);x([nt()],Me.prototype,"selectedOptions",2);x([C({reflect:!0})],Me.prototype,"name",2);x([C({attribute:!1})],Me.prototype,"defaultValue",1);x([C({attribute:"value",reflect:!1})],Me.prototype,"value",1);x([C({reflect:!0})],Me.prototype,"size",2);x([Se("size")],Me.prototype,"handleSizeChange",1);x([C()],Me.prototype,"placeholder",2);x([C({type:Boolean,reflect:!0})],Me.prototype,"multiple",2);x([C({attribute:"max-options-visible",type:Number})],Me.prototype,"maxOptionsVisible",2);x([C({type:Boolean})],Me.prototype,"disabled",2);x([C({attribute:"with-clear",type:Boolean})],Me.prototype,"withClear",2);x([C({type:Boolean,reflect:!0})],Me.prototype,"open",2);x([C({reflect:!0})],Me.prototype,"appearance",2);x([C({type:Boolean,reflect:!0})],Me.prototype,"pill",2);x([C()],Me.prototype,"label",2);x([C({reflect:!0})],Me.prototype,"placement",2);x([C({attribute:"hint"})],Me.prototype,"hint",2);x([C({attribute:"with-label",type:Boolean})],Me.prototype,"withLabel",2);x([C({attribute:"with-hint",type:Boolean})],Me.prototype,"withHint",2);x([C({type:Boolean,reflect:!0})],Me.prototype,"required",2);x([C({attribute:!1})],Me.prototype,"getTag",2);x([Se("disabled",{waitUntilFirstUpdate:!0})],Me.prototype,"handleDisabledChange",1);x([Se("value",{waitUntilFirstUpdate:!0})],Me.prototype,"handleValueChange",1);x([Se("open",{waitUntilFirstUpdate:!0})],Me.prototype,"handleOpenChange",1);Me=x([Fe("wa-select")],Me);Me.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Du=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hu=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var an=class extends qe{constructor(){super(...arguments),this.localize=new pt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Do(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Du)}render(){return ue`
      <slot part="content" class="content"></slot>

      ${this.withRemove?ue`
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
    `}};an.css=[Hu,Yi,Ho];x([C({reflect:!0})],an.prototype,"variant",2);x([C({reflect:!0})],an.prototype,"appearance",2);x([C({reflect:!0})],an.prototype,"size",2);x([Se("size")],an.prototype,"handleSizeChange",1);x([C({type:Boolean,reflect:!0})],an.prototype,"pill",2);x([C({attribute:"with-remove",type:Boolean})],an.prototype,"withRemove",2);an=x([Fe("wa-tag")],an);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vu=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Fr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(s=>Fr(s,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let s=n.assignedNodes({flatten:!0});if(s.length>0)return Fr(s,--t)}return t>-1?Fr(n,--t):n.textContent??""}return o.hasChildNodes()?Fr(o.childNodes,--t):""}var Co=class extends qe{constructor(){super(...arguments),this.localize=new pt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Fr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Ze):ue`
      ${e?ue`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:ue`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Co.css=Vu;x([ye(".label")],Co.prototype,"defaultSlot",2);x([nt()],Co.prototype,"current",2);x([C({reflect:!0})],Co.prototype,"value",2);x([C({type:Boolean})],Co.prototype,"disabled",2);x([C({type:Boolean,attribute:!1})],Co.prototype,"selected",2);x([C({type:Boolean,attribute:"selected"})],Co.prototype,"defaultSelected",2);x([C()],Co.prototype,"label",1);Co=x([Fe("wa-option")],Co);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ju=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wu=xe`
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
`;var Vo=Math.min,Eo=Math.max,Br=Math.round,Dr=Math.floor,jo=e=>({x:e,y:e}),Z0={left:"right",right:"left",bottom:"top",top:"bottom"};function Xl(e,t,o){return Eo(e,Vo(t,o))}function Jn(e,t){return typeof e=="function"?e(t):e}function Cn(e){return e.split("-")[0]}function Qn(e){return e.split("-")[1]}function Kl(e){return e==="x"?"y":"x"}function ra(e){return e==="y"?"height":"width"}function Wo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function ia(e){return Kl(Wo(e))}function Zu(e,t,o){o===void 0&&(o=!1);let n=Qn(e),s=ia(e),r=ra(s),i=s==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[r]>t.floating[r]&&(i=Nr(i)),[i,Nr(i)]}function qu(e){let t=Nr(e);return[sa(e),t,sa(t)]}function sa(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Uu=["left","right"],Gu=["right","left"],q0=["top","bottom"],X0=["bottom","top"];function K0(e,t,o){switch(e){case"top":case"bottom":return o?t?Gu:Uu:t?Uu:Gu;case"left":case"right":return t?q0:X0;default:return[]}}function Xu(e,t,o,n){let s=Qn(e),r=K0(Cn(e),o==="start",n);return s&&(r=r.map(i=>i+"-"+s),t&&(r=r.concat(r.map(sa)))),r}function Nr(e){let t=Cn(e);return Z0[t]+e.slice(t.length)}function Y0(e){var t,o,n,s;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(s=e.left)!=null?s:0}}function Yl(e){return typeof e!="number"?Y0(e):{top:e,right:e,bottom:e,left:e}}function es(e){let{x:t,y:o,width:n,height:s}=e;return{width:n,height:s,top:o,left:t,right:t+n,bottom:o+s,x:t,y:o}}function Ku(e,t,o){let{reference:n,floating:s}=e,r=Wo(t),i=ia(t),a=ra(i),l=Cn(t),c=r==="y",d=n.x+n.width/2-s.width/2,p=n.y+n.height/2-s.height/2,u=n[a]/2-s[a]/2,h;switch(l){case"top":h={x:d,y:n.y-s.height};break;case"bottom":h={x:d,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:p};break;case"left":h={x:n.x-s.width,y:p};break;default:h={x:n.x,y:n.y}}let m=Qn(t);return m&&(h[i]+=u*(m==="end"?1:-1)*(o&&c?-1:1)),h}async function Yu(e,t){var o;t===void 0&&(t={});let{x:n,y:s,platform:r,rects:i,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:p="floating",altBoundary:u=!1,padding:h=0}=Jn(t,e),m=Yl(h),g=a[u?p==="floating"?"reference":"floating":p],v=es(await r.getClippingRect({element:(o=await(r.isElement==null?void 0:r.isElement(g)))==null||o?g:g.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),y=p==="floating"?{x:n,y:s,width:i.floating.width,height:i.floating.height}:i.reference,w=await(r.getOffsetParent==null?void 0:r.getOffsetParent(a.floating)),b=await(r.isElement==null?void 0:r.isElement(w))&&await(r.getScale==null?void 0:r.getScale(w))||{x:1,y:1},k=es(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:w,strategy:l}):y);return{top:(v.top-k.top+m.top)/b.y,bottom:(k.bottom-v.bottom+m.bottom)/b.y,left:(v.left-k.left+m.left)/b.x,right:(k.right-v.right+m.right)/b.x}}var J0=50,Ju=async(e,t,o)=>{let{placement:n="bottom",strategy:s="absolute",middleware:r=[],platform:i}=o,a=i.detectOverflow?i:{...i,detectOverflow:Yu},l=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:s}),{x:d,y:p}=Ku(c,n,l),u=n,h=0,m={};for(let f=0;f<r.length;f++){let g=r[f];if(!g)continue;let{name:v,fn:y}=g,{x:w,y:b,data:k,reset:$}=await y({x:d,y:p,initialPlacement:n,placement:u,strategy:s,middlewareData:m,rects:c,platform:a,elements:{reference:e,floating:t}});d=w??d,p=b??p,m[v]={...m[v],...k},$&&h<J0&&(h++,typeof $=="object"&&($.placement&&(u=$.placement),$.rects&&(c=$.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:s}):$.rects),{x:d,y:p}=Ku(c,u,l)),f=-1)}return{x:d,y:p,placement:u,strategy:s,middlewareData:m}},Qu=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:s,rects:r,platform:i,elements:a,middlewareData:l}=t,{element:c,padding:d=0}=Jn(e,t)||{};if(c==null)return{};let p=Yl(d),u={x:o,y:n},h=ia(s),m=ra(h),f=await i.getDimensions(c),g=h==="y",v=g?"top":"left",y=g?"bottom":"right",w=g?"clientHeight":"clientWidth",b=r.reference[m]+r.reference[h]-u[h]-r.floating[m],k=u[h]-r.reference[h],$=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),N=$?$[w]:0;(!N||!await(i.isElement==null?void 0:i.isElement($)))&&(N=a.floating[w]||r.floating[m]);let I=b/2-k/2,G=N/2-f[m]/2-1,Z=Vo(p[v],G),me=Vo(p[y],G),Pe=N-f[m]-me,we=N/2-f[m]/2+I,T=Xl(Z,we,Pe),B=!l.arrow&&Qn(s)!=null&&we!==T&&r.reference[m]/2-(we<Z?Z:me)-f[m]/2<0,q=B?we<Z?we-Z:we-Pe:0;return{[h]:u[h]+q,data:{[h]:T,centerOffset:we-T-q,...B&&{alignmentOffset:q}},reset:B}}});var eh=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:s,middlewareData:r,rects:i,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:d=!0,crossAxis:p=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:m="none",flipAlignment:f=!0,...g}=Jn(e,t);if((o=r.arrow)!=null&&o.alignmentOffset)return{};let v=Cn(s),y=Wo(a),w=Cn(a)===a,b=await(l.isRTL==null?void 0:l.isRTL(c.floating)),k=u||(w||!f?[Nr(a)]:qu(a)),$=m!=="none";!u&&$&&k.push(...Xu(a,f,m,b));let N=[a,...k],I=await l.detectOverflow(t,g),G=[],Z=((n=r.flip)==null?void 0:n.overflows)||[];if(d&&G.push(I[v]),p){let T=Zu(s,i,b);G.push(I[T[0]],I[T[1]])}if(Z=[...Z,{placement:s,overflows:G}],!G.every(T=>T<=0)){var me,Pe;let T=(((me=r.flip)==null?void 0:me.index)||0)+1,B=N[T];if(B&&(!(p==="alignment"?y!==Wo(B):!1)||Z.every(Y=>Wo(Y.placement)===y?Y.overflows[0]>0:!0)))return{data:{index:T,overflows:Z},reset:{placement:B}};let q=(Pe=Z.filter(ee=>ee.overflows[0]<=0).sort((ee,Y)=>ee.overflows[1]-Y.overflows[1])[0])==null?void 0:Pe.placement;if(!q)switch(h){case"bestFit":{var we;let ee=(we=Z.filter(Y=>{if($){let Q=Wo(Y.placement);return Q===y||Q==="y"}return!0}).map(Y=>[Y.placement,Y.overflows.filter(Q=>Q>0).reduce((Q,We)=>Q+We,0)]).sort((Y,Q)=>Y[1]-Q[1])[0])==null?void 0:we[0];ee&&(q=ee);break}case"initialPlacement":q=a;break}if(s!==q)return{reset:{placement:q}}}return{}}}};var Q0=new Set(["left","top"]);async function e1(e,t){let{placement:o,platform:n,elements:s}=e,r=await(n.isRTL==null?void 0:n.isRTL(s.floating)),i=Cn(o),a=Qn(o),l=Wo(o)==="y",c=Q0.has(i)?-1:1,d=r&&l?-1:1,p=Jn(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:m}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return a&&typeof m=="number"&&(h=a==="end"?m*-1:m),l?{x:h*d,y:u*c}:{x:u*c,y:h*d}}var th=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:s,y:r,placement:i,middlewareData:a}=t,l=await e1(t,e);return i===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:s+l.x,y:r+l.y,data:{...l,placement:i}}}}},oh=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:s,platform:r}=t,{mainAxis:i=!0,crossAxis:a=!1,limiter:l={fn:y=>{let{x:w,y:b}=y;return{x:w,y:b}}},...c}=Jn(e,t),d={x:o,y:n},p=await r.detectOverflow(t,c),u=Wo(s),h=Kl(u),m=d[h],f=d[u],g=(y,w)=>Xl(w+p[y==="y"?"top":"left"],w,w-p[y==="y"?"bottom":"right"]);i&&(m=g(h,m)),a&&(f=g(u,f));let v=l.fn({...t,[h]:m,[u]:f});return{...v,data:{x:v.x-o,y:v.y-n,enabled:{[h]:i,[u]:a}}}}}};var nh=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:s,elements:r}=t,{apply:i=()=>{},...a}=Jn(e,t),l=await s.detectOverflow(t,a),c=Cn(o),d=Qn(o),p=Wo(o)==="y",{width:u,height:h}=n.floating,m,f;c==="top"||c==="bottom"?(m=c,f=d===(await(s.isRTL==null?void 0:s.isRTL(r.floating))?"start":"end")?"left":"right"):(f=c,m=d==="end"?"top":"bottom");let g=h-l.top-l.bottom,v=u-l.left-l.right,y=Vo(h-l[m],g),w=Vo(u-l[f],v),b=t.middlewareData.shift,k=!b,$=y,N=w;b!=null&&b.enabled.x&&(N=v),b!=null&&b.enabled.y&&($=g),k&&!d&&(p?N=u-2*Eo(l.left,l.right):$=h-2*Eo(l.top,l.bottom)),await i({...t,availableWidth:N,availableHeight:$});let I=await s.getDimensions(r.floating);return u!==I.width||h!==I.height?{reset:{rects:!0}}:{}}}};function aa(){return typeof window<"u"}function os(e){return rh(e)?(e.nodeName||"").toLowerCase():"#document"}function jt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Uo(e){var t;return(t=(rh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function rh(e){return aa()?e instanceof Node||e instanceof jt(e).Node:!1}function $o(e){return aa()?e instanceof Element||e instanceof jt(e).Element:!1}function cn(e){return aa()?e instanceof HTMLElement||e instanceof jt(e).HTMLElement:!1}function sh(e){return!aa()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof jt(e).ShadowRoot}function Hr(e){let{overflow:t,overflowX:o,overflowY:n,display:s}=Lo(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&s!=="inline"&&s!=="contents"}function ih(e){return/^(table|td|th)$/.test(os(e))}function Vr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var t1=/transform|translate|scale|rotate|perspective|filter/,o1=/paint|layout|strict|content/,ts=e=>!!e&&e!=="none",Jl;function Bs(e){let t=$o(e)?Lo(e):e;return ts(t.transform)||ts(t.translate)||ts(t.scale)||ts(t.rotate)||ts(t.perspective)||!la()&&(ts(t.backdropFilter)||ts(t.filter))||t1.test(t.willChange||"")||o1.test(t.contain||"")}function ah(e){let t=En(e);for(;cn(t)&&!Ds(t);){if(Bs(t))return t;if(Vr(t))return null;t=En(t)}return null}function la(){return Jl==null&&(Jl=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Jl}function Ds(e){return/^(html|body|#document)$/.test(os(e))}function Lo(e){return jt(e).getComputedStyle(e)}function jr(e){return $o(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function En(e){if(os(e)==="html")return e;let t=e.assignedSlot||e.parentNode||sh(e)&&e.host||Uo(e);return sh(t)?t.host:t}function lh(e){let t=En(e);return Ds(t)?(e.ownerDocument||e).body:cn(t)&&Hr(t)?t:lh(t)}function ln(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let s=lh(e),r=s===((n=e.ownerDocument)==null?void 0:n.body),i=jt(s);if(r){let a=ca(i);return t.concat(i,i.visualViewport||[],Hr(s)?s:[],a&&o?ln(a):[])}else return t.concat(s,ln(s,[],o))}function ca(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function ph(e){let t=Lo(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,s=cn(e),r=s?e.offsetWidth:o,i=s?e.offsetHeight:n,a=Br(o)!==r||Br(n)!==i;return a&&(o=r,n=i),{width:o,height:n,$:a}}function ec(e){return $o(e)?e:e.contextElement}function Hs(e){let t=ec(e);if(!cn(t))return jo(1);let o=t.getBoundingClientRect(),{width:n,height:s,$:r}=ph(t),i=(r?Br(o.width):o.width)/n,a=(r?Br(o.height):o.height)/s;return(!i||!Number.isFinite(i))&&(i=1),(!a||!Number.isFinite(a))&&(a=1),{x:i,y:a}}var n1=jo(0);function uh(e){let t=jt(e);return!la()||!t.visualViewport?n1:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function s1(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===jt(e)}function ns(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let s=e.getBoundingClientRect(),r=ec(e),i=jo(1);t&&(n?$o(n)&&(i=Hs(n)):i=Hs(e));let a=s1(r,o,n)?uh(r):jo(0),l=(s.left+a.x)/i.x,c=(s.top+a.y)/i.y,d=s.width/i.x,p=s.height/i.y;if(r&&n){let u=jt(r),h=$o(n)?jt(n):n,m=u,f=ca(m);for(;f&&h!==m;){let g=Hs(f),v=f.getBoundingClientRect(),y=Lo(f),w=v.left+(f.clientLeft+parseFloat(y.paddingLeft))*g.x,b=v.top+(f.clientTop+parseFloat(y.paddingTop))*g.y;l*=g.x,c*=g.y,d*=g.x,p*=g.y,l+=w,c+=b,m=jt(f),f=ca(m)}}return es({width:d,height:p,x:l,y:c})}function da(e,t){let o=jr(e).scrollLeft;return t?t.left+o:ns(Uo(e)).left+o}function hh(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-da(e,o),s=o.top+t.scrollTop;return{x:n,y:s}}function r1(e){let{elements:t,rect:o,offsetParent:n,strategy:s}=e,r=s==="fixed",i=Uo(n),a=t?Vr(t.floating):!1;if(n===i||a&&r)return o;let l={scrollLeft:0,scrollTop:0},c=jo(1),d=jo(0),p=cn(n);if((p||!r)&&((os(n)!=="body"||Hr(i))&&(l=jr(n)),p)){let h=ns(n);c=Hs(n),d.x=h.x+n.clientLeft,d.y=h.y+n.clientTop}let u=i&&!p&&!r?hh(i,l):jo(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+u.x,y:o.y*c.y-l.scrollTop*c.y+d.y+u.y}}function i1(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function a1(e){let t=jr(e),o=e.ownerDocument.body,n=Eo(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),s=Eo(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),r=-t.scrollLeft+da(e),i=-t.scrollTop;return Lo(o).direction==="rtl"&&(r+=Eo(e.clientWidth,o.clientWidth)-n),{width:n,height:s,x:r,y:i}}var l1=25;function c1(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",s=jt(e),r=Uo(e),i=s.visualViewport,a=r.clientWidth,l=r.clientHeight,c=0,d=0;if(i){let u=!la()||t==="fixed";n?u||(c=-i.offsetLeft,d=-i.offsetTop):(a=i.width,l=i.height,u&&(c=i.offsetLeft,d=i.offsetTop))}if(da(r)<=0){let u=r.ownerDocument,h=u.body,m=getComputedStyle(h),f=u.compatMode==="CSS1Compat"&&parseFloat(m.marginLeft)+parseFloat(m.marginRight)||0,g=Math.abs(r.clientWidth-h.clientWidth-f),v=getComputedStyle(r).scrollbarGutter==="stable both-edges"?g/2:g;v<=l1&&(a-=v)}return{width:a,height:l,x:c,y:d}}function d1(e,t){let o=ns(e,!0,t==="fixed"),n=o.top+e.clientTop,s=o.left+e.clientLeft,r=Hs(e),i=e.clientWidth*r.x,a=e.clientHeight*r.y,l=s*r.x,c=n*r.y;return{width:i,height:a,x:l,y:c}}function ch(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=c1(e,o,t);else if(t==="document")n=a1(Uo(e));else if($o(t))n=d1(t,o);else{let s=uh(e);n={x:t.x-s.x,y:t.y-s.y,width:t.width,height:t.height}}return es(n)}function p1(e,t){let o=t.get(e);if(o)return o;let n=ln(e,[],!1).filter(a=>$o(a)&&os(a)!=="body"),s=null,r=Lo(e).position==="fixed",i=r?En(e):e;for(;$o(i)&&!Ds(i);){let a=Lo(i),l=Bs(i),c=s?s.position:r?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(p=>p!==i):s=a,i=En(i)}return t.set(e,n),n}function u1(e){let{element:t,boundary:o,rootBoundary:n,strategy:s}=e,i=[...o==="clippingAncestors"?Vr(t)?[]:p1(t,this._c):[].concat(o),n],a=ch(t,i[0],s),l=a.top,c=a.right,d=a.bottom,p=a.left;for(let u=1;u<i.length;u++){let h=ch(t,i[u],s);l=Eo(h.top,l),c=Vo(h.right,c),d=Vo(h.bottom,d),p=Eo(h.left,p)}return{width:c-p,height:d-l,x:p,y:l}}function h1(e){let{width:t,height:o}=ph(e);return{width:t,height:o}}function f1(e,t,o){let n=cn(t),s=Uo(t),r=o==="fixed",i=ns(e,!0,r,t),a={scrollLeft:0,scrollTop:0},l=jo(0);if((n||!r)&&((os(t)!=="body"||Hr(s))&&(a=jr(t)),n)){let u=ns(t,!0,r,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!n&&s&&(l.x=da(s));let c=s&&!n&&!r?hh(s,a):jo(0),d=i.left+a.scrollLeft-l.x-c.x,p=i.top+a.scrollTop-l.y-c.y;return{x:d,y:p,width:i.width,height:i.height}}function Ql(e){return Lo(e).position==="static"}function dh(e,t){if(!cn(e)||Lo(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Uo(e)===o&&(o=o.ownerDocument.body),o}function fh(e,t){let o=jt(e);if(Vr(e))return o;if(!cn(e)){let s=En(e);for(;s&&!Ds(s);){if($o(s)&&!Ql(s))return s;s=En(s)}return o}let n=dh(e,t);for(;n&&ih(n)&&Ql(n);)n=dh(n,t);return n&&Ds(n)&&Ql(n)&&!Bs(n)?o:n||ah(e)||o}var m1=async function(e){let t=this.getOffsetParent||fh,o=this.getDimensions,n=await o(e.floating);return{reference:f1(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function g1(e){return Lo(e).direction==="rtl"}var Wr={convertOffsetParentRelativeRectToViewportRelativeRect:r1,getDocumentElement:Uo,getClippingRect:u1,getOffsetParent:fh,getElementRects:m1,getClientRects:i1,getDimensions:h1,getScale:Hs,isElement:$o,isRTL:g1};function mh(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function b1(e,t,o){let n=null,s,r=Uo(e);function i(){var d;clearTimeout(s),(d=n)==null||d.disconnect(),n=null}function a(d,p){d===void 0&&(d=!1),p===void 0&&(p=1),i();let u=e.getBoundingClientRect(),{left:h,top:m,width:f,height:g}=u;if(d||t(),!f||!g)return;let v=Dr(m),y=Dr(r.clientWidth-(h+f)),w=Dr(r.clientHeight-(m+g)),b=Dr(h),$={rootMargin:-v+"px "+-y+"px "+-w+"px "+-b+"px",threshold:Eo(0,Vo(1,p))||1},N=!0;function I(G){let Z=G[0].intersectionRatio;if(!mh(u,e.getBoundingClientRect()))return a();if(Z!==p){if(!N)return a();Z?a(!1,Z):s=setTimeout(()=>{a(!1,1e-7)},1e3)}N=!1}try{n=new IntersectionObserver(I,{...$,root:r.ownerDocument})}catch{n=new IntersectionObserver(I,$)}n.observe(e)}let l=jt(e),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),i()}}function gh(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:s=!0,ancestorResize:r=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=ec(e),d=s||r?[...c?ln(c):[],...t?ln(t):[]]:[];d.forEach(v=>{s&&v.addEventListener("scroll",o),r&&v.addEventListener("resize",o)});let p=c&&a?b1(c,o,r):null,u=-1,h=null;i&&(h=new ResizeObserver(v=>{let[y]=v;y&&y.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var w;(w=h)==null||w.observe(t)})),o()}),c&&!l&&h.observe(c),t&&h.observe(t));let m,f=l?ns(e):null;l&&g();function g(){let v=ns(e);f&&!mh(f,v)&&o(),f=v,m=requestAnimationFrame(g)}return o(),()=>{var v;d.forEach(y=>{s&&y.removeEventListener("scroll",o),r&&y.removeEventListener("resize",o)}),p?.(),(v=h)==null||v.disconnect(),h=null,l&&cancelAnimationFrame(m)}}var bh=th;var wh=oh,vh=eh,tc=nh;var yh=Qu;var xh=(e,t,o)=>{let n=new Map,s=o??{},r={...Wr,...s.platform,_c:n};return Ju(e,t,{...s,platform:r})};function kh(e){return w1(e)}function oc(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function w1(e){for(let t=e;t;t=oc(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=oc(e);t;t=oc(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||Bs(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Sh(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var v1=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Ne=class extends qe{constructor(){super(...arguments),this.localize=new pt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,s=0,r=0,i=0,a=0,l=0,c=0,d=0;o?e.top<t.top?(n=e.left,s=e.bottom,r=e.right,i=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):(n=t.left,s=t.bottom,r=t.right,i=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):e.left<t.left?(n=e.right,s=e.top,r=t.left,i=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom):(n=t.right,s=t.top,r=e.left,i=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=v1,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Sh(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=gh(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[bh({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(tc({apply:({rects:n})=>{let s=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${n.reference.width}px`:"",this.popup.style.height=r?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Sh(this.anchor)&&this.boundary==="scroll"&&(t=ln(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(vh({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(wh({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(tc({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(yh({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Wr.getOffsetParent(n,kh):Wr.getOffsetParent;xh(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Wr,getOffsetParent:o}}).then(({x:n,y:s,middlewareData:r,placement:i})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${n}px`,top:`${s}px`}),this.arrow){let c=r.arrow.x,d=r.arrow.y,p="",u="",h="",m="";if(this.arrowPlacement==="start"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?f:"",m=a?"":f}else if(this.arrowPlacement==="end"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":f,m=a?f:"",h=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(m=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(m=typeof c=="number"?`${c}px`:"",p=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:p,right:u,bottom:h,left:m,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new ju)}render(){return ue`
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
        ${this.arrow?ue`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Ne.css=Wu;x([ye(".popup")],Ne.prototype,"popup",2);x([ye(".arrow")],Ne.prototype,"arrowEl",2);x([C({attribute:!1,type:Boolean})],Ne.prototype,"SUPPORTS_POPOVER",2);x([C()],Ne.prototype,"anchor",2);x([C({type:Boolean,reflect:!0})],Ne.prototype,"active",2);x([C({reflect:!0})],Ne.prototype,"placement",2);x([C()],Ne.prototype,"boundary",2);x([C({type:Number})],Ne.prototype,"distance",2);x([C({type:Number})],Ne.prototype,"skidding",2);x([C({type:Boolean})],Ne.prototype,"arrow",2);x([C({attribute:"arrow-placement"})],Ne.prototype,"arrowPlacement",2);x([C({attribute:"arrow-padding",type:Number})],Ne.prototype,"arrowPadding",2);x([C({type:Boolean})],Ne.prototype,"flip",2);x([C({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Ne.prototype,"flipFallbackPlacements",2);x([C({attribute:"flip-fallback-strategy"})],Ne.prototype,"flipFallbackStrategy",2);x([C({type:Object})],Ne.prototype,"flipBoundary",2);x([C({attribute:"flip-padding",type:Number})],Ne.prototype,"flipPadding",2);x([C({type:Boolean})],Ne.prototype,"shift",2);x([C({type:Object})],Ne.prototype,"shiftBoundary",2);x([C({attribute:"shift-padding",type:Number})],Ne.prototype,"shiftPadding",2);x([C({attribute:"auto-size"})],Ne.prototype,"autoSize",2);x([C()],Ne.prototype,"sync",2);x([C({type:Object})],Ne.prototype,"autoSizeBoundary",2);x([C({attribute:"auto-size-padding",type:Number})],Ne.prototype,"autoSizePadding",2);x([C({attribute:"hover-bridge",type:Boolean})],Ne.prototype,"hoverBridge",2);Ne=x([Fe("wa-popup")],Ne);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ch=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Go=class extends qe{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){pa(e.target)?.classList.add("button-focus")}handleBlur(e){pa(e.target)?.classList.remove("button-focus")}handleMouseOver(e){pa(e.target)?.classList.add("button-hover")}handleMouseOut(e){pa(e.target)?.classList.remove("button-hover")}render(){return ue`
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
    `}};Go.css=[Ch];x([ye("slot")],Go.prototype,"defaultSlot",2);x([nt()],Go.prototype,"disableRole",2);x([nt()],Go.prototype,"hasOutlined",2);x([C()],Go.prototype,"label",2);x([C({reflect:!0})],Go.prototype,"orientation",2);x([Se(["label","disableRole"])],Go.prototype,"handleLabelChange",1);Go=x([Fe("wa-button-group")],Go);function pa(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Eh=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _t=class extends qe{constructor(){super(...arguments),this.localize=new pt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let s=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(s)?!0:n instanceof mt?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new _s;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=ql(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Zl(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new zs)}else{let t=new Ps;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=ql(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Zl(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Is)}}async show(){if(!(this.open||this.disabled))return this.open=!0,rn(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,rn(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ue`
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
    `}};_t.css=Eh;x([ye("details")],_t.prototype,"details",2);x([ye("summary")],_t.prototype,"header",2);x([ye(".body")],_t.prototype,"body",2);x([ye(".expand-icon-slot")],_t.prototype,"expandIconSlot",2);x([nt()],_t.prototype,"isAnimating",2);x([C({type:Boolean,reflect:!0})],_t.prototype,"open",2);x([C()],_t.prototype,"summary",2);x([C({reflect:!0})],_t.prototype,"name",2);x([C({type:Boolean,reflect:!0})],_t.prototype,"disabled",2);x([C({reflect:!0})],_t.prototype,"appearance",2);x([C({attribute:"icon-placement",reflect:!0})],_t.prototype,"iconPlacement",2);x([Se("open",{waitUntilFirstUpdate:!0})],_t.prototype,"handleOpenChange",1);_t=x([Fe("wa-details")],_t);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $h=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*nc(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*nc(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Lh(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&S1(t)})}var y1=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),x1=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),k1=e=>{let t=e?.localName;if(!t||!!!y1.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!x1.get(n)};function S1(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(s=>s.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(k1).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function C1(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var sc=typeof window<"u"&&"ontouchstart"in window,Ur=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,s="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!sc&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&C1(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,s))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,s="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,s)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,s="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,s)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),sc&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),sc&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var Ah="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Mh=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=Ah[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function io(e,t,o){let n=s=>Object.is(s,-0)?0:s;return e<t?n(t):e>o?n(o):n(e)}function Th(e=""){return`${e}${Mh()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Oh="important",E1=" !"+Oh,ss=yn(class extends Bo{constructor(e){if(super(e),e.type!==so.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let s=t[n];if(s!=null){this.ft.add(n);let r=typeof s=="string"&&s.endsWith(E1);n.includes("-")||r?o.setProperty(n,r?s.slice(0,-11):s,r?Oh:""):o[n]=s}}return St}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function rc(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var $1=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,s,r,i)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(s),a.max=String(r),a.step=String(i),a.value=String(n),a.checkValidity(),a.validationMessage};if(e.isRange){let n=e.minValue,s=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(s>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(s,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let r=rc(n,e.min,e.step),i=rc(s,e.min,e.step);if(r||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=r?n:s;return t.message=o(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&rc(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),$e=class extends mt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new kn(this,"hint","label"),this.localize=new pt(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,$1()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return io(t,this.min,this.max)}let e=this._value??this.defaultValue;return io(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Do(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new Ur(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Ur(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Ur(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),s=Math.abs(n-this.minValue),r=Math.abs(n-this.maxValue);if(s===r)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==i&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=s<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Ur(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=io(this.minValue,this.min,this.maxValue),this.maxValue=io(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=io(e,o,n);let s=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(s(t),s(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:s,right:r,bottom:i,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?t:e,p=n?{start:s,end:i,size:l}:{start:a,end:r,size:c},h=(n||o?p.end-d:d-p.start)/p.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,s=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),s=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),s=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),s=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),s=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let r=Math.max(n+(this.max-this.min)/10,n+this.step);s=this.clampAndRoundToStep(r);break;case"PageDown":e.preventDefault();let i=Math.min(n-(this.max-this.min)/10,n-this.step);s=this.clampAndRoundToStep(i);break;case"Enter":Lh(e,this);return}s!==n&&(this.isRange?(this.activeThumb==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),this.updateFormValue()):this.value=io(s,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),s=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),s!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of nc())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=io(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=io(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,s=this.hasSlotController.test("reference"),r=Xe({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let a=ue`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Xe({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=ue`
      <div
        id="hint"
        part="hint"
        class=${Xe({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?ue`
          <div id="markers" part="markers">
            ${i.map(u=>ue`<span part="marker" class="marker" style=${ss({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",d=s?ue`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",p=(u,h)=>this.withTooltip?ue`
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
          `:"";if(this.isRange){let u=io(this.getPercentageFromValue(this.minValue),0,100),h=io(this.getPercentageFromValue(this.maxValue),0,100);return ue`
        ${a}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${ss({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${ss({"--position":`${u}%`})}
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
              style=${ss({"--position":`${h}%`})}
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
      `}else{let u=io(this.getPercentageFromValue(this.value),0,100),h=io(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return ue`
        ${a}

        <div
          id="slider"
          part="slider"
          class=${r}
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
              style=${ss({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${ss({"--position":`${u}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${p("thumb",this.value)}
      `}}};$e.formAssociated=!0;$e.observeSlots=!0;$e.css=[Ho,Rs,$h];x([ye("#slider")],$e.prototype,"slider",2);x([ye("#thumb")],$e.prototype,"thumb",2);x([ye("#thumb-min")],$e.prototype,"thumbMin",2);x([ye("#thumb-max")],$e.prototype,"thumbMax",2);x([ye("#track")],$e.prototype,"track",2);x([ye("#tooltip")],$e.prototype,"tooltip",2);x([C()],$e.prototype,"label",2);x([C({attribute:"hint"})],$e.prototype,"hint",2);x([C({reflect:!0})],$e.prototype,"name",2);x([C({type:Number,attribute:"min-value"})],$e.prototype,"minValue",2);x([C({type:Number,attribute:"max-value"})],$e.prototype,"maxValue",2);x([C({attribute:"value",reflect:!0,type:Number})],$e.prototype,"defaultValue",2);x([nt()],$e.prototype,"value",1);x([C({type:Boolean,reflect:!0})],$e.prototype,"range",2);x([C({type:Boolean})],$e.prototype,"disabled",2);x([C({type:Boolean,reflect:!0})],$e.prototype,"readonly",2);x([C({reflect:!0})],$e.prototype,"orientation",2);x([C({reflect:!0})],$e.prototype,"size",2);x([Se("size")],$e.prototype,"handleSizeChange",1);x([C({attribute:"indicator-offset",type:Number})],$e.prototype,"indicatorOffset",2);x([C({type:Number})],$e.prototype,"min",2);x([C({type:Number})],$e.prototype,"max",2);x([C({type:Number})],$e.prototype,"step",2);x([C({type:Boolean})],$e.prototype,"autofocus",2);x([C({attribute:"tooltip-distance",type:Number})],$e.prototype,"tooltipDistance",2);x([C({attribute:"tooltip-placement",reflect:!0})],$e.prototype,"tooltipPlacement",2);x([C({attribute:"with-markers",type:Boolean})],$e.prototype,"withMarkers",2);x([C({attribute:"with-tooltip",type:Boolean})],$e.prototype,"withTooltip",2);x([C({attribute:"with-label",type:Boolean})],$e.prototype,"withLabel",2);x([C({attribute:"with-hint",type:Boolean})],$e.prototype,"withHint",2);x([C({attribute:!1})],$e.prototype,"valueFormatter",2);$e=x([Fe("wa-slider")],$e);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rh=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function _h(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var st=class extends qe{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&na(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&_h(this.anchor,t)),n=!!(t&&_h(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Th("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Fs(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let s=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==t);s.length>0?e.setAttribute("aria-labelledby",s.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new _s;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),oa(this)),this.body.hidden=!1,this.popup.active=!0,await Ns(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new zs)}else{let e=new Ps;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Fs(this),await Ns(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Is)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,rn(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,rn(this,"wa-after-hide")}render(){return ue`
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
    `}};st.css=Rh;st.dependencies={"wa-popup":Ne};x([ye("slot:not([name])")],st.prototype,"defaultSlot",2);x([ye(".body")],st.prototype,"body",2);x([ye("wa-popup")],st.prototype,"popup",2);x([C()],st.prototype,"placement",2);x([C({type:Boolean,reflect:!0})],st.prototype,"disabled",2);x([C({type:Number})],st.prototype,"distance",2);x([C({type:Boolean,reflect:!0})],st.prototype,"open",2);x([C({type:Number})],st.prototype,"skidding",2);x([C({attribute:"show-delay",type:Number})],st.prototype,"showDelay",2);x([C({attribute:"hide-delay",type:Number})],st.prototype,"hideDelay",2);x([C()],st.prototype,"trigger",2);x([C({attribute:"without-arrow",type:Boolean,reflect:!0})],st.prototype,"withoutArrow",2);x([C()],st.prototype,"for",2);x([nt()],st.prototype,"anchor",2);x([Se("open",{waitUntilFirstUpdate:!0})],st.prototype,"handleOpenChange",1);x([Se("for")],st.prototype,"handleForChange",1);x([Se(["distance","placement","skidding"])],st.prototype,"handleOptionsChange",1);x([Se("disabled")],st.prototype,"handleDisabledChange",1);st=x([Fe("wa-tooltip")],st);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ph=xe`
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
 */var Ih=yn(class extends Bo{constructor(e){if(super(e),e.type!==so.PROPERTY&&e.type!==so.ATTRIBUTE&&e.type!==so.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Pu(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===St||t===Ze)return t;let o=e.element,n=e.name;if(e.type===so.PROPERTY){if(t===o[n])return St}else if(e.type===so.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return St}else if(e.type===so.ATTRIBUTE&&o.getAttribute(n)===t+"")return St;return Iu(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ut=class extends mt{constructor(){super(...arguments),this.hasSlotController=new kn(this,"hint"),this.localize=new pt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Xi()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Do(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:Ih(this.checked);return ue`
      <label
        part="base switch"
        class=${Xe({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Vt(this.name)}
          value=${Vt(this.value)}
          .checked=${Vt(n)}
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
    `}};ut.shadowRootOptions={...mt.shadowRootOptions,delegatesFocus:!0};ut.css=[Rs,Ho,Ph];x([ye('input[type="checkbox"]')],ut.prototype,"input",2);x([C()],ut.prototype,"title",2);x([C({reflect:!0})],ut.prototype,"name",2);x([C({reflect:!0})],ut.prototype,"value",1);x([C({reflect:!0})],ut.prototype,"size",2);x([Se("size")],ut.prototype,"handleSizeChange",1);x([C({type:Boolean})],ut.prototype,"disabled",2);x([C({type:Boolean,attribute:!1})],ut.prototype,"checked",1);x([C({type:Boolean,attribute:"checked",reflect:!0})],ut.prototype,"defaultChecked",2);x([C({type:Boolean,reflect:!0})],ut.prototype,"required",2);x([C({attribute:"hint"})],ut.prototype,"hint",2);x([C({attribute:"with-hint",type:Boolean})],ut.prototype,"withHint",2);x([Se(["checked","defaultChecked"])],ut.prototype,"handleStateChange",1);x([Se("disabled",{waitUntilFirstUpdate:!0})],ut.prototype,"handleDisabledChange",1);ut=x([Fe("wa-switch")],ut);ut.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Fh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Nh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Bh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Dh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Hh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Vh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var jh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Wh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Uh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Gh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Zh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var qh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Xh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Kh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Yh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Jh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Qh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var ef='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var tf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var of='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var nf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var sf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var rf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var af='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var lf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var cf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var df='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var ua={"chevron-down":zh,"chevron-up":Fh,"chevron-left":Nh,"chevron-right":Bh,check:Dh,xmark:Hh,"circle-xmark":Vh,minus:jh,plus:Wh,eye:Uh,"eye-slash":Gh,"grip-vertical":Zh,ellipsis:qh,"arrow-up":Xh,"arrow-down":Kh,"arrow-left":Yh,"arrow-right":Jh,trash:Qh,pencil:ef,undo:tf,"text-b":of,"text-italic":nf,"text-underline":sf,"text-aa":rf,"text-align-left":af,"text-align-center":lf,"text-align-right":cf,"text-align-justify":df},pf=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;ea("system",{resolver:(e,t,o,n)=>ua[e]?pf(ua[e]):_r.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});ea("default",{resolver:e=>pf(ua[e]??ua.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var uf=matchMedia("(prefers-color-scheme: dark)"),hf=()=>document.documentElement.classList.toggle("wa-dark",uf.matches);hf();uf.addEventListener("change",hf);var ic={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function ac(e,t){return!ic[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function ff(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var t2=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,o2={round:"999px",soft:"8px",square:"0"};function mf(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[s,r]of Object.entries(ic))n.push(`[data-mw-icon="${s}"] {
  --mw-ic: ${t2(r)};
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
}`),e.tile!=="none"){let s=t?"0":"0.4em 0.75em",r=t?`
  width: calc(var(--mw-ic-size) + 16px) !important;
  height: calc(var(--mw-ic-size) + 16px) !important;`:"";n.push(`[data-mw-icon] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  padding: ${s} !important;${r}
  background: color-mix(in srgb, var(--color-primary) 14%, transparent) !important;
  border-radius: ${o2[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function $n(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function lc(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function gf(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function bf(e,t,o){if(o.includes("|"))return o.split("|").some(n=>bf(e,t,n));if(o.startsWith("raw:"))return gf(t,o).trim()!=="";if(o.startsWith("field:"))return lc(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Ln(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,s=e;for(let r="";r!==s;)r=s,s=s.replace(n,(i,a,l,c)=>bf(t,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(s=s.replace(/\{\{([\w:.-]+)\}\}/g,(r,i)=>{if(i.startsWith("raw:"))return gf(o,i);if(i==="board.name")return $n(t.board.name);if(i==="board.tagline")return $n(t.board.tagline);if(i.startsWith("field:")){let a=lc(t,i.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(i.startsWith("fieldlink:")){let a=lc(t,i.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(s))throw new Error("Unclosed or malformed placeholder left in template");return s}function xf(e){return new Set(Object.keys(e.tokens.elements??{}))}var cc=e=>`[data-mw-el="${e}"]`;function Gr(e,t){return typeof e=="string"?xs[e].css:e[t]}var n2={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},s2={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},r2={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},Ct=e=>`${Math.round(e*100)/100}px`,i2=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function a2(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${i2(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${Ct(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[n,s]=r2[e.case];t.push(`${n}: ${s}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${Ct(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...vf("padding",e.padding,wf)),t.push(...vf("margin",e.margin,wf)),t.push(...c2(e.corners)),e.shadows&&!kf(e.shadows)&&t.push(`box-shadow: ${Sf(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let o=u2(e.effects);return e.textShadow&&e.textGradient?o.unshift(s2[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${n2[e.textShadow]}`),o.length&&t.push(`filter: ${o.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${Ct(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${Ct(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...p2(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${g2[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...y2(e)),t}var wf=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function vf(e,t,o){return t?o.flatMap(([n,s])=>t[n]!==void 0?[`${e}${s}: ${Ct(t[n])}`]:[]):[]}var l2=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function c2(e){return e?l2.flatMap(([t,o])=>e[t]!==void 0?[`${o}: ${Ct(e[t])}`]:[]):[]}var d2=["all","top","right","bottom","left"];function p2(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${Ct(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${Ct(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${Ct(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${Ct(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${Ct(e.minH)}`),t}function u2(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${Ct(e.blur)})`);for(let o of["brightness","contrast","saturate","grayscale","sepia"])e[o]!==void 0&&t.push(`${o}(${e[o]}%)`);return t}var ha=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},kf=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function h2(e,t,o){let n=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${xs[e].css} ${n}%, transparent)`;let s=e[o].replace("#",""),r=s.length===3?[...s].map(c=>c+c).join(""):s.slice(0,6),[i,a,l]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16));return`rgba(${i}, ${a}, ${l}, ${Math.round(t*100)/100})`}function Sf(e,t){return e.length?e.map(o=>{let n=o.angle*Math.PI/180,s=[ha(Math.cos(n)*o.distance),ha(Math.sin(n)*o.distance),ha(o.blur)];return o.spread&&s.push(ha(o.spread)),`${o.inset?"inset ":""}${s.join(" ")} ${h2(o.color,o.strength,t)}`}).join(", "):"none"}var f2={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},m2=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,g2={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function b2(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function dc(e,t,o){let n=[];e.color&&n.push(`color: ${Gr(e.color,t)}`);let s=o??rs,r=e.fill?.color?Gr(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:s(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of w2(e.texture,t))i.push({image:a,size:l,clip:"padding-box"});for(let a of e.fill?.layers??[]){if(a.kind==="gradient"){i.push({image:s(a.gradient),size:"auto",clip:"padding-box"});continue}if(a.strength!==void 0&&a.strength<1){let c=`color-mix(in srgb, ${r??xs.surface.css} ${Math.round((1-a.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let l=typeof a.size=="string"?a.size:`${a.size.pct}%`;i.push({image:m2(a.url),size:l,clip:"padding-box",position:`${a.x}% ${a.y}%`,repeat:f2[a.repeat],attach:a.fixed?"fixed":"scroll"})}if(!i.length)r&&n.push(`background: ${r}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),r&&n.push(`background-color: ${r}`),n.push(`background-image: ${i.map(a=>a.image).join(", ")}`),n.push(`background-size: ${i.map(a=>a.size).join(", ")}`),i.some(a=>a.position)?(n.push(`background-repeat: ${i.map(a=>a.repeat??"repeat").join(", ")}`,`background-position: ${i.map(a=>a.position??"0 0").join(", ")}`),i.some(a=>a.attach==="fixed")&&n.push(`background-attachment: ${i.map(a=>a.attach??"scroll").join(", ")}`)):n.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=i.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&n.push(`-webkit-text-stroke: ${Ct(e.stroke.width*2)} ${Gr(e.stroke.color,t)}`,"paint-order: stroke fill");for(let a of d2){let l=e.borders?.[a];l&&n.push(`${a==="all"?"border":`border-${a}`}: ${Ct(l.width)} ${l.style} ${Gr(l.color,t)}`)}return e.outline&&n.push(`outline: ${Ct(e.outline.width)} ${e.outline.style} ${Gr(e.outline.color,t)}`,`outline-offset: ${Ct(e.outline.offset)}`),e.shadows&&kf(e.shadows)&&n.push(`box-shadow: ${Sf(e.shadows,t)}`),n}function w2(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,s=Math.round(e.strength*2*100)/100,r=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${s} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Cf(r),"160px 160px"]]}}}var Cf=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,v2={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function yf(e,t){let o=`<path d='${v2[e]}'/>`;return Cf(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function y2(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,s=`${yf(t.shape,!0)} top center / ${n} repeat-x`,r=`${yf(t.shape,!1)} bottom center / ${n} repeat-x`,i=(d,p)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${p}px) no-repeat`,a=t.side==="bottom"?[r,i("top",o-1)]:t.side==="top"?[s,i("bottom",o-1)]:[s,r,i("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=d=>(e.padding?.[d]??e.padding?.all??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${Ct(c("b"))}`),t.side!=="bottom"&&l.push(`padding-top: ${Ct(c("t"))}`),l}var pc=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Ef(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,s=n==="light"?"dark":"light";for(let[r,i]of Object.entries(e.tokens.elements??{}))if(t.push(pc(cc(r),[...a2(i),...dc(i,n)])),t.push(pc(`${cc(r)} img`,b2(i))),o[s]){let a=dc(i,n).join(),l=dc(i,s);l.join()!==a&&t.push(pc(`:root[data-theme="${s}"] ${cc(r)}`,l))}return t.filter(Boolean)}function fa(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function ga(e){return`${Math.round(e*1e3)/10}%`}function is(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function Qt(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function rs(e,t=1){let o=r=>t>=1?r:`color-mix(in srgb, ${r} ${ga(t)}, transparent)`,n=Qt(e).map(r=>`${o(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),s=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${s}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${s}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function x2(e){let t=[];for(let[o,n]of Object.entries(e)){let s=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),r=s?`blur(${bt(s)}) saturate(1.1) var(--bg-filter)`:"none",i=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${rs(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){i&&t.push(`#logo .mw-box-header {
  ${i.replace(";"," !important;")}
}`);continue}let a=`.mw-cover-${o}`;if(n.fill==="blur"){n.blur!==void 0&&t.push(`${a} .mw-cover-back img {
  filter: ${r} !important;
}`);continue}if(n.fill==="field"){t.push(`${a}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),t.push(`${a}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${r};
}`),n.blur!==void 0&&t.push(`${a}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${r} !important;
}`);continue}i&&(t.push(`${a} .mw-cover-back img {
  display: none !important;
}`),t.push(`${a} .mw-cover-back {
  ${i}
  filter: ${n.fill==="image"?r:"none"};
}`))}return t}function k2(e){if(e.gradient)return rs(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${ga(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function ma(e,t,o,n,s){return[...n?[`--bg-image: ${rs(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...s&&!n?[`--bg-image: ${k2(s.layer)}, url("${s.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${ga(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${ga(o.panel)}, transparent);`]}var S2={compact:.75,cozy:1,spacious:1.3},C2={none:0,soft:.08,strong:.25};function bt(e){return`${Math.round(e*100)/100}px`}function Lf(e){let t=e.tokens,o=t.typography,n=S2[t.shape.density],s=C2[t.shape.shadow],r=[`--font-decorative: ${fa(o.headingFont)}, serif;`,`--font-display: ${fa(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${fa(o.bodyFont)}, sans-serif;`,`--font-size-base: ${bt(o.baseSizePx)};`,`--font-size-small: ${bt(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${bt(o.baseSizePx)};`,`--font-size-large: ${bt(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${bt(4*n)};`,`--spacing-sm: ${bt(8*n)};`,`--spacing-md: ${bt(16*n)};`,`--spacing-lg: ${bt(24*n)};`,`--spacing-xl: ${bt(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${ol[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${ol[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${bt(t.shape.radiusPx)};`,`--radius-md: ${bt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${bt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${s});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${s});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${s*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${s*2});`,`--bg-image: ${e.images.background&&is(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,a=i[i.defaultTheme],l=[],c=[],d=t.backgroundDim,p=g=>is(e)==="gradient"?t.backdrop.gradient[g]:void 0,u=g=>{let v=t.backdrop?.overlay?.[g];return v&&e.images.background&&is(e)==="photo"&&v.strength>0?{photo:e.images.background,layer:v}:void 0};l.push(`:root {
  ${[...r,...ma(a,d[i.defaultTheme],t.panelOpacity[i.defaultTheme],p(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let g of["light","dark"]){let v=i[g];v&&l.push(`:root[data-theme="${g}"] {
  ${ma(v,d[g],t.panelOpacity[g],p(g),u(g)).join(`
  `)}
}`)}if((i.extra??[]).forEach((g,v)=>{l.push(`:root[data-mw-theme="x${v+1}"] {
  ${ma(g.colors,d[g.base],t.panelOpacity[g.base],p(g.base),u(g.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let g of["light","dark"]){let v=i[g];l.push(`@media (prefers-color-scheme: ${g}) {
  :root:has(#redirect-screen) {
    ${ma(v,d[g],t.panelOpacity[g],p(g),u(g)).join(`
    `)}
  }
}`)}let h=g=>Object.entries(t.groupColors).map(([v,y])=>`--group-${v}: ${typeof y=="string"?y:y[g]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${h(i.defaultTheme).join(`
  `)}
}`);for(let g of["light","dark"])i[g]&&l.push(`:root[data-theme="${g}"] {
  ${h(g).join(`
  `)}
}`)}for(let g of Object.keys(t.groupColors)){let v=`.group-${g}`;l.push(`${v},
${v} a:link,
${v} a:visited,
${v} a:hover,
${v} a:focus,
${v} a:active {
  color: var(--group-${g});
}`)}l.push(...x2(t.covers??{})),l.push(...mf(t.menuIcons)),c.push(...Ef(e));let m={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[g,v]of Object.entries(t.shape.corners??{})){let y=li.filter(k=>v[k]!==void 0);if(!y.length)continue;let w=y.map(k=>`  border-${m[k]}-radius: ${bt(v[k])} !important;`).join(`
`),b=g==="header"||g==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${g} {
${w}${b}
}`)}for(let[g,v]of Object.entries(t.avatars??{})){let y=$2(v);y.length&&l.push(`.mw-av-${g} img:not([aria-hidden="true"] img) {
${y.map(w=>`  ${w} !important;`).join(`
`)}
}`)}for(let[g,v]of Object.entries(t.typography.spotFonts??{})){let y=kd[g];y&&l.push(`${y} {
  font-family: ${fa(v)}, var(--font-body) !important;
}`)}l.push(...c);let f=t.typography.copyrightSize;return f&&f!=="jcink"&&l.push(`.copyright {
  font-size: ${Td[f]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&($f.forEach((g,v)=>{l.push(`:root[data-mw-size="${v+1}"] {
  font-size: ${g*100}%;
  --font-size-base: ${bt(o.baseSizePx*g)};
  --font-size-small: ${bt(o.baseSizePx/o.scaleRatio*g)};
  --font-size-medium: ${bt(o.baseSizePx*g)};
  --font-size-large: ${bt(o.baseSizePx*o.scaleRatio*g)};
}`)}),l.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${$f.map((g,v)=>`  :root[data-mw-size="${v+1}"] body {
    font-size: ${bt(14*g)};
  }`).join(`
`)}
}`),l.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),l.join(`

`)+`
`}var $f=[1.125,1.25];function Af(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(s=>s.font)].filter(s=>!!s))].map(s=>`family=${encodeURIComponent(s).replace(/%20/g,"+")}`).join("&")}&display=swap`}var E2={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function $2(e){let t=[],o=`var(${E2[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var L2=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),uc=new Set(["script","style","textarea","title"]),A2=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),M2=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function as(e,t,o){let n=e.indexOf(o,t);return n<0?e.length:n+o.length}function T2(e,t){let o=t+1;for(;o<e.length;){let n=e[o];if(e.startsWith("<!--",o))o=as(e,o+4,"-->");else if(e.startsWith("{{",o))o=as(e,o+2,"}}");else if(n==='"'||n==="'"){let s=o+1;for(;s<e.length&&e[s]!==n;)s=e.startsWith("<!--",s)?as(e,s+4,"-->"):s+1;o=s+1}else{if(n===">")return o;o++}}return e.length-1}function O2(e,t){let o=[],n=new Map,s=[],r=[0],i=[],a="",l=d=>{a&&(o.push({k:"text",s:a}),s.push(i.map(p=>p.tok)),a=""),s.push(i.map(p=>p.tok)),o.push(d)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let $=as(e,c+4,"-->");a+=e.slice(c,$),c=$;continue}if(e.startsWith("<%",c)){let $=as(e,c+2,"%>");l({k:"raw",s:e.slice(c,$)}),c=$;continue}if(e.startsWith("{{",c)){let $=as(e,c+2,"}}"),N=e.slice(c,$),I=/^\{\{slot:([\w-]+)\}\}$/.exec(N),G=/^\{\{#(if|unless) /.exec(N),Z=/^\{\{\/(if|unless)\}\}$/.exec(N);I?l({k:"slot",name:I[1]}):G?l({k:"ifo",s:N,kind:G[1]}):Z?l({k:"ifc",s:N,kind:Z[1]}):a+=N,c=$;continue}if(e[c]!=="<"){a+=e[c],c++;continue}let d=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(d){let $=d[1].toLowerCase(),N=i.map(I=>I.tag).lastIndexOf($);N>=0?(l({k:"close",s:d[0],tag:$}),n.set(i[N].tok,o.length-1),i.length=N,r.length=N+1):a+=d[0],c+=d[0].length;continue}let p=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!p){a+=e[c],c++;continue}let u=p[1].toLowerCase(),h=T2(e,c),m=e.slice(c,h+1),f=L2.has(u)||/\/\s*>$/.test(m),g=i[i.length-1],v=i.length,y=r[v];r[v]=y+1;let w=g?`${g.path}.${y}`:String(y),b=(g?.locked??!1)||M2(m),k=!b&&!A2.has(u)&&!u.startsWith("mw-")&&!(g&&g.tag==="svg")?`${t}@${w}`:null;if(c=h+1,uc.has(u)||u==="svg"){let $=u==="svg"?"</svg>":`</${u}`,N=e.indexOf($,c),I=N<0?e.length:N,G=N<0?e.length:u==="svg"?N+6:as(e,N,">");l({k:"open",s:m,tag:u,self:!1,inner:e.slice(c,I),close:e.slice(I,G),addr:k,jcink:b}),uc.has(u)&&(r.length=v+1),c=G;continue}l({k:"open",s:m,tag:u,self:f,addr:k,jcink:b}),f||(i.push({tag:u,path:w,locked:b,tok:o.length-1}),r.length=v+2,r[v+1]=0)}return l({k:"text",s:""}),{toks:o,closes:n,elStack:s}}var R2=(e,t)=>e.length===t.length&&e.every((o,n)=>o===t[n]);function _2(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function Mf(e){return e.some(t=>t.t==="text"&&_2(t.raw)||t.t==="if"&&Mf(t.kids))}function dn(e,t){let{toks:o,closes:n,elStack:s}=O2(e,t),r=new Set,i=new Set,a=[];o.forEach((h,m)=>{if(h.k==="ifo")a.push({tok:m,kind:h.kind});else if(h.k==="ifc"){let f=a.map(w=>w.kind).lastIndexOf(h.kind);if(f<0)return;let g=a[f].tok;a.length=f;let v=s[g],y=s[m];if(R2(v,y))r.add(g),r.add(m);else for(let w of[...v.filter(b=>!y.includes(b)),...y.filter(b=>!v.includes(b))])i.add(w)}});let l=[],c=[],d=()=>c.length?c[c.length-1].node.kids:l,p=h=>{if(!h)return;let m=d(),f=m[m.length-1];f?.t==="text"?f.raw+=h:m.push({t:"text",raw:h})},u=[];o.forEach((h,m)=>{switch(h.k){case"text":p(h.s);break;case"raw":d().push({t:"raw",raw:h.s});break;case"slot":d().push({t:"slot",name:h.name});break;case"ifo":if(!r.has(m))p(h.s);else{let f={t:"if",open:h.s,close:"",kids:[]};d().push(f),c.push({node:f,tok:m})}break;case"ifc":if(!r.has(m))p(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let f=c.pop();f.node.close=h.s}break;case"open":{let f={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};d().push(f),u.push({node:f,tok:m}),h.inner!==void 0?(h.inner&&f.kids.push({t:"raw",raw:h.inner}),f.close=h.close??"",uc.has(h.tag)&&!f.locked&&(f.locked="script")):h.self||c.push({node:f,tok:m});break}case"close":{let f=c.pop();for(;f&&!(f.node.t==="el"&&n.get(f.tok)===m);)f=c.pop();f&&(f.node.close=h.s);break}}});for(let{node:h,tok:m}of u)h.locked||(i.has(m)?h.locked="if-span":Mf(h.kids)&&(h.locked="text-box"));return l}function eo(e){let t="";for(let o of e)o.t==="text"||o.t==="raw"?t+=o.raw:o.t==="slot"?t+=`{{slot:${o.name}}}`:t+=o.open+eo(o.kids)+o.close;return t}function qr(e,t,o,n={},s){let r=dn(e,t),i=r.findIndex(u=>u.t==="el"&&(!s||(Xr(u.open)??"").split(/\s+/).includes(s)));if(i<0)throw new Error(`${t}: the wrapper has no outer element`);let a=r[i],l=new Map,c=[];for(let[u,h]of Object.entries(n)){for(;;){let m=hc(a.kids,h.class,[]);if(!m||(h.after?c.push(eo([m.el])):l.set(u,{html:eo([m.el]),open:m.el.open,chain:m.chain}),!h.after))break}if(!h.after&&!l.has(u))throw new Error(`${t}: no element of class ${h.class} for "${u}"`)}let d=new Map;ba(a.kids,[],d);let p=[];_f(a.kids,p),p.push(...c);for(let u=0;u<4;u++)for(let h of o){let m=d.get(h.slot);if(!m||d.has(h.holds))continue;let f=new Map;ba(dn(h.html,`${t} block`),[],f);let g=f.get(h.holds);g&&d.set(h.holds,[...m,...g])}return{open:a.open,close:a.close,before:eo(r.slice(0,i)),after:eo(r.slice(i+1)),chains:d,kept:p,openers:l,kids:a.kids}}function Zr(e,t){for(let o of e)if(o.t==="el"){if((Xr(o.open)??"").split(/\s+/).includes(t))return o;let n=Zr(o.kids,t);if(n)return n}else if(o.t==="if"){let n=Zr(o.kids,t);if(n)return n}return null}function hc(e,t,o){for(let n=0;n<e.length;n++){let s=e[n];if(s.t==="el"){if((Xr(s.open)??"").split(/\s+/).includes(t))return e.splice(n,1),{el:s,chain:o};let r=hc(s.kids,t,[...o,s]);if(r)return r}else if(s.t==="if"){let r=hc(s.kids,t,o);if(r)return r}}return null}var Rf=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&Rf(t.kids));function _f(e,t){for(let o of e)o.t==="el"&&(Rf(o.kids)?_f(o.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(eo(o.kids))?t.push(eo([o])):/\sname=(["'])entry/.test(o.open)&&t.push(eo([o])))}function ba(e,t,o){for(let n of e)n.t==="slot"?o.set(n.name,t):n.t==="el"?ba(n.kids,[...t,n],o):n.t==="if"&&ba(n.kids,t,o)}var Xr=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,P2=new Set(["a","span","strong","em","b","i","small","label"]),I2=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,z2=e=>e?.replace(I2," ").replace(/\s+/g," ").trim()||void 0;function Tf(e,t){let o=t;for(let n=e.length-1;n>=0;n--){let s=z2(Xr(e[n].open));if(!s)continue;let r=P2.has(e[n].tag)?"span":"div";o=`<${r} class="${s}" style="display:contents">${o}</${r}>`}return o}function Of(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let s=/\sstyle="([^"]*)"/.exec(n[2]),r=s?n[2].replace(s[0],""):n[2],i=s?`${o};${s[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${i}"${r}${n[3]}>`+e.slice(n.index+n[0].length)}var F2=["welcome"],N2=24,B2=e=>Math.max(1,Math.min(ep,Math.floor(e*fn/N2)));function D2(e){let t=Si(e),o=new Map,n=new Map;for(let r of e.pieces)Ee(r)&&!r.hidden&&n.set(r.id,mn(e,r.id));let s=1;for(let r of t){if(o.has(r))continue;let i=n.get(r)?.filter(a=>t.includes(a))??[];if(i.length){o.set(r,{row:s,span:i.length});continue}o.set(r,{row:s,span:1}),s++}return o}function Pf(e,t,o,n){let s=e.open.replace(/^<([a-zA-Z][\w-]*)/,i=>`${i} data-mw-canvas-root`),r=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${s}
${If(t,o,n)}${r}
${e.close}${e.after}`}function If(e,t,o,n={}){let s=e.pieces.filter(h=>!h.hidden),r=D2(e),i=Ep(s).map(h=>{let{html:m,chain:f}=t(h),g=h.frame,v=[`grid-area: ${g.y+1} / ${g.x+1} / span ${g.h} / span ${g.w}`,`z-index: ${Bt(h)}`];h.ratio&&v.push(`aspect-ratio: ${h.ratio}`);let y=r.get(h.id);y&&v.push(`--mw-pr: ${y.row}`,`--mw-ps: ${y.span}`);let w=Bn(h.phone?{hide:h.phone.hide}:void 0),b=typeof h.entry=="string"?h.entry:h.entry.kind,k=F2.includes(b)?B2(g.h):0,$=k?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${k}`,"overflow: hidden","overflow-wrap: anywhere"]:[];h.who||v.push(...$);let N=["data-mw-cp",Ee(h)?"data-mw-panel":"",kp.includes(b)?"data-mw-words":"",_o(h)?"data-mw-live":"",k?`data-mw-room="${k}"`:"",w.attrs,o?`data-mw-piece="${o}/${h.id}" data-mw-kind="${b}"`:""].filter(Boolean).join(" ");if(h.who){let I=h.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",G=h.who==="guest"?"display: none; ":"",Z=$.length?Of(m,"",$.join("; ")):m;return Tf(f,`<div class="mw-cv-who ${I}" ${N} style="${G}${v.join("; ")}">${Z}</div>`)}return Tf(f,Of(m,N,v.join("; ")))}),a=e.pieces.some(h=>h.who&&!h.hidden),l=a?`--mw-rows: ${mr(e,"member")}; --mw-rows-g: ${mr(e,"guest")}`:`--mw-rows: ${mr(e)}`,c=e.cols?`; --mw-cols: ${e.cols}`:"",d=n.rows?`; grid-template-rows: ${n.rows}`:"",p=n.extra?`; ${n.extra}`:"";return`${`<div class="mw-canvas${n.cls?` ${n.cls}`:""}"${a?' data-mw-g="<!-- |g_id| -->"':""}${o?` data-mw-canvas="${o}"`:""} style="${l}${c}${d}${p}">`}
${i.join(`
`)}
</div>`}function H2(e,t,o,n,s=!1){return If(e,o,n?`${n}/${t}`:void 0,{rows:Tp(e,mr(e),fn),cls:`mw-zone mw-zone-${t}`,...s?{extra:`--mw-share: ${et(e)}`}:{}})}function zf(e,t,o,n,s={}){let r=d=>{let p=t[d],u=oo.includes(d),h=H2(p,d,o,n,u&&!s[d]),m=s[d];if(!m)return h;let f=m.open.replace(/^<([a-zA-Z][\w-]*)/,v=>`${v} data-mw-zone-box${u?` style="--mw-share: ${et(p)}"`:""}`),g=m.kids.filter(v=>v.t==="el"&&/(^|\s)mw-orn(\s|$)/.test(Xr(v.open)??""));return`${f}
${h}
${g.length?`${eo(g)}
`:""}${m.close||`</${m.tag}>`}`},i=d=>!!t[d],a=[];e.kept.length&&a.push(e.kept.join(`
`)),i("top")&&a.push(r("top"));let l=oo.filter(i);l.length&&a.push(`<div class="mw-card-body">
${l.map(r).join(`
`)}
</div>`),i("bottom")&&a.push(r("bottom")),i("mini")&&a.push(r("mini"));let c=e.open.replace(/^<([a-zA-Z][\w-]*)/,d=>`${d} data-mw-card`);return`${e.before}${c}
${a.join(`
`)}
${e.close}${e.after}`}var Ff=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${Ft}), minmax(0, 1fr));
  grid-auto-rows: ${fn}px;
  min-height: calc(var(--mw-rows) * ${fn}px);
  max-width: ${pr}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

.mw-canvas[data-mw-g='2'] {
  min-height: calc(var(--mw-rows-g) * ${fn}px);
}

/* Cards (L2): zones in normal flow, the body's columns side by side, each as tall as its own
   pieces. A live piece's last row grows with its words (grid-template-rows on the zone). */
[data-mw-card] {
  display: block !important;
}

.mw-zone {
  max-width: none;
}

.mw-card-body {
  display: flex;
  align-items: flex-start;
}

.mw-card-body > .mw-zone,
.mw-card-body > [data-mw-zone-box] {
  flex: var(--mw-share) 1 0%;
  min-width: 0;
}

[data-mw-zone-box] {
  display: block !important;
  width: auto !important;
  box-sizing: border-box;
}

@media (max-width: 767px), (max-device-width: 767px) {
  .mw-card-body {
    flex-direction: column;
    align-items: stretch;
  }

  .mw-card-body > .mw-zone,
  .mw-card-body > [data-mw-zone-box] {
    flex: none;
    width: 100% !important;
  }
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

  .mw-zone {
    grid-template-rows: none !important;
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
`;function Nf(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var Bf=`/* Mini profile on a toggle: the button and the closed state. */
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
`,Df=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var Hf=e=>e.tokens.toggle?.look==="switch",Vf=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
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
`;var V2=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,j2=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,jf=e=>[...e.includes("mw-index-categories-tabs")?[V2]:[],...e.includes("mw-index-categories-fold")?[j2]:[]];var mc=["none","botanical","celestial","deco","minimal"];function W2(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var _e=e=>Number(e.toFixed(2));function mo(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Lt(e,t,o,n,s){let r=o*Math.PI/180,i=e+Math.cos(r)*n,a=t+Math.sin(r)*n,l=n*.38,c=-Math.sin(r)*l,d=Math.cos(r)*l,p=(e+i)/2,u=(t+a)/2;if(!s)return`<path fill="#000" stroke="none" d="M${_e(e)} ${_e(t)} Q${_e(p+c)} ${_e(u+d)} ${_e(i)} ${_e(a)} Q${_e(p-c)} ${_e(u-d)} ${_e(e)} ${_e(t)}Z"/>`;let h=-Math.sin(r)*.45,m=Math.cos(r)*.45,f=(g,v,y)=>`M${_e(e+g)} ${_e(t+v)} Q${_e(p+c*y+g)} ${_e(u+d*y+v)} ${_e(i)} ${_e(a)} L${_e(e+g)} ${_e(t+v)}Z`;return`<path fill="#000" stroke="none" d="${f(h,m,1)} ${f(-h,-m,-1)}"/>`}function fc(e,t,o){return`M${_e(e-o)} ${_e(t)} a${o} ${o} 0 1 0 ${_e(o*2)} 0 a${o} ${o} 0 1 0 ${_e(-o*2)} 0Z`}function Vs(e,t,o,n,s,r=0,i=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:s,p=(i+c*180/o)*Math.PI/180;a.push(`${_e(e+Math.cos(p)*d)} ${_e(t+Math.sin(p)*d)}`)}let l=`M${a.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${fc(e,t,r)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function U2(e,t){let o=t>.6,n=1+Math.round(t*3),s=e()<.5,r=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?i+=Lt(12,16,-60,9,o)+Lt(12,12,-120,9,o):i+=Lt(12,18,-35,8,o)+Lt(12,14,-145,8,o)+Lt(12,10,-90,7,o),s&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let p=d*(70/(n+1));a+=Lt(100-p-10,10,-150-e()*20,8,o),a+=Lt(100+p+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)a+=Lt(100,12,-90,10,o)+Lt(100,12,-45,9,o)+Lt(100,12,-135,9,o),s&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Lt(100,16,-60,12,o)+Lt(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=Lt(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${fc(100,12,3)} ${fc(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Lt(6,30,-20,9,o)+Lt(18,8,70,9,o),t>.4&&(c+=Lt(9,18,-45,8,o)+Lt(30,6,30,8,o)),{divider:mo(200,24,a),mark:mo(24,24,i),corner:mo(48,48,c)}}function G2(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,s=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+Vs(19,6,4,2.6,.9):Vs(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),r=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let d=14+c*(62/r);i+=Vs(d,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=Vs(200-d,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':Vs(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let d=c/l,p=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,u=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=Vs(p,u,4,c%2?2:3.2,.9)}return{divider:mo(200,24,i),mark:mo(24,24,s),corner:mo(48,48,a)}}function Z2(e,t){let o=3+Math.round(t*4),n=e()<.6,s=(d,p,u)=>{let m="";for(let f=0;f<o;f++){let g=Math.PI-f*Math.PI/o-(f===0?0:.035),v=Math.PI-(f+1)*Math.PI/o+(f===o-1?0:.07/2);m+=`M${_e(d)} ${_e(p)} L${_e(d+Math.cos(g)*u)} ${_e(p-Math.sin(g)*u)} A${u} ${u} 0 0 1 ${_e(d+Math.cos(v)*u)} ${_e(p-Math.sin(v)*u)}Z `}return`<path fill="#000" stroke="none" d="${m.trim()}"/>`},r=(d,p,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${p-u} L${d+u} ${p} L${d} ${p+u} L${d-u} ${p}Z M${d} ${p-u/2} L${d+u/2} ${p} L${d} ${p+u/2} L${d-u/2} ${p}Z M${d} ${p-u/5} L${d+u/5} ${p} L${d} ${p+u/5} L${d-u/5} ${p}Z"/>`,i=n?s(12,20,10):r(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?s(100,18,10):r(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let d=0;d<l;d++){let p=4+d*6;c+=`<path stroke-width="1.2" d="M${p} 44 V${p} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:mo(200,24,a),mark:mo(24,24,i),corner:mo(48,48,c)}}function q2(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,s=n(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(r+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(r+=n(94,12,1)+n(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:mo(200,24,r),mark:mo(24,24,s),corner:mo(48,48,i)}}function Wf(e){let t=e.family;if(!mc.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=W2(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),s=t==="botanical"?U2(o,n):t==="celestial"?G2(o,n):t==="deco"?Z2(o,n):q2(o,n);return{...s,corner:X2(s.corner)}}function X2(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${_e(Number(o)*1.9)}"`)}var K2=["forums","posts","profile","topics","members","stats"];function js(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=Y2(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...K2]:[]}}function Uf(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function Y2(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var J2=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Gf(e,t){return J2.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function wa(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}var Zf="/* mw:card-zones */",qf="/* mw:card-zones end */";function Q2(e,t){let o=e.indexOf(`
${Zf}
`),n=e.indexOf(`${qf}
`,o);if(o<0||n<0)return e;let s=e.slice(o+Zf.length+2,n);return e.slice(0,o)+(t?`
${s}`:"")+e.slice(n+qf.length+1)}function eb(e,t,o){let n=t.modifiers??{};for(let r of Object.keys(o))if(!(r in n))throw new Error(`${t.id} has no option "${r}"`);let s=t.bodyClass?[t.bodyClass]:[];for(let[r,i]of Object.entries(n)){let a=o[r]??i.default;if(!i.values.includes(a))throw new Error(`${t.id} option "${r}" must be one of ${i.values.join(", ")}, not ${String(a)}`);s.push(`mw-${e.toLowerCase()}-${r}-${String(a)}`)}return s}function tb(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var ob=["above","under","left","right","footer"];function nb(e){let t=Object.fromEntries(ob.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,s,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(t[`zone-${s}`]+=r),"")),...t}}function Xf(e,t,o,n=!1){let s=(v,y)=>n?v.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(w,b,k)=>`<${b} data-mw-container="${y}"${/\sdata-mw-el=/.test(k)?"":` data-mw-el="page.${y.replace(":","-")}@0"`}${k}>`):v,r={},i=v=>n&&!v.includes("data-mw-piece")?v.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):v,a=o.header.replace(yd,(v,y,w)=>(r[y]=lr(s(i(w),y),y),"")),l={...o,header:a,navigation:s(o.navigation,"navigation"),crumbs:s(o.crumbs,"crumbs")},c=nb(l.header),d=v=>`      <div id="logo"${n?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${v}
      </div>`,p=e.layout?.page;if(!p)return{...c,...tb(e,t,l.navigation),logo:d(c.header),crumbs:l.crumbs};let u=gd(t.modifiers),h={...r,header:lr(d(c.header),"header"),navigation:lr(l.navigation,"navigation"),crumbs:lr(l.crumbs,"crumbs")},m=v=>v.map(y=>h[y]??"").join(`
`),f={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},g=[...p.regions.top];u==="side"?f.navigation=h.navigation:g[0]==="navigation"&&(f.navigation=h[g.shift()]),f.logo=m(g),f.crumbs=m(p.regions.under);for(let v of["left","right"]){let y=p.regions[v].filter($=>!($==="navigation"&&u==="side"));if(!y.length)continue;let w=`zone-${v}`,b=`<aside class="mwz mwz-side mwz-${v}" aria-label="${v==="left"?"Left":"Right"} side">`,k=f[w]&&/<aside\b[^>]*>/.exec(f[w]);f[w]=k?f[w].replace(k[0],`${k[0]}${m(y)}`):`${b}${m(y)}</aside>`}return p.regions.bottom.length&&(f["zone-footer"]=`${m(p.regions.bottom)}${f["zone-footer"]}`),f}function sb(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=(e.tokens.themes.extra??[]).map((s,r)=>({id:`x${r+1}`,name:s.name,base:s.base})),n=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...o.length?{extras:o,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(n).slice(1,-1).replace(/</g,"\\u003c")}function rb(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((n,s)=>[`x${s+1}`,n.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function ib(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function ab(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let o=e.tokens.themes,s=o.light&&o.dark||o.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+Ln(t.textSizeJs,e,{"size-spot":s}).trim()}function Kf(e,t,o){let n=[],s=Je.flatMap(y=>eb(y,t[y].manifest,e.parts[y].modifiers));for(let y of Je)s.push(`mw-part-${y}-${e.parts[y].part.split(".").pop()}`);let r=e.tokens.forumImages,i=r.style==="auto"?t.index.manifest.forumImageDefault??"banner":r.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=r.place==="auto"||!r.place?t.index.manifest.forumImagePlace??"auto":r.place,c=l==="left"||l==="right"||l==="alternate",d=r.shape==="auto"?c&&i!=="thumbnail"?"landscape":a[i]:r.shape;s.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${l}`);let p=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(y=>y.pieces.some(w=>!w.hidden&&(typeof w.entry=="string"?w.entry:w.id)==="divider")),h=Wf(u&&p.amount<=0&&!p.places?{...p,places:js(p)}:p);h&&s.push(`mw-ornament-${p.family}`,...Uf(js(p)));for(let[y,w]of Object.entries(h??{})){let b=Gf(y,w);b&&n.push({check:"ornament",message:b})}let m=h?`:root {
  --orn-divider: ${wa(h.divider)};
  --orn-mark: ${wa(h.mark)};
  --orn-corner: ${wa(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,f=e.tokens.themes,g={"theme-init":o.themeInit.trim()+rb(e)+ib(e),"fonts-href":Af(e),"body-class":s.join(" "),"theme-toggle":f.light&&f.dark||f.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Ln(o.baseJs,e,{"default-theme":f.defaultTheme,"toggle-config":sb(e)}).trim()+ab(e,o),"native-script":o.nativeJs.trim()};return{css:[Lf(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...Je.map(y=>Q2(t[y].css,Po(e.layout?.canvases,e.parts[y].part).length>0)),...e.layout?.page?[wd(e.layout.page)]:[],...yp(e)?[vp]:[],...Nf(e)?[Ff]:[],...Df(s)?[Bf]:[],...Hf(e)?[Vf]:[],...jf(s)].join(`
`),bodyClasses:s,raw:g,issues:n}}function va(e,t){let o=e.section==="header"?In(t):[];if(!o.length)return e;let n=Object.fromEntries(o.map(s=>[hn(s),{...ai,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...n}}}var Kr=e=>`<mw-elp a="${e}"></mw-elp>`,lb=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),cb=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),db=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function Jf(e){let t=e?.boxes??{},o=Object.entries(e?.canvases??{}).map(([n,s])=>[`canvas:${n}`,{pieces:s.pieces.filter(r=>ke(r.id)).map(r=>({id:r.id,entry:"el",...r.hidden?{hidden:!0}:{}}))}]).filter(([,n])=>n.pieces.length);return o.length?{...t,...Object.fromEntries(o)}:t}function pb(e){let t=new Set;for(let o of Object.values(e))for(let n of o.pieces)ke(n.id)&&t.add(n.id.slice(3));return t}var ub=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,gc=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function bc(e,t,o,n,s,r,i){let a=l=>{let c=n.length;for(;c>0&&n[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let p=gc(l.open,"a");p&&i.set(p,{tree:e,node:l,chain:o,siblings:t,tpl:s,tplStart:a(s)});continue}let c=gc(l.open,"data-mw-el"),d=ub(c,s);c&&!r.has(c)&&r.set(c,{tree:e,node:l,chain:o,siblings:t,tpl:d,tplStart:a(d)}),bc(e,l.kids,[...o,l],[...n,d],d,r,i)}else l.t==="if"&&bc(e,l.kids,[...o,l],[...n,s],s,r,i)}function hb(e,t,o){if(!t&&!o)return e;let n=/^<([a-zA-Z][\w:-]*)/.exec(e),s=e.slice(n[0].length);if(o){let r=/\sstyle="([^"]*)"/.exec(s);r?s=s.replace(r[0],` style="${o};${r[1]}"`):t=`${t} style="${o}"`.trim()}return`<${n[1]}${t?` ${t}`:""}${s}`}function fb(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),o=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:o}}function Yf(e,t,o,n){let s=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(s=0;s<e.chain.length&&s<t.chain.length&&e.chain[s]===t.chain[s];)s++;let r={...e.node,open:hb(e.node.open,o,n)},i=lb.has(e.node.tag)?"span":"div";for(let a=e.chain.length-1;a>=s;a--){let l=e.chain[a];if(l.t==="if")r={t:"if",open:l.open,close:l.close,kids:[r]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(r={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[r],addr:null,locked:null})}}return r}function Qf(e,t){for(let o=e.length-1;o>=0;o--){let n=e[o];n.t!=="el"&&n.t!=="if"||(Qf(n.kids,t),n.t==="if"&&t.has(n)&&n.kids.every(s=>s.t==="text"&&!s.raw.trim())&&e.splice(o,1))}}var mb=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function wc(e,t){let o=pb(t),n=Object.entries(t).filter(([d])=>d.startsWith("el:"));if(!o.size&&!n.length)return e;let s={},r=new Map,i=new Map;for(let[d,p]of Object.entries(e))!p.includes("data-mw-el=")&&!p.includes("<mw-elp")||(s[d]=dn(p,d),bc(d,s[d],[],[],"",r,i));if(!Object.keys(s).length)return e;for(let d of o){let p=r.get(d);if(!p)continue;let u=[i.get(d),...n.filter(([,h])=>h.pieces.some(m=>m.id===`el:${d}`)).map(([h])=>r.get(h.slice(3)))];for(let h of u)if(h&&(h.node===p.node||h.chain.includes(p.node)))throw new Error(`${d} cannot move inside itself`)}let a=[];for(let[d,p]of n){let u=r.get(d.slice(3));if(!u)continue;let h=p.pieces.filter(v=>!v.hidden&&ke(v.id)&&r.has(v.id.slice(3)));if(h.length&&(u.node.locked||cb.has(u.node.tag)||db.has(u.node.tag)))throw new Error(`${d} cannot hold other elements`);let m={t:"raw",raw:""},f=u.node.kids.findIndex(v=>v.t==="el"&&p.pieces.some(y=>y.id===`el:${gc(v.open,"data-mw-el")}`));u.node.kids.splice(f>=0?f:u.node.kids.length,0,m);let g={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};a.push({into:u.node.kids,at:m,node:()=>gb(p,h,(v,y,w)=>Yf(r.get(v.id.slice(3)),g,y,w))})}for(let[d,p]of i){let u=r.get(d),{attrs:h,style:m}=fb(p.node.open);a.push({into:p.siblings,at:p.node,node:()=>u?Yf(u,p,h,m):{t:"text",raw:""}})}let l=new Set;for(let d of o){let p=r.get(d);if(p){mb(p);for(let u of p.chain)u.t==="if"&&l.add(u)}}for(let d of Object.values(s))Qf(d,l);for(let d of a){let p=d.into.indexOf(d.at);p>=0&&d.into.splice(p,1,d.node())}let c={...e};for(let[d,p]of Object.entries(s))c[d]=eo(p);return c}function gb(e,t,o){let n=()=>({t:"text",raw:`
`}),s=l=>l.flatMap((c,d)=>d?[n(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:s(t.map(l=>{let{attrs:c,style:d}=Bn(l.phone);return o(l,c,d)}))};let r=t.map(l=>l.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,fr(r)),fill:!1,gapX:e.grid.gapX,...bi(e.grid),cells:r},a=t.map(l=>{let{attrs:c,style:d}=vi(l);return o(l,c,d)});return{t:"el",tag:"div",open:yi(i,void 0,!0),close:"</div>",kids:[n(),...s(a),n()],addr:null,locked:null}}function em(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{}}}var tm=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),om=e=>typeof e=="string"?e:e.kind;function bb(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function sm(e,t,o,n,s){let r=(a,l)=>{let c=o(a);e.template==="wrapper"&&(c=ac(c,om(a.entry))),l&&(c=l(c));let d=s??n;return d&&(c=bb(c,`data-mw-piece="${d}/${a.id}" data-mw-kind="${om(a.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!n)return"";let a=t.grid,l=e.grid??Fn,c=t.pieces.map(u=>u.cell),d={cols:a.cols,rows:Math.max(a.rows??1,fr(c)),fill:!!l.fill&&!!e.grid,gapX:a.gapX,...bi(a),cells:c},p=t.pieces.map(u=>r(u,h=>{let{attrs:m,style:f}=vi(u);return nm(h,m,f)}));return tm(e,[`${yi(d,n,!e.grid)}
${p.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(a=>r(a,l=>{let{attrs:c,style:d}=Bn(a.phone);return c?nm(l,c,d):l}));return tm(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function nm(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let s=/\sstyle="([^"]*)"/.exec(n[2]),r=s?n[2].replace(s[0],""):n[2],i=s?o?`${o};${s[1]}`:s[1]:o;return e.slice(0,n.index)+`<${n[1]} ${t}${i?` style="${i}"`:""}${r}${n[3]}>`+e.slice(n.index+n[0].length)}var rm=/\{\{label:(\w+)\|([^}]*)\}\}/g,wb=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function vc(e){return[...e.matchAll(rm)].map(t=>({role:t[1],label:t[2]}))}function Yr(e,t,o){let n=new Set(t.map(s=>s.role));for(let s of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(s))throw new Error(`${e} has no fact "${s}"`);for(let s of Object.values(o.labels??{}))if(!po(s))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(s=>o.hide?.includes(s.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function yc(e,t){let o=new Set(t?.hide??[]);return e.replace(wb,(n,s)=>o.has(s)&&n.includes(`{{label:${s}|`)?"":n).replace(rm,(n,s,r)=>t?.labels?.[s]!==void 0?$n(t.labels[s]):r)}function xc(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,s,r)=>o.has(s)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,s,r)=>t?.labels?.[s]!==void 0?$n(t.labels[s]):r)}var Ws=e=>typeof e=="string"?e:e.kind,Sc=e=>yo.includes(e),vb={fact:"fact",link:"link"},im=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function yb(e,t){let o=Ws(t);return im(t)?vb[o]:e.blocks[o]}var An=(e,t)=>t.block??yb(e,t.entry),kc=e=>e.block?`b:${e.block}`:im(e.entry)?`${Ws(e.entry)}-styled`:Ws(e.entry);function Us(e,t,o){let n=ko.exec(o)?.[2];return n?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${n}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(s,r,i)=>`${r}="${i}-${n}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(s,r,i)=>`${r}="${i.split(/\s+/).map(a=>`${a}-${n}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(s,r,i)=>`${r}="#${i}-${n}"`):e}function Cc(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!ws(e.text))throw new Error("Bad words for a text piece");return}if(!po(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=Wd))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!bs(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?Vd:jd;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function Gs(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,s,r)=>{let i=s??r;if(t.kind==="text"){if(i==="text")return $n(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return $n(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return $n(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var xb=/\{\{slot:([\w-]+)\}\}/g;function ya(e,t){let o=e.slots??{};for(let s of Object.keys(t.slots??{}))if(!(s in o))throw new Error(`${e.id} has no slot "${s}"`);let n={};for(let[s,r]of Object.entries(o)){let i=t.slots?.[s]??Fo(em(r));if(i.pieces.length>zt)throw new Error(`${e.id} slot "${s}" holds more than ${zt} pieces`);let a=new Set;for(let l of i.pieces){let c=Ws(l.entry);if(ke(l.id)){if(a.has(l.id))throw new Error(`${e.id} slot "${s}" holds "${l.id}" twice`);a.add(l.id);continue}if(!(c in Xt))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!r.blocks[c])throw new Error(`${e.id} slot "${s}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(Sc(c)){Cc(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${s}" holds "${l.id}" twice`);a.add(l.id)}if(i.grid){for(let l of i.pieces)if(!l.cell)throw new Error(`${e.id} slot "${s}": "${l.id}" has no cell`)}n[s]=i}return n}function kb(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function Ec(e,t){let o=e.card;if(!o)return;let n=Object.fromEntries(Object.entries(o.zones).filter(([s])=>tn(o.template,s)===t));if(Object.keys(n).length)return{template:t,openers:t===o.template?o.openers:{},zones:n}}function am(e,t){let o=Object.keys(e.zones)[0],n=Object.fromEntries(Object.entries(t??{}).filter(([s])=>gn(s,o)));return Object.keys(n).length?n:void 0}function lm(e,t,o,n,s,r=!1){let i=Ec(o,t),a=i&&am(i,n.zones);if(i&&a)return $c(e,{...o,card:i},a,r,(y,w)=>{let b=An(w,y),k=Us(s(b),b,y.id);return typeof y.entry!="string"?Gs(k,y.entry,$=>`<!-- |field_${$}| -->`):(y.settings&&Yr(`${o.id} card ${y.entry}`,vc(k),y.settings),yc(k,y.settings))});let l=t==="wrapper"&&!!n.canvas;l&&(e=Sb(e,o,n.canvas,s,r));let c=ya(o,n),d=r&&!l&&t==="wrapper"&&hi(o.section,o.id)&&Object.keys(o.slots??{}).length>0,p=y=>d&&!/^box-/.test(y)&&!o.slots?.[y]?.list,u=`${o.section}/main`,h="";if(d){let{chains:y,openers:w,open:b}=qr(e,o.id,[],o.openers,o.canvasRoot);h=b;for(let[k,$]of w)e.includes($.open)&&(e=e.replace($.open,$.open.replace(/^<[a-zA-Z][\w-]*/,N=>`${N} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)));for(let k of Object.keys(o.slots??{})){let $=ml.includes(k)?y.get(k)?.at(-1):void 0;$&&e.includes($.open)&&(e=e.replace($.open,$.open.replace(/^<[a-zA-Z][\w-]*/,N=>`${N} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)))}}let m=e,f=new Set;for(;/\{\{slot:/.test(m);)if(m=m.replace(xb,(y,w)=>{if(f.has(w)&&t!=="wrapper")throw new Error(`${o.id} slot "${w}" shows twice`);return f.add(w),v(w)}),f.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);if(!d)return m;let g=y=>y.replace(/^<([a-zA-Z][\w-]*)/,w=>`${w} data-mw-canvas="${u}" data-mw-canvas-pre`);return h&&m.includes(h)?m.replace(h,g(h)):m.replace(/<([a-zA-Z][\w-]*)/,y=>g(y));function v(y){let w=kb(o,y,t);return sm(w,c[y],b=>{if(ke(b.id))return Kr(b.id.slice(3));let k=An(w,b),$=Us(s(k),k,b.id);return typeof b.entry!="string"?Gs($,b.entry,N=>`<!-- |field_${N}| -->`):(b.settings&&Yr(`${o.id} slot "${y}" ${b.entry}`,vc($),b.settings),yc($,b.settings))},r&&!p(y)?`${o.section}/${y}`:void 0,p(y)?u:void 0)}}function Sb(e,t,o,n,s){let r=t.slots??{},i=[];for(let[u,h]of Object.entries(r))for(let m of Object.values(h.blocks)){let f=n(m),g=/\{\{slot:([\w-]+)\}\}/.exec(f);g&&i.push({slot:u,holds:g[1],html:f})}let a=qr(e,t.id,i,t.openers,t.canvasRoot),l=u=>Object.keys(r).find(h=>r[h].default.includes(u))??Object.keys(r).find(h=>!!r[h].blocks[u]),c=new Set,d=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),p(u)},p=u=>{let h=Ws(u.entry),m=a.openers.get(u.id);if(m&&h===u.id)return{html:m.html,chain:m.chain};if(h===u.id&&r[u.id]&&a.chains.get(u.id)?.length){let b=a.chains.get(u.id),k=b[b.length-1];return{html:`${k.open}${k.close||`</${k.tag}>`}`,chain:b.slice(0,-1)}}if(ke(u.id))return{html:Kr(u.id.slice(3)),chain:[]};if(!(h in Xt))throw new Error(`Unknown piece "${h}"`);let f=u.block?Object.keys(r)[0]:l(h),g=f?r[f]:void 0;if(!f||!g||!u.block&&!g.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let y=An(g,u),w=Us(n(y),y,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(b,k)=>r[k]?.list?b:"");if(Sc(h))Cc(u.entry),w=Gs(w,u.entry,b=>`<!-- |field_${b}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&Yr(`${t.id} canvas ${u.entry}`,vc(w),u.settings),w=yc(w,u.settings)}return{html:ac(w,h),chain:a.chains.get(f)??[]}};return t.phoneMenu&&(a.after=Cb(a.after,t,o,u=>p(u).html)),Pf(a,o,d,s?`${t.section}/main`:void 0)}function $c(e,t,o,n,s){let r=t.card,i=Object.fromEntries(Object.entries(t.slots??{}).filter(([,u])=>u.template===r.template)),a=qr(e,t.id,[],r.openers),l=u=>Object.keys(i).find(h=>i[h].default.includes(u))??Object.keys(i).find(h=>!!i[h].blocks[u]),c=new Set,d=u=>{if(c.has(u.id))throw new Error(`${t.id} card holds "${u.id}" twice`);c.add(u.id);let h=Ws(u.entry),m=a.openers.get(u.id);if(m&&h===u.id)return{html:m.html,chain:m.chain};if(ke(u.id))return{html:Kr(u.id.slice(3)),chain:[]};if(!(h in Xt))throw new Error(`Unknown piece "${h}"`);let f=u.block?Object.keys(i)[0]:l(h),g=f?i[f]:void 0;if(!f||!g||!u.block&&!g.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);if(Sc(h))Cc(u.entry);else if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);return{html:s(u,g,f),chain:a.chains.get(f)??[]}};for(let[u]of Object.entries(r.openers))if(u==="post"&&!Object.values(o).some(h=>h?.pieces.some(m=>m.id==="post"&&!m.hidden)))throw new Error(`${t.id}: the post text must stay on the card`);let p=Object.fromEntries(Object.entries(r.zones).flatMap(([u,h])=>{let m=Zr(a.kids,h);return m?[[u,m]]:[]}));return zf(a,o,d,n?t.section:void 0,p)}function Cb(e,t,o,n){let s=t.phoneMenu,r=dn(e,`${t.id} phone menu`),i=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(s.list))return h;let m=i(h.kids);if(m)return m}return null},a=i(r);if(!a)throw new Error(`${t.id}: no phone menu .${s.list}`);let l=new Map(o.pieces.map(u=>[u.id,u])),c=[];for(let u of Si(o)){let h=l.get(u);if(h.phone?.hide||Ee(h)||ke(h.id))continue;let m=n(h).trim();!/^<a\b/.test(m)&&!/data-mw-switcher/.test(m)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${m}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${m}</div>`:m)}let d=0,p=[];for(let u of a.kids)u.t==="el"&&d>=s.keep||(u.t==="el"&&d++,p.push(u));return p.push({t:"raw",raw:`<div class="${s.section}">
${c.join(`
`)}
</div>
`}),a.kids=p,a.open=a.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),eo(r)}function Lc(e,t,o,n=!1,s=()=>{}){if(!e.includes("<mw-slotset"))return e;let r=ya(t,o),i=t.card,a=i&&Ec(t,i.template),l=a&&am(a,o.zones);if(a&&l){let d=Object.entries(t.slots??{}).filter(([,p])=>p.template===a.template).map(([p])=>p);if(d.some(p=>e.includes(`<mw-slotset n="${p}">`))){let p=new Map,u=[],h=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(g,v,y)=>d.includes(v)?(p.set(v,y),`{{slot:${v}}}`):(u.push(g),`<mw-hold i="${u.length-1}"></mw-hold>`)),m=$c(h,{...t,card:a},l,n,(g,v,y)=>{let w=p.get(y)??"",b=new Map;for(let Z of w.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))b.set(Z[1],Z[2]);let k=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(w)?.[1],$=k?JSON.parse(k):{},N=g,I=An(v,N),G=Us(b.get(kc(N))??(g.block?s(g.block):void 0)??"",I,g.id);return typeof g.entry!="string"?Gs(G,g.entry,Z=>$[Z]??""):(g.settings&&Yr(`${t.id} card ${g.entry}`,[...G.matchAll(/<mw-f k="(\w+)">/g)].map(Z=>({role:Z[1],label:""})),g.settings),xc(G,g.settings))}),f=i&&{...i,zones:Object.fromEntries(Object.entries(i.zones).filter(([g])=>!(g in a.zones)))};return Lc(m.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(g,v)=>u[Number(v)]),{...t,card:f&&Object.keys(f.zones).length?f:void 0},o,n,s)}}let c=new Map;return i&&(e=Eb(e,t,o,n,s,c)),n&&a&&!l&&br(t.id)&&(e=Lb(e,{...t,card:a},c)),e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(d,p,u)=>{let h=new Map;for(let y of u.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))h.set(y[1],y[2]);let m=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(u)?.[1],f=m?JSON.parse(m):{},g=r[p];if(!g)throw new Error(`${t.id} has no slot "${p}"`);let v=t.slots[p];return sm(v,g,y=>{if(ke(y.id))return Kr(y.id.slice(3));let w=An(v,y),b=Us(h.get(kc(y))??(y.block?s(y.block):void 0)??"",w,y.id);return typeof y.entry!="string"?Gs(b,y.entry,k=>f[k]??""):(y.settings&&Yr(`${t.id} slot "${p}" ${y.entry}`,[...b.matchAll(/<mw-f k="(\w+)">/g)].map(k=>({role:k[1],label:""})),y.settings),xc(b,y.settings))},n&&!c.has(p)?`${t.section}/${p}`:void 0,c.has(p)?`${t.section}/${c.get(p)}`:void 0)})}function Eb(e,t,o,n,s,r){let i=t.card;for(let[a,l]of Object.entries(i.zones)){let c=tn(i.template,a);if(c===i.template)continue;let d=Object.entries(t.slots??{}).filter(([,g])=>g.template===c).map(([g])=>g),p=Math.min(...d.map(g=>e.indexOf(`<mw-slotset n="${g}">`)).filter(g=>g>=0));if(!Number.isFinite(p))continue;let u=[...e.slice(0,p).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(g=>g[3].split(/\s+/).includes(l)),h=u[u.length-1];if(!h||h[0].includes("data-mw-canvas")||h[0].includes("data-mw-card"))continue;let m=o.zones?.[a],f=Ec(t,c);if(m&&f){let g=new Map,v=[],y=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,($,N,I)=>d.includes(N)&&!g.has(N)?(g.set(N,I),`{{slot:${N}}}`):(v.push($),`<mw-hold i="${v.length-1}"></mw-hold>`)),w=y.indexOf(h[0]),b=$b(y,w,h[1]),k=$c(y.slice(w,b),{...t,card:f},{[a]:m},n,($,N,I)=>{let G=g.get(I)??"",Z=new Map;for(let q of G.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))Z.set(q[1],q[2]);let me=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(G)?.[1],Pe=me?JSON.parse(me):{},we=$,T=An(N,we),B=Us(Z.get(kc(we))??($.block?s($.block):void 0)??"",T,$.id);return typeof $.entry!="string"?Gs(B,$.entry,q=>Pe[q]??""):xc(B,$.settings)});e=(y.slice(0,w)+k+y.slice(b)).replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,($,N)=>v[Number(N)])}else if(n&&br(t.id)){for(let v of d)r.set(v,a);let g=h.index;e=e.slice(0,g)+h[0].replace(/^<[a-zA-Z][\w-]*/,v=>`${v} data-mw-canvas="${t.section}/${a}" data-mw-canvas-pre`)+e.slice(g+h[0].length)}}return e}function $b(e,t,o){let n=new RegExp(`<(/?)${o}\\b[^>]*>`,"gi");n.lastIndex=t;let s=0;for(let r=n.exec(e);r;r=n.exec(e))if(s+=r[1]?-1:1,s===0)return r.index+r[0].length;throw new Error(`no close for <${o}>`)}function Lb(e,t,o){let n=t.card,s=Object.entries(t.slots??{}).filter(([,h])=>h.template===n.template).map(([h])=>h);if(!s.some(h=>e.includes(`<mw-slotset n="${h}">`)))return e;let r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(h,m)=>(r.push(h),s.includes(m)?`{{slot:${m}}}<mw-hold i="${r.length-1}"></mw-hold>`:`<mw-hold i="${r.length-1}"></mw-hold>`)),a=qr(i,t.id,[],n.openers),l=new Map(Object.entries(n.zones).map(([h,m])=>[m,h])),c=h=>{for(let m=h.length-1;m>=0;m--)for(let f of(/\sclass=(["'])([\s\S]*?)\1/.exec(h[m].open)?.[2]??"").split(/\s+/))if(l.has(f))return l.get(f)},d=new Map,p=(h,m)=>d.set(h,[...d.get(h)??[],m]);for(let h of s){let m=c(a.chains.get(h)??[]);m&&o.set(h,m)}for(let[h,m]of a.openers){let f=dn(m.html,t.id)[0],g=c([...m.chain,...f&&f.t==="el"?[f]:[]]);g&&p(m.open,`data-mw-piece="${t.section}/${g}/${h}" data-mw-kind="${h}"`)}for(let[h,m]of Object.entries(n.zones)){let f=Zr(dn(i,t.id),m);f&&p(f.open,`data-mw-canvas="${t.section}/${h}" data-mw-canvas-pre`)}let u=i;for(let[h,m]of d)u=u.replace(h,h.replace(/^<[a-zA-Z][\w-]*/,f=>`${f} ${m.join(" ")}`));return u.replace(/\{\{slot:[\w-]+\}\}/g,"").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(h,m)=>r[Number(m)])}function cm(e,t,o,n){if(!e.slots)return t;let s=ya(e,o),r=new Set;for(let[a,l]of Object.entries(s))for(let c of l.pieces)ke(c.id)||r.add(An(e.slots[a],c));for(let a of o.canvas?.pieces??[])a.block&&!a.hidden&&/^[\w-]+$/.test(a.block)&&r.add(a.block);let i=[...r].sort().map(n).filter(a=>a.trim());return i.length?[t,...i].join(`
`):t}function dm(e,t,o){let n={...e.fields};if(!e.slots)return n;let s=ya(e,t);for(let[r,i]of Object.entries(s))for(let a of i.pieces){if(ke(a.id))continue;let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[d,p]of Object.entries(o(An(e.slots[r],a))??{}))c?.hide?.includes(d)||(n[d]=c?.labels?.[d]?{...p,label:c.labels[d]}:p);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function pm(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var um=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function hm(e){let t=zn[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function Ab(e,t){let o=zn[e],n=um(t?.words?.trim()||o.label),s=t?.emoji?.trim(),r=t&&s&&di(s)?t.show:"words";if(r==="words"&&n===o.label)return hm(e);let i=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${um(s)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:r==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${i} class='${a}' data-mw-btn='${e}'>${l}${c}</${i}>`}function fm(e,t){if(!t)return e;for(let o of ci){let n=Ab(o,t[o]),s=hm(o);n!==s&&(e=Mb(e,s,n))}return e}function Mb(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var Tb=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function mm(e,t){return t==="all"?e:e.replace(Tb,(o,n)=>t.has(n)?o:"")}function gm(e,t,o,n={}){let s={};for(let y of Je){let w=e.parts[y].part,b=t.parts[w];if(!b)throw new Error(`Preview data for ${w} is not loaded`);if(b.manifest.section!==y)throw new Error(`${w} is a ${b.manifest.section} part, not ${y}`);s[y]=b}let r=e.layout?.page,i=vd(r);i&&(s.header={...s.header,manifest:va(s.header.manifest,r)});let a=Object.fromEntries(Je.map(y=>{let w=s[y];return[y,{manifest:w.manifest,css:cm(w.manifest,w.css,Es(e,y),b=>w.blocks[b]?.css??t.blocks?.[b]?.css??"")}]})),l=Kf(e,a,{...t.base,wrapper:""}),c=y=>s[y].pages[o],d={...t.page.cores,"core-CSS":`<style>
${l.css}
</style>`};if(n.markPieces){let y=w=>`<mw-mark data-k="${w}" style="display:block;height:0;margin:0"></mw-mark>`;d["core-BOARD_HEADER"]=`${y("ad")}${d["core-BOARD_HEADER"]??""}${y("adend")}`,d["core-COPYRIGHT"]!==void 0&&(d["core-COPYRIGHT"]=`${y("cr")}${d["core-COPYRIGHT"]}${y("crend")}`)}let p=Jf(e.layout),u={};for(let y of["header","navigation"]){let w=Je.find(N=>s[N].manifest.slot===y),b=w?c(w)?.wrapper:void 0,k=b!==void 0&&w==="header"?b+i:b;if(!w||!k)continue;let $=s[w];u[y]=lm(k,"wrapper",$.manifest,Es(e,w),N=>t.page.blocks?.[N]??$.blocks[N]?.html??t.blocks?.[N]?.html??"",n.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=wc(u,p),m=y=>h[y]!==void 0?Ln(h[y],e,d):"",f=Je.map(y=>{let w=c(y)?.crumbs;return w?Ln(w,e,d):""}).join(""),g=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(y,w,b)=>{let k=c(w),$=k?.regions[Number(b)];if($===void 0)throw new Error(`${s[w].manifest.id} has no region ${b} on the ${o} page`);let N=w,I=Lc($,s[N].manifest,Es(e,N),n.markPieces,G=>t.blocks?.[G]?.html);return Ln(wc({r:I},p).r,e,k.values)}),v=Ln(t.page.shell,e,{...l.raw,...d,"core-BOARD":g,...Xf(e,s.navigation.manifest,{header:m("header"),navigation:m("navigation"),crumbs:f},n.markPieces),"license-comment":""});return v=mm(v,n.inspect?"all":xf(e)),e.tokens.menuIcons||(v=ff(v)),v=fm(v,e.tokens.buttons),n.theme&&(v=v.replace("<html",`<html data-theme="${n.theme}"${n.extra?` data-mw-theme="x${n.extra}"`:""}`)),{html:v,issues:l.issues}}var bm="A-Za-z0-9_-",Ac=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,xa=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function wm(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function vm(e,t=Math.random){let o=new Set;for(let u of e.matchAll(Ac))for(let h of u[3].split(/\s+/))h&&o.add(h);let n=new Set,s=[];for(let u of e.matchAll(xa)){wm(u[2],h=>(n.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))s.push(h[1])}let r=e.replace(xa,"").replace(Ac," "),i=u=>new RegExp(`(^|[^${bm}])${u.replace(/[-]/g,"\\-")}($|[^${bm}])`).test(r),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||s.some(m=>u.includes(m))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(u,h),a[h]=u}let d=u=>l.get(u)??u;return{html:e.replace(Ac,(u,h,m,f)=>`${h}${m}${f.split(/(\s+)/).map(d).join("")}${m}`).replace(xa,(u,h,m,f)=>h+wm(m,d)+f),map:a}}function ym(e){return e.replace(xa,(t,o,n,s)=>{let r=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return o+r.replace(/\n\s*\n+/g,`
`).trim()+s})}var Ob={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Rb=["wrapper","profile","memberlist_row","mini_profile","post_row"],go="Can't go here.";function ka(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function Mc(e,t){if(e.fields&&!Rb.includes(t))return`${go} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${go} This piece only works in the page frame.`;let o=e.fits.find(s=>s!==t)??e.fits[0],n=o?Ob[o]:void 0;return n?`${go} This piece shows ${n}.`:`${go} This spot does not take this piece.`}var Jr=class extends Error{},fe=e=>{throw new Jr(e)},_b=(e,t)=>o=>{if(!o||!ki(o.slot))return!1;let n=e.parts[o.section]?.part;return!!n&&(!!e.layout?.canvases?.[`${n}/${o.slot}`]||!!t.canvases?.[`${n}/${o.slot}`])},rt=e=>e==="navigation"?"menu bar":e==="header"?"header":e==="postRow"?"post":"card",Pb=19,Ib=.25,zb=4,Fb=e=>Jd(et(e))/et(e);function bo(e,t,o=$t){let n=e.parts[t]?.card,s=o===$t?"wrapper":n?tn(n,o):void 0;return Object.entries(e.parts[t]?.slots??{}).filter(([r,i])=>i.template===s&&!/^box-/.test(r)&&!i.list)}function Zo(e,t,o){return Ee(o)&&e.parts[t]?.slots[o.id]?"panel":e.parts[t]?.openers?.includes(o.id)&&(typeof o.entry=="string"?o.entry:o.entry.kind)===o.id?"menu":null}var Nb=(e,t,o=$t)=>o===$t?Object.entries(e.parts[t]?.slots??{}).filter(([n,s])=>s.template==="wrapper"&&!/^box-/.test(n)):bo(e,t,o);function Rc(e,t,o,n,s=$t){let r=e.parts[t]?.part;if(!r)return fe("There is no part here");let i=`${r}/${s}`,a=e.layout?.canvases?.[i];!a&&s!==$t&&Po(e.layout?.canvases,r).some(c=>gn(c,s))&&fe(`The ${rt(t)} has no ${Ro[s]?.toLowerCase()??"such zone"}`);let l=a??(s===$t?Db(e,t,r,i,o,n):Bb(e,t,r,s,o,n));return{key:i,part:r,section:t,zone:s,canvas:structuredClone(l)}}var Pt=(e,t,o,n)=>Rc(e,t.section,o,n,t.slot);function Bb(e,t,o,n,s,r){let i=Kt.filter(d=>s.canvases?.[`${o}/${d}`]&&gn(d,n));if(!i.length||!s.parts[o]?.card)return fe(`This ${rt(t)} can't be placed freely yet`);if(!i.includes(n))return fe(`The ${rt(t)} has no such zone`);let a=Object.fromEntries(i.map(d=>[d,structuredClone(s.canvases[`${o}/${d}`])]));for(let d of r?.cells??[]){let p=a[n],u=p.pieces.find(m=>m.id===d.id),h=kt({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},et(p));u&&(u.frame={...h,..._o(u)?{h:u.frame.h}:{}})}let l=d=>i.find(p=>a[p].pieces.some(u=>u.id===d)),c=Object.fromEntries(i.map(d=>[d,[]]));for(let[d,p]of bo(s,o,n)){let u=no(e,t,p,d).pieces,h=u.map(m=>l(m.id)).find(Boolean)??p.default.map(l).find(Boolean)??i[0];for(let m of u){if(ke(m.id)||i.some(y=>c[y].some(w=>w.id===m.id)))continue;let f=l(m.id)??h,g=a[f].pieces.find(y=>y.id===m.id),v=Math.max(0,...a[f].pieces.map(y=>Nt(y.frame)),...c[f].map(y=>Nt(y.frame)));c[f].push({id:m.id,entry:structuredClone(m.entry),frame:g?{...g.frame}:kt({x:0,y:v,w:12,h:4},et(a[f])),...g?.ratio?{ratio:g.ratio}:{},...m.block?{block:m.block}:{},...m.settings?{settings:structuredClone(m.settings)}:{},...m.hidden?{hidden:!0}:{},...m.phone?{phone:{...m.phone}}:{},...m.layer?{layer:m.layer}:{}})}}for(let d of i)for(let p of a[d].pieces)Zo(s,o,p)&&!c[d].some(u=>u.id===p.id)&&c[d].push(structuredClone(p));for(let[d]of bo(s,o,n))delete e.layout?.boxes[Dt(o,d)];e.layout??={boxes:{}},e.layout.canvases??={};for(let d of i)d!==n&&(e.layout.canvases[`${o}/${d}`]={pieces:c[d],...a[d].cols?{cols:a[d].cols}:{}});return{pieces:c[n],...a[n].cols?{cols:a[n].cols}:{}}}function Db(e,t,o,n,s,r){let i=s.canvases?.[n];if(!i)return fe(`This ${rt(t)} can't be placed freely yet`);let a=structuredClone(i);for(let p of r?.cells??[]){let u=a.pieces.find(m=>m.id===p.id),h=kt({x:p.cell.c-1,y:p.cell.r-1,w:p.cell.w,h:p.cell.h},et(a));u?u.frame=h:a.pieces.push({id:p.id,entry:p.id,frame:h})}let l=new Map(a.pieces.map(p=>[p.id,p])),c=[],d=Math.max(0,...a.pieces.map(p=>Nt(p.frame)));for(let[p,u]of bo(s,o))for(let h of no(e,t,u,p).pieces){if(ke(h.id)||c.some(g=>g.id===h.id))continue;let m=l.get(h.id),f=m?{...m.frame}:{x:0,y:d,w:12,h:4};m||(d+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:f,...m?.ratio?{ratio:m.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:m?.who?{who:m.who}:{}})}for(let p of a.pieces)Zo(s,o,p)&&!c.some(u=>u.id===p.id)&&c.push(structuredClone(p));for(let[p]of bo(s,o))delete e.layout?.boxes[Dt(o,p)];return{pieces:c,...a.cols?{cols:a.cols}:{}}}function xm(e,t,o){let n=e.layout?.canvases?.[t];n&&(n.pieces=n.pieces.filter(s=>s.id!==o))}function ht(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function to(e,t){return e.canvas.pieces.find(o=>o.id===t)??fe("That piece is gone")}function Hb(e,t,o,n=$t){if(Zo(e,t,o))return null;let s=Nb(e,t,n).map(([,r])=>vr(e,r,o));return s.includes(null)?null:s[0]??"does not take it"}var Oc=(e,t,o)=>e.ratio?Math.max(1,Math.round(t*Fb(o)/e.ratio/fn)):void 0;function km(e,t,o,n){let s=to(e,t),r=Ee(s)?mn(e.canvas,t):[],i=s.frame;s.frame=kt({...i,x:o,y:n},et(e.canvas)),r.length||(s.frame=yl(e.canvas,s.id,s.frame,_o(s)).frame);let a=s.frame.x-i.x,l=s.frame.y-i.y;for(let d of r){let p=to(e,d);p.frame=kt({...p.frame,x:p.frame.x+a,y:p.frame.y+l},et(e.canvas))}let c=e.canvas.pieces.filter(d=>d!==s&&!d.hidden&&!r.includes(d.id)&&Ee(d)===Ee(s)&&en(d,s)&&Ca(d.frame,s.frame)).map(Bt);c.length&&Math.max(...c)>=Bt(s)&&(s.layer=gr(s,Math.max(...c)+1),(s.layer===0||Ee(s)&&s.layer===-1)&&delete s.layer)}var Cm=e=>new Set(e.canvas.pieces.map(t=>t.id));function Sa(e,t){let o=Cm(e);if(He(t)){if(!o.has(t))return t;for(let n=2;n<=Pb;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return fe(`The ${rt(e.section)} has this piece as many times as it can`)}for(let n=1;n<=ys;n++)if(!o.has(`c${n}`))return`c${n}`;return fe(`The ${rt(e.section)} holds as many pieces as it can`)}function Tc(e,t,o,n){n.kind!=="cell"&&fe(`Drop it on the ${rt(e.section)} where it shows`);let s=Hb(t,e.part,o,e.zone);s&&fe(`The ${rt(e.section)} ${s}`),e.canvas.pieces.length>=ys&&fe(`The ${rt(e.section)} holds as many pieces as it can`),_o(o)&&(e.zone==="top"||e.zone==="bottom")&&fe(`The ${Ro[e.zone].toLowerCase()} is for short pieces. Put this in a column.`);let r=n.cell;o.frame=kt({x:r.c-1,y:r.r-1,w:r.w,h:Oc(o,r.w,e.canvas)??r.h},et(e.canvas)),o.frame=yl(e.canvas,o.id,o.frame,_o(o)).frame,o.layer=gr(o,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!Ee(i)&&en(i,o)&&Ca(i.frame,o.frame)).map(Bt))+1),(o.layer===0||Ee(o)&&o.layer===-1)&&delete o.layer,e.canvas.pieces.push(o)}var Ca=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function Vb(e,t){for(let[o,n]of Object.entries(e.parts))if(n)for(let s of[$t,...Kt]){let r=`${n.part}/${s}`,i=e.layout?.canvases?.[r]?.pieces.find(a=>a.id===`el:${t}`);if(i)return{section:o,key:r,piece:i}}return null}function jb(e,t,o,n,s=$t){let r=bo(t,n,s),i=t.elements?.[o.replace(/~\d{1,2}@/,"@")];if(r.some(([c])=>i?.inner?.includes(`${n}/${c}`)))return"That spot is inside it";let a=r.map(([c,d])=>xr(e,t,o,n,c,d));if(a.includes(null))return null;let l=a[0]??"";return l.startsWith("stays in")?"It stays with the rest of its template":l.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function Wb(e,t){let o=kr(e,t);if(!o||!e.layout)return;let n=e.layout.boxes[o.key];n.pieces=n.pieces.filter(s=>s.id!==`el:${t}`),o.key.startsWith("el:")&&!n.pieces.length&&delete e.layout.boxes[o.key]}function Em(e,t,o,n,s){let r=_b(e,o),i="piece"in t?t.piece:void 0,a="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let l=Vb(e,t.el);if(t.t==="dropEl"&&r(t.target.slot)){t.target.kind!=="cell"&&fe(`Drop it on the ${rt(t.target.slot.section)} where it shows`);let c=t.target,d=Pt(e,c.slot,o,c.fine);if(l&&l.key===d.key)return km(d,`el:${t.el}`,c.cell.c-1,c.cell.r-1),ht(e,d),!0;o.elements||fe("This library cannot move elements");let p=jb(e,o,t.el,d.part,d.zone);p&&fe(p),d.canvas.pieces.length>=ys&&fe(`The ${rt(d.section)} holds as many pieces as it can`),l&&xm(e,l.key,`el:${t.el}`),Wb(e,t.el);let u={id:`el:${t.el}`,entry:Hn,frame:kt({x:c.cell.c-1,y:c.cell.r-1,w:c.cell.w,h:c.cell.h},et(d.canvas))};return u.layer=gr(u,Math.max(-1,...d.canvas.pieces.filter(h=>!h.hidden&&!Ee(h)&&Ca(h.frame,u.frame)).map(Bt))+1),u.layer===0&&delete u.layer,d.canvas.pieces.push(u),ht(e,d),!0}return l?t.t==="dropEl"?(xm(e,l.key,`el:${t.el}`),!1):((t.t==="hideEl"?l.piece.hidden:!l.piece.hidden)&&fe(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?l.piece.hidden=!0:delete l.piece.hidden,!0):!1}if(!r(i)&&!r(a?.slot)&&!(t.t==="reset"&&r(t.slot))&&t.t!=="fit"&&t.t!=="zone")return!1;switch(t.t){case"drop":{if(r(i)&&r(a.slot)){a.kind!=="cell"&&fe(`Drop it on the ${rt(a.slot.section)} where it shows`);let d=a;if(i.section!==a.slot.section||i.slot!==a.slot.slot){let u=Pt(e,i,o),h=to(u,i.id),m=i.section===a.slot.section&&gn(i.slot,a.slot.slot);Zo(o,u.part,h)&&!m&&fe(`This ${Zo(o,u.part,h)} belongs to the ${rt(u.section)}`);let f=Pt(e,a.slot,o,d.fine),g=Cm(f).has(h.id)?Sa(f,h.entry):h.id,v=typeof h.entry=="string"?h.entry:h.entry.kind,y=bo(o,f.part,f.zone).some(([,I])=>I.blocks[v]),w=bo(o,u.part,u.zone).find(([,I])=>I.blocks[v])?.[1],b=h.block??(y?void 0:w?.blocks[v]),k=bo(o,f.part,f.zone)[0]?.[1].template,$=w?.template;b&&k&&$&&k!==$&&!ke(h.id)&&!xi(o.scope??{},b,k,[$])&&fe(go);let N={...structuredClone(h),id:g,...b?{block:b}:{}};return delete N.layer,delete N.phone,u.canvas.pieces=u.canvas.pieces.filter(I=>I!==h),Tc(f,o,N,a),ht(e,u),ht(e,f),!0}let p=Pt(e,i,o,d.fine);return km(p,i.id,d.cell.c-1,d.cell.r-1),ht(e,p),!0}if(r(a.slot)){let d=s(t.piece);d||fe("That piece is gone");let p=Pt(e,a.slot,o,a.kind==="cell"?a.fine:void 0),u=typeof d.entry=="string"?d.entry:d.entry.kind,h=o.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],m=bo(o,p.part,p.zone).some(([,v])=>v.blocks[u]),f=d.block??(m?void 0:h?.blocks[u]),g={id:Sa(p,d.entry),entry:structuredClone(d.entry),frame:{x:0,y:0,w:1,h:1},...f?{block:f}:{},...d.settings?{settings:structuredClone(d.settings)}:{},...h?.who?{who:h.who}:{}};return Tc(p,o,g,a),ht(e,p),n({t:"remove",piece:t.piece}),!0}let l=Pt(e,i,o),c=to(l,i.id);return ke(c.id)?(l.canvas.pieces=l.canvas.pieces.filter(d=>d!==c),ht(e,l),n({t:"dropEl",el:c.id.slice(3),target:a}),!0):(Zo(o,l.part,c)&&fe(`This ${Zo(o,l.part,c)} belongs to the ${rt(l.section)}`),l.canvas.pieces=l.canvas.pieces.filter(d=>d!==c),ht(e,l),n({t:"add",entry:c.entry,...c.block?{block:c.block}:{},target:a}),!0)}case"add":{let l=Pt(e,t.target.slot,o,t.target.kind==="cell"?t.target.fine:void 0),c=structuredClone(t.entry),d=typeof c=="string"?c:c.kind,p=Dn[d],u=o.scope?.[t.block??""]?.who;return Tc(l,o,{id:Sa(l,c),entry:c,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...p?{ratio:p.ratio}:{},...u?{who:u}:{}},t.target),ht(e,l),!0}case"resize":{let l=Pt(e,t.piece,o,t.fine),c=to(l,t.piece.id),d=t.c??c.frame.x+1,p=t.r??c.frame.y+1,u=kt({x:d-1,y:p-1,w:t.w,h:t.h},et(l.canvas)),h=Oc(c,u.w,l.canvas);if(h&&(u=kt({...u,h},et(l.canvas))),Ee(c)){let m=mn(l.canvas,c.id).map(f=>to(l,f).frame);if(m.length&&!m.every(f=>gl(f,u))){let f=Math.min(u.x,...m.map(w=>w.x)),g=Math.min(u.y,...m.map(w=>w.y)),v=Math.max(u.x+u.w,...m.map(w=>w.x+w.w)),y=Math.max(u.y+u.h,...m.map(w=>w.y+w.h));u=kt({x:f,y:g,w:v-f,h:y-g},et(l.canvas))}}return c.frame=u,ht(e,l),!0}case"fit":{let l=e.parts[t.section]?.part;if(!l)return!0;for(let c of[$t,...Kt]){if(!e.layout?.canvases?.[`${l}/${c}`])continue;let d=Rc(e,t.section,o,void 0,c),p=d.canvas.pieces;for(let{id:u,h}of t.sizes){let m=p.find(g=>g.id===u);if(!m||_o(m)||!Number.isInteger(h)||h<=m.frame.h)continue;let f=m.frame;p=p.map(g=>g===m?{...g,frame:kt({...f,h},et(d.canvas))}:g),p=bl(p,u,f)}d.canvas.pieces=p.map(u=>({...u,frame:kt(u.frame,et(d.canvas))})),ht(e,d)}return!0}case"who":{let l=Pt(e,t.piece,o),c=to(l,t.piece.id);return Ee(c)&&fe("A panel shows to everyone"),(c.who??null)===t.who&&fe("It shows to them already"),t.who?c.who=t.who:delete c.who,ht(e,l),!0}case"ratio":{let l=Pt(e,t.piece,o),c=to(l,t.piece.id);Ee(c)&&fe("A panel takes its shape from its frame");let d=c.frame;t.ratio===null?delete c.ratio:t.ratio>=Ib&&t.ratio<=zb?c.ratio=t.ratio:fe("That shape is too narrow or too wide");let p=Oc(c,d.w,l.canvas);return p&&(c.frame=kt({...d,h:p},et(l.canvas)),l.canvas.pieces=bl(l.canvas.pieces,c.id,d).map(u=>({...u,frame:kt(u.frame,et(l.canvas))}))),ht(e,l),!0}case"remove":{let l=Pt(e,t.piece,o),c=to(l,t.piece.id);return c.id==="post"&&l.zone!==$t&&fe("Jcink needs the post text on every post, so it stays"),ke(c.id)||Zo(o,l.part,c)==="menu"?c.hidden=!0:l.canvas.pieces=l.canvas.pieces.filter(d=>d!==c),Ee(c)||(l.canvas.pieces=Cp(l.canvas.pieces,c)),ht(e,l),!0}case"hide":case"show":{let l=Pt(e,t.piece,o),c=to(l,t.piece.id);return t.t==="hide"?c.hidden=!0:delete c.hidden,ht(e,l),!0}case"layer":{let l=Pt(e,t.piece,o),c=to(l,t.piece.id),d=l.canvas.pieces.filter(g=>g!==c&&!g.hidden&&Ee(g)===Ee(c)).map(Bt),p=Bt(c),u=l.canvas.pieces.filter(g=>g!==c&&!g.hidden&&Ee(g)===Ee(c)&&en(g,c)&&Ca(g.frame,c.frame)).map(Bt),h=u.filter(g=>g>=p),m=u.filter(g=>g<=p);t.to==="forward"&&!h.length&&fe("Nothing it overlaps is in front of it"),t.to==="backward"&&!m.length&&fe("Nothing it overlaps is behind it");let f=t.to==="front"?Math.max(p,...d)+1:t.to==="back"?Math.min(p,...d)-1:t.to==="forward"?Math.min(...h)+1:Math.max(...m)-1;return c.layer=gr(c,Math.max(-uo,Math.min(uo,f))),ht(e,l),!0}case"copy":{let l=Pt(e,t.piece,o),c=to(l,t.piece.id);Zo(o,l.part,c)&&fe(`This ${Zo(o,l.part,c)} belongs to the ${rt(l.section)}, so it can't be copied`);let d=Sa(l,c.entry);return l.canvas.pieces.push({...structuredClone(c),id:d,frame:kt({...c.frame,x:c.frame.x+2,y:c.frame.y+2},et(l.canvas))}),ht(e,l),!0}case"settings":{let l=Pt(e,t.piece,o),c=to(l,t.piece.id);He(c.entry)||fe("Edit this piece's words instead");let d=t.settings;if(!d||!d.hide?.length&&!(d.labels&&Object.keys(d.labels).length))delete c.settings;else{d.hide&&!d.hide.every(u=>/^\w+$/.test(u))&&fe("Unknown fact"),d.labels&&!Object.entries(d.labels).every(([u,h])=>/^\w+$/.test(u)&&po(h))&&fe("A label needs 1 to 40 characters, with no < or >");let p={};d.hide?.length&&(p.hide=[...d.hide]),d.labels&&Object.keys(d.labels).length&&(p.labels={...d.labels}),c.settings=p}return ht(e,l),!0}case"phoneHide":{let l=Pt(e,t.piece,o),c=to(l,t.piece.id);return t.hide?c.phone={...c.phone,hide:!0}:c.phone&&(delete c.phone.hide,Object.keys(c.phone).length||delete c.phone),ht(e,l),!0}case"zone":return Ub(e,t.section,t.op,o),!0;case"reset":{let l=e.parts[t.slot.section]?.part;if(l)for(let c of[$t,...Kt])delete e.layout?.canvases?.[`${l}/${c}`];return e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return fe("It places its pieces freely already")}}var Sm=5;function Ub(e,t,o,n){let s=e.parts[t]?.part;if(!s||!n.parts[s]?.card)return fe(`This ${rt(t)} has no zones`);if(!Po(e.layout?.canvases,s).some(d=>d!=="mini")){let d=Kt.find(p=>p!=="mini"&&n.canvases?.[`${s}/${p}`]);if(!d)return fe(`This ${rt(t)} can't be placed freely yet`);ht(e,Rc(e,t,n,void 0,d))}let r=e.layout.canvases,i=d=>`${s}/${d}`,a=oo.filter(d=>r[i(d)]),l=Ci(r,s),c=(d,p)=>d.forEach((u,h)=>r[i(u)]=Mp(r[i(u)],p[h]));switch(o.op){case"addColumn":{if(a.length>=oo.length)return fe(`A ${rt(t)} has at most ${oo.length} columns`);let d=l.indexOf(Math.max(...l)),p=Math.floor(l[d]/2);if(p<Oo)return fe("No column is wide enough to share");let u=oo.filter(v=>!r[i(v)]),h=a[a.length-1],m=u.find(v=>!h||v>h)??u[0];r[i(m)]={pieces:[],height:Sm};let f=oo.filter(v=>r[i(v)]),g=f.map(v=>v===m?p:v===a[d]?l[d]-p:l[a.indexOf(v)]);c(f,g);return}case"removeColumn":{let d=a.indexOf(o.zone);if(d<0)return fe("That column is gone");if(a.length===1)return fe(`A ${rt(t)} needs at least one column`);let p=a[d>0?d-1:1],u=r[i(a[d])],h=r[i(p)];if(u.pieces.some(v=>h.pieces.some(y=>y.id===v.id)))return fe("The column beside it holds the same piece");let m=Math.max(0,...h.pieces.map(v=>Nt(v.frame))),f=Math.min(...u.pieces.map(v=>v.frame.y),1/0);h.pieces=[...h.pieces,...u.pieces.map(v=>({...v,frame:{...v.frame,y:v.frame.y-(Number.isFinite(f)?f:0)+m}}))],delete r[i(a[d])];let g=a.filter((v,y)=>y!==d);c(g,g.map(v=>l[a.indexOf(v)]+(v===p?l[d]:0)));return}case"width":{let d=a.indexOf(o.zone);if(d<0)return fe("That column is gone");if(a.length===1)return fe(`One column fills the ${rt(t)}`);let p=Math.round(o.cols)-l[d],u=d<a.length-1?vl(l,d,p):vl(l,d-1,-p);if(u.every((h,m)=>h===l[m]))return fe(`Each column is at least ${Oo} of ${ks} wide`);c(a,u);return}case"bar":{let d=i(o.bar);if(o.show){if(r[d])return fe("It shows already");r[d]={pieces:[],height:Sm};return}let p=r[d];if(!p)return fe("It is hidden already");if(p.pieces.some(u=>!u.hidden))return fe(`Move its pieces out first: only an empty ${Ro[o.bar].toLowerCase()} can be hidden`);delete r[d];return}}}var $a=class extends Error{},he=e=>{throw new $a(e)};function lt(e){let t=e.entry;return typeof t=="string"?Xt[t]??fi[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function Fc(e,t,o){let n=structuredClone(e),s=[],r=new Set;try{Ea(n,t,fo(n,o),s,r)}catch(a){if(a instanceof $a||a instanceof Jr||Pp(a))return{ok:!1,reason:a.message};throw a}let i=_i(n,o,r);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:n,notes:s}}function $m(e,t,o){let n=/^slot:([^/]+)\/([\w-]+)$/.exec(o);if(!n)return null;let s=t.parts[n[1]]?.section;return s&&e.parts[s]?.part===n[1]?{section:s,slot:n[2]}:null}function _c(e,t,o){let n=o(e.layout?.boxes[t]?.pieces??[]);wr(e,t,n.length?{pieces:n}:null)}function wt(e,t,o,n){let s=e.parts[t.section],r=s&&o.parts[s.part]?.slots[t.slot];if(!s||!r)return he(`There is no spot "${t.slot}" here`);let i=zo(t.section,r.template);return n.add(i),{spec:e,ref:t,pick:s,def:r,a:structuredClone(no(e,t.section,r,t.slot)),component:i,lib:o}}function vt(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,s)=>bn(n.cell,s.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;wr(e.spec,Dt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Fo(e.def))?null:t)}function Ic(e){e.a.grid||(e.a.lined&&he("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=yr(e.a,e.def))}function Tm(e,t){let o=e.a.grid;if(!(!t||!o||o.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=Ge||he("That place is outside the grid");for(let n of e.a.pieces){let s=t.cells.find(a=>a.id===n.id)?.cell;if(!n.cell||!s)continue;let r=Math.round(s.r),i=Math.round(s.h);r>=1&&i>=1&&r+i-1<=Ge||he("That place is outside the grid"),n.cell={...n.cell,r,h:i}}e.a.grid={...o,rows:t.rows,fine:!0}}}var Om=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),zc=(e,t)=>e.section===t.section&&e.slot===t.slot;function Ao(e,t){let o=e.a.pieces.findIndex(s=>s.id===t);if(o<0)return he("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function Lm(e){return e.filter(o=>!o.hidden&&!o.phone?.hide).map((o,n)=>({p:o,k:o.phone?.order??n,i:n})).sort((o,n)=>o.k-n.k||o.i-n.i).map(o=>o.p)}function Am(e,t){let o=t.every((n,s)=>n===e.filter(r=>!r.hidden&&!r.phone?.hide)[s]);for(let n=0;n<e.length;n++){let s=e[n],r=t.indexOf(s),i={...s.phone?.hide?{hide:!0}:{},...!o&&r>=0?{order:r}:{}},a={...s};i.hide||i.order!==void 0?a.phone=i:delete a.phone,e[n]=a;let l=t.indexOf(s);l>=0&&(t[l]=a)}}function Mm(e,t){let o=Ao(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:s,layer:r,phone:i,...a}=o.piece;return i?.hide?{...a,phone:{hide:!0}}:a}function Pc(e,t,o){e.a.pieces.some(a=>a.id===t.id)&&he(`${lt(t)} is already in this spot`);let n=ke(t.id)?Gb(e,t.id.slice(3)):Zb(e.lib,e.def,t);if(n&&he(n),o.kind==="insert"){e.a.grid&&he("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(d=>!d.hidden),l=Math.max(0,Math.min(a.length,Math.round(o.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}Ic(e),Tm(e,o.fine);let s=wi(o.cell,e.a.grid.cols),r=o.cell;if(!s||s.c!==r.c||s.w!==r.w||s.r!==r.r||s.h!==r.h||s.r+s.h-1>Ge)return he("That place is outside the grid");let i=_m(e.a.pieces,s);e.a.pieces.push({...t,cell:s,...i?{layer:i}:{}})}function Gb(e,t){let o=xr(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return o?o.startsWith("cannot go in")?Mc({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):o.startsWith("stays in")?`${go} It stays with the rest of its template.`:o==="cannot move inside itself"?`${go} That spot is inside it.`:o.startsWith("is read by a script")?`${go} The skin's script looks for it where it is.`:`${go} This part stays where it is.`:null}function Zb(e,t,o){if(!vr(e,t,o))return null;let n=ho(t,o),s=n?e.scope?.[n]:void 0;return s?Mc(ka(s),t.template):`${go} This spot does not take ${lt(o)}.`}function Rm(e,t){return(Ht(e.spec,e.lib).get(e.component)??[]).flatMap(n=>n.arrangement.pieces.filter(s=>!(t&&zc(n,t.slot)&&s.id===t.id)))}function qb(e,t,o,n,s){let r=dt(e.entry),i=ho(t.def,e),{block:a,...l}=e,c=o.def.blocks[r]?l:{...l,...i?{block:i}:{}};ho(o.def,c)!==i&&c.settings&&(delete c.settings,s.push(`${lt(c)} takes this spot's look, so its settings start fresh`));let d=Rm(o,{slot:n,id:n.id});if(d.some(p=>p.id===c.id)){let p=He(c.entry)?Oi(d,r):Ti(d);if(!p)return he(`This part of the skin has ${lt(c)} as many times as it can`);c.id=p}return c}function Xb(e,t){let o=e.grid.cols,n=e.pieces.filter(r=>!r.hidden&&r.cell).map(r=>r.cell),s={...t,c:t.c+t.w};return s.c+s.w-1<=o&&!n.some(r=>Nn(r,s))?s:{...t,r:Math.min(Ge-t.h+1,Om(e.pieces)+1)}}function _m(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&Nn(n.cell,t));return o.length?Math.min(uo,Math.max(...o.map(n=>n.layer??0))+1):0}function Kb(e,t,o,n,s){let r=Math.floor(t/e),i=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-i+1:r,d={c:i,w:c,r:o,h:1};return n&&(d.x=n),s&&(d.y=s),i+=c,d})}function Ea(e,t,o,n,s){if(!Em(e,t,o,i=>Ea(e,i,o,n,s),i=>{let a=e.parts[i.section],l=a&&o.parts[a.part]?.slots[i.slot];return l?no(e,i.section,l,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return he("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return he("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return _p(e,t,o,n);case"drop":{let i=wt(e,t.piece,o,s),a=zc(t.piece,t.target.slot),l=a?i:wt(e,t.target.slot,o,s),c=Mm(i,t.piece.id),d=a||ke(c.id)?c:qb(c,i,l,t.piece,n);Pc(l,d,t.target),vt(i),a||vt(l);return}case"add":{let i=wt(e,t.target.slot,o,s),a=structuredClone(t.entry);He(a)||(a.kind==="link"?po(a.label)&&bs(a.href):a.kind==="fact"?po(a.label)&&Number.isInteger(a.field)&&a.field>0:ws(a.text))||he("That piece needs its words checked");let l=Ht(e,o).get(i.component)??[],c=dt(a),{kept:d,drawn:p}=xl(e,l),u=[...$s(d),...p.map(g=>({id:g,entry:g}))],h=He(a)?Oi(u,c):Ti(u);if(!h)return he(`This part of the skin has ${lt({entry:a})} as many times as it can`);let m=i.def.blocks[c]?void 0:t.block??l.map(g=>g.def.blocks[c]).find(g=>g);Pc(i,{id:h,entry:a,...m?{block:m}:{}},t.target),vt(i);return}case"copy":{let i=wt(e,t.piece,o,s),a=Ao(i,t.piece.id);a.list!=="pieces"&&he("Show it first");let l=ho(i.def,a.piece);l&&o.scope?.[l]?.copyable===!1&&he(`${lt(a.piece)} holds a spot of its own, so it can't be copied`);let c=Rm(i),d=He(a.piece.entry)?Oi(c,dt(a.piece.entry)):Ti(c);if(!d)return he(`This part of the skin has ${lt(a.piece)} as many times as it can`);let{cell:p,layer:u,hidden:h,...m}=structuredClone(a.piece),f={...m,id:d};if(i.a.grid&&p){let g=Xb(i.a,p),v=_m(i.a.pieces,g);i.a.pieces.push({...f,cell:g,...v?{layer:v}:{}})}else i.a.pieces.splice(a.i+1,0,f);n.push(`${lt(f)} copied`),vt(i);return}case"resize":{let i=wt(e,t.piece,o,s);Ic(i),Tm(i,t.fine);let a=Ao(i,t.piece.id);a.list!=="pieces"&&he("Show it first");let l=a.piece.cell,c={...l,c:Math.round(t.c??l.c),r:Math.round(t.r??l.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&he("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>Ge)&&he("It does not fit there"),a.piece.cell=c,vt(i);return}case"align":{let i=wt(e,t.piece,o,s);Ic(i);let a=Ao(i,t.piece.id);a.list!=="pieces"&&he("Show it first");let l={...a.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let d=t[c];d===void 0?delete l[c]:xo.includes(d)?l[c]=d:he("Unknown line-up")}a.piece.cell=l,vt(i);return}case"remove":{let i=wt(e,t.piece,o,s);if(ke(t.piece.id)){let a=Ao(i,t.piece.id);i.a.pieces[a.i]={...a.piece,hidden:!0}}else Mm(i,t.piece.id);vt(i);return}case"dropEl":{if(!o.elements)return he("This library cannot move elements");let i=kr(e,t.el),a=i&&$m(e,o,i.key);if(a)return Ea(e,{t:"drop",piece:{...a,id:`el:${t.el}`},target:t.target},o,n,s);i&&_c(e,i.key,c=>c.filter(d=>d.id!==`el:${t.el}`));let l=wt(e,t.target.slot,o,s);Pc(l,{id:`el:${t.el}`,entry:Hn},t.target),vt(l);return}case"hideEl":case"showEl":{let i=kr(e,t.el),a=i&&$m(e,o,i.key);if(a)return Ea(e,{t:t.t==="hideEl"?"hide":"show",piece:{...a,id:`el:${t.el}`}},o,n,s);let l=`el:${t.el}`;if(t.t==="showEl"){if(!i)return he("It shows already");_c(e,i.key,d=>d.filter(p=>p.id!==l));return}if(i)return he("It is hidden already");if(!o.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return he("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return he("Hide the whole piece instead");_c(e,`el:${c}`,d=>[...d,{id:l,entry:Hn,hidden:!0}]);return}case"hide":case"show":{let i=wt(e,t.piece,o,s),a=Ao(i,t.piece.id);if(a.list==="held"==(t.t==="hide"))return he(t.t==="hide"?"It is hidden already":"It shows already");let l={...a.piece};t.t==="hide"?l.hidden=!0:(delete l.hidden,i.a.grid&&(!l.cell||l.cell.c+l.cell.w-1>i.a.grid.cols)&&(l.cell={c:1,w:i.a.grid.cols,r:Math.min(Ge,Om(i.a.pieces)+1),h:1})),i.a.pieces[a.i]=l,vt(i);return}case"layer":{let i=wt(e,t.piece,o,s);if(!i.a.grid)return he("Only pieces placed freely stack");let a=Ao(i,t.piece.id);a.list!=="pieces"&&he("Show it first");let l=a.piece.layer??0,c=i.a.pieces.filter(u=>u!==a.piece&&!u.hidden).map(u=>u.layer??0),d={front:Math.max(l,...c.map(u=>u+1)),back:Math.min(l,...c.map(u=>u-1)),forward:l+1,backward:l-1}[t.to],p=Math.max(-uo,Math.min(uo,d));if(p===l)return he(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");a.piece.layer=p,vt(i);return}case"phoneHide":{let i=wt(e,t.piece,o,s),a=Ao(i,t.piece.id);if(a.list==="held")return he("It is hidden everywhere already");if(!!a.piece.phone?.hide===t.hide)return he(t.hide?"It is hidden on phones already":"It shows on phones already");let l={...a.piece};t.hide?l.phone={hide:!0}:delete l.phone,i.a.pieces[a.i]=l,Am(i.a.pieces,Lm(i.a.pieces)),vt(i);return}case"phoneOrder":{let i=wt(e,t.piece,o,s),a=Ao(i,t.piece.id);if(a.list==="held"||a.piece.phone?.hide)return he("It does not show on phones");let l=Lm(i.a.pieces),c=l.indexOf(a.piece),d=t.dir==="up"?c-1:c+1;if(d<0||d>=l.length)return he(t.dir==="up"?"It is first on phones already":"It is last on phones already");[l[c],l[d]]=[l[d],l[c]],Am(i.a.pieces,l),vt(i);return}case"freeUp":{let i=wt(e,t.slot,o,s);if(i.a.grid)return he("This spot already places pieces freely");let{lined:a,...l}=i.a;i.a=yr(l,i.def),vt(i);return}case"lineUp":{let i=wt(e,t.slot,o,s);if(!i.a.grid&&i.a.lined)return he("This spot already keeps its pieces in a line");let a=({cell:c,layer:d,...p})=>p,l=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&l.sort((c,d)=>bn(c.cell,d.cell)),i.a={pieces:[...l.map(a),...i.a.pieces.filter(c=>c.hidden).map(a)],lined:!0},vt(i);return}case"finer":{let i=wt(e,t.slot,o,s);if(!i.a.grid)return he("Turn on Place freely first");if(i.a.grid.cols*2>Jo)return he("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let a of i.a.pieces)a.cell&&(a.cell={...a.cell,c:a.cell.c*2-1,w:a.cell.w*2});vt(i);return}case"split":{let i=wt(e,t.piece,o,s),a=Ao(i,t.piece.id);a.list!=="pieces"&&he("Show it first");let l=dt(a.piece.entry),c=pi[l];if(!c)return he(`${lt(a.piece)} does not split`);let d=Ht(e,o).get(i.component)??[],p=new Set($s(d).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!p.has(h));if(u.length||he("Nothing to split into here"),i.a.grid){let h=a.piece.cell;h.w<u.length&&he(`Make it at least ${u.length} columns wide first`);let m=Kb(u.length,h.w,h.r,"start").map(f=>({...f,c:f.c+h.c-1,h:h.h}));i.a.pieces.splice(a.i,1,...u.map((f,g)=>({id:f,entry:f,cell:m[g]})))}else i.a.pieces.splice(a.i,1,...u.map(h=>({id:h,entry:h})));vt(i);return}case"settings":{let i=wt(e,t.piece,o,s),a=Ao(i,t.piece.id);He(a.piece.entry)||he("Edit this piece's words instead");let l=t.settings;if(!l||!l.hide?.length&&!(l.labels&&Object.keys(l.labels).length))delete a.piece.settings;else{l.hide&&!l.hide.every(d=>/^\w+$/.test(d))&&he("Unknown fact"),l.labels&&!Object.entries(l.labels).every(([d,p])=>/^\w+$/.test(d)&&po(p))&&he("A label needs 1 to 40 characters, with no < or >");let c={};l.hide?.length&&(c.hide=[...l.hide]),l.labels&&Object.keys(l.labels).length&&(c.labels={...l.labels}),a.piece.settings=c}vt(i);return}case"box":{let i=wt(e,t.slot,o,s);if(!i.a.grid)return he("Turn on Place freely first");let a={...i.a.grid},l=t.box,c=(d,p,u)=>d===void 0||Number.isInteger(d)&&d>=p&&d<=u;if((!c(l.cols,1,Jo)||!c(l.rows,1,Ge)||!c(l.gapX,0,vs)||!c(l.gapY,0,vs)||!c(l.rowMin,0,mi))&&he("That setting is out of range"),l.rows!==void 0&&(a.rows=l.rows),"rows"in l&&l.rows===void 0&&delete a.rows,l.gapX!==void 0&&(a.gapX=l.gapX),l.gapY!==void 0&&(a.gapY=l.gapY),l.rowMin!==void 0&&(a.rowMin=l.rowMin),l.cols!==void 0&&l.cols!==a.cols){let d=a.cols,p=l.cols,u=h=>{let m=Math.min(p,Math.floor((h.c-1)*p/d)+1),f=Math.max(1,Math.min(p-m+1,Math.round(h.w*p/d)));return{...h,c:m,w:f}};a.cols=p;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=a,vt(i);return}case"reset":{let i=wt(e,t.slot,o,s),a=(Ht(e,o).get(i.component)??[]).filter(h=>!zc(h,t.slot)),l=new Map;for(let h of Ht(e,o).get(i.component)??[])for(let m of h.def.default)l.set(m,(l.get(m)??0)+1);let c=new Map;for(let h of $s(a))He(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let d=Fo(i.def),p=h=>(c.get(h.id)??0)<Math.max(1,l.get(h.id)??0),u=d.pieces.filter(h=>!p(h));for(let h of u)n.push(`${lt(h)} stays where you put it`);i.a={...d,pieces:d.pieces.filter(p)},vt(i);return}}}var je=(e,t={},...o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return n.append(...o),n},Yb=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function Qr(e,t){let o=Ri(e,t);return o?.cls?Yb(o.cls.split(/\s+/)[0]):o?.tag?`${o.tag} element`:"Element"}var Mn=(e,t)=>ke(t.id)?Qr(e,t.id.slice(3)):lt(t);function Nc(e,t,o,n){let s=je("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=Ht(o.spec(),n).get(t)??[],a=o.selected(),l=(p,u)=>{let h=o.dispatch(p);if(!h.ok){u.append(je("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}r()},c=new Set;for(let{section:p,slot:u,def:h,arrangement:m}of i){c.add(h.template);let f=je("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},je("span",{class:"tune-layers-label"},h.label)),g=je("ul",{role:"group"});if(f.append(g),o.phone){let y=h.kinds.filter(w=>!yo.includes(w));if(y.length){let w=je("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},je("option",{value:""},"Add a piece\u2026"),...y.map(b=>je("option",{value:b},lt({entry:b}))));w.addEventListener("change",()=>{let b=w.value;if(!b)return;let k=Io(m),$=m.grid?{kind:"cell",slot:{section:p,slot:u},cell:{c:1,w:m.grid.cols,r:Math.min(Ge,k.reduce((N,I)=>Math.max(N,I.cell?I.cell.r+I.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:p,slot:u},index:k.length};l({t:"add",entry:b,target:$},f)}),f.insertBefore(w,g)}}let v=Io(m);m.grid&&v.sort((y,w)=>bn(y.cell,w.cell));for(let y of v){let w={section:p,slot:u,id:y.id},b=`${p}/${u}/${y.id}`,k=je("li",{role:"treeitem",class:"tune-layers-row","data-piece":b});a===b&&k.setAttribute("aria-selected","true");let $=je("button",{type:"button",class:"tune-link"},Mn(n,y));$.addEventListener("click",()=>o.select(w));let N=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${Mn(n,y)}`},"Hide");if(N.addEventListener("click",()=>l(ke(y.id)?{t:"hideEl",el:y.id.slice(3)}:{t:"hide",piece:w},k)),k.append($,N),!ke(y.id)){let I=Mn(n,y),G=!!y.phone?.hide,Z=je("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(G),"aria-label":`${G?"Show":"Hide"} ${I} on phones`},G?"Show on phones":"Hide on phones");if(Z.addEventListener("click",()=>l({t:"phoneHide",piece:w,hide:!G},k)),k.append(Z),!G){let me=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${I} up on phones`},"Phone \u2191");me.addEventListener("click",()=>l({t:"phoneOrder",piece:w,dir:"up"},k));let Pe=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${I} down on phones`},"Phone \u2193");Pe.addEventListener("click",()=>l({t:"phoneOrder",piece:w,dir:"down"},k)),k.append(me,Pe)}if(o.phone&&(He(y.entry)||ko.test(y.id))){let me=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${I}`},"Copy");me.addEventListener("click",()=>l({t:"copy",piece:w},k)),k.append(me)}}if(m.grid&&!o.phone){let I=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${Mn(n,y)} forward`},"\u2191");I.addEventListener("click",()=>l({t:"layer",piece:w,to:"forward"},k));let G=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${Mn(n,y)} back`},"\u2193");G.addEventListener("click",()=>l({t:"layer",piece:w,to:"backward"},k)),k.append(I,G)}if(Cs.test(y.id)||ko.test(y.id)){let I=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${Mn(n,y)}`},"Delete");I.addEventListener("click",()=>l({t:"remove",piece:w},k)),k.append(I)}g.append(k)}for(let y of So(m)){let w={section:p,slot:u,id:y.id},b=je("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${p}/${u}/${y.id}`}),k=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${Mn(n,y)}`},"Show");k.addEventListener("click",()=>l(ke(y.id)?{t:"showEl",el:y.id.slice(3)}:{t:"show",piece:w},b)),b.append(je("span",{},`${Mn(n,y)} (hidden)`),k),g.append(b)}s.append(f)}let d=[];for(let[p,u]of Object.entries(o.spec().layout?.boxes??{}))if(p.startsWith("el:"))for(let h of So(u)){let m=Ri(n,h.id.slice(3));m&&m.fits.some(f=>c.has(f))&&d.push(h.id.slice(3))}if(d.length){let p=je("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},je("span",{class:"tune-layers-label"},"Hidden parts")),u=je("ul",{role:"group"});for(let h of d){let m=je("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),f=je("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${Qr(n,h)}`},"Show");f.addEventListener("click",()=>l({t:"showEl",el:h},m)),m.append(je("span",{},`${Qr(n,h)} (hidden)`),f),u.append(m)}p.append(u),s.append(p)}};return r(),e.append(je("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:r}}var Bc=/image|portrait|avatar|picture|photo/,Jb=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],Te=(e,t={},...o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return n.append(...o),n};function Qb(e,t,o,n,s="main"){let r=e.parts[o]?.part;if(!r)return null;let i=`${r}/${s}`;return(e.layout?.canvases?.[i]??t.canvases?.[i])?.pieces.find(l=>l.id===n)??null}var Dc=e=>typeof e.entry=="string"?e.entry:e.entry.kind,ew=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function tw(e,t,o){if(o.block)return o.block;for(let n of Object.values(e.parts[t]?.slots??{}))if(n.blocks[Dc(o)])return n.blocks[Dc(o)];return null}function Pm(e,t,o,n,s={}){let r=Te("div",{class:"tune-slot tune-canvas-card"});e.append(r);let i=()=>{r.replaceChildren();let a=Qb(o.spec(),n,t.section,t.id,t.slot),l=a?typeof a.entry=="string"?a.entry:a.entry.kind:t.id,c=rt(t.section);r.append(Te("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let d=(w,b)=>{let k=o.dispatch(w);if(!k.ok){let $=b.querySelector(":scope > .tune-slot-error");$||b.append($=Te("p",{class:"tune-note tune-slot-error",role:"alert"})),$.textContent=k.reason;return}r.isConnected&&i()};if(Bc.test(l)&&!(a&&Ee(a))){let w=Te("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});w.append(Te("span",{class:"tune-slot-name"},"Shape"));for(let b of Jb){let k=b.ratio===null?!a?.ratio:!!a?.ratio&&Math.abs(a.ratio-b.ratio)<.001,$=Te("button",{type:"button",class:"pv-btn tune-small","data-ratio":b.ratio===null?"own":String(+b.ratio.toFixed(4)),"aria-pressed":String(k)},b.label);$.addEventListener("click",()=>d({t:"ratio",piece:t,ratio:b.ratio},w)),w.append($)}r.append(w)}if(l==="image"&&t.section==="header"&&s.headerImage){let w=s.headerImage,b="Upload it to your board's File Manager, then paste its address.",k=Te("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});k.value=w.get();let $=Te("p",{class:"tune-note"},w.get()?b:`No picture yet. ${b}`);k.addEventListener("change",()=>{let I=w.set(k.value.trim());$.textContent=I??b});let N=Te("div",{class:"tune-row"},Te("span",{class:"tune-slot-name"},"Picture"),k);r.append(N,$)}let p=o.spec().parts[t.section]?.part,u=p?`${p}/${t.slot}`:"",h=p?(o.spec().layout?.canvases?.[u]??n.canvases?.[u])?.pieces??[]:[];if(a&&p&&!Bc.test(l)&&!Ee(a)&&h.some(w=>w!==a&&!w.hidden&&Bc.test(Dc(w))&&!Ee(w)&&ew(w.frame,a.frame))){let w=Te("div",{class:"tune-slot-advice",role:"note"},Te("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),b=tw(n,p,a);if(b&&s.shade){let k=`${b}@0`,$=s.shaded?.(k)??!1,N=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},$?"Shade added":"Add a shade behind the words");N.disabled=$,N.addEventListener("click",()=>{s.shade(k),r.isConnected&&i()}),w.append(N)}r.append(w)}if(a&&!Ee(a)){let w=Te("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});w.append(Te("span",{class:"tune-slot-name"},"Shows to"));for(let[b,k]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let $=Te("button",{type:"button",class:"pv-btn tune-small","data-who":b??"all","aria-pressed":String((a.who??null)===b)},k);$.addEventListener("click",()=>d({t:"who",piece:t,who:b},w)),w.append($)}r.append(w)}p&&Lp(t.slot)&&n.parts[p]?.card&&ow(r,o,n,t.section,p,t.slot,d);let m=Te("div",{class:"tune-row tune-canvas-layer"}),f=Te("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),g=Te("button",{type:"button",class:"pv-btn tune-small"},"Send back");f.addEventListener("click",()=>d({t:"layer",piece:t,to:"forward"},m)),g.addEventListener("click",()=>d({t:"layer",piece:t,to:"backward"},m)),m.append(f,g),r.append(m);let y=!!(p&&o.spec().layout?.canvases?.[u])||!p?h.filter(w=>w.hidden):bo(n,p,t.slot).flatMap(([w,b])=>So(no(o.spec(),t.section,b,w)));if(y.length){let w=Te("ul",{class:"tune-slot-held"});for(let b of y){let k=b.id.startsWith("el:")?Qr(n,b.id.slice(3)):lt({entry:b.entry}),$=Te("li",{"data-piece":b.id},Te("span",{class:"tune-slot-name"},k)),N=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${k}`},"Show");N.addEventListener("click",()=>d({t:"show",piece:{section:t.section,slot:t.slot,id:b.id}},$)),$.append(N),w.append($)}r.append(Te("p",{class:"tune-slot-title"},`Taken off the ${c}`),w)}};i()}function ow(e,t,o,n,s,r,i){let a=t.spec().layout?.canvases,l=Po(a,s).length?a:o.canvases,c=Po(l,s),d=oo.filter(g=>c.includes(g)),p=Ci(l,s),u=g=>({t:"zone",section:n,op:g}),h=Te("div",{class:"tune-canvas-zones",role:"group","aria-label":"Columns and bars"});h.append(Te("p",{class:"tune-slot-title"},"Columns and bars"));let m=d.indexOf(r);if(m>=0&&d.length>1){let g=Te("div",{class:"tune-row tune-zone-width"}),v=`Width of the ${Ro[r].toLowerCase()}`,y=ks-Oo*(d.length-1),w=Te("input",{type:"range",min:String(Oo),max:String(y),step:"1","aria-label":v}),b=Te("input",{type:"number",min:String(Oo),max:String(y),step:"1","aria-label":`${v}, of ${ks}`,class:"tune-num"});w.value=b.value=String(p[m]);let k=$=>i(u({op:"width",zone:r,cols:Math.max(Oo,Math.min(y,Math.round($)))}),g);w.addEventListener("input",()=>b.value=w.value),w.addEventListener("change",()=>k(Number(w.value))),b.addEventListener("change",()=>k(Number(b.value))),g.append(Te("span",{class:"tune-slot-name"},"Width"),w,b,Te("span",{class:"tune-note"},`of ${ks}`)),h.append(g)}let f=Te("div",{class:"tune-row"});if(d.length<oo.length){let g=Te("button",{type:"button",class:"pv-btn tune-small","data-zone-op":"add"},"Add a column");g.addEventListener("click",()=>i(u({op:"addColumn"}),h)),f.append(g)}if(d.length>1)for(let g of d){let v=Te("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`remove-${g}`},`Remove the ${Ro[g].toLowerCase()}`);v.addEventListener("click",()=>i(u({op:"removeColumn",zone:g}),h)),f.append(v)}for(let g of["top","bottom"]){let v=c.includes(g),y=Ro[g].toLowerCase(),w=Te("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`${g}-${v?"hide":"show"}`},v?`Hide the ${y}`:`Show the ${y}`);w.addEventListener("click",()=>i(u({op:"bar",bar:g,show:!v}),h)),f.append(w)}h.append(f),c.some(g=>g==="top"||g==="bottom")&&h.append(Te("p",{class:"tune-note"},"Only an empty bar can be hidden.")),e.append(h)}var Im=/image|portrait|avatar|picture|photo/,nw={start:"Start",center:"Middle",end:"End"},Zs=null,ve=(e,t={},...o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return n.append(...o),n};function Mo(e,t,o=!1){let n=ve("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function zm(e,t,o,n,s={}){let r=ve("div",{class:"tune-slot"});e.append(r);let i="id"in t?t.id:null,a=()=>{r.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let d={section:t.section,slot:t.slot},p=no(o.spec(),t.section,c,t.slot),u=`${d.section}/${d.slot}`,h=s.label??c.label;r.classList.toggle("tune-grid",!!p.grid);let m=(b,k,$)=>{let N=o.dispatch(b);if(!N.ok){let I=k.querySelector(":scope > .tune-slot-error");I||k.append(I=ve("p",{class:"tune-note tune-slot-error",role:"alert"})),I.textContent=N.reason;return}$&&(Zs=`${u}/${$}`),r.isConnected&&a()};r.append(ve("p",{class:"tune-slot-title"},`${h}: ${p.grid?"pieces placed freely":"pieces in order"}`));let f=ve("div",{class:"tune-row tune-slot-free"}),g=ve("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(g.checked=!!p.grid,g.addEventListener("change",()=>m(g.checked?{t:"freeUp",slot:d}:{t:"lineUp",slot:d},f)),f.append(g,ve("label",{for:g.id},"Place freely")),p.grid&&p.grid.cols*2<=Jo){let b=Mo("Finer grid",`Finer grid: ${p.grid.cols*2} columns`);b.addEventListener("click",()=>m({t:"finer",slot:d},f)),f.append(b)}r.append(f),!p.grid&&!p.lined&&r.append(ve("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let v=ve("ol",{class:"tune-slot-list"}),y=Io(p),w=So(p);if((!i||!y.some(b=>b.id===i))&&(i=y[0]?.id??null),y.forEach((b,k)=>{let $={...d,id:b.id},N=lt(b),I=ve("li",{tabindex:"0","data-piece":b.id,"aria-label":N});"id"in t&&b.id===t.id&&I.classList.add("tune-slot-focus"),I.append(ve("span",{class:"tune-slot-name"},N));let G=ve("div",{class:"tune-piece-tools"});if(p.grid){if(b.id!==i){let we=Mo("Place",`Place ${N}`);we.addEventListener("click",()=>{i=b.id,Zs=`${u}/${b.id}`,a()}),G.append(we)}}else{let we=Mo("\u2191",`Move ${N} up`,k===0),T=Mo("\u2193",`Move ${N} down`,k===y.length-1);we.addEventListener("click",()=>m({t:"drop",piece:$,target:{kind:"insert",slot:d,index:k-1}},I)),T.addEventListener("click",()=>m({t:"drop",piece:$,target:{kind:"insert",slot:d,index:k+1}},I)),G.append(we,T)}let Z=Mo("Hide",`Hide ${N}`);Z.addEventListener("click",()=>m({t:"hide",piece:$},I));let me=Mo("Take out",`Take out ${N}`);if(me.addEventListener("click",()=>m({t:"remove",piece:$},I)),G.append(Z,me),I.append(G),I.addEventListener("keydown",we=>{if(we.target!==I)return;let T=b.cell,B=null;if(!p.grid)we.key==="ArrowUp"&&k>0&&(B={t:"drop",piece:$,target:{kind:"insert",slot:d,index:k-1}}),we.key==="ArrowDown"&&k<y.length-1&&(B={t:"drop",piece:$,target:{kind:"insert",slot:d,index:k+1}});else if(T){let ee={ArrowLeft:{c:T.c-1},ArrowRight:{c:T.c+1},ArrowUp:{r:T.r-1},ArrowDown:{r:T.r+1}}[we.key];ee&&(B={t:"drop",piece:$,target:{kind:"cell",slot:d,cell:{...T,...ee}}})}B&&(we.preventDefault(),m(B,I,b.id))}),p.grid&&b.cell&&b.id===i){I.append(sw($,b.cell,p.grid.cols,m));let we=ve("div",{class:"tune-row tune-slot-layer"},ve("span",{},`Layer ${b.layer??0}`));for(let[ee,Y]of[["forward","Bring forward"],["backward","Send back"]]){let Q=Mo(Y,`${Y}: ${N}`);Q.addEventListener("click",()=>m({t:"layer",piece:$,to:ee},we,$.id)),we.append(Q)}I.append(we);let T=dt(b.entry),B=y.filter(ee=>ee!==b&&ee.cell&&Nn(ee.cell,b.cell)).map(ee=>dt(ee.entry));if(Im.test(T)?null:B.some(ee=>Im.test(ee))?b:null){let ee=ve("div",{class:"tune-slot-advice",role:"note"},ve("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),Y=c.blocks[T]?`${c.blocks[T]}@0`:null;if(Y&&s.shade){let Q=s.shaded?.(Y)??!1,We=Mo(Q?"Shade added":"Add a shade behind the words","Add a shade behind the words",Q);We.addEventListener("click",()=>{s.shade(Y),Zs=`${u}/${b.id}`,a()}),ee.append(We)}I.append(ee)}}let Pe=typeof b.entry=="string"?s.facts?.[dt(b.entry)]:void 0;Pe&&I.append(rw($,b.settings??{},Pe,m)),v.append(I)}),r.append(v),y.length||r.append(ve("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),w.length){let b=ve("div",{class:"tune-slot-held"},ve("p",{class:"tune-slot-title"},"Hidden")),k=ve("ul",{class:"tune-slot-list"});for(let $ of w){let N={...d,id:$.id},I=lt($),G=ve("li",{tabindex:"0","data-piece":$.id,"aria-label":`${I}, hidden. Press Enter to show it.`}),Z=()=>m({t:"show",piece:N},G,$.id),me=Mo("Show",`Show ${I}`);me.addEventListener("click",Z),G.addEventListener("keydown",Pe=>{Pe.key==="Enter"&&Pe.target===G&&(Pe.preventDefault(),Z())}),G.append(ve("span",{class:"tune-slot-name"},I),ve("div",{class:"tune-piece-tools"},me)),k.append(G)}b.append(k),r.append(b)}if(o.spec().layout?.boxes[Dt(l.part,t.slot)]){let b=ve("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),k=ve("div",{},b);b.addEventListener("click",()=>m({t:"reset",slot:d},k)),r.append(k)}if(Zs?.startsWith(`${u}/`)){let b=Zs.slice(u.length+1);Zs=null,[...r.querySelectorAll("li[data-piece]")].find(k=>k.dataset.piece===b)?.focus()}};a()}function sw(e,t,o,n){let s=ve("div",{class:"tune-cell"}),r={section:e.section,slot:e.slot},i=l=>({t:"drop",piece:e,target:{kind:"cell",slot:r,cell:{...t,...l}}}),a=[["Column",t.c,1,o-t.w+1,l=>i({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>i({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,d,p,u]of a){let h=ve("div",{class:"tune-row tune-stepper"},ve("span",{},l)),m=Mo("\u2212",`${l} down`,c<=d),f=Mo("+",`${l} up`,c>=p);m.addEventListener("click",()=>n(u(c-1),h,e.id)),f.addEventListener("click",()=>n(u(c+1),h,e.id)),h.append(m,ve("output",{"aria-label":l},String(c)),f),s.append(h)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let d=ve("div",{class:"tune-row"}),p=ve("select",{"aria-label":c});p.append(ve("option",{value:""},"Fill its cells"),...xo.map(u=>ve("option",{value:u},nw[u]))),p.value=t[l]??"",p.addEventListener("change",()=>n({t:"align",piece:e,[l]:p.value||void 0},d,e.id)),d.append(ve("label",{},c),p),s.append(d)}return s}function rw(e,t,o,n){let s=ve("details",{class:"tune-slot-piece"},ve("summary",{},"Which facts show, and their words")),r=i=>{let a=structuredClone(t);i(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:e,settings:a.hide||a.labels?a:null},s)};for(let i of o){let a=ve("div",{class:"tune-slot-fact"}),l=ve("input",{type:"checkbox","aria-label":`Show ${i.label}`});l.checked=!t.hide?.includes(i.role),l.addEventListener("change",()=>{let d=new Set(t.hide??[]);if(l.checked?d.delete(i.role):d.add(i.role),o.every(p=>d.has(p.role))){l.checked=!0;let p=s.querySelector(":scope > .tune-slot-error");p||s.append(p=ve("p",{class:"tune-note tune-slot-error",role:"alert"})),p.textContent="Keep at least one fact. To show none, take the piece out.";return}r(p=>p.hide=o.map(u=>u.role).filter(u=>d.has(u)))});let c=ve("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let d=c.value.trim();r(p=>{let u={...p.labels??{}};d&&d!==i.label?u[i.role]=d:delete u[i.role],p.labels=u})}),a.append(l,c),s.append(a)}return s.append(ve("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),s}var La="The layout's own",Wt=e=>`${e} px`,Tn=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,Aa=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],Ma=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],Hc=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function Nm(e,t){lw();let{el:o,row:n}=e,{now:s,set:r}=t,i=(T,B,q,ee,Y,Q,We,Oe,Ue,se=!1)=>{let ge=Math.min(Q,Math.max(Y,Math.round(ee/We)*We)),ct=n(T,B,e.slider(Y,Q,We,q??ge,Oe,qt=>{ct.classList.remove("tune-unset"),r(Js=>Ue(Js,qt))}));if(se&&ct.querySelectorAll("wa-slider, input").forEach(qt=>qt.disabled=!0),q===void 0)ct.classList.add("tune-unset");else if(!se){let qt=o("button",{type:"button",class:"tune-link"},"Use the layout's own");qt.addEventListener("click",()=>r(Js=>Ue(Js,void 0),!0)),ct.append(qt)}return ct},a=(T,B,q,ee)=>n(T,B,e.checkbox(q,ee)),l=e.group("Fill",!1);e.color("Fill color",s.fill?.color,"",(T,B)=>T.fill=Tn({...T.fill,color:B}));let c=s.fill?.layers??[],d=(T,B)=>T.fill=Tn({...T.fill,layers:B.length?B:void 0});if(c.forEach((T,B)=>{let q=o("div",{class:"tune-layer-head"});q.append(o("strong",{},`Layer ${B+1}: ${T.kind==="gradient"?"gradient":"picture"}`));let ee=se=>()=>r(ge=>{let ct=[...ge.fill?.layers??[]],[qt]=ct.splice(B,1);ct.splice(se,0,qt),d(ge,ct)},!0);for(let[se,ge,ct]of[["Up",B-1,B===0],["Down",B+1,B===c.length-1]]){let qt=o("button",{type:"button",class:"tune-link"},se);qt.disabled=ct,qt.addEventListener("click",ee(ge)),q.append(qt)}let Y=o("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(se=>d(se,(se.fill?.layers??[]).filter((ge,ct)=>ct!==B)),!0)),q.append(Y),l.append(q);let Q=(se,ge=!1)=>r(ct=>se(ct.fill.layers[B]),ge);if(T.kind==="gradient"){e.gradient(l,T.gradient,(se,ge)=>Q(ct=>ct.kind==="gradient"&&se(ct.gradient),ge));return}let We=o("input",{type:"url",class:"tune-text",placeholder:"https://",value:T.url,"aria-label":"Picture address"}),Oe=o("p",{class:"tune-note"});We.addEventListener("change",()=>{let se=We.value.trim();Oe.textContent=pl(se)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",pl(se)&&Q(ge=>ge.kind==="image"&&(ge.url=se))}),n(l,"Picture address",We).append(Oe);let Ue=typeof T.size=="string"?T.size:"pct";n(l,"Picture size",e.select([...Object.entries(fp).map(([se,ge])=>({value:se,label:ge})),{value:"pct",label:"A size I pick"}],Ue,se=>Q(ge=>ge.kind==="image"&&(ge.size=se==="pct"?{pct:100}:se),!0))),typeof T.size!="string"&&n(l,"Size",e.slider(10,400,5,T.size.pct,se=>`${se} %`,se=>Q(ge=>ge.kind==="image"&&(ge.size={pct:se})))),n(l,"Across",e.slider(0,100,1,T.x,se=>`${se} %`,se=>Q(ge=>ge.kind==="image"&&(ge.x=se)))),n(l,"Down",e.slider(0,100,1,T.y,se=>`${se} %`,se=>Q(ge=>ge.kind==="image"&&(ge.y=se)))),n(l,"Repeat",e.select(Object.entries(mp).map(([se,ge])=>({value:se,label:ge})),T.repeat,se=>Q(ge=>ge.kind==="image"&&(ge.repeat=se)))),n(l,"Stays put while scrolling",e.checkbox(!!T.fixed,se=>Q(ge=>ge.kind==="image"&&(se?ge.fixed=!0:delete ge.fixed)))),n(l,"Picture strength",e.slider(0,100,5,Math.round((T.strength??1)*100),se=>`${se} %`,se=>Q(ge=>ge.kind==="image"&&(se>=100?delete ge.strength:ge.strength=se/100))))}),c.length<up){let T=o("div",{class:"tune-actions"}),B=(ee,Y)=>{let Q=o("button",{type:"button",class:"pv-btn"},ee);Q.addEventListener("click",()=>r(We=>d(We,[...We.fill?.layers??[],Y()]),!0)),T.append(Q)},q=t.roles;B("Add a gradient",()=>({kind:"gradient",gradient:{from:q.accent,to:q.surface,angle:135,shape:"linear",stops:[{color:q.accent,at:0},{color:q.surface,at:100}]}})),B("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),l.append(T),l.append(o("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let p=e.group("Border",!1),u=s.borders,h=!Aa.some(([T])=>u?.[T])&&!t.memo.has(`split:border:${t.id}`),m=(T,B)=>{let q=u?.[T];n(p,B,e.select([{value:"",label:La},...Object.entries(ll).map(([ee,Y])=>({value:ee,label:Y}))],q?q.width===0?"none":q.style:"",ee=>r(Y=>{let Q={...Y.borders};ee?Q[T]=ee==="none"?{width:0,style:"none",color:"border"}:{width:Q[T]?.width||2,style:ee,color:Q[T]?.color??"border"}:delete Q[T],Y.borders=Tn(Q)},!0))),q&&q.width>0&&(n(p,`${B} width`,e.slider(1,dp,1,q.width,Wt,ee=>r(Y=>Y.borders[T].width=ee))),e.color(`${B} color`,q.color,t.roles.border,(ee,Y)=>ee.borders[T].color=Y??"border"))};if(a(p,"Same on every side",h,T=>r(B=>{T?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let q=B.borders;if(q)if(T){let ee=q.all??Aa.map(([Y])=>q[Y]).find(Boolean);B.borders=ee?{all:ee}:void 0}else q.all&&(B.borders=Object.fromEntries(Aa.map(([ee])=>[ee,{...q.all}])))},!0)),h)m("all","Border");else for(let[T,B]of Aa)m(T,`${B} border`);let f=s.outline;n(p,"Outline",e.select([{value:"",label:"None"},...Object.entries(ll).filter(([T])=>T!=="none").map(([T,B])=>({value:T,label:B}))],f?.style??"",T=>r(B=>B.outline=T?{width:B.outline?.width??2,style:T,color:B.outline?.color??"accent",offset:B.outline?.offset??2}:void 0,!0))),f&&(n(p,"Outline width",e.slider(0,10,1,f.width,Wt,T=>r(B=>B.outline.width=T))),n(p,"Outline gap",e.slider(-10,20,1,f.offset,Wt,T=>r(B=>B.outline.offset=T))),e.color("Outline color",f.color,t.roles.accent,(T,B)=>T.outline.color=B??"accent"));let g=e.group("Corners",!1),v=s.corners,y=!Ma.some(([T])=>v?.[T]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);a(g,"Same on every corner",y,T=>r(B=>{if(T?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!B.corners)return;let q=B.corners??{},ee=q.all??Ma.map(([Y])=>q[Y]).find(Y=>Y!==void 0)??t.seen.radius;B.corners=T?{all:ee}:Object.fromEntries(Ma.map(([Y])=>[Y,q[Y]??ee]))},!0));let w=T=>(B,q)=>B.corners=Tn({...B.corners,[T]:q});if(y)i(g,"Corners",v?.all,t.seen.radius,0,ul,1,Wt,w("all"));else for(let[T,B]of Ma)i(g,B,v?.[T],v?.all??t.seen.radius,0,ul,1,Wt,w(T));let b=e.group("Shadow",!1),k=s.shadows;if(n(b,"Shadow",e.select([{value:"",label:La},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],k===void 0?"":k.length?"own":"none",T=>r(B=>B.shadows=T===""?void 0:T==="none"?[]:B.shadows?.length?B.shadows:[Fm()],!0))),(k??[]).forEach((T,B)=>{let q=(Oe,Ue=!1)=>r(se=>Oe(se.shadows[B]),Ue),ee=o("div",{class:"tune-layer-head"});ee.append(o("strong",{},`Shadow ${B+1}`));let Y=o("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(Oe=>Oe.shadows=Oe.shadows.filter((Ue,se)=>se!==B),!0)),ee.append(Y),b.append(ee);let Q=n(b,"Where it falls",e.slider(0,359,1,T.angle,Oe=>`${Oe}\xB0`,Oe=>{We.set(Oe),q(Ue=>Ue.angle=Oe)})),We=iw(o,T.angle,Oe=>{let Ue=Q.querySelector("input.tune-num");Ue&&(Ue.value=String(Oe));let se=Q.querySelector("wa-slider");se&&(se.value=Oe),q(ge=>ge.angle=Oe)});Q.prepend(We.node),n(b,"Distance",e.slider(0,60,1,T.distance,Wt,Oe=>q(Ue=>Ue.distance=Oe))),n(b,"Softness",e.slider(0,80,1,T.blur,Wt,Oe=>q(Ue=>Ue.blur=Oe))),n(b,"Spread",e.slider(-20,40,1,T.spread,Wt,Oe=>q(Ue=>Ue.spread=Oe))),n(b,"Strength",e.slider(0,100,1,Math.round(T.strength*100),Oe=>`${Oe} %`,Oe=>q(Ue=>Ue.strength=Oe/100))),e.color("Shadow color",T.color,"#000000",(Oe,Ue)=>Oe.shadows[B].color=Ue??{light:"#000000",dark:"#000000"}),n(b,"Inside the box",e.checkbox(!!T.inset,Oe=>q(Ue=>Oe?Ue.inset=!0:delete Ue.inset)))}),k?.length&&k.length<pp){let T=o("button",{type:"button",class:"pv-btn"},"Add another shadow");T.addEventListener("click",()=>r(B=>B.shadows=[...B.shadows??[],Fm()],!0)),b.append(T)}let $=e.group("Spacing",!1),N=s.padding,I=!Hc.some(([T])=>N?.[T]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);a($,"Same room on every side",I,T=>r(B=>{if(T?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!B.padding)return;let q=B.padding??{};B.padding=T?{all:q.t??q.l??q.all??t.seen.padY}:{t:q.all??t.seen.padY,r:q.all??t.seen.padX,b:q.all??t.seen.padY,l:q.all??t.seen.padX}},!0));let G=T=>(B,q)=>B.padding=Tn({...B.padding,[T]:q});if(I)i($,"Room inside",N?.all,t.seen.padY,0,dl,1,Wt,G("all"));else for(let[T,B]of Hc)i($,`Room inside, ${B.toLowerCase()}`,N?.[T],T==="l"||T==="r"?t.seen.padX:t.seen.padY,0,dl,1,Wt,G(T));for(let[T,B]of Hc)i($,`Room outside, ${B.toLowerCase()}`,s.margin?.[T],0,0,hp,1,Wt,(q,ee)=>q.margin=Tn({...q.margin,[T]:ee}));let Z=e.group("Size",!1),me=s.box;if(t.framed){if(Z.append(o("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),me){let T=o("button",{type:"button",class:"tune-link"},"Clear the old size settings");T.addEventListener("click",()=>r(B=>delete B.box,!0)),Z.append(T)}}else{let T=Y=>Q=>{let We={...Q.box};Y(We),Q.box=Tn(We)},B=me?.w;n(Z,"Width",e.select([{value:"",label:La},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],B===void 0?"":B==="auto"?"auto":"px"in B?"px":"pct",Y=>r(T(Q=>Q.w=Y===""?void 0:Y==="auto"?"auto":Y==="px"?{px:Math.max(Qo[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),B&&B!=="auto"&&"px"in B&&n(Z,"Width in pixels",e.slider(Qo[0],hr,1,B.px,Wt,Y=>r(T(Q=>Q.w={px:Y})))),B&&B!=="auto"&&"pct"in B&&n(Z,"Share",e.slider(1,100,1,B.pct,Y=>`${Y} %`,Y=>r(T(Q=>Q.w={pct:Y}))));let q=me?.h,ee=e.select([{value:"",label:La},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],q===void 0?"":q==="auto"?"auto":"px",Y=>r(T(Q=>Q.h=Y===""?void 0:Y==="auto"?"auto":{px:120}),!0));ee.disabled=t.guarded,n(Z,"Height",ee),q&&q!=="auto"&&!t.guarded&&n(Z,"Height in pixels",e.slider(1,hr,1,q.px,Wt,Y=>r(T(Q=>Q.h={px:Y})))),i(Z,"Least height",me?.minH,0,0,hr,1,Wt,(Y,Q)=>T(We=>We.minH=Q)(Y)),i(Z,"Most width",me?.maxW,t.seen.width??600,Qo[0],hr,1,Wt,(Y,Q)=>T(We=>We.maxW=Q)(Y)),Z.append(o("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let Pe=e.group("Effects",!1),we=["blur","rotate"];for(let[T,B]of Object.entries(gp)){let q=t.guarded&&we.includes(T),ee=T==="brightness"||T==="contrast"||T==="saturate"?100:0;i(Pe,B.label,s.effects?.[T],ee,B.min,B.max,1,Y=>`${Y} ${B.unit}`,(Y,Q)=>Y.effects=Tn({...Y.effects,[T]:Q}),q)}return t.guarded&&Pe.append(o("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),Pe}var Fm=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function iw(e,t,o){let n=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),s=e("span",{class:"tune-dial-dot","aria-hidden":"true"});n.append(s);let r=t,i=l=>{r=(Math.round(l)%360+360)%360,n.setAttribute("aria-valuenow",String(r)),n.setAttribute("aria-valuetext",`${r} degrees`),s.style.transform=`rotate(${r}deg) translateX(14px)`};i(t);let a=l=>{let c=n.getBoundingClientRect();i(Math.atan2(l.clientY-(c.top+c.height/2),l.clientX-(c.left+c.width/2))*180/Math.PI),o(r)};return n.addEventListener("pointerdown",l=>{n.setPointerCapture(l.pointerId),a(l);let c=d=>a(d);n.addEventListener("pointermove",c),n.addEventListener("pointerup",()=>n.removeEventListener("pointermove",c),{once:!0})}),n.addEventListener("keydown",l=>{let c=l.shiftKey?15:5;if(l.key==="ArrowRight"||l.key==="ArrowUp")i(r+c);else if(l.key==="ArrowLeft"||l.key==="ArrowDown")i(r-c);else return;l.preventDefault(),o(r)}),{node:n,set:i}}var aw=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function lw(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=aw,document.head.append(e)}function Ta(e){return e.split(/[:(]/)[0].trim()}var Vc=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function cw(e,t,o){let n=Vc(o);if(!n.length)return 0;let s=[Vc(Ta(t)),Vc(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let i of s){if(!i.length)continue;if(i.join(" ")===n.join(" "))return 1;let a=i.filter(l=>n.includes(l)).length;r=Math.max(r,a/Math.max(i.length,n.length))}return r}function Bm(e,t,o={}){let n={},s=new Set;for(let[i,a]of Object.entries(o))i in e&&(n[i]=a,s.add(a));let r=[];for(let[i,a]of Object.entries(e))if(!(i in n||i.startsWith("field_")))for(let l of t){let c=cw(i,a.label,l.name);c>=.5&&r.push({role:i,id:l.id,s:c})}r.sort((i,a)=>a.s-i.s);for(let i of r)i.role in n||s.has(i.id)||(n[i.role]=i.id,s.add(i.id));return n}function Dm(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var dw={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Hm(e,t){return Object.entries(e).map(([o,n])=>{let s=o.match(/^field_(\d+)$/),r=s?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),i=n.label.indexOf(":"),a=s||i<0?"":n.label.slice(i+1).trim();return{role:o,name:r,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:dw[n.kind],field:s?Number(s[1]):t[o]??null}})}var ei=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Vm(e,t){let o=t.filter(r=>r.field!==null),n=t.filter(r=>r.field===null),s=r=>`<li><h3>${ei(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${ei(r.about)}</p>`:""}<p class="kind">${ei(r.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ei(e)}: field sheet</title>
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
<h1>${ei(e)}: field sheet</h1>
<p class="lead">The custom profile fields this skin uses. Every field is optional: a field a member leaves blank hides on the board. Set up fields in your Admin CP, under Custom Profile Fields.</p>
${n.length?`<h2>Fields to make</h2>
<p>Your board has no field for these yet. Make each one, then put its number into the skin builder.</p>
<ul>
${n.map(s).join(`
`)}
</ul>`:""}
${o.length?`<h2>Fields already on your board</h2>
<p>The skin reads these field numbers.</p>
<ul>
${o.map(s).join(`
`)}
</ul>`:""}
${t.length?"":"<p>This skin uses no custom profile fields.</p>"}
</body>
</html>
`}var Ut=4.5,jm=12,jc=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function On(e,t,o){let n=o??e.tokens.themes[t];if(!n)return null;let s=e.tokens.panelOpacity[t];return{...n,panel:No(n.background,n.panel??n.surface,s.panel),card:No(n.background,n.card??n.surfaceAlt,s.card)}}function Wm(e){let t=[],o=[...["light","dark"].map(n=>({label:n,name:n,roles:On(e,n)})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,name:n.base,roles:On(e,n.base,n.colors)}))];for(let{label:n,name:s,roles:r}of o){if(!r)continue;for(let[a,l]of jc){let c=ot(r[a],r[l]);c<Ut&&t.push({check:"contrast",severity:"advice",message:`${n} theme: ${a} on ${l} is ${c.toFixed(2)}:1, needs ${Ut}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[s]:void 0;if(i){let a=Qt(i);a.forEach((l,c)=>{let d=c===0?"start":c===a.length-1?"end":`color ${c+1}`,p=ot(r.text,l.color);p<Ut&&t.push({check:"contrast",severity:"advice",message:`${n} theme: text on the gradient's ${d} ${d.startsWith("color")?"":"color "}is ${p.toFixed(2)}:1, needs ${Ut}:1`.replace("  "," ")})})}for(let[a,l]of Object.entries(e.tokens.groupColors)){let c=typeof l=="string"?l:l[s];for(let d of["background","surface"]){let p=ot(c,r[d]);p<Ut&&t.push({check:"contrast",severity:"advice",message:`${n} theme: group ${a} color on ${d} is ${p.toFixed(2)}:1, needs ${Ut}:1`})}}for(let a of e.tokens.prefixes){let l=ot(a.color,r.surface);l<Ut&&t.push({check:"contrast",severity:"advice",message:`${n} theme: prefix "${a.label}" on surface is ${l.toFixed(2)}:1, needs ${Ut}:1`})}}return t.push(...pw(e)),t}function ti(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=On(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??No(n.border,n.text,.5):n[t]??null}function Oa(e,t,o,n){let s=e.tokens.elements?.[t];if(!s||s.hide||!e.tokens.themes[o])return null;let r=s.fill?.layers??[],i=r.flatMap(p=>p.kind==="gradient"?[p.gradient]:[]),a=r.some(p=>p.kind==="image");if(!s.color&&!s.fill?.color&&!i.length&&!s.textGradient)return null;let l=a?[]:i.length?i.flatMap(p=>Qt(p).map(u=>u.color)):s.fill?.color?[ti(e,s.fill.color,o)]:[],c=l.length&&l.every(Boolean)?l:n?.behind?[n.behind]:[];if(!c.length)return null;if(s.textGradient){let p=Qt(s.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>ot(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:p.ratio,fg:p.fg,bgs:c,letters:!0}}let d=s.color?ti(e,s.color,o):n?.color||On(e,o).text;return d?{ratio:Math.min(...c.map(p=>ot(d,p))),fg:d,bgs:c}:null}function pw(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let s=Oa(e,n,o);s&&s.ratio<Ut&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${s.ratio.toFixed(2)}:1, needs ${Ut}:1`})}return t}function uw(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Um(e){let t=uw(e);return t+1e-9<jm?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${jm}px`}]:[]}var hw=e=>({check:"copyright",severity:"hard",message:e});function fw(e,t,o){let n=is(e);if(n==="gradient"){let s=e.tokens.backdrop?.gradient?.[t];if(s)return Qt(s).map((r,i,a)=>({what:i===0?"the gradient's start":i===a.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:r.color}))}if(n==="photo"){let r=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:r,photo:!0}]}return[{what:"the page background",color:o}]}function Gm(e){let t=[],o=[...["light","dark"].map(n=>({label:n,base:n,own:void 0})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,base:n.base,own:n.colors}))];for(let{label:n,base:s,own:r}of o){let i=On(e,s,r);if(!i)continue;let a=r??e.tokens.themes[s],l=e.tokens.panelOpacity[s].panel;for(let c of fw(e,s,a.background)){let d=No(c.color,a.panel??a.surface,l);for(let[p,u]of[["words",i.text],["links",i.link]]){let h=ot(u,d);if(h<Ut){let m=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,f=`${n} theme: Jcink's copyright ${p} on ${m} are ${h.toFixed(2)}:1, need ${Ut}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${f}. Check it over the real photo`}:hw(f))}}}}return t}var qm=/^#[0-9a-f]{6}$/,mw=e=>qm.test(e);function Ra(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),qm.test(t)?t:null}function Zm(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,s=(t&255)/255,r=Math.max(o,n,s),i=r-Math.min(o,n,s),a=0;return i&&(r===o?a=(n-s)/i%6:r===n?a=(s-o)/i+2:a=(o-n)/i+4,a*=60,a<0&&(a+=360)),{h:a,s:r?i/r:0,v:r}}function _a(e,t,o){let n=s=>{let r=(s+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[n(5),n(3),n(1)].map(s=>s.toString(16).padStart(2,"0")).join("")}`}function gw(e,t=7){let o=As(e);return Array.from({length:t},(n,s)=>zi({...o,l:92-77*s/(t-1)}))}function bw(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&mw(o)).slice(0,12):[]}catch{return[]}}var yt=(e,t={},o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return o!==void 0&&(n.textContent=o),n},Pa=null;function ls(e){let t=Ra(e.value)??"#000000",o=Zm(t),n=yt("div",{class:"cp"}),s=yt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),r=yt("span",{class:"cp-chip","aria-hidden":"true"}),i=yt("span",{class:"cp-code"});s.append(r,i);let a=yt("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,n.append(s,a);let l=yt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=yt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=yt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),p=yt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=yt("div",{class:"cp-tools"});u.append(p);let h=window.EyeDropper;if(h){let I=yt("button",{type:"button",class:"cp-small"},"Pick from screen");I.addEventListener("click",()=>{new h().open().then(G=>{let Z=Ra(G.sRGBHex);Z&&b(Z)}).catch(()=>{})}),u.append(I)}let m=yt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),f=yt("div",{class:"cp-reuse"}),g=yt("p",{class:"cp-contrast","aria-live":"polite"}),v=yt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,u,yt("p",{class:"cp-head"},"Lighter and darker"),m,f,g,v);let y=(I,G)=>{let Z=yt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${G} ${I}`,"aria-label":`${G} ${I}`});return Z.style.background=I,I===t&&Z.setAttribute("aria-current","true"),Z.addEventListener("click",()=>b(I)),Z};function w(I=!1){r.style.background=t,i.textContent=t,s.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${_a(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),I||(d.value=String(Math.round(o.h))),document.activeElement!==p&&(p.value=t),m.replaceChildren(...gw(t).map((Z,me)=>y(Z,me<3?"Lighter":me>3?"Darker":"Middle")));let G=e.against?.();if(G){let Z=ot(t,G.hex);g.textContent=`Against ${G.label}: ${Z.toFixed(1)} to 1. ${Z>=4.5?"Easy to read.":Z>=3?"Fine for big text only.":"Hard to read."}`,g.className=`cp-contrast ${Z>=4.5?"cp-ok":"cp-low"}`}else g.textContent=""}function b(I,G){t=I,o=G??Zm(I),w(!!G),e.onInput(t)}function k(){f.replaceChildren();let I=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",bw().map(G=>({label:"Mood color",hex:G}))]];for(let[G,Z]of I){let me=new Set,Pe=Z.flatMap(T=>{let B=Ra(T.hex);return!B||me.has(B)?[]:(me.add(B),[{label:T.label,hex:B}])});if(!Pe.length)continue;let we=yt("div",{class:"cp-swatches",role:"list","aria-label":G});we.append(...Pe.map(T=>y(T.hex,T.label))),f.append(yt("p",{class:"cp-head"},G),we)}}let $=I=>{let G=l.getBoundingClientRect(),Z=Math.min(1,Math.max(0,(I.clientX-G.left)/G.width)),me=1-Math.min(1,Math.max(0,(I.clientY-G.top)/G.height)),Pe={h:o.h,s:Z,v:me};b(_a(Pe.h,Z,me),Pe)};l.addEventListener("pointerdown",I=>{l.setPointerCapture(I.pointerId),$(I)}),l.addEventListener("pointermove",I=>{l.hasPointerCapture(I.pointerId)&&$(I)}),l.addEventListener("keydown",I=>{let G=I.shiftKey?.1:.02,Z={...o};if(I.key==="ArrowLeft")Z.s=Math.max(0,Z.s-G);else if(I.key==="ArrowRight")Z.s=Math.min(1,Z.s+G);else if(I.key==="ArrowUp")Z.v=Math.min(1,Z.v+G);else if(I.key==="ArrowDown")Z.v=Math.max(0,Z.v-G);else return;I.preventDefault(),b(_a(Z.h,Z.s,Z.v),Z)}),d.addEventListener("input",()=>{let I={...o,h:Number(d.value)};b(_a(I.h,I.s,I.v),I)}),p.addEventListener("input",()=>{let I=Ra(p.value);p.setAttribute("aria-invalid",I?"false":"true"),I&&I!==t&&b(I)}),p.addEventListener("blur",()=>{p.value=t,p.setAttribute("aria-invalid","false")});let N=()=>{a.hidden=!0,s.setAttribute("aria-expanded","false"),Pa===N&&(Pa=null)};return s.addEventListener("click",()=>{if(!a.hidden)return N();Pa?.(),Pa=N,k(),w(),a.hidden=!1,s.setAttribute("aria-expanded","true"),e.onOpen?.()}),v.addEventListener("click",()=>{N(),s.focus()}),a.addEventListener("keydown",I=>{I.key==="Escape"&&(N(),s.focus())}),w(),n}var cs=(e,t,o)=>Math.max(t,Math.min(o,e));function ds(e,t,o){let n=As(e);return zi({l:t(n.l),a:n.a*o,b:n.b*o})}function Xm(e,t){let o=t==="dark",n=o?.8:.6,s=As(e.background).l,r=o?cs(100-s,6,16):cs(100-s,92,97),i=d=>Math.abs(As(d).l-s),a={...e};a.background=ds(e.background,()=>r,n);for(let d of["surface","panel"]){let p=e[d];p&&(a[d]=ds(p,()=>o?cs(r+i(p)*1.2,r,26):cs(r+i(p)*1.2,r,100),n))}for(let d of["surfaceAlt","card"]){let p=e[d];p&&(a[d]=ds(p,()=>o?cs(r+i(p)*1.2,r+3,30):cs(r-i(p)*.4,82,r-3),n))}let l=(d,p)=>u=>cs(100-u,d,p);a.border=ds(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(a.borderStrong=ds(e.borderStrong,o?l(32,58):l(55,78),n)),a.text=ds(e.text,o?l(82,94):l(8,22),n),a.textMuted=ds(e.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=Ms(a.text,c,7),a.textMuted=Ms(a.textMuted,c,4.5),a.link=Ms(e.link,c,4.5),a.accent=Ms(e.accent,[a.background,a.surface],3),a.onAccent=Ms(e.onAccent,[a.accent],4.5),a}var ww={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Wc={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},ps={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},vw={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Km={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},To={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Ym=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Jm=["panel","card","borderStrong"],yw={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},xw={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},kw={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Sw={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},Ia=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function O(e,t={},o){let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return o!==void 0&&(n.textContent=o),n}function Ye(e,t={},o){let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return o!==void 0&&(n.textContent=o),n}var Cw=0;function K(e,t,o){let n=O("div",{class:"tune-row"});n.dataset.find=t;let s=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(s?.tagName==="WA-SWITCH")s.textContent=t;else if(s)s.setAttribute("label",t);else{let r=`tune-${++Cw}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=r,n.append(O("label",{for:r},t))}return n.append(o),e.append(n),n}var Uc="(max-width: 699px)",Gt="__none";function Ce(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",s=Ye("wa-select",{size:"small"});n&&s.setAttribute("placeholder",n);for(let i of n?e.slice(1):e)s.append(Ye("wa-option",{value:i.value||Gt},i.label));return(i=>{let a=i||(n?"":Gt);s.setAttribute("value",a),s.value=a})(t),s.addEventListener("change",()=>o(s.value===Gt?"":s.value)),s}function Qe(e,t,o,n,s,r){let i=O("span",{class:"tune-slider"}),a=Ye("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=O("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=O("output",{}),d=(String(o).split(".")[1]??"").length,p=u=>{let h=s(u),m=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=m?m[1]:h};return l.value=String(n),p(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),p(u),r(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(d));l.value=String(h),a.value=h,p(h),r(h)}),i.append(a,l,c),i}function qs(e,t){let o=Ye("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function Qm(e,t,o,n){let s=Ye("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return s.append(Ye("wa-icon",{name:e,label:t})),s.disabled=o,s.addEventListener("click",n),s}function oi(e,t,o,n){let s=Ye("wa-details",{class:e,summary:t,appearance:"plain"});return o&&s.setAttribute("open",""),n&&(s.addEventListener("wa-show",r=>r.target===s&&n(!0)),s.addEventListener("wa-hide",r=>r.target===s&&n(!1))),s}function ni(e,t,o,n){let s=O("div",{class:"tune-grad"}),r=O("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=rs({...t,shape:"linear",angle:90}),s.append(r);let i=(l,c)=>{l.stops=c.map(p=>({color:p.color,at:Math.round(p.at)}));let d=Qt(l);l.from=d[0].color,l.to=d[d.length-1].color},a=Qt(t);if(a.forEach((l,c)=>{let d=O("div",{class:"tune-grad-stop"}),p=`Color ${c+1}`;d.append(O("span",{class:"tune-grad-name"},p),ls({label:p,value:l.color,palette:n,onInput:h=>o(m=>{let f=Qt(m);f[c].color=h,i(m,f)})}));let u=Qe(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>o(m=>{let f=Qt(m);f[c].at=h,i(m,f)}));if(u.classList.add("tune-grad-at"),d.append(u),a.length>2){let h=O("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${p.toLowerCase()}`),h.addEventListener("click",()=>o(m=>{let f=Qt(m);f.splice(c,1),i(m,f)},!0)),d.append(h)}s.append(d)}),a.length<Ud){let l=O("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=Qt(c),p=0;for(let f=1;f<d.length;f++)d[f].at-d[f-1].at>d[p+1].at-d[p].at&&(p=f-1);let u=d[p],h=d[p+1],m=[1,3,5].map(f=>Math.round((parseInt(u.color.slice(f,f+2),16)+parseInt(h.color.slice(f,f+2),16))/2).toString(16).padStart(2,"0"));d.splice(p+1,0,{color:`#${m.join("")}`,at:(u.at+h.at)/2}),i(c,d)},!0)),s.append(l)}K(s,"Shape",Ce([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&K(s,t.shape==="conic"?"Starting angle":"Direction",Qe(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(K(s,"Center, left to right",Qe(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),K(s,"Center, top to bottom",Qe(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(s)}function eg(e,t){let o={},n=new Set,s="skin",r="",i=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>fs());let c=matchMedia(Uc);c.addEventListener("change",()=>fs());let d=null,p=null,u=null,h=null;function m(E,S,P,A){let L=`${s}:${S}`,_=n.has(L)||!a.has(s)&&!E.querySelector("wa-details.tune-group");_&&n.add(L);let j=oi("tune-group",S,_,W=>W?n.add(L):n.delete(L));return A&&j.append(O("p",{class:"tune-also"},`Also changes: ${A}.`)),P&&j.append(O("p",{class:"tune-note"},P)),E.append(j),j}function f(E,S,P){let A=Ye("wa-select",{size:"small",value:E||Gt});S&&A.append(Ye("wa-option",{value:Gt},typeof S=="string"?S:"Same as body text"));let L=t.fonts.some(_=>_.fonts.includes(E??""));E&&!L&&A.append(Ye("wa-option",{value:E},E));for(let _ of t.fonts){A.append(O("small",{},_.label));for(let j of _.fonts)A.append(Ye("wa-option",{value:j},j))}return A.value=E||Gt,A.addEventListener("change",()=>P(A.value===Gt?"":A.value)),A}let g=!1;function v(){if(g)return;g=!0;let E=t.fonts.flatMap(A=>A.fonts),S=[...new Set(E.join(""))].join(""),P=document.createElement("link");P.rel="stylesheet",P.href=`https://fonts.googleapis.com/css2?${E.map(A=>`family=${encodeURIComponent(A).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(S)}&display=swap`,document.head.append(P)}function y(E,S,P){let A=O("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),L=Ye("wa-select",{size:"small",value:E.font||Gt,class:"tune-words-font","aria-label":"Font"});L.append(Ye("wa-option",{value:Gt},"The layout's font"));for(let ce of t.fonts){L.append(O("small",{},ce.label));for(let re of ce.fonts){let Ie=Ye("wa-option",{value:re},re);Ie.style.fontFamily=`"${re}", system-ui, sans-serif`,L.append(Ie)}}E.font&&!t.fonts.some(ce=>ce.fonts.includes(E.font))&&L.append(Ye("wa-option",{value:E.font},E.font)),L.value=E.font||Gt,E.font&&(L.style.fontFamily=`"${E.font}", system-ui, sans-serif`),L.addEventListener("wa-show",v),L.addEventListener("pointerenter",v,{once:!0}),L.addEventListener("focusin",v,{once:!0}),L.addEventListener("change",()=>P(ce=>ce.font=L.value===Gt?void 0:L.value,!0)),A.append(L);let _=O("div",{class:"tune-words-strip"}),j=(ce,re,Ie,tt)=>{let ft=Ye("wa-button",{size:"small",appearance:Ie?"accent":"outlined",variant:Ie?"brand":"neutral",class:"tune-icon-btn",title:re});return ft.setAttribute("aria-pressed",String(Ie)),ft.append(Ye("wa-icon",{name:ce,label:re})),ft.addEventListener("click",tt),ft},W=Ye("wa-button-group",{label:"Bold, italic, underline"}),z=(E.weight??S.weight)>=600;W.append(j("text-b","Bold",z,()=>P(ce=>ce.weight=z?400:700,!0)),j("text-italic","Italic",E.italic===!0,()=>P(ce=>ce.italic=E.italic?void 0:!0,!0)),j("text-underline","Underline",E.underline===!0,()=>P(ce=>ce.underline=E.underline?void 0:!0,!0))),_.append(W);let M=Ye("wa-select",{size:"small",value:E.case??Gt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});M.append(Ye("wa-option",{value:Gt},"Aa"));for(let[ce,re]of Object.entries(tp))M.append(Ye("wa-option",{value:ce},re));M.value=E.case??Gt,M.addEventListener("change",()=>P(ce=>ce.case=M.value===Gt?void 0:M.value,!0)),_.append(M);let V=Ye("wa-button-group",{label:"Line up"});for(let[ce,re]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let Ie=E.align===ce;V.append(j(re,`Line up: ${op[ce]}`,Ie,()=>P(tt=>tt.align=Ie?void 0:ce,!0)))}_.append(V);let U=E.size??(Math.round(S.size)||16),ne=O("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),J=O("output",{"aria-live":"polite"},`${U} px`);E.size===void 0&&J.classList.add("tune-unset-out");let ie=ce=>P(re=>re.size=Math.min(ur[1],Math.max(ur[0],U+ce)),!0);if(ne.append(Qm("minus","Smaller text",U<=ur[0],()=>ie(-1)),J,Qm("plus","Bigger text",U>=ur[1],()=>ie(1))),_.append(ne),A.append(_),E.size!==void 0||E.font||E.weight!==void 0||E.italic!==void 0||E.underline!==void 0||E.case||E.align){let ce=O("button",{type:"button",class:"tune-link"},"Words back to the layout's own");ce.addEventListener("click",()=>P(re=>{for(let Ie of["size","font","weight","italic","underline","case","align"])delete re[Ie]},!0)),A.append(ce)}return A}function w(E,S){let P=O("section",{class:"tune-inspect","aria-label":"The element you picked"}),A=P,L={layout:O("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:O("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},_=n.has("insp-tab:style")||S.phone&&!n.has("insp-tab:layout")?"style":"layout",j=(F,D,oe=L.style)=>{let ae=`insp:${F}`,de=oi("tune-inspect-group",F,n.has(ae)||D&&!n.has(`!${ae}`),Ve=>{n.delete(Ve?`!${ae}`:ae),n.add(Ve?ae:`!${ae}`)});return oe.append(de),A=de,de},W=O("div",{class:"tune-inspect-head"}),z=S.name.indexOf(": "),M=O("div");M.append(O("h3",{},z>0?S.name.slice(0,z):S.name)),z>0&&M.append(O("p",{class:"tune-note tune-inspect-what"},S.name.slice(z+2))),W.append(M);let V=O("button",{type:"button",class:"pv-btn"},"Done");V.addEventListener("click",()=>t.pick?.(null)),W.append(V),A.append(W);let U=O("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[F,D]of[["layout","Layout"],["style","Style"]]){let oe=O("button",{type:"button",role:"tab",id:`tune-tab-${F}`,"aria-controls":`tune-pane-${F}`,"aria-selected":String(F===_)},D);oe.tabIndex=F===_?0:-1,oe.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${F}`);for(let[ae,de]of Object.entries(L))de.hidden=ae!==F;for(let ae of U.querySelectorAll("[role=tab]")){let de=ae===oe;ae.setAttribute("aria-selected",String(de)),ae.tabIndex=de?0:-1}}),oe.addEventListener("keydown",ae=>{if(ae.key!=="ArrowLeft"&&ae.key!=="ArrowRight")return;let de=U.querySelector(`[role=tab]:not(#${oe.id})`);de.click(),de.focus()}),U.append(oe)}P.append(U);for(let[F,D]of Object.entries(L))D.setAttribute("aria-labelledby",`tune-tab-${F}`),D.hidden=F!==_,P.append(D);if(A=L.layout,!S.phone&&S.piece){let[F,D,...oe]=S.piece.split("/"),ae=oe.join("/"),de=t.parts.find(H=>H.id===t.spec().parts[F]?.part),Ve=de?.slots?.[D],R=de?`${de.id}/${D}`:"";if(de&&ki(D)&&(!Ve||t.spec().layout?.canvases?.[R]||t.lib.canvases?.[R])){let H=O("div",{class:"tune-inspect-place"});H.append(O("p",{class:"tune-inspect-sub"},D===$t?"Where it sits in the header":`Where it sits in the post: ${Ro[D].toLowerCase()}`)),Pm(H,{section:F,slot:D,id:ae},{spec:t.spec,dispatch:te=>t.dispatch(te)},t.lib,{shade:G,shaded:Z,headerImage:{get:()=>t.spec().images.header??"",set:te=>te&&!/^https:\/\/[^\s"'<>()]+$/.test(te)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(le=>{te?le.images.header=te:delete le.images.header},!0),null)}}),L.layout.append(H)}if(Ve){let H=O("div",{class:"tune-inspect-place"});H.append(O("p",{class:"tune-inspect-sub"},`Where it sits in ${Ve.label.replace(/^The /,"the ")}`)),I(H,F,D,Ve,ae);let te=O("button",{type:"button",class:"tune-link"},`Every piece in ${Ve.label.replace(/^The /,"the ")}`);te.addEventListener("click",()=>{let pe=Km[F];pe&&(s=pe),n.add(`${s}:Layout`),fs(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),H.append(te);let le=t.splitParts?.(S.piece)??[];if(le.length){let pe=S.piece,De=O("button",{type:"button",class:"pv-btn"},"Split into pieces");De.addEventListener("click",()=>t.splitPiece?.(pe)),H.append(O("p",{class:"tune-note"},`Split it into ${le.join(", ")}, so each moves on its own.`),De)}L.layout.append(H);let Be=fo(t.spec(),t.lib).parts[t.spec().parts[F].part]?.slots[D]?.template,it=zo(F,Be??""),Le=O("details",{class:"tune-inspect-layers",open:""});Le.append(O("summary",{},"Layers")),Nc(Le,it,{spec:t.spec,dispatch:pe=>t.dispatch(pe),select:pe=>pe&&t.selectPiece?.(pe),selected:()=>S.piece??null},fo(t.spec(),t.lib)),L.layout.append(Le)}}let ne=S.address,J=t.spec().tokens.elements?.[ne]??{},ie=t.theme(),ce=t.spec().tokens.themes[ie],re=(F,D=!1)=>t.change(oe=>{let ae=oe.tokens.elements??={},de=ae[ne]??={};F(de);for(let Ve of Object.keys(de))de[Ve]===void 0&&delete de[Ve];Object.keys(de).length||delete ae[ne],Object.keys(ae).length||delete oe.tokens.elements},D),Ie=F=>F===""?void 0:F;if(K(L.layout,"Hide it",qs(!!J.hide,F=>re(D=>D.hide=F||void 0))),S.phone&&(L.layout.append(O("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),S.piece)){let[F,D]=S.piece.split("/"),oe=fo(t.spec(),t.lib).parts[t.spec().parts[F]?.part??""]?.slots[D]?.template;if(oe){let ae=O("details",{class:"tune-inspect-layers",open:""});ae.append(O("summary",{},"Layers")),Nc(ae,zo(F,oe),{spec:t.spec,dispatch:de=>t.dispatch(de),select:de=>de&&t.selectPiece?.(de),selected:()=>S.piece??null,phone:!0},fo(t.spec(),t.lib)),L.layout.append(ae)}}let tt=(F,D,oe,ae)=>{let de=D===void 0?"":typeof D=="string"?D:"own";K(A,F,Ce([{value:"",label:"The layout's own"},...Object.entries(xs).map(([Ve,R])=>({value:Ve,label:R.label})),{value:"own",label:"A color of my own"}],de,Ve=>re(R=>{if(Ve==="own"){let H=/^#[0-9a-f]{6}$/i.test(oe)?oe.toLowerCase():ce.accent;ae(R,{light:H,dark:H})}else ae(R,Ie(Ve))},!0))),D&&typeof D!="string"&&K(A,`${F}, ${ie} theme`,ls({label:F,value:D[ie],palette:me,onInput:Ve=>re(R=>ae(R,{...D,[ie]:Ve}))}))};j("Colors",!1),S.now.words!==!1&&tt("Text color",J.color,S.now.color,(F,D)=>F.color=D),A.append(O("p",{class:"tune-note"},/ornament/i.test(S.name)?t.spec().tokens.ornament.family==="none"?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let ft=O("div",{class:"tune-warnings","aria-live":"polite"});A.append(ft),p=()=>{if(ft.textContent="",S.now.words===!1)return;let F=t.spec(),D=t.theme(),oe=Oa(F,ne,D,S.seen?.theme===D?S.seen:void 0);if(!oe)return;let ae=oe.ratio.toFixed(2);if(oe.ratio>=Ut){ft.append(O("p",{class:"tune-ok"},`Easy to read: ${ae} to 1.`));return}ft.append(O("p",{class:"tune-warn-head"},`This text may be hard to read: ${ae} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let de=F.tokens.elements?.[ne]??{},Ve=D==="light"?"dark":"light",R=(pe,De)=>{let ze=F.tokens.themes[Ve]?ti(F,pe,Ve):null;return D==="light"?{light:De,dark:ze??De}:{light:ze??De,dark:De}},H=O("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),te=new Set,le=(pe,De,ze,at)=>{if(!De||te.has(pe+De+ze))return;te.add(pe+De+ze);let Rt=O("button",{type:"button",class:"tune-choice"}),lo=O("span",{class:"tune-sample","aria-hidden":"true"},"Aa");lo.style.color=De,lo.style.background=ze,Rt.append(lo,O("span",{},pe)),Rt.addEventListener("click",()=>re(at,!0)),H.append(Rt)},Be=oe.bgs[0],it=oe.bgs.every(pe=>ot(pe,"#000000")<ot(pe,"#ffffff"));if(oe.letters){ft.append(O("p",{class:"tune-note"},"The hardest part is the gradient color "+oe.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[pe,De,ze]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",it?"#ffffff":"#000000",7]]){let at=jn(oe.fg,oe.bgs,De,ze);at&&le(pe,at,Be,Rt=>Rt.color=R(de.color,at))}let Le=!de.fill?.layers?.length&&de.fill?.color?ti(F,de.fill.color,D):null;if(Le){let pe=ot(oe.fg,"#000000")<ot(oe.fg,"#ffffff"),De=jn(Le,[oe.fg],pe?"#ffffff":"#000000");De&&le(pe?"Lighter fill":"Darker fill",oe.fg,De,ze=>ze.fill={...ze.fill,color:R(de.fill?.color,De)})}H.childElementCount&&(ft.append(O("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),ft.append(H))},p(),j("Words",!S.now.pic).hidden=S.now.words===!1,L.style.prepend(A),A.append(y(J,S.now,re));let er=(F,D,oe,ae,de,Ve,R)=>{let H=J[D]??Math.min(ae,Math.max(oe,Math.round(Ve/de)*de)),te=K(A,F,Qe(oe,ae,de,H,R,le=>{te.classList.remove("tune-unset"),re(Be=>Be[D]=le)}));if(J[D]===void 0)te.classList.add("tune-unset");else{let le=O("button",{type:"button",class:"tune-link"},"Use the layout's own");le.addEventListener("click",()=>re(Be=>delete Be[D],!0)),te.append(le)}},tr=oi("tune-inspect-group tune-more","More word settings",n.has("insp:more"),F=>F?n.add("insp:more"):n.delete("insp:more"));A.append(tr);let or=A;A=tr,K(A,"Weight",Ce([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(F=>({value:String(F),label:ww[F]??String(F)}))],J.weight?String(J.weight):"",F=>re(D=>D.weight=F?Number(F):void 0))),er("Letter spacing","spacing",-2,20,.5,S.now.spacing,F=>`${F} px`),er("Line height","lineHeight",.8,3,.05,S.now.lineHeight||1.4,F=>`${F}\xD7`),A=or;let nr=oi("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(J.textGradient||J.stroke||J.textShadow),F=>F?n.add("insp:fx"):n.delete("insp:fx"));A.append(nr),A=nr,K(A,"Gradient letters",qs(!!J.textGradient,F=>re(D=>{F?D.textGradient={from:ce.accent,to:ce.text,angle:90,shape:"linear",stops:[{color:ce.accent,at:0},{color:ce.text,at:100}]}:delete D.textGradient},!0))),J.textGradient&&(A.append(O("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),ni(A,J.textGradient,(F,D)=>re(oe=>F(oe.textGradient),D),me));let xt=J.stroke?.width??0;if(K(A,"Outline",Qe(0,sp,.5,xt,F=>F?`${F} px`:"None",F=>re(D=>{F?D.stroke={width:F,color:D.stroke?.color??"text"}:delete D.stroke},!!F!=!!xt))),J.stroke&&tt("Outline color",J.stroke.color,ce.text,(F,D)=>F.stroke={width:F.stroke?.width??1,color:D??"text"}),K(A,"Text shadow",Ce([{value:"",label:"None"},...Object.entries(np).map(([F,D])=>({value:F,label:D}))],J.textShadow??"",F=>re(D=>D.textShadow=Ie(F)))),A=or,S.now.pic){if(j("Picture",!0),K(A,"Shape",Ce([{value:"",label:"The layout's own"},...Object.entries(lp).map(([F,D])=>({value:F,label:D}))],J.ratio??"",F=>re(D=>D.ratio=Ie(F),!0))),!S.now.framed){let F=Math.round(Math.min(Qo[1],Math.max(Qo[0],S.now.width||200))),D=J.box?.w&&J.box.w!=="auto"&&"px"in J.box.w?J.box.w.px:void 0,oe=K(A,"Width",Qe(Qo[0],Qo[1],1,D??F,ae=>`${ae} px`,ae=>{oe.classList.remove("tune-unset"),re(de=>de.box={...de.box,w:{px:ae}})}));if(D===void 0)oe.classList.add("tune-unset");else{let ae=O("button",{type:"button",class:"tune-link"},"Use the layout's own");ae.addEventListener("click",()=>re(de=>{let{w:Ve,...R}=de.box??{};de.box=Object.keys(R).length?R:void 0},!0)),oe.append(ae)}}K(A,"What stays in view",Ce([{value:"",label:"The layout's own"},...Object.entries(cp).map(([F,D])=>({value:F,label:D}))],J.focus??"",F=>re(D=>D.focus=Ie(F),!0))),A.append(O("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),L.style.prepend(A)}if(A=Nm({el:O,row:K,select:Ce,slider:Qe,checkbox:qs,group:(F,D)=>j(F,D),color:(F,D,oe,ae)=>tt(F,D,oe,ae),gradient:(F,D,oe)=>ni(F,D,oe,me)},{now:J,seen:{padX:S.now.padX,padY:S.now.padY,radius:S.now.radius,width:S.now.width},roles:{accent:ce.accent,surface:ce.surface,text:ce.text,border:ce.border},set:re,guarded:!!S.now.guard,framed:!!S.now.framed,memo:n,id:ne}),K(A,"Edge shape",Ce([{value:"",label:"Straight (the layout's own)"},...Object.entries(rp).map(([F,D])=>({value:F,label:D}))],J.edge?.shape??"",F=>re(D=>{F?D.edge={shape:F,side:D.edge?.side??"bottom",size:D.edge?.size??12}:delete D.edge},!0))),J.edge){let F=J.edge;K(A,"Shaped side",Ce(Object.entries(ip).map(([D,oe])=>({value:D,label:oe})),F.side,D=>re(oe=>oe.edge={...F,side:D}))),K(A,"Edge size",Qe(cl[0],cl[1],1,F.size,D=>`${D} px`,D=>re(oe=>oe.edge={...oe.edge,size:D}))),A.append(O("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}K(A,"Texture",Ce([{value:"",label:"None"},...Object.entries(ap).map(([F,D])=>({value:F,label:D}))],J.texture?.kind??"",F=>re(D=>{F?D.texture={kind:F,strength:D.texture?.strength??.12}:delete D.texture},!0))),J.texture&&K(A,"Texture strength",Qe(3,50,1,Math.round(J.texture.strength*100),F=>`${F} %`,F=>re(D=>D.texture={...D.texture,strength:F/100})));{let F=K(A,"How solid",Qe(10,100,5,Math.round((J.opacity??(S.now.opacity||1))*100),D=>`${D} %`,D=>{F.classList.remove("tune-unset"),re(oe=>oe.opacity=D/100)}));J.opacity===void 0&&F.classList.add("tune-unset")}let Pn=O("div",{class:"tune-inspect-foot"});S.parents.length&&K(Pn,"Pick the box around it",Ce([{value:"",label:"Choose a bigger box\u2026"},...S.parents.map(F=>({value:F.address,label:F.name}))],"",F=>F&&t.pick?.(F))),L.layout.append(Pn),P.append(O("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let ms=O("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");ms.disabled=!t.spec().tokens.elements?.[ne],ms.addEventListener("click",()=>t.change(F=>{delete F.tokens.elements?.[ne],F.tokens.elements&&!Object.keys(F.tokens.elements).length&&delete F.tokens.elements},!0)),P.append(ms),E.append(P)}function b(E,S,P,A){let L=[],_=jc.filter(([ie])=>ie===E).map(([,ie])=>ie),j=_.map(ie=>S[ie]),W=S[A[0]??_[0]],z=(ie,ce,re,Ie,tt)=>{!re||L.some(ft=>ft.role===ce&&ft.color===re)||L.push({label:ie,role:ce,color:re,fg:Ie,bg:tt})},M=To[E].toLowerCase(),V=jn(S[E],j,"#000000"),U=jn(S[E],j,"#ffffff");z(`Darker ${M}`,E,V,V??"",W),z(`Lighter ${M}`,E,U,U??"",W);let ne=j.every(ie=>ot(ie,"#000000")<ot(ie,"#ffffff")),J=jn(S[E],j,ne?"#ffffff":"#000000",7);z(`Extra clear ${M}`,E,J,J??"",W);for(let ie of A){if(ie==="panel"||ie==="card"||!P[ie])continue;let ce=ot(S[E],"#000000")<ot(S[E],"#ffffff"),re=jn(P[ie],[S[E]],ce?"#ffffff":"#000000");z(`${ce?"Lighter":"Darker"} ${To[ie].toLowerCase()}`,ie,re,S[E],re??"")}return L}function k(){let E=t.spec(),S=t.theme();if(p?.(),d){d.textContent="";let P=Wm(E).filter(A=>A.message.startsWith(`${S} theme`));if(!P.length)h=null,d.append(O("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(O("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let A=O("ul",{class:"tune-warn"}),L=On(E,S),_=E.tokens.themes[S],j=new Map;for(let W of P){let z=W.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(z&&z[1]in To){let M=z[1];j.set(M,[...j.get(M)??[],z[2]]),A.append(O("li",{},`${To[M]} on ${To[z[2]].toLowerCase()}: ${z[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(z=W.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let M=z[1],V=O("li",{},`Text you styled yourself, on its fill: ${z[2]} to 1. `);if(t.pick){let U=O("button",{type:"button",class:"tune-link"},"Show it");U.addEventListener("click",()=>t.pick?.(M)),V.append(U)}A.append(V)}else A.append(O("li",{},W.message.replace(/^\w+ theme: /,"")))}d.append(A),h&&!j.has(h)&&(h=null);for(let[W,z]of j){let M=O("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===W)},`Fix ${To[W].toLowerCase()}`);M.addEventListener("click",()=>{h=h===W?null:W,k()}),d.append(M)}if(h){let W=h,z=O("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${To[W].toLowerCase()}`});z.append(O("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let V of b(W,L,_,j.get(W))){let U=O("button",{type:"button",class:"tune-choice"}),ne=O("span",{class:"tune-sample","aria-hidden":"true"},"Aa");ne.style.color=V.fg,ne.style.background=V.bg,U.append(ne,O("span",{},V.label)),U.addEventListener("click",()=>{h=null,t.change(J=>{J.tokens.themes[S][V.role]=V.color},!0)}),z.append(U)}let M=O("button",{type:"button",class:"pv-btn"},"Keep my colors");M.addEventListener("click",()=>{h=null,k()}),z.append(M),d.append(z)}}}if(d){let P=Gm(E).filter(A=>A.severity==="hard");if(P.length){let A=O("div",{class:"tune-copyright",role:"status"});A.append(O("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let L=O("ul");for(let _ of P)L.append(O("li",{},_.message.replace("Jcink's copyright ","")));A.append(L),d.prepend(A)}}if(u){let P=Um(E);u.textContent=P.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!P.length}}let $;function N(E,S){let A=t.spec().parts[S],L="navigation.none",_=O("div",{class:"tune-part"});if(S==="navigation"&&t.parts.some(z=>z.id===L)){let z=A.part===L,M=O("label",{class:"tune-check"});M.append(qs(z,V=>t.change(U=>{if(V){$=U.parts.navigation;let ne=U.parts.navigation.modifiers.phonebar;U.parts.navigation={part:L,modifiers:ne===void 0?{}:{phonebar:ne}}}else U.parts.navigation=$??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),_.append(M)}let j=t.parts.filter(z=>z.section===S&&z.id!==L);A.part!==L&&K(_,Wc[S],Ce(j.map(z=>({value:z.id,label:z.name})),A.part,z=>t.change(M=>{let V=t.parts.find(Ie=>Ie.id===z)?.modifiers??{},U=Object.fromEntries(Object.entries(M.parts[S].modifiers).filter(([Ie,tt])=>V[Ie]?.values.includes(tt))),ne=M.parts[S].part;M.parts[S]={part:z,modifiers:U};let J=M.layout?.boxes??{},ie=`slot:${ne}/`,ce=t.lib.parts[z]?.slots??{},re=[];for(let Ie of Object.keys(J)){let tt=Ie.startsWith(ie)?Ie.slice(ie.length):null;tt===null||!(tt in ce)||(J[Dt(z,tt)]=J[Ie],re.push(Dt(z,tt)))}if(Mi(M),Op(M,t.lib),re.length&&_i(M,t.lib).length)for(let Ie of re)delete M.layout?.boxes[Ie];M.layout&&Ai(M.layout)&&delete M.layout},!0)));let W=t.parts.find(z=>z.id===A.part);for(let[z,M]of Object.entries(W?.modifiers??{})){let V=A.modifiers[z]??M.default;K(_,M.label,Ce(M.values.map(U=>({value:String(U),label:Sw[String(U)]??Ia(U)})),String(V),U=>t.change(ne=>{let J=M.values.find(ie=>String(ie)===U);ne.parts[S].modifiers[z]=J}))).classList.add("tune-sub")}for(let[z,M]of Object.entries(W?.slots??{}))I(_,S,z,M);E.append(_)}function I(E,S,P,A,L){zm(E,L!==void 0?{section:S,slot:P,id:L}:{section:S,slot:P},{spec:t.spec,dispatch:j=>t.dispatch(j)},fo(t.spec(),t.lib),{label:A.label,...A.facts?{facts:A.facts}:{},shade:G,shaded:Z})}function G(E){t.change(S=>{let P=S.tokens.elements??={};P[E]={...P[E],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function Z(E){return!!t.spec().tokens.elements?.[E]?.fill?.color}function me(){let E=t.spec().tokens.themes[t.theme()];return E?[...Ym,...Jm].flatMap(S=>E[S]?[{label:To[S],hex:E[S]}]:[]):[]}function Pe(E){let S=t.spec().tokens.toggle??{spot:"corner",look:"icon"},P=(A,L=!1)=>t.change(_=>A(_.tokens.toggle??={spot:"corner",look:"icon"}),L);if(K(E,"Toggle sits",Ce([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],S.spot,A=>P(L=>L.spot=A))).classList.add("tune-sub"),K(E,"Toggle shows",Ce([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],S.look,A=>P(L=>L.look=A,!0))).classList.add("tune-sub"),S.look==="custom"){let A="An emoji, a word up to 12 letters, or an image address that starts with https://",L=O("p",{class:"tune-note"},A);for(let[_,j]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let W=O("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:_==="light"?"\u{1F319}":"\u2600\uFE0F"});W.value=S.custom?.[_]??"",W.addEventListener("change",()=>{let z=W.value.trim();if(z&&!Bd(z)){L.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}L.textContent=A,P(M=>{M.custom??={},z?M.custom[_]=z:delete M.custom[_]})}),K(E,j,W).classList.add("tune-sub")}E.append(L)}E.append(O("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function we(E,S){if(c.matches)return;let P=m(E,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let A of S)N(P,A)}function T(E,S,P){let A=t.spec().tokens.typography,L=m(E,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",P);for(let _ of S)K(L,xd[_],f(A.spotFonts?.[_],"Keep the skin's font",j=>t.change(W=>{let z=W.tokens.typography,M={...z.spotFonts??{}};j?M[_]=j:delete M[_],Object.keys(M).length?z.spotFonts=M:delete z.spotFonts})))}function B(E,S){let P=t.spec().tokens.shape,A=m(E,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let L of S){A.append(O("p",{class:"tune-sub-head"},Sd[L]));let _=P.corners?.[L]??{},j=O("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let W of li){let z=K(A,Cd[W],Qe(0,Ed,1,_[W]??P.radiusPx,M=>`${M}px`,M=>t.change(V=>{let U=V.tokens.shape.corners??={};(U[L]??={})[W]=M})));z.classList.add("tune-corner"),_[W]===void 0&&z.classList.add("tune-unset"),z.querySelector(".tune-slider").addEventListener("input",()=>{z.classList.remove("tune-unset"),j.disabled=!1})}j.disabled=!P.corners?.[L],j.addEventListener("click",()=>t.change(W=>{let z=W.tokens.shape.corners;z&&(delete z[L],Object.keys(z).length||delete W.tokens.shape.corners)},!0)),A.append(j)}}function q(E,S,P){let A=t.spec(),L=m(E,S==="small"?"Small pictures":Od[S],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,P),_=A.tokens.avatars?.[S]??{},j=(M,V)=>t.change(U=>{let ne=U.tokens.avatars??={},J=ne[S]??={};V?J[M]=V:delete J[M],Object.keys(J).length||delete ne[S],Object.keys(ne).length||delete U.tokens.avatars},!0),W=M=>[{value:"",label:"The layout's own"},...Object.entries(M).map(([V,U])=>({value:V,label:U}))];K(L,"Shape",Ce(W(Rd),_.shape??"",M=>j("shape",M))),K(L,"Frame",Ce(W(_d),_.frame??"",M=>j("frame",M))),K(L,"Frame color",Ce(W(Pd),_.frameColor??"",M=>j("frameColor",M))),K(L,"Keep in view",Ce(W(Id),_.focus??"",M=>j("focus",M)));let z=O("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");z.disabled=!A.tokens.avatars?.[S],z.addEventListener("click",()=>t.change(M=>{M.tokens.avatars&&(delete M.tokens.avatars[S],Object.keys(M.tokens.avatars).length||delete M.tokens.avatars)},!0)),L.append(z)}function ee(E,S){let P=t.spec(),A=Xd[S];if(!A.parts.includes(P.parts[A.section].part))return;let L=m(E,Zd[S],S==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),_=P.tokens.covers?.[S],j=P.tokens.themes[P.tokens.themes.light?"light":"dark"],W=S==="header"?Kd:[...Gd],z=(M,V=!1)=>t.change(U=>M(U.tokens.covers[S]),V);if(K(L,"Fill",Ce([{value:"",label:"The layout's own"},...W.map(M=>({value:M,label:qd[M]}))],_?.fill??"",M=>t.change(V=>{let U=V.tokens.covers??={};if(!M)delete U[S];else{let ne=U[S]??{fill:M};ne.fill=M,M==="color"&&(ne.color??=j.accent),M==="gradient"&&(ne.gradient??={from:j.accent,to:j.background,angle:180,shape:"linear",stops:[{color:j.accent,at:0},{color:j.background,at:100}]}),U[S]=ne}Object.keys(U).length||delete V.tokens.covers},!0))),!!_){if(_.fill==="image"){let M=O("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});M.value=_.image??"";let V="Upload it to your board's File Manager, then paste its address.",U=O("p",{class:"tune-note"},V);M.addEventListener("change",()=>{let ne=M.value.trim();if(ne&&!/^https:\/\/[^\s"'<>()]+$/.test(ne))return void(U.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");U.textContent=V,z(J=>{ne?J.image=ne:delete J.image},!0)}),K(L,"Picture address",M),L.append(U)}if(_.fill==="field"&&L.append(O("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),_.fill==="group"&&L.append(O("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),_.fill==="color"&&K(L,"Color",ls({label:"Cover color",value:_.color??j.accent,palette:me,onInput:M=>z(V=>V.color=M)})),_.fill==="gradient"&&_.gradient&&ni(L,_.gradient,(M,V)=>z(U=>M(U.gradient),V),me),_.fill==="blur"||_.fill==="field"||_.fill==="image"){let M=_.blur??(_.fill==="image"?0:24);K(L,"Blur",Qe(0,40,1,M,V=>V?`${V}px`:"Sharp",V=>z(U=>U.blur=V)))}}}let Y={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Q(E,S,P,A="Ornaments"){let L=t.spec().tokens.ornament,_=m(E,A,"");if(L.family==="none"){_.append(O("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let j=L.places??js(L),W=M=>t.change(V=>{let U=structuredClone(V.tokens.ornament.places??js(V.tokens.ornament));M(U),V.tokens.ornament.places=U}),z=(M,V,U)=>{let ne=O("label",{class:"tune-check"});ne.append(qs(V,U),document.createTextNode(M)),_.append(ne)};for(let M of S)z(Y[M],j[M],V=>W(U=>U[M]=V));for(let M of P)z(`Corners on ${kw[M].toLowerCase()}`,j.corners.includes(M),V=>W(U=>{U.corners=V?[...new Set([...U.corners,M])]:U.corners.filter(ne=>ne!==M)}))}function We(E){let S=t.spec(),P=t.theme(),A=m(E,"Board name","Your own words."),L=O("input",{type:"text",maxlength:"80"});L.value=S.board.name,L.addEventListener("input",()=>t.change(R=>R.board.name=L.value.trim()||"Your Board")),K(A,"Name",L);let _=O("input",{type:"text",maxlength:"160"});_.value=S.board.tagline,_.addEventListener("input",()=>t.change(R=>R.board.tagline=_.value.trim())),K(A,"Tagline",_);let j=m(E,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),W=S.tokens.themes,z=W.light&&W.dark?"both":W.light?"light":"dark";K(j,"This skin has",Ce([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],z,R=>t.change(H=>{let te=H.tokens.themes;for(let le of["light","dark"]){let Be=le==="light"?"dark":"light",it=R==="both"||R===le;it&&!te[le]&&(te[le]=o[le]??Xm(te[Be],le)),!it&&te[le]&&(o[le]=te[le],delete te[le])}te[te.defaultTheme]||(te.defaultTheme=te.light?"light":"dark")},!0))),z==="both"&&(K(j,"First theme",Ce([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],W.defaultTheme,R=>t.change(H=>H.tokens.themes.defaultTheme=R))),Pe(j)),j.append(O("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let M=S.tokens.themes.extra??[],V=t.extra?.()??null,U=m(E,"Extra themes",`Up to ${sl} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(M.forEach((R,H)=>{let te=O("input",{type:"text",maxlength:String(Nd),"aria-label":`Name of extra theme ${H+1}`});te.value=R.name,te.addEventListener("change",()=>{let Le=te.value.replace(/[<>]/g,"").trim();Le&&Le!==R.name&&t.change(pe=>pe.tokens.themes.extra[H].name=Le,!0)}),K(U,`Theme ${H+1} name`,te),K(U,"Built on",Ce([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],R.base,Le=>t.change(pe=>pe.tokens.themes.extra[H].base=Le,!0)));let le=O("div",{class:"tune-row tune-add"}),Be=O("button",{type:"button",class:"pv-btn"},V===H+1?"On screen":"View this theme");Be.setAttribute("aria-pressed",String(V===H+1)),Be.addEventListener("click",()=>t.viewExtra?.(V===H+1?null:H+1));let it=O("button",{type:"button",class:"pv-btn"},"Remove");it.addEventListener("click",()=>{V&&t.viewExtra?.(null),t.change(Le=>{Le.tokens.themes.extra.splice(H,1),Le.tokens.themes.extra.length||delete Le.tokens.themes.extra},!0)}),le.append(Be,it),U.append(le)}),M.length<sl){let R=O("button",{type:"button",class:"pv-btn"},"Add a theme");R.addEventListener("click",()=>{let te=M.length+1;t.change(le=>{let Be=le.tokens.themes,it=Be[P]?P:Be.defaultTheme;(Be.extra??=[]).push({name:`Theme ${te+2}`,base:it,colors:JSON.parse(JSON.stringify(Be[it]))})},!0),t.viewExtra?.(te)});let H=O("div",{class:"tune-row tune-add"});H.append(R),U.append(H)}z!=="both"&&M.length&&Pe(U);let ne=V?M[V-1]:void 0,J=R=>ne?R.tokens.themes.extra[V-1].colors:R.tokens.themes[P],ie=m(E,`Colors (${ne?ne.name:P} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),ce=J(S),re=O("div",{class:"tune-colors"});for(let R of[...Ym,...Jm.filter(H=>ce[H])]){let H=yw[R],te=ls({label:To[R],value:ce[R],onInput:le=>t.change(Be=>J(Be)[R]=le),onOpen:()=>t.showColor?.(J(t.spec())[R],xw[R]??"fill"),palette:me,against:()=>{let le=H&&J(t.spec())[H];return le?{label:To[H].toLowerCase(),hex:le}:void 0}});K(re,To[R],te)}ie.append(re),d=O("div",{class:"tune-warnings","aria-live":"polite"}),ie.append(d);let Ie={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},tt={};try{let R=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of R.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(tt[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let ft=m(E,`Member group colors (${P} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[R,H]of Object.entries(S.tokens.groupColors).sort((te,le)=>Number(te[0])-Number(le[0]))){let te=ls({label:`Group ${R}`,value:typeof H=="string"?H:H[P],onInput:Le=>t.change(pe=>{let De=pe.tokens.groupColors[R],ze=typeof De=="string"?{light:De,dark:De}:{...De};ze[P]=Le,pe.tokens.groupColors[R]=ze}),onOpen:()=>{let Le=t.spec().tokens.groupColors[R];Le&&t.showColor?.(typeof Le=="string"?Le:Le[P],"text")},palette:me,against:()=>({label:"panels",hex:t.spec().tokens.themes[P].surface})}),le=tt[R]||Ie[R],Be=K(ft,le?`Group ${R} (${le})`:`Group ${R}`,te),it=O("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${R}`},"Remove");it.addEventListener("click",()=>t.change(Le=>delete Le.tokens.groupColors[R],!0)),Be.classList.add("tune-gc"),Be.append(it)}let er=O("div",{class:"tune-row tune-add"}),tr=O("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),or=O("button",{type:"button",class:"pv-btn"},"Add a group");or.addEventListener("click",()=>{let R=String(Math.trunc(Number(tr.value)));if(!/^[1-9]\d{0,2}$/.test(R)||R in S.tokens.groupColors)return;let H=S.tokens.themes[P].link;t.change(te=>te.tokens.groupColors[R]=H,!0)}),er.append(tr,or),ft.append(er);let nr=Object.keys(tt).filter(R=>!(R in S.tokens.groupColors));if(nr.length){let R=O("div",{class:"tune-row tune-add"});R.append(O("span",{class:"tune-note"},"From your brief:"));for(let H of nr){let te=O("button",{type:"button",class:"pv-btn"},tt[H]?`Add ${tt[H]} (${H})`:`Add group ${H}`);te.addEventListener("click",()=>t.change(le=>le.tokens.groupColors[H]=S.tokens.themes[P].link,!0)),R.append(te)}ft.append(R)}let xt=m(E,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${P} theme.`),Pn=is(S);if(K(xt,"Behind the page",Ce([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],Pn,R=>t.change(H=>{let te=H.tokens.backdrop??={kind:"plain"};if(te.kind=R,R==="gradient"&&!te.gradient){let le=Be=>{let it=H.tokens.themes[Be]??H.tokens.themes[Be==="light"?"dark":"light"];return{from:it.background,to:it.surfaceAlt,angle:180,shape:"linear"}};te.gradient={light:le("light"),dark:le("dark")}}},!0))),Pn==="photo"||Pn==="plain"&&S.tokens.backdrop?.kind!=="plain"){let R=O("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});R.value=S.images.background?.startsWith("blob:")?"":S.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",te=O("p",{class:"tune-note"},H);R.addEventListener("change",()=>{let Le=R.value.trim();if(Le&&!/^https:\/\/[^\s"'<>()]+$/.test(Le)){te.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}te.textContent=H,t.change(pe=>{Le?pe.images.background=Le:delete pe.images.background,pe.tokens.backdrop&&(pe.tokens.backdrop.kind="photo")},!0)}),K(xt,"Background photo",R),xt.append(te);let le=O("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});le.addEventListener("change",()=>{let Le=le.files?.[0];Le&&t.change(pe=>{pe.images.background?.startsWith("blob:")&&URL.revokeObjectURL(pe.images.background),pe.images.background=URL.createObjectURL(Le),pe.tokens.backdrop&&(pe.tokens.backdrop.kind="photo")},!0)});let Be=O("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Be.append(le);let it=O("div",{class:"tune-row"});if(it.append(Be),xt.append(it),S.images.background?.startsWith("blob:")&&xt.append(O("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),S.images.background){let Le=S.tokens.backgroundDim[P];K(xt,"Photo brightness",Qe(.1,1.5,.05,Le.brightness,ze=>`${Math.round(ze*100)}%`,ze=>t.change(at=>at.tokens.backgroundDim[P].brightness=ze))),K(xt,"Photo color",Qe(0,2,.05,Le.saturation,ze=>ze===0?"Gray":`${Math.round(ze*100)}%`,ze=>t.change(at=>at.tokens.backgroundDim[P].saturation=ze)));let pe=S.tokens.backdrop?.overlay?.[P],De=S.tokens.themes[P];if(K(xt,`Over the photo (${P} theme)`,Ce([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],pe?pe.gradient?"gradient":"color":"none",ze=>t.change(at=>{let Rt=at.tokens.backdrop??={kind:"photo"},lo=Rt.overlay??={};if(ze==="none")delete lo[P];else{let Ka=lo[P]??{color:De.background,strength:.4};ze==="gradient"?Ka.gradient??={from:De.background,to:De.text,angle:180,shape:"linear",stops:[{color:De.background,at:0},{color:De.text,at:100}]}:delete Ka.gradient,lo[P]=Ka}Object.keys(lo).length||delete Rt.overlay},!0))),pe){let ze=(at,Rt=!1)=>t.change(lo=>at(lo.tokens.backdrop.overlay[P]),Rt);pe.gradient?ni(xt,pe.gradient,(at,Rt)=>ze(lo=>at(lo.gradient),Rt),me):K(xt,"Overlay color",ls({label:"Overlay color",value:pe.color,palette:me,onInput:at=>ze(Rt=>Rt.color=at)})),K(xt,"How strongly it covers the photo",Qe(0,1,.05,pe.strength,at=>`${Math.round(at*100)}%`,at=>ze(Rt=>Rt.strength=at)))}}}Pn==="gradient"&&ni(xt,S.tokens.backdrop.gradient[P],(R,H)=>t.change(te=>R(te.tokens.backdrop.gradient[P]),H),me);let ms=S.tokens.panelOpacity[P];K(xt,"Cards",Qe(0,1,.05,ms.card,R=>`${Math.round(R*100)}% solid`,R=>t.change(H=>H.tokens.panelOpacity[P].card=R))),K(xt,"Large panels",Qe(0,1,.05,ms.panel,R=>`${Math.round(R*100)}% solid`,R=>t.change(H=>H.tokens.panelOpacity[P].panel=R))),xt.append(O("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let F=S.tokens.typography,D=m(E,"Fonts and sizes","Each area can also give single spots a font of their own.");K(D,"Headings",f(F.headingFont,!1,R=>t.change(H=>H.tokens.typography.headingFont=R))),K(D,"Body text",f(F.bodyFont,!1,R=>t.change(H=>H.tokens.typography.bodyFont=R))),K(D,"Labels and buttons",f(F.labelFont,!0,R=>t.change(H=>{R?H.tokens.typography.labelFont=R:delete H.tokens.typography.labelFont}))),K(D,"Text size",Qe(13,20,.5,F.baseSizePx,R=>`${R}px`,R=>t.change(H=>H.tokens.typography.baseSizePx=R))),K(D,"Step between sizes",Qe(1.1,1.4,.01,F.scaleRatio,R=>R.toFixed(2),R=>t.change(H=>H.tokens.typography.scaleRatio=R))),K(D,"Text size button",qs(S.tokens.extras.fontSizeToggle,R=>t.change(H=>H.tokens.extras.fontSizeToggle=R))),D.append(O("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),K(D,"Jcink copyright notice",Ce(Ad.map(R=>({value:R,label:Md[R]})),F.copyrightSize??"jcink",R=>t.change(H=>{R==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=R}))),u=O("p",{class:"tune-warn-head",role:"status"}),D.append(u);let oe=S.tokens.shape,ae=m(E,"Shape and spacing","Each area can also shape the corners of its own boxes.");K(ae,"Corner roundness",Qe(0,32,1,oe.radiusPx,R=>`${R}px`,R=>t.change(H=>H.tokens.shape.radiusPx=R))),K(ae,"Border width",Qe(0,4,.5,oe.borderWidthPx,R=>`${R}px`,R=>t.change(H=>H.tokens.shape.borderWidthPx=R))),K(ae,"Shadows",Ce(["none","soft","strong"].map(R=>({value:R,label:Ia(R)})),oe.shadow,R=>t.change(H=>H.tokens.shape.shadow=R))),K(ae,"Spacing",Ce([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],oe.density,R=>t.change(H=>H.tokens.shape.density=R))),K(ae,"Page width",Ce($d.map(R=>({value:R,label:Ld[R]})),oe.pageWidth??"boxed",R=>t.change(H=>{R==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=R})));let de=S.tokens.ornament,Ve=m(E,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(K(Ve,"Style",Ce(mc.map(R=>({value:R,label:R==="deco"?"Art Deco":Ia(R)})),de.family,R=>t.change(H=>{H.tokens.ornament.family=R,R!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),de.family!=="none"){K(Ve,"Detail",Qe(0,1,.05,de.ornate??.5,te=>te<.34?"Plain":te<.67?"Medium":"Ornate",te=>t.change(le=>le.tokens.ornament.ornate=te)));let R=O("button",{type:"button",class:"pv-btn"},"Try another design");R.addEventListener("click",()=>t.change(te=>te.tokens.ornament.seed=(te.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=O("div",{class:"tune-row"});H.append(R),Ve.append(H)}Q(E,["headings","marks"],[],"Ornaments on every heading"),Oe(E),Ue(E)}function Oe(E){let S=Object.entries(t.fieldRoles?.()??{}).filter(([z])=>!z.startsWith("field_"));if(!S.length)return;let P=t.spec(),A=Dm(),L=m(E,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),_=(z,M)=>t.change(V=>{M?V.fields[z]=M:delete V.fields[z]},!0);if(A.length){let z=O("button",{type:"button",class:"pv-btn"},"Match my fields by name"),M=O("p",{class:"tune-note",role:"status"});z.addEventListener("click",()=>{let U=Bm(Object.fromEntries(S),A);t.change(ne=>{for(let[J]of S)delete ne.fields[J];Object.assign(ne.fields,U)},!0),M.textContent=`Matched ${Object.keys(U).length} of ${S.length} spots. Check each one below.`});let V=O("div",{class:"tune-row"});V.append(z),L.append(V,M)}else{let z=O("p",{class:"tune-note"}),M=O("a",{href:"/skin-builder/brief/"},"your brief");z.append("List your board's fields in ",M," to pick them by name. Or type each field's number from your Admin CP."),L.append(z)}for(let[z,M]of S){let V=P.fields[z],U;if(A.length){let J=[{value:"",label:"Not on my board"},...A.map(ie=>({value:String(ie.id),label:ie.name?`Field ${ie.id}: ${ie.name}`:`Field ${ie.id}`}))];V&&!A.some(ie=>ie.id===V)&&J.push({value:String(V),label:`Field ${V}`}),U=Ce(J,V?String(V):"",ie=>_(z,ie?Number(ie):null))}else{let J=O("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});J.value=V?String(V):"",J.addEventListener("change",()=>{let ie=Math.trunc(Number(J.value));_(z,J.value.trim()&&ie>=1&&ie<=999?ie:null)}),U=J}let ne=K(L,Ta(M.label),U);M.label!==Ta(M.label)&&(ne.title=M.label)}let j=O("button",{type:"button",class:"pv-btn"},"Download field sheet");j.addEventListener("click",()=>{let z=t.spec(),M=Vm(z.skinName,Hm(t.fieldRoles?.()??{},z.fields)),V=O("a",{href:URL.createObjectURL(new Blob([M],{type:"text/html"})),download:`${z.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(V),V.click(),V.remove(),setTimeout(()=>URL.revokeObjectURL(V.href),1e3)});let W=O("div",{class:"tune-row"});W.append(j),L.append(W)}function Ue(E){let S=t.spec().tokens.buttons??{},P=m(E,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),A=(L,_,j=!1)=>t.change(W=>{let z=W.tokens.buttons??={},M=z[L]??{show:"words"};_(M),M.show==="words"&&!M.words&&!M.emoji?delete z[L]:z[L]=M,Object.keys(z).length||delete W.tokens.buttons},j);for(let[L,_]of[["large","Topic and forum buttons"],["small","Post buttons"]]){P.append(O("p",{class:"tune-subhead"},_));for(let j of ci.filter(W=>zn[W].size===L)){let W=S[j],z=zn[j].label;K(P,z,Ce(Object.keys(rl).map(V=>({value:V,label:rl[V]})),W?.show??"words",V=>A(j,U=>U.show=V,!0)));let M=W?.show??"words";if(M!=="emoji"){let V=O("input",{type:"text",maxlength:String(Dd),placeholder:z});V.value=W?.words??"",V.addEventListener("change",()=>{let U=V.value.trim().replace(/[<>]/g,"");V.value=U,A(j,ne=>{U&&U!==z?ne.words=U:delete ne.words})}),K(P,"Words",V).classList.add("tune-sub")}if(M!=="words"){let V=O("p",{class:"tune-note"}),U=O("input",{type:"text",maxlength:"12",spellcheck:"false"});U.value=W?.emoji??"",U.addEventListener("change",()=>{let J=U.value.trim();if(J&&!di(J)){V.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}V.textContent=J?"":"Add an emoji. Until then the button shows its words.",A(j,ie=>{J?ie.emoji=J:delete ie.emoji})}),W?.emoji||(V.textContent="Add an emoji. Until then the button shows its words.");let ne=K(P,"Emoji",U);ne.classList.add("tune-sub"),V.id=`${U.id}-note`,U.setAttribute("aria-describedby",V.id),ne.after(V)}}}}function se(E){let S=t.spec().tokens.menuIcons,P=m(E,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(K(P,"Menu links show",Ce([{value:"",label:"Words only (the layout's own)"},...Object.entries(zd).map(([L,_])=>({value:L,label:_}))],S?.show??"",L=>t.change(_=>{L?_.tokens.menuIcons={..._.tokens.menuIcons??{tile:"none"},show:L}:delete _.tokens.menuIcons},!0))),!S)return;K(P,"Tile",Ce(Object.entries(Fd).map(([L,_])=>({value:L,label:_})),S.tile,L=>t.change(_=>_.tokens.menuIcons.tile=L)));let A=S.size??(S.show==="icons"?20:16);K(P,"Icon size",Qe(nl[0],nl[1],1,A,L=>`${L} px`,L=>t.change(_=>_.tokens.menuIcons.size=L)))}function ge(E){we(E,["header","navigation"]),T(E,["board","nav"]),se(E),B(E,["header","navigation"]),ee(E,"header"),Q(E,["header"],[])}function ct(E){let S=t.spec().tokens.forumImages;we(E,["index","boardStats"]),T(E,["category","forum"],"forum titles on the Topic list too");let P=m(E,"Forum images","Admins paste an image into each forum's description.");K(P,"Style",Ce([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],S.style,L=>t.change(_=>_.tokens.forumImages.style=L))),K(P,"Shape",Ce([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],S.shape,L=>t.change(_=>_.tokens.forumImages.shape=L))),!!t.parts.find(L=>L.id===t.spec().parts.index.part)?.slots?.row?.grid?P.append(O("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):K(P,"Where it sits",Ce([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],S.place??"auto",L=>t.change(_=>_.tokens.forumImages.place=L))),K(P,"Keep in view",Ce(["top","center","bottom"].map(L=>({value:L,label:Ia(L)})),S.focus,L=>t.change(_=>_.tokens.forumImages.focus=L))),B(E,["category","forum","stats"]),q(E,"small","Header and menu, Topic list, Posts"),Q(E,[],["forums","stats"])}function qt(E){we(E,["topicList"]),T(E,["topic"]),B(E,["topic"]),Q(E,[],["topics"])}function Js(E){we(E,["postRow"]),T(E,["postname","posttext"]),B(E,["post","miniprofile"]),q(E,"post"),ee(E,"post"),Q(E,["posts"],["posts"])}function Wg(E){we(E,["profile"]),T(E,["profilename"]),B(E,["profile"]),q(E,"profile"),ee(E,"profile"),Q(E,[],["profile"])}function Ug(E){we(E,["memberList"]),T(E,["membername"]),B(E,["member"]),q(E,"member"),Q(E,[],["members"])}let qa={skin:We,header:ge,index:ct,topics:qt,posts:Js,profile:Wg,members:Ug};function fs(){let E=e.scrollTop,S=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let P=()=>{e.scrollTop=E,Math.abs(window.scrollY-S)>1&&window.scrollTo(window.scrollX,S)};requestAnimationFrame(()=>{P(),requestAnimationFrame(()=>{P(),e.style.minHeight=""})}),e.textContent="",d=null,u=null,p=null;let A=O("div",{class:"tune-head"});A.append(O("h2",{},"Fine-tune")),e.append(A),e.append(Zg());let L=t.picked?.();if(L&&L.address!==r){r=L.address;let _=(L.piece??L.address).split(/[.@/]/)[0],j=Km[_];j&&j!==s&&(s=j,i.add(j))}if(L||(r=""),L&&w(e,L),c.matches&&e.append(O("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),l.matches){let _=Ye("wa-tab-group",{class:"tune-tabs",active:s,"aria-label":"Areas of the skin"}),j=O("div");for(let[W,z]of Object.entries(ps)){_.append(Ye("wa-tab",{slot:"nav",panel:W},z));let M=Ye("wa-tab-panel",{name:W});W===s&&(j=O("div",{class:"tune-area",id:"tune-area","data-area":W}),M.append(j)),_.append(M)}_.addEventListener("wa-tab-show",W=>{let z=W.detail?.name;!z||z===s||!(z in ps)||(s=z,Xa(z),setTimeout(()=>{fs(),e.querySelector(`wa-tab[panel="${z}"]`)?.focus()}))}),e.append(_),qa[s](j),a.add(s)}else for(let[_,j]of Object.entries(ps)){let W=oi("tune-area-fold",j,i.has(_),V=>{V?(i.add(_),Xa(_)):i.delete(_)});W.setAttribute("appearance","outlined");let z=O("div",{class:"tune-area","data-area":_});W.append(z),e.append(W);let M=s;s=_,qa[_](z),a.add(_),s=M}k()}let Qs=[],un="",Gg={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function ud(E){for(let S=E.previousElementSibling;S;S=S.previousElementSibling)if(S.classList.contains("tune-sub-head"))return`${S.textContent}: ${E.dataset.find}`.trim();return(E.dataset.find??"").trim()}function hd(){let E={open:new Set(n),area:s,warnBox:d,floorBox:u},S=[];for(let P of Object.keys(ps)){let A=O("div");s=P;try{qa[P](A)}catch{continue}for(let L of A.querySelectorAll("wa-details.tune-group")){let _=L.getAttribute("summary")??"";S.push({area:P,group:_,label:""});for(let j of L.querySelectorAll(".tune-row[data-find]")){let W=ud(j);W&&!S.some(z=>z.area===P&&z.group===_&&z.label===W)&&S.push({area:P,group:_,label:W})}}}n.clear();for(let P of E.open)n.add(P);s=E.area,d=E.warnBox,u=E.floorBox,Qs=S}function fd(E){let S=E.toLowerCase().split(/\s+/).filter(Boolean).map(A=>Gg[A]??A);if(!S.length)return[];let P=Qs.map(A=>{let L=`${A.label} ${A.group} ${ps[A.area]}`.toLowerCase();if(!S.every(j=>L.includes(j)))return null;let _=(A.label||A.group).toLowerCase();return{f:A,score:S.every(j=>_.includes(j))?A.label?1:0:2}}).filter(A=>!!A);return P.sort((A,L)=>A.score-L.score),P.slice(0,12).map(A=>A.f)}function md(E){s=E.area,i.add(E.area),n.add(`${E.area}:${E.group}`),un="",Xa(E.area),fs(),setTimeout(()=>{let S=[...e.querySelectorAll(`.tune-area[data-area="${E.area}"] wa-details.tune-group`)].find(A=>A.getAttribute("summary")===E.group);if(!S)return;S.open=!0;let P=E.label&&[...S.querySelectorAll(".tune-row[data-find]")].find(A=>ud(A)===E.label)||S;P.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),P.classList.add("tune-found"),setTimeout(()=>P.classList.remove("tune-found"),2400),P.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function Zg(){let E=O("div",{class:"tune-search",role:"search"}),S=O("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});S.value=un;let P=O("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),A=()=>{if(P.textContent="",!un.trim())return;let L=fd(un);if(!L.length){P.append(O("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let _ of L){let j=O("button",{type:"button",class:"tune-search-hit"});j.append(O("span",{class:"tune-search-name"},_.label||_.group),O("span",{class:"tune-search-where"},_.label?`${ps[_.area]} \u203A ${_.group}`:ps[_.area])),j.addEventListener("click",()=>md(_)),j.addEventListener("keydown",W=>{let z=[...P.querySelectorAll(".tune-search-hit")],M=z.indexOf(j);if(W.key==="ArrowDown")(z[M+1]??z[0])?.focus();else if(W.key==="ArrowUp")(M===0?S:z[M-1])?.focus();else if(W.key==="Escape")S.focus();else return;W.preventDefault()}),P.append(j)}};return S.addEventListener("focus",()=>{Qs=[],setTimeout(()=>{Qs.length||hd(),A()})}),S.addEventListener("input",()=>{un=S.value,Qs.length||hd(),A()}),S.addEventListener("keydown",L=>{if(L.key==="Enter"){let _=fd(un)[0];_&&md(_),L.preventDefault()}else L.key==="ArrowDown"?(P.querySelector(".tune-search-hit")?.focus(),L.preventDefault()):L.key==="Escape"&&un&&(un="",S.value="",A(),L.preventDefault())}),E.append(S,P),E}function Xa(E){let S=vw[E];S&&t.showPage?.(S)}return{refresh:k,redraw:fs}}var Ew="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",$w=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Ew)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Lw=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function tg(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Lw(o)}<\/script>`;return e.replace("</head>",()=>`${$w}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var us=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Gc={light:"#000000",dark:"#000000"},Aw={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:Gc,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:Gc,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:Gc,strength:.25,inset:!0}]},Mw={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function Tw(e){let t={};for(let[o,n]of Object.entries(e))switch(o){case"background":e.gradient||(t.fill?t.fill.color=n:t.fill={color:n});break;case"gradient":t.fill={...us(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:n}]};break;case"padX":t.padding={...us(t.padding)?t.padding:{},l:n,r:n};break;case"padY":t.padding={...us(t.padding)?t.padding:{},t:n,b:n};break;case"border":{if(!us(n))break;let{sides:s,...r}=n;t.borders={[Mw[String(s)]??"all"]:r};break}case"radius":t.corners={all:n};break;case"width":t.box={w:{px:n}};break;case"shadow":t.shadows=structuredClone(Aw[String(n)]??[]);break;default:t[o]=n}return t}function og(e){let t=us(e.tokens)?e.tokens:void 0;!t||!us(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([o,n])=>[o,us(n)?Tw(n):n])))}var si=2,Ow=3;var ng=5,ao={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},hs=class extends Error{},Ke=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Rw=(e,t)=>JSON.stringify(e)===JSON.stringify(t),sg=e=>yo.includes(e),cg=e=>xo.includes(e)?e:void 0;function dg(e,t){if(!Ke(e))throw new hs("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3&&o!==4&&o!==5)throw typeof o=="number"&&o>ng?new hs(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new hs(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),s=new Set,r=p=>(o!==4&&o!==5&&og(p),p.specVersion=ng,{spec:p,notes:[...s]});if(o===3||o===4||o===5){if(Pw(n,t)){let p=Ke(n.layout)?n.layout:null,u=p?.canvases;p&&delete p.canvases,_w(n),lg(n,t,s),Zc(n),u!==void 0&&Ke(n.layout)&&(n.layout.canvases=u)}return Mi(n),r(n)}if(o===2)return lg(n,t,s),Zc(n),r(ig(n));let i=Ke(n.parts)?n.parts:{},a={},l=t.migrations.filter(p=>p.version<=si);for(let p of Je){let u=i[p];if(!Ke(u))continue;let h=t.parts[u.part];for(let m of l)Iw(u,m.slotRenames[u.part]??{},m.oldDefaults[u.part]??{},h,s);a[p]=zw(u,h,s)}for(let p of rg(a,t).values()){let u=0;for(let h of p){let m=a[h.section]?.slots?.[h.slot];if(m)for(let f of[...m.pieces,...m.held??[]])He(f.entry)||(f.id=`c${++u}`)}}for(let p of l){for(let u of Je){let h=a[u];if(h){for(let[m,f]of Object.entries(p.retired[h.part]??{}))if(m in h.modifiers){if(h.modifiers[m]===!1){let g=t.parts[h.part];for(let[v,y]of Object.entries(g?.slots??{})){let w=h.slots?.[v]??Fo(y);if(!w.pieces.some(k=>k.id===f)&&!w.held?.some(k=>k.id===f))continue;let b={...w,pieces:w.pieces.filter(k=>k.id!==f)};w.held&&(b.held=w.held.filter(k=>k.id!==f)),qc(h,v,y,b)}s.add(ao.retired)}delete h.modifiers[m]}}}pg(n,p.addressRenames)}for(let p of rg(a,t).values()){let u=new Map;for(let m of p)for(let f of m.def.default)u.set(f,(u.get(f)??0)+1);let h=new Map;for(let m of p){let f=a[m.section],g=b=>{if(!He(b.entry))return!0;let k=(h.get(b.id)??0)+1;return h.set(b.id,k),k<=Math.max(1,u.get(b.id)??0)?!0:(s.add(ao.dropped),!1)},v=m.arrangement,y=v.pieces.filter(g),w=v.held?.filter(g);(y.length!==v.pieces.length||w?.length!==v.held?.length)&&qc(f,m.slot,m.def,{...v,pieces:y,...w?{held:w}:{}})}}for(let p of Je)a[p]&&(i[p]=a[p]);let c=n.moves;if(Ke(c))for(let p of Object.values(c))Ke(p)&&Array.isArray(p.order)&&s.add(ao.order),Ke(p)&&Array.isArray(p.nudge)&&(p.nudge[0]||p.nudge[1])&&s.add(ao.elementNudges);delete n.moves;let d=n.tokens;if(Ke(d)&&"positions"in d){let p=d.positions;Ke(p)&&Object.keys(p).length&&s.add(ao.positions),delete d.positions}return n.specVersion=si,n.libraryVersion=t.version,Zc(n),r(ig(n))}function rg(e,t){let o=new Map;for(let n of Je){let s=e[n],r=s&&t.parts[s.part];if(!(!s||!r))for(let[i,a]of Object.entries(r.slots)){let l=a.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${a.template}`,c=o.get(l)??[];c.push({section:n,slot:i,def:a,arrangement:s.slots?.[i]??Fo(a)}),o.set(l,c)}}return o}function Zc(e){let t=Ke(e.parts)?e.parts:{},o=Ke(e.layout)&&Ke(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t))if(Ke(s)){for(let[r,i]of Object.entries(s.slots??{})){let a=i.held??[],l=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=a.map(({cell:u,...h})=>{let m={...h,hidden:!0};return i.grid&&l<Ge&&(m.cell={c:1,w:i.grid.cols,r:++l,h:1}),m}),{held:d,...p}=i;o[Dt(s.part,r)]={...p,pieces:[...i.pieces,...c]}}delete s.slots}let n=Ke(e.layout)?e.layout.page:void 0;Object.keys(o).length||n?e.layout={boxes:o,...n?{page:n}:{}}:delete e.layout,e.specVersion=Ow}function _w(e){let t=Ke(e.parts)?e.parts:{},o=Ke(e.layout)&&Ke(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t)){if(!Ke(s))continue;let r=`slot:${s.part}/`;for(let[i,a]of Object.entries(o)){if(!i.startsWith(r))continue;let l=a.pieces.filter(c=>c.hidden).map(({cell:c,hidden:d,...p})=>p);(s.slots??={})[i.slice(r.length)]={...a,pieces:a.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let n=Ke(e.layout)?e.layout.page:void 0;n?e.layout={boxes:{},page:n}:delete e.layout,e.specVersion=si}function Pw(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:si;return t.migrations.some(n=>n.version>o)}function ig(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function Iw(e,t,o,n,s){let r=new Map;for(let[i,a]of Object.entries(t))r.set(a,[...r.get(a)??[],i]);for(let[i,a]of r)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],d=p=>{if(He(p)&&c.includes(p))return s.add(ao.dropped);c.push(p)};for(let p of a)for(let u of e.slots?.[p]??o[p]??[])d(u);if(!e.slots?.[i]){let p=new Set(a.flatMap(u=>o[u]??[]));(n?.slots[i]?.default??[]).forEach((u,h)=>{!p.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,zt)}for(let c of a)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&s.add(ao.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function zw(e,t,o){let n={part:e.part,modifiers:{...Ke(e.modifiers)?e.modifiers:{}}},s=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let r of s){let i=t?.slots[r];if(!i){(e.slots?.[r]?.length||e.grid?.[r]?.held?.length)&&o.add(ao.dropped);continue}qc(n,r,i,Fw(i,e.slots?.[r],e.layout?.[r],e.grid?.[r],e.pieces?.[r],o))}return n}function qc(e,t,o,n){if(Rw(n,Fo(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function Fw(e,t,o,n,s,r){let i=[],a=new Set;(t??e.default).forEach((f,g)=>{let v=dt(f);if(!(e.kinds.includes(v)&&(He(f)?!sg(v)&&!a.has(v):sg(v))))return r.add(ao.dropped);He(f)&&a.add(v),i.push({piece:ag({id:He(f)?v:"c0",entry:structuredClone(f)},s),index:g})}),o?.nudge&&Object.values(o.nudge).some(f=>Array.isArray(f)&&(f[0]||f[1]))&&r.add(ao.nudges);let c=i.slice(0,zt),d=(n?.held??[]).map(f=>f.entry).filter(f=>{let g=f!==void 0&&e.kinds.includes(dt(f))&&(!He(f)||!a.has(f));return g?He(f)&&a.add(f):r.add(ao.dropped),g}).map(f=>ag({id:He(f)?f:"c0",entry:structuredClone(f)},s)).slice(0,Math.max(0,zt-c.length)),p=e.grid??(n?Fn:void 0);if(p){let f={...Ss(p)};return n&&(n.cols&&(f.cols=n.cols),n.rows&&(f.rows=n.rows),n.gapX!==void 0&&(f.gapX=n.gapX),n.gapY!==void 0&&(f.gapY=n.gapY),n.rowMin!==void 0&&(f.rowMin=n.rowMin)),{pieces:Li(c.map(v=>v.piece),f.cols,p.place,(v,y)=>n?.cells?.[c[y].index]),grid:f,...d.length?{held:d}:{}}}d.length&&r.add(ao.dropped);let u=Nw(c,o);if(u.every(f=>f.items.length===1&&!f.align))return{pieces:c.map(f=>f.piece)};let h=[],m=0;for(let f of u)for(let g=0;g<f.items.length;g+=12){let v=f.items.slice(g,g+12);m+=1;let y=v.length,w=Math.floor(12/y),b=1;v.forEach((k,$)=>{let N=$===y-1?13-b:w,I={c:b,w:N,r:m,h:1},G=f.align==="between"?$===0?"start":$===y-1?"end":"center":cg(f.align);G&&(I.x=G),h.push({...k,cell:I}),b+=N})}return{pieces:h,grid:Ss(Fn)}}function ag(e,t){let o=He(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function Nw(e,t){let o=[],n=0;return e.forEach(({piece:s,index:r},i)=>{let a=t?.row?.[r];for(i>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(s)}),o.forEach((s,r)=>{let i=t?.align?.[String(r)];(i==="between"||cg(i))&&(s.align=i)}),o.filter(s=>s.items.length)}function pg(e,t){let o=e.tokens;if(!Ke(o)||!Ke(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([s,r])=>[t[s]??s,r]))}function lg(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:si,s=t.migrations.filter(i=>i.version>n);if(!s.length)return;let r=Ke(e.parts)?e.parts:{};for(let i of s){for(let a of Object.values(r))if(Ke(a)){for(let[l,c]of Object.entries(i.slotRenames[a.part]??{})){let d=a.slots?.[l];if(d)if(delete a.slots[l],a.slots[c]){let p=a.slots[c],u=new Set([...p.pieces,...p.held??[]].map(m=>m.id)),h=[...d.pieces,...d.held??[]].filter(m=>!u.has(m.id)).map(({cell:m,...f})=>f);h.length<d.pieces.length+(d.held?.length??0)&&o.add(ao.dropped),p.grid?p.held=[...p.held??[],...h].slice(0,zt):p.pieces=[...p.pieces,...h].slice(0,zt)}else a.slots[c]=d}for(let[l,c]of Object.entries(i.retired[a.part]??{}))if(!(!Ke(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let d of Object.values(a.slots??{}))d.pieces=d.pieces.filter(p=>p.id!==c),d.held&&(d.held=d.held.filter(p=>p.id!==c));delete a.modifiers[l]}}pg(e,i.addressRenames)}e.libraryVersion=t.version}var za=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var Fa=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new za;spec(){return this.current}dispatch(t){let o=Fc(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}amend(t){let o=Fc(this.current,t,this.lib);!o.ok||JSON.stringify(o.spec)===JSON.stringify(this.current)||(this.current=o.spec,this.onChange(this.current,"edit"))}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var Vw=["index","forum","topic","profile","members"],Na=class extends Error{},Mt=()=>{throw new Na},At=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Mt(),Et=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:Mt(),Yc=e=>typeof e=="number"&&Number.isFinite(e)?e:Mt(),Xc=e=>typeof e=="boolean"?e:Mt(),Zt=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:Mt(),wo=(e,t)=>t.includes(e)?e:Mt();function Jc(e){let t=At(e);return{section:wo(t.section,Je),slot:Zt(t.slot,40,/^[\w-]+$/)}}function Rn(e){let t=At(e),o=Zt(t.id,200);return!Ei.test(o)&&!Cs.test(o)&&!ko.test(o)&&!ke(o)&&Mt(),{...Jc(t),id:o}}function jw(e){let t=At(e);return t.piece!==void 0?{piece:Rn(t.piece)}:{address:Zt(t.address,200,al)}}var Ba=Math.max(Jo,Ft);function hg(e){let t=At(e),o={c:Et(t.c,1,Ba),w:Et(t.w,1,Ba),r:Et(t.r,1,Ge),h:Et(t.h,1,Ge)};return t.x!==void 0&&(o.x=wo(t.x,xo)),t.y!==void 0&&(o.y=wo(t.y,xo)),o}function fg(e){let t=Zt(e,200);return!Ei.test(t)&&!Cs.test(t)&&!ko.test(t)&&!ke(t)&&Mt(),t}function mg(e){let t=At(e);return(!Array.isArray(t.cells)||t.cells.length>zt)&&Mt(),{rows:Et(t.rows,1,Ge),cells:t.cells.map(o=>({id:fg(At(o).id),cell:hg(At(o).cell)}))}}function Kc(e){let t=At(e);return t.kind==="insert"?{kind:"insert",slot:Jc(t.slot),index:Et(t.index,0,zt)}:t.kind==="cell"?{kind:"cell",slot:Jc(t.slot),cell:hg(t.cell),...t.fine!==void 0?{fine:mg(t.fine)}:{}}:Mt()}function Ww(e){let t=At(e);if(t.t==="addBox")return{t:"addBox",region:wo(t.region,co),index:Et(t.index,0,rr.length+8)};let o=typeof t.container=="string"&&el(t.container)?t.container:Mt();switch(t.t){case"removeBox":return Qa.test(o)?{t:"removeBox",container:o}:Mt();case"region":return{t:"region",container:o,region:wo(t.region,co),index:Et(t.index,0,rr.length+8)};case"size":{if(t.size===null)return{t:"size",container:o,size:null};let n=At(t.size),s={};return n.width!==void 0&&(s.width=n.width==="full"?"full":{px:Et(At(n.width).px,200,2e3)}),n.align!==void 0&&(s.align=wo(n.align,["start","center","end"])),n.minHeight!==void 0&&(s.minHeight=Et(n.minHeight,0,800)),{t:"size",container:o,size:s}}}return Mt()}function Uw(e){let t=At(e),o={a:Zt(t.a,200,al),tag:Zt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=Zt(t.text,200)),t.fg!==void 0&&(o.fg=Zt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Mt(),o.bg=t.bg.map(n=>Zt(n,200))),t.theme!==void 0&&(o.theme=wo(t.theme,["light","dark"])),t.now!==void 0){let n=At(t.now);Object.keys(n).length>30&&Mt(),o.now=Object.fromEntries(Object.entries(n).map(([s,r])=>[Zt(s,30,/^\w+$/),typeof r=="number"?Yc(r):Zt(r,80)]))}return o}function gg(e){try{let t=At(e),o=Et(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:Rn(t.piece),target:Kc(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:Kc(t.target)};case"dropEl":return{t:"dropEl",gen:o,el:Zt(t.el,200,$i),target:Kc(t.target)};case"hideEl":return{t:"hideEl",gen:o,el:Zt(t.el,200,$i)};case"page":return{t:"page",gen:o,edit:Ww(t.edit)};case"resize":return{t:"resize",gen:o,piece:Rn(t.piece),c:Et(t.c,1,Ba),r:Et(t.r,1,Ge),w:Et(t.w,1,Ba),h:Et(t.h,1,Ge),...t.fine!==void 0?{fine:mg(t.fine)}:{}};case"remove":return{t:"remove",gen:o,piece:Rn(t.piece)};case"copy":return{t:"copy",gen:o,piece:Rn(t.piece)};case"layer":return{t:"layer",gen:o,piece:Rn(t.piece),to:wo(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:jw(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return Mt();let s={t:"select",gen:o,ref:n,chain:t.chain.map(Uw)};return t.piece!==void 0&&t.piece!==null&&(s.piece=Rn(t.piece)),t.open===!0&&(s.open=!0),s}case"scroll":{let n=At(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Zt(n.value,200),offset:Yc(n.offset),top:Yc(n.top)}}}case"key":return{t:"key",gen:o,key:Zt(t.key,20),ctrl:Xc(t.ctrl),meta:Xc(t.meta),shift:Xc(t.shift)};case"found":return{t:"found",gen:o,count:Et(t.count,0,1e6)};case"lost":return{t:"lost",gen:o,piece:Rn(t.piece)};case"go":return{t:"go",gen:o,page:wo(t.page,Vw)};case"colWidth":return{t:"colWidth",gen:o,section:wo(t.section,Je),zone:wo(t.zone,["c1","c2","c3"]),cols:Et(t.cols,1,48)};case"fit":{let n=Array.isArray(t.sizes)&&t.sizes.length<=ys?t.sizes:Mt();return{t:"fit",gen:o,section:wo(t.section,Je),sizes:n.map(s=>({id:fg(At(s).id),h:Et(At(s).h,1,dr)}))}}default:return null}}catch(t){if(t instanceof Na)return null;throw t}}var Gw=4e3,Da=class{constructor(t,o,n,s=()=>{}){this.onMessage=n;this.onShow=s;let r=o.cloneNode(!1);r.id=`${o.id}-b`,o.after(r),this.frames=[o,r],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(r),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),Gw)}toFrame(t,o){let n=this.shownFrame(),s=n.getBoundingClientRect(),r=n.offsetWidth?s.width/n.offsetWidth:1;return{x:(t-s.left)/r,y:(o-s.top)/r}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(s=>s.contentWindow===t.source);if(o<0)return;let n=gg(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var Zw={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},qw={link:"Your own link",fact:"Your own fact",text:"Your own words"},It=(e,t={},...o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return n.append(...o),n},Ha=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=It("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(It("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=It("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),o.append(this.note);let s=this.host.spec(),r=this.host.lib(),i=new Set(Zw[this.host.page()]),a=[];for(let[l,c]of Ht(s,r)){let d=c.filter(b=>i.has(b.section));if(!d.length)continue;let p=d[0].section,u=It("div",{class:"pv-drawer-group"},It("h3",{},this.host.componentName(l,p)));for(let b of d)for(let k of So(b.arrangement)){let $=this.chip(`\u21A9 ${lt(k)}`,"pv-chip pv-chip-back"),N={section:b.section,slot:b.slot,id:k.id};this.drag($,()=>({entry:null,kind:dt(k.entry),own:He(k.entry),piece:N})),u.append($)}let h=new Set($s(c).filter(b=>He(b.entry)).map(b=>dt(b.entry))),m=[...new Set(d.flatMap(b=>b.def.kinds))],f=b=>Xt[b]??b,g=b=>d.some(k=>r.scope?.[k.def.blocks[b]??""]?.copyable!==!1),v=m.filter(b=>!yo.includes(b));for(let b of[...v.filter(k=>!h.has(k)),...v.filter(k=>h.has(k)&&g(k))]){let k=this.chip(h.has(b)?`${f(b)} (another)`:f(b),"pv-chip");k.dataset.kind=b;let $=d.map(N=>N.def.blocks[b]).find(N=>N);this.drag(k,()=>({entry:b,kind:b,own:!0,...$?{block:$}:{}})),u.append(k)}let y=d[0].def.template,w=new Map;for(let[,b]of Ht(s,r))for(let k of b)for(let $ of k.arrangement.pieces){let N=dt($.entry),I=Hd[N]??ho(k.def,$),G=I?r.scope?.[I]:void 0;!I||!G||!He($.entry)||m.includes(N)||w.has(N)||!G.copyable||!G.fits.includes(y)||w.set(N,I)}for(let[b,k]of w){let $=this.chip(f(b),"pv-chip");$.dataset.kind=b,$.dataset.block=k,this.drag($,()=>({entry:b,kind:b,own:!0,block:k})),u.append($)}for(let[b,k]of Object.entries(cr)){let $=r.scope?.[k];if(!$||m.includes(b)||!$.fits.includes(y))continue;let N=this.chip(f(b),"pv-chip pv-chip-shape");N.dataset.kind=b,N.dataset.block=k,this.drag(N,()=>({entry:b,kind:b,own:!0,block:k})),u.append(N)}for(let b of yo){if(!m.includes(b))continue;let k=this.made.get(`${l}:${b}`);if(k){let N=this.chip(`${lt({entry:k})}`,"pv-chip pv-chip-own");this.drag(N,()=>({entry:k,kind:b,own:!1})),u.append(N)}let $=It("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===b)},`${qw[b]}\u2026`);$.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===b?null:{key:l,kind:b},this.draw()}),u.append($),this.form?.key===l&&this.form.kind===b&&u.append(this.ownForm(l,b))}u.children.length>1&&a.push(u)}a.length||o.append(It("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}tapped(t){let o=this.note;o&&(o.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,o.classList.add("pv-drawer-held"),o.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>o.classList.remove("pv-drawer-held"),2500))}chip(t,o){return It("button",{type:"button",class:o},t)}ownForm(t,o){let n=It("form",{class:"pv-drawer-form"}),s=It("p",{class:"tune-note tune-slot-error",role:"alert"}),r=(a,l)=>{let c=It("input",l);return n.append(It("label",{class:"tune-row"},a,c)),c},i;if(o==="link"){let a=r("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=r("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>po(a.value.trim())?bs(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=r("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=r("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>po(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=It("textarea",{name:"text",maxlength:String(ui),rows:"3",required:""});n.append(It("label",{class:"tune-row"},"Your words",a)),i=()=>ws(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${ui} characters, with no < or >.`}return n.append(It("button",{type:"submit",class:"pv-btn"},"Make the piece"),s),n.addEventListener("submit",a=>{a.preventDefault();let l=i();if(typeof l=="string")return void(s.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let s=n.pointerId,r=n.clientX,i=n.clientY,a=null;try{t.setPointerCapture(s)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,d=(v,y)=>{let w=c.getBoundingClientRect();return v<w.left||v>w.right||y<w.top||y>w.bottom?{x:-1e5,y:-1e5}:l.toFrame(v,y)},p=v=>{if(v.pointerId===s){if(!a){if(Math.hypot(v.clientX-r,v.clientY-i)<4)return;let y=o();this.host.arm(y.entry,y.block),l.post({t:"armAdd",kind:y.kind,own:y.own,...y.block?{block:y.block}:{},...y.piece?{piece:y.piece}:{}}),a=It("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a),this.box.classList.add("pv-drawer-away")}a.style.left=`${v.clientX}px`,a.style.top=`${v.clientY}px`,l.post({t:"pointer",phase:"move",...d(v.clientX,v.clientY)})}},u=v=>{if(t.removeEventListener("pointermove",p),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",m),removeEventListener("keydown",f,!0),removeEventListener("blur",g),!a){v&&this.tapped(t);return}a.remove(),v?(l.post({t:"pointer",phase:"up",...d(v.clientX,v.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=v=>v.pointerId===s&&u(v),m=v=>v.pointerId===s&&u(null),f=v=>{v.key==="Escape"&&a&&(v.preventDefault(),v.stopImmediatePropagation(),u(null))},g=()=>u(null);t.addEventListener("pointermove",p),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",m),addEventListener("keydown",f,!0),addEventListener("blur",g)})}};async function ri(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function bg(){try{return!!(await ri("/api/me")).user}catch{return!1}}var wg=()=>ri("/api/skins"),vg=e=>ri(`/api/skins/${encodeURIComponent(e)}`),yg=(e,t,o)=>ri("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:kg(t)})}),xg=e=>ri(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function Qc(e){return!!e.images.background?.startsWith("blob:")}function kg(e){if(!Qc(e))return e;let t=structuredClone(e);return delete t.images.background,t}var ed="musewith-preview-draft";function Sg(){try{let e=JSON.parse(localStorage.getItem(ed)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function Cg(e){try{localStorage.setItem(ed,JSON.stringify({...e,spec:kg(e.spec)}))}catch{}}function Va(){try{localStorage.removeItem(ed)}catch{}}var Ua=matchMedia(Uc),Xw="/skin-builder/preview/pack/",td=new Map;function _n(e){return td.has(e)||td.set(e,fetch(`${Xw}${e}?v=2716fb5b81fa`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),td.get(e)}var X={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},nd=new Map,Ot,Ks=[],Kw=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function Yw(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${Kw}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,s)=>`class=${n}${s.split(/(\s+)/).map(r=>t[r]??r).join("")}${n}`)}var be=e=>document.getElementById(e);function vo(){let e=nd.get(X.spec);if(!e){let t=(Ks.find(o=>o.id===X.spec)??Ks[0]).spec;nd.set(X.spec,e=new Fa(Ot,t,Jw))}return e}var Ko=()=>vo().spec(),sd="load";function Jw(e,t){sd=t,t!=="load"&&ad(),pd(),t!=="look"&&(t!=="edit"&&Ys(),Za?.(),Xo())}function rd(e,t=[]){try{let o=dg(e,Ot),n=[...new Set([...t,...o.notes])];return n.length&&Tt(n.join(" ")),o.spec}catch(o){return Tt(o instanceof hs?o.message:"This skin couldn't be opened."),null}}var pn,Xs=null,Ig=null,zg=()=>!1,ja=e=>`${e.section}/${e.slot}/${e.id}`;function Qw(e){switch(e.t){case"scroll":X.scroll=e.anchor;return;case"select":if(!e.ref){if(!X.selected)return;Ys(),Za?.();return}X.selected=s3(e.chain,e.piece?ja(e.piece):void 0),X.selectedRef=e.ref,Ng?.();return;case"drop":{let t=X.selectedRef;t&&"piece"in t&&ja(t.piece)===ja(e.piece)&&(X.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),qo({t:"drop",piece:e.piece,target:e.target})&&(id={...e.target.slot,id:e.piece.id});return}case"add":Xs&&e.target&&qo({t:"add",entry:Xs.entry,...Xs.block?{block:Xs.block}:{},target:e.target}),Xs=null;return;case"resize":qo({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":X.selected?.piece?.startsWith(ja(e.piece))&&Ys(),qo({t:"remove",piece:e.piece});return;case"dropEl":qo({t:"dropEl",el:e.el,target:e.target});return;case"page":qo(e.edit);return;case"hideEl":Ys(),qo({t:"hideEl",el:e.el});return;case"layer":qo({t:"layer",piece:e.piece,to:e.to});return;case"copy":qo({t:"copy",piece:e.piece});return;case"key":zg({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":Tt("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!Yo)return;let t=e.count===0?Yo.pages.shift():void 0;t?(X.page=t,X.scroll=null,Xo()):Yo=null;return}case"colWidth":qo({t:"zone",section:e.section,op:{op:"width",zone:e.zone,cols:e.cols}});return;case"fit":(sd==="edit"||sd==="look")&&vo().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":X.page=e.page,X.scroll=null,Xo();return}}function qo(e){Yo=null;let t=vo().dispatch(e);return t.ok?t.notes.length&&Tt(t.notes.join(". ")+"."):Tt(t.reason),t.ok}var id=null,Re={id:"",spec:null,list:[],max:25,member:!1},Tt=e=>be("pv-save-status").textContent=e;function Fg(e){let t=be("pv-status"),o=document.createElement("button");o.type="button",o.textContent="Refresh page",o.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",o),t.classList.add("pv-problem")}function pd(){let e=nd.get(X.spec);be("pv-undo").disabled=!e?.canUndo(),be("pv-redo").disabled=!e?.canRedo()}var Eg;function ad(){clearTimeout(Eg),Eg=setTimeout(()=>Cg({base:X.spec,...Re.id?{savedId:Re.id}:{},name:be("pv-name").value,spec:Ko()}),400)}var od=()=>{};function Ga(){if(be("pv-back").textContent=Re.id?"Back to saved":"Start over",be("pv-login").hidden=Re.member,be("pv-save-tools").hidden=!Re.member,!Re.member)return;be("pv-save").textContent=Re.id?"Save changes":"Save",be("pv-save-new").hidden=!Re.id,be("pv-delete").hidden=!Re.id;let e=be("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:Re.list.length?`Your saved skins (${Re.list.length} of ${Re.max})`:"No saved skins yet"}),...Re.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=Re.id,e.disabled=!Re.list.length}async function ld(){let e=await wg();Re.list=e.skins,Re.max=e.max}async function $g(e,t){Tt("Opening\u2026");try{let o=await vg(e);Tt(`Opened ${o.name}.`);let n=rd(o.spec,o.notes);if(!n)return;Re.id=o.id,Re.spec=structuredClone(n),be("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Va(),vo().load(n,!0)}catch(o){Tt(o.message)}Ga(),t(),Xo()}async function Lg(e){let t=be("pv-name"),o=t.value.trim()||Ko().board.name;t.value=o;let n=Ko();Tt("Saving\u2026");try{let s=await yg(o,n,e?void 0:Re.id||void 0);Re.id=s.id,Re.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(s.id)}`),await ld(),Va(),Tt(`Saved ${s.name}.${Qc(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(s){Tt(s.message)}Ga()}var Yo=null;function Ag(){Yo&&pn.post({t:"find",hex:Yo.hex,kind:Yo.kind})}var Ng;function Ys(){X.selected=null,X.selectedRef=null}var Bg=new Map;function Dg(e){let[t,o,...n]=e.split("/"),s=n.join("/");return!t||!o||!s||!Je.includes(t)?null:{section:t,slot:o,id:s}}function e3(e){let t=Dg(e);if(!t)return[];let o=Ko().parts[t.section],n=fo(Ko(),Ot).parts[o.part]?.slots[t.slot];if(!n)return[];let s=no(Ko(),t.section,n,t.slot).pieces.find(r=>r.id===t.id);return!s||typeof s.entry!="string"?[]:(pi[s.entry]??[]).filter(r=>n.kinds.includes(r))}var Hg={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},t3={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Vg(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[s,r]=t.split("/");return r==="wrapper"?o3[s.split(".")[0]]??"Page":Hg[r]??"Page"}let o=t.replace(/~\d+$/,""),n=Bg.get(o)??Ot.scope?.[o]?.kind;return n?Xt[n]??"Piece":"Piece"}var o3={header:"Header",navigation:"Menu"};function Mg(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${Vg(e.a)}: ${t3[e.tag]??"box"}${o?` "${o}"`:""}`}function jg(e){let t=s=>"#"+s.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(s=>Number(s)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var cd=e=>{let t=jg(e);return t&&t.alpha>0?t.hex:""};function n3(e){if(!Array.isArray(e))return"";let t=e.map(n=>jg(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=No(o,t[n].hex,Math.min(1,t[n].alpha));return o}function Tg(e,t){let o=cd(String(e.fg??"")),n=n3(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function s3(e,t){let o=e[0],n=o.now??{},s=r=>typeof n[r]=="number"&&Number.isFinite(n[r])?n[r]:0;return{address:o.a,name:Mg(o),parents:e.slice(1).map(r=>({address:r.a,name:Mg(r),seen:Tg(r,o.theme)})),seen:Tg(o,o.theme),now:{size:s("size"),weight:s("weight"),spacing:s("spacing"),lineHeight:Math.round(s("lineHeight")*20)/20,padX:s("padX"),padY:s("padY"),radius:s("radius"),opacity:s("opacity"),color:cd(String(n.color??"")),background:cd(String(n.background??"")),width:s("width"),pic:n.pic===1,words:n.words!==0,guard:n.guard===1,framed:n.framed===1},phone:X.width==="phone",...t?{piece:t}:{}}}var Og=0,r3=0;function i3(e,t){for(let o of["header","navigation"])a3(e,t,o);Rg(e,t,"postRow"),Rg(e,t,"profile")}function Rg(e,t,o){let n=e.parts[o]?.part,s=n?Ot.parts[n]:void 0;if(!n||!s?.card||!br(n))return;let r=Po(e.layout?.canvases,n);for(let i of Kt){let a=`${n}/${i}`,l=r.some(f=>gn(f,i)),c=l?e.layout?.canvases?.[a]:Ot.canvases?.[a];if(!c)continue;let d=tn(s.card,i),p=Object.entries(s.slots).filter(([,f])=>f.template===d);for(let[f]of p)delete t[`${o}/${f}`];let u=c.pieces.filter(f=>!f.hidden),h=Object.fromEntries(u.map(f=>[f.id,Bt(f)]).filter(([,f])=>f!==0)),m=c.cols??(i==="mini"?$p:Ft);t[`${o}/${i}`]={component:zo(o,d),takes:[...new Set(p.flatMap(([,f])=>f.kinds).concat(d===s.card?s.openers??[]:[]))],template:d,mode:"grid",axis:"row",part:n,cols:m,fine:!0,cells:u.map(f=>({id:f.id,cell:{c:f.frame.x+1,r:f.frame.y+1,w:f.frame.w,h:f.frame.h}})),sizes:Object.fromEntries(Object.keys(Xt).map(f=>[f,{w:Math.max(1,Math.min(m,f in cr?6:12)),h:3}])),...Object.keys(h).length?{layers:h}:{},pieceBlocks:Object.fromEntries(u.flatMap(f=>{let g=typeof f.entry=="string"?f.entry:f.entry.kind,v=f.block??p.map(([,y])=>y.blocks[g]).find(Boolean);return v?[[f.id,v]]:[]})),canvas:{...l?{}:{pre:!0},panels:[]}}}}function a3(e,t,o){let n=e.parts[o]?.part;if(!n||!hi(o,n))return;let s=xp(n),r=e.layout?.canvases?.[s]??Ot.canvases?.[s],i=Ot.parts[n];if(!r||!i)return;let a=Object.entries(i.slots).filter(([p,u])=>u.template==="wrapper"&&!/^box-/.test(p)&&!u.list);for(let[p]of a)delete t[`${o}/${p}`];let l=Object.entries(i.slots).filter(([,p])=>p.template==="wrapper"&&p.list),c=r.pieces.filter(p=>!p.hidden&&fl(p,X.viewer)),d=Object.fromEntries(c.map(p=>[p.id,Bt(p)]).filter(([,p])=>p!==0));t[`${o}/main`]={component:zo(o,"wrapper"),takes:[...new Set([...a,...l].flatMap(([,p])=>p.kinds).concat(i.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:n,cols:r.cols??Ft,fine:!0,cells:c.map(p=>({id:p.id,cell:{c:p.frame.x+1,r:p.frame.y+1,w:p.frame.w,h:p.frame.h}})),sizes:Object.fromEntries(Object.keys(Xt).map(p=>[p,Dn[p]?{w:Dn[p].w,h:Math.max(1,Math.round(Dn[p].w*pr/Ft/Dn[p].ratio/8))}:{w:p in cr?6:12,h:1}]).map(([p,u])=>[p,r.cols?{w:Math.max(1,Math.round(u.w*r.cols/Ft)),h:u.h}:u])),...Object.keys(d).length?{layers:d}:{},pieceBlocks:Object.fromEntries(c.flatMap(p=>{let u=typeof p.entry=="string"?p.entry:p.entry.kind,h=p.block??[...a,...l].map(([,m])=>m.blocks[u]).find(Boolean);return h?[[p.id,h]]:[]})),canvas:{...e.layout?.canvases?.[s]?{}:{pre:!0},panels:c.filter(Ee).map(p=>p.id)}}}function l3(e,t,o=""){let n=id;id=null;let s={};for(let[,r]of Ht(e,Ot))for(let{section:i,slot:a,def:l,arrangement:c}of r){let d={component:zo(i,l.template),takes:l.kinds,template:l.template,mode:c.grid?"grid":"flow",axis:l.axis,part:e.parts[i]?.part},p=Object.fromEntries(c.pieces.flatMap(h=>{let m=ho(l,h);return m?[[h.id,m]]:[]}));Object.keys(p).length&&(d.pieceBlocks=p),c.lined&&(d.lined=!0),c.grid?.fine&&(d.fine=!0);let u=c.grid||c.lined?c:yr(c,l);if(u.grid){d.cols=u.grid.cols;let h=u.pieces.filter(g=>!g.hidden);d.cells=h.map(g=>({id:g.id,cell:g.cell}));let m=Object.fromEntries(h.filter(g=>g.layer).map(g=>[g.id,g.layer]));Object.keys(m).length&&(d.layers=m);let f=l.grid?.place??l.layout?.cells??{};d.sizes=Object.fromEntries(Object.entries(f).map(([g,v])=>[g,{w:v.w,h:v.h}]))}s[`${i}/${a}`]=d}return i3(e,s),{gen:t,mode:X.width==="phone"||Ua.matches?"pick":"edit",slots:s,scope:p3(),...Ot.elements?{elements:c3(o)}:{},page:Pi(e,Ot),nav:Vn(e,Ot),names:{...fi,...Xt},selected:X.selectedRef??(X.selected?{address:X.selected.address}:null),scroll:X.scroll,...n?{landed:n}:{}}}function c3(e){let t={};for(let o of e.matchAll(/data-mw-el="([^"]+)"/g)){let n=o[1].replace(/~\d{1,2}@/,"@"),s=Ot.elements?.[n];s&&(t[n]=s)}return t}var d3=null;function p3(){return d3??=Object.fromEntries(Object.entries(Ot.scope??{}).map(([e,t])=>[e,ka(t)]))}var dd={},Za=null;async function Xo(){let e=++Og,t=be("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let o=Ko();pd();let[n,s,r]=await Promise.all([_n("base.json"),_n(`pages/${X.page}.json`),_n("blocks.json")]),i=Object.values(o.parts).map(g=>g.part),a={};await Promise.all(i.map(async g=>a[g]=await _n(`parts/${g}.json`)));for(let g of Object.values(a))for(let v of Object.values(g.manifest.slots??{}))for(let[y,w]of Object.entries(v.blocks))w&&Bg.set(w,y);if(e!==Og)return;let l={};for(let g of Je){let v=a[o.parts[g].part];Object.assign(l,dm(va(v.manifest,o.layout?.page),Es(o,g),y=>v.blocks[y]?.fields??r[y]?.fields))}pm(o.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(dd)&&(dd=l,Za?.());let c=o.tokens.themes,d=!!c.light,p=!!c.dark;X.theme==="dark"&&!p&&(X.theme="light"),X.theme==="light"&&!d&&(X.theme="dark");for(let g of document.querySelectorAll("[data-theme-pick]")){let v=g.dataset.themePick;g.hidden=v==="dark"?!p:!d}let u=X.extra?o.tokens.themes.extra?.[X.extra-1]:void 0;X.extra&&!u&&(X.extra=null);let h=gm(o,{base:n,page:s,parts:a,blocks:r},X.page,{theme:u?u.base:X.theme,extra:u?X.extra:void 0,markPieces:!0,inspect:!0}).html,m=X.viewer==="member"?Yw(h):h.replaceAll("<!--mw:me-->",""),f=++r3;pn.show(tg(ym(vm(m).html),l3(o,f,m),'"use strict";(()=>{var bn=Object.defineProperty;var xn=(t,e,n)=>e in t?bn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>xn(t,typeof e!="symbol"?e+"":e,n);var lt=["top","under","left","right","bottom"],ct=["header","navigation","crumbs"],dt=/^box:c([1-9]\\d?)$/;var te=t=>dt.test(t),De=t=>ct.includes(t)||te(t);var ut={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},yn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},ge=t=>te(t)?"Your box":yn[t];function pt(t,e){return te(t)?[...lt]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Be=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var wn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},So=Object.keys(wn);var Ge=24;var ne=400,B=8;var U=48,z=B;var be=1280;var ft=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var mt=4,ht=6,xe=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];var de=U;var gt=["top","c1","c2","c3","bottom","mini"];var We=8;var ze=t=>gt.includes(t);var Mn=5,kn="html[data-mw-edge],html[data-mw-edge] *{cursor:col-resize!important}";function vn(t){let e=[];for(let n of t.querySelectorAll("[data-mw-canvas]")){let o=/^(\\w+)\\/(c[123])$/.exec(n.getAttribute("data-mw-canvas")??"");if(!o)continue;let r=n.closest("[data-mw-zone-box]")??n;e.push({box:r,zone:o[2],section:o[1],r:r.getBoundingClientRect()})}e.sort((n,o)=>n.r.left-o.r.left);for(let n=1;n<e.length;n++)if(e[n].r.left<e[n-1].r.right-2)return[];return e}function bt(t,e,n){for(let o of t.querySelectorAll("[data-mw-card], [data-mw-canvas-pre][data-mw-canvas$=\'/c1\']")){let r=o.hasAttribute("data-mw-card")?o:o.parentElement;if(!r)continue;let i=vn(r);if(i.length<2)continue;let s=i[0].r.left,l=i[i.length-1].r.right-s;for(let a=0;a<i.length-1;a++){let d=i[a],m=i[a+1],h=(d.r.right+m.r.left)/2,g=Math.max(d.r.top,m.r.top),f=Math.max(d.r.bottom,m.r.bottom);if(Math.abs(e-h)<=Mn&&n>=g&&n<=f&&l>0)return{left:d,right:m,first:d.r.left,total:l,cols:Math.round((d.r.right-s)/l*de)-Math.round((d.r.left-s)/l*de)}}}return null}function xt(t,e,n){let o=t.defaultView,r=t.createElement("style");r.textContent=kn,t.head.append(r);let i=null,s=!1;o.addEventListener("pointermove",a=>{if(i){let m=i.total/de,h=Math.round((a.clientX-i.left.r.left)/m);i.now=Math.max(We,Math.min(i.span-We,h)),i.line.style.left=`${i.left.r.left+i.now*m-1}px`,a.preventDefault();return}(e()&&a.buttons===0?bt(t,a.clientX,a.clientY):null)?t.documentElement.setAttribute("data-mw-edge",""):t.documentElement.removeAttribute("data-mw-edge")},!0),o.addEventListener("pointerdown",a=>{if(a.button!==0||!e())return;let d=bt(t,a.clientX,a.clientY);if(!d)return;a.preventDefault(),a.stopImmediatePropagation();let m=d.total/de,h=Math.round((d.right.r.right-d.left.r.left)/m),g=t.createElement("mw-edge"),f=Math.min(d.left.r.top,d.right.r.top),y=Math.max(d.left.r.bottom,d.right.r.bottom);g.setAttribute("style",`position:fixed;z-index:2147483646;width:2px;background:#ff2e88;pointer-events:none;top:${f}px;height:${y-f}px;left:${d.left.r.right-1}px`),t.body.append(g),i={...d,span:h,line:g,now:d.cols},a.target?.setPointerCapture?.(a.pointerId)},!0);let l=(a,d)=>{if(!i)return;let m=i;i=null,m.line.remove(),t.documentElement.removeAttribute("data-mw-edge"),a.preventDefault(),a.stopImmediatePropagation(),s=!0,setTimeout(()=>s=!1,0),d&&m.now!==m.cols&&n({t:"colWidth",section:m.left.section,zone:m.left.zone,cols:m.now})};o.addEventListener("pointerup",a=>l(a,!0),!0),o.addEventListener("pointercancel",a=>l(a,!1),!0),o.addEventListener("click",a=>{s&&(s=!1,a.preventDefault(),a.stopImmediatePropagation())},!0)}var Fe="[data-mw-el],[data-mw-piece]";function F(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var Rn=t=>`${t.section}/${t.slot}/${t.id}`;function He(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(Fe)??null}function Z(t){let e=F(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function oe(t,e){let[n,o]="piece"in e?["data-mw-piece",Rn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function D(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=D(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function ue(t,e){return e.find(n=>{let o=D(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function q(t){return t.parentElement?.closest(Fe)??null}var ye=t=>t.hasAttribute("data-mw-lock");function yt(t,e){let n=t.defaultView,o=i=>{let s=oe(t,i),l=e();if(l){let a=s.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return ue(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(Fe)].filter(l=>q(l)===i&&D(l)).map(Z):[]};return{parent:i=>{let s=o(i),l=s&&q(s);return l?Z(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!D(s)},locked:i=>{let s=o(i);return!s||ye(s)}}}var wt=10;function Q(t){let e=t?.getAttribute("data-mw-container");return e&&De(e)?e:null}function St(t){let e=t.getElementById("innerwrapper"),n=e&&D(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function An(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function Cn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Xe=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function vt(t,e,n,o){if(!St(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=St(t),a=l&&An(l,i,s);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=Cn(l,a);if(!pt(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${ge(e)} can\'t go in ${ut[a]}`}},edit:null};let m=n.regions[a].filter(k=>k!==e).map(k=>({o:k,b:Xe(t,k)&&D(Xe(t,k))})),h=m.filter(k=>!!k.b),g=h.filter(k=>(k.b.top+k.b.bottom)/2<s).length,f=h[g]?.b,y=h[h.length-1]?.b,w=f?f.top:y?y.bottom:(d.top+d.bottom)/2,v=f??y??d,T={left:v.left,right:v.right,top:w-2,bottom:w+2},A=r===a&&h.length===m.length&&g===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:T},edit:A?null:{t:"region",container:e,region:a,index:g}}}}}function Tn(t,e,n,o,r){let i=a=>Math.round(a/wt)*wt,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function Rt(t,e,n,o){let r=Xe(t,e),i=r&&D(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=Tn(n,i,l,a,s),m=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},h=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:m,label:h},edit:{t:"size",container:e,size:d}}}}}function At(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Ct=/^[a-z][a-z0-9-]{0,31}$/,we=/^c\\d+$/;var Tt=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var _t=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,Lt=t=>t.startsWith("el:")&&_t.test(t.slice(3));var Pt=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var Ee=class extends Error{},ie=()=>{throw new Ee},Me=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:ie();var $t=t=>typeof t=="number"&&Number.isFinite(t)?t:ie(),Pn=t=>typeof t=="boolean"?t:ie(),re=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:ie(),Se=(t,e)=>e.includes(t)?t:ie();function $n(t){let e=Me(t);return{section:Se(e.section,Be),slot:re(e.slot,40,/^[\\w-]+$/)}}function Ot(t){let e=Me(t),n=re(e.id,200);return!Ct.test(n)&&!we.test(n)&&!Tt.test(n)&&!Lt(n)&&ie(),{...$n(e),id:n}}function On(t){let e=Me(t);return e.piece!==void 0?{piece:Ot(e.piece)}:{address:re(e.address,200,ft)}}var br=Math.max(Ge,U);function It(t,e){try{let n=Me(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:re(n.kind,40,/^[\\w-]+$/),own:Pn(n.own)};return n.piece!==void 0&&(o.piece=Ot(n.piece)),n.block!==void 0&&(o.block=re(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:Se(n.phase,["move","up","cancel"]),x:$t(n.x),y:$t(n.y)};case"find":return{t:"find",gen:e,hex:re(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:Se(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:On(n.ref)};case"step":return{t:"step",gen:e,key:Se(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof Ee)return null;throw n}}var In={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Nn=["wrapper","profile","memberlist_row","mini_profile","post_row"],W="Can\'t go here.";function Ke(t,e){if(t.fields&&!Nn.includes(e))return`${W} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${W} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?In[n]:void 0;return o?`${W} This piece shows ${o}.`:`${W} This spot does not take this piece.`}var ke=12,se=24,Bt=48,Dn={w:4,h:1},Ye=(t,e)=>t.section===e.section&&t.slot===e.slot,ve=t=>(t.right-t.left)*(t.bottom-t.top),Gt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Bn(t){let e={left:t.left-ke,top:t.top-ke,right:t.right+ke,bottom:t.bottom+ke};if(e.bottom-e.top<se){let n=(e.top+e.bottom)/2;e.top=n-se/2,e.bottom=n+se/2}if(e.right-e.left<se){let n=(e.left+e.right)/2;e.left=n-se/2,e.right=n+se/2}return e}var Wt=(t,e,n)=>{let o=!!n?.piece&&Ye(n.piece,t.slot),r=Bn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function pe(t,e,n){let o=e.el;if(o){if(!t.template)return`${W} This spot does not take this piece.`;if(!o.fits.includes(t.template))return Ke({fits:o.fits},t.template);if(o.from&&!Pt(o.from).includes(t.template))return`${W} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${W} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${W} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${W} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${W} This spot does not take this piece.`:r.fits.includes(t.template)?null:Ke(r,t.template)}function Gn(t,e,n,o){return!(!Wt(t,e,n)||pe(t,n,o)||n.self?.some(r=>Gt(t.rect,r)))}function zt(t,e,n,o){let r=t.filter(i=>Wt(i,e,n)&&!n.self?.some(s=>Gt(i.rect,s))).map(i=>({at:i,reason:pe(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||ve(i.at.rect)-ve(s.at.rect)),r[0]??null}function Ft(t,e,n,o){let r=t.filter(a=>Gn(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||ve(a.rect)-ve(d.rect));let i=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom,s=r[0];if(s.empty){let a=s,d=h=>h.left>a.rect.left+2&&h.top<=a.rect.top+2&&h.bottom>a.rect.top,m=r.find(h=>!h.empty&&h.depth>=a.depth&&i(h.base??h.rect)&&d(h.base??h.rect));m&&(s=m)}if(!s.empty&&!i(s.base??s.rect)&&t.some(a=>a!==s&&a.depth>=s.depth&&i(a.rect)&&pe(a,n,o)))return null;let l=s.mode==="grid"||s.xs?Hn(s,e,n):zn(s,e,n);return l.kind==="cell"&&s.fine&&(l.fine=s.fine),{target:l,at:s}}function Wn(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function zn(t,e,n){let o=n.piece&&Ye(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&Wn(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Nt(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Dt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var Fn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function Ve(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&Fn(o.cell,e)).map(o=>o.id)}function Hn(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&Ye(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,m=!l&&!!n.piece&&!!n.self?.[0]&&n.piece.section===t.slot.section&&ze(n.piece.slot)&&ze(t.slot.slot),h=o[0]?o[0][1]-o[0][0]:0,g=m&&h>0?{w:Math.max(1,Math.ceil((n.self[0].right-n.self[0].left-1)/h)),h:1}:null,f=l&&n.size?n.size:g??t.sizes?.[n.kind]??Dn,y=t.fineRows&&!l?{w:f.w,h:Math.max(1,Math.round(d/B))}:f,w=Math.max(1,Math.min(i,y.w)),v=Math.max(1,Math.min(s,y.h)),T=($,N)=>l&&n.grab?n.grab:[Math.floor(($-1)/2),Math.floor((N-1)/2)],A=Nt(o,e.x),k=Nt(r,e.y),R=l?n.corner:void 0,O=($,N)=>R?{c:Math.max(1,Math.min(i-$+1,Dt(o,R.x))),w:$,r:Math.max(1,Math.min(s-N+1,Dt(r,R.y))),h:N}:{c:Math.max(1,Math.min(i-$+1,A-Math.min(T($,N)[0],$-1))),w:$,r:Math.max(1,Math.min(s-N+1,k-Math.min(T($,N)[1],N-1))),h:N},I=O(w,v);if(!l&&!Ve(t,{c:A,w:1,r:k,h:1}).length){for(;w>1&&Ve(t,I=O(w,v)).length;)w--;for(;!t.fineRows&&v>1&&Ve(t,I=O(w,v)).length;)v--;I=O(w,v)}return{kind:"cell",slot:t.slot,cell:I}}var Xn=4;function fe(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function me(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var Ht=(t,e)=>t.section===e.section&&t.slot===e.slot;function Kn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!pe(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?zt(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],w=e.ys??[[e.rect.top,e.rect.bottom]],v={target:n,spots:s,box:me(y,w,n.cell)},T=o.piece&&Ht(o.piece,e.slot)?o.piece.id:void 0,A=e.cells?.length?e.cells.filter(R=>R.id!==T).map(R=>me(y,w,R.cell)):e.pieces.filter(R=>R.id!==T).map(R=>R.rect),k=Vn(v.box,e.rect,A);k.length&&(v.guides=k);{let R=w[0][0],O=w[Math.max(0,w.length-1-(e.spare??2))][1];v.grid=y.map(([I,$])=>({left:I,right:$,top:R,bottom:Math.max(O,R+24)}))}return v}let l=o.piece&&Ht(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:s,box:e.rect};let d=3,m=a[n.index],h=a[n.index-1];if(e.axis==="column"){let y=m?m.rect.top-d:h.rect.bottom+d,w=(m??h).rect;return{target:n,spots:s,bar:{left:w.left,right:w.right,top:y-2,bottom:y+2}}}let g=(m??h).rect,f=m?g.left-d:g.right+d;return{target:n,spots:s,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var je=2;function Vn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],i=d=>[d.top,(d.top+d.bottom)/2,d.bottom],s=new Set,l=d=>{let m=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;s.has(m)||(s.add(m),o.push(d))};for(let d of n){for(let m of r(t))for(let h of r(d))Math.abs(m-h)<=je&&l({left:h-.5,right:h+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let m of i(t))for(let h of i(d))Math.abs(m-h)<=je&&l({top:h-.5,bottom:h+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let a=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-a)<=je&&l({left:a-.5,right:a+.5,top:e.top,bottom:e.bottom}),o}function Yn(t,e,n,o,r,i){let{c:s,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:a-s+1,h:d-l+1}}function jn(t,e,n,o,r){let i=t.c,s=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&s-i+1<o&&(e.includes("w")?i=Math.max(1,s-o+1):s=Math.min(n,i+o-1)),r&&(i=Math.min(i,r.c),l=Math.min(l,r.r),s=Math.max(s,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:i,r:l,w:s-i+1,h:a-l+1}}var Re=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<Xn)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let a=i.size;a&&(a.c!==s.cell.c||a.r!==s.cell.r||a.w!==s.cell.w||a.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:a.c,r:a.r,w:a.w,h:a.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=jn(Yn(o.cell,o.edge,fe(o.xs,e),fe(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:me(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=Ft(this.scene,i,o.info,s);this.now=Kn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Un="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Xt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Un,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let d=l[a],m=o.getComputedStyle(d);if(m.display==="none"||m.visibility==="hidden")continue;let h=d.getBoundingClientRect();if(h.width<2||h.height<2)continue;let g=!1;n==="text"?g=m.color===i&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(m.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&m.getPropertyValue(`border-${f.toLowerCase()}-color`)===i):g=m.backgroundColor===i&&!s.some(f=>f.contains(d)),g&&s.push(d)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}function Kt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),i=0,s=0;for(let l=o.nextNode();l&&s<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++s>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let m=0;for(let h of r.getClientRects())m+=h.width;i=Math.max(i,m)}}return i}function Vt(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let i=r.getBoundingClientRect();if(!i.height)continue;let s=r.ownerDocument.createRange();s.selectNodeContents(r);let l=[...s.getClientRects()].reduce((h,g)=>g.height>0?Math.max(h,g.bottom):h,i.bottom),a=Math.ceil((l-i.top-mt)/z),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),m=d?Number(d[1]):Math.round(i.height/z);a>m&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function Yt(t){let e=null,n=[],o={dx:0,dy:0},r,i=a=>n.push({el:a,style:a.getAttribute("style")}),s=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,m){if(e!==a){clearTimeout(r),s(),e=a,i(a);let h=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=h.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=a.style;h.getComputedStyle(a).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:m},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(s,1500):s())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var jt="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Zn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Ut(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=Zn(i);l?e(l):n(jt,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(jt,o.target.getBoundingClientRect().bottom)},!0)}var Y="#c2185b",qn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${Y};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${Y};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${Y};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${Y};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Ae=["n","ne","e","se","s","sw","w","nw"];function V(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Ce=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=qn;let o=(a,d,m,h="")=>{let g=e.createElement(a);return g.id=d,h&&(g.textContent=h),m.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of Ae){let d=o("button",`h-${a}`,i);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,s[a]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(Zt(e,"forward")),this.tools.backward.append(Zt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,V(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of n.others){let R=a.createElement("div");V(R,k),this.ghosts.appendChild(R)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:m,backward:h}=this.tools;m.disabled=!!n.stack&&!n.stack.up,h.disabled=!!n.stack&&!n.stack.down,m.title=m.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",h.title=h.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let w=i.n.offsetWidth||24,v=e.right-e.left<40||e.bottom-e.top<40?w/2:0,T={w:e.left-v,c:(e.left+e.right)/2,e:e.right+v},A={n:e.top-v,c:(e.top+e.bottom)/2,s:e.bottom+v};for(let k of n.edges??Ae){let R=k.includes("w")?T.w:k.includes("e")?T.e:T.c,O=k.includes("n")?A.n:k.includes("s")?A.s:A.c,I=i[k];I.style.display="flex",I.style.left=`${R-w/2}px`,I.style.top=`${O-w/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,V(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");V(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",V(r,o),this.grid.appendChild(r)}e.bar&&V(this.bar,e.bar),e.box&&V(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(V(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function Zt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,a)=>{let d=t.createElementNS(n,"rect");for(let[m,h]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":Y}))d.setAttribute(m,String(h));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var Qn=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}[data-mw-card] [data-mw-canvas]{outline:1px dashed rgba(255,46,136,.28);outline-offset:-1px}\';function Jn(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function eo(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=Jn(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Te=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function to(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ue(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:to(t)+(o?` in ${o}`:"")}function qt(t,e){let n=t.document,o=[];for(let l=Te(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:eo(t,l)}),!(o.length>12));l=Te(l.parentElement));if(!o.length)return o;let r=Te(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function Qt(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=Qn,t.head.append(i);let s=null,l=(a,d,m)=>{if(a===n.host){n.showTag(null);return}let h=o()?null:Te(a);h!==s&&(s?.removeAttribute("data-mw-hover"),s=h,s?.setAttribute("data-mw-hover","")),n.showTag(h?Ue(h,e.names):null,d,m)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function Jt(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ze={w:160,wMax:480},tn=40,ae=12;function qe(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((i-r)/B));if(a+ae>ne)return;for(let m=0;m<a;m++)s.push([r+m*B,r+(m+1)*B]);let d=(t.cells??[]).map(({id:m,cell:h})=>{let g=o[Math.min(o.length,h.r)-1]??t.ys[0],f=o[Math.min(o.length,h.r+h.h-1)-1]??g,y=Math.max(1,Math.min(a,Math.round((g[0]-r)/B)+1)),w=Math.max(1,Math.min(ne-y+1,Math.round((f[1]-g[0])/B)));return{id:m,cell:{...h,r:y,h:w}}});t.cells=d,t.fine={rows:a,cells:d}}let l=s[s.length-1][1];for(let a=0;a<ae;a++)s.push([l+a*B,l+(a+1)*B]);t.ys=s,t.spare=ae,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+ae*B)}}var X="data-mw-piece";function J(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var no=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function _e(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(X)&&e++;return e}function oo(t){let[e,n]=t.split("/");return{section:e,slot:n}}function nn(t,e){let n=[];for(let o of t){let r=o.getAttribute(X);if(!r||!r.startsWith(e+"/"))continue;let i=J(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Le(t,e,n,o,r){return{slot:oo(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function en(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let d=[l,l+a];return l+=a+o,d})}function Qe(t,e,n,o){let r=J(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=T=>parseFloat(T)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),m=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),h=s(i.columnGap),g=s(i.rowGap),f=(n.cells??[]).reduce((T,A)=>Math.max(T,A.cell.r+A.cell.h-1),1),y=en(i.gridTemplateColumns,l,d,h,n.cols??12),w=en(i.gridTemplateRows,a,m,g,f);for(let T=0;T<2;T++){let A=w[w.length-1][1];w.push([A+g,A+g+tn])}let v=Le(e,n,o,{...r,bottom:Math.max(r.bottom,w[w.length-1][1])},_e(t));return v.base=r,v.pieces=nn([...t.children],e).map(({id:T,rect:A})=>({id:T,rect:A})),v.xs=y,v.ys=w,v.cells=n.cells??[],qe(v,n,2),v}function Pe(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function ro(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=Pe(t.rect.left,t.rect.right,e.cols,8),t.ys=io(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+tn])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,qe(t,e,2)}function io(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(m=>m.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=Pe(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let a=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],a+1),m=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);m<=d&&(m=d+8),s.push([d,m])}return s}function so(t,e,n,o){let r=J(t);if(!r)return null;let i=t.hasAttribute("data-mw-canvas-pre"),s=t.ownerDocument.defaultView.getComputedStyle(t),l=T=>parseFloat(T)||0,a=r.left,d=r.right,m=r.top;if(i){a+=l(s.paddingLeft)+l(s.borderLeftWidth),d-=l(s.paddingRight)+l(s.borderRightWidth),m+=l(s.paddingTop)+l(s.borderTopWidth);let T=d-a;T>be&&(a+=(T-be)/2,d=a+be)}let h=n.cols??U,g=(n.cells??[]).reduce((T,A)=>Math.max(T,A.cell.r+A.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-m)/z)),y=(d-a)/h,w=Le(e,n,o,{left:a,top:m,right:d,bottom:m+f*z},_e(t));w.base={...w.rect};let v=()=>[...t.matches(`[${X}^="${e}/"]`)?[t]:[],...t.querySelectorAll(`[${X}^="${e}/"]`)];if(w.pieces=v().flatMap(T=>{let A=J(T);return A?[{id:T.getAttribute(X).slice(e.length+1),rect:A}]:[]}),w.xs=Array.from({length:h},(T,A)=>[a+A*y,a+(A+1)*y]),w.ys=Array.from({length:f+ae},(T,A)=>[m+A*z,m+(A+1)*z]),w.spare=ae,w.fineRows=!0,w.cells=n.cells??[],i){let T=new Map(v().map(k=>[k.getAttribute(X).slice(e.length+1),k.getAttribute("data-mw-kind")??""])),A=w.pieces.map(({id:k,rect:R})=>{let O=xe.includes(T.get(k)??""),I=Math.max(1,Math.min(h,O?Math.ceil((R.right-R.left+ht)/y):Math.round((R.right-R.left)/y))),$=Math.max(1,Math.round((R.left-a)/y)+1),N=Math.min($,Math.max(1,h-Math.round((R.right-R.left)/y)+1)),G=Math.max(1,Math.min(I,h-N+1)),K=Math.max(1,Math.round((R.top-m)/z)+1),ee=(R.bottom-R.top)/z;return{id:k,cell:{c:N,w:G,r:K,h:Math.max(1,O?Math.ceil(ee-.05):Math.round(ee))}}});for(let k of v()){let R=k===t?null:k.parentElement?.closest(`[${X}^="${e}/"]`),O=A.find($=>$.id===k.getAttribute(X).slice(e.length+1)),I=R&&A.find($=>$.id===R.getAttribute(X).slice(e.length+1));O&&I&&(O.cell=ao(O.cell,I.cell))}w.cells=[...A,...w.cells.filter(k=>!A.some(R=>R.id===k.id))],w.fine={rows:f,cells:A}}return w.rect={...w.rect,bottom:w.ys[w.ys.length-1][1]},w}function ao(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function Je(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let i=r.getAttribute("data-mw-canvas"),s=e.slots[i],l=s?.canvas&&so(r,i,s,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&a.push(g);let d=nn(a,l),m=no(d.map(g=>g.rect));if(!m)continue;let h=Le(l,s,e,m,_e(r));h.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),ro(h,s),n.push(h)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Qe(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:Ze.w,m=Math.max(Ze.w,Math.min(Ze.wMax,d)),h=Le(i,s,e,{left:l.left,top:l.top,right:l.left+m,bottom:l.top+Bt},_e(r));if(s.mode==="flow"&&!s.lined&&s.cols){h.xs=Pe(h.rect.left,h.rect.right,s.cols,8),h.ys=[[h.rect.top,h.rect.bottom]],h.cells=[];let g=h.rect;qe(h,s,0),h.rect=g}h.empty=!0,n.push(h)}return lo(n.filter(r=>r.empty)),n}function lo(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=Pe(l.rect.left,l.rect.right,l.xs.length,8))})}}var on=["data-mw-piece","data-mw-el"];function co(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function uo(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function po(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!on.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||co(e,r))continue;let i=on.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${uo(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function fo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function rn(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=fo(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function sn(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(po(t)),100)},!0)}var he=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",$e=(t,e)=>he(t)===he(e);function an(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function ln(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>$e(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function et(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:an(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?an(n,n.parent(o)):null};case"tab":return{selected:ln(n,o,1)};case"shiftTab":return{selected:ln(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var tt=-2,mo=1500,ho=4;function go(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),i=n.mode==="edit",s=new Ce(o),l=!1,a=Yt(o),d=new Re({scene:()=>a.without(()=>Je(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(G(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),ee())}}),m=()=>d.state==="dragging";d.listen(t),Jt(o,c=>r({t:"key",...c})),Ut(o,c=>r({t:"go",page:c}),(c,u)=>s.note(c,u));let h=Qt(o,n,s,m);i&&xt(o,()=>!m(),c=>r(c));let g=null,f=null,y=null,w=yt(o,()=>f),v=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,A=c=>Ue(c,n.names),k=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],R=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&k(u)?.movable?u:null},O=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&k(u)?.movable===!1},I=(c,u)=>{let p=k(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},$=c=>{let u=R(c);if(!u)return null;let p=F(v(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=J(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...S?{self:[S]}:{}}}},N=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=qt(t,f);if(!u.length)return;let p=F(v(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function G(c,u=!0){let p=c?Z(c):null,b=!$e(p,g)||c!==f;g=p,f=c,s.toggleMenu(!1),ee(),u&&b&&N()}function K(c){let u=et({selected:g},c,w).selected;if(!u)return G(null);let p=oe(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;G(b??ue(t,p))}function ee(){if(m())return;let c=f&&f.isConnected?D(f):null;if(!f||!c){s.showSelection(null);return}let u=Q(f);if(u){let C=i&&!!n.page;s.showSelection(c,{name:ge(u).replace(/^The /,""),chain:[],move:C,remove:C&&te(u),addBox:C,handles:C,edges:["e","w","s"],sizing:C,layers:!1,copy:!1,others:[],ref:he(g)});return}let p=v(f),b=p===f,S=b?null:R(f),x=!b&&O(f),M=oe(o,Z(f)).filter(C=>C!==f).map(D).filter(C=>!!C),E=[];for(let C=q(f);C&&E.length<12;C=q(C))!ye(C)&&D(C)&&E.push(A(C));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!S&&_.push(`Moves the ${A(p)}`),M.length&&_.push(`Changes every one (${M.length+1})`),s.showSelection(c,{name:A(f),chain:E,move:i&&!x&&(S?!!$(f):!!p&&!!Oe(p,c.left,c.top)),remove:i&&!x&&(!!S||!!p),handles:i&&b&&!!ot(p,"se"),layers:i&&!S&&!!p&&(!!T(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:cn(p)}:{},copy:i&&!S&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:M,ref:he(g)})}let cn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=E=>["plate","namepanel"].includes(E.getAttribute("data-mw-kind")??""),S=E=>parseInt(t.getComputedStyle(E).zIndex,10)||0,x=c.getBoundingClientRect(),M=E=>p.hasAttribute("data-mw-canvas")?E.closest("[data-mw-canvas]")===p:E.parentElement===p;for(let E of p.querySelectorAll("[data-mw-piece]")){if(E===c||!M(E)||E.contains(c)||c.contains(E)||b(E)!==b(c))continue;let _=E.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let C=!!(c.compareDocumentPosition(E)&Node.DOCUMENT_POSITION_FOLLOWING);S(E)>S(c)||S(E)===S(c)&&C?u.up=!0:u.down=!0}return u},nt=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=T(c);return S?Qe(S,b,p,n):Je(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(M=>M.id===u.id))??null},Oe=(c,u,p)=>{let b=F(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,M=J(c),E={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!we.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...M?{self:[M]}:{}}};b.id.startsWith("el:")&&k(b.id.slice(3))&&(E.info.el=I(b.id.slice(3),S.template));let _=S.cells?.some(P=>P.id===b.id)?nt(c,b,S):null,C=_?.cells?.find(P=>P.id===b.id)?.cell;return C&&_?.xs&&_.ys&&(E.info.size={w:C.w,h:C.h},E.info.cells=me(_.xs,_.ys,C),E.info.grab=[Math.max(0,Math.min(C.w-1,fe(_.xs,u)-C.c)),Math.max(0,Math.min(C.h-1,fe(_.ys,p)-C.r))]),E},ot=(c,u)=>{let p=F(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(E=>E.id===p.id)?nt(c,p,b):null,x=S?.cells?.find(E=>E.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let M={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(M,dn(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),M},dn=(c,u,p,b,S,x)=>{let M={},E=S.length?S[0][1]-S[0][0]:0,_=Kt(c);if(E>0&&_>0&&(M.least=Math.max(1,Math.ceil(_/E))),x){let C=b.filter(P=>P.id!==u&&P.cell.c>=p.c&&P.cell.r>=p.r&&P.cell.c+P.cell.w<=p.c+p.w&&P.cell.r+P.cell.h<=p.r+p.h).map(P=>P.cell);if(C.length){let P=Math.min(...C.map(H=>H.c)),ce=Math.min(...C.map(H=>H.r));M.hold={c:P,r:ce,w:Math.max(...C.map(H=>H.c+H.w))-P,h:Math.max(...C.map(H=>H.r+H.h))-ce}}}return M},rt=(c,u)=>{let p=Q(f);return!!p&&!!n.page&&j(u,vt(o,p,n.page,n.nav??"bar"),c)},j=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},it=()=>{if(O(f))return;let c=Q(f);if(c){i&&te(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=R(f);if(i&&u&&v(f)!==f){r({t:"hideEl",el:u}),G(null,!1);return}let p=F(v(f)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),G(null,!1))};if(i){let{move:c,trash:u,handles:p}=s.tools;c.addEventListener("pointerdown",x=>{let M=v(f);x.button===0&&(O(f)||rt(c,x)||(f&&R(f)?j(x,$(f),c):M&&j(x,Oe(M,x.clientX,x.clientY),c)))});for(let x of Ae)p[x].addEventListener("pointerdown",M=>{let E=v(f),_=Q(f);M.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?j(M,Rt(o,_,x,n.page),p[x]):M.button===0&&E&&E===f&&j(M,ot(E,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",M=>d.lost(M.pointerId));u.addEventListener("click",()=>it());let b=x=>{let M=Q(f);M&&n.page&&r({t:"page",edit:At(n.page,M,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=Q(f),M=n.page,E=x&&M&&Object.keys(M.regions).find(_=>M.regions[_].includes(x));E&&r({t:"page",edit:{t:"addBox",region:E,index:M.regions[E].indexOf(x)+1}})});let S=x=>{let M=F(v(f)?.getAttribute("data-mw-piece")??null);M&&r({t:"layer",piece:M,to:x})};s.tools.copy.addEventListener("click",()=>st()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let M=He(x.target);if(!M)return;let E=f&&(f===M||f.contains(M));if(E&&O(f))return;if(f===M&&rt(null,x)){y=null;return}if(E&&R(f)){y=null,j(x,$(f),null);return}let _=E?v(f):null,C=_??v(M);C&&(y=_?null:C,j(x,Oe(C,x.clientX,x.clientY),null)||(y=null))},!0)}let Ie={x:0,y:0};o.addEventListener("pointerdown",c=>Ie={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===s.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-Ie.x,c.clientY-Ie.y)>ho)return;let u=He(c.target);if(!u)return K({t:"background"});let p=et({selected:g},{t:"click",target:Z(u)},w).selected,b=u;for(;b&&p&&!$e(Z(b),p);)b=q(b);G(p?b:null)},!0);let{name:un,parent:pn,settings:fn,menu:mn}=s.tools;un.addEventListener("click",()=>s.toggleMenu()),pn.addEventListener("click",()=>K({t:"escape"})),fn.addEventListener("click",()=>N(!0)),mn.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=q(p),p&&!ye(p)&&D(p)&&b++;p&&G(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)K({t:"escape"});else if(u==="Tab"&&g)K({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)K({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&i)it();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&i)st();else if(u.startsWith("Arrow")&&g&&i)hn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function st(){let c=F(v(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function hn(c,u){let p=v(f),b=F(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find(P=>P.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let M=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,E=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let P=x.w+M,ce=x.h+E;P>=1&&ce>=1&&x.c+P-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:P,h:ce});return}let _=x.c+M,C=x.r+E;_<1||C<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:C}}})}let Ne=0,at=()=>{Ne||(Ne=t.requestAnimationFrame(()=>{Ne=0,d.state==="idle"&&ee()}))};t.addEventListener("scroll",at,!0),t.addEventListener("resize",at),o.addEventListener("pointermove",c=>h.hover(c.target,c.clientX,c.clientY),!0);let le=null,gn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=It(c.data,n.gen);if(u){if(u.t==="select")G(u.ref?ue(t,oe(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")K({t:"escape"});else if(u.t==="find")r({t:"found",count:Xt(o,u.hex,u.kind)});else if(u.t==="armAdd")le=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")le=null,d.cancel();else if(d.state==="idle"&&le&&u.phase==="move"){let p=gn(le);p&&d.press(tt,u.x,u.y,p,!0)}else u.phase==="move"?d.move(tt,u.x,u.y):(le=null,d.release(tt,u.x,u.y))}}),sn(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,mo))])).then(()=>{if(rn(o,n.scroll),n.selected){let c=ue(t,oe(o,n.selected));c&&D(c)?G(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>bo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),i)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Vt(c,u,xe);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function bo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}go(window);})();\n'),f),Wa(),t.textContent=""}catch(o){console.error(o),Fg("The preview didn't load. Please refresh the page and try again.")}Ig?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===X.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(!X.extra&&o.dataset.themePick===X.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===X.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===X.width))}var _g={desktop:1280,tablet:768,phone:375};function Wa(){let e=be("pv-fit"),t=be("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),s=Math.max(200,o.clientWidth-n),r=X.width==="desktop"?Math.max(s,_g.desktop):_g[X.width],i=s<r,a=i&&!X.zoom?s/r:1,l=Math.round(innerHeight*(Ua.matches?.42:.8));for(let c of pn.all())c.style.width=`${r}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(s,r*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",i&&X.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(X.zoom)),t.textContent=X.zoom?"Fit to screen":"Zoom in"}var Pg,u3=()=>{clearTimeout(Pg),Pg=setTimeout(()=>{Xo()},180)};async function h3(){let[e,t,o,n]=await Promise.all([_n("specs.json"),_n("parts.json"),_n("fonts.json"),_n("library.json")]);Ot=n,Ks=e,pn=new Da(be("pv-fit"),be("pv-frame"),Qw,Ag);let s=be("pv-spec");for(let w of e)s.append(Object.assign(document.createElement("option"),{value:w.id,textContent:w.name}));e.length===1&&(s.hidden=!0,s.previousElementSibling?.removeAttribute("for"),Object.assign(be("pv-base"),{hidden:!1,textContent:e[0].name})),X.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(X.theme="dark");let r=eg(be("pv-tune"),{parts:t,lib:Ot,dispatch(w){Yo=null;let b=vo().dispatch(w);return b.ok&&b.notes.length&&Tt(b.notes.join(". ")+"."),b},fonts:o.groups,spec:Ko,theme:()=>{let w=Ko().tokens.themes;return w[X.theme]||(X.theme=w.light?"light":"dark"),X.theme},extra:()=>X.extra,viewExtra(w){X.extra=w,r.redraw(),Xo()},change(w,b){Yo=null,vo().look("panel",w),b?r.redraw():r.refresh(),u3()},fieldRoles:()=>dd,picked:()=>X.selected,splitParts:w=>e3(w).map(b=>Xt[b]),splitPiece:w=>{let b=Dg(w);if(!b)return;Ys();let k=vo().dispatch({t:"split",piece:b});k.ok||(Tt(k.reason),r.redraw())},selectPiece(w){pn.post({t:"select",ref:{piece:w}})},pick(w){if(!w){Ys(),pn.post({t:"select",ref:null}),r.redraw();return}let b=X.selected;if(b?.address===w){r.redraw();return}let k=b?b.parents.findIndex($=>$.address===w):-1;b&&k>=0?X.selected={address:w,name:b.parents[k].name,parents:b.parents.slice(k+1),now:{...b.now,padX:0,padY:0,radius:0,color:"",background:""},seen:b.parents[k].seen,phone:b.phone}:X.selected={address:w,name:Vg(w),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:X.width==="phone"},X.selectedRef={address:w},pn.post({t:"select",ref:{address:w}}),r.redraw()},showColor(w,b){Yo={hex:w,kind:b,pages:["index","topic","profile","forum","members"].filter(k=>k!==X.page)},Ag()},showPage(w){X.page!==w&&(X.page=w,X.scroll=null,Xo())},reset(){od()}});Za=()=>r.redraw(),Ig=new Ha(be("pv-add"),be("pv-drawer"),{spec:Ko,lib:()=>Ot,page:()=>X.page,phone:()=>X.width==="phone"||Ua.matches,stage:()=>pn,componentName:(w,b)=>w==="wrapper"?"Header and menu":Hg[w.split(":")[1]??""]??Wc[b],arm:(w,b)=>Xs=w?{entry:w,...b?{block:b}:{}}:null}),od=()=>{let w=Re.spec??(Ks.find(b=>b.id===X.spec)??Ks[0]).spec;vo().load(w),Va()},be("pv-back").addEventListener("click",()=>od()),addEventListener("keydown",w=>{w.key==="Escape"&&X.selected&&!w.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&pn.post({t:"step",key:"Escape"})});let i=()=>r.redraw();Re.member=await bg();let a=new URLSearchParams(location.search).get("skin"),l=Sg();if(Re.member){await ld().catch(()=>{});let w=a??l?.savedId;if(w&&Re.list.some(b=>b.id===w)){await $g(w,i);let b=l&&l.savedId===w?rd(l.spec):null;l&&b&&(vo().load(b),be("pv-name").value=l.name,Tt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!Re.id&&l&&!l.savedId&&Ks.some(w=>w.id===l.base)?rd(l.spec):null;l&&c&&(X.spec=l.base,s.value=l.base,vo().load(c,!0),be("pv-name").value=l.name,Tt(Re.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Ga(),be("pv-name").addEventListener("input",ad),be("pv-save").addEventListener("click",()=>{Lg(!1)}),be("pv-save-new").addEventListener("click",()=>{Lg(!0)}),be("pv-saved").addEventListener("change",w=>{let b=w.target.value;b&&$g(b,i)}),be("pv-delete").addEventListener("click",async()=>{let w=be("pv-name").value||"this skin";if(!(!Re.id||!confirm(`Delete ${w}? This can't be undone.`))){try{await xg(Re.id),Re.id="",Re.spec=null,history.replaceState(null,"",location.pathname),await ld(),ad(),Tt(`Deleted ${w}. What's on screen stays until you leave or press Undo all changes.`)}catch(b){Tt(b.message)}Ga()}}),be("pv-zoom").addEventListener("click",()=>{X.zoom=!X.zoom,Wa()}),new ResizeObserver(()=>Wa()).observe(be("pv-fit").parentElement);let d=()=>Wa();Ua.addEventListener("change",d),d();let p="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(p)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=be("pv-a11y-btn"),m=be("pv-a11y-menu");for(let w of m.querySelectorAll("input[data-a11y]")){let b=w.dataset.a11y;w.checked=!!u[b],document.body.classList.toggle(`pv-${b}`,w.checked),w.addEventListener("change",()=>{u[b]=w.checked,document.body.classList.toggle(`pv-${b}`,w.checked);try{localStorage.setItem(p,JSON.stringify(u))}catch{}})}let f=w=>{m.hidden=!w,h.setAttribute("aria-expanded",String(w))};h.addEventListener("click",()=>{f(m.hasAttribute("hidden")),m.hidden||m.querySelector("input")?.focus()}),m.addEventListener("keydown",w=>{w.key==="Escape"&&(f(!1),h.focus())}),addEventListener("pointerdown",w=>{!m.hidden&&!w.target.closest?.(".pv-a11y")&&f(!1)});let g="musewith-preview-tips";try{be("pv-tips").hidden=localStorage.getItem(g)==="seen"}catch{be("pv-tips").hidden=!1}be("pv-tips-ok").addEventListener("click",()=>{be("pv-tips").hidden=!0;try{localStorage.setItem(g,"seen")}catch{}});let v=w=>w?vo().undo():vo().redo();be("pv-undo").addEventListener("click",()=>v(!0)),be("pv-redo").addEventListener("click",()=>v(!1));let y=w=>{if(!(w.ctrlKey||w.metaKey))return!1;let b=w.key.toLowerCase();if(b==="z")v(!w.shiftKey);else if(b==="y")v(!1);else return!1;return!0};addEventListener("keydown",w=>{let b=w.target;b&&(b.closest("input, textarea, [contenteditable]")||b.tagName==="WA-INPUT")||y(w)&&w.preventDefault()}),zg=y,pd(),Ng=()=>{if(r.redraw(),be("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let w=document.querySelector(".tune-inspect h3");w&&(w.tabIndex=-1,w.focus())}},s.addEventListener("change",()=>{X.spec=s.value,X.scroll=null,r.redraw(),Xo()}),document.addEventListener("click",w=>{let b=w.target.closest(".pv-tools button, .pv-framebar button");if(b){if(b.dataset.page)X.page=b.dataset.page,X.scroll=null;else if(b.dataset.themePick)X.theme=b.dataset.themePick,X.extra=null;else if(b.dataset.viewer)X.viewer=b.dataset.viewer;else if(b.dataset.width)X.width=b.dataset.width,X.zoom=!1;else return;r.redraw(),Xo()}}),await Xo(),r.redraw()}h3().catch(e=>{console.error(e),Fg("The builder didn't load. Please refresh the page and try again.")});})();
