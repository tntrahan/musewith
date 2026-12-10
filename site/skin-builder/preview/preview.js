"use strict";(()=>{var ao=["top","under","left","right","bottom"],Yr=["header","navigation","crumbs"],Za=/^box:c([1-9]\d?)$/;var Jr=e=>Za.test(e),qa=e=>Yr.includes(e)||Jr(e),ln=e=>`box-${e.slice(4)}`,Ua=e=>`mw-c-${e.replace(":","-")}`;var rd=e=>e&&"side"in e?"side":"bar",pr={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Ga={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},Kr=e=>Jr(e)?"Your box":Ga[e],An=e=>e?ao.flatMap(t=>e.regions[t].filter(Jr)):[];function sd(e){let t=new Set(An(e));if(t.size>=8)return null;for(let o=1;;o++)if(!t.has(`box:c${o}`))return`box:c${o}`}function Xa(e,t){return Jr(e)?[...ao]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function Qs(e,t){let o={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(o.top=["header"],o[t.side==="right"?"right":"left"]=["navigation"]):o.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:o}}function Qr(e,t){let o=[];for(let s of Yr){let a=ao.filter(i=>e.regions[i].includes(s));a.length!==1?o.push(`${Ga[s]} must sit in exactly one region`):Xa(s,t).includes(a[0])||o.push(`${Ga[s]} can't go in ${pr[a[0]]}`)}let n=ao.flatMap(s=>e.regions[s]);for(let s of n)qa(s)||o.push(`There is no container "${s}"`);let r=n.filter(Jr);new Set(r).size!==r.length&&o.push("A box shows twice"),r.length>8&&o.push("At most 8 boxes");for(let s of ao)new Set(e.regions[s]).size!==e.regions[s].length&&o.push(`A container shows twice in ${pr[s]}`);for(let[s,a]of Object.entries(e.sizes??{}))n.includes(s)||o.push(`Sizes for "${s}", which is not on the page`),typeof a?.width=="object"&&(a.width.px<200||a.width.px>2e3)&&o.push(`${Kr(s)}: width runs 200 to 2000 px`),a?.minHeight!==void 0&&(a.minHeight<0||a.minHeight>800)&&o.push(`${Kr(s)}: height runs 0 to 800 px`);for(let s of["left","right"]){let a=e.sideWidth?.[s];a!==void 0&&(a<140||a>480)&&o.push(`The ${s} side runs 140 to 480 px wide`)}return o}function id(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),An(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[o,n]of Object.entries(e.sizes??{})){let r=[];n.width==="full"?r.push("width: 100%","max-width: none"):n.width&&r.push("width: 100%",`max-width: min(100%, ${n.width.px}px)`,"box-sizing: border-box"),n.align&&r.push(`margin-left: ${n.align==="start"?"0":"auto"}`,`margin-right: ${n.align==="end"?"0":"auto"}`),n.minHeight&&r.push(`min-height: ${n.minHeight}px`),r.length&&t.push(`.${Ua(o)} { ${r.map(s=>`${s} !important`).join("; ")}; }`)}for(let o of["left","right"]){let n=e.sideWidth?.[o];n&&t.push(`@media (min-width: 601px) { .mwz-${o} { width: ${n}px; } .mw-navigation-side-${o} { --sidebar-width: ${n}px; --rail-width: ${n}px; } }`)}return t.join(`
`)}function es(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(o,n,r="")=>/\sclass=(["'])/.test(r)?`<${n}${r.replace(/\sclass=(["'])/,(s,a)=>` class=${a}${Ua(t)} `)}>`:`<${n} class="${Ua(t)}"${r}>`)}function ad(e){return An(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${ln(t)}}}</div><!--/mw-box-->`).join("")}var ld=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,ei={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var et=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],cd={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},dd={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},pd={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},ti=["topLeft","topRight","bottomRight","bottomLeft"],ud={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},hd=120,fd=["boxed","wide","full"],md={boxed:"Boxed",wide:"Wide",full:"Full screen"},Ka={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},gd=["jcink","larger","largest"],bd={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},wd={larger:12,largest:14},vd={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},yd={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},xd={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},kd={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Sd={top:"Top",center:"Center",bottom:"Bottom"};var Cd={both:"Icons and words",icons:"Icons only"},Ed={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Ya=[14,32];var Ja=3,$d=24;function Ld(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Mn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},oi=Object.keys(Mn),Qa={words:"Words",emoji:"Emoji",both:"Emoji and words"},Ad=30;function ni(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var Zt={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},ri={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},ts={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line"},Md={divider:"hd-divider"},mo=["fact","link","text"],Td={pill:"Pill",box:"Box",line:"Plain line"},Rd={pill:"Pill",button:"Button",text:"Plain text link"},_g=40,Od=999;function ur(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var si=400;function hr(e){return e.trim().length>0&&e.length<=si&&!/[<>]/.test(e)}function lo(e){return e.trim().length>0&&e.length<=_g&&!/[<>]/.test(e)}var zt=24,_d=5;var Pd=["blur","field","image","color","gradient","group"],Id={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},zd={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Fd={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},Nd=["image","color","gradient"],Zo=24,co=10,Bd=99,We=400,el=8,fr=64,Pg=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed","navigation.sidebar","navigation.rail"],ii=(e,t)=>e==="header"||e==="navigation"&&Pg.includes(t),ai={post:"Post text and signature",miniprofile:"Mini profile",boardmenu:"Board menu",moremenu:"More menu",tabs:"Tabs",closebutton:"Close button",guestbuttons:"Guest buttons",switchspot:"Account switcher",statsspot:"Stats"},qt=48,cn=el,os=We,mr=60,ns=1280;var Ig=280,Dd=e=>e===qt?ns:Ig,Hd=-1,Vd=6,li=400,go=["start","center","end"];var tl=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var gr={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},jd={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},Wd={left:"Left",center:"Center",right:"Right",justify:"Both edges"},ol={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},Ud={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Gd=4,Zd={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},qd={bottom:"Bottom",top:"Top",both:"Top and bottom"},nl=[4,48],Xd={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var rs=[12,120],Kd={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},qo=[24,1200],Yd={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},rl=80,Jd=20,Qd=4,ep=3,tp=80,ss=2e3,op={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},np={none:"Once",both:"Tiled",x:"Across",y:"Down"},rp={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function sl(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var il=200;var Tn={cols:12,gapX:8,gapY:6,place:{}};function di(e){return e.fine?{gapY:0,rowMin:el,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var ci=(e,t,o,n)=>{let r=Math.round(Number(e));return Number.isFinite(r)?Math.max(t,Math.min(o,r)):n},sp=e=>go.includes(e)?e:void 0;function pi(e,t){if(!e)return null;let o=ci(e.c,1,t,0);if(!o)return null;let n={c:o,w:ci(e.w,1,t-o+1,1),r:ci(e.r,1,We,1),h:ci(e.h,1,We,1)},r=sp(e.x),s=sp(e.y);return r&&(n.x=r),s&&(n.y=s),n}var Rn=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,is=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function On(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var ap=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function lp(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(o=>o.phone&&!o.hidden))}var ip=(e,t,o)=>e&&t?`${e}${o}${t}`:e||t;function ui(e){let t=On(e.phone);if(!e.cell)return t;let o=Ng(e.cell,e.layer);return{attrs:ip(o.attrs,t.attrs," "),style:ip(o.style,t.style,";")}}function hi(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${Fg(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var zg=40;function Fg(e){if(e.fill||e.fine)return"";let t=is(e.cells),o=new Set;for(let s of e.cells)for(let a=s.r;a<s.r+s.h;a++)o.add(a);let n=[],r=!1;for(let s=1;s<=t;s++)o.has(s)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(zg,e.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function Ng(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function al(e,t,o=12){let n={};if(t==="column")e.forEach((s,a)=>n[s]={c:1,w:o,r:a+1,h:1});else for(let s=0,a=1;s<e.length;s+=o,a++){let i=e.slice(s,s+o),l=Math.floor(o/i.length),c=1;i.forEach((p,d)=>{let u=d===i.length-1?o-c+1:l;n[p]={c,w:u,r:a,h:1},c+=u})}let r=Object.values(n).reduce((s,a)=>Math.max(s,a.r+a.h-1),1);return{cols:o,rows:r,cells:n}}function cp(e,t,o,n=[]){let r=e[t];return r?r.fits.includes(o):n.includes(o)}var St="main",dp=e=>`${e}/${St}`;var fi=e=>!!e&&/^(?:main|top|c[123]|bottom)$/.test(e);var ll=(e,t)=>!t||!e.who||e.who===t,Xo=(e,t)=>!e.who||!t.who||e.who===t.who,ot=e=>e.cols??qt,_n={myavatar:{w:2,ratio:1}},cl=["plate","namepanel"],Bg=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Ce=e=>cl.includes(Bg(e));var pp=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],Ft=e=>e.layer??(Ce(e)?Hd:0);function Ct(e,t=qt){let o=Math.max(1,Math.min(t,Math.round(e.w))),n=Math.max(1,Math.min(os,Math.round(e.h))),r=Math.max(0,Math.min(t-o,Math.round(e.x))),s=Math.max(0,Math.min(os-n,Math.round(e.y)));return{x:r,y:s,w:o,h:n}}var up=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,dl=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Xt=e=>e.y+e.h;function dn(e,t){let o=e.pieces.find(n=>n.id===t);return!o||!Ce(o)?[]:e.pieces.filter(n=>n.id!==t&&!n.hidden&&dl(n.frame,o.frame)).map(n=>n.id)}function pl(e,t,o){let n=e.find(p=>p.id===t);if(!n)return e;let r=Xt(n.frame)-Xt(o);if(r<=0)return e;let s=e.map(p=>({...p,frame:{...p.frame}})),a=new Map(e.map(p=>[p.id,p.frame])),i=new Set([t]),l=[{...o,x:n.frame.x,w:n.frame.w}],c=p=>{i.add(p.id),l.push(a.get(p.id)),p.frame.y+=r};for(;l.length;){let p=l.shift();for(let d of s){if(i.has(d.id)||d.hidden||!Xo(d,n))continue;let u=a.get(d.id);if(!(u.y<Xt(p)||!up(u,p))&&(c(d),Ce(d)))for(let h of dn({pieces:e},d.id)){let f=s.find(m=>m.id===h);i.has(h)||c(f)}}}return s}function hp(e,t){let o=e.map(a=>({...a,frame:{...a.frame}})),n=new Set(o.filter(Ce).flatMap(a=>[a.id,...dn({pieces:o},a.id)])),r=(a,i)=>o.some(l=>l!==i&&!l.hidden&&Xo(l,i)&&l.frame.x<a.x+a.w&&a.x<l.frame.x+l.frame.w&&l.frame.y<a.y+a.h&&a.y<l.frame.y+l.frame.h),s=o.filter(a=>!a.hidden&&!n.has(a.id)&&Xo(a,t)&&a.frame.y>=Xt(t.frame)&&up(a.frame,t.frame)).sort((a,i)=>a.frame.y-i.frame.y||a.frame.x-i.frame.x);for(let a of s){let i=0;for(let l=1;l<=t.frame.h&&a.frame.y-l>=0&&!r({...a.frame,y:a.frame.y-l},a);l++)i=l;a.frame.y-=i}return o}function fp(e){return e.map((t,o)=>({p:t,i:o})).sort((t,o)=>Ft(t.p)-Ft(o.p)||Number(Ce(o.p))-Number(Ce(t.p))||t.i-o.i).map(t=>t.p)}function mi(e){let t=e.pieces.filter(i=>!i.hidden),o=(i,l)=>i.frame.y-l.frame.y||i.frame.x-l.frame.x,n=new Map,r=t.filter(Ce).sort((i,l)=>l.frame.w*l.frame.h-i.frame.w*i.frame.h);for(let i of r)for(let l of dn(e,i.id))n.set(l,i.id);let s=[],a=i=>{s.push(i.id);for(let l of t.filter(c=>n.get(c.id)===i.id).sort(o))a(l)};for(let i of t.filter(l=>!n.has(l.id)).sort(o))a(i);return s}function as(e,t){let o=Math.max(0,...e.pieces.filter(n=>!n.hidden&&ll(n,t)).map(n=>Xt(n.frame)));return Math.max(o,e.height??0)}function ls(e,t){return Ce(e)?Math.max(-co,Math.min(-1,t)):Math.max(0,Math.min(co,t))}var ul=["c1","c2","c3"],bo=["top","c1","c2","c3","bottom"],cs={top:"Top bar",c1:"First column",c2:"Second column",c3:"Third column",bottom:"Bottom bar"};var mp={postRow:"post_row"},Dg=[],gi=e=>Dg.includes(e);var Hg=(e,t)=>`${e}/${t}`,Vg=["post","miniprofile"],jg=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Ao=e=>Vg.includes(jg(e));function bi(e,t){return bo.filter(o=>!!e?.[Hg(t,o)])}var Wg=e=>[e.y,Xt(e)-1];function hl(e,t,o,n=!1){let r={...o},s=!1,a=e.pieces.find(i=>i.id===t);for(let i=0;i<20;i++){let l=e.pieces.find(c=>{if(c.id===t||c.hidden||!Ao(c)||a&&!Xo(a,c))return!1;let p=r.x<c.frame.x+c.frame.w&&c.frame.x<r.x+r.w,[d,u]=Wg(c.frame);return r.y<=u&&d<Xt(r)&&(p||n)});if(!l)break;r={...r,y:Xt(l.frame)},s=!0}return{frame:r,moved:s}}function gp(e,t,o){let n=new Set(e.pieces.filter(i=>!i.hidden&&Ao(i)).map(i=>Xt(i.frame)));if(!n.size)return;let r=[],s=0,a=()=>{s&&r.push(s===1?`${o}px`:`repeat(${s}, ${o}px)`),s=0};for(let i=1;i<=t;i++)n.has(i)?(a(),r.push(`minmax(${o}px, auto)`)):s++;return a(),r.join(" ")}var wi=/^[a-z][a-z0-9-]{0,31}$/,wr=/^c\d+$/,Ug=19,wo=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,Gg=e=>wo.exec(e)?.[1]??e,vi=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Ee=e=>e.startsWith("el:")&&vi.test(e.slice(3)),Pn="el",Nt=(e,t)=>`slot:${e}/${t}`;var Mo=e=>e.pieces.filter(t=>!t.hidden),vo=e=>e.pieces.filter(t=>t.hidden),Zg=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:Mo(e)}:e,ct=e=>typeof e=="string"?e:e.kind,Ne=e=>typeof e=="string",qg=e=>mo.includes(e),po=(e,t)=>t.block??e.blocks[ct(t.entry)];function ps(e,t,o){let n=ct(o.entry),r=po(t,o);if(!r)return`does not take "${n}"`;if(!e.scope)return t.kinds.includes(n)&&!o.block?null:`does not take "${n}"`;let s=e.scope[r];return s?s.kind!==n?`block "${r}" is not a ${n}`:cp(e.scope,r,t.template)?null:`"${n}" cannot go in ${t.template}`:`has no block "${r}"`}function To(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var pn=(e,t)=>e.r-t.r||e.c-t.c,Xg=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function br(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function yi(e,t,o,n=r=>r.cell){let r=[],s=[];e.forEach((a,i)=>{let l=n(a,i),c=pi(l!==void 0?l:o[ct(a.entry)],t);c&&!r.some(p=>Rn(p.cell,c))?r.push({...a,cell:c}):s.push(a)});for(let a of s){let i=Xg(r.map(l=>l.cell))+1;i>We||r.push({...a,cell:{c:1,w:t,r:i,h:1}})}return r.sort((a,i)=>pn(a.cell,i.cell))}function us(e,t){let o=Mo(e).map(({cell:d,layer:u,...h})=>h),n=vo(e).map(({cell:d,layer:u,...h})=>h);if(t.grid)return{pieces:[...yi(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:br(t.grid)};let r=t.layout??al(t.default,t.axis),s=o.filter(d=>Ne(d.entry)).map(d=>d.id),a=t.default.filter(d=>s.includes(d)),l=s.every((d,u)=>d===a[u]&&r.cells[d])?r:al(o.map(d=>d.id),t.axis,r.cols),c=o.reduce((d,u)=>l.cells[u.id]?Math.max(d,l.cells[u.id].r+l.cells[u.id].h-1):d,0),p=o.map(d=>({...d,cell:{...l.cells[d.id]??{c:1,w:r.cols,r:++c,h:1}}}));return p.sort((d,u)=>pn(d.cell,u.cell)),{pieces:[...p,...n],grid:{...br(Tn),cols:r.cols}}}function Ro(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:yi(t,e.grid.cols,e.grid.place,()=>{}),grid:br(e.grid)}:{pieces:t}}function eo(e,t,o,n){let r=e.parts[t];return(r&&e.layout?.boxes[Nt(r.part,n)])??Ro(o)}function Kg(e,t){let o=e.parts[t],n={};if(!o)return n;let r=`slot:${o.part}/`;for(let[s,a]of Object.entries(e.layout?.boxes??{}))s.startsWith(r)&&(n[s.slice(r.length)]=a);return n}function vr(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(Kg(e,t)).map(([l,c])=>[l,Zg(c)])),r=e.layout?.canvases?.[`${o.part}/main`],s=Object.keys(n).length?{...o,slots:n}:o,a=Object.fromEntries(bo.flatMap(l=>{let c=e.layout?.canvases?.[`${o.part}/${l}`];return c?[[l,c]]:[]})),i=Object.keys(a).length?{...s,zones:a}:s;return r?{...i,canvas:r}:i}function ds(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],xi(e.layout)&&delete e.layout)}var xi=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function ki(e){let t=new Set(Object.values(e.parts).map(r=>r?.part)),o=r=>{let s=/^([\w-]+\.[\w-]+)\//.exec(r)?.[1];return!!s&&!t.has(s)};for(let r of Object.keys(e.layout?.boxes??{})){let s=/^slot:([^/]+)\//.exec(r);if(s&&!t.has(s[1])||r.startsWith("el:")&&o(r.slice(3))){ds(e,r,null);continue}let a=e.layout.boxes[r];a.pieces.some(i=>Ee(i.id)&&o(i.id.slice(3)))&&ds(e,r,{...a,pieces:a.pieces.filter(i=>!(Ee(i.id)&&o(i.id.slice(3))))})}let n=e.layout?.canvases;if(n){for(let r of Object.keys(n))t.has(r.slice(0,r.lastIndexOf("/")))||delete n[r];Object.keys(n).length||delete e.layout.canvases,xi(e.layout)&&delete e.layout}}function uo(e,t){let o=An(e.layout?.page),n=e.parts.header?.part,r=n?t.parts[n]:void 0;if(!o.length||!n||!r||o.every(a=>r.slots[ln(a)]))return t;let s={...r.slots};for(let a of o)s[ln(a)]={...ei,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[n]:{...r,slots:s}}}}function Bt(e,t){let o=uo(e,t),n=new Map;for(let r of et){let s=e.parts[r],a=s&&o.parts[s.part];if(!(!s||!a))for(let[i,l]of Object.entries(a.slots)){let c=To(r,l.template),p=n.get(c)??[];p.push({section:r,slot:i,def:l,arrangement:eo(e,r,l,i)}),n.set(c,p)}}return n}function Yg(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function Si(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}function Ci(e,t){let o=new Set(e.map(n=>n.id));if(!o.has(t))return t;for(let n=2;n<=Ug;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return null}var yr=e=>e.flatMap(t=>t.arrangement.pieces),Jg=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Ei=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function Qg(e,t,o){let n=o.split("@")[0],r=n.replace(/~\d{1,2}$/,""),s=/~(\d{1,2})$/.exec(n)?.[1];for(let[,a]of Bt(e,t))for(let{def:i,arrangement:l}of a)for(let c of l.pieces)if(po(i,c)===r&&(s?c.id.endsWith(`~${s}`):!wo.test(c.id)))return i.template;return null}function hs(e,t,o,n,r,s){let a=Ei(t,o);if(!a)return`has no element ${o}`;if(!a.movable)return"stays where it is";if(!a.fits.includes(s.template))return`cannot go in ${s.template}`;let i=a.home??Qg(e,t,o);return i&&!Jg(i).includes(s.template)?`stays in ${i}`:a.inner?.includes(`${n}/${r}`)||a.home===null&&a.inner?.includes(r)?"cannot move inside itself":a.stay&&!a.stay.includes(`${n}/${r}`)?"is read by a script where it is":null}function fs(e,t){for(let[o,n]of Object.entries(e.layout?.boxes??{})){let r=n.pieces.find(s=>s.id===`el:${t}`);if(r)return{key:o,piece:r}}return null}function $i(e,t,o){let n=uo(e,t),r=[],s=new Map;for(let l of et){let c=e.parts[l];if(!c)continue;let p=n.parts[c.part];if(!p){r.push(`${l}: unknown part ${c.part}`);continue}p.section!==l&&r.push(`${l}: ${c.part} is a ${p.section} part`),s.set(c.part,l)}for(let l of Object.keys(e.layout?.boxes??{})){if(l.startsWith("el:")){Ee(l)||r.push(`unknown box "${l}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(l);c?s.has(c[1])?n.parts[c[1]]?.slots[c[2]]||r.push(`${c[1]} has no slot "${c[2]}"`):r.push(`box "${l}": ${c[1]} is not picked`):r.push(`unknown box "${l}"`)}for(let[l,c]of Bt(e,n)){if(o&&!o.has(l))continue;let{kept:p}=fl(e,c);r.push(...e0(l,p,n,c))}let a=new Set;for(let[l,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(l);for(let d of c.pieces){if(!Ee(d.id))continue;a.has(d.id)&&r.push(`"${d.id}" sits in two boxes`),a.add(d.id);let u=p?n.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&n.elements){let h=hs(e,n,d.id.slice(3),p[1],p[2],u);h&&r.push(`${l}: ${d.id} ${h}`)}!p&&!d.hidden&&r.push(`${l}: elements only rest hidden here`)}}for(let[l,c]of Object.entries(e.layout?.canvases??{}))for(let p of c.pieces)Ee(p.id)&&(a.has(p.id)&&r.push(`"${p.id}" sits in two boxes`),a.add(p.id),n.elements&&!n.elements[p.id.slice(3).replace(/~\d{1,2}@/,"@")]&&r.push(`canvas ${l}: ${p.id} is no element`));let i=e.layout?.page;return i&&r.push(...Qr(i,In(e,n))),r}function In(e,t){let o=e.parts.navigation;return o&&t.parts[o.part]?.options?.includes("side")?"side":"bar"}function bp(e,t){let o=e.layout?.page;if(!o||!Qr(o,In(e,t)).length)return;let n=e.parts.navigation?.modifiers??{};o.regions=Qs(In(e,t),{place:n.place,side:n.side}).regions}function fl(e,t){let o=i=>e.layout?.canvases?.[`${e.parts[i]?.part}/main`],n=i=>bo.flatMap(l=>e.layout?.canvases?.[`${e.parts[i]?.part}/${l}`]??[]),r=i=>n(i.section).length>0&&i.def.template===mp[i.section],s=i=>r(i)||!!o(i.section)&&i.def.template==="wrapper"&&!/^box-/.test(i.slot)&&!i.def.list,a=[...new Set(t.filter(s).map(i=>i.section))];return{kept:t.filter(i=>!s(i)),drawn:a.flatMap(i=>[...o(i)?.pieces??[],...n(i).flatMap(l=>l.pieces)].map(l=>l.id))}}function e0(e,t,o,n=t){let r=[],s=Yg(n),a=new Map,i=new Set;for(let{section:l,slot:c,def:p,arrangement:d}of t){let u=`${l}/${c}`,h=d.pieces;h.length>zt&&r.push(`${u}: more than ${zt} pieces`);let f=new Set;for(let m of h){let w=ct(m.entry);if(Ee(m.id)||w===Pn){(!Ee(m.id)||w!==Pn)&&r.push(`${u}: element piece "${m.id}" is malformed`),f.has(m.id)&&r.push(`${u}: id "${m.id}" is used twice`),f.add(m.id);continue}let v=ps(o,p,m);v&&r.push(`${u}: ${v}`),m.block&&m.block===p.blocks[w]&&r.push(`${u}: "${m.id}" names the block it has anyway`),Ne(m.entry)?(qg(w)&&r.push(`${u}: "${w}" needs its settings`),(Gg(m.id)!==w||!(wi.test(m.id)||wo.test(m.id)))&&r.push(`${u}: piece "${w}" has id "${m.id}"`),m.id!==w&&o.scope?.[po(p,m)??""]?.copyable===!1&&r.push(`${u}: "${w}" cannot be copied`),a.set(m.id,(a.get(m.id)??0)+1)):(wr.test(m.id)||r.push(`${u}: buyer-made piece has id "${m.id}"`),i.has(m.id)&&r.push(`${e}: id "${m.id}" is used twice`),i.add(m.id),m.settings&&r.push(`${u}: "${m.id}" takes no settings`)),f.has(m.id)&&r.push(`${u}: id "${m.id}" is used twice`),f.add(m.id)}for(let m of d.pieces){let w=m.phone;w&&(!w.hide&&w.order===void 0&&r.push(`${u}: "${m.id}" has an empty phone rule`),w.order!==void 0&&!(Number.isInteger(w.order)&&w.order>=0&&w.order<=Bd)&&r.push(`${u}: "${m.id}" has phone order ${w.order}`))}if(d.grid){let m=d.grid;m.cols>=1&&m.cols<=Zo||r.push(`${u}: ${m.cols} columns`),m.rows!==void 0&&!(m.rows>=1&&m.rows<=We)&&r.push(`${u}: ${m.rows} rows`),m.gapX>=0&&m.gapX<=fr&&m.gapY>=0&&m.gapY<=fr||r.push(`${u}: gaps out of range`),m.rowMin>=0&&m.rowMin<=li||r.push(`${u}: row height out of range`),d.lined&&r.push(`${u}: a grid cannot be lined up`);let w=Mo(d);w.forEach((x,b)=>{let g=x.cell;if(!g)return r.push(`${u}: "${x.id}" has no cell`);(g.c<1||g.w<1||g.c+g.w-1>m.cols||g.r<1||g.h<1||g.r+g.h-1>We)&&r.push(`${u}: "${x.id}" sits outside the grid`);let k=w[b-1]?.cell;k&&pn(k,g)>0&&r.push(`${u}: pieces are not in reading order`)});for(let x of vo(d)){let b=x.cell;b&&(b.c<1||b.w<1||b.c+b.w-1>m.cols||b.r<1||b.h<1||b.r+b.h-1>We)&&r.push(`${u}: "${x.id}" sits outside the grid`)}for(let x of d.pieces)x.layer!==void 0&&!(Number.isInteger(x.layer)&&Math.abs(x.layer)<=co)&&r.push(`${u}: "${x.id}" has layer ${x.layer}`);let v=d.pieces.findIndex(x=>x.hidden);v>=0&&d.pieces.slice(v).some(x=>!x.hidden)&&r.push(`${u}: hidden pieces come last`)}else{for(let m of d.pieces)m.cell&&r.push(`${u}: "${m.id}" has a cell in a flow spot`);for(let m of d.pieces)m.layer!==void 0&&r.push(`${u}: "${m.id}" has a layer in a flow spot`)}}for(let[l,c]of a)c>Math.max(1,s.get(l)??0)&&r.push(`${e}: "${l}" shows ${c} times`);return r}var un=class extends Error{},wp=(e,t)=>In(e,t);function Li(e,t){if(e.layout?.page)return e.layout.page;let o=e.parts.navigation?.modifiers??{};return Qs(wp(e,t),{place:o.place,side:o.side})}var t0=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function o0(e,t,o){o.sizes&&!Object.keys(o.sizes).length&&delete o.sizes,o.sideWidth&&!Object.keys(o.sideWidth).length&&delete o.sideWidth;let{page:n,...r}=e.layout??{boxes:{}},s={...e,layout:r};if(!o.sizes&&!o.sideWidth&&t0(o.regions,Li(s,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=o}function vp(e,t,o,n){let r=wp(e,o),s=structuredClone(Li(e,o));switch(t.t){case"region":{if(!Xa(t.container,r).includes(t.region))throw new un(`${Kr(t.container)} can't go in ${pr[t.region]}`);for(let l of ao)s.regions[l]=s.regions[l].filter(c=>c!==t.container);let i=s.regions[t.region];if(i.splice(Math.max(0,Math.min(t.index,i.length)),0,t.container),t.container==="navigation"&&r==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}n.push(`${Kr(t.container)} moved to ${pr[t.region]}`);break}case"size":{let i={...s.sizes??{}};t.size&&Object.keys(t.size).length?i[t.container]=t.size:delete i[t.container],s.sizes=i;break}case"addBox":{let i=sd(s);if(!i)throw new un("A page holds 8 boxes at most");let l=s.regions[t.region];l.splice(Math.max(0,Math.min(t.index,l.length)),0,i),n.push(`A new box in ${pr[t.region]}`);break}case"removeBox":{if(!ao.some(p=>s.regions[p].includes(t.container)))throw new un("That box is not on the page");let i=e.parts.header?.part,l=i?Nt(i,ln(t.container)):"",c=e.layout?.boxes[l];if(c&&Mo(c).length)throw new un("Move its pieces out first");for(let p of ao)s.regions[p]=s.regions[p].filter(d=>d!==t.container);s.sizes&&delete s.sizes[t.container],c&&delete e.layout.boxes[l];break}case"sideWidth":{let i={...s.sideWidth??{}};t.px===null?delete i[t.side]:i[t.side]=Math.round(t.px),s.sideWidth=i;break}}let a=Qr(s,r);if(a.length)throw new un(a[0]);o0(e,o,s)}var yp=e=>e instanceof un;function Ai(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function xr(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function ml(e){let{r:t,g:o,b:n}=Ai(e);return .2126*xr(t)+.7152*xr(o)+.0722*xr(n)}function nt(e,t){let o=ml(e),n=ml(t),[r,s]=o>=n?[o,n]:[n,o];return(r+.05)/(s+.05)}function kr(e){let{r:t,g:o,b:n}=Ai(e),r=xr(t),s=xr(o),a=xr(n),i=(r*.4124+s*.3576+a*.1805)/.95047,l=r*.2126+s*.7152+a*.0722,c=(r*.0193+s*.1192+a*.9505)/1.08883,p=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,d=p(i),u=p(l),h=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-h)}}function xp({r:e,g:t,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function Oo(e,t,o){let n=Ai(e),r=Ai(t);return xp({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function Sr(e,t,o=4.5){let r=t.every(s=>ml(s)<.18)?"#ffffff":"#000000";for(let s=0;s<=100;s++){let a=Oo(e,r,s/100);if(t.every(i=>nt(a,i)>=o))return a}return r}function zn(e,t,o,n=4.5){for(let r=0;r<=100;r++){let s=Oo(e,o,r/100);if(t.every(a=>nt(s,a)>=n))return s}return null}function Mi(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,s=r(o)*.95047,a=r(t),i=r(n)*1.08883,l=[s*3.2406+a*-1.5372+i*-.4986,s*-.9689+a*1.8758+i*.0415,s*.0557+a*-.204+i*1.057],[c,p,d]=l.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return xp({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kp=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sp=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ti=globalThis,Ri=Ti.ShadowRoot&&(Ti.ShadyCSS===void 0||Ti.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,gl=Symbol(),Cp=new WeakMap,ms=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==gl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(Ri&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=Cp.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Cp.set(o,t))}return t}toString(){return this.cssText}},Ep=e=>new ms(typeof e=="string"?e:e+"",void 0,gl),ye=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,r,s)=>n+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[s+1],e[0]);return new ms(o,e,gl)},$p=(e,t)=>{if(Ri)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),r=Ti.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,e.appendChild(n)}},bl=Ri?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return Ep(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:n0,defineProperty:r0,getOwnPropertyDescriptor:s0,getOwnPropertyNames:i0,getOwnPropertySymbols:a0,getPrototypeOf:l0}=Object,Oi=globalThis,Lp=Oi.trustedTypes,c0=Lp?Lp.emptyScript:"",d0=Oi.reactiveElementPolyfillSupport,gs=(e,t)=>e,bs={toAttribute(e,t){switch(t){case Boolean:e=e?c0:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},_i=(e,t)=>!n0(e,t),Ap={attribute:!0,type:String,converter:bs,reflect:!1,useDefault:!1,hasChanged:_i};Symbol.metadata??=Symbol("metadata"),Oi.litPropertyMetadata??=new WeakMap;var Ko=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=Ap){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(t,n,o);r!==void 0&&r0(this.prototype,t,r)}}static getPropertyDescriptor(t,o,n){let{get:r,set:s}=s0(this.prototype,t)??{get(){return this[o]},set(a){this[o]=a}};return{get:r,set(a){let i=r?.call(this);s?.call(this,a),this.requestUpdate(t,i,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ap}static _$Ei(){if(this.hasOwnProperty(gs("elementProperties")))return;let t=l0(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(gs("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(gs("properties"))){let o=this.properties,n=[...i0(o),...a0(o)];for(let r of n)this.createProperty(r,o[r])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let r of n)o.unshift(bl(r))}else t!==void 0&&o.push(bl(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return $p(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){let s=(n.converter?.toAttribute!==void 0?n.converter:bs).toAttribute(o,n.type);this._$Em=t,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(t,o){let n=this.constructor,r=n._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let s=n.getPropertyOptions(r),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:bs;this._$Em=r;let i=a.fromAttribute(o,s.type);this[r]=i??this._$Ej?.get(r)??i,this._$Em=null}}requestUpdate(t,o,n,r=!1,s){if(t!==void 0){let a=this.constructor;if(r===!1&&(s=this[t]),n??=a.getPropertyOptions(t),!((n.hasChanged??_i)(s,o)||n.useDefault&&n.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:r,wrapped:s},a){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??o??this[t]),s!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,s]of n){let{wrapped:a}=s,i=this[r];a!==!0||this._$AL.has(r)||i===void 0||this.C(r,void 0,s,i)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};Ko.elementStyles=[],Ko.shadowRootOptions={mode:"open"},Ko[gs("elementProperties")]=new Map,Ko[gs("finalized")]=new Map,d0?.({ReactiveElement:Ko}),(Oi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var vl=globalThis,Mp=e=>e,Pi=vl.trustedTypes,Tp=Pi?Pi.createPolicy("lit-html",{createHTML:e=>e}):void 0,yl="$lit$",Yo=`lit$${Math.random().toFixed(9).slice(2)}$`,xl="?"+Yo,p0=`<${xl}>`,Bn=document,vs=()=>Bn.createComment(""),ys=e=>e===null||typeof e!="object"&&typeof e!="function",kl=Array.isArray,zp=e=>kl(e)||typeof e?.[Symbol.iterator]=="function",wl=`[ 	
\f\r]`,ws=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Rp=/-->/g,Op=/>/g,Fn=RegExp(`>|${wl}(?:([^\\s"'>=/]+)(${wl}*=${wl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_p=/'/g,Pp=/"/g,Fp=/^(?:script|style|textarea|title)$/i,Sl=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),ce=Sl(1),Np=Sl(2),Bp=Sl(3),xt=Symbol.for("lit-noChange"),Ue=Symbol.for("lit-nothing"),Ip=new WeakMap,Nn=Bn.createTreeWalker(Bn,129);function Dp(e,t){if(!kl(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Tp!==void 0?Tp.createHTML(t):t}var Hp=(e,t)=>{let o=e.length-1,n=[],r,s=t===2?"<svg>":t===3?"<math>":"",a=ws;for(let i=0;i<o;i++){let l=e[i],c,p,d=-1,u=0;for(;u<l.length&&(a.lastIndex=u,p=a.exec(l),p!==null);)u=a.lastIndex,a===ws?p[1]==="!--"?a=Rp:p[1]!==void 0?a=Op:p[2]!==void 0?(Fp.test(p[2])&&(r=RegExp("</"+p[2],"g")),a=Fn):p[3]!==void 0&&(a=Fn):a===Fn?p[0]===">"?(a=r??ws,d=-1):p[1]===void 0?d=-2:(d=a.lastIndex-p[2].length,c=p[1],a=p[3]===void 0?Fn:p[3]==='"'?Pp:_p):a===Pp||a===_p?a=Fn:a===Rp||a===Op?a=ws:(a=Fn,r=void 0);let h=a===Fn&&e[i+1].startsWith("/>")?" ":"";s+=a===ws?l+p0:d>=0?(n.push(c),l.slice(0,d)+yl+l.slice(d)+Yo+h):l+Yo+(d===-2?i:h)}return[Dp(e,s+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},xs=class e{constructor({strings:t,_$litType$:o},n){let r;this.parts=[];let s=0,a=0,i=t.length-1,l=this.parts,[c,p]=Hp(t,o);if(this.el=e.createElement(c,n),Nn.currentNode=this.el.content,o===2||o===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=Nn.nextNode())!==null&&l.length<i;){if(r.nodeType===1){if(r.hasAttributes())for(let d of r.getAttributeNames())if(d.endsWith(yl)){let u=p[a++],h=r.getAttribute(d).split(Yo),f=/([.?@])?(.*)/.exec(u);l.push({type:1,index:s,name:f[2],strings:h,ctor:f[1]==="."?zi:f[1]==="?"?Fi:f[1]==="@"?Ni:Hn}),r.removeAttribute(d)}else d.startsWith(Yo)&&(l.push({type:6,index:s}),r.removeAttribute(d));if(Fp.test(r.tagName)){let d=r.textContent.split(Yo),u=d.length-1;if(u>0){r.textContent=Pi?Pi.emptyScript:"";for(let h=0;h<u;h++)r.append(d[h],vs()),Nn.nextNode(),l.push({type:2,index:++s});r.append(d[u],vs())}}}else if(r.nodeType===8)if(r.data===xl)l.push({type:2,index:s});else{let d=-1;for(;(d=r.data.indexOf(Yo,d+1))!==-1;)l.push({type:7,index:s}),d+=Yo.length-1}s++}}static createElement(t,o){let n=Bn.createElement("template");return n.innerHTML=t,n}};function Dn(e,t,o=e,n){if(t===xt)return t;let r=n!==void 0?o._$Co?.[n]:o._$Cl,s=ys(t)?void 0:t._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(e),r._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(t=Dn(e,r._$AS(e,t.values),r,n)),t}var Ii=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,r=(t?.creationScope??Bn).importNode(o,!0);Nn.currentNode=r;let s=Nn.nextNode(),a=0,i=0,l=n[0];for(;l!==void 0;){if(a===l.index){let c;l.type===2?c=new Cr(s,s.nextSibling,this,t):l.type===1?c=new l.ctor(s,l.name,l.strings,this,t):l.type===6&&(c=new Bi(s,this,t)),this._$AV.push(c),l=n[++i]}a!==l?.index&&(s=Nn.nextNode(),a++)}return Nn.currentNode=Bn,r}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},Cr=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,r){this.type=2,this._$AH=Ue,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=Dn(this,t,o),ys(t)?t===Ue||t==null||t===""?(this._$AH!==Ue&&this._$AR(),this._$AH=Ue):t!==this._$AH&&t!==xt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):zp(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ue&&ys(this._$AH)?this._$AA.nextSibling.data=t:this.T(Bn.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,r=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=xs.createElement(Dp(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let s=new Ii(r,this),a=s.u(this.options);s.p(o),this.T(a),this._$AH=s}}_$AC(t){let o=Ip.get(t.strings);return o===void 0&&Ip.set(t.strings,o=new xs(t)),o}k(t){kl(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let s of t)r===o.length?o.push(n=new e(this.O(vs()),this.O(vs()),this,this.options)):n=o[r],n._$AI(s),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=Mp(t).nextSibling;Mp(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Hn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,r,s){this.type=1,this._$AH=Ue,this._$AN=void 0,this.element=t,this.name=o,this._$AM=r,this.options=s,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Ue}_$AI(t,o=this,n,r){let s=this.strings,a=!1;if(s===void 0)t=Dn(this,t,o,0),a=!ys(t)||t!==this._$AH&&t!==xt,a&&(this._$AH=t);else{let i=t,l,c;for(t=s[0],l=0;l<s.length-1;l++)c=Dn(this,i[n+l],o,l),c===xt&&(c=this._$AH[l]),a||=!ys(c)||c!==this._$AH[l],c===Ue?t=Ue:t!==Ue&&(t+=(c??"")+s[l+1]),this._$AH[l]=c}a&&!r&&this.j(t)}j(t){t===Ue?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},zi=class extends Hn{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ue?void 0:t}},Fi=class extends Hn{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ue)}},Ni=class extends Hn{constructor(t,o,n,r,s){super(t,o,n,r,s),this.type=5}_$AI(t,o=this){if((t=Dn(this,t,o,0)??Ue)===xt)return;let n=this._$AH,r=t===Ue&&n!==Ue||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,s=t!==Ue&&(n===Ue||r);r&&this.element.removeEventListener(this.name,this,n),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Bi=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){Dn(this,t)}},Vp={M:yl,P:Yo,A:xl,C:1,L:Hp,R:Ii,D:zp,V:Dn,I:Cr,H:Hn,N:Fi,U:Ni,B:zi,F:Bi},u0=vl.litHtmlPolyfillSupport;u0?.(xs,Cr),(vl.litHtmlVersions??=[]).push("3.3.3");var jp=(e,t,o)=>{let n=o?.renderBefore??t,r=n._$litPart$;if(r===void 0){let s=o?.renderBefore??null;n._$litPart$=r=new Cr(t.insertBefore(vs(),s),s,void 0,o??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Cl=globalThis,hn=class extends Ko{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=jp(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return xt}};hn._$litElement$=!0,hn.finalized=!0,Cl.litElementHydrateSupport?.({LitElement:hn});var h0=Cl.litElementPolyfillSupport;h0?.({LitElement:hn});(Cl.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wp=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function f0(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Vn(e,t,o="vertical",n="smooth"){let r=f0(e,t),s=r.top+t.scrollTop,a=r.left+t.scrollLeft,i=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(a<i?t.scrollTo({left:a,behavior:n}):a+e.clientWidth>l&&t.scrollTo({left:a-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(s<c?t.scrollTo({top:s,behavior:n}):s+e.clientHeight>p&&t.scrollTo({top:s-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ke(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,r)=>{let{update:s}=n,a=Array.isArray(e)?e:[e];n.update=function(i){a.forEach(l=>{let c=l;if(i.has(c)){let p=i.get(c),d=this[c];p!==d&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](p,d)}}),s.call(this,i)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var m0=Object.defineProperty,g0=Object.getOwnPropertyDescriptor,Up=e=>{throw TypeError(e)},y=(e,t,o,n)=>{for(var r=n>1?void 0:n?g0(t,o):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(r=(n?a(t,o,r):a(r))||r);return n&&r&&m0(t,o,r),r},Gp=(e,t,o)=>t.has(e)||Up("Cannot "+o),Zp=(e,t,o)=>(Gp(e,t,"read from private field"),o?o.call(e):t.get(e)),qp=(e,t,o)=>t.has(e)?Up("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),Xp=(e,t,o,n)=>(Gp(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ie=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var b0={attribute:!0,type:String,converter:bs,reflect:!1,hasChanged:_i},w0=(e=b0,t,o)=>{let{kind:n,metadata:r}=o,s=globalThis.litPropertyMetadata.get(r);if(s===void 0&&globalThis.litPropertyMetadata.set(r,s=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),s.set(o.name,e),n==="accessor"){let{name:a}=o;return{set(i){let l=t.get.call(this);t.set.call(this,i),this.requestUpdate(a,l,e,!0,i)},init(i){return i!==void 0&&this.C(a,void 0,e,i),i}}}if(n==="setter"){let{name:a}=o;return function(i){let l=this[a];t.call(this,i),this.requestUpdate(a,l,e,!0,i)}}throw Error("Unsupported decorator location: "+n)};function C(e){return(t,o)=>typeof o=="object"?w0(e,t,o):((n,r,s)=>{let a=r.hasOwnProperty(s);return r.constructor.createProperty(s,n),a?Object.getOwnPropertyDescriptor(r,s):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function rt(e){return C({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var jn=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ve(e,t){return(o,n,r)=>{let s=a=>a.renderRoot?.querySelector(e)??null;if(t){let{get:a,set:i}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return jn(o,n,{get(){let l=a.call(this);return l===void 0&&(l=s(this),(l!==null||this.hasUpdated)&&i.call(this,l)),l}})}return jn(o,n,{get(){return s(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var v0=ye`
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
`,y0=/;\s+$/;function x0(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Kp(e){let{property:t,value:o,element:n}=e;if(o){let r=n.getAttribute("style")||"";r&&(r.match(y0)||(r+=";"),r+=" ");let s=`${t}: ${o}`;return r.includes(s)?void 0:`${r}${s};`}return null}var Di,Ge=class extends hn{constructor(){super(),qp(this,Di,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[v0,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){Zp(this,Di)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Xp(this,Di,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=Kp({property:x0(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=Kp({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};Di=new WeakMap;y([C()],Ge.prototype,"dir",2);y([C()],Ge.prototype,"lang",2);y([C({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ge.prototype,"didSSR",2);var El=new Set,Er=new Map,Jo,$l="ltr",Ll="en",Yp=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Yp){let e=new MutationObserver(Jp);$l=document.documentElement.dir||"ltr",Ll=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function ks(...e){e.map(t=>{let o=t.$code.toLowerCase();Er.has(o)?Er.set(o,Object.assign(Object.assign({},Er.get(o)),t)):Er.set(o,t),Jo||(Jo=t)}),Jp()}function Jp(){Yp&&($l=document.documentElement.dir||"ltr",Ll=document.documentElement.lang||navigator.language),[...El.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Hi=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){El.add(this.host)}hostDisconnected(){El.delete(this.host)}dir(){return`${this.host.dir||$l}`.toLowerCase()}lang(){let t=`${this.host.lang||Ll}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return Jo?Jo.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let s=r.language.toLowerCase(),a=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",i=Er.get(`${s}-${a}`),l=Er.get(s);return{locale:r,language:s,region:a,primary:i,secondary:l}}exists(t,o){var n;let{primary:r,secondary:s}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[t]||s&&s[t]||o.includeFallback&&Jo&&Jo[t])}term(t,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),s;if(n&&n[t])s=n[t];else if(r&&r[t])s=r[t];else if(Jo&&Jo[t])s=Jo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof s=="function"?s(...o):s}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qp={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};ks(Qp);var eu=Qp;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dt=class extends Hi{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};ks(eu);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var to={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},fn=e=>(...t)=>({_$litDirective$:e,values:t}),_o=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ze=fn(class extends _o{constructor(e){if(super(e),e.type!==to.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let r=!!t[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return xt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yt=class extends Ge{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new dt(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Vn(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.tabs.find(i=>i.matches(":focus")),s=this.localize.dir()==="rtl",a=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")a=this.focusableTabs[0];else if(e.key==="End")a=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(s?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let i=this.tabs.findIndex(l=>l===r);a=this.findNextFocusableTab(i,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(s?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let i=this.tabs.findIndex(l=>l===r);a=this.findNextFocusableTab(i,"forward")}if(!a)return;a.tabIndex=0,a.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(a,{scrollBehavior:"smooth"}):this.tabs.forEach(i=>{i.tabIndex=i===a?0:-1}),["top","bottom"].includes(this.placement)&&Vn(a,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,r=e+n;for(;e<this.tabs.length;){if(o=this.tabs[r]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&Vn(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new kp({name:o.panel})),this.dispatchEvent(new Sp({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ce`
      <div
        part="base tab-group"
        class=${Ze({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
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
    `}};Yt.css=Wp;y([ve(".tab-group")],Yt.prototype,"tabGroup",2);y([ve(".body slot")],Yt.prototype,"defaultSlot",2);y([ve(".nav")],Yt.prototype,"nav",2);y([rt()],Yt.prototype,"hasScrollControls",2);y([C({reflect:!0})],Yt.prototype,"active",2);y([C()],Yt.prototype,"placement",2);y([C()],Yt.prototype,"activation",2);y([C({attribute:"without-scroll-controls",type:Boolean})],Yt.prototype,"withoutScrollControls",2);y([ke("active")],Yt.prototype,"updateActiveTab",1);y([ke("withoutScrollControls",{waitUntilFirstUpdate:!0})],Yt.prototype,"updateScrollControls",1);Yt=y([Ie("wa-tab-group")],Yt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tu=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var k0=0,mn=class extends Ge{constructor(){super(...arguments),this.attrId=++k0,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return ce`
      <div
        part="base tab-panel"
        class=${Ze({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};mn.css=tu;y([C({reflect:!0})],mn.prototype,"name",2);y([C({type:Boolean,reflect:!0})],mn.prototype,"active",2);y([C({reflect:!0})],mn.prototype,"role",2);y([ke("active")],mn.prototype,"handleActiveChange",1);mn=y([Ie("wa-tab-panel")],mn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ou=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var S0=0,oo=class extends Ge{constructor(){super(...arguments),this.attrId=++S0,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,ce`
      <div
        part="base tab"
        class=${Ze({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};oo.css=ou;y([ve(".tab")],oo.prototype,"tab",2);y([C({reflect:!0})],oo.prototype,"panel",2);y([C({type:Boolean,reflect:!0})],oo.prototype,"active",2);y([C({type:Boolean,reflect:!0})],oo.prototype,"disabled",2);y([C({type:Number,reflect:!0})],oo.prototype,"tabIndex",2);y([C({reflect:!0})],oo.prototype,"slot",2);y([C({reflect:!0})],oo.prototype,"role",2);y([ke("active")],oo.prototype,"handleActiveChange",1);y([ke("disabled")],oo.prototype,"handleDisabledChange",1);oo=y([Ie("wa-tab")],oo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vi=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let r in t.validity){if(r==="valid")continue;let s=r;t.validity[s]&&o.invalidKeys.push(s)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ji=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var C0=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),ht=class extends Ge{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new ji))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[C0()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of e){let{isValid:s,message:a,invalidKeys:i}=r.checkValidity(this);s||(n||(n=a),i?.length>=0&&i.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};ht.formAssociated=!0;y([C({reflect:!0})],ht.prototype,"name",2);y([C({type:Boolean})],ht.prototype,"disabled",2);y([C({state:!0,attribute:!1})],ht.prototype,"valueHasChanged",2);y([C({state:!0,attribute:!1})],ht.prototype,"hasInteracted",2);y([C({attribute:"custom-error",reflect:!0})],ht.prototype,"customError",2);y([C({attribute:!1,state:!0,type:Object})],ht.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nu={small:"s",medium:"m",large:"l"},ru=new Set;function Po(e,t){t in nu&&!ru.has(`${e}:${t}`)&&(ru.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${nu[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gn=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Io=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var su=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wi=ye`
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
 */var Dt=e=>e??Ue;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var au=Symbol.for(""),E0=e=>{if(e?.r===au)return e?._$litStatic$};var Al=(e,...t)=>({_$litStatic$:t.reduce((o,n,r)=>o+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:au}),iu=new Map,Ml=e=>(t,...o)=>{let n=o.length,r,s,a=[],i=[],l,c=0,p=!1;for(;c<n;){for(l=t[c];c<n&&(s=o[c],(r=E0(s))!==void 0);)l+=r+t[++c],p=!0;c!==n&&i.push(s),a.push(l),c++}if(c===n&&a.push(t[n]),p){let d=a.join("$$lit$$");(t=iu.get(d))===void 0&&(a.raw=a,iu.set(d,t=a)),o=i}return e(t,...o)},Ui=Ml(ce),D4=Ml(Np),H4=Ml(Bp);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Le=class extends ht{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new gn(this,"[default]","start","end"),this.localize=new dt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Vi()]}handleSizeChange(){Po(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),e.defaultPrevented))return;let s=this.constructLightDOMButton();this.parentElement?.append(s),s.click(),s.remove()},r=s=>{s===e&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new ji)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,r=!1;[...e].forEach(s=>{if(s.nodeType===Node.ELEMENT_NODE){let a=s;a.localName==="wa-icon"?(o=!0,t||(t=a.label!==void 0)):r=!0}else s.nodeType===Node.TEXT_NODE&&(s.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?Al`a`:Al`button`;return Ui`
      <${t}
        part="base button"
        class=${Ze({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Dt(e?void 0:this.disabled)}
        type=${Dt(e?void 0:this.type)}
        title=${this.title}
        name=${Dt(e?void 0:this.name)}
        value=${Dt(e?void 0:this.value)}
        href=${Dt(e?this.href:void 0)}
        target=${Dt(e?this.target:void 0)}
        download=${Dt(e?this.download:void 0)}
        rel=${Dt(e&&this.rel?this.rel:void 0)}
        role=${Dt(e?void 0:"button")}
        aria-disabled=${Dt(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Ui`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Ui`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Le.shadowRootOptions={...ht.shadowRootOptions,delegatesFocus:!0};Le.css=[su,Wi,Io];y([ve(".button")],Le.prototype,"button",2);y([ve("slot:not([name])")],Le.prototype,"labelSlot",2);y([rt()],Le.prototype,"invalid",2);y([rt()],Le.prototype,"isIconButton",2);y([C()],Le.prototype,"title",2);y([C({reflect:!0})],Le.prototype,"variant",2);y([C({reflect:!0})],Le.prototype,"appearance",2);y([C({reflect:!0})],Le.prototype,"size",2);y([ke("size")],Le.prototype,"handleSizeChange",1);y([C({attribute:"with-caret",type:Boolean,reflect:!0})],Le.prototype,"withCaret",2);y([C({attribute:"with-start",type:Boolean})],Le.prototype,"withStart",2);y([C({attribute:"with-end",type:Boolean})],Le.prototype,"withEnd",2);y([C({type:Boolean})],Le.prototype,"disabled",2);y([C({type:Boolean,reflect:!0})],Le.prototype,"loading",2);y([C({type:Boolean,reflect:!0})],Le.prototype,"pill",2);y([C()],Le.prototype,"type",2);y([C({reflect:!0})],Le.prototype,"name",2);y([C({reflect:!0})],Le.prototype,"value",2);y([C({reflect:!0})],Le.prototype,"href",2);y([C()],Le.prototype,"target",2);y([C()],Le.prototype,"rel",2);y([C()],Le.prototype,"download",2);y([C({attribute:"formaction"})],Le.prototype,"formAction",2);y([C({attribute:"formenctype"})],Le.prototype,"formEnctype",2);y([C({attribute:"formmethod"})],Le.prototype,"formMethod",2);y([C({attribute:"formnovalidate",type:Boolean})],Le.prototype,"formNoValidate",2);y([C({attribute:"formtarget"})],Le.prototype,"formTarget",2);y([ke("disabled",{waitUntilFirstUpdate:!0})],Le.prototype,"handleDisabledChange",1);y([ke("href")],Le.prototype,"handleHrefChange",1);y([ke("loading",{waitUntilFirstUpdate:!0})],Le.prototype,"handleLoadingChange",1);Le=y([Ie("wa-button")],Le);Le.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lu=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tl=class extends Ge{constructor(){super(...arguments),this.localize=new dt(this)}render(){return ce`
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
    `}};Tl.css=lu;Tl=y([Ie("wa-spinner")],Tl);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cu=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var du=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pu=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rl="",Ol="";function bn(){return Rl||(Rl=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Rl}function Ss(){return Ol||(Ol=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Ol}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $0="",_l="";function uu(){return $0.replace(/\/$/,"")}function L0(e){_l=e}function hu(){if(!_l){let e=document.querySelector("[data-fa-kit-code]");e&&L0(e.getAttribute("data-fa-kit-code")||"")}return _l}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fu="7.3.0";function Pl(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function A0(e,t,o){let n=Pl(e,t,o),r=uu();if(r)return`${r}/${n}/${e}.svg`;let s=hu();return s.length>0?`https://ka-p.fontawesome.com/releases/v${fu}/svgs/${n}/${e}.svg?token=${encodeURIComponent(s)}`:`https://ka-f.fontawesome.com/releases/v${fu}/svgs/${n}/${e}.svg`}var M0={name:"default",resolver:(e,t,o)=>A0(e,t||bn(),o||Ss()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||bn(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...e.querySelectorAll("path")],s=r.find(i=>!i.hasAttribute("opacity")),a=r.find(i=>i.hasAttribute("opacity"));if(!s||!a)return;if(s.setAttribute("data-duotone-primary",""),a.setAttribute("data-duotone-secondary",""),t.swapOpacity&&s&&a){let i=a.getAttribute("opacity")||"0.4";s.style.setProperty("--path-opacity",i),a.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},mu=M0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gu={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function T0(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Cs={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},bu=new Map,R0={name:"system",resolver:(e,t="classic",o="solid")=>{let n=i=>{let l=i?.[o]?.[e]??(Cs[o]??Cs.solid)[e]??Cs.regular[e]??Cs.regular["circle-question"];return l?T0(l):""},r=Pl(e,bn(),Ss()),s=gu[r];if(!s)return n();let a=bu.get(r);return a||(a=s().then(i=>i.default,()=>{}),bu.set(r,a)),a.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Es=R0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gi=[mu,Es],Il=new Set;function zl(e){Il.add(e)}function Fl(e){Il.delete(e)}function $s(e){return Gi.find(t=>t.name===e)}function Zi(e,t){wu(e),Gi.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),Il.forEach(o=>{o.library===e&&o.setIcon()})}function wu(e){Gi=Gi.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Dy}=Vp;var vu=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var yu=e=>e.strings===void 0;var O0={},xu=(e,t=O0)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ls=Symbol(),qi=Symbol(),Nl,Bl=new Map,ft=class extends Ge{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=ce`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?Ls:qi}catch{return qi}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Ls;Nl||(Nl=new DOMParser);let a=Nl.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return a?(a.part.add("svg"),document.adoptNode(a)):Ls}catch{return Ls}}}connectedCallback(){super.connectedCallback(),zl(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Fl(this)}async getIconSource(){let e=$s(this.library),t=this.family||bn();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?$s(this.library):void 0;if(!e){this.svg=null;return}let n=Bl.get(e);n||(n=this.resolveIcon(e,o),Bl.set(e,n));let r=await n;r===qi&&Bl.delete(e);let s=await this.getIconSource();if(e===s.url){if(vu(r)){this.svg=r;return}switch(r){case qi:case Ls:this.svg=null,this.dispatchEvent(new cu);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new du)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=$s(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:ce`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};ft.css=pu;y([rt()],ft.prototype,"svg",2);y([C({reflect:!0})],ft.prototype,"name",2);y([C({reflect:!0})],ft.prototype,"family",2);y([C({reflect:!0})],ft.prototype,"variant",2);y([C({reflect:!0})],ft.prototype,"canvas",2);y([C({attribute:"auto-width",type:Boolean,reflect:!0})],ft.prototype,"autoWidth",2);y([C({attribute:"swap-opacity",type:Boolean,reflect:!0})],ft.prototype,"swapOpacity",2);y([C()],ft.prototype,"src",2);y([C()],ft.prototype,"label",2);y([C({reflect:!0})],ft.prototype,"library",2);y([C({type:Number,reflect:!0})],ft.prototype,"rotate",2);y([C({type:String,reflect:!0})],ft.prototype,"flip",2);y([C({type:String,reflect:!0})],ft.prototype,"animation",2);y([ke("label")],ft.prototype,"handleLabelChange",1);y([ke(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],ft.prototype,"setIcon",1);ft=y([Ie("wa-icon")],ft);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ku=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Su=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cu=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(r){let s={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(s.message=typeof n.message=="function"?n.message(r):n.message||"",s.isValid=!1,s.invalidKeys.push("valueMissing")),s}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $r=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lr=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ar=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mr=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tr=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wn=[];function Xi(e){Rr(e),Wn.push(e)}function Rr(e){for(let t=Wn.length-1;t>=0;t--)if(Wn[t]===e){Wn.splice(t,1);break}}function Ki(e){return Wn.length>0&&Wn[Wn.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qo(e,t){return new Promise(o=>{function n(r){r.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Dl(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function Or(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function Hl(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var As=class extends _o{constructor(t){if(super(t),this.it=Ue,t.type!==to.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ue||t==null)return this._t=void 0,this.it=t;if(t===xt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};As.directiveName="unsafeHTML",As.resultType=1;var Eu=fn(As);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ae=class extends ht{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new gn(this,"hint","label"),this.localize=new dt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>ce`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&Ki(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.getAllOptions(),s=r.indexOf(this.currentOption),a=Math.max(0,s);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(a=s+1,a>r.length-1&&(a=0)):e.key==="ArrowUp"?(a=s-1,a<0&&(a=r.length-1)):e.key==="Home"?a=0:e.key==="End"&&(a=r.length-1),this.setCurrentOption(r[a])}if(e.key?.length===1||e.key==="Backspace"){let r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let s of r)if(s.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(s);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[Cu({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Po(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Xi(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Rr(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Su),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(s=>s.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Vn(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(a=>{if(!this.hasInteracted&&!this.valueHasChanged){let i=this.defaultValue,l=Array.isArray(i)?i:[i];return a.hasAttribute("selected")||a.defaultSelected||a.selected||l?.includes(a.value)}return a.selected}),o=new Set(t.map(a=>a.value));for(let a of this.selectionOrder.keys())o.has(a)||this.selectionOrder.delete(a);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let a of t)this.selectionOrder.has(a.value)||this.selectionOrder.set(a.value,r++);this.selectedOptions=t.sort((a,i)=>{let l=this.selectionOrder.get(a.value)??0,c=this.selectionOrder.get(i.value)??0;return l-c});let s=new Set(this.selectedOptions.map(a=>a.value));if(s.size>0||this._value){let a=this._value;if(this._value==null){let i=this.defaultValue??[];this._value=Array.isArray(i)?i:[i]}this._value=this._value?.filter(i=>!this.optionValues?.has(i))??null,this._value?.unshift(...s),this.requestUpdate("value",a)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let a=this.selectedOptions[0];this.displayLabel=a?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?Eu(o):o:null}else if(t===this.maxOptionsVisible)return ce`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Lr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Or(this.popup.popup,"show"),this.currentOption&&Vn(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Tr)}else{let e=new Ar;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Or(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Mr)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Qo(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Qo(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return ce`
      <div
        part="form-control"
        class=${Ze({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${Ze({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${Ze({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
          class=${Ze({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};Ae.css=[ku,$r,Io];y([ve(".select")],Ae.prototype,"popup",2);y([ve(".combobox")],Ae.prototype,"combobox",2);y([ve(".display-input")],Ae.prototype,"displayInput",2);y([ve(".value-input")],Ae.prototype,"valueInput",2);y([ve(".listbox")],Ae.prototype,"listbox",2);y([rt()],Ae.prototype,"displayLabel",2);y([rt()],Ae.prototype,"currentOption",2);y([rt()],Ae.prototype,"selectedOptions",2);y([C({reflect:!0})],Ae.prototype,"name",2);y([C({attribute:!1})],Ae.prototype,"defaultValue",1);y([C({attribute:"value",reflect:!1})],Ae.prototype,"value",1);y([C({reflect:!0})],Ae.prototype,"size",2);y([ke("size")],Ae.prototype,"handleSizeChange",1);y([C()],Ae.prototype,"placeholder",2);y([C({type:Boolean,reflect:!0})],Ae.prototype,"multiple",2);y([C({attribute:"max-options-visible",type:Number})],Ae.prototype,"maxOptionsVisible",2);y([C({type:Boolean})],Ae.prototype,"disabled",2);y([C({attribute:"with-clear",type:Boolean})],Ae.prototype,"withClear",2);y([C({type:Boolean,reflect:!0})],Ae.prototype,"open",2);y([C({reflect:!0})],Ae.prototype,"appearance",2);y([C({type:Boolean,reflect:!0})],Ae.prototype,"pill",2);y([C()],Ae.prototype,"label",2);y([C({reflect:!0})],Ae.prototype,"placement",2);y([C({attribute:"hint"})],Ae.prototype,"hint",2);y([C({attribute:"with-label",type:Boolean})],Ae.prototype,"withLabel",2);y([C({attribute:"with-hint",type:Boolean})],Ae.prototype,"withHint",2);y([C({type:Boolean,reflect:!0})],Ae.prototype,"required",2);y([C({attribute:!1})],Ae.prototype,"getTag",2);y([ke("disabled",{waitUntilFirstUpdate:!0})],Ae.prototype,"handleDisabledChange",1);y([ke("value",{waitUntilFirstUpdate:!0})],Ae.prototype,"handleValueChange",1);y([ke("open",{waitUntilFirstUpdate:!0})],Ae.prototype,"handleOpenChange",1);Ae=y([Ie("wa-select")],Ae);Ae.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $u=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lu=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var en=class extends Ge{constructor(){super(...arguments),this.localize=new dt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Po(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new $u)}render(){return ce`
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
    `}};en.css=[Lu,Wi,Io];y([C({reflect:!0})],en.prototype,"variant",2);y([C({reflect:!0})],en.prototype,"appearance",2);y([C({reflect:!0})],en.prototype,"size",2);y([ke("size")],en.prototype,"handleSizeChange",1);y([C({type:Boolean,reflect:!0})],en.prototype,"pill",2);y([C({attribute:"with-remove",type:Boolean})],en.prototype,"withRemove",2);en=y([Ie("wa-tag")],en);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Au=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ms(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(r=>Ms(r,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return Ms(r,--t)}return t>-1?Ms(n,--t):n.textContent??""}return o.hasChildNodes()?Ms(o.childNodes,--t):""}var yo=class extends Ge{constructor(){super(...arguments),this.localize=new dt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Ms(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Ue):ce`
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
    `}};yo.css=Au;y([ve(".label")],yo.prototype,"defaultSlot",2);y([rt()],yo.prototype,"current",2);y([C({reflect:!0})],yo.prototype,"value",2);y([C({type:Boolean})],yo.prototype,"disabled",2);y([C({type:Boolean,attribute:!1})],yo.prototype,"selected",2);y([C({type:Boolean,attribute:"selected"})],yo.prototype,"defaultSelected",2);y([C()],yo.prototype,"label",1);yo=y([Ie("wa-option")],yo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mu=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tu=ye`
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
`;var zo=Math.min,xo=Math.max,Rs=Math.round,Os=Math.floor,Fo=e=>({x:e,y:e}),_0={left:"right",right:"left",bottom:"top",top:"bottom"};function Vl(e,t,o){return xo(e,zo(t,o))}function Un(e,t){return typeof e=="function"?e(t):e}function wn(e){return e.split("-")[0]}function Gn(e){return e.split("-")[1]}function jl(e){return e==="x"?"y":"x"}function Ji(e){return e==="y"?"height":"width"}function No(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Qi(e){return jl(No(e))}function _u(e,t,o){o===void 0&&(o=!1);let n=Gn(e),r=Qi(e),s=Ji(r),a=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[s]>t.floating[s]&&(a=Ts(a)),[a,Ts(a)]}function Pu(e){let t=Ts(e);return[Yi(e),t,Yi(t)]}function Yi(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Ru=["left","right"],Ou=["right","left"],P0=["top","bottom"],I0=["bottom","top"];function z0(e,t,o){switch(e){case"top":case"bottom":return o?t?Ou:Ru:t?Ru:Ou;case"left":case"right":return t?P0:I0;default:return[]}}function Iu(e,t,o,n){let r=Gn(e),s=z0(wn(e),o==="start",n);return r&&(s=s.map(a=>a+"-"+r),t&&(s=s.concat(s.map(Yi)))),s}function Ts(e){let t=wn(e);return _0[t]+e.slice(t.length)}function F0(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Wl(e){return typeof e!="number"?F0(e):{top:e,right:e,bottom:e,left:e}}function Zn(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}function zu(e,t,o){let{reference:n,floating:r}=e,s=No(t),a=Qi(t),i=Ji(a),l=wn(t),c=s==="y",p=n.x+n.width/2-r.width/2,d=n.y+n.height/2-r.height/2,u=n[i]/2-r[i]/2,h;switch(l){case"top":h={x:p,y:n.y-r.height};break;case"bottom":h={x:p,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:d};break;case"left":h={x:n.x-r.width,y:d};break;default:h={x:n.x,y:n.y}}let f=Gn(t);return f&&(h[a]+=u*(f==="end"?1:-1)*(o&&c?-1:1)),h}async function Fu(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:s,rects:a,elements:i,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:h=0}=Un(t,e),f=Wl(h),w=i[u?d==="floating"?"reference":"floating":d],v=Zn(await s.getClippingRect({element:(o=await(s.isElement==null?void 0:s.isElement(w)))==null||o?w:w.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(i.floating)),boundary:c,rootBoundary:p,strategy:l})),x=d==="floating"?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,b=await(s.getOffsetParent==null?void 0:s.getOffsetParent(i.floating)),g=await(s.isElement==null?void 0:s.isElement(b))&&await(s.getScale==null?void 0:s.getScale(b))||{x:1,y:1},k=Zn(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:i,rect:x,offsetParent:b,strategy:l}):x);return{top:(v.top-k.top+f.top)/g.y,bottom:(k.bottom-v.bottom+f.bottom)/g.y,left:(v.left-k.left+f.left)/g.x,right:(k.right-v.right+f.right)/g.x}}var N0=50,Nu=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:s=[],platform:a}=o,i=a.detectOverflow?a:{...a,detectOverflow:Fu},l=await(a.isRTL==null?void 0:a.isRTL(t)),c=await a.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:d}=zu(c,n,l),u=n,h=0,f={};for(let m=0;m<s.length;m++){let w=s[m];if(!w)continue;let{name:v,fn:x}=w,{x:b,y:g,data:k,reset:O}=await x({x:p,y:d,initialPlacement:n,placement:u,strategy:r,middlewareData:f,rects:c,platform:i,elements:{reference:e,floating:t}});p=b??p,d=g??d,f[v]={...f[v],...k},O&&h<N0&&(h++,typeof O=="object"&&(O.placement&&(u=O.placement),O.rects&&(c=O.rects===!0?await a.getElementRects({reference:e,floating:t,strategy:r}):O.rects),{x:p,y:d}=zu(c,u,l)),m=-1)}return{x:p,y:d,placement:u,strategy:r,middlewareData:f}},Bu=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:s,platform:a,elements:i,middlewareData:l}=t,{element:c,padding:p=0}=Un(e,t)||{};if(c==null)return{};let d=Wl(p),u={x:o,y:n},h=Qi(r),f=Ji(h),m=await a.getDimensions(c),w=h==="y",v=w?"top":"left",x=w?"bottom":"right",b=w?"clientHeight":"clientWidth",g=s.reference[f]+s.reference[h]-u[h]-s.floating[f],k=u[h]-s.reference[h],O=await(a.getOffsetParent==null?void 0:a.getOffsetParent(c)),D=O?O[b]:0;(!D||!await(a.isElement==null?void 0:a.isElement(O)))&&(D=i.floating[b]||s.floating[f]);let F=g/2-k/2,Z=D/2-m[f]/2-1,K=zo(d[v],Z),me=zo(d[x],Z),Be=D-m[f]-me,xe=D/2-m[f]/2+F,M=Vl(K,xe,Be),N=!l.arrow&&Gn(r)!=null&&xe!==M&&s.reference[f]/2-(xe<K?K:me)-m[f]/2<0,q=N?xe<K?xe-K:xe-Be:0;return{[h]:u[h]+q,data:{[h]:M,centerOffset:xe-M-q,...N&&{alignmentOffset:q}},reset:N}}});var Du=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:s,rects:a,initialPlacement:i,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:m=!0,...w}=Un(e,t);if((o=s.arrow)!=null&&o.alignmentOffset)return{};let v=wn(r),x=No(i),b=wn(i)===i,g=await(l.isRTL==null?void 0:l.isRTL(c.floating)),k=u||(b||!m?[Ts(i)]:Pu(i)),O=f!=="none";!u&&O&&k.push(...Iu(i,m,f,g));let D=[i,...k],F=await l.detectOverflow(t,w),Z=[],K=((n=s.flip)==null?void 0:n.overflows)||[];if(p&&Z.push(F[v]),d){let M=_u(r,a,g);Z.push(F[M[0]],F[M[1]])}if(K=[...K,{placement:r,overflows:Z}],!Z.every(M=>M<=0)){var me,Be;let M=(((me=s.flip)==null?void 0:me.index)||0)+1,N=D[M];if(N&&(!(d==="alignment"?x!==No(N):!1)||K.every(Y=>No(Y.placement)===x?Y.overflows[0]>0:!0)))return{data:{index:M,overflows:K},reset:{placement:N}};let q=(Be=K.filter(ee=>ee.overflows[0]<=0).sort((ee,Y)=>ee.overflows[1]-Y.overflows[1])[0])==null?void 0:Be.placement;if(!q)switch(h){case"bestFit":{var xe;let ee=(xe=K.filter(Y=>{if(O){let Q=No(Y.placement);return Q===x||Q==="y"}return!0}).map(Y=>[Y.placement,Y.overflows.filter(Q=>Q>0).reduce((Q,Ve)=>Q+Ve,0)]).sort((Y,Q)=>Y[1]-Q[1])[0])==null?void 0:xe[0];ee&&(q=ee);break}case"initialPlacement":q=i;break}if(r!==q)return{reset:{placement:q}}}return{}}}};var B0=new Set(["left","top"]);async function D0(e,t){let{placement:o,platform:n,elements:r}=e,s=await(n.isRTL==null?void 0:n.isRTL(r.floating)),a=wn(o),i=Gn(o),l=No(o)==="y",c=B0.has(a)?-1:1,p=s&&l?-1:1,d=Un(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return i&&typeof f=="number"&&(h=i==="end"?f*-1:f),l?{x:h*p,y:u*c}:{x:u*c,y:h*p}}var Hu=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:s,placement:a,middlewareData:i}=t,l=await D0(t,e);return a===((o=i.offset)==null?void 0:o.placement)&&(n=i.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:s+l.y,data:{...l,placement:a}}}}},Vu=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:s}=t,{mainAxis:a=!0,crossAxis:i=!1,limiter:l={fn:x=>{let{x:b,y:g}=x;return{x:b,y:g}}},...c}=Un(e,t),p={x:o,y:n},d=await s.detectOverflow(t,c),u=No(r),h=jl(u),f=p[h],m=p[u],w=(x,b)=>Vl(b+d[x==="y"?"top":"left"],b,b-d[x==="y"?"bottom":"right"]);a&&(f=w(h,f)),i&&(m=w(u,m));let v=l.fn({...t,[h]:f,[u]:m});return{...v,data:{x:v.x-o,y:v.y-n,enabled:{[h]:a,[u]:i}}}}}};var ju=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:s}=t,{apply:a=()=>{},...i}=Un(e,t),l=await r.detectOverflow(t,i),c=wn(o),p=Gn(o),d=No(o)==="y",{width:u,height:h}=n.floating,f,m;c==="top"||c==="bottom"?(f=c,m=p===(await(r.isRTL==null?void 0:r.isRTL(s.floating))?"start":"end")?"left":"right"):(m=c,f=p==="end"?"top":"bottom");let w=h-l.top-l.bottom,v=u-l.left-l.right,x=zo(h-l[f],w),b=zo(u-l[m],v),g=t.middlewareData.shift,k=!g,O=x,D=b;g!=null&&g.enabled.x&&(D=v),g!=null&&g.enabled.y&&(O=w),k&&!p&&(d?D=u-2*xo(l.left,l.right):O=h-2*xo(l.top,l.bottom)),await a({...t,availableWidth:D,availableHeight:O});let F=await r.getDimensions(s.floating);return u!==F.width||h!==F.height?{reset:{rects:!0}}:{}}}};function ea(){return typeof window<"u"}function Xn(e){return Uu(e)?(e.nodeName||"").toLowerCase():"#document"}function Ht(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Bo(e){var t;return(t=(Uu(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Uu(e){return ea()?e instanceof Node||e instanceof Ht(e).Node:!1}function ko(e){return ea()?e instanceof Element||e instanceof Ht(e).Element:!1}function on(e){return ea()?e instanceof HTMLElement||e instanceof Ht(e).HTMLElement:!1}function Wu(e){return!ea()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Ht(e).ShadowRoot}function _s(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=So(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function Gu(e){return/^(table|td|th)$/.test(Xn(e))}function Ps(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var H0=/transform|translate|scale|rotate|perspective|filter/,V0=/paint|layout|strict|content/,qn=e=>!!e&&e!=="none",Ul;function _r(e){let t=ko(e)?So(e):e;return qn(t.transform)||qn(t.translate)||qn(t.scale)||qn(t.rotate)||qn(t.perspective)||!ta()&&(qn(t.backdropFilter)||qn(t.filter))||H0.test(t.willChange||"")||V0.test(t.contain||"")}function Zu(e){let t=vn(e);for(;on(t)&&!Pr(t);){if(_r(t))return t;if(Ps(t))return null;t=vn(t)}return null}function ta(){return Ul==null&&(Ul=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Ul}function Pr(e){return/^(html|body|#document)$/.test(Xn(e))}function So(e){return Ht(e).getComputedStyle(e)}function Is(e){return ko(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function vn(e){if(Xn(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Wu(e)&&e.host||Bo(e);return Wu(t)?t.host:t}function qu(e){let t=vn(e);return Pr(t)?(e.ownerDocument||e).body:on(t)&&_s(t)?t:qu(t)}function tn(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=qu(e),s=r===((n=e.ownerDocument)==null?void 0:n.body),a=Ht(r);if(s){let i=oa(a);return t.concat(a,a.visualViewport||[],_s(r)?r:[],i&&o?tn(i):[])}else return t.concat(r,tn(r,[],o))}function oa(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Yu(e){let t=So(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=on(e),s=r?e.offsetWidth:o,a=r?e.offsetHeight:n,i=Rs(o)!==s||Rs(n)!==a;return i&&(o=s,n=a),{width:o,height:n,$:i}}function Zl(e){return ko(e)?e:e.contextElement}function Ir(e){let t=Zl(e);if(!on(t))return Fo(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:s}=Yu(t),a=(s?Rs(o.width):o.width)/n,i=(s?Rs(o.height):o.height)/r;return(!a||!Number.isFinite(a))&&(a=1),(!i||!Number.isFinite(i))&&(i=1),{x:a,y:i}}var j0=Fo(0);function Ju(e){let t=Ht(e);return!ta()||!t.visualViewport?j0:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function W0(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Ht(e)}function Kn(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),s=Zl(e),a=Fo(1);t&&(n?ko(n)&&(a=Ir(n)):a=Ir(e));let i=W0(s,o,n)?Ju(s):Fo(0),l=(r.left+i.x)/a.x,c=(r.top+i.y)/a.y,p=r.width/a.x,d=r.height/a.y;if(s&&n){let u=Ht(s),h=ko(n)?Ht(n):n,f=u,m=oa(f);for(;m&&h!==f;){let w=Ir(m),v=m.getBoundingClientRect(),x=So(m),b=v.left+(m.clientLeft+parseFloat(x.paddingLeft))*w.x,g=v.top+(m.clientTop+parseFloat(x.paddingTop))*w.y;l*=w.x,c*=w.y,p*=w.x,d*=w.y,l+=b,c+=g,f=Ht(m),m=oa(f)}}return Zn({width:p,height:d,x:l,y:c})}function na(e,t){let o=Is(e).scrollLeft;return t?t.left+o:Kn(Bo(e)).left+o}function Qu(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-na(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function U0(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,s=r==="fixed",a=Bo(n),i=t?Ps(t.floating):!1;if(n===a||i&&s)return o;let l={scrollLeft:0,scrollTop:0},c=Fo(1),p=Fo(0),d=on(n);if((d||!s)&&((Xn(n)!=="body"||_s(a))&&(l=Is(n)),d)){let h=Kn(n);c=Ir(n),p.x=h.x+n.clientLeft,p.y=h.y+n.clientTop}let u=a&&!d&&!s?Qu(a,l):Fo(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+p.x+u.x,y:o.y*c.y-l.scrollTop*c.y+p.y+u.y}}function G0(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Z0(e){let t=Is(e),o=e.ownerDocument.body,n=xo(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=xo(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),s=-t.scrollLeft+na(e),a=-t.scrollTop;return So(o).direction==="rtl"&&(s+=xo(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:s,y:a}}var q0=25;function X0(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Ht(e),s=Bo(e),a=r.visualViewport,i=s.clientWidth,l=s.clientHeight,c=0,p=0;if(a){let u=!ta()||t==="fixed";n?u||(c=-a.offsetLeft,p=-a.offsetTop):(i=a.width,l=a.height,u&&(c=a.offsetLeft,p=a.offsetTop))}if(na(s)<=0){let u=s.ownerDocument,h=u.body,f=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,w=Math.abs(s.clientWidth-h.clientWidth-m),v=getComputedStyle(s).scrollbarGutter==="stable both-edges"?w/2:w;v<=q0&&(i-=v)}return{width:i,height:l,x:c,y:p}}function K0(e,t){let o=Kn(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,s=Ir(e),a=e.clientWidth*s.x,i=e.clientHeight*s.y,l=r*s.x,c=n*s.y;return{width:a,height:i,x:l,y:c}}function Xu(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=X0(e,o,t);else if(t==="document")n=Z0(Bo(e));else if(ko(t))n=K0(t,o);else{let r=Ju(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Zn(n)}function Y0(e,t){let o=t.get(e);if(o)return o;let n=tn(e,[],!1).filter(i=>ko(i)&&Xn(i)!=="body"),r=null,s=So(e).position==="fixed",a=s?vn(e):e;for(;ko(a)&&!Pr(a);){let i=So(a),l=_r(a),c=r?r.position:s?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&i.position==="static")?n=n.filter(d=>d!==a):r=i,a=vn(a)}return t.set(e,n),n}function J0(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,a=[...o==="clippingAncestors"?Ps(t)?[]:Y0(t,this._c):[].concat(o),n],i=Xu(t,a[0],r),l=i.top,c=i.right,p=i.bottom,d=i.left;for(let u=1;u<a.length;u++){let h=Xu(t,a[u],r);l=xo(h.top,l),c=zo(h.right,c),p=zo(h.bottom,p),d=xo(h.left,d)}return{width:c-d,height:p-l,x:d,y:l}}function Q0(e){let{width:t,height:o}=Yu(e);return{width:t,height:o}}function e1(e,t,o){let n=on(t),r=Bo(t),s=o==="fixed",a=Kn(e,!0,s,t),i={scrollLeft:0,scrollTop:0},l=Fo(0);if((n||!s)&&((Xn(t)!=="body"||_s(r))&&(i=Is(t)),n)){let u=Kn(t,!0,s,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!n&&r&&(l.x=na(r));let c=r&&!n&&!s?Qu(r,i):Fo(0),p=a.left+i.scrollLeft-l.x-c.x,d=a.top+i.scrollTop-l.y-c.y;return{x:p,y:d,width:a.width,height:a.height}}function Gl(e){return So(e).position==="static"}function Ku(e,t){if(!on(e)||So(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Bo(e)===o&&(o=o.ownerDocument.body),o}function eh(e,t){let o=Ht(e);if(Ps(e))return o;if(!on(e)){let r=vn(e);for(;r&&!Pr(r);){if(ko(r)&&!Gl(r))return r;r=vn(r)}return o}let n=Ku(e,t);for(;n&&Gu(n)&&Gl(n);)n=Ku(n,t);return n&&Pr(n)&&Gl(n)&&!_r(n)?o:n||Zu(e)||o}var t1=async function(e){let t=this.getOffsetParent||eh,o=this.getDimensions,n=await o(e.floating);return{reference:e1(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function o1(e){return So(e).direction==="rtl"}var zs={convertOffsetParentRelativeRectToViewportRelativeRect:U0,getDocumentElement:Bo,getClippingRect:J0,getOffsetParent:eh,getElementRects:t1,getClientRects:G0,getDimensions:Q0,getScale:Ir,isElement:ko,isRTL:o1};function th(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function n1(e,t,o){let n=null,r,s=Bo(e);function a(){var p;clearTimeout(r),(p=n)==null||p.disconnect(),n=null}function i(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),a();let u=e.getBoundingClientRect(),{left:h,top:f,width:m,height:w}=u;if(p||t(),!m||!w)return;let v=Os(f),x=Os(s.clientWidth-(h+m)),b=Os(s.clientHeight-(f+w)),g=Os(h),O={rootMargin:-v+"px "+-x+"px "+-b+"px "+-g+"px",threshold:xo(0,zo(1,d))||1},D=!0;function F(Z){let K=Z[0].intersectionRatio;if(!th(u,e.getBoundingClientRect()))return i();if(K!==d){if(!D)return i();K?i(!1,K):r=setTimeout(()=>{i(!1,1e-7)},1e3)}D=!1}try{n=new IntersectionObserver(F,{...O,root:s.ownerDocument})}catch{n=new IntersectionObserver(F,O)}n.observe(e)}let l=Ht(e),c=()=>i(o);return l.addEventListener("resize",c),i(!0),()=>{l.removeEventListener("resize",c),a()}}function oh(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:s=!0,elementResize:a=typeof ResizeObserver=="function",layoutShift:i=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=Zl(e),p=r||s?[...c?tn(c):[],...t?tn(t):[]]:[];p.forEach(v=>{r&&v.addEventListener("scroll",o),s&&v.addEventListener("resize",o)});let d=c&&i?n1(c,o,s):null,u=-1,h=null;a&&(h=new ResizeObserver(v=>{let[x]=v;x&&x.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var b;(b=h)==null||b.observe(t)})),o()}),c&&!l&&h.observe(c),t&&h.observe(t));let f,m=l?Kn(e):null;l&&w();function w(){let v=Kn(e);m&&!th(m,v)&&o(),m=v,f=requestAnimationFrame(w)}return o(),()=>{var v;p.forEach(x=>{r&&x.removeEventListener("scroll",o),s&&x.removeEventListener("resize",o)}),d?.(),(v=h)==null||v.disconnect(),h=null,l&&cancelAnimationFrame(f)}}var nh=Hu;var rh=Vu,sh=Du,ql=ju;var ih=Bu;var ah=(e,t,o)=>{let n=new Map,r=o??{},s={...zs,...r.platform,_c:n};return Nu(e,t,{...r,platform:s})};function lh(e){return r1(e)}function Xl(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function r1(e){for(let t=e;t;t=Xl(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Xl(e);t;t=Xl(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||_r(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ch(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var s1=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ze=class extends Ge{constructor(){super(...arguments),this.localize=new dt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,s=0,a=0,i=0,l=0,c=0,p=0;o?e.top<t.top?(n=e.left,r=e.bottom,s=e.right,a=e.bottom,i=t.left,l=t.top,c=t.right,p=t.top):(n=t.left,r=t.bottom,s=t.right,a=t.bottom,i=e.left,l=e.top,c=e.right,p=e.top):e.left<t.left?(n=e.right,r=e.top,s=t.left,a=t.top,i=e.right,l=e.bottom,c=t.left,p=t.bottom):(n=t.right,r=t.top,s=e.left,a=e.top,i=t.right,l=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${s}px`),this.style.setProperty("--hover-bridge-top-right-y",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=s1,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||ch(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=oh(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[nh({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(ql({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",s=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=s?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!ch(this.anchor)&&this.boundary==="scroll"&&(t=tn(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(sh({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(rh({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(ql({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(ih({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>zs.getOffsetParent(n,lh):zs.getOffsetParent;ah(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...zs,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:s,placement:a})=>{let i=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[a.split("-")[0]];if(this.setAttribute("data-current-placement",a),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=s.arrow.x,p=s.arrow.y,d="",u="",h="",f="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=i?m:"",f=i?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=i?"":m,f=i?m:"",h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:h,left:f,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Mu)}render(){return ce`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${Ze({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${Ze({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?ce`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};ze.css=Tu;y([ve(".popup")],ze.prototype,"popup",2);y([ve(".arrow")],ze.prototype,"arrowEl",2);y([C({attribute:!1,type:Boolean})],ze.prototype,"SUPPORTS_POPOVER",2);y([C()],ze.prototype,"anchor",2);y([C({type:Boolean,reflect:!0})],ze.prototype,"active",2);y([C({reflect:!0})],ze.prototype,"placement",2);y([C()],ze.prototype,"boundary",2);y([C({type:Number})],ze.prototype,"distance",2);y([C({type:Number})],ze.prototype,"skidding",2);y([C({type:Boolean})],ze.prototype,"arrow",2);y([C({attribute:"arrow-placement"})],ze.prototype,"arrowPlacement",2);y([C({attribute:"arrow-padding",type:Number})],ze.prototype,"arrowPadding",2);y([C({type:Boolean})],ze.prototype,"flip",2);y([C({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],ze.prototype,"flipFallbackPlacements",2);y([C({attribute:"flip-fallback-strategy"})],ze.prototype,"flipFallbackStrategy",2);y([C({type:Object})],ze.prototype,"flipBoundary",2);y([C({attribute:"flip-padding",type:Number})],ze.prototype,"flipPadding",2);y([C({type:Boolean})],ze.prototype,"shift",2);y([C({type:Object})],ze.prototype,"shiftBoundary",2);y([C({attribute:"shift-padding",type:Number})],ze.prototype,"shiftPadding",2);y([C({attribute:"auto-size"})],ze.prototype,"autoSize",2);y([C()],ze.prototype,"sync",2);y([C({type:Object})],ze.prototype,"autoSizeBoundary",2);y([C({attribute:"auto-size-padding",type:Number})],ze.prototype,"autoSizePadding",2);y([C({attribute:"hover-bridge",type:Boolean})],ze.prototype,"hoverBridge",2);ze=y([Ie("wa-popup")],ze);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dh=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Do=class extends Ge{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){ra(e.target)?.classList.add("button-focus")}handleBlur(e){ra(e.target)?.classList.remove("button-focus")}handleMouseOver(e){ra(e.target)?.classList.add("button-hover")}handleMouseOut(e){ra(e.target)?.classList.remove("button-hover")}render(){return ce`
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
    `}};Do.css=[dh];y([ve("slot")],Do.prototype,"defaultSlot",2);y([rt()],Do.prototype,"disableRole",2);y([rt()],Do.prototype,"hasOutlined",2);y([C()],Do.prototype,"label",2);y([C({reflect:!0})],Do.prototype,"orientation",2);y([ke(["label","disableRole"])],Do.prototype,"handleLabelChange",1);Do=y([Ie("wa-button-group")],Do);function ra(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ph=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _t=class extends Ge{constructor(){super(...arguments),this.localize=new dt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof ht?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Lr;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=Hl(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Dl(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Tr)}else{let t=new Ar;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=Hl(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Dl(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Mr)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Qo(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Qo(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ce`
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
          class=${Ze({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};_t.css=ph;y([ve("details")],_t.prototype,"details",2);y([ve("summary")],_t.prototype,"header",2);y([ve(".body")],_t.prototype,"body",2);y([ve(".expand-icon-slot")],_t.prototype,"expandIconSlot",2);y([rt()],_t.prototype,"isAnimating",2);y([C({type:Boolean,reflect:!0})],_t.prototype,"open",2);y([C()],_t.prototype,"summary",2);y([C({reflect:!0})],_t.prototype,"name",2);y([C({type:Boolean,reflect:!0})],_t.prototype,"disabled",2);y([C({reflect:!0})],_t.prototype,"appearance",2);y([C({attribute:"icon-placement",reflect:!0})],_t.prototype,"iconPlacement",2);y([ke("open",{waitUntilFirstUpdate:!0})],_t.prototype,"handleOpenChange",1);_t=y([Ie("wa-details")],_t);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uh=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Kl(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Kl(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function hh(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&c1(t)})}var i1=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),a1=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),l1=e=>{let t=e?.localName;if(!t||!!!i1.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!a1.get(n)};function c1(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(l1).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function d1(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Yl=typeof window<"u"&&"ontouchstart"in window,Fs=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!Yl&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&d1(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Yl&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Yl&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var fh="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var mh=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=fh[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function no(e,t,o){let n=r=>Object.is(r,-0)?0:r;return e<t?n(t):e>o?n(o):n(e)}function gh(e=""){return`${e}${mh()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var bh="important",p1=" !"+bh,Yn=fn(class extends _o{constructor(e){if(super(e),e.type!==to.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let r=t[n];if(r!=null){this.ft.add(n);let s=typeof r=="string"&&r.endsWith(p1);n.includes("-")||s?o.setProperty(n,s?r.slice(0,-11):r,s?bh:""):o[n]=r}}return xt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Jl(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var u1=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,r,s,a)=>{if(typeof document>"u")return"";let i=document.createElement("input");return i.type="range",i.min=String(r),i.max=String(s),i.step=String(a),i.value=String(n),i.checkValidity(),i.validationMessage};if(e.isRange){let n=e.minValue,r=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let s=Jl(n,e.min,e.step),a=Jl(r,e.min,e.step);if(s||a){t.isValid=!1,t.invalidKeys.push("stepMismatch");let i=s?n:r;return t.message=o(i,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&Jl(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),$e=class extends ht{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new gn(this,"hint","label"),this.localize=new dt(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,u1()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return no(t,this.min,this.max)}let e=this._value??this.defaultValue;return no(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Po(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new Fs(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Fs(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Fs(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),r=Math.abs(n-this.minValue),s=Math.abs(n-this.maxValue);if(r===s)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let a=this.localize.dir()==="rtl",i=this.orientation==="vertical",l=i?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let p=l>c!==a&&!i||l<c&&i;this.activeThumb=p?"max":"min"}else this.activeThumb=r<=s?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Fs(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=no(this.minValue,this.min,this.maxValue),this.maxValue=no(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=no(e,o,n);let r=s=>(String(s).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(r(t),r(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:s,bottom:a,left:i,height:l,width:c}=this.trackBoundingClientRect,p=n?t:e,d=n?{start:r,end:a,size:l}:{start:i,end:s,size:c},h=(n||o?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let s=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(s);break;case"PageDown":e.preventDefault();let a=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(a);break;case"Enter":hh(e,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=no(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Kl())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=no(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=no(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=this.hasSlotController.test("reference"),s=Ze({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),a=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)a.push(this.getPercentageFromValue(u));let i=ce`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Ze({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=ce`
      <div
        id="hint"
        part="hint"
        class=${Ze({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?ce`
          <div id="markers" part="markers">
            ${a.map(u=>ce`<span part="marker" class="marker" style=${Yn({"--position":`${u}%`})}></span>`)}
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
          `:"";if(this.isRange){let u=no(this.getPercentageFromValue(this.minValue),0,100),h=no(this.getPercentageFromValue(this.maxValue),0,100);return ce`
        ${i}

        <div id="slider" part="slider" class=${s}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Yn({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Yn({"--position":`${u}%`})}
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
              style=${Yn({"--position":`${h}%`})}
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
      `}else{let u=no(this.getPercentageFromValue(this.value),0,100),h=no(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return ce`
        ${i}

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
              style=${Yn({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${Yn({"--position":`${u}%`})}></span>
          </div>

          ${p} ${l}
        </div>

        ${d("thumb",this.value)}
      `}}};$e.formAssociated=!0;$e.observeSlots=!0;$e.css=[Io,$r,uh];y([ve("#slider")],$e.prototype,"slider",2);y([ve("#thumb")],$e.prototype,"thumb",2);y([ve("#thumb-min")],$e.prototype,"thumbMin",2);y([ve("#thumb-max")],$e.prototype,"thumbMax",2);y([ve("#track")],$e.prototype,"track",2);y([ve("#tooltip")],$e.prototype,"tooltip",2);y([C()],$e.prototype,"label",2);y([C({attribute:"hint"})],$e.prototype,"hint",2);y([C({reflect:!0})],$e.prototype,"name",2);y([C({type:Number,attribute:"min-value"})],$e.prototype,"minValue",2);y([C({type:Number,attribute:"max-value"})],$e.prototype,"maxValue",2);y([C({attribute:"value",reflect:!0,type:Number})],$e.prototype,"defaultValue",2);y([rt()],$e.prototype,"value",1);y([C({type:Boolean,reflect:!0})],$e.prototype,"range",2);y([C({type:Boolean})],$e.prototype,"disabled",2);y([C({type:Boolean,reflect:!0})],$e.prototype,"readonly",2);y([C({reflect:!0})],$e.prototype,"orientation",2);y([C({reflect:!0})],$e.prototype,"size",2);y([ke("size")],$e.prototype,"handleSizeChange",1);y([C({attribute:"indicator-offset",type:Number})],$e.prototype,"indicatorOffset",2);y([C({type:Number})],$e.prototype,"min",2);y([C({type:Number})],$e.prototype,"max",2);y([C({type:Number})],$e.prototype,"step",2);y([C({type:Boolean})],$e.prototype,"autofocus",2);y([C({attribute:"tooltip-distance",type:Number})],$e.prototype,"tooltipDistance",2);y([C({attribute:"tooltip-placement",reflect:!0})],$e.prototype,"tooltipPlacement",2);y([C({attribute:"with-markers",type:Boolean})],$e.prototype,"withMarkers",2);y([C({attribute:"with-tooltip",type:Boolean})],$e.prototype,"withTooltip",2);y([C({attribute:"with-label",type:Boolean})],$e.prototype,"withLabel",2);y([C({attribute:"with-hint",type:Boolean})],$e.prototype,"withHint",2);y([C({attribute:!1})],$e.prototype,"valueFormatter",2);$e=y([Ie("wa-slider")],$e);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wh=ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function vh(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var st=class extends Ge{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&Ki(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&vh(this.anchor,t)),n=!!(t&&vh(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=gh("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Rr(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let r=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(s=>s!==t);r.length>0?e.setAttribute("aria-labelledby",r.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Lr;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Xi(this)),this.body.hidden=!1,this.popup.active=!0,await Or(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Tr)}else{let e=new Ar;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Rr(this),await Or(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Mr)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Qo(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Qo(this,"wa-after-hide")}render(){return ce`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${Ze({tooltip:!0,"tooltip-open":this.open})}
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
    `}};st.css=wh;st.dependencies={"wa-popup":ze};y([ve("slot:not([name])")],st.prototype,"defaultSlot",2);y([ve(".body")],st.prototype,"body",2);y([ve("wa-popup")],st.prototype,"popup",2);y([C()],st.prototype,"placement",2);y([C({type:Boolean,reflect:!0})],st.prototype,"disabled",2);y([C({type:Number})],st.prototype,"distance",2);y([C({type:Boolean,reflect:!0})],st.prototype,"open",2);y([C({type:Number})],st.prototype,"skidding",2);y([C({attribute:"show-delay",type:Number})],st.prototype,"showDelay",2);y([C({attribute:"hide-delay",type:Number})],st.prototype,"hideDelay",2);y([C()],st.prototype,"trigger",2);y([C({attribute:"without-arrow",type:Boolean,reflect:!0})],st.prototype,"withoutArrow",2);y([C()],st.prototype,"for",2);y([rt()],st.prototype,"anchor",2);y([ke("open",{waitUntilFirstUpdate:!0})],st.prototype,"handleOpenChange",1);y([ke("for")],st.prototype,"handleForChange",1);y([ke(["distance","placement","skidding"])],st.prototype,"handleOptionsChange",1);y([ke("disabled")],st.prototype,"handleDisabledChange",1);st=y([Ie("wa-tooltip")],st);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yh=ye`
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
 */var xh=fn(class extends _o{constructor(e){if(super(e),e.type!==to.PROPERTY&&e.type!==to.ATTRIBUTE&&e.type!==to.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!yu(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===xt||t===Ue)return t;let o=e.element,n=e.name;if(e.type===to.PROPERTY){if(t===o[n])return xt}else if(e.type===to.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return xt}else if(e.type===to.ATTRIBUTE&&o.getAttribute(n)===t+"")return xt;return xu(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pt=class extends ht{constructor(){super(...arguments),this.hasSlotController=new gn(this,"hint"),this.localize=new dt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Vi()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Po(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:xh(this.checked);return ce`
      <label
        part="base switch"
        class=${Ze({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Dt(this.name)}
          value=${Dt(this.value)}
          .checked=${Dt(n)}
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
        class=${Ze({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};pt.shadowRootOptions={...ht.shadowRootOptions,delegatesFocus:!0};pt.css=[$r,Io,yh];y([ve('input[type="checkbox"]')],pt.prototype,"input",2);y([C()],pt.prototype,"title",2);y([C({reflect:!0})],pt.prototype,"name",2);y([C({reflect:!0})],pt.prototype,"value",1);y([C({reflect:!0})],pt.prototype,"size",2);y([ke("size")],pt.prototype,"handleSizeChange",1);y([C({type:Boolean})],pt.prototype,"disabled",2);y([C({type:Boolean,attribute:!1})],pt.prototype,"checked",1);y([C({type:Boolean,attribute:"checked",reflect:!0})],pt.prototype,"defaultChecked",2);y([C({type:Boolean,reflect:!0})],pt.prototype,"required",2);y([C({attribute:"hint"})],pt.prototype,"hint",2);y([C({attribute:"with-hint",type:Boolean})],pt.prototype,"withHint",2);y([ke(["checked","defaultChecked"])],pt.prototype,"handleStateChange",1);y([ke("disabled",{waitUntilFirstUpdate:!0})],pt.prototype,"handleDisabledChange",1);pt=y([Ie("wa-switch")],pt);pt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Sh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Ch='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Eh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var $h='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Lh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Ah='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Mh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Th='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Rh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Oh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var _h='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Ph='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Ih='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var zh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Fh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Nh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Bh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Dh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Hh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Vh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var jh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Wh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var Uh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Gh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Zh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var qh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Xh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var sa={"chevron-down":kh,"chevron-up":Sh,"chevron-left":Ch,"chevron-right":Eh,check:$h,xmark:Lh,"circle-xmark":Ah,minus:Mh,plus:Th,eye:Rh,"eye-slash":Oh,"grip-vertical":_h,ellipsis:Ph,"arrow-up":Ih,"arrow-down":zh,"arrow-left":Fh,"arrow-right":Nh,trash:Bh,pencil:Dh,undo:Hh,"text-b":Vh,"text-italic":jh,"text-underline":Wh,"text-aa":Uh,"text-align-left":Gh,"text-align-center":Zh,"text-align-right":qh,"text-align-justify":Xh},Kh=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;Zi("system",{resolver:(e,t,o,n)=>sa[e]?Kh(sa[e]):Es.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});Zi("default",{resolver:e=>Kh(sa[e]??sa.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Yh=matchMedia("(prefers-color-scheme: dark)"),Jh=()=>document.documentElement.classList.toggle("wa-dark",Yh.matches);Jh();Yh.addEventListener("change",Jh);var Ql={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function ec(e,t){return!Ql[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Qh(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var H1=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,V1={round:"999px",soft:"8px",square:"0"};function ef(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,s]of Object.entries(Ql))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${H1(s)};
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
  border-radius: ${V1[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function yn(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function tc(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function tf(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function of(e,t,o){if(o.includes("|"))return o.split("|").some(n=>of(e,t,n));if(o.startsWith("raw:"))return tf(t,o).trim()!=="";if(o.startsWith("field:"))return tc(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function xn(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=e;for(let s="";s!==r;)s=r,r=r.replace(n,(a,i,l,c)=>of(t,o,l)!==(i==="if")?"":i==="if"&&l.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(s,a)=>{if(a.startsWith("raw:"))return tf(o,a);if(a==="board.name")return yn(t.board.name);if(a==="board.tagline")return yn(t.board.tagline);if(a.startsWith("field:")){let i=tc(t,a.slice(6));return i?`<span class="mw-fv" data-mw-empty>${i}</span>`:""}if(a.startsWith("fieldlink:")){let i=tc(t,a.slice(10));return i?`<span class="mw-link-src" data-mw-empty hidden>${i}</span>`:""}throw new Error(`Unknown placeholder {{${a}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function af(e){return new Set(Object.keys(e.tokens.elements??{}))}var oc=e=>`[data-mw-el="${e}"]`;function Ns(e,t){return typeof e=="string"?gr[e].css:e[t]}var j1={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},W1={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},U1={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},kt=e=>`${Math.round(e*100)/100}px`,G1=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function Z1(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${G1(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${kt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[n,r]=U1[e.case];t.push(`${n}: ${r}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${kt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...rf("padding",e.padding,nf)),t.push(...rf("margin",e.margin,nf)),t.push(...X1(e.corners)),e.shadows&&!lf(e.shadows)&&t.push(`box-shadow: ${cf(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let o=J1(e.effects);return e.textShadow&&e.textGradient?o.unshift(W1[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${j1[e.textShadow]}`),o.length&&t.push(`filter: ${o.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${kt(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${kt(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...Y1(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${o2[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...i2(e)),t}var nf=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function rf(e,t,o){return t?o.flatMap(([n,r])=>t[n]!==void 0?[`${e}${r}: ${kt(t[n])}`]:[]):[]}var q1=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function X1(e){return e?q1.flatMap(([t,o])=>e[t]!==void 0?[`${o}: ${kt(e[t])}`]:[]):[]}var K1=["all","top","right","bottom","left"];function Y1(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${kt(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${kt(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${kt(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${kt(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${kt(e.minH)}`),t}function J1(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${kt(e.blur)})`);for(let o of["brightness","contrast","saturate","grayscale","sepia"])e[o]!==void 0&&t.push(`${o}(${e[o]}%)`);return t}var ia=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},lf=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function Q1(e,t,o){let n=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${gr[e].css} ${n}%, transparent)`;let r=e[o].replace("#",""),s=r.length===3?[...r].map(c=>c+c).join(""):r.slice(0,6),[a,i,l]=[0,2,4].map(c=>parseInt(s.slice(c,c+2),16));return`rgba(${a}, ${i}, ${l}, ${Math.round(t*100)/100})`}function cf(e,t){return e.length?e.map(o=>{let n=o.angle*Math.PI/180,r=[ia(Math.cos(n)*o.distance),ia(Math.sin(n)*o.distance),ia(o.blur)];return o.spread&&r.push(ia(o.spread)),`${o.inset?"inset ":""}${r.join(" ")} ${Q1(o.color,o.strength,t)}`}).join(", "):"none"}var e2={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},t2=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,o2={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function n2(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function nc(e,t,o){let n=[];e.color&&n.push(`color: ${Ns(e.color,t)}`);let r=o??Jn,s=e.fill?.color?Ns(e.fill.color,t):void 0,a=[];if(e.textGradient&&a.push({image:r(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[i,l]of r2(e.texture,t))a.push({image:i,size:l,clip:"padding-box"});for(let i of e.fill?.layers??[]){if(i.kind==="gradient"){a.push({image:r(i.gradient),size:"auto",clip:"padding-box"});continue}if(i.strength!==void 0&&i.strength<1){let c=`color-mix(in srgb, ${s??gr.surface.css} ${Math.round((1-i.strength)*100)}%, transparent)`;a.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let l=typeof i.size=="string"?i.size:`${i.size.pct}%`;a.push({image:t2(i.url),size:l,clip:"padding-box",position:`${i.x}% ${i.y}%`,repeat:e2[i.repeat],attach:i.fixed?"fixed":"scroll"})}if(!a.length)s&&n.push(`background: ${s}`);else if(a[a.length-1].clip==="text"&&a.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),s&&n.push(`background-color: ${s}`),n.push(`background-image: ${a.map(i=>i.image).join(", ")}`),n.push(`background-size: ${a.map(i=>i.size).join(", ")}`),a.some(i=>i.position)?(n.push(`background-repeat: ${a.map(i=>i.repeat??"repeat").join(", ")}`,`background-position: ${a.map(i=>i.position??"0 0").join(", ")}`),a.some(i=>i.attach==="fixed")&&n.push(`background-attachment: ${a.map(i=>i.attach??"scroll").join(", ")}`)):n.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let i=a.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${i}`,`background-clip: ${i}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&n.push(`-webkit-text-stroke: ${kt(e.stroke.width*2)} ${Ns(e.stroke.color,t)}`,"paint-order: stroke fill");for(let i of K1){let l=e.borders?.[i];l&&n.push(`${i==="all"?"border":`border-${i}`}: ${kt(l.width)} ${l.style} ${Ns(l.color,t)}`)}return e.outline&&n.push(`outline: ${kt(e.outline.width)} ${e.outline.style} ${Ns(e.outline.color,t)}`,`outline-offset: ${kt(e.outline.offset)}`),e.shadows&&lf(e.shadows)&&n.push(`box-shadow: ${cf(e.shadows,t)}`),n}function r2(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,r=Math.round(e.strength*2*100)/100,s=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[df(s),"160px 160px"]]}}}var df=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,s2={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function sf(e,t){let o=`<path d='${s2[e]}'/>`;return df(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function i2(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,r=`${sf(t.shape,!0)} top center / ${n} repeat-x`,s=`${sf(t.shape,!1)} bottom center / ${n} repeat-x`,a=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,i=t.side==="bottom"?[s,a("top",o-1)]:t.side==="top"?[r,a("bottom",o-1)]:[r,s,a("center",2*o-2)],l=[`-webkit-mask: ${i.join(", ")}`,`mask: ${i.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${kt(c("b"))}`),t.side!=="bottom"&&l.push(`padding-top: ${kt(c("t"))}`),l}var rc=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function pf(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[s,a]of Object.entries(e.tokens.elements??{}))if(t.push(rc(oc(s),[...Z1(a),...nc(a,n)])),t.push(rc(`${oc(s)} img`,n2(a))),o[r]){let i=nc(a,n).join(),l=nc(a,r);l.join()!==i&&t.push(rc(`:root[data-theme="${r}"] ${oc(s)}`,l))}return t.filter(Boolean)}function aa(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function ca(e){return`${Math.round(e*1e3)/10}%`}function Qn(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function Jt(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function Jn(e,t=1){let o=s=>t>=1?s:`color-mix(in srgb, ${s} ${ca(t)}, transparent)`,n=Jt(e).map(s=>`${o(s.color)} ${Math.round(s.at*10)/10}%`).join(", "),r=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${r}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function a2(e){let t=[];for(let[o,n]of Object.entries(e)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),s=r?`blur(${mt(r)}) saturate(1.1) var(--bg-filter)`:"none",a=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Jn(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){a&&t.push(`#logo .mw-box-header {
  ${a.replace(";"," !important;")}
}`);continue}let i=`.mw-cover-${o}`;if(n.fill==="blur"){n.blur!==void 0&&t.push(`${i} .mw-cover-back img {
  filter: ${s} !important;
}`);continue}if(n.fill==="field"){t.push(`${i}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),t.push(`${i}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${s};
}`),n.blur!==void 0&&t.push(`${i}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${s} !important;
}`);continue}a&&(t.push(`${i} .mw-cover-back img {
  display: none !important;
}`),t.push(`${i} .mw-cover-back {
  ${a}
  filter: ${n.fill==="image"?s:"none"};
}`))}return t}function l2(e){if(e.gradient)return Jn(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${ca(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function la(e,t,o,n,r){return[...n?[`--bg-image: ${Jn(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...r&&!n?[`--bg-image: ${l2(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${ca(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${ca(o.panel)}, transparent);`]}var c2={compact:.75,cozy:1,spacious:1.3},d2={none:0,soft:.08,strong:.25};function mt(e){return`${Math.round(e*100)/100}px`}function hf(e){let t=e.tokens,o=t.typography,n=c2[t.shape.density],r=d2[t.shape.shadow],s=[`--font-decorative: ${aa(o.headingFont)}, serif;`,`--font-display: ${aa(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${aa(o.bodyFont)}, sans-serif;`,`--font-size-base: ${mt(o.baseSizePx)};`,`--font-size-small: ${mt(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${mt(o.baseSizePx)};`,`--font-size-large: ${mt(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${mt(4*n)};`,`--spacing-sm: ${mt(8*n)};`,`--spacing-md: ${mt(16*n)};`,`--spacing-lg: ${mt(24*n)};`,`--spacing-xl: ${mt(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${Ka[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${Ka[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${mt(t.shape.radiusPx)};`,`--radius-md: ${mt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${mt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${e.images.background&&Qn(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],a=t.themes,i=a[a.defaultTheme],l=[],c=[],p=t.backgroundDim,d=w=>Qn(e)==="gradient"?t.backdrop.gradient[w]:void 0,u=w=>{let v=t.backdrop?.overlay?.[w];return v&&e.images.background&&Qn(e)==="photo"&&v.strength>0?{photo:e.images.background,layer:v}:void 0};l.push(`:root {
  ${[...s,...la(i,p[a.defaultTheme],t.panelOpacity[a.defaultTheme],d(a.defaultTheme),u(a.defaultTheme))].join(`
  `)}
}`);for(let w of["light","dark"]){let v=a[w];v&&l.push(`:root[data-theme="${w}"] {
  ${la(v,p[w],t.panelOpacity[w],d(w),u(w)).join(`
  `)}
}`)}if((a.extra??[]).forEach((w,v)=>{l.push(`:root[data-mw-theme="x${v+1}"] {
  ${la(w.colors,p[w.base],t.panelOpacity[w.base],d(w.base),u(w.base)).join(`
  `)}
}`)}),a.light&&a.dark)for(let w of["light","dark"]){let v=a[w];l.push(`@media (prefers-color-scheme: ${w}) {
  :root:has(#redirect-screen) {
    ${la(v,p[w],t.panelOpacity[w],d(w),u(w)).join(`
    `)}
  }
}`)}let h=w=>Object.entries(t.groupColors).map(([v,x])=>`--group-${v}: ${typeof x=="string"?x:x[w]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${h(a.defaultTheme).join(`
  `)}
}`);for(let w of["light","dark"])a[w]&&l.push(`:root[data-theme="${w}"] {
  ${h(w).join(`
  `)}
}`)}for(let w of Object.keys(t.groupColors)){let v=`.group-${w}`;l.push(`${v},
${v} a:link,
${v} a:visited,
${v} a:hover,
${v} a:focus,
${v} a:active {
  color: var(--group-${w});
}`)}l.push(...a2(t.covers??{})),l.push(...ef(t.menuIcons)),c.push(...pf(e));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[w,v]of Object.entries(t.shape.corners??{})){let x=ti.filter(k=>v[k]!==void 0);if(!x.length)continue;let b=x.map(k=>`  border-${f[k]}-radius: ${mt(v[k])} !important;`).join(`
`),g=w==="header"||w==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${w} {
${b}${g}
}`)}for(let[w,v]of Object.entries(t.avatars??{})){let x=u2(v);x.length&&l.push(`.mw-av-${w} img:not([aria-hidden="true"] img) {
${x.map(b=>`  ${b} !important;`).join(`
`)}
}`)}for(let[w,v]of Object.entries(t.typography.spotFonts??{})){let x=dd[w];x&&l.push(`${x} {
  font-family: ${aa(v)}, var(--font-body) !important;
}`)}l.push(...c);let m=t.typography.copyrightSize;return m&&m!=="jcink"&&l.push(`.copyright {
  font-size: ${wd[m]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(uf.forEach((w,v)=>{l.push(`:root[data-mw-size="${v+1}"] {
  font-size: ${w*100}%;
  --font-size-base: ${mt(o.baseSizePx*w)};
  --font-size-small: ${mt(o.baseSizePx/o.scaleRatio*w)};
  --font-size-medium: ${mt(o.baseSizePx*w)};
  --font-size-large: ${mt(o.baseSizePx*o.scaleRatio*w)};
}`)}),l.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${uf.map((w,v)=>`  :root[data-mw-size="${v+1}"] body {
    font-size: ${mt(14*w)};
  }`).join(`
`)}
}`),l.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),l.join(`

`)+`
`}var uf=[1.125,1.25];function ff(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var p2={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function u2(e){let t=[],o=`var(${p2[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var h2=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),sc=new Set(["script","style","textarea","title"]),f2=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),m2=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function er(e,t,o){let n=e.indexOf(o,t);return n<0?e.length:n+o.length}function g2(e,t){let o=t+1;for(;o<e.length;){let n=e[o];if(e.startsWith("<!--",o))o=er(e,o+4,"-->");else if(e.startsWith("{{",o))o=er(e,o+2,"}}");else if(n==='"'||n==="'"){let r=o+1;for(;r<e.length&&e[r]!==n;)r=e.startsWith("<!--",r)?er(e,r+4,"-->"):r+1;o=r+1}else{if(n===">")return o;o++}}return e.length-1}function b2(e,t){let o=[],n=new Map,r=[],s=[0],a=[],i="",l=p=>{i&&(o.push({k:"text",s:i}),r.push(a.map(d=>d.tok)),i=""),r.push(a.map(d=>d.tok)),o.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let O=er(e,c+4,"-->");i+=e.slice(c,O),c=O;continue}if(e.startsWith("<%",c)){let O=er(e,c+2,"%>");l({k:"raw",s:e.slice(c,O)}),c=O;continue}if(e.startsWith("{{",c)){let O=er(e,c+2,"}}"),D=e.slice(c,O),F=/^\{\{slot:([\w-]+)\}\}$/.exec(D),Z=/^\{\{#(if|unless) /.exec(D),K=/^\{\{\/(if|unless)\}\}$/.exec(D);F?l({k:"slot",name:F[1]}):Z?l({k:"ifo",s:D,kind:Z[1]}):K?l({k:"ifc",s:D,kind:K[1]}):i+=D,c=O;continue}if(e[c]!=="<"){i+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let O=p[1].toLowerCase(),D=a.map(F=>F.tag).lastIndexOf(O);D>=0?(l({k:"close",s:p[0],tag:O}),n.set(a[D].tok,o.length-1),a.length=D,s.length=D+1):i+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){i+=e[c],c++;continue}let u=d[1].toLowerCase(),h=g2(e,c),f=e.slice(c,h+1),m=h2.has(u)||/\/\s*>$/.test(f),w=a[a.length-1],v=a.length,x=s[v];s[v]=x+1;let b=w?`${w.path}.${x}`:String(x),g=(w?.locked??!1)||m2(f),k=!g&&!f2.has(u)&&!u.startsWith("mw-")&&!(w&&w.tag==="svg")?`${t}@${b}`:null;if(c=h+1,sc.has(u)||u==="svg"){let O=u==="svg"?"</svg>":`</${u}`,D=e.indexOf(O,c),F=D<0?e.length:D,Z=D<0?e.length:u==="svg"?D+6:er(e,D,">");l({k:"open",s:f,tag:u,self:!1,inner:e.slice(c,F),close:e.slice(F,Z),addr:k,jcink:g}),sc.has(u)&&(s.length=v+1),c=Z;continue}l({k:"open",s:f,tag:u,self:m,addr:k,jcink:g}),m||(a.push({tag:u,path:b,locked:g,tok:o.length-1}),s.length=v+2,s[v+1]=0)}return l({k:"text",s:""}),{toks:o,closes:n,elStack:r}}var w2=(e,t)=>e.length===t.length&&e.every((o,n)=>o===t[n]);function v2(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function mf(e){return e.some(t=>t.t==="text"&&v2(t.raw)||t.t==="if"&&mf(t.kids))}function nn(e,t){let{toks:o,closes:n,elStack:r}=b2(e,t),s=new Set,a=new Set,i=[];o.forEach((h,f)=>{if(h.k==="ifo")i.push({tok:f,kind:h.kind});else if(h.k==="ifc"){let m=i.map(b=>b.kind).lastIndexOf(h.kind);if(m<0)return;let w=i[m].tok;i.length=m;let v=r[w],x=r[f];if(w2(v,x))s.add(w),s.add(f);else for(let b of[...v.filter(g=>!x.includes(g)),...x.filter(g=>!v.includes(g))])a.add(b)}});let l=[],c=[],p=()=>c.length?c[c.length-1].node.kids:l,d=h=>{if(!h)return;let f=p(),m=f[f.length-1];m?.t==="text"?m.raw+=h:f.push({t:"text",raw:h})},u=[];o.forEach((h,f)=>{switch(h.k){case"text":d(h.s);break;case"raw":p().push({t:"raw",raw:h.s});break;case"slot":p().push({t:"slot",name:h.name});break;case"ifo":if(!s.has(f))d(h.s);else{let m={t:"if",open:h.s,close:"",kids:[]};p().push(m),c.push({node:m,tok:f})}break;case"ifc":if(!s.has(f))d(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let m=c.pop();m.node.close=h.s}break;case"open":{let m={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};p().push(m),u.push({node:m,tok:f}),h.inner!==void 0?(h.inner&&m.kids.push({t:"raw",raw:h.inner}),m.close=h.close??"",sc.has(h.tag)&&!m.locked&&(m.locked="script")):h.self||c.push({node:m,tok:f});break}case"close":{let m=c.pop();for(;m&&!(m.node.t==="el"&&n.get(m.tok)===f);)m=c.pop();m&&(m.node.close=h.s);break}}});for(let{node:h,tok:f}of u)h.locked||(a.has(f)?h.locked="if-span":mf(h.kids)&&(h.locked="text-box"));return l}function ro(e){let t="";for(let o of e)o.t==="text"||o.t==="raw"?t+=o.raw:o.t==="slot"?t+=`{{slot:${o.name}}}`:t+=o.open+ro(o.kids)+o.close;return t}function Ds(e,t,o,n={},r){let s=nn(e,t),a=s.findIndex(u=>u.t==="el"&&(!r||(pa(u.open)??"").split(/\s+/).includes(r)));if(a<0)throw new Error(`${t}: the wrapper has no outer element`);let i=s[a],l=new Map,c=[];for(let[u,h]of Object.entries(n)){for(;;){let f=ic(i.kids,h.class,[]);if(!f||(h.after?c.push(ro([f.el])):l.set(u,{html:ro([f.el]),open:f.el.open,chain:f.chain}),!h.after))break}if(!h.after&&!l.has(u))throw new Error(`${t}: no element of class ${h.class} for "${u}"`)}let p=new Map;da(i.kids,[],p);let d=[];vf(i.kids,d),d.push(...c);for(let u=0;u<4;u++)for(let h of o){let f=p.get(h.slot);if(!f||p.has(h.holds))continue;let m=new Map;da(nn(h.html,`${t} block`),[],m);let w=m.get(h.holds);w&&p.set(h.holds,[...f,...w])}return{open:i.open,close:i.close,before:ro(s.slice(0,a)),after:ro(s.slice(a+1)),chains:p,kept:d,openers:l,kids:i.kids}}function Bs(e,t){for(let o of e)if(o.t==="el"){if((pa(o.open)??"").split(/\s+/).includes(t))return o;let n=Bs(o.kids,t);if(n)return n}else if(o.t==="if"){let n=Bs(o.kids,t);if(n)return n}return null}function ic(e,t,o){for(let n=0;n<e.length;n++){let r=e[n];if(r.t==="el"){if((pa(r.open)??"").split(/\s+/).includes(t))return e.splice(n,1),{el:r,chain:o};let s=ic(r.kids,t,[...o,r]);if(s)return s}else if(r.t==="if"){let s=ic(r.kids,t,o);if(s)return s}}return null}var wf=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&wf(t.kids));function vf(e,t){for(let o of e)o.t==="el"&&(wf(o.kids)?vf(o.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(ro(o.kids))?t.push(ro([o])):/\sname=(["'])entry/.test(o.open)&&t.push(ro([o])))}function da(e,t,o){for(let n of e)n.t==="slot"?o.set(n.name,t):n.t==="el"?da(n.kids,[...t,n],o):n.t==="if"&&da(n.kids,t,o)}var pa=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,y2=new Set(["a","span","strong","em","b","i","small","label"]),x2=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,k2=e=>e?.replace(x2," ").replace(/\s+/g," ").trim()||void 0;function gf(e,t){let o=t;for(let n=e.length-1;n>=0;n--){let r=k2(pa(e[n].open));if(!r)continue;let s=y2.has(e[n].tag)?"span":"div";o=`<${s} class="${r}" style="display:contents">${o}</${s}>`}return o}function bf(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),s=r?n[2].replace(r[0],""):n[2],a=r?`${o};${r[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${a}"${s}${n[3]}>`+e.slice(n.index+n[0].length)}var S2=["welcome"],C2=24,E2=e=>Math.max(1,Math.min(Vd,Math.floor(e*cn/C2)));function $2(e){let t=mi(e),o=new Map,n=new Map;for(let s of e.pieces)Ce(s)&&!s.hidden&&n.set(s.id,dn(e,s.id));let r=1;for(let s of t){if(o.has(s))continue;let a=n.get(s)?.filter(i=>t.includes(i))??[];if(a.length){o.set(s,{row:r,span:a.length});continue}o.set(s,{row:r,span:1}),r++}return o}function yf(e,t,o,n){let r=e.open.replace(/^<([a-zA-Z][\w-]*)/,a=>`${a} data-mw-canvas-root`),s=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${r}
${xf(t,o,n)}${s}
${e.close}${e.after}`}function xf(e,t,o,n={}){let r=e.pieces.filter(h=>!h.hidden),s=$2(e),a=fp(r).map(h=>{let{html:f,chain:m}=t(h),w=h.frame,v=[`grid-area: ${w.y+1} / ${w.x+1} / span ${w.h} / span ${w.w}`,`z-index: ${Ft(h)}`];h.ratio&&v.push(`aspect-ratio: ${h.ratio}`);let x=s.get(h.id);x&&v.push(`--mw-pr: ${x.row}`,`--mw-ps: ${x.span}`);let b=On(h.phone?{hide:h.phone.hide}:void 0),g=typeof h.entry=="string"?h.entry:h.entry.kind,k=S2.includes(g)?E2(w.h):0,O=k?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${k}`,"overflow: hidden","overflow-wrap: anywhere"]:[];h.who||v.push(...O);let D=["data-mw-cp",Ce(h)?"data-mw-panel":"",pp.includes(g)?"data-mw-words":"",Ao(h)?"data-mw-live":"",k?`data-mw-room="${k}"`:"",b.attrs,o?`data-mw-piece="${o}/${h.id}" data-mw-kind="${g}"`:""].filter(Boolean).join(" ");if(h.who){let F=h.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",Z=h.who==="guest"?"display: none; ":"",K=O.length?bf(f,"",O.join("; ")):f;return gf(m,`<div class="mw-cv-who ${F}" ${D} style="${Z}${v.join("; ")}">${K}</div>`)}return gf(m,bf(f,D,v.join("; ")))}),i=e.pieces.some(h=>h.who&&!h.hidden),l=i?`--mw-rows: ${as(e,"member")}; --mw-rows-g: ${as(e,"guest")}`:`--mw-rows: ${as(e)}`,c=e.cols?`; --mw-cols: ${e.cols}`:"",p=n.rows?`; grid-template-rows: ${n.rows}`:"",d=n.extra?`; ${n.extra}`:"";return`${`<div class="mw-canvas${n.cls?` ${n.cls}`:""}"${i?' data-mw-g="<!-- |g_id| -->"':""}${o?` data-mw-canvas="${o}"`:""} style="${l}${c}${p}${d}">`}
${a.join(`
`)}
</div>`}function kf(e,t,o,n,r={}){let s=p=>{let d=t[p],u=ul.includes(p),h=xf(d,o,n?`${n}/${p}`:void 0,{rows:gp(d,as(d),cn),cls:`mw-zone mw-zone-${p}`,...u&&!r[p]?{extra:`--mw-share: ${ot(d)}`}:{}}),f=r[p];return f?`${f.open.replace(/^<([a-zA-Z][\w-]*)/,w=>`${w} data-mw-zone-box${u?` style="--mw-share: ${ot(d)}"`:""}`)}
${h}
${f.close||`</${f.tag}>`}`:h},a=p=>!!t[p],i=[];e.kept.length&&i.push(e.kept.join(`
`)),a("top")&&i.push(s("top"));let l=ul.filter(a);l.length&&i.push(`<div class="mw-card-body">
${l.map(s).join(`
`)}
</div>`),a("bottom")&&i.push(s("bottom"));let c=e.open.replace(/^<([a-zA-Z][\w-]*)/,p=>`${p} data-mw-card`);return`${e.before}${c}
${i.join(`
`)}
${e.close}${e.after}`}var Sf=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${qt}), minmax(0, 1fr));
  grid-auto-rows: ${cn}px;
  min-height: calc(var(--mw-rows) * ${cn}px);
  max-width: ${ns}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

.mw-canvas[data-mw-g='2'] {
  min-height: calc(var(--mw-rows-g) * ${cn}px);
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
`;function Cf(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var Ef=`/* Mini profile on a toggle: the button and the closed state. */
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
`,$f=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var Lf=e=>e.tokens.toggle?.look==="switch",Af=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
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
`;var L2=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,A2=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,Mf=e=>[...e.includes("mw-index-categories-tabs")?[L2]:[],...e.includes("mw-index-categories-fold")?[A2]:[]];var lc=["none","botanical","celestial","deco","minimal"];function M2(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Oe=e=>Number(e.toFixed(2));function ho(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Et(e,t,o,n,r){let s=o*Math.PI/180,a=e+Math.cos(s)*n,i=t+Math.sin(s)*n,l=n*.38,c=-Math.sin(s)*l,p=Math.cos(s)*l,d=(e+a)/2,u=(t+i)/2;if(!r)return`<path fill="#000" stroke="none" d="M${Oe(e)} ${Oe(t)} Q${Oe(d+c)} ${Oe(u+p)} ${Oe(a)} ${Oe(i)} Q${Oe(d-c)} ${Oe(u-p)} ${Oe(e)} ${Oe(t)}Z"/>`;let h=-Math.sin(s)*.45,f=Math.cos(s)*.45,m=(w,v,x)=>`M${Oe(e+w)} ${Oe(t+v)} Q${Oe(d+c*x+w)} ${Oe(u+p*x+v)} ${Oe(a)} ${Oe(i)} L${Oe(e+w)} ${Oe(t+v)}Z`;return`<path fill="#000" stroke="none" d="${m(h,f,1)} ${m(-h,-f,-1)}"/>`}function ac(e,t,o){return`M${Oe(e-o)} ${Oe(t)} a${o} ${o} 0 1 0 ${Oe(o*2)} 0 a${o} ${o} 0 1 0 ${Oe(-o*2)} 0Z`}function zr(e,t,o,n,r,s=0,a=-90){let i=[];for(let c=0;c<o*2;c++){let p=c%2===0?n:r,d=(a+c*180/o)*Math.PI/180;i.push(`${Oe(e+Math.cos(d)*p)} ${Oe(t+Math.sin(d)*p)}`)}let l=`M${i.join(" L")}Z`;return s>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${ac(e,t,s)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function T2(e,t){let o=t>.6,n=1+Math.round(t*3),r=e()<.5,s=e()<.5?1:3,a='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';s===1?a+=Et(12,16,-60,9,o)+Et(12,12,-120,9,o):a+=Et(12,18,-35,8,o)+Et(12,14,-145,8,o)+Et(12,10,-90,7,o),r&&t>.3&&(a+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let i='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=n;p++){let d=p*(70/(n+1));i+=Et(100-d-10,10,-150-e()*20,8,o),i+=Et(100+d+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)i+=Et(100,12,-90,10,o)+Et(100,12,-45,9,o)+Et(100,12,-135,9,o),r&&(i+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)i+=Et(100,16,-60,12,o)+Et(100,16,-120,12,o),i+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)i+=Et(100,12,-90+p*72,8,!1);i+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${ac(100,12,3)} ${ac(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Et(6,30,-20,9,o)+Et(18,8,70,9,o),t>.4&&(c+=Et(9,18,-45,8,o)+Et(30,6,30,8,o)),{divider:ho(200,24,i),mark:ho(24,24,a),corner:ho(48,48,c)}}function R2(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+zr(19,6,4,2.6,.9):zr(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),s=2+Math.round(t*4),a='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<s;c++){let p=14+c*(62/s);a+=zr(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),a+=zr(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}a+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':zr(100,12,o,10,o>5?4.5:4);let i='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let p=c/l,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;i+=zr(d,u,4,c%2?2:3.2,.9)}return{divider:ho(200,24,a),mark:ho(24,24,r),corner:ho(48,48,i)}}function O2(e,t){let o=3+Math.round(t*4),n=e()<.6,r=(p,d,u)=>{let f="";for(let m=0;m<o;m++){let w=Math.PI-m*Math.PI/o-(m===0?0:.035),v=Math.PI-(m+1)*Math.PI/o+(m===o-1?0:.07/2);f+=`M${Oe(p)} ${Oe(d)} L${Oe(p+Math.cos(w)*u)} ${Oe(d-Math.sin(w)*u)} A${u} ${u} 0 0 1 ${Oe(p+Math.cos(v)*u)} ${Oe(d-Math.sin(v)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},s=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,a=n?r(12,20,10):s(12,12,10),i='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';i+=n?r(100,18,10):s(100,12,10),t>.5&&(i+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let p=0;p<l;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:ho(200,24,i),mark:ho(24,24,a),corner:ho(48,48,c)}}function _2(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(i,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${i}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${i},${l-c*1.4} ${i+c*1.4},${l} ${i},${l+c*1.4} ${i-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${i-c} ${l-c*2} H${i-c*2} V${l+c*2} H${i-c} M${i+c} ${l-c*2} H${i+c*2} V${l+c*2} H${i+c}"/>`,r=n(12,12,4),s='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(s+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(s+=n(94,12,1)+n(106,12,1));let a='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(a+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:ho(200,24,s),mark:ho(24,24,r),corner:ho(48,48,a)}}function Tf(e){let t=e.family;if(!lc.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=M2(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),r=t==="botanical"?T2(o,n):t==="celestial"?R2(o,n):t==="deco"?O2(o,n):_2(o,n);return{...r,corner:P2(r.corner)}}function P2(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${Oe(Number(o)*1.9)}"`)}var I2=["forums","posts","profile","topics","members","stats"];function Fr(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=z2(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...I2]:[]}}function Rf(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function z2(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var F2=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Of(e,t){return F2.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function ua(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function N2(e,t,o){let n=t.modifiers??{};for(let s of Object.keys(o))if(!(s in n))throw new Error(`${t.id} has no option "${s}"`);let r=t.bodyClass?[t.bodyClass]:[];for(let[s,a]of Object.entries(n)){let i=o[s]??a.default;if(!a.values.includes(i))throw new Error(`${t.id} option "${s}" must be one of ${a.values.join(", ")}, not ${String(i)}`);r.push(`mw-${e.toLowerCase()}-${s}-${String(i)}`)}return r}function B2(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var D2=["above","under","left","right","footer"];function H2(e){let t=Object.fromEntries(D2.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,s)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(s)||(t[`zone-${r}`]+=s),"")),...t}}function _f(e,t,o,n=!1){let r=(v,x)=>n?v.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(b,g,k)=>`<${g} data-mw-container="${x}"${/\sdata-mw-el=/.test(k)?"":` data-mw-el="page.${x.replace(":","-")}@0"`}${k}>`):v,s={},a=v=>n&&!v.includes("data-mw-piece")?v.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):v,i=o.header.replace(ld,(v,x,b)=>(s[x]=es(r(a(b),x),x),"")),l={...o,header:i,navigation:r(o.navigation,"navigation"),crumbs:r(o.crumbs,"crumbs")},c=H2(l.header),p=v=>`      <div id="logo"${n?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${v}
      </div>`,d=e.layout?.page;if(!d)return{...c,...B2(e,t,l.navigation),logo:p(c.header),crumbs:l.crumbs};let u=rd(t.modifiers),h={...s,header:es(p(c.header),"header"),navigation:es(l.navigation,"navigation"),crumbs:es(l.crumbs,"crumbs")},f=v=>v.map(x=>h[x]??"").join(`
`),m={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},w=[...d.regions.top];u==="side"?m.navigation=h.navigation:w[0]==="navigation"&&(m.navigation=h[w.shift()]),m.logo=f(w),m.crumbs=f(d.regions.under);for(let v of["left","right"]){let x=d.regions[v].filter(O=>!(O==="navigation"&&u==="side"));if(!x.length)continue;let b=`zone-${v}`,g=`<aside class="mwz mwz-side mwz-${v}" aria-label="${v==="left"?"Left":"Right"} side">`,k=m[b]&&/<aside\b[^>]*>/.exec(m[b]);m[b]=k?m[b].replace(k[0],`${k[0]}${f(x)}`):`${g}${f(x)}</aside>`}return d.regions.bottom.length&&(m["zone-footer"]=`${f(d.regions.bottom)}${m["zone-footer"]}`),m}function V2(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=(e.tokens.themes.extra??[]).map((r,s)=>({id:`x${s+1}`,name:r.name,base:r.base})),n=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...o.length?{extras:o,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(n).slice(1,-1).replace(/</g,"\\u003c")}function j2(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((n,r)=>[`x${r+1}`,n.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function W2(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function U2(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let o=e.tokens.themes,r=o.light&&o.dark||o.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+xn(t.textSizeJs,e,{"size-spot":r}).trim()}function Pf(e,t,o){let n=[],r=et.flatMap(x=>N2(x,t[x].manifest,e.parts[x].modifiers));for(let x of et)r.push(`mw-part-${x}-${e.parts[x].part.split(".").pop()}`);let s=e.tokens.forumImages,a=s.style==="auto"?t.index.manifest.forumImageDefault??"banner":s.style,i={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=s.place==="auto"||!s.place?t.index.manifest.forumImagePlace??"auto":s.place,c=l==="left"||l==="right"||l==="alternate",p=s.shape==="auto"?c&&a!=="thumbnail"?"landscape":i[a]:s.shape;r.push(`mw-forumimg-${a}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${s.focus}`,`mw-forumimg-place-${l}`);let d=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(x=>x.pieces.some(b=>!b.hidden&&(typeof b.entry=="string"?b.entry:b.id)==="divider")),h=Tf(u&&d.amount<=0&&!d.places?{...d,places:Fr(d)}:d);h&&r.push(`mw-ornament-${d.family}`,...Rf(Fr(d)));for(let[x,b]of Object.entries(h??{})){let g=Of(x,b);g&&n.push({check:"ornament",message:g})}let f=h?`:root {
  --orn-divider: ${ua(h.divider)};
  --orn-mark: ${ua(h.mark)};
  --orn-corner: ${ua(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,m=e.tokens.themes,w={"theme-init":o.themeInit.trim()+j2(e)+W2(e),"fonts-href":ff(e),"body-class":r.join(" "),"theme-toggle":m.light&&m.dark||m.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":xn(o.baseJs,e,{"default-theme":m.defaultTheme,"toggle-config":V2(e)}).trim()+U2(e,o),"native-script":o.nativeJs.trim()};return{css:[hf(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,f+o.css.ornament,...et.map(x=>t[x].css),...e.layout?.page?[id(e.layout.page)]:[],...lp(e)?[ap]:[],...Cf(e)?[Sf]:[],...$f(r)?[Ef]:[],...Lf(e)?[Af]:[],...Mf(r)].join(`
`),bodyClasses:r,raw:w,issues:n}}function ha(e,t){let o=e.section==="header"?An(t):[];if(!o.length)return e;let n=Object.fromEntries(o.map(r=>[ln(r),{...ei,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...n}}}var Hs=e=>`<mw-elp a="${e}"></mw-elp>`,G2=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),Z2=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),q2=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function zf(e){let t=e?.boxes??{},o=Object.entries(e?.canvases??{}).map(([n,r])=>[`canvas:${n}`,{pieces:r.pieces.filter(s=>Ee(s.id)).map(s=>({id:s.id,entry:"el",...s.hidden?{hidden:!0}:{}}))}]).filter(([,n])=>n.pieces.length);return o.length?{...t,...Object.fromEntries(o)}:t}function X2(e){let t=new Set;for(let o of Object.values(e))for(let n of o.pieces)Ee(n.id)&&t.add(n.id.slice(3));return t}var K2=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,cc=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function dc(e,t,o,n,r,s,a){let i=l=>{let c=n.length;for(;c>0&&n[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let d=cc(l.open,"a");d&&a.set(d,{tree:e,node:l,chain:o,siblings:t,tpl:r,tplStart:i(r)});continue}let c=cc(l.open,"data-mw-el"),p=K2(c,r);c&&!s.has(c)&&s.set(c,{tree:e,node:l,chain:o,siblings:t,tpl:p,tplStart:i(p)}),dc(e,l.kids,[...o,l],[...n,p],p,s,a)}else l.t==="if"&&dc(e,l.kids,[...o,l],[...n,r],r,s,a)}function Y2(e,t,o){if(!t&&!o)return e;let n=/^<([a-zA-Z][\w:-]*)/.exec(e),r=e.slice(n[0].length);if(o){let s=/\sstyle="([^"]*)"/.exec(r);s?r=r.replace(s[0],` style="${o};${s[1]}"`):t=`${t} style="${o}"`.trim()}return`<${n[1]}${t?` ${t}`:""}${r}`}function J2(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),o=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:o}}function If(e,t,o,n){let r=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(r=0;r<e.chain.length&&r<t.chain.length&&e.chain[r]===t.chain[r];)r++;let s={...e.node,open:Y2(e.node.open,o,n)},a=G2.has(e.node.tag)?"span":"div";for(let i=e.chain.length-1;i>=r;i--){let l=e.chain[i];if(l.t==="if")s={t:"if",open:l.open,close:l.close,kids:[s]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(s={t:"el",tag:a,open:`<${a} class="${c}" style="display:contents">`,close:`</${a}>`,kids:[s],addr:null,locked:null})}}return s}function Ff(e,t){for(let o=e.length-1;o>=0;o--){let n=e[o];n.t!=="el"&&n.t!=="if"||(Ff(n.kids,t),n.t==="if"&&t.has(n)&&n.kids.every(r=>r.t==="text"&&!r.raw.trim())&&e.splice(o,1))}}var Q2=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function pc(e,t){let o=X2(t),n=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!o.size&&!n.length)return e;let r={},s=new Map,a=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(r[p]=nn(d,p),dc(p,r[p],[],[],"",s,a));if(!Object.keys(r).length)return e;for(let p of o){let d=s.get(p);if(!d)continue;let u=[a.get(p),...n.filter(([,h])=>h.pieces.some(f=>f.id===`el:${p}`)).map(([h])=>s.get(h.slice(3)))];for(let h of u)if(h&&(h.node===d.node||h.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let i=[];for(let[p,d]of n){let u=s.get(p.slice(3));if(!u)continue;let h=d.pieces.filter(v=>!v.hidden&&Ee(v.id)&&s.has(v.id.slice(3)));if(h.length&&(u.node.locked||Z2.has(u.node.tag)||q2.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let f={t:"raw",raw:""},m=u.node.kids.findIndex(v=>v.t==="el"&&d.pieces.some(x=>x.id===`el:${cc(v.open,"data-mw-el")}`));u.node.kids.splice(m>=0?m:u.node.kids.length,0,f);let w={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};i.push({into:u.node.kids,at:f,node:()=>eb(d,h,(v,x,b)=>If(s.get(v.id.slice(3)),w,x,b))})}for(let[p,d]of a){let u=s.get(p),{attrs:h,style:f}=J2(d.node.open);i.push({into:d.siblings,at:d.node,node:()=>u?If(u,d,h,f):{t:"text",raw:""}})}let l=new Set;for(let p of o){let d=s.get(p);if(d){Q2(d);for(let u of d.chain)u.t==="if"&&l.add(u)}}for(let p of Object.values(r))Ff(p,l);for(let p of i){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(r))c[p]=ro(d);return c}function eb(e,t,o){let n=()=>({t:"text",raw:`
`}),r=l=>l.flatMap((c,p)=>p?[n(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:r(t.map(l=>{let{attrs:c,style:p}=On(l.phone);return o(l,c,p)}))};let s=t.map(l=>l.cell).filter(Boolean),a={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,is(s)),fill:!1,gapX:e.grid.gapX,...di(e.grid),cells:s},i=t.map(l=>{let{attrs:c,style:p}=ui(l);return o(l,c,p)});return{t:"el",tag:"div",open:hi(a,void 0,!0),close:"</div>",kids:[n(),...r(i),n()],addr:null,locked:null}}function Nf(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{}}}var Bf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),Df=e=>typeof e=="string"?e:e.kind;function tb(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function Wf(e,t,o,n,r){let s=(i,l)=>{let c=o(i);e.template==="wrapper"&&(c=ec(c,Df(i.entry))),l&&(c=l(c));let p=r??n;return p&&(c=tb(c,`data-mw-piece="${p}/${i.id}" data-mw-kind="${Df(i.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!n)return"";let i=t.grid,l=e.grid??Tn,c=t.pieces.map(u=>u.cell),p={cols:i.cols,rows:Math.max(i.rows??1,is(c)),fill:!!l.fill&&!!e.grid,gapX:i.gapX,...di(i),cells:c},d=t.pieces.map(u=>s(u,h=>{let{attrs:f,style:m}=ui(u);return Hf(h,f,m)}));return Bf(e,[`${hi(p,n,!e.grid)}
${d.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let a=t.pieces.map(i=>s(i,l=>{let{attrs:c,style:p}=On(i.phone);return c?Hf(l,c,p):l}));return Bf(e,n&&a.length?[`<!--mw-slot ${n}-->`,...a,"<!--/mw-slot-->"]:a)}function Hf(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),s=r?n[2].replace(r[0],""):n[2],a=r?o?`${o};${r[1]}`:r[1]:o;return e.slice(0,n.index)+`<${n[1]} ${t}${a?` style="${a}"`:""}${s}${n[3]}>`+e.slice(n.index+n[0].length)}var Uf=/\{\{label:(\w+)\|([^}]*)\}\}/g,ob=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function uc(e){return[...e.matchAll(Uf)].map(t=>({role:t[1],label:t[2]}))}function Vs(e,t,o){let n=new Set(t.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${e} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!lo(r))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(r=>o.hide?.includes(r.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function hc(e,t){let o=new Set(t?.hide??[]);return e.replace(ob,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(Uf,(n,r,s)=>t?.labels?.[r]!==void 0?yn(t.labels[r]):s)}function Vf(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,s)=>o.has(r)?"":s).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,s)=>t?.labels?.[r]!==void 0?yn(t.labels[r]):s)}var Nr=e=>typeof e=="string"?e:e.kind,fc=e=>mo.includes(e),nb={fact:"fact",link:"link"},Gf=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function rb(e,t){let o=Nr(t);return Gf(t)?nb[o]:e.blocks[o]}var tr=(e,t)=>t.block??rb(e,t.entry),jf=e=>e.block?`b:${e.block}`:Gf(e.entry)?`${Nr(e.entry)}-styled`:Nr(e.entry);function js(e,t,o){let n=wo.exec(o)?.[2];return n?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${n}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(r,s,a)=>`${s}="${a}-${n}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(r,s,a)=>`${s}="${a.split(/\s+/).map(i=>`${i}-${n}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(r,s,a)=>`${s}="#${a}-${n}"`):e}function mc(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!hr(e.text))throw new Error("Bad words for a text piece");return}if(!lo(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=Od))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!ur(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?Td:Rd;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function Ws(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,s)=>{let a=r??s;if(t.kind==="text"){if(a==="text")return yn(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${a}}} does not fit a text piece`)}if(a==="label")return yn(t.label);if(a==="style")return t.style?` mwb-s-${t.style}`:"";if(a==="href"&&t.kind==="link")return yn(t.href);if(a==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${a}}} does not fit a ${t.kind}`)})}var sb=/\{\{slot:([\w-]+)\}\}/g;function fa(e,t){let o=e.slots??{};for(let r of Object.keys(t.slots??{}))if(!(r in o))throw new Error(`${e.id} has no slot "${r}"`);let n={};for(let[r,s]of Object.entries(o)){let a=t.slots?.[r]??Ro(Nf(s));if(a.pieces.length>zt)throw new Error(`${e.id} slot "${r}" holds more than ${zt} pieces`);let i=new Set;for(let l of a.pieces){let c=Nr(l.entry);if(Ee(l.id)){if(i.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);i.add(l.id);continue}if(!(c in Zt))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!s.blocks[c])throw new Error(`${e.id} slot "${r}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(fc(c)){mc(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(i.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);i.add(l.id)}if(a.grid){for(let l of a.pieces)if(!l.cell)throw new Error(`${e.id} slot "${r}": "${l.id}" has no cell`)}n[r]=a}return n}function ib(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function Zf(e,t,o,n,r,s=!1){if((o.card&&t===o.card.template?o.card:void 0)&&n.zones)return qf(e,o,n.zones,s,(v,x)=>{let b=tr(x,v),g=js(r(b),b,v.id);return typeof v.entry!="string"?Ws(g,v.entry,k=>`<!-- |field_${k}| -->`):(v.settings&&Vs(`${o.id} card ${v.entry}`,uc(g),v.settings),hc(g,v.settings))});let i=t==="wrapper"&&!!n.canvas;i&&(e=ab(e,o,n.canvas,r,s));let l=fa(o,n),c=s&&!i&&t==="wrapper"&&ii(o.section,o.id)&&Object.keys(o.slots??{}).length>0,p=v=>c&&!/^box-/.test(v)&&!o.slots?.[v]?.list,d=`${o.section}/main`,u="";if(c){let{chains:v,openers:x,open:b}=Ds(e,o.id,[],o.openers,o.canvasRoot);u=b;for(let[g,k]of x)e.includes(k.open)&&(e=e.replace(k.open,k.open.replace(/^<[a-zA-Z][\w-]*/,O=>`${O} data-mw-piece="${d}/${g}" data-mw-kind="${g}"`)));for(let g of Object.keys(o.slots??{})){let k=cl.includes(g)?v.get(g)?.at(-1):void 0;k&&e.includes(k.open)&&(e=e.replace(k.open,k.open.replace(/^<[a-zA-Z][\w-]*/,O=>`${O} data-mw-piece="${d}/${g}" data-mw-kind="${g}"`)))}}let h=e,f=new Set;for(;/\{\{slot:/.test(h);)if(h=h.replace(sb,(v,x)=>{if(f.has(x)&&t!=="wrapper")throw new Error(`${o.id} slot "${x}" shows twice`);return f.add(x),w(x)}),f.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);if(!c)return h;let m=v=>v.replace(/^<([a-zA-Z][\w-]*)/,x=>`${x} data-mw-canvas="${d}" data-mw-canvas-pre`);return u&&h.includes(u)?h.replace(u,m(u)):h.replace(/<([a-zA-Z][\w-]*)/,v=>m(v));function w(v){let x=ib(o,v,t);return Wf(x,l[v],b=>{if(Ee(b.id))return Hs(b.id.slice(3));let g=tr(x,b),k=js(r(g),g,b.id);return typeof b.entry!="string"?Ws(k,b.entry,O=>`<!-- |field_${O}| -->`):(b.settings&&Vs(`${o.id} slot "${v}" ${b.entry}`,uc(k),b.settings),hc(k,b.settings))},s&&!p(v)?`${o.section}/${v}`:void 0,p(v)?d:void 0)}}function ab(e,t,o,n,r){let s=t.slots??{},a=[];for(let[u,h]of Object.entries(s))for(let f of Object.values(h.blocks)){let m=n(f),w=/\{\{slot:([\w-]+)\}\}/.exec(m);w&&a.push({slot:u,holds:w[1],html:m})}let i=Ds(e,t.id,a,t.openers,t.canvasRoot),l=u=>Object.keys(s).find(h=>s[h].default.includes(u))??Object.keys(s).find(h=>!!s[h].blocks[u]),c=new Set,p=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),d(u)},d=u=>{let h=Nr(u.entry),f=i.openers.get(u.id);if(f&&h===u.id)return{html:f.html,chain:f.chain};if(h===u.id&&s[u.id]&&i.chains.get(u.id)?.length){let g=i.chains.get(u.id),k=g[g.length-1];return{html:`${k.open}${k.close||`</${k.tag}>`}`,chain:g.slice(0,-1)}}if(Ee(u.id))return{html:Hs(u.id.slice(3)),chain:[]};if(!(h in Zt))throw new Error(`Unknown piece "${h}"`);let m=u.block?Object.keys(s)[0]:l(h),w=m?s[m]:void 0;if(!m||!w||!u.block&&!w.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let x=tr(w,u),b=js(n(x),x,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(g,k)=>s[k]?.list?g:"");if(fc(h))mc(u.entry),b=Ws(b,u.entry,g=>`<!-- |field_${g}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&Vs(`${t.id} canvas ${u.entry}`,uc(b),u.settings),b=hc(b,u.settings)}return{html:ec(b,h),chain:i.chains.get(m)??[]}};return t.phoneMenu&&(i.after=lb(i.after,t,o,u=>d(u).html)),yf(i,o,p,r?`${t.section}/main`:void 0)}function qf(e,t,o,n,r){let s=t.card,a=Object.fromEntries(Object.entries(t.slots??{}).filter(([,u])=>u.template===s.template)),i=Ds(e,t.id,[],s.openers),l=u=>Object.keys(a).find(h=>a[h].default.includes(u))??Object.keys(a).find(h=>!!a[h].blocks[u]),c=new Set,p=u=>{if(c.has(u.id))throw new Error(`${t.id} card holds "${u.id}" twice`);c.add(u.id);let h=Nr(u.entry),f=i.openers.get(u.id);if(f&&h===u.id)return{html:f.html,chain:f.chain};if(Ee(u.id))return{html:Hs(u.id.slice(3)),chain:[]};if(!(h in Zt))throw new Error(`Unknown piece "${h}"`);let m=u.block?Object.keys(a)[0]:l(h),w=m?a[m]:void 0;if(!m||!w||!u.block&&!w.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);if(fc(h))mc(u.entry);else if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);return{html:r(u,w,m),chain:i.chains.get(m)??[]}};for(let[u]of Object.entries(s.openers))if(u==="post"&&!Object.values(o).some(h=>h?.pieces.some(f=>f.id==="post"&&!f.hidden)))throw new Error(`${t.id}: the post text must stay on the card`);let d=Object.fromEntries(Object.entries(s.zones).flatMap(([u,h])=>{let f=Bs(i.kids,h);return f?[[u,f]]:[]}));return kf(i,o,p,n?t.section:void 0,d)}function lb(e,t,o,n){let r=t.phoneMenu,s=nn(e,`${t.id} phone menu`),a=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(r.list))return h;let f=a(h.kids);if(f)return f}return null},i=a(s);if(!i)throw new Error(`${t.id}: no phone menu .${r.list}`);let l=new Map(o.pieces.map(u=>[u.id,u])),c=[];for(let u of mi(o)){let h=l.get(u);if(h.phone?.hide||Ce(h)||Ee(h.id))continue;let f=n(h).trim();!/^<a\b/.test(f)&&!/data-mw-switcher/.test(f)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${f}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${f}</div>`:f)}let p=0,d=[];for(let u of i.kids)u.t==="el"&&p>=r.keep||(u.t==="el"&&p++,d.push(u));return d.push({t:"raw",raw:`<div class="${r.section}">
${c.join(`
`)}
</div>
`}),i.kids=d,i.open=i.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),ro(s)}function gc(e,t,o,n=!1,r=()=>{}){if(!e.includes("<mw-slotset"))return e;let s=fa(t,o),a=t.card;if(a&&o.zones){let l=Object.entries(t.slots??{}).filter(([,c])=>c.template===a.template).map(([c])=>c);if(l.some(c=>e.includes(`<mw-slotset n="${c}">`))){let c=new Map,p=[],d=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(h,f,m)=>l.includes(f)?(c.set(f,m),`{{slot:${f}}}`):(p.push(h),`<mw-hold i="${p.length-1}"></mw-hold>`)),u=qf(d,t,o.zones,n,(h,f,m)=>{let w=c.get(m)??"",v=new Map;for(let D of w.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))v.set(D[1],D[2]);let x=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(w)?.[1],b=x?JSON.parse(x):{},g=h,k=tr(f,g),O=js(v.get(jf(g))??(h.block?r(h.block):void 0)??"",k,h.id);return typeof h.entry!="string"?Ws(O,h.entry,D=>b[D]??""):(h.settings&&Vs(`${t.id} card ${h.entry}`,[...O.matchAll(/<mw-f k="(\w+)">/g)].map(D=>({role:D[1],label:""})),h.settings),Vf(O,h.settings))});return gc(u.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(h,f)=>p[Number(f)]),{...t,card:void 0},o,n,r)}}let i=new Map;return n&&a&&!o.zones&&gi(t.id)&&(e=cb(e,t,i)),e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(l,c,p)=>{let d=new Map;for(let w of p.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))d.set(w[1],w[2]);let u=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(p)?.[1],h=u?JSON.parse(u):{},f=s[c];if(!f)throw new Error(`${t.id} has no slot "${c}"`);let m=t.slots[c];return Wf(m,f,w=>{if(Ee(w.id))return Hs(w.id.slice(3));let v=tr(m,w),x=js(d.get(jf(w))??(w.block?r(w.block):void 0)??"",v,w.id);return typeof w.entry!="string"?Ws(x,w.entry,b=>h[b]??""):(w.settings&&Vs(`${t.id} slot "${c}" ${w.entry}`,[...x.matchAll(/<mw-f k="(\w+)">/g)].map(b=>({role:b[1],label:""})),w.settings),Vf(x,w.settings))},n&&!i.has(c)?`${t.section}/${c}`:void 0,i.has(c)?`${t.section}/${i.get(c)}`:void 0)})}function cb(e,t,o){let n=t.card,r=Object.entries(t.slots??{}).filter(([,h])=>h.template===n.template).map(([h])=>h);if(!r.some(h=>e.includes(`<mw-slotset n="${h}">`)))return e;let s=[],a=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(h,f)=>(s.push(h),r.includes(f)?`{{slot:${f}}}<mw-hold i="${s.length-1}"></mw-hold>`:`<mw-hold i="${s.length-1}"></mw-hold>`)),i=Ds(a,t.id,[],n.openers),l=new Map(Object.entries(n.zones).map(([h,f])=>[f,h])),c=h=>{for(let f=h.length-1;f>=0;f--)for(let m of(/\sclass=(["'])([\s\S]*?)\1/.exec(h[f].open)?.[2]??"").split(/\s+/))if(l.has(m))return l.get(m)},p=new Map,d=(h,f)=>p.set(h,[...p.get(h)??[],f]);for(let h of r){let f=c(i.chains.get(h)??[]);f&&o.set(h,f)}for(let[h,f]of i.openers){let m=nn(f.html,t.id)[0],w=c([...f.chain,...m&&m.t==="el"?[m]:[]]);w&&d(f.open,`data-mw-piece="${t.section}/${w}/${h}" data-mw-kind="${h}"`)}for(let[h,f]of Object.entries(n.zones)){let m=Bs(nn(a,t.id),f);m&&d(m.open,`data-mw-canvas="${t.section}/${h}" data-mw-canvas-pre`)}let u=a;for(let[h,f]of p)u=u.replace(h,h.replace(/^<[a-zA-Z][\w-]*/,m=>`${m} ${f.join(" ")}`));return u.replace(/\{\{slot:[\w-]+\}\}/g,"").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(h,f)=>s[Number(f)])}function Xf(e,t,o,n){if(!e.slots)return t;let r=fa(e,o),s=new Set;for(let[i,l]of Object.entries(r))for(let c of l.pieces)Ee(c.id)||s.add(tr(e.slots[i],c));for(let i of o.canvas?.pieces??[])i.block&&!i.hidden&&/^[\w-]+$/.test(i.block)&&s.add(i.block);let a=[...s].sort().map(n).filter(i=>i.trim());return a.length?[t,...a].join(`
`):t}function Kf(e,t,o){let n={...e.fields};if(!e.slots)return n;let r=fa(e,t);for(let[s,a]of Object.entries(r))for(let i of a.pieces){if(Ee(i.id))continue;let l=i.entry,c=typeof l=="string"?i.settings:void 0;for(let[p,d]of Object.entries(o(tr(e.slots[s],i))??{}))c?.hide?.includes(p)||(n[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function Yf(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var Jf=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Qf(e){let t=Mn[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function db(e,t){let o=Mn[e],n=Jf(t?.words?.trim()||o.label),r=t?.emoji?.trim(),s=t&&r&&ni(r)?t.show:"words";if(s==="words"&&n===o.label)return Qf(e);let a=o.size==="large"?"div":"span",i=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",s==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=s==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Jf(r)}</span>`,c=s==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:s==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${a} class='${i}' data-mw-btn='${e}'>${l}${c}</${a}>`}function em(e,t){if(!t)return e;for(let o of oi){let n=db(o,t[o]),r=Qf(o);n!==r&&(e=pb(e,r,n))}return e}function pb(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var ub=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function tm(e,t){return t==="all"?e:e.replace(ub,(o,n)=>t.has(n)?o:"")}function om(e,t,o,n={}){let r={};for(let x of et){let b=e.parts[x].part,g=t.parts[b];if(!g)throw new Error(`Preview data for ${b} is not loaded`);if(g.manifest.section!==x)throw new Error(`${b} is a ${g.manifest.section} part, not ${x}`);r[x]=g}let s=e.layout?.page,a=ad(s);a&&(r.header={...r.header,manifest:ha(r.header.manifest,s)});let i=Object.fromEntries(et.map(x=>{let b=r[x];return[x,{manifest:b.manifest,css:Xf(b.manifest,b.css,vr(e,x),g=>b.blocks[g]?.css??t.blocks?.[g]?.css??"")}]})),l=Pf(e,i,{...t.base,wrapper:""}),c=x=>r[x].pages[o],p={...t.page.cores,"core-CSS":`<style>
${l.css}
</style>`};if(n.markPieces){let x=b=>`<mw-mark data-k="${b}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${x("ad")}${p["core-BOARD_HEADER"]??""}${x("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${x("cr")}${p["core-COPYRIGHT"]}${x("crend")}`)}let d=zf(e.layout),u={};for(let x of["header","navigation"]){let b=et.find(D=>r[D].manifest.slot===x),g=b?c(b)?.wrapper:void 0,k=g!==void 0&&b==="header"?g+a:g;if(!b||!k)continue;let O=r[b];u[x]=Zf(k,"wrapper",O.manifest,vr(e,b),D=>t.page.blocks?.[D]??O.blocks[D]?.html??t.blocks?.[D]?.html??"",n.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=pc(u,d),f=x=>h[x]!==void 0?xn(h[x],e,p):"",m=et.map(x=>{let b=c(x)?.crumbs;return b?xn(b,e,p):""}).join(""),w=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(x,b,g)=>{let k=c(b),O=k?.regions[Number(g)];if(O===void 0)throw new Error(`${r[b].manifest.id} has no region ${g} on the ${o} page`);let D=b,F=gc(O,r[D].manifest,vr(e,D),n.markPieces,Z=>t.blocks?.[Z]?.html);return xn(pc({r:F},d).r,e,k.values)}),v=xn(t.page.shell,e,{...l.raw,...p,"core-BOARD":w,..._f(e,r.navigation.manifest,{header:f("header"),navigation:f("navigation"),crumbs:m},n.markPieces),"license-comment":""});return v=tm(v,n.inspect?"all":af(e)),e.tokens.menuIcons||(v=Qh(v)),v=em(v,e.tokens.buttons),n.theme&&(v=v.replace("<html",`<html data-theme="${n.theme}"${n.extra?` data-mw-theme="x${n.extra}"`:""}`)),{html:v,issues:l.issues}}var nm="A-Za-z0-9_-",bc=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,ma=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function rm(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function sm(e,t=Math.random){let o=new Set;for(let u of e.matchAll(bc))for(let h of u[3].split(/\s+/))h&&o.add(h);let n=new Set,r=[];for(let u of e.matchAll(ma)){rm(u[2],h=>(n.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(h[1])}let s=e.replace(ma,"").replace(bc," "),a=u=>new RegExp(`(^|[^${nm}])${u.replace(/[-]/g,"\\-")}($|[^${nm}])`).test(s),i={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(f=>u.includes(f))||a(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(u,h),i[h]=u}let p=u=>l.get(u)??u;return{html:e.replace(bc,(u,h,f,m)=>`${h}${f}${m.split(/(\s+)/).map(p).join("")}${f}`).replace(ma,(u,h,f,m)=>h+rm(f,p)+m),map:i}}function im(e){return e.replace(ma,(t,o,n,r)=>{let s=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,a=>a.startsWith("/*")?"":a);return o+s.replace(/\n\s*\n+/g,`
`).trim()+r})}var Us=class extends Error{},Te=e=>{throw new Us(e)},or=e=>fi(e?.slot),$t=e=>e==="navigation"?"menu bar":e==="header"?"header":e==="postRow"?"post":"card",hb=19,fb=.25,mb=4,gb=e=>Dd(ot(e))/ot(e);function Co(e,t,o=St){let n=o===St?"wrapper":e.parts[t]?.card;return Object.entries(e.parts[t]?.slots??{}).filter(([r,s])=>s.template===n&&!/^box-/.test(r)&&!s.list)}function Ho(e,t,o){return Ce(o)&&e.parts[t]?.slots[o.id]?"panel":e.parts[t]?.openers?.includes(o.id)&&(typeof o.entry=="string"?o.entry:o.entry.kind)===o.id?"menu":null}var bb=(e,t,o=St)=>o===St?Object.entries(e.parts[t]?.slots??{}).filter(([n,r])=>r.template==="wrapper"&&!/^box-/.test(n)):Co(e,t,o);function cm(e,t,o,n,r=St){let s=e.parts[t]?.part;if(!s)return Te("There is no part here");let a=`${s}/${r}`,i=e.layout?.canvases?.[a];!i&&r!==St&&bi(e.layout?.canvases,s).length&&Te(`The ${$t(t)} has no ${cs[r]?.toLowerCase()??"such zone"}`);let l=i??(r===St?vb(e,t,s,a,o,n):wb(e,t,s,r,o,n));return{key:a,part:s,section:t,zone:r,canvas:structuredClone(l)}}var Pt=(e,t,o,n)=>cm(e,t.section,o,n,t.slot);function wb(e,t,o,n,r,s){let a=bo.filter(p=>r.canvases?.[`${o}/${p}`]);if(!a.length||!r.parts[o]?.card)return Te(`This ${$t(t)} can't be placed freely yet`);if(!a.includes(n))return Te(`The ${$t(t)} has no such zone`);let i=Object.fromEntries(a.map(p=>[p,structuredClone(r.canvases[`${o}/${p}`])]));for(let p of s?.cells??[]){let d=i[n],u=d.pieces.find(f=>f.id===p.id),h=Ct({x:p.cell.c-1,y:p.cell.r-1,w:p.cell.w,h:p.cell.h},ot(d));u&&(u.frame={...h,...Ao(u)?{h:u.frame.h}:{}})}let l=p=>a.find(d=>i[d].pieces.some(u=>u.id===p)),c=Object.fromEntries(a.map(p=>[p,[]]));for(let[p,d]of Co(r,o,n)){let u=eo(e,t,d,p).pieces,h=u.map(f=>l(f.id)).find(Boolean)??d.default.map(l).find(Boolean)??a[0];for(let f of u){if(Ee(f.id)||a.some(x=>c[x].some(b=>b.id===f.id)))continue;let m=l(f.id)??h,w=i[m].pieces.find(x=>x.id===f.id),v=Math.max(0,...i[m].pieces.map(x=>Xt(x.frame)),...c[m].map(x=>Xt(x.frame)));c[m].push({id:f.id,entry:structuredClone(f.entry),frame:w?{...w.frame}:Ct({x:0,y:v,w:12,h:4},ot(i[m])),...w?.ratio?{ratio:w.ratio}:{},...f.block?{block:f.block}:{},...f.settings?{settings:structuredClone(f.settings)}:{},...f.hidden?{hidden:!0}:{},...f.phone?{phone:{...f.phone}}:{},...f.layer?{layer:f.layer}:{}})}}for(let p of a)for(let d of i[p].pieces)Ho(r,o,d)&&!c[p].some(u=>u.id===d.id)&&c[p].push(structuredClone(d));for(let[p]of Co(r,o,n))delete e.layout?.boxes[Nt(o,p)];e.layout??={boxes:{}},e.layout.canvases??={};for(let p of a)p!==n&&(e.layout.canvases[`${o}/${p}`]={pieces:c[p],...i[p].cols?{cols:i[p].cols}:{}});return{pieces:c[n],...i[n].cols?{cols:i[n].cols}:{}}}function vb(e,t,o,n,r,s){let a=r.canvases?.[n];if(!a)return Te(`This ${$t(t)} can't be placed freely yet`);let i=structuredClone(a);for(let d of s?.cells??[]){let u=i.pieces.find(f=>f.id===d.id),h=Ct({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},ot(i));u?u.frame=h:i.pieces.push({id:d.id,entry:d.id,frame:h})}let l=new Map(i.pieces.map(d=>[d.id,d])),c=[],p=Math.max(0,...i.pieces.map(d=>Xt(d.frame)));for(let[d,u]of Co(r,o))for(let h of eo(e,t,u,d).pieces){if(Ee(h.id)||c.some(w=>w.id===h.id))continue;let f=l.get(h.id),m=f?{...f.frame}:{x:0,y:p,w:12,h:4};f||(p+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:m,...f?.ratio?{ratio:f.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:f?.who?{who:f.who}:{}})}for(let d of i.pieces)Ho(r,o,d)&&!c.some(u=>u.id===d.id)&&c.push(structuredClone(d));for(let[d]of Co(r,o))delete e.layout?.boxes[Nt(o,d)];return{pieces:c,...i.cols?{cols:i.cols}:{}}}function am(e,t,o){let n=e.layout?.canvases?.[t];n&&(n.pieces=n.pieces.filter(r=>r.id!==o))}function gt(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function Qt(e,t){return e.canvas.pieces.find(o=>o.id===t)??Te("That piece is gone")}function yb(e,t,o,n=St){if(Ho(e,t,o))return null;let r=bb(e,t,n).map(([,s])=>ps(e,s,o));return r.includes(null)?null:r[0]??"does not take it"}var vc=(e,t,o)=>e.ratio?Math.max(1,Math.round(t*gb(o)/e.ratio/cn)):void 0;function lm(e,t,o,n){let r=Qt(e,t),s=Ce(r)?dn(e.canvas,t):[],a=r.frame;r.frame=Ct({...a,x:o,y:n},ot(e.canvas)),s.length||(r.frame=hl(e.canvas,r.id,r.frame,Ao(r)).frame);let i=r.frame.x-a.x,l=r.frame.y-a.y;for(let p of s){let d=Qt(e,p);d.frame=Ct({...d.frame,x:d.frame.x+i,y:d.frame.y+l},ot(e.canvas))}let c=e.canvas.pieces.filter(p=>p!==r&&!p.hidden&&!s.includes(p.id)&&Ce(p)===Ce(r)&&Xo(p,r)&&ba(p.frame,r.frame)).map(Ft);c.length&&Math.max(...c)>=Ft(r)&&(r.layer=ls(r,Math.max(...c)+1),(r.layer===0||Ce(r)&&r.layer===-1)&&delete r.layer)}var dm=e=>new Set(e.canvas.pieces.map(t=>t.id));function ga(e,t){let o=dm(e);if(Ne(t)){if(!o.has(t))return t;for(let n=2;n<=hb;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return Te(`The ${$t(e.section)} has this piece as many times as it can`)}for(let n=1;n<=mr;n++)if(!o.has(`c${n}`))return`c${n}`;return Te(`The ${$t(e.section)} holds as many pieces as it can`)}function wc(e,t,o,n){n.kind!=="cell"&&Te(`Drop it on the ${$t(e.section)} where it shows`);let r=yb(t,e.part,o,e.zone);r&&Te(`The ${$t(e.section)} ${r}`),e.canvas.pieces.length>=mr&&Te(`The ${$t(e.section)} holds as many pieces as it can`),Ao(o)&&(e.zone==="top"||e.zone==="bottom")&&Te(`The ${cs[e.zone].toLowerCase()} is for short pieces. Put this in a column.`);let s=n.cell;o.frame=Ct({x:s.c-1,y:s.r-1,w:s.w,h:vc(o,s.w,e.canvas)??s.h},ot(e.canvas)),o.frame=hl(e.canvas,o.id,o.frame,Ao(o)).frame,o.layer=ls(o,Math.max(-1,...e.canvas.pieces.filter(a=>!a.hidden&&!Ce(a)&&Xo(a,o)&&ba(a.frame,o.frame)).map(Ft))+1),(o.layer===0||Ce(o)&&o.layer===-1)&&delete o.layer,e.canvas.pieces.push(o)}var ba=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function xb(e,t){for(let[o,n]of Object.entries(e.parts))if(n)for(let r of[St,...bo]){let s=`${n.part}/${r}`,a=e.layout?.canvases?.[s]?.pieces.find(i=>i.id===`el:${t}`);if(a)return{section:o,key:s,piece:a}}return null}function kb(e,t,o,n,r=St){let s=Co(t,n,r),a=t.elements?.[o.replace(/~\d{1,2}@/,"@")];if(s.some(([c])=>a?.inner?.includes(`${n}/${c}`)))return"That spot is inside it";let i=s.map(([c,p])=>hs(e,t,o,n,c,p));if(i.includes(null))return null;let l=i[0]??"";return l.startsWith("stays in")?"It stays with the rest of its template":l.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function Sb(e,t){let o=fs(e,t);if(!o||!e.layout)return;let n=e.layout.boxes[o.key];n.pieces=n.pieces.filter(r=>r.id!==`el:${t}`),o.key.startsWith("el:")&&!n.pieces.length&&delete e.layout.boxes[o.key]}function pm(e,t,o,n,r){let s="piece"in t?t.piece:void 0,a="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let i=xb(e,t.el);if(t.t==="dropEl"&&or(t.target.slot)){t.target.kind!=="cell"&&Te(`Drop it on the ${$t(t.target.slot.section)} where it shows`);let l=t.target,c=Pt(e,l.slot,o,l.fine);if(i&&i.key===c.key)return lm(c,`el:${t.el}`,l.cell.c-1,l.cell.r-1),gt(e,c),!0;o.elements||Te("This library cannot move elements");let p=kb(e,o,t.el,c.part,c.zone);p&&Te(p),c.canvas.pieces.length>=mr&&Te(`The ${$t(c.section)} holds as many pieces as it can`),i&&am(e,i.key,`el:${t.el}`),Sb(e,t.el);let d={id:`el:${t.el}`,entry:Pn,frame:Ct({x:l.cell.c-1,y:l.cell.r-1,w:l.cell.w,h:l.cell.h},ot(c.canvas))};return d.layer=ls(d,Math.max(-1,...c.canvas.pieces.filter(u=>!u.hidden&&!Ce(u)&&ba(u.frame,d.frame)).map(Ft))+1),d.layer===0&&delete d.layer,c.canvas.pieces.push(d),gt(e,c),!0}return i?t.t==="dropEl"?(am(e,i.key,`el:${t.el}`),!1):((t.t==="hideEl"?i.piece.hidden:!i.piece.hidden)&&Te(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?i.piece.hidden=!0:delete i.piece.hidden,!0):!1}if(!or(s)&&!or(a?.slot)&&!(t.t==="reset"&&or(t.slot))&&t.t!=="fit")return!1;switch(t.t){case"drop":{if(or(s)&&or(a.slot)){a.kind!=="cell"&&Te(`Drop it on the ${$t(a.slot.section)} where it shows`);let c=a;if(s.section!==a.slot.section||s.slot!==a.slot.slot){let d=Pt(e,s,o),u=Qt(d,s.id),h=s.section===a.slot.section;Ho(o,d.part,u)&&!h&&Te(`This ${Ho(o,d.part,u)} belongs to the ${$t(d.section)}`);let f=Pt(e,a.slot,o,c.fine),m=dm(f).has(u.id)?ga(f,u.entry):u.id,w=typeof u.entry=="string"?u.entry:u.entry.kind,v=Co(o,f.part,f.zone).some(([,k])=>k.blocks[w]),x=Co(o,d.part,d.zone).find(([,k])=>k.blocks[w])?.[1],b=u.block??(v?void 0:x?.blocks[w]),g={...structuredClone(u),id:m,...b?{block:b}:{}};return delete g.layer,delete g.phone,d.canvas.pieces=d.canvas.pieces.filter(k=>k!==u),wc(f,o,g,a),gt(e,d),gt(e,f),!0}let p=Pt(e,s,o,c.fine);return lm(p,s.id,c.cell.c-1,c.cell.r-1),gt(e,p),!0}if(or(a.slot)){let c=r(t.piece);c||Te("That piece is gone");let p=Pt(e,a.slot,o,a.kind==="cell"?a.fine:void 0),d=typeof c.entry=="string"?c.entry:c.entry.kind,u=o.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],h=Co(o,p.part,p.zone).some(([,w])=>w.blocks[d]),f=c.block??(h?void 0:u?.blocks[d]),m={id:ga(p,c.entry),entry:structuredClone(c.entry),frame:{x:0,y:0,w:1,h:1},...f?{block:f}:{},...c.settings?{settings:structuredClone(c.settings)}:{},...u?.who?{who:u.who}:{}};return wc(p,o,m,a),gt(e,p),n({t:"remove",piece:t.piece}),!0}let i=Pt(e,s,o),l=Qt(i,s.id);return Ee(l.id)?(i.canvas.pieces=i.canvas.pieces.filter(c=>c!==l),gt(e,i),n({t:"dropEl",el:l.id.slice(3),target:a}),!0):(Ho(o,i.part,l)&&Te(`This ${Ho(o,i.part,l)} belongs to the ${$t(i.section)}`),i.canvas.pieces=i.canvas.pieces.filter(c=>c!==l),gt(e,i),n({t:"add",entry:l.entry,...l.block?{block:l.block}:{},target:a}),!0)}case"add":{let i=Pt(e,t.target.slot,o,t.target.kind==="cell"?t.target.fine:void 0),l=structuredClone(t.entry),c=typeof l=="string"?l:l.kind,p=_n[c],d=o.scope?.[t.block??""]?.who;return wc(i,o,{id:ga(i,l),entry:l,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...p?{ratio:p.ratio}:{},...d?{who:d}:{}},t.target),gt(e,i),!0}case"resize":{let i=Pt(e,t.piece,o,t.fine),l=Qt(i,t.piece.id),c=t.c??l.frame.x+1,p=t.r??l.frame.y+1,d=Ct({x:c-1,y:p-1,w:t.w,h:t.h},ot(i.canvas)),u=vc(l,d.w,i.canvas);if(u&&(d=Ct({...d,h:u},ot(i.canvas))),Ce(l)){let h=dn(i.canvas,l.id).map(f=>Qt(i,f).frame);if(h.length&&!h.every(f=>dl(f,d))){let f=Math.min(d.x,...h.map(x=>x.x)),m=Math.min(d.y,...h.map(x=>x.y)),w=Math.max(d.x+d.w,...h.map(x=>x.x+x.w)),v=Math.max(d.y+d.h,...h.map(x=>x.y+x.h));d=Ct({x:f,y:m,w:w-f,h:v-m},ot(i.canvas))}}return l.frame=d,gt(e,i),!0}case"fit":{let i=e.parts[t.section]?.part;if(!i)return!0;for(let l of[St,...bo]){if(!e.layout?.canvases?.[`${i}/${l}`])continue;let c=cm(e,t.section,o,void 0,l),p=c.canvas.pieces;for(let{id:d,h:u}of t.sizes){let h=p.find(m=>m.id===d);if(!h||Ao(h)||!Number.isInteger(u)||u<=h.frame.h)continue;let f=h.frame;p=p.map(m=>m===h?{...m,frame:Ct({...f,h:u},ot(c.canvas))}:m),p=pl(p,d,f)}c.canvas.pieces=p.map(d=>({...d,frame:Ct(d.frame,ot(c.canvas))})),gt(e,c)}return!0}case"who":{let i=Pt(e,t.piece,o),l=Qt(i,t.piece.id);return Ce(l)&&Te("A panel shows to everyone"),(l.who??null)===t.who&&Te("It shows to them already"),t.who?l.who=t.who:delete l.who,gt(e,i),!0}case"ratio":{let i=Pt(e,t.piece,o),l=Qt(i,t.piece.id);Ce(l)&&Te("A panel takes its shape from its frame");let c=l.frame;t.ratio===null?delete l.ratio:t.ratio>=fb&&t.ratio<=mb?l.ratio=t.ratio:Te("That shape is too narrow or too wide");let p=vc(l,c.w,i.canvas);return p&&(l.frame=Ct({...c,h:p},ot(i.canvas)),i.canvas.pieces=pl(i.canvas.pieces,l.id,c).map(d=>({...d,frame:Ct(d.frame,ot(i.canvas))}))),gt(e,i),!0}case"remove":{let i=Pt(e,t.piece,o),l=Qt(i,t.piece.id);return l.id==="post"&&i.zone!==St&&Te("Jcink needs the post text on every post, so it stays"),Ee(l.id)||Ho(o,i.part,l)==="menu"?l.hidden=!0:i.canvas.pieces=i.canvas.pieces.filter(c=>c!==l),Ce(l)||(i.canvas.pieces=hp(i.canvas.pieces,l)),gt(e,i),!0}case"hide":case"show":{let i=Pt(e,t.piece,o),l=Qt(i,t.piece.id);return t.t==="hide"?l.hidden=!0:delete l.hidden,gt(e,i),!0}case"layer":{let i=Pt(e,t.piece,o),l=Qt(i,t.piece.id),c=i.canvas.pieces.filter(m=>m!==l&&!m.hidden&&Ce(m)===Ce(l)).map(Ft),p=Ft(l),d=i.canvas.pieces.filter(m=>m!==l&&!m.hidden&&Ce(m)===Ce(l)&&Xo(m,l)&&ba(m.frame,l.frame)).map(Ft),u=d.filter(m=>m>=p),h=d.filter(m=>m<=p);t.to==="forward"&&!u.length&&Te("Nothing it overlaps is in front of it"),t.to==="backward"&&!h.length&&Te("Nothing it overlaps is behind it");let f=t.to==="front"?Math.max(p,...c)+1:t.to==="back"?Math.min(p,...c)-1:t.to==="forward"?Math.min(...u)+1:Math.max(...h)-1;return l.layer=ls(l,Math.max(-co,Math.min(co,f))),gt(e,i),!0}case"copy":{let i=Pt(e,t.piece,o),l=Qt(i,t.piece.id);Ho(o,i.part,l)&&Te(`This ${Ho(o,i.part,l)} belongs to the ${$t(i.section)}, so it can't be copied`);let c=ga(i,l.entry);return i.canvas.pieces.push({...structuredClone(l),id:c,frame:Ct({...l.frame,x:l.frame.x+2,y:l.frame.y+2},ot(i.canvas))}),gt(e,i),!0}case"settings":{let i=Pt(e,t.piece,o),l=Qt(i,t.piece.id);Ne(l.entry)||Te("Edit this piece's words instead");let c=t.settings;if(!c||!c.hide?.length&&!(c.labels&&Object.keys(c.labels).length))delete l.settings;else{c.hide&&!c.hide.every(d=>/^\w+$/.test(d))&&Te("Unknown fact"),c.labels&&!Object.entries(c.labels).every(([d,u])=>/^\w+$/.test(d)&&lo(u))&&Te("A label needs 1 to 40 characters, with no < or >");let p={};c.hide?.length&&(p.hide=[...c.hide]),c.labels&&Object.keys(c.labels).length&&(p.labels={...c.labels}),l.settings=p}return gt(e,i),!0}case"phoneHide":{let i=Pt(e,t.piece,o),l=Qt(i,t.piece.id);return t.hide?l.phone={...l.phone,hide:!0}:l.phone&&(delete l.phone.hide,Object.keys(l.phone).length||delete l.phone),gt(e,i),!0}case"reset":{let i=e.parts[t.slot.section]?.part;if(i)for(let l of[St,...bo])delete e.layout?.canvases?.[`${i}/${l}`];return e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return Te("It places its pieces freely already")}}var Cb={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Eb=["wrapper","profile","memberlist_row","mini_profile","post_row"],Vo="Can't go here.";function wa(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function yc(e,t){if(e.fields&&!Eb.includes(t))return`${Vo} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${Vo} This piece only works in the page frame.`;let o=e.fits.find(r=>r!==t)??e.fits[0],n=o?Cb[o]:void 0;return n?`${Vo} This piece shows ${n}.`:`${Vo} This spot does not take this piece.`}var ya=class extends Error{},de=e=>{throw new ya(e)};function at(e){let t=e.entry;return typeof t=="string"?Zt[t]??ai[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function Ec(e,t,o){let n=structuredClone(e),r=[],s=new Set;try{va(n,t,uo(n,o),r,s)}catch(i){if(i instanceof ya||i instanceof Us||yp(i))return{ok:!1,reason:i.message};throw i}let a=$i(n,o,s);return a.length?{ok:!1,reason:a[0]}:{ok:!0,spec:n,notes:r}}function um(e,t,o){let n=/^slot:([^/]+)\/([\w-]+)$/.exec(o);if(!n)return null;let r=t.parts[n[1]]?.section;return r&&e.parts[r]?.part===n[1]?{section:r,slot:n[2]}:null}function xc(e,t,o){let n=o(e.layout?.boxes[t]?.pieces??[]);ds(e,t,n.length?{pieces:n}:null)}function bt(e,t,o,n){let r=e.parts[t.section],s=r&&o.parts[r.part]?.slots[t.slot];if(!r||!s)return de(`There is no spot "${t.slot}" here`);let a=To(t.section,s.template);return n.add(a),{spec:e,ref:t,pick:r,def:s,a:structuredClone(eo(e,t.section,s,t.slot)),component:a,lib:o}}function wt(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,r)=>pn(n.cell,r.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;ds(e.spec,Nt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Ro(e.def))?null:t)}function Sc(e){e.a.grid||(e.a.lined&&de("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=us(e.a,e.def))}function gm(e,t){let o=e.a.grid;if(!(!t||!o||o.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=We||de("That place is outside the grid");for(let n of e.a.pieces){let r=t.cells.find(i=>i.id===n.id)?.cell;if(!n.cell||!r)continue;let s=Math.round(r.r),a=Math.round(r.h);s>=1&&a>=1&&s+a-1<=We||de("That place is outside the grid"),n.cell={...n.cell,r:s,h:a}}e.a.grid={...o,rows:t.rows,fine:!0}}}var bm=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),Cc=(e,t)=>e.section===t.section&&e.slot===t.slot;function Eo(e,t){let o=e.a.pieces.findIndex(r=>r.id===t);if(o<0)return de("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function hm(e){return e.filter(o=>!o.hidden&&!o.phone?.hide).map((o,n)=>({p:o,k:o.phone?.order??n,i:n})).sort((o,n)=>o.k-n.k||o.i-n.i).map(o=>o.p)}function fm(e,t){let o=t.every((n,r)=>n===e.filter(s=>!s.hidden&&!s.phone?.hide)[r]);for(let n=0;n<e.length;n++){let r=e[n],s=t.indexOf(r),a={...r.phone?.hide?{hide:!0}:{},...!o&&s>=0?{order:s}:{}},i={...r};a.hide||a.order!==void 0?i.phone=a:delete i.phone,e[n]=i;let l=t.indexOf(r);l>=0&&(t[l]=i)}}function mm(e,t){let o=Eo(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:r,layer:s,phone:a,...i}=o.piece;return a?.hide?{...i,phone:{hide:!0}}:i}function kc(e,t,o){e.a.pieces.some(i=>i.id===t.id)&&de(`${at(t)} is already in this spot`);let n=Ee(t.id)?$b(e,t.id.slice(3)):Lb(e.lib,e.def,t);if(n&&de(n),o.kind==="insert"){e.a.grid&&de("This spot places pieces freely. Drop it on the cells.");let i=e.a.pieces.filter(p=>!p.hidden),l=Math.max(0,Math.min(i.length,Math.round(o.index))),c=l<i.length?e.a.pieces.indexOf(i[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}Sc(e),gm(e,o.fine);let r=pi(o.cell,e.a.grid.cols),s=o.cell;if(!r||r.c!==s.c||r.w!==s.w||r.r!==s.r||r.h!==s.h||r.r+r.h-1>We)return de("That place is outside the grid");let a=vm(e.a.pieces,r);e.a.pieces.push({...t,cell:r,...a?{layer:a}:{}})}function $b(e,t){let o=hs(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return o?o.startsWith("cannot go in")?yc({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):o.startsWith("stays in")?`${Vo} It stays with the rest of its template.`:o==="cannot move inside itself"?`${Vo} That spot is inside it.`:o.startsWith("is read by a script")?`${Vo} The skin's script looks for it where it is.`:`${Vo} This part stays where it is.`:null}function Lb(e,t,o){if(!ps(e,t,o))return null;let n=po(t,o),r=n?e.scope?.[n]:void 0;return r?yc(wa(r),t.template):`${Vo} This spot does not take ${at(o)}.`}function wm(e,t){return(Bt(e.spec,e.lib).get(e.component)??[]).flatMap(n=>n.arrangement.pieces.filter(r=>!(t&&Cc(n,t.slot)&&r.id===t.id)))}function Ab(e,t,o,n,r){let s=ct(e.entry),a=po(t.def,e),{block:i,...l}=e,c=o.def.blocks[s]?l:{...l,...a?{block:a}:{}};po(o.def,c)!==a&&c.settings&&(delete c.settings,r.push(`${at(c)} takes this spot's look, so its settings start fresh`));let p=wm(o,{slot:n,id:n.id});if(p.some(d=>d.id===c.id)){let d=Ne(c.entry)?Ci(p,s):Si(p);if(!d)return de(`This part of the skin has ${at(c)} as many times as it can`);c.id=d}return c}function Mb(e,t){let o=e.grid.cols,n=e.pieces.filter(s=>!s.hidden&&s.cell).map(s=>s.cell),r={...t,c:t.c+t.w};return r.c+r.w-1<=o&&!n.some(s=>Rn(s,r))?r:{...t,r:Math.min(We-t.h+1,bm(e.pieces)+1)}}function vm(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&Rn(n.cell,t));return o.length?Math.min(co,Math.max(...o.map(n=>n.layer??0))+1):0}function Tb(e,t,o,n,r){let s=Math.floor(t/e),a=1;return Array.from({length:e},(i,l)=>{let c=l===e-1?t-a+1:s,p={c:a,w:c,r:o,h:1};return n&&(p.x=n),r&&(p.y=r),a+=c,p})}function va(e,t,o,n,r){if(!pm(e,t,o,a=>va(e,a,o,n,r),a=>{let i=e.parts[a.section],l=i&&o.parts[i.part]?.slots[a.slot];return l?eo(e,a.section,l,a.slot).pieces.find(c=>c.id===a.id)??null:null}))switch(t.t){case"ratio":return de("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return de("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return vp(e,t,o,n);case"drop":{let a=bt(e,t.piece,o,r),i=Cc(t.piece,t.target.slot),l=i?a:bt(e,t.target.slot,o,r),c=mm(a,t.piece.id),p=i||Ee(c.id)?c:Ab(c,a,l,t.piece,n);kc(l,p,t.target),wt(a),i||wt(l);return}case"add":{let a=bt(e,t.target.slot,o,r),i=structuredClone(t.entry);Ne(i)||(i.kind==="link"?lo(i.label)&&ur(i.href):i.kind==="fact"?lo(i.label)&&Number.isInteger(i.field)&&i.field>0:hr(i.text))||de("That piece needs its words checked");let l=Bt(e,o).get(a.component)??[],c=ct(i),{kept:p,drawn:d}=fl(e,l),u=[...yr(p),...d.map(w=>({id:w,entry:w}))],h=Ne(i)?Ci(u,c):Si(u);if(!h)return de(`This part of the skin has ${at({entry:i})} as many times as it can`);let f=a.def.blocks[c]?void 0:t.block??l.map(w=>w.def.blocks[c]).find(w=>w);kc(a,{id:h,entry:i,...f?{block:f}:{}},t.target),wt(a);return}case"copy":{let a=bt(e,t.piece,o,r),i=Eo(a,t.piece.id);i.list!=="pieces"&&de("Show it first");let l=po(a.def,i.piece);l&&o.scope?.[l]?.copyable===!1&&de(`${at(i.piece)} holds a spot of its own, so it can't be copied`);let c=wm(a),p=Ne(i.piece.entry)?Ci(c,ct(i.piece.entry)):Si(c);if(!p)return de(`This part of the skin has ${at(i.piece)} as many times as it can`);let{cell:d,layer:u,hidden:h,...f}=structuredClone(i.piece),m={...f,id:p};if(a.a.grid&&d){let w=Mb(a.a,d),v=vm(a.a.pieces,w);a.a.pieces.push({...m,cell:w,...v?{layer:v}:{}})}else a.a.pieces.splice(i.i+1,0,m);n.push(`${at(m)} copied`),wt(a);return}case"resize":{let a=bt(e,t.piece,o,r);Sc(a),gm(a,t.fine);let i=Eo(a,t.piece.id);i.list!=="pieces"&&de("Show it first");let l=i.piece.cell,c={...l,c:Math.round(t.c??l.c),r:Math.round(t.r??l.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&de("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>a.a.grid.cols||c.r+c.h-1>We)&&de("It does not fit there"),i.piece.cell=c,wt(a);return}case"align":{let a=bt(e,t.piece,o,r);Sc(a);let i=Eo(a,t.piece.id);i.list!=="pieces"&&de("Show it first");let l={...i.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let p=t[c];p===void 0?delete l[c]:go.includes(p)?l[c]=p:de("Unknown line-up")}i.piece.cell=l,wt(a);return}case"remove":{let a=bt(e,t.piece,o,r);if(Ee(t.piece.id)){let i=Eo(a,t.piece.id);a.a.pieces[i.i]={...i.piece,hidden:!0}}else mm(a,t.piece.id);wt(a);return}case"dropEl":{if(!o.elements)return de("This library cannot move elements");let a=fs(e,t.el),i=a&&um(e,o,a.key);if(i)return va(e,{t:"drop",piece:{...i,id:`el:${t.el}`},target:t.target},o,n,r);a&&xc(e,a.key,c=>c.filter(p=>p.id!==`el:${t.el}`));let l=bt(e,t.target.slot,o,r);kc(l,{id:`el:${t.el}`,entry:Pn},t.target),wt(l);return}case"hideEl":case"showEl":{let a=fs(e,t.el),i=a&&um(e,o,a.key);if(i)return va(e,{t:t.t==="hideEl"?"hide":"show",piece:{...i,id:`el:${t.el}`}},o,n,r);let l=`el:${t.el}`;if(t.t==="showEl"){if(!a)return de("It shows already");xc(e,a.key,p=>p.filter(d=>d.id!==l));return}if(a)return de("It is hidden already");if(!o.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return de("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return de("Hide the whole piece instead");xc(e,`el:${c}`,p=>[...p,{id:l,entry:Pn,hidden:!0}]);return}case"hide":case"show":{let a=bt(e,t.piece,o,r),i=Eo(a,t.piece.id);if(i.list==="held"==(t.t==="hide"))return de(t.t==="hide"?"It is hidden already":"It shows already");let l={...i.piece};t.t==="hide"?l.hidden=!0:(delete l.hidden,a.a.grid&&(!l.cell||l.cell.c+l.cell.w-1>a.a.grid.cols)&&(l.cell={c:1,w:a.a.grid.cols,r:Math.min(We,bm(a.a.pieces)+1),h:1})),a.a.pieces[i.i]=l,wt(a);return}case"layer":{let a=bt(e,t.piece,o,r);if(!a.a.grid)return de("Only pieces placed freely stack");let i=Eo(a,t.piece.id);i.list!=="pieces"&&de("Show it first");let l=i.piece.layer??0,c=a.a.pieces.filter(u=>u!==i.piece&&!u.hidden).map(u=>u.layer??0),p={front:Math.max(l,...c.map(u=>u+1)),back:Math.min(l,...c.map(u=>u-1)),forward:l+1,backward:l-1}[t.to],d=Math.max(-co,Math.min(co,p));if(d===l)return de(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");i.piece.layer=d,wt(a);return}case"phoneHide":{let a=bt(e,t.piece,o,r),i=Eo(a,t.piece.id);if(i.list==="held")return de("It is hidden everywhere already");if(!!i.piece.phone?.hide===t.hide)return de(t.hide?"It is hidden on phones already":"It shows on phones already");let l={...i.piece};t.hide?l.phone={hide:!0}:delete l.phone,a.a.pieces[i.i]=l,fm(a.a.pieces,hm(a.a.pieces)),wt(a);return}case"phoneOrder":{let a=bt(e,t.piece,o,r),i=Eo(a,t.piece.id);if(i.list==="held"||i.piece.phone?.hide)return de("It does not show on phones");let l=hm(a.a.pieces),c=l.indexOf(i.piece),p=t.dir==="up"?c-1:c+1;if(p<0||p>=l.length)return de(t.dir==="up"?"It is first on phones already":"It is last on phones already");[l[c],l[p]]=[l[p],l[c]],fm(a.a.pieces,l),wt(a);return}case"freeUp":{let a=bt(e,t.slot,o,r);if(a.a.grid)return de("This spot already places pieces freely");let{lined:i,...l}=a.a;a.a=us(l,a.def),wt(a);return}case"lineUp":{let a=bt(e,t.slot,o,r);if(!a.a.grid&&a.a.lined)return de("This spot already keeps its pieces in a line");let i=({cell:c,layer:p,...d})=>d,l=a.a.pieces.filter(c=>!c.hidden);a.a.grid&&l.sort((c,p)=>pn(c.cell,p.cell)),a.a={pieces:[...l.map(i),...a.a.pieces.filter(c=>c.hidden).map(i)],lined:!0},wt(a);return}case"finer":{let a=bt(e,t.slot,o,r);if(!a.a.grid)return de("Turn on Place freely first");if(a.a.grid.cols*2>Zo)return de("The grid is as fine as it goes");a.a.grid={...a.a.grid,cols:a.a.grid.cols*2};for(let i of a.a.pieces)i.cell&&(i.cell={...i.cell,c:i.cell.c*2-1,w:i.cell.w*2});wt(a);return}case"split":{let a=bt(e,t.piece,o,r),i=Eo(a,t.piece.id);i.list!=="pieces"&&de("Show it first");let l=ct(i.piece.entry),c=ri[l];if(!c)return de(`${at(i.piece)} does not split`);let p=Bt(e,o).get(a.component)??[],d=new Set(yr(p).map(h=>h.id)),u=c.filter(h=>a.def.kinds.includes(h)&&!d.has(h));if(u.length||de("Nothing to split into here"),a.a.grid){let h=i.piece.cell;h.w<u.length&&de(`Make it at least ${u.length} columns wide first`);let f=Tb(u.length,h.w,h.r,"start").map(m=>({...m,c:m.c+h.c-1,h:h.h}));a.a.pieces.splice(i.i,1,...u.map((m,w)=>({id:m,entry:m,cell:f[w]})))}else a.a.pieces.splice(i.i,1,...u.map(h=>({id:h,entry:h})));wt(a);return}case"settings":{let a=bt(e,t.piece,o,r),i=Eo(a,t.piece.id);Ne(i.piece.entry)||de("Edit this piece's words instead");let l=t.settings;if(!l||!l.hide?.length&&!(l.labels&&Object.keys(l.labels).length))delete i.piece.settings;else{l.hide&&!l.hide.every(p=>/^\w+$/.test(p))&&de("Unknown fact"),l.labels&&!Object.entries(l.labels).every(([p,d])=>/^\w+$/.test(p)&&lo(d))&&de("A label needs 1 to 40 characters, with no < or >");let c={};l.hide?.length&&(c.hide=[...l.hide]),l.labels&&Object.keys(l.labels).length&&(c.labels={...l.labels}),i.piece.settings=c}wt(a);return}case"box":{let a=bt(e,t.slot,o,r);if(!a.a.grid)return de("Turn on Place freely first");let i={...a.a.grid},l=t.box,c=(p,d,u)=>p===void 0||Number.isInteger(p)&&p>=d&&p<=u;if((!c(l.cols,1,Zo)||!c(l.rows,1,We)||!c(l.gapX,0,fr)||!c(l.gapY,0,fr)||!c(l.rowMin,0,li))&&de("That setting is out of range"),l.rows!==void 0&&(i.rows=l.rows),"rows"in l&&l.rows===void 0&&delete i.rows,l.gapX!==void 0&&(i.gapX=l.gapX),l.gapY!==void 0&&(i.gapY=l.gapY),l.rowMin!==void 0&&(i.rowMin=l.rowMin),l.cols!==void 0&&l.cols!==i.cols){let p=i.cols,d=l.cols,u=h=>{let f=Math.min(d,Math.floor((h.c-1)*d/p)+1),m=Math.max(1,Math.min(d-f+1,Math.round(h.w*d/p)));return{...h,c:f,w:m}};i.cols=d;for(let h of a.a.pieces)h.cell&&(h.cell=u(h.cell))}a.a.grid=i,wt(a);return}case"reset":{let a=bt(e,t.slot,o,r),i=(Bt(e,o).get(a.component)??[]).filter(h=>!Cc(h,t.slot)),l=new Map;for(let h of Bt(e,o).get(a.component)??[])for(let f of h.def.default)l.set(f,(l.get(f)??0)+1);let c=new Map;for(let h of yr(i))Ne(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let p=Ro(a.def),d=h=>(c.get(h.id)??0)<Math.max(1,l.get(h.id)??0),u=p.pieces.filter(h=>!d(h));for(let h of u)n.push(`${at(h)} stays where you put it`);a.a={...p,pieces:p.pieces.filter(d)},wt(a);return}}}var He=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n},Rb=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function Gs(e,t){let o=Ei(e,t);return o?.cls?Rb(o.cls.split(/\s+/)[0]):o?.tag?`${o.tag} element`:"Element"}var kn=(e,t)=>Ee(t.id)?Gs(e,t.id.slice(3)):at(t);function $c(e,t,o,n){let r=He("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(r);let s=()=>{r.replaceChildren();let a=Bt(o.spec(),n).get(t)??[],i=o.selected(),l=(d,u)=>{let h=o.dispatch(d);if(!h.ok){u.append(He("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}s()},c=new Set;for(let{section:d,slot:u,def:h,arrangement:f}of a){c.add(h.template);let m=He("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},He("span",{class:"tune-layers-label"},h.label)),w=He("ul",{role:"group"});if(m.append(w),o.phone){let x=h.kinds.filter(b=>!mo.includes(b));if(x.length){let b=He("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},He("option",{value:""},"Add a piece\u2026"),...x.map(g=>He("option",{value:g},at({entry:g}))));b.addEventListener("change",()=>{let g=b.value;if(!g)return;let k=Mo(f),O=f.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:f.grid.cols,r:Math.min(We,k.reduce((D,F)=>Math.max(D,F.cell?F.cell.r+F.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:k.length};l({t:"add",entry:g,target:O},m)}),m.insertBefore(b,w)}}let v=Mo(f);f.grid&&v.sort((x,b)=>pn(x.cell,b.cell));for(let x of v){let b={section:d,slot:u,id:x.id},g=`${d}/${u}/${x.id}`,k=He("li",{role:"treeitem",class:"tune-layers-row","data-piece":g});i===g&&k.setAttribute("aria-selected","true");let O=He("button",{type:"button",class:"tune-link"},kn(n,x));O.addEventListener("click",()=>o.select(b));let D=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${kn(n,x)}`},"Hide");if(D.addEventListener("click",()=>l(Ee(x.id)?{t:"hideEl",el:x.id.slice(3)}:{t:"hide",piece:b},k)),k.append(O,D),!Ee(x.id)){let F=kn(n,x),Z=!!x.phone?.hide,K=He("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(Z),"aria-label":`${Z?"Show":"Hide"} ${F} on phones`},Z?"Show on phones":"Hide on phones");if(K.addEventListener("click",()=>l({t:"phoneHide",piece:b,hide:!Z},k)),k.append(K),!Z){let me=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${F} up on phones`},"Phone \u2191");me.addEventListener("click",()=>l({t:"phoneOrder",piece:b,dir:"up"},k));let Be=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${F} down on phones`},"Phone \u2193");Be.addEventListener("click",()=>l({t:"phoneOrder",piece:b,dir:"down"},k)),k.append(me,Be)}if(o.phone&&(Ne(x.entry)||wo.test(x.id))){let me=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${F}`},"Copy");me.addEventListener("click",()=>l({t:"copy",piece:b},k)),k.append(me)}}if(f.grid&&!o.phone){let F=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${kn(n,x)} forward`},"\u2191");F.addEventListener("click",()=>l({t:"layer",piece:b,to:"forward"},k));let Z=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${kn(n,x)} back`},"\u2193");Z.addEventListener("click",()=>l({t:"layer",piece:b,to:"backward"},k)),k.append(F,Z)}if(wr.test(x.id)||wo.test(x.id)){let F=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${kn(n,x)}`},"Delete");F.addEventListener("click",()=>l({t:"remove",piece:b},k)),k.append(F)}w.append(k)}for(let x of vo(f)){let b={section:d,slot:u,id:x.id},g=He("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${x.id}`}),k=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${kn(n,x)}`},"Show");k.addEventListener("click",()=>l(Ee(x.id)?{t:"showEl",el:x.id.slice(3)}:{t:"show",piece:b},g)),g.append(He("span",{},`${kn(n,x)} (hidden)`),k),w.append(g)}r.append(m)}let p=[];for(let[d,u]of Object.entries(o.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let h of vo(u)){let f=Ei(n,h.id.slice(3));f&&f.fits.some(m=>c.has(m))&&p.push(h.id.slice(3))}if(p.length){let d=He("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},He("span",{class:"tune-layers-label"},"Hidden parts")),u=He("ul",{role:"group"});for(let h of p){let f=He("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),m=He("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${Gs(n,h)}`},"Show");m.addEventListener("click",()=>l({t:"showEl",el:h},f)),f.append(He("span",{},`${Gs(n,h)} (hidden)`),m),u.append(f)}d.append(u),r.append(d)}};return s(),e.append(He("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:s}}var Lc=/image|portrait|avatar|picture|photo/,Ob=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],Ye=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n};function _b(e,t,o,n,r="main"){let s=e.parts[o]?.part;if(!s)return null;let a=`${s}/${r}`;return(e.layout?.canvases?.[a]??t.canvases?.[a])?.pieces.find(l=>l.id===n)??null}var Ac=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Pb=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function Ib(e,t,o){if(o.block)return o.block;for(let n of Object.values(e.parts[t]?.slots??{}))if(n.blocks[Ac(o)])return n.blocks[Ac(o)];return null}function ym(e,t,o,n,r={}){let s=Ye("div",{class:"tune-slot tune-canvas-card"});e.append(s);let a=()=>{s.replaceChildren();let i=_b(o.spec(),n,t.section,t.id,t.slot),l=i?typeof i.entry=="string"?i.entry:i.entry.kind:t.id,c=$t(t.section);s.append(Ye("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let p=(b,g)=>{let k=o.dispatch(b);if(!k.ok){let O=g.querySelector(":scope > .tune-slot-error");O||g.append(O=Ye("p",{class:"tune-note tune-slot-error",role:"alert"})),O.textContent=k.reason;return}s.isConnected&&a()};if(Lc.test(l)&&!(i&&Ce(i))){let b=Ye("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});b.append(Ye("span",{class:"tune-slot-name"},"Shape"));for(let g of Ob){let k=g.ratio===null?!i?.ratio:!!i?.ratio&&Math.abs(i.ratio-g.ratio)<.001,O=Ye("button",{type:"button",class:"pv-btn tune-small","data-ratio":g.ratio===null?"own":String(+g.ratio.toFixed(4)),"aria-pressed":String(k)},g.label);O.addEventListener("click",()=>p({t:"ratio",piece:t,ratio:g.ratio},b)),b.append(O)}s.append(b)}if(l==="image"&&t.section==="header"&&r.headerImage){let b=r.headerImage,g="Upload it to your board's File Manager, then paste its address.",k=Ye("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});k.value=b.get();let O=Ye("p",{class:"tune-note"},b.get()?g:`No picture yet. ${g}`);k.addEventListener("change",()=>{let F=b.set(k.value.trim());O.textContent=F??g});let D=Ye("div",{class:"tune-row"},Ye("span",{class:"tune-slot-name"},"Picture"),k);s.append(D,O)}let d=o.spec().parts[t.section]?.part,u=d?`${d}/${t.slot}`:"",h=d?(o.spec().layout?.canvases?.[u]??n.canvases?.[u])?.pieces??[]:[];if(i&&d&&!Lc.test(l)&&!Ce(i)&&h.some(b=>b!==i&&!b.hidden&&Lc.test(Ac(b))&&!Ce(b)&&Pb(b.frame,i.frame))){let b=Ye("div",{class:"tune-slot-advice",role:"note"},Ye("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),g=Ib(n,d,i);if(g&&r.shade){let k=`${g}@0`,O=r.shaded?.(k)??!1,D=Ye("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},O?"Shade added":"Add a shade behind the words");D.disabled=O,D.addEventListener("click",()=>{r.shade(k),s.isConnected&&a()}),b.append(D)}s.append(b)}if(i&&!Ce(i)){let b=Ye("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});b.append(Ye("span",{class:"tune-slot-name"},"Shows to"));for(let[g,k]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let O=Ye("button",{type:"button",class:"pv-btn tune-small","data-who":g??"all","aria-pressed":String((i.who??null)===g)},k);O.addEventListener("click",()=>p({t:"who",piece:t,who:g},b)),b.append(O)}s.append(b)}let f=Ye("div",{class:"tune-row tune-canvas-layer"}),m=Ye("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),w=Ye("button",{type:"button",class:"pv-btn tune-small"},"Send back");m.addEventListener("click",()=>p({t:"layer",piece:t,to:"forward"},f)),w.addEventListener("click",()=>p({t:"layer",piece:t,to:"backward"},f)),f.append(m,w),s.append(f);let x=!!(d&&o.spec().layout?.canvases?.[u])||!d?h.filter(b=>b.hidden):Co(n,d,t.slot).flatMap(([b,g])=>vo(eo(o.spec(),t.section,g,b)));if(x.length){let b=Ye("ul",{class:"tune-slot-held"});for(let g of x){let k=g.id.startsWith("el:")?Gs(n,g.id.slice(3)):at({entry:g.entry}),O=Ye("li",{"data-piece":g.id},Ye("span",{class:"tune-slot-name"},k)),D=Ye("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${k}`},"Show");D.addEventListener("click",()=>p({t:"show",piece:{section:t.section,slot:t.slot,id:g.id}},O)),O.append(D),b.append(O)}s.append(Ye("p",{class:"tune-slot-title"},`Taken off the ${c}`),b)}};a()}var xm=/image|portrait|avatar|picture|photo/,zb={start:"Start",center:"Middle",end:"End"},Br=null,we=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n};function $o(e,t,o=!1){let n=we("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function km(e,t,o,n,r={}){let s=we("div",{class:"tune-slot"});e.append(s);let a="id"in t?t.id:null,i=()=>{s.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let p={section:t.section,slot:t.slot},d=eo(o.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,h=r.label??c.label;s.classList.toggle("tune-grid",!!d.grid);let f=(g,k,O)=>{let D=o.dispatch(g);if(!D.ok){let F=k.querySelector(":scope > .tune-slot-error");F||k.append(F=we("p",{class:"tune-note tune-slot-error",role:"alert"})),F.textContent=D.reason;return}O&&(Br=`${u}/${O}`),s.isConnected&&i()};s.append(we("p",{class:"tune-slot-title"},`${h}: ${d.grid?"pieces placed freely":"pieces in order"}`));let m=we("div",{class:"tune-row tune-slot-free"}),w=we("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(w.checked=!!d.grid,w.addEventListener("change",()=>f(w.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},m)),m.append(w,we("label",{for:w.id},"Place freely")),d.grid&&d.grid.cols*2<=Zo){let g=$o("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);g.addEventListener("click",()=>f({t:"finer",slot:p},m)),m.append(g)}s.append(m),!d.grid&&!d.lined&&s.append(we("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let v=we("ol",{class:"tune-slot-list"}),x=Mo(d),b=vo(d);if((!a||!x.some(g=>g.id===a))&&(a=x[0]?.id??null),x.forEach((g,k)=>{let O={...p,id:g.id},D=at(g),F=we("li",{tabindex:"0","data-piece":g.id,"aria-label":D});"id"in t&&g.id===t.id&&F.classList.add("tune-slot-focus"),F.append(we("span",{class:"tune-slot-name"},D));let Z=we("div",{class:"tune-piece-tools"});if(d.grid){if(g.id!==a){let xe=$o("Place",`Place ${D}`);xe.addEventListener("click",()=>{a=g.id,Br=`${u}/${g.id}`,i()}),Z.append(xe)}}else{let xe=$o("\u2191",`Move ${D} up`,k===0),M=$o("\u2193",`Move ${D} down`,k===x.length-1);xe.addEventListener("click",()=>f({t:"drop",piece:O,target:{kind:"insert",slot:p,index:k-1}},F)),M.addEventListener("click",()=>f({t:"drop",piece:O,target:{kind:"insert",slot:p,index:k+1}},F)),Z.append(xe,M)}let K=$o("Hide",`Hide ${D}`);K.addEventListener("click",()=>f({t:"hide",piece:O},F));let me=$o("Take out",`Take out ${D}`);if(me.addEventListener("click",()=>f({t:"remove",piece:O},F)),Z.append(K,me),F.append(Z),F.addEventListener("keydown",xe=>{if(xe.target!==F)return;let M=g.cell,N=null;if(!d.grid)xe.key==="ArrowUp"&&k>0&&(N={t:"drop",piece:O,target:{kind:"insert",slot:p,index:k-1}}),xe.key==="ArrowDown"&&k<x.length-1&&(N={t:"drop",piece:O,target:{kind:"insert",slot:p,index:k+1}});else if(M){let ee={ArrowLeft:{c:M.c-1},ArrowRight:{c:M.c+1},ArrowUp:{r:M.r-1},ArrowDown:{r:M.r+1}}[xe.key];ee&&(N={t:"drop",piece:O,target:{kind:"cell",slot:p,cell:{...M,...ee}}})}N&&(xe.preventDefault(),f(N,F,g.id))}),d.grid&&g.cell&&g.id===a){F.append(Fb(O,g.cell,d.grid.cols,f));let xe=we("div",{class:"tune-row tune-slot-layer"},we("span",{},`Layer ${g.layer??0}`));for(let[ee,Y]of[["forward","Bring forward"],["backward","Send back"]]){let Q=$o(Y,`${Y}: ${D}`);Q.addEventListener("click",()=>f({t:"layer",piece:O,to:ee},xe,O.id)),xe.append(Q)}F.append(xe);let M=ct(g.entry),N=x.filter(ee=>ee!==g&&ee.cell&&Rn(ee.cell,g.cell)).map(ee=>ct(ee.entry));if(xm.test(M)?null:N.some(ee=>xm.test(ee))?g:null){let ee=we("div",{class:"tune-slot-advice",role:"note"},we("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),Y=c.blocks[M]?`${c.blocks[M]}@0`:null;if(Y&&r.shade){let Q=r.shaded?.(Y)??!1,Ve=$o(Q?"Shade added":"Add a shade behind the words","Add a shade behind the words",Q);Ve.addEventListener("click",()=>{r.shade(Y),Br=`${u}/${g.id}`,i()}),ee.append(Ve)}F.append(ee)}}let Be=typeof g.entry=="string"?r.facts?.[ct(g.entry)]:void 0;Be&&F.append(Nb(O,g.settings??{},Be,f)),v.append(F)}),s.append(v),x.length||s.append(we("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),b.length){let g=we("div",{class:"tune-slot-held"},we("p",{class:"tune-slot-title"},"Hidden")),k=we("ul",{class:"tune-slot-list"});for(let O of b){let D={...p,id:O.id},F=at(O),Z=we("li",{tabindex:"0","data-piece":O.id,"aria-label":`${F}, hidden. Press Enter to show it.`}),K=()=>f({t:"show",piece:D},Z,O.id),me=$o("Show",`Show ${F}`);me.addEventListener("click",K),Z.addEventListener("keydown",Be=>{Be.key==="Enter"&&Be.target===Z&&(Be.preventDefault(),K())}),Z.append(we("span",{class:"tune-slot-name"},F),we("div",{class:"tune-piece-tools"},me)),k.append(Z)}g.append(k),s.append(g)}if(o.spec().layout?.boxes[Nt(l.part,t.slot)]){let g=we("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),k=we("div",{},g);g.addEventListener("click",()=>f({t:"reset",slot:p},k)),s.append(k)}if(Br?.startsWith(`${u}/`)){let g=Br.slice(u.length+1);Br=null,[...s.querySelectorAll("li[data-piece]")].find(k=>k.dataset.piece===g)?.focus()}};i()}function Fb(e,t,o,n){let r=we("div",{class:"tune-cell"}),s={section:e.section,slot:e.slot},a=l=>({t:"drop",piece:e,target:{kind:"cell",slot:s,cell:{...t,...l}}}),i=[["Column",t.c,1,o-t.w+1,l=>a({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>a({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,p,d,u]of i){let h=we("div",{class:"tune-row tune-stepper"},we("span",{},l)),f=$o("\u2212",`${l} down`,c<=p),m=$o("+",`${l} up`,c>=d);f.addEventListener("click",()=>n(u(c-1),h,e.id)),m.addEventListener("click",()=>n(u(c+1),h,e.id)),h.append(f,we("output",{"aria-label":l},String(c)),m),r.append(h)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=we("div",{class:"tune-row"}),d=we("select",{"aria-label":c});d.append(we("option",{value:""},"Fill its cells"),...go.map(u=>we("option",{value:u},zb[u]))),d.value=t[l]??"",d.addEventListener("change",()=>n({t:"align",piece:e,[l]:d.value||void 0},p,e.id)),p.append(we("label",{},c),d),r.append(p)}return r}function Nb(e,t,o,n){let r=we("details",{class:"tune-slot-piece"},we("summary",{},"Which facts show, and their words")),s=a=>{let i=structuredClone(t);a(i),i.hide&&!i.hide.length&&delete i.hide,i.labels&&!Object.keys(i.labels).length&&delete i.labels,n({t:"settings",piece:e,settings:i.hide||i.labels?i:null},r)};for(let a of o){let i=we("div",{class:"tune-slot-fact"}),l=we("input",{type:"checkbox","aria-label":`Show ${a.label}`});l.checked=!t.hide?.includes(a.role),l.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(l.checked?p.delete(a.role):p.add(a.role),o.every(d=>p.has(d.role))){l.checked=!0;let d=r.querySelector(":scope > .tune-slot-error");d||r.append(d=we("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}s(d=>d.hide=o.map(u=>u.role).filter(u=>p.has(u)))});let c=we("input",{type:"text",maxlength:"40",placeholder:a.label,"aria-label":`Words for ${a.label}`});c.value=t.labels?.[a.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();s(d=>{let u={...d.labels??{}};p&&p!==a.label?u[a.role]=p:delete u[a.role],d.labels=u})}),i.append(l,c),r.append(i)}return r.append(we("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}var xa="The layout's own",Vt=e=>`${e} px`,Sn=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,ka=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],Sa=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],Mc=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function Cm(e,t){Hb();let{el:o,row:n}=e,{now:r,set:s}=t,a=(M,N,q,ee,Y,Q,Ve,Me,je,re=!1)=>{let he=Math.min(Q,Math.max(Y,Math.round(ee/Ve)*Ve)),lt=n(M,N,e.slider(Y,Q,Ve,q??he,Me,Gt=>{lt.classList.remove("tune-unset"),s(Wr=>je(Wr,Gt))}));if(re&&lt.querySelectorAll("wa-slider, input").forEach(Gt=>Gt.disabled=!0),q===void 0)lt.classList.add("tune-unset");else if(!re){let Gt=o("button",{type:"button",class:"tune-link"},"Use the layout's own");Gt.addEventListener("click",()=>s(Wr=>je(Wr,void 0),!0)),lt.append(Gt)}return lt},i=(M,N,q,ee)=>n(M,N,e.checkbox(q,ee)),l=e.group("Fill",!1);e.color("Fill color",r.fill?.color,"",(M,N)=>M.fill=Sn({...M.fill,color:N}));let c=r.fill?.layers??[],p=(M,N)=>M.fill=Sn({...M.fill,layers:N.length?N:void 0});if(c.forEach((M,N)=>{let q=o("div",{class:"tune-layer-head"});q.append(o("strong",{},`Layer ${N+1}: ${M.kind==="gradient"?"gradient":"picture"}`));let ee=re=>()=>s(he=>{let lt=[...he.fill?.layers??[]],[Gt]=lt.splice(N,1);lt.splice(re,0,Gt),p(he,lt)},!0);for(let[re,he,lt]of[["Up",N-1,N===0],["Down",N+1,N===c.length-1]]){let Gt=o("button",{type:"button",class:"tune-link"},re);Gt.disabled=lt,Gt.addEventListener("click",ee(he)),q.append(Gt)}let Y=o("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>s(re=>p(re,(re.fill?.layers??[]).filter((he,lt)=>lt!==N)),!0)),q.append(Y),l.append(q);let Q=(re,he=!1)=>s(lt=>re(lt.fill.layers[N]),he);if(M.kind==="gradient"){e.gradient(l,M.gradient,(re,he)=>Q(lt=>lt.kind==="gradient"&&re(lt.gradient),he));return}let Ve=o("input",{type:"url",class:"tune-text",placeholder:"https://",value:M.url,"aria-label":"Picture address"}),Me=o("p",{class:"tune-note"});Ve.addEventListener("change",()=>{let re=Ve.value.trim();Me.textContent=sl(re)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",sl(re)&&Q(he=>he.kind==="image"&&(he.url=re))}),n(l,"Picture address",Ve).append(Me);let je=typeof M.size=="string"?M.size:"pct";n(l,"Picture size",e.select([...Object.entries(op).map(([re,he])=>({value:re,label:he})),{value:"pct",label:"A size I pick"}],je,re=>Q(he=>he.kind==="image"&&(he.size=re==="pct"?{pct:100}:re),!0))),typeof M.size!="string"&&n(l,"Size",e.slider(10,400,5,M.size.pct,re=>`${re} %`,re=>Q(he=>he.kind==="image"&&(he.size={pct:re})))),n(l,"Across",e.slider(0,100,1,M.x,re=>`${re} %`,re=>Q(he=>he.kind==="image"&&(he.x=re)))),n(l,"Down",e.slider(0,100,1,M.y,re=>`${re} %`,re=>Q(he=>he.kind==="image"&&(he.y=re)))),n(l,"Repeat",e.select(Object.entries(np).map(([re,he])=>({value:re,label:he})),M.repeat,re=>Q(he=>he.kind==="image"&&(he.repeat=re)))),n(l,"Stays put while scrolling",e.checkbox(!!M.fixed,re=>Q(he=>he.kind==="image"&&(re?he.fixed=!0:delete he.fixed)))),n(l,"Picture strength",e.slider(0,100,5,Math.round((M.strength??1)*100),re=>`${re} %`,re=>Q(he=>he.kind==="image"&&(re>=100?delete he.strength:he.strength=re/100))))}),c.length<ep){let M=o("div",{class:"tune-actions"}),N=(ee,Y)=>{let Q=o("button",{type:"button",class:"pv-btn"},ee);Q.addEventListener("click",()=>s(Ve=>p(Ve,[...Ve.fill?.layers??[],Y()]),!0)),M.append(Q)},q=t.roles;N("Add a gradient",()=>({kind:"gradient",gradient:{from:q.accent,to:q.surface,angle:135,shape:"linear",stops:[{color:q.accent,at:0},{color:q.surface,at:100}]}})),N("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),l.append(M),l.append(o("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=r.borders,h=!ka.some(([M])=>u?.[M])&&!t.memo.has(`split:border:${t.id}`),f=(M,N)=>{let q=u?.[M];n(d,N,e.select([{value:"",label:xa},...Object.entries(ol).map(([ee,Y])=>({value:ee,label:Y}))],q?q.width===0?"none":q.style:"",ee=>s(Y=>{let Q={...Y.borders};ee?Q[M]=ee==="none"?{width:0,style:"none",color:"border"}:{width:Q[M]?.width||2,style:ee,color:Q[M]?.color??"border"}:delete Q[M],Y.borders=Sn(Q)},!0))),q&&q.width>0&&(n(d,`${N} width`,e.slider(1,Jd,1,q.width,Vt,ee=>s(Y=>Y.borders[M].width=ee))),e.color(`${N} color`,q.color,t.roles.border,(ee,Y)=>ee.borders[M].color=Y??"border"))};if(i(d,"Same on every side",h,M=>s(N=>{M?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let q=N.borders;if(q)if(M){let ee=q.all??ka.map(([Y])=>q[Y]).find(Boolean);N.borders=ee?{all:ee}:void 0}else q.all&&(N.borders=Object.fromEntries(ka.map(([ee])=>[ee,{...q.all}])))},!0)),h)f("all","Border");else for(let[M,N]of ka)f(M,`${N} border`);let m=r.outline;n(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(ol).filter(([M])=>M!=="none").map(([M,N])=>({value:M,label:N}))],m?.style??"",M=>s(N=>N.outline=M?{width:N.outline?.width??2,style:M,color:N.outline?.color??"accent",offset:N.outline?.offset??2}:void 0,!0))),m&&(n(d,"Outline width",e.slider(0,10,1,m.width,Vt,M=>s(N=>N.outline.width=M))),n(d,"Outline gap",e.slider(-10,20,1,m.offset,Vt,M=>s(N=>N.outline.offset=M))),e.color("Outline color",m.color,t.roles.accent,(M,N)=>M.outline.color=N??"accent"));let w=e.group("Corners",!1),v=r.corners,x=!Sa.some(([M])=>v?.[M]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);i(w,"Same on every corner",x,M=>s(N=>{if(M?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!N.corners)return;let q=N.corners??{},ee=q.all??Sa.map(([Y])=>q[Y]).find(Y=>Y!==void 0)??t.seen.radius;N.corners=M?{all:ee}:Object.fromEntries(Sa.map(([Y])=>[Y,q[Y]??ee]))},!0));let b=M=>(N,q)=>N.corners=Sn({...N.corners,[M]:q});if(x)a(w,"Corners",v?.all,t.seen.radius,0,il,1,Vt,b("all"));else for(let[M,N]of Sa)a(w,N,v?.[M],v?.all??t.seen.radius,0,il,1,Vt,b(M));let g=e.group("Shadow",!1),k=r.shadows;if(n(g,"Shadow",e.select([{value:"",label:xa},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],k===void 0?"":k.length?"own":"none",M=>s(N=>N.shadows=M===""?void 0:M==="none"?[]:N.shadows?.length?N.shadows:[Sm()],!0))),(k??[]).forEach((M,N)=>{let q=(Me,je=!1)=>s(re=>Me(re.shadows[N]),je),ee=o("div",{class:"tune-layer-head"});ee.append(o("strong",{},`Shadow ${N+1}`));let Y=o("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>s(Me=>Me.shadows=Me.shadows.filter((je,re)=>re!==N),!0)),ee.append(Y),g.append(ee);let Q=n(g,"Where it falls",e.slider(0,359,1,M.angle,Me=>`${Me}\xB0`,Me=>{Ve.set(Me),q(je=>je.angle=Me)})),Ve=Bb(o,M.angle,Me=>{let je=Q.querySelector("input.tune-num");je&&(je.value=String(Me));let re=Q.querySelector("wa-slider");re&&(re.value=Me),q(he=>he.angle=Me)});Q.prepend(Ve.node),n(g,"Distance",e.slider(0,60,1,M.distance,Vt,Me=>q(je=>je.distance=Me))),n(g,"Softness",e.slider(0,80,1,M.blur,Vt,Me=>q(je=>je.blur=Me))),n(g,"Spread",e.slider(-20,40,1,M.spread,Vt,Me=>q(je=>je.spread=Me))),n(g,"Strength",e.slider(0,100,1,Math.round(M.strength*100),Me=>`${Me} %`,Me=>q(je=>je.strength=Me/100))),e.color("Shadow color",M.color,"#000000",(Me,je)=>Me.shadows[N].color=je??{light:"#000000",dark:"#000000"}),n(g,"Inside the box",e.checkbox(!!M.inset,Me=>q(je=>Me?je.inset=!0:delete je.inset)))}),k?.length&&k.length<Qd){let M=o("button",{type:"button",class:"pv-btn"},"Add another shadow");M.addEventListener("click",()=>s(N=>N.shadows=[...N.shadows??[],Sm()],!0)),g.append(M)}let O=e.group("Spacing",!1),D=r.padding,F=!Mc.some(([M])=>D?.[M]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);i(O,"Same room on every side",F,M=>s(N=>{if(M?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!N.padding)return;let q=N.padding??{};N.padding=M?{all:q.t??q.l??q.all??t.seen.padY}:{t:q.all??t.seen.padY,r:q.all??t.seen.padX,b:q.all??t.seen.padY,l:q.all??t.seen.padX}},!0));let Z=M=>(N,q)=>N.padding=Sn({...N.padding,[M]:q});if(F)a(O,"Room inside",D?.all,t.seen.padY,0,rl,1,Vt,Z("all"));else for(let[M,N]of Mc)a(O,`Room inside, ${N.toLowerCase()}`,D?.[M],M==="l"||M==="r"?t.seen.padX:t.seen.padY,0,rl,1,Vt,Z(M));for(let[M,N]of Mc)a(O,`Room outside, ${N.toLowerCase()}`,r.margin?.[M],0,0,tp,1,Vt,(q,ee)=>q.margin=Sn({...q.margin,[M]:ee}));let K=e.group("Size",!1),me=r.box;if(t.framed){if(K.append(o("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),me){let M=o("button",{type:"button",class:"tune-link"},"Clear the old size settings");M.addEventListener("click",()=>s(N=>delete N.box,!0)),K.append(M)}}else{let M=Y=>Q=>{let Ve={...Q.box};Y(Ve),Q.box=Sn(Ve)},N=me?.w;n(K,"Width",e.select([{value:"",label:xa},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],N===void 0?"":N==="auto"?"auto":"px"in N?"px":"pct",Y=>s(M(Q=>Q.w=Y===""?void 0:Y==="auto"?"auto":Y==="px"?{px:Math.max(qo[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),N&&N!=="auto"&&"px"in N&&n(K,"Width in pixels",e.slider(qo[0],ss,1,N.px,Vt,Y=>s(M(Q=>Q.w={px:Y})))),N&&N!=="auto"&&"pct"in N&&n(K,"Share",e.slider(1,100,1,N.pct,Y=>`${Y} %`,Y=>s(M(Q=>Q.w={pct:Y}))));let q=me?.h,ee=e.select([{value:"",label:xa},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],q===void 0?"":q==="auto"?"auto":"px",Y=>s(M(Q=>Q.h=Y===""?void 0:Y==="auto"?"auto":{px:120}),!0));ee.disabled=t.guarded,n(K,"Height",ee),q&&q!=="auto"&&!t.guarded&&n(K,"Height in pixels",e.slider(1,ss,1,q.px,Vt,Y=>s(M(Q=>Q.h={px:Y})))),a(K,"Least height",me?.minH,0,0,ss,1,Vt,(Y,Q)=>M(Ve=>Ve.minH=Q)(Y)),a(K,"Most width",me?.maxW,t.seen.width??600,qo[0],ss,1,Vt,(Y,Q)=>M(Ve=>Ve.maxW=Q)(Y)),K.append(o("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let Be=e.group("Effects",!1),xe=["blur","rotate"];for(let[M,N]of Object.entries(rp)){let q=t.guarded&&xe.includes(M),ee=M==="brightness"||M==="contrast"||M==="saturate"?100:0;a(Be,N.label,r.effects?.[M],ee,N.min,N.max,1,Y=>`${Y} ${N.unit}`,(Y,Q)=>Y.effects=Sn({...Y.effects,[M]:Q}),q)}return t.guarded&&Be.append(o("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),Be}var Sm=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function Bb(e,t,o){let n=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),r=e("span",{class:"tune-dial-dot","aria-hidden":"true"});n.append(r);let s=t,a=l=>{s=(Math.round(l)%360+360)%360,n.setAttribute("aria-valuenow",String(s)),n.setAttribute("aria-valuetext",`${s} degrees`),r.style.transform=`rotate(${s}deg) translateX(14px)`};a(t);let i=l=>{let c=n.getBoundingClientRect();a(Math.atan2(l.clientY-(c.top+c.height/2),l.clientX-(c.left+c.width/2))*180/Math.PI),o(s)};return n.addEventListener("pointerdown",l=>{n.setPointerCapture(l.pointerId),i(l);let c=p=>i(p);n.addEventListener("pointermove",c),n.addEventListener("pointerup",()=>n.removeEventListener("pointermove",c),{once:!0})}),n.addEventListener("keydown",l=>{let c=l.shiftKey?15:5;if(l.key==="ArrowRight"||l.key==="ArrowUp")a(s+c);else if(l.key==="ArrowLeft"||l.key==="ArrowDown")a(s-c);else return;l.preventDefault(),o(s)}),{node:n,set:a}}var Db=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function Hb(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=Db,document.head.append(e)}function Ca(e){return e.split(/[:(]/)[0].trim()}var Tc=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function Vb(e,t,o){let n=Tc(o);if(!n.length)return 0;let r=[Tc(Ca(t)),Tc(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],s=0;for(let a of r){if(!a.length)continue;if(a.join(" ")===n.join(" "))return 1;let i=a.filter(l=>n.includes(l)).length;s=Math.max(s,i/Math.max(a.length,n.length))}return s}function Em(e,t,o={}){let n={},r=new Set;for(let[a,i]of Object.entries(o))a in e&&(n[a]=i,r.add(i));let s=[];for(let[a,i]of Object.entries(e))if(!(a in n||a.startsWith("field_")))for(let l of t){let c=Vb(a,i.label,l.name);c>=.5&&s.push({role:a,id:l.id,s:c})}s.sort((a,i)=>i.s-a.s);for(let a of s)a.role in n||r.has(a.id)||(n[a.role]=a.id,r.add(a.id));return n}function $m(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var jb={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Lm(e,t){return Object.entries(e).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),s=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),a=n.label.indexOf(":"),i=r||a<0?"":n.label.slice(a+1).trim();return{role:o,name:s,about:i?i.charAt(0).toUpperCase()+i.slice(1):"",answer:jb[n.kind],field:r?Number(r[1]):t[o]??null}})}var Zs=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Am(e,t){let o=t.filter(s=>s.field!==null),n=t.filter(s=>s.field===null),r=s=>`<li><h3>${Zs(s.name)}${s.field!==null?` <span class="num">field ${s.field}</span>`:""}</h3>${s.about?`<p>${Zs(s.about)}</p>`:""}<p class="kind">${Zs(s.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Zs(e)}: field sheet</title>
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
<h1>${Zs(e)}: field sheet</h1>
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
`}var jt=4.5,Mm=12,Rc=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Cn(e,t,o){let n=o??e.tokens.themes[t];if(!n)return null;let r=e.tokens.panelOpacity[t];return{...n,panel:Oo(n.background,n.panel??n.surface,r.panel),card:Oo(n.background,n.card??n.surfaceAlt,r.card)}}function Tm(e){let t=[],o=[...["light","dark"].map(n=>({label:n,name:n,roles:Cn(e,n)})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,name:n.base,roles:Cn(e,n.base,n.colors)}))];for(let{label:n,name:r,roles:s}of o){if(!s)continue;for(let[i,l]of Rc){let c=nt(s[i],s[l]);c<jt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: ${i} on ${l} is ${c.toFixed(2)}:1, needs ${jt}:1`})}let a=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[r]:void 0;if(a){let i=Jt(a);i.forEach((l,c)=>{let p=c===0?"start":c===i.length-1?"end":`color ${c+1}`,d=nt(s.text,l.color);d<jt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: text on the gradient's ${p} ${p.startsWith("color")?"":"color "}is ${d.toFixed(2)}:1, needs ${jt}:1`.replace("  "," ")})})}for(let[i,l]of Object.entries(e.tokens.groupColors)){let c=typeof l=="string"?l:l[r];for(let p of["background","surface"]){let d=nt(c,s[p]);d<jt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: group ${i} color on ${p} is ${d.toFixed(2)}:1, needs ${jt}:1`})}}for(let i of e.tokens.prefixes){let l=nt(i.color,s.surface);l<jt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: prefix "${i.label}" on surface is ${l.toFixed(2)}:1, needs ${jt}:1`})}}return t.push(...Wb(e)),t}function qs(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=Cn(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??Oo(n.border,n.text,.5):n[t]??null}function Ea(e,t,o,n){let r=e.tokens.elements?.[t];if(!r||r.hide||!e.tokens.themes[o])return null;let s=r.fill?.layers??[],a=s.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),i=s.some(d=>d.kind==="image");if(!r.color&&!r.fill?.color&&!a.length&&!r.textGradient)return null;let l=i?[]:a.length?a.flatMap(d=>Jt(d).map(u=>u.color)):r.fill?.color?[qs(e,r.fill.color,o)]:[],c=l.length&&l.every(Boolean)?l:n?.behind?[n.behind]:[];if(!c.length)return null;if(r.textGradient){let d=Jt(r.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>nt(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=r.color?qs(e,r.color,o):n?.color||Cn(e,o).text;return p?{ratio:Math.min(...c.map(d=>nt(p,d))),fg:p,bgs:c}:null}function Wb(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let r=Ea(e,n,o);r&&r.ratio<jt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${jt}:1`})}return t}function Ub(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Rm(e){let t=Ub(e);return t+1e-9<Mm?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${Mm}px`}]:[]}var Gb=e=>({check:"copyright",severity:"hard",message:e});function Zb(e,t,o){let n=Qn(e);if(n==="gradient"){let r=e.tokens.backdrop?.gradient?.[t];if(r)return Jt(r).map((s,a,i)=>({what:a===0?"the gradient's start":a===i.length-1?"the gradient's end":`the gradient's color ${a+1}`,color:s.color}))}if(n==="photo"){let s=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:s,photo:!0}]}return[{what:"the page background",color:o}]}function Om(e){let t=[],o=[...["light","dark"].map(n=>({label:n,base:n,own:void 0})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,base:n.base,own:n.colors}))];for(let{label:n,base:r,own:s}of o){let a=Cn(e,r,s);if(!a)continue;let i=s??e.tokens.themes[r],l=e.tokens.panelOpacity[r].panel;for(let c of Zb(e,r,i.background)){let p=Oo(c.color,i.panel??i.surface,l);for(let[d,u]of[["words",a.text],["links",a.link]]){let h=nt(u,p);if(h<jt){let f=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,m=`${n} theme: Jcink's copyright ${d} on ${f} are ${h.toFixed(2)}:1, need ${jt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${m}. Check it over the real photo`}:Gb(m))}}}}return t}var Pm=/^#[0-9a-f]{6}$/,qb=e=>Pm.test(e);function $a(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),Pm.test(t)?t:null}function _m(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,r=(t&255)/255,s=Math.max(o,n,r),a=s-Math.min(o,n,r),i=0;return a&&(s===o?i=(n-r)/a%6:s===n?i=(r-o)/a+2:i=(o-n)/a+4,i*=60,i<0&&(i+=360)),{h:i,s:s?a/s:0,v:s}}function La(e,t,o){let n=r=>{let s=(r+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(s,4-s,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function Xb(e,t=7){let o=kr(e);return Array.from({length:t},(n,r)=>Mi({...o,l:92-77*r/(t-1)}))}function Kb(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&qb(o)).slice(0,12):[]}catch{return[]}}var vt=(e,t={},o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return o!==void 0&&(n.textContent=o),n},Aa=null;function nr(e){let t=$a(e.value)??"#000000",o=_m(t),n=vt("div",{class:"cp"}),r=vt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),s=vt("span",{class:"cp-chip","aria-hidden":"true"}),a=vt("span",{class:"cp-code"});r.append(s,a);let i=vt("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});i.hidden=!0,n.append(r,i);let l=vt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=vt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let p=vt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=vt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=vt("div",{class:"cp-tools"});u.append(d);let h=window.EyeDropper;if(h){let F=vt("button",{type:"button",class:"cp-small"},"Pick from screen");F.addEventListener("click",()=>{new h().open().then(Z=>{let K=$a(Z.sRGBHex);K&&g(K)}).catch(()=>{})}),u.append(F)}let f=vt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=vt("div",{class:"cp-reuse"}),w=vt("p",{class:"cp-contrast","aria-live":"polite"}),v=vt("button",{type:"button",class:"cp-small cp-done"},"Done");i.append(l,p,u,vt("p",{class:"cp-head"},"Lighter and darker"),f,m,w,v);let x=(F,Z)=>{let K=vt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${Z} ${F}`,"aria-label":`${Z} ${F}`});return K.style.background=F,F===t&&K.setAttribute("aria-current","true"),K.addEventListener("click",()=>g(F)),K};function b(F=!1){s.style.background=t,a.textContent=t,r.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${La(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),F||(p.value=String(Math.round(o.h))),document.activeElement!==d&&(d.value=t),f.replaceChildren(...Xb(t).map((K,me)=>x(K,me<3?"Lighter":me>3?"Darker":"Middle")));let Z=e.against?.();if(Z){let K=nt(t,Z.hex);w.textContent=`Against ${Z.label}: ${K.toFixed(1)} to 1. ${K>=4.5?"Easy to read.":K>=3?"Fine for big text only.":"Hard to read."}`,w.className=`cp-contrast ${K>=4.5?"cp-ok":"cp-low"}`}else w.textContent=""}function g(F,Z){t=F,o=Z??_m(F),b(!!Z),e.onInput(t)}function k(){m.replaceChildren();let F=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",Kb().map(Z=>({label:"Mood color",hex:Z}))]];for(let[Z,K]of F){let me=new Set,Be=K.flatMap(M=>{let N=$a(M.hex);return!N||me.has(N)?[]:(me.add(N),[{label:M.label,hex:N}])});if(!Be.length)continue;let xe=vt("div",{class:"cp-swatches",role:"list","aria-label":Z});xe.append(...Be.map(M=>x(M.hex,M.label))),m.append(vt("p",{class:"cp-head"},Z),xe)}}let O=F=>{let Z=l.getBoundingClientRect(),K=Math.min(1,Math.max(0,(F.clientX-Z.left)/Z.width)),me=1-Math.min(1,Math.max(0,(F.clientY-Z.top)/Z.height)),Be={h:o.h,s:K,v:me};g(La(Be.h,K,me),Be)};l.addEventListener("pointerdown",F=>{l.setPointerCapture(F.pointerId),O(F)}),l.addEventListener("pointermove",F=>{l.hasPointerCapture(F.pointerId)&&O(F)}),l.addEventListener("keydown",F=>{let Z=F.shiftKey?.1:.02,K={...o};if(F.key==="ArrowLeft")K.s=Math.max(0,K.s-Z);else if(F.key==="ArrowRight")K.s=Math.min(1,K.s+Z);else if(F.key==="ArrowUp")K.v=Math.min(1,K.v+Z);else if(F.key==="ArrowDown")K.v=Math.max(0,K.v-Z);else return;F.preventDefault(),g(La(K.h,K.s,K.v),K)}),p.addEventListener("input",()=>{let F={...o,h:Number(p.value)};g(La(F.h,F.s,F.v),F)}),d.addEventListener("input",()=>{let F=$a(d.value);d.setAttribute("aria-invalid",F?"false":"true"),F&&F!==t&&g(F)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let D=()=>{i.hidden=!0,r.setAttribute("aria-expanded","false"),Aa===D&&(Aa=null)};return r.addEventListener("click",()=>{if(!i.hidden)return D();Aa?.(),Aa=D,k(),b(),i.hidden=!1,r.setAttribute("aria-expanded","true"),e.onOpen?.()}),v.addEventListener("click",()=>{D(),r.focus()}),i.addEventListener("keydown",F=>{F.key==="Escape"&&(D(),r.focus())}),b(),n}var rr=(e,t,o)=>Math.max(t,Math.min(o,e));function sr(e,t,o){let n=kr(e);return Mi({l:t(n.l),a:n.a*o,b:n.b*o})}function Im(e,t){let o=t==="dark",n=o?.8:.6,r=kr(e.background).l,s=o?rr(100-r,6,16):rr(100-r,92,97),a=p=>Math.abs(kr(p).l-r),i={...e};i.background=sr(e.background,()=>s,n);for(let p of["surface","panel"]){let d=e[p];d&&(i[p]=sr(d,()=>o?rr(s+a(d)*1.2,s,26):rr(s+a(d)*1.2,s,100),n))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(i[p]=sr(d,()=>o?rr(s+a(d)*1.2,s+3,30):rr(s-a(d)*.4,82,s-3),n))}let l=(p,d)=>u=>rr(100-u,p,d);i.border=sr(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(i.borderStrong=sr(e.borderStrong,o?l(32,58):l(55,78),n)),i.text=sr(e.text,o?l(82,94):l(8,22),n),i.textMuted=sr(e.textMuted,o?l(62,76):l(34,48),n);let c=[i.background,i.surface,i.surfaceAlt,i.panel,i.card].filter(p=>!!p);return i.text=Sr(i.text,c,7),i.textMuted=Sr(i.textMuted,c,4.5),i.link=Sr(e.link,c,4.5),i.accent=Sr(e.accent,[i.background,i.surface],3),i.onAccent=Sr(e.onAccent,[i.accent],4.5),i}var Yb={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Oc={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},ir={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Jb={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},zm={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Lo={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Fm=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Nm=["panel","card","borderStrong"],Qb={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},ew={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},tw={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},ow={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},Ma=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function T(e,t={},o){let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return o!==void 0&&(n.textContent=o),n}function Ke(e,t={},o){let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return o!==void 0&&(n.textContent=o),n}var nw=0;function X(e,t,o){let n=T("div",{class:"tune-row"});n.dataset.find=t;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=t;else if(r)r.setAttribute("label",t);else{let s=`tune-${++nw}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=s,n.append(T("label",{for:s},t))}return n.append(o),e.append(n),n}var _c="(max-width: 699px)",Wt="__none";function Se(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",r=Ke("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let a of n?e.slice(1):e)r.append(Ke("wa-option",{value:a.value||Wt},a.label));return(a=>{let i=a||(n?"":Wt);r.setAttribute("value",i),r.value=i})(t),r.addEventListener("change",()=>o(r.value===Wt?"":r.value)),r}function Je(e,t,o,n,r,s){let a=T("span",{class:"tune-slider"}),i=Ke("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=T("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=T("output",{}),p=(String(o).split(".")[1]??"").length,d=u=>{let h=r(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return l.value=String(n),d(n),i.addEventListener("input",()=>{let u=Number(i.value);l.value=String(u),d(u),s(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(i.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(p));l.value=String(h),i.value=h,d(h),s(h)}),a.append(i,l,c),a}function Dr(e,t){let o=Ke("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function Bm(e,t,o,n){let r=Ke("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return r.append(Ke("wa-icon",{name:e,label:t})),r.disabled=o,r.addEventListener("click",n),r}function Xs(e,t,o,n){let r=Ke("wa-details",{class:e,summary:t,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",s=>s.target===r&&n(!0)),r.addEventListener("wa-hide",s=>s.target===r&&n(!1))),r}function Ks(e,t,o,n){let r=T("div",{class:"tune-grad"}),s=T("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});s.style.background=Jn({...t,shape:"linear",angle:90}),r.append(s);let a=(l,c)=>{l.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=Jt(l);l.from=p[0].color,l.to=p[p.length-1].color},i=Jt(t);if(i.forEach((l,c)=>{let p=T("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(T("span",{class:"tune-grad-name"},d),nr({label:d,value:l.color,palette:n,onInput:h=>o(f=>{let m=Jt(f);m[c].color=h,a(f,m)})}));let u=Je(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>o(f=>{let m=Jt(f);m[c].at=h,a(f,m)}));if(u.classList.add("tune-grad-at"),p.append(u),i.length>2){let h=T("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),h.addEventListener("click",()=>o(f=>{let m=Jt(f);m.splice(c,1),a(f,m)},!0)),p.append(h)}r.append(p)}),i.length<_d){let l=T("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let p=Jt(c),d=0;for(let m=1;m<p.length;m++)p[m].at-p[m-1].at>p[d+1].at-p[d].at&&(d=m-1);let u=p[d],h=p[d+1],f=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),a(c,p)},!0)),r.append(l)}X(r,"Shape",Se([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&X(r,t.shape==="conic"?"Starting angle":"Direction",Je(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(X(r,"Center, left to right",Je(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),X(r,"Center, top to bottom",Je(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(r)}function Dm(e,t){let o={},n=new Set,r="skin",s="",a=new Set,i=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>cr());let c=matchMedia(_c);c.addEventListener("change",()=>cr());let p=null,d=null,u=null,h=null;function f(E,S,P,L){let $=`${r}:${S}`,_=n.has($)||!i.has(r)&&!E.querySelector("wa-details.tune-group");_&&n.add($);let j=Xs("tune-group",S,_,W=>W?n.add($):n.delete($));return L&&j.append(T("p",{class:"tune-also"},`Also changes: ${L}.`)),P&&j.append(T("p",{class:"tune-note"},P)),E.append(j),j}function m(E,S,P){let L=Ke("wa-select",{size:"small",value:E||Wt});S&&L.append(Ke("wa-option",{value:Wt},typeof S=="string"?S:"Same as body text"));let $=t.fonts.some(_=>_.fonts.includes(E??""));E&&!$&&L.append(Ke("wa-option",{value:E},E));for(let _ of t.fonts){L.append(T("small",{},_.label));for(let j of _.fonts)L.append(Ke("wa-option",{value:j},j))}return L.value=E||Wt,L.addEventListener("change",()=>P(L.value===Wt?"":L.value)),L}let w=!1;function v(){if(w)return;w=!0;let E=t.fonts.flatMap(L=>L.fonts),S=[...new Set(E.join(""))].join(""),P=document.createElement("link");P.rel="stylesheet",P.href=`https://fonts.googleapis.com/css2?${E.map(L=>`family=${encodeURIComponent(L).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(S)}&display=swap`,document.head.append(P)}function x(E,S,P){let L=T("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),$=Ke("wa-select",{size:"small",value:E.font||Wt,class:"tune-words-font","aria-label":"Font"});$.append(Ke("wa-option",{value:Wt},"The layout's font"));for(let le of t.fonts){$.append(T("small",{},le.label));for(let se of le.fonts){let _e=Ke("wa-option",{value:se},se);_e.style.fontFamily=`"${se}", system-ui, sans-serif`,$.append(_e)}}E.font&&!t.fonts.some(le=>le.fonts.includes(E.font))&&$.append(Ke("wa-option",{value:E.font},E.font)),$.value=E.font||Wt,E.font&&($.style.fontFamily=`"${E.font}", system-ui, sans-serif`),$.addEventListener("wa-show",v),$.addEventListener("pointerenter",v,{once:!0}),$.addEventListener("focusin",v,{once:!0}),$.addEventListener("change",()=>P(le=>le.font=$.value===Wt?void 0:$.value,!0)),L.append($);let _=T("div",{class:"tune-words-strip"}),j=(le,se,_e,tt)=>{let ut=Ke("wa-button",{size:"small",appearance:_e?"accent":"outlined",variant:_e?"brand":"neutral",class:"tune-icon-btn",title:se});return ut.setAttribute("aria-pressed",String(_e)),ut.append(Ke("wa-icon",{name:le,label:se})),ut.addEventListener("click",tt),ut},W=Ke("wa-button-group",{label:"Bold, italic, underline"}),I=(E.weight??S.weight)>=600;W.append(j("text-b","Bold",I,()=>P(le=>le.weight=I?400:700,!0)),j("text-italic","Italic",E.italic===!0,()=>P(le=>le.italic=E.italic?void 0:!0,!0)),j("text-underline","Underline",E.underline===!0,()=>P(le=>le.underline=E.underline?void 0:!0,!0))),_.append(W);let A=Ke("wa-select",{size:"small",value:E.case??Wt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});A.append(Ke("wa-option",{value:Wt},"Aa"));for(let[le,se]of Object.entries(jd))A.append(Ke("wa-option",{value:le},se));A.value=E.case??Wt,A.addEventListener("change",()=>P(le=>le.case=A.value===Wt?void 0:A.value,!0)),_.append(A);let V=Ke("wa-button-group",{label:"Line up"});for(let[le,se]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let _e=E.align===le;V.append(j(se,`Line up: ${Wd[le]}`,_e,()=>P(tt=>tt.align=_e?void 0:le,!0)))}_.append(V);let U=E.size??(Math.round(S.size)||16),ne=T("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),J=T("output",{"aria-live":"polite"},`${U} px`);E.size===void 0&&J.classList.add("tune-unset-out");let ie=le=>P(se=>se.size=Math.min(rs[1],Math.max(rs[0],U+le)),!0);if(ne.append(Bm("minus","Smaller text",U<=rs[0],()=>ie(-1)),J,Bm("plus","Bigger text",U>=rs[1],()=>ie(1))),_.append(ne),L.append(_),E.size!==void 0||E.font||E.weight!==void 0||E.italic!==void 0||E.underline!==void 0||E.case||E.align){let le=T("button",{type:"button",class:"tune-link"},"Words back to the layout's own");le.addEventListener("click",()=>P(se=>{for(let _e of["size","font","weight","italic","underline","case","align"])delete se[_e]},!0)),L.append(le)}return L}function b(E,S){let P=T("section",{class:"tune-inspect","aria-label":"The element you picked"}),L=P,$={layout:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},_=n.has("insp-tab:style")||S.phone&&!n.has("insp-tab:layout")?"style":"layout",j=(z,B,te=$.style)=>{let ae=`insp:${z}`,pe=Xs("tune-inspect-group",z,n.has(ae)||B&&!n.has(`!${ae}`),De=>{n.delete(De?`!${ae}`:ae),n.add(De?ae:`!${ae}`)});return te.append(pe),L=pe,pe},W=T("div",{class:"tune-inspect-head"}),I=S.name.indexOf(": "),A=T("div");A.append(T("h3",{},I>0?S.name.slice(0,I):S.name)),I>0&&A.append(T("p",{class:"tune-note tune-inspect-what"},S.name.slice(I+2))),W.append(A);let V=T("button",{type:"button",class:"pv-btn"},"Done");V.addEventListener("click",()=>t.pick?.(null)),W.append(V),L.append(W);let U=T("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[z,B]of[["layout","Layout"],["style","Style"]]){let te=T("button",{type:"button",role:"tab",id:`tune-tab-${z}`,"aria-controls":`tune-pane-${z}`,"aria-selected":String(z===_)},B);te.tabIndex=z===_?0:-1,te.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${z}`);for(let[ae,pe]of Object.entries($))pe.hidden=ae!==z;for(let ae of U.querySelectorAll("[role=tab]")){let pe=ae===te;ae.setAttribute("aria-selected",String(pe)),ae.tabIndex=pe?0:-1}}),te.addEventListener("keydown",ae=>{if(ae.key!=="ArrowLeft"&&ae.key!=="ArrowRight")return;let pe=U.querySelector(`[role=tab]:not(#${te.id})`);pe.click(),pe.focus()}),U.append(te)}P.append(U);for(let[z,B]of Object.entries($))B.setAttribute("aria-labelledby",`tune-tab-${z}`),B.hidden=z!==_,P.append(B);if(L=$.layout,!S.phone&&S.piece){let[z,B,...te]=S.piece.split("/"),ae=te.join("/"),pe=t.parts.find(R=>R.id===t.spec().parts[z]?.part),De=pe?.slots?.[B];if(!De&&fi(B)&&pe){let R=T("div",{class:"tune-inspect-place"});R.append(T("p",{class:"tune-inspect-sub"},B===St?"Where it sits in the header":`Where it sits in the post: ${cs[B].toLowerCase()}`)),ym(R,{section:z,slot:B,id:ae},{spec:t.spec,dispatch:H=>t.dispatch(H)},t.lib,{shade:Z,shaded:K,headerImage:{get:()=>t.spec().images.header??"",set:H=>H&&!/^https:\/\/[^\s"'<>()]+$/.test(H)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(oe=>{H?oe.images.header=H:delete oe.images.header},!0),null)}}),$.layout.append(R)}if(De){let R=T("div",{class:"tune-inspect-place"});R.append(T("p",{class:"tune-inspect-sub"},`Where it sits in ${De.label.replace(/^The /,"the ")}`)),F(R,z,B,De,ae);let H=T("button",{type:"button",class:"tune-link"},`Every piece in ${De.label.replace(/^The /,"the ")}`);H.addEventListener("click",()=>{let ge=zm[z];ge&&(r=ge),n.add(`${r}:Layout`),cr(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),R.append(H);let oe=t.splitParts?.(S.piece)??[];if(oe.length){let ge=S.piece,be=T("button",{type:"button",class:"pv-btn"},"Split into pieces");be.addEventListener("click",()=>t.splitPiece?.(ge)),R.append(T("p",{class:"tune-note"},`Split it into ${oe.join(", ")}, so each moves on its own.`),be)}$.layout.append(R);let ue=uo(t.spec(),t.lib).parts[t.spec().parts[z].part]?.slots[B]?.template,Fe=To(z,ue??""),Qe=T("details",{class:"tune-inspect-layers",open:""});Qe.append(T("summary",{},"Layers")),$c(Qe,Fe,{spec:t.spec,dispatch:ge=>t.dispatch(ge),select:ge=>ge&&t.selectPiece?.(ge),selected:()=>S.piece??null},uo(t.spec(),t.lib)),$.layout.append(Qe)}}let ne=S.address,J=t.spec().tokens.elements?.[ne]??{},ie=t.theme(),le=t.spec().tokens.themes[ie],se=(z,B=!1)=>t.change(te=>{let ae=te.tokens.elements??={},pe=ae[ne]??={};z(pe);for(let De of Object.keys(pe))pe[De]===void 0&&delete pe[De];Object.keys(pe).length||delete ae[ne],Object.keys(ae).length||delete te.tokens.elements},B),_e=z=>z===""?void 0:z;if(X($.layout,"Hide it",Dr(!!J.hide,z=>se(B=>B.hide=z||void 0))),S.phone&&($.layout.append(T("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),S.piece)){let[z,B]=S.piece.split("/"),te=uo(t.spec(),t.lib).parts[t.spec().parts[z]?.part??""]?.slots[B]?.template;if(te){let ae=T("details",{class:"tune-inspect-layers",open:""});ae.append(T("summary",{},"Layers")),$c(ae,To(z,te),{spec:t.spec,dispatch:pe=>t.dispatch(pe),select:pe=>pe&&t.selectPiece?.(pe),selected:()=>S.piece??null,phone:!0},uo(t.spec(),t.lib)),$.layout.append(ae)}}let tt=(z,B,te,ae)=>{let pe=B===void 0?"":typeof B=="string"?B:"own";X(L,z,Se([{value:"",label:"The layout's own"},...Object.entries(gr).map(([De,R])=>({value:De,label:R.label})),{value:"own",label:"A color of my own"}],pe,De=>se(R=>{if(De==="own"){let H=/^#[0-9a-f]{6}$/i.test(te)?te.toLowerCase():le.accent;ae(R,{light:H,dark:H})}else ae(R,_e(De))},!0))),B&&typeof B!="string"&&X(L,`${z}, ${ie} theme`,nr({label:z,value:B[ie],palette:me,onInput:De=>se(R=>ae(R,{...B,[ie]:De}))}))};j("Colors",!1),S.now.words!==!1&&tt("Text color",J.color,S.now.color,(z,B)=>z.color=B),L.append(T("p",{class:"tune-note"},/ornament/i.test(S.name)?t.spec().tokens.ornament.family==="none"?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let ut=T("div",{class:"tune-warnings","aria-live":"polite"});L.append(ut),d=()=>{if(ut.textContent="",S.now.words===!1)return;let z=t.spec(),B=t.theme(),te=Ea(z,ne,B,S.seen?.theme===B?S.seen:void 0);if(!te)return;let ae=te.ratio.toFixed(2);if(te.ratio>=jt){ut.append(T("p",{class:"tune-ok"},`Easy to read: ${ae} to 1.`));return}ut.append(T("p",{class:"tune-warn-head"},`This text may be hard to read: ${ae} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let pe=z.tokens.elements?.[ne]??{},De=B==="light"?"dark":"light",R=(be,qe)=>{let Pe=z.tokens.themes[De]?qs(z,be,De):null;return B==="light"?{light:qe,dark:Pe??qe}:{light:Pe??qe,dark:qe}},H=T("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),oe=new Set,ue=(be,qe,Pe,it)=>{if(!qe||oe.has(be+qe+Pe))return;oe.add(be+qe+Pe);let Ot=T("button",{type:"button",class:"tune-choice"}),io=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");io.style.color=qe,io.style.background=Pe,Ot.append(io,T("span",{},be)),Ot.addEventListener("click",()=>se(it,!0)),H.append(Ot)},Fe=te.bgs[0],Qe=te.bgs.every(be=>nt(be,"#000000")<nt(be,"#ffffff"));if(te.letters){ut.append(T("p",{class:"tune-note"},"The hardest part is the gradient color "+te.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[be,qe,Pe]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",Qe?"#ffffff":"#000000",7]]){let it=zn(te.fg,te.bgs,qe,Pe);it&&ue(be,it,Fe,Ot=>Ot.color=R(pe.color,it))}let ge=!pe.fill?.layers?.length&&pe.fill?.color?qs(z,pe.fill.color,B):null;if(ge){let be=nt(te.fg,"#000000")<nt(te.fg,"#ffffff"),qe=zn(ge,[te.fg],be?"#ffffff":"#000000");qe&&ue(be?"Lighter fill":"Darker fill",te.fg,qe,Pe=>Pe.fill={...Pe.fill,color:R(pe.fill?.color,qe)})}H.childElementCount&&(ut.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),ut.append(H))},d(),j("Words",!S.now.pic).hidden=S.now.words===!1,$.style.prepend(L),L.append(x(J,S.now,se));let Gr=(z,B,te,ae,pe,De,R)=>{let H=J[B]??Math.min(ae,Math.max(te,Math.round(De/pe)*pe)),oe=X(L,z,Je(te,ae,pe,H,R,ue=>{oe.classList.remove("tune-unset"),se(Fe=>Fe[B]=ue)}));if(J[B]===void 0)oe.classList.add("tune-unset");else{let ue=T("button",{type:"button",class:"tune-link"},"Use the layout's own");ue.addEventListener("click",()=>se(Fe=>delete Fe[B],!0)),oe.append(ue)}},Zr=Xs("tune-inspect-group tune-more","More word settings",n.has("insp:more"),z=>z?n.add("insp:more"):n.delete("insp:more"));L.append(Zr);let qr=L;L=Zr,X(L,"Weight",Se([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(z=>({value:String(z),label:Yb[z]??String(z)}))],J.weight?String(J.weight):"",z=>se(B=>B.weight=z?Number(z):void 0))),Gr("Letter spacing","spacing",-2,20,.5,S.now.spacing,z=>`${z} px`),Gr("Line height","lineHeight",.8,3,.05,S.now.lineHeight||1.4,z=>`${z}\xD7`),L=qr;let Xr=Xs("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(J.textGradient||J.stroke||J.textShadow),z=>z?n.add("insp:fx"):n.delete("insp:fx"));L.append(Xr),L=Xr,X(L,"Gradient letters",Dr(!!J.textGradient,z=>se(B=>{z?B.textGradient={from:le.accent,to:le.text,angle:90,shape:"linear",stops:[{color:le.accent,at:0},{color:le.text,at:100}]}:delete B.textGradient},!0))),J.textGradient&&(L.append(T("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),Ks(L,J.textGradient,(z,B)=>se(te=>z(te.textGradient),B),me));let yt=J.stroke?.width??0;if(X(L,"Outline",Je(0,Gd,.5,yt,z=>z?`${z} px`:"None",z=>se(B=>{z?B.stroke={width:z,color:B.stroke?.color??"text"}:delete B.stroke},!!z!=!!yt))),J.stroke&&tt("Outline color",J.stroke.color,le.text,(z,B)=>z.stroke={width:z.stroke?.width??1,color:B??"text"}),X(L,"Text shadow",Se([{value:"",label:"None"},...Object.entries(Ud).map(([z,B])=>({value:z,label:B}))],J.textShadow??"",z=>se(B=>B.textShadow=_e(z)))),L=qr,S.now.pic){if(j("Picture",!0),X(L,"Shape",Se([{value:"",label:"The layout's own"},...Object.entries(Kd).map(([z,B])=>({value:z,label:B}))],J.ratio??"",z=>se(B=>B.ratio=_e(z),!0))),!S.now.framed){let z=Math.round(Math.min(qo[1],Math.max(qo[0],S.now.width||200))),B=J.box?.w&&J.box.w!=="auto"&&"px"in J.box.w?J.box.w.px:void 0,te=X(L,"Width",Je(qo[0],qo[1],1,B??z,ae=>`${ae} px`,ae=>{te.classList.remove("tune-unset"),se(pe=>pe.box={...pe.box,w:{px:ae}})}));if(B===void 0)te.classList.add("tune-unset");else{let ae=T("button",{type:"button",class:"tune-link"},"Use the layout's own");ae.addEventListener("click",()=>se(pe=>{let{w:De,...R}=pe.box??{};pe.box=Object.keys(R).length?R:void 0},!0)),te.append(ae)}}X(L,"What stays in view",Se([{value:"",label:"The layout's own"},...Object.entries(Yd).map(([z,B])=>({value:z,label:B}))],J.focus??"",z=>se(B=>B.focus=_e(z),!0))),L.append(T("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),$.style.prepend(L)}if(L=Cm({el:T,row:X,select:Se,slider:Je,checkbox:Dr,group:(z,B)=>j(z,B),color:(z,B,te,ae)=>tt(z,B,te,ae),gradient:(z,B,te)=>Ks(z,B,te,me)},{now:J,seen:{padX:S.now.padX,padY:S.now.padY,radius:S.now.radius,width:S.now.width},roles:{accent:le.accent,surface:le.surface,text:le.text,border:le.border},set:se,guarded:!!S.now.guard,framed:!!S.now.framed,memo:n,id:ne}),X(L,"Edge shape",Se([{value:"",label:"Straight (the layout's own)"},...Object.entries(Zd).map(([z,B])=>({value:z,label:B}))],J.edge?.shape??"",z=>se(B=>{z?B.edge={shape:z,side:B.edge?.side??"bottom",size:B.edge?.size??12}:delete B.edge},!0))),J.edge){let z=J.edge;X(L,"Shaped side",Se(Object.entries(qd).map(([B,te])=>({value:B,label:te})),z.side,B=>se(te=>te.edge={...z,side:B}))),X(L,"Edge size",Je(nl[0],nl[1],1,z.size,B=>`${B} px`,B=>se(te=>te.edge={...te.edge,size:B}))),L.append(T("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}X(L,"Texture",Se([{value:"",label:"None"},...Object.entries(Xd).map(([z,B])=>({value:z,label:B}))],J.texture?.kind??"",z=>se(B=>{z?B.texture={kind:z,strength:B.texture?.strength??.12}:delete B.texture},!0))),J.texture&&X(L,"Texture strength",Je(3,50,1,Math.round(J.texture.strength*100),z=>`${z} %`,z=>se(B=>B.texture={...B.texture,strength:z/100})));{let z=X(L,"How solid",Je(10,100,5,Math.round((J.opacity??(S.now.opacity||1))*100),B=>`${B} %`,B=>{z.classList.remove("tune-unset"),se(te=>te.opacity=B/100)}));J.opacity===void 0&&z.classList.add("tune-unset")}let Ln=T("div",{class:"tune-inspect-foot"});S.parents.length&&X(Ln,"Pick the box around it",Se([{value:"",label:"Choose a bigger box\u2026"},...S.parents.map(z=>({value:z.address,label:z.name}))],"",z=>z&&t.pick?.(z))),$.layout.append(Ln),P.append(T("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let dr=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");dr.disabled=!t.spec().tokens.elements?.[ne],dr.addEventListener("click",()=>t.change(z=>{delete z.tokens.elements?.[ne],z.tokens.elements&&!Object.keys(z.tokens.elements).length&&delete z.tokens.elements},!0)),P.append(dr),E.append(P)}function g(E,S,P,L){let $=[],_=Rc.filter(([ie])=>ie===E).map(([,ie])=>ie),j=_.map(ie=>S[ie]),W=S[L[0]??_[0]],I=(ie,le,se,_e,tt)=>{!se||$.some(ut=>ut.role===le&&ut.color===se)||$.push({label:ie,role:le,color:se,fg:_e,bg:tt})},A=Lo[E].toLowerCase(),V=zn(S[E],j,"#000000"),U=zn(S[E],j,"#ffffff");I(`Darker ${A}`,E,V,V??"",W),I(`Lighter ${A}`,E,U,U??"",W);let ne=j.every(ie=>nt(ie,"#000000")<nt(ie,"#ffffff")),J=zn(S[E],j,ne?"#ffffff":"#000000",7);I(`Extra clear ${A}`,E,J,J??"",W);for(let ie of L){if(ie==="panel"||ie==="card"||!P[ie])continue;let le=nt(S[E],"#000000")<nt(S[E],"#ffffff"),se=zn(P[ie],[S[E]],le?"#ffffff":"#000000");I(`${le?"Lighter":"Darker"} ${Lo[ie].toLowerCase()}`,ie,se,S[E],se??"")}return $}function k(){let E=t.spec(),S=t.theme();if(d?.(),p){p.textContent="";let P=Tm(E).filter(L=>L.message.startsWith(`${S} theme`));if(!P.length)h=null,p.append(T("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(T("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let L=T("ul",{class:"tune-warn"}),$=Cn(E,S),_=E.tokens.themes[S],j=new Map;for(let W of P){let I=W.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(I&&I[1]in Lo){let A=I[1];j.set(A,[...j.get(A)??[],I[2]]),L.append(T("li",{},`${Lo[A]} on ${Lo[I[2]].toLowerCase()}: ${I[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(I=W.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let A=I[1],V=T("li",{},`Text you styled yourself, on its fill: ${I[2]} to 1. `);if(t.pick){let U=T("button",{type:"button",class:"tune-link"},"Show it");U.addEventListener("click",()=>t.pick?.(A)),V.append(U)}L.append(V)}else L.append(T("li",{},W.message.replace(/^\w+ theme: /,"")))}p.append(L),h&&!j.has(h)&&(h=null);for(let[W,I]of j){let A=T("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===W)},`Fix ${Lo[W].toLowerCase()}`);A.addEventListener("click",()=>{h=h===W?null:W,k()}),p.append(A)}if(h){let W=h,I=T("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Lo[W].toLowerCase()}`});I.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let V of g(W,$,_,j.get(W))){let U=T("button",{type:"button",class:"tune-choice"}),ne=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");ne.style.color=V.fg,ne.style.background=V.bg,U.append(ne,T("span",{},V.label)),U.addEventListener("click",()=>{h=null,t.change(J=>{J.tokens.themes[S][V.role]=V.color},!0)}),I.append(U)}let A=T("button",{type:"button",class:"pv-btn"},"Keep my colors");A.addEventListener("click",()=>{h=null,k()}),I.append(A),p.append(I)}}}if(p){let P=Om(E).filter(L=>L.severity==="hard");if(P.length){let L=T("div",{class:"tune-copyright",role:"status"});L.append(T("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let $=T("ul");for(let _ of P)$.append(T("li",{},_.message.replace("Jcink's copyright ","")));L.append($),p.prepend(L)}}if(u){let P=Rm(E);u.textContent=P.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!P.length}}let O;function D(E,S){let L=t.spec().parts[S],$="navigation.none",_=T("div",{class:"tune-part"});if(S==="navigation"&&t.parts.some(I=>I.id===$)){let I=L.part===$,A=T("label",{class:"tune-check"});A.append(Dr(I,V=>t.change(U=>{if(V){O=U.parts.navigation;let ne=U.parts.navigation.modifiers.phonebar;U.parts.navigation={part:$,modifiers:ne===void 0?{}:{phonebar:ne}}}else U.parts.navigation=O??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),_.append(A)}let j=t.parts.filter(I=>I.section===S&&I.id!==$);L.part!==$&&X(_,Oc[S],Se(j.map(I=>({value:I.id,label:I.name})),L.part,I=>t.change(A=>{let V=t.parts.find(_e=>_e.id===I)?.modifiers??{},U=Object.fromEntries(Object.entries(A.parts[S].modifiers).filter(([_e,tt])=>V[_e]?.values.includes(tt))),ne=A.parts[S].part;A.parts[S]={part:I,modifiers:U};let J=A.layout?.boxes??{},ie=`slot:${ne}/`,le=t.lib.parts[I]?.slots??{},se=[];for(let _e of Object.keys(J)){let tt=_e.startsWith(ie)?_e.slice(ie.length):null;tt===null||!(tt in le)||(J[Nt(I,tt)]=J[_e],se.push(Nt(I,tt)))}if(ki(A),bp(A,t.lib),se.length&&$i(A,t.lib).length)for(let _e of se)delete A.layout?.boxes[_e];A.layout&&xi(A.layout)&&delete A.layout},!0)));let W=t.parts.find(I=>I.id===L.part);for(let[I,A]of Object.entries(W?.modifiers??{})){let V=L.modifiers[I]??A.default;X(_,A.label,Se(A.values.map(U=>({value:String(U),label:ow[String(U)]??Ma(U)})),String(V),U=>t.change(ne=>{let J=A.values.find(ie=>String(ie)===U);ne.parts[S].modifiers[I]=J}))).classList.add("tune-sub")}for(let[I,A]of Object.entries(W?.slots??{}))F(_,S,I,A);E.append(_)}function F(E,S,P,L,$){km(E,$!==void 0?{section:S,slot:P,id:$}:{section:S,slot:P},{spec:t.spec,dispatch:j=>t.dispatch(j)},uo(t.spec(),t.lib),{label:L.label,...L.facts?{facts:L.facts}:{},shade:Z,shaded:K})}function Z(E){t.change(S=>{let P=S.tokens.elements??={};P[E]={...P[E],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function K(E){return!!t.spec().tokens.elements?.[E]?.fill?.color}function me(){let E=t.spec().tokens.themes[t.theme()];return E?[...Fm,...Nm].flatMap(S=>E[S]?[{label:Lo[S],hex:E[S]}]:[]):[]}function Be(E){let S=t.spec().tokens.toggle??{spot:"corner",look:"icon"},P=(L,$=!1)=>t.change(_=>L(_.tokens.toggle??={spot:"corner",look:"icon"}),$);if(X(E,"Toggle sits",Se([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],S.spot,L=>P($=>$.spot=L))).classList.add("tune-sub"),X(E,"Toggle shows",Se([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],S.look,L=>P($=>$.look=L,!0))).classList.add("tune-sub"),S.look==="custom"){let L="An emoji, a word up to 12 letters, or an image address that starts with https://",$=T("p",{class:"tune-note"},L);for(let[_,j]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let W=T("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:_==="light"?"\u{1F319}":"\u2600\uFE0F"});W.value=S.custom?.[_]??"",W.addEventListener("change",()=>{let I=W.value.trim();if(I&&!Ld(I)){$.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}$.textContent=L,P(A=>{A.custom??={},I?A.custom[_]=I:delete A.custom[_]})}),X(E,j,W).classList.add("tune-sub")}E.append($)}E.append(T("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function xe(E,S){if(c.matches)return;let P=f(E,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let L of S)D(P,L)}function M(E,S,P){let L=t.spec().tokens.typography,$=f(E,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",P);for(let _ of S)X($,cd[_],m(L.spotFonts?.[_],"Keep the skin's font",j=>t.change(W=>{let I=W.tokens.typography,A={...I.spotFonts??{}};j?A[_]=j:delete A[_],Object.keys(A).length?I.spotFonts=A:delete I.spotFonts})))}function N(E,S){let P=t.spec().tokens.shape,L=f(E,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let $ of S){L.append(T("p",{class:"tune-sub-head"},pd[$]));let _=P.corners?.[$]??{},j=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let W of ti){let I=X(L,ud[W],Je(0,hd,1,_[W]??P.radiusPx,A=>`${A}px`,A=>t.change(V=>{let U=V.tokens.shape.corners??={};(U[$]??={})[W]=A})));I.classList.add("tune-corner"),_[W]===void 0&&I.classList.add("tune-unset"),I.querySelector(".tune-slider").addEventListener("input",()=>{I.classList.remove("tune-unset"),j.disabled=!1})}j.disabled=!P.corners?.[$],j.addEventListener("click",()=>t.change(W=>{let I=W.tokens.shape.corners;I&&(delete I[$],Object.keys(I).length||delete W.tokens.shape.corners)},!0)),L.append(j)}}function q(E,S,P){let L=t.spec(),$=f(E,S==="small"?"Small pictures":vd[S],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,P),_=L.tokens.avatars?.[S]??{},j=(A,V)=>t.change(U=>{let ne=U.tokens.avatars??={},J=ne[S]??={};V?J[A]=V:delete J[A],Object.keys(J).length||delete ne[S],Object.keys(ne).length||delete U.tokens.avatars},!0),W=A=>[{value:"",label:"The layout's own"},...Object.entries(A).map(([V,U])=>({value:V,label:U}))];X($,"Shape",Se(W(yd),_.shape??"",A=>j("shape",A))),X($,"Frame",Se(W(xd),_.frame??"",A=>j("frame",A))),X($,"Frame color",Se(W(kd),_.frameColor??"",A=>j("frameColor",A))),X($,"Keep in view",Se(W(Sd),_.focus??"",A=>j("focus",A)));let I=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");I.disabled=!L.tokens.avatars?.[S],I.addEventListener("click",()=>t.change(A=>{A.tokens.avatars&&(delete A.tokens.avatars[S],Object.keys(A.tokens.avatars).length||delete A.tokens.avatars)},!0)),$.append(I)}function ee(E,S){let P=t.spec(),L=Fd[S];if(!L.parts.includes(P.parts[L.section].part))return;let $=f(E,Id[S],S==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),_=P.tokens.covers?.[S],j=P.tokens.themes[P.tokens.themes.light?"light":"dark"],W=S==="header"?Nd:[...Pd],I=(A,V=!1)=>t.change(U=>A(U.tokens.covers[S]),V);if(X($,"Fill",Se([{value:"",label:"The layout's own"},...W.map(A=>({value:A,label:zd[A]}))],_?.fill??"",A=>t.change(V=>{let U=V.tokens.covers??={};if(!A)delete U[S];else{let ne=U[S]??{fill:A};ne.fill=A,A==="color"&&(ne.color??=j.accent),A==="gradient"&&(ne.gradient??={from:j.accent,to:j.background,angle:180,shape:"linear",stops:[{color:j.accent,at:0},{color:j.background,at:100}]}),U[S]=ne}Object.keys(U).length||delete V.tokens.covers},!0))),!!_){if(_.fill==="image"){let A=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});A.value=_.image??"";let V="Upload it to your board's File Manager, then paste its address.",U=T("p",{class:"tune-note"},V);A.addEventListener("change",()=>{let ne=A.value.trim();if(ne&&!/^https:\/\/[^\s"'<>()]+$/.test(ne))return void(U.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");U.textContent=V,I(J=>{ne?J.image=ne:delete J.image},!0)}),X($,"Picture address",A),$.append(U)}if(_.fill==="field"&&$.append(T("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),_.fill==="group"&&$.append(T("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),_.fill==="color"&&X($,"Color",nr({label:"Cover color",value:_.color??j.accent,palette:me,onInput:A=>I(V=>V.color=A)})),_.fill==="gradient"&&_.gradient&&Ks($,_.gradient,(A,V)=>I(U=>A(U.gradient),V),me),_.fill==="blur"||_.fill==="field"||_.fill==="image"){let A=_.blur??(_.fill==="image"?0:24);X($,"Blur",Je(0,40,1,A,V=>V?`${V}px`:"Sharp",V=>I(U=>U.blur=V)))}}}let Y={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Q(E,S,P,L="Ornaments"){let $=t.spec().tokens.ornament,_=f(E,L,"");if($.family==="none"){_.append(T("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let j=$.places??Fr($),W=A=>t.change(V=>{let U=structuredClone(V.tokens.ornament.places??Fr(V.tokens.ornament));A(U),V.tokens.ornament.places=U}),I=(A,V,U)=>{let ne=T("label",{class:"tune-check"});ne.append(Dr(V,U),document.createTextNode(A)),_.append(ne)};for(let A of S)I(Y[A],j[A],V=>W(U=>U[A]=V));for(let A of P)I(`Corners on ${tw[A].toLowerCase()}`,j.corners.includes(A),V=>W(U=>{U.corners=V?[...new Set([...U.corners,A])]:U.corners.filter(ne=>ne!==A)}))}function Ve(E){let S=t.spec(),P=t.theme(),L=f(E,"Board name","Your own words."),$=T("input",{type:"text",maxlength:"80"});$.value=S.board.name,$.addEventListener("input",()=>t.change(R=>R.board.name=$.value.trim()||"Your Board")),X(L,"Name",$);let _=T("input",{type:"text",maxlength:"160"});_.value=S.board.tagline,_.addEventListener("input",()=>t.change(R=>R.board.tagline=_.value.trim())),X(L,"Tagline",_);let j=f(E,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),W=S.tokens.themes,I=W.light&&W.dark?"both":W.light?"light":"dark";X(j,"This skin has",Se([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],I,R=>t.change(H=>{let oe=H.tokens.themes;for(let ue of["light","dark"]){let Fe=ue==="light"?"dark":"light",Qe=R==="both"||R===ue;Qe&&!oe[ue]&&(oe[ue]=o[ue]??Im(oe[Fe],ue)),!Qe&&oe[ue]&&(o[ue]=oe[ue],delete oe[ue])}oe[oe.defaultTheme]||(oe.defaultTheme=oe.light?"light":"dark")},!0))),I==="both"&&(X(j,"First theme",Se([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],W.defaultTheme,R=>t.change(H=>H.tokens.themes.defaultTheme=R))),Be(j)),j.append(T("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let A=S.tokens.themes.extra??[],V=t.extra?.()??null,U=f(E,"Extra themes",`Up to ${Ja} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(A.forEach((R,H)=>{let oe=T("input",{type:"text",maxlength:String($d),"aria-label":`Name of extra theme ${H+1}`});oe.value=R.name,oe.addEventListener("change",()=>{let ge=oe.value.replace(/[<>]/g,"").trim();ge&&ge!==R.name&&t.change(be=>be.tokens.themes.extra[H].name=ge,!0)}),X(U,`Theme ${H+1} name`,oe),X(U,"Built on",Se([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],R.base,ge=>t.change(be=>be.tokens.themes.extra[H].base=ge,!0)));let ue=T("div",{class:"tune-row tune-add"}),Fe=T("button",{type:"button",class:"pv-btn"},V===H+1?"On screen":"View this theme");Fe.setAttribute("aria-pressed",String(V===H+1)),Fe.addEventListener("click",()=>t.viewExtra?.(V===H+1?null:H+1));let Qe=T("button",{type:"button",class:"pv-btn"},"Remove");Qe.addEventListener("click",()=>{V&&t.viewExtra?.(null),t.change(ge=>{ge.tokens.themes.extra.splice(H,1),ge.tokens.themes.extra.length||delete ge.tokens.themes.extra},!0)}),ue.append(Fe,Qe),U.append(ue)}),A.length<Ja){let R=T("button",{type:"button",class:"pv-btn"},"Add a theme");R.addEventListener("click",()=>{let oe=A.length+1;t.change(ue=>{let Fe=ue.tokens.themes,Qe=Fe[P]?P:Fe.defaultTheme;(Fe.extra??=[]).push({name:`Theme ${oe+2}`,base:Qe,colors:JSON.parse(JSON.stringify(Fe[Qe]))})},!0),t.viewExtra?.(oe)});let H=T("div",{class:"tune-row tune-add"});H.append(R),U.append(H)}I!=="both"&&A.length&&Be(U);let ne=V?A[V-1]:void 0,J=R=>ne?R.tokens.themes.extra[V-1].colors:R.tokens.themes[P],ie=f(E,`Colors (${ne?ne.name:P} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),le=J(S),se=T("div",{class:"tune-colors"});for(let R of[...Fm,...Nm.filter(H=>le[H])]){let H=Qb[R],oe=nr({label:Lo[R],value:le[R],onInput:ue=>t.change(Fe=>J(Fe)[R]=ue),onOpen:()=>t.showColor?.(J(t.spec())[R],ew[R]??"fill"),palette:me,against:()=>{let ue=H&&J(t.spec())[H];return ue?{label:Lo[H].toLowerCase(),hex:ue}:void 0}});X(se,Lo[R],oe)}ie.append(se),p=T("div",{class:"tune-warnings","aria-live":"polite"}),ie.append(p);let _e={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},tt={};try{let R=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of R.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(tt[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let ut=f(E,`Member group colors (${P} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[R,H]of Object.entries(S.tokens.groupColors).sort((oe,ue)=>Number(oe[0])-Number(ue[0]))){let oe=nr({label:`Group ${R}`,value:typeof H=="string"?H:H[P],onInput:ge=>t.change(be=>{let qe=be.tokens.groupColors[R],Pe=typeof qe=="string"?{light:qe,dark:qe}:{...qe};Pe[P]=ge,be.tokens.groupColors[R]=Pe}),onOpen:()=>{let ge=t.spec().tokens.groupColors[R];ge&&t.showColor?.(typeof ge=="string"?ge:ge[P],"text")},palette:me,against:()=>({label:"panels",hex:t.spec().tokens.themes[P].surface})}),ue=tt[R]||_e[R],Fe=X(ut,ue?`Group ${R} (${ue})`:`Group ${R}`,oe),Qe=T("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${R}`},"Remove");Qe.addEventListener("click",()=>t.change(ge=>delete ge.tokens.groupColors[R],!0)),Fe.classList.add("tune-gc"),Fe.append(Qe)}let Gr=T("div",{class:"tune-row tune-add"}),Zr=T("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),qr=T("button",{type:"button",class:"pv-btn"},"Add a group");qr.addEventListener("click",()=>{let R=String(Math.trunc(Number(Zr.value)));if(!/^[1-9]\d{0,2}$/.test(R)||R in S.tokens.groupColors)return;let H=S.tokens.themes[P].link;t.change(oe=>oe.tokens.groupColors[R]=H,!0)}),Gr.append(Zr,qr),ut.append(Gr);let Xr=Object.keys(tt).filter(R=>!(R in S.tokens.groupColors));if(Xr.length){let R=T("div",{class:"tune-row tune-add"});R.append(T("span",{class:"tune-note"},"From your brief:"));for(let H of Xr){let oe=T("button",{type:"button",class:"pv-btn"},tt[H]?`Add ${tt[H]} (${H})`:`Add group ${H}`);oe.addEventListener("click",()=>t.change(ue=>ue.tokens.groupColors[H]=S.tokens.themes[P].link,!0)),R.append(oe)}ut.append(R)}let yt=f(E,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${P} theme.`),Ln=Qn(S);if(X(yt,"Behind the page",Se([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],Ln,R=>t.change(H=>{let oe=H.tokens.backdrop??={kind:"plain"};if(oe.kind=R,R==="gradient"&&!oe.gradient){let ue=Fe=>{let Qe=H.tokens.themes[Fe]??H.tokens.themes[Fe==="light"?"dark":"light"];return{from:Qe.background,to:Qe.surfaceAlt,angle:180,shape:"linear"}};oe.gradient={light:ue("light"),dark:ue("dark")}}},!0))),Ln==="photo"||Ln==="plain"&&S.tokens.backdrop?.kind!=="plain"){let R=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});R.value=S.images.background?.startsWith("blob:")?"":S.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",oe=T("p",{class:"tune-note"},H);R.addEventListener("change",()=>{let ge=R.value.trim();if(ge&&!/^https:\/\/[^\s"'<>()]+$/.test(ge)){oe.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}oe.textContent=H,t.change(be=>{ge?be.images.background=ge:delete be.images.background,be.tokens.backdrop&&(be.tokens.backdrop.kind="photo")},!0)}),X(yt,"Background photo",R),yt.append(oe);let ue=T("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});ue.addEventListener("change",()=>{let ge=ue.files?.[0];ge&&t.change(be=>{be.images.background?.startsWith("blob:")&&URL.revokeObjectURL(be.images.background),be.images.background=URL.createObjectURL(ge),be.tokens.backdrop&&(be.tokens.backdrop.kind="photo")},!0)});let Fe=T("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Fe.append(ue);let Qe=T("div",{class:"tune-row"});if(Qe.append(Fe),yt.append(Qe),S.images.background?.startsWith("blob:")&&yt.append(T("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),S.images.background){let ge=S.tokens.backgroundDim[P];X(yt,"Photo brightness",Je(.1,1.5,.05,ge.brightness,Pe=>`${Math.round(Pe*100)}%`,Pe=>t.change(it=>it.tokens.backgroundDim[P].brightness=Pe))),X(yt,"Photo color",Je(0,2,.05,ge.saturation,Pe=>Pe===0?"Gray":`${Math.round(Pe*100)}%`,Pe=>t.change(it=>it.tokens.backgroundDim[P].saturation=Pe)));let be=S.tokens.backdrop?.overlay?.[P],qe=S.tokens.themes[P];if(X(yt,`Over the photo (${P} theme)`,Se([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],be?be.gradient?"gradient":"color":"none",Pe=>t.change(it=>{let Ot=it.tokens.backdrop??={kind:"photo"},io=Ot.overlay??={};if(Pe==="none")delete io[P];else{let Wa=io[P]??{color:qe.background,strength:.4};Pe==="gradient"?Wa.gradient??={from:qe.background,to:qe.text,angle:180,shape:"linear",stops:[{color:qe.background,at:0},{color:qe.text,at:100}]}:delete Wa.gradient,io[P]=Wa}Object.keys(io).length||delete Ot.overlay},!0))),be){let Pe=(it,Ot=!1)=>t.change(io=>it(io.tokens.backdrop.overlay[P]),Ot);be.gradient?Ks(yt,be.gradient,(it,Ot)=>Pe(io=>it(io.gradient),Ot),me):X(yt,"Overlay color",nr({label:"Overlay color",value:be.color,palette:me,onInput:it=>Pe(Ot=>Ot.color=it)})),X(yt,"How strongly it covers the photo",Je(0,1,.05,be.strength,it=>`${Math.round(it*100)}%`,it=>Pe(Ot=>Ot.strength=it)))}}}Ln==="gradient"&&Ks(yt,S.tokens.backdrop.gradient[P],(R,H)=>t.change(oe=>R(oe.tokens.backdrop.gradient[P]),H),me);let dr=S.tokens.panelOpacity[P];X(yt,"Cards",Je(0,1,.05,dr.card,R=>`${Math.round(R*100)}% solid`,R=>t.change(H=>H.tokens.panelOpacity[P].card=R))),X(yt,"Large panels",Je(0,1,.05,dr.panel,R=>`${Math.round(R*100)}% solid`,R=>t.change(H=>H.tokens.panelOpacity[P].panel=R))),yt.append(T("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let z=S.tokens.typography,B=f(E,"Fonts and sizes","Each area can also give single spots a font of their own.");X(B,"Headings",m(z.headingFont,!1,R=>t.change(H=>H.tokens.typography.headingFont=R))),X(B,"Body text",m(z.bodyFont,!1,R=>t.change(H=>H.tokens.typography.bodyFont=R))),X(B,"Labels and buttons",m(z.labelFont,!0,R=>t.change(H=>{R?H.tokens.typography.labelFont=R:delete H.tokens.typography.labelFont}))),X(B,"Text size",Je(13,20,.5,z.baseSizePx,R=>`${R}px`,R=>t.change(H=>H.tokens.typography.baseSizePx=R))),X(B,"Step between sizes",Je(1.1,1.4,.01,z.scaleRatio,R=>R.toFixed(2),R=>t.change(H=>H.tokens.typography.scaleRatio=R))),X(B,"Text size button",Dr(S.tokens.extras.fontSizeToggle,R=>t.change(H=>H.tokens.extras.fontSizeToggle=R))),B.append(T("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),X(B,"Jcink copyright notice",Se(gd.map(R=>({value:R,label:bd[R]})),z.copyrightSize??"jcink",R=>t.change(H=>{R==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=R}))),u=T("p",{class:"tune-warn-head",role:"status"}),B.append(u);let te=S.tokens.shape,ae=f(E,"Shape and spacing","Each area can also shape the corners of its own boxes.");X(ae,"Corner roundness",Je(0,32,1,te.radiusPx,R=>`${R}px`,R=>t.change(H=>H.tokens.shape.radiusPx=R))),X(ae,"Border width",Je(0,4,.5,te.borderWidthPx,R=>`${R}px`,R=>t.change(H=>H.tokens.shape.borderWidthPx=R))),X(ae,"Shadows",Se(["none","soft","strong"].map(R=>({value:R,label:Ma(R)})),te.shadow,R=>t.change(H=>H.tokens.shape.shadow=R))),X(ae,"Spacing",Se([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],te.density,R=>t.change(H=>H.tokens.shape.density=R))),X(ae,"Page width",Se(fd.map(R=>({value:R,label:md[R]})),te.pageWidth??"boxed",R=>t.change(H=>{R==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=R})));let pe=S.tokens.ornament,De=f(E,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(X(De,"Style",Se(lc.map(R=>({value:R,label:R==="deco"?"Art Deco":Ma(R)})),pe.family,R=>t.change(H=>{H.tokens.ornament.family=R,R!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),pe.family!=="none"){X(De,"Detail",Je(0,1,.05,pe.ornate??.5,oe=>oe<.34?"Plain":oe<.67?"Medium":"Ornate",oe=>t.change(ue=>ue.tokens.ornament.ornate=oe)));let R=T("button",{type:"button",class:"pv-btn"},"Try another design");R.addEventListener("click",()=>t.change(oe=>oe.tokens.ornament.seed=(oe.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=T("div",{class:"tune-row"});H.append(R),De.append(H)}Q(E,["headings","marks"],[],"Ornaments on every heading"),Me(E),je(E)}function Me(E){let S=Object.entries(t.fieldRoles?.()??{}).filter(([I])=>!I.startsWith("field_"));if(!S.length)return;let P=t.spec(),L=$m(),$=f(E,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),_=(I,A)=>t.change(V=>{A?V.fields[I]=A:delete V.fields[I]},!0);if(L.length){let I=T("button",{type:"button",class:"pv-btn"},"Match my fields by name"),A=T("p",{class:"tune-note",role:"status"});I.addEventListener("click",()=>{let U=Em(Object.fromEntries(S),L);t.change(ne=>{for(let[J]of S)delete ne.fields[J];Object.assign(ne.fields,U)},!0),A.textContent=`Matched ${Object.keys(U).length} of ${S.length} spots. Check each one below.`});let V=T("div",{class:"tune-row"});V.append(I),$.append(V,A)}else{let I=T("p",{class:"tune-note"}),A=T("a",{href:"/skin-builder/brief/"},"your brief");I.append("List your board's fields in ",A," to pick them by name. Or type each field's number from your Admin CP."),$.append(I)}for(let[I,A]of S){let V=P.fields[I],U;if(L.length){let J=[{value:"",label:"Not on my board"},...L.map(ie=>({value:String(ie.id),label:ie.name?`Field ${ie.id}: ${ie.name}`:`Field ${ie.id}`}))];V&&!L.some(ie=>ie.id===V)&&J.push({value:String(V),label:`Field ${V}`}),U=Se(J,V?String(V):"",ie=>_(I,ie?Number(ie):null))}else{let J=T("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});J.value=V?String(V):"",J.addEventListener("change",()=>{let ie=Math.trunc(Number(J.value));_(I,J.value.trim()&&ie>=1&&ie<=999?ie:null)}),U=J}let ne=X($,Ca(A.label),U);A.label!==Ca(A.label)&&(ne.title=A.label)}let j=T("button",{type:"button",class:"pv-btn"},"Download field sheet");j.addEventListener("click",()=>{let I=t.spec(),A=Am(I.skinName,Lm(t.fieldRoles?.()??{},I.fields)),V=T("a",{href:URL.createObjectURL(new Blob([A],{type:"text/html"})),download:`${I.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(V),V.click(),V.remove(),setTimeout(()=>URL.revokeObjectURL(V.href),1e3)});let W=T("div",{class:"tune-row"});W.append(j),$.append(W)}function je(E){let S=t.spec().tokens.buttons??{},P=f(E,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),L=($,_,j=!1)=>t.change(W=>{let I=W.tokens.buttons??={},A=I[$]??{show:"words"};_(A),A.show==="words"&&!A.words&&!A.emoji?delete I[$]:I[$]=A,Object.keys(I).length||delete W.tokens.buttons},j);for(let[$,_]of[["large","Topic and forum buttons"],["small","Post buttons"]]){P.append(T("p",{class:"tune-subhead"},_));for(let j of oi.filter(W=>Mn[W].size===$)){let W=S[j],I=Mn[j].label;X(P,I,Se(Object.keys(Qa).map(V=>({value:V,label:Qa[V]})),W?.show??"words",V=>L(j,U=>U.show=V,!0)));let A=W?.show??"words";if(A!=="emoji"){let V=T("input",{type:"text",maxlength:String(Ad),placeholder:I});V.value=W?.words??"",V.addEventListener("change",()=>{let U=V.value.trim().replace(/[<>]/g,"");V.value=U,L(j,ne=>{U&&U!==I?ne.words=U:delete ne.words})}),X(P,"Words",V).classList.add("tune-sub")}if(A!=="words"){let V=T("p",{class:"tune-note"}),U=T("input",{type:"text",maxlength:"12",spellcheck:"false"});U.value=W?.emoji??"",U.addEventListener("change",()=>{let J=U.value.trim();if(J&&!ni(J)){V.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}V.textContent=J?"":"Add an emoji. Until then the button shows its words.",L(j,ie=>{J?ie.emoji=J:delete ie.emoji})}),W?.emoji||(V.textContent="Add an emoji. Until then the button shows its words.");let ne=X(P,"Emoji",U);ne.classList.add("tune-sub"),V.id=`${U.id}-note`,U.setAttribute("aria-describedby",V.id),ne.after(V)}}}}function re(E){let S=t.spec().tokens.menuIcons,P=f(E,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(X(P,"Menu links show",Se([{value:"",label:"Words only (the layout's own)"},...Object.entries(Cd).map(([$,_])=>({value:$,label:_}))],S?.show??"",$=>t.change(_=>{$?_.tokens.menuIcons={..._.tokens.menuIcons??{tile:"none"},show:$}:delete _.tokens.menuIcons},!0))),!S)return;X(P,"Tile",Se(Object.entries(Ed).map(([$,_])=>({value:$,label:_})),S.tile,$=>t.change(_=>_.tokens.menuIcons.tile=$)));let L=S.size??(S.show==="icons"?20:16);X(P,"Icon size",Je(Ya[0],Ya[1],1,L,$=>`${$} px`,$=>t.change(_=>_.tokens.menuIcons.size=$)))}function he(E){xe(E,["header","navigation"]),M(E,["board","nav"]),re(E),N(E,["header","navigation"]),ee(E,"header"),Q(E,["header"],[])}function lt(E){let S=t.spec().tokens.forumImages;xe(E,["index","boardStats"]),M(E,["category","forum"],"forum titles on the Topic list too");let P=f(E,"Forum images","Admins paste an image into each forum's description.");X(P,"Style",Se([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],S.style,$=>t.change(_=>_.tokens.forumImages.style=$))),X(P,"Shape",Se([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],S.shape,$=>t.change(_=>_.tokens.forumImages.shape=$))),!!t.parts.find($=>$.id===t.spec().parts.index.part)?.slots?.row?.grid?P.append(T("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):X(P,"Where it sits",Se([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],S.place??"auto",$=>t.change(_=>_.tokens.forumImages.place=$))),X(P,"Keep in view",Se(["top","center","bottom"].map($=>({value:$,label:Ma($)})),S.focus,$=>t.change(_=>_.tokens.forumImages.focus=$))),N(E,["category","forum","stats"]),q(E,"small","Header and menu, Topic list, Posts"),Q(E,[],["forums","stats"])}function Gt(E){xe(E,["topicList"]),M(E,["topic"]),N(E,["topic"]),Q(E,[],["topics"])}function Wr(E){xe(E,["postRow"]),M(E,["postname","posttext"]),N(E,["post","miniprofile"]),q(E,"post"),ee(E,"post"),Q(E,["posts"],["posts"])}function Mg(E){xe(E,["profile"]),M(E,["profilename"]),N(E,["profile"]),q(E,"profile"),ee(E,"profile"),Q(E,[],["profile"])}function Tg(E){xe(E,["memberList"]),M(E,["membername"]),N(E,["member"]),q(E,"member"),Q(E,[],["members"])}let Va={skin:Ve,header:he,index:lt,topics:Gt,posts:Wr,profile:Mg,members:Tg};function cr(){let E=e.scrollTop,S=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let P=()=>{e.scrollTop=E,Math.abs(window.scrollY-S)>1&&window.scrollTo(window.scrollX,S)};requestAnimationFrame(()=>{P(),requestAnimationFrame(()=>{P(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let L=T("div",{class:"tune-head"});L.append(T("h2",{},"Fine-tune")),e.append(L),e.append(Og());let $=t.picked?.();if($&&$.address!==s){s=$.address;let _=($.piece??$.address).split(/[.@/]/)[0],j=zm[_];j&&j!==r&&(r=j,a.add(j))}if($||(s=""),$&&b(e,$),c.matches&&e.append(T("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),l.matches){let _=Ke("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),j=T("div");for(let[W,I]of Object.entries(ir)){_.append(Ke("wa-tab",{slot:"nav",panel:W},I));let A=Ke("wa-tab-panel",{name:W});W===r&&(j=T("div",{class:"tune-area",id:"tune-area","data-area":W}),A.append(j)),_.append(A)}_.addEventListener("wa-tab-show",W=>{let I=W.detail?.name;!I||I===r||!(I in ir)||(r=I,ja(I),setTimeout(()=>{cr(),e.querySelector(`wa-tab[panel="${I}"]`)?.focus()}))}),e.append(_),Va[r](j),i.add(r)}else for(let[_,j]of Object.entries(ir)){let W=Xs("tune-area-fold",j,a.has(_),V=>{V?(a.add(_),ja(_)):a.delete(_)});W.setAttribute("appearance","outlined");let I=T("div",{class:"tune-area","data-area":_});W.append(I),e.append(W);let A=r;r=_,Va[_](I),i.add(_),r=A}k()}let Ur=[],an="",Rg={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function ed(E){for(let S=E.previousElementSibling;S;S=S.previousElementSibling)if(S.classList.contains("tune-sub-head"))return`${S.textContent}: ${E.dataset.find}`.trim();return(E.dataset.find??"").trim()}function td(){let E={open:new Set(n),area:r,warnBox:p,floorBox:u},S=[];for(let P of Object.keys(ir)){let L=T("div");r=P;try{Va[P](L)}catch{continue}for(let $ of L.querySelectorAll("wa-details.tune-group")){let _=$.getAttribute("summary")??"";S.push({area:P,group:_,label:""});for(let j of $.querySelectorAll(".tune-row[data-find]")){let W=ed(j);W&&!S.some(I=>I.area===P&&I.group===_&&I.label===W)&&S.push({area:P,group:_,label:W})}}}n.clear();for(let P of E.open)n.add(P);r=E.area,p=E.warnBox,u=E.floorBox,Ur=S}function od(E){let S=E.toLowerCase().split(/\s+/).filter(Boolean).map(L=>Rg[L]??L);if(!S.length)return[];let P=Ur.map(L=>{let $=`${L.label} ${L.group} ${ir[L.area]}`.toLowerCase();if(!S.every(j=>$.includes(j)))return null;let _=(L.label||L.group).toLowerCase();return{f:L,score:S.every(j=>_.includes(j))?L.label?1:0:2}}).filter(L=>!!L);return P.sort((L,$)=>L.score-$.score),P.slice(0,12).map(L=>L.f)}function nd(E){r=E.area,a.add(E.area),n.add(`${E.area}:${E.group}`),an="",ja(E.area),cr(),setTimeout(()=>{let S=[...e.querySelectorAll(`.tune-area[data-area="${E.area}"] wa-details.tune-group`)].find(L=>L.getAttribute("summary")===E.group);if(!S)return;S.open=!0;let P=E.label&&[...S.querySelectorAll(".tune-row[data-find]")].find(L=>ed(L)===E.label)||S;P.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),P.classList.add("tune-found"),setTimeout(()=>P.classList.remove("tune-found"),2400),P.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function Og(){let E=T("div",{class:"tune-search",role:"search"}),S=T("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});S.value=an;let P=T("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),L=()=>{if(P.textContent="",!an.trim())return;let $=od(an);if(!$.length){P.append(T("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let _ of $){let j=T("button",{type:"button",class:"tune-search-hit"});j.append(T("span",{class:"tune-search-name"},_.label||_.group),T("span",{class:"tune-search-where"},_.label?`${ir[_.area]} \u203A ${_.group}`:ir[_.area])),j.addEventListener("click",()=>nd(_)),j.addEventListener("keydown",W=>{let I=[...P.querySelectorAll(".tune-search-hit")],A=I.indexOf(j);if(W.key==="ArrowDown")(I[A+1]??I[0])?.focus();else if(W.key==="ArrowUp")(A===0?S:I[A-1])?.focus();else if(W.key==="Escape")S.focus();else return;W.preventDefault()}),P.append(j)}};return S.addEventListener("focus",()=>{Ur=[],setTimeout(()=>{Ur.length||td(),L()})}),S.addEventListener("input",()=>{an=S.value,Ur.length||td(),L()}),S.addEventListener("keydown",$=>{if($.key==="Enter"){let _=od(an)[0];_&&nd(_),$.preventDefault()}else $.key==="ArrowDown"?(P.querySelector(".tune-search-hit")?.focus(),$.preventDefault()):$.key==="Escape"&&an&&(an="",S.value="",L(),$.preventDefault())}),E.append(S,P),E}function ja(E){let S=Jb[E];S&&t.showPage?.(S)}return{refresh:k,redraw:cr}}var rw="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",sw=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(rw)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,iw=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function Hm(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${iw(o)}<\/script>`;return e.replace("</head>",()=>`${sw}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var ar=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Pc={light:"#000000",dark:"#000000"},aw={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:Pc,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:Pc,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:Pc,strength:.25,inset:!0}]},lw={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function cw(e){let t={};for(let[o,n]of Object.entries(e))switch(o){case"background":e.gradient||(t.fill?t.fill.color=n:t.fill={color:n});break;case"gradient":t.fill={...ar(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:n}]};break;case"padX":t.padding={...ar(t.padding)?t.padding:{},l:n,r:n};break;case"padY":t.padding={...ar(t.padding)?t.padding:{},t:n,b:n};break;case"border":{if(!ar(n))break;let{sides:r,...s}=n;t.borders={[lw[String(r)]??"all"]:s};break}case"radius":t.corners={all:n};break;case"width":t.box={w:{px:n}};break;case"shadow":t.shadows=structuredClone(aw[String(n)]??[]);break;default:t[o]=n}return t}function Vm(e){let t=ar(e.tokens)?e.tokens:void 0;!t||!ar(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([o,n])=>[o,ar(n)?cw(n):n])))}var Ys=2,dw=3;var jm=5,so={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},lr=class extends Error{},Xe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),pw=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Wm=e=>mo.includes(e),Xm=e=>go.includes(e)?e:void 0;function Km(e,t){if(!Xe(e))throw new lr("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3&&o!==4&&o!==5)throw typeof o=="number"&&o>jm?new lr(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new lr(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),r=new Set,s=d=>(o!==4&&o!==5&&Vm(d),d.specVersion=jm,{spec:d,notes:[...r]});if(o===3||o===4||o===5){if(hw(n,t)){let d=Xe(n.layout)?n.layout:null,u=d?.canvases;d&&delete d.canvases,uw(n),qm(n,t,r),Ic(n),u!==void 0&&Xe(n.layout)&&(n.layout.canvases=u)}return ki(n),s(n)}if(o===2)return qm(n,t,r),Ic(n),s(Gm(n));let a=Xe(n.parts)?n.parts:{},i={},l=t.migrations.filter(d=>d.version<=Ys);for(let d of et){let u=a[d];if(!Xe(u))continue;let h=t.parts[u.part];for(let f of l)fw(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},h,r);i[d]=mw(u,h,r)}for(let d of Um(i,t).values()){let u=0;for(let h of d){let f=i[h.section]?.slots?.[h.slot];if(f)for(let m of[...f.pieces,...f.held??[]])Ne(m.entry)||(m.id=`c${++u}`)}}for(let d of l){for(let u of et){let h=i[u];if(h){for(let[f,m]of Object.entries(d.retired[h.part]??{}))if(f in h.modifiers){if(h.modifiers[f]===!1){let w=t.parts[h.part];for(let[v,x]of Object.entries(w?.slots??{})){let b=h.slots?.[v]??Ro(x);if(!b.pieces.some(k=>k.id===m)&&!b.held?.some(k=>k.id===m))continue;let g={...b,pieces:b.pieces.filter(k=>k.id!==m)};b.held&&(g.held=b.held.filter(k=>k.id!==m)),zc(h,v,x,g)}r.add(so.retired)}delete h.modifiers[f]}}}Ym(n,d.addressRenames)}for(let d of Um(i,t).values()){let u=new Map;for(let f of d)for(let m of f.def.default)u.set(m,(u.get(m)??0)+1);let h=new Map;for(let f of d){let m=i[f.section],w=g=>{if(!Ne(g.entry))return!0;let k=(h.get(g.id)??0)+1;return h.set(g.id,k),k<=Math.max(1,u.get(g.id)??0)?!0:(r.add(so.dropped),!1)},v=f.arrangement,x=v.pieces.filter(w),b=v.held?.filter(w);(x.length!==v.pieces.length||b?.length!==v.held?.length)&&zc(m,f.slot,f.def,{...v,pieces:x,...b?{held:b}:{}})}}for(let d of et)i[d]&&(a[d]=i[d]);let c=n.moves;if(Xe(c))for(let d of Object.values(c))Xe(d)&&Array.isArray(d.order)&&r.add(so.order),Xe(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(so.elementNudges);delete n.moves;let p=n.tokens;if(Xe(p)&&"positions"in p){let d=p.positions;Xe(d)&&Object.keys(d).length&&r.add(so.positions),delete p.positions}return n.specVersion=Ys,n.libraryVersion=t.version,Ic(n),s(Gm(n))}function Um(e,t){let o=new Map;for(let n of et){let r=e[n],s=r&&t.parts[r.part];if(!(!r||!s))for(let[a,i]of Object.entries(s.slots)){let l=i.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${i.template}`,c=o.get(l)??[];c.push({section:n,slot:a,def:i,arrangement:r.slots?.[a]??Ro(i)}),o.set(l,c)}}return o}function Ic(e){let t=Xe(e.parts)?e.parts:{},o=Xe(e.layout)&&Xe(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t))if(Xe(r)){for(let[s,a]of Object.entries(r.slots??{})){let i=a.held??[],l=a.grid?a.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=i.map(({cell:u,...h})=>{let f={...h,hidden:!0};return a.grid&&l<We&&(f.cell={c:1,w:a.grid.cols,r:++l,h:1}),f}),{held:p,...d}=a;o[Nt(r.part,s)]={...d,pieces:[...a.pieces,...c]}}delete r.slots}let n=Xe(e.layout)?e.layout.page:void 0;Object.keys(o).length||n?e.layout={boxes:o,...n?{page:n}:{}}:delete e.layout,e.specVersion=dw}function uw(e){let t=Xe(e.parts)?e.parts:{},o=Xe(e.layout)&&Xe(e.layout.boxes)?e.layout.boxes:{};for(let r of Object.values(t)){if(!Xe(r))continue;let s=`slot:${r.part}/`;for(let[a,i]of Object.entries(o)){if(!a.startsWith(s))continue;let l=i.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(r.slots??={})[a.slice(s.length)]={...i,pieces:i.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let n=Xe(e.layout)?e.layout.page:void 0;n?e.layout={boxes:{},page:n}:delete e.layout,e.specVersion=Ys}function hw(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:Ys;return t.migrations.some(n=>n.version>o)}function Gm(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function fw(e,t,o,n,r){let s=new Map;for(let[a,i]of Object.entries(t))s.set(i,[...s.get(i)??[],a]);for(let[a,i]of s)if(i.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(i.some(c=>e.slots?.[c])){let c=[...e.slots?.[a]??[]],p=d=>{if(Ne(d)&&c.includes(d))return r.add(so.dropped);c.push(d)};for(let d of i)for(let u of e.slots?.[d]??o[d]??[])p(u);if(!e.slots?.[a]){let d=new Set(i.flatMap(u=>o[u]??[]));(n?.slots[a]?.default??[]).forEach((u,h)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[a]=c.slice(0,zt)}for(let c of i)e.pieces?.[c]&&(e.pieces[a]={...e.pieces[c],...e.pieces[a]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&r.add(so.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function mw(e,t,o){let n={part:e.part,modifiers:{...Xe(e.modifiers)?e.modifiers:{}}},r=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let s of r){let a=t?.slots[s];if(!a){(e.slots?.[s]?.length||e.grid?.[s]?.held?.length)&&o.add(so.dropped);continue}zc(n,s,a,gw(a,e.slots?.[s],e.layout?.[s],e.grid?.[s],e.pieces?.[s],o))}return n}function zc(e,t,o,n){if(pw(n,Ro(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function gw(e,t,o,n,r,s){let a=[],i=new Set;(t??e.default).forEach((m,w)=>{let v=ct(m);if(!(e.kinds.includes(v)&&(Ne(m)?!Wm(v)&&!i.has(v):Wm(v))))return s.add(so.dropped);Ne(m)&&i.add(v),a.push({piece:Zm({id:Ne(m)?v:"c0",entry:structuredClone(m)},r),index:w})}),o?.nudge&&Object.values(o.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&s.add(so.nudges);let c=a.slice(0,zt),p=(n?.held??[]).map(m=>m.entry).filter(m=>{let w=m!==void 0&&e.kinds.includes(ct(m))&&(!Ne(m)||!i.has(m));return w?Ne(m)&&i.add(m):s.add(so.dropped),w}).map(m=>Zm({id:Ne(m)?m:"c0",entry:structuredClone(m)},r)).slice(0,Math.max(0,zt-c.length)),d=e.grid??(n?Tn:void 0);if(d){let m={...br(d)};return n&&(n.cols&&(m.cols=n.cols),n.rows&&(m.rows=n.rows),n.gapX!==void 0&&(m.gapX=n.gapX),n.gapY!==void 0&&(m.gapY=n.gapY),n.rowMin!==void 0&&(m.rowMin=n.rowMin)),{pieces:yi(c.map(v=>v.piece),m.cols,d.place,(v,x)=>n?.cells?.[c[x].index]),grid:m,...p.length?{held:p}:{}}}p.length&&s.add(so.dropped);let u=bw(c,o);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],f=0;for(let m of u)for(let w=0;w<m.items.length;w+=12){let v=m.items.slice(w,w+12);f+=1;let x=v.length,b=Math.floor(12/x),g=1;v.forEach((k,O)=>{let D=O===x-1?13-g:b,F={c:g,w:D,r:f,h:1},Z=m.align==="between"?O===0?"start":O===x-1?"end":"center":Xm(m.align);Z&&(F.x=Z),h.push({...k,cell:F}),g+=D})}return{pieces:h,grid:br(Tn)}}function Zm(e,t){let o=Ne(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function bw(e,t){let o=[],n=0;return e.forEach(({piece:r,index:s},a)=>{let i=t?.row?.[s];for(a>0&&(i===void 0||i>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,s)=>{let a=t?.align?.[String(s)];(a==="between"||Xm(a))&&(r.align=a)}),o.filter(r=>r.items.length)}function Ym(e,t){let o=e.tokens;if(!Xe(o)||!Xe(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,s])=>[t[r]??r,s]))}function qm(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:Ys,r=t.migrations.filter(a=>a.version>n);if(!r.length)return;let s=Xe(e.parts)?e.parts:{};for(let a of r){for(let i of Object.values(s))if(Xe(i)){for(let[l,c]of Object.entries(a.slotRenames[i.part]??{})){let p=i.slots?.[l];if(p)if(delete i.slots[l],i.slots[c]){let d=i.slots[c],u=new Set([...d.pieces,...d.held??[]].map(f=>f.id)),h=[...p.pieces,...p.held??[]].filter(f=>!u.has(f.id)).map(({cell:f,...m})=>m);h.length<p.pieces.length+(p.held?.length??0)&&o.add(so.dropped),d.grid?d.held=[...d.held??[],...h].slice(0,zt):d.pieces=[...d.pieces,...h].slice(0,zt)}else i.slots[c]=p}for(let[l,c]of Object.entries(a.retired[i.part]??{}))if(!(!Xe(i.modifiers)||!(l in i.modifiers))){if(i.modifiers[l]===!1)for(let p of Object.values(i.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete i.modifiers[l]}}Ym(e,a.addressRenames)}e.libraryVersion=t.version}var Ta=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var Ra=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new Ta;spec(){return this.current}dispatch(t){let o=Ec(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}amend(t){let o=Ec(this.current,t,this.lib);!o.ok||JSON.stringify(o.spec)===JSON.stringify(this.current)||(this.current=o.spec,this.onChange(this.current,"edit"))}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var xw=["index","forum","topic","profile","members"],Oa=class extends Error{},Mt=()=>{throw new Oa},At=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Mt(),Lt=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:Mt(),Bc=e=>typeof e=="number"&&Number.isFinite(e)?e:Mt(),Fc=e=>typeof e=="boolean"?e:Mt(),Ut=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:Mt(),jo=(e,t)=>t.includes(e)?e:Mt();function Dc(e){let t=At(e);return{section:jo(t.section,et),slot:Ut(t.slot,40,/^[\w-]+$/)}}function En(e){let t=At(e),o=Ut(t.id,200);return!wi.test(o)&&!wr.test(o)&&!wo.test(o)&&!Ee(o)&&Mt(),{...Dc(t),id:o}}function kw(e){let t=At(e);return t.piece!==void 0?{piece:En(t.piece)}:{address:Ut(t.address,200,tl)}}var _a=Math.max(Zo,qt);function Qm(e){let t=At(e),o={c:Lt(t.c,1,_a),w:Lt(t.w,1,_a),r:Lt(t.r,1,We),h:Lt(t.h,1,We)};return t.x!==void 0&&(o.x=jo(t.x,go)),t.y!==void 0&&(o.y=jo(t.y,go)),o}function eg(e){let t=Ut(e,200);return!wi.test(t)&&!wr.test(t)&&!wo.test(t)&&!Ee(t)&&Mt(),t}function tg(e){let t=At(e);return(!Array.isArray(t.cells)||t.cells.length>zt)&&Mt(),{rows:Lt(t.rows,1,We),cells:t.cells.map(o=>({id:eg(At(o).id),cell:Qm(At(o).cell)}))}}function Nc(e){let t=At(e);return t.kind==="insert"?{kind:"insert",slot:Dc(t.slot),index:Lt(t.index,0,zt)}:t.kind==="cell"?{kind:"cell",slot:Dc(t.slot),cell:Qm(t.cell),...t.fine!==void 0?{fine:tg(t.fine)}:{}}:Mt()}function Sw(e){let t=At(e);if(t.t==="addBox")return{t:"addBox",region:jo(t.region,ao),index:Lt(t.index,0,Yr.length+8)};let o=typeof t.container=="string"&&qa(t.container)?t.container:Mt();switch(t.t){case"removeBox":return Za.test(o)?{t:"removeBox",container:o}:Mt();case"region":return{t:"region",container:o,region:jo(t.region,ao),index:Lt(t.index,0,Yr.length+8)};case"size":{if(t.size===null)return{t:"size",container:o,size:null};let n=At(t.size),r={};return n.width!==void 0&&(r.width=n.width==="full"?"full":{px:Lt(At(n.width).px,200,2e3)}),n.align!==void 0&&(r.align=jo(n.align,["start","center","end"])),n.minHeight!==void 0&&(r.minHeight=Lt(n.minHeight,0,800)),{t:"size",container:o,size:r}}}return Mt()}function Cw(e){let t=At(e),o={a:Ut(t.a,200,tl),tag:Ut(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=Ut(t.text,200)),t.fg!==void 0&&(o.fg=Ut(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Mt(),o.bg=t.bg.map(n=>Ut(n,200))),t.theme!==void 0&&(o.theme=jo(t.theme,["light","dark"])),t.now!==void 0){let n=At(t.now);Object.keys(n).length>30&&Mt(),o.now=Object.fromEntries(Object.entries(n).map(([r,s])=>[Ut(r,30,/^\w+$/),typeof s=="number"?Bc(s):Ut(s,80)]))}return o}function og(e){try{let t=At(e),o=Lt(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:En(t.piece),target:Nc(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:Nc(t.target)};case"dropEl":return{t:"dropEl",gen:o,el:Ut(t.el,200,vi),target:Nc(t.target)};case"hideEl":return{t:"hideEl",gen:o,el:Ut(t.el,200,vi)};case"page":return{t:"page",gen:o,edit:Sw(t.edit)};case"resize":return{t:"resize",gen:o,piece:En(t.piece),c:Lt(t.c,1,_a),r:Lt(t.r,1,We),w:Lt(t.w,1,_a),h:Lt(t.h,1,We),...t.fine!==void 0?{fine:tg(t.fine)}:{}};case"remove":return{t:"remove",gen:o,piece:En(t.piece)};case"copy":return{t:"copy",gen:o,piece:En(t.piece)};case"layer":return{t:"layer",gen:o,piece:En(t.piece),to:jo(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:kw(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return Mt();let r={t:"select",gen:o,ref:n,chain:t.chain.map(Cw)};return t.piece!==void 0&&t.piece!==null&&(r.piece=En(t.piece)),t.open===!0&&(r.open=!0),r}case"scroll":{let n=At(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Ut(n.value,200),offset:Bc(n.offset),top:Bc(n.top)}}}case"key":return{t:"key",gen:o,key:Ut(t.key,20),ctrl:Fc(t.ctrl),meta:Fc(t.meta),shift:Fc(t.shift)};case"found":return{t:"found",gen:o,count:Lt(t.count,0,1e6)};case"lost":return{t:"lost",gen:o,piece:En(t.piece)};case"go":return{t:"go",gen:o,page:jo(t.page,xw)};case"fit":{let n=Array.isArray(t.sizes)&&t.sizes.length<=mr?t.sizes:Mt();return{t:"fit",gen:o,section:jo(t.section,et),sizes:n.map(r=>({id:eg(At(r).id),h:Lt(At(r).h,1,os)}))}}default:return null}}catch(t){if(t instanceof Oa)return null;throw t}}var Ew=4e3,Pa=class{constructor(t,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let s=o.cloneNode(!1);s.id=`${o.id}-b`,o.after(s),this.frames=[o,s],t.style.position="relative";for(let a of this.frames)Object.assign(a.style,{position:"absolute",top:"0",left:"0"});this.hide(s),addEventListener("message",a=>this.receive(a))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),Ew)}toFrame(t,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),s=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(t-r.left)/s,y:(o-r.top)/s}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(r=>r.contentWindow===t.source);if(o<0)return;let n=og(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var $w={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},Lw={link:"Your own link",fact:"Your own fact",text:"Your own words"},It=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return n.append(...o),n},Ia=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=It("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(It("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=It("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),o.append(this.note);let r=this.host.spec(),s=this.host.lib(),a=new Set($w[this.host.page()]),i=[];for(let[l,c]of Bt(r,s)){let p=c.filter(g=>a.has(g.section));if(!p.length)continue;let d=p[0].section,u=It("div",{class:"pv-drawer-group"},It("h3",{},this.host.componentName(l,d)));for(let g of p)for(let k of vo(g.arrangement)){let O=this.chip(`\u21A9 ${at(k)}`,"pv-chip pv-chip-back"),D={section:g.section,slot:g.slot,id:k.id};this.drag(O,()=>({entry:null,kind:ct(k.entry),own:Ne(k.entry),piece:D})),u.append(O)}let h=new Set(yr(c).filter(g=>Ne(g.entry)).map(g=>ct(g.entry))),f=[...new Set(p.flatMap(g=>g.def.kinds))],m=g=>Zt[g]??g,w=g=>p.some(k=>s.scope?.[k.def.blocks[g]??""]?.copyable!==!1),v=f.filter(g=>!mo.includes(g));for(let g of[...v.filter(k=>!h.has(k)),...v.filter(k=>h.has(k)&&w(k))]){let k=this.chip(h.has(g)?`${m(g)} (another)`:m(g),"pv-chip");k.dataset.kind=g;let O=p.map(D=>D.def.blocks[g]).find(D=>D);this.drag(k,()=>({entry:g,kind:g,own:!0,...O?{block:O}:{}})),u.append(k)}let x=p[0].def.template,b=new Map;for(let[,g]of Bt(r,s))for(let k of g)for(let O of k.arrangement.pieces){let D=ct(O.entry),F=Md[D]??po(k.def,O),Z=F?s.scope?.[F]:void 0;!F||!Z||!Ne(O.entry)||f.includes(D)||b.has(D)||!Z.copyable||!Z.fits.includes(x)||b.set(D,F)}for(let[g,k]of b){let O=this.chip(m(g),"pv-chip");O.dataset.kind=g,O.dataset.block=k,this.drag(O,()=>({entry:g,kind:g,own:!0,block:k})),u.append(O)}for(let[g,k]of Object.entries(ts)){let O=s.scope?.[k];if(!O||f.includes(g)||!O.fits.includes(x))continue;let D=this.chip(m(g),"pv-chip pv-chip-shape");D.dataset.kind=g,D.dataset.block=k,this.drag(D,()=>({entry:g,kind:g,own:!0,block:k})),u.append(D)}for(let g of mo){if(!f.includes(g))continue;let k=this.made.get(`${l}:${g}`);if(k){let D=this.chip(`${at({entry:k})}`,"pv-chip pv-chip-own");this.drag(D,()=>({entry:k,kind:g,own:!1})),u.append(D)}let O=It("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===g)},`${Lw[g]}\u2026`);O.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===g?null:{key:l,kind:g},this.draw()}),u.append(O),this.form?.key===l&&this.form.kind===g&&u.append(this.ownForm(l,g))}u.children.length>1&&i.push(u)}i.length||o.append(It("p",{class:"small"},"Every piece on this page is in place.")),o.append(...i)}tapped(t){let o=this.note;o&&(o.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,o.classList.add("pv-drawer-held"),o.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>o.classList.remove("pv-drawer-held"),2500))}chip(t,o){return It("button",{type:"button",class:o},t)}ownForm(t,o){let n=It("form",{class:"pv-drawer-form"}),r=It("p",{class:"tune-note tune-slot-error",role:"alert"}),s=(i,l)=>{let c=It("input",l);return n.append(It("label",{class:"tune-row"},i,c)),c},a;if(o==="link"){let i=s("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=s("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});a=()=>lo(i.value.trim())?ur(l.value.trim())?{kind:"link",label:i.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let i=s("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=s("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});a=()=>lo(i.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:i.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let i=It("textarea",{name:"text",maxlength:String(si),rows:"3",required:""});n.append(It("label",{class:"tune-row"},"Your words",i)),a=()=>hr(i.value.trim())?{kind:"text",text:i.value.trim()}:`Type up to ${si} characters, with no < or >.`}return n.append(It("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",i=>{i.preventDefault();let l=a();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,s=n.clientX,a=n.clientY,i=null;try{t.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,p=(v,x)=>{let b=c.getBoundingClientRect();return v<b.left||v>b.right||x<b.top||x>b.bottom?{x:-1e5,y:-1e5}:l.toFrame(v,x)},d=v=>{if(v.pointerId===r){if(!i){if(Math.hypot(v.clientX-s,v.clientY-a)<4)return;let x=o();this.host.arm(x.entry,x.block),l.post({t:"armAdd",kind:x.kind,own:x.own,...x.block?{block:x.block}:{},...x.piece?{piece:x.piece}:{}}),i=It("div",{class:"pv-ghost"},t.textContent??""),document.body.append(i),this.box.classList.add("pv-drawer-away")}i.style.left=`${v.clientX}px`,i.style.top=`${v.clientY}px`,l.post({t:"pointer",phase:"move",...p(v.clientX,v.clientY)})}},u=v=>{if(t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",f),removeEventListener("keydown",m,!0),removeEventListener("blur",w),!i){v&&this.tapped(t);return}i.remove(),v?(l.post({t:"pointer",phase:"up",...p(v.clientX,v.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=v=>v.pointerId===r&&u(v),f=v=>v.pointerId===r&&u(null),m=v=>{v.key==="Escape"&&i&&(v.preventDefault(),v.stopImmediatePropagation(),u(null))},w=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",f),addEventListener("keydown",m,!0),addEventListener("blur",w)})}};async function Js(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function ng(){try{return!!(await Js("/api/me")).user}catch{return!1}}var rg=()=>Js("/api/skins"),sg=e=>Js(`/api/skins/${encodeURIComponent(e)}`),ig=(e,t,o)=>Js("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:lg(t)})}),ag=e=>Js(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function Hc(e){return!!e.images.background?.startsWith("blob:")}function lg(e){if(!Hc(e))return e;let t=structuredClone(e);return delete t.images.background,t}var Vc="musewith-preview-draft";function cg(){try{let e=JSON.parse(localStorage.getItem(Vc)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function dg(e){try{localStorage.setItem(Vc,JSON.stringify({...e,spec:lg(e.spec)}))}catch{}}function za(){try{localStorage.removeItem(Vc)}catch{}}var Ba=matchMedia(_c),Aw="/skin-builder/preview/pack/",jc=new Map;function $n(e){return jc.has(e)||jc.set(e,fetch(`${Aw}${e}?v=9fe3ca5bbab2`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),jc.get(e)}var G={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},Uc=new Map,Rt,Vr=[],Mw=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function Tw(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${Mw}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(s=>t[s]??s).join("")}${n}`)}var fe=e=>document.getElementById(e);function fo(){let e=Uc.get(G.spec);if(!e){let t=(Vr.find(o=>o.id===G.spec)??Vr[0]).spec;Uc.set(G.spec,e=new Ra(Rt,t,Rw))}return e}var Uo=()=>fo().spec(),Gc="load";function Rw(e,t){Gc=t,t!=="load"&&Xc(),Qc(),t!=="look"&&(t!=="edit"&&jr(),Ha?.(),Wo())}function Zc(e,t=[]){try{let o=Km(e,Rt),n=[...new Set([...t,...o.notes])];return n.length&&Tt(n.join(" ")),o.spec}catch(o){return Tt(o instanceof lr?o.message:"This skin couldn't be opened."),null}}var sn,Hr=null,yg=null,xg=()=>!1,Fa=e=>`${e.section}/${e.slot}/${e.id}`;function Ow(e){switch(e.t){case"scroll":G.scroll=e.anchor;return;case"select":if(!e.ref){if(!G.selected)return;jr(),Ha?.();return}G.selected=Fw(e.chain,e.piece?Fa(e.piece):void 0),G.selectedRef=e.ref,Sg?.();return;case"drop":{let t=G.selectedRef;t&&"piece"in t&&Fa(t.piece)===Fa(e.piece)&&(G.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),rn({t:"drop",piece:e.piece,target:e.target})&&(qc={...e.target.slot,id:e.piece.id});return}case"add":Hr&&e.target&&rn({t:"add",entry:Hr.entry,...Hr.block?{block:Hr.block}:{},target:e.target}),Hr=null;return;case"resize":rn({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":G.selected?.piece?.startsWith(Fa(e.piece))&&jr(),rn({t:"remove",piece:e.piece});return;case"dropEl":rn({t:"dropEl",el:e.el,target:e.target});return;case"page":rn(e.edit);return;case"hideEl":jr(),rn({t:"hideEl",el:e.el});return;case"layer":rn({t:"layer",piece:e.piece,to:e.to});return;case"copy":rn({t:"copy",piece:e.piece});return;case"key":xg({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":Tt("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!Go)return;let t=e.count===0?Go.pages.shift():void 0;t?(G.page=t,G.scroll=null,Wo()):Go=null;return}case"fit":(Gc==="edit"||Gc==="look")&&fo().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":G.page=e.page,G.scroll=null,Wo();return}}function rn(e){Go=null;let t=fo().dispatch(e);return t.ok?t.notes.length&&Tt(t.notes.join(". ")+"."):Tt(t.reason),t.ok}var qc=null,Re={id:"",spec:null,list:[],max:25,member:!1},Tt=e=>fe("pv-save-status").textContent=e;function kg(e){let t=fe("pv-status"),o=document.createElement("button");o.type="button",o.textContent="Refresh page",o.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",o),t.classList.add("pv-problem")}function Qc(){let e=Uc.get(G.spec);fe("pv-undo").disabled=!e?.canUndo(),fe("pv-redo").disabled=!e?.canRedo()}var pg;function Xc(){clearTimeout(pg),pg=setTimeout(()=>dg({base:G.spec,...Re.id?{savedId:Re.id}:{},name:fe("pv-name").value,spec:Uo()}),400)}var Wc=()=>{};function Da(){if(fe("pv-back").textContent=Re.id?"Back to saved":"Start over",fe("pv-login").hidden=Re.member,fe("pv-save-tools").hidden=!Re.member,!Re.member)return;fe("pv-save").textContent=Re.id?"Save changes":"Save",fe("pv-save-new").hidden=!Re.id,fe("pv-delete").hidden=!Re.id;let e=fe("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:Re.list.length?`Your saved skins (${Re.list.length} of ${Re.max})`:"No saved skins yet"}),...Re.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=Re.id,e.disabled=!Re.list.length}async function Kc(){let e=await rg();Re.list=e.skins,Re.max=e.max}async function ug(e,t){Tt("Opening\u2026");try{let o=await sg(e);Tt(`Opened ${o.name}.`);let n=Zc(o.spec,o.notes);if(!n)return;Re.id=o.id,Re.spec=structuredClone(n),fe("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),za(),fo().load(n,!0)}catch(o){Tt(o.message)}Da(),t(),Wo()}async function hg(e){let t=fe("pv-name"),o=t.value.trim()||Uo().board.name;t.value=o;let n=Uo();Tt("Saving\u2026");try{let r=await ig(o,n,e?void 0:Re.id||void 0);Re.id=r.id,Re.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await Kc(),za(),Tt(`Saved ${r.name}.${Hc(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){Tt(r.message)}Da()}var Go=null;function fg(){Go&&sn.post({t:"find",hex:Go.hex,kind:Go.kind})}var Sg;function jr(){G.selected=null,G.selectedRef=null}var Cg=new Map;function Eg(e){let[t,o,...n]=e.split("/"),r=n.join("/");return!t||!o||!r||!et.includes(t)?null:{section:t,slot:o,id:r}}function _w(e){let t=Eg(e);if(!t)return[];let o=Uo().parts[t.section],n=uo(Uo(),Rt).parts[o.part]?.slots[t.slot];if(!n)return[];let r=eo(Uo(),t.section,n,t.slot).pieces.find(s=>s.id===t.id);return!r||typeof r.entry!="string"?[]:(ri[r.entry]??[]).filter(s=>n.kinds.includes(s))}var $g={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},Pw={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Lg(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[r,s]=t.split("/");return s==="wrapper"?Iw[r.split(".")[0]]??"Page":$g[s]??"Page"}let o=t.replace(/~\d+$/,""),n=Cg.get(o)??Rt.scope?.[o]?.kind;return n?Zt[n]??"Piece":"Piece"}var Iw={header:"Header",navigation:"Menu"};function mg(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${Lg(e.a)}: ${Pw[e.tag]??"box"}${o?` "${o}"`:""}`}function Ag(e){let t=r=>"#"+r.map(s=>Math.max(0,Math.min(255,Math.round(s))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var Yc=e=>{let t=Ag(e);return t&&t.alpha>0?t.hex:""};function zw(e){if(!Array.isArray(e))return"";let t=e.map(n=>Ag(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=Oo(o,t[n].hex,Math.min(1,t[n].alpha));return o}function gg(e,t){let o=Yc(String(e.fg??"")),n=zw(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function Fw(e,t){let o=e[0],n=o.now??{},r=s=>typeof n[s]=="number"&&Number.isFinite(n[s])?n[s]:0;return{address:o.a,name:mg(o),parents:e.slice(1).map(s=>({address:s.a,name:mg(s),seen:gg(s,o.theme)})),seen:gg(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:Yc(String(n.color??"")),background:Yc(String(n.background??"")),width:r("width"),pic:n.pic===1,words:n.words!==0,guard:n.guard===1,framed:n.framed===1},phone:G.width==="phone",...t?{piece:t}:{}}}var bg=0,Nw=0;function Bw(e,t){for(let o of["header","navigation"])Hw(e,t,o);Dw(e,t,"postRow")}function Dw(e,t,o){let n=e.parts[o]?.part,r=n?Rt.parts[n]:void 0;if(!n||!r?.card||!gi(n))return;let s=Object.entries(r.slots).filter(([,i])=>i.template===r.card);for(let[i]of s)delete t[`${o}/${i}`];let a=bi(e.layout?.canvases,n).length>0;for(let i of bo){let l=`${n}/${i}`,c=a?e.layout?.canvases?.[l]:Rt.canvases?.[l];if(!c)continue;let p=c.pieces.filter(h=>!h.hidden),d=Object.fromEntries(p.map(h=>[h.id,Ft(h)]).filter(([,h])=>h!==0)),u=c.cols??qt;t[`${o}/${i}`]={component:To(o,r.card),takes:[...new Set(s.flatMap(([,h])=>h.kinds).concat(r.openers??[]))],template:r.card,mode:"grid",axis:"row",part:n,cols:u,fine:!0,cells:p.map(h=>({id:h.id,cell:{c:h.frame.x+1,r:h.frame.y+1,w:h.frame.w,h:h.frame.h}})),sizes:Object.fromEntries(Object.keys(Zt).map(h=>[h,{w:Math.max(1,Math.min(u,h in ts?6:12)),h:3}])),...Object.keys(d).length?{layers:d}:{},pieceBlocks:Object.fromEntries(p.flatMap(h=>{let f=typeof h.entry=="string"?h.entry:h.entry.kind,m=h.block??s.map(([,w])=>w.blocks[f]).find(Boolean);return m?[[h.id,m]]:[]})),canvas:{...a?{}:{pre:!0},panels:[]}}}}function Hw(e,t,o){let n=e.parts[o]?.part;if(!n||!ii(o,n))return;let r=dp(n),s=e.layout?.canvases?.[r]??Rt.canvases?.[r],a=Rt.parts[n];if(!s||!a)return;let i=Object.entries(a.slots).filter(([d,u])=>u.template==="wrapper"&&!/^box-/.test(d)&&!u.list);for(let[d]of i)delete t[`${o}/${d}`];let l=Object.entries(a.slots).filter(([,d])=>d.template==="wrapper"&&d.list),c=s.pieces.filter(d=>!d.hidden&&ll(d,G.viewer)),p=Object.fromEntries(c.map(d=>[d.id,Ft(d)]).filter(([,d])=>d!==0));t[`${o}/main`]={component:To(o,"wrapper"),takes:[...new Set([...i,...l].flatMap(([,d])=>d.kinds).concat(a.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:n,cols:s.cols??qt,fine:!0,cells:c.map(d=>({id:d.id,cell:{c:d.frame.x+1,r:d.frame.y+1,w:d.frame.w,h:d.frame.h}})),sizes:Object.fromEntries(Object.keys(Zt).map(d=>[d,_n[d]?{w:_n[d].w,h:Math.max(1,Math.round(_n[d].w*ns/qt/_n[d].ratio/8))}:{w:d in ts?6:12,h:1}]).map(([d,u])=>[d,s.cols?{w:Math.max(1,Math.round(u.w*s.cols/qt)),h:u.h}:u])),...Object.keys(p).length?{layers:p}:{},pieceBlocks:Object.fromEntries(c.flatMap(d=>{let u=typeof d.entry=="string"?d.entry:d.entry.kind,h=d.block??[...i,...l].map(([,f])=>f.blocks[u]).find(Boolean);return h?[[d.id,h]]:[]})),canvas:{...e.layout?.canvases?.[r]?{}:{pre:!0},panels:c.filter(Ce).map(d=>d.id)}}}function Vw(e,t,o=""){let n=qc;qc=null;let r={};for(let[,s]of Bt(e,Rt))for(let{section:a,slot:i,def:l,arrangement:c}of s){let p={component:To(a,l.template),takes:l.kinds,template:l.template,mode:c.grid?"grid":"flow",axis:l.axis,part:e.parts[a]?.part},d=Object.fromEntries(c.pieces.flatMap(h=>{let f=po(l,h);return f?[[h.id,f]]:[]}));Object.keys(d).length&&(p.pieceBlocks=d),c.lined&&(p.lined=!0),c.grid?.fine&&(p.fine=!0);let u=c.grid||c.lined?c:us(c,l);if(u.grid){p.cols=u.grid.cols;let h=u.pieces.filter(w=>!w.hidden);p.cells=h.map(w=>({id:w.id,cell:w.cell}));let f=Object.fromEntries(h.filter(w=>w.layer).map(w=>[w.id,w.layer]));Object.keys(f).length&&(p.layers=f);let m=l.grid?.place??l.layout?.cells??{};p.sizes=Object.fromEntries(Object.entries(m).map(([w,v])=>[w,{w:v.w,h:v.h}]))}r[`${a}/${i}`]=p}return Bw(e,r),{gen:t,mode:G.width==="phone"||Ba.matches?"pick":"edit",slots:r,scope:Uw(),...Rt.elements?{elements:jw(o)}:{},page:Li(e,Rt),nav:In(e,Rt),names:{...ai,...Zt},selected:G.selectedRef??(G.selected?{address:G.selected.address}:null),scroll:G.scroll,...n?{landed:n}:{}}}function jw(e){let t={};for(let o of e.matchAll(/data-mw-el="([^"]+)"/g)){let n=o[1].replace(/~\d{1,2}@/,"@"),r=Rt.elements?.[n];r&&(t[n]=r)}return t}var Ww=null;function Uw(){return Ww??=Object.fromEntries(Object.entries(Rt.scope??{}).map(([e,t])=>[e,wa(t)]))}var Jc={},Ha=null;async function Wo(){let e=++bg,t=fe("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let o=Uo();Qc();let[n,r,s]=await Promise.all([$n("base.json"),$n(`pages/${G.page}.json`),$n("blocks.json")]),a=Object.values(o.parts).map(w=>w.part),i={};await Promise.all(a.map(async w=>i[w]=await $n(`parts/${w}.json`)));for(let w of Object.values(i))for(let v of Object.values(w.manifest.slots??{}))for(let[x,b]of Object.entries(v.blocks))b&&Cg.set(b,x);if(e!==bg)return;let l={};for(let w of et){let v=i[o.parts[w].part];Object.assign(l,Kf(ha(v.manifest,o.layout?.page),vr(o,w),x=>v.blocks[x]?.fields??s[x]?.fields))}Yf(o.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(Jc)&&(Jc=l,Ha?.());let c=o.tokens.themes,p=!!c.light,d=!!c.dark;G.theme==="dark"&&!d&&(G.theme="light"),G.theme==="light"&&!p&&(G.theme="dark");for(let w of document.querySelectorAll("[data-theme-pick]")){let v=w.dataset.themePick;w.hidden=v==="dark"?!d:!p}let u=G.extra?o.tokens.themes.extra?.[G.extra-1]:void 0;G.extra&&!u&&(G.extra=null);let h=om(o,{base:n,page:r,parts:i,blocks:s},G.page,{theme:u?u.base:G.theme,extra:u?G.extra:void 0,markPieces:!0,inspect:!0}).html,f=G.viewer==="member"?Tw(h):h.replaceAll("<!--mw:me-->",""),m=++Nw;sn.show(Hm(im(sm(f).html),Vw(o,m,f),'"use strict";(()=>{var un=Object.defineProperty;var pn=(t,e,n)=>e in t?un(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>pn(t,typeof e!="symbol"?e+"":e,n);var it=["top","under","left","right","bottom"],st=["header","navigation","crumbs"],at=/^box:c([1-9]\\d?)$/;var J=t=>at.test(t),Ne=t=>st.includes(t)||J(t);var lt={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},fn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},he=t=>J(t)?"Your box":fn[t];function ct(t,e){return J(t)?[...it]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var De="[data-mw-el],[data-mw-piece]";function F(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var mn=t=>`${t.section}/${t.slot}/${t.id}`;function Be(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(De)??null}function j(t){let e=F(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function ee(t,e){let[n,o]="piece"in e?["data-mw-piece",mn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function O(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=O(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function de(t,e){return e.find(n=>{let o=O(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function U(t){return t.parentElement?.closest(De)??null}var ge=t=>t.hasAttribute("data-mw-lock");function dt(t,e){let n=t.defaultView,o=s=>{let i=ee(t,s),a=e();if(a){let l=i.find(d=>d===a||d.contains(a)||a.contains(d));if(l)return l}return de(n,i)},r=s=>{let i=s??t.body;return i?[...i.querySelectorAll(De)].filter(a=>U(a)===s&&O(a)).map(j):[]};return{parent:s=>{let i=o(s),a=i&&U(i);return a?j(a):null},children:s=>r(s?o(s):null),exists:s=>{let i=o(s);return!!i&&!!O(i)},locked:s=>{let i=o(s);return!i||ge(i)}}}var ut=10;function Z(t){let e=t?.getAttribute("data-mw-container");return e&&Ne(e)?e:null}function pt(t){let e=t.getElementById("innerwrapper"),n=e&&O(e);if(!n)return null;let o=a=>t.querySelector(`mw-mark[data-k="${a}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,s=o("adend")??r,i=t.defaultView;return{board:n,ad:r,adEnd:s,view:{w:i.innerWidth,h:i.innerHeight}}}function hn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function gn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Ge=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function gt(t,e,n,o){if(!pt(t))return null;let r=Object.keys(n.regions).find(s=>n.regions[s].includes(e));return{kind:"page",track:(s,i)=>{let a=pt(t),l=a&&hn(a,s,i);if(!a||!l)return{fb:{target:null,spots:[]},edit:null};let d=gn(a,l);if(!ct(e,o).includes(l))return{fb:{target:null,spots:[],refused:{...d,reason:`${he(e)} can\'t go in ${lt[l]}`}},edit:null};let h=n.regions[l].filter(M=>M!==e).map(M=>({o:M,b:Ge(t,M)&&O(Ge(t,M))})),m=h.filter(M=>!!M.b),g=m.filter(M=>(M.b.top+M.b.bottom)/2<i).length,f=m[g]?.b,y=m[m.length-1]?.b,S=f?f.top:y?y.bottom:(d.top+d.bottom)/2,A=f??y??d,T={left:A.left,right:A.right,top:S-2,bottom:S+2},R=r===l&&m.length===h.length&&g===n.regions[l].indexOf(e);return{fb:{target:null,spots:[],bar:T},edit:R?null:{t:"region",container:e,region:l,index:g}}}}}function bn(t,e,n,o,r){let s=l=>Math.round(l/ut)*ut,i={...r??{}};if(t==="s")return i.minHeight=Math.max(0,Math.min(800,s(o-e.top))),i.minHeight||delete i.minHeight,i;let a=t==="e"?n-e.left:e.right-n;return i.width={px:Math.max(200,Math.min(2e3,s(a)))},i}function bt(t,e,n,o){let r=Ge(t,e),s=r&&O(r);if(!s)return null;let i=o.sizes?.[e];return{kind:"page",track:(a,l)=>{let d=bn(n,s,a,l,i),h=n==="s"?{...s,bottom:s.top+Math.max(d.minHeight??0,4)}:n==="e"?{...s,right:s.left+d.width.px}:{...s,left:s.right-d.width.px},m=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:h,label:m},edit:{t:"size",container:e,size:d}}}}}function xt(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Fe=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var xn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},go=Object.keys(xn);var We=24;var te=400,N=8;var ne=48,W=N;var be=1280;var yt=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var wt=4,St=6,xe=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];var Et=/^[a-z][a-z0-9-]{0,31}$/,ye=/^c\\d+$/;var Mt=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var kt=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,vt=t=>t.startsWith("el:")&&kt.test(t.slice(3));var Rt=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var Se=class extends Error{},re=()=>{throw new Se},Ee=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:re();var At=t=>typeof t=="number"&&Number.isFinite(t)?t:re(),Mn=t=>typeof t=="boolean"?t:re(),oe=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:re(),we=(t,e)=>e.includes(t)?t:re();function kn(t){let e=Ee(t);return{section:we(e.section,Fe),slot:oe(e.slot,40,/^[\\w-]+$/)}}function Ct(t){let e=Ee(t),n=oe(e.id,200);return!Et.test(n)&&!ye.test(n)&&!Mt.test(n)&&!vt(n)&&re(),{...kn(e),id:n}}function vn(t){let e=Ee(t);return e.piece!==void 0?{piece:Ct(e.piece)}:{address:oe(e.address,200,yt)}}var sr=Math.max(We,ne);function Tt(t,e){try{let n=Ee(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:oe(n.kind,40,/^[\\w-]+$/),own:Mn(n.own)};return n.piece!==void 0&&(o.piece=Ct(n.piece)),n.block!==void 0&&(o.block=oe(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:we(n.phase,["move","up","cancel"]),x:At(n.x),y:At(n.y)};case"find":return{t:"find",gen:e,hex:oe(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:we(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:vn(n.ref)};case"step":return{t:"step",gen:e,key:we(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof Se)return null;throw n}}var Rn={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},An=["wrapper","profile","memberlist_row","mini_profile","post_row"],G="Can\'t go here.";function ze(t,e){if(t.fields&&!An.includes(e))return`${G} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${G} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?Rn[n]:void 0;return o?`${G} This piece shows ${o}.`:`${G} This spot does not take this piece.`}var Me=12,ie=24,Pt=48,Cn={w:4,h:1},Xe=(t,e)=>t.section===e.section&&t.slot===e.slot,ke=t=>(t.right-t.left)*(t.bottom-t.top),$t=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Tn(t){let e={left:t.left-Me,top:t.top-Me,right:t.right+Me,bottom:t.bottom+Me};if(e.bottom-e.top<ie){let n=(e.top+e.bottom)/2;e.top=n-ie/2,e.bottom=n+ie/2}if(e.right-e.left<ie){let n=(e.left+e.right)/2;e.left=n-ie/2,e.right=n+ie/2}return e}var Ot=(t,e,n)=>{let o=!!n?.piece&&Xe(n.piece,t.slot),r=Tn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function ue(t,e,n){let o=e.el;if(o){if(!t.template)return`${G} This spot does not take this piece.`;if(!o.fits.includes(t.template))return ze({fits:o.fits},t.template);if(o.from&&!Rt(o.from).includes(t.template))return`${G} It stays with the rest of its template.`;let s=`${t.part}/${t.slot.slot}`;return o.inner?.includes(s)?`${G} That spot is inside it.`:o.stay&&!o.stay.includes(s)?`${G} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${G} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${G} This spot does not take this piece.`:r.fits.includes(t.template)?null:ze(r,t.template)}function _n(t,e,n,o){return!(!Ot(t,e,n)||ue(t,n,o)||n.self?.some(r=>$t(t.rect,r)))}function It(t,e,n,o){let r=t.filter(s=>Ot(s,e,n)&&!n.self?.some(i=>$t(s.rect,i))).map(s=>({at:s,reason:ue(s,n,o)})).filter(s=>!!s.reason);return r.sort((s,i)=>i.at.depth-s.at.depth||ke(s.at.rect)-ke(i.at.rect)),r[0]??null}function Nt(t,e,n,o){let r=t.filter(l=>_n(l,e,n,o));if(!r.length)return null;r.sort((l,d)=>d.depth-l.depth||ke(l.rect)-ke(d.rect));let s=l=>e.x>=l.left&&e.x<=l.right&&e.y>=l.top&&e.y<=l.bottom,i=r[0];if(i.empty){let l=i,d=m=>m.left>l.rect.left+2&&m.top<=l.rect.top+2&&m.bottom>l.rect.top,h=r.find(m=>!m.empty&&m.depth>=l.depth&&s(m.base??m.rect)&&d(m.base??m.rect));h&&(i=h)}if(!i.empty&&!s(i.base??i.rect)&&t.some(l=>l!==i&&l.depth>=i.depth&&s(l.rect)&&ue(l,n,o)))return null;let a=i.mode==="grid"||i.xs?On(i,e,n):Pn(i,e,n);return a.kind==="cell"&&i.fine&&(a.fine=i.fine),{target:a,at:i}}function Ln(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function Pn(t,e,n){let o=n.piece&&Xe(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(s=>s.id!==o&&Ln(s.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function _t(t,e){let n=0,o=1/0;return t.forEach(([r,s],i)=>{let a=e<r?r-e:e>s?e-s:0;a<o&&(o=a,n=i)}),n+1}function Lt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var $n=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function He(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&$n(o.cell,e)).map(o=>o.id)}function On(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],s=o.length,i=r.length,a=!!n.piece&&Xe(n.piece,t.slot),l=a?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,h=a&&n.size?n.size:t.sizes?.[n.kind]??Cn,m=t.fineRows&&!a?{w:h.w,h:Math.max(1,Math.round(d/N))}:h,g=Math.max(1,Math.min(s,m.w)),f=Math.max(1,Math.min(i,m.h)),y=(k,P)=>a&&n.grab?n.grab:[Math.floor((k-1)/2),Math.floor((P-1)/2)],S=_t(o,e.x),A=_t(r,e.y),T=a?n.corner:void 0,R=(k,P)=>T?{c:Math.max(1,Math.min(s-k+1,Lt(o,T.x))),w:k,r:Math.max(1,Math.min(i-P+1,Lt(r,T.y))),h:P}:{c:Math.max(1,Math.min(s-k+1,S-Math.min(y(k,P)[0],k-1))),w:k,r:Math.max(1,Math.min(i-P+1,A-Math.min(y(k,P)[1],P-1))),h:P},M=R(g,f);if(!a&&!He(t,{c:S,w:1,r:A,h:1}).length){for(;g>1&&He(t,M=R(g,f)).length;)g--;for(;!t.fineRows&&f>1&&He(t,M=R(g,f)).length;)f--;M=R(g,f)}return{kind:"cell",slot:t.slot,cell:M}}var In=4;function pe(t,e){let n=0,o=1/0;return t.forEach(([r,s],i)=>{let a=e<r?r-e:e>s?e-s:0;a<o&&(o=a,n=i)}),n+1}function fe(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],s=e[Math.min(e.length,n.r)-1],i=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:s[0],right:r[1],bottom:i[1]}}var Dt=(t,e)=>t.section===e.section&&t.slot===e.slot;function Nn(t,e,n,o,r,s){let i=t.filter(y=>y.empty&&!ue(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=s?It(t,s,o,r):null;return{target:null,spots:i,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],S=e.ys??[[e.rect.top,e.rect.bottom]],A={target:n,spots:i,box:fe(y,S,n.cell)},T=o.piece&&Dt(o.piece,e.slot)?o.piece.id:void 0,R=e.cells?.length?e.cells.filter(k=>k.id!==T).map(k=>fe(y,S,k.cell)):e.pieces.filter(k=>k.id!==T).map(k=>k.rect),M=Dn(A.box,e.rect,R);M.length&&(A.guides=M);{let k=S[0][0],P=S[Math.max(0,S.length-1-(e.spare??2))][1];A.grid=y.map(([I,D])=>({left:I,right:D,top:k,bottom:Math.max(P,k+24)}))}return A}let a=o.piece&&Dt(o.piece,e.slot)?o.piece.id:void 0,l=e.pieces.filter(y=>y.id!==a);if(!l.length)return{target:n,spots:i,box:e.rect};let d=3,h=l[n.index],m=l[n.index-1];if(e.axis==="column"){let y=h?h.rect.top-d:m.rect.bottom+d,S=(h??m).rect;return{target:n,spots:i,bar:{left:S.left,right:S.right,top:y-2,bottom:y+2}}}let g=(h??m).rect,f=h?g.left-d:g.right+d;return{target:n,spots:i,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var Ke=2;function Dn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],s=d=>[d.top,(d.top+d.bottom)/2,d.bottom],i=new Set,a=d=>{let h=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;i.has(h)||(i.add(h),o.push(d))};for(let d of n){for(let h of r(t))for(let m of r(d))Math.abs(h-m)<=Ke&&a({left:m-.5,right:m+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let h of s(t))for(let m of s(d))Math.abs(h-m)<=Ke&&a({top:m-.5,bottom:m+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let l=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-l)<=Ke&&a({left:l-.5,right:l+.5,top:e.top,bottom:e.bottom}),o}function Bn(t,e,n,o,r,s){let{c:i,r:a}=t,l=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(l=Math.max(i,Math.min(r,n))),e.includes("w")&&(i=Math.min(l,Math.max(1,n))),e.includes("s")&&(d=Math.max(a,Math.min(s,o))),e.includes("n")&&(a=Math.min(d,Math.max(1,o))),{...t,c:i,r:a,w:l-i+1,h:d-a+1}}function Gn(t,e,n,o,r){let s=t.c,i=t.c+t.w-1,a=t.r,l=t.r+t.h-1;return o&&i-s+1<o&&(e.includes("w")?s=Math.max(1,i-o+1):i=Math.min(n,s+o-1)),r&&(s=Math.min(s,r.c),a=Math.min(a,r.r),i=Math.max(i,r.c+r.w-1),l=Math.max(l,r.r+r.h-1)),{...t,c:s,r:a,w:i-s+1,h:l-a+1}}var ve=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,s=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",s&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<In)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let s=this.now,i=this.grab,a=this.pageEdit;if(this.end(r&&i.kind==="move"&&!!s?.target),!(!r||!s)){if(i.kind==="page"){a&&this.host.send({t:"page",edit:a});return}if(i.kind==="resize"){let l=s.size;l&&(l.c!==i.cell.c||l.r!==i.cell.r||l.w!==i.cell.w||l.h!==i.cell.h)&&this.host.send({t:"resize",piece:i.piece,c:l.c,r:l.r,w:l.w,h:l.h,...i.fine?{fine:i.fine}:{}});return}s.target&&(i.kind==="move"?this.host.send(i.el||!i.piece?{t:"dropEl",el:i.el,target:s.target}:{t:"drop",piece:i.piece,target:s.target}):this.host.send({t:"add",target:s.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=Gn(Bn(o.cell,o.edge,pe(o.xs,e),pe(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:fe(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let l=o.info.cells??o.info.self?.[0];l&&(o.info.corner={x:l.left+e-this.from.x,y:l.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,s=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},i=this.host.scope?.(),a=Nt(this.scene,s,o.info,i);this.now=Nn(this.scene,a?.at??null,a?.target??null,o.info,i,s)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Fn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Bt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let l=t.createElement("style");l.setAttribute("data-mw-find",""),l.textContent=Fn,t.head.appendChild(l)}for(let l of t.querySelectorAll("[data-mw-found]"))l.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),s=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,i=[],a=t.body.getElementsByTagName("*");for(let l=0;l<a.length&&i.length<60;l++){let d=a[l],h=o.getComputedStyle(d);if(h.display==="none"||h.visibility==="hidden")continue;let m=d.getBoundingClientRect();if(m.width<2||m.height<2)continue;let g=!1;n==="text"?g=h.color===s&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(h.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&h.getPropertyValue(`border-${f.toLowerCase()}-color`)===s):g=h.backgroundColor===s&&!i.some(f=>f.contains(d)),g&&i.push(d)}for(let l of i)l.setAttribute("data-mw-found","");return i[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>i.forEach(l=>l.removeAttribute("data-mw-found")),3e3),i.length}function Gt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),s=0,i=0;for(let a=o.nextNode();a&&i<e;a=o.nextNode()){let l=a.textContent??"";for(let d of l.matchAll(/\\S+/g)){if(++i>e)break;r.setStart(a,d.index),r.setEnd(a,d.index+d[0].length);let h=0;for(let m of r.getClientRects())h+=m.width;s=Math.max(s,h)}}return s}function Ft(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let s=r.getBoundingClientRect();if(!s.height)continue;let i=r.ownerDocument.createRange();i.selectNodeContents(r);let a=[...i.getClientRects()].reduce((m,g)=>g.height>0?Math.max(m,g.bottom):m,s.bottom),l=Math.ceil((a-s.top-wt)/W),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),h=d?Number(d[1]):Math.round(s.height/W);l>h&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:l})}return o}function Wt(t){let e=null,n=[],o={dx:0,dy:0},r,s=l=>n.push({el:l,style:l.getAttribute("style")}),i=()=>{for(let l of n.reverse())l.style===null?l.el.removeAttribute("style"):l.el.setAttribute("style",l.style);n=[],e=null},a=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(l,d,h){if(e!==l){clearTimeout(r),i(),e=l,s(l);let m=t.defaultView;for(let f=l.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=m.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(s(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=l.style;m.getComputedStyle(l).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:h},a()},end(l){clearTimeout(r),e&&(l?r=setTimeout(i,1500):i())},without(l){if(!e)return l();e.style.removeProperty("translate");try{return l()}finally{a()}}}}var zt="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Wn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Ht(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let s=(r.getAttribute("href")??"").trim(),i=s.toLowerCase();if(!i||i.startsWith("#")||i.startsWith("javascript:"))return;o.preventDefault();let a=Wn(s);a?e(a):n(zt,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(zt,o.target.getBoundingClientRect().bottom)},!0)}var V="#c2185b",zn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${V};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${V};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${V};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${V};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${V};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${V};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${V};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Re=["n","ne","e","se","s","sw","w","nw"];function K(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Ae=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=zn;let o=(l,d,h,m="")=>{let g=e.createElement(l);return g.id=d,m&&(g.textContent=m),h.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let s=o("div","tools",this.root);this.ghosts=o("div","ghosts",s),this.sel=o("div","sel",s);let i={};for(let l of Re){let d=o("button",`h-${l}`,s);d.className="h",d.dataset.edge=l,d.title="Drag to resize",d.style.cursor=`${l}-resize`,i[l]=d}let a=o("div","tb",s);a.setAttribute("role","toolbar"),this.tools={bar:a,move:o("button","move",a,"\\u283F"),name:o("button","name",a),parent:o("button","parent",a,"\\u2934"),settings:o("button","settings",a,"\\u2699"),forward:o("button","forward",a),backward:o("button","backward",a),copy:o("button","copy",a,"\\u29C9"),full:o("button","full",a,"\\u2194"),alStart:o("button","al-start",a,"\\u21E4"),alCenter:o("button","al-center",a,"\\u21B9"),alEnd:o("button","al-end",a,"\\u21E5"),addBox:o("button","add-box",a,"\\uFF0B\\u25A2"),trash:o("button","trash",a,"\\u{1F5D1}"),menu:o("div","menu",s),handles:i},this.tbnote=o("span","tbnote",a),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(Xt(e,"forward")),this.tools.backward.append(Xt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:s,move:i,trash:a}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let M of Object.values(s))M.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let l=this.host.ownerDocument,d=l.defaultView;this.sel.dataset.ref=n.ref,K(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let M of n.others){let k=l.createElement("div");K(k,M),this.ghosts.appendChild(k)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,i.hidden=!n.move,a.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:h,backward:m}=this.tools;h.disabled=!!n.stack&&!n.stack.up,m.disabled=!!n.stack&&!n.stack.down,h.title=h.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",m.title=m.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let M of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])M.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let S=s.n.offsetWidth||24,A=e.right-e.left<40||e.bottom-e.top<40?S/2:0,T={w:e.left-A,c:(e.left+e.right)/2,e:e.right+A},R={n:e.top-A,c:(e.top+e.bottom)/2,s:e.bottom+A};for(let M of n.edges??Re){let k=M.includes("w")?T.w:M.includes("e")?T.e:T.c,P=M.includes("n")?R.n:M.includes("s")?R.s:R.c,I=s[M];I.style.display="flex",I.style.left=`${k-S/2}px`,I.style.top=`${P-S/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,s)=>{let i=o.createElement("button");return i.textContent=r,i.dataset.level=String(s+1),i})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let s=r.bottom+4;e.style.top=`${s+e.offsetHeight<o.innerHeight?s:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let s=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-s-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,K(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");K(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",K(r,o),this.grid.appendChild(r)}e.bar&&K(this.bar,e.bar),e.box&&K(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(K(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function Xt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(i,a,l)=>{let d=t.createElementNS(n,"rect");for(let[h,m]of Object.entries({x:i,y:a,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:l?"#fff":V}))d.setAttribute(h,String(m));return d},s=t.createElementNS(n,"path");s.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[i,a]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))s.setAttribute(i,String(a));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),s):o.append(r(2,2,!0),r(6,6,!1),s),o}var Hn=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}\';function Xn(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function Kn(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=Xn(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Ce=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function Vn(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ve(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:Vn(t)+(o?` in ${o}`:"")}function Kt(t,e){let n=t.document,o=[];for(let a=Ce(e);a&&(o.push({a:a.getAttribute("data-mw-el"),tag:a.tagName.toLowerCase(),text:(a.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(a).color,bg:Kn(t,a)}),!(o.length>12));a=Ce(a.parentElement));if(!o.length)return o;let r=Ce(e),s=t.getComputedStyle(r),i=a=>parseFloat(a)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:i(s.fontSize),weight:i(s.fontWeight),spacing:i(s.letterSpacing),lineHeight:s.lineHeight==="normal"?1.3:i(s.lineHeight)/(i(s.fontSize)||16),padX:i(s.paddingLeft),padY:i(s.paddingTop),radius:i(s.borderTopLeftRadius),opacity:i(s.opacity),color:s.color,background:s.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||s.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function Vt(t,e,n,o){let r=t.defaultView,s=t.createElement("style");s.setAttribute("data-mw-frame",""),s.textContent=Hn,t.head.append(s);let i=null,a=(l,d,h)=>{if(l===n.host){n.showTag(null);return}let m=o()?null:Ce(l);m!==i&&(i?.removeAttribute("data-mw-hover"),i=m,i?.setAttribute("data-mw-hover","")),n.showTag(m?Ve(m,e.names):null,d,h)};return t.addEventListener("mouseleave",()=>a(null,0,0)),r.addEventListener("submit",l=>{l.preventDefault(),l.stopImmediatePropagation()},!0),{hover:a}}function Yt(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ye={w:160,wMax:480},Ut=40,se=12;function je(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],s=(o[o.length-1]??t.ys[0])[1],i=e.fine?o:[];if(!e.fine){let l=Math.max(1,Math.round((s-r)/N));if(l+se>te)return;for(let h=0;h<l;h++)i.push([r+h*N,r+(h+1)*N]);let d=(t.cells??[]).map(({id:h,cell:m})=>{let g=o[Math.min(o.length,m.r)-1]??t.ys[0],f=o[Math.min(o.length,m.r+m.h-1)-1]??g,y=Math.max(1,Math.min(l,Math.round((g[0]-r)/N)+1)),S=Math.max(1,Math.min(te-y+1,Math.round((f[1]-g[0])/N)));return{id:h,cell:{...m,r:y,h:S}}});t.cells=d,t.fine={rows:l,cells:d}}let a=i[i.length-1][1];for(let l=0;l<se;l++)i.push([a+l*N,a+(l+1)*N]);t.ys=i,t.spare=se,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,a+se*N)}}var H="data-mw-piece";function q(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var Yn=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function Te(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(H)&&e++;return e}function jn(t){let[e,n]=t.split("/");return{section:e,slot:n}}function Zt(t,e){let n=[];for(let o of t){let r=o.getAttribute(H);if(!r||!r.startsWith(e+"/"))continue;let s=q(o);s&&n.push({id:r.slice(e.length+1),rect:s,el:o})}return n}function _e(t,e,n,o,r){return{slot:jn(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function jt(t,e,n,o,r){let s=t&&t!=="none"?t.split(/\\s+/).map(l=>parseFloat(l)).filter(l=>Number.isFinite(l)):[],i=s.length?s:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),a=e;return i.map(l=>{let d=[a,a+l];return a+=l+o,d})}function Ue(t,e,n,o){let r=q(t);if(!r)return null;let s=t.ownerDocument.defaultView.getComputedStyle(t),i=T=>parseFloat(T)||0,a=r.left+i(s.paddingLeft)+i(s.borderLeftWidth),l=r.top+i(s.paddingTop)+i(s.borderTopWidth),d=r.right-r.left-i(s.paddingLeft)-i(s.paddingRight),h=r.bottom-r.top-i(s.paddingTop)-i(s.paddingBottom),m=i(s.columnGap),g=i(s.rowGap),f=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),y=jt(s.gridTemplateColumns,a,d,m,n.cols??12),S=jt(s.gridTemplateRows,l,h,g,f);for(let T=0;T<2;T++){let R=S[S.length-1][1];S.push([R+g,R+g+Ut])}let A=_e(e,n,o,{...r,bottom:Math.max(r.bottom,S[S.length-1][1])},Te(t));return A.base=r,A.pieces=Zt([...t.children],e).map(({id:T,rect:R})=>({id:T,rect:R})),A.xs=y,A.ys=S,A.cells=n.cells??[],je(A,n,2),A}function Le(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(s,i)=>[t+i*(r+o),t+i*(r+o)+r])}function Un(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=Le(t.rect.left,t.rect.right,e.cols,8),t.ys=Zn(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+Ut])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,je(t,e,2)}function Zn(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let a of t.pieces){let l=e.find(h=>h.id===a.id)?.cell;if(!l)continue;o[l.r]=Math.min(o[l.r]??1/0,a.rect.top);let d=l.r+l.h-1;r[d]=Math.max(r[d]??-1/0,a.rect.bottom)}let s=Le(t.rect.top,t.rect.bottom,n,6),i=[];for(let a=1;a<=n;a++){let l=i[a-2]?.[1]??t.rect.top-6,d=Math.max(o[a]??s[a-1][0],l+1),h=r[a]??(o[a+1]!==void 0?o[a+1]-6:s[a-1][1]);h<=d&&(h=d+8),i.push([d,h])}return i}function qn(t,e,n,o){let r=q(t);if(!r)return null;let s=t.hasAttribute("data-mw-canvas-pre"),i=t.ownerDocument.defaultView.getComputedStyle(t),a=T=>parseFloat(T)||0,l=r.left,d=r.right,h=r.top;if(s){l+=a(i.paddingLeft)+a(i.borderLeftWidth),d-=a(i.paddingRight)+a(i.borderRightWidth),h+=a(i.paddingTop)+a(i.borderTopWidth);let T=d-l;T>be&&(l+=(T-be)/2,d=l+be)}let m=n.cols??ne,g=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-h)/W)),y=(d-l)/m,S=_e(e,n,o,{left:l,top:h,right:d,bottom:h+f*W},Te(t));S.base={...S.rect};let A=()=>[...t.matches(`[${H}^="${e}/"]`)?[t]:[],...t.querySelectorAll(`[${H}^="${e}/"]`)];if(S.pieces=A().flatMap(T=>{let R=q(T);return R?[{id:T.getAttribute(H).slice(e.length+1),rect:R}]:[]}),S.xs=Array.from({length:m},(T,R)=>[l+R*y,l+(R+1)*y]),S.ys=Array.from({length:f+se},(T,R)=>[h+R*W,h+(R+1)*W]),S.spare=se,S.fineRows=!0,S.cells=n.cells??[],s){let T=new Map(A().map(M=>[M.getAttribute(H).slice(e.length+1),M.getAttribute("data-mw-kind")??""])),R=S.pieces.map(({id:M,rect:k})=>{let P=xe.includes(T.get(M)??""),I=Math.max(1,Math.min(m,P?Math.ceil((k.right-k.left+St)/y):Math.round((k.right-k.left)/y))),D=Math.max(1,Math.round((k.left-l)/y)+1),ae=Math.min(D,Math.max(1,m-Math.round((k.right-k.left)/y)+1)),B=Math.max(1,Math.min(I,m-ae+1)),X=Math.max(1,Math.round((k.top-h)/W)+1),Q=(k.bottom-k.top)/W;return{id:M,cell:{c:ae,w:B,r:X,h:Math.max(1,P?Math.ceil(Q-.05):Math.round(Q))}}});for(let M of A()){let k=M===t?null:M.parentElement?.closest(`[${H}^="${e}/"]`),P=R.find(D=>D.id===M.getAttribute(H).slice(e.length+1)),I=k&&R.find(D=>D.id===k.getAttribute(H).slice(e.length+1));P&&I&&(P.cell=Qn(P.cell,I.cell))}S.cells=[...R,...S.cells.filter(M=>!R.some(k=>k.id===M.id))],S.fine={rows:f,cells:R}}return S.rect={...S.rect,bottom:S.ys[S.ys.length-1][1]},S}function Qn(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function Ze(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let s=r.getAttribute("data-mw-canvas"),i=e.slots[s],a=i?.canvas&&qn(r,s,i,e);a&&n.push(a)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let s=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),i=s&&e.slots[s[1]];if(!s||!i)continue;let a=s[1],l=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&l.push(g);let d=Zt(l,a),h=Yn(d.map(g=>g.rect));if(!h)continue;let m=_e(a,i,e,h,Te(r));m.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),Un(m,i),n.push(m)}for(let r of t.querySelectorAll("[data-mw-grid]")){let s=r.getAttribute("data-mw-grid"),i=e.slots[s],a=i&&Ue(r,s,i,e);a&&n.push(a)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let s=r.getAttribute("data-mw-slot"),i=e.slots[s];if(!i)continue;let a=r.getBoundingClientRect();if(!a.left&&!a.top&&!a.width&&!a.height&&!r.offsetParent)continue;let l=r.parentElement;for(;l&&t.defaultView.getComputedStyle(l).display==="contents";)l=l.parentElement;let d=l?l.getBoundingClientRect().right-a.left:Ye.w,h=Math.max(Ye.w,Math.min(Ye.wMax,d)),m=_e(s,i,e,{left:a.left,top:a.top,right:a.left+h,bottom:a.top+Pt},Te(r));if(i.mode==="flow"&&!i.lined&&i.cols){m.xs=Le(m.rect.left,m.rect.right,i.cols,8),m.ys=[[m.rect.top,m.rect.bottom]],m.cells=[];let g=m.rect;je(m,i,0),m.rect=g}m.empty=!0,n.push(m)}return Jn(n.filter(r=>r.empty)),n}function Jn(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(a=>Math.abs(a.rect.left-n.rect.left)<1&&Math.abs(a.rect.top-n.rect.top)<1);if(o.forEach(a=>e.add(a)),o.length<2)continue;let{left:r,right:s}=n.rect,i=(s-r-4*(o.length-1))/o.length;o.forEach((a,l)=>{a.rect={...a.rect,left:r+l*(i+4),right:r+l*(i+4)+i},a.xs&&(a.xs=Le(a.rect.left,a.rect.right,a.xs.length,8))})}}var qt=["data-mw-piece","data-mw-el"];function eo(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function to(t,e,n,o){let r=0;for(let s of t.querySelectorAll(`[${e}]`)){if(s===o)return r;s.getAttribute(e)===n&&r++}return 0}function no(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!qt.some(a=>r.hasAttribute(a));)r=r.parentElement;if(!r||eo(e,r))continue;let s=qt.find(a=>r.hasAttribute(a)),i=r.getAttribute(s);return{value:`${s==="data-mw-piece"?"p":"e"}:${i}#${to(t,s,i,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function oo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function Qt(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",s=[...t.querySelectorAll(`[${r}]`)].filter(i=>i.getAttribute(r)===o[2])[Number(o[3])];if(s){let i=s.getBoundingClientRect().top-e.offset,a=oo(n,s);a?a.scrollTop+=i:n.scrollBy(0,i);return}}n.scrollTo(0,e.top)}function Jt(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(no(t)),100)},!0)}var me=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Pe=(t,e)=>me(t)===me(e);function en(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function tn(t,e,n){let o=t.children(e?t.parent(e):null).filter(s=>!t.locked(s));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(s=>Pe(s,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function qe(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:en(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?en(n,n.parent(o)):null};case"tab":return{selected:tn(n,o,1)};case"shiftTab":return{selected:tn(n,o,-1)};case"enter":return o?{selected:n.children(o).find(s=>!n.locked(s))??o}:{selected:null};case"redraw":return{selected:o}}}var Qe=-2,ro=1500,io=4;function so(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),s=n.mode==="edit",i=new Ae(o),a=!1,l=Wt(o),d=new ve({scene:()=>l.without(()=>Ze(o,n)),follow:(c,u,p)=>l.follow(c,u,p),unfollow:c=>l.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{i.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),a=!0,y&&(B(y,!1),y=null),i.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),Q())}}),h=()=>d.state==="dragging";d.listen(t),Yt(o,c=>r({t:"key",...c})),Ht(o,c=>r({t:"go",page:c}),(c,u)=>i.note(c,u));let m=Vt(o,n,i,h),g=null,f=null,y=null,S=dt(o,()=>f),A=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,R=c=>Ve(c,n.names),M=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],k=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&M(u)?.movable?u:null},P=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&M(u)?.movable===!1},I=(c,u)=>{let p=M(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},D=c=>{let u=k(c);if(!u)return null;let p=F(A(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,w=q(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...w?{self:[w]}:{}}}},ae=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=Kt(t,f);if(!u.length)return;let p=F(A(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function B(c,u=!0){let p=c?j(c):null,b=!Pe(p,g)||c!==f;g=p,f=c,i.toggleMenu(!1),Q(),u&&b&&ae()}function X(c){let u=qe({selected:g},c,S).selected;if(!u)return B(null);let p=ee(o,u),b=f?p.find(w=>w.contains(f)||f.contains(w)):void 0;B(b??de(t,p))}function Q(){if(h())return;let c=f&&f.isConnected?O(f):null;if(!f||!c){i.showSelection(null);return}let u=Z(f);if(u){let C=s&&!!n.page;i.showSelection(c,{name:he(u).replace(/^The /,""),chain:[],move:C,remove:C&&J(u),addBox:C,handles:C,edges:["e","w","s"],sizing:C,layers:!1,copy:!1,others:[],ref:me(g)});return}let p=A(f),b=p===f,w=b?null:k(f),x=!b&&P(f),v=ee(o,j(f)).filter(C=>C!==f).map(O).filter(C=>!!C),E=[];for(let C=U(f);C&&E.length<12;C=U(C))!ge(C)&&O(C)&&E.push(R(C));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!w&&_.push(`Moves the ${R(p)}`),v.length&&_.push(`Changes every one (${v.length+1})`),i.showSelection(c,{name:R(f),chain:E,move:s&&!x&&(w?!!D(f):!!p&&!!$e(p,c.left,c.top)),remove:s&&!x&&(!!w||!!p),handles:s&&b&&!!et(p,"se"),layers:s&&!w&&!!p&&(!!T(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:nn(p)}:{},copy:s&&!w&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:v,ref:me(g)})}let nn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=E=>["plate","namepanel"].includes(E.getAttribute("data-mw-kind")??""),w=E=>parseInt(t.getComputedStyle(E).zIndex,10)||0,x=c.getBoundingClientRect(),v=E=>p.hasAttribute("data-mw-canvas")?E.closest("[data-mw-canvas]")===p:E.parentElement===p;for(let E of p.querySelectorAll("[data-mw-piece]")){if(E===c||!v(E)||E.contains(c)||c.contains(E)||b(E)!==b(c))continue;let _=E.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let C=!!(c.compareDocumentPosition(E)&Node.DOCUMENT_POSITION_FOLLOWING);w(E)>w(c)||w(E)===w(c)&&C?u.up=!0:u.down=!0}return u},Je=(c,u,p)=>{let b=`${u.section}/${u.slot}`,w=T(c);return w?Ue(w,b,p,n):Ze(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(v=>v.id===u.id))??null},$e=(c,u,p)=>{let b=F(c.getAttribute("data-mw-piece")),w=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!w)return null;let x=c.getAttribute("data-mw-kind")??b.id,v=q(c),E={kind:"move",piece:b,node:c,info:{piece:b,component:w.component,kind:x,own:!ye.test(b.id),...w.pieceBlocks?.[b.id]?{block:w.pieceBlocks[b.id]}:{},...v?{self:[v]}:{}}};b.id.startsWith("el:")&&M(b.id.slice(3))&&(E.info.el=I(b.id.slice(3),w.template));let _=w.cells?.some($=>$.id===b.id)?Je(c,b,w):null,C=_?.cells?.find($=>$.id===b.id)?.cell;return C&&_?.xs&&_.ys&&(E.info.size={w:C.w,h:C.h},E.info.cells=fe(_.xs,_.ys,C),E.info.grab=[Math.max(0,Math.min(C.w-1,pe(_.xs,u)-C.c)),Math.max(0,Math.min(C.h-1,pe(_.ys,p)-C.r))]),E},et=(c,u)=>{let p=F(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],w=p&&b?.cells?.some(E=>E.id===p.id)?Je(c,p,b):null,x=w?.cells?.find(E=>E.id===p.id)?.cell;if(!w||!x||!w.xs||!w.ys)return null;let v={kind:"resize",piece:p,cell:x,edge:u,xs:w.xs,ys:w.ys,...w.fine?{fine:w.fine}:{}};return b?.canvas&&Object.assign(v,on(c,p.id,x,w.cells??[],w.xs,!!b.canvas.panels?.includes(p.id))),v},on=(c,u,p,b,w,x)=>{let v={},E=w.length?w[0][1]-w[0][0]:0,_=Gt(c);if(E>0&&_>0&&(v.least=Math.max(1,Math.ceil(_/E))),x){let C=b.filter($=>$.id!==u&&$.cell.c>=p.c&&$.cell.r>=p.r&&$.cell.c+$.cell.w<=p.c+p.w&&$.cell.r+$.cell.h<=p.r+p.h).map($=>$.cell);if(C.length){let $=Math.min(...C.map(z=>z.c)),ce=Math.min(...C.map(z=>z.r));v.hold={c:$,r:ce,w:Math.max(...C.map(z=>z.c+z.w))-$,h:Math.max(...C.map(z=>z.r+z.h))-ce}}}return v},tt=(c,u)=>{let p=Z(f);return!!p&&!!n.page&&Y(u,gt(o,p,n.page,n.nav??"bar"),c)},Y=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},nt=()=>{if(P(f))return;let c=Z(f);if(c){s&&J(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=k(f);if(s&&u&&A(f)!==f){r({t:"hideEl",el:u}),B(null,!1);return}let p=F(A(f)?.getAttribute("data-mw-piece")??null);!s||!p||(r({t:"remove",piece:p}),B(null,!1))};if(s){let{move:c,trash:u,handles:p}=i.tools;c.addEventListener("pointerdown",x=>{let v=A(f);x.button===0&&(P(f)||tt(c,x)||(f&&k(f)?Y(x,D(f),c):v&&Y(x,$e(v,x.clientX,x.clientY),c)))});for(let x of Re)p[x].addEventListener("pointerdown",v=>{let E=A(f),_=Z(f);v.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?Y(v,bt(o,_,x,n.page),p[x]):v.button===0&&E&&E===f&&Y(v,et(E,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",v=>d.lost(v.pointerId));u.addEventListener("click",()=>nt());let b=x=>{let v=Z(f);v&&n.page&&r({t:"page",edit:xt(n.page,v,x)})};i.tools.full.addEventListener("click",()=>b("full")),i.tools.alStart.addEventListener("click",()=>b("start")),i.tools.alCenter.addEventListener("click",()=>b("center")),i.tools.alEnd.addEventListener("click",()=>b("end")),i.tools.addBox.addEventListener("click",()=>{let x=Z(f),v=n.page,E=x&&v&&Object.keys(v.regions).find(_=>v.regions[_].includes(x));E&&r({t:"page",edit:{t:"addBox",region:E,index:v.regions[E].indexOf(x)+1}})});let w=x=>{let v=F(A(f)?.getAttribute("data-mw-piece")??null);v&&r({t:"layer",piece:v,to:x})};i.tools.copy.addEventListener("click",()=>ot()),i.tools.forward.addEventListener("click",()=>w("forward")),i.tools.backward.addEventListener("click",()=>w("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===i.host||d.state!=="idle")return;let v=Be(x.target);if(!v)return;let E=f&&(f===v||f.contains(v));if(E&&P(f))return;if(f===v&&tt(null,x)){y=null;return}if(E&&k(f)){y=null,Y(x,D(f),null);return}let _=E?A(f):null,C=_??A(v);C&&(y=_?null:C,Y(x,$e(C,x.clientX,x.clientY),null)||(y=null))},!0)}let Oe={x:0,y:0};o.addEventListener("pointerdown",c=>Oe={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===i.host){a=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,a){a=!1;return}if(Math.hypot(c.clientX-Oe.x,c.clientY-Oe.y)>io)return;let u=Be(c.target);if(!u)return X({t:"background"});let p=qe({selected:g},{t:"click",target:j(u)},S).selected,b=u;for(;b&&p&&!Pe(j(b),p);)b=U(b);B(p?b:null)},!0);let{name:rn,parent:sn,settings:an,menu:ln}=i.tools;rn.addEventListener("click",()=>i.toggleMenu()),sn.addEventListener("click",()=>X({t:"escape"})),an.addEventListener("click",()=>ae(!0)),ln.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=U(p),p&&!ge(p)&&O(p)&&b++;p&&B(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)X({t:"escape"});else if(u==="Tab"&&g)X({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)X({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&s)nt();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&s)ot();else if(u.startsWith("Arrow")&&g&&s)cn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function ot(){let c=F(A(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function cn(c,u){let p=A(f),b=F(p?.getAttribute("data-mw-piece")??null),w=b&&n.slots[`${b.section}/${b.slot}`],x=w?.cells?.find($=>$.id===b.id)?.cell;if(!b||!w||!x||!w.cols)return;let v=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,E=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let $=x.w+v,ce=x.h+E;$>=1&&ce>=1&&x.c+$-1<=w.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:$,h:ce});return}let _=x.c+v,C=x.r+E;_<1||C<1||_+x.w-1>w.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:C}}})}let Ie=0,rt=()=>{Ie||(Ie=t.requestAnimationFrame(()=>{Ie=0,d.state==="idle"&&Q()}))};t.addEventListener("scroll",rt,!0),t.addEventListener("resize",rt),o.addEventListener("pointermove",c=>m.hover(c.target,c.clientX,c.clientY),!0);let le=null,dn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=Tt(c.data,n.gen);if(u){if(u.t==="select")B(u.ref?de(t,ee(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")X({t:"escape"});else if(u.t==="find")r({t:"found",count:Bt(o,u.hex,u.kind)});else if(u.t==="armAdd")le=s?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")le=null,d.cancel();else if(d.state==="idle"&&le&&u.phase==="move"){let p=dn(le);p&&d.press(Qe,u.x,u.y,p,!0)}else u.phase==="move"?d.move(Qe,u.x,u.y):(le=null,d.release(Qe,u.x,u.y))}}),Jt(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,ro))])).then(()=>{if(Qt(o,n.scroll),n.selected){let c=de(t,ee(o,n.selected));c&&O(c)?B(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>ao(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),s)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Ft(c,u,xe);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function ao(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,s=n.top+n.height/2;if(r<0||s<0||r>t.innerWidth||s>t.innerHeight)return!0;let i=t.document.elementFromPoint(r,s);return!!i&&(i===e||e.contains(i)||i.closest("mw-overlay")!==null)}so(window);})();\n'),m),Na(),t.textContent=""}catch(o){console.error(o),kg("The preview didn't load. Please refresh the page and try again.")}yg?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===G.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(!G.extra&&o.dataset.themePick===G.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===G.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===G.width))}var wg={desktop:1280,tablet:768,phone:375};function Na(){let e=fe("pv-fit"),t=fe("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),s=G.width==="desktop"?Math.max(r,wg.desktop):wg[G.width],a=r<s,i=a&&!G.zoom?r/s:1,l=Math.round(innerHeight*(Ba.matches?.42:.8));for(let c of sn.all())c.style.width=`${s}px`,c.style.height=`${Math.round(l/i)}px`,c.style.transform=i<1?`scale(${i})`:"";e.style.width=`${Math.min(r,s*i)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",a&&G.zoom),t.hidden=!a,t.setAttribute("aria-pressed",String(G.zoom)),t.textContent=G.zoom?"Fit to screen":"Zoom in"}var vg,Gw=()=>{clearTimeout(vg),vg=setTimeout(()=>{Wo()},180)};async function Zw(){let[e,t,o,n]=await Promise.all([$n("specs.json"),$n("parts.json"),$n("fonts.json"),$n("library.json")]);Rt=n,Vr=e,sn=new Pa(fe("pv-fit"),fe("pv-frame"),Ow,fg);let r=fe("pv-spec");for(let b of e)r.append(Object.assign(document.createElement("option"),{value:b.id,textContent:b.name}));e.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(fe("pv-base"),{hidden:!1,textContent:e[0].name})),G.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(G.theme="dark");let s=Dm(fe("pv-tune"),{parts:t,lib:Rt,dispatch(b){Go=null;let g=fo().dispatch(b);return g.ok&&g.notes.length&&Tt(g.notes.join(". ")+"."),g},fonts:o.groups,spec:Uo,theme:()=>{let b=Uo().tokens.themes;return b[G.theme]||(G.theme=b.light?"light":"dark"),G.theme},extra:()=>G.extra,viewExtra(b){G.extra=b,s.redraw(),Wo()},change(b,g){Go=null,fo().look("panel",b),g?s.redraw():s.refresh(),Gw()},fieldRoles:()=>Jc,picked:()=>G.selected,splitParts:b=>_w(b).map(g=>Zt[g]),splitPiece:b=>{let g=Eg(b);if(!g)return;jr();let k=fo().dispatch({t:"split",piece:g});k.ok||(Tt(k.reason),s.redraw())},selectPiece(b){sn.post({t:"select",ref:{piece:b}})},pick(b){if(!b){jr(),sn.post({t:"select",ref:null}),s.redraw();return}let g=G.selected;if(g?.address===b){s.redraw();return}let k=g?g.parents.findIndex(O=>O.address===b):-1;g&&k>=0?G.selected={address:b,name:g.parents[k].name,parents:g.parents.slice(k+1),now:{...g.now,padX:0,padY:0,radius:0,color:"",background:""},seen:g.parents[k].seen,phone:g.phone}:G.selected={address:b,name:Lg(b),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:G.width==="phone"},G.selectedRef={address:b},sn.post({t:"select",ref:{address:b}}),s.redraw()},showColor(b,g){Go={hex:b,kind:g,pages:["index","topic","profile","forum","members"].filter(k=>k!==G.page)},fg()},showPage(b){G.page!==b&&(G.page=b,G.scroll=null,Wo())},reset(){Wc()}});Ha=()=>s.redraw(),yg=new Ia(fe("pv-add"),fe("pv-drawer"),{spec:Uo,lib:()=>Rt,page:()=>G.page,phone:()=>G.width==="phone"||Ba.matches,stage:()=>sn,componentName:(b,g)=>b==="wrapper"?"Header and menu":$g[b.split(":")[1]??""]??Oc[g],arm:(b,g)=>Hr=b?{entry:b,...g?{block:g}:{}}:null}),Wc=()=>{let b=Re.spec??(Vr.find(g=>g.id===G.spec)??Vr[0]).spec;fo().load(b),za()},fe("pv-back").addEventListener("click",()=>Wc()),addEventListener("keydown",b=>{b.key==="Escape"&&G.selected&&!b.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&sn.post({t:"step",key:"Escape"})});let a=()=>s.redraw();Re.member=await ng();let i=new URLSearchParams(location.search).get("skin"),l=cg();if(Re.member){await Kc().catch(()=>{});let b=i??l?.savedId;if(b&&Re.list.some(g=>g.id===b)){await ug(b,a);let g=l&&l.savedId===b?Zc(l.spec):null;l&&g&&(fo().load(g),fe("pv-name").value=l.name,Tt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!Re.id&&l&&!l.savedId&&Vr.some(b=>b.id===l.base)?Zc(l.spec):null;l&&c&&(G.spec=l.base,r.value=l.base,fo().load(c,!0),fe("pv-name").value=l.name,Tt(Re.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Da(),fe("pv-name").addEventListener("input",Xc),fe("pv-save").addEventListener("click",()=>{hg(!1)}),fe("pv-save-new").addEventListener("click",()=>{hg(!0)}),fe("pv-saved").addEventListener("change",b=>{let g=b.target.value;g&&ug(g,a)}),fe("pv-delete").addEventListener("click",async()=>{let b=fe("pv-name").value||"this skin";if(!(!Re.id||!confirm(`Delete ${b}? This can't be undone.`))){try{await ag(Re.id),Re.id="",Re.spec=null,history.replaceState(null,"",location.pathname),await Kc(),Xc(),Tt(`Deleted ${b}. What's on screen stays until you leave or press Undo all changes.`)}catch(g){Tt(g.message)}Da()}}),fe("pv-zoom").addEventListener("click",()=>{G.zoom=!G.zoom,Na()}),new ResizeObserver(()=>Na()).observe(fe("pv-fit").parentElement);let p=()=>Na();Ba.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=fe("pv-a11y-btn"),f=fe("pv-a11y-menu");for(let b of f.querySelectorAll("input[data-a11y]")){let g=b.dataset.a11y;b.checked=!!u[g],document.body.classList.toggle(`pv-${g}`,b.checked),b.addEventListener("change",()=>{u[g]=b.checked,document.body.classList.toggle(`pv-${g}`,b.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let m=b=>{f.hidden=!b,h.setAttribute("aria-expanded",String(b))};h.addEventListener("click",()=>{m(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",b=>{b.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",b=>{!f.hidden&&!b.target.closest?.(".pv-a11y")&&m(!1)});let w="musewith-preview-tips";try{fe("pv-tips").hidden=localStorage.getItem(w)==="seen"}catch{fe("pv-tips").hidden=!1}fe("pv-tips-ok").addEventListener("click",()=>{fe("pv-tips").hidden=!0;try{localStorage.setItem(w,"seen")}catch{}});let v=b=>b?fo().undo():fo().redo();fe("pv-undo").addEventListener("click",()=>v(!0)),fe("pv-redo").addEventListener("click",()=>v(!1));let x=b=>{if(!(b.ctrlKey||b.metaKey))return!1;let g=b.key.toLowerCase();if(g==="z")v(!b.shiftKey);else if(g==="y")v(!1);else return!1;return!0};addEventListener("keydown",b=>{let g=b.target;g&&(g.closest("input, textarea, [contenteditable]")||g.tagName==="WA-INPUT")||x(b)&&b.preventDefault()}),xg=x,Qc(),Sg=()=>{if(s.redraw(),fe("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let b=document.querySelector(".tune-inspect h3");b&&(b.tabIndex=-1,b.focus())}},r.addEventListener("change",()=>{G.spec=r.value,G.scroll=null,s.redraw(),Wo()}),document.addEventListener("click",b=>{let g=b.target.closest(".pv-tools button, .pv-framebar button");if(g){if(g.dataset.page)G.page=g.dataset.page,G.scroll=null;else if(g.dataset.themePick)G.theme=g.dataset.themePick,G.extra=null;else if(g.dataset.viewer)G.viewer=g.dataset.viewer;else if(g.dataset.width)G.width=g.dataset.width,G.zoom=!1;else return;s.redraw(),Wo()}}),await Wo(),s.redraw()}Zw().catch(e=>{console.error(e),kg("The builder didn't load. Please refresh the page and try again.")});})();
