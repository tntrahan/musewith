"use strict";(()=>{var un=["top","under","left","right","bottom"],mr=["header","navigation","crumbs"],dl=/^box:c([1-9]\d?)$/;var fr=e=>dl.test(e),pl=e=>mr.includes(e)||fr(e),fo=e=>`box-${e.slice(4)}`,ll=e=>`mw-c-${e.replace(":","-")}`;var Md=e=>e&&"side"in e?"side":"bar",ks={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},cl={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},hr=e=>fr(e)?"Your box":cl[e],Bo=e=>e?un.flatMap(t=>e.regions[t].filter(fr)):[];function Td(e){let t=new Set(Bo(e));if(t.size>=8)return null;for(let n=1;;n++)if(!t.has(`box:c${n}`))return`box:c${n}`}function ul(e,t){return fr(e)?[...un]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function gi(e,t){let n={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(n.top=["header"],n[t.side==="right"?"right":"left"]=["navigation"]):n.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:n}}function gr(e,t){let n=[];for(let r of mr){let i=un.filter(l=>e.regions[l].includes(r));i.length!==1?n.push(`${cl[r]} must sit in exactly one region`):ul(r,t).includes(i[0])||n.push(`${cl[r]} can't go in ${ks[i[0]]}`)}let o=un.flatMap(r=>e.regions[r]);for(let r of o)pl(r)||n.push(`There is no container "${r}"`);let s=o.filter(fr);new Set(s).size!==s.length&&n.push("A box shows twice"),s.length>8&&n.push("At most 8 boxes");for(let r of un)new Set(e.regions[r]).size!==e.regions[r].length&&n.push(`A container shows twice in ${ks[r]}`);for(let[r,i]of Object.entries(e.sizes??{}))o.includes(r)||n.push(`Sizes for "${r}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&n.push(`${hr(r)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&n.push(`${hr(r)}: height runs 0 to 800 px`);for(let r of["left","right"]){let i=e.sideWidth?.[r];i!==void 0&&(i<140||i>480)&&n.push(`The ${r} side runs 140 to 480 px wide`)}return n}function Od(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),Bo(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[n,o]of Object.entries(e.sizes??{})){let s=[];o.width==="full"?s.push("width: 100%","max-width: none"):o.width&&s.push("width: 100%",`max-width: min(100%, ${o.width.px}px)`,"box-sizing: border-box"),o.align&&s.push(`margin-left: ${o.align==="start"?"0":"auto"}`,`margin-right: ${o.align==="end"?"0":"auto"}`),o.minHeight&&s.push(`min-height: ${o.minHeight}px`),s.length&&t.push(`.${ll(n)} { ${s.map(r=>`${r} !important`).join("; ")}; }`)}for(let n of["left","right"]){let o=e.sideWidth?.[n];o&&t.push(`@media (min-width: 601px) { .mwz-${n} { width: ${o}px; } .mw-navigation-side-${n} { --sidebar-width: ${o}px; --rail-width: ${o}px; } }`)}return t.join(`
`)}function br(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(n,o,s="")=>/\sclass=(["'])/.test(s)?`<${o}${s.replace(/\sclass=(["'])/,(r,i)=>` class=${i}${ll(t)} `)}>`:`<${o} class="${ll(t)}"${s}>`)}function Rd(e){return Bo(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${fo(t)}}}</div><!--/mw-box-->`).join("")}var _d=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,bi={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var Je=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Pd={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Id={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},zd={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},wi=["topLeft","topRight","bottomRight","bottomLeft"],Fd={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Nd=120,Bd=["boxed","wide","full"],Dd={boxed:"Boxed",wide:"Wide",full:"Full screen"},hl={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},Hd=["jcink","larger","largest"],Vd={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},jd={larger:12,largest:14},Wd={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},Ud={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},Gd={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},Zd={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Kd={top:"Top",center:"Center",bottom:"Bottom"};var Xd={both:"Icons and words",icons:"Icons only"},qd={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},ml=[14,32];var fl=3,Yd=24;function Jd(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Do={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},vi=Object.keys(Do),gl={words:"Words",emoji:"Emoji",both:"Emoji and words"},Qd=30;function yi(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var Jt={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",ornline:"Ornament line",orncenter:"Ornament centerpiece",ornmark:"Ornament mark",orncorner:"Ornament corner",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Ho={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},wr={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line"},Vo={ornline:"orn-line",orncenter:"orn-center",ornmark:"orn-mark",orncorner:"orn-corner"},go=["botanical","celestial","deco","minimal"],xi={botanical:"Botanical",celestial:"Celestial",deco:"Art Deco",minimal:"Minimal line"},ki=999999,ep={divider:"hd-divider"},vn=["fact","link","text"],tp={pill:"Pill",box:"Box",line:"Plain line"},np={pill:"Pill",button:"Button",text:"Plain text link"},g0=40,op=999;function Ss(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var Si=400;function Cs(e){return e.trim().length>0&&e.length<=Si&&!/[<>]/.test(e)}function yn(e){return e.trim().length>0&&e.length<=g0&&!/[<>]/.test(e)}var Ft=24,sp=5;var rp=["blur","field","image","color","gradient","group"],ip={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},ap={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},lp={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},cp=["image","color","gradient"],eo=24,hn=10,dp=99,Ge=400,bl=8,Es=64,b0=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed","navigation.sidebar","navigation.rail"],Ci=(e,t)=>e==="header"||e==="navigation"&&b0.includes(t),Ei={post:"Post text and signature",miniprofile:"Mini profile",boardmenu:"Board menu",moremenu:"More menu",tabs:"Tabs",closebutton:"Close button",guestbuttons:"Guest buttons",switchspot:"Account switcher",statsspot:"Stats"},Nt=48,bo=bl,vr=Ge,$s=60,yr=1280;var w0=280,pp=e=>e===Nt?yr:w0,up=-1,hp=6,$i=400,xn=["start","center","end"];var wl=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var Ls={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},mp={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},fp={left:"Left",center:"Center",right:"Right",justify:"Both edges"},vl={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},gp={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},bp=4,wp={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},vp={bottom:"Bottom",top:"Top",both:"Top and bottom"},yl=[4,48],yp={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var xr=[12,120],xp={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},to=[24,1200],kp={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},xl=80,Sp=20,Cp=4,Ep=3,$p=80,kr=2e3,Lp={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Ap={none:"Once",both:"Tiled",x:"Across",y:"Down"},Mp={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function kl(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var Sl=200;var jo={cols:12,gapX:8,gapY:6,place:{}};function Ai(e){return e.fine?{gapY:0,rowMin:bl,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var Li=(e,t,n,o)=>{let s=Math.round(Number(e));return Number.isFinite(s)?Math.max(t,Math.min(n,s)):o},Tp=e=>xn.includes(e)?e:void 0;function Mi(e,t){if(!e)return null;let n=Li(e.c,1,t,0);if(!n)return null;let o={c:n,w:Li(e.w,1,t-n+1,1),r:Li(e.r,1,Ge,1),h:Li(e.h,1,Ge,1)},s=Tp(e.x),r=Tp(e.y);return s&&(o.x=s),r&&(o.y=r),o}var Wo=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Sr=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Uo(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var Rp=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function _p(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(n=>n.phone&&!n.hidden))}var Op=(e,t,n)=>e&&t?`${e}${n}${t}`:e||t;function Ti(e){let t=Uo(e.phone);if(!e.cell)return t;let n=x0(e.cell,e.layer);return{attrs:Op(n.attrs,t.attrs," "),style:Op(n.style,t.style,";")}}function Oi(e,t,n=!1){let o=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${y0(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${n?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${o}">`}var v0=40;function y0(e){if(e.fill||e.fine)return"";let t=Sr(e.cells),n=new Set;for(let r of e.cells)for(let i=r.r;i<r.r+r.h;i++)n.add(i);let o=[],s=!1;for(let r=1;r<=t;r++)n.has(r)?o.push("minmax(var(--mw-rmin, 0px), auto)"):(o.push(`${Math.max(v0,e.rowMin)}px`),s=!0);return s?`;--mw-trows:${o.join(" ")}`:""}function x0(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Cl(e,t,n=12){let o={};if(t==="column")e.forEach((r,i)=>o[r]={c:1,w:n,r:i+1,h:1});else for(let r=0,i=1;r<e.length;r+=n,i++){let l=e.slice(r,r+n),a=Math.floor(n/l.length),c=1;l.forEach((d,p)=>{let u=p===l.length-1?n-c+1:a;o[d]={c,w:u,r:i,h:1},c+=u})}let s=Object.values(o).reduce((r,i)=>Math.max(r,i.r+i.h-1),1);return{cols:n,rows:s,cells:o}}function Ri(e,t,n,o=[]){let s=e[t];return s?s.fits.includes(n):o.includes(n)}var gt="main",Pp=e=>`${e}/${gt}`;var As=e=>!!e&&/^(?:main|top|c[123]|bottom|mini)$/.test(e);var El=(e,t)=>!t||!e.who||e.who===t,no=(e,t)=>!e.who||!t.who||e.who===t.who,tt=e=>e.cols??Nt,Go={myavatar:{w:2,ratio:1}},$l=["plate","namepanel","blocks"],k0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,xe=e=>$l.includes(k0(e));var Ip=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],Dt=e=>e.layer??(xe(e)?up:0);function Ct(e,t=Nt){let n=Math.max(1,Math.min(t,Math.round(e.w))),o=Math.max(1,Math.min(vr,Math.round(e.h))),s=Math.max(0,Math.min(t-n,Math.round(e.x))),r=Math.max(0,Math.min(vr-o,Math.round(e.y)));return{x:s,y:r,w:n,h:o}}var zp=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,Ll=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Bt=e=>e.y+e.h;function wo(e,t){let n=e.pieces.find(o=>o.id===t);return!n||!xe(n)?[]:e.pieces.filter(o=>o.id!==t&&!o.hidden&&Ll(o.frame,n.frame)).map(o=>o.id)}function Al(e,t,n){let o=e.find(d=>d.id===t);if(!o)return e;let s=Bt(o.frame)-Bt(n);if(s<=0)return e;let r=e.map(d=>({...d,frame:{...d.frame}})),i=new Map(e.map(d=>[d.id,d.frame])),l=new Set([t]),a=[{...n,x:o.frame.x,w:o.frame.w}],c=d=>{l.add(d.id),a.push(i.get(d.id)),d.frame.y+=s};for(;a.length;){let d=a.shift();for(let p of r){if(l.has(p.id)||p.hidden||!no(p,o))continue;let u=i.get(p.id);if(!(u.y<Bt(d)||!zp(u,d))&&(c(p),xe(p)))for(let h of wo({pieces:e},p.id)){let f=r.find(m=>m.id===h);l.has(h)||c(f)}}}return r}function Fp(e,t){let n=e.map(i=>({...i,frame:{...i.frame}})),o=new Set(n.filter(xe).flatMap(i=>[i.id,...wo({pieces:n},i.id)])),s=(i,l)=>n.some(a=>a!==l&&!a.hidden&&no(a,l)&&a.frame.x<i.x+i.w&&i.x<a.frame.x+a.frame.w&&a.frame.y<i.y+i.h&&i.y<a.frame.y+a.frame.h),r=n.filter(i=>!i.hidden&&!o.has(i.id)&&no(i,t)&&i.frame.y>=Bt(t.frame)&&zp(i.frame,t.frame)).sort((i,l)=>i.frame.y-l.frame.y||i.frame.x-l.frame.x);for(let i of r){let l=0;for(let a=1;a<=t.frame.h&&i.frame.y-a>=0&&!s({...i.frame,y:i.frame.y-a},i);a++)l=a;i.frame.y-=l}return n}function Np(e){return e.map((t,n)=>({p:t,i:n})).sort((t,n)=>Dt(t.p)-Dt(n.p)||Number(xe(n.p))-Number(xe(t.p))||t.i-n.i).map(t=>t.p)}function Rn(e){let t=e.pieces.filter(a=>!a.hidden),n=(a,c)=>a.frame.y-c.frame.y||a.frame.x-c.frame.x,o=new Map,s=t.filter(xe).sort((a,c)=>c.frame.w*c.frame.h-a.frame.w*a.frame.h);for(let a of s)for(let c of wo(e,a.id))o.set(c,a.id);let r=[],i=a=>{r.push(a.id);for(let c of t.filter(d=>o.get(d.id)===a.id).sort(n))i(c)};for(let a of t.filter(c=>!o.has(c.id)).sort(n))i(a);let l=new Map(t.map(a=>[a.id,a.phone?.order]));return[...l.values()].some(a=>a!==void 0)?r.map((a,c)=>({id:a,k:l.get(a)??c,i:c})).sort((a,c)=>a.k-c.k||a.i-c.i).map(a=>a.id):r}function Cr(e,t){let n=Math.max(0,...e.pieces.filter(o=>!o.hidden&&El(o,t)).map(o=>Bt(o.frame)));return Math.max(n,e.height??0)}function Er(e,t){return xe(e)?Math.max(-hn,Math.min(-1,t)):Math.max(0,Math.min(hn,t))}var Ms=Nt;var on=["c1","c2","c3"],Ht=["top","c1","c2","c3","bottom","mini"],Pn={top:"Top bar",c1:"First column",c2:"Second column",c3:"Third column",bottom:"Bottom bar",mini:"Mini profile"},Bp=12,In=(e,t)=>t==="mini"?"mini_profile":e,vo=(e,t)=>e==="mini"==(t==="mini"),_n=8,Ml={postRow:"post_row",profile:"profile",index:"forum_row",topicList:"topic_row",memberList:"memberlist_row",boardStats:"board_stats"},S0=["postRow.foundation","postRow.side","postRow.top","postRow.editorial","profile.single","profile.split","index.foundation","index.cards","index.contents","index.feature","index.grid","index.rows","topicList.cards","topicList.compact","topicList.foundation","topicList.timeline","memberList.foundation","memberList.playbill","memberList.portraits","boardStats.gazette","boardStats.medallions","boardStats.strip","boardStats.widget","boardStats.foundation"],Ts=e=>S0.includes(e),Dp=e=>Ht.includes(e),Hp=(e,t)=>`${e}/${t}`,C0=["post","miniprofile","fields","about","history","writer","oocnotes","accountfacts","description","subforums","onlinelist","onlinetoday","birthdays"],E0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,zn=e=>C0.includes(E0(e));function Fn(e,t){return Ht.filter(n=>!!e?.[Hp(t,n)])}function _i(e,t){return on.flatMap(n=>{let o=e?.[Hp(t,n)];return o?[tt(o)]:[]})}function Tl(e,t,n){if(t<0||t>=e.length-1)return e;let o=e[t],s=e[t+1],r=Math.max(_n-o,Math.min(s-_n,Math.round(n))),i=[...e];return i[t]=o+r,i[t+1]=s-r,i}function Vp(e,t){return{...e,cols:t,pieces:e.pieces.map(n=>({...n,frame:Ct(n.frame,t)}))}}var $0=e=>[e.y,Bt(e)-1];function Ol(e,t,n,o=!1){let s={...n},r=!1,i=e.pieces.find(l=>l.id===t);for(let l=0;l<20;l++){let a=e.pieces.find(c=>{if(c.id===t||c.hidden||!zn(c)||i&&!no(i,c))return!1;let d=s.x<c.frame.x+c.frame.w&&c.frame.x<s.x+s.w,[p,u]=$0(c.frame);return s.y<=u&&p<Bt(s)&&(d||o)});if(!a)break;s={...s,y:Bt(a.frame)},r=!0}return{frame:s,moved:r}}function jp(e,t,n){let o=new Set(e.pieces.filter(l=>!l.hidden&&zn(l)).map(l=>Bt(l.frame)));if(!o.size)return;let s=[],r=0,i=()=>{r&&s.push(r===1?`${n}px`:`repeat(${r}, ${n}px)`),r=0};for(let l=1;l<=t;l++)o.has(l)?(i(),s.push(`minmax(${n}px, auto)`)):r++;return i(),s.join(" ")}var Pi=/^[a-z][a-z0-9-]{0,31}$/,Rs=/^c\d+$/,L0=19,kn=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,A0=e=>kn.exec(e)?.[1]??e,Ii=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Se=e=>e.startsWith("el:")&&Ii.test(e.slice(3)),Zo="el",Vt=(e,t)=>`slot:${e}/${t}`;var Nn=e=>e.pieces.filter(t=>!t.hidden),Sn=e=>e.pieces.filter(t=>t.hidden),M0=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:Nn(e)}:e,ct=e=>typeof e=="string"?e:e.kind,Ve=e=>typeof e=="string",T0=e=>vn.includes(e),mn=(e,t)=>t.block??e.blocks[ct(t.entry)];function Lr(e,t,n){let o=ct(n.entry),s=mn(t,n);if(!s)return`does not take "${o}"`;if(!e.scope)return t.kinds.includes(o)&&!n.block?null:`does not take "${o}"`;let r=e.scope[s];return r?r.kind!==o?`block "${s}" is not a ${o}`:Ri(e.scope,s,t.template)?null:`"${o}" cannot go in ${t.template}`:`has no block "${s}"`}function Bn(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var yo=(e,t)=>e.r-t.r||e.c-t.c,O0=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Os(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function zi(e,t,n,o=s=>s.cell){let s=[],r=[];e.forEach((i,l)=>{let a=o(i,l),c=Mi(a!==void 0?a:n[ct(i.entry)],t);c&&!s.some(d=>Wo(d.cell,c))?s.push({...i,cell:c}):r.push(i)});for(let i of r){let l=O0(s.map(a=>a.cell))+1;l>Ge||s.push({...i,cell:{c:1,w:t,r:l,h:1}})}return s.sort((i,l)=>yo(i.cell,l.cell))}function Ar(e,t){let n=Nn(e).map(({cell:p,layer:u,...h})=>h),o=Sn(e).map(({cell:p,layer:u,...h})=>h);if(t.grid)return{pieces:[...zi(n,t.grid.cols,t.grid.place,()=>{}),...o],grid:Os(t.grid)};let s=t.layout??Cl(t.default,t.axis),r=n.filter(p=>Ve(p.entry)).map(p=>p.id),i=t.default.filter(p=>r.includes(p)),a=r.every((p,u)=>p===i[u]&&s.cells[p])?s:Cl(n.map(p=>p.id),t.axis,s.cols),c=n.reduce((p,u)=>a.cells[u.id]?Math.max(p,a.cells[u.id].r+a.cells[u.id].h-1):p,0),d=n.map(p=>({...p,cell:{...a.cells[p.id]??{c:1,w:s.cols,r:++c,h:1}}}));return d.sort((p,u)=>yo(p.cell,u.cell)),{pieces:[...d,...o],grid:{...Os(jo),cols:s.cols}}}function Dn(e){let t=e.default.map(n=>({id:n,entry:n}));return e.grid?{pieces:zi(t,e.grid.cols,e.grid.place,()=>{}),grid:Os(e.grid)}:{pieces:t}}function sn(e,t,n,o){let s=e.parts[t];return(s&&e.layout?.boxes[Vt(s.part,o)])??Dn(n)}function R0(e,t){let n=e.parts[t],o={};if(!n)return o;let s=`slot:${n.part}/`;for(let[r,i]of Object.entries(e.layout?.boxes??{}))r.startsWith(s)&&(o[r.slice(s.length)]=i);return o}function _s(e,t){let n=e.parts[t],o=Object.fromEntries(Object.entries(R0(e,t)).map(([a,c])=>[a,M0(c)])),s=e.layout?.canvases?.[`${n.part}/main`],r=Object.keys(o).length?{...n,slots:o}:n,i=Object.fromEntries(Ht.flatMap(a=>{let c=e.layout?.canvases?.[`${n.part}/${a}`];return c?[[a,c]]:[]})),l=Object.keys(i).length?{...r,zones:i}:r;return s?{...l,canvas:s}:l}function $r(e,t,n){if(n){e.layout??={boxes:{}},e.layout.boxes[t]=n;return}e.layout&&(delete e.layout.boxes[t],Fi(e.layout)&&delete e.layout)}var Fi=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function Ni(e){let t=new Set(Object.values(e.parts).map(s=>s?.part)),n=s=>{let r=/^([\w-]+\.[\w-]+)\//.exec(s)?.[1];return!!r&&!t.has(r)};for(let s of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(s);if(r&&!t.has(r[1])||s.startsWith("el:")&&n(s.slice(3))){$r(e,s,null);continue}let i=e.layout.boxes[s];i.pieces.some(l=>Se(l.id)&&n(l.id.slice(3)))&&$r(e,s,{...i,pieces:i.pieces.filter(l=>!(Se(l.id)&&n(l.id.slice(3))))})}let o=e.layout?.canvases;if(o){for(let s of Object.keys(o))t.has(s.slice(0,s.lastIndexOf("/")))||delete o[s];Object.keys(o).length||delete e.layout.canvases,Fi(e.layout)&&delete e.layout}}function fn(e,t){let n=Bo(e.layout?.page),o=e.parts.header?.part,s=o?t.parts[o]:void 0;if(!n.length||!o||!s||n.every(i=>s.slots[fo(i)]))return t;let r={...s.slots};for(let i of n)r[fo(i)]={...bi,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[o]:{...s,slots:r}}}}function jt(e,t){let n=fn(e,t),o=new Map;for(let s of Je){let r=e.parts[s],i=r&&n.parts[r.part];if(!(!r||!i))for(let[l,a]of Object.entries(i.slots)){let c=Bn(s,a.template),d=o.get(c)??[];d.push({section:s,slot:l,def:a,arrangement:sn(e,s,a,l)}),o.set(c,d)}}return o}function _0(e){let t=new Map;for(let n of e)for(let o of n.def.default)t.set(o,(t.get(o)??0)+1);return t}function Bi(e){let t=0;for(let n of e){let o=/^c(\d+)$/.exec(n.id);o&&(t=Math.max(t,Number(o[1])))}return`c${t+1}`}function Di(e,t){let n=new Set(e.map(o=>o.id));if(!n.has(t))return t;for(let o=2;o<=L0;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return null}var Ps=e=>e.flatMap(t=>t.arrangement.pieces),P0=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Hi=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function I0(e,t,n){let o=n.split("@")[0],s=o.replace(/~\d{1,2}$/,""),r=/~(\d{1,2})$/.exec(o)?.[1];for(let[,i]of jt(e,t))for(let{def:l,arrangement:a}of i)for(let c of a.pieces)if(mn(l,c)===s&&(r?c.id.endsWith(`~${r}`):!kn.test(c.id)))return l.template;return null}function Mr(e,t,n,o,s,r){let i=Hi(t,n);if(!i)return`has no element ${n}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(r.template))return`cannot go in ${r.template}`;let l=i.home??I0(e,t,n);return l&&!P0(l).includes(r.template)?`stays in ${l}`:i.inner?.includes(`${o}/${s}`)||i.home===null&&i.inner?.includes(s)?"cannot move inside itself":i.stay&&!i.stay.includes(`${o}/${s}`)?"is read by a script where it is":null}function Tr(e,t){for(let[n,o]of Object.entries(e.layout?.boxes??{})){let s=o.pieces.find(r=>r.id===`el:${t}`);if(s)return{key:n,piece:s}}return null}function Vi(e,t,n){let o=fn(e,t),s=[],r=new Map;for(let a of Je){let c=e.parts[a];if(!c)continue;let d=o.parts[c.part];if(!d){s.push(`${a}: unknown part ${c.part}`);continue}d.section!==a&&s.push(`${a}: ${c.part} is a ${d.section} part`),r.set(c.part,a)}for(let a of Object.keys(e.layout?.boxes??{})){if(a.startsWith("el:")){Se(a)||s.push(`unknown box "${a}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(a);c?r.has(c[1])?o.parts[c[1]]?.slots[c[2]]||s.push(`${c[1]} has no slot "${c[2]}"`):s.push(`box "${a}": ${c[1]} is not picked`):s.push(`unknown box "${a}"`)}for(let[a,c]of jt(e,o)){if(n&&!n.has(a))continue;let{kept:d}=Rl(e,c);s.push(...z0(a,d,o,c))}let i=new Set;for(let[a,c]of Object.entries(e.layout?.boxes??{})){let d=/^slot:([^/]+)\/([\w-]+)$/.exec(a);for(let p of c.pieces){if(!Se(p.id))continue;i.has(p.id)&&s.push(`"${p.id}" sits in two boxes`),i.add(p.id);let u=d?o.parts[d[1]]?.slots[d[2]]:void 0;if(d&&u&&o.elements){let h=Mr(e,o,p.id.slice(3),d[1],d[2],u);h&&s.push(`${a}: ${p.id} ${h}`)}!d&&!p.hidden&&s.push(`${a}: elements only rest hidden here`)}}for(let[a,c]of Object.entries(e.layout?.canvases??{}))for(let d of c.pieces)Se(d.id)&&(i.has(d.id)&&s.push(`"${d.id}" sits in two boxes`),i.add(d.id),o.elements&&!o.elements[d.id.slice(3).replace(/~\d{1,2}@/,"@")]&&s.push(`canvas ${a}: ${d.id} is no element`));let l=e.layout?.page;return l&&s.push(...gr(l,Ko(e,o))),s}function Ko(e,t){let n=e.parts.navigation;return n&&t.parts[n.part]?.options?.includes("side")?"side":"bar"}function Wp(e,t){let n=e.layout?.page;if(!n||!gr(n,Ko(e,t)).length)return;let o=e.parts.navigation?.modifiers??{};n.regions=gi(Ko(e,t),{place:o.place,side:o.side}).regions}function Rl(e,t){let n=l=>e.layout?.canvases?.[`${e.parts[l]?.part}/main`],o=l=>Ht.flatMap(a=>e.layout?.canvases?.[`${e.parts[l]?.part}/${a}`]??[]),s=l=>!!Ml[l.section]&&Ht.some(a=>!!e.layout?.canvases?.[`${e.parts[l.section]?.part}/${a}`]&&In(Ml[l.section],a)===l.def.template),r=l=>s(l)||!!n(l.section)&&l.def.template==="wrapper"&&!/^box-/.test(l.slot)&&!l.def.list,i=[...new Set(t.filter(r).map(l=>l.section))];return{kept:t.filter(l=>!r(l)),drawn:i.flatMap(l=>[...n(l)?.pieces??[],...o(l).flatMap(a=>a.pieces)].map(a=>a.id))}}function z0(e,t,n,o=t){let s=[],r=_0(o),i=new Map,l=new Set;for(let{section:a,slot:c,def:d,arrangement:p}of t){let u=`${a}/${c}`,h=p.pieces;h.length>Ft&&s.push(`${u}: more than ${Ft} pieces`);let f=new Set;for(let m of h){let g=ct(m.entry);if(Se(m.id)||g===Zo){(!Se(m.id)||g!==Zo)&&s.push(`${u}: element piece "${m.id}" is malformed`),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id);continue}let w=Lr(n,d,m);w&&s.push(`${u}: ${w}`),m.block&&m.block===d.blocks[g]&&s.push(`${u}: "${m.id}" names the block it has anyway`),Ve(m.entry)?(T0(g)&&s.push(`${u}: "${g}" needs its settings`),(A0(m.id)!==g||!(Pi.test(m.id)||kn.test(m.id)))&&s.push(`${u}: piece "${g}" has id "${m.id}"`),m.id!==g&&n.scope?.[mn(d,m)??""]?.copyable===!1&&s.push(`${u}: "${g}" cannot be copied`),i.set(m.id,(i.get(m.id)??0)+1)):(Rs.test(m.id)||s.push(`${u}: buyer-made piece has id "${m.id}"`),l.has(m.id)&&s.push(`${e}: id "${m.id}" is used twice`),l.add(m.id),m.settings&&s.push(`${u}: "${m.id}" takes no settings`)),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id)}for(let m of p.pieces){let g=m.phone;g&&(!g.hide&&g.order===void 0&&s.push(`${u}: "${m.id}" has an empty phone rule`),g.order!==void 0&&!(Number.isInteger(g.order)&&g.order>=0&&g.order<=dp)&&s.push(`${u}: "${m.id}" has phone order ${g.order}`))}if(p.grid){let m=p.grid;m.cols>=1&&m.cols<=eo||s.push(`${u}: ${m.cols} columns`),m.rows!==void 0&&!(m.rows>=1&&m.rows<=Ge)&&s.push(`${u}: ${m.rows} rows`),m.gapX>=0&&m.gapX<=Es&&m.gapY>=0&&m.gapY<=Es||s.push(`${u}: gaps out of range`),m.rowMin>=0&&m.rowMin<=$i||s.push(`${u}: row height out of range`),p.lined&&s.push(`${u}: a grid cannot be lined up`);let g=Nn(p);g.forEach((y,b)=>{let v=y.cell;if(!v)return s.push(`${u}: "${y.id}" has no cell`);(v.c<1||v.w<1||v.c+v.w-1>m.cols||v.r<1||v.h<1||v.r+v.h-1>Ge)&&s.push(`${u}: "${y.id}" sits outside the grid`);let k=g[b-1]?.cell;k&&yo(k,v)>0&&s.push(`${u}: pieces are not in reading order`)});for(let y of Sn(p)){let b=y.cell;b&&(b.c<1||b.w<1||b.c+b.w-1>m.cols||b.r<1||b.h<1||b.r+b.h-1>Ge)&&s.push(`${u}: "${y.id}" sits outside the grid`)}for(let y of p.pieces)y.layer!==void 0&&!(Number.isInteger(y.layer)&&Math.abs(y.layer)<=hn)&&s.push(`${u}: "${y.id}" has layer ${y.layer}`);let w=p.pieces.findIndex(y=>y.hidden);w>=0&&p.pieces.slice(w).some(y=>!y.hidden)&&s.push(`${u}: hidden pieces come last`)}else{for(let m of p.pieces)m.cell&&s.push(`${u}: "${m.id}" has a cell in a flow spot`);for(let m of p.pieces)m.layer!==void 0&&s.push(`${u}: "${m.id}" has a layer in a flow spot`)}}for(let[a,c]of i)c>Math.max(1,r.get(a)??0)&&s.push(`${e}: "${a}" shows ${c} times`);return s}var xo=class extends Error{},Up=(e,t)=>Ko(e,t);function ji(e,t){if(e.layout?.page)return e.layout.page;let n=e.parts.navigation?.modifiers??{};return gi(Up(e,t),{place:n.place,side:n.side})}var F0=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function N0(e,t,n){n.sizes&&!Object.keys(n.sizes).length&&delete n.sizes,n.sideWidth&&!Object.keys(n.sideWidth).length&&delete n.sideWidth;let{page:o,...s}=e.layout??{boxes:{}},r={...e,layout:s};if(!n.sizes&&!n.sideWidth&&F0(n.regions,ji(r,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=n}function Gp(e,t,n,o){let s=Up(e,n),r=structuredClone(ji(e,n));switch(t.t){case"region":{if(!ul(t.container,s).includes(t.region))throw new xo(`${hr(t.container)} can't go in ${ks[t.region]}`);for(let a of un)r.regions[a]=r.regions[a].filter(c=>c!==t.container);let l=r.regions[t.region];if(l.splice(Math.max(0,Math.min(t.index,l.length)),0,t.container),t.container==="navigation"&&s==="side"){let a=e.parts.navigation;a.modifiers={...a.modifiers,side:t.region}}o.push(`${hr(t.container)} moved to ${ks[t.region]}`);break}case"size":{let l={...r.sizes??{}};t.size&&Object.keys(t.size).length?l[t.container]=t.size:delete l[t.container],r.sizes=l;break}case"addBox":{let l=Td(r);if(!l)throw new xo("A page holds 8 boxes at most");let a=r.regions[t.region];a.splice(Math.max(0,Math.min(t.index,a.length)),0,l),o.push(`A new box in ${ks[t.region]}`);break}case"removeBox":{if(!un.some(d=>r.regions[d].includes(t.container)))throw new xo("That box is not on the page");let l=e.parts.header?.part,a=l?Vt(l,fo(t.container)):"",c=e.layout?.boxes[a];if(c&&Nn(c).length)throw new xo("Move its pieces out first");for(let d of un)r.regions[d]=r.regions[d].filter(p=>p!==t.container);r.sizes&&delete r.sizes[t.container],c&&delete e.layout.boxes[a];break}case"sideWidth":{let l={...r.sideWidth??{}};t.px===null?delete l[t.side]:l[t.side]=Math.round(t.px),r.sideWidth=l;break}}let i=gr(r,s);if(i.length)throw new xo(i[0]);N0(e,n,r)}var Zp=e=>e instanceof xo;function Wi(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Is(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function _l(e){let{r:t,g:n,b:o}=Wi(e);return .2126*Is(t)+.7152*Is(n)+.0722*Is(o)}function ot(e,t){let n=_l(e),o=_l(t),[s,r]=n>=o?[n,o]:[o,n];return(s+.05)/(r+.05)}function zs(e){let{r:t,g:n,b:o}=Wi(e),s=Is(t),r=Is(n),i=Is(o),l=(s*.4124+r*.3576+i*.1805)/.95047,a=s*.2126+r*.7152+i*.0722,c=(s*.0193+r*.1192+i*.9505)/1.08883,d=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,p=d(l),u=d(a),h=d(c);return{l:116*u-16,a:500*(p-u),b:200*(u-h)}}function Kp({r:e,g:t,b:n}){let o=s=>Math.round(Math.max(0,Math.min(255,s))).toString(16).padStart(2,"0");return`#${o(e)}${o(t)}${o(n)}`}function Hn(e,t,n){let o=Wi(e),s=Wi(t);return Kp({r:o.r+(s.r-o.r)*n,g:o.g+(s.g-o.g)*n,b:o.b+(s.b-o.b)*n})}function Fs(e,t,n=4.5){let s=t.every(r=>_l(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let i=Hn(e,s,r/100);if(t.every(l=>ot(i,l)>=n))return i}return s}function Xo(e,t,n,o=4.5){for(let s=0;s<=100;s++){let r=Hn(e,n,s/100);if(t.every(i=>ot(r,i)>=o))return r}return null}function Ui(e){let t=(e.l+16)/116,n=t+e.a/500,o=t-e.b/200,s=u=>u**3>.008856?u**3:(u-16/116)/7.787,r=s(n)*.95047,i=s(t),l=s(o)*1.08883,a=[r*3.2406+i*-1.5372+l*-.4986,r*-.9689+i*1.8758+l*.0415,r*.0557+i*-.204+l*1.057],[c,d,p]=a.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return Kp({r:c,g:d,b:p})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xp=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qp=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Gi=globalThis,Zi=Gi.ShadowRoot&&(Gi.ShadyCSS===void 0||Gi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Pl=Symbol(),Yp=new WeakMap,Or=class{constructor(t,n,o){if(this._$cssResult$=!0,o!==Pl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o,n=this.t;if(Zi&&t===void 0){let o=n!==void 0&&n.length===1;o&&(t=Yp.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&Yp.set(n,t))}return t}toString(){return this.cssText}},Jp=e=>new Or(typeof e=="string"?e:e+"",void 0,Pl),Ce=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((o,s,r)=>o+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[r+1],e[0]);return new Or(n,e,Pl)},Qp=(e,t)=>{if(Zi)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of t){let o=document.createElement("style"),s=Gi.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=n.cssText,e.appendChild(o)}},Il=Zi?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(let o of t.cssRules)n+=o.cssText;return Jp(n)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:B0,defineProperty:D0,getOwnPropertyDescriptor:H0,getOwnPropertyNames:V0,getOwnPropertySymbols:j0,getPrototypeOf:W0}=Object,Ki=globalThis,eu=Ki.trustedTypes,U0=eu?eu.emptyScript:"",G0=Ki.reactiveElementPolyfillSupport,Rr=(e,t)=>e,_r={toAttribute(e,t){switch(t){case Boolean:e=e?U0:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Xi=(e,t)=>!B0(e,t),tu={attribute:!0,type:String,converter:_r,reflect:!1,useDefault:!1,hasChanged:Xi};Symbol.metadata??=Symbol("metadata"),Ki.litPropertyMetadata??=new WeakMap;var oo=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=tu){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(t,n),!n.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(t,o,n);s!==void 0&&D0(this.prototype,t,s)}}static getPropertyDescriptor(t,n,o){let{get:s,set:r}=H0(this.prototype,t)??{get(){return this[n]},set(i){this[n]=i}};return{get:s,set(i){let l=s?.call(this);r?.call(this,i),this.requestUpdate(t,l,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??tu}static _$Ei(){if(this.hasOwnProperty(Rr("elementProperties")))return;let t=W0(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Rr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Rr("properties"))){let n=this.properties,o=[...V0(n),...j0(n)];for(let s of o)this.createProperty(s,n[s])}let t=this[Symbol.metadata];if(t!==null){let n=litPropertyMetadata.get(t);if(n!==void 0)for(let[o,s]of n)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[n,o]of this.elementProperties){let s=this._$Eu(n,o);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let n=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let s of o)n.unshift(Il(s))}else t!==void 0&&n.push(Il(t));return n}static _$Eu(t,n){let o=n.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,n=this.constructor.elementProperties;for(let o of n.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Qp(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,n,o){this._$AK(t,o)}_$ET(t,n){let o=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,o);if(s!==void 0&&o.reflect===!0){let r=(o.converter?.toAttribute!==void 0?o.converter:_r).toAttribute(n,o.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,n){let o=this.constructor,s=o._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=o.getPropertyOptions(s),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:_r;this._$Em=s;let l=i.fromAttribute(n,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(t,n,o,s=!1,r){if(t!==void 0){let i=this.constructor;if(s===!1&&(r=this[t]),o??=i.getPropertyOptions(t),!((o.hasChanged??Xi)(r,n)||o.useDefault&&o.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,o))))return;this.C(t,n,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,n,{useDefault:o,reflect:s,wrapped:r},i){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??n??this[t]),r!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(n=void 0),this._$AL.set(t,n)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,r]of o){let{wrapped:i}=r,l=this[s];i!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let t=!1,n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(n)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(n)}willUpdate(t){}_$AE(t){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(t){}firstUpdated(t){}};oo.elementStyles=[],oo.shadowRootOptions={mode:"open"},oo[Rr("elementProperties")]=new Map,oo[Rr("finalized")]=new Map,G0?.({ReactiveElement:oo}),(Ki.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Fl=globalThis,nu=e=>e,qi=Fl.trustedTypes,ou=qi?qi.createPolicy("lit-html",{createHTML:e=>e}):void 0,Nl="$lit$",so=`lit$${Math.random().toFixed(9).slice(2)}$`,Bl="?"+so,Z0=`<${Bl}>`,Jo=document,Ir=()=>Jo.createComment(""),zr=e=>e===null||typeof e!="object"&&typeof e!="function",Dl=Array.isArray,cu=e=>Dl(e)||typeof e?.[Symbol.iterator]=="function",zl=`[ 	
\f\r]`,Pr=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,su=/-->/g,ru=/>/g,qo=RegExp(`>|${zl}(?:([^\\s"'>=/]+)(${zl}*=${zl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),iu=/'/g,au=/"/g,du=/^(?:script|style|textarea|title)$/i,Hl=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),fe=Hl(1),pu=Hl(2),uu=Hl(3),Et=Symbol.for("lit-noChange"),Ze=Symbol.for("lit-nothing"),lu=new WeakMap,Yo=Jo.createTreeWalker(Jo,129);function hu(e,t){if(!Dl(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return ou!==void 0?ou.createHTML(t):t}var mu=(e,t)=>{let n=e.length-1,o=[],s,r=t===2?"<svg>":t===3?"<math>":"",i=Pr;for(let l=0;l<n;l++){let a=e[l],c,d,p=-1,u=0;for(;u<a.length&&(i.lastIndex=u,d=i.exec(a),d!==null);)u=i.lastIndex,i===Pr?d[1]==="!--"?i=su:d[1]!==void 0?i=ru:d[2]!==void 0?(du.test(d[2])&&(s=RegExp("</"+d[2],"g")),i=qo):d[3]!==void 0&&(i=qo):i===qo?d[0]===">"?(i=s??Pr,p=-1):d[1]===void 0?p=-2:(p=i.lastIndex-d[2].length,c=d[1],i=d[3]===void 0?qo:d[3]==='"'?au:iu):i===au||i===iu?i=qo:i===su||i===ru?i=Pr:(i=qo,s=void 0);let h=i===qo&&e[l+1].startsWith("/>")?" ":"";r+=i===Pr?a+Z0:p>=0?(o.push(c),a.slice(0,p)+Nl+a.slice(p)+so+h):a+so+(p===-2?l:h)}return[hu(e,r+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},Fr=class e{constructor({strings:t,_$litType$:n},o){let s;this.parts=[];let r=0,i=0,l=t.length-1,a=this.parts,[c,d]=mu(t,n);if(this.el=e.createElement(c,o),Yo.currentNode=this.el.content,n===2||n===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=Yo.nextNode())!==null&&a.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(Nl)){let u=d[i++],h=s.getAttribute(p).split(so),f=/([.?@])?(.*)/.exec(u);a.push({type:1,index:r,name:f[2],strings:h,ctor:f[1]==="."?Ji:f[1]==="?"?Qi:f[1]==="@"?ea:es}),s.removeAttribute(p)}else p.startsWith(so)&&(a.push({type:6,index:r}),s.removeAttribute(p));if(du.test(s.tagName)){let p=s.textContent.split(so),u=p.length-1;if(u>0){s.textContent=qi?qi.emptyScript:"";for(let h=0;h<u;h++)s.append(p[h],Ir()),Yo.nextNode(),a.push({type:2,index:++r});s.append(p[u],Ir())}}}else if(s.nodeType===8)if(s.data===Bl)a.push({type:2,index:r});else{let p=-1;for(;(p=s.data.indexOf(so,p+1))!==-1;)a.push({type:7,index:r}),p+=so.length-1}r++}}static createElement(t,n){let o=Jo.createElement("template");return o.innerHTML=t,o}};function Qo(e,t,n=e,o){if(t===Et)return t;let s=o!==void 0?n._$Co?.[o]:n._$Cl,r=zr(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(e),s._$AT(e,n,o)),o!==void 0?(n._$Co??=[])[o]=s:n._$Cl=s),s!==void 0&&(t=Qo(e,s._$AS(e,t.values),s,o)),t}var Yi=class{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:o}=this._$AD,s=(t?.creationScope??Jo).importNode(n,!0);Yo.currentNode=s;let r=Yo.nextNode(),i=0,l=0,a=o[0];for(;a!==void 0;){if(i===a.index){let c;a.type===2?c=new Ns(r,r.nextSibling,this,t):a.type===1?c=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(c=new ta(r,this,t)),this._$AV.push(c),a=o[++l]}i!==a?.index&&(r=Yo.nextNode(),i++)}return Yo.currentNode=Jo,s}p(t){let n=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,n),n+=o.strings.length-2):o._$AI(t[n])),n++}},Ns=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,o,s){this.type=2,this._$AH=Ze,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=Qo(this,t,n),zr(t)?t===Ze||t==null||t===""?(this._$AH!==Ze&&this._$AR(),this._$AH=Ze):t!==this._$AH&&t!==Et&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):cu(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ze&&zr(this._$AH)?this._$AA.nextSibling.data=t:this.T(Jo.createTextNode(t)),this._$AH=t}$(t){let{values:n,_$litType$:o}=t,s=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=Fr.createElement(hu(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(n);else{let r=new Yi(s,this),i=r.u(this.options);r.p(n),this.T(i),this._$AH=r}}_$AC(t){let n=lu.get(t.strings);return n===void 0&&lu.set(t.strings,n=new Fr(t)),n}k(t){Dl(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,o,s=0;for(let r of t)s===n.length?n.push(o=new e(this.O(Ir()),this.O(Ir()),this,this.options)):o=n[s],o._$AI(r),s++;s<n.length&&(this._$AR(o&&o._$AB.nextSibling,s),n.length=s)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);t!==this._$AB;){let o=nu(t).nextSibling;nu(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},es=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,o,s,r){this.type=1,this._$AH=Ze,this._$AN=void 0,this.element=t,this.name=n,this._$AM=s,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=Ze}_$AI(t,n=this,o,s){let r=this.strings,i=!1;if(r===void 0)t=Qo(this,t,n,0),i=!zr(t)||t!==this._$AH&&t!==Et,i&&(this._$AH=t);else{let l=t,a,c;for(t=r[0],a=0;a<r.length-1;a++)c=Qo(this,l[o+a],n,a),c===Et&&(c=this._$AH[a]),i||=!zr(c)||c!==this._$AH[a],c===Ze?t=Ze:t!==Ze&&(t+=(c??"")+r[a+1]),this._$AH[a]=c}i&&!s&&this.j(t)}j(t){t===Ze?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ji=class extends es{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ze?void 0:t}},Qi=class extends es{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ze)}},ea=class extends es{constructor(t,n,o,s,r){super(t,n,o,s,r),this.type=5}_$AI(t,n=this){if((t=Qo(this,t,n,0)??Ze)===Et)return;let o=this._$AH,s=t===Ze&&o!==Ze||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==Ze&&(o===Ze||s);s&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ta=class{constructor(t,n,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){Qo(this,t)}},fu={M:Nl,P:so,A:Bl,C:1,L:mu,R:Yi,D:cu,V:Qo,I:Ns,H:es,N:Qi,U:ea,B:Ji,F:ta},K0=Fl.litHtmlPolyfillSupport;K0?.(Fr,Ns),(Fl.litHtmlVersions??=[]).push("3.3.3");var gu=(e,t,n)=>{let o=n?.renderBefore??t,s=o._$litPart$;if(s===void 0){let r=n?.renderBefore??null;o._$litPart$=s=new Ns(t.insertBefore(Ir(),r),r,void 0,n??{})}return s._$AI(e),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Vl=globalThis,ko=class extends oo{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=gu(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Et}};ko._$litElement$=!0,ko.finalized=!0,Vl.litElementHydrateSupport?.({LitElement:ko});var X0=Vl.litElementPolyfillSupport;X0?.({LitElement:ko});(Vl.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bu=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function q0(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function ts(e,t,n="vertical",o="smooth"){let s=q0(e,t),r=s.top+t.scrollTop,i=s.left+t.scrollLeft,l=t.scrollLeft,a=t.scrollLeft+t.offsetWidth,c=t.scrollTop,d=t.scrollTop+t.offsetHeight;(n==="horizontal"||n==="both")&&(i<l?t.scrollTo({left:i,behavior:o}):i+e.clientWidth>a&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:o})),(n==="vertical"||n==="both")&&(r<c?t.scrollTo({top:r,behavior:o}):r+e.clientHeight>d&&t.scrollTo({top:r-t.offsetHeight+e.clientHeight,behavior:o}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ee(e,t){let n={waitUntilFirstUpdate:!1,...t};return(o,s)=>{let{update:r}=o,i=Array.isArray(e)?e:[e];o.update=function(l){i.forEach(a=>{let c=a;if(l.has(c)){let d=l.get(c),p=this[c];d!==p&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[s](d,p)}}),r.call(this,l)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Y0=Object.defineProperty,J0=Object.getOwnPropertyDescriptor,wu=e=>{throw TypeError(e)},x=(e,t,n,o)=>{for(var s=o>1?void 0:o?J0(t,n):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(s=(o?i(t,n,s):i(s))||s);return o&&s&&Y0(t,n,s),s},vu=(e,t,n)=>t.has(e)||wu("Cannot "+n),yu=(e,t,n)=>(vu(e,t,"read from private field"),n?n.call(e):t.get(e)),xu=(e,t,n)=>t.has(e)?wu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),ku=(e,t,n,o)=>(vu(e,t,"write to private field"),o?o.call(e,n):t.set(e,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Be=e=>(t,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Q0={attribute:!0,type:String,converter:_r,reflect:!1,hasChanged:Xi},e1=(e=Q0,t,n)=>{let{kind:o,metadata:s}=n,r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(n.name,e),o==="accessor"){let{name:i}=n;return{set(l){let a=t.get.call(this);t.set.call(this,l),this.requestUpdate(i,a,e,!0,l)},init(l){return l!==void 0&&this.C(i,void 0,e,l),l}}}if(o==="setter"){let{name:i}=n;return function(l){let a=this[i];t.call(this,l),this.requestUpdate(i,a,e,!0,l)}}throw Error("Unsupported decorator location: "+o)};function E(e){return(t,n)=>typeof n=="object"?e1(e,t,n):((o,s,r)=>{let i=s.hasOwnProperty(r);return s.constructor.createProperty(r,o),i?Object.getOwnPropertyDescriptor(s,r):void 0})(e,t,n)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function st(e){return E({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ns=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ke(e,t){return(n,o,s)=>{let r=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:l}=typeof o=="object"?n:s??(()=>{let a=Symbol();return{get(){return this[a]},set(c){this[a]=c}}})();return ns(n,o,{get(){let a=i.call(this);return a===void 0&&(a=r(this),(a!==null||this.hasUpdated)&&l.call(this,a)),a}})}return ns(n,o,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var t1=Ce`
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
`,n1=/;\s+$/;function o1(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Su(e){let{property:t,value:n,element:o}=e;if(n){let s=o.getAttribute("style")||"";s&&(s.match(n1)||(s+=";"),s+=" ");let r=`${t}: ${n}`;return s.includes(r)?void 0:`${s}${r};`}return null}var na,Ke=class extends ko{constructor(){super(),xu(this,na,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,n)=>{if(this.internals?.states)try{n?this.internals.states.add(t):this.internals.states.delete(t)}catch(o){if(String(o).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw o}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,n]of e.elementProperties)n.default==="inherit"&&n.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${n.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[t1,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,n){yu(this,na)||(this.constructor.elementProperties.forEach((o,s)=>{o.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),ku(this,na,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let n=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});n.error=t,this.dispatchEvent(n)}throw t}}setStyle(e,t){if(!this.style){let n=Su({property:o1(e),value:t,element:this});n&&this.setAttribute("style",n);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let n=Su({property:e,value:t,element:this});n&&this.setAttribute("style",n);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};na=new WeakMap;x([E()],Ke.prototype,"dir",2);x([E()],Ke.prototype,"lang",2);x([E({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ke.prototype,"didSSR",2);var jl=new Set,Bs=new Map,ro,Wl="ltr",Ul="en",Cu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Cu){let e=new MutationObserver(Eu);Wl=document.documentElement.dir||"ltr",Ul=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Nr(...e){e.map(t=>{let n=t.$code.toLowerCase();Bs.has(n)?Bs.set(n,Object.assign(Object.assign({},Bs.get(n)),t)):Bs.set(n,t),ro||(ro=t)}),Eu()}function Eu(){Cu&&(Wl=document.documentElement.dir||"ltr",Ul=document.documentElement.lang||navigator.language),[...jl.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var oa=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){jl.add(this.host)}hostDisconnected(){jl.delete(this.host)}dir(){return`${this.host.dir||Wl}`.toLowerCase()}lang(){let t=`${this.host.lang||Ul}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return ro?ro.$code.toLowerCase():"en"}}getTranslationData(t){var n,o;let s;try{s=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=s.language.toLowerCase(),i=(o=(n=s.region)===null||n===void 0?void 0:n.toLowerCase())!==null&&o!==void 0?o:"",l=Bs.get(`${r}-${i}`),a=Bs.get(r);return{locale:s,language:r,region:i,primary:l,secondary:a}}exists(t,n){var o;let{primary:s,secondary:r}=this.getTranslationData((o=n.lang)!==null&&o!==void 0?o:this.lang());return n=Object.assign({includeFallback:!1},n),!!(s&&s[t]||r&&r[t]||n.includeFallback&&ro&&ro[t])}term(t,...n){let{primary:o,secondary:s}=this.getTranslationData(this.lang()),r;if(o&&o[t])r=o[t];else if(s&&s[t])r=s[t];else if(ro&&ro[t])r=ro[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...n):r}date(t,n){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),n).format(t)}number(t,n){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),n).format(t)}relativeTime(t,n,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(t,n)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $u={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,n)=>`${e} moved to position ${t} of ${n}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,n)=>`${e}, ${t} of ${n}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,n)=>`${e}\u2013${t} of ${n}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Nr($u);var Lu=$u;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ut=class extends oa{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Nr(Lu);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var rn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},So=e=>(...t)=>({_$litDirective$:e,values:t}),Vn=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,n,o){this._$Ct=t,this._$AM=n,this._$Ci=o}_$AS(t,n){return this.update(t,n)}update(t,n){return this.render(...n)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Xe=So(class extends Vn{constructor(e){if(super(e),e.type!==rn.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}let n=e.element.classList;for(let o of this.st)o in t||(n.remove(o),this.st.delete(o));for(let o in t){let s=!!t[o];s===this.st.has(o)||this.nt?.has(o)||(s?(n.add(o),this.st.add(o)):(n.remove(o),this.st.delete(o)))}return Et}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var en=class extends Ke{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new ut(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(n=>!["aria-labelledby","aria-controls"].includes(n.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(n=>n.target.closest("wa-tab-group")===this);if(t.some(n=>n.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(n=>n.attributeName==="active")){let o=t.filter(s=>s.attributeName==="active"&&s.target.tagName.toLowerCase()==="wa-tab").map(s=>s.target).find(s=>s.active);o&&o.closest("wa-tab-group")===this&&this.setActiveTab(o)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(n=>n.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((n,o)=>{n[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&ts(this.activeTab,this.nav,"horizontal","auto"),o.unobserve(n[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let n=e.target.closest("wa-tab");n?.closest("wa-tab-group")===this&&n!==null&&this.setActiveTab(n,{scrollBehavior:"smooth"})}handleKeyDown(e){let n=e.target.closest("wa-tab");if(n?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){n!==null&&(this.setActiveTab(n,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.tabs.find(l=>l.matches(":focus")),r=this.localize.dir()==="rtl",i=null;if(s?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let l=this.tabs.findIndex(a=>a===s);i=this.findNextFocusableTab(l,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let l=this.tabs.findIndex(a=>a===s);i=this.findNextFocusableTab(l,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(l=>{l.tabIndex=l===i?0:-1}),["top","bottom"].includes(this.placement)&&ts(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let n=null,o=t==="forward"?1:-1,s=e+o;for(;e<this.tabs.length;){if(n=this.tabs[s]||null,n===null){t==="forward"?n=this.focusableTabs[0]:n=this.focusableTabs[this.focusableTabs.length-1];break}if(!n.disabled)break;s+=o}return n}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let n=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(o=>{o.active=o===this.activeTab,o.tabIndex=o===this.activeTab?0:-1}),this.panels.forEach(o=>o.active=o.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&ts(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(n&&this.dispatchEvent(new Xp({name:n.panel})),this.dispatchEvent(new qp({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(n=>n.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return fe`
      <div
        part="base tab-group"
        class=${Xe({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?fe`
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

          ${this.hasScrollControls?fe`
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
    `}};en.css=bu;x([ke(".tab-group")],en.prototype,"tabGroup",2);x([ke(".body slot")],en.prototype,"defaultSlot",2);x([ke(".nav")],en.prototype,"nav",2);x([st()],en.prototype,"hasScrollControls",2);x([E({reflect:!0})],en.prototype,"active",2);x([E()],en.prototype,"placement",2);x([E()],en.prototype,"activation",2);x([E({attribute:"without-scroll-controls",type:Boolean})],en.prototype,"withoutScrollControls",2);x([Ee("active")],en.prototype,"updateActiveTab",1);x([Ee("withoutScrollControls",{waitUntilFirstUpdate:!0})],en.prototype,"updateScrollControls",1);en=x([Be("wa-tab-group")],en);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Au=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var s1=0,Co=class extends Ke{constructor(){super(...arguments),this.attrId=++s1,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return fe`
      <div
        part="base tab-panel"
        class=${Xe({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Co.css=Au;x([E({reflect:!0})],Co.prototype,"name",2);x([E({type:Boolean,reflect:!0})],Co.prototype,"active",2);x([E({reflect:!0})],Co.prototype,"role",2);x([Ee("active")],Co.prototype,"handleActiveChange",1);Co=x([Be("wa-tab-panel")],Co);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mu=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var r1=0,an=class extends Ke{constructor(){super(...arguments),this.attrId=++r1,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,fe`
      <div
        part="base tab"
        class=${Xe({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};an.css=Mu;x([ke(".tab")],an.prototype,"tab",2);x([E({reflect:!0})],an.prototype,"panel",2);x([E({type:Boolean,reflect:!0})],an.prototype,"active",2);x([E({type:Boolean,reflect:!0})],an.prototype,"disabled",2);x([E({type:Number,reflect:!0})],an.prototype,"tabIndex",2);x([E({reflect:!0})],an.prototype,"slot",2);x([E({reflect:!0})],an.prototype,"role",2);x([Ee("active")],an.prototype,"handleActiveChange",1);x([Ee("disabled")],an.prototype,"handleDisabledChange",1);an=x([Be("wa-tab")],an);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sa=()=>({checkValidity(e){let t=e.input,n={message:"",isValid:!0,invalidKeys:[]};if(!t)return n;let o=!0;if("checkValidity"in t&&(o=t.checkValidity()),o)return n;if(n.isValid=!1,"validationMessage"in t&&(n.message=t.validationMessage),!("validity"in t))return n.invalidKeys.push("customError"),n;for(let s in t.validity){if(s==="valid")continue;let r=s;t.validity[r]&&n.invalidKeys.push(r)}return n}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ra=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var i1=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),bt=class extends Ke{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new ra))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[i1()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let n of t.observedAttributes)e.add(n);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let n of e)t.append(this.name,n);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],n=e[1],o=e[2];o||(o=this.validationTarget),this.internals.setValidity(t,n,o||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,n=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&n),this.customStates.set("user-valid",t&&n)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,n]=e;this.internals.setFormValue(t,n)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},n=this.validationTarget||this.input||void 0,o="";for(let s of e){let{isValid:r,message:i,invalidKeys:l}=s.checkValidity(this);r||(o||(o=i),l?.length>=0&&l.forEach(a=>t[a]=!0))}o||(o=this.validationMessage),this.setValidity(t,o,n)}};bt.formAssociated=!0;x([E({reflect:!0})],bt.prototype,"name",2);x([E({type:Boolean})],bt.prototype,"disabled",2);x([E({state:!0,attribute:!1})],bt.prototype,"valueHasChanged",2);x([E({state:!0,attribute:!1})],bt.prototype,"hasInteracted",2);x([E({attribute:"custom-error",reflect:!0})],bt.prototype,"customError",2);x([E({attribute:!1,state:!0,type:Object})],bt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tu={small:"s",medium:"m",large:"l"},Ou=new Set;function jn(e,t){t in Tu&&!Ou.has(`${e}:${t}`)&&(Ou.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Tu[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Eo=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=n=>{let o=n.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wn=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ru=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ia=Ce`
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
 */var Wt=e=>e??Ze;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Pu=Symbol.for(""),a1=e=>{if(e?.r===Pu)return e?._$litStatic$};var Gl=(e,...t)=>({_$litStatic$:t.reduce((n,o,s)=>n+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+e[s+1],e[0]),r:Pu}),_u=new Map,Zl=e=>(t,...n)=>{let o=n.length,s,r,i=[],l=[],a,c=0,d=!1;for(;c<o;){for(a=t[c];c<o&&(r=n[c],(s=a1(r))!==void 0);)a+=s+t[++c],d=!0;c!==o&&l.push(r),i.push(a),c++}if(c===o&&i.push(t[o]),d){let p=i.join("$$lit$$");(t=_u.get(p))===void 0&&(i.raw=i,_u.set(p,t=i)),n=l}return e(t,...n)},aa=Zl(fe),O4=Zl(pu),R4=Zl(uu);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Me=class extends bt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Eo(this,"[default]","start","end"),this.localize=new ut(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,sa()]}handleSizeChange(){jn(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let n=!1,o=()=>{if(n||(n=!0,window.removeEventListener("click",s),e.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},s=r=>{r===e&&o()};window.addEventListener("click",s),setTimeout(o)}handleInvalid(){this.dispatchEvent(new ra)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,n=!1,o=!1,s=!1;[...e].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let i=r;i.localName==="wa-icon"?(n=!0,t||(t=i.label!==void 0)):s=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(o=!0)}),this.isIconButton=n&&!o&&!s,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?Gl`a`:Gl`button`;return aa`
      <${t}
        part="base button"
        class=${Xe({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Wt(e?void 0:this.disabled)}
        type=${Wt(e?void 0:this.type)}
        title=${this.title}
        name=${Wt(e?void 0:this.name)}
        value=${Wt(e?void 0:this.value)}
        href=${Wt(e?this.href:void 0)}
        target=${Wt(e?this.target:void 0)}
        download=${Wt(e?this.download:void 0)}
        rel=${Wt(e&&this.rel?this.rel:void 0)}
        role=${Wt(e?void 0:"button")}
        aria-disabled=${Wt(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?aa`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?aa`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Me.shadowRootOptions={...bt.shadowRootOptions,delegatesFocus:!0};Me.css=[Ru,ia,Wn];x([ke(".button")],Me.prototype,"button",2);x([ke("slot:not([name])")],Me.prototype,"labelSlot",2);x([st()],Me.prototype,"invalid",2);x([st()],Me.prototype,"isIconButton",2);x([E()],Me.prototype,"title",2);x([E({reflect:!0})],Me.prototype,"variant",2);x([E({reflect:!0})],Me.prototype,"appearance",2);x([E({reflect:!0})],Me.prototype,"size",2);x([Ee("size")],Me.prototype,"handleSizeChange",1);x([E({attribute:"with-caret",type:Boolean,reflect:!0})],Me.prototype,"withCaret",2);x([E({attribute:"with-start",type:Boolean})],Me.prototype,"withStart",2);x([E({attribute:"with-end",type:Boolean})],Me.prototype,"withEnd",2);x([E({type:Boolean})],Me.prototype,"disabled",2);x([E({type:Boolean,reflect:!0})],Me.prototype,"loading",2);x([E({type:Boolean,reflect:!0})],Me.prototype,"pill",2);x([E()],Me.prototype,"type",2);x([E({reflect:!0})],Me.prototype,"name",2);x([E({reflect:!0})],Me.prototype,"value",2);x([E({reflect:!0})],Me.prototype,"href",2);x([E()],Me.prototype,"target",2);x([E()],Me.prototype,"rel",2);x([E()],Me.prototype,"download",2);x([E({attribute:"formaction"})],Me.prototype,"formAction",2);x([E({attribute:"formenctype"})],Me.prototype,"formEnctype",2);x([E({attribute:"formmethod"})],Me.prototype,"formMethod",2);x([E({attribute:"formnovalidate",type:Boolean})],Me.prototype,"formNoValidate",2);x([E({attribute:"formtarget"})],Me.prototype,"formTarget",2);x([Ee("disabled",{waitUntilFirstUpdate:!0})],Me.prototype,"handleDisabledChange",1);x([Ee("href")],Me.prototype,"handleHrefChange",1);x([Ee("loading",{waitUntilFirstUpdate:!0})],Me.prototype,"handleLoadingChange",1);Me=x([Be("wa-button")],Me);Me.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Iu=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kl=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this)}render(){return fe`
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
    `}};Kl.css=Iu;Kl=x([Be("wa-spinner")],Kl);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zu=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fu=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nu=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xl="",ql="";function $o(){return Xl||(Xl=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Xl}function Br(){return ql||(ql=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),ql}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var l1="",Yl="";function Bu(){return l1.replace(/\/$/,"")}function c1(e){Yl=e}function Du(){if(!Yl){let e=document.querySelector("[data-fa-kit-code]");e&&c1(e.getAttribute("data-fa-kit-code")||"")}return Yl}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hu="7.3.0";function Jl(e,t,n){let o="solid";return t==="chisel"&&(o="chisel-regular"),t==="etch"&&(o="etch-solid"),t==="graphite"&&(o="graphite-thin"),t==="jelly"&&(o="jelly-regular",n==="duo-regular"&&(o="jelly-duo-regular"),n==="fill-regular"&&(o="jelly-fill-regular")),t==="jelly-duo"&&(o="jelly-duo-regular"),t==="jelly-fill"&&(o="jelly-fill-regular"),t==="notdog"&&(n==="solid"&&(o="notdog-solid"),n==="duo-solid"&&(o="notdog-duo-solid")),t==="notdog-duo"&&(o="notdog-duo-solid"),t==="slab"&&((n==="solid"||n==="regular")&&(o="slab-regular"),n==="press-regular"&&(o="slab-press-regular")),t==="slab-press"&&(o="slab-press-regular"),t==="slab-duo"&&(o="slab-duo-regular"),t==="slab-press-duo"&&(o="slab-press-duo-regular"),t==="thumbprint"&&(o="thumbprint-light"),t==="utility"&&(o="utility-semibold"),t==="utility-duo"&&(o="utility-duo-semibold"),t==="utility-fill"&&(o="utility-fill-semibold"),t==="whiteboard"&&(o="whiteboard-semibold"),t==="mosaic"&&(o="mosaic-solid"),t==="pixel"&&(o="pixel-regular"),t==="vellum"&&(o="vellum-solid"),t==="classic"&&(n==="thin"&&(o="thin"),n==="light"&&(o="light"),n==="regular"&&(o="regular"),n==="solid"&&(o="solid")),t==="duotone"&&(n==="thin"&&(o="duotone-thin"),n==="light"&&(o="duotone-light"),n==="regular"&&(o="duotone-regular"),n==="solid"&&(o="duotone")),t==="sharp"&&(n==="thin"&&(o="sharp-thin"),n==="light"&&(o="sharp-light"),n==="regular"&&(o="sharp-regular"),n==="solid"&&(o="sharp-solid")),t==="sharp-duotone"&&(n==="thin"&&(o="sharp-duotone-thin"),n==="light"&&(o="sharp-duotone-light"),n==="regular"&&(o="sharp-duotone-regular"),n==="solid"&&(o="sharp-duotone-solid")),t==="brands"&&(o="brands"),o}function d1(e,t,n){let o=Jl(e,t,n),s=Bu();if(s)return`${s}/${o}/${e}.svg`;let r=Du();return r.length>0?`https://ka-p.fontawesome.com/releases/v${Hu}/svgs/${o}/${e}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${Hu}/svgs/${o}/${e}.svg`}var p1={name:"default",resolver:(e,t,n)=>d1(e,t||$o(),n||Br()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let n=t.family||$o(),{variant:o}=t;if(n==="duotone"||n==="sharp-duotone"||n==="notdog-duo"||n==="notdog"&&o==="duo-solid"||n==="jelly-duo"||n==="jelly"&&o==="duo-regular"||n==="utility-duo"||n==="slab-duo"||n==="slab-press-duo"||n==="thumbprint"){let s=[...e.querySelectorAll("path")],r=s.find(l=>!l.hasAttribute("opacity")),i=s.find(l=>l.hasAttribute("opacity"));if(!r||!i)return;if(r.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&r&&i){let l=i.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",l),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},Vu=p1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ju={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function u1(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Dr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Wu=new Map,h1={name:"system",resolver:(e,t="classic",n="solid")=>{let o=l=>{let a=l?.[n]?.[e]??(Dr[n]??Dr.solid)[e]??Dr.regular[e]??Dr.regular["circle-question"];return a?u1(a):""},s=Jl(e,$o(),Br()),r=ju[s];if(!r)return o();let i=Wu.get(s);return i||(i=r().then(l=>l.default,()=>{}),Wu.set(s,i)),i.then(o)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Hr=h1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var la=[Vu,Hr],Ql=new Set;function ec(e){Ql.add(e)}function tc(e){Ql.delete(e)}function Vr(e){return la.find(t=>t.name===e)}function ca(e,t){Uu(e),la.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),Ql.forEach(n=>{n.library===e&&n.setIcon()})}function Uu(e){la=la.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:O6}=fu;var Gu=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var Zu=e=>e.strings===void 0;var m1={},Ku=(e,t=m1)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jr=Symbol(),da=Symbol(),nc,oc=new Map,wt=class extends Ke{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let n;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=fe`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let o=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(o,this),this.svg}try{if(n=await fetch(e,{mode:"cors"}),!n.ok)return n.status===410?jr:da}catch{return da}try{let o=document.createElement("div");o.innerHTML=await n.text();let s=o.firstElementChild;if(s?.tagName?.toLowerCase()!=="svg")return jr;nc||(nc=new DOMParser);let i=nc.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):jr}catch{return jr}}}connectedCallback(){super.connectedCallback(),ec(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),tc(this)}async getIconSource(){let e=Vr(this.library),t=this.family||$o();if(this.name&&e){let n=this.canvas==="auto"||this.autoWidth,o;try{o=await e.resolver(this.name,t,this.variant,n)}catch{o=void 0}return{url:o,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),n=t?Vr(this.library):void 0;if(!e){this.svg=null;return}let o=oc.get(e);o||(o=this.resolveIcon(e,n),oc.set(e,o));let s=await o;s===da&&oc.delete(e);let r=await this.getIconSource();if(e===r.url){if(Gu(s)){this.svg=s;return}switch(s){case da:case jr:this.svg=null,this.dispatchEvent(new zu);break;default:this.svg=s.cloneNode(!0),n?.mutator?.(this.svg,this),this.dispatchEvent(new Fu)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Vr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let n=this.shadowRoot?.querySelector("svg");n&&t?.mutator?.(n,this)}render(){return this.hasUpdated?this.svg:fe`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};wt.css=Nu;x([st()],wt.prototype,"svg",2);x([E({reflect:!0})],wt.prototype,"name",2);x([E({reflect:!0})],wt.prototype,"family",2);x([E({reflect:!0})],wt.prototype,"variant",2);x([E({reflect:!0})],wt.prototype,"canvas",2);x([E({attribute:"auto-width",type:Boolean,reflect:!0})],wt.prototype,"autoWidth",2);x([E({attribute:"swap-opacity",type:Boolean,reflect:!0})],wt.prototype,"swapOpacity",2);x([E()],wt.prototype,"src",2);x([E()],wt.prototype,"label",2);x([E({reflect:!0})],wt.prototype,"library",2);x([E({type:Number,reflect:!0})],wt.prototype,"rotate",2);x([E({type:String,reflect:!0})],wt.prototype,"flip",2);x([E({type:String,reflect:!0})],wt.prototype,"animation",2);x([Ee("label")],wt.prototype,"handleLabelChange",1);x([Ee(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],wt.prototype,"setIcon",1);wt=x([Be("wa-icon")],wt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xu=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qu=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yu=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");let o={observedAttributes:["required"],message:t?.validationMessage,checkValidity(s){let r={message:"",isValid:!0,invalidKeys:[]};return(s.required??s.hasAttribute("required"))&&!s[n]&&(r.message=typeof o.message=="function"?o.message(s):o.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return o};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ds=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hs=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vs=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var js=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ws=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var os=[];function pa(e){Us(e),os.push(e)}function Us(e){for(let t=os.length-1;t>=0;t--)if(os[t]===e){os.splice(t,1);break}}function ua(e){return os.length>0&&os[os.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function io(e,t){return new Promise(n=>{function o(s){s.target===e&&(e.removeEventListener(t,o),n())}e.addEventListener(t,o)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function sc(e,t,n){return e.animate(t,n).finished.catch(()=>{})}async function Gs(e,t){e.getAnimations(),e.classList.add(t),await new Promise(o=>requestAnimationFrame(()=>o()));let n=[];for(let o of e.getAnimations())o instanceof CSSAnimation&&o.effect?.getComputedTiming().endTime!==1/0&&n.push(o.finished);await Promise.allSettled(n),e.classList.remove(t)}function rc(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Wr=class extends Vn{constructor(t){if(super(t),this.it=Ze,t.type!==rn.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ze||t==null)return this._t=void 0,this.it=t;if(t===Et)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let n=[t];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}};Wr.directiveName="unsafeHTML",Wr.resultType=1;var Ju=So(Wr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Te=class extends bt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Eo(this,"hint","label"),this.localize=new ut(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>fe`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,n=t.closest('[part~="clear-button"]')!==null,o=t.closest("wa-button")!==null;if(!(n||o)){if(e.key==="Escape"&&this.open&&ua(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.getAllOptions(),r=s.indexOf(this.currentOption),i=Math.max(0,r);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=r+1,i>s.length-1&&(i=0)):e.key==="ArrowUp"?(i=r-1,i<0&&(i=s.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=s.length-1),this.setCurrentOption(s[i])}if(e.key?.length===1||e.key==="Backspace"){let s=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let r of s)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[Yu({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((n,o)=>n===t[o])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let n=this._value;this._value=e??null,this.rawValuesEqual(n,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(n=>!n.disabled).map(n=>n.value));let t=e;return e!=null&&(t=e.filter(n=>this.optionValues.has(n)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){jn(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(n=>n.hasAttribute("selected")||n.defaultSelected);if(t.length>0){let n=t.map(o=>o.value);this._defaultValue=this.multiple?n:n[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),pa(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Us(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let n=e.composedPath().some(o=>o instanceof Element&&o.tagName.toLowerCase()==="wa-button");this.disabled||n||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new qu),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let n=e.target.closest("wa-option");n&&!n.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(n):this.setSelectedOptions(n),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let n=t;if(!n){let o=e.target.closest("wa-tag[data-value]");if(o){let s=o.dataset.value;n=this.selectedOptions.find(r=>r.value===s)}}n&&(this.toggleOptionSelection(n,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(n=>{n.current=!1,n.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&ts(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(o=>{n.includes(o)||(o.selected=!1)}),n.length&&n.forEach(o=>o.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let l=this.defaultValue,a=Array.isArray(l)?l:[l];return i.hasAttribute("selected")||i.defaultSelected||i.selected||a?.includes(i.value)}return i.selected}),n=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())n.has(i)||this.selectionOrder.delete(i);let s=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,s++);this.selectedOptions=t.sort((i,l)=>{let a=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(l.value)??0;return a-c});let r=new Set(this.selectedOptions.map(i=>i.value));if(r.size>0||this._value){let i=this._value;if(this._value==null){let l=this.defaultValue??[];this._value=Array.isArray(l)?l:[l]}this._value=this._value?.filter(l=>!this.optionValues?.has(l))??null,this._value?.unshift(...r),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return n?typeof n=="string"?Ju(n):n:null}else if(t===this.maxOptionsVisible)return fe`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Hs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Gs(this.popup.popup,"show"),this.currentOption&&ts(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Ws)}else{let e=new Vs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Gs(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new js)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,io(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,io(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return fe`
      <div
        part="form-control"
        class=${Xe({"form-control":!0,"form-control-has-label":n})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${Xe({label:!0,"has-label":n})}
          aria-hidden=${n?"false":"true"}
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
              ${this.multiple&&this.hasUpdated?fe`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${s?fe`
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
          class=${Xe({"has-slotted":o})}
          aria-hidden=${o?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};Te.css=[Xu,Ds,Wn];x([ke(".select")],Te.prototype,"popup",2);x([ke(".combobox")],Te.prototype,"combobox",2);x([ke(".display-input")],Te.prototype,"displayInput",2);x([ke(".value-input")],Te.prototype,"valueInput",2);x([ke(".listbox")],Te.prototype,"listbox",2);x([st()],Te.prototype,"displayLabel",2);x([st()],Te.prototype,"currentOption",2);x([st()],Te.prototype,"selectedOptions",2);x([E({reflect:!0})],Te.prototype,"name",2);x([E({attribute:!1})],Te.prototype,"defaultValue",1);x([E({attribute:"value",reflect:!1})],Te.prototype,"value",1);x([E({reflect:!0})],Te.prototype,"size",2);x([Ee("size")],Te.prototype,"handleSizeChange",1);x([E()],Te.prototype,"placeholder",2);x([E({type:Boolean,reflect:!0})],Te.prototype,"multiple",2);x([E({attribute:"max-options-visible",type:Number})],Te.prototype,"maxOptionsVisible",2);x([E({type:Boolean})],Te.prototype,"disabled",2);x([E({attribute:"with-clear",type:Boolean})],Te.prototype,"withClear",2);x([E({type:Boolean,reflect:!0})],Te.prototype,"open",2);x([E({reflect:!0})],Te.prototype,"appearance",2);x([E({type:Boolean,reflect:!0})],Te.prototype,"pill",2);x([E()],Te.prototype,"label",2);x([E({reflect:!0})],Te.prototype,"placement",2);x([E({attribute:"hint"})],Te.prototype,"hint",2);x([E({attribute:"with-label",type:Boolean})],Te.prototype,"withLabel",2);x([E({attribute:"with-hint",type:Boolean})],Te.prototype,"withHint",2);x([E({type:Boolean,reflect:!0})],Te.prototype,"required",2);x([E({attribute:!1})],Te.prototype,"getTag",2);x([Ee("disabled",{waitUntilFirstUpdate:!0})],Te.prototype,"handleDisabledChange",1);x([Ee("value",{waitUntilFirstUpdate:!0})],Te.prototype,"handleValueChange",1);x([Ee("open",{waitUntilFirstUpdate:!0})],Te.prototype,"handleOpenChange",1);Te=x([Be("wa-select")],Te);Te.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qu=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ao=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){jn(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Qu)}render(){return fe`
      <slot part="content" class="content"></slot>

      ${this.withRemove?fe`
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
    `}};ao.css=[eh,ia,Wn];x([E({reflect:!0})],ao.prototype,"variant",2);x([E({reflect:!0})],ao.prototype,"appearance",2);x([E({reflect:!0})],ao.prototype,"size",2);x([Ee("size")],ao.prototype,"handleSizeChange",1);x([E({type:Boolean,reflect:!0})],ao.prototype,"pill",2);x([E({attribute:"with-remove",type:Boolean})],ao.prototype,"withRemove",2);ao=x([Be("wa-tag")],ao);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var th=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ur(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(s=>Ur(s,--t)).join("");let n=e;if(n.nodeType===Node.TEXT_NODE)return n.textContent??"";if(n.nodeType===Node.ELEMENT_NODE){let o=n;if(o.hasAttribute("slot")||o.matches("style, script"))return"";if(o instanceof HTMLSlotElement){let s=o.assignedNodes({flatten:!0});if(s.length>0)return Ur(s,--t)}return t>-1?Ur(o,--t):o.textContent??""}return n.hasChildNodes()?Ur(n.childNodes,--t):""}var Cn=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Ur(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Ze):fe`
      ${e?fe`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:fe`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Cn.css=th;x([ke(".label")],Cn.prototype,"defaultSlot",2);x([st()],Cn.prototype,"current",2);x([E({reflect:!0})],Cn.prototype,"value",2);x([E({type:Boolean})],Cn.prototype,"disabled",2);x([E({type:Boolean,attribute:!1})],Cn.prototype,"selected",2);x([E({type:Boolean,attribute:"selected"})],Cn.prototype,"defaultSelected",2);x([E()],Cn.prototype,"label",1);Cn=x([Be("wa-option")],Cn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nh=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oh=Ce`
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
`;var Un=Math.min,En=Math.max,Zr=Math.round,Kr=Math.floor,Gn=e=>({x:e,y:e}),f1={left:"right",right:"left",bottom:"top",top:"bottom"};function ic(e,t,n){return En(e,Un(t,n))}function ss(e,t){return typeof e=="function"?e(t):e}function Lo(e){return e.split("-")[0]}function rs(e){return e.split("-")[1]}function ac(e){return e==="x"?"y":"x"}function ma(e){return e==="y"?"height":"width"}function Zn(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function fa(e){return ac(Zn(e))}function ih(e,t,n){n===void 0&&(n=!1);let o=rs(e),s=fa(e),r=ma(s),i=s==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[r]>t.floating[r]&&(i=Gr(i)),[i,Gr(i)]}function ah(e){let t=Gr(e);return[ha(e),t,ha(t)]}function ha(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var sh=["left","right"],rh=["right","left"],g1=["top","bottom"],b1=["bottom","top"];function w1(e,t,n){switch(e){case"top":case"bottom":return n?t?rh:sh:t?sh:rh;case"left":case"right":return t?g1:b1;default:return[]}}function lh(e,t,n,o){let s=rs(e),r=w1(Lo(e),n==="start",o);return s&&(r=r.map(i=>i+"-"+s),t&&(r=r.concat(r.map(ha)))),r}function Gr(e){let t=Lo(e);return f1[t]+e.slice(t.length)}function v1(e){var t,n,o,s;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(s=e.left)!=null?s:0}}function lc(e){return typeof e!="number"?v1(e):{top:e,right:e,bottom:e,left:e}}function is(e){let{x:t,y:n,width:o,height:s}=e;return{width:o,height:s,top:n,left:t,right:t+o,bottom:n+s,x:t,y:n}}function ch(e,t,n){let{reference:o,floating:s}=e,r=Zn(t),i=fa(t),l=ma(i),a=Lo(t),c=r==="y",d=o.x+o.width/2-s.width/2,p=o.y+o.height/2-s.height/2,u=o[l]/2-s[l]/2,h;switch(a){case"top":h={x:d,y:o.y-s.height};break;case"bottom":h={x:d,y:o.y+o.height};break;case"right":h={x:o.x+o.width,y:p};break;case"left":h={x:o.x-s.width,y:p};break;default:h={x:o.x,y:o.y}}let f=rs(t);return f&&(h[i]+=u*(f==="end"?1:-1)*(n&&c?-1:1)),h}async function dh(e,t){var n;t===void 0&&(t={});let{x:o,y:s,platform:r,rects:i,elements:l,strategy:a}=e,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:p="floating",altBoundary:u=!1,padding:h=0}=ss(t,e),f=lc(h),g=l[u?p==="floating"?"reference":"floating":p],w=is(await r.getClippingRect({element:(n=await(r.isElement==null?void 0:r.isElement(g)))==null||n?g:g.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(l.floating)),boundary:c,rootBoundary:d,strategy:a})),y=p==="floating"?{x:o,y:s,width:i.floating.width,height:i.floating.height}:i.reference,b=await(r.getOffsetParent==null?void 0:r.getOffsetParent(l.floating)),v=await(r.isElement==null?void 0:r.isElement(b))&&await(r.getScale==null?void 0:r.getScale(b))||{x:1,y:1},k=is(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:b,strategy:a}):y);return{top:(w.top-k.top+f.top)/v.y,bottom:(k.bottom-w.bottom+f.bottom)/v.y,left:(w.left-k.left+f.left)/v.x,right:(k.right-w.right+f.right)/v.x}}var y1=50,ph=async(e,t,n)=>{let{placement:o="bottom",strategy:s="absolute",middleware:r=[],platform:i}=n,l=i.detectOverflow?i:{...i,detectOverflow:dh},a=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:s}),{x:d,y:p}=ch(c,o,a),u=o,h=0,f={};for(let m=0;m<r.length;m++){let g=r[m];if(!g)continue;let{name:w,fn:y}=g,{x:b,y:v,data:k,reset:C}=await y({x:d,y:p,initialPlacement:o,placement:u,strategy:s,middlewareData:f,rects:c,platform:l,elements:{reference:e,floating:t}});d=b??d,p=v??p,f[w]={...f[w],...k},C&&h<y1&&(h++,typeof C=="object"&&(C.placement&&(u=C.placement),C.rects&&(c=C.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:s}):C.rects),{x:d,y:p}=ch(c,u,a)),m=-1)}return{x:d,y:p,placement:u,strategy:s,middlewareData:f}},uh=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:s,rects:r,platform:i,elements:l,middlewareData:a}=t,{element:c,padding:d=0}=ss(e,t)||{};if(c==null)return{};let p=lc(d),u={x:n,y:o},h=fa(s),f=ma(h),m=await i.getDimensions(c),g=h==="y",w=g?"top":"left",y=g?"bottom":"right",b=g?"clientHeight":"clientWidth",v=r.reference[f]+r.reference[h]-u[h]-r.floating[f],k=u[h]-r.reference[h],C=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),_=C?C[b]:0;(!_||!await(i.isElement==null?void 0:i.isElement(C)))&&(_=l.floating[b]||r.floating[f]);let L=v/2-k/2,Z=_/2-m[f]/2-1,G=Un(p[w],Z),le=Un(p[y],Z),ze=_-m[f]-le,ve=_/2-m[f]/2+L,R=ic(G,ve,ze),B=!a.arrow&&rs(s)!=null&&ve!==R&&r.reference[f]/2-(ve<G?G:le)-m[f]/2<0,K=B?ve<G?ve-G:ve-ze:0;return{[h]:u[h]+K,data:{[h]:R,centerOffset:ve-R-K,...B&&{alignmentOffset:K}},reset:B}}});var hh=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:s,middlewareData:r,rects:i,initialPlacement:l,platform:a,elements:c}=t,{mainAxis:d=!0,crossAxis:p=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:m=!0,...g}=ss(e,t);if((n=r.arrow)!=null&&n.alignmentOffset)return{};let w=Lo(s),y=Zn(l),b=Lo(l)===l,v=await(a.isRTL==null?void 0:a.isRTL(c.floating)),k=u||(b||!m?[Gr(l)]:ah(l)),C=f!=="none";!u&&C&&k.push(...lh(l,m,f,v));let _=[l,...k],L=await a.detectOverflow(t,g),Z=[],G=((o=r.flip)==null?void 0:o.overflows)||[];if(d&&Z.push(L[w]),p){let R=ih(s,i,v);Z.push(L[R[0]],L[R[1]])}if(G=[...G,{placement:s,overflows:Z}],!Z.every(R=>R<=0)){var le,ze;let R=(((le=r.flip)==null?void 0:le.index)||0)+1,B=_[R];if(B&&(!(p==="alignment"?y!==Zn(B):!1)||G.every(Y=>Zn(Y.placement)===y?Y.overflows[0]>0:!0)))return{data:{index:R,overflows:G},reset:{placement:B}};let K=(ze=G.filter(ee=>ee.overflows[0]<=0).sort((ee,Y)=>ee.overflows[1]-Y.overflows[1])[0])==null?void 0:ze.placement;if(!K)switch(h){case"bestFit":{var ve;let ee=(ve=G.filter(Y=>{if(C){let Q=Zn(Y.placement);return Q===y||Q==="y"}return!0}).map(Y=>[Y.placement,Y.overflows.filter(Q=>Q>0).reduce((Q,We)=>Q+We,0)]).sort((Y,Q)=>Y[1]-Q[1])[0])==null?void 0:ve[0];ee&&(K=ee);break}case"initialPlacement":K=l;break}if(s!==K)return{reset:{placement:K}}}return{}}}};var x1=new Set(["left","top"]);async function k1(e,t){let{placement:n,platform:o,elements:s}=e,r=await(o.isRTL==null?void 0:o.isRTL(s.floating)),i=Lo(n),l=rs(n),a=Zn(n)==="y",c=x1.has(i)?-1:1,d=r&&a?-1:1,p=ss(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return l&&typeof f=="number"&&(h=l==="end"?f*-1:f),a?{x:h*d,y:u*c}:{x:u*c,y:h*d}}var mh=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:s,y:r,placement:i,middlewareData:l}=t,a=await k1(t,e);return i===((n=l.offset)==null?void 0:n.placement)&&(o=l.arrow)!=null&&o.alignmentOffset?{}:{x:s+a.x,y:r+a.y,data:{...a,placement:i}}}}},fh=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:s,platform:r}=t,{mainAxis:i=!0,crossAxis:l=!1,limiter:a={fn:y=>{let{x:b,y:v}=y;return{x:b,y:v}}},...c}=ss(e,t),d={x:n,y:o},p=await r.detectOverflow(t,c),u=Zn(s),h=ac(u),f=d[h],m=d[u],g=(y,b)=>ic(b+p[y==="y"?"top":"left"],b,b-p[y==="y"?"bottom":"right"]);i&&(f=g(h,f)),l&&(m=g(u,m));let w=a.fn({...t,[h]:f,[u]:m});return{...w,data:{x:w.x-n,y:w.y-o,enabled:{[h]:i,[u]:l}}}}}};var gh=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:s,elements:r}=t,{apply:i=()=>{},...l}=ss(e,t),a=await s.detectOverflow(t,l),c=Lo(n),d=rs(n),p=Zn(n)==="y",{width:u,height:h}=o.floating,f,m;c==="top"||c==="bottom"?(f=c,m=d===(await(s.isRTL==null?void 0:s.isRTL(r.floating))?"start":"end")?"left":"right"):(m=c,f=d==="end"?"top":"bottom");let g=h-a.top-a.bottom,w=u-a.left-a.right,y=Un(h-a[f],g),b=Un(u-a[m],w),v=t.middlewareData.shift,k=!v,C=y,_=b;v!=null&&v.enabled.x&&(_=w),v!=null&&v.enabled.y&&(C=g),k&&!d&&(p?_=u-2*En(a.left,a.right):C=h-2*En(a.top,a.bottom)),await i({...t,availableWidth:_,availableHeight:C});let L=await s.getDimensions(r.floating);return u!==L.width||h!==L.height?{reset:{rects:!0}}:{}}}};function ga(){return typeof window<"u"}function ls(e){return wh(e)?(e.nodeName||"").toLowerCase():"#document"}function Ut(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Kn(e){var t;return(t=(wh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function wh(e){return ga()?e instanceof Node||e instanceof Ut(e).Node:!1}function $n(e){return ga()?e instanceof Element||e instanceof Ut(e).Element:!1}function co(e){return ga()?e instanceof HTMLElement||e instanceof Ut(e).HTMLElement:!1}function bh(e){return!ga()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Ut(e).ShadowRoot}function Xr(e){let{overflow:t,overflowX:n,overflowY:o,display:s}=Ln(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&s!=="inline"&&s!=="contents"}function vh(e){return/^(table|td|th)$/.test(ls(e))}function qr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var S1=/transform|translate|scale|rotate|perspective|filter/,C1=/paint|layout|strict|content/,as=e=>!!e&&e!=="none",cc;function Zs(e){let t=$n(e)?Ln(e):e;return as(t.transform)||as(t.translate)||as(t.scale)||as(t.rotate)||as(t.perspective)||!ba()&&(as(t.backdropFilter)||as(t.filter))||S1.test(t.willChange||"")||C1.test(t.contain||"")}function yh(e){let t=Ao(e);for(;co(t)&&!Ks(t);){if(Zs(t))return t;if(qr(t))return null;t=Ao(t)}return null}function ba(){return cc==null&&(cc=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),cc}function Ks(e){return/^(html|body|#document)$/.test(ls(e))}function Ln(e){return Ut(e).getComputedStyle(e)}function Yr(e){return $n(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ao(e){if(ls(e)==="html")return e;let t=e.assignedSlot||e.parentNode||bh(e)&&e.host||Kn(e);return bh(t)?t.host:t}function xh(e){let t=Ao(e);return Ks(t)?(e.ownerDocument||e).body:co(t)&&Xr(t)?t:xh(t)}function lo(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let s=xh(e),r=s===((o=e.ownerDocument)==null?void 0:o.body),i=Ut(s);if(r){let l=wa(i);return t.concat(i,i.visualViewport||[],Xr(s)?s:[],l&&n?lo(l):[])}else return t.concat(s,lo(s,[],n))}function wa(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Ch(e){let t=Ln(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,s=co(e),r=s?e.offsetWidth:n,i=s?e.offsetHeight:o,l=Zr(n)!==r||Zr(o)!==i;return l&&(n=r,o=i),{width:n,height:o,$:l}}function pc(e){return $n(e)?e:e.contextElement}function Xs(e){let t=pc(e);if(!co(t))return Gn(1);let n=t.getBoundingClientRect(),{width:o,height:s,$:r}=Ch(t),i=(r?Zr(n.width):n.width)/o,l=(r?Zr(n.height):n.height)/s;return(!i||!Number.isFinite(i))&&(i=1),(!l||!Number.isFinite(l))&&(l=1),{x:i,y:l}}var E1=Gn(0);function Eh(e){let t=Ut(e);return!ba()||!t.visualViewport?E1:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function $1(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===Ut(e)}function cs(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let s=e.getBoundingClientRect(),r=pc(e),i=Gn(1);t&&(o?$n(o)&&(i=Xs(o)):i=Xs(e));let l=$1(r,n,o)?Eh(r):Gn(0),a=(s.left+l.x)/i.x,c=(s.top+l.y)/i.y,d=s.width/i.x,p=s.height/i.y;if(r&&o){let u=Ut(r),h=$n(o)?Ut(o):o,f=u,m=wa(f);for(;m&&h!==f;){let g=Xs(m),w=m.getBoundingClientRect(),y=Ln(m),b=w.left+(m.clientLeft+parseFloat(y.paddingLeft))*g.x,v=w.top+(m.clientTop+parseFloat(y.paddingTop))*g.y;a*=g.x,c*=g.y,d*=g.x,p*=g.y,a+=b,c+=v,f=Ut(m),m=wa(f)}}return is({width:d,height:p,x:a,y:c})}function va(e,t){let n=Yr(e).scrollLeft;return t?t.left+n:cs(Kn(e)).left+n}function $h(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-va(e,n),s=n.top+t.scrollTop;return{x:o,y:s}}function L1(e){let{elements:t,rect:n,offsetParent:o,strategy:s}=e,r=s==="fixed",i=Kn(o),l=t?qr(t.floating):!1;if(o===i||l&&r)return n;let a={scrollLeft:0,scrollTop:0},c=Gn(1),d=Gn(0),p=co(o);if((p||!r)&&((ls(o)!=="body"||Xr(i))&&(a=Yr(o)),p)){let h=cs(o);c=Xs(o),d.x=h.x+o.clientLeft,d.y=h.y+o.clientTop}let u=i&&!p&&!r?$h(i,a):Gn(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-a.scrollLeft*c.x+d.x+u.x,y:n.y*c.y-a.scrollTop*c.y+d.y+u.y}}function A1(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function M1(e){let t=Yr(e),n=e.ownerDocument.body,o=En(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),s=En(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),r=-t.scrollLeft+va(e),i=-t.scrollTop;return Ln(n).direction==="rtl"&&(r+=En(e.clientWidth,n.clientWidth)-o),{width:o,height:s,x:r,y:i}}var T1=25;function O1(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",s=Ut(e),r=Kn(e),i=s.visualViewport,l=r.clientWidth,a=r.clientHeight,c=0,d=0;if(i){let u=!ba()||t==="fixed";o?u||(c=-i.offsetLeft,d=-i.offsetTop):(l=i.width,a=i.height,u&&(c=i.offsetLeft,d=i.offsetTop))}if(va(r)<=0){let u=r.ownerDocument,h=u.body,f=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,g=Math.abs(r.clientWidth-h.clientWidth-m),w=getComputedStyle(r).scrollbarGutter==="stable both-edges"?g/2:g;w<=T1&&(l-=w)}return{width:l,height:a,x:c,y:d}}function R1(e,t){let n=cs(e,!0,t==="fixed"),o=n.top+e.clientTop,s=n.left+e.clientLeft,r=Xs(e),i=e.clientWidth*r.x,l=e.clientHeight*r.y,a=s*r.x,c=o*r.y;return{width:i,height:l,x:a,y:c}}function kh(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=O1(e,n,t);else if(t==="document")o=M1(Kn(e));else if($n(t))o=R1(t,n);else{let s=Eh(e);o={x:t.x-s.x,y:t.y-s.y,width:t.width,height:t.height}}return is(o)}function _1(e,t){let n=t.get(e);if(n)return n;let o=lo(e,[],!1).filter(l=>$n(l)&&ls(l)!=="body"),s=null,r=Ln(e).position==="fixed",i=r?Ao(e):e;for(;$n(i)&&!Ks(i);){let l=Ln(i),a=Zs(i),c=s?s.position:r?"fixed":"";!a&&(c==="fixed"||c==="absolute"&&l.position==="static")?o=o.filter(p=>p!==i):s=l,i=Ao(i)}return t.set(e,o),o}function P1(e){let{element:t,boundary:n,rootBoundary:o,strategy:s}=e,i=[...n==="clippingAncestors"?qr(t)?[]:_1(t,this._c):[].concat(n),o],l=kh(t,i[0],s),a=l.top,c=l.right,d=l.bottom,p=l.left;for(let u=1;u<i.length;u++){let h=kh(t,i[u],s);a=En(h.top,a),c=Un(h.right,c),d=Un(h.bottom,d),p=En(h.left,p)}return{width:c-p,height:d-a,x:p,y:a}}function I1(e){let{width:t,height:n}=Ch(e);return{width:t,height:n}}function z1(e,t,n){let o=co(t),s=Kn(t),r=n==="fixed",i=cs(e,!0,r,t),l={scrollLeft:0,scrollTop:0},a=Gn(0);if((o||!r)&&((ls(t)!=="body"||Xr(s))&&(l=Yr(t)),o)){let u=cs(t,!0,r,t);a.x=u.x+t.clientLeft,a.y=u.y+t.clientTop}!o&&s&&(a.x=va(s));let c=s&&!o&&!r?$h(s,l):Gn(0),d=i.left+l.scrollLeft-a.x-c.x,p=i.top+l.scrollTop-a.y-c.y;return{x:d,y:p,width:i.width,height:i.height}}function dc(e){return Ln(e).position==="static"}function Sh(e,t){if(!co(e)||Ln(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Kn(e)===n&&(n=n.ownerDocument.body),n}function Lh(e,t){let n=Ut(e);if(qr(e))return n;if(!co(e)){let s=Ao(e);for(;s&&!Ks(s);){if($n(s)&&!dc(s))return s;s=Ao(s)}return n}let o=Sh(e,t);for(;o&&vh(o)&&dc(o);)o=Sh(o,t);return o&&Ks(o)&&dc(o)&&!Zs(o)?n:o||yh(e)||n}var F1=async function(e){let t=this.getOffsetParent||Lh,n=this.getDimensions,o=await n(e.floating);return{reference:z1(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function N1(e){return Ln(e).direction==="rtl"}var Jr={convertOffsetParentRelativeRectToViewportRelativeRect:L1,getDocumentElement:Kn,getClippingRect:P1,getOffsetParent:Lh,getElementRects:F1,getClientRects:A1,getDimensions:I1,getScale:Xs,isElement:$n,isRTL:N1};function Ah(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function B1(e,t,n){let o=null,s,r=Kn(e);function i(){var d;clearTimeout(s),(d=o)==null||d.disconnect(),o=null}function l(d,p){d===void 0&&(d=!1),p===void 0&&(p=1),i();let u=e.getBoundingClientRect(),{left:h,top:f,width:m,height:g}=u;if(d||t(),!m||!g)return;let w=Kr(f),y=Kr(r.clientWidth-(h+m)),b=Kr(r.clientHeight-(f+g)),v=Kr(h),C={rootMargin:-w+"px "+-y+"px "+-b+"px "+-v+"px",threshold:En(0,Un(1,p))||1},_=!0;function L(Z){let G=Z[0].intersectionRatio;if(!Ah(u,e.getBoundingClientRect()))return l();if(G!==p){if(!_)return l();G?l(!1,G):s=setTimeout(()=>{l(!1,1e-7)},1e3)}_=!1}try{o=new IntersectionObserver(L,{...C,root:r.ownerDocument})}catch{o=new IntersectionObserver(L,C)}o.observe(e)}let a=Ut(e),c=()=>l(n);return a.addEventListener("resize",c),l(!0),()=>{a.removeEventListener("resize",c),i()}}function Mh(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:s=!0,ancestorResize:r=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:a=!1}=o,c=pc(e),d=s||r?[...c?lo(c):[],...t?lo(t):[]]:[];d.forEach(w=>{s&&w.addEventListener("scroll",n),r&&w.addEventListener("resize",n)});let p=c&&l?B1(c,n,r):null,u=-1,h=null;i&&(h=new ResizeObserver(w=>{let[y]=w;y&&y.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var b;(b=h)==null||b.observe(t)})),n()}),c&&!a&&h.observe(c),t&&h.observe(t));let f,m=a?cs(e):null;a&&g();function g(){let w=cs(e);m&&!Ah(m,w)&&n(),m=w,f=requestAnimationFrame(g)}return n(),()=>{var w;d.forEach(y=>{s&&y.removeEventListener("scroll",n),r&&y.removeEventListener("resize",n)}),p?.(),(w=h)==null||w.disconnect(),h=null,a&&cancelAnimationFrame(f)}}var Th=mh;var Oh=fh,Rh=hh,uc=gh;var _h=uh;var Ph=(e,t,n)=>{let o=new Map,s=n??{},r={...Jr,...s.platform,_c:o};return ph(e,t,{...s,platform:r})};function Ih(e){return D1(e)}function hc(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function D1(e){for(let t=e;t;t=hc(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=hc(e);t;t=hc(t)){if(!(t instanceof Element))continue;let n=getComputedStyle(t);if(n.display!=="contents"&&(n.position!=="static"||Zs(n)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function zh(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var H1=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),De=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes("top")||this.placement.includes("bottom"),o=0,s=0,r=0,i=0,l=0,a=0,c=0,d=0;n?e.top<t.top?(o=e.left,s=e.bottom,r=e.right,i=e.bottom,l=t.left,a=t.top,c=t.right,d=t.top):(o=t.left,s=t.bottom,r=t.right,i=t.bottom,l=e.left,a=e.top,c=e.right,d=e.top):e.left<t.left?(o=e.right,s=e.top,r=t.left,i=t.top,l=e.right,a=e.bottom,c=t.left,d=t.bottom):(o=t.right,s=t.top,r=e.left,i=e.top,l=t.right,a=t.bottom,c=e.left,d=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${l}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${a}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=H1,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||zh(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Mh(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[Th({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(uc({apply:({rects:o})=>{let s=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${o.reference.width}px`:"",this.popup.style.height=r?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!zh(this.anchor)&&this.boundary==="scroll"&&(t=lo(this.anchorEl).filter(o=>o instanceof Element)),this.flip&&e.push(Rh({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(Oh({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(uc({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(_h({element:this.arrowEl,padding:this.arrowPadding}));let n=this.SUPPORTS_POPOVER?o=>Jr.getOffsetParent(o,Ih):Jr.getOffsetParent;Ph(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Jr,getOffsetParent:n}}).then(({x:o,y:s,middlewareData:r,placement:i})=>{let l=this.localize.dir()==="rtl",a={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${o}px`,top:`${s}px`}),this.arrow){let c=r.arrow.x,d=r.arrow.y,p="",u="",h="",f="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=l?m:"",f=l?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=l?"":m,f=l?m:"",h=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",p=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:p,right:u,bottom:h,left:f,[a]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new nh)}render(){return fe`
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
        ${this.arrow?fe`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};De.css=oh;x([ke(".popup")],De.prototype,"popup",2);x([ke(".arrow")],De.prototype,"arrowEl",2);x([E({attribute:!1,type:Boolean})],De.prototype,"SUPPORTS_POPOVER",2);x([E()],De.prototype,"anchor",2);x([E({type:Boolean,reflect:!0})],De.prototype,"active",2);x([E({reflect:!0})],De.prototype,"placement",2);x([E()],De.prototype,"boundary",2);x([E({type:Number})],De.prototype,"distance",2);x([E({type:Number})],De.prototype,"skidding",2);x([E({type:Boolean})],De.prototype,"arrow",2);x([E({attribute:"arrow-placement"})],De.prototype,"arrowPlacement",2);x([E({attribute:"arrow-padding",type:Number})],De.prototype,"arrowPadding",2);x([E({type:Boolean})],De.prototype,"flip",2);x([E({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],De.prototype,"flipFallbackPlacements",2);x([E({attribute:"flip-fallback-strategy"})],De.prototype,"flipFallbackStrategy",2);x([E({type:Object})],De.prototype,"flipBoundary",2);x([E({attribute:"flip-padding",type:Number})],De.prototype,"flipPadding",2);x([E({type:Boolean})],De.prototype,"shift",2);x([E({type:Object})],De.prototype,"shiftBoundary",2);x([E({attribute:"shift-padding",type:Number})],De.prototype,"shiftPadding",2);x([E({attribute:"auto-size"})],De.prototype,"autoSize",2);x([E()],De.prototype,"sync",2);x([E({type:Object})],De.prototype,"autoSizeBoundary",2);x([E({attribute:"auto-size-padding",type:Number})],De.prototype,"autoSizePadding",2);x([E({attribute:"hover-bridge",type:Boolean})],De.prototype,"hoverBridge",2);De=x([Be("wa-popup")],De);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xn=class extends Ke{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){ya(e.target)?.classList.add("button-focus")}handleBlur(e){ya(e.target)?.classList.remove("button-focus")}handleMouseOver(e){ya(e.target)?.classList.add("button-hover")}handleMouseOut(e){ya(e.target)?.classList.remove("button-hover")}render(){return fe`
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
    `}};Xn.css=[Fh];x([ke("slot")],Xn.prototype,"defaultSlot",2);x([st()],Xn.prototype,"disableRole",2);x([st()],Xn.prototype,"hasOutlined",2);x([E()],Xn.prototype,"label",2);x([E({reflect:!0})],Xn.prototype,"orientation",2);x([Ee(["label","disableRole"])],Xn.prototype,"handleLabelChange",1);Xn=x([Be("wa-button-group")],Xn);function ya(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var It=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let n of t)n.type==="attributes"&&n.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(o=>{if(!(o instanceof HTMLElement))return!1;let s=o.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(s)?!0:o instanceof bt?!("disabled"in o)||!o.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(n=>{n!==this&&n.open&&(n.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Hs;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let n=rc(getComputedStyle(this.body).getPropertyValue("--show-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await sc(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Ws)}else{let t=new Vs;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let n=rc(getComputedStyle(this.body).getPropertyValue("--hide-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await sc(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new js)}}async show(){if(!(this.open||this.disabled))return this.open=!0,io(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,io(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return fe`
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
    `}};It.css=Nh;x([ke("details")],It.prototype,"details",2);x([ke("summary")],It.prototype,"header",2);x([ke(".body")],It.prototype,"body",2);x([ke(".expand-icon-slot")],It.prototype,"expandIconSlot",2);x([st()],It.prototype,"isAnimating",2);x([E({type:Boolean,reflect:!0})],It.prototype,"open",2);x([E()],It.prototype,"summary",2);x([E({reflect:!0})],It.prototype,"name",2);x([E({type:Boolean,reflect:!0})],It.prototype,"disabled",2);x([E({reflect:!0})],It.prototype,"appearance",2);x([E({attribute:"icon-placement",reflect:!0})],It.prototype,"iconPlacement",2);x([Ee("open",{waitUntilFirstUpdate:!0})],It.prototype,"handleOpenChange",1);It=x([Be("wa-details")],It);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*mc(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*mc(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Dh(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&U1(t)})}var V1=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),j1=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),W1=e=>{let t=e?.localName;if(!t||!!!V1.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let o=e.type;return!!j1.get(o)};function U1(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),o=n.find(s=>s.type==="submit");if(o){if(o.matches(":disabled"))return;["input","button"].includes(o.localName)?t.requestSubmit(o):o.click();return}n.filter(W1).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function G1(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var fc=typeof window<"u"&&"ontouchstart"in window,Qr=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;this.isDragging||!fc&&n.buttons>1||(this.isDragging=!0,n instanceof PointerEvent&&G1(this.element,n),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(o,s))},this.handleDragStop=n=>{let o="changedTouches"in n?n.changedTouches[0].clientX:n.clientX,s="changedTouches"in n?n.changedTouches[0].clientY:n.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(o,s)},this.handleDragMove=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;window.getSelection()?.removeAllRanges(),this.options.move(o,s)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),fc&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),fc&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var Hh="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Vh=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=Hh[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ln(e,t,n){let o=s=>Object.is(s,-0)?0:s;return e<t?o(t):e>n?o(n):o(e)}function jh(e=""){return`${e}${Vh()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Wh="important",Z1=" !"+Wh,ds=So(class extends Vn{constructor(e){if(super(e),e.type!==rn.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let o=e[n];return o==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?n.removeProperty(o):n[o]=null);for(let o in t){let s=t[o];if(s!=null){this.ft.add(o);let r=typeof s=="string"&&s.endsWith(Z1);o.includes("-")||r?n.setProperty(o,r?s.slice(0,-11):s,r?Wh:""):n[o]=s}}return Et}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function gc(e,t,n){let o=(e-t)/n;return Math.abs(o-Math.round(o))>1e-9}var K1=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},n=(o,s,r,i)=>{if(typeof document>"u")return"";let l=document.createElement("input");return l.type="range",l.min=String(s),l.max=String(r),l.step=String(i),l.value=String(o),l.checkValidity(),l.validationMessage};if(e.isRange){let o=e.minValue,s=e.maxValue;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(s>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(s,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let r=gc(o,e.min,e.step),i=gc(s,e.min,e.step);if(r||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let l=r?o:s;return t.message=n(l,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let o=e.value;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(o>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&gc(o,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=n(o,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),Le=class extends bt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Eo(this,"hint","label"),this.localize=new ut(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,K1()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return ln(t,this.min,this.max)}let e=this._value??this.defaultValue;return ln(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){jn(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new Qr(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Qr(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Qr(this.track,{start:(t,n)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let o=this.getValueFromCoordinates(t,n),s=Math.abs(o-this.minValue),r=Math.abs(o-this.maxValue);if(s===r)if(o>this.maxValue)this.activeThumb="max";else if(o<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",l=this.orientation==="vertical",a=l?n:t,c=this.lastTrackPosition||a;this.lastTrackPosition=a;let d=a>c!==i&&!l||a<c&&l;this.activeThumb=d?"max":"min"}else this.activeThumb=s<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,n,this.activeThumb),this.showRangeTooltips()},move:(t,n)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,n,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Qr(this.slider,{start:(t,n)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,n),this.showTooltip()},move:(t,n)=>{this.setValueFromCoordinates(t,n)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=ln(this.minValue,this.min,this.maxValue),this.maxValue=ln(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),n=Number(this.min),o=Number(this.max);e=Math.round((e-n)/t)*t+n,e=ln(e,n,o);let s=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(s(t),s(n))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let n=this.localize.dir()==="rtl",o=this.orientation==="vertical",{top:s,right:r,bottom:i,left:l,height:a,width:c}=this.trackBoundingClientRect,d=o?t:e,p=o?{start:s,end:i,size:a}:{start:l,end:r,size:c},h=(o||n?p.end-d:d-p.start)/p.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",n=e.target;if(this.disabled||this.readonly||this.isRange&&(n===this.thumbMin?this.activeThumb="min":n===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let o=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,s=o;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),s=this.clampAndRoundToStep(o+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),s=this.clampAndRoundToStep(o-this.step);break;case"Home":e.preventDefault(),s=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),s=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let r=Math.max(o+(this.max-this.min)/10,o+this.step);s=this.clampAndRoundToStep(r);break;case"PageDown":e.preventDefault();let i=Math.min(o-(this.max-this.min)/10,o-this.step);s=this.clampAndRoundToStep(i);break;case"Enter":Dh(e,this);return}s!==o&&(this.isRange?(this.activeThumb==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),this.updateFormValue()):this.value=ln(s,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let n=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,n){let o=this.getValueFromCoordinates(e,t),s=n==="min"?this.minValue:this.maxValue;n==="min"?o>this.maxValue?(this.maxValue=o,this.minValue=o):this.minValue=Math.max(this.min,o):o<this.minValue?(this.minValue=o,this.maxValue=o):this.maxValue=Math.min(this.max,o),s!==(n==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of mc())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=ln(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=ln(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=this.hasSlotController.test("reference"),r=Xe({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let l=fe`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Xe({vh:!n,"has-label":n})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,a=fe`
      <div
        id="hint"
        part="hint"
        class=${Xe({"has-slotted":o})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?fe`
          <div id="markers" part="markers">
            ${i.map(u=>fe`<span part="marker" class="marker" style=${ds({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",d=s?fe`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",p=(u,h)=>this.withTooltip?fe`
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
          `:"";if(this.isRange){let u=ln(this.getPercentageFromValue(this.minValue),0,100),h=ln(this.getPercentageFromValue(this.maxValue),0,100);return fe`
        ${l}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${ds({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${ds({"--position":`${u}%`})}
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
              style=${ds({"--position":`${h}%`})}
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

          ${d} ${a}
        </div>

        ${p("thumb-min",this.minValue)} ${p("thumb-max",this.maxValue)}
      `}else{let u=ln(this.getPercentageFromValue(this.value),0,100),h=ln(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return fe`
        ${l}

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
              style=${ds({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${ds({"--position":`${u}%`})}></span>
          </div>

          ${d} ${a}
        </div>

        ${p("thumb",this.value)}
      `}}};Le.formAssociated=!0;Le.observeSlots=!0;Le.css=[Wn,Ds,Bh];x([ke("#slider")],Le.prototype,"slider",2);x([ke("#thumb")],Le.prototype,"thumb",2);x([ke("#thumb-min")],Le.prototype,"thumbMin",2);x([ke("#thumb-max")],Le.prototype,"thumbMax",2);x([ke("#track")],Le.prototype,"track",2);x([ke("#tooltip")],Le.prototype,"tooltip",2);x([E()],Le.prototype,"label",2);x([E({attribute:"hint"})],Le.prototype,"hint",2);x([E({reflect:!0})],Le.prototype,"name",2);x([E({type:Number,attribute:"min-value"})],Le.prototype,"minValue",2);x([E({type:Number,attribute:"max-value"})],Le.prototype,"maxValue",2);x([E({attribute:"value",reflect:!0,type:Number})],Le.prototype,"defaultValue",2);x([st()],Le.prototype,"value",1);x([E({type:Boolean,reflect:!0})],Le.prototype,"range",2);x([E({type:Boolean})],Le.prototype,"disabled",2);x([E({type:Boolean,reflect:!0})],Le.prototype,"readonly",2);x([E({reflect:!0})],Le.prototype,"orientation",2);x([E({reflect:!0})],Le.prototype,"size",2);x([Ee("size")],Le.prototype,"handleSizeChange",1);x([E({attribute:"indicator-offset",type:Number})],Le.prototype,"indicatorOffset",2);x([E({type:Number})],Le.prototype,"min",2);x([E({type:Number})],Le.prototype,"max",2);x([E({type:Number})],Le.prototype,"step",2);x([E({type:Boolean})],Le.prototype,"autofocus",2);x([E({attribute:"tooltip-distance",type:Number})],Le.prototype,"tooltipDistance",2);x([E({attribute:"tooltip-placement",reflect:!0})],Le.prototype,"tooltipPlacement",2);x([E({attribute:"with-markers",type:Boolean})],Le.prototype,"withMarkers",2);x([E({attribute:"with-tooltip",type:Boolean})],Le.prototype,"withTooltip",2);x([E({attribute:"with-label",type:Boolean})],Le.prototype,"withLabel",2);x([E({attribute:"with-hint",type:Boolean})],Le.prototype,"withHint",2);x([E({attribute:!1})],Le.prototype,"valueFormatter",2);Le=x([Be("wa-slider")],Le);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Gh(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var rt=class extends Ke{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&ua(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,n=!!(t&&this.anchor&&Gh(this.anchor,t)),o=!!(t&&Gh(this,t));n||o||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=jh("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Us(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let o=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);o.includes(t)||(o.push(t),e.setAttribute("aria-labelledby",o.join(" ")))}removeFromAriaLabelledBy(e,t){let s=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==t);s.length>0?e.setAttribute("aria-labelledby",s.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Hs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),pa(this)),this.body.hidden=!1,this.popup.active=!0,await Gs(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Ws)}else{let e=new Vs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Us(this),await Gs(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new js)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,n=this.anchor;if(t===n)return;this.dismissedByPress=!1;let{signal:o}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:o}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:o}),t.addEventListener("click",this.handleClick,{signal:o}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:o}),t.addEventListener("mouseover",this.handleMouseOver,{signal:o}),t.addEventListener("mouseout",this.handleMouseOut,{signal:o})),n&&(this.removeFromAriaLabelledBy(n,this.id),n.removeEventListener("blur",this.handleBlur,{capture:!0}),n.removeEventListener("focus",this.handleFocus,{capture:!0}),n.removeEventListener("click",this.handleClick),n.removeEventListener("pointerdown",this.handlePointerDown),n.removeEventListener("mouseover",this.handleMouseOver),n.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,io(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,io(this,"wa-after-hide")}render(){return fe`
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
    `}};rt.css=Uh;rt.dependencies={"wa-popup":De};x([ke("slot:not([name])")],rt.prototype,"defaultSlot",2);x([ke(".body")],rt.prototype,"body",2);x([ke("wa-popup")],rt.prototype,"popup",2);x([E()],rt.prototype,"placement",2);x([E({type:Boolean,reflect:!0})],rt.prototype,"disabled",2);x([E({type:Number})],rt.prototype,"distance",2);x([E({type:Boolean,reflect:!0})],rt.prototype,"open",2);x([E({type:Number})],rt.prototype,"skidding",2);x([E({attribute:"show-delay",type:Number})],rt.prototype,"showDelay",2);x([E({attribute:"hide-delay",type:Number})],rt.prototype,"hideDelay",2);x([E()],rt.prototype,"trigger",2);x([E({attribute:"without-arrow",type:Boolean,reflect:!0})],rt.prototype,"withoutArrow",2);x([E()],rt.prototype,"for",2);x([st()],rt.prototype,"anchor",2);x([Ee("open",{waitUntilFirstUpdate:!0})],rt.prototype,"handleOpenChange",1);x([Ee("for")],rt.prototype,"handleForChange",1);x([Ee(["distance","placement","skidding"])],rt.prototype,"handleOptionsChange",1);x([Ee("disabled")],rt.prototype,"handleDisabledChange",1);rt=x([Be("wa-tooltip")],rt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zh=Ce`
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
 */var Kh=So(class extends Vn{constructor(e){if(super(e),e.type!==rn.PROPERTY&&e.type!==rn.ATTRIBUTE&&e.type!==rn.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Zu(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Et||t===Ze)return t;let n=e.element,o=e.name;if(e.type===rn.PROPERTY){if(t===n[o])return Et}else if(e.type===rn.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(o))return Et}else if(e.type===rn.ATTRIBUTE&&n.getAttribute(o)===t+"")return Et;return Ku(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ht=class extends bt{constructor(){super(...arguments),this.hasSlotController=new Eo(this,"hint"),this.localize=new ut(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,sa()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){jn(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,o=this.didSSR&&!this.hasUpdated?null:Kh(this.checked);return fe`
      <label
        part="base switch"
        class=${Xe({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Wt(this.name)}
          value=${Wt(this.value)}
          .checked=${Wt(o)}
          ?checked=${n}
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
    `}};ht.shadowRootOptions={...bt.shadowRootOptions,delegatesFocus:!0};ht.css=[Ds,Wn,Zh];x([ke('input[type="checkbox"]')],ht.prototype,"input",2);x([E()],ht.prototype,"title",2);x([E({reflect:!0})],ht.prototype,"name",2);x([E({reflect:!0})],ht.prototype,"value",1);x([E({reflect:!0})],ht.prototype,"size",2);x([Ee("size")],ht.prototype,"handleSizeChange",1);x([E({type:Boolean})],ht.prototype,"disabled",2);x([E({type:Boolean,attribute:!1})],ht.prototype,"checked",1);x([E({type:Boolean,attribute:"checked",reflect:!0})],ht.prototype,"defaultChecked",2);x([E({type:Boolean,reflect:!0})],ht.prototype,"required",2);x([E({attribute:"hint"})],ht.prototype,"hint",2);x([E({attribute:"with-hint",type:Boolean})],ht.prototype,"withHint",2);x([Ee(["checked","defaultChecked"])],ht.prototype,"handleStateChange",1);x([Ee("disabled",{waitUntilFirstUpdate:!0})],ht.prototype,"handleDisabledChange",1);ht=x([Be("wa-switch")],ht);ht.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var qh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Yh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Jh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Qh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var em='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var tm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var nm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var om='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var sm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var rm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var im='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var am='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var lm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var cm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var dm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var pm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var um='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var hm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var fm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var gm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var bm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var wm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var vm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var ym='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var xm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var km='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var xa={"chevron-down":Xh,"chevron-up":qh,"chevron-left":Yh,"chevron-right":Jh,check:Qh,xmark:em,"circle-xmark":tm,minus:nm,plus:om,eye:sm,"eye-slash":rm,"grip-vertical":im,ellipsis:am,"arrow-up":lm,"arrow-down":cm,"arrow-left":dm,"arrow-right":pm,trash:um,pencil:hm,undo:mm,"text-b":fm,"text-italic":gm,"text-underline":bm,"text-aa":wm,"text-align-left":vm,"text-align-center":ym,"text-align-right":xm,"text-align-justify":km},Sm=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;ca("system",{resolver:(e,t,n,o)=>xa[e]?Sm(xa[e]):Hr.resolver(e,t,n,o),mutator:e=>e.setAttribute("fill","currentColor")});ca("default",{resolver:e=>Sm(xa[e]??xa.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Cm=matchMedia("(prefers-color-scheme: dark)"),Em=()=>document.documentElement.classList.toggle("wa-dark",Cm.matches);Em();Cm.addEventListener("change",Em);var bc={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function wc(e,t){return!bc[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function $m(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var S2=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,C2={round:"999px",soft:"8px",square:"0"};function Lm(e){if(!e)return[];let t=e.show==="icons",n=e.size?`${e.size}px`:t?"20px":"1.15em",o=[];o.push(`[data-mw-icon] {
  position: relative;
  --mw-ic-size: ${n};
}`),o.push(`[data-mw-icon] > svg {
  display: none !important;
}`),o.push(`[data-mw-icon]::before {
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
}`);for(let[s,r]of Object.entries(bc))o.push(`[data-mw-icon="${s}"] {
  --mw-ic: ${S2(r)};
}`);if(t&&o.push(`[data-mw-icon] {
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
  height: calc(var(--mw-ic-size) + 16px) !important;`:"";o.push(`[data-mw-icon] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  padding: ${s} !important;${r}
  background: color-mix(in srgb, var(--color-primary) 14%, transparent) !important;
  border-radius: ${C2[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return o}function Mo(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function vc(e,t){let n=e.fields[t];return n?`<!-- |field_${n}| -->`:null}function Am(e,t){let n=t.slice(4);if(!(n in e))throw new Error(`Missing renderer value {{${t}}}`);return e[n]}function Mm(e,t,n){if(n.includes("|"))return n.split("|").some(o=>Mm(e,t,o));if(n.startsWith("raw:"))return Am(t,n).trim()!=="";if(n.startsWith("field:"))return vc(e,n.slice(6))!==null;if(n==="board.tagline")return e.board.tagline.trim()!=="";if(n==="board.name")return!0;if(n.startsWith("image:")){let o=n.slice(6);if(o!=="header"&&o!=="background")throw new Error(`Unknown image {{#if ${n}}}`);return!!e.images[o]}throw new Error(`Unknown condition {{#if ${n}}}`)}function To(e,t,n={}){let o=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,s=e;for(let r="";r!==s;)r=s,s=s.replace(o,(i,l,a,c)=>Mm(t,n,a)!==(l==="if")?"":l==="if"&&a.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(s=s.replace(/\{\{([\w:.-]+)\}\}/g,(r,i)=>{if(i.startsWith("raw:"))return Am(n,i);if(i==="board.name")return Mo(t.board.name);if(i==="board.tagline")return Mo(t.board.tagline);if(i.startsWith("field:")){let l=vc(t,i.slice(6));return l?`<span class="mw-fv" data-mw-empty>${l}</span>`:""}if(i.startsWith("fieldlink:")){let l=vc(t,i.slice(10));return l?`<span class="mw-link-src" data-mw-empty hidden>${l}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(s))throw new Error("Unclosed or malformed placeholder left in template");return s}function _m(e){return new Set(Object.keys(e.tokens.elements??{}))}var yc=e=>`[data-mw-el="${e}"]`;function ei(e,t){return typeof e=="string"?Ls[e].css:e[t]}var E2={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},$2={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},L2={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},$t=e=>`${Math.round(e*100)/100}px`,A2=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function M2(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${A2(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${$t(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,s]=L2[e.case];t.push(`${o}: ${s}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${$t(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...Om("padding",e.padding,Tm)),t.push(...Om("margin",e.margin,Tm)),t.push(...O2(e.corners)),e.shadows&&!Pm(e.shadows)&&t.push(`box-shadow: ${Im(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let n=P2(e.effects);return e.textShadow&&e.textGradient?n.unshift($2[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${E2[e.textShadow]}`),n.length&&t.push(`filter: ${n.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${$t(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${$t(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(..._2(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${N2[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...V2(e)),t}var Tm=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function Om(e,t,n){return t?n.flatMap(([o,s])=>t[o]!==void 0?[`${e}${s}: ${$t(t[o])}`]:[]):[]}var T2=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function O2(e){return e?T2.flatMap(([t,n])=>e[t]!==void 0?[`${n}: ${$t(e[t])}`]:[]):[]}var R2=["all","top","right","bottom","left"];function _2(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${$t(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${$t(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${$t(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${$t(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${$t(e.minH)}`),t}function P2(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${$t(e.blur)})`);for(let n of["brightness","contrast","saturate","grayscale","sepia"])e[n]!==void 0&&t.push(`${n}(${e[n]}%)`);return t}var ka=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},Pm=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function I2(e,t,n){let o=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${Ls[e].css} ${o}%, transparent)`;let s=e[n].replace("#",""),r=s.length===3?[...s].map(c=>c+c).join(""):s.slice(0,6),[i,l,a]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16));return`rgba(${i}, ${l}, ${a}, ${Math.round(t*100)/100})`}function Im(e,t){return e.length?e.map(n=>{let o=n.angle*Math.PI/180,s=[ka(Math.cos(o)*n.distance),ka(Math.sin(o)*n.distance),ka(n.blur)];return n.spread&&s.push(ka(n.spread)),`${n.inset?"inset ":""}${s.join(" ")} ${I2(n.color,n.strength,t)}`}).join(", "):"none"}var z2={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},F2=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,N2={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function B2(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function xc(e,t,n){let o=[];e.color&&o.push(`color: ${ei(e.color,t)}`);let s=n??ps,r=e.fill?.color?ei(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:s(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[l,a]of D2(e.texture,t))i.push({image:l,size:a,clip:"padding-box"});for(let l of e.fill?.layers??[]){if(l.kind==="gradient"){i.push({image:s(l.gradient),size:"auto",clip:"padding-box"});continue}if(l.strength!==void 0&&l.strength<1){let c=`color-mix(in srgb, ${r??Ls.surface.css} ${Math.round((1-l.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let a=typeof l.size=="string"?l.size:`${l.size.pct}%`;i.push({image:F2(l.url),size:a,clip:"padding-box",position:`${l.x}% ${l.y}%`,repeat:z2[l.repeat],attach:l.fixed?"fixed":"scroll"})}if(!i.length)r&&o.push(`background: ${r}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),r&&o.push(`background-color: ${r}`),o.push(`background-image: ${i.map(l=>l.image).join(", ")}`),o.push(`background-size: ${i.map(l=>l.size).join(", ")}`),i.some(l=>l.position)?(o.push(`background-repeat: ${i.map(l=>l.repeat??"repeat").join(", ")}`,`background-position: ${i.map(l=>l.position??"0 0").join(", ")}`),i.some(l=>l.attach==="fixed")&&o.push(`background-attachment: ${i.map(l=>l.attach??"scroll").join(", ")}`)):o.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let l=i.map(a=>a.clip).join(", ");o.push(`-webkit-background-clip: ${l}`,`background-clip: ${l}`),o.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&o.push(`-webkit-text-stroke: ${$t(e.stroke.width*2)} ${ei(e.stroke.color,t)}`,"paint-order: stroke fill");for(let l of R2){let a=e.borders?.[l];a&&o.push(`${l==="all"?"border":`border-${l}`}: ${$t(a.width)} ${a.style} ${ei(a.color,t)}`)}return e.outline&&o.push(`outline: ${$t(e.outline.width)} ${e.outline.style} ${ei(e.outline.color,t)}`,`outline-offset: ${$t(e.outline.offset)}`),e.shadows&&Pm(e.shadows)&&o.push(`box-shadow: ${Im(e.shadows,t)}`),o}function D2(e,t){let n=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${n} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${n} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${n} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${n} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let o=t==="dark"?1:0,s=Math.round(e.strength*2*100)/100,r=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${o} 0 0 0 0 ${o} 0 0 0 0 ${o} ${s} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[zm(r),"160px 160px"]]}}}var zm=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,H2={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Rm(e,t){let n=`<path d='${H2[e]}'/>`;return zm(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${n}</g>`:n}</svg>`)}function V2(e){let t=e.edge;if(!t)return[];let n=t.size,o=`${n*2}px ${n}px`,s=`${Rm(t.shape,!0)} top center / ${o} repeat-x`,r=`${Rm(t.shape,!1)} bottom center / ${o} repeat-x`,i=(d,p)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${p}px) no-repeat`,l=t.side==="bottom"?[r,i("top",n-1)]:t.side==="top"?[s,i("bottom",n-1)]:[s,r,i("center",2*n-2)],a=[`-webkit-mask: ${l.join(", ")}`,`mask: ${l.join(", ")}`],c=d=>(e.padding?.[d]??e.padding?.all??6)+n;return t.side!=="top"&&a.push(`padding-bottom: ${$t(c("b"))}`),t.side!=="bottom"&&a.push(`padding-top: ${$t(c("t"))}`),a}var kc=(e,t)=>t.length?`${e} {
${t.map(n=>`  ${n} !important;`).join(`
`)}
}`:"";function Fm(e){let t=[],n=e.tokens.themes,o=n.defaultTheme,s=o==="light"?"dark":"light";for(let[r,i]of Object.entries(e.tokens.elements??{}))if(t.push(kc(yc(r),[...M2(i),...xc(i,o)])),t.push(kc(`${yc(r)} img`,B2(i))),n[s]){let l=xc(i,o).join(),a=xc(i,s);a.join()!==l&&t.push(kc(`:root[data-theme="${s}"] ${yc(r)}`,a))}return t.filter(Boolean)}function Sa(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function Ea(e){return`${Math.round(e*1e3)/10}%`}function us(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function tn(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((n,o)=>n.at-o.at)}function ps(e,t=1){let n=r=>t>=1?r:`color-mix(in srgb, ${r} ${Ea(t)}, transparent)`,o=tn(e).map(r=>`${n(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),s=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${s}, ${o})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${s}, ${o})`:`linear-gradient(${e.angle}deg, ${o})`}function j2(e){let t=[];for(let[n,o]of Object.entries(e)){let s=o.blur??(o.fill==="blur"||o.fill==="field"?24:0),r=s?`blur(${vt(s)}) saturate(1.1) var(--bg-filter)`:"none",i=o.fill==="image"&&o.image?`background: url("${o.image}") center / cover no-repeat;`:o.fill==="color"&&o.color?`background: ${o.color};`:o.fill==="gradient"&&o.gradient?`background: ${ps(o.gradient)};`:o.fill==="group"?"background: currentColor;":"";if(n==="header"){i&&t.push(`#logo .mw-box-header {
  ${i.replace(";"," !important;")}
}`);continue}let l=`.mw-cover-${n}`;if(o.fill==="blur"){o.blur!==void 0&&t.push(`${l} .mw-cover-back img {
  filter: ${r} !important;
}`);continue}if(o.fill==="field"){t.push(`${l}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),t.push(`${l}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${r};
}`),o.blur!==void 0&&t.push(`${l}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${r} !important;
}`);continue}i&&(t.push(`${l} .mw-cover-back img {
  display: none !important;
}`),t.push(`${l} .mw-cover-back {
  ${i}
  filter: ${o.fill==="image"?r:"none"};
}`))}return t}function W2(e){if(e.gradient)return ps(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${Ea(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Ca(e,t,n,o,s){return[...o?[`--bg-image: ${ps(o)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...s&&!o?[`--bg-image: ${W2(s.layer)}, url("${s.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${Ea(n.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${Ea(n.panel)}, transparent);`]}var U2={compact:.75,cozy:1,spacious:1.3},G2={none:0,soft:.08,strong:.25};function vt(e){return`${Math.round(e*100)/100}px`}function Bm(e){let t=e.tokens,n=t.typography,o=U2[t.shape.density],s=G2[t.shape.shadow],r=[`--font-decorative: ${Sa(n.headingFont)}, serif;`,`--font-display: ${Sa(n.labelFont??n.bodyFont)}, sans-serif;`,`--font-body: ${Sa(n.bodyFont)}, sans-serif;`,`--font-size-base: ${vt(n.baseSizePx)};`,`--font-size-small: ${vt(n.baseSizePx/n.scaleRatio)};`,`--font-size-medium: ${vt(n.baseSizePx)};`,`--font-size-large: ${vt(n.baseSizePx*n.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${vt(4*o)};`,`--spacing-sm: ${vt(8*o)};`,`--spacing-md: ${vt(16*o)};`,`--spacing-lg: ${vt(24*o)};`,`--spacing-xl: ${vt(36*o)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${hl[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${hl[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${vt(t.shape.radiusPx)};`,`--radius-md: ${vt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${vt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${s});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${s});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${s*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${s*2});`,`--bg-image: ${e.images.background&&us(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,l=i[i.defaultTheme],a=[],c=[],d=t.backgroundDim,p=g=>us(e)==="gradient"?t.backdrop.gradient[g]:void 0,u=g=>{let w=t.backdrop?.overlay?.[g];return w&&e.images.background&&us(e)==="photo"&&w.strength>0?{photo:e.images.background,layer:w}:void 0};a.push(`:root {
  ${[...r,...Ca(l,d[i.defaultTheme],t.panelOpacity[i.defaultTheme],p(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let g of["light","dark"]){let w=i[g];w&&a.push(`:root[data-theme="${g}"] {
  ${Ca(w,d[g],t.panelOpacity[g],p(g),u(g)).join(`
  `)}
}`)}if((i.extra??[]).forEach((g,w)=>{a.push(`:root[data-mw-theme="x${w+1}"] {
  ${Ca(g.colors,d[g.base],t.panelOpacity[g.base],p(g.base),u(g.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let g of["light","dark"]){let w=i[g];a.push(`@media (prefers-color-scheme: ${g}) {
  :root:has(#redirect-screen) {
    ${Ca(w,d[g],t.panelOpacity[g],p(g),u(g)).join(`
    `)}
  }
}`)}let h=g=>Object.entries(t.groupColors).map(([w,y])=>`--group-${w}: ${typeof y=="string"?y:y[g]};`);if(Object.keys(t.groupColors).length){a.push(`:root {
  ${h(i.defaultTheme).join(`
  `)}
}`);for(let g of["light","dark"])i[g]&&a.push(`:root[data-theme="${g}"] {
  ${h(g).join(`
  `)}
}`)}for(let g of Object.keys(t.groupColors)){let w=`.group-${g}`;a.push(`${w},
${w} a:link,
${w} a:visited,
${w} a:hover,
${w} a:focus,
${w} a:active {
  color: var(--group-${g});
}`)}a.push(...j2(t.covers??{})),a.push(...Lm(t.menuIcons)),c.push(...Fm(e));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[g,w]of Object.entries(t.shape.corners??{})){let y=wi.filter(k=>w[k]!==void 0);if(!y.length)continue;let b=y.map(k=>`  border-${f[k]}-radius: ${vt(w[k])} !important;`).join(`
`),v=g==="header"||g==="navigation"?"":`
  overflow: clip;`;a.push(`.mw-box-${g} {
${b}${v}
}`)}for(let[g,w]of Object.entries(t.avatars??{})){let y=K2(w);y.length&&a.push(`.mw-av-${g} img:not([aria-hidden="true"] img) {
${y.map(b=>`  ${b} !important;`).join(`
`)}
}`)}for(let[g,w]of Object.entries(t.typography.spotFonts??{})){let y=Id[g];y&&a.push(`${y} {
  font-family: ${Sa(w)}, var(--font-body) !important;
}`)}a.push(...c);let m=t.typography.copyrightSize;return m&&m!=="jcink"&&a.push(`.copyright {
  font-size: ${jd[m]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(Nm.forEach((g,w)=>{a.push(`:root[data-mw-size="${w+1}"] {
  font-size: ${g*100}%;
  --font-size-base: ${vt(n.baseSizePx*g)};
  --font-size-small: ${vt(n.baseSizePx/n.scaleRatio*g)};
  --font-size-medium: ${vt(n.baseSizePx*g)};
  --font-size-large: ${vt(n.baseSizePx*n.scaleRatio*g)};
}`)}),a.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${Nm.map((g,w)=>`  :root[data-mw-size="${w+1}"] body {
    font-size: ${vt(14*g)};
  }`).join(`
`)}
}`),a.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),a.join(`

`)+`
`}var Nm=[1.125,1.25];function Dm(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(s=>s.font)].filter(s=>!!s))].map(s=>`family=${encodeURIComponent(s).replace(/%20/g,"+")}`).join("&")}&display=swap`}var Z2={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function K2(e){let t=[],n=`var(${Z2[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${n}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${n}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${n}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${n}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${n}`,`outline-color: ${n}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var X2=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Sc=new Set(["script","style","textarea","title"]),q2=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),Y2=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function hs(e,t,n){let o=e.indexOf(n,t);return o<0?e.length:o+n.length}function J2(e,t){let n=t+1;for(;n<e.length;){let o=e[n];if(e.startsWith("<!--",n))n=hs(e,n+4,"-->");else if(e.startsWith("{{",n))n=hs(e,n+2,"}}");else if(o==='"'||o==="'"){let s=n+1;for(;s<e.length&&e[s]!==o;)s=e.startsWith("<!--",s)?hs(e,s+4,"-->"):s+1;n=s+1}else{if(o===">")return n;n++}}return e.length-1}function Q2(e,t){let n=[],o=new Map,s=[],r=[0],i=[],l="",a=d=>{l&&(n.push({k:"text",s:l}),s.push(i.map(p=>p.tok)),l=""),s.push(i.map(p=>p.tok)),n.push(d)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let C=hs(e,c+4,"-->");l+=e.slice(c,C),c=C;continue}if(e.startsWith("<%",c)){let C=hs(e,c+2,"%>");a({k:"raw",s:e.slice(c,C)}),c=C;continue}if(e.startsWith("{{",c)){let C=hs(e,c+2,"}}"),_=e.slice(c,C),L=/^\{\{slot:([\w-]+)\}\}$/.exec(_),Z=/^\{\{#(if|unless) /.exec(_),G=/^\{\{\/(if|unless)\}\}$/.exec(_);L?a({k:"slot",name:L[1]}):Z?a({k:"ifo",s:_,kind:Z[1]}):G?a({k:"ifc",s:_,kind:G[1]}):l+=_,c=C;continue}if(e[c]!=="<"){l+=e[c],c++;continue}let d=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(d){let C=d[1].toLowerCase(),_=i.map(L=>L.tag).lastIndexOf(C);_>=0?(a({k:"close",s:d[0],tag:C}),o.set(i[_].tok,n.length-1),i.length=_,r.length=_+1):l+=d[0],c+=d[0].length;continue}let p=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!p){l+=e[c],c++;continue}let u=p[1].toLowerCase(),h=J2(e,c),f=e.slice(c,h+1),m=X2.has(u)||/\/\s*>$/.test(f),g=i[i.length-1],w=i.length,y=r[w];r[w]=y+1;let b=g?`${g.path}.${y}`:String(y),v=(g?.locked??!1)||Y2(f),k=!v&&!q2.has(u)&&!u.startsWith("mw-")&&!(g&&g.tag==="svg")?`${t}@${b}`:null;if(c=h+1,Sc.has(u)||u==="svg"){let C=u==="svg"?"</svg>":`</${u}`,_=e.indexOf(C,c),L=_<0?e.length:_,Z=_<0?e.length:u==="svg"?_+6:hs(e,_,">");a({k:"open",s:f,tag:u,self:!1,inner:e.slice(c,L),close:e.slice(L,Z),addr:k,jcink:v}),Sc.has(u)&&(r.length=w+1),c=Z;continue}a({k:"open",s:f,tag:u,self:m,addr:k,jcink:v}),m||(i.push({tag:u,path:b,locked:v,tok:n.length-1}),r.length=w+2,r[w+1]=0)}return a({k:"text",s:""}),{toks:n,closes:o,elStack:s}}var eb=(e,t)=>e.length===t.length&&e.every((n,o)=>n===t[o]);function tb(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function Hm(e){return e.some(t=>t.t==="text"&&tb(t.raw)||t.t==="if"&&Hm(t.kids))}function po(e,t){let{toks:n,closes:o,elStack:s}=Q2(e,t),r=new Set,i=new Set,l=[];n.forEach((h,f)=>{if(h.k==="ifo")l.push({tok:f,kind:h.kind});else if(h.k==="ifc"){let m=l.map(b=>b.kind).lastIndexOf(h.kind);if(m<0)return;let g=l[m].tok;l.length=m;let w=s[g],y=s[f];if(eb(w,y))r.add(g),r.add(f);else for(let b of[...w.filter(v=>!y.includes(v)),...y.filter(v=>!w.includes(v))])i.add(b)}});let a=[],c=[],d=()=>c.length?c[c.length-1].node.kids:a,p=h=>{if(!h)return;let f=d(),m=f[f.length-1];m?.t==="text"?m.raw+=h:f.push({t:"text",raw:h})},u=[];n.forEach((h,f)=>{switch(h.k){case"text":p(h.s);break;case"raw":d().push({t:"raw",raw:h.s});break;case"slot":d().push({t:"slot",name:h.name});break;case"ifo":if(!r.has(f))p(h.s);else{let m={t:"if",open:h.s,close:"",kids:[]};d().push(m),c.push({node:m,tok:f})}break;case"ifc":if(!r.has(f))p(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let m=c.pop();m.node.close=h.s}break;case"open":{let m={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};d().push(m),u.push({node:m,tok:f}),h.inner!==void 0?(h.inner&&m.kids.push({t:"raw",raw:h.inner}),m.close=h.close??"",Sc.has(h.tag)&&!m.locked&&(m.locked="script")):h.self||c.push({node:m,tok:f});break}case"close":{let m=c.pop();for(;m&&!(m.node.t==="el"&&o.get(m.tok)===f);)m=c.pop();m&&(m.node.close=h.s);break}}});for(let{node:h,tok:f}of u)h.locked||(i.has(f)?h.locked="if-span":Hm(h.kids)&&(h.locked="text-box"));return a}function Gt(e){let t="";for(let n of e)n.t==="text"||n.t==="raw"?t+=n.raw:n.t==="slot"?t+=`{{slot:${n.name}}}`:t+=n.open+Gt(n.kids)+n.close;return t}function ni(e,t,n,o={},s){let r=po(e,t),i=r.findIndex(u=>u.t==="el"&&(!s||(oi(u.open)??"").split(/\s+/).includes(s)));if(i<0)throw new Error(`${t}: the wrapper has no outer element`);let l=r[i],a=new Map,c=[];for(let[u,h]of Object.entries(o)){for(;;){let f=Cc(l.kids,h.class,[]);if(!f||(h.after?c.push(Gt([f.el])):a.set(u,{html:Gt([f.el]),open:f.el.open,chain:f.chain}),!h.after))break}if(!h.after&&!a.has(u))throw new Error(`${t}: no element of class ${h.class} for "${u}"`)}let d=new Map;$a(l.kids,[],d);let p=[];Um(l.kids,p),p.push(...c);for(let u=0;u<4;u++)for(let h of n){let f=d.get(h.slot);if(!f||d.has(h.holds))continue;let m=new Map;$a(po(h.html,`${t} block`),[],m);let g=m.get(h.holds);g&&d.set(h.holds,[...f,...g])}return{open:l.open,close:l.close,before:Gt(r.slice(0,i)),after:Gt(r.slice(i+1)),chains:d,kept:p,openers:a,kids:l.kids}}function ti(e,t){for(let n of e)if(n.t==="el"){if((oi(n.open)??"").split(/\s+/).includes(t))return n;let o=ti(n.kids,t);if(o)return o}else if(n.t==="if"){let o=ti(n.kids,t);if(o)return o}return null}function Cc(e,t,n){for(let o=0;o<e.length;o++){let s=e[o];if(s.t==="el"){if((oi(s.open)??"").split(/\s+/).includes(t))return e.splice(o,1),{el:s,chain:n};let r=Cc(s.kids,t,[...n,s]);if(r)return r}else if(s.t==="if"){let r=Cc(s.kids,t,n);if(r)return r}}return null}var Wm=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&Wm(t.kids));function Um(e,t){for(let n of e)n.t==="el"&&(Wm(n.kids)?Um(n.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(Gt(n.kids))?t.push(Gt([n])):/\sname=(["'])entry/.test(n.open)&&t.push(Gt([n])))}function $a(e,t,n){for(let o of e)o.t==="slot"?n.set(o.name,t):o.t==="el"?$a(o.kids,[...t,o],n):o.t==="if"&&$a(o.kids,t,n)}var oi=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,nb=new Set(["a","span","strong","em","b","i","small","label"]),ob=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,sb=e=>e?.replace(ob," ").replace(/\s+/g," ").trim()||void 0;function Vm(e,t){let n=t;for(let o=e.length-1;o>=0;o--){let s=sb(oi(e[o].open));if(!s)continue;let r=nb.has(e[o].tag)?"span":"div";n=`<${r} class="${s}" style="display:contents">${n}</${r}>`}return n}function jm(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?`${n};${s[1]}`:n;return e.slice(0,o.index)+`<${o[1]} ${t} style="${i}"${r}${o[3]}>`+e.slice(o.index+o[0].length)}var rb=["welcome"],ib=24,ab=e=>Math.max(1,Math.min(hp,Math.floor(e*bo/ib)));function lb(e){let t=Rn(e),n=new Map,o=new Map;for(let r of e.pieces)xe(r)&&!r.hidden&&o.set(r.id,wo(e,r.id));let s=1;for(let r of t){if(n.has(r))continue;let i=o.get(r)?.filter(l=>t.includes(l))??[];if(i.length){n.set(r,{row:s,span:i.length});continue}n.set(r,{row:s,span:1}),s++}return n}function Gm(e,t,n,o){let s=e.open.replace(/^<([a-zA-Z][\w-]*)/,i=>`${i} data-mw-canvas-root`),r=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${s}
${Zm(t,n,o)}${r}
${e.close}${e.after}`}function Zm(e,t,n,o={}){let s=e.pieces.filter(h=>!h.hidden),r=lb(e),i=Np(s).map(h=>{let{html:f,chain:m}=t(h),g=h.frame,w=[`grid-area: ${g.y+1} / ${g.x+1} / span ${g.h} / span ${g.w}`,`z-index: ${Dt(h)}`];h.ratio&&w.push(`aspect-ratio: ${h.ratio}`);let y=r.get(h.id);y&&w.push(`--mw-pr: ${y.row}`,`--mw-ps: ${y.span}`);let b=Uo(h.phone?{hide:h.phone.hide}:void 0),v=typeof h.entry=="string"?h.entry:h.entry.kind,k=rb.includes(v)?ab(g.h):0,C=k?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${k}`,"overflow: hidden","overflow-wrap: anywhere"]:[];h.who||w.push(...C);let _=["data-mw-cp",xe(h)?"data-mw-panel":"",Ip.includes(v)?"data-mw-words":"",zn(h)?"data-mw-live":"",k?`data-mw-room="${k}"`:"",b.attrs,n?`data-mw-piece="${n}/${h.id}" data-mw-kind="${v}"`:""].filter(Boolean).join(" ");if(h.who){let L=h.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",Z=h.who==="guest"?"display: none; ":"",G=C.length?jm(f,"",C.join("; ")):f;return Vm(m,`<div class="mw-cv-who ${L}" ${_} style="${Z}${w.join("; ")}">${G}</div>`)}return Vm(m,jm(f,_,w.join("; ")))}),l=e.pieces.some(h=>h.who&&!h.hidden),a=l?`--mw-rows: ${Cr(e,"member")}; --mw-rows-g: ${Cr(e,"guest")}`:`--mw-rows: ${Cr(e)}`,c=e.cols?`; --mw-cols: ${e.cols}`:"",d=o.rows?`; grid-template-rows: ${o.rows}`:"",p=o.extra?`; ${o.extra}`:"";return`${`<div class="mw-canvas${o.cls?` ${o.cls}`:""}"${l?' data-mw-g="<!-- |g_id| -->"':""}${n?` data-mw-canvas="${n}"`:""} style="${a}${c}${d}${p}">`}
${i.join(`
`)}
</div>`}function cb(e,t,n,o,s=!1){return Zm(e,n,o?`${o}/${t}`:void 0,{rows:jp(e,Cr(e),bo),cls:`mw-zone mw-zone-${t}`,...s?{extra:`--mw-share: ${tt(e)}`}:{}})}function Km(e,t,n,o,s={}){let r=u=>{let h=t[u],f=on.includes(u),m=cb(h,u,n,o,f&&!s[u]),g=s[u];if(!g)return m;let w=g.open.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-zone-box${f?` style="--mw-share: ${tt(h)}"`:""}`),y=g.kids.filter(b=>b.t==="el"&&/(^|\s)mw-orn(\s|$)/.test(oi(b.open)??""));return`${w}
${m}
${y.length?`${Gt(y)}
`:""}${g.close||`</${g.tag}>`}`},i=u=>!!t[u],l=[],a=e.kids.filter(u=>u.t==="el"&&/\sdata-mw-frame(\s|>|=)/.test(u.open));a.length&&l.push(Gt(a)),e.kept.length&&l.push(e.kept.join(`
`)),i("top")&&l.push(r("top"));let c=on.filter(i),d=/\sdata-mw-frame-scope(\s|>|=)/.test(e.open)?" mw-frame-body":"";c.length&&l.push(`<div class="mw-card-body${d}">
${c.map(r).join(`
`)}
</div>`),i("bottom")&&l.push(r("bottom")),i("mini")&&l.push(r("mini"));let p=e.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-card`);return`${e.before}${p}
${l.join(`
`)}
${e.close}${e.after}`}var Xm=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${Nt}), minmax(0, 1fr));
  grid-auto-rows: ${bo}px;
  min-height: calc(var(--mw-rows) * ${bo}px);
  max-width: ${yr}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

.mw-canvas[data-mw-g='2'] {
  min-height: calc(var(--mw-rows-g) * ${bo}px);
}

/* Cards (L2): zones in normal flow, the body's columns side by side, each as tall as its own
   pieces. A live piece's last row grows with its words (grid-template-rows on the zone). */
[data-mw-card]:not([data-mw-frame-scope]) {
  display: block !important;
}

/* A forum row (L4) keeps its own layout: its image frame and the card's body sit where the
   part puts the frame and the words. */
[data-mw-frame-scope][data-mw-card] > .mw-card-body {
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
}

/* Words over the forum image: the body keeps to its words, so the photo shows above them. */
.mw-forumimg-place-behind [data-mw-frame-scope][data-mw-card] > .mw-card-body {
  flex-grow: 0;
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

/* A line (Foundation's divider) keeps its own thickness, centered in its rows. */
[data-mw-cp].fc-divider {
  height: 2px !important;
  align-self: center;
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
`;function qm(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var Ym=`/* Mini profile on a toggle: the button and the closed state. */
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
`,Jm=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var Qm=e=>e.tokens.toggle?.look==="switch",ef=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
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
`;var db=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,pb=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,tf=e=>[...e.includes("mw-index-categories-tabs")?[db]:[],...e.includes("mw-index-categories-fold")?[pb]:[]];var Aa=["none","botanical","celestial","deco","minimal"];function ub(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Pe=e=>Number(e.toFixed(2));function nn(e,t,n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`}function Tt(e,t,n,o,s){let r=n*Math.PI/180,i=e+Math.cos(r)*o,l=t+Math.sin(r)*o,a=o*.38,c=-Math.sin(r)*a,d=Math.cos(r)*a,p=(e+i)/2,u=(t+l)/2;if(!s)return`<path fill="#000" stroke="none" d="M${Pe(e)} ${Pe(t)} Q${Pe(p+c)} ${Pe(u+d)} ${Pe(i)} ${Pe(l)} Q${Pe(p-c)} ${Pe(u-d)} ${Pe(e)} ${Pe(t)}Z"/>`;let h=-Math.sin(r)*.45,f=Math.cos(r)*.45,m=(g,w,y)=>`M${Pe(e+g)} ${Pe(t+w)} Q${Pe(p+c*y+g)} ${Pe(u+d*y+w)} ${Pe(i)} ${Pe(l)} L${Pe(e+g)} ${Pe(t+w)}Z`;return`<path fill="#000" stroke="none" d="${m(h,f,1)} ${m(-h,-f,-1)}"/>`}function Ec(e,t,n){return`M${Pe(e-n)} ${Pe(t)} a${n} ${n} 0 1 0 ${Pe(n*2)} 0 a${n} ${n} 0 1 0 ${Pe(-n*2)} 0Z`}function qs(e,t,n,o,s,r=0,i=-90){let l=[];for(let c=0;c<n*2;c++){let d=c%2===0?o:s,p=(i+c*180/n)*Math.PI/180;l.push(`${Pe(e+Math.cos(p)*d)} ${Pe(t+Math.sin(p)*d)}`)}let a=`M${l.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${a} ${Ec(e,t,r)}"/>`:`<path fill="#000" stroke="none" d="${a}"/>`}function hb(e,t){let n=t>.6,o=1+Math.round(t*3),s=e()<.5,r=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?i+=Tt(12,16,-60,9,n)+Tt(12,12,-120,9,n):i+=Tt(12,18,-35,8,n)+Tt(12,14,-145,8,n)+Tt(12,10,-90,7,n),s&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let l='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=o;d++){let p=d*(70/(o+1));l+=Tt(100-p-10,10,-150-e()*20,8,n),l+=Tt(100+p+10,10,-30+e()*20,8,n)}let a=Math.floor(e()*3);if(a===0)l+=Tt(100,12,-90,10,n)+Tt(100,12,-45,9,n)+Tt(100,12,-135,9,n),s&&(l+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(a===1)l+=Tt(100,16,-60,12,n)+Tt(100,16,-120,12,n),l+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)l+=Tt(100,12,-90+d*72,8,!1);l+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Ec(100,12,3)} ${Ec(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Tt(6,30,-20,9,n)+Tt(18,8,70,9,n),t>.4&&(c+=Tt(9,18,-45,8,n)+Tt(30,6,30,8,n)),{divider:nn(200,24,l),mark:nn(24,24,i),corner:nn(48,48,c)}}function mb(e,t){let n=[4,5,6,8][Math.floor(e()*4)],o=e()<.4,s=o?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+qs(19,6,4,2.6,.9):qs(12,12,n,10,n>5?4.5:4,t>.6?1.6:0),r=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let d=14+c*(62/r);i+=qs(d,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=qs(200-d,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=o?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':qs(100,12,n,10,n>5?4.5:4);let l='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',a=2+Math.round(t*3);for(let c=0;c<=a;c++){let d=c/a,p=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,u=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;l+=qs(p,u,4,c%2?2:3.2,.9)}return{divider:nn(200,24,i),mark:nn(24,24,s),corner:nn(48,48,l)}}function fb(e,t){let n=3+Math.round(t*4),o=e()<.6,s=(d,p,u)=>{let f="";for(let m=0;m<n;m++){let g=Math.PI-m*Math.PI/n-(m===0?0:.035),w=Math.PI-(m+1)*Math.PI/n+(m===n-1?0:.07/2);f+=`M${Pe(d)} ${Pe(p)} L${Pe(d+Math.cos(g)*u)} ${Pe(p-Math.sin(g)*u)} A${u} ${u} 0 0 1 ${Pe(d+Math.cos(w)*u)} ${Pe(p-Math.sin(w)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},r=(d,p,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${p-u} L${d+u} ${p} L${d} ${p+u} L${d-u} ${p}Z M${d} ${p-u/2} L${d+u/2} ${p} L${d} ${p+u/2} L${d-u/2} ${p}Z M${d} ${p-u/5} L${d+u/5} ${p} L${d} ${p+u/5} L${d-u/5} ${p}Z"/>`,i=o?s(12,20,10):r(12,12,10),l='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';l+=o?s(100,18,10):r(100,12,10),t>.5&&(l+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let a=2+Math.round(t*2),c="";for(let d=0;d<a;d++){let p=4+d*6;c+=`<path stroke-width="1.2" d="M${p} 44 V${p} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+a*6},${4+a*6} ${7+a*6},${1+a*6} ${10+a*6},${4+a*6} ${7+a*6},${7+a*6}"/>`),{divider:nn(200,24,l),mark:nn(24,24,i),corner:nn(48,48,c)}}function gb(e,t){let n=["dot","diamond","bracket"][Math.floor(e()*3)],o=(l,a,c)=>n==="dot"?`<circle fill="#000" stroke="none" cx="${l}" cy="${a}" r="${c}"/>`:n==="diamond"?`<polygon fill="#000" stroke="none" points="${l},${a-c*1.4} ${l+c*1.4},${a} ${l},${a+c*1.4} ${l-c*1.4},${a}"/>`:`<path stroke-width="1.5" d="M${l-c} ${a-c*2} H${l-c*2} V${a+c*2} H${l-c} M${l+c} ${a-c*2} H${l+c*2} V${a+c*2} H${l+c}"/>`,s=o(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+o(100,12,4);t>.4&&(r+=o(8,12,1.6)+o(192,12,1.6)),t>.7&&(r+=o(94,12,1)+o(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:nn(200,24,r),mark:nn(24,24,s),corner:nn(48,48,i)}}function $c(e){let t=e.family;if(!Aa.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let n=ub(e.seed),o=Math.min(1,Math.max(0,e.ornate??.5)),s=t==="botanical"?hb(n,o):t==="celestial"?mb(n,o):t==="deco"?fb(n,o):gb(n,o);return{...s,corner:bb(s.corner)}}function bb(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,n)=>`stroke-width="${Pe(Number(n)*1.9)}"`)}var wb=["forums","posts","profile","topics","members","stats"];function Ys(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let n=vb(e.amount);return{header:!0,headings:!0,posts:!0,marks:n!=="light",corners:n==="heavy"?[...wb]:[]}}function of(e){let t=[];for(let n of["header","headings","posts","marks"])e[n]&&t.push(`mw-orn-${n}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(n=>`mw-orn-corners-${n}`)),t}function vb(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var yb=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function ri(e,t){return yb.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function Oo(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}var xb={botanical:{from:8,line:'<path stroke-width="1.2" d="M0 12 H4"/>'},celestial:{from:6,line:'<path stroke-width="0.9" d="M0 12 H4"/>'},deco:{from:6,line:'<path stroke-width="1" d="M0 10 H4 M0 14 H4"/>'},minimal:{from:8,line:'<path stroke-width="1" d="M0 12 H4"/>'}},La=89,si={from:89,to:111},nf=(e,t,n)=>e.replace('viewBox="0 0 200 24"',`viewBox="${t} 0 ${n} 24"`);function sf(e,t,n=.5){if(!Aa.includes(e))throw new Error(`Unknown ornament family "${e}"`);if(e==="none")return null;let o=$c({family:e,amount:1,seed:t,ornate:n}),s={...xb[e]};return e==="minimal"&&n>.4&&(s.from=3),{arm:nf(o.divider,s.from,La-s.from),armLine:nn(4,24,s.line).replace('viewBox="0 0 4 24"','viewBox="0 0 4 24" preserveAspectRatio="none"'),armRatio:Pe((La-s.from)/24),armBox:nn(La-s.from,24,`<rect fill="#000" stroke="none" width="${La-s.from}" height="24"/>`),center:nf(o.divider,si.from,si.to-si.from),centerRatio:Pe((si.to-si.from)/24),mark:o.mark,corner:o.corner}}var Lc='data-mw-stamp=""';function Ac(e){let t=e?.family&&go.includes(e.family)?e.family:"x",n=Number.isInteger(e?.seed)&&e.seed>=0?String(e.seed):"x",o=typeof e?.ornate=="number"&&e.ornate>=0&&e.ornate<=1?String(Math.round(e.ornate*100)):"x";return`${t}-${n}-${o}`}var rf={ornline:["arm"],orncenter:["center"],ornmark:["mark"],orncorner:["corner"]},kb=e=>e in rf;function af(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces){let r=typeof s.entry=="string"?s.entry.replace(/~\d+$/,""):"";!s.hidden&&kb(r)&&t.push({key:Ac(s.settings?.stamp),kind:r})}return t}function lf(e,t,n=[]){let o=new Map;for(let r of e)o.has(r.key)||o.set(r.key,new Set),o.get(r.key).add(r.kind);let s=[];for(let r of[...o.keys()].sort()){let i=/^(x|[a-z]+)-(x|\d+)-(x|\d+)$/.exec(r);if(!i)throw new Error(`Bad stamp key "${r}"`);let l=i[1]!=="x"?i[1]:t.family==="none"?"minimal":t.family,a=i[2]!=="x"?Number(i[2]):t.seed,c=i[3]!=="x"?Number(i[3])/100:t.ornate??.5,d=sf(l,a,c),p=[...o.get(r)].sort().flatMap(h=>rf[h]),u=[];for(let h of p){if(h==="arm")for(let m of["armBox","armLine"]){let g=ri(`stamp ${m}`,d[m]);g&&n.push({check:"ornament",message:g})}let f=ri(`stamp ${h}`,d[h]);f&&n.push({check:"ornament",message:f}),u.push(`  --st-${h}: ${Oo(d[h])};`),h==="arm"&&u.push(`  --st-arm-box: ${Oo(d.armBox)};`,`  --st-line: ${Oo(d.armLine)};`)}s.push(`[data-mw-stamp="${r}"] {
${u.join(`
`)}
}
`)}return s.join("")}var cf="/* mw:card-zones */",df="/* mw:card-zones end */";function Sb(e,t){let n=e.indexOf(`
${cf}
`),o=e.indexOf(`${df}
`,n);if(n<0||o<0)return e;let s=e.slice(n+cf.length+2,o);return e.slice(0,n)+(t?`
${s}`:"")+e.slice(o+df.length+1)}function Cb(e,t,n){let o=t.modifiers??{};for(let r of Object.keys(n))if(!(r in o))throw new Error(`${t.id} has no option "${r}"`);let s=t.bodyClass?[t.bodyClass]:[];for(let[r,i]of Object.entries(o)){let l=n[r]??i.default;if(!i.values.includes(l))throw new Error(`${t.id} option "${r}" must be one of ${i.values.join(", ")}, not ${String(l)}`);s.push(`mw-${e.toLowerCase()}-${r}-${String(l)}`)}return s}function Eb(e,t,n){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":n}:{navigation:n,"navigation-below":""}}var $b=["above","under","left","right","footer"];function Lb(e){let t=Object.fromEntries($b.map(o=>[`zone-${o}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(o,s,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(t[`zone-${s}`]+=r),"")),...t}}function pf(e,t,n,o=!1){let s=(w,y)=>o?w.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(b,v,k)=>`<${v} data-mw-container="${y}"${/\sdata-mw-el=/.test(k)?"":` data-mw-el="page.${y.replace(":","-")}@0"`}${k}>`):w,r={},i=w=>o&&!w.includes("data-mw-piece")?w.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):w,l=n.header.replace(_d,(w,y,b)=>(r[y]=br(s(i(b),y),y),"")),a={...n,header:l,navigation:s(n.navigation,"navigation"),crumbs:s(n.crumbs,"crumbs")},c=Lb(a.header),d=w=>`      <div id="logo"${o?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${w}
      </div>`,p=e.layout?.page;if(!p)return{...c,...Eb(e,t,a.navigation),logo:d(c.header),crumbs:a.crumbs};let u=Md(t.modifiers),h={...r,header:br(d(c.header),"header"),navigation:br(a.navigation,"navigation"),crumbs:br(a.crumbs,"crumbs")},f=w=>w.map(y=>h[y]??"").join(`
`),m={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},g=[...p.regions.top];u==="side"?m.navigation=h.navigation:g[0]==="navigation"&&(m.navigation=h[g.shift()]),m.logo=f(g),m.crumbs=f(p.regions.under);for(let w of["left","right"]){let y=p.regions[w].filter(C=>!(C==="navigation"&&u==="side"));if(!y.length)continue;let b=`zone-${w}`,v=`<aside class="mwz mwz-side mwz-${w}" aria-label="${w==="left"?"Left":"Right"} side">`,k=m[b]&&/<aside\b[^>]*>/.exec(m[b]);m[b]=k?m[b].replace(k[0],`${k[0]}${f(y)}`):`${v}${f(y)}</aside>`}return p.regions.bottom.length&&(m["zone-footer"]=`${f(p.regions.bottom)}${m["zone-footer"]}`),m}function Ab(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},n=(e.tokens.themes.extra??[]).map((s,r)=>({id:`x${r+1}`,name:s.name,base:s.base})),o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...n.length?{extras:n,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function Mb(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((o,s)=>[`x${s+1}`,o.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function Tb(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function Ob(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let n=e.tokens.themes,s=n.light&&n.dark||n.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+To(t.textSizeJs,e,{"size-spot":s}).trim()}function uf(e,t,n){let o=[],s=Je.flatMap(b=>Cb(b,t[b].manifest,e.parts[b].modifiers));for(let b of Je)s.push(`mw-part-${b}-${e.parts[b].part.split(".").pop()}`);let r=e.tokens.forumImages,i=r.style==="auto"?t.index.manifest.forumImageDefault??"banner":r.style,l={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},a=r.place==="auto"||!r.place?t.index.manifest.forumImagePlace??"auto":r.place,c=a==="left"||a==="right"||a==="alternate",d=r.shape==="auto"?c&&i!=="thumbnail"?"landscape":l[i]:r.shape;s.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${a}`);let p=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(b=>b.pieces.some(v=>!v.hidden&&(typeof v.entry=="string"?v.entry:v.id)==="divider")),h=$c(u&&p.amount<=0&&!p.places?{...p,places:Ys(p)}:p);h&&s.push(`mw-ornament-${p.family}`,...of(Ys(p)));for(let[b,v]of Object.entries(h??{})){let k=ri(b,v);k&&o.push({check:"ornament",message:k})}let f=lf(af(e.layout),p,o),m=(h?`:root {
  --orn-divider: ${Oo(h.divider)};
  --orn-mark: ${Oo(h.mark)};
  --orn-corner: ${Oo(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`)+f,g=e.tokens.themes,w={"theme-init":n.themeInit.trim()+Mb(e)+Tb(e),"fonts-href":Dm(e),"body-class":s.join(" "),"theme-toggle":g.light&&g.dark||g.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":To(n.baseJs,e,{"default-theme":g.defaultTheme,"toggle-config":Ab(e)}).trim()+Ob(e,n),"native-script":n.nativeJs.trim()};return{css:[Bm(e),n.css.base,n.css.extra,n.css.native,n.css.frames,n.css.subforums,n.css.stock,m+n.css.ornament,...Je.map(b=>Sb(t[b].css,Fn(e.layout?.canvases,e.parts[b].part).length>0)),...e.layout?.page?[Od(e.layout.page)]:[],..._p(e)?[Rp]:[],...qm(e)?[Xm]:[],...Jm(s)?[Ym]:[],...Qm(e)?[ef]:[],...tf(s)].join(`
`),bodyClasses:s,raw:w,issues:o}}function Ma(e,t){let n=e.section==="header"?Bo(t):[];if(!n.length)return e;let o=Object.fromEntries(n.map(s=>[fo(s),{...bi,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...o}}}var ii=e=>`<mw-elp a="${e}"></mw-elp>`,Rb=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),_b=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Pb=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function mf(e){let t=e?.boxes??{},n=Object.entries(e?.canvases??{}).map(([o,s])=>[`canvas:${o}`,{pieces:s.pieces.filter(r=>Se(r.id)).map(r=>({id:r.id,entry:"el",...r.hidden?{hidden:!0}:{}}))}]).filter(([,o])=>o.pieces.length);return n.length?{...t,...Object.fromEntries(n)}:t}function Ib(e){let t=new Set;for(let n of Object.values(e))for(let o of n.pieces)Se(o.id)&&t.add(o.id.slice(3));return t}var zb=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Mc=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function Tc(e,t,n,o,s,r,i){let l=a=>{let c=o.length;for(;c>0&&o[c-1]===a;)c--;return c};for(let a of t)if(a.t==="el"){if(a.tag==="mw-elp"){let p=Mc(a.open,"a");p&&i.set(p,{tree:e,node:a,chain:n,siblings:t,tpl:s,tplStart:l(s)});continue}let c=Mc(a.open,"data-mw-el"),d=zb(c,s);c&&!r.has(c)&&r.set(c,{tree:e,node:a,chain:n,siblings:t,tpl:d,tplStart:l(d)}),Tc(e,a.kids,[...n,a],[...o,d],d,r,i)}else a.t==="if"&&Tc(e,a.kids,[...n,a],[...o,s],s,r,i)}function Fb(e,t,n){if(!t&&!n)return e;let o=/^<([a-zA-Z][\w:-]*)/.exec(e),s=e.slice(o[0].length);if(n){let r=/\sstyle="([^"]*)"/.exec(s);r?s=s.replace(r[0],` style="${n};${r[1]}"`):t=`${t} style="${n}"`.trim()}return`<${o[1]}${t?` ${t}`:""}${s}`}function Nb(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),n=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:n}}function hf(e,t,n,o){let s=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(s=0;s<e.chain.length&&s<t.chain.length&&e.chain[s]===t.chain[s];)s++;let r={...e.node,open:Fb(e.node.open,n,o)},i=Rb.has(e.node.tag)?"span":"div";for(let l=e.chain.length-1;l>=s;l--){let a=e.chain[l];if(a.t==="if")r={t:"if",open:a.open,close:a.close,kids:[r]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(a.open)?.[2]?.trim();c&&(r={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[r],addr:null,locked:null})}}return r}function ff(e,t){for(let n=e.length-1;n>=0;n--){let o=e[n];o.t!=="el"&&o.t!=="if"||(ff(o.kids,t),o.t==="if"&&t.has(o)&&o.kids.every(s=>s.t==="text"&&!s.raw.trim())&&e.splice(n,1))}}var Bb=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function Oc(e,t){let n=Ib(t),o=Object.entries(t).filter(([d])=>d.startsWith("el:"));if(!n.size&&!o.length)return e;let s={},r=new Map,i=new Map;for(let[d,p]of Object.entries(e))!p.includes("data-mw-el=")&&!p.includes("<mw-elp")||(s[d]=po(p,d),Tc(d,s[d],[],[],"",r,i));if(!Object.keys(s).length)return e;for(let d of n){let p=r.get(d);if(!p)continue;let u=[i.get(d),...o.filter(([,h])=>h.pieces.some(f=>f.id===`el:${d}`)).map(([h])=>r.get(h.slice(3)))];for(let h of u)if(h&&(h.node===p.node||h.chain.includes(p.node)))throw new Error(`${d} cannot move inside itself`)}let l=[];for(let[d,p]of o){let u=r.get(d.slice(3));if(!u)continue;let h=p.pieces.filter(w=>!w.hidden&&Se(w.id)&&r.has(w.id.slice(3)));if(h.length&&(u.node.locked||_b.has(u.node.tag)||Pb.has(u.node.tag)))throw new Error(`${d} cannot hold other elements`);let f={t:"raw",raw:""},m=u.node.kids.findIndex(w=>w.t==="el"&&p.pieces.some(y=>y.id===`el:${Mc(w.open,"data-mw-el")}`));u.node.kids.splice(m>=0?m:u.node.kids.length,0,f);let g={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};l.push({into:u.node.kids,at:f,node:()=>Db(p,h,(w,y,b)=>hf(r.get(w.id.slice(3)),g,y,b))})}for(let[d,p]of i){let u=r.get(d),{attrs:h,style:f}=Nb(p.node.open);l.push({into:p.siblings,at:p.node,node:()=>u?hf(u,p,h,f):{t:"text",raw:""}})}let a=new Set;for(let d of n){let p=r.get(d);if(p){Bb(p);for(let u of p.chain)u.t==="if"&&a.add(u)}}for(let d of Object.values(s))ff(d,a);for(let d of l){let p=d.into.indexOf(d.at);p>=0&&d.into.splice(p,1,d.node())}let c={...e};for(let[d,p]of Object.entries(s))c[d]=Gt(p);return c}function Db(e,t,n){let o=()=>({t:"text",raw:`
`}),s=a=>a.flatMap((c,d)=>d?[o(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:s(t.map(a=>{let{attrs:c,style:d}=Uo(a.phone);return n(a,c,d)}))};let r=t.map(a=>a.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,Sr(r)),fill:!1,gapX:e.grid.gapX,...Ai(e.grid),cells:r},l=t.map(a=>{let{attrs:c,style:d}=Ti(a);return n(a,c,d)});return{t:"el",tag:"div",open:Oi(i,void 0,!0),close:"</div>",kids:[o(),...s(l),o()],addr:null,locked:null}}function gf(e,t){let n=Object.fromEntries(Object.entries(e.blocks).filter(o=>typeof o[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(n),blocks:n,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{}}}var bf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),wf=e=>typeof e=="string"?e:e.kind;function Hb(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,n=>`${n} ${t}`)}function yf(e,t,n,o,s){let r=(l,a)=>{let c=n(l);e.template==="wrapper"&&(c=wc(c,wf(l.entry))),a&&(c=a(c));let d=s??o;return d&&(c=Hb(c,`data-mw-piece="${d}/${l.id}" data-mw-kind="${wf(l.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!o)return"";let l=t.grid,a=e.grid??jo,c=t.pieces.map(u=>u.cell),d={cols:l.cols,rows:Math.max(l.rows??1,Sr(c)),fill:!!a.fill&&!!e.grid,gapX:l.gapX,...Ai(l),cells:c},p=t.pieces.map(u=>r(u,h=>{let{attrs:f,style:m}=Ti(u);return vf(h,f,m)}));return bf(e,[`${Oi(d,o,!e.grid)}
${p.join(`
`)}
</div>`])}if(o&&!t.pieces.length)return`<mw-drop data-mw-slot="${o}"></mw-drop>`;let i=t.pieces.map(l=>r(l,a=>{let{attrs:c,style:d}=Uo(l.phone);return c?vf(a,c,d):a}));return bf(e,o&&i.length?[`<!--mw-slot ${o}-->`,...i,"<!--/mw-slot-->"]:i)}function vf(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?n?`${n};${s[1]}`:s[1]:n;return e.slice(0,o.index)+`<${o[1]} ${t}${i?` style="${i}"`:""}${r}${o[3]}>`+e.slice(o.index+o[0].length)}var xf=/\{\{label:(\w+)\|([^}]*)\}\}/g,Vb=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Rc(e){return[...e.matchAll(xf)].map(t=>({role:t[1],label:t[2]}))}function ai(e,t,n){let o=new Set(t.map(s=>s.role));for(let s of[...n.hide??[],...Object.keys(n.labels??{})])if(!o.has(s))throw new Error(`${e} has no fact "${s}"`);for(let s of Object.values(n.labels??{}))if(!yn(s))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(s=>n.hide?.includes(s.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function kf(e,t){if(!e.includes(Lc)){if(t?.stamp)throw new Error("Only an ornament stamp takes stamp settings");return e}let n=t?.stamp?.turn;return e.replace(Lc,`data-mw-stamp="${Ac(t?.stamp)}"${n?` data-mw-turn="${n}"`:""}`)}function _c(e,t){let n=new Set(t?.hide??[]);return kf(e,t).replace(Vb,(o,s)=>n.has(s)&&o.includes(`{{label:${s}|`)?"":o).replace(xf,(o,s,r)=>t?.labels?.[s]!==void 0?Mo(t.labels[s]):r)}function Pc(e,t){let n=new Set(t?.hide??[]);return kf(e,t).replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(o,s,r)=>n.has(s)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(o,s,r)=>t?.labels?.[s]!==void 0?Mo(t.labels[s]):r)}var Js=e=>typeof e=="string"?e:e.kind,zc=e=>vn.includes(e),jb={fact:"fact",link:"link"},Sf=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function Wb(e,t){let n=Js(t);return Sf(t)?jb[n]:e.blocks[n]}var Ro=(e,t)=>t.block??Wb(e,t.entry),Ic=e=>e.block?`b:${e.block}`:Sf(e.entry)?`${Js(e.entry)}-styled`:Js(e.entry);function Qs(e,t,n){let o=kn.exec(n)?.[2];return o?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${o}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(s,r,i)=>`${r}="${i}-${o}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(s,r,i)=>`${r}="${i.split(/\s+/).map(l=>`${l}-${o}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(s,r,i)=>`${r}="#${i}-${o}"`):e}function Fc(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!Cs(e.text))throw new Error("Bad words for a text piece");return}if(!yn(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=op))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!Ss(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?tp:np;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function er(e,t,n){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(o,s,r)=>{let i=s??r;if(t.kind==="text"){if(i==="text")return Mo(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return Mo(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return Mo(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${n(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var Ub=/\{\{slot:([\w-]+)\}\}/g;function Oa(e,t){let n=e.slots??{};for(let s of Object.keys(t.slots??{}))if(!(s in n))throw new Error(`${e.id} has no slot "${s}"`);let o={};for(let[s,r]of Object.entries(n)){let i=t.slots?.[s]??Dn(gf(r));if(i.pieces.length>Ft)throw new Error(`${e.id} slot "${s}" holds more than ${Ft} pieces`);let l=new Set;for(let a of i.pieces){let c=Js(a.entry);if(Se(a.id)){if(l.has(a.id))throw new Error(`${e.id} slot "${s}" holds "${a.id}" twice`);l.add(a.id);continue}if(!(c in Jt))throw new Error(`Unknown piece "${c}"`);if(!a.block&&!r.blocks[c])throw new Error(`${e.id} slot "${s}" cannot hold "${c}"`);if(a.block&&!/^[\w-]+$/.test(a.block))throw new Error(`Bad block id ${a.block}`);if(zc(c)){Fc(a.entry);continue}if(typeof a.entry!="string")throw new Error(`"${c}" takes no settings`);if(l.has(a.id))throw new Error(`${e.id} slot "${s}" holds "${a.id}" twice`);l.add(a.id)}if(i.grid){for(let a of i.pieces)if(!a.cell)throw new Error(`${e.id} slot "${s}": "${a.id}" has no cell`)}o[s]=i}return o}function Gb(e,t,n){let o=e.slots?.[t];if(!o)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(o.template!==n)throw new Error(`${e.id} slot "${t}" sits in ${n}, not ${o.template}`);return o}function Nc(e,t){let n=e.card;if(!n)return;let o=Object.fromEntries(Object.entries(n.zones).filter(([s])=>In(n.template,s)===t));if(Object.keys(o).length)return{template:t,openers:t===n.template?n.openers:{},zones:o,...t===n.template&&n.keep?{keep:n.keep}:{}}}function Cf(e,t){let n=Object.keys(e.zones)[0],o=Object.fromEntries(Object.entries(t??{}).filter(([s])=>vo(s,n)));return Object.keys(o).length?o:void 0}function Ef(e,t,n,o,s,r=!1){let i=Nc(n,t),l=i&&Cf(i,o.zones);if(i&&l)return Bc(e,{...n,card:i},l,r,(y,b)=>{let v=Ro(b,y),k=Qs(s(v),v,y.id);return typeof y.entry!="string"?er(k,y.entry,C=>`<!-- |field_${C}| -->`):(y.settings&&ai(`${n.id} card ${y.entry}`,Rc(k),y.settings),_c(k,y.settings))});let a=t==="wrapper"&&!!o.canvas;a&&(e=Zb(e,n,o.canvas,s,r));let c=Oa(n,o),d=r&&!a&&t==="wrapper"&&Ci(n.section,n.id)&&Object.keys(n.slots??{}).length>0,p=y=>d&&!/^box-/.test(y)&&!n.slots?.[y]?.list,u=`${n.section}/main`,h="";if(d){let{chains:y,openers:b,open:v}=ni(e,n.id,[],n.openers,n.canvasRoot);h=v;for(let[k,C]of b)e.includes(C.open)&&(e=e.replace(C.open,C.open.replace(/^<[a-zA-Z][\w-]*/,_=>`${_} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)));for(let k of Object.keys(n.slots??{})){let C=$l.includes(k)?y.get(k)?.at(-1):void 0;C&&e.includes(C.open)&&(e=e.replace(C.open,C.open.replace(/^<[a-zA-Z][\w-]*/,_=>`${_} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)))}}let f=e,m=new Set;for(;/\{\{slot:/.test(f);)if(f=f.replace(Ub,(y,b)=>{if(m.has(b)&&t!=="wrapper")throw new Error(`${n.id} slot "${b}" shows twice`);return m.add(b),w(b)}),m.size>Object.keys(n.slots??{}).length+1)throw new Error(`${n.id}: slots inside slots go too deep`);if(!d)return f;let g=y=>y.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-canvas="${u}" data-mw-canvas-pre`);return h&&f.includes(h)?f.replace(h,g(h)):f.replace(/<([a-zA-Z][\w-]*)/,y=>g(y));function w(y){let b=Gb(n,y,t);return yf(b,c[y],v=>{if(Se(v.id))return ii(v.id.slice(3));let k=Ro(b,v),C=Qs(s(k),k,v.id);return typeof v.entry!="string"?er(C,v.entry,_=>`<!-- |field_${_}| -->`):(v.settings&&ai(`${n.id} slot "${y}" ${v.entry}`,Rc(C),v.settings),_c(C,v.settings))},r&&!p(y)?`${n.section}/${y}`:void 0,p(y)?u:void 0)}}function Zb(e,t,n,o,s){let r=t.slots??{},i=[];for(let[u,h]of Object.entries(r))for(let f of Object.values(h.blocks)){let m=o(f),g=/\{\{slot:([\w-]+)\}\}/.exec(m);g&&i.push({slot:u,holds:g[1],html:m})}let l=ni(e,t.id,i,t.openers,t.canvasRoot),a=u=>Object.keys(r).find(h=>r[h].default.includes(u))??Object.keys(r).find(h=>!!r[h].blocks[u]),c=new Set,d=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),p(u)},p=u=>{let h=Js(u.entry),f=l.openers.get(u.id);if(f&&h===u.id)return{html:f.html,chain:f.chain};if(h===u.id&&r[u.id]&&l.chains.get(u.id)?.length){let v=l.chains.get(u.id),k=v[v.length-1];return{html:`${k.open}${k.close||`</${k.tag}>`}`,chain:v.slice(0,-1)}}if(Se(u.id))return{html:ii(u.id.slice(3)),chain:[]};if(!(h in Jt))throw new Error(`Unknown piece "${h}"`);let m=u.block?Object.keys(r)[0]:a(h),g=m?r[m]:void 0;if(!m||!g||!u.block&&!g.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let y=Ro(g,u),b=Qs(o(y),y,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(v,k)=>r[k]?.list?v:"");if(zc(h))Fc(u.entry),b=er(b,u.entry,v=>`<!-- |field_${v}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&ai(`${t.id} canvas ${u.entry}`,Rc(b),u.settings),b=_c(b,u.settings)}return{html:wc(b,h),chain:l.chains.get(m)??[]}};return t.phoneMenu&&(l.after=Kb(l.after,t,n,u=>p(u).html)),Gm(l,n,d,s?`${t.section}/main`:void 0)}function Bc(e,t,n,o,s){let r=t.card,i=Object.fromEntries(Object.entries(t.slots??{}).filter(([,h])=>h.template===r.template)),l=Object.fromEntries((r.keep??[]).map(h=>[`keep:${h}`,{class:h,after:!0}])),a=ni(e,t.id,[],{...r.openers,...l}),c=h=>Object.keys(i).find(f=>i[f].default.includes(h))??Object.keys(i).find(f=>!!i[f].blocks[h]),d=new Set,p=h=>{if(d.has(h.id))throw new Error(`${t.id} card holds "${h.id}" twice`);d.add(h.id);let f=Js(h.entry),m=a.openers.get(h.id);if(m&&f===h.id)return{html:m.html,chain:m.chain};if(xe(h)&&f===h.id&&i[h.id]&&a.chains.get(h.id)?.length){let y=a.chains.get(h.id),b=y[y.length-1];return{html:`${b.open}${b.close||`</${b.tag}>`}`,chain:y.slice(0,-1)}}if(Se(h.id))return{html:ii(h.id.slice(3)),chain:[]};if(!(f in Jt))throw new Error(`Unknown piece "${f}"`);let g=h.block?Object.keys(i)[0]:c(f),w=g?i[g]:void 0;if(!g||!w||!h.block&&!w.blocks[f])throw new Error(`${t.id} has no place for "${f}"`);if(h.block&&!/^[\w-]+$/.test(h.block))throw new Error(`Bad block id ${h.block}`);if(zc(f))Fc(h.entry);else if(typeof h.entry!="string")throw new Error(`"${f}" takes no settings`);return{html:s(h,w,g),chain:a.chains.get(g)??[]}};for(let[h]of Object.entries(r.openers))if(h==="post"&&!Object.values(n).some(f=>f?.pieces.some(m=>m.id==="post"&&!m.hidden)))throw new Error(`${t.id}: the post text must stay on the card`);let u=Object.fromEntries(Object.entries(r.zones).flatMap(([h,f])=>{let m=ti(a.kids,f);return m?[[h,m]]:[]}));return Km(a,n,p,o?t.section:void 0,u)}function Kb(e,t,n,o){let s=t.phoneMenu,r=po(e,`${t.id} phone menu`),i=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(s.list))return h;let f=i(h.kids);if(f)return f}return null},l=i(r);if(!l)throw new Error(`${t.id}: no phone menu .${s.list}`);let a=new Map(n.pieces.map(u=>[u.id,u])),c=[];for(let u of Rn(n)){let h=a.get(u);if(h.phone?.hide||xe(h)||Se(h.id))continue;let f=o(h).trim();!/^<a\b/.test(f)&&!/data-mw-switcher/.test(f)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${f}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${f}</div>`:f)}let d=0,p=[];for(let u of l.kids)u.t==="el"&&d>=s.keep||(u.t==="el"&&d++,p.push(u));return p.push({t:"raw",raw:`<div class="${s.section}">
${c.join(`
`)}
</div>
`}),l.kids=p,l.open=l.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),Gt(r)}function Ta(e,t,n,o=!1,s=()=>{},r=!1){if(!e.includes("<mw-slotset"))return e;!r&&t.card?.root&&(e=qb(e,t,p=>Ta(p,t,n,o,s,!0)));let i=Oa(t,n),l=t.card,a=l&&Nc(t,l.template),c=a&&Cf(a,n.zones);if(a&&c){let p=Object.entries(t.slots??{}).filter(([,u])=>u.template===a.template).map(([u])=>u);if(p.some(u=>e.includes(`<mw-slotset n="${u}">`))){let u=new Map,h=[],f=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(w,y,b)=>p.includes(y)?(u.set(y,b),`{{slot:${y}}}`):(h.push(w),`<mw-hold i="${h.length-1}"></mw-hold>`)),m=Bc(f,{...t,card:a},c,o,(w,y,b)=>{let v=u.get(b)??"",k=new Map;for(let le of v.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))k.set(le[1],le[2]);let C=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(v)?.[1],_=C?JSON.parse(C):{},L=w,Z=Ro(y,L),G=Qs(k.get(Ic(L))??(w.block?s(w.block):void 0)??"",Z,w.id);return typeof w.entry!="string"?er(G,w.entry,le=>_[le]??""):(w.settings&&ai(`${t.id} card ${w.entry}`,[...G.matchAll(/<mw-f k="(\w+)">/g)].map(le=>({role:le[1],label:""})),w.settings),Pc(G,w.settings))}),g=l&&{...l,zones:Object.fromEntries(Object.entries(l.zones).filter(([w])=>!(w in a.zones)))};return Ta(m.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(w,y)=>h[Number(y)]),{...t,card:g&&Object.keys(g.zones).length?g:void 0},n,o,s)}}let d=new Map;return l&&(e=Xb(e,t,n,o,s,d)),o&&a&&!c&&Ts(t.id)&&(e=Yb(e,{...t,card:a},d)),e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(p,u,h)=>{let f=new Map;for(let b of h.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))f.set(b[1],b[2]);let m=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(h)?.[1],g=m?JSON.parse(m):{},w=i[u];if(!w)throw new Error(`${t.id} has no slot "${u}"`);let y=t.slots[u];return yf(y,w,b=>{if(Se(b.id))return ii(b.id.slice(3));let v=Ro(y,b),k=Qs(f.get(Ic(b))??(b.block?s(b.block):void 0)??"",v,b.id);return typeof b.entry!="string"?er(k,b.entry,C=>g[C]??""):(b.settings&&ai(`${t.id} slot "${u}" ${b.entry}`,[...k.matchAll(/<mw-f k="(\w+)">/g)].map(C=>({role:C[1],label:""})),b.settings),Pc(k,b.settings))},o&&!d.has(u)?`${t.section}/${u}`:void 0,d.has(u)?`${t.section}/${d.get(u)}`:void 0)})}function Xb(e,t,n,o,s,r){let i=t.card;for(let[l,a]of Object.entries(i.zones)){let c=In(i.template,l);if(c===i.template)continue;let d=Object.entries(t.slots??{}).filter(([,g])=>g.template===c).map(([g])=>g),p=Math.min(...d.map(g=>e.indexOf(`<mw-slotset n="${g}">`)).filter(g=>g>=0));if(!Number.isFinite(p))continue;let u=[...e.slice(0,p).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(g=>g[3].split(/\s+/).includes(a)),h=u[u.length-1];if(!h||h[0].includes("data-mw-canvas")||h[0].includes("data-mw-card"))continue;let f=n.zones?.[l],m=Nc(t,c);if(f&&m){let g=new Map,w=[],y=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(C,_,L)=>d.includes(_)&&!g.has(_)?(g.set(_,L),`{{slot:${_}}}`):(w.push(C),`<mw-hold i="${w.length-1}"></mw-hold>`)),b=y.indexOf(h[0]),v=$f(y,b,h[1]),k=Bc(y.slice(b,v),{...t,card:m},{[l]:f},o,(C,_,L)=>{let Z=g.get(L)??"",G=new Map;for(let K of Z.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))G.set(K[1],K[2]);let le=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(Z)?.[1],ze=le?JSON.parse(le):{},ve=C,R=Ro(_,ve),B=Qs(G.get(Ic(ve))??(C.block?s(C.block):void 0)??"",R,C.id);return typeof C.entry!="string"?er(B,C.entry,K=>ze[K]??""):Pc(B,C.settings)});e=(y.slice(0,b)+k+y.slice(v)).replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(C,_)=>w[Number(_)])}else if(o&&Ts(t.id)){for(let w of d)r.set(w,l);let g=h.index;e=e.slice(0,g)+h[0].replace(/^<[a-zA-Z][\w-]*/,w=>`${w} data-mw-canvas="${t.section}/${l}" data-mw-canvas-pre`)+e.slice(g+h[0].length)}}return e}function qb(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,d])=>d.template===o.template).map(([d])=>d),r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(d,p)=>(r.push(d),`<mw-hold i="${r.length-1}"${s.includes(p)?" mine":""}></mw-hold>`)),l=d=>d.replace(/<mw-hold i="(\d+)"( mine)?><\/mw-hold>/g,(p,u)=>r[Number(u)]),a="",c=i;for(;;){let d=c.search(/<mw-hold i="\d+" mine>/);if(d<0)break;let p=[...c.slice(0,d).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(m=>m[3].split(/\s+/).includes(o.root)),u=p[p.length-1];if(!u)break;let h=u.index,f=$f(c,h,u[1]);if(f<=d)break;a+=l(c.slice(0,h))+n(l(c.slice(h,f))),c=c.slice(f)}return a+l(c)}function $f(e,t,n){let o=new RegExp(`<(/?)${n}\\b[^>]*>`,"gi");o.lastIndex=t;let s=0;for(let r=o.exec(e);r;r=o.exec(e))if(s+=r[1]?-1:1,s===0)return r.index+r[0].length;throw new Error(`no close for <${n}>`)}function Yb(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,f])=>f.template===o.template).map(([f])=>f);if(!s.some(f=>e.includes(`<mw-slotset n="${f}">`)))return e;let r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(f,m)=>(r.push(f),s.includes(m)?`{{slot:${m}}}<mw-hold i="${r.length-1}"></mw-hold>`:`<mw-hold i="${r.length-1}"></mw-hold>`)),l=ni(i,t.id,[],o.openers),a=new Map(Object.entries(o.zones).map(([f,m])=>[m,f])),c=f=>{for(let m=f.length-1;m>=0;m--)for(let g of(/\sclass=(["'])([\s\S]*?)\1/.exec(f[m].open)?.[2]??"").split(/\s+/))if(a.has(g))return a.get(g)},d=new Map,p=(f,m)=>d.set(f,[...d.get(f)??[],m]),u={t:"el",open:l.open};for(let f of s){let m=c([u,...l.chains.get(f)??[]]);m&&n.set(f,m)}for(let[f,m]of l.openers){let g=po(m.html,t.id)[0],w=c([u,...m.chain,...g&&g.t==="el"?[g]:[]]);w&&p(m.open,`data-mw-piece="${t.section}/${w}/${f}" data-mw-kind="${f}"`)}for(let[f,m]of Object.entries(o.zones)){let g=ti(po(i,t.id),m);g&&p(g.open,`data-mw-canvas="${t.section}/${f}" data-mw-canvas-pre`)}let h=i;for(let[f,m]of d)h=h.replace(f,f.replace(/^<[a-zA-Z][\w-]*/,g=>`${g} ${m.join(" ")}`));return h.replace(/\{\{slot:[\w-]+\}\}/g,"").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(f,m)=>r[Number(m)])}function Lf(e,t,n,o){if(!e.slots)return t;let s=Oa(e,n),r=new Set;for(let[l,a]of Object.entries(s))for(let c of a.pieces)Se(c.id)||r.add(Ro(e.slots[l],c));for(let l of[n.canvas,...Object.values(n.zones??{})])for(let a of l?.pieces??[])a.block&&!a.hidden&&/^[\w-]+$/.test(a.block)&&r.add(a.block);let i=[...r].sort().map(o).filter(l=>l.trim());return i.length?[t,...i].join(`
`):t}function Af(e,t,n){let o={...e.fields};if(!e.slots)return o;let s=Oa(e,t);for(let[r,i]of Object.entries(s))for(let l of i.pieces){if(Se(l.id))continue;let a=l.entry,c=typeof a=="string"?l.settings:void 0;for(let[d,p]of Object.entries(n(Ro(e.slots[r],l))??{}))c?.hide?.includes(d)||(o[d]=c?.labels?.[d]?{...p,label:c.labels[d]}:p);typeof a!="string"&&a.kind==="fact"&&(o[`field_${a.field}`]={label:`${a.label} (field ${a.field})`,kind:"text"})}return o}function Mf(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var Tf=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Of(e){let t=Do[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function Jb(e,t){let n=Do[e],o=Tf(t?.words?.trim()||n.label),s=t?.emoji?.trim(),r=t&&s&&yi(s)?t.show:"words";if(r==="words"&&o===n.label)return Of(e);let i=n.size==="large"?"div":"span",l=[n.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),a=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Tf(s)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${o}</span>`:r==="both"?` <span class='mw-btn-words'>${o}</span>`:o;return`<${i} class='${l}' data-mw-btn='${e}'>${a}${c}</${i}>`}function Rf(e,t){if(!t)return e;for(let n of vi){let o=Jb(n,t[n]),s=Of(n);o!==s&&(e=Qb(e,s,o))}return e}function Qb(e,t,n){return e.split(t).join(n).split(t.replace(/'/g,'"')).join(n)}var ew=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function _f(e,t){return t==="all"?e:e.replace(ew,(n,o)=>t.has(o)?n:"")}function Pf(e,t,n,o={}){let s={};for(let y of Je){let b=e.parts[y].part,v=t.parts[b];if(!v)throw new Error(`Preview data for ${b} is not loaded`);if(v.manifest.section!==y)throw new Error(`${b} is a ${v.manifest.section} part, not ${y}`);s[y]=v}let r=e.layout?.page,i=Rd(r);i&&(s.header={...s.header,manifest:Ma(s.header.manifest,r)});let l=Object.fromEntries(Je.map(y=>{let b=s[y];return[y,{manifest:b.manifest,css:Lf(b.manifest,b.css,_s(e,y),v=>b.blocks[v]?.css??t.blocks?.[v]?.css??"")}]})),a=uf(e,l,{...t.base,wrapper:""}),c=y=>s[y].pages[n],d={...t.page.cores,"core-CSS":`<style>
${a.css}
</style>`};if(o.markPieces){let y=b=>`<mw-mark data-k="${b}" style="display:block;height:0;margin:0"></mw-mark>`;d["core-BOARD_HEADER"]=`${y("ad")}${d["core-BOARD_HEADER"]??""}${y("adend")}`,d["core-COPYRIGHT"]!==void 0&&(d["core-COPYRIGHT"]=`${y("cr")}${d["core-COPYRIGHT"]}${y("crend")}`)}let p=mf(e.layout),u={};for(let y of["header","navigation"]){let b=Je.find(_=>s[_].manifest.slot===y),v=b?c(b)?.wrapper:void 0,k=v!==void 0&&b==="header"?v+i:v;if(!b||!k)continue;let C=s[b];u[y]=Ef(k,"wrapper",C.manifest,_s(e,b),_=>t.page.blocks?.[_]??C.blocks[_]?.html??t.blocks?.[_]?.html??"",o.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=Oc(u,p),f=y=>h[y]!==void 0?To(h[y],e,d):"",m=Je.map(y=>{let b=c(y)?.crumbs;return b?To(b,e,d):""}).join(""),g=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(y,b,v)=>{let k=c(b),C=k?.regions[Number(v)];if(C===void 0)throw new Error(`${s[b].manifest.id} has no region ${v} on the ${n} page`);let _=b,L=Ta(C,s[_].manifest,_s(e,_),o.markPieces,Z=>t.blocks?.[Z]?.html);return To(Oc({r:L},p).r,e,k.values)}),w=To(t.page.shell,e,{...a.raw,...d,"core-BOARD":g,...pf(e,s.navigation.manifest,{header:f("header"),navigation:f("navigation"),crumbs:m},o.markPieces),"license-comment":""});return w=_f(w,o.inspect?"all":_m(e)),e.tokens.menuIcons||(w=$m(w)),w=Rf(w,e.tokens.buttons),o.theme&&(w=w.replace("<html",`<html data-theme="${o.theme}"${o.extra?` data-mw-theme="x${o.extra}"`:""}`)),{html:w,issues:a.issues}}var If="A-Za-z0-9_-",Dc=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,Ra=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function zf(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(n,o)=>o?`.${t(o)}`:n)}function Ff(e,t=Math.random){let n=new Set;for(let u of e.matchAll(Dc))for(let h of u[3].split(/\s+/))h&&n.add(h);let o=new Set,s=[];for(let u of e.matchAll(Ra)){zf(u[2],h=>(o.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))s.push(h[1])}let r=e.replace(Ra,"").replace(Dc," "),i=u=>new RegExp(`(^|[^${If}])${u.replace(/[-]/g,"\\-")}($|[^${If}])`).test(r),l={},a=new Map,c=new Set([...n,...o]);for(let u of n){if(!o.has(u)||/^\d/.test(u)||s.some(f=>u.includes(f))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),a.set(u,h),l[h]=u}let d=u=>a.get(u)??u;return{html:e.replace(Dc,(u,h,f,m)=>`${h}${f}${m.split(/(\s+)/).map(d).join("")}${f}`).replace(Ra,(u,h,f,m)=>h+zf(f,d)+m),map:l}}function Nf(e){return e.replace(Ra,(t,n,o,s)=>{let r=o.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return n+r.replace(/\n\s*\n+/g,`
`).trim()+s})}var tw={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},nw=["wrapper","profile","memberlist_row","mini_profile","post_row"],gn="Can't go here.";function _a(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function Hc(e,t){if(e.fields&&!nw.includes(t))return`${gn} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${gn} This piece only works in the page frame.`;let n=e.fits.find(s=>s!==t)??e.fits[0],o=n?tw[n]:void 0;return o?`${gn} This piece shows ${o}.`:`${gn} This spot does not take this piece.`}function tr(e,t,n){if(!e)return;e.hide&&!e.hide.every(s=>/^\w+$/.test(s))&&n("Unknown fact"),e.labels&&!Object.entries(e.labels).every(([s,r])=>/^\w+$/.test(s)&&yn(r))&&n("A label needs 1 to 40 characters, with no < or >");let o={};if(e.hide?.length&&(o.hide=[...e.hide]),e.labels&&Object.keys(e.labels).length&&(o.labels={...e.labels}),e.stamp){t in Vo||n("Only an ornament stamp takes these settings");let s=e.stamp,r={};s.family!==void 0&&(go.includes(s.family)?r.family=s.family:n("Unknown ornament style")),s.seed!==void 0&&(Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=ki?r.seed=s.seed:n("Unknown design")),s.ornate!==void 0&&(typeof s.ornate=="number"&&s.ornate>=0&&s.ornate<=1?r.ornate=Math.round(s.ornate*100)/100:n("Detail runs from 0 to 1")),s.turn!==void 0&&(Number.isInteger(s.turn)&&s.turn>=1&&s.turn<=3?r.turn=s.turn:n("Unknown turn")),t!=="orncorner"&&(r.turn??0)>1&&n("Only a corner turns to every corner"),(t==="orncenter"||t==="ornmark")&&delete r.turn,Object.keys(r).length&&(o.stamp=r)}return Object.keys(o).length?o:void 0}var li=class extends Error{},de=e=>{throw new li(e)},ow=(e,t)=>n=>{if(!n||!As(n.slot))return!1;let o=e.parts[n.section]?.part;return!!o&&(!!e.layout?.canvases?.[`${o}/${n.slot}`]||!!t.canvases?.[`${o}/${n.slot}`])},Qe=e=>e==="navigation"?"menu bar":e==="header"?"header":e==="postRow"?"post":e==="index"?"forum row":e==="profile"?"profile":e==="topicList"?"topic row":e==="memberList"?"member row":e==="boardStats"?"board stats":"card",sw=19,rw=.25,iw=4,aw=e=>pp(tt(e))/tt(e);function cn(e,t,n=gt){let o=e.parts[t]?.card,s=n===gt?"wrapper":o?In(o,n):void 0;return Object.entries(e.parts[t]?.slots??{}).filter(([r,i])=>i.template===s&&!/^box-/.test(r)&&!i.list)}function qn(e,t,n){return xe(n)&&e.parts[t]?.slots[n.id]?"panel":e.parts[t]?.openers?.includes(n.id)&&(typeof n.entry=="string"?n.entry:n.entry.kind)===n.id?"menu":null}var lw=(e,t,n=gt)=>n===gt?Object.entries(e.parts[t]?.slots??{}).filter(([o,s])=>s.template==="wrapper"&&!/^box-/.test(o)):cn(e,t,n);function Uc(e,t,n,o,s=gt){let r=e.parts[t]?.part;if(!r)return de("There is no part here");let i=`${r}/${s}`,l=e.layout?.canvases?.[i];!l&&s!==gt&&Fn(e.layout?.canvases,r).some(c=>vo(c,s))&&de(`The ${Qe(t)} has no ${Pn[s]?.toLowerCase()??"such zone"}`);let a=l??(s===gt?dw(e,t,r,i,n,o):cw(e,t,r,s,n,o));return{key:i,part:r,section:t,zone:s,canvas:structuredClone(a)}}var Lt=(e,t,n,o)=>Uc(e,t.section,n,o,t.slot);function cw(e,t,n,o,s,r){let i=Ht.filter(d=>s.canvases?.[`${n}/${d}`]&&vo(d,o));if(!i.length||!s.parts[n]?.card)return de(`This ${Qe(t)} can't be placed freely yet`);if(!i.includes(o))return de(`The ${Qe(t)} has no such zone`);let l=Object.fromEntries(i.map(d=>[d,structuredClone(s.canvases[`${n}/${d}`])]));for(let d of r?.cells??[]){let p=l[o],u=p.pieces.find(f=>f.id===d.id),h=Ct({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},tt(p));u&&(u.frame={...h,...zn(u)?{h:u.frame.h}:{}})}let a=d=>i.find(p=>l[p].pieces.some(u=>u.id===d)),c=Object.fromEntries(i.map(d=>[d,[]]));for(let[d,p]of cn(s,n,o)){let u=sn(e,t,p,d).pieces,h=u.map(f=>a(f.id)).find(Boolean)??p.default.map(a).find(Boolean)??i[0];for(let f of u){if(Se(f.id)||i.some(y=>c[y].some(b=>b.id===f.id)))continue;let m=a(f.id)??h,g=l[m].pieces.find(y=>y.id===f.id),w=Math.max(0,...l[m].pieces.map(y=>Bt(y.frame)),...c[m].map(y=>Bt(y.frame)));c[m].push({id:f.id,entry:structuredClone(f.entry),frame:g?{...g.frame}:Ct({x:0,y:w,w:12,h:4},tt(l[m])),...g?.ratio?{ratio:g.ratio}:{},...f.block?{block:f.block}:{},...f.settings?{settings:structuredClone(f.settings)}:{},...f.hidden?{hidden:!0}:{},...f.phone?{phone:{...f.phone}}:{},...f.layer?{layer:f.layer}:{}})}}for(let d of i)for(let p of l[d].pieces)qn(s,n,p)&&!c[d].some(u=>u.id===p.id)&&c[d].push(structuredClone(p));for(let d of i)for(let p of l[d].pieces)p.id.includes("~")&&!i.some(u=>c[u].some(h=>h.id===p.id))&&c[d].push(structuredClone(p));for(let[d]of cn(s,n,o))delete e.layout?.boxes[Vt(n,d)];e.layout??={boxes:{}},e.layout.canvases??={};for(let d of i)d!==o&&(e.layout.canvases[`${n}/${d}`]={pieces:c[d],...l[d].cols?{cols:l[d].cols}:{}});return{pieces:c[o],...l[o].cols?{cols:l[o].cols}:{}}}function dw(e,t,n,o,s,r){let i=s.canvases?.[o];if(!i)return de(`This ${Qe(t)} can't be placed freely yet`);let l=structuredClone(i);for(let p of r?.cells??[]){let u=l.pieces.find(f=>f.id===p.id),h=Ct({x:p.cell.c-1,y:p.cell.r-1,w:p.cell.w,h:p.cell.h},tt(l));u?u.frame=h:l.pieces.push({id:p.id,entry:p.id,frame:h})}let a=new Map(l.pieces.map(p=>[p.id,p])),c=[],d=Math.max(0,...l.pieces.map(p=>Bt(p.frame)));for(let[p,u]of cn(s,n))for(let h of sn(e,t,u,p).pieces){if(Se(h.id)||c.some(g=>g.id===h.id))continue;let f=a.get(h.id),m=f?{...f.frame}:{x:0,y:d,w:12,h:4};f||(d+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:m,...f?.ratio?{ratio:f.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:f?.who?{who:f.who}:{}})}for(let p of l.pieces)qn(s,n,p)&&!c.some(u=>u.id===p.id)&&c.push(structuredClone(p));for(let[p]of cn(s,n))delete e.layout?.boxes[Vt(n,p)];return{pieces:c,...l.cols?{cols:l.cols}:{}}}function Bf(e,t,n){let o=e.layout?.canvases?.[t];o&&(o.pieces=o.pieces.filter(s=>s.id!==n))}function it(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function zt(e,t){return e.canvas.pieces.find(n=>n.id===t)??de("That piece is gone")}function pw(e,t,n,o=gt){if(qn(e,t,n))return null;let s=lw(e,t,o).map(([,r])=>Lr(e,r,n));return s.includes(null)?null:s[0]??"does not take it"}var jc=(e,t,n)=>e.ratio?Math.max(1,Math.round(t*aw(n)/e.ratio/bo)):void 0;function Df(e,t,n,o){let s=zt(e,t),r=xe(s)?wo(e.canvas,t):[],i=s.frame;s.frame=Ct({...i,x:n,y:o},tt(e.canvas)),r.length||(s.frame=Ol(e.canvas,s.id,s.frame,zn(s)).frame);let l=s.frame.x-i.x,a=s.frame.y-i.y;for(let d of r){let p=zt(e,d);p.frame=Ct({...p.frame,x:p.frame.x+l,y:p.frame.y+a},tt(e.canvas))}let c=e.canvas.pieces.filter(d=>d!==s&&!d.hidden&&!r.includes(d.id)&&xe(d)===xe(s)&&no(d,s)&&Ia(d.frame,s.frame)).map(Dt);c.length&&Math.max(...c)>=Dt(s)&&(s.layer=Er(s,Math.max(...c)+1),(s.layer===0||xe(s)&&s.layer===-1)&&delete s.layer)}var Wc=e=>new Set(e.canvas.pieces.map(t=>t.id));function Pa(e,t){let n=Wc(e);if(Ve(t)){if(!n.has(t))return t;for(let o=2;o<=sw;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return de(`The ${Qe(e.section)} has this piece as many times as it can`)}for(let o=1;o<=$s;o++)if(!n.has(`c${o}`))return`c${o}`;return de(`The ${Qe(e.section)} holds as many pieces as it can`)}function Vc(e,t,n,o){o.kind!=="cell"&&de(`Drop it on the ${Qe(e.section)} where it shows`);let s=pw(t,e.part,n,e.zone);s&&de(`The ${Qe(e.section)} ${s}`),e.canvas.pieces.length>=$s&&de(`The ${Qe(e.section)} holds as many pieces as it can`),zn(n)&&(e.zone==="top"||e.zone==="bottom")&&de(`The ${Pn[e.zone].toLowerCase()} is for short pieces. Put this in a column.`);let r=o.cell;n.frame=Ct({x:r.c-1,y:r.r-1,w:r.w,h:jc(n,r.w,e.canvas)??r.h},tt(e.canvas)),n.frame=Ol(e.canvas,n.id,n.frame,zn(n)).frame,n.layer=Er(n,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!xe(i)&&no(i,n)&&Ia(i.frame,n.frame)).map(Dt))+1),(n.layer===0||xe(n)&&n.layer===-1)&&delete n.layer,e.canvas.pieces.push(n)}var Ia=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function uw(e,t){for(let[n,o]of Object.entries(e.parts))if(o)for(let s of[gt,...Ht]){let r=`${o.part}/${s}`,i=e.layout?.canvases?.[r]?.pieces.find(l=>l.id===`el:${t}`);if(i)return{section:n,key:r,piece:i}}return null}function hw(e,t,n,o,s=gt){let r=cn(t,o,s),i=t.elements?.[n.replace(/~\d{1,2}@/,"@")];if(r.some(([c])=>i?.inner?.includes(`${o}/${c}`)))return"That spot is inside it";let l=r.map(([c,d])=>Mr(e,t,n,o,c,d));if(l.includes(null))return null;let a=l[0]??"";return a.startsWith("stays in")?"It stays with the rest of its template":a.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function mw(e,t){let n=Tr(e,t);if(!n||!e.layout)return;let o=e.layout.boxes[n.key];o.pieces=o.pieces.filter(s=>s.id!==`el:${t}`),n.key.startsWith("el:")&&!o.pieces.length&&delete e.layout.boxes[n.key]}function Vf(e,t,n,o,s){let r=ow(e,n),i="piece"in t?t.piece:void 0,l="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let a=uw(e,t.el);if(t.t==="dropEl"&&r(t.target.slot)){t.target.kind!=="cell"&&de(`Drop it on the ${Qe(t.target.slot.section)} where it shows`);let c=t.target,d=Lt(e,c.slot,n,c.fine);if(a&&a.key===d.key)return Df(d,`el:${t.el}`,c.cell.c-1,c.cell.r-1),it(e,d),!0;n.elements||de("This library cannot move elements");let p=hw(e,n,t.el,d.part,d.zone);p&&de(p),d.canvas.pieces.length>=$s&&de(`The ${Qe(d.section)} holds as many pieces as it can`),a&&Bf(e,a.key,`el:${t.el}`),mw(e,t.el);let u={id:`el:${t.el}`,entry:Zo,frame:Ct({x:c.cell.c-1,y:c.cell.r-1,w:c.cell.w,h:c.cell.h},tt(d.canvas))};return u.layer=Er(u,Math.max(-1,...d.canvas.pieces.filter(h=>!h.hidden&&!xe(h)&&Ia(h.frame,u.frame)).map(Dt))+1),u.layer===0&&delete u.layer,d.canvas.pieces.push(u),it(e,d),!0}return a?t.t==="dropEl"?(Bf(e,a.key,`el:${t.el}`),!1):((t.t==="hideEl"?a.piece.hidden:!a.piece.hidden)&&de(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?a.piece.hidden=!0:delete a.piece.hidden,!0):!1}if(!r(i)&&!r(l?.slot)&&!(t.t==="reset"&&r(t.slot))&&t.t!=="fit"&&t.t!=="zone")return!1;switch(t.t){case"drop":{if(r(i)&&r(l.slot)){l.kind!=="cell"&&de(`Drop it on the ${Qe(l.slot.section)} where it shows`);let d=l;if(i.section!==l.slot.section||i.slot!==l.slot.slot){let u=Lt(e,i,n),h=zt(u,i.id),f=i.section===l.slot.section&&vo(i.slot,l.slot.slot);qn(n,u.part,h)&&!f&&de(`This ${qn(n,u.part,h)} belongs to the ${Qe(u.section)}`);let m=Lt(e,l.slot,n,d.fine),g=Wc(m).has(h.id)?Pa(m,h.entry):h.id,w=typeof h.entry=="string"?h.entry:h.entry.kind,y=cn(n,m.part,m.zone).some(([,L])=>L.blocks[w]),b=cn(n,u.part,u.zone).find(([,L])=>L.blocks[w])?.[1],v=h.block??(y?void 0:b?.blocks[w]),k=cn(n,m.part,m.zone)[0]?.[1].template,C=b?.template;v&&k&&C&&k!==C&&!Se(h.id)&&!Ri(n.scope??{},v,k,[C])&&de(gn);let _={...structuredClone(h),id:g,...v?{block:v}:{}};return delete _.layer,delete _.phone,u.canvas.pieces=u.canvas.pieces.filter(L=>L!==h),Vc(m,n,_,l),it(e,u),it(e,m),!0}let p=Lt(e,i,n,d.fine);return Df(p,i.id,d.cell.c-1,d.cell.r-1),it(e,p),!0}if(r(l.slot)){let d=s(t.piece);d||de("That piece is gone");let p=Lt(e,l.slot,n,l.kind==="cell"?l.fine:void 0),u=typeof d.entry=="string"?d.entry:d.entry.kind,h=n.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],f=cn(n,p.part,p.zone).some(([,w])=>w.blocks[u]),m=d.block??(f?void 0:h?.blocks[u]),g={id:Pa(p,d.entry),entry:structuredClone(d.entry),frame:{x:0,y:0,w:1,h:1},...m?{block:m}:{},...d.settings?{settings:structuredClone(d.settings)}:{},...h?.who?{who:h.who}:{}};return Vc(p,n,g,l),it(e,p),o({t:"remove",piece:t.piece}),!0}let a=Lt(e,i,n),c=zt(a,i.id);return Se(c.id)?(a.canvas.pieces=a.canvas.pieces.filter(d=>d!==c),it(e,a),o({t:"dropEl",el:c.id.slice(3),target:l}),!0):(qn(n,a.part,c)&&de(`This ${qn(n,a.part,c)} belongs to the ${Qe(a.section)}`),a.canvas.pieces=a.canvas.pieces.filter(d=>d!==c),it(e,a),o({t:"add",entry:c.entry,...c.block?{block:c.block}:{},target:l}),!0)}case"add":{let a=Lt(e,t.target.slot,n,t.target.kind==="cell"?t.target.fine:void 0),c=structuredClone(t.entry),d=typeof c=="string"?c:c.kind,p=Go[d],u=n.scope?.[t.block??""]?.who,h=t.settings?tr(t.settings,d,de):void 0;return Vc(a,n,{id:Pa(a,c),entry:c,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...h?{settings:h}:{},...p?{ratio:p.ratio}:{},...u?{who:u}:{}},t.target),it(e,a),!0}case"resize":{let a=Lt(e,t.piece,n,t.fine),c=zt(a,t.piece.id),d=t.c??c.frame.x+1,p=t.r??c.frame.y+1,u=Ct({x:d-1,y:p-1,w:t.w,h:t.h},tt(a.canvas)),h=jc(c,u.w,a.canvas);if(h&&(u=Ct({...u,h},tt(a.canvas))),xe(c)){let f=wo(a.canvas,c.id).map(m=>zt(a,m).frame);if(f.length&&!f.every(m=>Ll(m,u))){let m=Math.min(u.x,...f.map(b=>b.x)),g=Math.min(u.y,...f.map(b=>b.y)),w=Math.max(u.x+u.w,...f.map(b=>b.x+b.w)),y=Math.max(u.y+u.h,...f.map(b=>b.y+b.h));u=Ct({x:m,y:g,w:w-m,h:y-g},tt(a.canvas))}}return c.frame=u,it(e,a),!0}case"fit":{let a=e.parts[t.section]?.part;if(!a)return!0;for(let c of[gt,...Ht]){if(!e.layout?.canvases?.[`${a}/${c}`])continue;let d=Uc(e,t.section,n,void 0,c),p=d.canvas.pieces;for(let{id:u,h}of t.sizes){let f=p.find(g=>g.id===u);if(!f||zn(f)||!Number.isInteger(h)||h<=f.frame.h)continue;let m=f.frame;p=p.map(g=>g===f?{...g,frame:Ct({...m,h},tt(d.canvas))}:g),p=Al(p,u,m)}d.canvas.pieces=p.map(u=>({...u,frame:Ct(u.frame,tt(d.canvas))})),it(e,d)}return!0}case"who":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id);return xe(c)&&de("A panel shows to everyone"),(c.who??null)===t.who&&de("It shows to them already"),t.who?c.who=t.who:delete c.who,it(e,a),!0}case"ratio":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id);xe(c)&&de("A panel takes its shape from its frame");let d=c.frame;t.ratio===null?delete c.ratio:t.ratio>=rw&&t.ratio<=iw?c.ratio=t.ratio:de("That shape is too narrow or too wide");let p=jc(c,d.w,a.canvas);return p&&(c.frame=Ct({...d,h:p},tt(a.canvas)),a.canvas.pieces=Al(a.canvas.pieces,c.id,d).map(u=>({...u,frame:Ct(u.frame,tt(a.canvas))}))),it(e,a),!0}case"remove":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id);return c.id==="post"&&a.zone!==gt&&de("Jcink needs the post text on every post, so it stays"),Se(c.id)||qn(n,a.part,c)==="menu"?c.hidden=!0:a.canvas.pieces=a.canvas.pieces.filter(d=>d!==c),xe(c)||(a.canvas.pieces=Fp(a.canvas.pieces,c)),it(e,a),!0}case"hide":case"show":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id);return t.t==="hide"?c.hidden=!0:delete c.hidden,it(e,a),!0}case"layer":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id),d=a.canvas.pieces.filter(g=>g!==c&&!g.hidden&&xe(g)===xe(c)).map(Dt),p=Dt(c),u=a.canvas.pieces.filter(g=>g!==c&&!g.hidden&&xe(g)===xe(c)&&no(g,c)&&Ia(g.frame,c.frame)).map(Dt),h=u.filter(g=>g>=p),f=u.filter(g=>g<=p);t.to==="forward"&&!h.length&&de("Nothing it overlaps is in front of it"),t.to==="backward"&&!f.length&&de("Nothing it overlaps is behind it");let m=t.to==="front"?Math.max(p,...d)+1:t.to==="back"?Math.min(p,...d)-1:t.to==="forward"?Math.min(...h)+1:Math.max(...f)-1;return c.layer=Er(c,Math.max(-hn,Math.min(hn,m))),it(e,a),!0}case"copy":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id);qn(n,a.part,c)&&de(`This ${qn(n,a.part,c)} belongs to the ${Qe(a.section)}, so it can't be copied`);let d=Pa(a,c.entry);return a.canvas.pieces.push({...structuredClone(c),id:d,frame:Ct({...c.frame,x:c.frame.x+2,y:c.frame.y+2},tt(a.canvas))}),it(e,a),!0}case"settings":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id);Ve(c.entry)||de("Edit this piece's words instead");let d=tr(t.settings,typeof c.entry=="string"?c.entry:c.entry.kind,de);return d?c.settings=d:delete c.settings,it(e,a),!0}case"phoneHide":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id);return t.hide?c.phone={...c.phone,hide:!0}:c.phone&&(delete c.phone.hide,Object.keys(c.phone).length||delete c.phone),it(e,a),!0}case"phoneOrder":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id);c.phone?.hide&&de("It does not show on phones");let d=new Map(a.canvas.pieces.map(w=>[w.id,w])),p=Rn(a.canvas).filter(w=>!d.get(w).phone?.hide),u=p.indexOf(c.id),h=t.dir==="up"?u-1:u+1;(h<0||h>=p.length)&&de(t.dir==="up"?"It is first on phones already":"It is last on phones already"),[p[u],p[h]]=[p[h],p[u]];let f={...a.canvas,pieces:a.canvas.pieces.map(w=>({...w,...w.phone?{phone:{...w.phone.hide?{hide:!0}:{}}}:{}}))},g=Rn(f).filter(w=>!d.get(w).phone?.hide).every((w,y)=>p[y]===w);for(let w of a.canvas.pieces){let y=p.indexOf(w.id),b={...w.phone?.hide?{hide:!0}:{},...!g&&y>=0?{order:y}:{}};b.hide||b.order!==void 0?w.phone=b:delete w.phone}return it(e,a),!0}case"split":{let a=Lt(e,t.piece,n),c=zt(a,t.piece.id),d=typeof c.entry=="string"?Ho[c.entry]:void 0;d||de("This piece does not split");let p=new Set(cn(n,a.part,a.zone).flatMap(([,g])=>g.kinds)),u=Wc(a),h=d.filter(g=>p.has(g)&&!u.has(g));h.length||de("Nothing to split into here"),c.frame.w<h.length&&de(`Make it at least ${h.length} columns wide first`);let f=Math.floor(c.frame.w/h.length),m=h.map((g,w)=>({id:g,entry:g,frame:{...c.frame,x:c.frame.x+w*f,w:w===h.length-1?c.frame.w-w*f:f},...c.layer?{layer:c.layer}:{},...c.phone?.hide?{phone:{hide:!0}}:{}}));return a.canvas.pieces.splice(a.canvas.pieces.indexOf(c),1,...m),it(e,a),!0}case"zone":return fw(e,t.section,t.op,n),!0;case"reset":{let a=e.parts[t.slot.section]?.part;if(a)for(let c of[gt,...Ht])delete e.layout?.canvases?.[`${a}/${c}`];return e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return de("It places its pieces freely already")}}var Hf=5;function fw(e,t,n,o){let s=e.parts[t]?.part;if(!s||!o.parts[s]?.card)return de(`This ${Qe(t)} has no zones`);if(!Fn(e.layout?.canvases,s).some(d=>d!=="mini")){let d=Ht.find(p=>p!=="mini"&&o.canvases?.[`${s}/${p}`]);if(!d)return de(`This ${Qe(t)} can't be placed freely yet`);it(e,Uc(e,t,o,void 0,d))}let r=e.layout.canvases,i=d=>`${s}/${d}`,l=on.filter(d=>r[i(d)]),a=_i(r,s),c=(d,p)=>d.forEach((u,h)=>r[i(u)]=Vp(r[i(u)],p[h]));switch(n.op){case"addColumn":{if(l.length>=on.length)return de(`A ${Qe(t)} has at most ${on.length} columns`);let d=a.indexOf(Math.max(...a)),p=Math.floor(a[d]/2);if(p<_n)return de("No column is wide enough to share");let u=on.filter(w=>!r[i(w)]),h=l[l.length-1],f=u.find(w=>!h||w>h)??u[0];r[i(f)]={pieces:[],height:Hf};let m=on.filter(w=>r[i(w)]),g=m.map(w=>w===f?p:w===l[d]?a[d]-p:a[l.indexOf(w)]);c(m,g);return}case"removeColumn":{let d=l.indexOf(n.zone);if(d<0)return de("That column is gone");if(l.length===1)return de(`A ${Qe(t)} needs at least one column`);let p=l[d>0?d-1:1],u=r[i(l[d])],h=r[i(p)];if(u.pieces.some(w=>h.pieces.some(y=>y.id===w.id)))return de("The column beside it holds the same piece");let f=Math.max(0,...h.pieces.map(w=>Bt(w.frame))),m=Math.min(...u.pieces.map(w=>w.frame.y),1/0);h.pieces=[...h.pieces,...u.pieces.map(w=>({...w,frame:{...w.frame,y:w.frame.y-(Number.isFinite(m)?m:0)+f}}))],delete r[i(l[d])];let g=l.filter((w,y)=>y!==d);c(g,g.map(w=>a[l.indexOf(w)]+(w===p?a[d]:0)));return}case"width":{let d=l.indexOf(n.zone);if(d<0)return de("That column is gone");if(l.length===1)return de(`One column fills the ${Qe(t)}`);let p=Math.round(n.cols)-a[d],u=d<l.length-1?Tl(a,d,p):Tl(a,d-1,-p);if(u.every((h,f)=>h===a[f]))return de(`Each column is at least ${_n} of ${Ms} wide`);c(l,u);return}case"bar":{let d=i(n.bar);if(n.show){if(r[d])return de("It shows already");r[d]={pieces:[],height:Hf};return}let p=r[d];if(!p)return de("It is hidden already");if(p.pieces.some(u=>!u.hidden))return de(`Move its pieces out first: only an empty ${Pn[n.bar].toLowerCase()} can be hidden`);delete r[d];return}}}var Fa=class extends Error{},ge=e=>{throw new Fa(e)};function dt(e){let t=e.entry;return typeof t=="string"?Jt[t]??Ei[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function qc(e,t,n){let o=structuredClone(e),s=[],r=new Set;try{za(o,t,fn(o,n),s,r)}catch(l){if(l instanceof Fa||l instanceof li||Zp(l))return{ok:!1,reason:l.message};throw l}let i=Vi(o,n,r);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:o,notes:s}}function jf(e,t,n){let o=/^slot:([^/]+)\/([\w-]+)$/.exec(n);if(!o)return null;let s=t.parts[o[1]]?.section;return s&&e.parts[s]?.part===o[1]?{section:s,slot:o[2]}:null}function Gc(e,t,n){let o=n(e.layout?.boxes[t]?.pieces??[]);$r(e,t,o.length?{pieces:o}:null)}function yt(e,t,n,o){let s=e.parts[t.section],r=s&&n.parts[s.part]?.slots[t.slot];if(!s||!r)return ge(`There is no spot "${t.slot}" here`);let i=Bn(t.section,r.template);return o.add(i),{spec:e,ref:t,pick:s,def:r,a:structuredClone(sn(e,t.section,r,t.slot)),component:i,lib:n}}function xt(e){let t=e.a;if(t.grid){let n=t.pieces.filter(o=>!o.hidden).sort((o,s)=>yo(o.cell,s.cell));t.pieces=[...n,...t.pieces.filter(o=>o.hidden)]}for(let n of t.pieces)n.layer===0&&delete n.layer;$r(e.spec,Vt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Dn(e.def))?null:t)}function Kc(e){e.a.grid||(e.a.lined&&ge("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=Ar(e.a,e.def))}function Zf(e,t){let n=e.a.grid;if(!(!t||!n||n.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=Ge||ge("That place is outside the grid");for(let o of e.a.pieces){let s=t.cells.find(l=>l.id===o.id)?.cell;if(!o.cell||!s)continue;let r=Math.round(s.r),i=Math.round(s.h);r>=1&&i>=1&&r+i-1<=Ge||ge("That place is outside the grid"),o.cell={...o.cell,r,h:i}}e.a.grid={...n,rows:t.rows,fine:!0}}}var Kf=e=>e.reduce((t,n)=>n.cell&&!n.hidden?Math.max(t,n.cell.r+n.cell.h-1):t,0),Xc=(e,t)=>e.section===t.section&&e.slot===t.slot;function An(e,t){let n=e.a.pieces.findIndex(s=>s.id===t);if(n<0)return ge("That piece is not in this spot");let o=e.a.pieces[n];return{list:o.hidden?"held":"pieces",i:n,piece:o}}function Wf(e){return e.filter(n=>!n.hidden&&!n.phone?.hide).map((n,o)=>({p:n,k:n.phone?.order??o,i:o})).sort((n,o)=>n.k-o.k||n.i-o.i).map(n=>n.p)}function Uf(e,t){let n=t.every((o,s)=>o===e.filter(r=>!r.hidden&&!r.phone?.hide)[s]);for(let o=0;o<e.length;o++){let s=e[o],r=t.indexOf(s),i={...s.phone?.hide?{hide:!0}:{},...!n&&r>=0?{order:r}:{}},l={...s};i.hide||i.order!==void 0?l.phone=i:delete l.phone,e[o]=l;let a=t.indexOf(s);a>=0&&(t[a]=l)}}function Gf(e,t){let n=An(e,t);e.a.pieces.splice(n.i,1);let{cell:o,hidden:s,layer:r,phone:i,...l}=n.piece;return i?.hide?{...l,phone:{hide:!0}}:l}function Zc(e,t,n){e.a.pieces.some(l=>l.id===t.id)&&ge(`${dt(t)} is already in this spot`);let o=Se(t.id)?gw(e,t.id.slice(3)):bw(e.lib,e.def,t);if(o&&ge(o),n.kind==="insert"){e.a.grid&&ge("This spot places pieces freely. Drop it on the cells.");let l=e.a.pieces.filter(d=>!d.hidden),a=Math.max(0,Math.min(l.length,Math.round(n.index))),c=a<l.length?e.a.pieces.indexOf(l[a]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}Kc(e),Zf(e,n.fine);let s=Mi(n.cell,e.a.grid.cols),r=n.cell;if(!s||s.c!==r.c||s.w!==r.w||s.r!==r.r||s.h!==r.h||s.r+s.h-1>Ge)return ge("That place is outside the grid");let i=qf(e.a.pieces,s);e.a.pieces.push({...t,cell:s,...i?{layer:i}:{}})}function gw(e,t){let n=Mr(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return n?n.startsWith("cannot go in")?Hc({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):n.startsWith("stays in")?`${gn} It stays with the rest of its template.`:n==="cannot move inside itself"?`${gn} That spot is inside it.`:n.startsWith("is read by a script")?`${gn} The skin's script looks for it where it is.`:`${gn} This part stays where it is.`:null}function bw(e,t,n){if(!Lr(e,t,n))return null;let o=mn(t,n),s=o?e.scope?.[o]:void 0;return s?Hc(_a(s),t.template):`${gn} This spot does not take ${dt(n)}.`}function Xf(e,t){return(jt(e.spec,e.lib).get(e.component)??[]).flatMap(o=>o.arrangement.pieces.filter(s=>!(t&&Xc(o,t.slot)&&s.id===t.id)))}function ww(e,t,n,o,s){let r=ct(e.entry),i=mn(t.def,e),{block:l,...a}=e,c=n.def.blocks[r]?a:{...a,...i?{block:i}:{}};mn(n.def,c)!==i&&c.settings&&(delete c.settings,s.push(`${dt(c)} takes this spot's look, so its settings start fresh`));let d=Xf(n,{slot:o,id:o.id});if(d.some(p=>p.id===c.id)){let p=Ve(c.entry)?Di(d,r):Bi(d);if(!p)return ge(`This part of the skin has ${dt(c)} as many times as it can`);c.id=p}return c}function vw(e,t){let n=e.grid.cols,o=e.pieces.filter(r=>!r.hidden&&r.cell).map(r=>r.cell),s={...t,c:t.c+t.w};return s.c+s.w-1<=n&&!o.some(r=>Wo(r,s))?s:{...t,r:Math.min(Ge-t.h+1,Kf(e.pieces)+1)}}function qf(e,t){let n=e.filter(o=>!o.hidden&&o.cell&&Wo(o.cell,t));return n.length?Math.min(hn,Math.max(...n.map(o=>o.layer??0))+1):0}function yw(e,t,n,o,s){let r=Math.floor(t/e),i=1;return Array.from({length:e},(l,a)=>{let c=a===e-1?t-i+1:r,d={c:i,w:c,r:n,h:1};return o&&(d.x=o),s&&(d.y=s),i+=c,d})}function za(e,t,n,o,s){if(!Vf(e,t,n,i=>za(e,i,n,o,s),i=>{let l=e.parts[i.section],a=l&&n.parts[l.part]?.slots[i.slot];return a?sn(e,i.section,a,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return ge("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return ge("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return Gp(e,t,n,o);case"drop":{let i=yt(e,t.piece,n,s),l=Xc(t.piece,t.target.slot),a=l?i:yt(e,t.target.slot,n,s),c=Gf(i,t.piece.id),d=l||Se(c.id)?c:ww(c,i,a,t.piece,o);Zc(a,d,t.target),xt(i),l||xt(a);return}case"add":{let i=yt(e,t.target.slot,n,s),l=structuredClone(t.entry);Ve(l)||(l.kind==="link"?yn(l.label)&&Ss(l.href):l.kind==="fact"?yn(l.label)&&Number.isInteger(l.field)&&l.field>0:Cs(l.text))||ge("That piece needs its words checked");let a=jt(e,n).get(i.component)??[],c=ct(l),{kept:d,drawn:p}=Rl(e,a),u=[...Ps(d),...p.map(w=>({id:w,entry:w}))],h=Ve(l)?Di(u,c):Bi(u);if(!h)return ge(`This part of the skin has ${dt({entry:l})} as many times as it can`);let f=i.def.blocks[c]?void 0:t.block??a.map(w=>w.def.blocks[c]).find(w=>w),m=f?{block:f}:{},g=t.settings?tr(t.settings,c,ge):void 0;Zc(i,{id:h,entry:l,...m,...g?{settings:g}:{}},t.target),xt(i);return}case"copy":{let i=yt(e,t.piece,n,s),l=An(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a=mn(i.def,l.piece);a&&n.scope?.[a]?.copyable===!1&&ge(`${dt(l.piece)} holds a spot of its own, so it can't be copied`);let c=Xf(i),d=Ve(l.piece.entry)?Di(c,ct(l.piece.entry)):Bi(c);if(!d)return ge(`This part of the skin has ${dt(l.piece)} as many times as it can`);let{cell:p,layer:u,hidden:h,...f}=structuredClone(l.piece),m={...f,id:d};if(i.a.grid&&p){let g=vw(i.a,p),w=qf(i.a.pieces,g);i.a.pieces.push({...m,cell:g,...w?{layer:w}:{}})}else i.a.pieces.splice(l.i+1,0,m);o.push(`${dt(m)} copied`),xt(i);return}case"resize":{let i=yt(e,t.piece,n,s);Kc(i),Zf(i,t.fine);let l=An(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a=l.piece.cell,c={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&ge("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>Ge)&&ge("It does not fit there"),l.piece.cell=c,xt(i);return}case"align":{let i=yt(e,t.piece,n,s);Kc(i);let l=An(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a={...l.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let d=t[c];d===void 0?delete a[c]:xn.includes(d)?a[c]=d:ge("Unknown line-up")}l.piece.cell=a,xt(i);return}case"remove":{let i=yt(e,t.piece,n,s);if(Se(t.piece.id)){let l=An(i,t.piece.id);i.a.pieces[l.i]={...l.piece,hidden:!0}}else Gf(i,t.piece.id);xt(i);return}case"dropEl":{if(!n.elements)return ge("This library cannot move elements");let i=Tr(e,t.el),l=i&&jf(e,n,i.key);if(l)return za(e,{t:"drop",piece:{...l,id:`el:${t.el}`},target:t.target},n,o,s);i&&Gc(e,i.key,c=>c.filter(d=>d.id!==`el:${t.el}`));let a=yt(e,t.target.slot,n,s);Zc(a,{id:`el:${t.el}`,entry:Zo},t.target),xt(a);return}case"hideEl":case"showEl":{let i=Tr(e,t.el),l=i&&jf(e,n,i.key);if(l)return za(e,{t:t.t==="hideEl"?"hide":"show",piece:{...l,id:`el:${t.el}`}},n,o,s);let a=`el:${t.el}`;if(t.t==="showEl"){if(!i)return ge("It shows already");Gc(e,i.key,d=>d.filter(p=>p.id!==a));return}if(i)return ge("It is hidden already");if(!n.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return ge("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return ge("Hide the whole piece instead");Gc(e,`el:${c}`,d=>[...d,{id:a,entry:Zo,hidden:!0}]);return}case"hide":case"show":{let i=yt(e,t.piece,n,s),l=An(i,t.piece.id);if(l.list==="held"==(t.t==="hide"))return ge(t.t==="hide"?"It is hidden already":"It shows already");let a={...l.piece};t.t==="hide"?a.hidden=!0:(delete a.hidden,i.a.grid&&(!a.cell||a.cell.c+a.cell.w-1>i.a.grid.cols)&&(a.cell={c:1,w:i.a.grid.cols,r:Math.min(Ge,Kf(i.a.pieces)+1),h:1})),i.a.pieces[l.i]=a,xt(i);return}case"layer":{let i=yt(e,t.piece,n,s);if(!i.a.grid)return ge("Only pieces placed freely stack");let l=An(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a=l.piece.layer??0,c=i.a.pieces.filter(u=>u!==l.piece&&!u.hidden).map(u=>u.layer??0),d={front:Math.max(a,...c.map(u=>u+1)),back:Math.min(a,...c.map(u=>u-1)),forward:a+1,backward:a-1}[t.to],p=Math.max(-hn,Math.min(hn,d));if(p===a)return ge(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");l.piece.layer=p,xt(i);return}case"phoneHide":{let i=yt(e,t.piece,n,s),l=An(i,t.piece.id);if(l.list==="held")return ge("It is hidden everywhere already");if(!!l.piece.phone?.hide===t.hide)return ge(t.hide?"It is hidden on phones already":"It shows on phones already");let a={...l.piece};t.hide?a.phone={hide:!0}:delete a.phone,i.a.pieces[l.i]=a,Uf(i.a.pieces,Wf(i.a.pieces)),xt(i);return}case"phoneOrder":{let i=yt(e,t.piece,n,s),l=An(i,t.piece.id);if(l.list==="held"||l.piece.phone?.hide)return ge("It does not show on phones");let a=Wf(i.a.pieces),c=a.indexOf(l.piece),d=t.dir==="up"?c-1:c+1;if(d<0||d>=a.length)return ge(t.dir==="up"?"It is first on phones already":"It is last on phones already");[a[c],a[d]]=[a[d],a[c]],Uf(i.a.pieces,a),xt(i);return}case"freeUp":{let i=yt(e,t.slot,n,s);if(i.a.grid)return ge("This spot already places pieces freely");let{lined:l,...a}=i.a;i.a=Ar(a,i.def),xt(i);return}case"lineUp":{let i=yt(e,t.slot,n,s);if(!i.a.grid&&i.a.lined)return ge("This spot already keeps its pieces in a line");let l=({cell:c,layer:d,...p})=>p,a=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&a.sort((c,d)=>yo(c.cell,d.cell)),i.a={pieces:[...a.map(l),...i.a.pieces.filter(c=>c.hidden).map(l)],lined:!0},xt(i);return}case"finer":{let i=yt(e,t.slot,n,s);if(!i.a.grid)return ge("Turn on Place freely first");if(i.a.grid.cols*2>eo)return ge("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let l of i.a.pieces)l.cell&&(l.cell={...l.cell,c:l.cell.c*2-1,w:l.cell.w*2});xt(i);return}case"split":{let i=yt(e,t.piece,n,s),l=An(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a=ct(l.piece.entry),c=Ho[a];if(!c)return ge(`${dt(l.piece)} does not split`);let d=jt(e,n).get(i.component)??[],p=new Set(Ps(d).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!p.has(h));if(u.length||ge("Nothing to split into here"),i.a.grid){let h=l.piece.cell;h.w<u.length&&ge(`Make it at least ${u.length} columns wide first`);let f=yw(u.length,h.w,h.r,"start").map(m=>({...m,c:m.c+h.c-1,h:h.h}));i.a.pieces.splice(l.i,1,...u.map((m,g)=>({id:m,entry:m,cell:f[g]})))}else i.a.pieces.splice(l.i,1,...u.map(h=>({id:h,entry:h})));xt(i);return}case"settings":{let i=yt(e,t.piece,n,s),l=An(i,t.piece.id);Ve(l.piece.entry)||ge("Edit this piece's words instead");let a=tr(t.settings,ct(l.piece.entry),ge);a?l.piece.settings=a:delete l.piece.settings,xt(i);return}case"box":{let i=yt(e,t.slot,n,s);if(!i.a.grid)return ge("Turn on Place freely first");let l={...i.a.grid},a=t.box,c=(d,p,u)=>d===void 0||Number.isInteger(d)&&d>=p&&d<=u;if((!c(a.cols,1,eo)||!c(a.rows,1,Ge)||!c(a.gapX,0,Es)||!c(a.gapY,0,Es)||!c(a.rowMin,0,$i))&&ge("That setting is out of range"),a.rows!==void 0&&(l.rows=a.rows),"rows"in a&&a.rows===void 0&&delete l.rows,a.gapX!==void 0&&(l.gapX=a.gapX),a.gapY!==void 0&&(l.gapY=a.gapY),a.rowMin!==void 0&&(l.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==l.cols){let d=l.cols,p=a.cols,u=h=>{let f=Math.min(p,Math.floor((h.c-1)*p/d)+1),m=Math.max(1,Math.min(p-f+1,Math.round(h.w*p/d)));return{...h,c:f,w:m}};l.cols=p;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=l,xt(i);return}case"reset":{let i=yt(e,t.slot,n,s),l=(jt(e,n).get(i.component)??[]).filter(h=>!Xc(h,t.slot)),a=new Map;for(let h of jt(e,n).get(i.component)??[])for(let f of h.def.default)a.set(f,(a.get(f)??0)+1);let c=new Map;for(let h of Ps(l))Ve(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let d=Dn(i.def),p=h=>(c.get(h.id)??0)<Math.max(1,a.get(h.id)??0),u=d.pieces.filter(h=>!p(h));for(let h of u)o.push(`${dt(h)} stays where you put it`);i.a={...d,pieces:d.pieces.filter(p)},xt(i);return}}}var Oe=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},xw=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function ci(e,t){let n=Hi(e,t);return n?.cls?xw(n.cls.split(/\s+/)[0]):n?.tag?`${n.tag} element`:"Element"}var uo=(e,t)=>Se(t.id)?ci(e,t.id.slice(3)):dt(t);function Yc(e,t,n,o){let s=Oe("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=jt(n.spec(),o).get(t)??[],l=n.selected(),a=(p,u)=>{let h=n.dispatch(p);if(!h.ok){u.append(Oe("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}r()},c=new Set;for(let{section:p,slot:u,def:h,arrangement:f}of i){c.add(h.template);let m=Oe("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Oe("span",{class:"tune-layers-label"},h.label)),g=Oe("ul",{role:"group"});if(m.append(g),n.phone){let y=h.kinds.filter(b=>!vn.includes(b));if(y.length){let b=Oe("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},Oe("option",{value:""},"Add a piece\u2026"),...y.map(v=>Oe("option",{value:v},dt({entry:v}))));b.addEventListener("change",()=>{let v=b.value;if(!v)return;let k=Nn(f),C=f.grid?{kind:"cell",slot:{section:p,slot:u},cell:{c:1,w:f.grid.cols,r:Math.min(Ge,k.reduce((_,L)=>Math.max(_,L.cell?L.cell.r+L.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:p,slot:u},index:k.length};a({t:"add",entry:v,target:C},m)}),m.insertBefore(b,g)}}let w=Nn(f);f.grid&&w.sort((y,b)=>yo(y.cell,b.cell));for(let y of w){let b={section:p,slot:u,id:y.id},v=`${p}/${u}/${y.id}`,k=Oe("li",{role:"treeitem",class:"tune-layers-row","data-piece":v});l===v&&k.setAttribute("aria-selected","true");let C=Oe("button",{type:"button",class:"tune-link"},uo(o,y));C.addEventListener("click",()=>n.select(b));let _=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${uo(o,y)}`},"Hide");if(_.addEventListener("click",()=>a(Se(y.id)?{t:"hideEl",el:y.id.slice(3)}:{t:"hide",piece:b},k)),k.append(C,_),!Se(y.id)){let L=uo(o,y),Z=!!y.phone?.hide,G=Oe("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(Z),"aria-label":`${Z?"Show":"Hide"} ${L} on phones`},Z?"Show on phones":"Hide on phones");if(G.addEventListener("click",()=>a({t:"phoneHide",piece:b,hide:!Z},k)),k.append(G),!Z){let le=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} up on phones`},"Phone \u2191");le.addEventListener("click",()=>a({t:"phoneOrder",piece:b,dir:"up"},k));let ze=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} down on phones`},"Phone \u2193");ze.addEventListener("click",()=>a({t:"phoneOrder",piece:b,dir:"down"},k)),k.append(le,ze)}if(n.phone&&(Ve(y.entry)||kn.test(y.id))){let le=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${L}`},"Copy");le.addEventListener("click",()=>a({t:"copy",piece:b},k)),k.append(le)}}if(f.grid&&!n.phone){let L=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${uo(o,y)} forward`},"\u2191");L.addEventListener("click",()=>a({t:"layer",piece:b,to:"forward"},k));let Z=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${uo(o,y)} back`},"\u2193");Z.addEventListener("click",()=>a({t:"layer",piece:b,to:"backward"},k)),k.append(L,Z)}if(Rs.test(y.id)||kn.test(y.id)){let L=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${uo(o,y)}`},"Delete");L.addEventListener("click",()=>a({t:"remove",piece:b},k)),k.append(L)}g.append(k)}for(let y of Sn(f)){let b={section:p,slot:u,id:y.id},v=Oe("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${p}/${u}/${y.id}`}),k=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${uo(o,y)}`},"Show");k.addEventListener("click",()=>a(Se(y.id)?{t:"showEl",el:y.id.slice(3)}:{t:"show",piece:b},v)),v.append(Oe("span",{},`${uo(o,y)} (hidden)`),k),g.append(v)}s.append(m)}let d=[];for(let[p,u]of Object.entries(n.spec().layout?.boxes??{}))if(p.startsWith("el:"))for(let h of Sn(u)){let f=Hi(o,h.id.slice(3));f&&f.fits.some(m=>c.has(m))&&d.push(h.id.slice(3))}if(d.length){let p=Oe("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Oe("span",{class:"tune-layers-label"},"Hidden parts")),u=Oe("ul",{role:"group"});for(let h of d){let f=Oe("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),m=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${ci(o,h)}`},"Show");m.addEventListener("click",()=>a({t:"showEl",el:h},f)),f.append(Oe("span",{},`${ci(o,h)} (hidden)`),m),u.append(f)}p.append(u),s.append(p)}};return r(),e.append(Oe("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:r}}function Yf(e,t,n,o){let s=Oe("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=`${t.part}/${t.slot}`,l=n.spec().layout?.canvases?.[i]??o.canvases?.[i];if(!l)return;let a=Oe("ul",{role:"group"});s.append(a);let c=new Map(l.pieces.map(u=>[u.id,u])),d=[...Rn(l),...l.pieces.filter(u=>!u.hidden&&!Rn(l).includes(u.id)).map(u=>u.id)],p=n.selected();for(let u of d){let h=c.get(u);if(Se(h.id))continue;let f={section:t.section,slot:t.slot,id:u},m=`${t.section}/${t.slot}/${u}`,g=uo(o,h),w=Oe("li",{role:"treeitem",class:"tune-layers-row","data-piece":m});p===m&&w.setAttribute("aria-selected","true");let y=C=>{let _=n.dispatch(C);_.ok?r():w.append(Oe("p",{class:"tune-note tune-slot-error",role:"alert"},_.reason))},b=Oe("button",{type:"button",class:"tune-link"},g);b.addEventListener("click",()=>n.select(f));let v=!!h.phone?.hide,k=Oe("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(v),"aria-label":`${v?"Show":"Hide"} ${g} on phones`},v?"Show on phones":"Hide on phones");if(k.addEventListener("click",()=>y({t:"phoneHide",piece:f,hide:!v})),w.append(b,k),!v){let C=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} up on phones`},"Phone \u2191");C.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"up"}));let _=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} down on phones`},"Phone \u2193");_.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"down"})),w.append(C,_)}a.append(w)}};r()}var Jc=/image|portrait|avatar|picture|photo/,kw=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],ue=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function Qf(e,t,n,o,s="main"){let r=e.parts[n]?.part;if(!r)return null;let i=`${r}/${s}`;return(e.layout?.canvases?.[i]??t.canvases?.[i])?.pieces.find(a=>a.id===o)??null}var Qc=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Sw=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function Cw(e,t,n){if(n.block)return n.block;for(let o of Object.values(e.parts[t]?.slots??{}))if(o.blocks[Qc(n)])return o.blocks[Qc(n)];return null}function eg(e,t,n,o,s={}){let r=ue("div",{class:"tune-slot tune-canvas-card"});e.append(r);let i=()=>{r.replaceChildren();let l=Qf(n.spec(),o,t.section,t.id,t.slot),a=l?typeof l.entry=="string"?l.entry:l.entry.kind:t.id,c=Qe(t.section);r.append(ue("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let d=(b,v)=>{let k=n.dispatch(b);if(!k.ok){let C=v.querySelector(":scope > .tune-slot-error");C||v.append(C=ue("p",{class:"tune-note tune-slot-error",role:"alert"})),C.textContent=k.reason;return}r.isConnected&&i()};if(Jc.test(a)&&!(l&&xe(l))){let b=ue("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});b.append(ue("span",{class:"tune-slot-name"},"Shape"));for(let v of kw){let k=v.ratio===null?!l?.ratio:!!l?.ratio&&Math.abs(l.ratio-v.ratio)<.001,C=ue("button",{type:"button",class:"pv-btn tune-small","data-ratio":v.ratio===null?"own":String(+v.ratio.toFixed(4)),"aria-pressed":String(k)},v.label);C.addEventListener("click",()=>d({t:"ratio",piece:t,ratio:v.ratio},b)),b.append(C)}r.append(b)}if(l&&a in Vo&&r.append(ng(l,a,t,d)),a==="image"&&t.section==="header"&&s.headerImage){let b=s.headerImage,v="Upload it to your board's File Manager, then paste its address.",k=ue("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});k.value=b.get();let C=ue("p",{class:"tune-note"},b.get()?v:`No picture yet. ${v}`);k.addEventListener("change",()=>{let L=b.set(k.value.trim());C.textContent=L??v});let _=ue("div",{class:"tune-row"},ue("span",{class:"tune-slot-name"},"Picture"),k);r.append(_,C)}let p=n.spec().parts[t.section]?.part,u=p?`${p}/${t.slot}`:"",h=p?(n.spec().layout?.canvases?.[u]??o.canvases?.[u])?.pieces??[]:[];if(l&&p&&!Jc.test(a)&&!xe(l)&&h.some(b=>b!==l&&!b.hidden&&Jc.test(Qc(b))&&!xe(b)&&Sw(b.frame,l.frame))){let b=ue("div",{class:"tune-slot-advice",role:"note"},ue("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),v=Cw(o,p,l);if(v&&s.shade){let k=`${v}@0`,C=s.shaded?.(k)??!1,_=ue("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},C?"Shade added":"Add a shade behind the words");_.disabled=C,_.addEventListener("click",()=>{s.shade(k),r.isConnected&&i()}),b.append(_)}r.append(b)}if(l&&!xe(l)){let b=ue("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});b.append(ue("span",{class:"tune-slot-name"},"Shows to"));for(let[v,k]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let C=ue("button",{type:"button",class:"pv-btn tune-small","data-who":v??"all","aria-pressed":String((l.who??null)===v)},k);C.addEventListener("click",()=>d({t:"who",piece:t,who:v},b)),b.append(C)}r.append(b)}p&&Dp(t.slot)&&o.parts[p]?.card&&Ew(r,n,o,t.section,p,t.slot,d);let f=ue("div",{class:"tune-row tune-canvas-layer"}),m=ue("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),g=ue("button",{type:"button",class:"pv-btn tune-small"},"Send back");m.addEventListener("click",()=>d({t:"layer",piece:t,to:"forward"},f)),g.addEventListener("click",()=>d({t:"layer",piece:t,to:"backward"},f)),f.append(m,g),r.append(f);let y=!!(p&&n.spec().layout?.canvases?.[u])||!p?h.filter(b=>b.hidden):cn(o,p,t.slot).flatMap(([b,v])=>Sn(sn(n.spec(),t.section,v,b)));if(y.length){let b=ue("ul",{class:"tune-slot-held"});for(let v of y){let k=v.id.startsWith("el:")?ci(o,v.id.slice(3)):dt({entry:v.entry}),C=ue("li",{"data-piece":v.id},ue("span",{class:"tune-slot-name"},k)),_=ue("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${k}`},"Show");_.addEventListener("click",()=>d({t:"show",piece:{section:t.section,slot:t.slot,id:v.id}},C)),C.append(_),b.append(C)}r.append(ue("p",{class:"tune-slot-title"},`Taken off the ${c}`),b)}};i()}function Ew(e,t,n,o,s,r,i){let l=t.spec().layout?.canvases,a=Fn(l,s).length?l:n.canvases,c=Fn(a,s),d=on.filter(g=>c.includes(g)),p=_i(a,s),u=g=>({t:"zone",section:o,op:g}),h=ue("div",{class:"tune-canvas-zones",role:"group","aria-label":"Columns and bars"});h.append(ue("p",{class:"tune-slot-title"},"Columns and bars"));let f=d.indexOf(r);if(f>=0&&d.length>1){let g=ue("div",{class:"tune-row tune-zone-width"}),w=`Width of the ${Pn[r].toLowerCase()}`,y=Ms-_n*(d.length-1),b=ue("input",{type:"range",min:String(_n),max:String(y),step:"1","aria-label":w}),v=ue("input",{type:"number",min:String(_n),max:String(y),step:"1","aria-label":`${w}, of ${Ms}`,class:"tune-num"});b.value=v.value=String(p[f]);let k=C=>i(u({op:"width",zone:r,cols:Math.max(_n,Math.min(y,Math.round(C)))}),g);b.addEventListener("input",()=>v.value=b.value),b.addEventListener("change",()=>k(Number(b.value))),v.addEventListener("change",()=>k(Number(v.value))),g.append(ue("span",{class:"tune-slot-name"},"Width"),b,v,ue("span",{class:"tune-note"},`of ${Ms}`)),h.append(g)}let m=ue("div",{class:"tune-row"});if(d.length<on.length){let g=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":"add"},"Add a column");g.addEventListener("click",()=>i(u({op:"addColumn"}),h)),m.append(g)}if(d.length>1)for(let g of d){let w=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`remove-${g}`},`Remove the ${Pn[g].toLowerCase()}`);w.addEventListener("click",()=>i(u({op:"removeColumn",zone:g}),h)),m.append(w)}for(let g of["top","bottom"]){let w=c.includes(g),y=Pn[g].toLowerCase(),b=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`${g}-${w?"hide":"show"}`},w?`Hide the ${y}`:`Show the ${y}`);b.addEventListener("click",()=>i(u({op:"bar",bar:g,show:!w}),h)),m.append(b)}h.append(m),c.some(g=>g==="top"||g==="bottom")&&h.append(ue("p",{class:"tune-note"},"Only an empty bar can be hidden.")),e.append(h)}function tg(e,t,n,o){let s=ue("div",{class:"tune-slot tune-stamp-card"}),r=()=>{s.replaceChildren();let i=Qf(n.spec(),o,t.section,t.id,t.slot),l=i?typeof i.entry=="string"?i.entry:i.entry.kind:"";!i||!(l in Vo)||s.append(ng(i,l,t,(a,c)=>{let d=n.dispatch(a);d.ok?s.isConnected&&r():c.append(ue("p",{class:"tune-note tune-slot-error",role:"alert"},d.reason))}))};r(),s.childElementCount&&e.prepend(s)}var Jf=[{v:null,label:"The skin's own"},{v:0,label:"Plain"},{v:.35,label:"Light"},{v:.7,label:"Rich"},{v:1,label:"Full"}],$w={ornline:[{v:void 0,label:"Points right"},{v:1,label:"Points left"}],orncorner:[{v:void 0,label:"Top left"},{v:1,label:"Top right"},{v:2,label:"Bottom right"},{v:3,label:"Bottom left"}]};function ng(e,t,n,o){let s=ue("div",{class:"tune-stamp",role:"group","aria-label":"Ornament"}),r={...e.settings?.stamp??{}},i=(p,u)=>{let h=Object.fromEntries(Object.entries(p).filter(([,g])=>g!==void 0)),f={...e.settings??{}};delete f.stamp;let m=Object.keys(h).length?{...f,stamp:h}:f;o({t:"settings",piece:n,settings:Object.keys(m).length?m:null},u)},l=(p,u,h,f,m)=>{let g=ue("label",{class:`tune-row ${u}`},ue("span",{class:"tune-slot-name"},p)),w=ue("select",{});for(let[y,b]of h){let v=ue("option",{value:y},b);y===f&&(v.selected=!0),w.append(v)}return w.addEventListener("change",()=>m(w.value,g)),g.append(w),g};s.append(l("Style","tune-stamp-family",[["","The skin's own"],...go.map(p=>[p,xi[p]])],r.family??"",(p,u)=>i({...r,family:p||void 0},u)),l("Detail","tune-stamp-detail",Jf.map(p=>[p.v===null?"":String(p.v),p.label]),r.ornate===void 0?"":String(Jf.find(p=>p.v===r.ornate)?.v??""),(p,u)=>i({...r,ornate:p===""?void 0:Number(p)},u)));let a=ue("div",{class:"tune-row tune-stamp-design"},ue("span",{class:"tune-slot-name"},"Design")),c=ue("button",{type:"button",class:"pv-btn tune-small"},"Another design");if(c.addEventListener("click",()=>i({...r,seed:Math.floor(Math.random()*ki)},a)),a.append(c),r.seed!==void 0){let p=ue("button",{type:"button",class:"pv-btn tune-small"},"The skin's own");p.addEventListener("click",()=>i({...r,seed:void 0},a)),a.append(p)}s.append(a);let d=$w[t];if(d){let p=ue("div",{class:"tune-row tune-stamp-turn",role:"group","aria-label":t==="ornline"?"Which way it points":"Which corner"});p.append(ue("span",{class:"tune-slot-name"},t==="ornline"?"Points":"Corner"));for(let u of d){let h=ue("button",{type:"button",class:"pv-btn tune-small","data-turn":String(u.v??0),"aria-pressed":String(r.turn===u.v)},u.label);h.addEventListener("click",()=>i({...r,turn:u.v},p)),p.append(h)}s.append(p)}return s.append(ue("p",{class:"tune-note"},"Its color is the Fill color in Style.")),s}var og=/image|portrait|avatar|picture|photo/,Lw={start:"Start",center:"Middle",end:"End"},nr=null,ye=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function Mn(e,t,n=!1){let o=ye("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return o.disabled=n,o}function sg(e,t,n,o,s={}){let r=ye("div",{class:"tune-slot"});e.append(r);let i="id"in t?t.id:null,l=()=>{r.replaceChildren();let a=n.spec().parts[t.section],c=a&&o.parts[a.part]?.slots[t.slot];if(!a||!c)return;let d={section:t.section,slot:t.slot},p=sn(n.spec(),t.section,c,t.slot),u=`${d.section}/${d.slot}`,h=s.label??c.label;r.classList.toggle("tune-grid",!!p.grid);let f=(v,k,C)=>{let _=n.dispatch(v);if(!_.ok){let L=k.querySelector(":scope > .tune-slot-error");L||k.append(L=ye("p",{class:"tune-note tune-slot-error",role:"alert"})),L.textContent=_.reason;return}C&&(nr=`${u}/${C}`),r.isConnected&&l()};r.append(ye("p",{class:"tune-slot-title"},`${h}: ${p.grid?"pieces placed freely":"pieces in order"}`));let m=ye("div",{class:"tune-row tune-slot-free"}),g=ye("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(g.checked=!!p.grid,g.addEventListener("change",()=>f(g.checked?{t:"freeUp",slot:d}:{t:"lineUp",slot:d},m)),m.append(g,ye("label",{for:g.id},"Place freely")),p.grid&&p.grid.cols*2<=eo){let v=Mn("Finer grid",`Finer grid: ${p.grid.cols*2} columns`);v.addEventListener("click",()=>f({t:"finer",slot:d},m)),m.append(v)}r.append(m),!p.grid&&!p.lined&&r.append(ye("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let w=ye("ol",{class:"tune-slot-list"}),y=Nn(p),b=Sn(p);if((!i||!y.some(v=>v.id===i))&&(i=y[0]?.id??null),y.forEach((v,k)=>{let C={...d,id:v.id},_=dt(v),L=ye("li",{tabindex:"0","data-piece":v.id,"aria-label":_});"id"in t&&v.id===t.id&&L.classList.add("tune-slot-focus"),L.append(ye("span",{class:"tune-slot-name"},_));let Z=ye("div",{class:"tune-piece-tools"});if(p.grid){if(v.id!==i){let ve=Mn("Place",`Place ${_}`);ve.addEventListener("click",()=>{i=v.id,nr=`${u}/${v.id}`,l()}),Z.append(ve)}}else{let ve=Mn("\u2191",`Move ${_} up`,k===0),R=Mn("\u2193",`Move ${_} down`,k===y.length-1);ve.addEventListener("click",()=>f({t:"drop",piece:C,target:{kind:"insert",slot:d,index:k-1}},L)),R.addEventListener("click",()=>f({t:"drop",piece:C,target:{kind:"insert",slot:d,index:k+1}},L)),Z.append(ve,R)}let G=Mn("Hide",`Hide ${_}`);G.addEventListener("click",()=>f({t:"hide",piece:C},L));let le=Mn("Take out",`Take out ${_}`);if(le.addEventListener("click",()=>f({t:"remove",piece:C},L)),Z.append(G,le),L.append(Z),L.addEventListener("keydown",ve=>{if(ve.target!==L)return;let R=v.cell,B=null;if(!p.grid)ve.key==="ArrowUp"&&k>0&&(B={t:"drop",piece:C,target:{kind:"insert",slot:d,index:k-1}}),ve.key==="ArrowDown"&&k<y.length-1&&(B={t:"drop",piece:C,target:{kind:"insert",slot:d,index:k+1}});else if(R){let ee={ArrowLeft:{c:R.c-1},ArrowRight:{c:R.c+1},ArrowUp:{r:R.r-1},ArrowDown:{r:R.r+1}}[ve.key];ee&&(B={t:"drop",piece:C,target:{kind:"cell",slot:d,cell:{...R,...ee}}})}B&&(ve.preventDefault(),f(B,L,v.id))}),p.grid&&v.cell&&v.id===i){L.append(Aw(C,v.cell,p.grid.cols,f));let ve=ye("div",{class:"tune-row tune-slot-layer"},ye("span",{},`Layer ${v.layer??0}`));for(let[ee,Y]of[["forward","Bring forward"],["backward","Send back"]]){let Q=Mn(Y,`${Y}: ${_}`);Q.addEventListener("click",()=>f({t:"layer",piece:C,to:ee},ve,C.id)),ve.append(Q)}L.append(ve);let R=ct(v.entry),B=y.filter(ee=>ee!==v&&ee.cell&&Wo(ee.cell,v.cell)).map(ee=>ct(ee.entry));if(og.test(R)?null:B.some(ee=>og.test(ee))?v:null){let ee=ye("div",{class:"tune-slot-advice",role:"note"},ye("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),Y=c.blocks[R]?`${c.blocks[R]}@0`:null;if(Y&&s.shade){let Q=s.shaded?.(Y)??!1,We=Mn(Q?"Shade added":"Add a shade behind the words","Add a shade behind the words",Q);We.addEventListener("click",()=>{s.shade(Y),nr=`${u}/${v.id}`,l()}),ee.append(We)}L.append(ee)}}let ze=typeof v.entry=="string"?s.facts?.[ct(v.entry)]:void 0;ze&&L.append(Mw(C,v.settings??{},ze,f)),w.append(L)}),r.append(w),y.length||r.append(ye("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),b.length){let v=ye("div",{class:"tune-slot-held"},ye("p",{class:"tune-slot-title"},"Hidden")),k=ye("ul",{class:"tune-slot-list"});for(let C of b){let _={...d,id:C.id},L=dt(C),Z=ye("li",{tabindex:"0","data-piece":C.id,"aria-label":`${L}, hidden. Press Enter to show it.`}),G=()=>f({t:"show",piece:_},Z,C.id),le=Mn("Show",`Show ${L}`);le.addEventListener("click",G),Z.addEventListener("keydown",ze=>{ze.key==="Enter"&&ze.target===Z&&(ze.preventDefault(),G())}),Z.append(ye("span",{class:"tune-slot-name"},L),ye("div",{class:"tune-piece-tools"},le)),k.append(Z)}v.append(k),r.append(v)}if(n.spec().layout?.boxes[Vt(a.part,t.slot)]){let v=ye("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),k=ye("div",{},v);v.addEventListener("click",()=>f({t:"reset",slot:d},k)),r.append(k)}if(nr?.startsWith(`${u}/`)){let v=nr.slice(u.length+1);nr=null,[...r.querySelectorAll("li[data-piece]")].find(k=>k.dataset.piece===v)?.focus()}};l()}function Aw(e,t,n,o){let s=ye("div",{class:"tune-cell"}),r={section:e.section,slot:e.slot},i=a=>({t:"drop",piece:e,target:{kind:"cell",slot:r,cell:{...t,...a}}}),l=[["Column",t.c,1,n-t.w+1,a=>i({c:a})],["Width",t.w,1,n-t.c+1,a=>({t:"resize",piece:e,w:a,h:t.h})],["Row",t.r,1,1/0,a=>i({r:a})],["Height",t.h,1,1/0,a=>({t:"resize",piece:e,w:t.w,h:a})]];for(let[a,c,d,p,u]of l){let h=ye("div",{class:"tune-row tune-stepper"},ye("span",{},a)),f=Mn("\u2212",`${a} down`,c<=d),m=Mn("+",`${a} up`,c>=p);f.addEventListener("click",()=>o(u(c-1),h,e.id)),m.addEventListener("click",()=>o(u(c+1),h,e.id)),h.append(f,ye("output",{"aria-label":a},String(c)),m),s.append(h)}for(let[a,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let d=ye("div",{class:"tune-row"}),p=ye("select",{"aria-label":c});p.append(ye("option",{value:""},"Fill its cells"),...xn.map(u=>ye("option",{value:u},Lw[u]))),p.value=t[a]??"",p.addEventListener("change",()=>o({t:"align",piece:e,[a]:p.value||void 0},d,e.id)),d.append(ye("label",{},c),p),s.append(d)}return s}function Mw(e,t,n,o){let s=ye("details",{class:"tune-slot-piece"},ye("summary",{},"Which facts show, and their words")),r=i=>{let l=structuredClone(t);i(l),l.hide&&!l.hide.length&&delete l.hide,l.labels&&!Object.keys(l.labels).length&&delete l.labels,o({t:"settings",piece:e,settings:l.hide||l.labels?l:null},s)};for(let i of n){let l=ye("div",{class:"tune-slot-fact"}),a=ye("input",{type:"checkbox","aria-label":`Show ${i.label}`});a.checked=!t.hide?.includes(i.role),a.addEventListener("change",()=>{let d=new Set(t.hide??[]);if(a.checked?d.delete(i.role):d.add(i.role),n.every(p=>d.has(p.role))){a.checked=!0;let p=s.querySelector(":scope > .tune-slot-error");p||s.append(p=ye("p",{class:"tune-note tune-slot-error",role:"alert"})),p.textContent="Keep at least one fact. To show none, take the piece out.";return}r(p=>p.hide=n.map(u=>u.role).filter(u=>d.has(u)))});let c=ye("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let d=c.value.trim();r(p=>{let u={...p.labels??{}};d&&d!==i.label?u[i.role]=d:delete u[i.role],p.labels=u})}),l.append(a,c),s.append(l)}return s.append(ye("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),s}var Na="The layout's own",Zt=e=>`${e} px`,_o=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,Ba=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],Da=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],ed=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function ig(e,t){Rw();let{el:n,row:o}=e,{now:s,set:r}=t,i=(R,B,K,ee,Y,Q,We,_e,Ue,ie=!1)=>{let be=Math.min(Q,Math.max(Y,Math.round(ee/We)*We)),pt=o(R,B,e.slider(Y,Q,We,K??be,_e,Yt=>{pt.classList.remove("tune-unset"),r(ar=>Ue(ar,Yt))}));if(ie&&pt.querySelectorAll("wa-slider, input").forEach(Yt=>Yt.disabled=!0),K===void 0)pt.classList.add("tune-unset");else if(!ie){let Yt=n("button",{type:"button",class:"tune-link"},"Use the layout's own");Yt.addEventListener("click",()=>r(ar=>Ue(ar,void 0),!0)),pt.append(Yt)}return pt},l=(R,B,K,ee)=>o(R,B,e.checkbox(K,ee)),a=e.group("Fill",!1);e.color("Fill color",s.fill?.color,"",(R,B)=>R.fill=_o({...R.fill,color:B}));let c=s.fill?.layers??[],d=(R,B)=>R.fill=_o({...R.fill,layers:B.length?B:void 0});if(c.forEach((R,B)=>{let K=n("div",{class:"tune-layer-head"});K.append(n("strong",{},`Layer ${B+1}: ${R.kind==="gradient"?"gradient":"picture"}`));let ee=ie=>()=>r(be=>{let pt=[...be.fill?.layers??[]],[Yt]=pt.splice(B,1);pt.splice(ie,0,Yt),d(be,pt)},!0);for(let[ie,be,pt]of[["Up",B-1,B===0],["Down",B+1,B===c.length-1]]){let Yt=n("button",{type:"button",class:"tune-link"},ie);Yt.disabled=pt,Yt.addEventListener("click",ee(be)),K.append(Yt)}let Y=n("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(ie=>d(ie,(ie.fill?.layers??[]).filter((be,pt)=>pt!==B)),!0)),K.append(Y),a.append(K);let Q=(ie,be=!1)=>r(pt=>ie(pt.fill.layers[B]),be);if(R.kind==="gradient"){e.gradient(a,R.gradient,(ie,be)=>Q(pt=>pt.kind==="gradient"&&ie(pt.gradient),be));return}let We=n("input",{type:"url",class:"tune-text",placeholder:"https://",value:R.url,"aria-label":"Picture address"}),_e=n("p",{class:"tune-note"});We.addEventListener("change",()=>{let ie=We.value.trim();_e.textContent=kl(ie)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",kl(ie)&&Q(be=>be.kind==="image"&&(be.url=ie))}),o(a,"Picture address",We).append(_e);let Ue=typeof R.size=="string"?R.size:"pct";o(a,"Picture size",e.select([...Object.entries(Lp).map(([ie,be])=>({value:ie,label:be})),{value:"pct",label:"A size I pick"}],Ue,ie=>Q(be=>be.kind==="image"&&(be.size=ie==="pct"?{pct:100}:ie),!0))),typeof R.size!="string"&&o(a,"Size",e.slider(10,400,5,R.size.pct,ie=>`${ie} %`,ie=>Q(be=>be.kind==="image"&&(be.size={pct:ie})))),o(a,"Across",e.slider(0,100,1,R.x,ie=>`${ie} %`,ie=>Q(be=>be.kind==="image"&&(be.x=ie)))),o(a,"Down",e.slider(0,100,1,R.y,ie=>`${ie} %`,ie=>Q(be=>be.kind==="image"&&(be.y=ie)))),o(a,"Repeat",e.select(Object.entries(Ap).map(([ie,be])=>({value:ie,label:be})),R.repeat,ie=>Q(be=>be.kind==="image"&&(be.repeat=ie)))),o(a,"Stays put while scrolling",e.checkbox(!!R.fixed,ie=>Q(be=>be.kind==="image"&&(ie?be.fixed=!0:delete be.fixed)))),o(a,"Picture strength",e.slider(0,100,5,Math.round((R.strength??1)*100),ie=>`${ie} %`,ie=>Q(be=>be.kind==="image"&&(ie>=100?delete be.strength:be.strength=ie/100))))}),c.length<Ep){let R=n("div",{class:"tune-actions"}),B=(ee,Y)=>{let Q=n("button",{type:"button",class:"pv-btn"},ee);Q.addEventListener("click",()=>r(We=>d(We,[...We.fill?.layers??[],Y()]),!0)),R.append(Q)},K=t.roles;B("Add a gradient",()=>({kind:"gradient",gradient:{from:K.accent,to:K.surface,angle:135,shape:"linear",stops:[{color:K.accent,at:0},{color:K.surface,at:100}]}})),B("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),a.append(R),a.append(n("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let p=e.group("Border",!1),u=s.borders,h=!Ba.some(([R])=>u?.[R])&&!t.memo.has(`split:border:${t.id}`),f=(R,B)=>{let K=u?.[R];o(p,B,e.select([{value:"",label:Na},...Object.entries(vl).map(([ee,Y])=>({value:ee,label:Y}))],K?K.width===0?"none":K.style:"",ee=>r(Y=>{let Q={...Y.borders};ee?Q[R]=ee==="none"?{width:0,style:"none",color:"border"}:{width:Q[R]?.width||2,style:ee,color:Q[R]?.color??"border"}:delete Q[R],Y.borders=_o(Q)},!0))),K&&K.width>0&&(o(p,`${B} width`,e.slider(1,Sp,1,K.width,Zt,ee=>r(Y=>Y.borders[R].width=ee))),e.color(`${B} color`,K.color,t.roles.border,(ee,Y)=>ee.borders[R].color=Y??"border"))};if(l(p,"Same on every side",h,R=>r(B=>{R?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let K=B.borders;if(K)if(R){let ee=K.all??Ba.map(([Y])=>K[Y]).find(Boolean);B.borders=ee?{all:ee}:void 0}else K.all&&(B.borders=Object.fromEntries(Ba.map(([ee])=>[ee,{...K.all}])))},!0)),h)f("all","Border");else for(let[R,B]of Ba)f(R,`${B} border`);let m=s.outline;o(p,"Outline",e.select([{value:"",label:"None"},...Object.entries(vl).filter(([R])=>R!=="none").map(([R,B])=>({value:R,label:B}))],m?.style??"",R=>r(B=>B.outline=R?{width:B.outline?.width??2,style:R,color:B.outline?.color??"accent",offset:B.outline?.offset??2}:void 0,!0))),m&&(o(p,"Outline width",e.slider(0,10,1,m.width,Zt,R=>r(B=>B.outline.width=R))),o(p,"Outline gap",e.slider(-10,20,1,m.offset,Zt,R=>r(B=>B.outline.offset=R))),e.color("Outline color",m.color,t.roles.accent,(R,B)=>R.outline.color=B??"accent"));let g=e.group("Corners",!1),w=s.corners,y=!Da.some(([R])=>w?.[R]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);l(g,"Same on every corner",y,R=>r(B=>{if(R?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!B.corners)return;let K=B.corners??{},ee=K.all??Da.map(([Y])=>K[Y]).find(Y=>Y!==void 0)??t.seen.radius;B.corners=R?{all:ee}:Object.fromEntries(Da.map(([Y])=>[Y,K[Y]??ee]))},!0));let b=R=>(B,K)=>B.corners=_o({...B.corners,[R]:K});if(y)i(g,"Corners",w?.all,t.seen.radius,0,Sl,1,Zt,b("all"));else for(let[R,B]of Da)i(g,B,w?.[R],w?.all??t.seen.radius,0,Sl,1,Zt,b(R));let v=e.group("Shadow",!1),k=s.shadows;if(o(v,"Shadow",e.select([{value:"",label:Na},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],k===void 0?"":k.length?"own":"none",R=>r(B=>B.shadows=R===""?void 0:R==="none"?[]:B.shadows?.length?B.shadows:[rg()],!0))),(k??[]).forEach((R,B)=>{let K=(_e,Ue=!1)=>r(ie=>_e(ie.shadows[B]),Ue),ee=n("div",{class:"tune-layer-head"});ee.append(n("strong",{},`Shadow ${B+1}`));let Y=n("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(_e=>_e.shadows=_e.shadows.filter((Ue,ie)=>ie!==B),!0)),ee.append(Y),v.append(ee);let Q=o(v,"Where it falls",e.slider(0,359,1,R.angle,_e=>`${_e}\xB0`,_e=>{We.set(_e),K(Ue=>Ue.angle=_e)})),We=Tw(n,R.angle,_e=>{let Ue=Q.querySelector("input.tune-num");Ue&&(Ue.value=String(_e));let ie=Q.querySelector("wa-slider");ie&&(ie.value=_e),K(be=>be.angle=_e)});Q.prepend(We.node),o(v,"Distance",e.slider(0,60,1,R.distance,Zt,_e=>K(Ue=>Ue.distance=_e))),o(v,"Softness",e.slider(0,80,1,R.blur,Zt,_e=>K(Ue=>Ue.blur=_e))),o(v,"Spread",e.slider(-20,40,1,R.spread,Zt,_e=>K(Ue=>Ue.spread=_e))),o(v,"Strength",e.slider(0,100,1,Math.round(R.strength*100),_e=>`${_e} %`,_e=>K(Ue=>Ue.strength=_e/100))),e.color("Shadow color",R.color,"#000000",(_e,Ue)=>_e.shadows[B].color=Ue??{light:"#000000",dark:"#000000"}),o(v,"Inside the box",e.checkbox(!!R.inset,_e=>K(Ue=>_e?Ue.inset=!0:delete Ue.inset)))}),k?.length&&k.length<Cp){let R=n("button",{type:"button",class:"pv-btn"},"Add another shadow");R.addEventListener("click",()=>r(B=>B.shadows=[...B.shadows??[],rg()],!0)),v.append(R)}let C=e.group("Spacing",!1),_=s.padding,L=!ed.some(([R])=>_?.[R]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);l(C,"Same room on every side",L,R=>r(B=>{if(R?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!B.padding)return;let K=B.padding??{};B.padding=R?{all:K.t??K.l??K.all??t.seen.padY}:{t:K.all??t.seen.padY,r:K.all??t.seen.padX,b:K.all??t.seen.padY,l:K.all??t.seen.padX}},!0));let Z=R=>(B,K)=>B.padding=_o({...B.padding,[R]:K});if(L)i(C,"Room inside",_?.all,t.seen.padY,0,xl,1,Zt,Z("all"));else for(let[R,B]of ed)i(C,`Room inside, ${B.toLowerCase()}`,_?.[R],R==="l"||R==="r"?t.seen.padX:t.seen.padY,0,xl,1,Zt,Z(R));for(let[R,B]of ed)i(C,`Room outside, ${B.toLowerCase()}`,s.margin?.[R],0,0,$p,1,Zt,(K,ee)=>K.margin=_o({...K.margin,[R]:ee}));let G=e.group("Size",!1),le=s.box;if(t.framed){if(G.append(n("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),le){let R=n("button",{type:"button",class:"tune-link"},"Clear the old size settings");R.addEventListener("click",()=>r(B=>delete B.box,!0)),G.append(R)}}else{let R=Y=>Q=>{let We={...Q.box};Y(We),Q.box=_o(We)},B=le?.w;o(G,"Width",e.select([{value:"",label:Na},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],B===void 0?"":B==="auto"?"auto":"px"in B?"px":"pct",Y=>r(R(Q=>Q.w=Y===""?void 0:Y==="auto"?"auto":Y==="px"?{px:Math.max(to[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),B&&B!=="auto"&&"px"in B&&o(G,"Width in pixels",e.slider(to[0],kr,1,B.px,Zt,Y=>r(R(Q=>Q.w={px:Y})))),B&&B!=="auto"&&"pct"in B&&o(G,"Share",e.slider(1,100,1,B.pct,Y=>`${Y} %`,Y=>r(R(Q=>Q.w={pct:Y}))));let K=le?.h,ee=e.select([{value:"",label:Na},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],K===void 0?"":K==="auto"?"auto":"px",Y=>r(R(Q=>Q.h=Y===""?void 0:Y==="auto"?"auto":{px:120}),!0));ee.disabled=t.guarded,o(G,"Height",ee),K&&K!=="auto"&&!t.guarded&&o(G,"Height in pixels",e.slider(1,kr,1,K.px,Zt,Y=>r(R(Q=>Q.h={px:Y})))),i(G,"Least height",le?.minH,0,0,kr,1,Zt,(Y,Q)=>R(We=>We.minH=Q)(Y)),i(G,"Most width",le?.maxW,t.seen.width??600,to[0],kr,1,Zt,(Y,Q)=>R(We=>We.maxW=Q)(Y)),G.append(n("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let ze=e.group("Effects",!1),ve=["blur","rotate"];for(let[R,B]of Object.entries(Mp)){let K=t.guarded&&ve.includes(R),ee=R==="brightness"||R==="contrast"||R==="saturate"?100:0;i(ze,B.label,s.effects?.[R],ee,B.min,B.max,1,Y=>`${Y} ${B.unit}`,(Y,Q)=>Y.effects=_o({...Y.effects,[R]:Q}),K)}return t.guarded&&ze.append(n("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),ze}var rg=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function Tw(e,t,n){let o=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),s=e("span",{class:"tune-dial-dot","aria-hidden":"true"});o.append(s);let r=t,i=a=>{r=(Math.round(a)%360+360)%360,o.setAttribute("aria-valuenow",String(r)),o.setAttribute("aria-valuetext",`${r} degrees`),s.style.transform=`rotate(${r}deg) translateX(14px)`};i(t);let l=a=>{let c=o.getBoundingClientRect();i(Math.atan2(a.clientY-(c.top+c.height/2),a.clientX-(c.left+c.width/2))*180/Math.PI),n(r)};return o.addEventListener("pointerdown",a=>{o.setPointerCapture(a.pointerId),l(a);let c=d=>l(d);o.addEventListener("pointermove",c),o.addEventListener("pointerup",()=>o.removeEventListener("pointermove",c),{once:!0})}),o.addEventListener("keydown",a=>{let c=a.shiftKey?15:5;if(a.key==="ArrowRight"||a.key==="ArrowUp")i(r+c);else if(a.key==="ArrowLeft"||a.key==="ArrowDown")i(r-c);else return;a.preventDefault(),n(r)}),{node:o,set:i}}var Ow=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function Rw(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=Ow,document.head.append(e)}function Ha(e){return e.split(/[:(]/)[0].trim()}var td=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function _w(e,t,n){let o=td(n);if(!o.length)return 0;let s=[td(Ha(t)),td(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let i of s){if(!i.length)continue;if(i.join(" ")===o.join(" "))return 1;let l=i.filter(a=>o.includes(a)).length;r=Math.max(r,l/Math.max(i.length,o.length))}return r}function ag(e,t,n={}){let o={},s=new Set;for(let[i,l]of Object.entries(n))i in e&&(o[i]=l,s.add(l));let r=[];for(let[i,l]of Object.entries(e))if(!(i in o||i.startsWith("field_")))for(let a of t){let c=_w(i,l.label,a.name);c>=.5&&r.push({role:i,id:a.id,s:c})}r.sort((i,l)=>l.s-i.s);for(let i of r)i.role in o||s.has(i.id)||(o[i.role]=i.id,s.add(i.id));return o}function lg(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var Pw={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function cg(e,t){return Object.entries(e).map(([n,o])=>{let s=n.match(/^field_(\d+)$/),r=s?o.label.replace(/\s*\(field \d+\)$/,""):o.label.split(/[:(]/)[0].trim(),i=o.label.indexOf(":"),l=s||i<0?"":o.label.slice(i+1).trim();return{role:n,name:r,about:l?l.charAt(0).toUpperCase()+l.slice(1):"",answer:Pw[o.kind],field:s?Number(s[1]):t[n]??null}})}var di=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function dg(e,t){let n=t.filter(r=>r.field!==null),o=t.filter(r=>r.field===null),s=r=>`<li><h3>${di(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${di(r.about)}</p>`:""}<p class="kind">${di(r.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${di(e)}: field sheet</title>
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
<h1>${di(e)}: field sheet</h1>
<p class="lead">The custom profile fields this skin uses. Every field is optional: a field a member leaves blank hides on the board. Set up fields in your Admin CP, under Custom Profile Fields.</p>
${o.length?`<h2>Fields to make</h2>
<p>Your board has no field for these yet. Make each one, then put its number into the skin builder.</p>
<ul>
${o.map(s).join(`
`)}
</ul>`:""}
${n.length?`<h2>Fields already on your board</h2>
<p>The skin reads these field numbers.</p>
<ul>
${n.map(s).join(`
`)}
</ul>`:""}
${t.length?"":"<p>This skin uses no custom profile fields.</p>"}
</body>
</html>
`}var Kt=4.5,pg=12,nd=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Po(e,t,n){let o=n??e.tokens.themes[t];if(!o)return null;let s=e.tokens.panelOpacity[t];return{...o,panel:Hn(o.background,o.panel??o.surface,s.panel),card:Hn(o.background,o.card??o.surfaceAlt,s.card)}}function ug(e){let t=[],n=[...["light","dark"].map(o=>({label:o,name:o,roles:Po(e,o)})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,name:o.base,roles:Po(e,o.base,o.colors)}))];for(let{label:o,name:s,roles:r}of n){if(!r)continue;for(let[l,a]of nd){let c=ot(r[l],r[a]);c<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${l} on ${a} is ${c.toFixed(2)}:1, needs ${Kt}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[s]:void 0;if(i){let l=tn(i);l.forEach((a,c)=>{let d=c===0?"start":c===l.length-1?"end":`color ${c+1}`,p=ot(r.text,a.color);p<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${d} ${d.startsWith("color")?"":"color "}is ${p.toFixed(2)}:1, needs ${Kt}:1`.replace("  "," ")})})}for(let[l,a]of Object.entries(e.tokens.groupColors)){let c=typeof a=="string"?a:a[s];for(let d of["background","surface"]){let p=ot(c,r[d]);p<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${l} color on ${d} is ${p.toFixed(2)}:1, needs ${Kt}:1`})}}for(let l of e.tokens.prefixes){let a=ot(l.color,r.surface);a<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${l.label}" on surface is ${a.toFixed(2)}:1, needs ${Kt}:1`})}}return t.push(...Iw(e)),t}function pi(e,t,n){if(!t)return null;if(typeof t!="string")return t[n];let o=Po(e,n);return!o||t==="transparent"?null:t==="borderStrong"?o.borderStrong??Hn(o.border,o.text,.5):o[t]??null}function Va(e,t,n,o){let s=e.tokens.elements?.[t];if(!s||s.hide||!e.tokens.themes[n])return null;let r=s.fill?.layers??[],i=r.flatMap(p=>p.kind==="gradient"?[p.gradient]:[]),l=r.some(p=>p.kind==="image");if(!s.color&&!s.fill?.color&&!i.length&&!s.textGradient)return null;let a=l?[]:i.length?i.flatMap(p=>tn(p).map(u=>u.color)):s.fill?.color?[pi(e,s.fill.color,n)]:[],c=a.length&&a.every(Boolean)?a:o?.behind?[o.behind]:[];if(!c.length)return null;if(s.textGradient){let p=tn(s.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>ot(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:p.ratio,fg:p.fg,bgs:c,letters:!0}}let d=s.color?pi(e,s.color,n):o?.color||Po(e,n).text;return d?{ratio:Math.min(...c.map(p=>ot(d,p))),fg:d,bgs:c}:null}function Iw(e){let t=[];for(let n of["light","dark"])for(let o of Object.keys(e.tokens.elements??{})){let s=Va(e,o,n);s&&s.ratio<Kt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: element ${o} text on its fill is ${s.ratio.toFixed(2)}:1, needs ${Kt}:1`})}return t}function zw(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function hg(e){let t=zw(e);return t+1e-9<pg?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${pg}px`}]:[]}var Fw=e=>({check:"copyright",severity:"hard",message:e});function Nw(e,t,n){let o=us(e);if(o==="gradient"){let s=e.tokens.backdrop?.gradient?.[t];if(s)return tn(s).map((r,i,l)=>({what:i===0?"the gradient's start":i===l.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:r.color}))}if(o==="photo"){let r=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:r,photo:!0}]}return[{what:"the page background",color:n}]}function mg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,base:o,own:void 0})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,base:o.base,own:o.colors}))];for(let{label:o,base:s,own:r}of n){let i=Po(e,s,r);if(!i)continue;let l=r??e.tokens.themes[s],a=e.tokens.panelOpacity[s].panel;for(let c of Nw(e,s,l.background)){let d=Hn(c.color,l.panel??l.surface,a);for(let[p,u]of[["words",i.text],["links",i.link]]){let h=ot(u,d);if(h<Kt){let f=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,m=`${o} theme: Jcink's copyright ${p} on ${f} are ${h.toFixed(2)}:1, need ${Kt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${m}. Check it over the real photo`}:Fw(m))}}}}return t}var gg=/^#[0-9a-f]{6}$/,Bw=e=>gg.test(e);function ja(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),gg.test(t)?t:null}function fg(e){let t=parseInt(e.slice(1),16),n=(t>>16&255)/255,o=(t>>8&255)/255,s=(t&255)/255,r=Math.max(n,o,s),i=r-Math.min(n,o,s),l=0;return i&&(r===n?l=(o-s)/i%6:r===o?l=(s-n)/i+2:l=(n-o)/i+4,l*=60,l<0&&(l+=360)),{h:l,s:r?i/r:0,v:r}}function Wa(e,t,n){let o=s=>{let r=(s+e/60)%6;return Math.round((n-n*t*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[o(5),o(3),o(1)].map(s=>s.toString(16).padStart(2,"0")).join("")}`}function Dw(e,t=7){let n=zs(e);return Array.from({length:t},(o,s)=>Ui({...n,l:92-77*s/(t-1)}))}function Hw(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(n=>typeof n=="string"&&Bw(n)).slice(0,12):[]}catch{return[]}}var kt=(e,t={},n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o},Ua=null;function ms(e){let t=ja(e.value)??"#000000",n=fg(t),o=kt("div",{class:"cp"}),s=kt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),r=kt("span",{class:"cp-chip","aria-hidden":"true"}),i=kt("span",{class:"cp-code"});s.append(r,i);let l=kt("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});l.hidden=!0,o.append(s,l);let a=kt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=kt("span",{class:"cp-dot","aria-hidden":"true"});a.append(c);let d=kt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),p=kt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=kt("div",{class:"cp-tools"});u.append(p);let h=window.EyeDropper;if(h){let L=kt("button",{type:"button",class:"cp-small"},"Pick from screen");L.addEventListener("click",()=>{new h().open().then(Z=>{let G=ja(Z.sRGBHex);G&&v(G)}).catch(()=>{})}),u.append(L)}let f=kt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=kt("div",{class:"cp-reuse"}),g=kt("p",{class:"cp-contrast","aria-live":"polite"}),w=kt("button",{type:"button",class:"cp-small cp-done"},"Done");l.append(a,d,u,kt("p",{class:"cp-head"},"Lighter and darker"),f,m,g,w);let y=(L,Z)=>{let G=kt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${Z} ${L}`,"aria-label":`${Z} ${L}`});return G.style.background=L,L===t&&G.setAttribute("aria-current","true"),G.addEventListener("click",()=>v(L)),G};function b(L=!1){r.style.background=t,i.textContent=t,s.setAttribute("aria-label",`${e.label}: ${t}. Change color`),a.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${Wa(n.h,1,1)})`,c.style.left=`${n.s*100}%`,c.style.top=`${(1-n.v)*100}%`,c.style.background=t,a.setAttribute("aria-valuetext",`${Math.round(n.s*100)}% strength, ${Math.round(n.v*100)}% brightness`),L||(d.value=String(Math.round(n.h))),document.activeElement!==p&&(p.value=t),f.replaceChildren(...Dw(t).map((G,le)=>y(G,le<3?"Lighter":le>3?"Darker":"Middle")));let Z=e.against?.();if(Z){let G=ot(t,Z.hex);g.textContent=`Against ${Z.label}: ${G.toFixed(1)} to 1. ${G>=4.5?"Easy to read.":G>=3?"Fine for big text only.":"Hard to read."}`,g.className=`cp-contrast ${G>=4.5?"cp-ok":"cp-low"}`}else g.textContent=""}function v(L,Z){t=L,n=Z??fg(L),b(!!Z),e.onInput(t)}function k(){m.replaceChildren();let L=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",Hw().map(Z=>({label:"Mood color",hex:Z}))]];for(let[Z,G]of L){let le=new Set,ze=G.flatMap(R=>{let B=ja(R.hex);return!B||le.has(B)?[]:(le.add(B),[{label:R.label,hex:B}])});if(!ze.length)continue;let ve=kt("div",{class:"cp-swatches",role:"list","aria-label":Z});ve.append(...ze.map(R=>y(R.hex,R.label))),m.append(kt("p",{class:"cp-head"},Z),ve)}}let C=L=>{let Z=a.getBoundingClientRect(),G=Math.min(1,Math.max(0,(L.clientX-Z.left)/Z.width)),le=1-Math.min(1,Math.max(0,(L.clientY-Z.top)/Z.height)),ze={h:n.h,s:G,v:le};v(Wa(ze.h,G,le),ze)};a.addEventListener("pointerdown",L=>{a.setPointerCapture(L.pointerId),C(L)}),a.addEventListener("pointermove",L=>{a.hasPointerCapture(L.pointerId)&&C(L)}),a.addEventListener("keydown",L=>{let Z=L.shiftKey?.1:.02,G={...n};if(L.key==="ArrowLeft")G.s=Math.max(0,G.s-Z);else if(L.key==="ArrowRight")G.s=Math.min(1,G.s+Z);else if(L.key==="ArrowUp")G.v=Math.min(1,G.v+Z);else if(L.key==="ArrowDown")G.v=Math.max(0,G.v-Z);else return;L.preventDefault(),v(Wa(G.h,G.s,G.v),G)}),d.addEventListener("input",()=>{let L={...n,h:Number(d.value)};v(Wa(L.h,L.s,L.v),L)}),p.addEventListener("input",()=>{let L=ja(p.value);p.setAttribute("aria-invalid",L?"false":"true"),L&&L!==t&&v(L)}),p.addEventListener("blur",()=>{p.value=t,p.setAttribute("aria-invalid","false")});let _=()=>{l.hidden=!0,s.setAttribute("aria-expanded","false"),Ua===_&&(Ua=null)};return s.addEventListener("click",()=>{if(!l.hidden)return _();Ua?.(),Ua=_,k(),b(),l.hidden=!1,s.setAttribute("aria-expanded","true"),e.onOpen?.()}),w.addEventListener("click",()=>{_(),s.focus()}),l.addEventListener("keydown",L=>{L.key==="Escape"&&(_(),s.focus())}),b(),o}var fs=(e,t,n)=>Math.max(t,Math.min(n,e));function gs(e,t,n){let o=zs(e);return Ui({l:t(o.l),a:o.a*n,b:o.b*n})}function bg(e,t){let n=t==="dark",o=n?.8:.6,s=zs(e.background).l,r=n?fs(100-s,6,16):fs(100-s,92,97),i=d=>Math.abs(zs(d).l-s),l={...e};l.background=gs(e.background,()=>r,o);for(let d of["surface","panel"]){let p=e[d];p&&(l[d]=gs(p,()=>n?fs(r+i(p)*1.2,r,26):fs(r+i(p)*1.2,r,100),o))}for(let d of["surfaceAlt","card"]){let p=e[d];p&&(l[d]=gs(p,()=>n?fs(r+i(p)*1.2,r+3,30):fs(r-i(p)*.4,82,r-3),o))}let a=(d,p)=>u=>fs(100-u,d,p);l.border=gs(e.border,n?a(22,40):a(72,88),o),e.borderStrong&&(l.borderStrong=gs(e.borderStrong,n?a(32,58):a(55,78),o)),l.text=gs(e.text,n?a(82,94):a(8,22),o),l.textMuted=gs(e.textMuted,n?a(62,76):a(34,48),o);let c=[l.background,l.surface,l.surfaceAlt,l.panel,l.card].filter(d=>!!d);return l.text=Fs(l.text,c,7),l.textMuted=Fs(l.textMuted,c,4.5),l.link=Fs(e.link,c,4.5),l.accent=Fs(e.accent,[l.background,l.surface],3),l.onAccent=Fs(e.onAccent,[l.accent],4.5),l}var Vw={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},od={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},bs={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},jw={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},wg={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Tn={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},vg=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],yg=["panel","card","borderStrong"],Ww={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},Uw={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},Gw={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Zw={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},Ga=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function O(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}function Ye(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}var Kw=0;function q(e,t,n){let o=O("div",{class:"tune-row"});o.dataset.find=t;let s=n.matches("wa-select, wa-slider, wa-switch")?n:n.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(s?.tagName==="WA-SWITCH")s.textContent=t;else if(s)s.setAttribute("label",t);else{let r=`tune-${++Kw}`;(n.matches("input, select")?n:n.querySelector("input, select")??n).id=r,o.append(O("label",{for:r},t))}return o.append(n),e.append(o),o}var sd="(max-width: 699px)",Xt="__none";function $e(e,t,n){let o=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",s=Ye("wa-select",{size:"small"});o&&s.setAttribute("placeholder",o);for(let i of o?e.slice(1):e)s.append(Ye("wa-option",{value:i.value||Xt},i.label));return(i=>{let l=i||(o?"":Xt);s.setAttribute("value",l),s.value=l})(t),s.addEventListener("change",()=>n(s.value===Xt?"":s.value)),s}function et(e,t,n,o,s,r){let i=O("span",{class:"tune-slider"}),l=Ye("wa-slider",{min:String(e),max:String(t),step:String(n),value:String(o),size:"small"}),a=O("input",{type:"number",min:String(e),max:String(t),step:String(n),class:"tune-num","aria-label":"Type a number"}),c=O("output",{}),d=(String(n).split(".")[1]??"").length,p=u=>{let h=s(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return a.value=String(o),p(o),l.addEventListener("input",()=>{let u=Number(l.value);a.value=String(u),p(u),r(u)}),a.addEventListener("change",()=>{let u=Number(a.value);if(!Number.isFinite(u)||a.value.trim()===""){a.value=String(l.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/n)*n+e).toFixed(d));a.value=String(h),l.value=h,p(h),r(h)}),i.append(l,a,c),i}function or(e,t){let n=Ye("wa-switch",{size:"small"});return e&&n.setAttribute("checked",""),n.checked=e,n.addEventListener("change",()=>t(n.checked)),n}function xg(e,t,n,o){let s=Ye("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return s.append(Ye("wa-icon",{name:e,label:t})),s.disabled=n,s.addEventListener("click",o),s}function ui(e,t,n,o){let s=Ye("wa-details",{class:e,summary:t,appearance:"plain"});return n&&s.setAttribute("open",""),o&&(s.addEventListener("wa-show",r=>r.target===s&&o(!0)),s.addEventListener("wa-hide",r=>r.target===s&&o(!1))),s}function hi(e,t,n,o){let s=O("div",{class:"tune-grad"}),r=O("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=ps({...t,shape:"linear",angle:90}),s.append(r);let i=(a,c)=>{a.stops=c.map(p=>({color:p.color,at:Math.round(p.at)}));let d=tn(a);a.from=d[0].color,a.to=d[d.length-1].color},l=tn(t);if(l.forEach((a,c)=>{let d=O("div",{class:"tune-grad-stop"}),p=`Color ${c+1}`;d.append(O("span",{class:"tune-grad-name"},p),ms({label:p,value:a.color,palette:o,onInput:h=>n(f=>{let m=tn(f);m[c].color=h,i(f,m)})}));let u=et(0,100,1,a.at,h=>`${Math.round(h)}%`,h=>n(f=>{let m=tn(f);m[c].at=h,i(f,m)}));if(u.classList.add("tune-grad-at"),d.append(u),l.length>2){let h=O("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${p.toLowerCase()}`),h.addEventListener("click",()=>n(f=>{let m=tn(f);m.splice(c,1),i(f,m)},!0)),d.append(h)}s.append(d)}),l.length<sp){let a=O("button",{type:"button",class:"pv-btn tune-small"},"Add a color");a.addEventListener("click",()=>n(c=>{let d=tn(c),p=0;for(let m=1;m<d.length;m++)d[m].at-d[m-1].at>d[p+1].at-d[p].at&&(p=m-1);let u=d[p],h=d[p+1],f=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));d.splice(p+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),i(c,d)},!0)),s.append(a)}q(s,"Shape",$e([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,a=>n(c=>c.shape=a,!0))),t.shape!=="radial"&&q(s,t.shape==="conic"?"Starting angle":"Direction",et(0,360,1,t.angle,a=>`${Math.round(a)}\xB0`,a=>n(c=>c.angle=Math.round(a)))),t.shape!=="linear"&&(q(s,"Center, left to right",et(0,100,1,t.x??50,a=>`${Math.round(a)}%`,a=>n(c=>c.x=Math.round(a)))),q(s,"Center, top to bottom",et(0,100,1,t.y??50,a=>`${Math.round(a)}%`,a=>n(c=>c.y=Math.round(a))))),e.append(s)}function kg(e,t){let n={},o=new Set,s="skin",r="",i=new Set,l=new Set,a=matchMedia("(min-width: 1100px)");a.addEventListener("change",()=>ys());let c=matchMedia(sd);c.addEventListener("change",()=>ys());let d=null,p=null,u=null,h=null;function f($,S,F,M){let A=`${s}:${S}`,z=o.has(A)||!l.has(s)&&!$.querySelector("wa-details.tune-group");z&&o.add(A);let j=ui("tune-group",S,z,W=>W?o.add(A):o.delete(A));return M&&j.append(O("p",{class:"tune-also"},`Also changes: ${M}.`)),F&&j.append(O("p",{class:"tune-note"},F)),$.append(j),j}function m($,S,F){let M=Ye("wa-select",{size:"small",value:$||Xt});S&&M.append(Ye("wa-option",{value:Xt},typeof S=="string"?S:"Same as body text"));let A=t.fonts.some(z=>z.fonts.includes($??""));$&&!A&&M.append(Ye("wa-option",{value:$},$));for(let z of t.fonts){M.append(O("small",{},z.label));for(let j of z.fonts)M.append(Ye("wa-option",{value:j},j))}return M.value=$||Xt,M.addEventListener("change",()=>F(M.value===Xt?"":M.value)),M}let g=!1;function w(){if(g)return;g=!0;let $=t.fonts.flatMap(M=>M.fonts),S=[...new Set($.join(""))].join(""),F=document.createElement("link");F.rel="stylesheet",F.href=`https://fonts.googleapis.com/css2?${$.map(M=>`family=${encodeURIComponent(M).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(S)}&display=swap`,document.head.append(F)}function y($,S,F){let M=O("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),A=Ye("wa-select",{size:"small",value:$.font||Xt,class:"tune-words-font","aria-label":"Font"});A.append(Ye("wa-option",{value:Xt},"The layout's font"));for(let he of t.fonts){A.append(O("small",{},he.label));for(let ce of he.fonts){let Fe=Ye("wa-option",{value:ce},ce);Fe.style.fontFamily=`"${ce}", system-ui, sans-serif`,A.append(Fe)}}$.font&&!t.fonts.some(he=>he.fonts.includes($.font))&&A.append(Ye("wa-option",{value:$.font},$.font)),A.value=$.font||Xt,$.font&&(A.style.fontFamily=`"${$.font}", system-ui, sans-serif`),A.addEventListener("wa-show",w),A.addEventListener("pointerenter",w,{once:!0}),A.addEventListener("focusin",w,{once:!0}),A.addEventListener("change",()=>F(he=>he.font=A.value===Xt?void 0:A.value,!0)),M.append(A);let z=O("div",{class:"tune-words-strip"}),j=(he,ce,Fe,nt)=>{let ft=Ye("wa-button",{size:"small",appearance:Fe?"accent":"outlined",variant:Fe?"brand":"neutral",class:"tune-icon-btn",title:ce});return ft.setAttribute("aria-pressed",String(Fe)),ft.append(Ye("wa-icon",{name:he,label:ce})),ft.addEventListener("click",nt),ft},W=Ye("wa-button-group",{label:"Bold, italic, underline"}),N=($.weight??S.weight)>=600;W.append(j("text-b","Bold",N,()=>F(he=>he.weight=N?400:700,!0)),j("text-italic","Italic",$.italic===!0,()=>F(he=>he.italic=$.italic?void 0:!0,!0)),j("text-underline","Underline",$.underline===!0,()=>F(he=>he.underline=$.underline?void 0:!0,!0))),z.append(W);let T=Ye("wa-select",{size:"small",value:$.case??Xt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});T.append(Ye("wa-option",{value:Xt},"Aa"));for(let[he,ce]of Object.entries(mp))T.append(Ye("wa-option",{value:he},ce));T.value=$.case??Xt,T.addEventListener("change",()=>F(he=>he.case=T.value===Xt?void 0:T.value,!0)),z.append(T);let V=Ye("wa-button-group",{label:"Line up"});for(let[he,ce]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let Fe=$.align===he;V.append(j(ce,`Line up: ${fp[he]}`,Fe,()=>F(nt=>nt.align=Fe?void 0:he,!0)))}z.append(V);let U=$.size??(Math.round(S.size)||16),oe=O("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),J=O("output",{"aria-live":"polite"},`${U} px`);$.size===void 0&&J.classList.add("tune-unset-out");let pe=he=>F(ce=>ce.size=Math.min(xr[1],Math.max(xr[0],U+he)),!0);if(oe.append(xg("minus","Smaller text",U<=xr[0],()=>pe(-1)),J,xg("plus","Bigger text",U>=xr[1],()=>pe(1))),z.append(oe),M.append(z),$.size!==void 0||$.font||$.weight!==void 0||$.italic!==void 0||$.underline!==void 0||$.case||$.align){let he=O("button",{type:"button",class:"tune-link"},"Words back to the layout's own");he.addEventListener("click",()=>F(ce=>{for(let Fe of["size","font","weight","italic","underline","case","align"])delete ce[Fe]},!0)),M.append(he)}return M}function b($,S){let F=O("section",{class:"tune-inspect","aria-label":"The element you picked"}),M=F,A={layout:O("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:O("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},z=o.has("insp-tab:style")||S.phone&&!o.has("insp-tab:layout")?"style":"layout",j=(I,D,te=A.style)=>{let se=`insp:${I}`,ae=ui("tune-inspect-group",I,o.has(se)||D&&!o.has(`!${se}`),je=>{o.delete(je?`!${se}`:se),o.add(je?se:`!${se}`)});return te.append(ae),M=ae,ae},W=O("div",{class:"tune-inspect-head"}),N=S.name.indexOf(": "),T=O("div");T.append(O("h3",{},N>0?S.name.slice(0,N):S.name)),N>0&&T.append(O("p",{class:"tune-note tune-inspect-what"},S.name.slice(N+2))),W.append(T);let V=O("button",{type:"button",class:"pv-btn"},"Done");V.addEventListener("click",()=>t.pick?.(null)),W.append(V),M.append(W);let U=O("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[I,D]of[["layout","Layout"],["style","Style"]]){let te=O("button",{type:"button",role:"tab",id:`tune-tab-${I}`,"aria-controls":`tune-pane-${I}`,"aria-selected":String(I===z)},D);te.tabIndex=I===z?0:-1,te.addEventListener("click",()=>{o.delete("insp-tab:layout"),o.delete("insp-tab:style"),o.add(`insp-tab:${I}`);for(let[se,ae]of Object.entries(A))ae.hidden=se!==I;for(let se of U.querySelectorAll("[role=tab]")){let ae=se===te;se.setAttribute("aria-selected",String(ae)),se.tabIndex=ae?0:-1}}),te.addEventListener("keydown",se=>{if(se.key!=="ArrowLeft"&&se.key!=="ArrowRight")return;let ae=U.querySelector(`[role=tab]:not(#${te.id})`);ae.click(),ae.focus()}),U.append(te)}F.append(U);for(let[I,D]of Object.entries(A))D.setAttribute("aria-labelledby",`tune-tab-${I}`),D.hidden=I!==z,F.append(D);if(M=A.layout,!S.phone&&S.piece){let[I,D,...te]=S.piece.split("/"),se=te.join("/"),ae=t.parts.find(H=>H.id===t.spec().parts[I]?.part),je=ae?.slots?.[D],P=ae?`${ae.id}/${D}`:"";if(ae&&As(D)&&(!je||t.spec().layout?.canvases?.[P]||t.lib.canvases?.[P])){let H=O("div",{class:"tune-inspect-place"});H.append(O("p",{class:"tune-inspect-sub"},D===gt?"Where it sits in the header":`Where it sits in the ${Qe(I)}: ${Pn[D].toLowerCase()}`)),eg(H,{section:I,slot:D,id:se},{spec:t.spec,dispatch:re=>t.dispatch(re)},t.lib,{shade:Z,shaded:G,headerImage:{get:()=>t.spec().images.header??"",set:re=>re&&!/^https:\/\/[^\s"'<>()]+$/.test(re)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(Re=>{re?Re.images.header=re:delete Re.images.header},!0),null)}});let ne=D===gt?[]:t.splitParts?.(S.piece)??[];if(ne.length){let re=S.piece,Re=O("button",{type:"button",class:"pv-btn"},"Split into pieces");Re.addEventListener("click",()=>t.splitPiece?.(re)),H.append(O("p",{class:"tune-note"},`Split it into ${ne.join(", ")}, so each moves on its own.`),Re)}A.layout.append(H)}if(je){let H=O("div",{class:"tune-inspect-place"});H.append(O("p",{class:"tune-inspect-sub"},`Where it sits in ${je.label.replace(/^The /,"the ")}`)),L(H,I,D,je,se);let ne=O("button",{type:"button",class:"tune-link"},`Every piece in ${je.label.replace(/^The /,"the ")}`);ne.addEventListener("click",()=>{let me=wg[I];me&&(s=me),o.add(`${s}:Layout`),ys(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),H.append(ne);let re=t.splitParts?.(S.piece)??[];if(re.length){let me=S.piece,He=O("button",{type:"button",class:"pv-btn"},"Split into pieces");He.addEventListener("click",()=>t.splitPiece?.(me)),H.append(O("p",{class:"tune-note"},`Split it into ${re.join(", ")}, so each moves on its own.`),He)}A.layout.append(H);let Re=fn(t.spec(),t.lib).parts[t.spec().parts[I].part]?.slots[D]?.template,at=Bn(I,Re??""),Ae=O("details",{class:"tune-inspect-layers",open:""});Ae.append(O("summary",{},"Layers")),Yc(Ae,at,{spec:t.spec,dispatch:me=>t.dispatch(me),select:me=>me&&t.selectPiece?.(me),selected:()=>S.piece??null},fn(t.spec(),t.lib)),A.layout.append(Ae)}}let oe=S.address,J=t.spec().tokens.elements?.[oe]??{},pe=t.theme(),he=t.spec().tokens.themes[pe],ce=(I,D=!1)=>t.change(te=>{let se=te.tokens.elements??={},ae=se[oe]??={};I(ae);for(let je of Object.keys(ae))ae[je]===void 0&&delete ae[je];Object.keys(ae).length||delete se[oe],Object.keys(se).length||delete te.tokens.elements},D),Fe=I=>I===""?void 0:I;if(q(A.layout,"Hide it",or(!!J.hide,I=>ce(D=>D.hide=I||void 0))),S.phone&&S.piece){let[I,D,...te]=S.piece.split("/");As(D)&&tg(A.style,{section:I,slot:D,id:te.join("/")},{spec:t.spec,dispatch:se=>t.dispatch(se)},t.lib)}if(S.phone&&(A.layout.append(O("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),S.piece)){let[I,D]=S.piece.split("/"),te=fn(t.spec(),t.lib).parts[t.spec().parts[I]?.part??""]?.slots[D]?.template;if(te){let se=O("details",{class:"tune-inspect-layers",open:""});se.append(O("summary",{},"Layers")),Yc(se,Bn(I,te),{spec:t.spec,dispatch:ae=>t.dispatch(ae),select:ae=>ae&&t.selectPiece?.(ae),selected:()=>S.piece??null,phone:!0},fn(t.spec(),t.lib)),A.layout.append(se)}else if(As(D)&&D!==gt&&t.spec().parts[I]){let se=O("details",{class:"tune-inspect-layers",open:""});se.append(O("summary",{},"Layers")),Yf(se,{section:I,slot:D,part:t.spec().parts[I].part},{spec:t.spec,dispatch:ae=>t.dispatch(ae),select:ae=>ae&&t.selectPiece?.(ae),selected:()=>S.piece??null,phone:!0},t.lib),A.layout.append(se)}}let nt=(I,D,te,se)=>{let ae=D===void 0?"":typeof D=="string"?D:"own";q(M,I,$e([{value:"",label:"The layout's own"},...Object.entries(Ls).map(([je,P])=>({value:je,label:P.label})),{value:"own",label:"A color of my own"}],ae,je=>ce(P=>{if(je==="own"){let H=/^#[0-9a-f]{6}$/i.test(te)?te.toLowerCase():he.accent;se(P,{light:H,dark:H})}else se(P,Fe(je))},!0))),D&&typeof D!="string"&&q(M,`${I}, ${pe} theme`,ms({label:I,value:D[pe],palette:le,onInput:je=>ce(P=>se(P,{...D,[pe]:je}))}))};j("Colors",!1),S.now.words!==!1&&nt("Text color",J.color,S.now.color,(I,D)=>I.color=D),M.append(O("p",{class:"tune-note"},/ornament/i.test(S.name)?t.spec().tokens.ornament.family==="none"&&!/^Ornament (line|centerpiece|mark|corner)/.test(S.name)?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let ft=O("div",{class:"tune-warnings","aria-live":"polite"});M.append(ft),p=()=>{if(ft.textContent="",S.now.words===!1)return;let I=t.spec(),D=t.theme(),te=Va(I,oe,D,S.seen?.theme===D?S.seen:void 0);if(!te)return;let se=te.ratio.toFixed(2);if(te.ratio>=Kt){ft.append(O("p",{class:"tune-ok"},`Easy to read: ${se} to 1.`));return}ft.append(O("p",{class:"tune-warn-head"},`This text may be hard to read: ${se} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let ae=I.tokens.elements?.[oe]??{},je=D==="light"?"dark":"light",P=(me,He)=>{let Ne=I.tokens.themes[je]?pi(I,me,je):null;return D==="light"?{light:He,dark:Ne??He}:{light:Ne??He,dark:He}},H=O("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),ne=new Set,re=(me,He,Ne,lt)=>{if(!He||ne.has(me+He+Ne))return;ne.add(me+He+Ne);let Pt=O("button",{type:"button",class:"tune-choice"}),pn=O("span",{class:"tune-sample","aria-hidden":"true"},"Aa");pn.style.color=He,pn.style.background=Ne,Pt.append(pn,O("span",{},me)),Pt.addEventListener("click",()=>ce(lt,!0)),H.append(Pt)},Re=te.bgs[0],at=te.bgs.every(me=>ot(me,"#000000")<ot(me,"#ffffff"));if(te.letters){ft.append(O("p",{class:"tune-note"},"The hardest part is the gradient color "+te.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[me,He,Ne]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",at?"#ffffff":"#000000",7]]){let lt=Xo(te.fg,te.bgs,He,Ne);lt&&re(me,lt,Re,Pt=>Pt.color=P(ae.color,lt))}let Ae=!ae.fill?.layers?.length&&ae.fill?.color?pi(I,ae.fill.color,D):null;if(Ae){let me=ot(te.fg,"#000000")<ot(te.fg,"#ffffff"),He=Xo(Ae,[te.fg],me?"#ffffff":"#000000");He&&re(me?"Lighter fill":"Darker fill",te.fg,He,Ne=>Ne.fill={...Ne.fill,color:P(ae.fill?.color,He)})}H.childElementCount&&(ft.append(O("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),ft.append(H))},p(),j("Words",!S.now.pic).hidden=S.now.words===!1,A.style.prepend(M),M.append(y(J,S.now,ce));let cr=(I,D,te,se,ae,je,P)=>{let H=J[D]??Math.min(se,Math.max(te,Math.round(je/ae)*ae)),ne=q(M,I,et(te,se,ae,H,P,re=>{ne.classList.remove("tune-unset"),ce(Re=>Re[D]=re)}));if(J[D]===void 0)ne.classList.add("tune-unset");else{let re=O("button",{type:"button",class:"tune-link"},"Use the layout's own");re.addEventListener("click",()=>ce(Re=>delete Re[D],!0)),ne.append(re)}},dr=ui("tune-inspect-group tune-more","More word settings",o.has("insp:more"),I=>I?o.add("insp:more"):o.delete("insp:more"));M.append(dr);let pr=M;M=dr,q(M,"Weight",$e([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(I=>({value:String(I),label:Vw[I]??String(I)}))],J.weight?String(J.weight):"",I=>ce(D=>D.weight=I?Number(I):void 0))),cr("Letter spacing","spacing",-2,20,.5,S.now.spacing,I=>`${I} px`),cr("Line height","lineHeight",.8,3,.05,S.now.lineHeight||1.4,I=>`${I}\xD7`),M=pr;let ur=ui("tune-inspect-group tune-more","Text effects",o.has("insp:fx")||!!(J.textGradient||J.stroke||J.textShadow),I=>I?o.add("insp:fx"):o.delete("insp:fx"));M.append(ur),M=ur,q(M,"Gradient letters",or(!!J.textGradient,I=>ce(D=>{I?D.textGradient={from:he.accent,to:he.text,angle:90,shape:"linear",stops:[{color:he.accent,at:0},{color:he.text,at:100}]}:delete D.textGradient},!0))),J.textGradient&&(M.append(O("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),hi(M,J.textGradient,(I,D)=>ce(te=>I(te.textGradient),D),le));let St=J.stroke?.width??0;if(q(M,"Outline",et(0,bp,.5,St,I=>I?`${I} px`:"None",I=>ce(D=>{I?D.stroke={width:I,color:D.stroke?.color??"text"}:delete D.stroke},!!I!=!!St))),J.stroke&&nt("Outline color",J.stroke.color,he.text,(I,D)=>I.stroke={width:I.stroke?.width??1,color:D??"text"}),q(M,"Text shadow",$e([{value:"",label:"None"},...Object.entries(gp).map(([I,D])=>({value:I,label:D}))],J.textShadow??"",I=>ce(D=>D.textShadow=Fe(I)))),M=pr,S.now.pic){if(j("Picture",!0),q(M,"Shape",$e([{value:"",label:"The layout's own"},...Object.entries(xp).map(([I,D])=>({value:I,label:D}))],J.ratio??"",I=>ce(D=>D.ratio=Fe(I),!0))),!S.now.framed){let I=Math.round(Math.min(to[1],Math.max(to[0],S.now.width||200))),D=J.box?.w&&J.box.w!=="auto"&&"px"in J.box.w?J.box.w.px:void 0,te=q(M,"Width",et(to[0],to[1],1,D??I,se=>`${se} px`,se=>{te.classList.remove("tune-unset"),ce(ae=>ae.box={...ae.box,w:{px:se}})}));if(D===void 0)te.classList.add("tune-unset");else{let se=O("button",{type:"button",class:"tune-link"},"Use the layout's own");se.addEventListener("click",()=>ce(ae=>{let{w:je,...P}=ae.box??{};ae.box=Object.keys(P).length?P:void 0},!0)),te.append(se)}}q(M,"What stays in view",$e([{value:"",label:"The layout's own"},...Object.entries(kp).map(([I,D])=>({value:I,label:D}))],J.focus??"",I=>ce(D=>D.focus=Fe(I),!0))),M.append(O("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),A.style.prepend(M)}if(M=ig({el:O,row:q,select:$e,slider:et,checkbox:or,group:(I,D)=>j(I,D),color:(I,D,te,se)=>nt(I,D,te,se),gradient:(I,D,te)=>hi(I,D,te,le)},{now:J,seen:{padX:S.now.padX,padY:S.now.padY,radius:S.now.radius,width:S.now.width},roles:{accent:he.accent,surface:he.surface,text:he.text,border:he.border},set:ce,guarded:!!S.now.guard,framed:!!S.now.framed,memo:o,id:oe}),q(M,"Edge shape",$e([{value:"",label:"Straight (the layout's own)"},...Object.entries(wp).map(([I,D])=>({value:I,label:D}))],J.edge?.shape??"",I=>ce(D=>{I?D.edge={shape:I,side:D.edge?.side??"bottom",size:D.edge?.size??12}:delete D.edge},!0))),J.edge){let I=J.edge;q(M,"Shaped side",$e(Object.entries(vp).map(([D,te])=>({value:D,label:te})),I.side,D=>ce(te=>te.edge={...I,side:D}))),q(M,"Edge size",et(yl[0],yl[1],1,I.size,D=>`${D} px`,D=>ce(te=>te.edge={...te.edge,size:D}))),M.append(O("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}q(M,"Texture",$e([{value:"",label:"None"},...Object.entries(yp).map(([I,D])=>({value:I,label:D}))],J.texture?.kind??"",I=>ce(D=>{I?D.texture={kind:I,strength:D.texture?.strength??.12}:delete D.texture},!0))),J.texture&&q(M,"Texture strength",et(3,50,1,Math.round(J.texture.strength*100),I=>`${I} %`,I=>ce(D=>D.texture={...D.texture,strength:I/100})));{let I=q(M,"How solid",et(10,100,5,Math.round((J.opacity??(S.now.opacity||1))*100),D=>`${D} %`,D=>{I.classList.remove("tune-unset"),ce(te=>te.opacity=D/100)}));J.opacity===void 0&&I.classList.add("tune-unset")}let No=O("div",{class:"tune-inspect-foot"});S.parents.length&&q(No,"Pick the box around it",$e([{value:"",label:"Choose a bigger box\u2026"},...S.parents.map(I=>({value:I.address,label:I.name}))],"",I=>I&&t.pick?.(I))),A.layout.append(No),F.append(O("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let xs=O("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");xs.disabled=!t.spec().tokens.elements?.[oe],xs.addEventListener("click",()=>t.change(I=>{delete I.tokens.elements?.[oe],I.tokens.elements&&!Object.keys(I.tokens.elements).length&&delete I.tokens.elements},!0)),F.append(xs),$.append(F)}function v($,S,F,M){let A=[],z=nd.filter(([pe])=>pe===$).map(([,pe])=>pe),j=z.map(pe=>S[pe]),W=S[M[0]??z[0]],N=(pe,he,ce,Fe,nt)=>{!ce||A.some(ft=>ft.role===he&&ft.color===ce)||A.push({label:pe,role:he,color:ce,fg:Fe,bg:nt})},T=Tn[$].toLowerCase(),V=Xo(S[$],j,"#000000"),U=Xo(S[$],j,"#ffffff");N(`Darker ${T}`,$,V,V??"",W),N(`Lighter ${T}`,$,U,U??"",W);let oe=j.every(pe=>ot(pe,"#000000")<ot(pe,"#ffffff")),J=Xo(S[$],j,oe?"#ffffff":"#000000",7);N(`Extra clear ${T}`,$,J,J??"",W);for(let pe of M){if(pe==="panel"||pe==="card"||!F[pe])continue;let he=ot(S[$],"#000000")<ot(S[$],"#ffffff"),ce=Xo(F[pe],[S[$]],he?"#ffffff":"#000000");N(`${he?"Lighter":"Darker"} ${Tn[pe].toLowerCase()}`,pe,ce,S[$],ce??"")}return A}function k(){let $=t.spec(),S=t.theme();if(p?.(),d){d.textContent="";let F=ug($).filter(M=>M.message.startsWith(`${S} theme`));if(!F.length)h=null,d.append(O("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(O("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let M=O("ul",{class:"tune-warn"}),A=Po($,S),z=$.tokens.themes[S],j=new Map;for(let W of F){let N=W.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(N&&N[1]in Tn){let T=N[1];j.set(T,[...j.get(T)??[],N[2]]),M.append(O("li",{},`${Tn[T]} on ${Tn[N[2]].toLowerCase()}: ${N[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(N=W.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let T=N[1],V=O("li",{},`Text you styled yourself, on its fill: ${N[2]} to 1. `);if(t.pick){let U=O("button",{type:"button",class:"tune-link"},"Show it");U.addEventListener("click",()=>t.pick?.(T)),V.append(U)}M.append(V)}else M.append(O("li",{},W.message.replace(/^\w+ theme: /,"")))}d.append(M),h&&!j.has(h)&&(h=null);for(let[W,N]of j){let T=O("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===W)},`Fix ${Tn[W].toLowerCase()}`);T.addEventListener("click",()=>{h=h===W?null:W,k()}),d.append(T)}if(h){let W=h,N=O("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Tn[W].toLowerCase()}`});N.append(O("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let V of v(W,A,z,j.get(W))){let U=O("button",{type:"button",class:"tune-choice"}),oe=O("span",{class:"tune-sample","aria-hidden":"true"},"Aa");oe.style.color=V.fg,oe.style.background=V.bg,U.append(oe,O("span",{},V.label)),U.addEventListener("click",()=>{h=null,t.change(J=>{J.tokens.themes[S][V.role]=V.color},!0)}),N.append(U)}let T=O("button",{type:"button",class:"pv-btn"},"Keep my colors");T.addEventListener("click",()=>{h=null,k()}),N.append(T),d.append(N)}}}if(d){let F=mg($).filter(M=>M.severity==="hard");if(F.length){let M=O("div",{class:"tune-copyright",role:"status"});M.append(O("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let A=O("ul");for(let z of F)A.append(O("li",{},z.message.replace("Jcink's copyright ","")));M.append(A),d.prepend(M)}}if(u){let F=hg($);u.textContent=F.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!F.length}}let C;function _($,S){let M=t.spec().parts[S],A="navigation.none",z=O("div",{class:"tune-part"});if(S==="navigation"&&t.parts.some(N=>N.id===A)){let N=M.part===A,T=O("label",{class:"tune-check"});T.append(or(N,V=>t.change(U=>{if(V){C=U.parts.navigation;let oe=U.parts.navigation.modifiers.phonebar;U.parts.navigation={part:A,modifiers:oe===void 0?{}:{phonebar:oe}}}else U.parts.navigation=C??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),z.append(T)}let j=t.parts.filter(N=>N.section===S&&N.id!==A);M.part!==A&&q(z,od[S],$e(j.map(N=>({value:N.id,label:N.name})),M.part,N=>t.change(T=>{let V=t.parts.find(Fe=>Fe.id===N)?.modifiers??{},U=Object.fromEntries(Object.entries(T.parts[S].modifiers).filter(([Fe,nt])=>V[Fe]?.values.includes(nt))),oe=T.parts[S].part;T.parts[S]={part:N,modifiers:U};let J=T.layout?.boxes??{},pe=`slot:${oe}/`,he=t.lib.parts[N]?.slots??{},ce=[];for(let Fe of Object.keys(J)){let nt=Fe.startsWith(pe)?Fe.slice(pe.length):null;nt===null||!(nt in he)||(J[Vt(N,nt)]=J[Fe],ce.push(Vt(N,nt)))}if(Ni(T),Wp(T,t.lib),ce.length&&Vi(T,t.lib).length)for(let Fe of ce)delete T.layout?.boxes[Fe];T.layout&&Fi(T.layout)&&delete T.layout},!0)));let W=t.parts.find(N=>N.id===M.part);for(let[N,T]of Object.entries(W?.modifiers??{})){let V=M.modifiers[N]??T.default;q(z,T.label,$e(T.values.map(U=>({value:String(U),label:Zw[String(U)]??Ga(U)})),String(V),U=>t.change(oe=>{let J=T.values.find(pe=>String(pe)===U);oe.parts[S].modifiers[N]=J}))).classList.add("tune-sub")}for(let[N,T]of Object.entries(W?.slots??{}))L(z,S,N,T);$.append(z)}function L($,S,F,M,A){sg($,A!==void 0?{section:S,slot:F,id:A}:{section:S,slot:F},{spec:t.spec,dispatch:j=>t.dispatch(j)},fn(t.spec(),t.lib),{label:M.label,...M.facts?{facts:M.facts}:{},shade:Z,shaded:G})}function Z($){t.change(S=>{let F=S.tokens.elements??={};F[$]={...F[$],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function G($){return!!t.spec().tokens.elements?.[$]?.fill?.color}function le(){let $=t.spec().tokens.themes[t.theme()];return $?[...vg,...yg].flatMap(S=>$[S]?[{label:Tn[S],hex:$[S]}]:[]):[]}function ze($){let S=t.spec().tokens.toggle??{spot:"corner",look:"icon"},F=(M,A=!1)=>t.change(z=>M(z.tokens.toggle??={spot:"corner",look:"icon"}),A);if(q($,"Toggle sits",$e([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],S.spot,M=>F(A=>A.spot=M))).classList.add("tune-sub"),q($,"Toggle shows",$e([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],S.look,M=>F(A=>A.look=M,!0))).classList.add("tune-sub"),S.look==="custom"){let M="An emoji, a word up to 12 letters, or an image address that starts with https://",A=O("p",{class:"tune-note"},M);for(let[z,j]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let W=O("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:z==="light"?"\u{1F319}":"\u2600\uFE0F"});W.value=S.custom?.[z]??"",W.addEventListener("change",()=>{let N=W.value.trim();if(N&&!Jd(N)){A.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}A.textContent=M,F(T=>{T.custom??={},N?T.custom[z]=N:delete T.custom[z]})}),q($,j,W).classList.add("tune-sub")}$.append(A)}$.append(O("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function ve($,S){if(c.matches)return;let F=f($,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let M of S)_(F,M)}function R($,S,F){let M=t.spec().tokens.typography,A=f($,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",F);for(let z of S)q(A,Pd[z],m(M.spotFonts?.[z],"Keep the skin's font",j=>t.change(W=>{let N=W.tokens.typography,T={...N.spotFonts??{}};j?T[z]=j:delete T[z],Object.keys(T).length?N.spotFonts=T:delete N.spotFonts})))}function B($,S){let F=t.spec().tokens.shape,M=f($,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let A of S){M.append(O("p",{class:"tune-sub-head"},zd[A]));let z=F.corners?.[A]??{},j=O("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let W of wi){let N=q(M,Fd[W],et(0,Nd,1,z[W]??F.radiusPx,T=>`${T}px`,T=>t.change(V=>{let U=V.tokens.shape.corners??={};(U[A]??={})[W]=T})));N.classList.add("tune-corner"),z[W]===void 0&&N.classList.add("tune-unset"),N.querySelector(".tune-slider").addEventListener("input",()=>{N.classList.remove("tune-unset"),j.disabled=!1})}j.disabled=!F.corners?.[A],j.addEventListener("click",()=>t.change(W=>{let N=W.tokens.shape.corners;N&&(delete N[A],Object.keys(N).length||delete W.tokens.shape.corners)},!0)),M.append(j)}}function K($,S,F){let M=t.spec(),A=f($,S==="small"?"Small pictures":Wd[S],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,F),z=M.tokens.avatars?.[S]??{},j=(T,V)=>t.change(U=>{let oe=U.tokens.avatars??={},J=oe[S]??={};V?J[T]=V:delete J[T],Object.keys(J).length||delete oe[S],Object.keys(oe).length||delete U.tokens.avatars},!0),W=T=>[{value:"",label:"The layout's own"},...Object.entries(T).map(([V,U])=>({value:V,label:U}))];q(A,"Shape",$e(W(Ud),z.shape??"",T=>j("shape",T))),q(A,"Frame",$e(W(Gd),z.frame??"",T=>j("frame",T))),q(A,"Frame color",$e(W(Zd),z.frameColor??"",T=>j("frameColor",T))),q(A,"Keep in view",$e(W(Kd),z.focus??"",T=>j("focus",T)));let N=O("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");N.disabled=!M.tokens.avatars?.[S],N.addEventListener("click",()=>t.change(T=>{T.tokens.avatars&&(delete T.tokens.avatars[S],Object.keys(T.tokens.avatars).length||delete T.tokens.avatars)},!0)),A.append(N)}function ee($,S){let F=t.spec(),M=lp[S];if(!M.parts.includes(F.parts[M.section].part))return;let A=f($,ip[S],S==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),z=F.tokens.covers?.[S],j=F.tokens.themes[F.tokens.themes.light?"light":"dark"],W=S==="header"?cp:[...rp],N=(T,V=!1)=>t.change(U=>T(U.tokens.covers[S]),V);if(q(A,"Fill",$e([{value:"",label:"The layout's own"},...W.map(T=>({value:T,label:ap[T]}))],z?.fill??"",T=>t.change(V=>{let U=V.tokens.covers??={};if(!T)delete U[S];else{let oe=U[S]??{fill:T};oe.fill=T,T==="color"&&(oe.color??=j.accent),T==="gradient"&&(oe.gradient??={from:j.accent,to:j.background,angle:180,shape:"linear",stops:[{color:j.accent,at:0},{color:j.background,at:100}]}),U[S]=oe}Object.keys(U).length||delete V.tokens.covers},!0))),!!z){if(z.fill==="image"){let T=O("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});T.value=z.image??"";let V="Upload it to your board's File Manager, then paste its address.",U=O("p",{class:"tune-note"},V);T.addEventListener("change",()=>{let oe=T.value.trim();if(oe&&!/^https:\/\/[^\s"'<>()]+$/.test(oe))return void(U.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");U.textContent=V,N(J=>{oe?J.image=oe:delete J.image},!0)}),q(A,"Picture address",T),A.append(U)}if(z.fill==="field"&&A.append(O("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),z.fill==="group"&&A.append(O("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),z.fill==="color"&&q(A,"Color",ms({label:"Cover color",value:z.color??j.accent,palette:le,onInput:T=>N(V=>V.color=T)})),z.fill==="gradient"&&z.gradient&&hi(A,z.gradient,(T,V)=>N(U=>T(U.gradient),V),le),z.fill==="blur"||z.fill==="field"||z.fill==="image"){let T=z.blur??(z.fill==="image"?0:24);q(A,"Blur",et(0,40,1,T,V=>V?`${V}px`:"Sharp",V=>N(U=>U.blur=V)))}}}let Y={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Q($,S,F,M="Ornaments"){let A=t.spec().tokens.ornament,z=f($,M,"");if(A.family==="none"){z.append(O("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let j=A.places??Ys(A),W=T=>t.change(V=>{let U=structuredClone(V.tokens.ornament.places??Ys(V.tokens.ornament));T(U),V.tokens.ornament.places=U}),N=(T,V,U)=>{let oe=O("label",{class:"tune-check"});oe.append(or(V,U),document.createTextNode(T)),z.append(oe)};for(let T of S)N(Y[T],j[T],V=>W(U=>U[T]=V));for(let T of F)N(`Corners on ${Gw[T].toLowerCase()}`,j.corners.includes(T),V=>W(U=>{U.corners=V?[...new Set([...U.corners,T])]:U.corners.filter(oe=>oe!==T)}))}function We($){let S=t.spec(),F=t.theme(),M=f($,"Board name","Your own words."),A=O("input",{type:"text",maxlength:"80"});A.value=S.board.name,A.addEventListener("input",()=>t.change(P=>P.board.name=A.value.trim()||"Your Board")),q(M,"Name",A);let z=O("input",{type:"text",maxlength:"160"});z.value=S.board.tagline,z.addEventListener("input",()=>t.change(P=>P.board.tagline=z.value.trim())),q(M,"Tagline",z);let j=f($,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),W=S.tokens.themes,N=W.light&&W.dark?"both":W.light?"light":"dark";q(j,"This skin has",$e([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],N,P=>t.change(H=>{let ne=H.tokens.themes;for(let re of["light","dark"]){let Re=re==="light"?"dark":"light",at=P==="both"||P===re;at&&!ne[re]&&(ne[re]=n[re]??bg(ne[Re],re)),!at&&ne[re]&&(n[re]=ne[re],delete ne[re])}ne[ne.defaultTheme]||(ne.defaultTheme=ne.light?"light":"dark")},!0))),N==="both"&&(q(j,"First theme",$e([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],W.defaultTheme,P=>t.change(H=>H.tokens.themes.defaultTheme=P))),ze(j)),j.append(O("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let T=S.tokens.themes.extra??[],V=t.extra?.()??null,U=f($,"Extra themes",`Up to ${fl} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(T.forEach((P,H)=>{let ne=O("input",{type:"text",maxlength:String(Yd),"aria-label":`Name of extra theme ${H+1}`});ne.value=P.name,ne.addEventListener("change",()=>{let Ae=ne.value.replace(/[<>]/g,"").trim();Ae&&Ae!==P.name&&t.change(me=>me.tokens.themes.extra[H].name=Ae,!0)}),q(U,`Theme ${H+1} name`,ne),q(U,"Built on",$e([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],P.base,Ae=>t.change(me=>me.tokens.themes.extra[H].base=Ae,!0)));let re=O("div",{class:"tune-row tune-add"}),Re=O("button",{type:"button",class:"pv-btn"},V===H+1?"On screen":"View this theme");Re.setAttribute("aria-pressed",String(V===H+1)),Re.addEventListener("click",()=>t.viewExtra?.(V===H+1?null:H+1));let at=O("button",{type:"button",class:"pv-btn"},"Remove");at.addEventListener("click",()=>{V&&t.viewExtra?.(null),t.change(Ae=>{Ae.tokens.themes.extra.splice(H,1),Ae.tokens.themes.extra.length||delete Ae.tokens.themes.extra},!0)}),re.append(Re,at),U.append(re)}),T.length<fl){let P=O("button",{type:"button",class:"pv-btn"},"Add a theme");P.addEventListener("click",()=>{let ne=T.length+1;t.change(re=>{let Re=re.tokens.themes,at=Re[F]?F:Re.defaultTheme;(Re.extra??=[]).push({name:`Theme ${ne+2}`,base:at,colors:JSON.parse(JSON.stringify(Re[at]))})},!0),t.viewExtra?.(ne)});let H=O("div",{class:"tune-row tune-add"});H.append(P),U.append(H)}N!=="both"&&T.length&&ze(U);let oe=V?T[V-1]:void 0,J=P=>oe?P.tokens.themes.extra[V-1].colors:P.tokens.themes[F],pe=f($,`Colors (${oe?oe.name:F} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),he=J(S),ce=O("div",{class:"tune-colors"});for(let P of[...vg,...yg.filter(H=>he[H])]){let H=Ww[P],ne=ms({label:Tn[P],value:he[P],onInput:re=>t.change(Re=>J(Re)[P]=re),onOpen:()=>t.showColor?.(J(t.spec())[P],Uw[P]??"fill"),palette:le,against:()=>{let re=H&&J(t.spec())[H];return re?{label:Tn[H].toLowerCase(),hex:re}:void 0}});q(ce,Tn[P],ne)}pe.append(ce),d=O("div",{class:"tune-warnings","aria-live":"polite"}),pe.append(d);let Fe={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},nt={};try{let P=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of P.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(nt[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let ft=f($,`Member group colors (${F} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[P,H]of Object.entries(S.tokens.groupColors).sort((ne,re)=>Number(ne[0])-Number(re[0]))){let ne=ms({label:`Group ${P}`,value:typeof H=="string"?H:H[F],onInput:Ae=>t.change(me=>{let He=me.tokens.groupColors[P],Ne=typeof He=="string"?{light:He,dark:He}:{...He};Ne[F]=Ae,me.tokens.groupColors[P]=Ne}),onOpen:()=>{let Ae=t.spec().tokens.groupColors[P];Ae&&t.showColor?.(typeof Ae=="string"?Ae:Ae[F],"text")},palette:le,against:()=>({label:"panels",hex:t.spec().tokens.themes[F].surface})}),re=nt[P]||Fe[P],Re=q(ft,re?`Group ${P} (${re})`:`Group ${P}`,ne),at=O("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${P}`},"Remove");at.addEventListener("click",()=>t.change(Ae=>delete Ae.tokens.groupColors[P],!0)),Re.classList.add("tune-gc"),Re.append(at)}let cr=O("div",{class:"tune-row tune-add"}),dr=O("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),pr=O("button",{type:"button",class:"pv-btn"},"Add a group");pr.addEventListener("click",()=>{let P=String(Math.trunc(Number(dr.value)));if(!/^[1-9]\d{0,2}$/.test(P)||P in S.tokens.groupColors)return;let H=S.tokens.themes[F].link;t.change(ne=>ne.tokens.groupColors[P]=H,!0)}),cr.append(dr,pr),ft.append(cr);let ur=Object.keys(nt).filter(P=>!(P in S.tokens.groupColors));if(ur.length){let P=O("div",{class:"tune-row tune-add"});P.append(O("span",{class:"tune-note"},"From your brief:"));for(let H of ur){let ne=O("button",{type:"button",class:"pv-btn"},nt[H]?`Add ${nt[H]} (${H})`:`Add group ${H}`);ne.addEventListener("click",()=>t.change(re=>re.tokens.groupColors[H]=S.tokens.themes[F].link,!0)),P.append(ne)}ft.append(P)}let St=f($,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${F} theme.`),No=us(S);if(q(St,"Behind the page",$e([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],No,P=>t.change(H=>{let ne=H.tokens.backdrop??={kind:"plain"};if(ne.kind=P,P==="gradient"&&!ne.gradient){let re=Re=>{let at=H.tokens.themes[Re]??H.tokens.themes[Re==="light"?"dark":"light"];return{from:at.background,to:at.surfaceAlt,angle:180,shape:"linear"}};ne.gradient={light:re("light"),dark:re("dark")}}},!0))),No==="photo"||No==="plain"&&S.tokens.backdrop?.kind!=="plain"){let P=O("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});P.value=S.images.background?.startsWith("blob:")?"":S.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",ne=O("p",{class:"tune-note"},H);P.addEventListener("change",()=>{let Ae=P.value.trim();if(Ae&&!/^https:\/\/[^\s"'<>()]+$/.test(Ae)){ne.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}ne.textContent=H,t.change(me=>{Ae?me.images.background=Ae:delete me.images.background,me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)}),q(St,"Background photo",P),St.append(ne);let re=O("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});re.addEventListener("change",()=>{let Ae=re.files?.[0];Ae&&t.change(me=>{me.images.background?.startsWith("blob:")&&URL.revokeObjectURL(me.images.background),me.images.background=URL.createObjectURL(Ae),me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)});let Re=O("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Re.append(re);let at=O("div",{class:"tune-row"});if(at.append(Re),St.append(at),S.images.background?.startsWith("blob:")&&St.append(O("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),S.images.background){let Ae=S.tokens.backgroundDim[F];q(St,"Photo brightness",et(.1,1.5,.05,Ae.brightness,Ne=>`${Math.round(Ne*100)}%`,Ne=>t.change(lt=>lt.tokens.backgroundDim[F].brightness=Ne))),q(St,"Photo color",et(0,2,.05,Ae.saturation,Ne=>Ne===0?"Gray":`${Math.round(Ne*100)}%`,Ne=>t.change(lt=>lt.tokens.backgroundDim[F].saturation=Ne)));let me=S.tokens.backdrop?.overlay?.[F],He=S.tokens.themes[F];if(q(St,`Over the photo (${F} theme)`,$e([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],me?me.gradient?"gradient":"color":"none",Ne=>t.change(lt=>{let Pt=lt.tokens.backdrop??={kind:"photo"},pn=Pt.overlay??={};if(Ne==="none")delete pn[F];else{let al=pn[F]??{color:He.background,strength:.4};Ne==="gradient"?al.gradient??={from:He.background,to:He.text,angle:180,shape:"linear",stops:[{color:He.background,at:0},{color:He.text,at:100}]}:delete al.gradient,pn[F]=al}Object.keys(pn).length||delete Pt.overlay},!0))),me){let Ne=(lt,Pt=!1)=>t.change(pn=>lt(pn.tokens.backdrop.overlay[F]),Pt);me.gradient?hi(St,me.gradient,(lt,Pt)=>Ne(pn=>lt(pn.gradient),Pt),le):q(St,"Overlay color",ms({label:"Overlay color",value:me.color,palette:le,onInput:lt=>Ne(Pt=>Pt.color=lt)})),q(St,"How strongly it covers the photo",et(0,1,.05,me.strength,lt=>`${Math.round(lt*100)}%`,lt=>Ne(Pt=>Pt.strength=lt)))}}}No==="gradient"&&hi(St,S.tokens.backdrop.gradient[F],(P,H)=>t.change(ne=>P(ne.tokens.backdrop.gradient[F]),H),le);let xs=S.tokens.panelOpacity[F];q(St,"Cards",et(0,1,.05,xs.card,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[F].card=P))),q(St,"Large panels",et(0,1,.05,xs.panel,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[F].panel=P))),St.append(O("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let I=S.tokens.typography,D=f($,"Fonts and sizes","Each area can also give single spots a font of their own.");q(D,"Headings",m(I.headingFont,!1,P=>t.change(H=>H.tokens.typography.headingFont=P))),q(D,"Body text",m(I.bodyFont,!1,P=>t.change(H=>H.tokens.typography.bodyFont=P))),q(D,"Labels and buttons",m(I.labelFont,!0,P=>t.change(H=>{P?H.tokens.typography.labelFont=P:delete H.tokens.typography.labelFont}))),q(D,"Text size",et(13,20,.5,I.baseSizePx,P=>`${P}px`,P=>t.change(H=>H.tokens.typography.baseSizePx=P))),q(D,"Step between sizes",et(1.1,1.4,.01,I.scaleRatio,P=>P.toFixed(2),P=>t.change(H=>H.tokens.typography.scaleRatio=P))),q(D,"Text size button",or(S.tokens.extras.fontSizeToggle,P=>t.change(H=>H.tokens.extras.fontSizeToggle=P))),D.append(O("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),q(D,"Jcink copyright notice",$e(Hd.map(P=>({value:P,label:Vd[P]})),I.copyrightSize??"jcink",P=>t.change(H=>{P==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=P}))),u=O("p",{class:"tune-warn-head",role:"status"}),D.append(u);let te=S.tokens.shape,se=f($,"Shape and spacing","Each area can also shape the corners of its own boxes.");q(se,"Corner roundness",et(0,32,1,te.radiusPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.radiusPx=P))),q(se,"Border width",et(0,4,.5,te.borderWidthPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.borderWidthPx=P))),q(se,"Shadows",$e(["none","soft","strong"].map(P=>({value:P,label:Ga(P)})),te.shadow,P=>t.change(H=>H.tokens.shape.shadow=P))),q(se,"Spacing",$e([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],te.density,P=>t.change(H=>H.tokens.shape.density=P))),q(se,"Page width",$e(Bd.map(P=>({value:P,label:Dd[P]})),te.pageWidth??"boxed",P=>t.change(H=>{P==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=P})));let ae=S.tokens.ornament,je=f($,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(q(je,"Style",$e(Aa.map(P=>({value:P,label:P==="deco"?"Art Deco":Ga(P)})),ae.family,P=>t.change(H=>{H.tokens.ornament.family=P,P!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),ae.family!=="none"){q(je,"Detail",et(0,1,.05,ae.ornate??.5,ne=>ne<.34?"Plain":ne<.67?"Medium":"Ornate",ne=>t.change(re=>re.tokens.ornament.ornate=ne)));let P=O("button",{type:"button",class:"pv-btn"},"Try another design");P.addEventListener("click",()=>t.change(ne=>ne.tokens.ornament.seed=(ne.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=O("div",{class:"tune-row"});H.append(P),je.append(H)}Q($,["headings","marks"],[],"Ornaments on every heading"),_e($),Ue($)}function _e($){let S=Object.entries(t.fieldRoles?.()??{}).filter(([N])=>!N.startsWith("field_"));if(!S.length)return;let F=t.spec(),M=lg(),A=f($,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),z=(N,T)=>t.change(V=>{T?V.fields[N]=T:delete V.fields[N]},!0);if(M.length){let N=O("button",{type:"button",class:"pv-btn"},"Match my fields by name"),T=O("p",{class:"tune-note",role:"status"});N.addEventListener("click",()=>{let U=ag(Object.fromEntries(S),M);t.change(oe=>{for(let[J]of S)delete oe.fields[J];Object.assign(oe.fields,U)},!0),T.textContent=`Matched ${Object.keys(U).length} of ${S.length} spots. Check each one below.`});let V=O("div",{class:"tune-row"});V.append(N),A.append(V,T)}else{let N=O("p",{class:"tune-note"}),T=O("a",{href:"/skin-builder/brief/"},"your brief");N.append("List your board's fields in ",T," to pick them by name. Or type each field's number from your Admin CP."),A.append(N)}for(let[N,T]of S){let V=F.fields[N],U;if(M.length){let J=[{value:"",label:"Not on my board"},...M.map(pe=>({value:String(pe.id),label:pe.name?`Field ${pe.id}: ${pe.name}`:`Field ${pe.id}`}))];V&&!M.some(pe=>pe.id===V)&&J.push({value:String(V),label:`Field ${V}`}),U=$e(J,V?String(V):"",pe=>z(N,pe?Number(pe):null))}else{let J=O("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});J.value=V?String(V):"",J.addEventListener("change",()=>{let pe=Math.trunc(Number(J.value));z(N,J.value.trim()&&pe>=1&&pe<=999?pe:null)}),U=J}let oe=q(A,Ha(T.label),U);T.label!==Ha(T.label)&&(oe.title=T.label)}let j=O("button",{type:"button",class:"pv-btn"},"Download field sheet");j.addEventListener("click",()=>{let N=t.spec(),T=dg(N.skinName,cg(t.fieldRoles?.()??{},N.fields)),V=O("a",{href:URL.createObjectURL(new Blob([T],{type:"text/html"})),download:`${N.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(V),V.click(),V.remove(),setTimeout(()=>URL.revokeObjectURL(V.href),1e3)});let W=O("div",{class:"tune-row"});W.append(j),A.append(W)}function Ue($){let S=t.spec().tokens.buttons??{},F=f($,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),M=(A,z,j=!1)=>t.change(W=>{let N=W.tokens.buttons??={},T=N[A]??{show:"words"};z(T),T.show==="words"&&!T.words&&!T.emoji?delete N[A]:N[A]=T,Object.keys(N).length||delete W.tokens.buttons},j);for(let[A,z]of[["large","Topic and forum buttons"],["small","Post buttons"]]){F.append(O("p",{class:"tune-subhead"},z));for(let j of vi.filter(W=>Do[W].size===A)){let W=S[j],N=Do[j].label;q(F,N,$e(Object.keys(gl).map(V=>({value:V,label:gl[V]})),W?.show??"words",V=>M(j,U=>U.show=V,!0)));let T=W?.show??"words";if(T!=="emoji"){let V=O("input",{type:"text",maxlength:String(Qd),placeholder:N});V.value=W?.words??"",V.addEventListener("change",()=>{let U=V.value.trim().replace(/[<>]/g,"");V.value=U,M(j,oe=>{U&&U!==N?oe.words=U:delete oe.words})}),q(F,"Words",V).classList.add("tune-sub")}if(T!=="words"){let V=O("p",{class:"tune-note"}),U=O("input",{type:"text",maxlength:"12",spellcheck:"false"});U.value=W?.emoji??"",U.addEventListener("change",()=>{let J=U.value.trim();if(J&&!yi(J)){V.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}V.textContent=J?"":"Add an emoji. Until then the button shows its words.",M(j,pe=>{J?pe.emoji=J:delete pe.emoji})}),W?.emoji||(V.textContent="Add an emoji. Until then the button shows its words.");let oe=q(F,"Emoji",U);oe.classList.add("tune-sub"),V.id=`${U.id}-note`,U.setAttribute("aria-describedby",V.id),oe.after(V)}}}}function ie($){let S=t.spec().tokens.menuIcons,F=f($,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(q(F,"Menu links show",$e([{value:"",label:"Words only (the layout's own)"},...Object.entries(Xd).map(([A,z])=>({value:A,label:z}))],S?.show??"",A=>t.change(z=>{A?z.tokens.menuIcons={...z.tokens.menuIcons??{tile:"none"},show:A}:delete z.tokens.menuIcons},!0))),!S)return;q(F,"Tile",$e(Object.entries(qd).map(([A,z])=>({value:A,label:z})),S.tile,A=>t.change(z=>z.tokens.menuIcons.tile=A)));let M=S.size??(S.show==="icons"?20:16);q(F,"Icon size",et(ml[0],ml[1],1,M,A=>`${A} px`,A=>t.change(z=>z.tokens.menuIcons.size=A)))}function be($){ve($,["header","navigation"]),R($,["board","nav"]),ie($),B($,["header","navigation"]),ee($,"header"),Q($,["header"],[])}function pt($){let S=t.spec().tokens.forumImages;ve($,["index","boardStats"]),R($,["category","forum"],"forum titles on the Topic list too");let F=f($,"Forum images","Admins paste an image into each forum's description.");q(F,"Style",$e([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],S.style,A=>t.change(z=>z.tokens.forumImages.style=A))),q(F,"Shape",$e([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],S.shape,A=>t.change(z=>z.tokens.forumImages.shape=A))),!!t.parts.find(A=>A.id===t.spec().parts.index.part)?.slots?.row?.grid?F.append(O("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):q(F,"Where it sits",$e([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],S.place??"auto",A=>t.change(z=>z.tokens.forumImages.place=A))),q(F,"Keep in view",$e(["top","center","bottom"].map(A=>({value:A,label:Ga(A)})),S.focus,A=>t.change(z=>z.tokens.forumImages.focus=A))),B($,["category","forum","stats"]),K($,"small","Header and menu, Topic list, Posts"),Q($,[],["forums","stats"])}function Yt($){ve($,["topicList"]),R($,["topic"]),B($,["topic"]),Q($,[],["topics"])}function ar($){ve($,["postRow"]),R($,["postname","posttext"]),B($,["post","miniprofile"]),K($,"post"),ee($,"post"),Q($,["posts"],["posts"])}function u0($){ve($,["profile"]),R($,["profilename"]),B($,["profile"]),K($,"profile"),ee($,"profile"),Q($,[],["profile"])}function h0($){ve($,["memberList"]),R($,["membername"]),B($,["member"]),K($,"member"),Q($,[],["members"])}let rl={skin:We,header:be,index:pt,topics:Yt,posts:ar,profile:u0,members:h0};function ys(){let $=e.scrollTop,S=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let F=()=>{e.scrollTop=$,Math.abs(window.scrollY-S)>1&&window.scrollTo(window.scrollX,S)};requestAnimationFrame(()=>{F(),requestAnimationFrame(()=>{F(),e.style.minHeight=""})}),e.textContent="",d=null,u=null,p=null;let M=O("div",{class:"tune-head"});M.append(O("h2",{},"Fine-tune")),e.append(M),e.append(f0());let A=t.picked?.();if(A&&A.address!==r){r=A.address;let z=(A.piece??A.address).split(/[.@/]/)[0],j=wg[z];j&&j!==s&&(s=j,i.add(j))}if(A||(r=""),A&&b(e,A),c.matches&&e.append(O("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),a.matches){let z=Ye("wa-tab-group",{class:"tune-tabs",active:s,"aria-label":"Areas of the skin"}),j=O("div");for(let[W,N]of Object.entries(bs)){z.append(Ye("wa-tab",{slot:"nav",panel:W},N));let T=Ye("wa-tab-panel",{name:W});W===s&&(j=O("div",{class:"tune-area",id:"tune-area","data-area":W}),T.append(j)),z.append(T)}z.addEventListener("wa-tab-show",W=>{let N=W.detail?.name;!N||N===s||!(N in bs)||(s=N,il(N),setTimeout(()=>{ys(),e.querySelector(`wa-tab[panel="${N}"]`)?.focus()}))}),e.append(z),rl[s](j),l.add(s)}else for(let[z,j]of Object.entries(bs)){let W=ui("tune-area-fold",j,i.has(z),V=>{V?(i.add(z),il(z)):i.delete(z)});W.setAttribute("appearance","outlined");let N=O("div",{class:"tune-area","data-area":z});W.append(N),e.append(W);let T=s;s=z,rl[z](N),l.add(z),s=T}k()}let lr=[],mo="",m0={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Ed($){for(let S=$.previousElementSibling;S;S=S.previousElementSibling)if(S.classList.contains("tune-sub-head"))return`${S.textContent}: ${$.dataset.find}`.trim();return($.dataset.find??"").trim()}function $d(){let $={open:new Set(o),area:s,warnBox:d,floorBox:u},S=[];for(let F of Object.keys(bs)){let M=O("div");s=F;try{rl[F](M)}catch{continue}for(let A of M.querySelectorAll("wa-details.tune-group")){let z=A.getAttribute("summary")??"";S.push({area:F,group:z,label:""});for(let j of A.querySelectorAll(".tune-row[data-find]")){let W=Ed(j);W&&!S.some(N=>N.area===F&&N.group===z&&N.label===W)&&S.push({area:F,group:z,label:W})}}}o.clear();for(let F of $.open)o.add(F);s=$.area,d=$.warnBox,u=$.floorBox,lr=S}function Ld($){let S=$.toLowerCase().split(/\s+/).filter(Boolean).map(M=>m0[M]??M);if(!S.length)return[];let F=lr.map(M=>{let A=`${M.label} ${M.group} ${bs[M.area]}`.toLowerCase();if(!S.every(j=>A.includes(j)))return null;let z=(M.label||M.group).toLowerCase();return{f:M,score:S.every(j=>z.includes(j))?M.label?1:0:2}}).filter(M=>!!M);return F.sort((M,A)=>M.score-A.score),F.slice(0,12).map(M=>M.f)}function Ad($){s=$.area,i.add($.area),o.add(`${$.area}:${$.group}`),mo="",il($.area),ys(),setTimeout(()=>{let S=[...e.querySelectorAll(`.tune-area[data-area="${$.area}"] wa-details.tune-group`)].find(M=>M.getAttribute("summary")===$.group);if(!S)return;S.open=!0;let F=$.label&&[...S.querySelectorAll(".tune-row[data-find]")].find(M=>Ed(M)===$.label)||S;F.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),F.classList.add("tune-found"),setTimeout(()=>F.classList.remove("tune-found"),2400),F.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function f0(){let $=O("div",{class:"tune-search",role:"search"}),S=O("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});S.value=mo;let F=O("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),M=()=>{if(F.textContent="",!mo.trim())return;let A=Ld(mo);if(!A.length){F.append(O("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let z of A){let j=O("button",{type:"button",class:"tune-search-hit"});j.append(O("span",{class:"tune-search-name"},z.label||z.group),O("span",{class:"tune-search-where"},z.label?`${bs[z.area]} \u203A ${z.group}`:bs[z.area])),j.addEventListener("click",()=>Ad(z)),j.addEventListener("keydown",W=>{let N=[...F.querySelectorAll(".tune-search-hit")],T=N.indexOf(j);if(W.key==="ArrowDown")(N[T+1]??N[0])?.focus();else if(W.key==="ArrowUp")(T===0?S:N[T-1])?.focus();else if(W.key==="Escape")S.focus();else return;W.preventDefault()}),F.append(j)}};return S.addEventListener("focus",()=>{lr=[],setTimeout(()=>{lr.length||$d(),M()})}),S.addEventListener("input",()=>{mo=S.value,lr.length||$d(),M()}),S.addEventListener("keydown",A=>{if(A.key==="Enter"){let z=Ld(mo)[0];z&&Ad(z),A.preventDefault()}else A.key==="ArrowDown"?(F.querySelector(".tune-search-hit")?.focus(),A.preventDefault()):A.key==="Escape"&&mo&&(mo="",S.value="",M(),A.preventDefault())}),$.append(S,F),$}function il($){let S=jw[$];S&&t.showPage?.(S)}return{refresh:k,redraw:ys}}var Xw="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",qw=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Xw)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Yw=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function Sg(e,t,n){let o=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Yw(n)}<\/script>`;return e.replace("</head>",()=>`${qw}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${o}</body>`)}var ws=e=>!!e&&typeof e=="object"&&!Array.isArray(e),rd={light:"#000000",dark:"#000000"},Jw={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:rd,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:rd,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:rd,strength:.25,inset:!0}]},Qw={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function ev(e){let t={};for(let[n,o]of Object.entries(e))switch(n){case"background":e.gradient||(t.fill?t.fill.color=o:t.fill={color:o});break;case"gradient":t.fill={...ws(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:o}]};break;case"padX":t.padding={...ws(t.padding)?t.padding:{},l:o,r:o};break;case"padY":t.padding={...ws(t.padding)?t.padding:{},t:o,b:o};break;case"border":{if(!ws(o))break;let{sides:s,...r}=o;t.borders={[Qw[String(s)]??"all"]:r};break}case"radius":t.corners={all:o};break;case"width":t.box={w:{px:o}};break;case"shadow":t.shadows=structuredClone(Jw[String(o)]??[]);break;default:t[n]=o}return t}function Cg(e){let t=ws(e.tokens)?e.tokens:void 0;!t||!ws(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([n,o])=>[n,ws(o)?ev(o):o])))}var mi=2,tv=3;var Eg=5,dn={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},vs=class extends Error{},qe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),nv=(e,t)=>JSON.stringify(e)===JSON.stringify(t),$g=e=>vn.includes(e),Og=e=>xn.includes(e)?e:void 0;function Rg(e,t){if(!qe(e))throw new vs("This is not a saved skin.");let n=e.specVersion??1;if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)throw typeof n=="number"&&n>Eg?new vs(`This skin was saved by a newer MuseWith (version ${n}). Reload the page and try again.`):new vs(`Unknown skin version: ${String(n)}`);let o=structuredClone(e),s=new Set,r=p=>(n!==4&&n!==5&&Cg(p),p.specVersion=Eg,{spec:p,notes:[...s]});if(n===3||n===4||n===5){if(sv(o,t)){let p=qe(o.layout)?o.layout:null,u=p?.canvases;p&&delete p.canvases,ov(o),Tg(o,t,s),id(o),u!==void 0&&qe(o.layout)&&(o.layout.canvases=u)}return Ni(o),r(o)}if(n===2)return Tg(o,t,s),id(o),r(Ag(o));let i=qe(o.parts)?o.parts:{},l={},a=t.migrations.filter(p=>p.version<=mi);for(let p of Je){let u=i[p];if(!qe(u))continue;let h=t.parts[u.part];for(let f of a)rv(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},h,s);l[p]=iv(u,h,s)}for(let p of Lg(l,t).values()){let u=0;for(let h of p){let f=l[h.section]?.slots?.[h.slot];if(f)for(let m of[...f.pieces,...f.held??[]])Ve(m.entry)||(m.id=`c${++u}`)}}for(let p of a){for(let u of Je){let h=l[u];if(h){for(let[f,m]of Object.entries(p.retired[h.part]??{}))if(f in h.modifiers){if(h.modifiers[f]===!1){let g=t.parts[h.part];for(let[w,y]of Object.entries(g?.slots??{})){let b=h.slots?.[w]??Dn(y);if(!b.pieces.some(k=>k.id===m)&&!b.held?.some(k=>k.id===m))continue;let v={...b,pieces:b.pieces.filter(k=>k.id!==m)};b.held&&(v.held=b.held.filter(k=>k.id!==m)),ad(h,w,y,v)}s.add(dn.retired)}delete h.modifiers[f]}}}_g(o,p.addressRenames)}for(let p of Lg(l,t).values()){let u=new Map;for(let f of p)for(let m of f.def.default)u.set(m,(u.get(m)??0)+1);let h=new Map;for(let f of p){let m=l[f.section],g=v=>{if(!Ve(v.entry))return!0;let k=(h.get(v.id)??0)+1;return h.set(v.id,k),k<=Math.max(1,u.get(v.id)??0)?!0:(s.add(dn.dropped),!1)},w=f.arrangement,y=w.pieces.filter(g),b=w.held?.filter(g);(y.length!==w.pieces.length||b?.length!==w.held?.length)&&ad(m,f.slot,f.def,{...w,pieces:y,...b?{held:b}:{}})}}for(let p of Je)l[p]&&(i[p]=l[p]);let c=o.moves;if(qe(c))for(let p of Object.values(c))qe(p)&&Array.isArray(p.order)&&s.add(dn.order),qe(p)&&Array.isArray(p.nudge)&&(p.nudge[0]||p.nudge[1])&&s.add(dn.elementNudges);delete o.moves;let d=o.tokens;if(qe(d)&&"positions"in d){let p=d.positions;qe(p)&&Object.keys(p).length&&s.add(dn.positions),delete d.positions}return o.specVersion=mi,o.libraryVersion=t.version,id(o),r(Ag(o))}function Lg(e,t){let n=new Map;for(let o of Je){let s=e[o],r=s&&t.parts[s.part];if(!(!s||!r))for(let[i,l]of Object.entries(r.slots)){let a=l.template==="wrapper"&&(o==="header"||o==="navigation")?"wrapper":`${o}:${l.template}`,c=n.get(a)??[];c.push({section:o,slot:i,def:l,arrangement:s.slots?.[i]??Dn(l)}),n.set(a,c)}}return n}function id(e){let t=qe(e.parts)?e.parts:{},n=qe(e.layout)&&qe(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t))if(qe(s)){for(let[r,i]of Object.entries(s.slots??{})){let l=i.held??[],a=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=l.map(({cell:u,...h})=>{let f={...h,hidden:!0};return i.grid&&a<Ge&&(f.cell={c:1,w:i.grid.cols,r:++a,h:1}),f}),{held:d,...p}=i;n[Vt(s.part,r)]={...p,pieces:[...i.pieces,...c]}}delete s.slots}let o=qe(e.layout)?e.layout.page:void 0;Object.keys(n).length||o?e.layout={boxes:n,...o?{page:o}:{}}:delete e.layout,e.specVersion=tv}function ov(e){let t=qe(e.parts)?e.parts:{},n=qe(e.layout)&&qe(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t)){if(!qe(s))continue;let r=`slot:${s.part}/`;for(let[i,l]of Object.entries(n)){if(!i.startsWith(r))continue;let a=l.pieces.filter(c=>c.hidden).map(({cell:c,hidden:d,...p})=>p);(s.slots??={})[i.slice(r.length)]={...l,pieces:l.pieces.filter(c=>!c.hidden),...a.length?{held:a}:{}}}}let o=qe(e.layout)?e.layout.page:void 0;o?e.layout={boxes:{},page:o}:delete e.layout,e.specVersion=mi}function sv(e,t){let n=typeof e.libraryVersion=="number"?e.libraryVersion:mi;return t.migrations.some(o=>o.version>n)}function Ag(e){let{specVersion:t,libraryVersion:n,...o}=e;return{specVersion:t,libraryVersion:n,...o}}function rv(e,t,n,o,s){let r=new Map;for(let[i,l]of Object.entries(t))r.set(l,[...r.get(l)??[],i]);for(let[i,l]of r)if(l.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(l.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],d=p=>{if(Ve(p)&&c.includes(p))return s.add(dn.dropped);c.push(p)};for(let p of l)for(let u of e.slots?.[p]??n[p]??[])d(u);if(!e.slots?.[i]){let p=new Set(l.flatMap(u=>n[u]??[]));(o?.slots[i]?.default??[]).forEach((u,h)=>{!p.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,Ft)}for(let c of l)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&s.add(dn.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function iv(e,t,n){let o={part:e.part,modifiers:{...qe(e.modifiers)?e.modifiers:{}}},s=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let r of s){let i=t?.slots[r];if(!i){(e.slots?.[r]?.length||e.grid?.[r]?.held?.length)&&n.add(dn.dropped);continue}ad(o,r,i,av(i,e.slots?.[r],e.layout?.[r],e.grid?.[r],e.pieces?.[r],n))}return o}function ad(e,t,n,o){if(nv(o,Dn(n))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=o}function av(e,t,n,o,s,r){let i=[],l=new Set;(t??e.default).forEach((m,g)=>{let w=ct(m);if(!(e.kinds.includes(w)&&(Ve(m)?!$g(w)&&!l.has(w):$g(w))))return r.add(dn.dropped);Ve(m)&&l.add(w),i.push({piece:Mg({id:Ve(m)?w:"c0",entry:structuredClone(m)},s),index:g})}),n?.nudge&&Object.values(n.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&r.add(dn.nudges);let c=i.slice(0,Ft),d=(o?.held??[]).map(m=>m.entry).filter(m=>{let g=m!==void 0&&e.kinds.includes(ct(m))&&(!Ve(m)||!l.has(m));return g?Ve(m)&&l.add(m):r.add(dn.dropped),g}).map(m=>Mg({id:Ve(m)?m:"c0",entry:structuredClone(m)},s)).slice(0,Math.max(0,Ft-c.length)),p=e.grid??(o?jo:void 0);if(p){let m={...Os(p)};return o&&(o.cols&&(m.cols=o.cols),o.rows&&(m.rows=o.rows),o.gapX!==void 0&&(m.gapX=o.gapX),o.gapY!==void 0&&(m.gapY=o.gapY),o.rowMin!==void 0&&(m.rowMin=o.rowMin)),{pieces:zi(c.map(w=>w.piece),m.cols,p.place,(w,y)=>o?.cells?.[c[y].index]),grid:m,...d.length?{held:d}:{}}}d.length&&r.add(dn.dropped);let u=lv(c,n);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],f=0;for(let m of u)for(let g=0;g<m.items.length;g+=12){let w=m.items.slice(g,g+12);f+=1;let y=w.length,b=Math.floor(12/y),v=1;w.forEach((k,C)=>{let _=C===y-1?13-v:b,L={c:v,w:_,r:f,h:1},Z=m.align==="between"?C===0?"start":C===y-1?"end":"center":Og(m.align);Z&&(L.x=Z),h.push({...k,cell:L}),v+=_})}return{pieces:h,grid:Os(jo)}}function Mg(e,t){let n=Ve(e.entry)?t?.[e.entry]:void 0;return n&&(n.hide?.length||n.labels&&Object.keys(n.labels).length)&&(e.settings=structuredClone(n)),e}function lv(e,t){let n=[],o=0;return e.forEach(({piece:s,index:r},i)=>{let l=t?.row?.[r];for(i>0&&(l===void 0||l>o)&&(o+=1);n.length<=o;)n.push({items:[]});n[o].items.push(s)}),n.forEach((s,r)=>{let i=t?.align?.[String(r)];(i==="between"||Og(i))&&(s.align=i)}),n.filter(s=>s.items.length)}function _g(e,t){let n=e.tokens;if(!qe(n)||!qe(n.elements)||!Object.keys(t).length)return;let o=n.elements;n.elements=Object.fromEntries(Object.entries(o).map(([s,r])=>[t[s]??s,r]))}function Tg(e,t,n){let o=typeof e.libraryVersion=="number"?e.libraryVersion:mi,s=t.migrations.filter(i=>i.version>o);if(!s.length)return;let r=qe(e.parts)?e.parts:{};for(let i of s){for(let l of Object.values(r))if(qe(l)){for(let[a,c]of Object.entries(i.slotRenames[l.part]??{})){let d=l.slots?.[a];if(d)if(delete l.slots[a],l.slots[c]){let p=l.slots[c],u=new Set([...p.pieces,...p.held??[]].map(f=>f.id)),h=[...d.pieces,...d.held??[]].filter(f=>!u.has(f.id)).map(({cell:f,...m})=>m);h.length<d.pieces.length+(d.held?.length??0)&&n.add(dn.dropped),p.grid?p.held=[...p.held??[],...h].slice(0,Ft):p.pieces=[...p.pieces,...h].slice(0,Ft)}else l.slots[c]=d}for(let[a,c]of Object.entries(i.retired[l.part]??{}))if(!(!qe(l.modifiers)||!(a in l.modifiers))){if(l.modifiers[a]===!1)for(let d of Object.values(l.slots??{}))d.pieces=d.pieces.filter(p=>p.id!==c),d.held&&(d.held=d.held.filter(p=>p.id!==c));delete l.modifiers[a]}}_g(e,i.addressRenames)}e.libraryVersion=t.version}var Za=class{past=[];future=[];lastKey=null;lastAt=0;record(t,n,o=Date.now()){n!==void 0&&n===this.lastKey&&o-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=n??null,this.lastAt=o}undo(t){let n=this.past.pop();return n===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}redo(t){let n=this.future.pop();return n===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var Ka=class{constructor(t,n,o=()=>{}){this.lib=t;this.onChange=o;this.current=structuredClone(n)}lib;onChange;current;history=new Za;spec(){return this.current}dispatch(t){let n=qc(this.current,t,this.lib);return n.ok&&(this.history.record(this.current),this.current=n.spec,this.onChange(this.current,"edit")),n}amend(t){let n=qc(this.current,t,this.lib);!n.ok||JSON.stringify(n.spec)===JSON.stringify(this.current)||(this.current=n.spec,this.onChange(this.current,"edit"))}look(t,n){let o=JSON.stringify(this.current);n(this.current),JSON.stringify(this.current)!==o&&(this.history.record(JSON.parse(o),t),this.onChange(this.current,"look"))}load(t,n=!1){n?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var uv=["index","forum","topic","profile","members"],Xa=class extends Error{},Rt=()=>{throw new Xa},Ot=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Rt(),At=(e,t,n)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=n?e:Rt(),dd=e=>typeof e=="number"&&Number.isFinite(e)?e:Rt(),ld=e=>typeof e=="boolean"?e:Rt(),qt=(e,t,n)=>typeof e=="string"&&e.length<=t&&(!n||n.test(e))?e:Rt(),bn=(e,t)=>t.includes(e)?e:Rt();function pd(e){let t=Ot(e);return{section:bn(t.section,Je),slot:qt(t.slot,40,/^[\w-]+$/)}}function Io(e){let t=Ot(e),n=qt(t.id,200);return!Pi.test(n)&&!Rs.test(n)&&!kn.test(n)&&!Se(n)&&Rt(),{...pd(t),id:n}}function hv(e){let t=Ot(e);return t.piece!==void 0?{piece:Io(t.piece)}:{address:qt(t.address,200,wl)}}var qa=Math.max(eo,Nt);function Ig(e){let t=Ot(e),n={c:At(t.c,1,qa),w:At(t.w,1,qa),r:At(t.r,1,Ge),h:At(t.h,1,Ge)};return t.x!==void 0&&(n.x=bn(t.x,xn)),t.y!==void 0&&(n.y=bn(t.y,xn)),n}function zg(e){let t=qt(e,200);return!Pi.test(t)&&!Rs.test(t)&&!kn.test(t)&&!Se(t)&&Rt(),t}function Fg(e){let t=Ot(e);return(!Array.isArray(t.cells)||t.cells.length>Ft)&&Rt(),{rows:At(t.rows,1,Ge),cells:t.cells.map(n=>({id:zg(Ot(n).id),cell:Ig(Ot(n).cell)}))}}function cd(e){let t=Ot(e);return t.kind==="insert"?{kind:"insert",slot:pd(t.slot),index:At(t.index,0,Ft)}:t.kind==="cell"?{kind:"cell",slot:pd(t.slot),cell:Ig(t.cell),...t.fine!==void 0?{fine:Fg(t.fine)}:{}}:Rt()}function mv(e){let t=Ot(e);if(t.t==="addBox")return{t:"addBox",region:bn(t.region,un),index:At(t.index,0,mr.length+8)};let n=typeof t.container=="string"&&pl(t.container)?t.container:Rt();switch(t.t){case"removeBox":return dl.test(n)?{t:"removeBox",container:n}:Rt();case"region":return{t:"region",container:n,region:bn(t.region,un),index:At(t.index,0,mr.length+8)};case"size":{if(t.size===null)return{t:"size",container:n,size:null};let o=Ot(t.size),s={};return o.width!==void 0&&(s.width=o.width==="full"?"full":{px:At(Ot(o.width).px,200,2e3)}),o.align!==void 0&&(s.align=bn(o.align,["start","center","end"])),o.minHeight!==void 0&&(s.minHeight=At(o.minHeight,0,800)),{t:"size",container:n,size:s}}}return Rt()}function fv(e){let t=Ot(e),n={a:qt(t.a,200,wl),tag:qt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(n.text=qt(t.text,200)),t.fg!==void 0&&(n.fg=qt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Rt(),n.bg=t.bg.map(o=>qt(o,200))),t.theme!==void 0&&(n.theme=bn(t.theme,["light","dark"])),t.now!==void 0){let o=Ot(t.now);Object.keys(o).length>30&&Rt(),n.now=Object.fromEntries(Object.entries(o).map(([s,r])=>[qt(s,30,/^\w+$/),typeof r=="number"?dd(r):qt(r,80)]))}return n}function Ng(e){try{let t=Ot(e),n=At(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:n};case"drop":return{t:"drop",gen:n,piece:Io(t.piece),target:cd(t.target)};case"add":return{t:"add",gen:n,target:t.target===null?null:cd(t.target)};case"dropEl":return{t:"dropEl",gen:n,el:qt(t.el,200,Ii),target:cd(t.target)};case"hideEl":return{t:"hideEl",gen:n,el:qt(t.el,200,Ii)};case"page":return{t:"page",gen:n,edit:mv(t.edit)};case"resize":return{t:"resize",gen:n,piece:Io(t.piece),c:At(t.c,1,qa),r:At(t.r,1,Ge),w:At(t.w,1,qa),h:At(t.h,1,Ge),...t.fine!==void 0?{fine:Fg(t.fine)}:{}};case"remove":return{t:"remove",gen:n,piece:Io(t.piece)};case"copy":return{t:"copy",gen:n,piece:Io(t.piece)};case"layer":return{t:"layer",gen:n,piece:Io(t.piece),to:bn(t.to,["front","back","forward","backward"])};case"select":{let o=t.ref===null?null:hv(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||o&&!t.chain.length||!o&&t.chain.length)return Rt();let s={t:"select",gen:n,ref:o,chain:t.chain.map(fv)};return t.piece!==void 0&&t.piece!==null&&(s.piece=Io(t.piece)),t.open===!0&&(s.open=!0),s}case"scroll":{let o=Ot(t.anchor);return{t:"scroll",gen:n,anchor:{value:o.value===null?null:qt(o.value,200),offset:dd(o.offset),top:dd(o.top)}}}case"key":return{t:"key",gen:n,key:qt(t.key,20),ctrl:ld(t.ctrl),meta:ld(t.meta),shift:ld(t.shift)};case"found":return{t:"found",gen:n,count:At(t.count,0,1e6)};case"lost":return{t:"lost",gen:n,piece:Io(t.piece)};case"go":return{t:"go",gen:n,page:bn(t.page,uv)};case"colWidth":return{t:"colWidth",gen:n,section:bn(t.section,Je),zone:bn(t.zone,["c1","c2","c3"]),cols:At(t.cols,1,48)};case"fit":{let o=Array.isArray(t.sizes)&&t.sizes.length<=$s?t.sizes:Rt();return{t:"fit",gen:n,section:bn(t.section,Je),sizes:o.map(s=>({id:zg(Ot(s).id),h:At(Ot(s).h,1,vr)}))}}default:return null}}catch(t){if(t instanceof Xa)return null;throw t}}var gv=4e3,Ya=class{constructor(t,n,o,s=()=>{}){this.onMessage=o;this.onShow=s;let r=n.cloneNode(!1);r.id=`${n.id}-b`,n.after(r),this.frames=[n,r],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(r),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,n){this.pending=n;let o=this.frames[1-this.front];o.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(n),gv)}toFrame(t,n){let o=this.shownFrame(),s=o.getBoundingClientRect(),r=o.offsetWidth?s.width/o.offsetWidth:1;return{x:(t-s.left)/r,y:(n-s.top)/r}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let n=this.frames[this.front];this.front=1-this.front;let o=this.frames[this.front];this.shown=t,this.pending=-1,o.style.visibility="",o.style.pointerEvents="",o.removeAttribute("aria-hidden"),o.removeAttribute("tabindex"),this.hide(n),this.onShow()}receive(t){let n=this.frames.findIndex(s=>s.contentWindow===t.source);if(n<0)return;let o=Ng(t.data);if(o){if(o.t==="ready"){n!==this.front&&o.gen===this.pending&&this.swap(o.gen);return}n===this.front&&o.gen===this.shown&&this.onMessage(o)}}};var bv={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},wv={link:"Your own link",fact:"Your own fact",text:"Your own words"},Mt=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},Ja=class{constructor(t,n,o){this.button=t;this.box=n;this.host=o;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;stampFamily="";toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:n}=this;if(n.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;n.replaceChildren();let o=Mt("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(o.addEventListener("click",()=>{this.toggle(!1),t.focus()}),n.append(o),this.host.phone()){n.append(Mt("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=Mt("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),n.append(this.note);let s=this.host.spec(),r=this.host.lib(),i=new Set(bv[this.host.page()]),l=[];for(let[a,c]of jt(s,r)){let d=c.filter(k=>i.has(k.section));if(!d.length)continue;let p=d[0].section,u=Mt("div",{class:"pv-drawer-group"},Mt("h3",{},this.host.componentName(a,p)));for(let k of d)for(let C of Sn(k.arrangement)){let _=this.chip(`\u21A9 ${dt(C)}`,"pv-chip pv-chip-back"),L={section:k.section,slot:k.slot,id:C.id};this.drag(_,()=>({entry:null,kind:ct(C.entry),own:Ve(C.entry),piece:L})),u.append(_)}let h=new Set(Ps(c).filter(k=>Ve(k.entry)).map(k=>ct(k.entry))),f=[...new Set(d.flatMap(k=>k.def.kinds))],m=k=>Jt[k]??k,g=k=>d.some(C=>r.scope?.[C.def.blocks[k]??""]?.copyable!==!1),w=f.filter(k=>!vn.includes(k));for(let k of[...w.filter(C=>!h.has(C)),...w.filter(C=>h.has(C)&&g(C))]){let C=this.chip(h.has(k)?`${m(k)} (another)`:m(k),"pv-chip");C.dataset.kind=k;let _=d.map(L=>L.def.blocks[k]).find(L=>L);this.drag(C,()=>({entry:k,kind:k,own:!0,..._?{block:_}:{}})),u.append(C)}let y=d[0].def.template,b=new Map;for(let[,k]of jt(s,r))for(let C of k)for(let _ of C.arrangement.pieces){let L=ct(_.entry),Z=ep[L]??mn(C.def,_),G=Z?r.scope?.[Z]:void 0;!Z||!G||!Ve(_.entry)||f.includes(L)||b.has(L)||!G.copyable||!G.fits.includes(y)||b.set(L,Z)}for(let[k,C]of b){let _=this.chip(m(k),"pv-chip");_.dataset.kind=k,_.dataset.block=C,this.drag(_,()=>({entry:k,kind:k,own:!0,block:C})),u.append(_)}for(let[k,C]of Object.entries(wr)){let _=r.scope?.[C];if(!_||f.includes(k)||!_.fits.includes(y))continue;let L=this.chip(m(k),"pv-chip pv-chip-shape");L.dataset.kind=k,L.dataset.block=C,this.drag(L,()=>({entry:k,kind:k,own:!0,block:C})),u.append(L)}let v=Object.entries(Vo).filter(([k,C])=>!f.includes(k)&&r.scope?.[C]?.fits?.includes(y));if(v.length){let k=Mt("select",{class:"pv-stamp-family","aria-label":"Ornament style for new stamps"});for(let[C,_]of[["","Ornaments: the skin's own"],...go.map(L=>[L,`Ornaments: ${xi[L]}`])]){let L=Mt("option",{value:C},_);C===this.stampFamily&&(L.selected=!0),k.append(L)}k.addEventListener("change",()=>this.stampFamily=k.value),u.append(k);for(let[C,_]of v){let L=this.chip(m(C),"pv-chip pv-chip-shape pv-chip-stamp");L.dataset.kind=C,L.dataset.block=_,this.drag(L,()=>({entry:C,kind:C,own:!0,block:_,...this.stampFamily?{settings:{stamp:{family:this.stampFamily}}}:{}})),u.append(L)}}for(let k of vn){if(!f.includes(k))continue;let C=this.made.get(`${a}:${k}`);if(C){let L=this.chip(`${dt({entry:C})}`,"pv-chip pv-chip-own");this.drag(L,()=>({entry:C,kind:k,own:!1})),u.append(L)}let _=Mt("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===a&&this.form.kind===k)},`${wv[k]}\u2026`);_.addEventListener("click",()=>{this.form=this.form?.key===a&&this.form.kind===k?null:{key:a,kind:k},this.draw()}),u.append(_),this.form?.key===a&&this.form.kind===k&&u.append(this.ownForm(a,k))}u.children.length>1&&l.push(u)}l.length||n.append(Mt("p",{class:"small"},"Every piece on this page is in place.")),n.append(...l)}tapped(t){let n=this.note;n&&(n.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,n.classList.add("pv-drawer-held"),n.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>n.classList.remove("pv-drawer-held"),2500))}chip(t,n){return Mt("button",{type:"button",class:n},t)}ownForm(t,n){let o=Mt("form",{class:"pv-drawer-form"}),s=Mt("p",{class:"tune-note tune-slot-error",role:"alert"}),r=(l,a)=>{let c=Mt("input",a);return o.append(Mt("label",{class:"tune-row"},l,c)),c},i;if(n==="link"){let l=r("Words",{type:"text",maxlength:"40",name:"label",required:""}),a=r("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>yn(l.value.trim())?Ss(a.value.trim())?{kind:"link",label:l.value.trim(),href:a.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(n==="fact"){let l=r("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),a=r("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>yn(l.value.trim())?Number.isInteger(Number(a.value))&&Number(a.value)>0?{kind:"fact",label:l.value.trim(),field:Number(a.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let l=Mt("textarea",{name:"text",maxlength:String(Si),rows:"3",required:""});o.append(Mt("label",{class:"tune-row"},"Your words",l)),i=()=>Cs(l.value.trim())?{kind:"text",text:l.value.trim()}:`Type up to ${Si} characters, with no < or >.`}return o.append(Mt("button",{type:"submit",class:"pv-btn"},"Make the piece"),s),o.addEventListener("submit",l=>{l.preventDefault();let a=i();if(typeof a=="string")return void(s.textContent=a);this.made.set(`${t}:${n}`,a),this.form=null,this.draw()}),o}drag(t,n){t.style.touchAction="none",t.addEventListener("pointerdown",o=>{if(o.button!==0)return;let s=o.pointerId,r=o.clientX,i=o.clientY,l=null;try{t.setPointerCapture(s)}catch{}let a=this.host.stage(),c=a.shownFrame().parentElement,d=(w,y)=>{let b=c.getBoundingClientRect();return w<b.left||w>b.right||y<b.top||y>b.bottom?{x:-1e5,y:-1e5}:a.toFrame(w,y)},p=w=>{if(w.pointerId===s){if(!l){if(Math.hypot(w.clientX-r,w.clientY-i)<4)return;let y=n();this.host.arm(y.entry,y.block,y.settings),a.post({t:"armAdd",kind:y.kind,own:y.own,...y.block?{block:y.block}:{},...y.piece?{piece:y.piece}:{}}),l=Mt("div",{class:"pv-ghost"},t.textContent??""),document.body.append(l),this.box.classList.add("pv-drawer-away")}l.style.left=`${w.clientX}px`,l.style.top=`${w.clientY}px`,a.post({t:"pointer",phase:"move",...d(w.clientX,w.clientY)})}},u=w=>{if(t.removeEventListener("pointermove",p),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",f),removeEventListener("keydown",m,!0),removeEventListener("blur",g),!l){w&&this.tapped(t);return}l.remove(),w?(a.post({t:"pointer",phase:"up",...d(w.clientX,w.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),a.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=w=>w.pointerId===s&&u(w),f=w=>w.pointerId===s&&u(null),m=w=>{w.key==="Escape"&&l&&(w.preventDefault(),w.stopImmediatePropagation(),u(null))},g=()=>u(null);t.addEventListener("pointermove",p),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",f),addEventListener("keydown",m,!0),addEventListener("blur",g)})}};async function fi(e,t={}){let n=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"Something went wrong. Please try again.");return o}async function Bg(){try{return!!(await fi("/api/me")).user}catch{return!1}}var Dg=()=>fi("/api/skins"),Hg=e=>fi(`/api/skins/${encodeURIComponent(e)}`),Vg=(e,t,n)=>fi("/api/skins",{method:"POST",body:JSON.stringify({...n?{id:n}:{},name:e,spec:Wg(t)})}),jg=e=>fi(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function ud(e){return!!e.images.background?.startsWith("blob:")}function Wg(e){if(!ud(e))return e;let t=structuredClone(e);return delete t.images.background,t}var hd="musewith-preview-draft";function Ug(){try{let e=JSON.parse(localStorage.getItem(hd)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function Gg(e){try{localStorage.setItem(hd,JSON.stringify({...e,spec:Wg(e.spec)}))}catch{}}function Qa(){try{localStorage.removeItem(hd)}catch{}}var nl=matchMedia(sd),vv="/skin-builder/preview/pack/",md=new Map;function Fo(e){return md.has(e)||md.set(e,fetch(`${vv}${e}?v=48582237a529`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),md.get(e)}var X={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},gd=new Map,mt,rr=[],yv=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function xv(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${yv}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(n,o,s)=>`class=${o}${s.split(/(\s+)/).map(r=>t[r]??r).join("")}${o}`)}var we=e=>document.getElementById(e);function wn(){let e=gd.get(X.spec);if(!e){let t=(rr.find(n=>n.id===X.spec)??rr[0]).spec;gd.set(X.spec,e=new Ka(mt,t,kv))}return e}var On=()=>wn().spec(),bd="load";function kv(e,t){bd=t,t!=="load"&&yd(),Cd(),t!=="look"&&(t!=="edit"&&ir(),sl?.(),Jn())}function wd(e,t=[]){try{let n=Rg(e,mt),o=[...new Set([...t,...n.notes])];return o.length&&_t(o.join(" ")),n.spec}catch(n){return _t(n instanceof vs?n.message:"This skin couldn't be opened."),null}}var ho,n0={ornline:{w:12,h:3},orncenter:{w:3,h:4},ornmark:{w:2,h:3},orncorner:{w:4,h:6}},zo=null,o0=null,s0=()=>!1,el=e=>`${e.section}/${e.slot}/${e.id}`;function Sv(e){switch(e.t){case"scroll":X.scroll=e.anchor;return;case"select":if(!e.ref){if(!X.selected)return;ir(),sl?.();return}X.selected=Mv(e.chain,e.piece?el(e.piece):void 0),X.selectedRef=e.ref,i0?.();return;case"drop":{let t=X.selectedRef;t&&"piece"in t&&el(t.piece)===el(e.piece)&&(X.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Yn({t:"drop",piece:e.piece,target:e.target})&&(vd={...e.target.slot,id:e.piece.id});return}case"add":zo&&e.target&&Yn({t:"add",entry:zo.entry,...zo.block?{block:zo.block}:{},...zo.settings?{settings:zo.settings}:{},target:e.target}),zo=null;return;case"resize":Yn({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":X.selected?.piece?.startsWith(el(e.piece))&&ir(),Yn({t:"remove",piece:e.piece});return;case"dropEl":Yn({t:"dropEl",el:e.el,target:e.target});return;case"page":Yn(e.edit);return;case"hideEl":ir(),Yn({t:"hideEl",el:e.el});return;case"layer":Yn({t:"layer",piece:e.piece,to:e.to});return;case"copy":Yn({t:"copy",piece:e.piece});return;case"key":s0({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":_t("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!Qn)return;let t=e.count===0?Qn.pages.shift():void 0;t?(X.page=t,X.scroll=null,Jn()):Qn=null;return}case"colWidth":Yn({t:"zone",section:e.section,op:{op:"width",zone:e.zone,cols:e.cols}});return;case"fit":(bd==="edit"||bd==="look")&&wn().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":X.page=e.page,X.scroll=null,Jn();return}}function Yn(e){Qn=null;let t=wn().dispatch(e);return t.ok?t.notes.length&&_t(t.notes.join(". ")+"."):_t(t.reason),t.ok}var vd=null,Ie={id:"",spec:null,list:[],max:25,member:!1},_t=e=>we("pv-save-status").textContent=e;function r0(e){let t=we("pv-status"),n=document.createElement("button");n.type="button",n.textContent="Refresh page",n.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",n),t.classList.add("pv-problem")}function Cd(){let e=gd.get(X.spec);we("pv-undo").disabled=!e?.canUndo(),we("pv-redo").disabled=!e?.canRedo()}var Zg;function yd(){clearTimeout(Zg),Zg=setTimeout(()=>Gg({base:X.spec,...Ie.id?{savedId:Ie.id}:{},name:we("pv-name").value,spec:On()}),400)}var fd=()=>{};function ol(){if(we("pv-back").textContent=Ie.id?"Back to saved":"Start over",we("pv-login").hidden=Ie.member,we("pv-save-tools").hidden=!Ie.member,!Ie.member)return;we("pv-save").textContent=Ie.id?"Save changes":"Save",we("pv-save-new").hidden=!Ie.id,we("pv-delete").hidden=!Ie.id;let e=we("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:Ie.list.length?`Your saved skins (${Ie.list.length} of ${Ie.max})`:"No saved skins yet"}),...Ie.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=Ie.id,e.disabled=!Ie.list.length}async function xd(){let e=await Dg();Ie.list=e.skins,Ie.max=e.max}async function Kg(e,t){_t("Opening\u2026");try{let n=await Hg(e);_t(`Opened ${n.name}.`);let o=wd(n.spec,n.notes);if(!o)return;Ie.id=n.id,Ie.spec=structuredClone(o),we("pv-name").value=n.name,history.replaceState(null,"",`?skin=${encodeURIComponent(n.id)}`),Qa(),wn().load(o,!0)}catch(n){_t(n.message)}ol(),t(),Jn()}async function Xg(e){let t=we("pv-name"),n=t.value.trim()||On().board.name;t.value=n;let o=On();_t("Saving\u2026");try{let s=await Vg(n,o,e?void 0:Ie.id||void 0);Ie.id=s.id,Ie.spec=structuredClone(o),history.replaceState(null,"",`?skin=${encodeURIComponent(s.id)}`),await xd(),Qa(),_t(`Saved ${s.name}.${ud(o)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(s){_t(s.message)}ol()}var Qn=null;function qg(){Qn&&ho.post({t:"find",hex:Qn.hex,kind:Qn.kind})}var i0;function ir(){X.selected=null,X.selectedRef=null}var a0=new Map;function l0(e){let[t,n,...o]=e.split("/"),s=o.join("/");return!t||!n||!s||!Je.includes(t)?null:{section:t,slot:n,id:s}}function Cv(e){let t=l0(e);if(!t)return[];let n=On().parts[t.section],o=mt.parts[n.part]?.card;if(o&&Ts(n.part)&&Ht.includes(t.slot)){let i=`${n.part}/${t.slot}`,l=On().layout?.canvases?.[i]??mt.canvases?.[i],a=l?.pieces.find(u=>u.id===t.id);if(!l||!a||typeof a.entry!="string")return[];let c=In(o,t.slot),d=new Set(Object.values(mt.parts[n.part].slots).filter(u=>u.template===c).flatMap(u=>u.kinds)),p=new Set(l.pieces.map(u=>u.id));return(Ho[a.entry]??[]).filter(u=>d.has(u)&&!p.has(u))}let s=fn(On(),mt).parts[n.part]?.slots[t.slot];if(!s)return[];let r=sn(On(),t.section,s,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(Ho[r.entry]??[]).filter(i=>s.kinds.includes(i))}var c0={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},Ev={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"},$v=new Set(["span","p","em","i"]);function d0(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[s,r]=t.split("/");return r==="wrapper"?Lv[s.split(".")[0]]??"Page":c0[r]??"Page"}let n=t.replace(/~\d+$/,""),o=a0.get(n)??mt.scope?.[n]?.kind;return o?Jt[o]??"Piece":"Piece"}var Lv={header:"Header",navigation:"Menu"};function Yg(e){let t=(e.text??"").replace(/\s+/g," ").trim(),n=t.length>28?`${t.slice(0,26)}\u2026`:t,o=!n&&$v.has(e.tag)?"shape":Ev[e.tag]??"box";return`${d0(e.a)}: ${o}${n?` "${n}"`:""}`}function p0(e){let t=s=>"#"+s.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),n=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(n)return{hex:t([n[1],n[2],n[3]].map(s=>Number(s)*255)),alpha:n[4]===void 0?1:Number(n[4])};let o=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return o?{hex:t([o[1],o[2],o[3]].map(Number)),alpha:o[4]===void 0?1:Number(o[4])}:null}var kd=e=>{let t=p0(e);return t&&t.alpha>0?t.hex:""};function Av(e){if(!Array.isArray(e))return"";let t=e.map(o=>p0(String(o))).filter(o=>!!o&&o.alpha>0);if(!t.length)return"";let n=t[t.length-1].hex;for(let o=t.length-2;o>=0;o--)n=Hn(n,t[o].hex,Math.min(1,t[o].alpha));return n}function Jg(e,t){let n=kd(String(e.fg??"")),o=Av(e.bg);return n&&o&&(t==="light"||t==="dark")?{theme:t,color:n,behind:o}:void 0}function Mv(e,t){let n=e[0],o=n.now??{},s=r=>typeof o[r]=="number"&&Number.isFinite(o[r])?o[r]:0;return{address:n.a,name:Yg(n),parents:e.slice(1).map(r=>({address:r.a,name:Yg(r),seen:Jg(r,n.theme)})),seen:Jg(n,n.theme),now:{size:s("size"),weight:s("weight"),spacing:s("spacing"),lineHeight:Math.round(s("lineHeight")*20)/20,padX:s("padX"),padY:s("padY"),radius:s("radius"),opacity:s("opacity"),color:kd(String(o.color??"")),background:kd(String(o.background??"")),width:s("width"),pic:o.pic===1,words:o.words!==0,guard:o.guard===1,framed:o.framed===1},phone:X.width==="phone",...t?{piece:t}:{}}}var Qg=0,Tv=0;function Ov(e,t){for(let n of["header","navigation"])Rv(e,t,n);sr(e,t,"postRow"),sr(e,t,"profile"),sr(e,t,"index"),sr(e,t,"topicList"),sr(e,t,"memberList"),sr(e,t,"boardStats")}function sr(e,t,n){let o=e.parts[n]?.part,s=o?mt.parts[o]:void 0;if(!o||!s?.card||!Ts(o))return;let r=Fn(e.layout?.canvases,o);for(let i of Ht){let l=`${o}/${i}`,a=r.some(m=>vo(m,i)),c=a?e.layout?.canvases?.[l]:mt.canvases?.[l];if(!c)continue;let d=In(s.card,i),p=Object.entries(s.slots).filter(([,m])=>m.template===d);for(let[m]of p)delete t[`${n}/${m}`];let u=c.pieces.filter(m=>!m.hidden),h=Object.fromEntries(u.map(m=>[m.id,Dt(m)]).filter(([,m])=>m!==0)),f=c.cols??(i==="mini"?Bp:Nt);t[`${n}/${i}`]={component:Bn(n,d),takes:[...new Set(p.flatMap(([,m])=>m.kinds).concat(d===s.card?s.openers??[]:[],u.filter(xe).map(m=>m.id)))],template:d,mode:"grid",axis:"row",part:o,cols:f,fine:!0,cells:u.map(m=>({id:m.id,cell:{c:m.frame.x+1,r:m.frame.y+1,w:m.frame.w,h:m.frame.h}})),sizes:Object.fromEntries(Object.keys(Jt).map(m=>[m,{w:Math.max(1,Math.min(f,n0[m]?.w??(m in wr?6:12))),h:3}])),...Object.keys(h).length?{layers:h}:{},pieceBlocks:Object.fromEntries(u.flatMap(m=>{let g=typeof m.entry=="string"?m.entry:m.entry.kind,w=m.block??p.map(([,y])=>y.blocks[g]).find(Boolean);return w?[[m.id,w]]:[]})),canvas:{...a?{}:{pre:!0},panels:u.filter(xe).map(m=>m.id)}}}}function Rv(e,t,n){let o=e.parts[n]?.part;if(!o||!Ci(n,o))return;let s=Pp(o),r=e.layout?.canvases?.[s]??mt.canvases?.[s],i=mt.parts[o];if(!r||!i)return;let l=Object.entries(i.slots).filter(([p,u])=>u.template==="wrapper"&&!/^box-/.test(p)&&!u.list);for(let[p]of l)delete t[`${n}/${p}`];let a=Object.entries(i.slots).filter(([,p])=>p.template==="wrapper"&&p.list),c=r.pieces.filter(p=>!p.hidden&&El(p,X.viewer)),d=Object.fromEntries(c.map(p=>[p.id,Dt(p)]).filter(([,p])=>p!==0));t[`${n}/main`]={component:Bn(n,"wrapper"),takes:[...new Set([...l,...a].flatMap(([,p])=>p.kinds).concat(i.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:o,cols:r.cols??Nt,fine:!0,cells:c.map(p=>({id:p.id,cell:{c:p.frame.x+1,r:p.frame.y+1,w:p.frame.w,h:p.frame.h}})),sizes:Object.fromEntries(Object.keys(Jt).map(p=>[p,Go[p]?{w:Go[p].w,h:Math.max(1,Math.round(Go[p].w*yr/Nt/Go[p].ratio/8))}:n0[p]??{w:p in wr?6:12,h:1}]).map(([p,u])=>[p,r.cols?{w:Math.max(1,Math.round(u.w*r.cols/Nt)),h:u.h}:u])),...Object.keys(d).length?{layers:d}:{},pieceBlocks:Object.fromEntries(c.flatMap(p=>{let u=typeof p.entry=="string"?p.entry:p.entry.kind,h=p.block??[...l,...a].map(([,f])=>f.blocks[u]).find(Boolean);return h?[[p.id,h]]:[]})),canvas:{...e.layout?.canvases?.[s]?{}:{pre:!0},panels:c.filter(xe).map(p=>p.id)}}}function _v(e,t,n=""){let o=vd;vd=null;let s={};for(let[,r]of jt(e,mt))for(let{section:i,slot:l,def:a,arrangement:c}of r){let d={component:Bn(i,a.template),takes:a.kinds,template:a.template,mode:c.grid?"grid":"flow",axis:a.axis,part:e.parts[i]?.part},p=Object.fromEntries(c.pieces.flatMap(h=>{let f=mn(a,h);return f?[[h.id,f]]:[]}));Object.keys(p).length&&(d.pieceBlocks=p),c.lined&&(d.lined=!0),c.grid?.fine&&(d.fine=!0);let u=c.grid||c.lined?c:Ar(c,a);if(u.grid){d.cols=u.grid.cols;let h=u.pieces.filter(g=>!g.hidden);d.cells=h.map(g=>({id:g.id,cell:g.cell}));let f=Object.fromEntries(h.filter(g=>g.layer).map(g=>[g.id,g.layer]));Object.keys(f).length&&(d.layers=f);let m=a.grid?.place??a.layout?.cells??{};d.sizes=Object.fromEntries(Object.entries(m).map(([g,w])=>[g,{w:w.w,h:w.h}]))}s[`${i}/${l}`]=d}return Ov(e,s),{gen:t,mode:X.width==="phone"||nl.matches?"pick":"edit",slots:s,scope:zv(),...mt.elements?{elements:Pv(n)}:{},page:ji(e,mt),nav:Ko(e,mt),names:{...Ei,...Jt},selected:X.selectedRef??(X.selected?{address:X.selected.address}:null),scroll:X.scroll,...o?{landed:o}:{}}}function Pv(e){let t={};for(let n of e.matchAll(/data-mw-el="([^"]+)"/g)){let o=n[1].replace(/~\d{1,2}@/,"@"),s=mt.elements?.[o];s&&(t[o]=s)}return t}var Iv=null;function zv(){return Iv??=Object.fromEntries(Object.entries(mt.scope??{}).map(([e,t])=>[e,_a(t)]))}var Sd={},sl=null;async function Jn(){let e=++Qg,t=we("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let n=On();Cd();let[o,s,r]=await Promise.all([Fo("base.json"),Fo(`pages/${X.page}.json`),Fo("blocks.json")]),i=Object.values(n.parts).map(g=>g.part),l={};await Promise.all(i.map(async g=>l[g]=await Fo(`parts/${g}.json`)));for(let g of Object.values(l))for(let w of Object.values(g.manifest.slots??{}))for(let[y,b]of Object.entries(w.blocks))b&&a0.set(b,y);if(e!==Qg)return;let a={};for(let g of Je){let w=l[n.parts[g].part];Object.assign(a,Af(Ma(w.manifest,n.layout?.page),_s(n,g),y=>w.blocks[y]?.fields??r[y]?.fields))}Mf(n.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(Sd)&&(Sd=a,sl?.());let c=n.tokens.themes,d=!!c.light,p=!!c.dark;X.theme==="dark"&&!p&&(X.theme="light"),X.theme==="light"&&!d&&(X.theme="dark");for(let g of document.querySelectorAll("[data-theme-pick]")){let w=g.dataset.themePick;g.hidden=w==="dark"?!p:!d}let u=X.extra?n.tokens.themes.extra?.[X.extra-1]:void 0;X.extra&&!u&&(X.extra=null);let h=Pf(n,{base:o,page:s,parts:l,blocks:r},X.page,{theme:u?u.base:X.theme,extra:u?X.extra:void 0,markPieces:!0,inspect:!0}).html,f=X.viewer==="member"?xv(h):h.replaceAll("<!--mw:me-->",""),m=++Tv;ho.show(Sg(Nf(Ff(f).html),_v(n,m,f),'"use strict";(()=>{var bn=Object.defineProperty;var xn=(t,e,n)=>e in t?bn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>xn(t,typeof e!="symbol"?e+"":e,n);var lt=["top","under","left","right","bottom"],ct=["header","navigation","crumbs"],dt=/^box:c([1-9]\\d?)$/;var te=t=>dt.test(t),De=t=>ct.includes(t)||te(t);var ut={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},yn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},ge=t=>te(t)?"Your box":yn[t];function pt(t,e){return te(t)?[...lt]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Be=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var wn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},So=Object.keys(wn);var Ge=24;var ne=400,B=8;var U=48,z=B;var be=1280;var ft=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var mt=4,ht=6,xe=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];var de=U;var gt=["top","c1","c2","c3","bottom","mini"];var We=8;var ze=t=>gt.includes(t);var Mn=5,kn="html[data-mw-edge],html[data-mw-edge] *{cursor:col-resize!important}";function vn(t){let e=[];for(let n of t.querySelectorAll("[data-mw-canvas]")){let o=/^(\\w+)\\/(c[123])$/.exec(n.getAttribute("data-mw-canvas")??"");if(!o)continue;let r=n.closest("[data-mw-zone-box]")??n;e.push({box:r,zone:o[2],section:o[1],r:r.getBoundingClientRect()})}e.sort((n,o)=>n.r.left-o.r.left);for(let n=1;n<e.length;n++)if(e[n].r.left<e[n-1].r.right-2)return[];return e}function bt(t,e,n){for(let o of t.querySelectorAll("[data-mw-card], [data-mw-canvas-pre][data-mw-canvas$=\'/c1\']")){let r=o.hasAttribute("data-mw-card")?o:o.parentElement;if(!r)continue;let i=vn(r);if(i.length<2)continue;let s=i[0].r.left,l=i[i.length-1].r.right-s;for(let a=0;a<i.length-1;a++){let d=i[a],m=i[a+1],h=(d.r.right+m.r.left)/2,g=Math.max(d.r.top,m.r.top),f=Math.max(d.r.bottom,m.r.bottom);if(Math.abs(e-h)<=Mn&&n>=g&&n<=f&&l>0)return{left:d,right:m,first:d.r.left,total:l,cols:Math.round((d.r.right-s)/l*de)-Math.round((d.r.left-s)/l*de)}}}return null}function xt(t,e,n){let o=t.defaultView,r=t.createElement("style");r.textContent=kn,t.head.append(r);let i=null,s=!1;o.addEventListener("pointermove",a=>{if(i){let m=i.total/de,h=Math.round((a.clientX-i.left.r.left)/m);i.now=Math.max(We,Math.min(i.span-We,h)),i.line.style.left=`${i.left.r.left+i.now*m-1}px`,a.preventDefault();return}(e()&&a.buttons===0?bt(t,a.clientX,a.clientY):null)?t.documentElement.setAttribute("data-mw-edge",""):t.documentElement.removeAttribute("data-mw-edge")},!0),o.addEventListener("pointerdown",a=>{if(a.button!==0||!e())return;let d=bt(t,a.clientX,a.clientY);if(!d)return;a.preventDefault(),a.stopImmediatePropagation();let m=d.total/de,h=Math.round((d.right.r.right-d.left.r.left)/m),g=t.createElement("mw-edge"),f=Math.min(d.left.r.top,d.right.r.top),y=Math.max(d.left.r.bottom,d.right.r.bottom);g.setAttribute("style",`position:fixed;z-index:2147483646;width:2px;background:#ff2e88;pointer-events:none;top:${f}px;height:${y-f}px;left:${d.left.r.right-1}px`),t.body.append(g),i={...d,span:h,line:g,now:d.cols},a.target?.setPointerCapture?.(a.pointerId)},!0);let l=(a,d)=>{if(!i)return;let m=i;i=null,m.line.remove(),t.documentElement.removeAttribute("data-mw-edge"),a.preventDefault(),a.stopImmediatePropagation(),s=!0,setTimeout(()=>s=!1,0),d&&m.now!==m.cols&&n({t:"colWidth",section:m.left.section,zone:m.left.zone,cols:m.now})};o.addEventListener("pointerup",a=>l(a,!0),!0),o.addEventListener("pointercancel",a=>l(a,!1),!0),o.addEventListener("click",a=>{s&&(s=!1,a.preventDefault(),a.stopImmediatePropagation())},!0)}var Fe="[data-mw-el],[data-mw-piece]";function F(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var An=t=>`${t.section}/${t.slot}/${t.id}`;function He(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(Fe)??null}function Z(t){let e=F(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function oe(t,e){let[n,o]="piece"in e?["data-mw-piece",An(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function D(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=D(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function ue(t,e){return e.find(n=>{let o=D(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function q(t){return t.parentElement?.closest(Fe)??null}var ye=t=>t.hasAttribute("data-mw-lock");function yt(t,e){let n=t.defaultView,o=i=>{let s=oe(t,i),l=e();if(l){let a=s.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return ue(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(Fe)].filter(l=>q(l)===i&&D(l)).map(Z):[]};return{parent:i=>{let s=o(i),l=s&&q(s);return l?Z(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!D(s)},locked:i=>{let s=o(i);return!s||ye(s)}}}var wt=10;function Q(t){let e=t?.getAttribute("data-mw-container");return e&&De(e)?e:null}function St(t){let e=t.getElementById("innerwrapper"),n=e&&D(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function Rn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function Cn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Xe=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function vt(t,e,n,o){if(!St(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=St(t),a=l&&Rn(l,i,s);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=Cn(l,a);if(!pt(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${ge(e)} can\'t go in ${ut[a]}`}},edit:null};let m=n.regions[a].filter(k=>k!==e).map(k=>({o:k,b:Xe(t,k)&&D(Xe(t,k))})),h=m.filter(k=>!!k.b),g=h.filter(k=>(k.b.top+k.b.bottom)/2<s).length,f=h[g]?.b,y=h[h.length-1]?.b,w=f?f.top:y?y.bottom:(d.top+d.bottom)/2,v=f??y??d,T={left:v.left,right:v.right,top:w-2,bottom:w+2},R=r===a&&h.length===m.length&&g===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:T},edit:R?null:{t:"region",container:e,region:a,index:g}}}}}function Tn(t,e,n,o,r){let i=a=>Math.round(a/wt)*wt,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function At(t,e,n,o){let r=Xe(t,e),i=r&&D(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=Tn(n,i,l,a,s),m=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},h=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:m,label:h},edit:{t:"size",container:e,size:d}}}}}function Rt(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Ct=/^[a-z][a-z0-9-]{0,31}$/,we=/^c\\d+$/;var Tt=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var _t=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,Lt=t=>t.startsWith("el:")&&_t.test(t.slice(3));var Pt=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var Ee=class extends Error{},ie=()=>{throw new Ee},Me=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:ie();var Ot=t=>typeof t=="number"&&Number.isFinite(t)?t:ie(),Pn=t=>typeof t=="boolean"?t:ie(),re=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:ie(),Se=(t,e)=>e.includes(t)?t:ie();function On(t){let e=Me(t);return{section:Se(e.section,Be),slot:re(e.slot,40,/^[\\w-]+$/)}}function $t(t){let e=Me(t),n=re(e.id,200);return!Ct.test(n)&&!we.test(n)&&!Tt.test(n)&&!Lt(n)&&ie(),{...On(e),id:n}}function $n(t){let e=Me(t);return e.piece!==void 0?{piece:$t(e.piece)}:{address:re(e.address,200,ft)}}var br=Math.max(Ge,U);function It(t,e){try{let n=Me(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:re(n.kind,40,/^[\\w-]+$/),own:Pn(n.own)};return n.piece!==void 0&&(o.piece=$t(n.piece)),n.block!==void 0&&(o.block=re(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:Se(n.phase,["move","up","cancel"]),x:Ot(n.x),y:Ot(n.y)};case"find":return{t:"find",gen:e,hex:re(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:Se(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:$n(n.ref)};case"step":return{t:"step",gen:e,key:Se(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof Ee)return null;throw n}}var In={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Nn=["wrapper","profile","memberlist_row","mini_profile","post_row"],W="Can\'t go here.";function Ke(t,e){if(t.fields&&!Nn.includes(e))return`${W} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${W} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?In[n]:void 0;return o?`${W} This piece shows ${o}.`:`${W} This spot does not take this piece.`}var ke=12,se=24,Bt=48,Dn={w:4,h:1},Ye=(t,e)=>t.section===e.section&&t.slot===e.slot,ve=t=>(t.right-t.left)*(t.bottom-t.top),Gt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Bn(t){let e={left:t.left-ke,top:t.top-ke,right:t.right+ke,bottom:t.bottom+ke};if(e.bottom-e.top<se){let n=(e.top+e.bottom)/2;e.top=n-se/2,e.bottom=n+se/2}if(e.right-e.left<se){let n=(e.left+e.right)/2;e.left=n-se/2,e.right=n+se/2}return e}var Wt=(t,e,n)=>{let o=!!n?.piece&&Ye(n.piece,t.slot),r=Bn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function pe(t,e,n){let o=e.el;if(o){if(!t.template)return`${W} This spot does not take this piece.`;if(!o.fits.includes(t.template))return Ke({fits:o.fits},t.template);if(o.from&&!Pt(o.from).includes(t.template))return`${W} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${W} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${W} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${W} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${W} This spot does not take this piece.`:r.fits.includes(t.template)?null:Ke(r,t.template)}function Gn(t,e,n,o){return!(!Wt(t,e,n)||pe(t,n,o)||n.self?.some(r=>Gt(t.rect,r)))}function zt(t,e,n,o){let r=t.filter(i=>Wt(i,e,n)&&!n.self?.some(s=>Gt(i.rect,s))).map(i=>({at:i,reason:pe(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||ve(i.at.rect)-ve(s.at.rect)),r[0]??null}function Ft(t,e,n,o){let r=t.filter(a=>Gn(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||ve(a.rect)-ve(d.rect));let i=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom,s=r[0];if(s.empty){let a=s,d=h=>h.left>a.rect.left+2&&h.top<=a.rect.top+2&&h.bottom>a.rect.top,m=r.find(h=>!h.empty&&h.depth>=a.depth&&i(h.base??h.rect)&&d(h.base??h.rect));m&&(s=m)}if(!s.empty&&!i(s.base??s.rect)&&t.some(a=>a!==s&&a.depth>=s.depth&&i(a.rect)&&pe(a,n,o)))return null;let l=s.mode==="grid"||s.xs?Hn(s,e,n):zn(s,e,n);return l.kind==="cell"&&s.fine&&(l.fine=s.fine),{target:l,at:s}}function Wn(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function zn(t,e,n){let o=n.piece&&Ye(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&Wn(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Nt(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Dt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var Fn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function Ve(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&Fn(o.cell,e)).map(o=>o.id)}function Hn(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&Ye(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,m=!l&&!!n.piece&&!!n.self?.[0]&&n.piece.section===t.slot.section&&ze(n.piece.slot)&&ze(t.slot.slot),h=o[0]?o[0][1]-o[0][0]:0,g=m&&h>0?{w:Math.max(1,Math.ceil((n.self[0].right-n.self[0].left-1)/h)),h:1}:null,f=l&&n.size?n.size:g??t.sizes?.[n.kind]??Dn,y=t.fineRows&&!l?{w:f.w,h:Math.max(1,Math.round(d/B))}:f,w=Math.max(1,Math.min(i,y.w)),v=Math.max(1,Math.min(s,y.h)),T=(O,N)=>l&&n.grab?n.grab:[Math.floor((O-1)/2),Math.floor((N-1)/2)],R=Nt(o,e.x),k=Nt(r,e.y),A=l?n.corner:void 0,$=(O,N)=>A?{c:Math.max(1,Math.min(i-O+1,Dt(o,A.x))),w:O,r:Math.max(1,Math.min(s-N+1,Dt(r,A.y))),h:N}:{c:Math.max(1,Math.min(i-O+1,R-Math.min(T(O,N)[0],O-1))),w:O,r:Math.max(1,Math.min(s-N+1,k-Math.min(T(O,N)[1],N-1))),h:N},I=$(w,v);if(!l&&!Ve(t,{c:R,w:1,r:k,h:1}).length){for(;w>1&&Ve(t,I=$(w,v)).length;)w--;for(;!t.fineRows&&v>1&&Ve(t,I=$(w,v)).length;)v--;I=$(w,v)}return{kind:"cell",slot:t.slot,cell:I}}var Xn=4;function fe(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function me(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var Ht=(t,e)=>t.section===e.section&&t.slot===e.slot;function Kn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!pe(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?zt(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],w=e.ys??[[e.rect.top,e.rect.bottom]],v={target:n,spots:s,box:me(y,w,n.cell)},T=o.piece&&Ht(o.piece,e.slot)?o.piece.id:void 0,R=e.cells?.length?e.cells.filter(A=>A.id!==T).map(A=>me(y,w,A.cell)):e.pieces.filter(A=>A.id!==T).map(A=>A.rect),k=Vn(v.box,e.rect,R);k.length&&(v.guides=k);{let A=w[0][0],$=w[Math.max(0,w.length-1-(e.spare??2))][1];v.grid=y.map(([I,O])=>({left:I,right:O,top:A,bottom:Math.max($,A+24)}))}return v}let l=o.piece&&Ht(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:s,box:e.rect};let d=3,m=a[n.index],h=a[n.index-1];if(e.axis==="column"){let y=m?m.rect.top-d:h.rect.bottom+d,w=(m??h).rect;return{target:n,spots:s,bar:{left:w.left,right:w.right,top:y-2,bottom:y+2}}}let g=(m??h).rect,f=m?g.left-d:g.right+d;return{target:n,spots:s,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var je=2;function Vn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],i=d=>[d.top,(d.top+d.bottom)/2,d.bottom],s=new Set,l=d=>{let m=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;s.has(m)||(s.add(m),o.push(d))};for(let d of n){for(let m of r(t))for(let h of r(d))Math.abs(m-h)<=je&&l({left:h-.5,right:h+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let m of i(t))for(let h of i(d))Math.abs(m-h)<=je&&l({top:h-.5,bottom:h+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let a=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-a)<=je&&l({left:a-.5,right:a+.5,top:e.top,bottom:e.bottom}),o}function Yn(t,e,n,o,r,i){let{c:s,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:a-s+1,h:d-l+1}}function jn(t,e,n,o,r){let i=t.c,s=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&s-i+1<o&&(e.includes("w")?i=Math.max(1,s-o+1):s=Math.min(n,i+o-1)),r&&(i=Math.min(i,r.c),l=Math.min(l,r.r),s=Math.max(s,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:i,r:l,w:s-i+1,h:a-l+1}}var Ae=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<Xn)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let a=i.size;a&&(a.c!==s.cell.c||a.r!==s.cell.r||a.w!==s.cell.w||a.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:a.c,r:a.r,w:a.w,h:a.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=jn(Yn(o.cell,o.edge,fe(o.xs,e),fe(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:me(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=Ft(this.scene,i,o.info,s);this.now=Kn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Un="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Xt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Un,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let d=l[a],m=o.getComputedStyle(d);if(m.display==="none"||m.visibility==="hidden")continue;let h=d.getBoundingClientRect();if(h.width<2||h.height<2)continue;let g=!1;n==="text"?g=m.color===i&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(m.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&m.getPropertyValue(`border-${f.toLowerCase()}-color`)===i):g=m.backgroundColor===i&&!s.some(f=>f.contains(d)),g&&s.push(d)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}function Kt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),i=0,s=0;for(let l=o.nextNode();l&&s<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++s>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let m=0;for(let h of r.getClientRects())m+=h.width;i=Math.max(i,m)}}return i}function Vt(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let i=r.getBoundingClientRect();if(!i.height)continue;let s=r.ownerDocument.createRange();s.selectNodeContents(r);let l=[...s.getClientRects()].reduce((h,g)=>g.height>0?Math.max(h,g.bottom):h,i.bottom),a=Math.ceil((l-i.top-mt)/z),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),m=d?Number(d[1]):Math.round(i.height/z);a>m&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function Yt(t){let e=null,n=[],o={dx:0,dy:0},r,i=a=>n.push({el:a,style:a.getAttribute("style")}),s=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,m){if(e!==a){clearTimeout(r),s(),e=a,i(a);let h=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=h.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=a.style;h.getComputedStyle(a).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:m},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(s,1500):s())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var jt="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Zn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Ut(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=Zn(i);l?e(l):n(jt,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(jt,o.target.getBoundingClientRect().bottom)},!0)}var Y="#c2185b",qn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${Y};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${Y};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${Y};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${Y};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Re=["n","ne","e","se","s","sw","w","nw"];function V(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Ce=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=qn;let o=(a,d,m,h="")=>{let g=e.createElement(a);return g.id=d,h&&(g.textContent=h),m.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of Re){let d=o("button",`h-${a}`,i);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,s[a]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(Zt(e,"forward")),this.tools.backward.append(Zt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,V(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of n.others){let A=a.createElement("div");V(A,k),this.ghosts.appendChild(A)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:m,backward:h}=this.tools;m.disabled=!!n.stack&&!n.stack.up,h.disabled=!!n.stack&&!n.stack.down,m.title=m.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",h.title=h.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let w=i.n.offsetWidth||24,v=e.right-e.left<40||e.bottom-e.top<40?w/2:0,T={w:e.left-v,c:(e.left+e.right)/2,e:e.right+v},R={n:e.top-v,c:(e.top+e.bottom)/2,s:e.bottom+v};for(let k of n.edges??Re){let A=k.includes("w")?T.w:k.includes("e")?T.e:T.c,$=k.includes("n")?R.n:k.includes("s")?R.s:R.c,I=i[k];I.style.display="flex",I.style.left=`${A-w/2}px`,I.style.top=`${$-w/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,V(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");V(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",V(r,o),this.grid.appendChild(r)}e.bar&&V(this.bar,e.bar),e.box&&V(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(V(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function Zt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,a)=>{let d=t.createElementNS(n,"rect");for(let[m,h]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":Y}))d.setAttribute(m,String(h));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var Qn=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}[data-mw-card] [data-mw-canvas]{outline:1px dashed rgba(255,46,136,.28);outline-offset:-1px}\';function Jn(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function eo(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=Jn(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Te=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function to(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ue(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:to(t)+(o?` in ${o}`:"")}function qt(t,e){let n=t.document,o=[];for(let l=Te(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:eo(t,l)}),!(o.length>12));l=Te(l.parentElement));if(!o.length)return o;let r=Te(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function Qt(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=Qn,t.head.append(i);let s=null,l=(a,d,m)=>{if(a===n.host){n.showTag(null);return}let h=o()?null:Te(a);h!==s&&(s?.removeAttribute("data-mw-hover"),s=h,s?.setAttribute("data-mw-hover","")),n.showTag(h?Ue(h,e.names):null,d,m)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function Jt(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ze={w:160,wMax:480},tn=40,ae=12;function qe(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((i-r)/B));if(a+ae>ne)return;for(let m=0;m<a;m++)s.push([r+m*B,r+(m+1)*B]);let d=(t.cells??[]).map(({id:m,cell:h})=>{let g=o[Math.min(o.length,h.r)-1]??t.ys[0],f=o[Math.min(o.length,h.r+h.h-1)-1]??g,y=Math.max(1,Math.min(a,Math.round((g[0]-r)/B)+1)),w=Math.max(1,Math.min(ne-y+1,Math.round((f[1]-g[0])/B)));return{id:m,cell:{...h,r:y,h:w}}});t.cells=d,t.fine={rows:a,cells:d}}let l=s[s.length-1][1];for(let a=0;a<ae;a++)s.push([l+a*B,l+(a+1)*B]);t.ys=s,t.spare=ae,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+ae*B)}}var X="data-mw-piece";function J(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var no=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function _e(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(X)&&e++;return e}function oo(t){let[e,n]=t.split("/");return{section:e,slot:n}}function nn(t,e){let n=[];for(let o of t){let r=o.getAttribute(X);if(!r||!r.startsWith(e+"/"))continue;let i=J(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Le(t,e,n,o,r){return{slot:oo(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function en(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let d=[l,l+a];return l+=a+o,d})}function Qe(t,e,n,o){let r=J(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=T=>parseFloat(T)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),m=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),h=s(i.columnGap),g=s(i.rowGap),f=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),y=en(i.gridTemplateColumns,l,d,h,n.cols??12),w=en(i.gridTemplateRows,a,m,g,f);for(let T=0;T<2;T++){let R=w[w.length-1][1];w.push([R+g,R+g+tn])}let v=Le(e,n,o,{...r,bottom:Math.max(r.bottom,w[w.length-1][1])},_e(t));return v.base=r,v.pieces=nn([...t.children],e).map(({id:T,rect:R})=>({id:T,rect:R})),v.xs=y,v.ys=w,v.cells=n.cells??[],qe(v,n,2),v}function Pe(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function ro(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=Pe(t.rect.left,t.rect.right,e.cols,8),t.ys=io(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+tn])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,qe(t,e,2)}function io(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(m=>m.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=Pe(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let a=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],a+1),m=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);m<=d&&(m=d+8),s.push([d,m])}return s}function so(t,e,n,o){let r=J(t);if(!r)return null;let i=t.hasAttribute("data-mw-canvas-pre"),s=t.ownerDocument.defaultView.getComputedStyle(t),l=T=>parseFloat(T)||0,a=r.left,d=r.right,m=r.top;if(i){a+=l(s.paddingLeft)+l(s.borderLeftWidth),d-=l(s.paddingRight)+l(s.borderRightWidth),m+=l(s.paddingTop)+l(s.borderTopWidth);let T=d-a;T>be&&(a+=(T-be)/2,d=a+be)}let h=n.cols??U,g=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-m)/z)),y=(d-a)/h,w=Le(e,n,o,{left:a,top:m,right:d,bottom:m+f*z},_e(t));w.base={...w.rect};let v=()=>[...t.matches(`[${X}^="${e}/"]`)?[t]:[],...t.querySelectorAll(`[${X}^="${e}/"]`)];if(w.pieces=v().flatMap(T=>{let R=J(T);return R?[{id:T.getAttribute(X).slice(e.length+1),rect:R}]:[]}),w.xs=Array.from({length:h},(T,R)=>[a+R*y,a+(R+1)*y]),w.ys=Array.from({length:f+ae},(T,R)=>[m+R*z,m+(R+1)*z]),w.spare=ae,w.fineRows=!0,w.cells=n.cells??[],i){let T=new Map(v().map(k=>[k.getAttribute(X).slice(e.length+1),k.getAttribute("data-mw-kind")??""])),R=w.pieces.map(({id:k,rect:A})=>{let $=xe.includes(T.get(k)??""),I=Math.max(1,Math.min(h,$?Math.ceil((A.right-A.left+ht)/y):Math.round((A.right-A.left)/y))),O=Math.max(1,Math.round((A.left-a)/y)+1),N=Math.min(O,Math.max(1,h-Math.round((A.right-A.left)/y)+1)),G=Math.max(1,Math.min(I,h-N+1)),K=Math.max(1,Math.round((A.top-m)/z)+1),ee=(A.bottom-A.top)/z;return{id:k,cell:{c:N,w:G,r:K,h:Math.max(1,$?Math.ceil(ee-.05):Math.round(ee))}}});for(let k of v()){let A=k===t?null:k.parentElement?.closest(`[${X}^="${e}/"]`),$=R.find(O=>O.id===k.getAttribute(X).slice(e.length+1)),I=A&&R.find(O=>O.id===A.getAttribute(X).slice(e.length+1));$&&I&&($.cell=ao($.cell,I.cell))}w.cells=[...R,...w.cells.filter(k=>!R.some(A=>A.id===k.id))],w.fine={rows:f,cells:R}}return w.rect={...w.rect,bottom:w.ys[w.ys.length-1][1]},w}function ao(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function Je(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let i=r.getAttribute("data-mw-canvas"),s=e.slots[i],l=s?.canvas&&so(r,i,s,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&a.push(g);let d=nn(a,l),m=no(d.map(g=>g.rect));if(!m)continue;let h=Le(l,s,e,m,_e(r));h.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),ro(h,s),n.push(h)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Qe(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:Ze.w,m=Math.max(Ze.w,Math.min(Ze.wMax,d)),h=Le(i,s,e,{left:l.left,top:l.top,right:l.left+m,bottom:l.top+Bt},_e(r));if(s.mode==="flow"&&!s.lined&&s.cols){h.xs=Pe(h.rect.left,h.rect.right,s.cols,8),h.ys=[[h.rect.top,h.rect.bottom]],h.cells=[];let g=h.rect;qe(h,s,0),h.rect=g}h.empty=!0,n.push(h)}return lo(n.filter(r=>r.empty)),n}function lo(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=Pe(l.rect.left,l.rect.right,l.xs.length,8))})}}var on=["data-mw-piece","data-mw-el"];function co(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function uo(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function po(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!on.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||co(e,r))continue;let i=on.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${uo(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function fo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function rn(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=fo(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function sn(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(po(t)),100)},!0)}var he=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Oe=(t,e)=>he(t)===he(e);function an(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function ln(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>Oe(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function et(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:an(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?an(n,n.parent(o)):null};case"tab":return{selected:ln(n,o,1)};case"shiftTab":return{selected:ln(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var tt=-2,mo=1500,ho=4;function go(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),i=n.mode==="edit",s=new Ce(o),l=!1,a=Yt(o),d=new Ae({scene:()=>a.without(()=>Je(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(G(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),ee())}}),m=()=>d.state==="dragging";d.listen(t),Jt(o,c=>r({t:"key",...c})),Ut(o,c=>r({t:"go",page:c}),(c,u)=>s.note(c,u));let h=Qt(o,n,s,m);i&&xt(o,()=>!m(),c=>r(c));let g=null,f=null,y=null,w=yt(o,()=>f),v=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,R=c=>Ue(c,n.names),k=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],A=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&k(u)?.movable?u:null},$=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&k(u)?.movable===!1},I=(c,u)=>{let p=k(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},O=c=>{let u=A(c);if(!u)return null;let p=F(v(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=J(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...S?{self:[S]}:{}}}},N=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=qt(t,f);if(!u.length)return;let p=F(v(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function G(c,u=!0){let p=c?Z(c):null,b=!Oe(p,g)||c!==f;g=p,f=c,s.toggleMenu(!1),ee(),u&&b&&N()}function K(c){let u=et({selected:g},c,w).selected;if(!u)return G(null);let p=oe(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;G(b??ue(t,p))}function ee(){if(m())return;let c=f&&f.isConnected?D(f):null;if(!f||!c){s.showSelection(null);return}let u=Q(f);if(u){let C=i&&!!n.page;s.showSelection(c,{name:ge(u).replace(/^The /,""),chain:[],move:C,remove:C&&te(u),addBox:C,handles:C,edges:["e","w","s"],sizing:C,layers:!1,copy:!1,others:[],ref:he(g)});return}let p=v(f),b=p===f,S=b?null:A(f),x=!b&&$(f),M=oe(o,Z(f)).filter(C=>C!==f).map(D).filter(C=>!!C),E=[];for(let C=q(f);C&&E.length<12;C=q(C))!ye(C)&&D(C)&&E.push(R(C));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!S&&_.push(`Moves the ${R(p)}`),M.length&&_.push(`Changes every one (${M.length+1})`),s.showSelection(c,{name:R(f),chain:E,move:i&&!x&&(S?!!O(f):!!p&&!!$e(p,c.left,c.top)),remove:i&&!x&&(!!S||!!p),handles:i&&b&&!!ot(p,"se"),layers:i&&!S&&!!p&&(!!T(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:cn(p)}:{},copy:i&&!S&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:M,ref:he(g)})}let cn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=E=>["plate","namepanel","blocks"].includes(E.getAttribute("data-mw-kind")??""),S=E=>parseInt(t.getComputedStyle(E).zIndex,10)||0,x=c.getBoundingClientRect(),M=E=>p.hasAttribute("data-mw-canvas")?E.closest("[data-mw-canvas]")===p:E.parentElement===p;for(let E of p.querySelectorAll("[data-mw-piece]")){if(E===c||!M(E)||E.contains(c)||c.contains(E)||b(E)!==b(c))continue;let _=E.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let C=!!(c.compareDocumentPosition(E)&Node.DOCUMENT_POSITION_FOLLOWING);S(E)>S(c)||S(E)===S(c)&&C?u.up=!0:u.down=!0}return u},nt=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=T(c);return S?Qe(S,b,p,n):Je(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(M=>M.id===u.id))??null},$e=(c,u,p)=>{let b=F(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,M=J(c),E={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!we.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...M?{self:[M]}:{}}};b.id.startsWith("el:")&&k(b.id.slice(3))&&(E.info.el=I(b.id.slice(3),S.template));let _=S.cells?.some(P=>P.id===b.id)?nt(c,b,S):null,C=_?.cells?.find(P=>P.id===b.id)?.cell;return C&&_?.xs&&_.ys&&(E.info.size={w:C.w,h:C.h},E.info.cells=me(_.xs,_.ys,C),E.info.grab=[Math.max(0,Math.min(C.w-1,fe(_.xs,u)-C.c)),Math.max(0,Math.min(C.h-1,fe(_.ys,p)-C.r))]),E},ot=(c,u)=>{let p=F(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(E=>E.id===p.id)?nt(c,p,b):null,x=S?.cells?.find(E=>E.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let M={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(M,dn(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),M},dn=(c,u,p,b,S,x)=>{let M={},E=S.length?S[0][1]-S[0][0]:0,_=Kt(c);if(E>0&&_>0&&(M.least=Math.max(1,Math.ceil(_/E))),x){let C=b.filter(P=>P.id!==u&&P.cell.c>=p.c&&P.cell.r>=p.r&&P.cell.c+P.cell.w<=p.c+p.w&&P.cell.r+P.cell.h<=p.r+p.h).map(P=>P.cell);if(C.length){let P=Math.min(...C.map(H=>H.c)),ce=Math.min(...C.map(H=>H.r));M.hold={c:P,r:ce,w:Math.max(...C.map(H=>H.c+H.w))-P,h:Math.max(...C.map(H=>H.r+H.h))-ce}}}return M},rt=(c,u)=>{let p=Q(f);return!!p&&!!n.page&&j(u,vt(o,p,n.page,n.nav??"bar"),c)},j=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},it=()=>{if($(f))return;let c=Q(f);if(c){i&&te(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=A(f);if(i&&u&&v(f)!==f){r({t:"hideEl",el:u}),G(null,!1);return}let p=F(v(f)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),G(null,!1))};if(i){let{move:c,trash:u,handles:p}=s.tools;c.addEventListener("pointerdown",x=>{let M=v(f);x.button===0&&($(f)||rt(c,x)||(f&&A(f)?j(x,O(f),c):M&&j(x,$e(M,x.clientX,x.clientY),c)))});for(let x of Re)p[x].addEventListener("pointerdown",M=>{let E=v(f),_=Q(f);M.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?j(M,At(o,_,x,n.page),p[x]):M.button===0&&E&&E===f&&j(M,ot(E,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",M=>d.lost(M.pointerId));u.addEventListener("click",()=>it());let b=x=>{let M=Q(f);M&&n.page&&r({t:"page",edit:Rt(n.page,M,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=Q(f),M=n.page,E=x&&M&&Object.keys(M.regions).find(_=>M.regions[_].includes(x));E&&r({t:"page",edit:{t:"addBox",region:E,index:M.regions[E].indexOf(x)+1}})});let S=x=>{let M=F(v(f)?.getAttribute("data-mw-piece")??null);M&&r({t:"layer",piece:M,to:x})};s.tools.copy.addEventListener("click",()=>st()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let M=He(x.target);if(!M)return;let E=f&&(f===M||f.contains(M));if(E&&$(f))return;if(f===M&&rt(null,x)){y=null;return}if(E&&A(f)){y=null,j(x,O(f),null);return}let _=E?v(f):null,C=_??v(M);C&&(y=_?null:C,j(x,$e(C,x.clientX,x.clientY),null)||(y=null))},!0)}let Ie={x:0,y:0};o.addEventListener("pointerdown",c=>Ie={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===s.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-Ie.x,c.clientY-Ie.y)>ho)return;let u=He(c.target);if(!u)return K({t:"background"});let p=et({selected:g},{t:"click",target:Z(u)},w).selected,b=u;for(;b&&p&&!Oe(Z(b),p);)b=q(b);G(p?b:null)},!0);let{name:un,parent:pn,settings:fn,menu:mn}=s.tools;un.addEventListener("click",()=>s.toggleMenu()),pn.addEventListener("click",()=>K({t:"escape"})),fn.addEventListener("click",()=>N(!0)),mn.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=q(p),p&&!ye(p)&&D(p)&&b++;p&&G(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)K({t:"escape"});else if(u==="Tab"&&g)K({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)K({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&i)it();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&i)st();else if(u.startsWith("Arrow")&&g&&i)hn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function st(){let c=F(v(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function hn(c,u){let p=v(f),b=F(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find(P=>P.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let M=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,E=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let P=x.w+M,ce=x.h+E;P>=1&&ce>=1&&x.c+P-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:P,h:ce});return}let _=x.c+M,C=x.r+E;_<1||C<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:C}}})}let Ne=0,at=()=>{Ne||(Ne=t.requestAnimationFrame(()=>{Ne=0,d.state==="idle"&&ee()}))};t.addEventListener("scroll",at,!0),t.addEventListener("resize",at),o.addEventListener("pointermove",c=>h.hover(c.target,c.clientX,c.clientY),!0);let le=null,gn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=It(c.data,n.gen);if(u){if(u.t==="select")G(u.ref?ue(t,oe(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")K({t:"escape"});else if(u.t==="find")r({t:"found",count:Xt(o,u.hex,u.kind)});else if(u.t==="armAdd")le=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")le=null,d.cancel();else if(d.state==="idle"&&le&&u.phase==="move"){let p=gn(le);p&&d.press(tt,u.x,u.y,p,!0)}else u.phase==="move"?d.move(tt,u.x,u.y):(le=null,d.release(tt,u.x,u.y))}}),sn(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,mo))])).then(()=>{if(rn(o,n.scroll),n.selected){let c=ue(t,oe(o,n.selected));c&&D(c)?G(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>bo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),i)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Vt(c,u,xe);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function bo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}go(window);})();\n'),m),tl(),t.textContent=""}catch(n){console.error(n),r0("The preview didn't load. Please refresh the page and try again.")}o0?.draw();for(let n of document.querySelectorAll("[data-page]"))n.setAttribute("aria-pressed",String(n.dataset.page===X.page));for(let n of document.querySelectorAll("[data-theme-pick]"))n.setAttribute("aria-pressed",String(!X.extra&&n.dataset.themePick===X.theme));for(let n of document.querySelectorAll("[data-viewer]"))n.setAttribute("aria-pressed",String(n.dataset.viewer===X.viewer));for(let n of document.querySelectorAll("[data-width]"))n.setAttribute("aria-pressed",String(n.dataset.width===X.width))}var e0={desktop:1280,tablet:768,phone:375};function tl(){let e=we("pv-fit"),t=we("pv-zoom"),n=e.parentElement,o=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),s=Math.max(200,n.clientWidth-o),r=X.width==="desktop"?Math.max(s,e0.desktop):e0[X.width],i=s<r,l=i&&!X.zoom?s/r:1,a=Math.round(innerHeight*(nl.matches?.42:.8));for(let c of ho.all())c.style.width=`${r}px`,c.style.height=`${Math.round(a/l)}px`,c.style.transform=l<1?`scale(${l})`:"";e.style.width=`${Math.min(s,r*l)}px`,e.style.height=`${a}px`,e.classList.toggle("pv-zoomed",i&&X.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(X.zoom)),t.textContent=X.zoom?"Fit to screen":"Zoom in"}var t0,Fv=()=>{clearTimeout(t0),t0=setTimeout(()=>{Jn()},180)};async function Nv(){let[e,t,n,o]=await Promise.all([Fo("specs.json"),Fo("parts.json"),Fo("fonts.json"),Fo("library.json")]);mt=o,rr=e,ho=new Ya(we("pv-fit"),we("pv-frame"),Sv,qg);let s=we("pv-spec");for(let b of e)s.append(Object.assign(document.createElement("option"),{value:b.id,textContent:b.name}));e.length===1&&(s.hidden=!0,s.previousElementSibling?.removeAttribute("for"),Object.assign(we("pv-base"),{hidden:!1,textContent:e[0].name})),X.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(X.theme="dark");let r=kg(we("pv-tune"),{parts:t,lib:mt,dispatch(b){Qn=null;let v=wn().dispatch(b);return v.ok&&v.notes.length&&_t(v.notes.join(". ")+"."),v},fonts:n.groups,spec:On,theme:()=>{let b=On().tokens.themes;return b[X.theme]||(X.theme=b.light?"light":"dark"),X.theme},extra:()=>X.extra,viewExtra(b){X.extra=b,r.redraw(),Jn()},change(b,v){Qn=null,wn().look("panel",b),v?r.redraw():r.refresh(),Fv()},fieldRoles:()=>Sd,picked:()=>X.selected,splitParts:b=>Cv(b).map(v=>Jt[v]),splitPiece:b=>{let v=l0(b);if(!v)return;ir();let k=wn().dispatch({t:"split",piece:v});k.ok||(_t(k.reason),r.redraw())},selectPiece(b){ho.post({t:"select",ref:{piece:b}})},pick(b){if(!b){ir(),ho.post({t:"select",ref:null}),r.redraw();return}let v=X.selected;if(v?.address===b){r.redraw();return}let k=v?v.parents.findIndex(C=>C.address===b):-1;v&&k>=0?X.selected={address:b,name:v.parents[k].name,parents:v.parents.slice(k+1),now:{...v.now,padX:0,padY:0,radius:0,color:"",background:""},seen:v.parents[k].seen,phone:v.phone}:X.selected={address:b,name:d0(b),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:X.width==="phone"},X.selectedRef={address:b},ho.post({t:"select",ref:{address:b}}),r.redraw()},showColor(b,v){Qn={hex:b,kind:v,pages:["index","topic","profile","forum","members"].filter(k=>k!==X.page)},qg()},showPage(b){X.page!==b&&(X.page=b,X.scroll=null,Jn())},reset(){fd()}});sl=()=>r.redraw(),o0=new Ja(we("pv-add"),we("pv-drawer"),{spec:On,lib:()=>mt,page:()=>X.page,phone:()=>X.width==="phone"||nl.matches,stage:()=>ho,componentName:(b,v)=>b==="wrapper"?"Header and menu":c0[b.split(":")[1]??""]??od[v],arm:(b,v,k)=>zo=b?{entry:b,...v?{block:v}:{},...k?{settings:k}:{}}:null}),fd=()=>{let b=Ie.spec??(rr.find(v=>v.id===X.spec)??rr[0]).spec;wn().load(b),Qa()},we("pv-back").addEventListener("click",()=>fd()),addEventListener("keydown",b=>{b.key==="Escape"&&X.selected&&!b.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&ho.post({t:"step",key:"Escape"})});let i=()=>r.redraw();Ie.member=await Bg();let l=new URLSearchParams(location.search).get("skin"),a=Ug();if(Ie.member){await xd().catch(()=>{});let b=l??a?.savedId;if(b&&Ie.list.some(v=>v.id===b)){await Kg(b,i);let v=a&&a.savedId===b?wd(a.spec):null;a&&v&&(wn().load(v),we("pv-name").value=a.name,_t("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!Ie.id&&a&&!a.savedId&&rr.some(b=>b.id===a.base)?wd(a.spec):null;a&&c&&(X.spec=a.base,s.value=a.base,wn().load(c,!0),we("pv-name").value=a.name,_t(Ie.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),ol(),we("pv-name").addEventListener("input",yd),we("pv-save").addEventListener("click",()=>{Xg(!1)}),we("pv-save-new").addEventListener("click",()=>{Xg(!0)}),we("pv-saved").addEventListener("change",b=>{let v=b.target.value;v&&Kg(v,i)}),we("pv-delete").addEventListener("click",async()=>{let b=we("pv-name").value||"this skin";if(!(!Ie.id||!confirm(`Delete ${b}? This can't be undone.`))){try{await jg(Ie.id),Ie.id="",Ie.spec=null,history.replaceState(null,"",location.pathname),await xd(),yd(),_t(`Deleted ${b}. What's on screen stays until you leave or press Undo all changes.`)}catch(v){_t(v.message)}ol()}}),we("pv-zoom").addEventListener("click",()=>{X.zoom=!X.zoom,tl()}),new ResizeObserver(()=>tl()).observe(we("pv-fit").parentElement);let d=()=>tl();nl.addEventListener("change",d),d();let p="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(p)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=we("pv-a11y-btn"),f=we("pv-a11y-menu");for(let b of f.querySelectorAll("input[data-a11y]")){let v=b.dataset.a11y;b.checked=!!u[v],document.body.classList.toggle(`pv-${v}`,b.checked),b.addEventListener("change",()=>{u[v]=b.checked,document.body.classList.toggle(`pv-${v}`,b.checked);try{localStorage.setItem(p,JSON.stringify(u))}catch{}})}let m=b=>{f.hidden=!b,h.setAttribute("aria-expanded",String(b))};h.addEventListener("click",()=>{m(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",b=>{b.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",b=>{!f.hidden&&!b.target.closest?.(".pv-a11y")&&m(!1)});let g="musewith-preview-tips";try{we("pv-tips").hidden=localStorage.getItem(g)==="seen"}catch{we("pv-tips").hidden=!1}we("pv-tips-ok").addEventListener("click",()=>{we("pv-tips").hidden=!0;try{localStorage.setItem(g,"seen")}catch{}});let w=b=>b?wn().undo():wn().redo();we("pv-undo").addEventListener("click",()=>w(!0)),we("pv-redo").addEventListener("click",()=>w(!1));let y=b=>{if(!(b.ctrlKey||b.metaKey))return!1;let v=b.key.toLowerCase();if(v==="z")w(!b.shiftKey);else if(v==="y")w(!1);else return!1;return!0};addEventListener("keydown",b=>{let v=b.target;v&&(v.closest("input, textarea, [contenteditable]")||v.tagName==="WA-INPUT")||y(b)&&b.preventDefault()}),s0=y,Cd(),i0=()=>{if(r.redraw(),we("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let b=document.querySelector(".tune-inspect h3");b&&(b.tabIndex=-1,b.focus())}},s.addEventListener("change",()=>{X.spec=s.value,X.scroll=null,r.redraw(),Jn()}),document.addEventListener("click",b=>{let v=b.target.closest(".pv-tools button, .pv-framebar button");if(v){if(v.dataset.page)X.page=v.dataset.page,X.scroll=null;else if(v.dataset.themePick)X.theme=v.dataset.themePick,X.extra=null;else if(v.dataset.viewer)X.viewer=v.dataset.viewer;else if(v.dataset.width)X.width=v.dataset.width,X.zoom=!1;else return;r.redraw(),Jn()}}),await Jn(),r.redraw()}Nv().catch(e=>{console.error(e),r0("The builder didn't load. Please refresh the page and try again.")});})();
