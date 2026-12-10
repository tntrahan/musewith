"use strict";(()=>{var un=["top","under","left","right","bottom"],fr=["header","navigation","crumbs"],ul=/^box:c([1-9]\d?)$/;var gr=e=>ul.test(e),hl=e=>fr.includes(e)||gr(e),fo=e=>`box-${e.slice(4)}`,dl=e=>`mw-c-${e.replace(":","-")}`;var Od=e=>e&&"side"in e?"side":"bar",ks={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},pl={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},mr=e=>gr(e)?"Your box":pl[e],Bo=e=>e?un.flatMap(t=>e.regions[t].filter(gr)):[];function _d(e){let t=new Set(Bo(e));if(t.size>=8)return null;for(let n=1;;n++)if(!t.has(`box:c${n}`))return`box:c${n}`}function ml(e,t){return gr(e)?[...un]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function gi(e,t){let n={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(n.top=["header"],n[t.side==="right"?"right":"left"]=["navigation"]):n.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:n}}function br(e,t){let n=[];for(let r of fr){let i=un.filter(a=>e.regions[a].includes(r));i.length!==1?n.push(`${pl[r]} must sit in exactly one region`):ml(r,t).includes(i[0])||n.push(`${pl[r]} can't go in ${ks[i[0]]}`)}let o=un.flatMap(r=>e.regions[r]);for(let r of o)hl(r)||n.push(`There is no container "${r}"`);let s=o.filter(gr);new Set(s).size!==s.length&&n.push("A box shows twice"),s.length>8&&n.push("At most 8 boxes");for(let r of un)new Set(e.regions[r]).size!==e.regions[r].length&&n.push(`A container shows twice in ${ks[r]}`);for(let[r,i]of Object.entries(e.sizes??{}))o.includes(r)||n.push(`Sizes for "${r}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&n.push(`${mr(r)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&n.push(`${mr(r)}: height runs 0 to 800 px`);for(let r of["left","right"]){let i=e.sideWidth?.[r];i!==void 0&&(i<140||i>480)&&n.push(`The ${r} side runs 140 to 480 px wide`)}return n}function Rd(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),Bo(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[n,o]of Object.entries(e.sizes??{})){let s=[];o.width==="full"?s.push("width: 100%","max-width: none"):o.width&&s.push("width: 100%",`max-width: min(100%, ${o.width.px}px)`,"box-sizing: border-box"),o.align&&s.push(`margin-left: ${o.align==="start"?"0":"auto"}`,`margin-right: ${o.align==="end"?"0":"auto"}`),o.minHeight&&s.push(`min-height: ${o.minHeight}px`),s.length&&t.push(`.${dl(n)} { ${s.map(r=>`${r} !important`).join("; ")}; }`)}for(let n of["left","right"]){let o=e.sideWidth?.[n];o&&t.push(`@media (min-width: 601px) { .mwz-${n} { width: ${o}px; } .mw-navigation-side-${n} { --sidebar-width: ${o}px; --rail-width: ${o}px; } }`)}return t.join(`
`)}function wr(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(n,o,s="")=>/\sclass=(["'])/.test(s)?`<${o}${s.replace(/\sclass=(["'])/,(r,i)=>` class=${i}${dl(t)} `)}>`:`<${o} class="${dl(t)}"${s}>`)}function Pd(e){return Bo(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${fo(t)}}}</div><!--/mw-box-->`).join("")}var Id=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,bi={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var Je=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],zd={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Nd={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Fd={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},wi=["topLeft","topRight","bottomRight","bottomLeft"],Bd={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Dd=120,Hd=["boxed","wide","full"],jd={boxed:"Boxed",wide:"Wide",full:"Full screen"},fl={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},Vd=["jcink","larger","largest"],Wd={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},Ud={larger:12,largest:14},Zd={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},Gd={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},Xd={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},qd={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Kd={top:"Top",center:"Center",bottom:"Bottom"};var Yd={both:"Icons and words",icons:"Icons only"},Jd={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},gl=[14,32];var bl=3,Qd=24;function ep(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Do={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},vi=Object.keys(Do),wl={words:"Words",emoji:"Emoji",both:"Emoji and words"},tp=30;function yi(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var Jt={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",shapecustom:"Your own shape",ornline:"Ornament line",orncenter:"Ornament centerpiece",ornmark:"Ornament mark",orncorner:"Ornament corner",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Ho={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},vr={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line",shapecustom:"sh-custom"},jo={ornline:"orn-line",orncenter:"orn-center",ornmark:"orn-mark",orncorner:"orn-corner"},go=["botanical","celestial","deco","minimal"],xi={botanical:"Botanical",celestial:"Celestial",deco:"Art Deco",minimal:"Minimal line"},ki=999999,np={divider:"hd-divider"},vn=["fact","link","text"],op={pill:"Pill",box:"Box",line:"Plain line"},sp={pill:"Pill",button:"Button",text:"Plain text link"},S0=40,rp=999;function Ss(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var Si=400;function Cs(e){return e.trim().length>0&&e.length<=Si&&!/[<>]/.test(e)}function yn(e){return e.trim().length>0&&e.length<=S0&&!/[<>]/.test(e)}var Ft=24,ip=5;var ap=["blur","field","image","color","gradient","group"],lp={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},cp={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},dp={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},pp=["image","color","gradient"],eo=24,hn=10,up=99,Ze=400,vl=8,Es=64,C0=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed","navigation.sidebar","navigation.rail"],Ci=(e,t)=>e==="header"||e==="navigation"&&C0.includes(t),Ei={post:"Post text and signature",miniprofile:"Mini profile",boardmenu:"Board menu",moremenu:"More menu",tabs:"Tabs",closebutton:"Close button",guestbuttons:"Guest buttons",switchspot:"Account switcher",statsspot:"Stats"},Bt=48,bo=vl,yr=Ze,$s=60,xr=1280;var E0=280,hp=e=>e===Bt?xr:E0,mp=-1,fp=6,$i=400,xn=["start","center","end"];var yl=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var Ls={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},gp={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},bp={left:"Left",center:"Center",right:"Right",justify:"Both edges"},xl={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},wp={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},vp=4,yp={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},xp={bottom:"Bottom",top:"Top",both:"Top and bottom"},kl=[4,48],kp={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var kr=[12,120],Sp={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},to=[24,1200],Cp={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Sl=80,Ep=20,$p=4,Lp=3,Ap=80,Sr=2e3,Mp={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Tp={none:"Once",both:"Tiled",x:"Across",y:"Down"},Op={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function Cl(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var El=200;var Vo={cols:12,gapX:8,gapY:6,place:{}};function Ai(e){return e.fine?{gapY:0,rowMin:vl,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var Li=(e,t,n,o)=>{let s=Math.round(Number(e));return Number.isFinite(s)?Math.max(t,Math.min(n,s)):o},_p=e=>xn.includes(e)?e:void 0;function Mi(e,t){if(!e)return null;let n=Li(e.c,1,t,0);if(!n)return null;let o={c:n,w:Li(e.w,1,t-n+1,1),r:Li(e.r,1,Ze,1),h:Li(e.h,1,Ze,1)},s=_p(e.x),r=_p(e.y);return s&&(o.x=s),r&&(o.y=r),o}var Wo=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Cr=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Uo(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var Pp=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function Ip(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(n=>n.phone&&!n.hidden))}var Rp=(e,t,n)=>e&&t?`${e}${n}${t}`:e||t;function Ti(e){let t=Uo(e.phone);if(!e.cell)return t;let n=A0(e.cell,e.layer);return{attrs:Rp(n.attrs,t.attrs," "),style:Rp(n.style,t.style,";")}}function Oi(e,t,n=!1){let o=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${L0(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${n?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${o}">`}var $0=40;function L0(e){if(e.fill||e.fine)return"";let t=Cr(e.cells),n=new Set;for(let r of e.cells)for(let i=r.r;i<r.r+r.h;i++)n.add(i);let o=[],s=!1;for(let r=1;r<=t;r++)n.has(r)?o.push("minmax(var(--mw-rmin, 0px), auto)"):(o.push(`${Math.max($0,e.rowMin)}px`),s=!0);return s?`;--mw-trows:${o.join(" ")}`:""}function A0(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function $l(e,t,n=12){let o={};if(t==="column")e.forEach((r,i)=>o[r]={c:1,w:n,r:i+1,h:1});else for(let r=0,i=1;r<e.length;r+=n,i++){let a=e.slice(r,r+n),l=Math.floor(n/a.length),c=1;a.forEach((p,d)=>{let u=d===a.length-1?n-c+1:l;o[p]={c,w:u,r:i,h:1},c+=u})}let s=Object.values(o).reduce((r,i)=>Math.max(r,i.r+i.h-1),1);return{cols:n,rows:s,cells:o}}function _i(e,t,n,o=[]){let s=e[t];return s?s.fits.includes(n):o.includes(n)}var ut="main",zp=e=>`${e}/${ut}`;var As=e=>!!e&&/^(?:main|top|c[123]|bottom|mini)$/.test(e);var Ll=(e,t)=>!t||!e.who||e.who===t,no=(e,t)=>!e.who||!t.who||e.who===t.who,tt=e=>e.cols??Bt,Zo={myavatar:{w:2,ratio:1}},Al=["plate","namepanel","blocks","head","foot","id"],M0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,ye=e=>Al.includes(M0(e));var Np=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],Ht=e=>e.layer??(ye(e)?mp:0);function Ct(e,t=Bt){let n=Math.max(1,Math.min(t,Math.round(e.w))),o=Math.max(1,Math.min(yr,Math.round(e.h))),s=Math.max(0,Math.min(t-n,Math.round(e.x))),r=Math.max(0,Math.min(yr-o,Math.round(e.y)));return{x:s,y:r,w:n,h:o}}var Fp=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,Ml=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Dt=e=>e.y+e.h;function wo(e,t){let n=e.pieces.find(o=>o.id===t);return!n||!ye(n)?[]:e.pieces.filter(o=>o.id!==t&&!o.hidden&&Ml(o.frame,n.frame)).map(o=>o.id)}function Tl(e,t,n){let o=e.find(p=>p.id===t);if(!o)return e;let s=Dt(o.frame)-Dt(n);if(s<=0)return e;let r=e.map(p=>({...p,frame:{...p.frame}})),i=new Map(e.map(p=>[p.id,p.frame])),a=new Set([t]),l=[{...n,x:o.frame.x,w:o.frame.w}],c=p=>{a.add(p.id),l.push(i.get(p.id)),p.frame.y+=s};for(;l.length;){let p=l.shift();for(let d of r){if(a.has(d.id)||d.hidden||!no(d,o))continue;let u=i.get(d.id);if(!(u.y<Dt(p)||!Fp(u,p))&&(c(d),ye(d)))for(let h of wo({pieces:e},d.id)){let f=r.find(m=>m.id===h);a.has(h)||c(f)}}}return r}function Bp(e,t){let n=e.map(i=>({...i,frame:{...i.frame}})),o=new Set(n.filter(ye).flatMap(i=>[i.id,...wo({pieces:n},i.id)])),s=(i,a)=>n.some(l=>l!==a&&!l.hidden&&no(l,a)&&l.frame.x<i.x+i.w&&i.x<l.frame.x+l.frame.w&&l.frame.y<i.y+i.h&&i.y<l.frame.y+l.frame.h),r=n.filter(i=>!i.hidden&&!o.has(i.id)&&no(i,t)&&i.frame.y>=Dt(t.frame)&&Fp(i.frame,t.frame)).sort((i,a)=>i.frame.y-a.frame.y||i.frame.x-a.frame.x);for(let i of r){let a=0;for(let l=1;l<=t.frame.h&&i.frame.y-l>=0&&!s({...i.frame,y:i.frame.y-l},i);l++)a=l;i.frame.y-=a}return n}function Dp(e){return e.map((t,n)=>({p:t,i:n})).sort((t,n)=>Ht(t.p)-Ht(n.p)||Number(ye(n.p))-Number(ye(t.p))||t.i-n.i).map(t=>t.p)}function _n(e){let t=e.pieces.filter(l=>!l.hidden),n=(l,c)=>l.frame.y-c.frame.y||l.frame.x-c.frame.x,o=new Map,s=t.filter(ye).sort((l,c)=>c.frame.w*c.frame.h-l.frame.w*l.frame.h);for(let l of s)for(let c of wo(e,l.id))o.set(c,l.id);let r=[],i=l=>{r.push(l.id);for(let c of t.filter(p=>o.get(p.id)===l.id).sort(n))i(c)};for(let l of t.filter(c=>!o.has(c.id)).sort(n))i(l);let a=new Map(t.map(l=>[l.id,l.phone?.order]));return[...a.values()].some(l=>l!==void 0)?r.map((l,c)=>({id:l,k:a.get(l)??c,i:c})).sort((l,c)=>l.k-c.k||l.i-c.i).map(l=>l.id):r}function Er(e,t){let n=Math.max(0,...e.pieces.filter(o=>!o.hidden&&Ll(o,t)).map(o=>Dt(o.frame)));return Math.max(n,e.height??0)}function $r(e,t){return ye(e)?Math.max(-hn,Math.min(-1,t)):Math.max(0,Math.min(hn,t))}var Ms=Bt;var on=["c1","c2","c3"],jt=["top","c1","c2","c3","bottom","mini"],Pn={top:"Top bar",c1:"First column",c2:"Second column",c3:"Third column",bottom:"Bottom bar",mini:"Mini profile"},Hp=12,In=(e,t)=>t==="mini"?"mini_profile":e,vo=(e,t)=>e==="mini"==(t==="mini"),Rn=8,Ol={postRow:"post_row",profile:"profile",index:"forum_row",topicList:"topic_row",memberList:"memberlist_row",boardStats:"board_stats"},T0=["postRow.foundation","postRow.side","postRow.top","postRow.editorial","postRow.dossier","postRow.icon","profile.single","profile.split","profile.cover","profile.dossier","profile.foundation","profile.tabbed","profile.application","index.foundation","index.cards","index.contents","index.feature","index.grid","index.rows","topicList.cards","topicList.compact","topicList.foundation","topicList.timeline","memberList.foundation","memberList.playbill","memberList.portraits","boardStats.gazette","boardStats.medallions","boardStats.strip","boardStats.widget","boardStats.foundation"],Ts=e=>T0.includes(e),jp=e=>jt.includes(e),Vp=(e,t)=>`${e}/${t}`,O0=["post","miniprofile","fields","about","history","writer","oocnotes","accountfacts","description","subforums","onlinelist","onlinetoday","birthdays"],_0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,zn=e=>O0.includes(_0(e));function Nn(e,t){return jt.filter(n=>!!e?.[Vp(t,n)])}function Ri(e,t){return on.flatMap(n=>{let o=e?.[Vp(t,n)];return o?[tt(o)]:[]})}function _l(e,t,n){if(t<0||t>=e.length-1)return e;let o=e[t],s=e[t+1],r=Math.max(Rn-o,Math.min(s-Rn,Math.round(n))),i=[...e];return i[t]=o+r,i[t+1]=s-r,i}function Wp(e,t){return{...e,cols:t,pieces:e.pieces.map(n=>({...n,frame:Ct(n.frame,t)}))}}var R0=e=>[e.y,Dt(e)-1];function Rl(e,t,n,o=!1){let s={...n},r=!1,i=e.pieces.find(a=>a.id===t);for(let a=0;a<20;a++){let l=e.pieces.find(c=>{if(c.id===t||c.hidden||!zn(c)||i&&!no(i,c))return!1;let p=s.x<c.frame.x+c.frame.w&&c.frame.x<s.x+s.w,[d,u]=R0(c.frame);return s.y<=u&&d<Dt(s)&&(p||o)});if(!l)break;s={...s,y:Dt(l.frame)},r=!0}return{frame:s,moved:r}}function Up(e,t,n){let o=new Set(e.pieces.filter(a=>!a.hidden&&zn(a)).map(a=>Dt(a.frame)));if(!o.size)return;let s=[],r=0,i=()=>{r&&s.push(r===1?`${n}px`:`repeat(${r}, ${n}px)`),r=0};for(let a=1;a<=t;a++)o.has(a)?(i(),s.push(`minmax(${n}px, auto)`)):r++;return i(),s.join(" ")}var Pi=/^[a-z][a-z0-9-]{0,31}$/,_s=/^c\d+$/,P0=19,kn=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,I0=e=>kn.exec(e)?.[1]??e,Ii=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Se=e=>e.startsWith("el:")&&Ii.test(e.slice(3)),Go="el",Vt=(e,t)=>`slot:${e}/${t}`;var Fn=e=>e.pieces.filter(t=>!t.hidden),Sn=e=>e.pieces.filter(t=>t.hidden),z0=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:Fn(e)}:e,ct=e=>typeof e=="string"?e:e.kind,je=e=>typeof e=="string",N0=e=>vn.includes(e),mn=(e,t)=>t.block??e.blocks[ct(t.entry)];function Ar(e,t,n){let o=ct(n.entry),s=mn(t,n);if(!s)return`does not take "${o}"`;if(!e.scope)return t.kinds.includes(o)&&!n.block?null:`does not take "${o}"`;let r=e.scope[s];return r?r.kind!==o?`block "${s}" is not a ${o}`:_i(e.scope,s,t.template)?null:`"${o}" cannot go in ${t.template}`:`has no block "${s}"`}function Bn(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var yo=(e,t)=>e.r-t.r||e.c-t.c,F0=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Os(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function zi(e,t,n,o=s=>s.cell){let s=[],r=[];e.forEach((i,a)=>{let l=o(i,a),c=Mi(l!==void 0?l:n[ct(i.entry)],t);c&&!s.some(p=>Wo(p.cell,c))?s.push({...i,cell:c}):r.push(i)});for(let i of r){let a=F0(s.map(l=>l.cell))+1;a>Ze||s.push({...i,cell:{c:1,w:t,r:a,h:1}})}return s.sort((i,a)=>yo(i.cell,a.cell))}function Mr(e,t){let n=Fn(e).map(({cell:d,layer:u,...h})=>h),o=Sn(e).map(({cell:d,layer:u,...h})=>h);if(t.grid)return{pieces:[...zi(n,t.grid.cols,t.grid.place,()=>{}),...o],grid:Os(t.grid)};let s=t.layout??$l(t.default,t.axis),r=n.filter(d=>je(d.entry)).map(d=>d.id),i=t.default.filter(d=>r.includes(d)),l=r.every((d,u)=>d===i[u]&&s.cells[d])?s:$l(n.map(d=>d.id),t.axis,s.cols),c=n.reduce((d,u)=>l.cells[u.id]?Math.max(d,l.cells[u.id].r+l.cells[u.id].h-1):d,0),p=n.map(d=>({...d,cell:{...l.cells[d.id]??{c:1,w:s.cols,r:++c,h:1}}}));return p.sort((d,u)=>yo(d.cell,u.cell)),{pieces:[...p,...o],grid:{...Os(Vo),cols:s.cols}}}function Dn(e){let t=e.default.map(n=>({id:n,entry:n}));return e.grid?{pieces:zi(t,e.grid.cols,e.grid.place,()=>{}),grid:Os(e.grid)}:{pieces:t}}function sn(e,t,n,o){let s=e.parts[t];return(s&&e.layout?.boxes[Vt(s.part,o)])??Dn(n)}function B0(e,t){let n=e.parts[t],o={};if(!n)return o;let s=`slot:${n.part}/`;for(let[r,i]of Object.entries(e.layout?.boxes??{}))r.startsWith(s)&&(o[r.slice(s.length)]=i);return o}function Rs(e,t){let n=e.parts[t],o=Object.fromEntries(Object.entries(B0(e,t)).map(([l,c])=>[l,z0(c)])),s=e.layout?.canvases?.[`${n.part}/main`],r=Object.keys(o).length?{...n,slots:o}:n,i=Object.fromEntries(jt.flatMap(l=>{let c=e.layout?.canvases?.[`${n.part}/${l}`];return c?[[l,c]]:[]})),a=Object.keys(i).length?{...r,zones:i}:r;return s?{...a,canvas:s}:a}function Lr(e,t,n){if(n){e.layout??={boxes:{}},e.layout.boxes[t]=n;return}e.layout&&(delete e.layout.boxes[t],Ni(e.layout)&&delete e.layout)}var Ni=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function Fi(e){let t=new Set(Object.values(e.parts).map(s=>s?.part)),n=s=>{let r=/^([\w-]+\.[\w-]+)\//.exec(s)?.[1];return!!r&&!t.has(r)};for(let s of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(s);if(r&&!t.has(r[1])||s.startsWith("el:")&&n(s.slice(3))){Lr(e,s,null);continue}let i=e.layout.boxes[s];i.pieces.some(a=>Se(a.id)&&n(a.id.slice(3)))&&Lr(e,s,{...i,pieces:i.pieces.filter(a=>!(Se(a.id)&&n(a.id.slice(3))))})}let o=e.layout?.canvases;if(o){for(let s of Object.keys(o))t.has(s.slice(0,s.lastIndexOf("/")))||delete o[s];Object.keys(o).length||delete e.layout.canvases,Ni(e.layout)&&delete e.layout}}function fn(e,t){let n=Bo(e.layout?.page),o=e.parts.header?.part,s=o?t.parts[o]:void 0;if(!n.length||!o||!s||n.every(i=>s.slots[fo(i)]))return t;let r={...s.slots};for(let i of n)r[fo(i)]={...bi,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[o]:{...s,slots:r}}}}function Wt(e,t){let n=fn(e,t),o=new Map;for(let s of Je){let r=e.parts[s],i=r&&n.parts[r.part];if(!(!r||!i))for(let[a,l]of Object.entries(i.slots)){let c=Bn(s,l.template),p=o.get(c)??[];p.push({section:s,slot:a,def:l,arrangement:sn(e,s,l,a)}),o.set(c,p)}}return o}function D0(e){let t=new Map;for(let n of e)for(let o of n.def.default)t.set(o,(t.get(o)??0)+1);return t}function Bi(e){let t=0;for(let n of e){let o=/^c(\d+)$/.exec(n.id);o&&(t=Math.max(t,Number(o[1])))}return`c${t+1}`}function Di(e,t){let n=new Set(e.map(o=>o.id));if(!n.has(t))return t;for(let o=2;o<=P0;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return null}var Ps=e=>e.flatMap(t=>t.arrangement.pieces),H0=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Hi=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function j0(e,t,n){let o=n.split("@")[0],s=o.replace(/~\d{1,2}$/,""),r=/~(\d{1,2})$/.exec(o)?.[1];for(let[,i]of Wt(e,t))for(let{def:a,arrangement:l}of i)for(let c of l.pieces)if(mn(a,c)===s&&(r?c.id.endsWith(`~${r}`):!kn.test(c.id)))return a.template;return null}function Tr(e,t,n,o,s,r){let i=Hi(t,n);if(!i)return`has no element ${n}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(r.template))return`cannot go in ${r.template}`;let a=i.home??j0(e,t,n);return a&&!H0(a).includes(r.template)?`stays in ${a}`:i.inner?.includes(`${o}/${s}`)||i.home===null&&i.inner?.includes(s)?"cannot move inside itself":i.stay&&!i.stay.includes(`${o}/${s}`)?"is read by a script where it is":null}function Or(e,t){for(let[n,o]of Object.entries(e.layout?.boxes??{})){let s=o.pieces.find(r=>r.id===`el:${t}`);if(s)return{key:n,piece:s}}return null}function ji(e,t,n){let o=fn(e,t),s=[],r=new Map;for(let l of Je){let c=e.parts[l];if(!c)continue;let p=o.parts[c.part];if(!p){s.push(`${l}: unknown part ${c.part}`);continue}p.section!==l&&s.push(`${l}: ${c.part} is a ${p.section} part`),r.set(c.part,l)}for(let l of Object.keys(e.layout?.boxes??{})){if(l.startsWith("el:")){Se(l)||s.push(`unknown box "${l}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(l);c?r.has(c[1])?o.parts[c[1]]?.slots[c[2]]||s.push(`${c[1]} has no slot "${c[2]}"`):s.push(`box "${l}": ${c[1]} is not picked`):s.push(`unknown box "${l}"`)}for(let[l,c]of Wt(e,o)){if(n&&!n.has(l))continue;let{kept:p}=Pl(e,c);s.push(...V0(l,p,o,c))}let i=new Set;for(let[l,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(l);for(let d of c.pieces){if(!Se(d.id))continue;i.has(d.id)&&s.push(`"${d.id}" sits in two boxes`),i.add(d.id);let u=p?o.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&o.elements){let h=Tr(e,o,d.id.slice(3),p[1],p[2],u);h&&s.push(`${l}: ${d.id} ${h}`)}!p&&!d.hidden&&s.push(`${l}: elements only rest hidden here`)}}for(let[l,c]of Object.entries(e.layout?.canvases??{}))for(let p of c.pieces)Se(p.id)&&(i.has(p.id)&&s.push(`"${p.id}" sits in two boxes`),i.add(p.id),o.elements&&!o.elements[p.id.slice(3).replace(/~\d{1,2}@/,"@")]&&s.push(`canvas ${l}: ${p.id} is no element`));let a=e.layout?.page;return a&&s.push(...br(a,Xo(e,o))),s}function Xo(e,t){let n=e.parts.navigation;return n&&t.parts[n.part]?.options?.includes("side")?"side":"bar"}function Zp(e,t){let n=e.layout?.page;if(!n||!br(n,Xo(e,t)).length)return;let o=e.parts.navigation?.modifiers??{};n.regions=gi(Xo(e,t),{place:o.place,side:o.side}).regions}function Pl(e,t){let n=a=>e.layout?.canvases?.[`${e.parts[a]?.part}/main`],o=a=>jt.flatMap(l=>e.layout?.canvases?.[`${e.parts[a]?.part}/${l}`]??[]),s=a=>!!Ol[a.section]&&jt.some(l=>!!e.layout?.canvases?.[`${e.parts[a.section]?.part}/${l}`]&&In(Ol[a.section],l)===a.def.template),r=a=>s(a)||!!n(a.section)&&a.def.template==="wrapper"&&!/^box-/.test(a.slot)&&!a.def.list,i=[...new Set(t.filter(r).map(a=>a.section))];return{kept:t.filter(a=>!r(a)),drawn:i.flatMap(a=>[...n(a)?.pieces??[],...o(a).flatMap(l=>l.pieces)].map(l=>l.id))}}function V0(e,t,n,o=t){let s=[],r=D0(o),i=new Map,a=new Set;for(let{section:l,slot:c,def:p,arrangement:d}of t){let u=`${l}/${c}`,h=d.pieces;h.length>Ft&&s.push(`${u}: more than ${Ft} pieces`);let f=new Set;for(let m of h){let g=ct(m.entry);if(Se(m.id)||g===Go){(!Se(m.id)||g!==Go)&&s.push(`${u}: element piece "${m.id}" is malformed`),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id);continue}let w=Ar(n,p,m);w&&s.push(`${u}: ${w}`),m.block&&m.block===p.blocks[g]&&s.push(`${u}: "${m.id}" names the block it has anyway`),je(m.entry)?(N0(g)&&s.push(`${u}: "${g}" needs its settings`),(I0(m.id)!==g||!(Pi.test(m.id)||kn.test(m.id)))&&s.push(`${u}: piece "${g}" has id "${m.id}"`),m.id!==g&&n.scope?.[mn(p,m)??""]?.copyable===!1&&s.push(`${u}: "${g}" cannot be copied`),i.set(m.id,(i.get(m.id)??0)+1)):(_s.test(m.id)||s.push(`${u}: buyer-made piece has id "${m.id}"`),a.has(m.id)&&s.push(`${e}: id "${m.id}" is used twice`),a.add(m.id),m.settings&&s.push(`${u}: "${m.id}" takes no settings`)),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id)}for(let m of d.pieces){let g=m.phone;g&&(!g.hide&&g.order===void 0&&s.push(`${u}: "${m.id}" has an empty phone rule`),g.order!==void 0&&!(Number.isInteger(g.order)&&g.order>=0&&g.order<=up)&&s.push(`${u}: "${m.id}" has phone order ${g.order}`))}if(d.grid){let m=d.grid;m.cols>=1&&m.cols<=eo||s.push(`${u}: ${m.cols} columns`),m.rows!==void 0&&!(m.rows>=1&&m.rows<=Ze)&&s.push(`${u}: ${m.rows} rows`),m.gapX>=0&&m.gapX<=Es&&m.gapY>=0&&m.gapY<=Es||s.push(`${u}: gaps out of range`),m.rowMin>=0&&m.rowMin<=$i||s.push(`${u}: row height out of range`),d.lined&&s.push(`${u}: a grid cannot be lined up`);let g=Fn(d);g.forEach((y,b)=>{let v=y.cell;if(!v)return s.push(`${u}: "${y.id}" has no cell`);(v.c<1||v.w<1||v.c+v.w-1>m.cols||v.r<1||v.h<1||v.r+v.h-1>Ze)&&s.push(`${u}: "${y.id}" sits outside the grid`);let k=g[b-1]?.cell;k&&yo(k,v)>0&&s.push(`${u}: pieces are not in reading order`)});for(let y of Sn(d)){let b=y.cell;b&&(b.c<1||b.w<1||b.c+b.w-1>m.cols||b.r<1||b.h<1||b.r+b.h-1>Ze)&&s.push(`${u}: "${y.id}" sits outside the grid`)}for(let y of d.pieces)y.layer!==void 0&&!(Number.isInteger(y.layer)&&Math.abs(y.layer)<=hn)&&s.push(`${u}: "${y.id}" has layer ${y.layer}`);let w=d.pieces.findIndex(y=>y.hidden);w>=0&&d.pieces.slice(w).some(y=>!y.hidden)&&s.push(`${u}: hidden pieces come last`)}else{for(let m of d.pieces)m.cell&&s.push(`${u}: "${m.id}" has a cell in a flow spot`);for(let m of d.pieces)m.layer!==void 0&&s.push(`${u}: "${m.id}" has a layer in a flow spot`)}}for(let[l,c]of i)c>Math.max(1,r.get(l)??0)&&s.push(`${e}: "${l}" shows ${c} times`);return s}var xo=class extends Error{},Gp=(e,t)=>Xo(e,t);function Vi(e,t){if(e.layout?.page)return e.layout.page;let n=e.parts.navigation?.modifiers??{};return gi(Gp(e,t),{place:n.place,side:n.side})}var W0=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function U0(e,t,n){n.sizes&&!Object.keys(n.sizes).length&&delete n.sizes,n.sideWidth&&!Object.keys(n.sideWidth).length&&delete n.sideWidth;let{page:o,...s}=e.layout??{boxes:{}},r={...e,layout:s};if(!n.sizes&&!n.sideWidth&&W0(n.regions,Vi(r,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=n}function Xp(e,t,n,o){let s=Gp(e,n),r=structuredClone(Vi(e,n));switch(t.t){case"region":{if(!ml(t.container,s).includes(t.region))throw new xo(`${mr(t.container)} can't go in ${ks[t.region]}`);for(let l of un)r.regions[l]=r.regions[l].filter(c=>c!==t.container);let a=r.regions[t.region];if(a.splice(Math.max(0,Math.min(t.index,a.length)),0,t.container),t.container==="navigation"&&s==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}o.push(`${mr(t.container)} moved to ${ks[t.region]}`);break}case"size":{let a={...r.sizes??{}};t.size&&Object.keys(t.size).length?a[t.container]=t.size:delete a[t.container],r.sizes=a;break}case"addBox":{let a=_d(r);if(!a)throw new xo("A page holds 8 boxes at most");let l=r.regions[t.region];l.splice(Math.max(0,Math.min(t.index,l.length)),0,a),o.push(`A new box in ${ks[t.region]}`);break}case"removeBox":{if(!un.some(p=>r.regions[p].includes(t.container)))throw new xo("That box is not on the page");let a=e.parts.header?.part,l=a?Vt(a,fo(t.container)):"",c=e.layout?.boxes[l];if(c&&Fn(c).length)throw new xo("Move its pieces out first");for(let p of un)r.regions[p]=r.regions[p].filter(d=>d!==t.container);r.sizes&&delete r.sizes[t.container],c&&delete e.layout.boxes[l];break}case"sideWidth":{let a={...r.sideWidth??{}};t.px===null?delete a[t.side]:a[t.side]=Math.round(t.px),r.sideWidth=a;break}}let i=br(r,s);if(i.length)throw new xo(i[0]);U0(e,n,r)}var qp=e=>e instanceof xo;function Wi(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Is(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Il(e){let{r:t,g:n,b:o}=Wi(e);return .2126*Is(t)+.7152*Is(n)+.0722*Is(o)}function ot(e,t){let n=Il(e),o=Il(t),[s,r]=n>=o?[n,o]:[o,n];return(s+.05)/(r+.05)}function zs(e){let{r:t,g:n,b:o}=Wi(e),s=Is(t),r=Is(n),i=Is(o),a=(s*.4124+r*.3576+i*.1805)/.95047,l=s*.2126+r*.7152+i*.0722,c=(s*.0193+r*.1192+i*.9505)/1.08883,p=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,d=p(a),u=p(l),h=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-h)}}function Kp({r:e,g:t,b:n}){let o=s=>Math.round(Math.max(0,Math.min(255,s))).toString(16).padStart(2,"0");return`#${o(e)}${o(t)}${o(n)}`}function Hn(e,t,n){let o=Wi(e),s=Wi(t);return Kp({r:o.r+(s.r-o.r)*n,g:o.g+(s.g-o.g)*n,b:o.b+(s.b-o.b)*n})}function Ns(e,t,n=4.5){let s=t.every(r=>Il(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let i=Hn(e,s,r/100);if(t.every(a=>ot(i,a)>=n))return i}return s}function qo(e,t,n,o=4.5){for(let s=0;s<=100;s++){let r=Hn(e,n,s/100);if(t.every(i=>ot(r,i)>=o))return r}return null}function Ui(e){let t=(e.l+16)/116,n=t+e.a/500,o=t-e.b/200,s=u=>u**3>.008856?u**3:(u-16/116)/7.787,r=s(n)*.95047,i=s(t),a=s(o)*1.08883,l=[r*3.2406+i*-1.5372+a*-.4986,r*-.9689+i*1.8758+a*.0415,r*.0557+i*-.204+a*1.057],[c,p,d]=l.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return Kp({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yp=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jp=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Zi=globalThis,Gi=Zi.ShadowRoot&&(Zi.ShadyCSS===void 0||Zi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,zl=Symbol(),Qp=new WeakMap,_r=class{constructor(t,n,o){if(this._$cssResult$=!0,o!==zl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o,n=this.t;if(Gi&&t===void 0){let o=n!==void 0&&n.length===1;o&&(t=Qp.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&Qp.set(n,t))}return t}toString(){return this.cssText}},eu=e=>new _r(typeof e=="string"?e:e+"",void 0,zl),Ce=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((o,s,r)=>o+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[r+1],e[0]);return new _r(n,e,zl)},tu=(e,t)=>{if(Gi)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of t){let o=document.createElement("style"),s=Zi.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=n.cssText,e.appendChild(o)}},Nl=Gi?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(let o of t.cssRules)n+=o.cssText;return eu(n)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Z0,defineProperty:G0,getOwnPropertyDescriptor:X0,getOwnPropertyNames:q0,getOwnPropertySymbols:K0,getPrototypeOf:Y0}=Object,Xi=globalThis,nu=Xi.trustedTypes,J0=nu?nu.emptyScript:"",Q0=Xi.reactiveElementPolyfillSupport,Rr=(e,t)=>e,Pr={toAttribute(e,t){switch(t){case Boolean:e=e?J0:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},qi=(e,t)=>!Z0(e,t),ou={attribute:!0,type:String,converter:Pr,reflect:!1,useDefault:!1,hasChanged:qi};Symbol.metadata??=Symbol("metadata"),Xi.litPropertyMetadata??=new WeakMap;var oo=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=ou){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(t,n),!n.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(t,o,n);s!==void 0&&G0(this.prototype,t,s)}}static getPropertyDescriptor(t,n,o){let{get:s,set:r}=X0(this.prototype,t)??{get(){return this[n]},set(i){this[n]=i}};return{get:s,set(i){let a=s?.call(this);r?.call(this,i),this.requestUpdate(t,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ou}static _$Ei(){if(this.hasOwnProperty(Rr("elementProperties")))return;let t=Y0(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Rr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Rr("properties"))){let n=this.properties,o=[...q0(n),...K0(n)];for(let s of o)this.createProperty(s,n[s])}let t=this[Symbol.metadata];if(t!==null){let n=litPropertyMetadata.get(t);if(n!==void 0)for(let[o,s]of n)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[n,o]of this.elementProperties){let s=this._$Eu(n,o);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let n=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let s of o)n.unshift(Nl(s))}else t!==void 0&&n.push(Nl(t));return n}static _$Eu(t,n){let o=n.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,n=this.constructor.elementProperties;for(let o of n.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return tu(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,n,o){this._$AK(t,o)}_$ET(t,n){let o=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,o);if(s!==void 0&&o.reflect===!0){let r=(o.converter?.toAttribute!==void 0?o.converter:Pr).toAttribute(n,o.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,n){let o=this.constructor,s=o._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=o.getPropertyOptions(s),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Pr;this._$Em=s;let a=i.fromAttribute(n,r.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,n,o,s=!1,r){if(t!==void 0){let i=this.constructor;if(s===!1&&(r=this[t]),o??=i.getPropertyOptions(t),!((o.hasChanged??qi)(r,n)||o.useDefault&&o.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,o))))return;this.C(t,n,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,n,{useDefault:o,reflect:s,wrapped:r},i){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??n??this[t]),r!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(n=void 0),this._$AL.set(t,n)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,r]of o){let{wrapped:i}=r,a=this[s];i!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,r,a)}}let t=!1,n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(n)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(n)}willUpdate(t){}_$AE(t){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(t){}firstUpdated(t){}};oo.elementStyles=[],oo.shadowRootOptions={mode:"open"},oo[Rr("elementProperties")]=new Map,oo[Rr("finalized")]=new Map,Q0?.({ReactiveElement:oo}),(Xi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Bl=globalThis,su=e=>e,Ki=Bl.trustedTypes,ru=Ki?Ki.createPolicy("lit-html",{createHTML:e=>e}):void 0,Dl="$lit$",so=`lit$${Math.random().toFixed(9).slice(2)}$`,Hl="?"+so,e1=`<${Hl}>`,Jo=document,zr=()=>Jo.createComment(""),Nr=e=>e===null||typeof e!="object"&&typeof e!="function",jl=Array.isArray,pu=e=>jl(e)||typeof e?.[Symbol.iterator]=="function",Fl=`[ 	
\f\r]`,Ir=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,iu=/-->/g,au=/>/g,Ko=RegExp(`>|${Fl}(?:([^\\s"'>=/]+)(${Fl}*=${Fl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),lu=/'/g,cu=/"/g,uu=/^(?:script|style|textarea|title)$/i,Vl=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),fe=Vl(1),hu=Vl(2),mu=Vl(3),Et=Symbol.for("lit-noChange"),Ge=Symbol.for("lit-nothing"),du=new WeakMap,Yo=Jo.createTreeWalker(Jo,129);function fu(e,t){if(!jl(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return ru!==void 0?ru.createHTML(t):t}var gu=(e,t)=>{let n=e.length-1,o=[],s,r=t===2?"<svg>":t===3?"<math>":"",i=Ir;for(let a=0;a<n;a++){let l=e[a],c,p,d=-1,u=0;for(;u<l.length&&(i.lastIndex=u,p=i.exec(l),p!==null);)u=i.lastIndex,i===Ir?p[1]==="!--"?i=iu:p[1]!==void 0?i=au:p[2]!==void 0?(uu.test(p[2])&&(s=RegExp("</"+p[2],"g")),i=Ko):p[3]!==void 0&&(i=Ko):i===Ko?p[0]===">"?(i=s??Ir,d=-1):p[1]===void 0?d=-2:(d=i.lastIndex-p[2].length,c=p[1],i=p[3]===void 0?Ko:p[3]==='"'?cu:lu):i===cu||i===lu?i=Ko:i===iu||i===au?i=Ir:(i=Ko,s=void 0);let h=i===Ko&&e[a+1].startsWith("/>")?" ":"";r+=i===Ir?l+e1:d>=0?(o.push(c),l.slice(0,d)+Dl+l.slice(d)+so+h):l+so+(d===-2?a:h)}return[fu(e,r+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},Fr=class e{constructor({strings:t,_$litType$:n},o){let s;this.parts=[];let r=0,i=0,a=t.length-1,l=this.parts,[c,p]=gu(t,n);if(this.el=e.createElement(c,o),Yo.currentNode=this.el.content,n===2||n===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=Yo.nextNode())!==null&&l.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(Dl)){let u=p[i++],h=s.getAttribute(d).split(so),f=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:f[2],strings:h,ctor:f[1]==="."?Ji:f[1]==="?"?Qi:f[1]==="@"?ea:es}),s.removeAttribute(d)}else d.startsWith(so)&&(l.push({type:6,index:r}),s.removeAttribute(d));if(uu.test(s.tagName)){let d=s.textContent.split(so),u=d.length-1;if(u>0){s.textContent=Ki?Ki.emptyScript:"";for(let h=0;h<u;h++)s.append(d[h],zr()),Yo.nextNode(),l.push({type:2,index:++r});s.append(d[u],zr())}}}else if(s.nodeType===8)if(s.data===Hl)l.push({type:2,index:r});else{let d=-1;for(;(d=s.data.indexOf(so,d+1))!==-1;)l.push({type:7,index:r}),d+=so.length-1}r++}}static createElement(t,n){let o=Jo.createElement("template");return o.innerHTML=t,o}};function Qo(e,t,n=e,o){if(t===Et)return t;let s=o!==void 0?n._$Co?.[o]:n._$Cl,r=Nr(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(e),s._$AT(e,n,o)),o!==void 0?(n._$Co??=[])[o]=s:n._$Cl=s),s!==void 0&&(t=Qo(e,s._$AS(e,t.values),s,o)),t}var Yi=class{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:o}=this._$AD,s=(t?.creationScope??Jo).importNode(n,!0);Yo.currentNode=s;let r=Yo.nextNode(),i=0,a=0,l=o[0];for(;l!==void 0;){if(i===l.index){let c;l.type===2?c=new Fs(r,r.nextSibling,this,t):l.type===1?c=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(c=new ta(r,this,t)),this._$AV.push(c),l=o[++a]}i!==l?.index&&(r=Yo.nextNode(),i++)}return Yo.currentNode=Jo,s}p(t){let n=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,n),n+=o.strings.length-2):o._$AI(t[n])),n++}},Fs=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,o,s){this.type=2,this._$AH=Ge,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=Qo(this,t,n),Nr(t)?t===Ge||t==null||t===""?(this._$AH!==Ge&&this._$AR(),this._$AH=Ge):t!==this._$AH&&t!==Et&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):pu(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ge&&Nr(this._$AH)?this._$AA.nextSibling.data=t:this.T(Jo.createTextNode(t)),this._$AH=t}$(t){let{values:n,_$litType$:o}=t,s=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=Fr.createElement(fu(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(n);else{let r=new Yi(s,this),i=r.u(this.options);r.p(n),this.T(i),this._$AH=r}}_$AC(t){let n=du.get(t.strings);return n===void 0&&du.set(t.strings,n=new Fr(t)),n}k(t){jl(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,o,s=0;for(let r of t)s===n.length?n.push(o=new e(this.O(zr()),this.O(zr()),this,this.options)):o=n[s],o._$AI(r),s++;s<n.length&&(this._$AR(o&&o._$AB.nextSibling,s),n.length=s)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);t!==this._$AB;){let o=su(t).nextSibling;su(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},es=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,o,s,r){this.type=1,this._$AH=Ge,this._$AN=void 0,this.element=t,this.name=n,this._$AM=s,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=Ge}_$AI(t,n=this,o,s){let r=this.strings,i=!1;if(r===void 0)t=Qo(this,t,n,0),i=!Nr(t)||t!==this._$AH&&t!==Et,i&&(this._$AH=t);else{let a=t,l,c;for(t=r[0],l=0;l<r.length-1;l++)c=Qo(this,a[o+l],n,l),c===Et&&(c=this._$AH[l]),i||=!Nr(c)||c!==this._$AH[l],c===Ge?t=Ge:t!==Ge&&(t+=(c??"")+r[l+1]),this._$AH[l]=c}i&&!s&&this.j(t)}j(t){t===Ge?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ji=class extends es{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ge?void 0:t}},Qi=class extends es{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ge)}},ea=class extends es{constructor(t,n,o,s,r){super(t,n,o,s,r),this.type=5}_$AI(t,n=this){if((t=Qo(this,t,n,0)??Ge)===Et)return;let o=this._$AH,s=t===Ge&&o!==Ge||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==Ge&&(o===Ge||s);s&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ta=class{constructor(t,n,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){Qo(this,t)}},bu={M:Dl,P:so,A:Hl,C:1,L:gu,R:Yi,D:pu,V:Qo,I:Fs,H:es,N:Qi,U:ea,B:Ji,F:ta},t1=Bl.litHtmlPolyfillSupport;t1?.(Fr,Fs),(Bl.litHtmlVersions??=[]).push("3.3.3");var wu=(e,t,n)=>{let o=n?.renderBefore??t,s=o._$litPart$;if(s===void 0){let r=n?.renderBefore??null;o._$litPart$=s=new Fs(t.insertBefore(zr(),r),r,void 0,n??{})}return s._$AI(e),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Wl=globalThis,ko=class extends oo{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=wu(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Et}};ko._$litElement$=!0,ko.finalized=!0,Wl.litElementHydrateSupport?.({LitElement:ko});var n1=Wl.litElementPolyfillSupport;n1?.({LitElement:ko});(Wl.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vu=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function o1(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function ts(e,t,n="vertical",o="smooth"){let s=o1(e,t),r=s.top+t.scrollTop,i=s.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(n==="horizontal"||n==="both")&&(i<a?t.scrollTo({left:i,behavior:o}):i+e.clientWidth>l&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:o})),(n==="vertical"||n==="both")&&(r<c?t.scrollTo({top:r,behavior:o}):r+e.clientHeight>p&&t.scrollTo({top:r-t.offsetHeight+e.clientHeight,behavior:o}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ee(e,t){let n={waitUntilFirstUpdate:!1,...t};return(o,s)=>{let{update:r}=o,i=Array.isArray(e)?e:[e];o.update=function(a){i.forEach(l=>{let c=l;if(a.has(c)){let p=a.get(c),d=this[c];p!==d&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[s](p,d)}}),r.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var s1=Object.defineProperty,r1=Object.getOwnPropertyDescriptor,yu=e=>{throw TypeError(e)},x=(e,t,n,o)=>{for(var s=o>1?void 0:o?r1(t,n):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(s=(o?i(t,n,s):i(s))||s);return o&&s&&s1(t,n,s),s},xu=(e,t,n)=>t.has(e)||yu("Cannot "+n),ku=(e,t,n)=>(xu(e,t,"read from private field"),n?n.call(e):t.get(e)),Su=(e,t,n)=>t.has(e)?yu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),Cu=(e,t,n,o)=>(xu(e,t,"write to private field"),o?o.call(e,n):t.set(e,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Be=e=>(t,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var i1={attribute:!0,type:String,converter:Pr,reflect:!1,hasChanged:qi},a1=(e=i1,t,n)=>{let{kind:o,metadata:s}=n,r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(n.name,e),o==="accessor"){let{name:i}=n;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(i,l,e,!0,a)},init(a){return a!==void 0&&this.C(i,void 0,e,a),a}}}if(o==="setter"){let{name:i}=n;return function(a){let l=this[i];t.call(this,a),this.requestUpdate(i,l,e,!0,a)}}throw Error("Unsupported decorator location: "+o)};function E(e){return(t,n)=>typeof n=="object"?a1(e,t,n):((o,s,r)=>{let i=s.hasOwnProperty(r);return s.constructor.createProperty(r,o),i?Object.getOwnPropertyDescriptor(s,r):void 0})(e,t,n)}/**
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
 */function ke(e,t){return(n,o,s)=>{let r=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:a}=typeof o=="object"?n:s??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return ns(n,o,{get(){let l=i.call(this);return l===void 0&&(l=r(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return ns(n,o,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var l1=Ce`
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
`,c1=/;\s+$/;function d1(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Eu(e){let{property:t,value:n,element:o}=e;if(n){let s=o.getAttribute("style")||"";s&&(s.match(c1)||(s+=";"),s+=" ");let r=`${t}: ${n}`;return s.includes(r)?void 0:`${s}${r};`}return null}var na,Xe=class extends ko{constructor(){super(),Su(this,na,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,n)=>{if(this.internals?.states)try{n?this.internals.states.add(t):this.internals.states.delete(t)}catch(o){if(String(o).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw o}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,n]of e.elementProperties)n.default==="inherit"&&n.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${n.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[l1,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,n){ku(this,na)||(this.constructor.elementProperties.forEach((o,s)=>{o.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),Cu(this,na,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let n=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});n.error=t,this.dispatchEvent(n)}throw t}}setStyle(e,t){if(!this.style){let n=Eu({property:d1(e),value:t,element:this});n&&this.setAttribute("style",n);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let n=Eu({property:e,value:t,element:this});n&&this.setAttribute("style",n);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};na=new WeakMap;x([E()],Xe.prototype,"dir",2);x([E()],Xe.prototype,"lang",2);x([E({type:Boolean,reflect:!0,attribute:"did-ssr"})],Xe.prototype,"didSSR",2);var Ul=new Set,Bs=new Map,ro,Zl="ltr",Gl="en",$u=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if($u){let e=new MutationObserver(Lu);Zl=document.documentElement.dir||"ltr",Gl=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Br(...e){e.map(t=>{let n=t.$code.toLowerCase();Bs.has(n)?Bs.set(n,Object.assign(Object.assign({},Bs.get(n)),t)):Bs.set(n,t),ro||(ro=t)}),Lu()}function Lu(){$u&&(Zl=document.documentElement.dir||"ltr",Gl=document.documentElement.lang||navigator.language),[...Ul.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var oa=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Ul.add(this.host)}hostDisconnected(){Ul.delete(this.host)}dir(){return`${this.host.dir||Zl}`.toLowerCase()}lang(){let t=`${this.host.lang||Gl}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return ro?ro.$code.toLowerCase():"en"}}getTranslationData(t){var n,o;let s;try{s=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=s.language.toLowerCase(),i=(o=(n=s.region)===null||n===void 0?void 0:n.toLowerCase())!==null&&o!==void 0?o:"",a=Bs.get(`${r}-${i}`),l=Bs.get(r);return{locale:s,language:r,region:i,primary:a,secondary:l}}exists(t,n){var o;let{primary:s,secondary:r}=this.getTranslationData((o=n.lang)!==null&&o!==void 0?o:this.lang());return n=Object.assign({includeFallback:!1},n),!!(s&&s[t]||r&&r[t]||n.includeFallback&&ro&&ro[t])}term(t,...n){let{primary:o,secondary:s}=this.getTranslationData(this.lang()),r;if(o&&o[t])r=o[t];else if(s&&s[t])r=s[t];else if(ro&&ro[t])r=ro[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...n):r}date(t,n){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),n).format(t)}number(t,n){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),n).format(t)}relativeTime(t,n,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(t,n)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Au={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,n)=>`${e} moved to position ${t} of ${n}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,n)=>`${e}, ${t} of ${n}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,n)=>`${e}\u2013${t} of ${n}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Br(Au);var Mu=Au;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ht=class extends oa{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Br(Mu);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var rn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},So=e=>(...t)=>({_$litDirective$:e,values:t}),jn=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,n,o){this._$Ct=t,this._$AM=n,this._$Ci=o}_$AS(t,n){return this.update(t,n)}update(t,n){return this.render(...n)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var qe=So(class extends jn{constructor(e){if(super(e),e.type!==rn.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}let n=e.element.classList;for(let o of this.st)o in t||(n.remove(o),this.st.delete(o));for(let o in t){let s=!!t[o];s===this.st.has(o)||this.nt?.has(o)||(s?(n.add(o),this.st.add(o)):(n.remove(o),this.st.delete(o)))}return Et}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var en=class extends Xe{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new ht(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(n=>!["aria-labelledby","aria-controls"].includes(n.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(n=>n.target.closest("wa-tab-group")===this);if(t.some(n=>n.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(n=>n.attributeName==="active")){let o=t.filter(s=>s.attributeName==="active"&&s.target.tagName.toLowerCase()==="wa-tab").map(s=>s.target).find(s=>s.active);o&&o.closest("wa-tab-group")===this&&this.setActiveTab(o)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(n=>n.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((n,o)=>{n[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&ts(this.activeTab,this.nav,"horizontal","auto"),o.unobserve(n[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let n=e.target.closest("wa-tab");n?.closest("wa-tab-group")===this&&n!==null&&this.setActiveTab(n,{scrollBehavior:"smooth"})}handleKeyDown(e){let n=e.target.closest("wa-tab");if(n?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){n!==null&&(this.setActiveTab(n,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.tabs.find(a=>a.matches(":focus")),r=this.localize.dir()==="rtl",i=null;if(s?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===s);i=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===s);i=this.findNextFocusableTab(a,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===i?0:-1}),["top","bottom"].includes(this.placement)&&ts(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let n=null,o=t==="forward"?1:-1,s=e+o;for(;e<this.tabs.length;){if(n=this.tabs[s]||null,n===null){t==="forward"?n=this.focusableTabs[0]:n=this.focusableTabs[this.focusableTabs.length-1];break}if(!n.disabled)break;s+=o}return n}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let n=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(o=>{o.active=o===this.activeTab,o.tabIndex=o===this.activeTab?0:-1}),this.panels.forEach(o=>o.active=o.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&ts(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(n&&this.dispatchEvent(new Yp({name:n.panel})),this.dispatchEvent(new Jp({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(n=>n.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return fe`
      <div
        part="base tab-group"
        class=${qe({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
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
    `}};en.css=vu;x([ke(".tab-group")],en.prototype,"tabGroup",2);x([ke(".body slot")],en.prototype,"defaultSlot",2);x([ke(".nav")],en.prototype,"nav",2);x([st()],en.prototype,"hasScrollControls",2);x([E({reflect:!0})],en.prototype,"active",2);x([E()],en.prototype,"placement",2);x([E()],en.prototype,"activation",2);x([E({attribute:"without-scroll-controls",type:Boolean})],en.prototype,"withoutScrollControls",2);x([Ee("active")],en.prototype,"updateActiveTab",1);x([Ee("withoutScrollControls",{waitUntilFirstUpdate:!0})],en.prototype,"updateScrollControls",1);en=x([Be("wa-tab-group")],en);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tu=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var p1=0,Co=class extends Xe{constructor(){super(...arguments),this.attrId=++p1,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return fe`
      <div
        part="base tab-panel"
        class=${qe({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Co.css=Tu;x([E({reflect:!0})],Co.prototype,"name",2);x([E({type:Boolean,reflect:!0})],Co.prototype,"active",2);x([E({reflect:!0})],Co.prototype,"role",2);x([Ee("active")],Co.prototype,"handleActiveChange",1);Co=x([Be("wa-tab-panel")],Co);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ou=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var u1=0,an=class extends Xe{constructor(){super(...arguments),this.attrId=++u1,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,fe`
      <div
        part="base tab"
        class=${qe({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};an.css=Ou;x([ke(".tab")],an.prototype,"tab",2);x([E({reflect:!0})],an.prototype,"panel",2);x([E({type:Boolean,reflect:!0})],an.prototype,"active",2);x([E({type:Boolean,reflect:!0})],an.prototype,"disabled",2);x([E({type:Number,reflect:!0})],an.prototype,"tabIndex",2);x([E({reflect:!0})],an.prototype,"slot",2);x([E({reflect:!0})],an.prototype,"role",2);x([Ee("active")],an.prototype,"handleActiveChange",1);x([Ee("disabled")],an.prototype,"handleDisabledChange",1);an=x([Be("wa-tab")],an);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sa=()=>({checkValidity(e){let t=e.input,n={message:"",isValid:!0,invalidKeys:[]};if(!t)return n;let o=!0;if("checkValidity"in t&&(o=t.checkValidity()),o)return n;if(n.isValid=!1,"validationMessage"in t&&(n.message=t.validationMessage),!("validity"in t))return n.invalidKeys.push("customError"),n;for(let s in t.validity){if(s==="valid")continue;let r=s;t.validity[r]&&n.invalidKeys.push(r)}return n}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ra=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var h1=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),bt=class extends Xe{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new ra))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[h1()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let n of t.observedAttributes)e.add(n);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let n of e)t.append(this.name,n);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],n=e[1],o=e[2];o||(o=this.validationTarget),this.internals.setValidity(t,n,o||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,n=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&n),this.customStates.set("user-valid",t&&n)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,n]=e;this.internals.setFormValue(t,n)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},n=this.validationTarget||this.input||void 0,o="";for(let s of e){let{isValid:r,message:i,invalidKeys:a}=s.checkValidity(this);r||(o||(o=i),a?.length>=0&&a.forEach(l=>t[l]=!0))}o||(o=this.validationMessage),this.setValidity(t,o,n)}};bt.formAssociated=!0;x([E({reflect:!0})],bt.prototype,"name",2);x([E({type:Boolean})],bt.prototype,"disabled",2);x([E({state:!0,attribute:!1})],bt.prototype,"valueHasChanged",2);x([E({state:!0,attribute:!1})],bt.prototype,"hasInteracted",2);x([E({attribute:"custom-error",reflect:!0})],bt.prototype,"customError",2);x([E({attribute:!1,state:!0,type:Object})],bt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _u={small:"s",medium:"m",large:"l"},Ru=new Set;function Vn(e,t){t in _u&&!Ru.has(`${e}:${t}`)&&(Ru.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${_u[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Eo=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=n=>{let o=n.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wn=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pu=Ce`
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
 */var Ut=e=>e??Ge;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var zu=Symbol.for(""),m1=e=>{if(e?.r===zu)return e?._$litStatic$};var Xl=(e,...t)=>({_$litStatic$:t.reduce((n,o,s)=>n+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+e[s+1],e[0]),r:zu}),Iu=new Map,ql=e=>(t,...n)=>{let o=n.length,s,r,i=[],a=[],l,c=0,p=!1;for(;c<o;){for(l=t[c];c<o&&(r=n[c],(s=m1(r))!==void 0);)l+=s+t[++c],p=!0;c!==o&&a.push(r),i.push(l),c++}if(c===o&&i.push(t[o]),p){let d=i.join("$$lit$$");(t=Iu.get(d))===void 0&&(i.raw=i,Iu.set(d,t=i)),n=a}return e(t,...n)},aa=ql(fe),D4=ql(hu),H4=ql(mu);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Te=class extends bt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Eo(this,"[default]","start","end"),this.localize=new ht(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,sa()]}handleSizeChange(){Vn(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let n=!1,o=()=>{if(n||(n=!0,window.removeEventListener("click",s),e.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},s=r=>{r===e&&o()};window.addEventListener("click",s),setTimeout(o)}handleInvalid(){this.dispatchEvent(new ra)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,n=!1,o=!1,s=!1;[...e].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let i=r;i.localName==="wa-icon"?(n=!0,t||(t=i.label!==void 0)):s=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(o=!0)}),this.isIconButton=n&&!o&&!s,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?Xl`a`:Xl`button`;return aa`
      <${t}
        part="base button"
        class=${qe({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Ut(e?void 0:this.disabled)}
        type=${Ut(e?void 0:this.type)}
        title=${this.title}
        name=${Ut(e?void 0:this.name)}
        value=${Ut(e?void 0:this.value)}
        href=${Ut(e?this.href:void 0)}
        target=${Ut(e?this.target:void 0)}
        download=${Ut(e?this.download:void 0)}
        rel=${Ut(e&&this.rel?this.rel:void 0)}
        role=${Ut(e?void 0:"button")}
        aria-disabled=${Ut(e&&this.disabled?"true":void 0)}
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
    `}};Te.shadowRootOptions={...bt.shadowRootOptions,delegatesFocus:!0};Te.css=[Pu,ia,Wn];x([ke(".button")],Te.prototype,"button",2);x([ke("slot:not([name])")],Te.prototype,"labelSlot",2);x([st()],Te.prototype,"invalid",2);x([st()],Te.prototype,"isIconButton",2);x([E()],Te.prototype,"title",2);x([E({reflect:!0})],Te.prototype,"variant",2);x([E({reflect:!0})],Te.prototype,"appearance",2);x([E({reflect:!0})],Te.prototype,"size",2);x([Ee("size")],Te.prototype,"handleSizeChange",1);x([E({attribute:"with-caret",type:Boolean,reflect:!0})],Te.prototype,"withCaret",2);x([E({attribute:"with-start",type:Boolean})],Te.prototype,"withStart",2);x([E({attribute:"with-end",type:Boolean})],Te.prototype,"withEnd",2);x([E({type:Boolean})],Te.prototype,"disabled",2);x([E({type:Boolean,reflect:!0})],Te.prototype,"loading",2);x([E({type:Boolean,reflect:!0})],Te.prototype,"pill",2);x([E()],Te.prototype,"type",2);x([E({reflect:!0})],Te.prototype,"name",2);x([E({reflect:!0})],Te.prototype,"value",2);x([E({reflect:!0})],Te.prototype,"href",2);x([E()],Te.prototype,"target",2);x([E()],Te.prototype,"rel",2);x([E()],Te.prototype,"download",2);x([E({attribute:"formaction"})],Te.prototype,"formAction",2);x([E({attribute:"formenctype"})],Te.prototype,"formEnctype",2);x([E({attribute:"formmethod"})],Te.prototype,"formMethod",2);x([E({attribute:"formnovalidate",type:Boolean})],Te.prototype,"formNoValidate",2);x([E({attribute:"formtarget"})],Te.prototype,"formTarget",2);x([Ee("disabled",{waitUntilFirstUpdate:!0})],Te.prototype,"handleDisabledChange",1);x([Ee("href")],Te.prototype,"handleHrefChange",1);x([Ee("loading",{waitUntilFirstUpdate:!0})],Te.prototype,"handleLoadingChange",1);Te=x([Be("wa-button")],Te);Te.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nu=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kl=class extends Xe{constructor(){super(...arguments),this.localize=new ht(this)}render(){return fe`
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
    `}};Kl.css=Nu;Kl=x([Be("wa-spinner")],Kl);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fu=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bu=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Du=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yl="",Jl="";function $o(){return Yl||(Yl=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Yl}function Dr(){return Jl||(Jl=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Jl}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var f1="",Ql="";function Hu(){return f1.replace(/\/$/,"")}function g1(e){Ql=e}function ju(){if(!Ql){let e=document.querySelector("[data-fa-kit-code]");e&&g1(e.getAttribute("data-fa-kit-code")||"")}return Ql}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vu="7.3.0";function ec(e,t,n){let o="solid";return t==="chisel"&&(o="chisel-regular"),t==="etch"&&(o="etch-solid"),t==="graphite"&&(o="graphite-thin"),t==="jelly"&&(o="jelly-regular",n==="duo-regular"&&(o="jelly-duo-regular"),n==="fill-regular"&&(o="jelly-fill-regular")),t==="jelly-duo"&&(o="jelly-duo-regular"),t==="jelly-fill"&&(o="jelly-fill-regular"),t==="notdog"&&(n==="solid"&&(o="notdog-solid"),n==="duo-solid"&&(o="notdog-duo-solid")),t==="notdog-duo"&&(o="notdog-duo-solid"),t==="slab"&&((n==="solid"||n==="regular")&&(o="slab-regular"),n==="press-regular"&&(o="slab-press-regular")),t==="slab-press"&&(o="slab-press-regular"),t==="slab-duo"&&(o="slab-duo-regular"),t==="slab-press-duo"&&(o="slab-press-duo-regular"),t==="thumbprint"&&(o="thumbprint-light"),t==="utility"&&(o="utility-semibold"),t==="utility-duo"&&(o="utility-duo-semibold"),t==="utility-fill"&&(o="utility-fill-semibold"),t==="whiteboard"&&(o="whiteboard-semibold"),t==="mosaic"&&(o="mosaic-solid"),t==="pixel"&&(o="pixel-regular"),t==="vellum"&&(o="vellum-solid"),t==="classic"&&(n==="thin"&&(o="thin"),n==="light"&&(o="light"),n==="regular"&&(o="regular"),n==="solid"&&(o="solid")),t==="duotone"&&(n==="thin"&&(o="duotone-thin"),n==="light"&&(o="duotone-light"),n==="regular"&&(o="duotone-regular"),n==="solid"&&(o="duotone")),t==="sharp"&&(n==="thin"&&(o="sharp-thin"),n==="light"&&(o="sharp-light"),n==="regular"&&(o="sharp-regular"),n==="solid"&&(o="sharp-solid")),t==="sharp-duotone"&&(n==="thin"&&(o="sharp-duotone-thin"),n==="light"&&(o="sharp-duotone-light"),n==="regular"&&(o="sharp-duotone-regular"),n==="solid"&&(o="sharp-duotone-solid")),t==="brands"&&(o="brands"),o}function b1(e,t,n){let o=ec(e,t,n),s=Hu();if(s)return`${s}/${o}/${e}.svg`;let r=ju();return r.length>0?`https://ka-p.fontawesome.com/releases/v${Vu}/svgs/${o}/${e}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${Vu}/svgs/${o}/${e}.svg`}var w1={name:"default",resolver:(e,t,n)=>b1(e,t||$o(),n||Dr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let n=t.family||$o(),{variant:o}=t;if(n==="duotone"||n==="sharp-duotone"||n==="notdog-duo"||n==="notdog"&&o==="duo-solid"||n==="jelly-duo"||n==="jelly"&&o==="duo-regular"||n==="utility-duo"||n==="slab-duo"||n==="slab-press-duo"||n==="thumbprint"){let s=[...e.querySelectorAll("path")],r=s.find(a=>!a.hasAttribute("opacity")),i=s.find(a=>a.hasAttribute("opacity"));if(!r||!i)return;if(r.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&r&&i){let a=i.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",a),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},Wu=w1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uu={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function v1(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Hr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Zu=new Map,y1={name:"system",resolver:(e,t="classic",n="solid")=>{let o=a=>{let l=a?.[n]?.[e]??(Hr[n]??Hr.solid)[e]??Hr.regular[e]??Hr.regular["circle-question"];return l?v1(l):""},s=ec(e,$o(),Dr()),r=Uu[s];if(!r)return o();let i=Zu.get(s);return i||(i=r().then(a=>a.default,()=>{}),Zu.set(s,i)),i.then(o)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},jr=y1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var la=[Wu,jr],tc=new Set;function nc(e){tc.add(e)}function oc(e){tc.delete(e)}function Vr(e){return la.find(t=>t.name===e)}function ca(e,t){Gu(e),la.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),tc.forEach(n=>{n.library===e&&n.setIcon()})}function Gu(e){la=la.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:D6}=bu;var Xu=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var qu=e=>e.strings===void 0;var x1={},Ku=(e,t=x1)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wr=Symbol(),da=Symbol(),sc,rc=new Map,wt=class extends Xe{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let n;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=fe`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let o=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(o,this),this.svg}try{if(n=await fetch(e,{mode:"cors"}),!n.ok)return n.status===410?Wr:da}catch{return da}try{let o=document.createElement("div");o.innerHTML=await n.text();let s=o.firstElementChild;if(s?.tagName?.toLowerCase()!=="svg")return Wr;sc||(sc=new DOMParser);let i=sc.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):Wr}catch{return Wr}}}connectedCallback(){super.connectedCallback(),nc(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),oc(this)}async getIconSource(){let e=Vr(this.library),t=this.family||$o();if(this.name&&e){let n=this.canvas==="auto"||this.autoWidth,o;try{o=await e.resolver(this.name,t,this.variant,n)}catch{o=void 0}return{url:o,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),n=t?Vr(this.library):void 0;if(!e){this.svg=null;return}let o=rc.get(e);o||(o=this.resolveIcon(e,n),rc.set(e,o));let s=await o;s===da&&rc.delete(e);let r=await this.getIconSource();if(e===r.url){if(Xu(s)){this.svg=s;return}switch(s){case da:case Wr:this.svg=null,this.dispatchEvent(new Fu);break;default:this.svg=s.cloneNode(!0),n?.mutator?.(this.svg,this),this.dispatchEvent(new Bu)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Vr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let n=this.shadowRoot?.querySelector("svg");n&&t?.mutator?.(n,this)}render(){return this.hasUpdated?this.svg:fe`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};wt.css=Du;x([st()],wt.prototype,"svg",2);x([E({reflect:!0})],wt.prototype,"name",2);x([E({reflect:!0})],wt.prototype,"family",2);x([E({reflect:!0})],wt.prototype,"variant",2);x([E({reflect:!0})],wt.prototype,"canvas",2);x([E({attribute:"auto-width",type:Boolean,reflect:!0})],wt.prototype,"autoWidth",2);x([E({attribute:"swap-opacity",type:Boolean,reflect:!0})],wt.prototype,"swapOpacity",2);x([E()],wt.prototype,"src",2);x([E()],wt.prototype,"label",2);x([E({reflect:!0})],wt.prototype,"library",2);x([E({type:Number,reflect:!0})],wt.prototype,"rotate",2);x([E({type:String,reflect:!0})],wt.prototype,"flip",2);x([E({type:String,reflect:!0})],wt.prototype,"animation",2);x([Ee("label")],wt.prototype,"handleLabelChange",1);x([Ee(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],wt.prototype,"setIcon",1);wt=x([Be("wa-icon")],wt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yu=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ju=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qu=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");let o={observedAttributes:["required"],message:t?.validationMessage,checkValidity(s){let r={message:"",isValid:!0,invalidKeys:[]};return(s.required??s.hasAttribute("required"))&&!s[n]&&(r.message=typeof o.message=="function"?o.message(s):o.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return o};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ds=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hs=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var js=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vs=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ws=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var os=[];function pa(e){Us(e),os.push(e)}function Us(e){for(let t=os.length-1;t>=0;t--)if(os[t]===e){os.splice(t,1);break}}function ua(e){return os.length>0&&os[os.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function io(e,t){return new Promise(n=>{function o(s){s.target===e&&(e.removeEventListener(t,o),n())}e.addEventListener(t,o)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function ic(e,t,n){return e.animate(t,n).finished.catch(()=>{})}async function Zs(e,t){e.getAnimations(),e.classList.add(t),await new Promise(o=>requestAnimationFrame(()=>o()));let n=[];for(let o of e.getAnimations())o instanceof CSSAnimation&&o.effect?.getComputedTiming().endTime!==1/0&&n.push(o.finished);await Promise.allSettled(n),e.classList.remove(t)}function ac(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ur=class extends jn{constructor(t){if(super(t),this.it=Ge,t.type!==rn.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ge||t==null)return this._t=void 0,this.it=t;if(t===Et)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let n=[t];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}};Ur.directiveName="unsafeHTML",Ur.resultType=1;var eh=So(Ur);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oe=class extends bt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Eo(this,"hint","label"),this.localize=new ht(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>fe`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,n=t.closest('[part~="clear-button"]')!==null,o=t.closest("wa-button")!==null;if(!(n||o)){if(e.key==="Escape"&&this.open&&ua(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.getAllOptions(),r=s.indexOf(this.currentOption),i=Math.max(0,r);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=r+1,i>s.length-1&&(i=0)):e.key==="ArrowUp"?(i=r-1,i<0&&(i=s.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=s.length-1),this.setCurrentOption(s[i])}if(e.key?.length===1||e.key==="Backspace"){let s=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let r of s)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[Qu({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((n,o)=>n===t[o])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let n=this._value;this._value=e??null,this.rawValuesEqual(n,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(n=>!n.disabled).map(n=>n.value));let t=e;return e!=null&&(t=e.filter(n=>this.optionValues.has(n)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Vn(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(n=>n.hasAttribute("selected")||n.defaultSelected);if(t.length>0){let n=t.map(o=>o.value);this._defaultValue=this.multiple?n:n[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),pa(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Us(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let n=e.composedPath().some(o=>o instanceof Element&&o.tagName.toLowerCase()==="wa-button");this.disabled||n||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Ju),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let n=e.target.closest("wa-option");n&&!n.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(n):this.setSelectedOptions(n),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let n=t;if(!n){let o=e.target.closest("wa-tag[data-value]");if(o){let s=o.dataset.value;n=this.selectedOptions.find(r=>r.value===s)}}n&&(this.toggleOptionSelection(n,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(n=>{n.current=!1,n.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&ts(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(o=>{n.includes(o)||(o.selected=!1)}),n.length&&n.forEach(o=>o.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return i.hasAttribute("selected")||i.defaultSelected||i.selected||l?.includes(i.value)}return i.selected}),n=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())n.has(i)||this.selectionOrder.delete(i);let s=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,s++);this.selectedOptions=t.sort((i,a)=>{let l=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let r=new Set(this.selectedOptions.map(i=>i.value));if(r.size>0||this._value){let i=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...r),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return n?typeof n=="string"?eh(n):n:null}else if(t===this.maxOptionsVisible)return fe`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Hs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Zs(this.popup.popup,"show"),this.currentOption&&ts(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Ws)}else{let e=new js;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Zs(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Vs)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,io(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,io(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return fe`
      <div
        part="form-control"
        class=${qe({"form-control":!0,"form-control-has-label":n})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${qe({label:!0,"has-label":n})}
          aria-hidden=${n?"false":"true"}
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
          class=${qe({"has-slotted":o})}
          aria-hidden=${o?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};Oe.css=[Yu,Ds,Wn];x([ke(".select")],Oe.prototype,"popup",2);x([ke(".combobox")],Oe.prototype,"combobox",2);x([ke(".display-input")],Oe.prototype,"displayInput",2);x([ke(".value-input")],Oe.prototype,"valueInput",2);x([ke(".listbox")],Oe.prototype,"listbox",2);x([st()],Oe.prototype,"displayLabel",2);x([st()],Oe.prototype,"currentOption",2);x([st()],Oe.prototype,"selectedOptions",2);x([E({reflect:!0})],Oe.prototype,"name",2);x([E({attribute:!1})],Oe.prototype,"defaultValue",1);x([E({attribute:"value",reflect:!1})],Oe.prototype,"value",1);x([E({reflect:!0})],Oe.prototype,"size",2);x([Ee("size")],Oe.prototype,"handleSizeChange",1);x([E()],Oe.prototype,"placeholder",2);x([E({type:Boolean,reflect:!0})],Oe.prototype,"multiple",2);x([E({attribute:"max-options-visible",type:Number})],Oe.prototype,"maxOptionsVisible",2);x([E({type:Boolean})],Oe.prototype,"disabled",2);x([E({attribute:"with-clear",type:Boolean})],Oe.prototype,"withClear",2);x([E({type:Boolean,reflect:!0})],Oe.prototype,"open",2);x([E({reflect:!0})],Oe.prototype,"appearance",2);x([E({type:Boolean,reflect:!0})],Oe.prototype,"pill",2);x([E()],Oe.prototype,"label",2);x([E({reflect:!0})],Oe.prototype,"placement",2);x([E({attribute:"hint"})],Oe.prototype,"hint",2);x([E({attribute:"with-label",type:Boolean})],Oe.prototype,"withLabel",2);x([E({attribute:"with-hint",type:Boolean})],Oe.prototype,"withHint",2);x([E({type:Boolean,reflect:!0})],Oe.prototype,"required",2);x([E({attribute:!1})],Oe.prototype,"getTag",2);x([Ee("disabled",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleDisabledChange",1);x([Ee("value",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleValueChange",1);x([Ee("open",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleOpenChange",1);Oe=x([Be("wa-select")],Oe);Oe.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var th=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ao=class extends Xe{constructor(){super(...arguments),this.localize=new ht(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Vn(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new th)}render(){return fe`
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
    `}};ao.css=[nh,ia,Wn];x([E({reflect:!0})],ao.prototype,"variant",2);x([E({reflect:!0})],ao.prototype,"appearance",2);x([E({reflect:!0})],ao.prototype,"size",2);x([Ee("size")],ao.prototype,"handleSizeChange",1);x([E({type:Boolean,reflect:!0})],ao.prototype,"pill",2);x([E({attribute:"with-remove",type:Boolean})],ao.prototype,"withRemove",2);ao=x([Be("wa-tag")],ao);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Zr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(s=>Zr(s,--t)).join("");let n=e;if(n.nodeType===Node.TEXT_NODE)return n.textContent??"";if(n.nodeType===Node.ELEMENT_NODE){let o=n;if(o.hasAttribute("slot")||o.matches("style, script"))return"";if(o instanceof HTMLSlotElement){let s=o.assignedNodes({flatten:!0});if(s.length>0)return Zr(s,--t)}return t>-1?Zr(o,--t):o.textContent??""}return n.hasChildNodes()?Zr(n.childNodes,--t):""}var Cn=class extends Xe{constructor(){super(...arguments),this.localize=new ht(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Zr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Ge):fe`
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
    `}};Cn.css=oh;x([ke(".label")],Cn.prototype,"defaultSlot",2);x([st()],Cn.prototype,"current",2);x([E({reflect:!0})],Cn.prototype,"value",2);x([E({type:Boolean})],Cn.prototype,"disabled",2);x([E({type:Boolean,attribute:!1})],Cn.prototype,"selected",2);x([E({type:Boolean,attribute:"selected"})],Cn.prototype,"defaultSelected",2);x([E()],Cn.prototype,"label",1);Cn=x([Be("wa-option")],Cn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sh=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rh=Ce`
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
`;var Un=Math.min,En=Math.max,Xr=Math.round,qr=Math.floor,Zn=e=>({x:e,y:e}),k1={left:"right",right:"left",bottom:"top",top:"bottom"};function lc(e,t,n){return En(e,Un(t,n))}function ss(e,t){return typeof e=="function"?e(t):e}function Lo(e){return e.split("-")[0]}function rs(e){return e.split("-")[1]}function cc(e){return e==="x"?"y":"x"}function ma(e){return e==="y"?"height":"width"}function Gn(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function fa(e){return cc(Gn(e))}function lh(e,t,n){n===void 0&&(n=!1);let o=rs(e),s=fa(e),r=ma(s),i=s==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[r]>t.floating[r]&&(i=Gr(i)),[i,Gr(i)]}function ch(e){let t=Gr(e);return[ha(e),t,ha(t)]}function ha(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var ih=["left","right"],ah=["right","left"],S1=["top","bottom"],C1=["bottom","top"];function E1(e,t,n){switch(e){case"top":case"bottom":return n?t?ah:ih:t?ih:ah;case"left":case"right":return t?S1:C1;default:return[]}}function dh(e,t,n,o){let s=rs(e),r=E1(Lo(e),n==="start",o);return s&&(r=r.map(i=>i+"-"+s),t&&(r=r.concat(r.map(ha)))),r}function Gr(e){let t=Lo(e);return k1[t]+e.slice(t.length)}function $1(e){var t,n,o,s;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(s=e.left)!=null?s:0}}function dc(e){return typeof e!="number"?$1(e):{top:e,right:e,bottom:e,left:e}}function is(e){let{x:t,y:n,width:o,height:s}=e;return{width:o,height:s,top:n,left:t,right:t+o,bottom:n+s,x:t,y:n}}function ph(e,t,n){let{reference:o,floating:s}=e,r=Gn(t),i=fa(t),a=ma(i),l=Lo(t),c=r==="y",p=o.x+o.width/2-s.width/2,d=o.y+o.height/2-s.height/2,u=o[a]/2-s[a]/2,h;switch(l){case"top":h={x:p,y:o.y-s.height};break;case"bottom":h={x:p,y:o.y+o.height};break;case"right":h={x:o.x+o.width,y:d};break;case"left":h={x:o.x-s.width,y:d};break;default:h={x:o.x,y:o.y}}let f=rs(t);return f&&(h[i]+=u*(f==="end"?1:-1)*(n&&c?-1:1)),h}async function uh(e,t){var n;t===void 0&&(t={});let{x:o,y:s,platform:r,rects:i,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:h=0}=ss(t,e),f=dc(h),g=a[u?d==="floating"?"reference":"floating":d],w=is(await r.getClippingRect({element:(n=await(r.isElement==null?void 0:r.isElement(g)))==null||n?g:g.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),y=d==="floating"?{x:o,y:s,width:i.floating.width,height:i.floating.height}:i.reference,b=await(r.getOffsetParent==null?void 0:r.getOffsetParent(a.floating)),v=await(r.isElement==null?void 0:r.isElement(b))&&await(r.getScale==null?void 0:r.getScale(b))||{x:1,y:1},k=is(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:b,strategy:l}):y);return{top:(w.top-k.top+f.top)/v.y,bottom:(k.bottom-w.bottom+f.bottom)/v.y,left:(w.left-k.left+f.left)/v.x,right:(k.right-w.right+f.right)/v.x}}var L1=50,hh=async(e,t,n)=>{let{placement:o="bottom",strategy:s="absolute",middleware:r=[],platform:i}=n,a=i.detectOverflow?i:{...i,detectOverflow:uh},l=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:s}),{x:p,y:d}=ph(c,o,l),u=o,h=0,f={};for(let m=0;m<r.length;m++){let g=r[m];if(!g)continue;let{name:w,fn:y}=g,{x:b,y:v,data:k,reset:C}=await y({x:p,y:d,initialPlacement:o,placement:u,strategy:s,middlewareData:f,rects:c,platform:a,elements:{reference:e,floating:t}});p=b??p,d=v??d,f[w]={...f[w],...k},C&&h<L1&&(h++,typeof C=="object"&&(C.placement&&(u=C.placement),C.rects&&(c=C.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:s}):C.rects),{x:p,y:d}=ph(c,u,l)),m=-1)}return{x:p,y:d,placement:u,strategy:s,middlewareData:f}},mh=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:s,rects:r,platform:i,elements:a,middlewareData:l}=t,{element:c,padding:p=0}=ss(e,t)||{};if(c==null)return{};let d=dc(p),u={x:n,y:o},h=fa(s),f=ma(h),m=await i.getDimensions(c),g=h==="y",w=g?"top":"left",y=g?"bottom":"right",b=g?"clientHeight":"clientWidth",v=r.reference[f]+r.reference[h]-u[h]-r.floating[f],k=u[h]-r.reference[h],C=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),R=C?C[b]:0;(!R||!await(i.isElement==null?void 0:i.isElement(C)))&&(R=a.floating[b]||r.floating[f]);let L=v/2-k/2,Z=R/2-m[f]/2-1,G=Un(d[w],Z),ue=Un(d[y],Z),Le=R-m[f]-ue,ve=R/2-m[f]/2+L,_=lc(G,ve,Le),B=!l.arrow&&rs(s)!=null&&ve!==_&&r.reference[f]/2-(ve<G?G:ue)-m[f]/2<0,X=B?ve<G?ve-G:ve-Le:0;return{[h]:u[h]+X,data:{[h]:_,centerOffset:ve-_-X,...B&&{alignmentOffset:X}},reset:B}}});var fh=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:s,middlewareData:r,rects:i,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:m=!0,...g}=ss(e,t);if((n=r.arrow)!=null&&n.alignmentOffset)return{};let w=Lo(s),y=Gn(a),b=Lo(a)===a,v=await(l.isRTL==null?void 0:l.isRTL(c.floating)),k=u||(b||!m?[Gr(a)]:ch(a)),C=f!=="none";!u&&C&&k.push(...dh(a,m,f,v));let R=[a,...k],L=await l.detectOverflow(t,g),Z=[],G=((o=r.flip)==null?void 0:o.overflows)||[];if(p&&Z.push(L[w]),d){let _=lh(s,i,v);Z.push(L[_[0]],L[_[1]])}if(G=[...G,{placement:s,overflows:Z}],!Z.every(_=>_<=0)){var ue,Le;let _=(((ue=r.flip)==null?void 0:ue.index)||0)+1,B=R[_];if(B&&(!(d==="alignment"?y!==Gn(B):!1)||G.every(Y=>Gn(Y.placement)===y?Y.overflows[0]>0:!0)))return{data:{index:_,overflows:G},reset:{placement:B}};let X=(Le=G.filter(ee=>ee.overflows[0]<=0).sort((ee,Y)=>ee.overflows[1]-Y.overflows[1])[0])==null?void 0:Le.placement;if(!X)switch(h){case"bestFit":{var ve;let ee=(ve=G.filter(Y=>{if(C){let Q=Gn(Y.placement);return Q===y||Q==="y"}return!0}).map(Y=>[Y.placement,Y.overflows.filter(Q=>Q>0).reduce((Q,We)=>Q+We,0)]).sort((Y,Q)=>Y[1]-Q[1])[0])==null?void 0:ve[0];ee&&(X=ee);break}case"initialPlacement":X=a;break}if(s!==X)return{reset:{placement:X}}}return{}}}};var A1=new Set(["left","top"]);async function M1(e,t){let{placement:n,platform:o,elements:s}=e,r=await(o.isRTL==null?void 0:o.isRTL(s.floating)),i=Lo(n),a=rs(n),l=Gn(n)==="y",c=A1.has(i)?-1:1,p=r&&l?-1:1,d=ss(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof f=="number"&&(h=a==="end"?f*-1:f),l?{x:h*p,y:u*c}:{x:u*c,y:h*p}}var gh=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:s,y:r,placement:i,middlewareData:a}=t,l=await M1(t,e);return i===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:s+l.x,y:r+l.y,data:{...l,placement:i}}}}},bh=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:s,platform:r}=t,{mainAxis:i=!0,crossAxis:a=!1,limiter:l={fn:y=>{let{x:b,y:v}=y;return{x:b,y:v}}},...c}=ss(e,t),p={x:n,y:o},d=await r.detectOverflow(t,c),u=Gn(s),h=cc(u),f=p[h],m=p[u],g=(y,b)=>lc(b+d[y==="y"?"top":"left"],b,b-d[y==="y"?"bottom":"right"]);i&&(f=g(h,f)),a&&(m=g(u,m));let w=l.fn({...t,[h]:f,[u]:m});return{...w,data:{x:w.x-n,y:w.y-o,enabled:{[h]:i,[u]:a}}}}}};var wh=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:s,elements:r}=t,{apply:i=()=>{},...a}=ss(e,t),l=await s.detectOverflow(t,a),c=Lo(n),p=rs(n),d=Gn(n)==="y",{width:u,height:h}=o.floating,f,m;c==="top"||c==="bottom"?(f=c,m=p===(await(s.isRTL==null?void 0:s.isRTL(r.floating))?"start":"end")?"left":"right"):(m=c,f=p==="end"?"top":"bottom");let g=h-l.top-l.bottom,w=u-l.left-l.right,y=Un(h-l[f],g),b=Un(u-l[m],w),v=t.middlewareData.shift,k=!v,C=y,R=b;v!=null&&v.enabled.x&&(R=w),v!=null&&v.enabled.y&&(C=g),k&&!p&&(d?R=u-2*En(l.left,l.right):C=h-2*En(l.top,l.bottom)),await i({...t,availableWidth:R,availableHeight:C});let L=await s.getDimensions(r.floating);return u!==L.width||h!==L.height?{reset:{rects:!0}}:{}}}};function ga(){return typeof window<"u"}function ls(e){return yh(e)?(e.nodeName||"").toLowerCase():"#document"}function Zt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Xn(e){var t;return(t=(yh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function yh(e){return ga()?e instanceof Node||e instanceof Zt(e).Node:!1}function $n(e){return ga()?e instanceof Element||e instanceof Zt(e).Element:!1}function co(e){return ga()?e instanceof HTMLElement||e instanceof Zt(e).HTMLElement:!1}function vh(e){return!ga()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Zt(e).ShadowRoot}function Kr(e){let{overflow:t,overflowX:n,overflowY:o,display:s}=Ln(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&s!=="inline"&&s!=="contents"}function xh(e){return/^(table|td|th)$/.test(ls(e))}function Yr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var T1=/transform|translate|scale|rotate|perspective|filter/,O1=/paint|layout|strict|content/,as=e=>!!e&&e!=="none",pc;function Gs(e){let t=$n(e)?Ln(e):e;return as(t.transform)||as(t.translate)||as(t.scale)||as(t.rotate)||as(t.perspective)||!ba()&&(as(t.backdropFilter)||as(t.filter))||T1.test(t.willChange||"")||O1.test(t.contain||"")}function kh(e){let t=Ao(e);for(;co(t)&&!Xs(t);){if(Gs(t))return t;if(Yr(t))return null;t=Ao(t)}return null}function ba(){return pc==null&&(pc=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),pc}function Xs(e){return/^(html|body|#document)$/.test(ls(e))}function Ln(e){return Zt(e).getComputedStyle(e)}function Jr(e){return $n(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ao(e){if(ls(e)==="html")return e;let t=e.assignedSlot||e.parentNode||vh(e)&&e.host||Xn(e);return vh(t)?t.host:t}function Sh(e){let t=Ao(e);return Xs(t)?(e.ownerDocument||e).body:co(t)&&Kr(t)?t:Sh(t)}function lo(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let s=Sh(e),r=s===((o=e.ownerDocument)==null?void 0:o.body),i=Zt(s);if(r){let a=wa(i);return t.concat(i,i.visualViewport||[],Kr(s)?s:[],a&&n?lo(a):[])}else return t.concat(s,lo(s,[],n))}function wa(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function $h(e){let t=Ln(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,s=co(e),r=s?e.offsetWidth:n,i=s?e.offsetHeight:o,a=Xr(n)!==r||Xr(o)!==i;return a&&(n=r,o=i),{width:n,height:o,$:a}}function hc(e){return $n(e)?e:e.contextElement}function qs(e){let t=hc(e);if(!co(t))return Zn(1);let n=t.getBoundingClientRect(),{width:o,height:s,$:r}=$h(t),i=(r?Xr(n.width):n.width)/o,a=(r?Xr(n.height):n.height)/s;return(!i||!Number.isFinite(i))&&(i=1),(!a||!Number.isFinite(a))&&(a=1),{x:i,y:a}}var _1=Zn(0);function Lh(e){let t=Zt(e);return!ba()||!t.visualViewport?_1:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function R1(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===Zt(e)}function cs(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let s=e.getBoundingClientRect(),r=hc(e),i=Zn(1);t&&(o?$n(o)&&(i=qs(o)):i=qs(e));let a=R1(r,n,o)?Lh(r):Zn(0),l=(s.left+a.x)/i.x,c=(s.top+a.y)/i.y,p=s.width/i.x,d=s.height/i.y;if(r&&o){let u=Zt(r),h=$n(o)?Zt(o):o,f=u,m=wa(f);for(;m&&h!==f;){let g=qs(m),w=m.getBoundingClientRect(),y=Ln(m),b=w.left+(m.clientLeft+parseFloat(y.paddingLeft))*g.x,v=w.top+(m.clientTop+parseFloat(y.paddingTop))*g.y;l*=g.x,c*=g.y,p*=g.x,d*=g.y,l+=b,c+=v,f=Zt(m),m=wa(f)}}return is({width:p,height:d,x:l,y:c})}function va(e,t){let n=Jr(e).scrollLeft;return t?t.left+n:cs(Xn(e)).left+n}function Ah(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-va(e,n),s=n.top+t.scrollTop;return{x:o,y:s}}function P1(e){let{elements:t,rect:n,offsetParent:o,strategy:s}=e,r=s==="fixed",i=Xn(o),a=t?Yr(t.floating):!1;if(o===i||a&&r)return n;let l={scrollLeft:0,scrollTop:0},c=Zn(1),p=Zn(0),d=co(o);if((d||!r)&&((ls(o)!=="body"||Kr(i))&&(l=Jr(o)),d)){let h=cs(o);c=qs(o),p.x=h.x+o.clientLeft,p.y=h.y+o.clientTop}let u=i&&!d&&!r?Ah(i,l):Zn(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-l.scrollLeft*c.x+p.x+u.x,y:n.y*c.y-l.scrollTop*c.y+p.y+u.y}}function I1(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function z1(e){let t=Jr(e),n=e.ownerDocument.body,o=En(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),s=En(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),r=-t.scrollLeft+va(e),i=-t.scrollTop;return Ln(n).direction==="rtl"&&(r+=En(e.clientWidth,n.clientWidth)-o),{width:o,height:s,x:r,y:i}}var N1=25;function F1(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",s=Zt(e),r=Xn(e),i=s.visualViewport,a=r.clientWidth,l=r.clientHeight,c=0,p=0;if(i){let u=!ba()||t==="fixed";o?u||(c=-i.offsetLeft,p=-i.offsetTop):(a=i.width,l=i.height,u&&(c=i.offsetLeft,p=i.offsetTop))}if(va(r)<=0){let u=r.ownerDocument,h=u.body,f=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,g=Math.abs(r.clientWidth-h.clientWidth-m),w=getComputedStyle(r).scrollbarGutter==="stable both-edges"?g/2:g;w<=N1&&(a-=w)}return{width:a,height:l,x:c,y:p}}function B1(e,t){let n=cs(e,!0,t==="fixed"),o=n.top+e.clientTop,s=n.left+e.clientLeft,r=qs(e),i=e.clientWidth*r.x,a=e.clientHeight*r.y,l=s*r.x,c=o*r.y;return{width:i,height:a,x:l,y:c}}function Ch(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=F1(e,n,t);else if(t==="document")o=z1(Xn(e));else if($n(t))o=B1(t,n);else{let s=Lh(e);o={x:t.x-s.x,y:t.y-s.y,width:t.width,height:t.height}}return is(o)}function D1(e,t){let n=t.get(e);if(n)return n;let o=lo(e,[],!1).filter(a=>$n(a)&&ls(a)!=="body"),s=null,r=Ln(e).position==="fixed",i=r?Ao(e):e;for(;$n(i)&&!Xs(i);){let a=Ln(i),l=Gs(i),c=s?s.position:r?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(d=>d!==i):s=a,i=Ao(i)}return t.set(e,o),o}function H1(e){let{element:t,boundary:n,rootBoundary:o,strategy:s}=e,i=[...n==="clippingAncestors"?Yr(t)?[]:D1(t,this._c):[].concat(n),o],a=Ch(t,i[0],s),l=a.top,c=a.right,p=a.bottom,d=a.left;for(let u=1;u<i.length;u++){let h=Ch(t,i[u],s);l=En(h.top,l),c=Un(h.right,c),p=Un(h.bottom,p),d=En(h.left,d)}return{width:c-d,height:p-l,x:d,y:l}}function j1(e){let{width:t,height:n}=$h(e);return{width:t,height:n}}function V1(e,t,n){let o=co(t),s=Xn(t),r=n==="fixed",i=cs(e,!0,r,t),a={scrollLeft:0,scrollTop:0},l=Zn(0);if((o||!r)&&((ls(t)!=="body"||Kr(s))&&(a=Jr(t)),o)){let u=cs(t,!0,r,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!o&&s&&(l.x=va(s));let c=s&&!o&&!r?Ah(s,a):Zn(0),p=i.left+a.scrollLeft-l.x-c.x,d=i.top+a.scrollTop-l.y-c.y;return{x:p,y:d,width:i.width,height:i.height}}function uc(e){return Ln(e).position==="static"}function Eh(e,t){if(!co(e)||Ln(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Xn(e)===n&&(n=n.ownerDocument.body),n}function Mh(e,t){let n=Zt(e);if(Yr(e))return n;if(!co(e)){let s=Ao(e);for(;s&&!Xs(s);){if($n(s)&&!uc(s))return s;s=Ao(s)}return n}let o=Eh(e,t);for(;o&&xh(o)&&uc(o);)o=Eh(o,t);return o&&Xs(o)&&uc(o)&&!Gs(o)?n:o||kh(e)||n}var W1=async function(e){let t=this.getOffsetParent||Mh,n=this.getDimensions,o=await n(e.floating);return{reference:V1(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function U1(e){return Ln(e).direction==="rtl"}var Qr={convertOffsetParentRelativeRectToViewportRelativeRect:P1,getDocumentElement:Xn,getClippingRect:H1,getOffsetParent:Mh,getElementRects:W1,getClientRects:I1,getDimensions:j1,getScale:qs,isElement:$n,isRTL:U1};function Th(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Z1(e,t,n){let o=null,s,r=Xn(e);function i(){var p;clearTimeout(s),(p=o)==null||p.disconnect(),o=null}function a(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),i();let u=e.getBoundingClientRect(),{left:h,top:f,width:m,height:g}=u;if(p||t(),!m||!g)return;let w=qr(f),y=qr(r.clientWidth-(h+m)),b=qr(r.clientHeight-(f+g)),v=qr(h),C={rootMargin:-w+"px "+-y+"px "+-b+"px "+-v+"px",threshold:En(0,Un(1,d))||1},R=!0;function L(Z){let G=Z[0].intersectionRatio;if(!Th(u,e.getBoundingClientRect()))return a();if(G!==d){if(!R)return a();G?a(!1,G):s=setTimeout(()=>{a(!1,1e-7)},1e3)}R=!1}try{o=new IntersectionObserver(L,{...C,root:r.ownerDocument})}catch{o=new IntersectionObserver(L,C)}o.observe(e)}let l=Zt(e),c=()=>a(n);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),i()}}function Oh(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:s=!0,ancestorResize:r=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=o,c=hc(e),p=s||r?[...c?lo(c):[],...t?lo(t):[]]:[];p.forEach(w=>{s&&w.addEventListener("scroll",n),r&&w.addEventListener("resize",n)});let d=c&&a?Z1(c,n,r):null,u=-1,h=null;i&&(h=new ResizeObserver(w=>{let[y]=w;y&&y.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var b;(b=h)==null||b.observe(t)})),n()}),c&&!l&&h.observe(c),t&&h.observe(t));let f,m=l?cs(e):null;l&&g();function g(){let w=cs(e);m&&!Th(m,w)&&n(),m=w,f=requestAnimationFrame(g)}return n(),()=>{var w;p.forEach(y=>{s&&y.removeEventListener("scroll",n),r&&y.removeEventListener("resize",n)}),d?.(),(w=h)==null||w.disconnect(),h=null,l&&cancelAnimationFrame(f)}}var _h=gh;var Rh=bh,Ph=fh,mc=wh;var Ih=mh;var zh=(e,t,n)=>{let o=new Map,s=n??{},r={...Qr,...s.platform,_c:o};return hh(e,t,{...s,platform:r})};function Nh(e){return G1(e)}function fc(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function G1(e){for(let t=e;t;t=fc(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=fc(e);t;t=fc(t)){if(!(t instanceof Element))continue;let n=getComputedStyle(t);if(n.display!=="contents"&&(n.position!=="static"||Gs(n)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Fh(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var X1=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),De=class extends Xe{constructor(){super(...arguments),this.localize=new ht(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes("top")||this.placement.includes("bottom"),o=0,s=0,r=0,i=0,a=0,l=0,c=0,p=0;n?e.top<t.top?(o=e.left,s=e.bottom,r=e.right,i=e.bottom,a=t.left,l=t.top,c=t.right,p=t.top):(o=t.left,s=t.bottom,r=t.right,i=t.bottom,a=e.left,l=e.top,c=e.right,p=e.top):e.left<t.left?(o=e.right,s=e.top,r=t.left,i=t.top,a=e.right,l=e.bottom,c=t.left,p=t.bottom):(o=t.right,s=t.top,r=e.left,i=e.top,a=t.right,l=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=X1,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Fh(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Oh(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[_h({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(mc({apply:({rects:o})=>{let s=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${o.reference.width}px`:"",this.popup.style.height=r?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Fh(this.anchor)&&this.boundary==="scroll"&&(t=lo(this.anchorEl).filter(o=>o instanceof Element)),this.flip&&e.push(Ph({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(Rh({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(mc({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(Ih({element:this.arrowEl,padding:this.arrowPadding}));let n=this.SUPPORTS_POPOVER?o=>Qr.getOffsetParent(o,Nh):Qr.getOffsetParent;zh(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Qr,getOffsetParent:n}}).then(({x:o,y:s,middlewareData:r,placement:i})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${o}px`,top:`${s}px`}),this.arrow){let c=r.arrow.x,p=r.arrow.y,d="",u="",h="",f="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?m:"",f=a?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":m,f=a?m:"",h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:h,left:f,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new sh)}render(){return fe`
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
        ${this.arrow?fe`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};De.css=rh;x([ke(".popup")],De.prototype,"popup",2);x([ke(".arrow")],De.prototype,"arrowEl",2);x([E({attribute:!1,type:Boolean})],De.prototype,"SUPPORTS_POPOVER",2);x([E()],De.prototype,"anchor",2);x([E({type:Boolean,reflect:!0})],De.prototype,"active",2);x([E({reflect:!0})],De.prototype,"placement",2);x([E()],De.prototype,"boundary",2);x([E({type:Number})],De.prototype,"distance",2);x([E({type:Number})],De.prototype,"skidding",2);x([E({type:Boolean})],De.prototype,"arrow",2);x([E({attribute:"arrow-placement"})],De.prototype,"arrowPlacement",2);x([E({attribute:"arrow-padding",type:Number})],De.prototype,"arrowPadding",2);x([E({type:Boolean})],De.prototype,"flip",2);x([E({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],De.prototype,"flipFallbackPlacements",2);x([E({attribute:"flip-fallback-strategy"})],De.prototype,"flipFallbackStrategy",2);x([E({type:Object})],De.prototype,"flipBoundary",2);x([E({attribute:"flip-padding",type:Number})],De.prototype,"flipPadding",2);x([E({type:Boolean})],De.prototype,"shift",2);x([E({type:Object})],De.prototype,"shiftBoundary",2);x([E({attribute:"shift-padding",type:Number})],De.prototype,"shiftPadding",2);x([E({attribute:"auto-size"})],De.prototype,"autoSize",2);x([E()],De.prototype,"sync",2);x([E({type:Object})],De.prototype,"autoSizeBoundary",2);x([E({attribute:"auto-size-padding",type:Number})],De.prototype,"autoSizePadding",2);x([E({attribute:"hover-bridge",type:Boolean})],De.prototype,"hoverBridge",2);De=x([Be("wa-popup")],De);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qn=class extends Xe{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){ya(e.target)?.classList.add("button-focus")}handleBlur(e){ya(e.target)?.classList.remove("button-focus")}handleMouseOver(e){ya(e.target)?.classList.add("button-hover")}handleMouseOut(e){ya(e.target)?.classList.remove("button-hover")}render(){return fe`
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
    `}};qn.css=[Bh];x([ke("slot")],qn.prototype,"defaultSlot",2);x([st()],qn.prototype,"disableRole",2);x([st()],qn.prototype,"hasOutlined",2);x([E()],qn.prototype,"label",2);x([E({reflect:!0})],qn.prototype,"orientation",2);x([Ee(["label","disableRole"])],qn.prototype,"handleLabelChange",1);qn=x([Be("wa-button-group")],qn);function ya(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var It=class extends Xe{constructor(){super(...arguments),this.localize=new ht(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let n of t)n.type==="attributes"&&n.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(o=>{if(!(o instanceof HTMLElement))return!1;let s=o.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(s)?!0:o instanceof bt?!("disabled"in o)||!o.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(n=>{n!==this&&n.open&&(n.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Hs;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let n=ac(getComputedStyle(this.body).getPropertyValue("--show-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ic(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Ws)}else{let t=new js;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let n=ac(getComputedStyle(this.body).getPropertyValue("--hide-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ic(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Vs)}}async show(){if(!(this.open||this.disabled))return this.open=!0,io(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,io(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return fe`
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
    `}};It.css=Dh;x([ke("details")],It.prototype,"details",2);x([ke("summary")],It.prototype,"header",2);x([ke(".body")],It.prototype,"body",2);x([ke(".expand-icon-slot")],It.prototype,"expandIconSlot",2);x([st()],It.prototype,"isAnimating",2);x([E({type:Boolean,reflect:!0})],It.prototype,"open",2);x([E()],It.prototype,"summary",2);x([E({reflect:!0})],It.prototype,"name",2);x([E({type:Boolean,reflect:!0})],It.prototype,"disabled",2);x([E({reflect:!0})],It.prototype,"appearance",2);x([E({attribute:"icon-placement",reflect:!0})],It.prototype,"iconPlacement",2);x([Ee("open",{waitUntilFirstUpdate:!0})],It.prototype,"handleOpenChange",1);It=x([Be("wa-details")],It);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*gc(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*gc(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function jh(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&J1(t)})}var q1=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),K1=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Y1=e=>{let t=e?.localName;if(!t||!!!q1.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let o=e.type;return!!K1.get(o)};function J1(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),o=n.find(s=>s.type==="submit");if(o){if(o.matches(":disabled"))return;["input","button"].includes(o.localName)?t.requestSubmit(o):o.click();return}n.filter(Y1).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Q1(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var bc=typeof window<"u"&&"ontouchstart"in window,ei=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;this.isDragging||!bc&&n.buttons>1||(this.isDragging=!0,n instanceof PointerEvent&&Q1(this.element,n),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(o,s))},this.handleDragStop=n=>{let o="changedTouches"in n?n.changedTouches[0].clientX:n.clientX,s="changedTouches"in n?n.changedTouches[0].clientY:n.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(o,s)},this.handleDragMove=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;window.getSelection()?.removeAllRanges(),this.options.move(o,s)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),bc&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),bc&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var Vh="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Wh=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=Vh[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ln(e,t,n){let o=s=>Object.is(s,-0)?0:s;return e<t?o(t):e>n?o(n):o(e)}function Uh(e=""){return`${e}${Wh()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Zh="important",e2=" !"+Zh,ds=So(class extends jn{constructor(e){if(super(e),e.type!==rn.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let o=e[n];return o==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?n.removeProperty(o):n[o]=null);for(let o in t){let s=t[o];if(s!=null){this.ft.add(o);let r=typeof s=="string"&&s.endsWith(e2);o.includes("-")||r?n.setProperty(o,r?s.slice(0,-11):s,r?Zh:""):n[o]=s}}return Et}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function wc(e,t,n){let o=(e-t)/n;return Math.abs(o-Math.round(o))>1e-9}var t2=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},n=(o,s,r,i)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(s),a.max=String(r),a.step=String(i),a.value=String(o),a.checkValidity(),a.validationMessage};if(e.isRange){let o=e.minValue,s=e.maxValue;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(s>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(s,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let r=wc(o,e.min,e.step),i=wc(s,e.min,e.step);if(r||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=r?o:s;return t.message=n(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let o=e.value;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(o>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&wc(o,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=n(o,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),Ae=class extends bt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Eo(this,"hint","label"),this.localize=new ht(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,t2()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return ln(t,this.min,this.max)}let e=this._value??this.defaultValue;return ln(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Vn(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new ei(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new ei(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new ei(this.track,{start:(t,n)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let o=this.getValueFromCoordinates(t,n),s=Math.abs(o-this.minValue),r=Math.abs(o-this.maxValue);if(s===r)if(o>this.maxValue)this.activeThumb="max";else if(o<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?n:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let p=l>c!==i&&!a||l<c&&a;this.activeThumb=p?"max":"min"}else this.activeThumb=s<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,n,this.activeThumb),this.showRangeTooltips()},move:(t,n)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,n,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new ei(this.slider,{start:(t,n)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,n),this.showTooltip()},move:(t,n)=>{this.setValueFromCoordinates(t,n)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=ln(this.minValue,this.min,this.maxValue),this.maxValue=ln(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),n=Number(this.min),o=Number(this.max);e=Math.round((e-n)/t)*t+n,e=ln(e,n,o);let s=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(s(t),s(n))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let n=this.localize.dir()==="rtl",o=this.orientation==="vertical",{top:s,right:r,bottom:i,left:a,height:l,width:c}=this.trackBoundingClientRect,p=o?t:e,d=o?{start:s,end:i,size:l}:{start:a,end:r,size:c},h=(o||n?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",n=e.target;if(this.disabled||this.readonly||this.isRange&&(n===this.thumbMin?this.activeThumb="min":n===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let o=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,s=o;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),s=this.clampAndRoundToStep(o+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),s=this.clampAndRoundToStep(o-this.step);break;case"Home":e.preventDefault(),s=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),s=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let r=Math.max(o+(this.max-this.min)/10,o+this.step);s=this.clampAndRoundToStep(r);break;case"PageDown":e.preventDefault();let i=Math.min(o-(this.max-this.min)/10,o-this.step);s=this.clampAndRoundToStep(i);break;case"Enter":jh(e,this);return}s!==o&&(this.isRange?(this.activeThumb==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),this.updateFormValue()):this.value=ln(s,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let n=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,n){let o=this.getValueFromCoordinates(e,t),s=n==="min"?this.minValue:this.maxValue;n==="min"?o>this.maxValue?(this.maxValue=o,this.minValue=o):this.minValue=Math.max(this.min,o):o<this.minValue?(this.minValue=o,this.maxValue=o):this.maxValue=Math.min(this.max,o),s!==(n==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of gc())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=ln(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=ln(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=this.hasSlotController.test("reference"),r=qe({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let a=fe`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${qe({vh:!n,"has-label":n})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=fe`
      <div
        id="hint"
        part="hint"
        class=${qe({"has-slotted":o})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?fe`
          <div id="markers" part="markers">
            ${i.map(u=>fe`<span part="marker" class="marker" style=${ds({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",p=s?fe`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",d=(u,h)=>this.withTooltip?fe`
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
        ${a}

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

          ${p} ${l}
        </div>

        ${d("thumb-min",this.minValue)} ${d("thumb-max",this.maxValue)}
      `}else{let u=ln(this.getPercentageFromValue(this.value),0,100),h=ln(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return fe`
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
              style=${ds({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${ds({"--position":`${u}%`})}></span>
          </div>

          ${p} ${l}
        </div>

        ${d("thumb",this.value)}
      `}}};Ae.formAssociated=!0;Ae.observeSlots=!0;Ae.css=[Wn,Ds,Hh];x([ke("#slider")],Ae.prototype,"slider",2);x([ke("#thumb")],Ae.prototype,"thumb",2);x([ke("#thumb-min")],Ae.prototype,"thumbMin",2);x([ke("#thumb-max")],Ae.prototype,"thumbMax",2);x([ke("#track")],Ae.prototype,"track",2);x([ke("#tooltip")],Ae.prototype,"tooltip",2);x([E()],Ae.prototype,"label",2);x([E({attribute:"hint"})],Ae.prototype,"hint",2);x([E({reflect:!0})],Ae.prototype,"name",2);x([E({type:Number,attribute:"min-value"})],Ae.prototype,"minValue",2);x([E({type:Number,attribute:"max-value"})],Ae.prototype,"maxValue",2);x([E({attribute:"value",reflect:!0,type:Number})],Ae.prototype,"defaultValue",2);x([st()],Ae.prototype,"value",1);x([E({type:Boolean,reflect:!0})],Ae.prototype,"range",2);x([E({type:Boolean})],Ae.prototype,"disabled",2);x([E({type:Boolean,reflect:!0})],Ae.prototype,"readonly",2);x([E({reflect:!0})],Ae.prototype,"orientation",2);x([E({reflect:!0})],Ae.prototype,"size",2);x([Ee("size")],Ae.prototype,"handleSizeChange",1);x([E({attribute:"indicator-offset",type:Number})],Ae.prototype,"indicatorOffset",2);x([E({type:Number})],Ae.prototype,"min",2);x([E({type:Number})],Ae.prototype,"max",2);x([E({type:Number})],Ae.prototype,"step",2);x([E({type:Boolean})],Ae.prototype,"autofocus",2);x([E({attribute:"tooltip-distance",type:Number})],Ae.prototype,"tooltipDistance",2);x([E({attribute:"tooltip-placement",reflect:!0})],Ae.prototype,"tooltipPlacement",2);x([E({attribute:"with-markers",type:Boolean})],Ae.prototype,"withMarkers",2);x([E({attribute:"with-tooltip",type:Boolean})],Ae.prototype,"withTooltip",2);x([E({attribute:"with-label",type:Boolean})],Ae.prototype,"withLabel",2);x([E({attribute:"with-hint",type:Boolean})],Ae.prototype,"withHint",2);x([E({attribute:!1})],Ae.prototype,"valueFormatter",2);Ae=x([Be("wa-slider")],Ae);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gh=Ce`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Xh(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var rt=class extends Xe{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&ua(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,n=!!(t&&this.anchor&&Xh(this.anchor,t)),o=!!(t&&Xh(this,t));n||o||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Uh("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Us(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let o=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);o.includes(t)||(o.push(t),e.setAttribute("aria-labelledby",o.join(" ")))}removeFromAriaLabelledBy(e,t){let s=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==t);s.length>0?e.setAttribute("aria-labelledby",s.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Hs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),pa(this)),this.body.hidden=!1,this.popup.active=!0,await Zs(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Ws)}else{let e=new js;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Us(this),await Zs(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Vs)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,n=this.anchor;if(t===n)return;this.dismissedByPress=!1;let{signal:o}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:o}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:o}),t.addEventListener("click",this.handleClick,{signal:o}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:o}),t.addEventListener("mouseover",this.handleMouseOver,{signal:o}),t.addEventListener("mouseout",this.handleMouseOut,{signal:o})),n&&(this.removeFromAriaLabelledBy(n,this.id),n.removeEventListener("blur",this.handleBlur,{capture:!0}),n.removeEventListener("focus",this.handleFocus,{capture:!0}),n.removeEventListener("click",this.handleClick),n.removeEventListener("pointerdown",this.handlePointerDown),n.removeEventListener("mouseover",this.handleMouseOver),n.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,io(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,io(this,"wa-after-hide")}render(){return fe`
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
    `}};rt.css=Gh;rt.dependencies={"wa-popup":De};x([ke("slot:not([name])")],rt.prototype,"defaultSlot",2);x([ke(".body")],rt.prototype,"body",2);x([ke("wa-popup")],rt.prototype,"popup",2);x([E()],rt.prototype,"placement",2);x([E({type:Boolean,reflect:!0})],rt.prototype,"disabled",2);x([E({type:Number})],rt.prototype,"distance",2);x([E({type:Boolean,reflect:!0})],rt.prototype,"open",2);x([E({type:Number})],rt.prototype,"skidding",2);x([E({attribute:"show-delay",type:Number})],rt.prototype,"showDelay",2);x([E({attribute:"hide-delay",type:Number})],rt.prototype,"hideDelay",2);x([E()],rt.prototype,"trigger",2);x([E({attribute:"without-arrow",type:Boolean,reflect:!0})],rt.prototype,"withoutArrow",2);x([E()],rt.prototype,"for",2);x([st()],rt.prototype,"anchor",2);x([Ee("open",{waitUntilFirstUpdate:!0})],rt.prototype,"handleOpenChange",1);x([Ee("for")],rt.prototype,"handleForChange",1);x([Ee(["distance","placement","skidding"])],rt.prototype,"handleOptionsChange",1);x([Ee("disabled")],rt.prototype,"handleDisabledChange",1);rt=x([Be("wa-tooltip")],rt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qh=Ce`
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
 */var Kh=So(class extends jn{constructor(e){if(super(e),e.type!==rn.PROPERTY&&e.type!==rn.ATTRIBUTE&&e.type!==rn.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!qu(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Et||t===Ge)return t;let n=e.element,o=e.name;if(e.type===rn.PROPERTY){if(t===n[o])return Et}else if(e.type===rn.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(o))return Et}else if(e.type===rn.ATTRIBUTE&&n.getAttribute(o)===t+"")return Et;return Ku(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mt=class extends bt{constructor(){super(...arguments),this.hasSlotController=new Eo(this,"hint"),this.localize=new ht(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,sa()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Vn(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,o=this.didSSR&&!this.hasUpdated?null:Kh(this.checked);return fe`
      <label
        part="base switch"
        class=${qe({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Ut(this.name)}
          value=${Ut(this.value)}
          .checked=${Ut(o)}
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
        class=${qe({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};mt.shadowRootOptions={...bt.shadowRootOptions,delegatesFocus:!0};mt.css=[Ds,Wn,qh];x([ke('input[type="checkbox"]')],mt.prototype,"input",2);x([E()],mt.prototype,"title",2);x([E({reflect:!0})],mt.prototype,"name",2);x([E({reflect:!0})],mt.prototype,"value",1);x([E({reflect:!0})],mt.prototype,"size",2);x([Ee("size")],mt.prototype,"handleSizeChange",1);x([E({type:Boolean})],mt.prototype,"disabled",2);x([E({type:Boolean,attribute:!1})],mt.prototype,"checked",1);x([E({type:Boolean,attribute:"checked",reflect:!0})],mt.prototype,"defaultChecked",2);x([E({type:Boolean,reflect:!0})],mt.prototype,"required",2);x([E({attribute:"hint"})],mt.prototype,"hint",2);x([E({attribute:"with-hint",type:Boolean})],mt.prototype,"withHint",2);x([Ee(["checked","defaultChecked"])],mt.prototype,"handleStateChange",1);x([Ee("disabled",{waitUntilFirstUpdate:!0})],mt.prototype,"handleDisabledChange",1);mt=x([Be("wa-switch")],mt);mt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Jh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Qh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var em='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var tm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var nm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var om='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var sm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var rm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var im='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var am='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var lm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var cm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var dm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var pm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var um='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var hm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var fm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var gm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var bm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var wm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var vm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var ym='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var xm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var km='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Sm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Cm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var xa={"chevron-down":Yh,"chevron-up":Jh,"chevron-left":Qh,"chevron-right":em,check:tm,xmark:nm,"circle-xmark":om,minus:sm,plus:rm,eye:im,"eye-slash":am,"grip-vertical":lm,ellipsis:cm,"arrow-up":dm,"arrow-down":pm,"arrow-left":um,"arrow-right":hm,trash:mm,pencil:fm,undo:gm,"text-b":bm,"text-italic":wm,"text-underline":vm,"text-aa":ym,"text-align-left":xm,"text-align-center":km,"text-align-right":Sm,"text-align-justify":Cm},Em=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;ca("system",{resolver:(e,t,n,o)=>xa[e]?Em(xa[e]):jr.resolver(e,t,n,o),mutator:e=>e.setAttribute("fill","currentColor")});ca("default",{resolver:e=>Em(xa[e]??xa.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var $m=matchMedia("(prefers-color-scheme: dark)"),Lm=()=>document.documentElement.classList.toggle("wa-dark",$m.matches);Lm();$m.addEventListener("change",Lm);var vc={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function yc(e,t){return!vc[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Am(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var T2=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,O2={round:"999px",soft:"8px",square:"0"};function Mm(e){if(!e)return[];let t=e.show==="icons",n=e.size?`${e.size}px`:t?"20px":"1.15em",o=[];o.push(`[data-mw-icon] {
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
}`);for(let[s,r]of Object.entries(vc))o.push(`[data-mw-icon="${s}"] {
  --mw-ic: ${T2(r)};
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
  border-radius: ${O2[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return o}function Mo(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function xc(e,t){let n=e.fields[t];return n?`<!-- |field_${n}| -->`:null}function Tm(e,t){let n=t.slice(4);if(!(n in e))throw new Error(`Missing renderer value {{${t}}}`);return e[n]}function Om(e,t,n){if(n.includes("|"))return n.split("|").some(o=>Om(e,t,o));if(n.startsWith("raw:"))return Tm(t,n).trim()!=="";if(n.startsWith("field:"))return xc(e,n.slice(6))!==null;if(n==="board.tagline")return e.board.tagline.trim()!=="";if(n==="board.name")return!0;if(n.startsWith("image:")){let o=n.slice(6);if(o!=="header"&&o!=="background")throw new Error(`Unknown image {{#if ${n}}}`);return!!e.images[o]}throw new Error(`Unknown condition {{#if ${n}}}`)}function To(e,t,n={}){let o=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,s=e;for(let r="";r!==s;)r=s,s=s.replace(o,(i,a,l,c)=>Om(t,n,l)!==(a==="if")?"":a==="if"&&l.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(s=s.replace(/\{\{([\w:.-]+)\}\}/g,(r,i)=>{if(i.startsWith("raw:"))return Tm(n,i);if(i==="board.name")return Mo(t.board.name);if(i==="board.tagline")return Mo(t.board.tagline);if(i.startsWith("field:")){let a=xc(t,i.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(i.startsWith("fieldlink:")){let a=xc(t,i.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(s))throw new Error("Unclosed or malformed placeholder left in template");return s}function Im(e){return new Set(Object.keys(e.tokens.elements??{}))}var kc=e=>`[data-mw-el="${e}"]`;function ti(e,t){return typeof e=="string"?Ls[e].css:e[t]}var _2={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},R2={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},P2={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},$t=e=>`${Math.round(e*100)/100}px`,I2=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function z2(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${I2(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${$t(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,s]=P2[e.case];t.push(`${o}: ${s}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${$t(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...Rm("padding",e.padding,_m)),t.push(...Rm("margin",e.margin,_m)),t.push(...F2(e.corners)),e.shadows&&!zm(e.shadows)&&t.push(`box-shadow: ${Nm(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let n=H2(e.effects);return e.textShadow&&e.textGradient?n.unshift(R2[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${_2[e.textShadow]}`),n.length&&t.push(`filter: ${n.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${$t(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${$t(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...D2(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${U2[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...q2(e)),t}var _m=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function Rm(e,t,n){return t?n.flatMap(([o,s])=>t[o]!==void 0?[`${e}${s}: ${$t(t[o])}`]:[]):[]}var N2=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function F2(e){return e?N2.flatMap(([t,n])=>e[t]!==void 0?[`${n}: ${$t(e[t])}`]:[]):[]}var B2=["all","top","right","bottom","left"];function D2(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${$t(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${$t(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${$t(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${$t(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${$t(e.minH)}`),t}function H2(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${$t(e.blur)})`);for(let n of["brightness","contrast","saturate","grayscale","sepia"])e[n]!==void 0&&t.push(`${n}(${e[n]}%)`);return t}var ka=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},zm=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function j2(e,t,n){let o=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${Ls[e].css} ${o}%, transparent)`;let s=e[n].replace("#",""),r=s.length===3?[...s].map(c=>c+c).join(""):s.slice(0,6),[i,a,l]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16));return`rgba(${i}, ${a}, ${l}, ${Math.round(t*100)/100})`}function Nm(e,t){return e.length?e.map(n=>{let o=n.angle*Math.PI/180,s=[ka(Math.cos(o)*n.distance),ka(Math.sin(o)*n.distance),ka(n.blur)];return n.spread&&s.push(ka(n.spread)),`${n.inset?"inset ":""}${s.join(" ")} ${j2(n.color,n.strength,t)}`}).join(", "):"none"}var V2={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},W2=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,U2={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function Z2(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Sc(e,t,n){let o=[];e.color&&o.push(`color: ${ti(e.color,t)}`);let s=n??ps,r=e.fill?.color?ti(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:s(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of G2(e.texture,t))i.push({image:a,size:l,clip:"padding-box"});for(let a of e.fill?.layers??[]){if(a.kind==="gradient"){i.push({image:s(a.gradient),size:"auto",clip:"padding-box"});continue}if(a.strength!==void 0&&a.strength<1){let c=`color-mix(in srgb, ${r??Ls.surface.css} ${Math.round((1-a.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let l=typeof a.size=="string"?a.size:`${a.size.pct}%`;i.push({image:W2(a.url),size:l,clip:"padding-box",position:`${a.x}% ${a.y}%`,repeat:V2[a.repeat],attach:a.fixed?"fixed":"scroll"})}if(!i.length)r&&o.push(`background: ${r}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),r&&o.push(`background-color: ${r}`),o.push(`background-image: ${i.map(a=>a.image).join(", ")}`),o.push(`background-size: ${i.map(a=>a.size).join(", ")}`),i.some(a=>a.position)?(o.push(`background-repeat: ${i.map(a=>a.repeat??"repeat").join(", ")}`,`background-position: ${i.map(a=>a.position??"0 0").join(", ")}`),i.some(a=>a.attach==="fixed")&&o.push(`background-attachment: ${i.map(a=>a.attach??"scroll").join(", ")}`)):o.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=i.map(l=>l.clip).join(", ");o.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),o.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&o.push(`-webkit-text-stroke: ${$t(e.stroke.width*2)} ${ti(e.stroke.color,t)}`,"paint-order: stroke fill");for(let a of B2){let l=e.borders?.[a];l&&o.push(`${a==="all"?"border":`border-${a}`}: ${$t(l.width)} ${l.style} ${ti(l.color,t)}`)}return e.outline&&o.push(`outline: ${$t(e.outline.width)} ${e.outline.style} ${ti(e.outline.color,t)}`,`outline-offset: ${$t(e.outline.offset)}`),e.shadows&&zm(e.shadows)&&o.push(`box-shadow: ${Nm(e.shadows,t)}`),o}function G2(e,t){let n=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${n} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${n} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${n} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${n} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let o=t==="dark"?1:0,s=Math.round(e.strength*2*100)/100,r=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${o} 0 0 0 0 ${o} 0 0 0 0 ${o} ${s} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Fm(r),"160px 160px"]]}}}var Fm=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,X2={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Pm(e,t){let n=`<path d='${X2[e]}'/>`;return Fm(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${n}</g>`:n}</svg>`)}function q2(e){let t=e.edge;if(!t)return[];let n=t.size,o=`${n*2}px ${n}px`,s=`${Pm(t.shape,!0)} top center / ${o} repeat-x`,r=`${Pm(t.shape,!1)} bottom center / ${o} repeat-x`,i=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,a=t.side==="bottom"?[r,i("top",n-1)]:t.side==="top"?[s,i("bottom",n-1)]:[s,r,i("center",2*n-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+n;return t.side!=="top"&&l.push(`padding-bottom: ${$t(c("b"))}`),t.side!=="bottom"&&l.push(`padding-top: ${$t(c("t"))}`),l}var Cc=(e,t)=>t.length?`${e} {
${t.map(n=>`  ${n} !important;`).join(`
`)}
}`:"";function Bm(e){let t=[],n=e.tokens.themes,o=n.defaultTheme,s=o==="light"?"dark":"light";for(let[r,i]of Object.entries(e.tokens.elements??{}))if(t.push(Cc(kc(r),[...z2(i),...Sc(i,o)])),t.push(Cc(`${kc(r)} img`,Z2(i))),n[s]){let a=Sc(i,o).join(),l=Sc(i,s);l.join()!==a&&t.push(Cc(`:root[data-theme="${s}"] ${kc(r)}`,l))}return t.filter(Boolean)}function Sa(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function Ea(e){return`${Math.round(e*1e3)/10}%`}function us(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function tn(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((n,o)=>n.at-o.at)}function ps(e,t=1){let n=r=>t>=1?r:`color-mix(in srgb, ${r} ${Ea(t)}, transparent)`,o=tn(e).map(r=>`${n(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),s=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${s}, ${o})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${s}, ${o})`:`linear-gradient(${e.angle}deg, ${o})`}function K2(e){let t=[];for(let[n,o]of Object.entries(e)){let s=o.blur??(o.fill==="blur"||o.fill==="field"?24:0),r=s?`blur(${vt(s)}) saturate(1.1) var(--bg-filter)`:"none",i=o.fill==="image"&&o.image?`background: url("${o.image}") center / cover no-repeat;`:o.fill==="color"&&o.color?`background: ${o.color};`:o.fill==="gradient"&&o.gradient?`background: ${ps(o.gradient)};`:o.fill==="group"?"background: currentColor;":"";if(n==="header"){i&&t.push(`#logo .mw-box-header {
  ${i.replace(";"," !important;")}
}`);continue}let a=`.mw-cover-${n}`;if(o.fill==="blur"){o.blur!==void 0&&t.push(`${a} .mw-cover-back img {
  filter: ${r} !important;
}`);continue}if(o.fill==="field"){t.push(`${a}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),t.push(`${a}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${r};
}`),o.blur!==void 0&&t.push(`${a}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${r} !important;
}`);continue}i&&(t.push(`${a} .mw-cover-back img {
  display: none !important;
}`),t.push(`${a} .mw-cover-back {
  ${i}
  filter: ${o.fill==="image"?r:"none"};
}`))}return t}function Y2(e){if(e.gradient)return ps(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${Ea(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Ca(e,t,n,o,s){return[...o?[`--bg-image: ${ps(o)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...s&&!o?[`--bg-image: ${Y2(s.layer)}, url("${s.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${Ea(n.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${Ea(n.panel)}, transparent);`]}var J2={compact:.75,cozy:1,spacious:1.3},Q2={none:0,soft:.08,strong:.25};function vt(e){return`${Math.round(e*100)/100}px`}function Hm(e){let t=e.tokens,n=t.typography,o=J2[t.shape.density],s=Q2[t.shape.shadow],r=[`--font-decorative: ${Sa(n.headingFont)}, serif;`,`--font-display: ${Sa(n.labelFont??n.bodyFont)}, sans-serif;`,`--font-body: ${Sa(n.bodyFont)}, sans-serif;`,`--font-size-base: ${vt(n.baseSizePx)};`,`--font-size-small: ${vt(n.baseSizePx/n.scaleRatio)};`,`--font-size-medium: ${vt(n.baseSizePx)};`,`--font-size-large: ${vt(n.baseSizePx*n.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${vt(4*o)};`,`--spacing-sm: ${vt(8*o)};`,`--spacing-md: ${vt(16*o)};`,`--spacing-lg: ${vt(24*o)};`,`--spacing-xl: ${vt(36*o)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${fl[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${fl[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${vt(t.shape.radiusPx)};`,`--radius-md: ${vt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${vt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${s});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${s});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${s*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${s*2});`,`--bg-image: ${e.images.background&&us(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,a=i[i.defaultTheme],l=[],c=[],p=t.backgroundDim,d=g=>us(e)==="gradient"?t.backdrop.gradient[g]:void 0,u=g=>{let w=t.backdrop?.overlay?.[g];return w&&e.images.background&&us(e)==="photo"&&w.strength>0?{photo:e.images.background,layer:w}:void 0};l.push(`:root {
  ${[...r,...Ca(a,p[i.defaultTheme],t.panelOpacity[i.defaultTheme],d(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let g of["light","dark"]){let w=i[g];w&&l.push(`:root[data-theme="${g}"] {
  ${Ca(w,p[g],t.panelOpacity[g],d(g),u(g)).join(`
  `)}
}`)}if((i.extra??[]).forEach((g,w)=>{l.push(`:root[data-mw-theme="x${w+1}"] {
  ${Ca(g.colors,p[g.base],t.panelOpacity[g.base],d(g.base),u(g.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let g of["light","dark"]){let w=i[g];l.push(`@media (prefers-color-scheme: ${g}) {
  :root:has(#redirect-screen) {
    ${Ca(w,p[g],t.panelOpacity[g],d(g),u(g)).join(`
    `)}
  }
}`)}let h=g=>Object.entries(t.groupColors).map(([w,y])=>`--group-${w}: ${typeof y=="string"?y:y[g]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${h(i.defaultTheme).join(`
  `)}
}`);for(let g of["light","dark"])i[g]&&l.push(`:root[data-theme="${g}"] {
  ${h(g).join(`
  `)}
}`)}for(let g of Object.keys(t.groupColors)){let w=`.group-${g}`;l.push(`${w},
${w} a:link,
${w} a:visited,
${w} a:hover,
${w} a:focus,
${w} a:active {
  color: var(--group-${g});
}`)}l.push(...K2(t.covers??{})),l.push(...Mm(t.menuIcons)),c.push(...Bm(e));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[g,w]of Object.entries(t.shape.corners??{})){let y=wi.filter(k=>w[k]!==void 0);if(!y.length)continue;let b=y.map(k=>`  border-${f[k]}-radius: ${vt(w[k])} !important;`).join(`
`),v=g==="header"||g==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${g} {
${b}${v}
}`)}for(let[g,w]of Object.entries(t.avatars??{})){let y=tb(w);y.length&&l.push(`.mw-av-${g} img:not([aria-hidden="true"] img) {
${y.map(b=>`  ${b} !important;`).join(`
`)}
}`)}for(let[g,w]of Object.entries(t.typography.spotFonts??{})){let y=Nd[g];y&&l.push(`${y} {
  font-family: ${Sa(w)}, var(--font-body) !important;
}`)}l.push(...c);let m=t.typography.copyrightSize;return m&&m!=="jcink"&&l.push(`.copyright {
  font-size: ${Ud[m]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(Dm.forEach((g,w)=>{l.push(`:root[data-mw-size="${w+1}"] {
  font-size: ${g*100}%;
  --font-size-base: ${vt(n.baseSizePx*g)};
  --font-size-small: ${vt(n.baseSizePx/n.scaleRatio*g)};
  --font-size-medium: ${vt(n.baseSizePx*g)};
  --font-size-large: ${vt(n.baseSizePx*n.scaleRatio*g)};
}`)}),l.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${Dm.map((g,w)=>`  :root[data-mw-size="${w+1}"] body {
    font-size: ${vt(14*g)};
  }`).join(`
`)}
}`),l.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),l.join(`

`)+`
`}var Dm=[1.125,1.25];function jm(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(s=>s.font)].filter(s=>!!s))].map(s=>`family=${encodeURIComponent(s).replace(/%20/g,"+")}`).join("&")}&display=swap`}var eb={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function tb(e){let t=[],n=`var(${eb[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${n}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${n}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${n}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${n}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${n}`,`outline-color: ${n}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var nb=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Ec=new Set(["script","style","textarea","title"]),ob=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),sb=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function hs(e,t,n){let o=e.indexOf(n,t);return o<0?e.length:o+n.length}function rb(e,t){let n=t+1;for(;n<e.length;){let o=e[n];if(e.startsWith("<!--",n))n=hs(e,n+4,"-->");else if(e.startsWith("{{",n))n=hs(e,n+2,"}}");else if(o==='"'||o==="'"){let s=n+1;for(;s<e.length&&e[s]!==o;)s=e.startsWith("<!--",s)?hs(e,s+4,"-->"):s+1;n=s+1}else{if(o===">")return n;n++}}return e.length-1}function ib(e,t){let n=[],o=new Map,s=[],r=[0],i=[],a="",l=p=>{a&&(n.push({k:"text",s:a}),s.push(i.map(d=>d.tok)),a=""),s.push(i.map(d=>d.tok)),n.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let C=hs(e,c+4,"-->");a+=e.slice(c,C),c=C;continue}if(e.startsWith("<%",c)){let C=hs(e,c+2,"%>");l({k:"raw",s:e.slice(c,C)}),c=C;continue}if(e.startsWith("{{",c)){let C=hs(e,c+2,"}}"),R=e.slice(c,C),L=/^\{\{slot:([\w-]+)\}\}$/.exec(R),Z=/^\{\{#(if|unless) /.exec(R),G=/^\{\{\/(if|unless)\}\}$/.exec(R);L?l({k:"slot",name:L[1]}):Z?l({k:"ifo",s:R,kind:Z[1]}):G?l({k:"ifc",s:R,kind:G[1]}):a+=R,c=C;continue}if(e[c]!=="<"){a+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let C=p[1].toLowerCase(),R=i.map(L=>L.tag).lastIndexOf(C);R>=0?(l({k:"close",s:p[0],tag:C}),o.set(i[R].tok,n.length-1),i.length=R,r.length=R+1):a+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){a+=e[c],c++;continue}let u=d[1].toLowerCase(),h=rb(e,c),f=e.slice(c,h+1),m=nb.has(u)||/\/\s*>$/.test(f),g=i[i.length-1],w=i.length,y=r[w];r[w]=y+1;let b=g?`${g.path}.${y}`:String(y),v=(g?.locked??!1)||sb(f),k=!v&&!ob.has(u)&&!u.startsWith("mw-")&&!(g&&g.tag==="svg")?`${t}@${b}`:null;if(c=h+1,Ec.has(u)||u==="svg"){let C=u==="svg"?"</svg>":`</${u}`,R=e.indexOf(C,c),L=R<0?e.length:R,Z=R<0?e.length:u==="svg"?R+6:hs(e,R,">");l({k:"open",s:f,tag:u,self:!1,inner:e.slice(c,L),close:e.slice(L,Z),addr:k,jcink:v}),Ec.has(u)&&(r.length=w+1),c=Z;continue}l({k:"open",s:f,tag:u,self:m,addr:k,jcink:v}),m||(i.push({tag:u,path:b,locked:v,tok:n.length-1}),r.length=w+2,r[w+1]=0)}return l({k:"text",s:""}),{toks:n,closes:o,elStack:s}}var ab=(e,t)=>e.length===t.length&&e.every((n,o)=>n===t[o]);function lb(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function Vm(e){return e.some(t=>t.t==="text"&&lb(t.raw)||t.t==="if"&&Vm(t.kids))}function po(e,t){let{toks:n,closes:o,elStack:s}=ib(e,t),r=new Set,i=new Set,a=[];n.forEach((h,f)=>{if(h.k==="ifo")a.push({tok:f,kind:h.kind});else if(h.k==="ifc"){let m=a.map(b=>b.kind).lastIndexOf(h.kind);if(m<0)return;let g=a[m].tok;a.length=m;let w=s[g],y=s[f];if(ab(w,y))r.add(g),r.add(f);else for(let b of[...w.filter(v=>!y.includes(v)),...y.filter(v=>!w.includes(v))])i.add(b)}});let l=[],c=[],p=()=>c.length?c[c.length-1].node.kids:l,d=h=>{if(!h)return;let f=p(),m=f[f.length-1];m?.t==="text"?m.raw+=h:f.push({t:"text",raw:h})},u=[];n.forEach((h,f)=>{switch(h.k){case"text":d(h.s);break;case"raw":p().push({t:"raw",raw:h.s});break;case"slot":p().push({t:"slot",name:h.name});break;case"ifo":if(!r.has(f))d(h.s);else{let m={t:"if",open:h.s,close:"",kids:[]};p().push(m),c.push({node:m,tok:f})}break;case"ifc":if(!r.has(f))d(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let m=c.pop();m.node.close=h.s}break;case"open":{let m={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};p().push(m),u.push({node:m,tok:f}),h.inner!==void 0?(h.inner&&m.kids.push({t:"raw",raw:h.inner}),m.close=h.close??"",Ec.has(h.tag)&&!m.locked&&(m.locked="script")):h.self||c.push({node:m,tok:f});break}case"close":{let m=c.pop();for(;m&&!(m.node.t==="el"&&o.get(m.tok)===f);)m=c.pop();m&&(m.node.close=h.s);break}}});for(let{node:h,tok:f}of u)h.locked||(i.has(f)?h.locked="if-span":Vm(h.kids)&&(h.locked="text-box"));return l}function zt(e){let t="";for(let n of e)n.t==="text"||n.t==="raw"?t+=n.raw:n.t==="slot"?t+=`{{slot:${n.name}}}`:t+=n.open+zt(n.kids)+n.close;return t}function ni(e,t,n,o={},s){let r=po(e,t),i=r.findIndex(h=>h.t==="el"&&(!s||(oi(h.open)??"").split(/\s+/).includes(s)));if(i<0)throw new Error(`${t}: the wrapper has no outer element`);let a=r[i],l=new Map,c=[],p=[];for(let[h,f]of Object.entries(o)){if(f.tail){let m=$a(a.kids,f.class,[]);if(!m)throw new Error(`${t}: no element of class ${f.class} for "${h}"`);p.push(zt([m.el]));continue}for(;;){let m=$a(a.kids,f.class,[]);if(!m||(f.after?c.push(zt([m.el])):l.set(h,{html:zt([m.el]),open:m.el.open,chain:m.chain}),!f.after))break}if(!f.after&&!l.has(h))throw new Error(`${t}: no element of class ${f.class} for "${h}"`)}let d=new Map;La(a.kids,[],d);let u=[];Gm(a.kids,u),u.push(...c);for(let h=0;h<4;h++)for(let f of n){let m=d.get(f.slot);if(!m||d.has(f.holds))continue;let g=new Map;La(po(f.html,`${t} block`),[],g);let w=g.get(f.holds);w&&d.set(f.holds,[...m,...w])}return{open:a.open,close:a.close,before:zt(r.slice(0,i)),after:zt(r.slice(i+1)),chains:d,kept:u,tail:p,openers:l,kids:a.kids}}function Ks(e,t){for(let n of e)if(n.t==="el"){if((oi(n.open)??"").split(/\s+/).includes(t))return n;let o=Ks(n.kids,t);if(o)return o}else if(n.t==="if"){let o=Ks(n.kids,t);if(o)return o}return null}function $a(e,t,n){for(let o=0;o<e.length;o++){let s=e[o];if(s.t==="el"){if((oi(s.open)??"").split(/\s+/).includes(t))return e.splice(o,1),{el:s,chain:n};let r=$a(s.kids,t,[...n,s]);if(r)return r}else if(s.t==="if"){let r=$a(s.kids,t,n);if(r)return r}}return null}var Zm=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&Zm(t.kids));function Gm(e,t){for(let n of e)n.t==="el"&&(Zm(n.kids)?Gm(n.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(zt(n.kids))?t.push(zt([n])):/\sname=(["'])entry/.test(n.open)&&t.push(zt([n])))}function La(e,t,n){for(let o of e)o.t==="slot"?n.set(o.name,t):o.t==="el"?La(o.kids,[...t,o],n):o.t==="if"&&La(o.kids,t,n)}var oi=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,cb=new Set(["a","span","strong","em","b","i","small","label"]),db=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,pb=e=>e?.replace(db," ").replace(/\s+/g," ").trim()||void 0;function Wm(e,t){let n=t;for(let o=e.length-1;o>=0;o--){let s=pb(oi(e[o].open));if(!s)continue;let r=cb.has(e[o].tag)?"span":"div";n=`<${r} class="${s}" style="display:contents">${n}</${r}>`}return n}function Um(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?`${n};${s[1]}`:n;return e.slice(0,o.index)+`<${o[1]} ${t} style="${i}"${r}${o[3]}>`+e.slice(o.index+o[0].length)}var ub=["welcome"],hb=24,mb=e=>Math.max(1,Math.min(fp,Math.floor(e*bo/hb)));function fb(e){let t=_n(e),n=new Map,o=new Map;for(let r of e.pieces)ye(r)&&!r.hidden&&o.set(r.id,wo(e,r.id));let s=1;for(let r of t){if(n.has(r))continue;let i=o.get(r)?.filter(a=>t.includes(a))??[];if(i.length){n.set(r,{row:s,span:i.length});continue}n.set(r,{row:s,span:1}),s++}return n}function Xm(e,t,n,o){let s=e.open.replace(/^<([a-zA-Z][\w-]*)/,i=>`${i} data-mw-canvas-root`),r=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${s}
${qm(t,n,o)}${r}
${e.close}${e.after}`}function qm(e,t,n,o={}){let s=e.pieces.filter(h=>!h.hidden),r=fb(e),i=Dp(s).map(h=>{let{html:f,chain:m}=t(h),g=h.frame,w=[`grid-area: ${g.y+1} / ${g.x+1} / span ${g.h} / span ${g.w}`,`z-index: ${Ht(h)}`];h.ratio&&w.push(`aspect-ratio: ${h.ratio}`);let y=r.get(h.id);y&&w.push(`--mw-pr: ${y.row}`,`--mw-ps: ${y.span}`);let b=Uo(h.phone?{hide:h.phone.hide}:void 0),v=typeof h.entry=="string"?h.entry:h.entry.kind,k=ub.includes(v)?mb(g.h):0,C=k?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${k}`,"overflow: hidden","overflow-wrap: anywhere"]:[];h.who||w.push(...C);let R=["data-mw-cp",ye(h)?"data-mw-panel":"",Np.includes(v)?"data-mw-words":"",zn(h)?"data-mw-live":"",k?`data-mw-room="${k}"`:"",b.attrs,n?`data-mw-piece="${n}/${h.id}" data-mw-kind="${v}"`:""].filter(Boolean).join(" ");if(h.who){let L=h.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",Z=h.who==="guest"?"display: none; ":"",G=C.length?Um(f,"",C.join("; ")):f;return Wm(m,`<div class="mw-cv-who ${L}" ${R} style="${Z}${w.join("; ")}">${G}</div>`)}return Wm(m,Um(f,R,w.join("; ")))}),a=e.pieces.some(h=>h.who&&!h.hidden),l=a?`--mw-rows: ${Er(e,"member")}; --mw-rows-g: ${Er(e,"guest")}`:`--mw-rows: ${Er(e)}`,c=e.cols?`; --mw-cols: ${e.cols}`:"",p=o.rows?`; grid-template-rows: ${o.rows}`:"",d=o.extra?`; ${o.extra}`:"";return`${`<div class="mw-canvas${o.cls?` ${o.cls}`:""}"${a?' data-mw-g="<!-- |g_id| -->"':""}${n?` data-mw-canvas="${n}"`:""} style="${l}${c}${p}${d}">`}
${i.join(`
`)}
</div>`}function gb(e,t,n,o,s=!1){return qm(e,n,o?`${o}/${t}`:void 0,{rows:Up(e,Er(e),bo),cls:`mw-zone mw-zone-${t}`,...s?{extra:`--mw-share: ${tt(e)}`}:{}})}function Km(e,t,n,o,s={}){let r=u=>{let h=t[u],f=on.includes(u),m=gb(h,u,n,o,f&&!s[u]),g=s[u];if(!g)return m;let w=g.open.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-zone-box${f?` style="--mw-share: ${tt(h)}"`:""}`),y=g.kids.filter(b=>b.t==="el"&&/(^|\s)mw-orn(\s|$)/.test(oi(b.open)??""));return`${w}
${m}
${y.length?`${zt(y)}
`:""}${g.close||`</${g.tag}>`}`},i=u=>!!t[u],a=[],l=e.kids.filter(u=>u.t==="el"&&/\sdata-mw-frame(\s|>|=)/.test(u.open));l.length&&a.push(zt(l)),e.kept.length&&a.push(e.kept.join(`
`)),i("top")&&a.push(r("top"));let c=on.filter(i),p=/\sdata-mw-frame-scope(\s|>|=)/.test(e.open)?" mw-frame-body":"";c.length&&a.push(`<div class="mw-card-body${p}">
${c.map(r).join(`
`)}
</div>`),i("bottom")&&a.push(r("bottom")),i("mini")&&a.push(r("mini")),e.tail.length&&a.push(e.tail.join(`
`));let d=e.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-card`);return`${e.before}${d}
${a.join(`
`)}
${e.close}${e.after}`}var Ym=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${Bt}), minmax(0, 1fr));
  grid-auto-rows: ${bo}px;
  min-height: calc(var(--mw-rows) * ${bo}px);
  max-width: ${xr}px;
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

/* A panel fills its frame, whatever its own element's alignment (the Cover profile's name box). */
[data-mw-panel] {
  align-self: stretch !important;
  justify-self: stretch !important;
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
`;function Jm(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var Qm=`/* Mini profile on a toggle: the button and the closed state. */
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
`,ef=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var tf=e=>e.tokens.toggle?.look==="switch",nf=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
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
`;var bb=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,wb=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,of=e=>[...e.includes("mw-index-categories-tabs")?[bb]:[],...e.includes("mw-index-categories-fold")?[wb]:[]];var Ma=["none","botanical","celestial","deco","minimal"];function vb(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ie=e=>Number(e.toFixed(2));function nn(e,t,n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`}function Tt(e,t,n,o,s){let r=n*Math.PI/180,i=e+Math.cos(r)*o,a=t+Math.sin(r)*o,l=o*.38,c=-Math.sin(r)*l,p=Math.cos(r)*l,d=(e+i)/2,u=(t+a)/2;if(!s)return`<path fill="#000" stroke="none" d="M${Ie(e)} ${Ie(t)} Q${Ie(d+c)} ${Ie(u+p)} ${Ie(i)} ${Ie(a)} Q${Ie(d-c)} ${Ie(u-p)} ${Ie(e)} ${Ie(t)}Z"/>`;let h=-Math.sin(r)*.45,f=Math.cos(r)*.45,m=(g,w,y)=>`M${Ie(e+g)} ${Ie(t+w)} Q${Ie(d+c*y+g)} ${Ie(u+p*y+w)} ${Ie(i)} ${Ie(a)} L${Ie(e+g)} ${Ie(t+w)}Z`;return`<path fill="#000" stroke="none" d="${m(h,f,1)} ${m(-h,-f,-1)}"/>`}function $c(e,t,n){return`M${Ie(e-n)} ${Ie(t)} a${n} ${n} 0 1 0 ${Ie(n*2)} 0 a${n} ${n} 0 1 0 ${Ie(-n*2)} 0Z`}function Ys(e,t,n,o,s,r=0,i=-90){let a=[];for(let c=0;c<n*2;c++){let p=c%2===0?o:s,d=(i+c*180/n)*Math.PI/180;a.push(`${Ie(e+Math.cos(d)*p)} ${Ie(t+Math.sin(d)*p)}`)}let l=`M${a.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${$c(e,t,r)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function yb(e,t){let n=t>.6,o=1+Math.round(t*3),s=e()<.5,r=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?i+=Tt(12,16,-60,9,n)+Tt(12,12,-120,9,n):i+=Tt(12,18,-35,8,n)+Tt(12,14,-145,8,n)+Tt(12,10,-90,7,n),s&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=o;p++){let d=p*(70/(o+1));a+=Tt(100-d-10,10,-150-e()*20,8,n),a+=Tt(100+d+10,10,-30+e()*20,8,n)}let l=Math.floor(e()*3);if(l===0)a+=Tt(100,12,-90,10,n)+Tt(100,12,-45,9,n)+Tt(100,12,-135,9,n),s&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Tt(100,16,-60,12,n)+Tt(100,16,-120,12,n),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)a+=Tt(100,12,-90+p*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${$c(100,12,3)} ${$c(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Tt(6,30,-20,9,n)+Tt(18,8,70,9,n),t>.4&&(c+=Tt(9,18,-45,8,n)+Tt(30,6,30,8,n)),{divider:nn(200,24,a),mark:nn(24,24,i),corner:nn(48,48,c)}}function xb(e,t){let n=[4,5,6,8][Math.floor(e()*4)],o=e()<.4,s=o?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+Ys(19,6,4,2.6,.9):Ys(12,12,n,10,n>5?4.5:4,t>.6?1.6:0),r=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let p=14+c*(62/r);i+=Ys(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=Ys(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=o?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':Ys(100,12,n,10,n>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let p=c/l,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;a+=Ys(d,u,4,c%2?2:3.2,.9)}return{divider:nn(200,24,i),mark:nn(24,24,s),corner:nn(48,48,a)}}function kb(e,t){let n=3+Math.round(t*4),o=e()<.6,s=(p,d,u)=>{let f="";for(let m=0;m<n;m++){let g=Math.PI-m*Math.PI/n-(m===0?0:.035),w=Math.PI-(m+1)*Math.PI/n+(m===n-1?0:.07/2);f+=`M${Ie(p)} ${Ie(d)} L${Ie(p+Math.cos(g)*u)} ${Ie(d-Math.sin(g)*u)} A${u} ${u} 0 0 1 ${Ie(p+Math.cos(w)*u)} ${Ie(d-Math.sin(w)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},r=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,i=o?s(12,20,10):r(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=o?s(100,18,10):r(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let p=0;p<l;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:nn(200,24,a),mark:nn(24,24,i),corner:nn(48,48,c)}}function Sb(e,t){let n=["dot","diamond","bracket"][Math.floor(e()*3)],o=(a,l,c)=>n==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:n==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,s=o(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+o(100,12,4);t>.4&&(r+=o(8,12,1.6)+o(192,12,1.6)),t>.7&&(r+=o(94,12,1)+o(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:nn(200,24,r),mark:nn(24,24,s),corner:nn(48,48,i)}}function Lc(e){let t=e.family;if(!Ma.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let n=vb(e.seed),o=Math.min(1,Math.max(0,e.ornate??.5)),s=t==="botanical"?yb(n,o):t==="celestial"?xb(n,o):t==="deco"?kb(n,o):Sb(n,o);return{...s,corner:Cb(s.corner)}}function Cb(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,n)=>`stroke-width="${Ie(Number(n)*1.9)}"`)}var Eb=["forums","posts","profile","topics","members","stats"];function Js(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let n=$b(e.amount);return{header:!0,headings:!0,posts:!0,marks:n!=="light",corners:n==="heavy"?[...Eb]:[]}}function rf(e){let t=[];for(let n of["header","headings","posts","marks"])e[n]&&t.push(`mw-orn-${n}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(n=>`mw-orn-corners-${n}`)),t}function $b(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var Lb=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function ri(e,t){return Lb.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function Oo(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}var Ab={botanical:{from:8,line:'<path stroke-width="1.2" d="M0 12 H4"/>'},celestial:{from:6,line:'<path stroke-width="0.9" d="M0 12 H4"/>'},deco:{from:6,line:'<path stroke-width="1" d="M0 10 H4 M0 14 H4"/>'},minimal:{from:8,line:'<path stroke-width="1" d="M0 12 H4"/>'}},Aa=89,si={from:89,to:111},sf=(e,t,n)=>e.replace('viewBox="0 0 200 24"',`viewBox="${t} 0 ${n} 24"`);function af(e,t,n=.5){if(!Ma.includes(e))throw new Error(`Unknown ornament family "${e}"`);if(e==="none")return null;let o=Lc({family:e,amount:1,seed:t,ornate:n}),s={...Ab[e]};return e==="minimal"&&n>.4&&(s.from=3),{arm:sf(o.divider,s.from,Aa-s.from),armLine:nn(4,24,s.line).replace('viewBox="0 0 4 24"','viewBox="0 0 4 24" preserveAspectRatio="none"'),armRatio:Ie((Aa-s.from)/24),armBox:nn(Aa-s.from,24,`<rect fill="#000" stroke="none" width="${Aa-s.from}" height="24"/>`),center:sf(o.divider,si.from,si.to-si.from),centerRatio:Ie((si.to-si.from)/24),mark:o.mark,corner:o.corner}}var Ac='data-mw-stamp=""';function Mc(e){let t=e?.family&&go.includes(e.family)?e.family:"x",n=Number.isInteger(e?.seed)&&e.seed>=0?String(e.seed):"x",o=typeof e?.ornate=="number"&&e.ornate>=0&&e.ornate<=1?String(Math.round(e.ornate*100)):"x";return`${t}-${n}-${o}`}var lf={ornline:["arm"],orncenter:["center"],ornmark:["mark"],orncorner:["corner"]},Mb=e=>e in lf;function cf(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces){let r=typeof s.entry=="string"?s.entry.replace(/~\d+$/,""):"";!s.hidden&&Mb(r)&&t.push({key:Mc(s.settings?.stamp),kind:r})}return t}function df(e,t,n=[]){let o=new Map;for(let r of e)o.has(r.key)||o.set(r.key,new Set),o.get(r.key).add(r.kind);let s=[];for(let r of[...o.keys()].sort()){let i=/^(x|[a-z]+)-(x|\d+)-(x|\d+)$/.exec(r);if(!i)throw new Error(`Bad stamp key "${r}"`);let a=i[1]!=="x"?i[1]:t.family==="none"?"minimal":t.family,l=i[2]!=="x"?Number(i[2]):t.seed,c=i[3]!=="x"?Number(i[3])/100:t.ornate??.5,p=af(a,l,c),d=[...o.get(r)].sort().flatMap(h=>lf[h]),u=[];for(let h of d){if(h==="arm")for(let m of["armBox","armLine"]){let g=ri(`stamp ${m}`,p[m]);g&&n.push({check:"ornament",message:g})}let f=ri(`stamp ${h}`,p[h]);f&&n.push({check:"ornament",message:f}),u.push(`  --st-${h}: ${Oo(p[h])};`),h==="arm"&&u.push(`  --st-arm-box: ${Oo(p.armBox)};`,`  --st-line: ${Oo(p.armLine)};`)}s.push(`[data-mw-stamp="${r}"] {
${u.join(`
`)}
}
`)}return s.join("")}var pf="/* mw:card-zones */",uf="/* mw:card-zones end */";function Tb(e,t){let n=e.indexOf(`
${pf}
`),o=e.indexOf(`${uf}
`,n);if(n<0||o<0)return e;let s=e.slice(n+pf.length+2,o);return e.slice(0,n)+(t?`
${s}`:"")+e.slice(o+uf.length+1)}function Ob(e,t,n){let o=t.modifiers??{};for(let r of Object.keys(n))if(!(r in o))throw new Error(`${t.id} has no option "${r}"`);let s=t.bodyClass?[t.bodyClass]:[];for(let[r,i]of Object.entries(o)){let a=n[r]??i.default;if(!i.values.includes(a))throw new Error(`${t.id} option "${r}" must be one of ${i.values.join(", ")}, not ${String(a)}`);s.push(`mw-${e.toLowerCase()}-${r}-${String(a)}`)}return s}function _b(e,t,n){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":n}:{navigation:n,"navigation-below":""}}var Rb=["above","under","left","right","footer"];function Pb(e){let t=Object.fromEntries(Rb.map(o=>[`zone-${o}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(o,s,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(t[`zone-${s}`]+=r),"")),...t}}function hf(e,t,n,o=!1){let s=(w,y)=>o?w.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(b,v,k)=>`<${v} data-mw-container="${y}"${/\sdata-mw-el=/.test(k)?"":` data-mw-el="page.${y.replace(":","-")}@0"`}${k}>`):w,r={},i=w=>o&&!w.includes("data-mw-piece")?w.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):w,a=n.header.replace(Id,(w,y,b)=>(r[y]=wr(s(i(b),y),y),"")),l={...n,header:a,navigation:s(n.navigation,"navigation"),crumbs:s(n.crumbs,"crumbs")},c=Pb(l.header),p=w=>`      <div id="logo"${o?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${w}
      </div>`,d=e.layout?.page;if(!d)return{...c,..._b(e,t,l.navigation),logo:p(c.header),crumbs:l.crumbs};let u=Od(t.modifiers),h={...r,header:wr(p(c.header),"header"),navigation:wr(l.navigation,"navigation"),crumbs:wr(l.crumbs,"crumbs")},f=w=>w.map(y=>h[y]??"").join(`
`),m={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},g=[...d.regions.top];u==="side"?m.navigation=h.navigation:g[0]==="navigation"&&(m.navigation=h[g.shift()]),m.logo=f(g),m.crumbs=f(d.regions.under);for(let w of["left","right"]){let y=d.regions[w].filter(C=>!(C==="navigation"&&u==="side"));if(!y.length)continue;let b=`zone-${w}`,v=`<aside class="mwz mwz-side mwz-${w}" aria-label="${w==="left"?"Left":"Right"} side">`,k=m[b]&&/<aside\b[^>]*>/.exec(m[b]);m[b]=k?m[b].replace(k[0],`${k[0]}${f(y)}`):`${v}${f(y)}</aside>`}return d.regions.bottom.length&&(m["zone-footer"]=`${f(d.regions.bottom)}${m["zone-footer"]}`),m}function Ib(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},n=(e.tokens.themes.extra??[]).map((s,r)=>({id:`x${r+1}`,name:s.name,base:s.base})),o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...n.length?{extras:n,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function zb(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((o,s)=>[`x${s+1}`,o.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function Nb(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function Fb(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let n=e.tokens.themes,s=n.light&&n.dark||n.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+To(t.textSizeJs,e,{"size-spot":s}).trim()}function mf(e,t,n){let o=[],s=Je.flatMap(b=>Ob(b,t[b].manifest,e.parts[b].modifiers));for(let b of Je)s.push(`mw-part-${b}-${e.parts[b].part.split(".").pop()}`);let r=e.tokens.forumImages,i=r.style==="auto"?t.index.manifest.forumImageDefault??"banner":r.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=r.place==="auto"||!r.place?t.index.manifest.forumImagePlace??"auto":r.place,c=l==="left"||l==="right"||l==="alternate",p=r.shape==="auto"?c&&i!=="thumbnail"?"landscape":a[i]:r.shape;s.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${l}`);let d=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(b=>b.pieces.some(v=>!v.hidden&&(typeof v.entry=="string"?v.entry:v.id)==="divider")),h=Lc(u&&d.amount<=0&&!d.places?{...d,places:Js(d)}:d);h&&s.push(`mw-ornament-${d.family}`,...rf(Js(d)));for(let[b,v]of Object.entries(h??{})){let k=ri(b,v);k&&o.push({check:"ornament",message:k})}let f=df(cf(e.layout),d,o),m=(h?`:root {
  --orn-divider: ${Oo(h.divider)};
  --orn-mark: ${Oo(h.mark)};
  --orn-corner: ${Oo(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`)+f,g=e.tokens.themes,w={"theme-init":n.themeInit.trim()+zb(e)+Nb(e),"fonts-href":jm(e),"body-class":s.join(" "),"theme-toggle":g.light&&g.dark||g.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":To(n.baseJs,e,{"default-theme":g.defaultTheme,"toggle-config":Ib(e)}).trim()+Fb(e,n),"native-script":n.nativeJs.trim()};return{css:[Hm(e),n.css.base,n.css.extra,n.css.native,n.css.frames,n.css.subforums,n.css.stock,m+n.css.ornament,...Je.map(b=>Tb(t[b].css,Nn(e.layout?.canvases,e.parts[b].part).length>0)),...e.layout?.page?[Rd(e.layout.page)]:[],...Ip(e)?[Pp]:[],...Jm(e)?[Ym]:[],...ef(s)?[Qm]:[],...tf(e)?[nf]:[],...of(s)].join(`
`),bodyClasses:s,raw:w,issues:o}}function Ta(e,t){let n=e.section==="header"?Bo(t):[];if(!n.length)return e;let o=Object.fromEntries(n.map(s=>[fo(s),{...bi,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...o}}}var Oa=e=>typeof e=="number"&&Number.isInteger(e)&&e>=0&&e<=1e3;function gf(e){if(!e||typeof e!="object"||Array.isArray(e))return"A shape must be an object";let t=Object.keys(e);if(t.length!==1||t[0]!=="points")return"A shape holds only its points";let n=e.points;if(!Array.isArray(n))return"A shape's points must be a list";if(n.length<3)return"A shape needs at least 3 points";if(n.length>64)return"A shape has at most 64 points";for(let[o,s]of n.entries()){if(!s||typeof s!="object"||Array.isArray(s))return`Point ${o+1} must be an object`;for(let i of Object.keys(s))if(!["x","y","r","c"].includes(i))return`Point ${o+1} has an unknown setting "${i}"`;let r=s;if(!Oa(r.x)||!Oa(r.y))return`Point ${o+1} must sit inside the box, in whole numbers 0 to 1000`;if(r.r!==void 0&&!(typeof r.r=="number"&&Number.isInteger(r.r)&&r.r>=0&&r.r<=500))return`Point ${o+1}'s roundness must be 0 to 500`;if(r.c!==void 0){let i=r.c;if(!i||typeof i!="object"||Array.isArray(i)||Object.keys(i).some(a=>a!=="x"&&a!=="y")||!Oa(i.x)||!Oa(i.y))return`Point ${o+1}'s curve handle must sit inside the box`}}return null}var Tc=(e,t)=>Math.hypot(t.x-e.x,t.y-e.y),ff=(e,t,n)=>{let o=Tc(e,t);return o===0?{...e}:{x:e.x+(t.x-e.x)/o*n,y:e.y+(t.y-e.y)/o*n}};function Bb(e,t=1e3,n=1e3,o=2){let s=e.points,r=s.length,i=t/1e3,a=n/1e3,l=h=>String(Number(h.toFixed(o))),c=h=>`${l(h.x*i)} ${l(h.y*a)}`,p=[],d=[];for(let h=0;h<r;h++){let f=s[h],m=s[(h-1+r)%r],g=s[(h+1)%r],w=f.r??0;if(w>0&&!m.c&&!f.c){let y=Math.min(w,Tc(f,m)/2,Tc(f,g)/2);p.push(ff(f,m,y)),d.push(ff(f,g,y))}else p.push({x:f.x,y:f.y}),d.push({x:f.x,y:f.y})}let u=[`M${c(d[0])}`];for(let h=1;h<=r;h++){let f=h%r,m=s[h-1];u.push(m.c?`Q${c(m.c)} ${c(p[f])}`:`L${c(p[f])}`);let g=s[f];(p[f].x!==d[f].x||p[f].y!==d[f].y)&&u.push(`Q${c(g)} ${c(d[f])}`)}return u.push("Z"),u.join("")}var Db=()=>Array.from({length:10},(e,t)=>{let n=-Math.PI/2+t*Math.PI/5,o=t%2?200:500;return{x:Math.round(500+o*Math.cos(n)),y:Math.round(500+o*Math.sin(n))}}),F9={square:{label:"Square",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:1e3},{x:0,y:1e3}]}},ticket:{label:"Ticket",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:400},{x:920,y:500,r:60},{x:1e3,y:600},{x:1e3,y:1e3},{x:0,y:1e3},{x:0,y:600},{x:80,y:500,r:60},{x:0,y:400}]}},arch:{label:"Arch",shape:{points:[{x:0,y:1e3},{x:0,y:500,c:{x:0,y:0}},{x:500,y:0,c:{x:1e3,y:0}},{x:1e3,y:500},{x:1e3,y:1e3}]}},banner:{label:"Banner",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:880,y:500},{x:1e3,y:1e3},{x:0,y:1e3}]}},tab:{label:"Folder tab",shape:{points:[{x:0,y:1e3},{x:0,y:150},{x:60,y:0,r:30},{x:400,y:0,r:30},{x:460,y:150},{x:1e3,y:150},{x:1e3,y:1e3}]}},hexagon:{label:"Hexagon",shape:{points:[{x:250,y:0},{x:750,y:0},{x:1e3,y:500},{x:750,y:1e3},{x:250,y:1e3},{x:0,y:500}]}},star:{label:"Star",shape:{points:Db()}},bubble:{label:"Speech bubble",shape:{points:[{x:0,y:0,r:60},{x:1e3,y:0,r:60},{x:1e3,y:750,r:60},{x:380,y:750},{x:200,y:1e3},{x:220,y:750},{x:0,y:750,r:60}]}},wave:{label:"Wavy bottom",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:850,c:{x:875,y:1e3}},{x:750,y:850,c:{x:625,y:700}},{x:500,y:850,c:{x:375,y:1e3}},{x:250,y:850,c:{x:125,y:700}},{x:0,y:850}]}}};function bf(e){return`<svg class="mw-shape" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${Bb(e)}" vector-effect="non-scaling-stroke"/></svg>`}var ii=e=>`<mw-elp a="${e}"></mw-elp>`,Hb=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),jb=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Vb=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function vf(e){let t=e?.boxes??{},n=Object.entries(e?.canvases??{}).map(([o,s])=>[`canvas:${o}`,{pieces:s.pieces.filter(r=>Se(r.id)).map(r=>({id:r.id,entry:"el",...r.hidden?{hidden:!0}:{}}))}]).filter(([,o])=>o.pieces.length);return n.length?{...t,...Object.fromEntries(n)}:t}function Wb(e){let t=new Set;for(let n of Object.values(e))for(let o of n.pieces)Se(o.id)&&t.add(o.id.slice(3));return t}var Ub=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Oc=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function _c(e,t,n,o,s,r,i){let a=l=>{let c=o.length;for(;c>0&&o[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let d=Oc(l.open,"a");d&&i.set(d,{tree:e,node:l,chain:n,siblings:t,tpl:s,tplStart:a(s)});continue}let c=Oc(l.open,"data-mw-el"),p=Ub(c,s);c&&!r.has(c)&&r.set(c,{tree:e,node:l,chain:n,siblings:t,tpl:p,tplStart:a(p)}),_c(e,l.kids,[...n,l],[...o,p],p,r,i)}else l.t==="if"&&_c(e,l.kids,[...n,l],[...o,s],s,r,i)}function Zb(e,t,n){if(!t&&!n)return e;let o=/^<([a-zA-Z][\w:-]*)/.exec(e),s=e.slice(o[0].length);if(n){let r=/\sstyle="([^"]*)"/.exec(s);r?s=s.replace(r[0],` style="${n};${r[1]}"`):t=`${t} style="${n}"`.trim()}return`<${o[1]}${t?` ${t}`:""}${s}`}function Gb(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),n=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:n}}function wf(e,t,n,o){let s=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(s=0;s<e.chain.length&&s<t.chain.length&&e.chain[s]===t.chain[s];)s++;let r={...e.node,open:Zb(e.node.open,n,o)},i=Hb.has(e.node.tag)?"span":"div";for(let a=e.chain.length-1;a>=s;a--){let l=e.chain[a];if(l.t==="if")r={t:"if",open:l.open,close:l.close,kids:[r]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(r={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[r],addr:null,locked:null})}}return r}function yf(e,t){for(let n=e.length-1;n>=0;n--){let o=e[n];o.t!=="el"&&o.t!=="if"||(yf(o.kids,t),o.t==="if"&&t.has(o)&&o.kids.every(s=>s.t==="text"&&!s.raw.trim())&&e.splice(n,1))}}var Xb=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function Rc(e,t){let n=Wb(t),o=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!n.size&&!o.length)return e;let s={},r=new Map,i=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(s[p]=po(d,p),_c(p,s[p],[],[],"",r,i));if(!Object.keys(s).length)return e;for(let p of n){let d=r.get(p);if(!d)continue;let u=[i.get(p),...o.filter(([,h])=>h.pieces.some(f=>f.id===`el:${p}`)).map(([h])=>r.get(h.slice(3)))];for(let h of u)if(h&&(h.node===d.node||h.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let a=[];for(let[p,d]of o){let u=r.get(p.slice(3));if(!u)continue;let h=d.pieces.filter(w=>!w.hidden&&Se(w.id)&&r.has(w.id.slice(3)));if(h.length&&(u.node.locked||jb.has(u.node.tag)||Vb.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let f={t:"raw",raw:""},m=u.node.kids.findIndex(w=>w.t==="el"&&d.pieces.some(y=>y.id===`el:${Oc(w.open,"data-mw-el")}`));u.node.kids.splice(m>=0?m:u.node.kids.length,0,f);let g={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};a.push({into:u.node.kids,at:f,node:()=>qb(d,h,(w,y,b)=>wf(r.get(w.id.slice(3)),g,y,b))})}for(let[p,d]of i){let u=r.get(p),{attrs:h,style:f}=Gb(d.node.open);a.push({into:d.siblings,at:d.node,node:()=>u?wf(u,d,h,f):{t:"text",raw:""}})}let l=new Set;for(let p of n){let d=r.get(p);if(d){Xb(d);for(let u of d.chain)u.t==="if"&&l.add(u)}}for(let p of Object.values(s))yf(p,l);for(let p of a){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(s))c[p]=zt(d);return c}function qb(e,t,n){let o=()=>({t:"text",raw:`
`}),s=l=>l.flatMap((c,p)=>p?[o(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:s(t.map(l=>{let{attrs:c,style:p}=Uo(l.phone);return n(l,c,p)}))};let r=t.map(l=>l.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,Cr(r)),fill:!1,gapX:e.grid.gapX,...Ai(e.grid),cells:r},a=t.map(l=>{let{attrs:c,style:p}=Ti(l);return n(l,c,p)});return{t:"el",tag:"div",open:Oi(i,void 0,!0),close:"</div>",kids:[o(),...s(a),o()],addr:null,locked:null}}function xf(e,t){let n=Object.fromEntries(Object.entries(e.blocks).filter(o=>typeof o[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(n),blocks:n,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{}}}var kf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),Sf=e=>typeof e=="string"?e:e.kind;function Kb(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,n=>`${n} ${t}`)}function $f(e,t,n,o,s){let r=(a,l)=>{let c=n(a);e.template==="wrapper"&&(c=yc(c,Sf(a.entry))),l&&(c=l(c));let p=s??o;return p&&(c=Kb(c,`data-mw-piece="${p}/${a.id}" data-mw-kind="${Sf(a.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!o)return"";let a=t.grid,l=e.grid??Vo,c=t.pieces.map(u=>u.cell),p={cols:a.cols,rows:Math.max(a.rows??1,Cr(c)),fill:!!l.fill&&!!e.grid,gapX:a.gapX,...Ai(a),cells:c},d=t.pieces.map(u=>r(u,h=>{let{attrs:f,style:m}=Ti(u);return Cf(h,f,m)}));return kf(e,[`${Oi(p,o,!e.grid)}
${d.join(`
`)}
</div>`])}if(o&&!t.pieces.length)return`<mw-drop data-mw-slot="${o}"></mw-drop>`;let i=t.pieces.map(a=>r(a,l=>{let{attrs:c,style:p}=Uo(a.phone);return c?Cf(l,c,p):l}));return kf(e,o&&i.length?[`<!--mw-slot ${o}-->`,...i,"<!--/mw-slot-->"]:i)}function Cf(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?n?`${n};${s[1]}`:s[1]:n;return e.slice(0,o.index)+`<${o[1]} ${t}${i?` style="${i}"`:""}${r}${o[3]}>`+e.slice(o.index+o[0].length)}var Lf=/\{\{label:(\w+)\|([^}]*)\}\}/g,Yb=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Pc(e){return[...e.matchAll(Lf)].map(t=>({role:t[1],label:t[2]}))}function ai(e,t,n){let o=new Set(t.map(s=>s.role));for(let s of[...n.hide??[],...Object.keys(n.labels??{})])if(!o.has(s))throw new Error(`${e} has no fact "${s}"`);for(let s of Object.values(n.labels??{}))if(!yn(s))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(s=>n.hide?.includes(s.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function Af(e,t){if(!e.includes(Ac)){if(t?.stamp)throw new Error("Only an ornament stamp takes stamp settings");return e}let n=t?.stamp?.turn;return e.replace(Ac,`data-mw-stamp="${Mc(t?.stamp)}"${n?` data-mw-turn="${n}"`:""}`)}var Ef=/<svg data-mw-shape=""[\s\S]*?<\/svg>/;function Mf(e,t){if(!t?.shape)return e;if(!Ef.test(e))throw new Error("Only a drawn shape takes shape settings");let n=gf(t.shape);if(n)throw new Error(`Bad shape: ${n}`);return e.replace(Ef,()=>bf(t.shape).replace("<svg ",'<svg data-mw-shape="" '))}function Ic(e,t){let n=new Set(t?.hide??[]);return Mf(Af(e,t),t).replace(Yb,(o,s)=>n.has(s)&&o.includes(`{{label:${s}|`)?"":o).replace(Lf,(o,s,r)=>t?.labels?.[s]!==void 0?Mo(t.labels[s]):r)}function zc(e,t){let n=new Set(t?.hide??[]);return Mf(Af(e,t),t).replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(o,s,r)=>n.has(s)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(o,s,r)=>t?.labels?.[s]!==void 0?Mo(t.labels[s]):r)}var Qs=e=>typeof e=="string"?e:e.kind,Fc=e=>vn.includes(e),Jb={fact:"fact",link:"link"},Tf=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function Qb(e,t){let n=Qs(t);return Tf(t)?Jb[n]:e.blocks[n]}var _o=(e,t)=>t.block??Qb(e,t.entry),Nc=e=>e.block?`b:${e.block}`:Tf(e.entry)?`${Qs(e.entry)}-styled`:Qs(e.entry);function er(e,t,n){let o=kn.exec(n)?.[2];return o?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${o}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(s,r,i)=>`${r}="${i}-${o}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(s,r,i)=>`${r}="${i.split(/\s+/).map(a=>`${a}-${o}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(s,r,i)=>`${r}="#${i}-${o}"`):e}function Bc(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!Cs(e.text))throw new Error("Bad words for a text piece");return}if(!yn(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=rp))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!Ss(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?op:sp;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function tr(e,t,n){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(o,s,r)=>{let i=s??r;if(t.kind==="text"){if(i==="text")return Mo(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return Mo(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return Mo(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${n(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var ew=/\{\{slot:([\w-]+)\}\}/g;function Ra(e,t){let n=e.slots??{};for(let s of Object.keys(t.slots??{}))if(!(s in n))throw new Error(`${e.id} has no slot "${s}"`);let o={};for(let[s,r]of Object.entries(n)){let i=t.slots?.[s]??Dn(xf(r));if(i.pieces.length>Ft)throw new Error(`${e.id} slot "${s}" holds more than ${Ft} pieces`);let a=new Set;for(let l of i.pieces){let c=Qs(l.entry);if(Se(l.id)){if(a.has(l.id))throw new Error(`${e.id} slot "${s}" holds "${l.id}" twice`);a.add(l.id);continue}if(!(c in Jt))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!r.blocks[c])throw new Error(`${e.id} slot "${s}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(Fc(c)){Bc(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${s}" holds "${l.id}" twice`);a.add(l.id)}if(i.grid){for(let l of i.pieces)if(!l.cell)throw new Error(`${e.id} slot "${s}": "${l.id}" has no cell`)}o[s]=i}return o}function tw(e,t,n){let o=e.slots?.[t];if(!o)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(o.template!==n)throw new Error(`${e.id} slot "${t}" sits in ${n}, not ${o.template}`);return o}function Dc(e,t){let n=e.card;if(!n)return;let o=Object.fromEntries(Object.entries(n.zones).filter(([s])=>In(n.template,s)===t));if(Object.keys(o).length)return{template:t,openers:t===n.template?n.openers:{},zones:o,...t===n.template&&n.keep?{keep:n.keep}:{},...t===n.template&&n.rest?{rest:n.rest}:{},...t===n.template&&n.panels?{panels:n.panels}:{}}}function Of(e,t){let n=Object.keys(e.zones)[0],o=Object.fromEntries(Object.entries(t??{}).filter(([s])=>vo(s,n)));return Object.keys(o).length?o:void 0}function _f(e,t,n,o,s,r=!1){let i=Dc(n,t),a=i&&Of(i,o.zones);if(i&&a){let y=Hc(e,{...n,card:i},a,r,(b,v)=>{let k=_o(v,b),C=er(s(k),k,b.id);return typeof b.entry!="string"?tr(C,b.entry,R=>`<!-- |field_${R}| -->`):(b.settings&&ai(`${n.id} card ${b.entry}`,Pc(C),b.settings),Ic(C,b.settings))});if(!i.rest?.length)return y;e=y}let l=t==="wrapper"&&!!o.canvas;l&&(e=nw(e,n,o.canvas,s,r));let c=Ra(n,o),p=r&&!l&&t==="wrapper"&&Ci(n.section,n.id)&&Object.keys(n.slots??{}).length>0,d=y=>p&&!/^box-/.test(y)&&!n.slots?.[y]?.list,u=`${n.section}/main`,h="";if(p){let{chains:y,openers:b,open:v}=ni(e,n.id,[],n.openers,n.canvasRoot);h=v;for(let[k,C]of b)e.includes(C.open)&&(e=e.replace(C.open,C.open.replace(/^<[a-zA-Z][\w-]*/,R=>`${R} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)));for(let k of Object.keys(n.slots??{})){let C=Al.includes(k)?y.get(k)?.at(-1):void 0;C&&e.includes(C.open)&&(e=e.replace(C.open,C.open.replace(/^<[a-zA-Z][\w-]*/,R=>`${R} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)))}}let f=e,m=new Set;for(;/\{\{slot:/.test(f);)if(f=f.replace(ew,(y,b)=>{if(m.has(b)&&t!=="wrapper")throw new Error(`${n.id} slot "${b}" shows twice`);return m.add(b),w(b)}),m.size>Object.keys(n.slots??{}).length+1)throw new Error(`${n.id}: slots inside slots go too deep`);if(!p)return f;let g=y=>y.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-canvas="${u}" data-mw-canvas-pre`);return h&&f.includes(h)?f.replace(h,g(h)):f.replace(/<([a-zA-Z][\w-]*)/,y=>g(y));function w(y){let b=tw(n,y,t);return $f(b,c[y],v=>{if(Se(v.id))return ii(v.id.slice(3));let k=_o(b,v),C=er(s(k),k,v.id);return typeof v.entry!="string"?tr(C,v.entry,R=>`<!-- |field_${R}| -->`):(v.settings&&ai(`${n.id} slot "${y}" ${v.entry}`,Pc(C),v.settings),Ic(C,v.settings))},r&&!d(y)?`${n.section}/${y}`:void 0,d(y)?u:void 0)}}function nw(e,t,n,o,s){let r=t.slots??{},i=[];for(let[u,h]of Object.entries(r))for(let f of Object.values(h.blocks)){let m=o(f),g=/\{\{slot:([\w-]+)\}\}/.exec(m);g&&i.push({slot:u,holds:g[1],html:m})}let a=ni(e,t.id,i,t.openers,t.canvasRoot),l=u=>Object.keys(r).find(h=>r[h].default.includes(u))??Object.keys(r).find(h=>!!r[h].blocks[u]),c=new Set,p=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),d(u)},d=u=>{let h=Qs(u.entry),f=a.openers.get(u.id);if(f&&h===u.id)return{html:f.html,chain:f.chain};if(h===u.id&&r[u.id]&&a.chains.get(u.id)?.length){let v=a.chains.get(u.id),k=v[v.length-1];return{html:`${k.open}${k.close||`</${k.tag}>`}`,chain:v.slice(0,-1)}}if(Se(u.id))return{html:ii(u.id.slice(3)),chain:[]};if(!(h in Jt))throw new Error(`Unknown piece "${h}"`);let m=u.block?Object.keys(r)[0]:l(h),g=m?r[m]:void 0;if(!m||!g||!u.block&&!g.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let y=_o(g,u),b=er(o(y),y,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(v,k)=>r[k]?.list?v:"");if(Fc(h))Bc(u.entry),b=tr(b,u.entry,v=>`<!-- |field_${v}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&ai(`${t.id} canvas ${u.entry}`,Pc(b),u.settings),b=Ic(b,u.settings)}return{html:yc(b,h),chain:a.chains.get(m)??[]}};return t.phoneMenu&&(a.after=ow(a.after,t,n,u=>d(u).html)),Xm(a,n,p,s?`${t.section}/main`:void 0)}function Hc(e,t,n,o,s){let r=t.card,i=Object.fromEntries(Object.entries(t.slots??{}).filter(([,f])=>f.template===r.template)),a=Object.fromEntries((r.keep??[]).map(f=>[`keep:${f}`,{class:f,after:!0}])),l=Object.fromEntries((r.rest??[]).map(f=>[`rest:${f}`,{class:f,tail:!0}])),c=ni(e,t.id,[],{...r.openers,...a,...l}),p=f=>Object.keys(i).find(m=>i[m].default.includes(f))??Object.keys(i).find(m=>!!i[m].blocks[f]),d=new Set,u=f=>{if(d.has(f.id))throw new Error(`${t.id} card holds "${f.id}" twice`);d.add(f.id);let m=Qs(f.entry),g=c.openers.get(f.id);if(g&&m===f.id)return{html:g.html,chain:g.chain};if(ye(f)&&m===f.id&&i[f.id]&&c.chains.get(f.id)?.length){let b=c.chains.get(f.id),v=b[b.length-1];return{html:`${v.open}${v.close||`</${v.tag}>`}`,chain:b.slice(0,-1)}}if(Se(f.id))return{html:ii(f.id.slice(3)),chain:[]};if(!(m in Jt))throw new Error(`Unknown piece "${m}"`);let w=f.block?Object.keys(i)[0]:p(m),y=w?i[w]:void 0;if(!w||!y||!f.block&&!y.blocks[m])throw new Error(`${t.id} has no place for "${m}"`);if(f.block&&!/^[\w-]+$/.test(f.block))throw new Error(`Bad block id ${f.block}`);if(Fc(m))Bc(f.entry);else if(typeof f.entry!="string")throw new Error(`"${m}" takes no settings`);return{html:s(f,y,w),chain:c.chains.get(w)??[]}};for(let[f]of Object.entries(r.openers))if(f==="post"&&!Object.values(n).some(m=>m?.pieces.some(g=>g.id==="post"&&!g.hidden)))throw new Error(`${t.id}: the post text must stay on the card`);let h=Object.fromEntries(Object.entries(r.zones).flatMap(([f,m])=>{let g=Ks(c.kids,m);return g?[[f,g]]:[]}));return Km(c,n,u,o?t.section:void 0,h)}function ow(e,t,n,o){let s=t.phoneMenu,r=po(e,`${t.id} phone menu`),i=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(s.list))return h;let f=i(h.kids);if(f)return f}return null},a=i(r);if(!a)throw new Error(`${t.id}: no phone menu .${s.list}`);let l=new Map(n.pieces.map(u=>[u.id,u])),c=[];for(let u of _n(n)){let h=l.get(u);if(h.phone?.hide||ye(h)||Se(h.id))continue;let f=o(h).trim();!/^<a\b/.test(f)&&!/data-mw-switcher/.test(f)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${f}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${f}</div>`:f)}let p=0,d=[];for(let u of a.kids)u.t==="el"&&p>=s.keep||(u.t==="el"&&p++,d.push(u));return d.push({t:"raw",raw:`<div class="${s.section}">
${c.join(`
`)}
</div>
`}),a.kids=d,a.open=a.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),zt(r)}function _a(e,t,n,o=!1,s=()=>{},r=!1){if(!e.includes("<mw-slotset"))return e;!r&&t.card?.root&&(e=rw(e,t,d=>_a(d,t,n,o,s,!0)));let i=Ra(t,n),a=t.card,l=a&&Dc(t,a.template),c=l&&Of(l,n.zones);if(l&&c){let d=Object.entries(t.slots??{}).filter(([,u])=>u.template===l.template).map(([u])=>u);if(d.some(u=>e.includes(`<mw-slotset n="${u}">`))){let u=new Map,h=[],f=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(y,b,v)=>d.includes(b)?(u.set(b,v),`{{slot:${b}}}`):(h.push(y),`<mw-hold i="${h.length-1}"></mw-hold>`)),m=Hc(f,{...t,card:l},c,o,(y,b,v)=>{let k=u.get(v)??"",C=new Map;for(let Le of k.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))C.set(Le[1],Le[2]);let R=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(k)?.[1],L=R?JSON.parse(R):{},Z=y,G=_o(b,Z),ue=er(C.get(Nc(Z))??(y.block?s(y.block):void 0)??"",G,y.id);return typeof y.entry!="string"?tr(ue,y.entry,Le=>L[Le]??""):(y.settings&&ai(`${t.id} card ${y.entry}`,[...ue.matchAll(/<mw-f k="(\w+)">/g)].map(Le=>({role:Le[1],label:""})),y.settings),zc(ue,y.settings))}),g=a&&{...a,zones:Object.fromEntries(Object.entries(a.zones).filter(([y])=>!(y in l.zones)))},w=m.replace(/\{\{slot:([\w-]+)\}\}/g,(y,b)=>u.has(b)?`<mw-slotset n="${b}">${u.get(b)}</mw-slotset>`:y);return _a(w.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(y,b)=>h[Number(b)]),{...t,card:g&&Object.keys(g.zones).length?g:void 0},n,o,s)}}let p=new Map;return a&&(e=sw(e,t,n,o,s,p)),o&&l&&!c&&Ts(t.id)&&(e=iw(e,{...t,card:l},p)),e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(d,u,h)=>{let f=new Map;for(let b of h.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))f.set(b[1],b[2]);let m=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(h)?.[1],g=m?JSON.parse(m):{},w=i[u];if(!w)throw new Error(`${t.id} has no slot "${u}"`);let y=t.slots[u];return $f(y,w,b=>{if(Se(b.id))return ii(b.id.slice(3));let v=_o(y,b),k=er(f.get(Nc(b))??(b.block?s(b.block):void 0)??"",v,b.id);return typeof b.entry!="string"?tr(k,b.entry,C=>g[C]??""):(b.settings&&ai(`${t.id} slot "${u}" ${b.entry}`,[...k.matchAll(/<mw-f k="(\w+)">/g)].map(C=>({role:C[1],label:""})),b.settings),zc(k,b.settings))},o&&!p.has(u)?`${t.section}/${u}`:void 0,p.has(u)?`${t.section}/${p.get(u)}`:void 0)})}function sw(e,t,n,o,s,r){let i=t.card;for(let[a,l]of Object.entries(i.zones)){let c=In(i.template,a);if(c===i.template)continue;let p=Object.entries(t.slots??{}).filter(([,g])=>g.template===c).map(([g])=>g),d=Math.min(...p.map(g=>e.indexOf(`<mw-slotset n="${g}">`)).filter(g=>g>=0));if(!Number.isFinite(d))continue;let u=[...e.slice(0,d).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(g=>g[3].split(/\s+/).includes(l)),h=u[u.length-1];if(!h||h[0].includes("data-mw-canvas")||h[0].includes("data-mw-card"))continue;let f=n.zones?.[a],m=Dc(t,c);if(f&&m){let g=new Map,w=[],y=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(C,R,L)=>p.includes(R)&&!g.has(R)?(g.set(R,L),`{{slot:${R}}}`):(w.push(C),`<mw-hold i="${w.length-1}"></mw-hold>`)),b=y.indexOf(h[0]),v=Rf(y,b,h[1]),k=Hc(y.slice(b,v),{...t,card:m},{[a]:f},o,(C,R,L)=>{let Z=g.get(L)??"",G=new Map;for(let X of Z.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))G.set(X[1],X[2]);let ue=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(Z)?.[1],Le=ue?JSON.parse(ue):{},ve=C,_=_o(R,ve),B=er(G.get(Nc(ve))??(C.block?s(C.block):void 0)??"",_,C.id);return typeof C.entry!="string"?tr(B,C.entry,X=>Le[X]??""):zc(B,C.settings)});e=(y.slice(0,b)+k+y.slice(v)).replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(C,R)=>w[Number(R)])}else if(o&&Ts(t.id)){for(let w of p)r.set(w,a);let g=h.index;e=e.slice(0,g)+h[0].replace(/^<[a-zA-Z][\w-]*/,w=>`${w} data-mw-canvas="${t.section}/${a}" data-mw-canvas-pre`)+e.slice(g+h[0].length)}}return e}function rw(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,p])=>p.template===o.template).map(([p])=>p),r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(p,d)=>(r.push(p),`<mw-hold i="${r.length-1}"${s.includes(d)?" mine":""}></mw-hold>`)),a=p=>p.replace(/<mw-hold i="(\d+)"( mine)?><\/mw-hold>/g,(d,u)=>r[Number(u)]),l="",c=i;for(;;){let p=c.search(/<mw-hold i="\d+" mine>/);if(p<0)break;let d=[...c.slice(0,p).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(m=>m[3].split(/\s+/).includes(o.root)),u=d[d.length-1];if(!u)break;let h=u.index,f=Rf(c,h,u[1]);if(f<=p)break;l+=a(c.slice(0,h))+n(a(c.slice(h,f))),c=c.slice(f)}return l+a(c)}function Rf(e,t,n){let o=new RegExp(`<(/?)${n}\\b[^>]*>`,"gi");o.lastIndex=t;let s=0;for(let r=o.exec(e);r;r=o.exec(e))if(s+=r[1]?-1:1,s===0)return r.index+r[0].length;throw new Error(`no close for <${n}>`)}function iw(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,m])=>m.template===o.template).map(([m])=>m);if(!s.some(m=>e.includes(`<mw-slotset n="${m}">`)))return e;let r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(m,g)=>(r.push(m),s.includes(g)?`{{slot:${g}}}<mw-hold i="${r.length-1}"></mw-hold>`:`<mw-hold i="${r.length-1}"></mw-hold>`)),a=ni(i,t.id,[],o.openers),l=new Map(Object.entries(o.zones).map(([m,g])=>[g,m])),c=m=>{for(let g=m.length-1;g>=0;g--)for(let w of(/\sclass=(["'])([\s\S]*?)\1/.exec(m[g].open)?.[2]??"").split(/\s+/))if(l.has(w))return l.get(w)},p=new Map,d=(m,g)=>p.set(m,[...p.get(m)??[],g]),u={t:"el",open:a.open};for(let m of s){let g=c([u,...a.chains.get(m)??[]]);g&&n.set(m,g)}for(let[m,g]of a.openers){let w=po(g.html,t.id)[0],y=c([u,...g.chain,...w&&w.t==="el"?[w]:[]])??o.openers[m]?.zone;y&&d(g.open,`data-mw-piece="${t.section}/${y}/${m}" data-mw-kind="${m}"`)}let h=po(i,t.id);for(let[m,g]of Object.entries(o.zones)){let w=Ks(h,g);if(w){d(w.open,`data-mw-canvas="${t.section}/${m}" data-mw-canvas-pre`);for(let[y,b]of Object.entries(o.panels??{})){let v=Ks(w.kids,b);v&&d(v.open,`data-mw-piece="${t.section}/${m}/${y}" data-mw-kind="${y}"`)}}}let f=i;for(let[m,g]of p)f=f.replace(m,m.replace(/^<[a-zA-Z][\w-]*/,w=>`${w} ${g.join(" ")}`));return f.replace(/\{\{slot:[\w-]+\}\}/g,"").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(m,g)=>r[Number(g)])}function Pf(e,t,n,o){if(!e.slots)return t;let s=Ra(e,n),r=new Set;for(let[a,l]of Object.entries(s))for(let c of l.pieces)Se(c.id)||r.add(_o(e.slots[a],c));for(let a of[n.canvas,...Object.values(n.zones??{})])for(let l of a?.pieces??[])l.block&&!l.hidden&&/^[\w-]+$/.test(l.block)&&r.add(l.block);let i=[...r].sort().map(o).filter(a=>a.trim());return i.length?[t,...i].join(`
`):t}function If(e,t,n){let o={...e.fields};if(!e.slots)return o;let s=Ra(e,t);for(let[r,i]of Object.entries(s))for(let a of i.pieces){if(Se(a.id))continue;let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[p,d]of Object.entries(n(_o(e.slots[r],a))??{}))c?.hide?.includes(p)||(o[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof l!="string"&&l.kind==="fact"&&(o[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return o}function zf(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var Nf=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Ff(e){let t=Do[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function aw(e,t){let n=Do[e],o=Nf(t?.words?.trim()||n.label),s=t?.emoji?.trim(),r=t&&s&&yi(s)?t.show:"words";if(r==="words"&&o===n.label)return Ff(e);let i=n.size==="large"?"div":"span",a=[n.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Nf(s)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${o}</span>`:r==="both"?` <span class='mw-btn-words'>${o}</span>`:o;return`<${i} class='${a}' data-mw-btn='${e}'>${l}${c}</${i}>`}function Bf(e,t){if(!t)return e;for(let n of vi){let o=aw(n,t[n]),s=Ff(n);o!==s&&(e=lw(e,s,o))}return e}function lw(e,t,n){return e.split(t).join(n).split(t.replace(/'/g,'"')).join(n)}var cw=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function Df(e,t){return t==="all"?e:e.replace(cw,(n,o)=>t.has(o)?n:"")}function Hf(e,t,n,o={}){let s={};for(let y of Je){let b=e.parts[y].part,v=t.parts[b];if(!v)throw new Error(`Preview data for ${b} is not loaded`);if(v.manifest.section!==y)throw new Error(`${b} is a ${v.manifest.section} part, not ${y}`);s[y]=v}let r=e.layout?.page,i=Pd(r);i&&(s.header={...s.header,manifest:Ta(s.header.manifest,r)});let a=Object.fromEntries(Je.map(y=>{let b=s[y];return[y,{manifest:b.manifest,css:Pf(b.manifest,b.css,Rs(e,y),v=>b.blocks[v]?.css??t.blocks?.[v]?.css??"")}]})),l=mf(e,a,{...t.base,wrapper:""}),c=y=>s[y].pages[n],p={...t.page.cores,"core-CSS":`<style>
${l.css}
</style>`};if(o.markPieces){let y=b=>`<mw-mark data-k="${b}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${y("ad")}${p["core-BOARD_HEADER"]??""}${y("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${y("cr")}${p["core-COPYRIGHT"]}${y("crend")}`)}let d=vf(e.layout),u={};for(let y of["header","navigation"]){let b=Je.find(R=>s[R].manifest.slot===y),v=b?c(b)?.wrapper:void 0,k=v!==void 0&&b==="header"?v+i:v;if(!b||!k)continue;let C=s[b];u[y]=_f(k,"wrapper",C.manifest,Rs(e,b),R=>t.page.blocks?.[R]??C.blocks[R]?.html??t.blocks?.[R]?.html??"",o.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=Rc(u,d),f=y=>h[y]!==void 0?To(h[y],e,p):"",m=Je.map(y=>{let b=c(y)?.crumbs;return b?To(b,e,p):""}).join(""),g=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(y,b,v)=>{let k=c(b),C=k?.regions[Number(v)];if(C===void 0)throw new Error(`${s[b].manifest.id} has no region ${v} on the ${n} page`);let R=b,L=_a(C,s[R].manifest,Rs(e,R),o.markPieces,Z=>t.blocks?.[Z]?.html);return To(Rc({r:L},d).r,e,k.values)}),w=To(t.page.shell,e,{...l.raw,...p,"core-BOARD":g,...hf(e,s.navigation.manifest,{header:f("header"),navigation:f("navigation"),crumbs:m},o.markPieces),"license-comment":""});return w=Df(w,o.inspect?"all":Im(e)),e.tokens.menuIcons||(w=Am(w)),w=Bf(w,e.tokens.buttons),o.theme&&(w=w.replace("<html",`<html data-theme="${o.theme}"${o.extra?` data-mw-theme="x${o.extra}"`:""}`)),{html:w,issues:l.issues}}var jf="A-Za-z0-9_-",jc=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,Pa=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function Vf(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(n,o)=>o?`.${t(o)}`:n)}function Wf(e,t=Math.random){let n=new Set;for(let u of e.matchAll(jc))for(let h of u[3].split(/\s+/))h&&n.add(h);let o=new Set,s=[];for(let u of e.matchAll(Pa)){Vf(u[2],h=>(o.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))s.push(h[1])}let r=e.replace(Pa,"").replace(jc," "),i=u=>new RegExp(`(^|[^${jf}])${u.replace(/[-]/g,"\\-")}($|[^${jf}])`).test(r),a={},l=new Map,c=new Set([...n,...o]);for(let u of n){if(!o.has(u)||/^\d/.test(u)||s.some(f=>u.includes(f))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(u,h),a[h]=u}let p=u=>l.get(u)??u;return{html:e.replace(jc,(u,h,f,m)=>`${h}${f}${m.split(/(\s+)/).map(p).join("")}${f}`).replace(Pa,(u,h,f,m)=>h+Vf(f,p)+m),map:a}}function Uf(e){return e.replace(Pa,(t,n,o,s)=>{let r=o.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return n+r.replace(/\n\s*\n+/g,`
`).trim()+s})}var dw={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},pw=["wrapper","profile","memberlist_row","mini_profile","post_row"],gn="Can't go here.";function Ia(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function Vc(e,t){if(e.fields&&!pw.includes(t))return`${gn} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${gn} This piece only works in the page frame.`;let n=e.fits.find(s=>s!==t)??e.fits[0],o=n?dw[n]:void 0;return o?`${gn} This piece shows ${o}.`:`${gn} This spot does not take this piece.`}function nr(e,t,n){if(!e)return;e.hide&&!e.hide.every(s=>/^\w+$/.test(s))&&n("Unknown fact"),e.labels&&!Object.entries(e.labels).every(([s,r])=>/^\w+$/.test(s)&&yn(r))&&n("A label needs 1 to 40 characters, with no < or >");let o={};if(e.hide?.length&&(o.hide=[...e.hide]),e.labels&&Object.keys(e.labels).length&&(o.labels={...e.labels}),e.stamp){t in jo||n("Only an ornament stamp takes these settings");let s=e.stamp,r={};s.family!==void 0&&(go.includes(s.family)?r.family=s.family:n("Unknown ornament style")),s.seed!==void 0&&(Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=ki?r.seed=s.seed:n("Unknown design")),s.ornate!==void 0&&(typeof s.ornate=="number"&&s.ornate>=0&&s.ornate<=1?r.ornate=Math.round(s.ornate*100)/100:n("Detail runs from 0 to 1")),s.turn!==void 0&&(Number.isInteger(s.turn)&&s.turn>=1&&s.turn<=3?r.turn=s.turn:n("Unknown turn")),t!=="orncorner"&&(r.turn??0)>1&&n("Only a corner turns to every corner"),(t==="orncenter"||t==="ornmark")&&delete r.turn,Object.keys(r).length&&(o.stamp=r)}return Object.keys(o).length?o:void 0}var li=class extends Error{},ce=e=>{throw new li(e)},uw=(e,t)=>n=>{if(!n||!As(n.slot))return!1;let o=e.parts[n.section]?.part;return!!o&&(!!e.layout?.canvases?.[`${o}/${n.slot}`]||!!t.canvases?.[`${o}/${n.slot}`])},Qe=e=>e==="navigation"?"menu bar":e==="header"?"header":e==="postRow"?"post":e==="index"?"forum row":e==="profile"?"profile":e==="topicList"?"topic row":e==="memberList"?"member row":e==="boardStats"?"board stats":"card",hw=19,mw=.25,fw=4,gw=e=>hp(tt(e))/tt(e);function cn(e,t,n=ut){let o=e.parts[t]?.card,s=n===ut?"wrapper":o?In(o,n):void 0,r=n===ut?[]:e.parts[t]?.restSlots??[];return Object.entries(e.parts[t]?.slots??{}).filter(([i,a])=>a.template===s&&!/^box-/.test(i)&&!a.list&&!r.includes(i))}function Kn(e,t,n){return ye(n)&&e.parts[t]?.slots[n.id]?"panel":e.parts[t]?.openers?.includes(n.id)&&(typeof n.entry=="string"?n.entry:n.entry.kind)===n.id?"menu":null}var bw=(e,t,n=ut)=>n===ut?Object.entries(e.parts[t]?.slots??{}).filter(([o,s])=>s.template==="wrapper"&&!/^box-/.test(o)):cn(e,t,n);function Gc(e,t,n,o,s=ut){let r=e.parts[t]?.part;if(!r)return ce("There is no part here");let i=`${r}/${s}`,a=e.layout?.canvases?.[i];!a&&s!==ut&&Nn(e.layout?.canvases,r).some(c=>vo(c,s))&&ce(`The ${Qe(t)} has no ${Pn[s]?.toLowerCase()??"such zone"}`);let l=a??(s===ut?vw(e,t,r,i,n,o):ww(e,t,r,s,n,o));return{key:i,part:r,section:t,zone:s,canvas:structuredClone(l)}}var Lt=(e,t,n,o)=>Gc(e,t.section,n,o,t.slot);function ww(e,t,n,o,s,r){let i=jt.filter(d=>s.canvases?.[`${n}/${d}`]&&vo(d,o));if(!i.length||!s.parts[n]?.card)return ce(`This ${Qe(t)} can't be placed freely yet`);if(!i.includes(o))return ce(`The ${Qe(t)} has no such zone`);let a=Object.fromEntries(i.map(d=>[d,structuredClone(s.canvases[`${n}/${d}`])])),l=a[o]?.pieces.some(ye);for(let d of l?[]:r?.cells??[]){let u=a[o],h=u.pieces.find(m=>m.id===d.id),f=Ct({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},tt(u));h&&(h.frame={...f,...zn(h)?{h:h.frame.h}:{}})}let c=d=>i.find(u=>a[u].pieces.some(h=>h.id===d)),p=Object.fromEntries(i.map(d=>[d,[]]));for(let[d,u]of cn(s,n,o)){let h=sn(e,t,u,d).pieces,f=h.map(m=>c(m.id)).find(Boolean)??u.default.map(c).find(Boolean)??i[0];for(let m of h){if(Se(m.id)||i.some(b=>p[b].some(v=>v.id===m.id)))continue;let g=c(m.id)??f,w=a[g].pieces.find(b=>b.id===m.id),y=Math.max(0,...a[g].pieces.map(b=>Dt(b.frame)),...p[g].map(b=>Dt(b.frame)));p[g].push({id:m.id,entry:structuredClone(m.entry),frame:w?{...w.frame}:Ct({x:0,y,w:12,h:4},tt(a[g])),...w?.ratio?{ratio:w.ratio}:{},...m.block?{block:m.block}:{},...m.settings?{settings:structuredClone(m.settings)}:{},...m.hidden?{hidden:!0}:{},...m.phone?{phone:{...m.phone}}:{},...m.layer?{layer:m.layer}:{}})}}for(let d of i)for(let u of a[d].pieces)Kn(s,n,u)&&!p[d].some(h=>h.id===u.id)&&p[d].push(structuredClone(u));for(let d of i)for(let u of a[d].pieces)u.id.includes("~")&&!i.some(h=>p[h].some(f=>f.id===u.id))&&p[d].push(structuredClone(u));for(let[d]of cn(s,n,o))delete e.layout?.boxes[Vt(n,d)];e.layout??={boxes:{}},e.layout.canvases??={};for(let d of i)d!==o&&(e.layout.canvases[`${n}/${d}`]={pieces:p[d],...a[d].cols?{cols:a[d].cols}:{}});return{pieces:p[o],...a[o].cols?{cols:a[o].cols}:{}}}function vw(e,t,n,o,s,r){let i=s.canvases?.[o];if(!i)return ce(`This ${Qe(t)} can't be placed freely yet`);let a=structuredClone(i);for(let d of r?.cells??[]){let u=a.pieces.find(f=>f.id===d.id),h=Ct({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},tt(a));u?u.frame=h:a.pieces.push({id:d.id,entry:d.id,frame:h})}let l=new Map(a.pieces.map(d=>[d.id,d])),c=[],p=Math.max(0,...a.pieces.map(d=>Dt(d.frame)));for(let[d,u]of cn(s,n))for(let h of sn(e,t,u,d).pieces){if(Se(h.id)||c.some(g=>g.id===h.id))continue;let f=l.get(h.id),m=f?{...f.frame}:{x:0,y:p,w:12,h:4};f||(p+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:m,...f?.ratio?{ratio:f.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:f?.who?{who:f.who}:{}})}for(let d of a.pieces)Kn(s,n,d)&&!c.some(u=>u.id===d.id)&&c.push(structuredClone(d));for(let[d]of cn(s,n))delete e.layout?.boxes[Vt(n,d)];return{pieces:c,...a.cols?{cols:a.cols}:{}}}function Zf(e,t,n){let o=e.layout?.canvases?.[t];o&&(o.pieces=o.pieces.filter(s=>s.id!==n))}function it(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function Nt(e,t){return e.canvas.pieces.find(n=>n.id===t)??ce("That piece is gone")}function yw(e,t,n,o=ut){if(Kn(e,t,n))return null;let s=bw(e,t,o).map(([,r])=>Ar(e,r,n));return s.includes(null)?null:s[0]??"does not take it"}var Uc=(e,t,n)=>e.ratio?Math.max(1,Math.round(t*gw(n)/e.ratio/bo)):void 0;function Gf(e,t,n,o){let s=Nt(e,t),r=ye(s)?wo(e.canvas,t):[],i=s.frame;s.frame=Ct({...i,x:n,y:o},tt(e.canvas)),r.length||(s.frame=Rl(e.canvas,s.id,s.frame,zn(s)).frame);let a=s.frame.x-i.x,l=s.frame.y-i.y;for(let p of r){let d=Nt(e,p);d.frame=Ct({...d.frame,x:d.frame.x+a,y:d.frame.y+l},tt(e.canvas))}let c=e.canvas.pieces.filter(p=>p!==s&&!p.hidden&&!r.includes(p.id)&&ye(p)===ye(s)&&no(p,s)&&Na(p.frame,s.frame)).map(Ht);c.length&&Math.max(...c)>=Ht(s)&&(s.layer=$r(s,Math.max(...c)+1),(s.layer===0||ye(s)&&s.layer===-1)&&delete s.layer)}var Zc=e=>new Set(e.canvas.pieces.map(t=>t.id));function za(e,t){let n=Zc(e);if(je(t)){if(!n.has(t))return t;for(let o=2;o<=hw;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return ce(`The ${Qe(e.section)} has this piece as many times as it can`)}for(let o=1;o<=$s;o++)if(!n.has(`c${o}`))return`c${o}`;return ce(`The ${Qe(e.section)} holds as many pieces as it can`)}function Wc(e,t,n,o){o.kind!=="cell"&&ce(`Drop it on the ${Qe(e.section)} where it shows`);let s=yw(t,e.part,n,e.zone);s&&ce(`The ${Qe(e.section)} ${s}`),e.canvas.pieces.length>=$s&&ce(`The ${Qe(e.section)} holds as many pieces as it can`),zn(n)&&(e.zone==="top"||e.zone==="bottom")&&!t.parts[e.part]?.growBars?.includes(e.zone)&&ce(`The ${Pn[e.zone].toLowerCase()} is for short pieces. Put this in a column.`);let r=o.cell;n.frame=Ct({x:r.c-1,y:r.r-1,w:r.w,h:Uc(n,r.w,e.canvas)??r.h},tt(e.canvas)),n.frame=Rl(e.canvas,n.id,n.frame,zn(n)).frame,n.layer=$r(n,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!ye(i)&&no(i,n)&&Na(i.frame,n.frame)).map(Ht))+1),(n.layer===0||ye(n)&&n.layer===-1)&&delete n.layer,e.canvas.pieces.push(n)}var Na=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function xw(e,t){for(let[n,o]of Object.entries(e.parts))if(o)for(let s of[ut,...jt]){let r=`${o.part}/${s}`,i=e.layout?.canvases?.[r]?.pieces.find(a=>a.id===`el:${t}`);if(i)return{section:n,key:r,piece:i}}return null}function kw(e,t,n,o,s=ut){let r=cn(t,o,s),i=t.elements?.[n.replace(/~\d{1,2}@/,"@")];if(r.some(([c])=>i?.inner?.includes(`${o}/${c}`)))return"That spot is inside it";let a=r.map(([c,p])=>Tr(e,t,n,o,c,p));if(a.includes(null))return null;let l=a[0]??"";return l.startsWith("stays in")?"It stays with the rest of its template":l.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function Sw(e,t){let n=Or(e,t);if(!n||!e.layout)return;let o=e.layout.boxes[n.key];o.pieces=o.pieces.filter(s=>s.id!==`el:${t}`),n.key.startsWith("el:")&&!o.pieces.length&&delete e.layout.boxes[n.key]}function qf(e,t,n,o,s){let r=uw(e,n),i="piece"in t?t.piece:void 0,a="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let l=xw(e,t.el);if(t.t==="dropEl"&&r(t.target.slot)){t.target.kind!=="cell"&&ce(`Drop it on the ${Qe(t.target.slot.section)} where it shows`);let c=t.target,p=Lt(e,c.slot,n,c.fine);if(l&&l.key===p.key)return Gf(p,`el:${t.el}`,c.cell.c-1,c.cell.r-1),it(e,p),!0;n.elements||ce("This library cannot move elements");let d=kw(e,n,t.el,p.part,p.zone);d&&ce(d),p.canvas.pieces.length>=$s&&ce(`The ${Qe(p.section)} holds as many pieces as it can`),l&&Zf(e,l.key,`el:${t.el}`),Sw(e,t.el);let u={id:`el:${t.el}`,entry:Go,frame:Ct({x:c.cell.c-1,y:c.cell.r-1,w:c.cell.w,h:c.cell.h},tt(p.canvas))};return u.layer=$r(u,Math.max(-1,...p.canvas.pieces.filter(h=>!h.hidden&&!ye(h)&&Na(h.frame,u.frame)).map(Ht))+1),u.layer===0&&delete u.layer,p.canvas.pieces.push(u),it(e,p),!0}return l?t.t==="dropEl"?(Zf(e,l.key,`el:${t.el}`),!1):((t.t==="hideEl"?l.piece.hidden:!l.piece.hidden)&&ce(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?l.piece.hidden=!0:delete l.piece.hidden,!0):!1}if(!r(i)&&!r(a?.slot)&&!(t.t==="reset"&&r(t.slot))&&t.t!=="fit"&&t.t!=="zone")return!1;switch(t.t){case"drop":{if(r(i)&&r(a.slot)){a.kind!=="cell"&&ce(`Drop it on the ${Qe(a.slot.section)} where it shows`);let p=a;if(i.section!==a.slot.section||i.slot!==a.slot.slot){let u=Lt(e,i,n),h=Nt(u,i.id),f=i.section===a.slot.section&&vo(i.slot,a.slot.slot);Kn(n,u.part,h)&&!f&&ce(`This ${Kn(n,u.part,h)} belongs to the ${Qe(u.section)}`);let m=Lt(e,a.slot,n,p.fine),g=Zc(m).has(h.id)?za(m,h.entry):h.id,w=typeof h.entry=="string"?h.entry:h.entry.kind,y=cn(n,m.part,m.zone).some(([,L])=>L.blocks[w]),b=cn(n,u.part,u.zone).find(([,L])=>L.blocks[w])?.[1],v=h.block??(y?void 0:b?.blocks[w]),k=cn(n,m.part,m.zone)[0]?.[1].template,C=b?.template;v&&k&&C&&k!==C&&!Se(h.id)&&!_i(n.scope??{},v,k,[C])&&ce(gn);let R={...structuredClone(h),id:g,...v?{block:v}:{}};return delete R.layer,delete R.phone,u.canvas.pieces=u.canvas.pieces.filter(L=>L!==h),Wc(m,n,R,a),it(e,u),it(e,m),!0}let d=Lt(e,i,n,p.fine);return Gf(d,i.id,p.cell.c-1,p.cell.r-1),it(e,d),!0}if(r(a.slot)){let p=s(t.piece);p||ce("That piece is gone");let d=Lt(e,a.slot,n,a.kind==="cell"?a.fine:void 0),u=typeof p.entry=="string"?p.entry:p.entry.kind,h=n.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],f=cn(n,d.part,d.zone).some(([,w])=>w.blocks[u]),m=p.block??(f?void 0:h?.blocks[u]),g={id:za(d,p.entry),entry:structuredClone(p.entry),frame:{x:0,y:0,w:1,h:1},...m?{block:m}:{},...p.settings?{settings:structuredClone(p.settings)}:{},...h?.who?{who:h.who}:{}};return Wc(d,n,g,a),it(e,d),o({t:"remove",piece:t.piece}),!0}let l=Lt(e,i,n),c=Nt(l,i.id);return Se(c.id)?(l.canvas.pieces=l.canvas.pieces.filter(p=>p!==c),it(e,l),o({t:"dropEl",el:c.id.slice(3),target:a}),!0):(Kn(n,l.part,c)&&ce(`This ${Kn(n,l.part,c)} belongs to the ${Qe(l.section)}`),l.canvas.pieces=l.canvas.pieces.filter(p=>p!==c),it(e,l),o({t:"add",entry:c.entry,...c.block?{block:c.block}:{},target:a}),!0)}case"add":{let l=Lt(e,t.target.slot,n,t.target.kind==="cell"?t.target.fine:void 0),c=structuredClone(t.entry),p=typeof c=="string"?c:c.kind,d=Zo[p],u=n.scope?.[t.block??""]?.who,h=t.settings?nr(t.settings,p,ce):void 0;return Wc(l,n,{id:za(l,c),entry:c,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...h?{settings:h}:{},...d?{ratio:d.ratio}:{},...u?{who:u}:{}},t.target),it(e,l),!0}case"resize":{let l=Lt(e,t.piece,n,t.fine),c=Nt(l,t.piece.id),p=t.c??c.frame.x+1,d=t.r??c.frame.y+1,u=Ct({x:p-1,y:d-1,w:t.w,h:t.h},tt(l.canvas)),h=Uc(c,u.w,l.canvas);if(h&&(u=Ct({...u,h},tt(l.canvas))),ye(c)){let f=wo(l.canvas,c.id).map(m=>Nt(l,m).frame);if(f.length&&!f.every(m=>Ml(m,u))){let m=Math.min(u.x,...f.map(b=>b.x)),g=Math.min(u.y,...f.map(b=>b.y)),w=Math.max(u.x+u.w,...f.map(b=>b.x+b.w)),y=Math.max(u.y+u.h,...f.map(b=>b.y+b.h));u=Ct({x:m,y:g,w:w-m,h:y-g},tt(l.canvas))}}return c.frame=u,it(e,l),!0}case"fit":{let l=e.parts[t.section]?.part;if(!l)return!0;for(let c of[ut,...jt]){if(!e.layout?.canvases?.[`${l}/${c}`])continue;let p=Gc(e,t.section,n,void 0,c),d=p.canvas.pieces;for(let{id:u,h}of t.sizes){let f=d.find(g=>g.id===u);if(!f||zn(f)||!Number.isInteger(h)||h<=f.frame.h)continue;let m=f.frame;d=d.map(g=>g===f?{...g,frame:Ct({...m,h},tt(p.canvas))}:g),d=Tl(d,u,m)}p.canvas.pieces=d.map(u=>({...u,frame:Ct(u.frame,tt(p.canvas))})),it(e,p)}return!0}case"who":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id);return ye(c)&&ce("A panel shows to everyone"),(c.who??null)===t.who&&ce("It shows to them already"),t.who?c.who=t.who:delete c.who,it(e,l),!0}case"ratio":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id);ye(c)&&ce("A panel takes its shape from its frame");let p=c.frame;t.ratio===null?delete c.ratio:t.ratio>=mw&&t.ratio<=fw?c.ratio=t.ratio:ce("That shape is too narrow or too wide");let d=Uc(c,p.w,l.canvas);return d&&(c.frame=Ct({...p,h:d},tt(l.canvas)),l.canvas.pieces=Tl(l.canvas.pieces,c.id,p).map(u=>({...u,frame:Ct(u.frame,tt(l.canvas))}))),it(e,l),!0}case"remove":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id);return c.id==="post"&&l.zone!==ut&&ce("Jcink needs the post text on every post, so it stays"),Se(c.id)||Kn(n,l.part,c)==="menu"?c.hidden=!0:l.canvas.pieces=l.canvas.pieces.filter(p=>p!==c),ye(c)||(l.canvas.pieces=Bp(l.canvas.pieces,c)),it(e,l),!0}case"hide":case"show":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id);return t.t==="hide"?c.hidden=!0:delete c.hidden,it(e,l),!0}case"layer":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id),p=l.canvas.pieces.filter(g=>g!==c&&!g.hidden&&ye(g)===ye(c)).map(Ht),d=Ht(c),u=l.canvas.pieces.filter(g=>g!==c&&!g.hidden&&ye(g)===ye(c)&&no(g,c)&&Na(g.frame,c.frame)).map(Ht),h=u.filter(g=>g>=d),f=u.filter(g=>g<=d);t.to==="forward"&&!h.length&&ce("Nothing it overlaps is in front of it"),t.to==="backward"&&!f.length&&ce("Nothing it overlaps is behind it");let m=t.to==="front"?Math.max(d,...p)+1:t.to==="back"?Math.min(d,...p)-1:t.to==="forward"?Math.min(...h)+1:Math.max(...f)-1;return c.layer=$r(c,Math.max(-hn,Math.min(hn,m))),it(e,l),!0}case"copy":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id);Kn(n,l.part,c)&&ce(`This ${Kn(n,l.part,c)} belongs to the ${Qe(l.section)}, so it can't be copied`);let p=za(l,c.entry);return l.canvas.pieces.push({...structuredClone(c),id:p,frame:Ct({...c.frame,x:c.frame.x+2,y:c.frame.y+2},tt(l.canvas))}),it(e,l),!0}case"settings":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id);je(c.entry)||ce("Edit this piece's words instead");let p=nr(t.settings,typeof c.entry=="string"?c.entry:c.entry.kind,ce);return p?c.settings=p:delete c.settings,it(e,l),!0}case"phoneHide":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id);return t.hide?c.phone={...c.phone,hide:!0}:c.phone&&(delete c.phone.hide,Object.keys(c.phone).length||delete c.phone),it(e,l),!0}case"phoneOrder":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id);c.phone?.hide&&ce("It does not show on phones");let p=new Map(l.canvas.pieces.map(w=>[w.id,w])),d=_n(l.canvas).filter(w=>!p.get(w).phone?.hide),u=d.indexOf(c.id),h=t.dir==="up"?u-1:u+1;(h<0||h>=d.length)&&ce(t.dir==="up"?"It is first on phones already":"It is last on phones already"),[d[u],d[h]]=[d[h],d[u]];let f={...l.canvas,pieces:l.canvas.pieces.map(w=>({...w,...w.phone?{phone:{...w.phone.hide?{hide:!0}:{}}}:{}}))},g=_n(f).filter(w=>!p.get(w).phone?.hide).every((w,y)=>d[y]===w);for(let w of l.canvas.pieces){let y=d.indexOf(w.id),b={...w.phone?.hide?{hide:!0}:{},...!g&&y>=0?{order:y}:{}};b.hide||b.order!==void 0?w.phone=b:delete w.phone}return it(e,l),!0}case"split":{let l=Lt(e,t.piece,n),c=Nt(l,t.piece.id),p=typeof c.entry=="string"?Ho[c.entry]:void 0;p||ce("This piece does not split");let d=new Set(cn(n,l.part,l.zone).flatMap(([,g])=>g.kinds)),u=Zc(l),h=p.filter(g=>d.has(g)&&!u.has(g));h.length||ce("Nothing to split into here"),c.frame.w<h.length&&ce(`Make it at least ${h.length} columns wide first`);let f=Math.floor(c.frame.w/h.length),m=h.map((g,w)=>({id:g,entry:g,frame:{...c.frame,x:c.frame.x+w*f,w:w===h.length-1?c.frame.w-w*f:f},...c.layer?{layer:c.layer}:{},...c.phone?.hide?{phone:{hide:!0}}:{}}));return l.canvas.pieces.splice(l.canvas.pieces.indexOf(c),1,...m),it(e,l),!0}case"zone":return Cw(e,t.section,t.op,n),!0;case"reset":{let l=e.parts[t.slot.section]?.part;if(l)for(let c of[ut,...jt])delete e.layout?.canvases?.[`${l}/${c}`];return e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return ce("It places its pieces freely already")}}var Xf=5;function Cw(e,t,n,o){let s=e.parts[t]?.part;if(!s||!o.parts[s]?.card)return ce(`This ${Qe(t)} has no zones`);if(!Nn(e.layout?.canvases,s).some(p=>p!=="mini")){let p=jt.find(d=>d!=="mini"&&o.canvases?.[`${s}/${d}`]);if(!p)return ce(`This ${Qe(t)} can't be placed freely yet`);it(e,Gc(e,t,o,void 0,p))}let r=e.layout.canvases,i=p=>`${s}/${p}`,a=on.filter(p=>r[i(p)]),l=Ri(r,s),c=(p,d)=>p.forEach((u,h)=>r[i(u)]=Wp(r[i(u)],d[h]));switch(n.op){case"addColumn":{if(a.length>=on.length)return ce(`A ${Qe(t)} has at most ${on.length} columns`);let p=l.indexOf(Math.max(...l)),d=Math.floor(l[p]/2);if(d<Rn)return ce("No column is wide enough to share");let u=on.filter(w=>!r[i(w)]),h=a[a.length-1],f=u.find(w=>!h||w>h)??u[0];r[i(f)]={pieces:[],height:Xf};let m=on.filter(w=>r[i(w)]),g=m.map(w=>w===f?d:w===a[p]?l[p]-d:l[a.indexOf(w)]);c(m,g);return}case"removeColumn":{let p=a.indexOf(n.zone);if(p<0)return ce("That column is gone");if(a.length===1)return ce(`A ${Qe(t)} needs at least one column`);let d=a[p>0?p-1:1],u=r[i(a[p])],h=r[i(d)];if(u.pieces.some(w=>h.pieces.some(y=>y.id===w.id)))return ce("The column beside it holds the same piece");let f=Math.max(0,...h.pieces.map(w=>Dt(w.frame))),m=Math.min(...u.pieces.map(w=>w.frame.y),1/0);h.pieces=[...h.pieces,...u.pieces.map(w=>({...w,frame:{...w.frame,y:w.frame.y-(Number.isFinite(m)?m:0)+f}}))],delete r[i(a[p])];let g=a.filter((w,y)=>y!==p);c(g,g.map(w=>l[a.indexOf(w)]+(w===d?l[p]:0)));return}case"width":{let p=a.indexOf(n.zone);if(p<0)return ce("That column is gone");if(a.length===1)return ce(`One column fills the ${Qe(t)}`);let d=Math.round(n.cols)-l[p],u=p<a.length-1?_l(l,p,d):_l(l,p-1,-d);if(u.every((h,f)=>h===l[f]))return ce(`Each column is at least ${Rn} of ${Ms} wide`);c(a,u);return}case"bar":{let p=i(n.bar);if(n.show){if(r[p])return ce("It shows already");r[p]={pieces:[],height:Xf};return}let d=r[p];if(!d)return ce("It is hidden already");if(d.pieces.some(u=>!u.hidden))return ce(`Move its pieces out first: only an empty ${Pn[n.bar].toLowerCase()} can be hidden`);delete r[p];return}}}var Ba=class extends Error{},ge=e=>{throw new Ba(e)};function dt(e){let t=e.entry;return typeof t=="string"?Jt[t]??Ei[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function Jc(e,t,n){let o=structuredClone(e),s=[],r=new Set;try{Fa(o,t,fn(o,n),s,r)}catch(a){if(a instanceof Ba||a instanceof li||qp(a))return{ok:!1,reason:a.message};throw a}let i=ji(o,n,r);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:o,notes:s}}function Kf(e,t,n){let o=/^slot:([^/]+)\/([\w-]+)$/.exec(n);if(!o)return null;let s=t.parts[o[1]]?.section;return s&&e.parts[s]?.part===o[1]?{section:s,slot:o[2]}:null}function Xc(e,t,n){let o=n(e.layout?.boxes[t]?.pieces??[]);Lr(e,t,o.length?{pieces:o}:null)}function yt(e,t,n,o){let s=e.parts[t.section],r=s&&n.parts[s.part]?.slots[t.slot];if(!s||!r)return ge(`There is no spot "${t.slot}" here`);let i=Bn(t.section,r.template);return o.add(i),{spec:e,ref:t,pick:s,def:r,a:structuredClone(sn(e,t.section,r,t.slot)),component:i,lib:n}}function xt(e){let t=e.a;if(t.grid){let n=t.pieces.filter(o=>!o.hidden).sort((o,s)=>yo(o.cell,s.cell));t.pieces=[...n,...t.pieces.filter(o=>o.hidden)]}for(let n of t.pieces)n.layer===0&&delete n.layer;Lr(e.spec,Vt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Dn(e.def))?null:t)}function Kc(e){e.a.grid||(e.a.lined&&ge("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=Mr(e.a,e.def))}function eg(e,t){let n=e.a.grid;if(!(!t||!n||n.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=Ze||ge("That place is outside the grid");for(let o of e.a.pieces){let s=t.cells.find(a=>a.id===o.id)?.cell;if(!o.cell||!s)continue;let r=Math.round(s.r),i=Math.round(s.h);r>=1&&i>=1&&r+i-1<=Ze||ge("That place is outside the grid"),o.cell={...o.cell,r,h:i}}e.a.grid={...n,rows:t.rows,fine:!0}}}var tg=e=>e.reduce((t,n)=>n.cell&&!n.hidden?Math.max(t,n.cell.r+n.cell.h-1):t,0),Yc=(e,t)=>e.section===t.section&&e.slot===t.slot;function An(e,t){let n=e.a.pieces.findIndex(s=>s.id===t);if(n<0)return ge("That piece is not in this spot");let o=e.a.pieces[n];return{list:o.hidden?"held":"pieces",i:n,piece:o}}function Yf(e){return e.filter(n=>!n.hidden&&!n.phone?.hide).map((n,o)=>({p:n,k:n.phone?.order??o,i:o})).sort((n,o)=>n.k-o.k||n.i-o.i).map(n=>n.p)}function Jf(e,t){let n=t.every((o,s)=>o===e.filter(r=>!r.hidden&&!r.phone?.hide)[s]);for(let o=0;o<e.length;o++){let s=e[o],r=t.indexOf(s),i={...s.phone?.hide?{hide:!0}:{},...!n&&r>=0?{order:r}:{}},a={...s};i.hide||i.order!==void 0?a.phone=i:delete a.phone,e[o]=a;let l=t.indexOf(s);l>=0&&(t[l]=a)}}function Qf(e,t){let n=An(e,t);e.a.pieces.splice(n.i,1);let{cell:o,hidden:s,layer:r,phone:i,...a}=n.piece;return i?.hide?{...a,phone:{hide:!0}}:a}function qc(e,t,n){e.a.pieces.some(a=>a.id===t.id)&&ge(`${dt(t)} is already in this spot`);let o=Se(t.id)?Ew(e,t.id.slice(3)):$w(e.lib,e.def,t);if(o&&ge(o),n.kind==="insert"){e.a.grid&&ge("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(p=>!p.hidden),l=Math.max(0,Math.min(a.length,Math.round(n.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}Kc(e),eg(e,n.fine);let s=Mi(n.cell,e.a.grid.cols),r=n.cell;if(!s||s.c!==r.c||s.w!==r.w||s.r!==r.r||s.h!==r.h||s.r+s.h-1>Ze)return ge("That place is outside the grid");let i=og(e.a.pieces,s);e.a.pieces.push({...t,cell:s,...i?{layer:i}:{}})}function Ew(e,t){let n=Tr(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return n?n.startsWith("cannot go in")?Vc({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):n.startsWith("stays in")?`${gn} It stays with the rest of its template.`:n==="cannot move inside itself"?`${gn} That spot is inside it.`:n.startsWith("is read by a script")?`${gn} The skin's script looks for it where it is.`:`${gn} This part stays where it is.`:null}function $w(e,t,n){if(!Ar(e,t,n))return null;let o=mn(t,n),s=o?e.scope?.[o]:void 0;return s?Vc(Ia(s),t.template):`${gn} This spot does not take ${dt(n)}.`}function ng(e,t){return(Wt(e.spec,e.lib).get(e.component)??[]).flatMap(o=>o.arrangement.pieces.filter(s=>!(t&&Yc(o,t.slot)&&s.id===t.id)))}function Lw(e,t,n,o,s){let r=ct(e.entry),i=mn(t.def,e),{block:a,...l}=e,c=n.def.blocks[r]?l:{...l,...i?{block:i}:{}};mn(n.def,c)!==i&&c.settings&&(delete c.settings,s.push(`${dt(c)} takes this spot's look, so its settings start fresh`));let p=ng(n,{slot:o,id:o.id});if(p.some(d=>d.id===c.id)){let d=je(c.entry)?Di(p,r):Bi(p);if(!d)return ge(`This part of the skin has ${dt(c)} as many times as it can`);c.id=d}return c}function Aw(e,t){let n=e.grid.cols,o=e.pieces.filter(r=>!r.hidden&&r.cell).map(r=>r.cell),s={...t,c:t.c+t.w};return s.c+s.w-1<=n&&!o.some(r=>Wo(r,s))?s:{...t,r:Math.min(Ze-t.h+1,tg(e.pieces)+1)}}function og(e,t){let n=e.filter(o=>!o.hidden&&o.cell&&Wo(o.cell,t));return n.length?Math.min(hn,Math.max(...n.map(o=>o.layer??0))+1):0}function Mw(e,t,n,o,s){let r=Math.floor(t/e),i=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-i+1:r,p={c:i,w:c,r:n,h:1};return o&&(p.x=o),s&&(p.y=s),i+=c,p})}function Fa(e,t,n,o,s){if(!qf(e,t,n,i=>Fa(e,i,n,o,s),i=>{let a=e.parts[i.section],l=a&&n.parts[a.part]?.slots[i.slot];return l?sn(e,i.section,l,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return ge("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return ge("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return Xp(e,t,n,o);case"drop":{let i=yt(e,t.piece,n,s),a=Yc(t.piece,t.target.slot),l=a?i:yt(e,t.target.slot,n,s),c=Qf(i,t.piece.id),p=a||Se(c.id)?c:Lw(c,i,l,t.piece,o);qc(l,p,t.target),xt(i),a||xt(l);return}case"add":{let i=yt(e,t.target.slot,n,s),a=structuredClone(t.entry);je(a)||(a.kind==="link"?yn(a.label)&&Ss(a.href):a.kind==="fact"?yn(a.label)&&Number.isInteger(a.field)&&a.field>0:Cs(a.text))||ge("That piece needs its words checked");let l=Wt(e,n).get(i.component)??[],c=ct(a),{kept:p,drawn:d}=Pl(e,l),u=[...Ps(p),...d.map(w=>({id:w,entry:w}))],h=je(a)?Di(u,c):Bi(u);if(!h)return ge(`This part of the skin has ${dt({entry:a})} as many times as it can`);let f=i.def.blocks[c]?void 0:t.block??l.map(w=>w.def.blocks[c]).find(w=>w),m=f?{block:f}:{},g=t.settings?nr(t.settings,c,ge):void 0;qc(i,{id:h,entry:a,...m,...g?{settings:g}:{}},t.target),xt(i);return}case"copy":{let i=yt(e,t.piece,n,s),a=An(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l=mn(i.def,a.piece);l&&n.scope?.[l]?.copyable===!1&&ge(`${dt(a.piece)} holds a spot of its own, so it can't be copied`);let c=ng(i),p=je(a.piece.entry)?Di(c,ct(a.piece.entry)):Bi(c);if(!p)return ge(`This part of the skin has ${dt(a.piece)} as many times as it can`);let{cell:d,layer:u,hidden:h,...f}=structuredClone(a.piece),m={...f,id:p};if(i.a.grid&&d){let g=Aw(i.a,d),w=og(i.a.pieces,g);i.a.pieces.push({...m,cell:g,...w?{layer:w}:{}})}else i.a.pieces.splice(a.i+1,0,m);o.push(`${dt(m)} copied`),xt(i);return}case"resize":{let i=yt(e,t.piece,n,s);Kc(i),eg(i,t.fine);let a=An(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l=a.piece.cell,c={...l,c:Math.round(t.c??l.c),r:Math.round(t.r??l.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&ge("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>Ze)&&ge("It does not fit there"),a.piece.cell=c,xt(i);return}case"align":{let i=yt(e,t.piece,n,s);Kc(i);let a=An(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l={...a.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let p=t[c];p===void 0?delete l[c]:xn.includes(p)?l[c]=p:ge("Unknown line-up")}a.piece.cell=l,xt(i);return}case"remove":{let i=yt(e,t.piece,n,s);if(Se(t.piece.id)){let a=An(i,t.piece.id);i.a.pieces[a.i]={...a.piece,hidden:!0}}else Qf(i,t.piece.id);xt(i);return}case"dropEl":{if(!n.elements)return ge("This library cannot move elements");let i=Or(e,t.el),a=i&&Kf(e,n,i.key);if(a)return Fa(e,{t:"drop",piece:{...a,id:`el:${t.el}`},target:t.target},n,o,s);i&&Xc(e,i.key,c=>c.filter(p=>p.id!==`el:${t.el}`));let l=yt(e,t.target.slot,n,s);qc(l,{id:`el:${t.el}`,entry:Go},t.target),xt(l);return}case"hideEl":case"showEl":{let i=Or(e,t.el),a=i&&Kf(e,n,i.key);if(a)return Fa(e,{t:t.t==="hideEl"?"hide":"show",piece:{...a,id:`el:${t.el}`}},n,o,s);let l=`el:${t.el}`;if(t.t==="showEl"){if(!i)return ge("It shows already");Xc(e,i.key,p=>p.filter(d=>d.id!==l));return}if(i)return ge("It is hidden already");if(!n.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return ge("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return ge("Hide the whole piece instead");Xc(e,`el:${c}`,p=>[...p,{id:l,entry:Go,hidden:!0}]);return}case"hide":case"show":{let i=yt(e,t.piece,n,s),a=An(i,t.piece.id);if(a.list==="held"==(t.t==="hide"))return ge(t.t==="hide"?"It is hidden already":"It shows already");let l={...a.piece};t.t==="hide"?l.hidden=!0:(delete l.hidden,i.a.grid&&(!l.cell||l.cell.c+l.cell.w-1>i.a.grid.cols)&&(l.cell={c:1,w:i.a.grid.cols,r:Math.min(Ze,tg(i.a.pieces)+1),h:1})),i.a.pieces[a.i]=l,xt(i);return}case"layer":{let i=yt(e,t.piece,n,s);if(!i.a.grid)return ge("Only pieces placed freely stack");let a=An(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l=a.piece.layer??0,c=i.a.pieces.filter(u=>u!==a.piece&&!u.hidden).map(u=>u.layer??0),p={front:Math.max(l,...c.map(u=>u+1)),back:Math.min(l,...c.map(u=>u-1)),forward:l+1,backward:l-1}[t.to],d=Math.max(-hn,Math.min(hn,p));if(d===l)return ge(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");a.piece.layer=d,xt(i);return}case"phoneHide":{let i=yt(e,t.piece,n,s),a=An(i,t.piece.id);if(a.list==="held")return ge("It is hidden everywhere already");if(!!a.piece.phone?.hide===t.hide)return ge(t.hide?"It is hidden on phones already":"It shows on phones already");let l={...a.piece};t.hide?l.phone={hide:!0}:delete l.phone,i.a.pieces[a.i]=l,Jf(i.a.pieces,Yf(i.a.pieces)),xt(i);return}case"phoneOrder":{let i=yt(e,t.piece,n,s),a=An(i,t.piece.id);if(a.list==="held"||a.piece.phone?.hide)return ge("It does not show on phones");let l=Yf(i.a.pieces),c=l.indexOf(a.piece),p=t.dir==="up"?c-1:c+1;if(p<0||p>=l.length)return ge(t.dir==="up"?"It is first on phones already":"It is last on phones already");[l[c],l[p]]=[l[p],l[c]],Jf(i.a.pieces,l),xt(i);return}case"freeUp":{let i=yt(e,t.slot,n,s);if(i.a.grid)return ge("This spot already places pieces freely");let{lined:a,...l}=i.a;i.a=Mr(l,i.def),xt(i);return}case"lineUp":{let i=yt(e,t.slot,n,s);if(!i.a.grid&&i.a.lined)return ge("This spot already keeps its pieces in a line");let a=({cell:c,layer:p,...d})=>d,l=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&l.sort((c,p)=>yo(c.cell,p.cell)),i.a={pieces:[...l.map(a),...i.a.pieces.filter(c=>c.hidden).map(a)],lined:!0},xt(i);return}case"finer":{let i=yt(e,t.slot,n,s);if(!i.a.grid)return ge("Turn on Place freely first");if(i.a.grid.cols*2>eo)return ge("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let a of i.a.pieces)a.cell&&(a.cell={...a.cell,c:a.cell.c*2-1,w:a.cell.w*2});xt(i);return}case"split":{let i=yt(e,t.piece,n,s),a=An(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l=ct(a.piece.entry),c=Ho[l];if(!c)return ge(`${dt(a.piece)} does not split`);let p=Wt(e,n).get(i.component)??[],d=new Set(Ps(p).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!d.has(h));if(u.length||ge("Nothing to split into here"),i.a.grid){let h=a.piece.cell;h.w<u.length&&ge(`Make it at least ${u.length} columns wide first`);let f=Mw(u.length,h.w,h.r,"start").map(m=>({...m,c:m.c+h.c-1,h:h.h}));i.a.pieces.splice(a.i,1,...u.map((m,g)=>({id:m,entry:m,cell:f[g]})))}else i.a.pieces.splice(a.i,1,...u.map(h=>({id:h,entry:h})));xt(i);return}case"settings":{let i=yt(e,t.piece,n,s),a=An(i,t.piece.id);je(a.piece.entry)||ge("Edit this piece's words instead");let l=nr(t.settings,ct(a.piece.entry),ge);l?a.piece.settings=l:delete a.piece.settings,xt(i);return}case"box":{let i=yt(e,t.slot,n,s);if(!i.a.grid)return ge("Turn on Place freely first");let a={...i.a.grid},l=t.box,c=(p,d,u)=>p===void 0||Number.isInteger(p)&&p>=d&&p<=u;if((!c(l.cols,1,eo)||!c(l.rows,1,Ze)||!c(l.gapX,0,Es)||!c(l.gapY,0,Es)||!c(l.rowMin,0,$i))&&ge("That setting is out of range"),l.rows!==void 0&&(a.rows=l.rows),"rows"in l&&l.rows===void 0&&delete a.rows,l.gapX!==void 0&&(a.gapX=l.gapX),l.gapY!==void 0&&(a.gapY=l.gapY),l.rowMin!==void 0&&(a.rowMin=l.rowMin),l.cols!==void 0&&l.cols!==a.cols){let p=a.cols,d=l.cols,u=h=>{let f=Math.min(d,Math.floor((h.c-1)*d/p)+1),m=Math.max(1,Math.min(d-f+1,Math.round(h.w*d/p)));return{...h,c:f,w:m}};a.cols=d;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=a,xt(i);return}case"reset":{let i=yt(e,t.slot,n,s),a=(Wt(e,n).get(i.component)??[]).filter(h=>!Yc(h,t.slot)),l=new Map;for(let h of Wt(e,n).get(i.component)??[])for(let f of h.def.default)l.set(f,(l.get(f)??0)+1);let c=new Map;for(let h of Ps(a))je(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let p=Dn(i.def),d=h=>(c.get(h.id)??0)<Math.max(1,l.get(h.id)??0),u=p.pieces.filter(h=>!d(h));for(let h of u)o.push(`${dt(h)} stays where you put it`);i.a={...p,pieces:p.pieces.filter(d)},xt(i);return}}}var _e=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},Tw=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function ci(e,t){let n=Hi(e,t);return n?.cls?Tw(n.cls.split(/\s+/)[0]):n?.tag?`${n.tag} element`:"Element"}var uo=(e,t)=>Se(t.id)?ci(e,t.id.slice(3)):dt(t);function Qc(e,t,n,o){let s=_e("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=Wt(n.spec(),o).get(t)??[],a=n.selected(),l=(d,u)=>{let h=n.dispatch(d);if(!h.ok){u.append(_e("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}r()},c=new Set;for(let{section:d,slot:u,def:h,arrangement:f}of i){c.add(h.template);let m=_e("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},_e("span",{class:"tune-layers-label"},h.label)),g=_e("ul",{role:"group"});if(m.append(g),n.phone){let y=h.kinds.filter(b=>!vn.includes(b));if(y.length){let b=_e("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},_e("option",{value:""},"Add a piece\u2026"),...y.map(v=>_e("option",{value:v},dt({entry:v}))));b.addEventListener("change",()=>{let v=b.value;if(!v)return;let k=Fn(f),C=f.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:f.grid.cols,r:Math.min(Ze,k.reduce((R,L)=>Math.max(R,L.cell?L.cell.r+L.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:k.length};l({t:"add",entry:v,target:C},m)}),m.insertBefore(b,g)}}let w=Fn(f);f.grid&&w.sort((y,b)=>yo(y.cell,b.cell));for(let y of w){let b={section:d,slot:u,id:y.id},v=`${d}/${u}/${y.id}`,k=_e("li",{role:"treeitem",class:"tune-layers-row","data-piece":v});a===v&&k.setAttribute("aria-selected","true");let C=_e("button",{type:"button",class:"tune-link"},uo(o,y));C.addEventListener("click",()=>n.select(b));let R=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${uo(o,y)}`},"Hide");if(R.addEventListener("click",()=>l(Se(y.id)?{t:"hideEl",el:y.id.slice(3)}:{t:"hide",piece:b},k)),k.append(C,R),!Se(y.id)){let L=uo(o,y),Z=!!y.phone?.hide,G=_e("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(Z),"aria-label":`${Z?"Show":"Hide"} ${L} on phones`},Z?"Show on phones":"Hide on phones");if(G.addEventListener("click",()=>l({t:"phoneHide",piece:b,hide:!Z},k)),k.append(G),!Z){let ue=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} up on phones`},"Phone \u2191");ue.addEventListener("click",()=>l({t:"phoneOrder",piece:b,dir:"up"},k));let Le=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} down on phones`},"Phone \u2193");Le.addEventListener("click",()=>l({t:"phoneOrder",piece:b,dir:"down"},k)),k.append(ue,Le)}if(n.phone&&(je(y.entry)||kn.test(y.id))){let ue=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${L}`},"Copy");ue.addEventListener("click",()=>l({t:"copy",piece:b},k)),k.append(ue)}}if(f.grid&&!n.phone){let L=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${uo(o,y)} forward`},"\u2191");L.addEventListener("click",()=>l({t:"layer",piece:b,to:"forward"},k));let Z=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${uo(o,y)} back`},"\u2193");Z.addEventListener("click",()=>l({t:"layer",piece:b,to:"backward"},k)),k.append(L,Z)}if(_s.test(y.id)||kn.test(y.id)){let L=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${uo(o,y)}`},"Delete");L.addEventListener("click",()=>l({t:"remove",piece:b},k)),k.append(L)}g.append(k)}for(let y of Sn(f)){let b={section:d,slot:u,id:y.id},v=_e("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${y.id}`}),k=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${uo(o,y)}`},"Show");k.addEventListener("click",()=>l(Se(y.id)?{t:"showEl",el:y.id.slice(3)}:{t:"show",piece:b},v)),v.append(_e("span",{},`${uo(o,y)} (hidden)`),k),g.append(v)}s.append(m)}let p=[];for(let[d,u]of Object.entries(n.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let h of Sn(u)){let f=Hi(o,h.id.slice(3));f&&f.fits.some(m=>c.has(m))&&p.push(h.id.slice(3))}if(p.length){let d=_e("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},_e("span",{class:"tune-layers-label"},"Hidden parts")),u=_e("ul",{role:"group"});for(let h of p){let f=_e("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),m=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${ci(o,h)}`},"Show");m.addEventListener("click",()=>l({t:"showEl",el:h},f)),f.append(_e("span",{},`${ci(o,h)} (hidden)`),m),u.append(f)}d.append(u),s.append(d)}};return r(),e.append(_e("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:r}}function sg(e,t,n,o){let s=_e("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=`${t.part}/${t.slot}`,a=n.spec().layout?.canvases?.[i]??o.canvases?.[i];if(!a)return;let l=_e("ul",{role:"group"});s.append(l);let c=new Map(a.pieces.map(u=>[u.id,u])),p=[..._n(a),...a.pieces.filter(u=>!u.hidden&&!_n(a).includes(u.id)).map(u=>u.id)],d=n.selected();for(let u of p){let h=c.get(u);if(Se(h.id))continue;let f={section:t.section,slot:t.slot,id:u},m=`${t.section}/${t.slot}/${u}`,g=uo(o,h),w=_e("li",{role:"treeitem",class:"tune-layers-row","data-piece":m});d===m&&w.setAttribute("aria-selected","true");let y=C=>{let R=n.dispatch(C);R.ok?r():w.append(_e("p",{class:"tune-note tune-slot-error",role:"alert"},R.reason))},b=_e("button",{type:"button",class:"tune-link"},g);b.addEventListener("click",()=>n.select(f));let v=!!h.phone?.hide,k=_e("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(v),"aria-label":`${v?"Show":"Hide"} ${g} on phones`},v?"Show on phones":"Hide on phones");if(k.addEventListener("click",()=>y({t:"phoneHide",piece:f,hide:!v})),w.append(b,k),!v){let C=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} up on phones`},"Phone \u2191");C.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"up"}));let R=_e("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} down on phones`},"Phone \u2193");R.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"down"})),w.append(C,R)}l.append(w)}};r()}var ed=/image|portrait|avatar|picture|photo/,Ow=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],pe=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function ig(e,t,n,o,s="main"){let r=e.parts[n]?.part;if(!r)return null;let i=`${r}/${s}`;return(e.layout?.canvases?.[i]??t.canvases?.[i])?.pieces.find(l=>l.id===o)??null}var td=e=>typeof e.entry=="string"?e.entry:e.entry.kind,_w=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function Rw(e,t,n){if(n.block)return n.block;for(let o of Object.values(e.parts[t]?.slots??{}))if(o.blocks[td(n)])return o.blocks[td(n)];return null}function ag(e,t,n,o,s={}){let r=pe("div",{class:"tune-slot tune-canvas-card"});e.append(r);let i=()=>{r.replaceChildren();let a=ig(n.spec(),o,t.section,t.id,t.slot),l=a?typeof a.entry=="string"?a.entry:a.entry.kind:t.id,c=Qe(t.section);r.append(pe("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let p=(b,v)=>{let k=n.dispatch(b);if(!k.ok){let C=v.querySelector(":scope > .tune-slot-error");C||v.append(C=pe("p",{class:"tune-note tune-slot-error",role:"alert"})),C.textContent=k.reason;return}r.isConnected&&i()};if(ed.test(l)&&!(a&&ye(a))){let b=pe("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});b.append(pe("span",{class:"tune-slot-name"},"Shape"));for(let v of Ow){let k=v.ratio===null?!a?.ratio:!!a?.ratio&&Math.abs(a.ratio-v.ratio)<.001,C=pe("button",{type:"button",class:"pv-btn tune-small","data-ratio":v.ratio===null?"own":String(+v.ratio.toFixed(4)),"aria-pressed":String(k)},v.label);C.addEventListener("click",()=>p({t:"ratio",piece:t,ratio:v.ratio},b)),b.append(C)}r.append(b)}if(a&&l in jo&&r.append(cg(a,l,t,p)),l==="image"&&t.section==="header"&&s.headerImage){let b=s.headerImage,v="Upload it to your board's File Manager, then paste its address.",k=pe("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});k.value=b.get();let C=pe("p",{class:"tune-note"},b.get()?v:`No picture yet. ${v}`);k.addEventListener("change",()=>{let L=b.set(k.value.trim());C.textContent=L??v});let R=pe("div",{class:"tune-row"},pe("span",{class:"tune-slot-name"},"Picture"),k);r.append(R,C)}let d=n.spec().parts[t.section]?.part,u=d?`${d}/${t.slot}`:"",h=d?(n.spec().layout?.canvases?.[u]??o.canvases?.[u])?.pieces??[]:[];if(a&&d&&!ed.test(l)&&!ye(a)&&h.some(b=>b!==a&&!b.hidden&&ed.test(td(b))&&!ye(b)&&_w(b.frame,a.frame))){let b=pe("div",{class:"tune-slot-advice",role:"note"},pe("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),v=Rw(o,d,a);if(v&&s.shade){let k=`${v}@0`,C=s.shaded?.(k)??!1,R=pe("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},C?"Shade added":"Add a shade behind the words");R.disabled=C,R.addEventListener("click",()=>{s.shade(k),r.isConnected&&i()}),b.append(R)}r.append(b)}if(a&&!ye(a)){let b=pe("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});b.append(pe("span",{class:"tune-slot-name"},"Shows to"));for(let[v,k]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let C=pe("button",{type:"button",class:"pv-btn tune-small","data-who":v??"all","aria-pressed":String((a.who??null)===v)},k);C.addEventListener("click",()=>p({t:"who",piece:t,who:v},b)),b.append(C)}r.append(b)}d&&jp(t.slot)&&o.parts[d]?.card&&Pw(r,n,o,t.section,d,t.slot,p);let f=pe("div",{class:"tune-row tune-canvas-layer"}),m=pe("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),g=pe("button",{type:"button",class:"pv-btn tune-small"},"Send back");m.addEventListener("click",()=>p({t:"layer",piece:t,to:"forward"},f)),g.addEventListener("click",()=>p({t:"layer",piece:t,to:"backward"},f)),f.append(m,g),r.append(f);let y=!!(d&&n.spec().layout?.canvases?.[u])||!d?h.filter(b=>b.hidden):cn(o,d,t.slot).flatMap(([b,v])=>Sn(sn(n.spec(),t.section,v,b)));if(y.length){let b=pe("ul",{class:"tune-slot-held"});for(let v of y){let k=v.id.startsWith("el:")?ci(o,v.id.slice(3)):dt({entry:v.entry}),C=pe("li",{"data-piece":v.id},pe("span",{class:"tune-slot-name"},k)),R=pe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${k}`},"Show");R.addEventListener("click",()=>p({t:"show",piece:{section:t.section,slot:t.slot,id:v.id}},C)),C.append(R),b.append(C)}r.append(pe("p",{class:"tune-slot-title"},`Taken off the ${c}`),b)}};i()}function Pw(e,t,n,o,s,r,i){let a=t.spec().layout?.canvases,l=Nn(a,s).length?a:n.canvases,c=Nn(l,s),p=on.filter(g=>c.includes(g)),d=Ri(l,s),u=g=>({t:"zone",section:o,op:g}),h=pe("div",{class:"tune-canvas-zones",role:"group","aria-label":"Columns and bars"});h.append(pe("p",{class:"tune-slot-title"},"Columns and bars"));let f=p.indexOf(r);if(f>=0&&p.length>1){let g=pe("div",{class:"tune-row tune-zone-width"}),w=`Width of the ${Pn[r].toLowerCase()}`,y=Ms-Rn*(p.length-1),b=pe("input",{type:"range",min:String(Rn),max:String(y),step:"1","aria-label":w}),v=pe("input",{type:"number",min:String(Rn),max:String(y),step:"1","aria-label":`${w}, of ${Ms}`,class:"tune-num"});b.value=v.value=String(d[f]);let k=C=>i(u({op:"width",zone:r,cols:Math.max(Rn,Math.min(y,Math.round(C)))}),g);b.addEventListener("input",()=>v.value=b.value),b.addEventListener("change",()=>k(Number(b.value))),v.addEventListener("change",()=>k(Number(v.value))),g.append(pe("span",{class:"tune-slot-name"},"Width"),b,v,pe("span",{class:"tune-note"},`of ${Ms}`)),h.append(g)}let m=pe("div",{class:"tune-row"});if(p.length<on.length){let g=pe("button",{type:"button",class:"pv-btn tune-small","data-zone-op":"add"},"Add a column");g.addEventListener("click",()=>i(u({op:"addColumn"}),h)),m.append(g)}if(p.length>1)for(let g of p){let w=pe("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`remove-${g}`},`Remove the ${Pn[g].toLowerCase()}`);w.addEventListener("click",()=>i(u({op:"removeColumn",zone:g}),h)),m.append(w)}for(let g of["top","bottom"]){let w=c.includes(g),y=Pn[g].toLowerCase(),b=pe("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`${g}-${w?"hide":"show"}`},w?`Hide the ${y}`:`Show the ${y}`);b.addEventListener("click",()=>i(u({op:"bar",bar:g,show:!w}),h)),m.append(b)}h.append(m),c.some(g=>g==="top"||g==="bottom")&&h.append(pe("p",{class:"tune-note"},"Only an empty bar can be hidden.")),e.append(h)}function lg(e,t,n,o){let s=pe("div",{class:"tune-slot tune-stamp-card"}),r=()=>{s.replaceChildren();let i=ig(n.spec(),o,t.section,t.id,t.slot),a=i?typeof i.entry=="string"?i.entry:i.entry.kind:"";!i||!(a in jo)||s.append(cg(i,a,t,(l,c)=>{let p=n.dispatch(l);p.ok?s.isConnected&&r():c.append(pe("p",{class:"tune-note tune-slot-error",role:"alert"},p.reason))}))};r(),s.childElementCount&&e.prepend(s)}var rg=[{v:null,label:"The skin's own"},{v:0,label:"Plain"},{v:.35,label:"Light"},{v:.7,label:"Rich"},{v:1,label:"Full"}],Iw={ornline:[{v:void 0,label:"Points right"},{v:1,label:"Points left"}],orncorner:[{v:void 0,label:"Top left"},{v:1,label:"Top right"},{v:2,label:"Bottom right"},{v:3,label:"Bottom left"}]};function cg(e,t,n,o){let s=pe("div",{class:"tune-stamp",role:"group","aria-label":"Ornament"}),r={...e.settings?.stamp??{}},i=(d,u)=>{let h=Object.fromEntries(Object.entries(d).filter(([,g])=>g!==void 0)),f={...e.settings??{}};delete f.stamp;let m=Object.keys(h).length?{...f,stamp:h}:f;o({t:"settings",piece:n,settings:Object.keys(m).length?m:null},u)},a=(d,u,h,f,m)=>{let g=pe("label",{class:`tune-row ${u}`},pe("span",{class:"tune-slot-name"},d)),w=pe("select",{});for(let[y,b]of h){let v=pe("option",{value:y},b);y===f&&(v.selected=!0),w.append(v)}return w.addEventListener("change",()=>m(w.value,g)),g.append(w),g};s.append(a("Style","tune-stamp-family",[["","The skin's own"],...go.map(d=>[d,xi[d]])],r.family??"",(d,u)=>i({...r,family:d||void 0},u)),a("Detail","tune-stamp-detail",rg.map(d=>[d.v===null?"":String(d.v),d.label]),r.ornate===void 0?"":String(rg.find(d=>d.v===r.ornate)?.v??""),(d,u)=>i({...r,ornate:d===""?void 0:Number(d)},u)));let l=pe("div",{class:"tune-row tune-stamp-design"},pe("span",{class:"tune-slot-name"},"Design")),c=pe("button",{type:"button",class:"pv-btn tune-small"},"Another design");if(c.addEventListener("click",()=>i({...r,seed:Math.floor(Math.random()*ki)},l)),l.append(c),r.seed!==void 0){let d=pe("button",{type:"button",class:"pv-btn tune-small"},"The skin's own");d.addEventListener("click",()=>i({...r,seed:void 0},l)),l.append(d)}s.append(l);let p=Iw[t];if(p){let d=pe("div",{class:"tune-row tune-stamp-turn",role:"group","aria-label":t==="ornline"?"Which way it points":"Which corner"});d.append(pe("span",{class:"tune-slot-name"},t==="ornline"?"Points":"Corner"));for(let u of p){let h=pe("button",{type:"button",class:"pv-btn tune-small","data-turn":String(u.v??0),"aria-pressed":String(r.turn===u.v)},u.label);h.addEventListener("click",()=>i({...r,turn:u.v},d)),d.append(h)}s.append(d)}return s.append(pe("p",{class:"tune-note"},"Its color is the Fill color in Style.")),s}var dg=/image|portrait|avatar|picture|photo/,zw={start:"Start",center:"Middle",end:"End"},or=null,xe=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function Mn(e,t,n=!1){let o=xe("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return o.disabled=n,o}function pg(e,t,n,o,s={}){let r=xe("div",{class:"tune-slot"});e.append(r);let i="id"in t?t.id:null,a=()=>{r.replaceChildren();let l=n.spec().parts[t.section],c=l&&o.parts[l.part]?.slots[t.slot];if(!l||!c)return;let p={section:t.section,slot:t.slot},d=sn(n.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,h=s.label??c.label;r.classList.toggle("tune-grid",!!d.grid);let f=(v,k,C)=>{let R=n.dispatch(v);if(!R.ok){let L=k.querySelector(":scope > .tune-slot-error");L||k.append(L=xe("p",{class:"tune-note tune-slot-error",role:"alert"})),L.textContent=R.reason;return}C&&(or=`${u}/${C}`),r.isConnected&&a()};r.append(xe("p",{class:"tune-slot-title"},`${h}: ${d.grid?"pieces placed freely":"pieces in order"}`));let m=xe("div",{class:"tune-row tune-slot-free"}),g=xe("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(g.checked=!!d.grid,g.addEventListener("change",()=>f(g.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},m)),m.append(g,xe("label",{for:g.id},"Place freely")),d.grid&&d.grid.cols*2<=eo){let v=Mn("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);v.addEventListener("click",()=>f({t:"finer",slot:p},m)),m.append(v)}r.append(m),!d.grid&&!d.lined&&r.append(xe("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let w=xe("ol",{class:"tune-slot-list"}),y=Fn(d),b=Sn(d);if((!i||!y.some(v=>v.id===i))&&(i=y[0]?.id??null),y.forEach((v,k)=>{let C={...p,id:v.id},R=dt(v),L=xe("li",{tabindex:"0","data-piece":v.id,"aria-label":R});"id"in t&&v.id===t.id&&L.classList.add("tune-slot-focus"),L.append(xe("span",{class:"tune-slot-name"},R));let Z=xe("div",{class:"tune-piece-tools"});if(d.grid){if(v.id!==i){let ve=Mn("Place",`Place ${R}`);ve.addEventListener("click",()=>{i=v.id,or=`${u}/${v.id}`,a()}),Z.append(ve)}}else{let ve=Mn("\u2191",`Move ${R} up`,k===0),_=Mn("\u2193",`Move ${R} down`,k===y.length-1);ve.addEventListener("click",()=>f({t:"drop",piece:C,target:{kind:"insert",slot:p,index:k-1}},L)),_.addEventListener("click",()=>f({t:"drop",piece:C,target:{kind:"insert",slot:p,index:k+1}},L)),Z.append(ve,_)}let G=Mn("Hide",`Hide ${R}`);G.addEventListener("click",()=>f({t:"hide",piece:C},L));let ue=Mn("Take out",`Take out ${R}`);if(ue.addEventListener("click",()=>f({t:"remove",piece:C},L)),Z.append(G,ue),L.append(Z),L.addEventListener("keydown",ve=>{if(ve.target!==L)return;let _=v.cell,B=null;if(!d.grid)ve.key==="ArrowUp"&&k>0&&(B={t:"drop",piece:C,target:{kind:"insert",slot:p,index:k-1}}),ve.key==="ArrowDown"&&k<y.length-1&&(B={t:"drop",piece:C,target:{kind:"insert",slot:p,index:k+1}});else if(_){let ee={ArrowLeft:{c:_.c-1},ArrowRight:{c:_.c+1},ArrowUp:{r:_.r-1},ArrowDown:{r:_.r+1}}[ve.key];ee&&(B={t:"drop",piece:C,target:{kind:"cell",slot:p,cell:{..._,...ee}}})}B&&(ve.preventDefault(),f(B,L,v.id))}),d.grid&&v.cell&&v.id===i){L.append(Nw(C,v.cell,d.grid.cols,f));let ve=xe("div",{class:"tune-row tune-slot-layer"},xe("span",{},`Layer ${v.layer??0}`));for(let[ee,Y]of[["forward","Bring forward"],["backward","Send back"]]){let Q=Mn(Y,`${Y}: ${R}`);Q.addEventListener("click",()=>f({t:"layer",piece:C,to:ee},ve,C.id)),ve.append(Q)}L.append(ve);let _=ct(v.entry),B=y.filter(ee=>ee!==v&&ee.cell&&Wo(ee.cell,v.cell)).map(ee=>ct(ee.entry));if(dg.test(_)?null:B.some(ee=>dg.test(ee))?v:null){let ee=xe("div",{class:"tune-slot-advice",role:"note"},xe("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),Y=c.blocks[_]?`${c.blocks[_]}@0`:null;if(Y&&s.shade){let Q=s.shaded?.(Y)??!1,We=Mn(Q?"Shade added":"Add a shade behind the words","Add a shade behind the words",Q);We.addEventListener("click",()=>{s.shade(Y),or=`${u}/${v.id}`,a()}),ee.append(We)}L.append(ee)}}let Le=typeof v.entry=="string"?s.facts?.[ct(v.entry)]:void 0;Le&&L.append(Fw(C,v.settings??{},Le,f)),w.append(L)}),r.append(w),y.length||r.append(xe("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),b.length){let v=xe("div",{class:"tune-slot-held"},xe("p",{class:"tune-slot-title"},"Hidden")),k=xe("ul",{class:"tune-slot-list"});for(let C of b){let R={...p,id:C.id},L=dt(C),Z=xe("li",{tabindex:"0","data-piece":C.id,"aria-label":`${L}, hidden. Press Enter to show it.`}),G=()=>f({t:"show",piece:R},Z,C.id),ue=Mn("Show",`Show ${L}`);ue.addEventListener("click",G),Z.addEventListener("keydown",Le=>{Le.key==="Enter"&&Le.target===Z&&(Le.preventDefault(),G())}),Z.append(xe("span",{class:"tune-slot-name"},L),xe("div",{class:"tune-piece-tools"},ue)),k.append(Z)}v.append(k),r.append(v)}if(n.spec().layout?.boxes[Vt(l.part,t.slot)]){let v=xe("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),k=xe("div",{},v);v.addEventListener("click",()=>f({t:"reset",slot:p},k)),r.append(k)}if(or?.startsWith(`${u}/`)){let v=or.slice(u.length+1);or=null,[...r.querySelectorAll("li[data-piece]")].find(k=>k.dataset.piece===v)?.focus()}};a()}function Nw(e,t,n,o){let s=xe("div",{class:"tune-cell"}),r={section:e.section,slot:e.slot},i=l=>({t:"drop",piece:e,target:{kind:"cell",slot:r,cell:{...t,...l}}}),a=[["Column",t.c,1,n-t.w+1,l=>i({c:l})],["Width",t.w,1,n-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>i({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,p,d,u]of a){let h=xe("div",{class:"tune-row tune-stepper"},xe("span",{},l)),f=Mn("\u2212",`${l} down`,c<=p),m=Mn("+",`${l} up`,c>=d);f.addEventListener("click",()=>o(u(c-1),h,e.id)),m.addEventListener("click",()=>o(u(c+1),h,e.id)),h.append(f,xe("output",{"aria-label":l},String(c)),m),s.append(h)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=xe("div",{class:"tune-row"}),d=xe("select",{"aria-label":c});d.append(xe("option",{value:""},"Fill its cells"),...xn.map(u=>xe("option",{value:u},zw[u]))),d.value=t[l]??"",d.addEventListener("change",()=>o({t:"align",piece:e,[l]:d.value||void 0},p,e.id)),p.append(xe("label",{},c),d),s.append(p)}return s}function Fw(e,t,n,o){let s=xe("details",{class:"tune-slot-piece"},xe("summary",{},"Which facts show, and their words")),r=i=>{let a=structuredClone(t);i(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,o({t:"settings",piece:e,settings:a.hide||a.labels?a:null},s)};for(let i of n){let a=xe("div",{class:"tune-slot-fact"}),l=xe("input",{type:"checkbox","aria-label":`Show ${i.label}`});l.checked=!t.hide?.includes(i.role),l.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(l.checked?p.delete(i.role):p.add(i.role),n.every(d=>p.has(d.role))){l.checked=!0;let d=s.querySelector(":scope > .tune-slot-error");d||s.append(d=xe("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}r(d=>d.hide=n.map(u=>u.role).filter(u=>p.has(u)))});let c=xe("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();r(d=>{let u={...d.labels??{}};p&&p!==i.label?u[i.role]=p:delete u[i.role],d.labels=u})}),a.append(l,c),s.append(a)}return s.append(xe("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),s}var Da="The layout's own",Gt=e=>`${e} px`,Ro=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,Ha=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],ja=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],nd=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function hg(e,t){Hw();let{el:n,row:o}=e,{now:s,set:r}=t,i=(_,B,X,ee,Y,Q,We,Pe,Ue,ie=!1)=>{let be=Math.min(Q,Math.max(Y,Math.round(ee/We)*We)),pt=o(_,B,e.slider(Y,Q,We,X??be,Pe,Yt=>{pt.classList.remove("tune-unset"),r(lr=>Ue(lr,Yt))}));if(ie&&pt.querySelectorAll("wa-slider, input").forEach(Yt=>Yt.disabled=!0),X===void 0)pt.classList.add("tune-unset");else if(!ie){let Yt=n("button",{type:"button",class:"tune-link"},"Use the layout's own");Yt.addEventListener("click",()=>r(lr=>Ue(lr,void 0),!0)),pt.append(Yt)}return pt},a=(_,B,X,ee)=>o(_,B,e.checkbox(X,ee)),l=e.group("Fill",!1);e.color("Fill color",s.fill?.color,"",(_,B)=>_.fill=Ro({..._.fill,color:B}));let c=s.fill?.layers??[],p=(_,B)=>_.fill=Ro({..._.fill,layers:B.length?B:void 0});if(c.forEach((_,B)=>{let X=n("div",{class:"tune-layer-head"});X.append(n("strong",{},`Layer ${B+1}: ${_.kind==="gradient"?"gradient":"picture"}`));let ee=ie=>()=>r(be=>{let pt=[...be.fill?.layers??[]],[Yt]=pt.splice(B,1);pt.splice(ie,0,Yt),p(be,pt)},!0);for(let[ie,be,pt]of[["Up",B-1,B===0],["Down",B+1,B===c.length-1]]){let Yt=n("button",{type:"button",class:"tune-link"},ie);Yt.disabled=pt,Yt.addEventListener("click",ee(be)),X.append(Yt)}let Y=n("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(ie=>p(ie,(ie.fill?.layers??[]).filter((be,pt)=>pt!==B)),!0)),X.append(Y),l.append(X);let Q=(ie,be=!1)=>r(pt=>ie(pt.fill.layers[B]),be);if(_.kind==="gradient"){e.gradient(l,_.gradient,(ie,be)=>Q(pt=>pt.kind==="gradient"&&ie(pt.gradient),be));return}let We=n("input",{type:"url",class:"tune-text",placeholder:"https://",value:_.url,"aria-label":"Picture address"}),Pe=n("p",{class:"tune-note"});We.addEventListener("change",()=>{let ie=We.value.trim();Pe.textContent=Cl(ie)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",Cl(ie)&&Q(be=>be.kind==="image"&&(be.url=ie))}),o(l,"Picture address",We).append(Pe);let Ue=typeof _.size=="string"?_.size:"pct";o(l,"Picture size",e.select([...Object.entries(Mp).map(([ie,be])=>({value:ie,label:be})),{value:"pct",label:"A size I pick"}],Ue,ie=>Q(be=>be.kind==="image"&&(be.size=ie==="pct"?{pct:100}:ie),!0))),typeof _.size!="string"&&o(l,"Size",e.slider(10,400,5,_.size.pct,ie=>`${ie} %`,ie=>Q(be=>be.kind==="image"&&(be.size={pct:ie})))),o(l,"Across",e.slider(0,100,1,_.x,ie=>`${ie} %`,ie=>Q(be=>be.kind==="image"&&(be.x=ie)))),o(l,"Down",e.slider(0,100,1,_.y,ie=>`${ie} %`,ie=>Q(be=>be.kind==="image"&&(be.y=ie)))),o(l,"Repeat",e.select(Object.entries(Tp).map(([ie,be])=>({value:ie,label:be})),_.repeat,ie=>Q(be=>be.kind==="image"&&(be.repeat=ie)))),o(l,"Stays put while scrolling",e.checkbox(!!_.fixed,ie=>Q(be=>be.kind==="image"&&(ie?be.fixed=!0:delete be.fixed)))),o(l,"Picture strength",e.slider(0,100,5,Math.round((_.strength??1)*100),ie=>`${ie} %`,ie=>Q(be=>be.kind==="image"&&(ie>=100?delete be.strength:be.strength=ie/100))))}),c.length<Lp){let _=n("div",{class:"tune-actions"}),B=(ee,Y)=>{let Q=n("button",{type:"button",class:"pv-btn"},ee);Q.addEventListener("click",()=>r(We=>p(We,[...We.fill?.layers??[],Y()]),!0)),_.append(Q)},X=t.roles;B("Add a gradient",()=>({kind:"gradient",gradient:{from:X.accent,to:X.surface,angle:135,shape:"linear",stops:[{color:X.accent,at:0},{color:X.surface,at:100}]}})),B("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),l.append(_),l.append(n("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=s.borders,h=!Ha.some(([_])=>u?.[_])&&!t.memo.has(`split:border:${t.id}`),f=(_,B)=>{let X=u?.[_];o(d,B,e.select([{value:"",label:Da},...Object.entries(xl).map(([ee,Y])=>({value:ee,label:Y}))],X?X.width===0?"none":X.style:"",ee=>r(Y=>{let Q={...Y.borders};ee?Q[_]=ee==="none"?{width:0,style:"none",color:"border"}:{width:Q[_]?.width||2,style:ee,color:Q[_]?.color??"border"}:delete Q[_],Y.borders=Ro(Q)},!0))),X&&X.width>0&&(o(d,`${B} width`,e.slider(1,Ep,1,X.width,Gt,ee=>r(Y=>Y.borders[_].width=ee))),e.color(`${B} color`,X.color,t.roles.border,(ee,Y)=>ee.borders[_].color=Y??"border"))};if(a(d,"Same on every side",h,_=>r(B=>{_?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let X=B.borders;if(X)if(_){let ee=X.all??Ha.map(([Y])=>X[Y]).find(Boolean);B.borders=ee?{all:ee}:void 0}else X.all&&(B.borders=Object.fromEntries(Ha.map(([ee])=>[ee,{...X.all}])))},!0)),h)f("all","Border");else for(let[_,B]of Ha)f(_,`${B} border`);let m=s.outline;o(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(xl).filter(([_])=>_!=="none").map(([_,B])=>({value:_,label:B}))],m?.style??"",_=>r(B=>B.outline=_?{width:B.outline?.width??2,style:_,color:B.outline?.color??"accent",offset:B.outline?.offset??2}:void 0,!0))),m&&(o(d,"Outline width",e.slider(0,10,1,m.width,Gt,_=>r(B=>B.outline.width=_))),o(d,"Outline gap",e.slider(-10,20,1,m.offset,Gt,_=>r(B=>B.outline.offset=_))),e.color("Outline color",m.color,t.roles.accent,(_,B)=>_.outline.color=B??"accent"));let g=e.group("Corners",!1),w=s.corners,y=!ja.some(([_])=>w?.[_]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);a(g,"Same on every corner",y,_=>r(B=>{if(_?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!B.corners)return;let X=B.corners??{},ee=X.all??ja.map(([Y])=>X[Y]).find(Y=>Y!==void 0)??t.seen.radius;B.corners=_?{all:ee}:Object.fromEntries(ja.map(([Y])=>[Y,X[Y]??ee]))},!0));let b=_=>(B,X)=>B.corners=Ro({...B.corners,[_]:X});if(y)i(g,"Corners",w?.all,t.seen.radius,0,El,1,Gt,b("all"));else for(let[_,B]of ja)i(g,B,w?.[_],w?.all??t.seen.radius,0,El,1,Gt,b(_));let v=e.group("Shadow",!1),k=s.shadows;if(o(v,"Shadow",e.select([{value:"",label:Da},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],k===void 0?"":k.length?"own":"none",_=>r(B=>B.shadows=_===""?void 0:_==="none"?[]:B.shadows?.length?B.shadows:[ug()],!0))),(k??[]).forEach((_,B)=>{let X=(Pe,Ue=!1)=>r(ie=>Pe(ie.shadows[B]),Ue),ee=n("div",{class:"tune-layer-head"});ee.append(n("strong",{},`Shadow ${B+1}`));let Y=n("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(Pe=>Pe.shadows=Pe.shadows.filter((Ue,ie)=>ie!==B),!0)),ee.append(Y),v.append(ee);let Q=o(v,"Where it falls",e.slider(0,359,1,_.angle,Pe=>`${Pe}\xB0`,Pe=>{We.set(Pe),X(Ue=>Ue.angle=Pe)})),We=Bw(n,_.angle,Pe=>{let Ue=Q.querySelector("input.tune-num");Ue&&(Ue.value=String(Pe));let ie=Q.querySelector("wa-slider");ie&&(ie.value=Pe),X(be=>be.angle=Pe)});Q.prepend(We.node),o(v,"Distance",e.slider(0,60,1,_.distance,Gt,Pe=>X(Ue=>Ue.distance=Pe))),o(v,"Softness",e.slider(0,80,1,_.blur,Gt,Pe=>X(Ue=>Ue.blur=Pe))),o(v,"Spread",e.slider(-20,40,1,_.spread,Gt,Pe=>X(Ue=>Ue.spread=Pe))),o(v,"Strength",e.slider(0,100,1,Math.round(_.strength*100),Pe=>`${Pe} %`,Pe=>X(Ue=>Ue.strength=Pe/100))),e.color("Shadow color",_.color,"#000000",(Pe,Ue)=>Pe.shadows[B].color=Ue??{light:"#000000",dark:"#000000"}),o(v,"Inside the box",e.checkbox(!!_.inset,Pe=>X(Ue=>Pe?Ue.inset=!0:delete Ue.inset)))}),k?.length&&k.length<$p){let _=n("button",{type:"button",class:"pv-btn"},"Add another shadow");_.addEventListener("click",()=>r(B=>B.shadows=[...B.shadows??[],ug()],!0)),v.append(_)}let C=e.group("Spacing",!1),R=s.padding,L=!nd.some(([_])=>R?.[_]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);a(C,"Same room on every side",L,_=>r(B=>{if(_?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!B.padding)return;let X=B.padding??{};B.padding=_?{all:X.t??X.l??X.all??t.seen.padY}:{t:X.all??t.seen.padY,r:X.all??t.seen.padX,b:X.all??t.seen.padY,l:X.all??t.seen.padX}},!0));let Z=_=>(B,X)=>B.padding=Ro({...B.padding,[_]:X});if(L)i(C,"Room inside",R?.all,t.seen.padY,0,Sl,1,Gt,Z("all"));else for(let[_,B]of nd)i(C,`Room inside, ${B.toLowerCase()}`,R?.[_],_==="l"||_==="r"?t.seen.padX:t.seen.padY,0,Sl,1,Gt,Z(_));for(let[_,B]of nd)i(C,`Room outside, ${B.toLowerCase()}`,s.margin?.[_],0,0,Ap,1,Gt,(X,ee)=>X.margin=Ro({...X.margin,[_]:ee}));let G=e.group("Size",!1),ue=s.box;if(t.framed){if(G.append(n("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),ue){let _=n("button",{type:"button",class:"tune-link"},"Clear the old size settings");_.addEventListener("click",()=>r(B=>delete B.box,!0)),G.append(_)}}else{let _=Y=>Q=>{let We={...Q.box};Y(We),Q.box=Ro(We)},B=ue?.w;o(G,"Width",e.select([{value:"",label:Da},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],B===void 0?"":B==="auto"?"auto":"px"in B?"px":"pct",Y=>r(_(Q=>Q.w=Y===""?void 0:Y==="auto"?"auto":Y==="px"?{px:Math.max(to[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),B&&B!=="auto"&&"px"in B&&o(G,"Width in pixels",e.slider(to[0],Sr,1,B.px,Gt,Y=>r(_(Q=>Q.w={px:Y})))),B&&B!=="auto"&&"pct"in B&&o(G,"Share",e.slider(1,100,1,B.pct,Y=>`${Y} %`,Y=>r(_(Q=>Q.w={pct:Y}))));let X=ue?.h,ee=e.select([{value:"",label:Da},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],X===void 0?"":X==="auto"?"auto":"px",Y=>r(_(Q=>Q.h=Y===""?void 0:Y==="auto"?"auto":{px:120}),!0));ee.disabled=t.guarded,o(G,"Height",ee),X&&X!=="auto"&&!t.guarded&&o(G,"Height in pixels",e.slider(1,Sr,1,X.px,Gt,Y=>r(_(Q=>Q.h={px:Y})))),i(G,"Least height",ue?.minH,0,0,Sr,1,Gt,(Y,Q)=>_(We=>We.minH=Q)(Y)),i(G,"Most width",ue?.maxW,t.seen.width??600,to[0],Sr,1,Gt,(Y,Q)=>_(We=>We.maxW=Q)(Y)),G.append(n("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let Le=e.group("Effects",!1),ve=["blur","rotate"];for(let[_,B]of Object.entries(Op)){let X=t.guarded&&ve.includes(_),ee=_==="brightness"||_==="contrast"||_==="saturate"?100:0;i(Le,B.label,s.effects?.[_],ee,B.min,B.max,1,Y=>`${Y} ${B.unit}`,(Y,Q)=>Y.effects=Ro({...Y.effects,[_]:Q}),X)}return t.guarded&&Le.append(n("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),Le}var ug=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function Bw(e,t,n){let o=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),s=e("span",{class:"tune-dial-dot","aria-hidden":"true"});o.append(s);let r=t,i=l=>{r=(Math.round(l)%360+360)%360,o.setAttribute("aria-valuenow",String(r)),o.setAttribute("aria-valuetext",`${r} degrees`),s.style.transform=`rotate(${r}deg) translateX(14px)`};i(t);let a=l=>{let c=o.getBoundingClientRect();i(Math.atan2(l.clientY-(c.top+c.height/2),l.clientX-(c.left+c.width/2))*180/Math.PI),n(r)};return o.addEventListener("pointerdown",l=>{o.setPointerCapture(l.pointerId),a(l);let c=p=>a(p);o.addEventListener("pointermove",c),o.addEventListener("pointerup",()=>o.removeEventListener("pointermove",c),{once:!0})}),o.addEventListener("keydown",l=>{let c=l.shiftKey?15:5;if(l.key==="ArrowRight"||l.key==="ArrowUp")i(r+c);else if(l.key==="ArrowLeft"||l.key==="ArrowDown")i(r-c);else return;l.preventDefault(),n(r)}),{node:o,set:i}}var Dw=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function Hw(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=Dw,document.head.append(e)}function Va(e){return e.split(/[:(]/)[0].trim()}var od=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function jw(e,t,n){let o=od(n);if(!o.length)return 0;let s=[od(Va(t)),od(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let i of s){if(!i.length)continue;if(i.join(" ")===o.join(" "))return 1;let a=i.filter(l=>o.includes(l)).length;r=Math.max(r,a/Math.max(i.length,o.length))}return r}function mg(e,t,n={}){let o={},s=new Set;for(let[i,a]of Object.entries(n))i in e&&(o[i]=a,s.add(a));let r=[];for(let[i,a]of Object.entries(e))if(!(i in o||i.startsWith("field_")))for(let l of t){let c=jw(i,a.label,l.name);c>=.5&&r.push({role:i,id:l.id,s:c})}r.sort((i,a)=>a.s-i.s);for(let i of r)i.role in o||s.has(i.id)||(o[i.role]=i.id,s.add(i.id));return o}function fg(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var Vw={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function gg(e,t){return Object.entries(e).map(([n,o])=>{let s=n.match(/^field_(\d+)$/),r=s?o.label.replace(/\s*\(field \d+\)$/,""):o.label.split(/[:(]/)[0].trim(),i=o.label.indexOf(":"),a=s||i<0?"":o.label.slice(i+1).trim();return{role:n,name:r,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Vw[o.kind],field:s?Number(s[1]):t[n]??null}})}var di=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function bg(e,t){let n=t.filter(r=>r.field!==null),o=t.filter(r=>r.field===null),s=r=>`<li><h3>${di(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${di(r.about)}</p>`:""}<p class="kind">${di(r.answer)}</p></li>`;return`<!doctype html>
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
`}var Xt=4.5,wg=12,sd=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Po(e,t,n){let o=n??e.tokens.themes[t];if(!o)return null;let s=e.tokens.panelOpacity[t];return{...o,panel:Hn(o.background,o.panel??o.surface,s.panel),card:Hn(o.background,o.card??o.surfaceAlt,s.card)}}function vg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,name:o,roles:Po(e,o)})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,name:o.base,roles:Po(e,o.base,o.colors)}))];for(let{label:o,name:s,roles:r}of n){if(!r)continue;for(let[a,l]of sd){let c=ot(r[a],r[l]);c<Xt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${a} on ${l} is ${c.toFixed(2)}:1, needs ${Xt}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[s]:void 0;if(i){let a=tn(i);a.forEach((l,c)=>{let p=c===0?"start":c===a.length-1?"end":`color ${c+1}`,d=ot(r.text,l.color);d<Xt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${p} ${p.startsWith("color")?"":"color "}is ${d.toFixed(2)}:1, needs ${Xt}:1`.replace("  "," ")})})}for(let[a,l]of Object.entries(e.tokens.groupColors)){let c=typeof l=="string"?l:l[s];for(let p of["background","surface"]){let d=ot(c,r[p]);d<Xt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${a} color on ${p} is ${d.toFixed(2)}:1, needs ${Xt}:1`})}}for(let a of e.tokens.prefixes){let l=ot(a.color,r.surface);l<Xt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${a.label}" on surface is ${l.toFixed(2)}:1, needs ${Xt}:1`})}}return t.push(...Ww(e)),t}function pi(e,t,n){if(!t)return null;if(typeof t!="string")return t[n];let o=Po(e,n);return!o||t==="transparent"?null:t==="borderStrong"?o.borderStrong??Hn(o.border,o.text,.5):o[t]??null}function Wa(e,t,n,o){let s=e.tokens.elements?.[t];if(!s||s.hide||!e.tokens.themes[n])return null;let r=s.fill?.layers??[],i=r.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),a=r.some(d=>d.kind==="image");if(!s.color&&!s.fill?.color&&!i.length&&!s.textGradient)return null;let l=a?[]:i.length?i.flatMap(d=>tn(d).map(u=>u.color)):s.fill?.color?[pi(e,s.fill.color,n)]:[],c=l.length&&l.every(Boolean)?l:o?.behind?[o.behind]:[];if(!c.length)return null;if(s.textGradient){let d=tn(s.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>ot(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=s.color?pi(e,s.color,n):o?.color||Po(e,n).text;return p?{ratio:Math.min(...c.map(d=>ot(p,d))),fg:p,bgs:c}:null}function Ww(e){let t=[];for(let n of["light","dark"])for(let o of Object.keys(e.tokens.elements??{})){let s=Wa(e,o,n);s&&s.ratio<Xt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: element ${o} text on its fill is ${s.ratio.toFixed(2)}:1, needs ${Xt}:1`})}return t}function Uw(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function yg(e){let t=Uw(e);return t+1e-9<wg?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${wg}px`}]:[]}var Zw=e=>({check:"copyright",severity:"hard",message:e});function Gw(e,t,n){let o=us(e);if(o==="gradient"){let s=e.tokens.backdrop?.gradient?.[t];if(s)return tn(s).map((r,i,a)=>({what:i===0?"the gradient's start":i===a.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:r.color}))}if(o==="photo"){let r=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:r,photo:!0}]}return[{what:"the page background",color:n}]}function xg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,base:o,own:void 0})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,base:o.base,own:o.colors}))];for(let{label:o,base:s,own:r}of n){let i=Po(e,s,r);if(!i)continue;let a=r??e.tokens.themes[s],l=e.tokens.panelOpacity[s].panel;for(let c of Gw(e,s,a.background)){let p=Hn(c.color,a.panel??a.surface,l);for(let[d,u]of[["words",i.text],["links",i.link]]){let h=ot(u,p);if(h<Xt){let f=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,m=`${o} theme: Jcink's copyright ${d} on ${f} are ${h.toFixed(2)}:1, need ${Xt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${m}. Check it over the real photo`}:Zw(m))}}}}return t}var Sg=/^#[0-9a-f]{6}$/,Xw=e=>Sg.test(e);function Ua(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),Sg.test(t)?t:null}function kg(e){let t=parseInt(e.slice(1),16),n=(t>>16&255)/255,o=(t>>8&255)/255,s=(t&255)/255,r=Math.max(n,o,s),i=r-Math.min(n,o,s),a=0;return i&&(r===n?a=(o-s)/i%6:r===o?a=(s-n)/i+2:a=(n-o)/i+4,a*=60,a<0&&(a+=360)),{h:a,s:r?i/r:0,v:r}}function Za(e,t,n){let o=s=>{let r=(s+e/60)%6;return Math.round((n-n*t*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[o(5),o(3),o(1)].map(s=>s.toString(16).padStart(2,"0")).join("")}`}function qw(e,t=7){let n=zs(e);return Array.from({length:t},(o,s)=>Ui({...n,l:92-77*s/(t-1)}))}function Kw(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(n=>typeof n=="string"&&Xw(n)).slice(0,12):[]}catch{return[]}}var kt=(e,t={},n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o},Ga=null;function ms(e){let t=Ua(e.value)??"#000000",n=kg(t),o=kt("div",{class:"cp"}),s=kt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),r=kt("span",{class:"cp-chip","aria-hidden":"true"}),i=kt("span",{class:"cp-code"});s.append(r,i);let a=kt("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,o.append(s,a);let l=kt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=kt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let p=kt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=kt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=kt("div",{class:"cp-tools"});u.append(d);let h=window.EyeDropper;if(h){let L=kt("button",{type:"button",class:"cp-small"},"Pick from screen");L.addEventListener("click",()=>{new h().open().then(Z=>{let G=Ua(Z.sRGBHex);G&&v(G)}).catch(()=>{})}),u.append(L)}let f=kt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=kt("div",{class:"cp-reuse"}),g=kt("p",{class:"cp-contrast","aria-live":"polite"}),w=kt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,p,u,kt("p",{class:"cp-head"},"Lighter and darker"),f,m,g,w);let y=(L,Z)=>{let G=kt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${Z} ${L}`,"aria-label":`${Z} ${L}`});return G.style.background=L,L===t&&G.setAttribute("aria-current","true"),G.addEventListener("click",()=>v(L)),G};function b(L=!1){r.style.background=t,i.textContent=t,s.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${Za(n.h,1,1)})`,c.style.left=`${n.s*100}%`,c.style.top=`${(1-n.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(n.s*100)}% strength, ${Math.round(n.v*100)}% brightness`),L||(p.value=String(Math.round(n.h))),document.activeElement!==d&&(d.value=t),f.replaceChildren(...qw(t).map((G,ue)=>y(G,ue<3?"Lighter":ue>3?"Darker":"Middle")));let Z=e.against?.();if(Z){let G=ot(t,Z.hex);g.textContent=`Against ${Z.label}: ${G.toFixed(1)} to 1. ${G>=4.5?"Easy to read.":G>=3?"Fine for big text only.":"Hard to read."}`,g.className=`cp-contrast ${G>=4.5?"cp-ok":"cp-low"}`}else g.textContent=""}function v(L,Z){t=L,n=Z??kg(L),b(!!Z),e.onInput(t)}function k(){m.replaceChildren();let L=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",Kw().map(Z=>({label:"Mood color",hex:Z}))]];for(let[Z,G]of L){let ue=new Set,Le=G.flatMap(_=>{let B=Ua(_.hex);return!B||ue.has(B)?[]:(ue.add(B),[{label:_.label,hex:B}])});if(!Le.length)continue;let ve=kt("div",{class:"cp-swatches",role:"list","aria-label":Z});ve.append(...Le.map(_=>y(_.hex,_.label))),m.append(kt("p",{class:"cp-head"},Z),ve)}}let C=L=>{let Z=l.getBoundingClientRect(),G=Math.min(1,Math.max(0,(L.clientX-Z.left)/Z.width)),ue=1-Math.min(1,Math.max(0,(L.clientY-Z.top)/Z.height)),Le={h:n.h,s:G,v:ue};v(Za(Le.h,G,ue),Le)};l.addEventListener("pointerdown",L=>{l.setPointerCapture(L.pointerId),C(L)}),l.addEventListener("pointermove",L=>{l.hasPointerCapture(L.pointerId)&&C(L)}),l.addEventListener("keydown",L=>{let Z=L.shiftKey?.1:.02,G={...n};if(L.key==="ArrowLeft")G.s=Math.max(0,G.s-Z);else if(L.key==="ArrowRight")G.s=Math.min(1,G.s+Z);else if(L.key==="ArrowUp")G.v=Math.min(1,G.v+Z);else if(L.key==="ArrowDown")G.v=Math.max(0,G.v-Z);else return;L.preventDefault(),v(Za(G.h,G.s,G.v),G)}),p.addEventListener("input",()=>{let L={...n,h:Number(p.value)};v(Za(L.h,L.s,L.v),L)}),d.addEventListener("input",()=>{let L=Ua(d.value);d.setAttribute("aria-invalid",L?"false":"true"),L&&L!==t&&v(L)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let R=()=>{a.hidden=!0,s.setAttribute("aria-expanded","false"),Ga===R&&(Ga=null)};return s.addEventListener("click",()=>{if(!a.hidden)return R();Ga?.(),Ga=R,k(),b(),a.hidden=!1,s.setAttribute("aria-expanded","true"),e.onOpen?.()}),w.addEventListener("click",()=>{R(),s.focus()}),a.addEventListener("keydown",L=>{L.key==="Escape"&&(R(),s.focus())}),b(),o}var fs=(e,t,n)=>Math.max(t,Math.min(n,e));function gs(e,t,n){let o=zs(e);return Ui({l:t(o.l),a:o.a*n,b:o.b*n})}function Cg(e,t){let n=t==="dark",o=n?.8:.6,s=zs(e.background).l,r=n?fs(100-s,6,16):fs(100-s,92,97),i=p=>Math.abs(zs(p).l-s),a={...e};a.background=gs(e.background,()=>r,o);for(let p of["surface","panel"]){let d=e[p];d&&(a[p]=gs(d,()=>n?fs(r+i(d)*1.2,r,26):fs(r+i(d)*1.2,r,100),o))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(a[p]=gs(d,()=>n?fs(r+i(d)*1.2,r+3,30):fs(r-i(d)*.4,82,r-3),o))}let l=(p,d)=>u=>fs(100-u,p,d);a.border=gs(e.border,n?l(22,40):l(72,88),o),e.borderStrong&&(a.borderStrong=gs(e.borderStrong,n?l(32,58):l(55,78),o)),a.text=gs(e.text,n?l(82,94):l(8,22),o),a.textMuted=gs(e.textMuted,n?l(62,76):l(34,48),o);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(p=>!!p);return a.text=Ns(a.text,c,7),a.textMuted=Ns(a.textMuted,c,4.5),a.link=Ns(e.link,c,4.5),a.accent=Ns(e.accent,[a.background,a.surface],3),a.onAccent=Ns(e.onAccent,[a.accent],4.5),a}var Yw={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},rd={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},bs={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Jw={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Eg={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Tn={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},$g=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Lg=["panel","card","borderStrong"],Qw={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},ev={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},tv={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},nv={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},Xa=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function O(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}function Ye(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}var ov=0;function K(e,t,n){let o=O("div",{class:"tune-row"});o.dataset.find=t;let s=n.matches("wa-select, wa-slider, wa-switch")?n:n.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(s?.tagName==="WA-SWITCH")s.textContent=t;else if(s)s.setAttribute("label",t);else{let r=`tune-${++ov}`;(n.matches("input, select")?n:n.querySelector("input, select")??n).id=r,o.append(O("label",{for:r},t))}return o.append(n),e.append(o),o}var id="(max-width: 699px)",qt="__none";function $e(e,t,n){let o=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",s=Ye("wa-select",{size:"small"});o&&s.setAttribute("placeholder",o);for(let i of o?e.slice(1):e)s.append(Ye("wa-option",{value:i.value||qt},i.label));return(i=>{let a=i||(o?"":qt);s.setAttribute("value",a),s.value=a})(t),s.addEventListener("change",()=>n(s.value===qt?"":s.value)),s}function et(e,t,n,o,s,r){let i=O("span",{class:"tune-slider"}),a=Ye("wa-slider",{min:String(e),max:String(t),step:String(n),value:String(o),size:"small"}),l=O("input",{type:"number",min:String(e),max:String(t),step:String(n),class:"tune-num","aria-label":"Type a number"}),c=O("output",{}),p=(String(n).split(".")[1]??"").length,d=u=>{let h=s(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return l.value=String(o),d(o),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),d(u),r(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/n)*n+e).toFixed(p));l.value=String(h),a.value=h,d(h),r(h)}),i.append(a,l,c),i}function sr(e,t){let n=Ye("wa-switch",{size:"small"});return e&&n.setAttribute("checked",""),n.checked=e,n.addEventListener("change",()=>t(n.checked)),n}function Ag(e,t,n,o){let s=Ye("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return s.append(Ye("wa-icon",{name:e,label:t})),s.disabled=n,s.addEventListener("click",o),s}function ui(e,t,n,o){let s=Ye("wa-details",{class:e,summary:t,appearance:"plain"});return n&&s.setAttribute("open",""),o&&(s.addEventListener("wa-show",r=>r.target===s&&o(!0)),s.addEventListener("wa-hide",r=>r.target===s&&o(!1))),s}function hi(e,t,n,o){let s=O("div",{class:"tune-grad"}),r=O("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=ps({...t,shape:"linear",angle:90}),s.append(r);let i=(l,c)=>{l.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=tn(l);l.from=p[0].color,l.to=p[p.length-1].color},a=tn(t);if(a.forEach((l,c)=>{let p=O("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(O("span",{class:"tune-grad-name"},d),ms({label:d,value:l.color,palette:o,onInput:h=>n(f=>{let m=tn(f);m[c].color=h,i(f,m)})}));let u=et(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>n(f=>{let m=tn(f);m[c].at=h,i(f,m)}));if(u.classList.add("tune-grad-at"),p.append(u),a.length>2){let h=O("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),h.addEventListener("click",()=>n(f=>{let m=tn(f);m.splice(c,1),i(f,m)},!0)),p.append(h)}s.append(p)}),a.length<ip){let l=O("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>n(c=>{let p=tn(c),d=0;for(let m=1;m<p.length;m++)p[m].at-p[m-1].at>p[d+1].at-p[d].at&&(d=m-1);let u=p[d],h=p[d+1],f=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),i(c,p)},!0)),s.append(l)}K(s,"Shape",$e([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>n(c=>c.shape=l,!0))),t.shape!=="radial"&&K(s,t.shape==="conic"?"Starting angle":"Direction",et(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>n(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(K(s,"Center, left to right",et(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>n(c=>c.x=Math.round(l)))),K(s,"Center, top to bottom",et(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>n(c=>c.y=Math.round(l))))),e.append(s)}function Mg(e,t){let n={},o=new Set,s="skin",r="",i=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>ys());let c=matchMedia(id);c.addEventListener("change",()=>ys());let p=null,d=null,u=null,h=null;function f($,S,N,M){let A=`${s}:${S}`,z=o.has(A)||!a.has(s)&&!$.querySelector("wa-details.tune-group");z&&o.add(A);let V=ui("tune-group",S,z,W=>W?o.add(A):o.delete(A));return M&&V.append(O("p",{class:"tune-also"},`Also changes: ${M}.`)),N&&V.append(O("p",{class:"tune-note"},N)),$.append(V),V}function m($,S,N){let M=Ye("wa-select",{size:"small",value:$||qt});S&&M.append(Ye("wa-option",{value:qt},typeof S=="string"?S:"Same as body text"));let A=t.fonts.some(z=>z.fonts.includes($??""));$&&!A&&M.append(Ye("wa-option",{value:$},$));for(let z of t.fonts){M.append(O("small",{},z.label));for(let V of z.fonts)M.append(Ye("wa-option",{value:V},V))}return M.value=$||qt,M.addEventListener("change",()=>N(M.value===qt?"":M.value)),M}let g=!1;function w(){if(g)return;g=!0;let $=t.fonts.flatMap(M=>M.fonts),S=[...new Set($.join(""))].join(""),N=document.createElement("link");N.rel="stylesheet",N.href=`https://fonts.googleapis.com/css2?${$.map(M=>`family=${encodeURIComponent(M).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(S)}&display=swap`,document.head.append(N)}function y($,S,N){let M=O("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),A=Ye("wa-select",{size:"small",value:$.font||qt,class:"tune-words-font","aria-label":"Font"});A.append(Ye("wa-option",{value:qt},"The layout's font"));for(let he of t.fonts){A.append(O("small",{},he.label));for(let le of he.fonts){let Ne=Ye("wa-option",{value:le},le);Ne.style.fontFamily=`"${le}", system-ui, sans-serif`,A.append(Ne)}}$.font&&!t.fonts.some(he=>he.fonts.includes($.font))&&A.append(Ye("wa-option",{value:$.font},$.font)),A.value=$.font||qt,$.font&&(A.style.fontFamily=`"${$.font}", system-ui, sans-serif`),A.addEventListener("wa-show",w),A.addEventListener("pointerenter",w,{once:!0}),A.addEventListener("focusin",w,{once:!0}),A.addEventListener("change",()=>N(he=>he.font=A.value===qt?void 0:A.value,!0)),M.append(A);let z=O("div",{class:"tune-words-strip"}),V=(he,le,Ne,nt)=>{let gt=Ye("wa-button",{size:"small",appearance:Ne?"accent":"outlined",variant:Ne?"brand":"neutral",class:"tune-icon-btn",title:le});return gt.setAttribute("aria-pressed",String(Ne)),gt.append(Ye("wa-icon",{name:he,label:le})),gt.addEventListener("click",nt),gt},W=Ye("wa-button-group",{label:"Bold, italic, underline"}),F=($.weight??S.weight)>=600;W.append(V("text-b","Bold",F,()=>N(he=>he.weight=F?400:700,!0)),V("text-italic","Italic",$.italic===!0,()=>N(he=>he.italic=$.italic?void 0:!0,!0)),V("text-underline","Underline",$.underline===!0,()=>N(he=>he.underline=$.underline?void 0:!0,!0))),z.append(W);let T=Ye("wa-select",{size:"small",value:$.case??qt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});T.append(Ye("wa-option",{value:qt},"Aa"));for(let[he,le]of Object.entries(gp))T.append(Ye("wa-option",{value:he},le));T.value=$.case??qt,T.addEventListener("change",()=>N(he=>he.case=T.value===qt?void 0:T.value,!0)),z.append(T);let j=Ye("wa-button-group",{label:"Line up"});for(let[he,le]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let Ne=$.align===he;j.append(V(le,`Line up: ${bp[he]}`,Ne,()=>N(nt=>nt.align=Ne?void 0:he,!0)))}z.append(j);let U=$.size??(Math.round(S.size)||16),oe=O("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),J=O("output",{"aria-live":"polite"},`${U} px`);$.size===void 0&&J.classList.add("tune-unset-out");let de=he=>N(le=>le.size=Math.min(kr[1],Math.max(kr[0],U+he)),!0);if(oe.append(Ag("minus","Smaller text",U<=kr[0],()=>de(-1)),J,Ag("plus","Bigger text",U>=kr[1],()=>de(1))),z.append(oe),M.append(z),$.size!==void 0||$.font||$.weight!==void 0||$.italic!==void 0||$.underline!==void 0||$.case||$.align){let he=O("button",{type:"button",class:"tune-link"},"Words back to the layout's own");he.addEventListener("click",()=>N(le=>{for(let Ne of["size","font","weight","italic","underline","case","align"])delete le[Ne]},!0)),M.append(he)}return M}function b($,S){let N=O("section",{class:"tune-inspect","aria-label":"The element you picked"}),M=N,A={layout:O("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:O("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},z=o.has("insp-tab:style")||S.phone&&!o.has("insp-tab:layout")?"style":"layout",V=(I,D,te=A.style)=>{let se=`insp:${I}`,ae=ui("tune-inspect-group",I,o.has(se)||D&&!o.has(`!${se}`),Ve=>{o.delete(Ve?`!${se}`:se),o.add(Ve?se:`!${se}`)});return te.append(ae),M=ae,ae},W=O("div",{class:"tune-inspect-head"}),F=S.name.indexOf(": "),T=O("div");T.append(O("h3",{},F>0?S.name.slice(0,F):S.name)),F>0&&T.append(O("p",{class:"tune-note tune-inspect-what"},S.name.slice(F+2))),W.append(T);let j=O("button",{type:"button",class:"pv-btn"},"Done");j.addEventListener("click",()=>t.pick?.(null)),W.append(j),M.append(W);let U=O("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[I,D]of[["layout","Layout"],["style","Style"]]){let te=O("button",{type:"button",role:"tab",id:`tune-tab-${I}`,"aria-controls":`tune-pane-${I}`,"aria-selected":String(I===z)},D);te.tabIndex=I===z?0:-1,te.addEventListener("click",()=>{o.delete("insp-tab:layout"),o.delete("insp-tab:style"),o.add(`insp-tab:${I}`);for(let[se,ae]of Object.entries(A))ae.hidden=se!==I;for(let se of U.querySelectorAll("[role=tab]")){let ae=se===te;se.setAttribute("aria-selected",String(ae)),se.tabIndex=ae?0:-1}}),te.addEventListener("keydown",se=>{if(se.key!=="ArrowLeft"&&se.key!=="ArrowRight")return;let ae=U.querySelector(`[role=tab]:not(#${te.id})`);ae.click(),ae.focus()}),U.append(te)}N.append(U);for(let[I,D]of Object.entries(A))D.setAttribute("aria-labelledby",`tune-tab-${I}`),D.hidden=I!==z,N.append(D);if(M=A.layout,!S.phone&&S.piece){let[I,D,...te]=S.piece.split("/"),se=te.join("/"),ae=t.parts.find(H=>H.id===t.spec().parts[I]?.part),Ve=ae?.slots?.[D],P=ae?`${ae.id}/${D}`:"";if(ae&&As(D)&&(!Ve||t.spec().layout?.canvases?.[P]||t.lib.canvases?.[P])){let H=O("div",{class:"tune-inspect-place"});H.append(O("p",{class:"tune-inspect-sub"},D===ut?"Where it sits in the header":`Where it sits in the ${Qe(I)}: ${Pn[D].toLowerCase()}`)),ag(H,{section:I,slot:D,id:se},{spec:t.spec,dispatch:re=>t.dispatch(re)},t.lib,{shade:Z,shaded:G,headerImage:{get:()=>t.spec().images.header??"",set:re=>re&&!/^https:\/\/[^\s"'<>()]+$/.test(re)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(Re=>{re?Re.images.header=re:delete Re.images.header},!0),null)}});let ne=D===ut?[]:t.splitParts?.(S.piece)??[];if(ne.length){let re=S.piece,Re=O("button",{type:"button",class:"pv-btn"},"Split into pieces");Re.addEventListener("click",()=>t.splitPiece?.(re)),H.append(O("p",{class:"tune-note"},`Split it into ${ne.join(", ")}, so each moves on its own.`),Re)}A.layout.append(H)}if(Ve){let H=O("div",{class:"tune-inspect-place"});H.append(O("p",{class:"tune-inspect-sub"},`Where it sits in ${Ve.label.replace(/^The /,"the ")}`)),L(H,I,D,Ve,se);let ne=O("button",{type:"button",class:"tune-link"},`Every piece in ${Ve.label.replace(/^The /,"the ")}`);ne.addEventListener("click",()=>{let me=Eg[I];me&&(s=me),o.add(`${s}:Layout`),ys(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),H.append(ne);let re=t.splitParts?.(S.piece)??[];if(re.length){let me=S.piece,He=O("button",{type:"button",class:"pv-btn"},"Split into pieces");He.addEventListener("click",()=>t.splitPiece?.(me)),H.append(O("p",{class:"tune-note"},`Split it into ${re.join(", ")}, so each moves on its own.`),He)}A.layout.append(H);let Re=fn(t.spec(),t.lib).parts[t.spec().parts[I].part]?.slots[D]?.template,at=Bn(I,Re??""),Me=O("details",{class:"tune-inspect-layers",open:""});Me.append(O("summary",{},"Layers")),Qc(Me,at,{spec:t.spec,dispatch:me=>t.dispatch(me),select:me=>me&&t.selectPiece?.(me),selected:()=>S.piece??null},fn(t.spec(),t.lib)),A.layout.append(Me)}}let oe=S.address,J=t.spec().tokens.elements?.[oe]??{},de=t.theme(),he=t.spec().tokens.themes[de],le=(I,D=!1)=>t.change(te=>{let se=te.tokens.elements??={},ae=se[oe]??={};I(ae);for(let Ve of Object.keys(ae))ae[Ve]===void 0&&delete ae[Ve];Object.keys(ae).length||delete se[oe],Object.keys(se).length||delete te.tokens.elements},D),Ne=I=>I===""?void 0:I;if(K(A.layout,"Hide it",sr(!!J.hide,I=>le(D=>D.hide=I||void 0))),S.phone&&S.piece){let[I,D,...te]=S.piece.split("/");As(D)&&lg(A.style,{section:I,slot:D,id:te.join("/")},{spec:t.spec,dispatch:se=>t.dispatch(se)},t.lib)}if(S.phone&&(A.layout.append(O("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),S.piece)){let[I,D]=S.piece.split("/"),te=fn(t.spec(),t.lib).parts[t.spec().parts[I]?.part??""]?.slots[D]?.template;if(te){let se=O("details",{class:"tune-inspect-layers",open:""});se.append(O("summary",{},"Layers")),Qc(se,Bn(I,te),{spec:t.spec,dispatch:ae=>t.dispatch(ae),select:ae=>ae&&t.selectPiece?.(ae),selected:()=>S.piece??null,phone:!0},fn(t.spec(),t.lib)),A.layout.append(se)}else if(As(D)&&D!==ut&&t.spec().parts[I]){let se=O("details",{class:"tune-inspect-layers",open:""});se.append(O("summary",{},"Layers")),sg(se,{section:I,slot:D,part:t.spec().parts[I].part},{spec:t.spec,dispatch:ae=>t.dispatch(ae),select:ae=>ae&&t.selectPiece?.(ae),selected:()=>S.piece??null,phone:!0},t.lib),A.layout.append(se)}}let nt=(I,D,te,se)=>{let ae=D===void 0?"":typeof D=="string"?D:"own";K(M,I,$e([{value:"",label:"The layout's own"},...Object.entries(Ls).map(([Ve,P])=>({value:Ve,label:P.label})),{value:"own",label:"A color of my own"}],ae,Ve=>le(P=>{if(Ve==="own"){let H=/^#[0-9a-f]{6}$/i.test(te)?te.toLowerCase():he.accent;se(P,{light:H,dark:H})}else se(P,Ne(Ve))},!0))),D&&typeof D!="string"&&K(M,`${I}, ${de} theme`,ms({label:I,value:D[de],palette:ue,onInput:Ve=>le(P=>se(P,{...D,[de]:Ve}))}))};V("Colors",!1),S.now.words!==!1&&nt("Text color",J.color,S.now.color,(I,D)=>I.color=D),M.append(O("p",{class:"tune-note"},/ornament/i.test(S.name)?t.spec().tokens.ornament.family==="none"&&!/^Ornament (line|centerpiece|mark|corner)/.test(S.name)?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let gt=O("div",{class:"tune-warnings","aria-live":"polite"});M.append(gt),d=()=>{if(gt.textContent="",S.now.words===!1)return;let I=t.spec(),D=t.theme(),te=Wa(I,oe,D,S.seen?.theme===D?S.seen:void 0);if(!te)return;let se=te.ratio.toFixed(2);if(te.ratio>=Xt){gt.append(O("p",{class:"tune-ok"},`Easy to read: ${se} to 1.`));return}gt.append(O("p",{class:"tune-warn-head"},`This text may be hard to read: ${se} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let ae=I.tokens.elements?.[oe]??{},Ve=D==="light"?"dark":"light",P=(me,He)=>{let Fe=I.tokens.themes[Ve]?pi(I,me,Ve):null;return D==="light"?{light:He,dark:Fe??He}:{light:Fe??He,dark:He}},H=O("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),ne=new Set,re=(me,He,Fe,lt)=>{if(!He||ne.has(me+He+Fe))return;ne.add(me+He+Fe);let Pt=O("button",{type:"button",class:"tune-choice"}),pn=O("span",{class:"tune-sample","aria-hidden":"true"},"Aa");pn.style.color=He,pn.style.background=Fe,Pt.append(pn,O("span",{},me)),Pt.addEventListener("click",()=>le(lt,!0)),H.append(Pt)},Re=te.bgs[0],at=te.bgs.every(me=>ot(me,"#000000")<ot(me,"#ffffff"));if(te.letters){gt.append(O("p",{class:"tune-note"},"The hardest part is the gradient color "+te.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[me,He,Fe]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",at?"#ffffff":"#000000",7]]){let lt=qo(te.fg,te.bgs,He,Fe);lt&&re(me,lt,Re,Pt=>Pt.color=P(ae.color,lt))}let Me=!ae.fill?.layers?.length&&ae.fill?.color?pi(I,ae.fill.color,D):null;if(Me){let me=ot(te.fg,"#000000")<ot(te.fg,"#ffffff"),He=qo(Me,[te.fg],me?"#ffffff":"#000000");He&&re(me?"Lighter fill":"Darker fill",te.fg,He,Fe=>Fe.fill={...Fe.fill,color:P(ae.fill?.color,He)})}H.childElementCount&&(gt.append(O("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),gt.append(H))},d(),V("Words",!S.now.pic).hidden=S.now.words===!1,A.style.prepend(M),M.append(y(J,S.now,le));let dr=(I,D,te,se,ae,Ve,P)=>{let H=J[D]??Math.min(se,Math.max(te,Math.round(Ve/ae)*ae)),ne=K(M,I,et(te,se,ae,H,P,re=>{ne.classList.remove("tune-unset"),le(Re=>Re[D]=re)}));if(J[D]===void 0)ne.classList.add("tune-unset");else{let re=O("button",{type:"button",class:"tune-link"},"Use the layout's own");re.addEventListener("click",()=>le(Re=>delete Re[D],!0)),ne.append(re)}},pr=ui("tune-inspect-group tune-more","More word settings",o.has("insp:more"),I=>I?o.add("insp:more"):o.delete("insp:more"));M.append(pr);let ur=M;M=pr,K(M,"Weight",$e([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(I=>({value:String(I),label:Yw[I]??String(I)}))],J.weight?String(J.weight):"",I=>le(D=>D.weight=I?Number(I):void 0))),dr("Letter spacing","spacing",-2,20,.5,S.now.spacing,I=>`${I} px`),dr("Line height","lineHeight",.8,3,.05,S.now.lineHeight||1.4,I=>`${I}\xD7`),M=ur;let hr=ui("tune-inspect-group tune-more","Text effects",o.has("insp:fx")||!!(J.textGradient||J.stroke||J.textShadow),I=>I?o.add("insp:fx"):o.delete("insp:fx"));M.append(hr),M=hr,K(M,"Gradient letters",sr(!!J.textGradient,I=>le(D=>{I?D.textGradient={from:he.accent,to:he.text,angle:90,shape:"linear",stops:[{color:he.accent,at:0},{color:he.text,at:100}]}:delete D.textGradient},!0))),J.textGradient&&(M.append(O("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),hi(M,J.textGradient,(I,D)=>le(te=>I(te.textGradient),D),ue));let St=J.stroke?.width??0;if(K(M,"Outline",et(0,vp,.5,St,I=>I?`${I} px`:"None",I=>le(D=>{I?D.stroke={width:I,color:D.stroke?.color??"text"}:delete D.stroke},!!I!=!!St))),J.stroke&&nt("Outline color",J.stroke.color,he.text,(I,D)=>I.stroke={width:I.stroke?.width??1,color:D??"text"}),K(M,"Text shadow",$e([{value:"",label:"None"},...Object.entries(wp).map(([I,D])=>({value:I,label:D}))],J.textShadow??"",I=>le(D=>D.textShadow=Ne(I)))),M=ur,S.now.pic){if(V("Picture",!0),K(M,"Shape",$e([{value:"",label:"The layout's own"},...Object.entries(Sp).map(([I,D])=>({value:I,label:D}))],J.ratio??"",I=>le(D=>D.ratio=Ne(I),!0))),!S.now.framed){let I=Math.round(Math.min(to[1],Math.max(to[0],S.now.width||200))),D=J.box?.w&&J.box.w!=="auto"&&"px"in J.box.w?J.box.w.px:void 0,te=K(M,"Width",et(to[0],to[1],1,D??I,se=>`${se} px`,se=>{te.classList.remove("tune-unset"),le(ae=>ae.box={...ae.box,w:{px:se}})}));if(D===void 0)te.classList.add("tune-unset");else{let se=O("button",{type:"button",class:"tune-link"},"Use the layout's own");se.addEventListener("click",()=>le(ae=>{let{w:Ve,...P}=ae.box??{};ae.box=Object.keys(P).length?P:void 0},!0)),te.append(se)}}K(M,"What stays in view",$e([{value:"",label:"The layout's own"},...Object.entries(Cp).map(([I,D])=>({value:I,label:D}))],J.focus??"",I=>le(D=>D.focus=Ne(I),!0))),M.append(O("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),A.style.prepend(M)}if(M=hg({el:O,row:K,select:$e,slider:et,checkbox:sr,group:(I,D)=>V(I,D),color:(I,D,te,se)=>nt(I,D,te,se),gradient:(I,D,te)=>hi(I,D,te,ue)},{now:J,seen:{padX:S.now.padX,padY:S.now.padY,radius:S.now.radius,width:S.now.width},roles:{accent:he.accent,surface:he.surface,text:he.text,border:he.border},set:le,guarded:!!S.now.guard,framed:!!S.now.framed,memo:o,id:oe}),K(M,"Edge shape",$e([{value:"",label:"Straight (the layout's own)"},...Object.entries(yp).map(([I,D])=>({value:I,label:D}))],J.edge?.shape??"",I=>le(D=>{I?D.edge={shape:I,side:D.edge?.side??"bottom",size:D.edge?.size??12}:delete D.edge},!0))),J.edge){let I=J.edge;K(M,"Shaped side",$e(Object.entries(xp).map(([D,te])=>({value:D,label:te})),I.side,D=>le(te=>te.edge={...I,side:D}))),K(M,"Edge size",et(kl[0],kl[1],1,I.size,D=>`${D} px`,D=>le(te=>te.edge={...te.edge,size:D}))),M.append(O("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}K(M,"Texture",$e([{value:"",label:"None"},...Object.entries(kp).map(([I,D])=>({value:I,label:D}))],J.texture?.kind??"",I=>le(D=>{I?D.texture={kind:I,strength:D.texture?.strength??.12}:delete D.texture},!0))),J.texture&&K(M,"Texture strength",et(3,50,1,Math.round(J.texture.strength*100),I=>`${I} %`,I=>le(D=>D.texture={...D.texture,strength:I/100})));{let I=K(M,"How solid",et(10,100,5,Math.round((J.opacity??(S.now.opacity||1))*100),D=>`${D} %`,D=>{I.classList.remove("tune-unset"),le(te=>te.opacity=D/100)}));J.opacity===void 0&&I.classList.add("tune-unset")}let Fo=O("div",{class:"tune-inspect-foot"});S.parents.length&&K(Fo,"Pick the box around it",$e([{value:"",label:"Choose a bigger box\u2026"},...S.parents.map(I=>({value:I.address,label:I.name}))],"",I=>I&&t.pick?.(I))),A.layout.append(Fo),N.append(O("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let xs=O("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");xs.disabled=!t.spec().tokens.elements?.[oe],xs.addEventListener("click",()=>t.change(I=>{delete I.tokens.elements?.[oe],I.tokens.elements&&!Object.keys(I.tokens.elements).length&&delete I.tokens.elements},!0)),N.append(xs),$.append(N)}function v($,S,N,M){let A=[],z=sd.filter(([de])=>de===$).map(([,de])=>de),V=z.map(de=>S[de]),W=S[M[0]??z[0]],F=(de,he,le,Ne,nt)=>{!le||A.some(gt=>gt.role===he&&gt.color===le)||A.push({label:de,role:he,color:le,fg:Ne,bg:nt})},T=Tn[$].toLowerCase(),j=qo(S[$],V,"#000000"),U=qo(S[$],V,"#ffffff");F(`Darker ${T}`,$,j,j??"",W),F(`Lighter ${T}`,$,U,U??"",W);let oe=V.every(de=>ot(de,"#000000")<ot(de,"#ffffff")),J=qo(S[$],V,oe?"#ffffff":"#000000",7);F(`Extra clear ${T}`,$,J,J??"",W);for(let de of M){if(de==="panel"||de==="card"||!N[de])continue;let he=ot(S[$],"#000000")<ot(S[$],"#ffffff"),le=qo(N[de],[S[$]],he?"#ffffff":"#000000");F(`${he?"Lighter":"Darker"} ${Tn[de].toLowerCase()}`,de,le,S[$],le??"")}return A}function k(){let $=t.spec(),S=t.theme();if(d?.(),p){p.textContent="";let N=vg($).filter(M=>M.message.startsWith(`${S} theme`));if(!N.length)h=null,p.append(O("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(O("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let M=O("ul",{class:"tune-warn"}),A=Po($,S),z=$.tokens.themes[S],V=new Map;for(let W of N){let F=W.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(F&&F[1]in Tn){let T=F[1];V.set(T,[...V.get(T)??[],F[2]]),M.append(O("li",{},`${Tn[T]} on ${Tn[F[2]].toLowerCase()}: ${F[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(F=W.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let T=F[1],j=O("li",{},`Text you styled yourself, on its fill: ${F[2]} to 1. `);if(t.pick){let U=O("button",{type:"button",class:"tune-link"},"Show it");U.addEventListener("click",()=>t.pick?.(T)),j.append(U)}M.append(j)}else M.append(O("li",{},W.message.replace(/^\w+ theme: /,"")))}p.append(M),h&&!V.has(h)&&(h=null);for(let[W,F]of V){let T=O("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===W)},`Fix ${Tn[W].toLowerCase()}`);T.addEventListener("click",()=>{h=h===W?null:W,k()}),p.append(T)}if(h){let W=h,F=O("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Tn[W].toLowerCase()}`});F.append(O("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let j of v(W,A,z,V.get(W))){let U=O("button",{type:"button",class:"tune-choice"}),oe=O("span",{class:"tune-sample","aria-hidden":"true"},"Aa");oe.style.color=j.fg,oe.style.background=j.bg,U.append(oe,O("span",{},j.label)),U.addEventListener("click",()=>{h=null,t.change(J=>{J.tokens.themes[S][j.role]=j.color},!0)}),F.append(U)}let T=O("button",{type:"button",class:"pv-btn"},"Keep my colors");T.addEventListener("click",()=>{h=null,k()}),F.append(T),p.append(F)}}}if(p){let N=xg($).filter(M=>M.severity==="hard");if(N.length){let M=O("div",{class:"tune-copyright",role:"status"});M.append(O("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let A=O("ul");for(let z of N)A.append(O("li",{},z.message.replace("Jcink's copyright ","")));M.append(A),p.prepend(M)}}if(u){let N=yg($);u.textContent=N.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!N.length}}let C;function R($,S){let M=t.spec().parts[S],A="navigation.none",z=O("div",{class:"tune-part"});if(S==="navigation"&&t.parts.some(F=>F.id===A)){let F=M.part===A,T=O("label",{class:"tune-check"});T.append(sr(F,j=>t.change(U=>{if(j){C=U.parts.navigation;let oe=U.parts.navigation.modifiers.phonebar;U.parts.navigation={part:A,modifiers:oe===void 0?{}:{phonebar:oe}}}else U.parts.navigation=C??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),z.append(T)}let V=t.parts.filter(F=>F.section===S&&F.id!==A);M.part!==A&&K(z,rd[S],$e(V.map(F=>({value:F.id,label:F.name})),M.part,F=>t.change(T=>{let j=t.parts.find(Ne=>Ne.id===F)?.modifiers??{},U=Object.fromEntries(Object.entries(T.parts[S].modifiers).filter(([Ne,nt])=>j[Ne]?.values.includes(nt))),oe=T.parts[S].part;T.parts[S]={part:F,modifiers:U};let J=T.layout?.boxes??{},de=`slot:${oe}/`,he=t.lib.parts[F]?.slots??{},le=[];for(let Ne of Object.keys(J)){let nt=Ne.startsWith(de)?Ne.slice(de.length):null;nt===null||!(nt in he)||(J[Vt(F,nt)]=J[Ne],le.push(Vt(F,nt)))}if(Fi(T),Zp(T,t.lib),le.length&&ji(T,t.lib).length)for(let Ne of le)delete T.layout?.boxes[Ne];T.layout&&Ni(T.layout)&&delete T.layout},!0)));let W=t.parts.find(F=>F.id===M.part);for(let[F,T]of Object.entries(W?.modifiers??{})){let j=M.modifiers[F]??T.default;K(z,T.label,$e(T.values.map(U=>({value:String(U),label:nv[String(U)]??Xa(U)})),String(j),U=>t.change(oe=>{let J=T.values.find(de=>String(de)===U);oe.parts[S].modifiers[F]=J}))).classList.add("tune-sub")}for(let[F,T]of Object.entries(W?.slots??{}))L(z,S,F,T);$.append(z)}function L($,S,N,M,A){pg($,A!==void 0?{section:S,slot:N,id:A}:{section:S,slot:N},{spec:t.spec,dispatch:V=>t.dispatch(V)},fn(t.spec(),t.lib),{label:M.label,...M.facts?{facts:M.facts}:{},shade:Z,shaded:G})}function Z($){t.change(S=>{let N=S.tokens.elements??={};N[$]={...N[$],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function G($){return!!t.spec().tokens.elements?.[$]?.fill?.color}function ue(){let $=t.spec().tokens.themes[t.theme()];return $?[...$g,...Lg].flatMap(S=>$[S]?[{label:Tn[S],hex:$[S]}]:[]):[]}function Le($){let S=t.spec().tokens.toggle??{spot:"corner",look:"icon"},N=(M,A=!1)=>t.change(z=>M(z.tokens.toggle??={spot:"corner",look:"icon"}),A);if(K($,"Toggle sits",$e([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],S.spot,M=>N(A=>A.spot=M))).classList.add("tune-sub"),K($,"Toggle shows",$e([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],S.look,M=>N(A=>A.look=M,!0))).classList.add("tune-sub"),S.look==="custom"){let M="An emoji, a word up to 12 letters, or an image address that starts with https://",A=O("p",{class:"tune-note"},M);for(let[z,V]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let W=O("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:z==="light"?"\u{1F319}":"\u2600\uFE0F"});W.value=S.custom?.[z]??"",W.addEventListener("change",()=>{let F=W.value.trim();if(F&&!ep(F)){A.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}A.textContent=M,N(T=>{T.custom??={},F?T.custom[z]=F:delete T.custom[z]})}),K($,V,W).classList.add("tune-sub")}$.append(A)}$.append(O("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function ve($,S){if(c.matches)return;let N=f($,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let M of S)R(N,M)}function _($,S,N){let M=t.spec().tokens.typography,A=f($,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",N);for(let z of S)K(A,zd[z],m(M.spotFonts?.[z],"Keep the skin's font",V=>t.change(W=>{let F=W.tokens.typography,T={...F.spotFonts??{}};V?T[z]=V:delete T[z],Object.keys(T).length?F.spotFonts=T:delete F.spotFonts})))}function B($,S){let N=t.spec().tokens.shape,M=f($,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let A of S){M.append(O("p",{class:"tune-sub-head"},Fd[A]));let z=N.corners?.[A]??{},V=O("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let W of wi){let F=K(M,Bd[W],et(0,Dd,1,z[W]??N.radiusPx,T=>`${T}px`,T=>t.change(j=>{let U=j.tokens.shape.corners??={};(U[A]??={})[W]=T})));F.classList.add("tune-corner"),z[W]===void 0&&F.classList.add("tune-unset"),F.querySelector(".tune-slider").addEventListener("input",()=>{F.classList.remove("tune-unset"),V.disabled=!1})}V.disabled=!N.corners?.[A],V.addEventListener("click",()=>t.change(W=>{let F=W.tokens.shape.corners;F&&(delete F[A],Object.keys(F).length||delete W.tokens.shape.corners)},!0)),M.append(V)}}function X($,S,N){let M=t.spec(),A=f($,S==="small"?"Small pictures":Zd[S],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,N),z=M.tokens.avatars?.[S]??{},V=(T,j)=>t.change(U=>{let oe=U.tokens.avatars??={},J=oe[S]??={};j?J[T]=j:delete J[T],Object.keys(J).length||delete oe[S],Object.keys(oe).length||delete U.tokens.avatars},!0),W=T=>[{value:"",label:"The layout's own"},...Object.entries(T).map(([j,U])=>({value:j,label:U}))];K(A,"Shape",$e(W(Gd),z.shape??"",T=>V("shape",T))),K(A,"Frame",$e(W(Xd),z.frame??"",T=>V("frame",T))),K(A,"Frame color",$e(W(qd),z.frameColor??"",T=>V("frameColor",T))),K(A,"Keep in view",$e(W(Kd),z.focus??"",T=>V("focus",T)));let F=O("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");F.disabled=!M.tokens.avatars?.[S],F.addEventListener("click",()=>t.change(T=>{T.tokens.avatars&&(delete T.tokens.avatars[S],Object.keys(T.tokens.avatars).length||delete T.tokens.avatars)},!0)),A.append(F)}function ee($,S){let N=t.spec(),M=dp[S];if(!M.parts.includes(N.parts[M.section].part))return;let A=f($,lp[S],S==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),z=N.tokens.covers?.[S],V=N.tokens.themes[N.tokens.themes.light?"light":"dark"],W=S==="header"?pp:[...ap],F=(T,j=!1)=>t.change(U=>T(U.tokens.covers[S]),j);if(K(A,"Fill",$e([{value:"",label:"The layout's own"},...W.map(T=>({value:T,label:cp[T]}))],z?.fill??"",T=>t.change(j=>{let U=j.tokens.covers??={};if(!T)delete U[S];else{let oe=U[S]??{fill:T};oe.fill=T,T==="color"&&(oe.color??=V.accent),T==="gradient"&&(oe.gradient??={from:V.accent,to:V.background,angle:180,shape:"linear",stops:[{color:V.accent,at:0},{color:V.background,at:100}]}),U[S]=oe}Object.keys(U).length||delete j.tokens.covers},!0))),!!z){if(z.fill==="image"){let T=O("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});T.value=z.image??"";let j="Upload it to your board's File Manager, then paste its address.",U=O("p",{class:"tune-note"},j);T.addEventListener("change",()=>{let oe=T.value.trim();if(oe&&!/^https:\/\/[^\s"'<>()]+$/.test(oe))return void(U.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");U.textContent=j,F(J=>{oe?J.image=oe:delete J.image},!0)}),K(A,"Picture address",T),A.append(U)}if(z.fill==="field"&&A.append(O("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),z.fill==="group"&&A.append(O("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),z.fill==="color"&&K(A,"Color",ms({label:"Cover color",value:z.color??V.accent,palette:ue,onInput:T=>F(j=>j.color=T)})),z.fill==="gradient"&&z.gradient&&hi(A,z.gradient,(T,j)=>F(U=>T(U.gradient),j),ue),z.fill==="blur"||z.fill==="field"||z.fill==="image"){let T=z.blur??(z.fill==="image"?0:24);K(A,"Blur",et(0,40,1,T,j=>j?`${j}px`:"Sharp",j=>F(U=>U.blur=j)))}}}let Y={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Q($,S,N,M="Ornaments"){let A=t.spec().tokens.ornament,z=f($,M,"");if(A.family==="none"){z.append(O("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let V=A.places??Js(A),W=T=>t.change(j=>{let U=structuredClone(j.tokens.ornament.places??Js(j.tokens.ornament));T(U),j.tokens.ornament.places=U}),F=(T,j,U)=>{let oe=O("label",{class:"tune-check"});oe.append(sr(j,U),document.createTextNode(T)),z.append(oe)};for(let T of S)F(Y[T],V[T],j=>W(U=>U[T]=j));for(let T of N)F(`Corners on ${tv[T].toLowerCase()}`,V.corners.includes(T),j=>W(U=>{U.corners=j?[...new Set([...U.corners,T])]:U.corners.filter(oe=>oe!==T)}))}function We($){let S=t.spec(),N=t.theme(),M=f($,"Board name","Your own words."),A=O("input",{type:"text",maxlength:"80"});A.value=S.board.name,A.addEventListener("input",()=>t.change(P=>P.board.name=A.value.trim()||"Your Board")),K(M,"Name",A);let z=O("input",{type:"text",maxlength:"160"});z.value=S.board.tagline,z.addEventListener("input",()=>t.change(P=>P.board.tagline=z.value.trim())),K(M,"Tagline",z);let V=f($,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),W=S.tokens.themes,F=W.light&&W.dark?"both":W.light?"light":"dark";K(V,"This skin has",$e([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],F,P=>t.change(H=>{let ne=H.tokens.themes;for(let re of["light","dark"]){let Re=re==="light"?"dark":"light",at=P==="both"||P===re;at&&!ne[re]&&(ne[re]=n[re]??Cg(ne[Re],re)),!at&&ne[re]&&(n[re]=ne[re],delete ne[re])}ne[ne.defaultTheme]||(ne.defaultTheme=ne.light?"light":"dark")},!0))),F==="both"&&(K(V,"First theme",$e([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],W.defaultTheme,P=>t.change(H=>H.tokens.themes.defaultTheme=P))),Le(V)),V.append(O("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let T=S.tokens.themes.extra??[],j=t.extra?.()??null,U=f($,"Extra themes",`Up to ${bl} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(T.forEach((P,H)=>{let ne=O("input",{type:"text",maxlength:String(Qd),"aria-label":`Name of extra theme ${H+1}`});ne.value=P.name,ne.addEventListener("change",()=>{let Me=ne.value.replace(/[<>]/g,"").trim();Me&&Me!==P.name&&t.change(me=>me.tokens.themes.extra[H].name=Me,!0)}),K(U,`Theme ${H+1} name`,ne),K(U,"Built on",$e([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],P.base,Me=>t.change(me=>me.tokens.themes.extra[H].base=Me,!0)));let re=O("div",{class:"tune-row tune-add"}),Re=O("button",{type:"button",class:"pv-btn"},j===H+1?"On screen":"View this theme");Re.setAttribute("aria-pressed",String(j===H+1)),Re.addEventListener("click",()=>t.viewExtra?.(j===H+1?null:H+1));let at=O("button",{type:"button",class:"pv-btn"},"Remove");at.addEventListener("click",()=>{j&&t.viewExtra?.(null),t.change(Me=>{Me.tokens.themes.extra.splice(H,1),Me.tokens.themes.extra.length||delete Me.tokens.themes.extra},!0)}),re.append(Re,at),U.append(re)}),T.length<bl){let P=O("button",{type:"button",class:"pv-btn"},"Add a theme");P.addEventListener("click",()=>{let ne=T.length+1;t.change(re=>{let Re=re.tokens.themes,at=Re[N]?N:Re.defaultTheme;(Re.extra??=[]).push({name:`Theme ${ne+2}`,base:at,colors:JSON.parse(JSON.stringify(Re[at]))})},!0),t.viewExtra?.(ne)});let H=O("div",{class:"tune-row tune-add"});H.append(P),U.append(H)}F!=="both"&&T.length&&Le(U);let oe=j?T[j-1]:void 0,J=P=>oe?P.tokens.themes.extra[j-1].colors:P.tokens.themes[N],de=f($,`Colors (${oe?oe.name:N} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),he=J(S),le=O("div",{class:"tune-colors"});for(let P of[...$g,...Lg.filter(H=>he[H])]){let H=Qw[P],ne=ms({label:Tn[P],value:he[P],onInput:re=>t.change(Re=>J(Re)[P]=re),onOpen:()=>t.showColor?.(J(t.spec())[P],ev[P]??"fill"),palette:ue,against:()=>{let re=H&&J(t.spec())[H];return re?{label:Tn[H].toLowerCase(),hex:re}:void 0}});K(le,Tn[P],ne)}de.append(le),p=O("div",{class:"tune-warnings","aria-live":"polite"}),de.append(p);let Ne={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},nt={};try{let P=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of P.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(nt[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let gt=f($,`Member group colors (${N} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[P,H]of Object.entries(S.tokens.groupColors).sort((ne,re)=>Number(ne[0])-Number(re[0]))){let ne=ms({label:`Group ${P}`,value:typeof H=="string"?H:H[N],onInput:Me=>t.change(me=>{let He=me.tokens.groupColors[P],Fe=typeof He=="string"?{light:He,dark:He}:{...He};Fe[N]=Me,me.tokens.groupColors[P]=Fe}),onOpen:()=>{let Me=t.spec().tokens.groupColors[P];Me&&t.showColor?.(typeof Me=="string"?Me:Me[N],"text")},palette:ue,against:()=>({label:"panels",hex:t.spec().tokens.themes[N].surface})}),re=nt[P]||Ne[P],Re=K(gt,re?`Group ${P} (${re})`:`Group ${P}`,ne),at=O("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${P}`},"Remove");at.addEventListener("click",()=>t.change(Me=>delete Me.tokens.groupColors[P],!0)),Re.classList.add("tune-gc"),Re.append(at)}let dr=O("div",{class:"tune-row tune-add"}),pr=O("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),ur=O("button",{type:"button",class:"pv-btn"},"Add a group");ur.addEventListener("click",()=>{let P=String(Math.trunc(Number(pr.value)));if(!/^[1-9]\d{0,2}$/.test(P)||P in S.tokens.groupColors)return;let H=S.tokens.themes[N].link;t.change(ne=>ne.tokens.groupColors[P]=H,!0)}),dr.append(pr,ur),gt.append(dr);let hr=Object.keys(nt).filter(P=>!(P in S.tokens.groupColors));if(hr.length){let P=O("div",{class:"tune-row tune-add"});P.append(O("span",{class:"tune-note"},"From your brief:"));for(let H of hr){let ne=O("button",{type:"button",class:"pv-btn"},nt[H]?`Add ${nt[H]} (${H})`:`Add group ${H}`);ne.addEventListener("click",()=>t.change(re=>re.tokens.groupColors[H]=S.tokens.themes[N].link,!0)),P.append(ne)}gt.append(P)}let St=f($,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${N} theme.`),Fo=us(S);if(K(St,"Behind the page",$e([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],Fo,P=>t.change(H=>{let ne=H.tokens.backdrop??={kind:"plain"};if(ne.kind=P,P==="gradient"&&!ne.gradient){let re=Re=>{let at=H.tokens.themes[Re]??H.tokens.themes[Re==="light"?"dark":"light"];return{from:at.background,to:at.surfaceAlt,angle:180,shape:"linear"}};ne.gradient={light:re("light"),dark:re("dark")}}},!0))),Fo==="photo"||Fo==="plain"&&S.tokens.backdrop?.kind!=="plain"){let P=O("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});P.value=S.images.background?.startsWith("blob:")?"":S.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",ne=O("p",{class:"tune-note"},H);P.addEventListener("change",()=>{let Me=P.value.trim();if(Me&&!/^https:\/\/[^\s"'<>()]+$/.test(Me)){ne.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}ne.textContent=H,t.change(me=>{Me?me.images.background=Me:delete me.images.background,me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)}),K(St,"Background photo",P),St.append(ne);let re=O("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});re.addEventListener("change",()=>{let Me=re.files?.[0];Me&&t.change(me=>{me.images.background?.startsWith("blob:")&&URL.revokeObjectURL(me.images.background),me.images.background=URL.createObjectURL(Me),me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)});let Re=O("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Re.append(re);let at=O("div",{class:"tune-row"});if(at.append(Re),St.append(at),S.images.background?.startsWith("blob:")&&St.append(O("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),S.images.background){let Me=S.tokens.backgroundDim[N];K(St,"Photo brightness",et(.1,1.5,.05,Me.brightness,Fe=>`${Math.round(Fe*100)}%`,Fe=>t.change(lt=>lt.tokens.backgroundDim[N].brightness=Fe))),K(St,"Photo color",et(0,2,.05,Me.saturation,Fe=>Fe===0?"Gray":`${Math.round(Fe*100)}%`,Fe=>t.change(lt=>lt.tokens.backgroundDim[N].saturation=Fe)));let me=S.tokens.backdrop?.overlay?.[N],He=S.tokens.themes[N];if(K(St,`Over the photo (${N} theme)`,$e([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],me?me.gradient?"gradient":"color":"none",Fe=>t.change(lt=>{let Pt=lt.tokens.backdrop??={kind:"photo"},pn=Pt.overlay??={};if(Fe==="none")delete pn[N];else{let cl=pn[N]??{color:He.background,strength:.4};Fe==="gradient"?cl.gradient??={from:He.background,to:He.text,angle:180,shape:"linear",stops:[{color:He.background,at:0},{color:He.text,at:100}]}:delete cl.gradient,pn[N]=cl}Object.keys(pn).length||delete Pt.overlay},!0))),me){let Fe=(lt,Pt=!1)=>t.change(pn=>lt(pn.tokens.backdrop.overlay[N]),Pt);me.gradient?hi(St,me.gradient,(lt,Pt)=>Fe(pn=>lt(pn.gradient),Pt),ue):K(St,"Overlay color",ms({label:"Overlay color",value:me.color,palette:ue,onInput:lt=>Fe(Pt=>Pt.color=lt)})),K(St,"How strongly it covers the photo",et(0,1,.05,me.strength,lt=>`${Math.round(lt*100)}%`,lt=>Fe(Pt=>Pt.strength=lt)))}}}Fo==="gradient"&&hi(St,S.tokens.backdrop.gradient[N],(P,H)=>t.change(ne=>P(ne.tokens.backdrop.gradient[N]),H),ue);let xs=S.tokens.panelOpacity[N];K(St,"Cards",et(0,1,.05,xs.card,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[N].card=P))),K(St,"Large panels",et(0,1,.05,xs.panel,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[N].panel=P))),St.append(O("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let I=S.tokens.typography,D=f($,"Fonts and sizes","Each area can also give single spots a font of their own.");K(D,"Headings",m(I.headingFont,!1,P=>t.change(H=>H.tokens.typography.headingFont=P))),K(D,"Body text",m(I.bodyFont,!1,P=>t.change(H=>H.tokens.typography.bodyFont=P))),K(D,"Labels and buttons",m(I.labelFont,!0,P=>t.change(H=>{P?H.tokens.typography.labelFont=P:delete H.tokens.typography.labelFont}))),K(D,"Text size",et(13,20,.5,I.baseSizePx,P=>`${P}px`,P=>t.change(H=>H.tokens.typography.baseSizePx=P))),K(D,"Step between sizes",et(1.1,1.4,.01,I.scaleRatio,P=>P.toFixed(2),P=>t.change(H=>H.tokens.typography.scaleRatio=P))),K(D,"Text size button",sr(S.tokens.extras.fontSizeToggle,P=>t.change(H=>H.tokens.extras.fontSizeToggle=P))),D.append(O("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),K(D,"Jcink copyright notice",$e(Vd.map(P=>({value:P,label:Wd[P]})),I.copyrightSize??"jcink",P=>t.change(H=>{P==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=P}))),u=O("p",{class:"tune-warn-head",role:"status"}),D.append(u);let te=S.tokens.shape,se=f($,"Shape and spacing","Each area can also shape the corners of its own boxes.");K(se,"Corner roundness",et(0,32,1,te.radiusPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.radiusPx=P))),K(se,"Border width",et(0,4,.5,te.borderWidthPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.borderWidthPx=P))),K(se,"Shadows",$e(["none","soft","strong"].map(P=>({value:P,label:Xa(P)})),te.shadow,P=>t.change(H=>H.tokens.shape.shadow=P))),K(se,"Spacing",$e([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],te.density,P=>t.change(H=>H.tokens.shape.density=P))),K(se,"Page width",$e(Hd.map(P=>({value:P,label:jd[P]})),te.pageWidth??"boxed",P=>t.change(H=>{P==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=P})));let ae=S.tokens.ornament,Ve=f($,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(K(Ve,"Style",$e(Ma.map(P=>({value:P,label:P==="deco"?"Art Deco":Xa(P)})),ae.family,P=>t.change(H=>{H.tokens.ornament.family=P,P!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),ae.family!=="none"){K(Ve,"Detail",et(0,1,.05,ae.ornate??.5,ne=>ne<.34?"Plain":ne<.67?"Medium":"Ornate",ne=>t.change(re=>re.tokens.ornament.ornate=ne)));let P=O("button",{type:"button",class:"pv-btn"},"Try another design");P.addEventListener("click",()=>t.change(ne=>ne.tokens.ornament.seed=(ne.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=O("div",{class:"tune-row"});H.append(P),Ve.append(H)}Q($,["headings","marks"],[],"Ornaments on every heading"),Pe($),Ue($)}function Pe($){let S=Object.entries(t.fieldRoles?.()??{}).filter(([F])=>!F.startsWith("field_"));if(!S.length)return;let N=t.spec(),M=fg(),A=f($,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),z=(F,T)=>t.change(j=>{T?j.fields[F]=T:delete j.fields[F]},!0);if(M.length){let F=O("button",{type:"button",class:"pv-btn"},"Match my fields by name"),T=O("p",{class:"tune-note",role:"status"});F.addEventListener("click",()=>{let U=mg(Object.fromEntries(S),M);t.change(oe=>{for(let[J]of S)delete oe.fields[J];Object.assign(oe.fields,U)},!0),T.textContent=`Matched ${Object.keys(U).length} of ${S.length} spots. Check each one below.`});let j=O("div",{class:"tune-row"});j.append(F),A.append(j,T)}else{let F=O("p",{class:"tune-note"}),T=O("a",{href:"/skin-builder/brief/"},"your brief");F.append("List your board's fields in ",T," to pick them by name. Or type each field's number from your Admin CP."),A.append(F)}for(let[F,T]of S){let j=N.fields[F],U;if(M.length){let J=[{value:"",label:"Not on my board"},...M.map(de=>({value:String(de.id),label:de.name?`Field ${de.id}: ${de.name}`:`Field ${de.id}`}))];j&&!M.some(de=>de.id===j)&&J.push({value:String(j),label:`Field ${j}`}),U=$e(J,j?String(j):"",de=>z(F,de?Number(de):null))}else{let J=O("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});J.value=j?String(j):"",J.addEventListener("change",()=>{let de=Math.trunc(Number(J.value));z(F,J.value.trim()&&de>=1&&de<=999?de:null)}),U=J}let oe=K(A,Va(T.label),U);T.label!==Va(T.label)&&(oe.title=T.label)}let V=O("button",{type:"button",class:"pv-btn"},"Download field sheet");V.addEventListener("click",()=>{let F=t.spec(),T=bg(F.skinName,gg(t.fieldRoles?.()??{},F.fields)),j=O("a",{href:URL.createObjectURL(new Blob([T],{type:"text/html"})),download:`${F.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(j.href),1e3)});let W=O("div",{class:"tune-row"});W.append(V),A.append(W)}function Ue($){let S=t.spec().tokens.buttons??{},N=f($,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),M=(A,z,V=!1)=>t.change(W=>{let F=W.tokens.buttons??={},T=F[A]??{show:"words"};z(T),T.show==="words"&&!T.words&&!T.emoji?delete F[A]:F[A]=T,Object.keys(F).length||delete W.tokens.buttons},V);for(let[A,z]of[["large","Topic and forum buttons"],["small","Post buttons"]]){N.append(O("p",{class:"tune-subhead"},z));for(let V of vi.filter(W=>Do[W].size===A)){let W=S[V],F=Do[V].label;K(N,F,$e(Object.keys(wl).map(j=>({value:j,label:wl[j]})),W?.show??"words",j=>M(V,U=>U.show=j,!0)));let T=W?.show??"words";if(T!=="emoji"){let j=O("input",{type:"text",maxlength:String(tp),placeholder:F});j.value=W?.words??"",j.addEventListener("change",()=>{let U=j.value.trim().replace(/[<>]/g,"");j.value=U,M(V,oe=>{U&&U!==F?oe.words=U:delete oe.words})}),K(N,"Words",j).classList.add("tune-sub")}if(T!=="words"){let j=O("p",{class:"tune-note"}),U=O("input",{type:"text",maxlength:"12",spellcheck:"false"});U.value=W?.emoji??"",U.addEventListener("change",()=>{let J=U.value.trim();if(J&&!yi(J)){j.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}j.textContent=J?"":"Add an emoji. Until then the button shows its words.",M(V,de=>{J?de.emoji=J:delete de.emoji})}),W?.emoji||(j.textContent="Add an emoji. Until then the button shows its words.");let oe=K(N,"Emoji",U);oe.classList.add("tune-sub"),j.id=`${U.id}-note`,U.setAttribute("aria-describedby",j.id),oe.after(j)}}}}function ie($){let S=t.spec().tokens.menuIcons,N=f($,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(K(N,"Menu links show",$e([{value:"",label:"Words only (the layout's own)"},...Object.entries(Yd).map(([A,z])=>({value:A,label:z}))],S?.show??"",A=>t.change(z=>{A?z.tokens.menuIcons={...z.tokens.menuIcons??{tile:"none"},show:A}:delete z.tokens.menuIcons},!0))),!S)return;K(N,"Tile",$e(Object.entries(Jd).map(([A,z])=>({value:A,label:z})),S.tile,A=>t.change(z=>z.tokens.menuIcons.tile=A)));let M=S.size??(S.show==="icons"?20:16);K(N,"Icon size",et(gl[0],gl[1],1,M,A=>`${A} px`,A=>t.change(z=>z.tokens.menuIcons.size=A)))}function be($){ve($,["header","navigation"]),_($,["board","nav"]),ie($),B($,["header","navigation"]),ee($,"header"),Q($,["header"],[])}function pt($){let S=t.spec().tokens.forumImages;ve($,["index","boardStats"]),_($,["category","forum"],"forum titles on the Topic list too");let N=f($,"Forum images","Admins paste an image into each forum's description.");K(N,"Style",$e([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],S.style,A=>t.change(z=>z.tokens.forumImages.style=A))),K(N,"Shape",$e([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],S.shape,A=>t.change(z=>z.tokens.forumImages.shape=A))),!!t.parts.find(A=>A.id===t.spec().parts.index.part)?.slots?.row?.grid?N.append(O("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):K(N,"Where it sits",$e([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],S.place??"auto",A=>t.change(z=>z.tokens.forumImages.place=A))),K(N,"Keep in view",$e(["top","center","bottom"].map(A=>({value:A,label:Xa(A)})),S.focus,A=>t.change(z=>z.tokens.forumImages.focus=A))),B($,["category","forum","stats"]),X($,"small","Header and menu, Topic list, Posts"),Q($,[],["forums","stats"])}function Yt($){ve($,["topicList"]),_($,["topic"]),B($,["topic"]),Q($,[],["topics"])}function lr($){ve($,["postRow"]),_($,["postname","posttext"]),B($,["post","miniprofile"]),X($,"post"),ee($,"post"),Q($,["posts"],["posts"])}function v0($){ve($,["profile"]),_($,["profilename"]),B($,["profile"]),X($,"profile"),ee($,"profile"),Q($,[],["profile"])}function y0($){ve($,["memberList"]),_($,["membername"]),B($,["member"]),X($,"member"),Q($,[],["members"])}let al={skin:We,header:be,index:pt,topics:Yt,posts:lr,profile:v0,members:y0};function ys(){let $=e.scrollTop,S=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let N=()=>{e.scrollTop=$,Math.abs(window.scrollY-S)>1&&window.scrollTo(window.scrollX,S)};requestAnimationFrame(()=>{N(),requestAnimationFrame(()=>{N(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let M=O("div",{class:"tune-head"});M.append(O("h2",{},"Fine-tune")),e.append(M),e.append(k0());let A=t.picked?.();if(A&&A.address!==r){r=A.address;let z=(A.piece??A.address).split(/[.@/]/)[0],V=Eg[z];V&&V!==s&&(s=V,i.add(V))}if(A||(r=""),A&&b(e,A),c.matches&&e.append(O("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),l.matches){let z=Ye("wa-tab-group",{class:"tune-tabs",active:s,"aria-label":"Areas of the skin"}),V=O("div");for(let[W,F]of Object.entries(bs)){z.append(Ye("wa-tab",{slot:"nav",panel:W},F));let T=Ye("wa-tab-panel",{name:W});W===s&&(V=O("div",{class:"tune-area",id:"tune-area","data-area":W}),T.append(V)),z.append(T)}z.addEventListener("wa-tab-show",W=>{let F=W.detail?.name;!F||F===s||!(F in bs)||(s=F,ll(F),setTimeout(()=>{ys(),e.querySelector(`wa-tab[panel="${F}"]`)?.focus()}))}),e.append(z),al[s](V),a.add(s)}else for(let[z,V]of Object.entries(bs)){let W=ui("tune-area-fold",V,i.has(z),j=>{j?(i.add(z),ll(z)):i.delete(z)});W.setAttribute("appearance","outlined");let F=O("div",{class:"tune-area","data-area":z});W.append(F),e.append(W);let T=s;s=z,al[z](F),a.add(z),s=T}k()}let cr=[],mo="",x0={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Ld($){for(let S=$.previousElementSibling;S;S=S.previousElementSibling)if(S.classList.contains("tune-sub-head"))return`${S.textContent}: ${$.dataset.find}`.trim();return($.dataset.find??"").trim()}function Ad(){let $={open:new Set(o),area:s,warnBox:p,floorBox:u},S=[];for(let N of Object.keys(bs)){let M=O("div");s=N;try{al[N](M)}catch{continue}for(let A of M.querySelectorAll("wa-details.tune-group")){let z=A.getAttribute("summary")??"";S.push({area:N,group:z,label:""});for(let V of A.querySelectorAll(".tune-row[data-find]")){let W=Ld(V);W&&!S.some(F=>F.area===N&&F.group===z&&F.label===W)&&S.push({area:N,group:z,label:W})}}}o.clear();for(let N of $.open)o.add(N);s=$.area,p=$.warnBox,u=$.floorBox,cr=S}function Md($){let S=$.toLowerCase().split(/\s+/).filter(Boolean).map(M=>x0[M]??M);if(!S.length)return[];let N=cr.map(M=>{let A=`${M.label} ${M.group} ${bs[M.area]}`.toLowerCase();if(!S.every(V=>A.includes(V)))return null;let z=(M.label||M.group).toLowerCase();return{f:M,score:S.every(V=>z.includes(V))?M.label?1:0:2}}).filter(M=>!!M);return N.sort((M,A)=>M.score-A.score),N.slice(0,12).map(M=>M.f)}function Td($){s=$.area,i.add($.area),o.add(`${$.area}:${$.group}`),mo="",ll($.area),ys(),setTimeout(()=>{let S=[...e.querySelectorAll(`.tune-area[data-area="${$.area}"] wa-details.tune-group`)].find(M=>M.getAttribute("summary")===$.group);if(!S)return;S.open=!0;let N=$.label&&[...S.querySelectorAll(".tune-row[data-find]")].find(M=>Ld(M)===$.label)||S;N.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),N.classList.add("tune-found"),setTimeout(()=>N.classList.remove("tune-found"),2400),N.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function k0(){let $=O("div",{class:"tune-search",role:"search"}),S=O("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});S.value=mo;let N=O("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),M=()=>{if(N.textContent="",!mo.trim())return;let A=Md(mo);if(!A.length){N.append(O("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let z of A){let V=O("button",{type:"button",class:"tune-search-hit"});V.append(O("span",{class:"tune-search-name"},z.label||z.group),O("span",{class:"tune-search-where"},z.label?`${bs[z.area]} \u203A ${z.group}`:bs[z.area])),V.addEventListener("click",()=>Td(z)),V.addEventListener("keydown",W=>{let F=[...N.querySelectorAll(".tune-search-hit")],T=F.indexOf(V);if(W.key==="ArrowDown")(F[T+1]??F[0])?.focus();else if(W.key==="ArrowUp")(T===0?S:F[T-1])?.focus();else if(W.key==="Escape")S.focus();else return;W.preventDefault()}),N.append(V)}};return S.addEventListener("focus",()=>{cr=[],setTimeout(()=>{cr.length||Ad(),M()})}),S.addEventListener("input",()=>{mo=S.value,cr.length||Ad(),M()}),S.addEventListener("keydown",A=>{if(A.key==="Enter"){let z=Md(mo)[0];z&&Td(z),A.preventDefault()}else A.key==="ArrowDown"?(N.querySelector(".tune-search-hit")?.focus(),A.preventDefault()):A.key==="Escape"&&mo&&(mo="",S.value="",M(),A.preventDefault())}),$.append(S,N),$}function ll($){let S=Jw[$];S&&t.showPage?.(S)}return{refresh:k,redraw:ys}}var sv="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",rv=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(sv)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,iv=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function Tg(e,t,n){let o=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${iv(n)}<\/script>`;return e.replace("</head>",()=>`${rv}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${o}</body>`)}var ws=e=>!!e&&typeof e=="object"&&!Array.isArray(e),ad={light:"#000000",dark:"#000000"},av={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:ad,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:ad,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:ad,strength:.25,inset:!0}]},lv={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function cv(e){let t={};for(let[n,o]of Object.entries(e))switch(n){case"background":e.gradient||(t.fill?t.fill.color=o:t.fill={color:o});break;case"gradient":t.fill={...ws(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:o}]};break;case"padX":t.padding={...ws(t.padding)?t.padding:{},l:o,r:o};break;case"padY":t.padding={...ws(t.padding)?t.padding:{},t:o,b:o};break;case"border":{if(!ws(o))break;let{sides:s,...r}=o;t.borders={[lv[String(s)]??"all"]:r};break}case"radius":t.corners={all:o};break;case"width":t.box={w:{px:o}};break;case"shadow":t.shadows=structuredClone(av[String(o)]??[]);break;default:t[n]=o}return t}function Og(e){let t=ws(e.tokens)?e.tokens:void 0;!t||!ws(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([n,o])=>[n,ws(o)?cv(o):o])))}var mi=2,dv=3;var _g=5,dn={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},vs=class extends Error{},Ke=e=>!!e&&typeof e=="object"&&!Array.isArray(e),pv=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Rg=e=>vn.includes(e),Fg=e=>xn.includes(e)?e:void 0;function Bg(e,t){if(!Ke(e))throw new vs("This is not a saved skin.");let n=e.specVersion??1;if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)throw typeof n=="number"&&n>_g?new vs(`This skin was saved by a newer MuseWith (version ${n}). Reload the page and try again.`):new vs(`Unknown skin version: ${String(n)}`);let o=structuredClone(e),s=new Set,r=d=>(n!==4&&n!==5&&Og(d),d.specVersion=_g,{spec:d,notes:[...s]});if(n===3||n===4||n===5){if(hv(o,t)){let d=Ke(o.layout)?o.layout:null,u=d?.canvases;d&&delete d.canvases,uv(o),Ng(o,t,s),ld(o),u!==void 0&&Ke(o.layout)&&(o.layout.canvases=u)}return Fi(o),r(o)}if(n===2)return Ng(o,t,s),ld(o),r(Ig(o));let i=Ke(o.parts)?o.parts:{},a={},l=t.migrations.filter(d=>d.version<=mi);for(let d of Je){let u=i[d];if(!Ke(u))continue;let h=t.parts[u.part];for(let f of l)mv(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},h,s);a[d]=fv(u,h,s)}for(let d of Pg(a,t).values()){let u=0;for(let h of d){let f=a[h.section]?.slots?.[h.slot];if(f)for(let m of[...f.pieces,...f.held??[]])je(m.entry)||(m.id=`c${++u}`)}}for(let d of l){for(let u of Je){let h=a[u];if(h){for(let[f,m]of Object.entries(d.retired[h.part]??{}))if(f in h.modifiers){if(h.modifiers[f]===!1){let g=t.parts[h.part];for(let[w,y]of Object.entries(g?.slots??{})){let b=h.slots?.[w]??Dn(y);if(!b.pieces.some(k=>k.id===m)&&!b.held?.some(k=>k.id===m))continue;let v={...b,pieces:b.pieces.filter(k=>k.id!==m)};b.held&&(v.held=b.held.filter(k=>k.id!==m)),cd(h,w,y,v)}s.add(dn.retired)}delete h.modifiers[f]}}}Dg(o,d.addressRenames)}for(let d of Pg(a,t).values()){let u=new Map;for(let f of d)for(let m of f.def.default)u.set(m,(u.get(m)??0)+1);let h=new Map;for(let f of d){let m=a[f.section],g=v=>{if(!je(v.entry))return!0;let k=(h.get(v.id)??0)+1;return h.set(v.id,k),k<=Math.max(1,u.get(v.id)??0)?!0:(s.add(dn.dropped),!1)},w=f.arrangement,y=w.pieces.filter(g),b=w.held?.filter(g);(y.length!==w.pieces.length||b?.length!==w.held?.length)&&cd(m,f.slot,f.def,{...w,pieces:y,...b?{held:b}:{}})}}for(let d of Je)a[d]&&(i[d]=a[d]);let c=o.moves;if(Ke(c))for(let d of Object.values(c))Ke(d)&&Array.isArray(d.order)&&s.add(dn.order),Ke(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&s.add(dn.elementNudges);delete o.moves;let p=o.tokens;if(Ke(p)&&"positions"in p){let d=p.positions;Ke(d)&&Object.keys(d).length&&s.add(dn.positions),delete p.positions}return o.specVersion=mi,o.libraryVersion=t.version,ld(o),r(Ig(o))}function Pg(e,t){let n=new Map;for(let o of Je){let s=e[o],r=s&&t.parts[s.part];if(!(!s||!r))for(let[i,a]of Object.entries(r.slots)){let l=a.template==="wrapper"&&(o==="header"||o==="navigation")?"wrapper":`${o}:${a.template}`,c=n.get(l)??[];c.push({section:o,slot:i,def:a,arrangement:s.slots?.[i]??Dn(a)}),n.set(l,c)}}return n}function ld(e){let t=Ke(e.parts)?e.parts:{},n=Ke(e.layout)&&Ke(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t))if(Ke(s)){for(let[r,i]of Object.entries(s.slots??{})){let a=i.held??[],l=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=a.map(({cell:u,...h})=>{let f={...h,hidden:!0};return i.grid&&l<Ze&&(f.cell={c:1,w:i.grid.cols,r:++l,h:1}),f}),{held:p,...d}=i;n[Vt(s.part,r)]={...d,pieces:[...i.pieces,...c]}}delete s.slots}let o=Ke(e.layout)?e.layout.page:void 0;Object.keys(n).length||o?e.layout={boxes:n,...o?{page:o}:{}}:delete e.layout,e.specVersion=dv}function uv(e){let t=Ke(e.parts)?e.parts:{},n=Ke(e.layout)&&Ke(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t)){if(!Ke(s))continue;let r=`slot:${s.part}/`;for(let[i,a]of Object.entries(n)){if(!i.startsWith(r))continue;let l=a.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(s.slots??={})[i.slice(r.length)]={...a,pieces:a.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let o=Ke(e.layout)?e.layout.page:void 0;o?e.layout={boxes:{},page:o}:delete e.layout,e.specVersion=mi}function hv(e,t){let n=typeof e.libraryVersion=="number"?e.libraryVersion:mi;return t.migrations.some(o=>o.version>n)}function Ig(e){let{specVersion:t,libraryVersion:n,...o}=e;return{specVersion:t,libraryVersion:n,...o}}function mv(e,t,n,o,s){let r=new Map;for(let[i,a]of Object.entries(t))r.set(a,[...r.get(a)??[],i]);for(let[i,a]of r)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],p=d=>{if(je(d)&&c.includes(d))return s.add(dn.dropped);c.push(d)};for(let d of a)for(let u of e.slots?.[d]??n[d]??[])p(u);if(!e.slots?.[i]){let d=new Set(a.flatMap(u=>n[u]??[]));(o?.slots[i]?.default??[]).forEach((u,h)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,Ft)}for(let c of a)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&s.add(dn.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function fv(e,t,n){let o={part:e.part,modifiers:{...Ke(e.modifiers)?e.modifiers:{}}},s=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let r of s){let i=t?.slots[r];if(!i){(e.slots?.[r]?.length||e.grid?.[r]?.held?.length)&&n.add(dn.dropped);continue}cd(o,r,i,gv(i,e.slots?.[r],e.layout?.[r],e.grid?.[r],e.pieces?.[r],n))}return o}function cd(e,t,n,o){if(pv(o,Dn(n))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=o}function gv(e,t,n,o,s,r){let i=[],a=new Set;(t??e.default).forEach((m,g)=>{let w=ct(m);if(!(e.kinds.includes(w)&&(je(m)?!Rg(w)&&!a.has(w):Rg(w))))return r.add(dn.dropped);je(m)&&a.add(w),i.push({piece:zg({id:je(m)?w:"c0",entry:structuredClone(m)},s),index:g})}),n?.nudge&&Object.values(n.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&r.add(dn.nudges);let c=i.slice(0,Ft),p=(o?.held??[]).map(m=>m.entry).filter(m=>{let g=m!==void 0&&e.kinds.includes(ct(m))&&(!je(m)||!a.has(m));return g?je(m)&&a.add(m):r.add(dn.dropped),g}).map(m=>zg({id:je(m)?m:"c0",entry:structuredClone(m)},s)).slice(0,Math.max(0,Ft-c.length)),d=e.grid??(o?Vo:void 0);if(d){let m={...Os(d)};return o&&(o.cols&&(m.cols=o.cols),o.rows&&(m.rows=o.rows),o.gapX!==void 0&&(m.gapX=o.gapX),o.gapY!==void 0&&(m.gapY=o.gapY),o.rowMin!==void 0&&(m.rowMin=o.rowMin)),{pieces:zi(c.map(w=>w.piece),m.cols,d.place,(w,y)=>o?.cells?.[c[y].index]),grid:m,...p.length?{held:p}:{}}}p.length&&r.add(dn.dropped);let u=bv(c,n);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],f=0;for(let m of u)for(let g=0;g<m.items.length;g+=12){let w=m.items.slice(g,g+12);f+=1;let y=w.length,b=Math.floor(12/y),v=1;w.forEach((k,C)=>{let R=C===y-1?13-v:b,L={c:v,w:R,r:f,h:1},Z=m.align==="between"?C===0?"start":C===y-1?"end":"center":Fg(m.align);Z&&(L.x=Z),h.push({...k,cell:L}),v+=R})}return{pieces:h,grid:Os(Vo)}}function zg(e,t){let n=je(e.entry)?t?.[e.entry]:void 0;return n&&(n.hide?.length||n.labels&&Object.keys(n.labels).length)&&(e.settings=structuredClone(n)),e}function bv(e,t){let n=[],o=0;return e.forEach(({piece:s,index:r},i)=>{let a=t?.row?.[r];for(i>0&&(a===void 0||a>o)&&(o+=1);n.length<=o;)n.push({items:[]});n[o].items.push(s)}),n.forEach((s,r)=>{let i=t?.align?.[String(r)];(i==="between"||Fg(i))&&(s.align=i)}),n.filter(s=>s.items.length)}function Dg(e,t){let n=e.tokens;if(!Ke(n)||!Ke(n.elements)||!Object.keys(t).length)return;let o=n.elements;n.elements=Object.fromEntries(Object.entries(o).map(([s,r])=>[t[s]??s,r]))}function Ng(e,t,n){let o=typeof e.libraryVersion=="number"?e.libraryVersion:mi,s=t.migrations.filter(i=>i.version>o);if(!s.length)return;let r=Ke(e.parts)?e.parts:{};for(let i of s){for(let a of Object.values(r))if(Ke(a)){for(let[l,c]of Object.entries(i.slotRenames[a.part]??{})){let p=a.slots?.[l];if(p)if(delete a.slots[l],a.slots[c]){let d=a.slots[c],u=new Set([...d.pieces,...d.held??[]].map(f=>f.id)),h=[...p.pieces,...p.held??[]].filter(f=>!u.has(f.id)).map(({cell:f,...m})=>m);h.length<p.pieces.length+(p.held?.length??0)&&n.add(dn.dropped),d.grid?d.held=[...d.held??[],...h].slice(0,Ft):d.pieces=[...d.pieces,...h].slice(0,Ft)}else a.slots[c]=p}for(let[l,c]of Object.entries(i.retired[a.part]??{}))if(!(!Ke(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let p of Object.values(a.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete a.modifiers[l]}}Dg(e,i.addressRenames)}e.libraryVersion=t.version}var qa=class{past=[];future=[];lastKey=null;lastAt=0;record(t,n,o=Date.now()){n!==void 0&&n===this.lastKey&&o-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=n??null,this.lastAt=o}undo(t){let n=this.past.pop();return n===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}redo(t){let n=this.future.pop();return n===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var Ka=class{constructor(t,n,o=()=>{}){this.lib=t;this.onChange=o;this.current=structuredClone(n)}lib;onChange;current;history=new qa;spec(){return this.current}dispatch(t){let n=Jc(this.current,t,this.lib);return n.ok&&(this.history.record(this.current),this.current=n.spec,this.onChange(this.current,"edit")),n}amend(t){let n=Jc(this.current,t,this.lib);!n.ok||JSON.stringify(n.spec)===JSON.stringify(this.current)||(this.current=n.spec,this.onChange(this.current,"edit"))}look(t,n){let o=JSON.stringify(this.current);n(this.current),JSON.stringify(this.current)!==o&&(this.history.record(JSON.parse(o),t),this.onChange(this.current,"look"))}load(t,n=!1){n?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var xv=["index","forum","topic","profile","members"],Ya=class extends Error{},_t=()=>{throw new Ya},Ot=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:_t(),At=(e,t,n)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=n?e:_t(),ud=e=>typeof e=="number"&&Number.isFinite(e)?e:_t(),dd=e=>typeof e=="boolean"?e:_t(),Kt=(e,t,n)=>typeof e=="string"&&e.length<=t&&(!n||n.test(e))?e:_t(),bn=(e,t)=>t.includes(e)?e:_t();function hd(e){let t=Ot(e);return{section:bn(t.section,Je),slot:Kt(t.slot,40,/^[\w-]+$/)}}function Io(e){let t=Ot(e),n=Kt(t.id,200);return!Pi.test(n)&&!_s.test(n)&&!kn.test(n)&&!Se(n)&&_t(),{...hd(t),id:n}}function kv(e){let t=Ot(e);return t.piece!==void 0?{piece:Io(t.piece)}:{address:Kt(t.address,200,yl)}}var Ja=Math.max(eo,Bt);function jg(e){let t=Ot(e),n={c:At(t.c,1,Ja),w:At(t.w,1,Ja),r:At(t.r,1,Ze),h:At(t.h,1,Ze)};return t.x!==void 0&&(n.x=bn(t.x,xn)),t.y!==void 0&&(n.y=bn(t.y,xn)),n}function Vg(e){let t=Kt(e,200);return!Pi.test(t)&&!_s.test(t)&&!kn.test(t)&&!Se(t)&&_t(),t}function Wg(e){let t=Ot(e);return(!Array.isArray(t.cells)||t.cells.length>Ft)&&_t(),{rows:At(t.rows,1,Ze),cells:t.cells.map(n=>({id:Vg(Ot(n).id),cell:jg(Ot(n).cell)}))}}function pd(e){let t=Ot(e);return t.kind==="insert"?{kind:"insert",slot:hd(t.slot),index:At(t.index,0,Ft)}:t.kind==="cell"?{kind:"cell",slot:hd(t.slot),cell:jg(t.cell),...t.fine!==void 0?{fine:Wg(t.fine)}:{}}:_t()}function Sv(e){let t=Ot(e);if(t.t==="addBox")return{t:"addBox",region:bn(t.region,un),index:At(t.index,0,fr.length+8)};let n=typeof t.container=="string"&&hl(t.container)?t.container:_t();switch(t.t){case"removeBox":return ul.test(n)?{t:"removeBox",container:n}:_t();case"region":return{t:"region",container:n,region:bn(t.region,un),index:At(t.index,0,fr.length+8)};case"size":{if(t.size===null)return{t:"size",container:n,size:null};let o=Ot(t.size),s={};return o.width!==void 0&&(s.width=o.width==="full"?"full":{px:At(Ot(o.width).px,200,2e3)}),o.align!==void 0&&(s.align=bn(o.align,["start","center","end"])),o.minHeight!==void 0&&(s.minHeight=At(o.minHeight,0,800)),{t:"size",container:n,size:s}}}return _t()}function Cv(e){let t=Ot(e),n={a:Kt(t.a,200,yl),tag:Kt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(n.text=Kt(t.text,200)),t.fg!==void 0&&(n.fg=Kt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&_t(),n.bg=t.bg.map(o=>Kt(o,200))),t.theme!==void 0&&(n.theme=bn(t.theme,["light","dark"])),t.now!==void 0){let o=Ot(t.now);Object.keys(o).length>30&&_t(),n.now=Object.fromEntries(Object.entries(o).map(([s,r])=>[Kt(s,30,/^\w+$/),typeof r=="number"?ud(r):Kt(r,80)]))}return n}function Ug(e){try{let t=Ot(e),n=At(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:n};case"drop":return{t:"drop",gen:n,piece:Io(t.piece),target:pd(t.target)};case"add":return{t:"add",gen:n,target:t.target===null?null:pd(t.target)};case"dropEl":return{t:"dropEl",gen:n,el:Kt(t.el,200,Ii),target:pd(t.target)};case"hideEl":return{t:"hideEl",gen:n,el:Kt(t.el,200,Ii)};case"page":return{t:"page",gen:n,edit:Sv(t.edit)};case"resize":return{t:"resize",gen:n,piece:Io(t.piece),c:At(t.c,1,Ja),r:At(t.r,1,Ze),w:At(t.w,1,Ja),h:At(t.h,1,Ze),...t.fine!==void 0?{fine:Wg(t.fine)}:{}};case"remove":return{t:"remove",gen:n,piece:Io(t.piece)};case"copy":return{t:"copy",gen:n,piece:Io(t.piece)};case"layer":return{t:"layer",gen:n,piece:Io(t.piece),to:bn(t.to,["front","back","forward","backward"])};case"select":{let o=t.ref===null?null:kv(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||o&&!t.chain.length||!o&&t.chain.length)return _t();let s={t:"select",gen:n,ref:o,chain:t.chain.map(Cv)};return t.piece!==void 0&&t.piece!==null&&(s.piece=Io(t.piece)),t.open===!0&&(s.open=!0),s}case"scroll":{let o=Ot(t.anchor);return{t:"scroll",gen:n,anchor:{value:o.value===null?null:Kt(o.value,200),offset:ud(o.offset),top:ud(o.top)}}}case"key":return{t:"key",gen:n,key:Kt(t.key,20),ctrl:dd(t.ctrl),meta:dd(t.meta),shift:dd(t.shift)};case"found":return{t:"found",gen:n,count:At(t.count,0,1e6)};case"lost":return{t:"lost",gen:n,piece:Io(t.piece)};case"go":return{t:"go",gen:n,page:bn(t.page,xv)};case"colWidth":return{t:"colWidth",gen:n,section:bn(t.section,Je),zone:bn(t.zone,["c1","c2","c3"]),cols:At(t.cols,1,48)};case"fit":{let o=Array.isArray(t.sizes)&&t.sizes.length<=$s?t.sizes:_t();return{t:"fit",gen:n,section:bn(t.section,Je),sizes:o.map(s=>({id:Vg(Ot(s).id),h:At(Ot(s).h,1,yr)}))}}default:return null}}catch(t){if(t instanceof Ya)return null;throw t}}var Ev=4e3,Qa=class{constructor(t,n,o,s=()=>{}){this.onMessage=o;this.onShow=s;let r=n.cloneNode(!1);r.id=`${n.id}-b`,n.after(r),this.frames=[n,r],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(r),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,n){this.pending=n;let o=this.frames[1-this.front];o.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(n),Ev)}toFrame(t,n){let o=this.shownFrame(),s=o.getBoundingClientRect(),r=o.offsetWidth?s.width/o.offsetWidth:1;return{x:(t-s.left)/r,y:(n-s.top)/r}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let n=this.frames[this.front];this.front=1-this.front;let o=this.frames[this.front];this.shown=t,this.pending=-1,o.style.visibility="",o.style.pointerEvents="",o.removeAttribute("aria-hidden"),o.removeAttribute("tabindex"),this.hide(n),this.onShow()}receive(t){let n=this.frames.findIndex(s=>s.contentWindow===t.source);if(n<0)return;let o=Ug(t.data);if(o){if(o.t==="ready"){n!==this.front&&o.gen===this.pending&&this.swap(o.gen);return}n===this.front&&o.gen===this.shown&&this.onMessage(o)}}};var $v={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},Lv={link:"Your own link",fact:"Your own fact",text:"Your own words"},Mt=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},el=class{constructor(t,n,o){this.button=t;this.box=n;this.host=o;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;stampFamily="";toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:n}=this;if(n.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;n.replaceChildren();let o=Mt("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(o.addEventListener("click",()=>{this.toggle(!1),t.focus()}),n.append(o),this.host.phone()){n.append(Mt("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=Mt("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),n.append(this.note);let s=this.host.spec(),r=this.host.lib(),i=new Set($v[this.host.page()]),a=[];for(let[l,c]of Wt(s,r)){let p=c.filter(k=>i.has(k.section));if(!p.length)continue;let d=p[0].section,u=Mt("div",{class:"pv-drawer-group"},Mt("h3",{},this.host.componentName(l,d)));for(let k of p)for(let C of Sn(k.arrangement)){let R=this.chip(`\u21A9 ${dt(C)}`,"pv-chip pv-chip-back"),L={section:k.section,slot:k.slot,id:C.id};this.drag(R,()=>({entry:null,kind:ct(C.entry),own:je(C.entry),piece:L})),u.append(R)}let h=new Set(Ps(c).filter(k=>je(k.entry)).map(k=>ct(k.entry))),f=[...new Set(p.flatMap(k=>k.def.kinds))],m=k=>Jt[k]??k,g=k=>p.some(C=>r.scope?.[C.def.blocks[k]??""]?.copyable!==!1),w=f.filter(k=>!vn.includes(k));for(let k of[...w.filter(C=>!h.has(C)),...w.filter(C=>h.has(C)&&g(C))]){let C=this.chip(h.has(k)?`${m(k)} (another)`:m(k),"pv-chip");C.dataset.kind=k;let R=p.map(L=>L.def.blocks[k]).find(L=>L);this.drag(C,()=>({entry:k,kind:k,own:!0,...R?{block:R}:{}})),u.append(C)}let y=p[0].def.template,b=new Map;for(let[,k]of Wt(s,r))for(let C of k)for(let R of C.arrangement.pieces){let L=ct(R.entry),Z=np[L]??mn(C.def,R),G=Z?r.scope?.[Z]:void 0;!Z||!G||!je(R.entry)||f.includes(L)||b.has(L)||!G.copyable||!G.fits.includes(y)||b.set(L,Z)}for(let[k,C]of b){let R=this.chip(m(k),"pv-chip");R.dataset.kind=k,R.dataset.block=C,this.drag(R,()=>({entry:k,kind:k,own:!0,block:C})),u.append(R)}for(let[k,C]of Object.entries(vr)){let R=r.scope?.[C];if(!R||f.includes(k)||!R.fits.includes(y))continue;let L=this.chip(m(k),"pv-chip pv-chip-shape");L.dataset.kind=k,L.dataset.block=C,this.drag(L,()=>({entry:k,kind:k,own:!0,block:C})),u.append(L)}let v=Object.entries(jo).filter(([k,C])=>!f.includes(k)&&r.scope?.[C]?.fits?.includes(y));if(v.length){let k=Mt("select",{class:"pv-stamp-family","aria-label":"Ornament style for new stamps"});for(let[C,R]of[["","Ornaments: the skin's own"],...go.map(L=>[L,`Ornaments: ${xi[L]}`])]){let L=Mt("option",{value:C},R);C===this.stampFamily&&(L.selected=!0),k.append(L)}k.addEventListener("change",()=>this.stampFamily=k.value),u.append(k);for(let[C,R]of v){let L=this.chip(m(C),"pv-chip pv-chip-shape pv-chip-stamp");L.dataset.kind=C,L.dataset.block=R,this.drag(L,()=>({entry:C,kind:C,own:!0,block:R,...this.stampFamily?{settings:{stamp:{family:this.stampFamily}}}:{}})),u.append(L)}}for(let k of vn){if(!f.includes(k))continue;let C=this.made.get(`${l}:${k}`);if(C){let L=this.chip(`${dt({entry:C})}`,"pv-chip pv-chip-own");this.drag(L,()=>({entry:C,kind:k,own:!1})),u.append(L)}let R=Mt("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===k)},`${Lv[k]}\u2026`);R.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===k?null:{key:l,kind:k},this.draw()}),u.append(R),this.form?.key===l&&this.form.kind===k&&u.append(this.ownForm(l,k))}u.children.length>1&&a.push(u)}a.length||n.append(Mt("p",{class:"small"},"Every piece on this page is in place.")),n.append(...a)}tapped(t){let n=this.note;n&&(n.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,n.classList.add("pv-drawer-held"),n.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>n.classList.remove("pv-drawer-held"),2500))}chip(t,n){return Mt("button",{type:"button",class:n},t)}ownForm(t,n){let o=Mt("form",{class:"pv-drawer-form"}),s=Mt("p",{class:"tune-note tune-slot-error",role:"alert"}),r=(a,l)=>{let c=Mt("input",l);return o.append(Mt("label",{class:"tune-row"},a,c)),c},i;if(n==="link"){let a=r("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=r("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>yn(a.value.trim())?Ss(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(n==="fact"){let a=r("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=r("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>yn(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=Mt("textarea",{name:"text",maxlength:String(Si),rows:"3",required:""});o.append(Mt("label",{class:"tune-row"},"Your words",a)),i=()=>Cs(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${Si} characters, with no < or >.`}return o.append(Mt("button",{type:"submit",class:"pv-btn"},"Make the piece"),s),o.addEventListener("submit",a=>{a.preventDefault();let l=i();if(typeof l=="string")return void(s.textContent=l);this.made.set(`${t}:${n}`,l),this.form=null,this.draw()}),o}drag(t,n){t.style.touchAction="none",t.addEventListener("pointerdown",o=>{if(o.button!==0)return;let s=o.pointerId,r=o.clientX,i=o.clientY,a=null;try{t.setPointerCapture(s)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,p=(w,y)=>{let b=c.getBoundingClientRect();return w<b.left||w>b.right||y<b.top||y>b.bottom?{x:-1e5,y:-1e5}:l.toFrame(w,y)},d=w=>{if(w.pointerId===s){if(!a){if(Math.hypot(w.clientX-r,w.clientY-i)<4)return;let y=n();this.host.arm(y.entry,y.block,y.settings),l.post({t:"armAdd",kind:y.kind,own:y.own,...y.block?{block:y.block}:{},...y.piece?{piece:y.piece}:{}}),a=Mt("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a),this.box.classList.add("pv-drawer-away")}a.style.left=`${w.clientX}px`,a.style.top=`${w.clientY}px`,l.post({t:"pointer",phase:"move",...p(w.clientX,w.clientY)})}},u=w=>{if(t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",f),removeEventListener("keydown",m,!0),removeEventListener("blur",g),!a){w&&this.tapped(t);return}a.remove(),w?(l.post({t:"pointer",phase:"up",...p(w.clientX,w.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=w=>w.pointerId===s&&u(w),f=w=>w.pointerId===s&&u(null),m=w=>{w.key==="Escape"&&a&&(w.preventDefault(),w.stopImmediatePropagation(),u(null))},g=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",f),addEventListener("keydown",m,!0),addEventListener("blur",g)})}};async function fi(e,t={}){let n=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"Something went wrong. Please try again.");return o}async function Zg(){try{return!!(await fi("/api/me")).user}catch{return!1}}var Gg=()=>fi("/api/skins"),Xg=e=>fi(`/api/skins/${encodeURIComponent(e)}`),qg=(e,t,n)=>fi("/api/skins",{method:"POST",body:JSON.stringify({...n?{id:n}:{},name:e,spec:Yg(t)})}),Kg=e=>fi(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function md(e){return!!e.images.background?.startsWith("blob:")}function Yg(e){if(!md(e))return e;let t=structuredClone(e);return delete t.images.background,t}var fd="musewith-preview-draft";function Jg(){try{let e=JSON.parse(localStorage.getItem(fd)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function Qg(e){try{localStorage.setItem(fd,JSON.stringify({...e,spec:Yg(e.spec)}))}catch{}}function tl(){try{localStorage.removeItem(fd)}catch{}}var sl=matchMedia(id),Av="/skin-builder/preview/pack/",gd=new Map;function No(e){return gd.has(e)||gd.set(e,fetch(`${Av}${e}?v=b9f73dd78b20`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),gd.get(e)}var q={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},wd=new Map,ft,ir=[],Mv=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function Tv(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${Mv}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(n,o,s)=>`class=${o}${s.split(/(\s+)/).map(r=>t[r]??r).join("")}${o}`)}var we=e=>document.getElementById(e);function wn(){let e=wd.get(q.spec);if(!e){let t=(ir.find(n=>n.id===q.spec)??ir[0]).spec;wd.set(q.spec,e=new Ka(ft,t,Ov))}return e}var On=()=>wn().spec(),vd="load";function Ov(e,t){vd=t,t!=="load"&&kd(),$d(),t!=="look"&&(t!=="edit"&&ar(),il?.(),Jn())}function yd(e,t=[]){try{let n=Bg(e,ft),o=[...new Set([...t,...n.notes])];return o.length&&Rt(o.join(" ")),n.spec}catch(n){return Rt(n instanceof vs?n.message:"This skin couldn't be opened."),null}}var ho,c0={ornline:{w:12,h:3},orncenter:{w:3,h:4},ornmark:{w:2,h:3},orncorner:{w:4,h:6}},zo=null,d0=null,p0=()=>!1,nl=e=>`${e.section}/${e.slot}/${e.id}`;function _v(e){switch(e.t){case"scroll":q.scroll=e.anchor;return;case"select":if(!e.ref){if(!q.selected)return;ar(),il?.();return}q.selected=Fv(e.chain,e.piece?nl(e.piece):void 0),q.selectedRef=e.ref,h0?.();return;case"drop":{let t=q.selectedRef;t&&"piece"in t&&nl(t.piece)===nl(e.piece)&&(q.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Yn({t:"drop",piece:e.piece,target:e.target})&&(xd={...e.target.slot,id:e.piece.id});return}case"add":zo&&e.target&&Yn({t:"add",entry:zo.entry,...zo.block?{block:zo.block}:{},...zo.settings?{settings:zo.settings}:{},target:e.target}),zo=null;return;case"resize":Yn({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":q.selected?.piece?.startsWith(nl(e.piece))&&ar(),Yn({t:"remove",piece:e.piece});return;case"dropEl":Yn({t:"dropEl",el:e.el,target:e.target});return;case"page":Yn(e.edit);return;case"hideEl":ar(),Yn({t:"hideEl",el:e.el});return;case"layer":Yn({t:"layer",piece:e.piece,to:e.to});return;case"copy":Yn({t:"copy",piece:e.piece});return;case"key":p0({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":Rt("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!Qn)return;let t=e.count===0?Qn.pages.shift():void 0;t?(q.page=t,q.scroll=null,Jn()):Qn=null;return}case"colWidth":Yn({t:"zone",section:e.section,op:{op:"width",zone:e.zone,cols:e.cols}});return;case"fit":(vd==="edit"||vd==="look")&&wn().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":q.page=e.page,q.scroll=null,Jn();return}}function Yn(e){Qn=null;let t=wn().dispatch(e);return t.ok?t.notes.length&&Rt(t.notes.join(". ")+"."):Rt(t.reason),t.ok}var xd=null,ze={id:"",spec:null,list:[],max:25,member:!1},Rt=e=>we("pv-save-status").textContent=e;function u0(e){let t=we("pv-status"),n=document.createElement("button");n.type="button",n.textContent="Refresh page",n.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",n),t.classList.add("pv-problem")}function $d(){let e=wd.get(q.spec);we("pv-undo").disabled=!e?.canUndo(),we("pv-redo").disabled=!e?.canRedo()}var e0;function kd(){clearTimeout(e0),e0=setTimeout(()=>Qg({base:q.spec,...ze.id?{savedId:ze.id}:{},name:we("pv-name").value,spec:On()}),400)}var bd=()=>{};function rl(){if(we("pv-back").textContent=ze.id?"Back to saved":"Start over",we("pv-login").hidden=ze.member,we("pv-save-tools").hidden=!ze.member,!ze.member)return;we("pv-save").textContent=ze.id?"Save changes":"Save",we("pv-save-new").hidden=!ze.id,we("pv-delete").hidden=!ze.id;let e=we("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:ze.list.length?`Your saved skins (${ze.list.length} of ${ze.max})`:"No saved skins yet"}),...ze.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=ze.id,e.disabled=!ze.list.length}async function Sd(){let e=await Gg();ze.list=e.skins,ze.max=e.max}async function t0(e,t){Rt("Opening\u2026");try{let n=await Xg(e);Rt(`Opened ${n.name}.`);let o=yd(n.spec,n.notes);if(!o)return;ze.id=n.id,ze.spec=structuredClone(o),we("pv-name").value=n.name,history.replaceState(null,"",`?skin=${encodeURIComponent(n.id)}`),tl(),wn().load(o,!0)}catch(n){Rt(n.message)}rl(),t(),Jn()}async function n0(e){let t=we("pv-name"),n=t.value.trim()||On().board.name;t.value=n;let o=On();Rt("Saving\u2026");try{let s=await qg(n,o,e?void 0:ze.id||void 0);ze.id=s.id,ze.spec=structuredClone(o),history.replaceState(null,"",`?skin=${encodeURIComponent(s.id)}`),await Sd(),tl(),Rt(`Saved ${s.name}.${md(o)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(s){Rt(s.message)}rl()}var Qn=null;function o0(){Qn&&ho.post({t:"find",hex:Qn.hex,kind:Qn.kind})}var h0;function ar(){q.selected=null,q.selectedRef=null}var m0=new Map;function f0(e){let[t,n,...o]=e.split("/"),s=o.join("/");return!t||!n||!s||!Je.includes(t)?null:{section:t,slot:n,id:s}}function Rv(e){let t=f0(e);if(!t)return[];let n=On().parts[t.section],o=ft.parts[n.part]?.card;if(o&&Ts(n.part)&&jt.includes(t.slot)){let i=`${n.part}/${t.slot}`,a=On().layout?.canvases?.[i]??ft.canvases?.[i],l=a?.pieces.find(u=>u.id===t.id);if(!a||!l||typeof l.entry!="string")return[];let c=In(o,t.slot),p=new Set(Object.values(ft.parts[n.part].slots).filter(u=>u.template===c).flatMap(u=>u.kinds)),d=new Set(a.pieces.map(u=>u.id));return(Ho[l.entry]??[]).filter(u=>p.has(u)&&!d.has(u))}let s=fn(On(),ft).parts[n.part]?.slots[t.slot];if(!s)return[];let r=sn(On(),t.section,s,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(Ho[r.entry]??[]).filter(i=>s.kinds.includes(i))}var g0={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},Pv={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"},Iv=new Set(["span","p","em","i"]);function b0(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[s,r]=t.split("/");return r==="wrapper"?zv[s.split(".")[0]]??"Page":g0[r]??"Page"}let n=t.replace(/~\d+$/,""),o=m0.get(n)??ft.scope?.[n]?.kind;return o?Jt[o]??"Piece":"Piece"}var zv={header:"Header",navigation:"Menu"};function s0(e){let t=(e.text??"").replace(/\s+/g," ").trim(),n=t.length>28?`${t.slice(0,26)}\u2026`:t,o=!n&&Iv.has(e.tag)?"shape":Pv[e.tag]??"box";return`${b0(e.a)}: ${o}${n?` "${n}"`:""}`}function w0(e){let t=s=>"#"+s.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),n=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(n)return{hex:t([n[1],n[2],n[3]].map(s=>Number(s)*255)),alpha:n[4]===void 0?1:Number(n[4])};let o=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return o?{hex:t([o[1],o[2],o[3]].map(Number)),alpha:o[4]===void 0?1:Number(o[4])}:null}var Cd=e=>{let t=w0(e);return t&&t.alpha>0?t.hex:""};function Nv(e){if(!Array.isArray(e))return"";let t=e.map(o=>w0(String(o))).filter(o=>!!o&&o.alpha>0);if(!t.length)return"";let n=t[t.length-1].hex;for(let o=t.length-2;o>=0;o--)n=Hn(n,t[o].hex,Math.min(1,t[o].alpha));return n}function r0(e,t){let n=Cd(String(e.fg??"")),o=Nv(e.bg);return n&&o&&(t==="light"||t==="dark")?{theme:t,color:n,behind:o}:void 0}function Fv(e,t){let n=e[0],o=n.now??{},s=r=>typeof o[r]=="number"&&Number.isFinite(o[r])?o[r]:0;return{address:n.a,name:s0(n),parents:e.slice(1).map(r=>({address:r.a,name:s0(r),seen:r0(r,n.theme)})),seen:r0(n,n.theme),now:{size:s("size"),weight:s("weight"),spacing:s("spacing"),lineHeight:Math.round(s("lineHeight")*20)/20,padX:s("padX"),padY:s("padY"),radius:s("radius"),opacity:s("opacity"),color:Cd(String(o.color??"")),background:Cd(String(o.background??"")),width:s("width"),pic:o.pic===1,words:o.words!==0,guard:o.guard===1,framed:o.framed===1},phone:q.width==="phone",...t?{piece:t}:{}}}var i0=0,Bv=0;function Dv(e,t){for(let n of["header","navigation"])Hv(e,t,n);rr(e,t,"postRow"),rr(e,t,"profile"),rr(e,t,"index"),rr(e,t,"topicList"),rr(e,t,"memberList"),rr(e,t,"boardStats")}function rr(e,t,n){let o=e.parts[n]?.part,s=o?ft.parts[o]:void 0;if(!o||!s?.card||!Ts(o))return;let r=Nn(e.layout?.canvases,o);for(let i of jt){let a=`${o}/${i}`,l=r.some(m=>vo(m,i)),c=l?e.layout?.canvases?.[a]:ft.canvases?.[a];if(!c)continue;let p=In(s.card,i),d=Object.entries(s.slots).filter(([,m])=>m.template===p);for(let[m]of d)delete t[`${n}/${m}`];let u=c.pieces.filter(m=>!m.hidden),h=Object.fromEntries(u.map(m=>[m.id,Ht(m)]).filter(([,m])=>m!==0)),f=c.cols??(i==="mini"?Hp:Bt);t[`${n}/${i}`]={component:Bn(n,p),takes:[...new Set(d.flatMap(([,m])=>m.kinds).concat(p===s.card?s.openers??[]:[],u.filter(ye).map(m=>m.id)))],template:p,mode:"grid",axis:"row",part:o,cols:f,fine:!0,cells:u.map(m=>({id:m.id,cell:{c:m.frame.x+1,r:m.frame.y+1,w:m.frame.w,h:m.frame.h}})),sizes:Object.fromEntries(Object.keys(Jt).map(m=>[m,{w:Math.max(1,Math.min(f,c0[m]?.w??(m in vr?6:12))),h:3}])),...Object.keys(h).length?{layers:h}:{},pieceBlocks:Object.fromEntries(u.flatMap(m=>{let g=typeof m.entry=="string"?m.entry:m.entry.kind,w=m.block??d.map(([,y])=>y.blocks[g]).find(Boolean);return w?[[m.id,w]]:[]})),canvas:{...l?{}:{pre:!0},panels:u.filter(ye).map(m=>m.id)}}}}function Hv(e,t,n){let o=e.parts[n]?.part;if(!o||!Ci(n,o))return;let s=zp(o),r=e.layout?.canvases?.[s]??ft.canvases?.[s],i=ft.parts[o];if(!r||!i)return;let a=Object.entries(i.slots).filter(([d,u])=>u.template==="wrapper"&&!/^box-/.test(d)&&!u.list);for(let[d]of a)delete t[`${n}/${d}`];let l=Object.entries(i.slots).filter(([,d])=>d.template==="wrapper"&&d.list),c=r.pieces.filter(d=>!d.hidden&&Ll(d,q.viewer)),p=Object.fromEntries(c.map(d=>[d.id,Ht(d)]).filter(([,d])=>d!==0));t[`${n}/main`]={component:Bn(n,"wrapper"),takes:[...new Set([...a,...l].flatMap(([,d])=>d.kinds).concat(i.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:o,cols:r.cols??Bt,fine:!0,cells:c.map(d=>({id:d.id,cell:{c:d.frame.x+1,r:d.frame.y+1,w:d.frame.w,h:d.frame.h}})),sizes:Object.fromEntries(Object.keys(Jt).map(d=>[d,Zo[d]?{w:Zo[d].w,h:Math.max(1,Math.round(Zo[d].w*xr/Bt/Zo[d].ratio/8))}:c0[d]??{w:d in vr?6:12,h:1}]).map(([d,u])=>[d,r.cols?{w:Math.max(1,Math.round(u.w*r.cols/Bt)),h:u.h}:u])),...Object.keys(p).length?{layers:p}:{},pieceBlocks:Object.fromEntries(c.flatMap(d=>{let u=typeof d.entry=="string"?d.entry:d.entry.kind,h=d.block??[...a,...l].map(([,f])=>f.blocks[u]).find(Boolean);return h?[[d.id,h]]:[]})),canvas:{...e.layout?.canvases?.[s]?{}:{pre:!0},panels:c.filter(ye).map(d=>d.id)}}}function jv(e,t,n=""){let o=xd;xd=null;let s={};for(let[,r]of Wt(e,ft))for(let{section:i,slot:a,def:l,arrangement:c}of r){let p={component:Bn(i,l.template),takes:l.kinds,template:l.template,mode:c.grid?"grid":"flow",axis:l.axis,part:e.parts[i]?.part},d=Object.fromEntries(c.pieces.flatMap(h=>{let f=mn(l,h);return f?[[h.id,f]]:[]}));Object.keys(d).length&&(p.pieceBlocks=d),c.lined&&(p.lined=!0),c.grid?.fine&&(p.fine=!0);let u=c.grid||c.lined?c:Mr(c,l);if(u.grid){p.cols=u.grid.cols;let h=u.pieces.filter(g=>!g.hidden);p.cells=h.map(g=>({id:g.id,cell:g.cell}));let f=Object.fromEntries(h.filter(g=>g.layer).map(g=>[g.id,g.layer]));Object.keys(f).length&&(p.layers=f);let m=l.grid?.place??l.layout?.cells??{};p.sizes=Object.fromEntries(Object.entries(m).map(([g,w])=>[g,{w:w.w,h:w.h}]))}s[`${i}/${a}`]=p}return Dv(e,s),{gen:t,mode:q.width==="phone"||sl.matches?"pick":"edit",slots:s,scope:Uv(),...ft.elements?{elements:Vv(n)}:{},page:Vi(e,ft),nav:Xo(e,ft),names:{...Ei,...Jt},selected:q.selectedRef??(q.selected?{address:q.selected.address}:null),scroll:q.scroll,...o?{landed:o}:{}}}function Vv(e){let t={};for(let n of e.matchAll(/data-mw-el="([^"]+)"/g)){let o=n[1].replace(/~\d{1,2}@/,"@"),s=ft.elements?.[o];s&&(t[o]=s)}return t}var Wv=null;function Uv(){return Wv??=Object.fromEntries(Object.entries(ft.scope??{}).map(([e,t])=>[e,Ia(t)]))}var Ed={},il=null;async function Jn(){let e=++i0,t=we("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let n=On();$d();let[o,s,r]=await Promise.all([No("base.json"),No(`pages/${q.page}.json`),No("blocks.json")]),i=Object.values(n.parts).map(g=>g.part),a={};await Promise.all(i.map(async g=>a[g]=await No(`parts/${g}.json`)));for(let g of Object.values(a))for(let w of Object.values(g.manifest.slots??{}))for(let[y,b]of Object.entries(w.blocks))b&&m0.set(b,y);if(e!==i0)return;let l={};for(let g of Je){let w=a[n.parts[g].part];Object.assign(l,If(Ta(w.manifest,n.layout?.page),Rs(n,g),y=>w.blocks[y]?.fields??r[y]?.fields))}zf(n.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(Ed)&&(Ed=l,il?.());let c=n.tokens.themes,p=!!c.light,d=!!c.dark;q.theme==="dark"&&!d&&(q.theme="light"),q.theme==="light"&&!p&&(q.theme="dark");for(let g of document.querySelectorAll("[data-theme-pick]")){let w=g.dataset.themePick;g.hidden=w==="dark"?!d:!p}let u=q.extra?n.tokens.themes.extra?.[q.extra-1]:void 0;q.extra&&!u&&(q.extra=null);let h=Hf(n,{base:o,page:s,parts:a,blocks:r},q.page,{theme:u?u.base:q.theme,extra:u?q.extra:void 0,markPieces:!0,inspect:!0}).html,f=q.viewer==="member"?Tv(h):h.replaceAll("<!--mw:me-->",""),m=++Bv;ho.show(Tg(Uf(Wf(f).html),jv(n,m,f),'"use strict";(()=>{var xn=Object.defineProperty;var yn=(t,e,n)=>e in t?xn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>yn(t,typeof e!="symbol"?e+"":e,n);var lt=["top","under","left","right","bottom"],ct=["header","navigation","crumbs"],dt=/^box:c([1-9]\\d?)$/;var te=t=>dt.test(t),De=t=>ct.includes(t)||te(t);var ut={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},wn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},ge=t=>te(t)?"Your box":wn[t];function pt(t,e){return te(t)?[...lt]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Be=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var Sn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Eo=Object.keys(Sn);var Ge=24;var ne=400,B=8;var U=48,z=B;var be=1280;var ft=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var mt=["plate","namepanel","blocks","head","foot","id"];var ht=4,gt=6,xe=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];var de=U;var bt=["top","c1","c2","c3","bottom","mini"];var We=8;var ze=t=>bt.includes(t);var kn=5,vn="html[data-mw-edge],html[data-mw-edge] *{cursor:col-resize!important}";function An(t){let e=[];for(let n of t.querySelectorAll("[data-mw-canvas]")){let o=/^(\\w+)\\/(c[123])$/.exec(n.getAttribute("data-mw-canvas")??"");if(!o)continue;let r=n.closest("[data-mw-zone-box]")??n;e.push({box:r,zone:o[2],section:o[1],r:r.getBoundingClientRect()})}e.sort((n,o)=>n.r.left-o.r.left);for(let n=1;n<e.length;n++)if(e[n].r.left<e[n-1].r.right-2)return[];return e}function xt(t,e,n){for(let o of t.querySelectorAll("[data-mw-card], [data-mw-canvas-pre][data-mw-canvas$=\'/c1\']")){let r=o.hasAttribute("data-mw-card")?o:o.parentElement;if(!r)continue;let i=An(r);if(i.length<2)continue;let s=i[0].r.left,l=i[i.length-1].r.right-s;for(let a=0;a<i.length-1;a++){let d=i[a],m=i[a+1],h=(d.r.right+m.r.left)/2,g=Math.max(d.r.top,m.r.top),f=Math.max(d.r.bottom,m.r.bottom);if(Math.abs(e-h)<=kn&&n>=g&&n<=f&&l>0)return{left:d,right:m,first:d.r.left,total:l,cols:Math.round((d.r.right-s)/l*de)-Math.round((d.r.left-s)/l*de)}}}return null}function yt(t,e,n){let o=t.defaultView,r=t.createElement("style");r.textContent=vn,t.head.append(r);let i=null,s=!1;o.addEventListener("pointermove",a=>{if(i){let m=i.total/de,h=Math.round((a.clientX-i.left.r.left)/m);i.now=Math.max(We,Math.min(i.span-We,h)),i.line.style.left=`${i.left.r.left+i.now*m-1}px`,a.preventDefault();return}(e()&&a.buttons===0?xt(t,a.clientX,a.clientY):null)?t.documentElement.setAttribute("data-mw-edge",""):t.documentElement.removeAttribute("data-mw-edge")},!0),o.addEventListener("pointerdown",a=>{if(a.button!==0||!e())return;let d=xt(t,a.clientX,a.clientY);if(!d)return;a.preventDefault(),a.stopImmediatePropagation();let m=d.total/de,h=Math.round((d.right.r.right-d.left.r.left)/m),g=t.createElement("mw-edge"),f=Math.min(d.left.r.top,d.right.r.top),y=Math.max(d.left.r.bottom,d.right.r.bottom);g.setAttribute("style",`position:fixed;z-index:2147483646;width:2px;background:#ff2e88;pointer-events:none;top:${f}px;height:${y-f}px;left:${d.left.r.right-1}px`),t.body.append(g),i={...d,span:h,line:g,now:d.cols},a.target?.setPointerCapture?.(a.pointerId)},!0);let l=(a,d)=>{if(!i)return;let m=i;i=null,m.line.remove(),t.documentElement.removeAttribute("data-mw-edge"),a.preventDefault(),a.stopImmediatePropagation(),s=!0,setTimeout(()=>s=!1,0),d&&m.now!==m.cols&&n({t:"colWidth",section:m.left.section,zone:m.left.zone,cols:m.now})};o.addEventListener("pointerup",a=>l(a,!0),!0),o.addEventListener("pointercancel",a=>l(a,!1),!0),o.addEventListener("click",a=>{s&&(s=!1,a.preventDefault(),a.stopImmediatePropagation())},!0)}var Fe="[data-mw-el],[data-mw-piece]";function F(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var Rn=t=>`${t.section}/${t.slot}/${t.id}`;function He(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(Fe)??null}function Z(t){let e=F(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function oe(t,e){let[n,o]="piece"in e?["data-mw-piece",Rn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function D(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=D(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function ue(t,e){return e.find(n=>{let o=D(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function q(t){return t.parentElement?.closest(Fe)??null}var ye=t=>t.hasAttribute("data-mw-lock");function wt(t,e){let n=t.defaultView,o=i=>{let s=oe(t,i),l=e();if(l){let a=s.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return ue(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(Fe)].filter(l=>q(l)===i&&D(l)).map(Z):[]};return{parent:i=>{let s=o(i),l=s&&q(s);return l?Z(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!D(s)},locked:i=>{let s=o(i);return!s||ye(s)}}}var St=10;function Q(t){let e=t?.getAttribute("data-mw-container");return e&&De(e)?e:null}function Et(t){let e=t.getElementById("innerwrapper"),n=e&&D(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function Cn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function Tn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Xe=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function At(t,e,n,o){if(!Et(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=Et(t),a=l&&Cn(l,i,s);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=Tn(l,a);if(!pt(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${ge(e)} can\'t go in ${ut[a]}`}},edit:null};let m=n.regions[a].filter(k=>k!==e).map(k=>({o:k,b:Xe(t,k)&&D(Xe(t,k))})),h=m.filter(k=>!!k.b),g=h.filter(k=>(k.b.top+k.b.bottom)/2<s).length,f=h[g]?.b,y=h[h.length-1]?.b,w=f?f.top:y?y.bottom:(d.top+d.bottom)/2,v=f??y??d,T={left:v.left,right:v.right,top:w-2,bottom:w+2},R=r===a&&h.length===m.length&&g===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:T},edit:R?null:{t:"region",container:e,region:a,index:g}}}}}function _n(t,e,n,o,r){let i=a=>Math.round(a/St)*St,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function Rt(t,e,n,o){let r=Xe(t,e),i=r&&D(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=_n(n,i,l,a,s),m=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},h=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:m,label:h},edit:{t:"size",container:e,size:d}}}}}function Ct(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Tt=/^[a-z][a-z0-9-]{0,31}$/,we=/^c\\d+$/;var _t=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var Lt=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,Pt=t=>t.startsWith("el:")&&Lt.test(t.slice(3));var Ot=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var Ee=class extends Error{},ie=()=>{throw new Ee},Me=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:ie();var $t=t=>typeof t=="number"&&Number.isFinite(t)?t:ie(),On=t=>typeof t=="boolean"?t:ie(),re=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:ie(),Se=(t,e)=>e.includes(t)?t:ie();function $n(t){let e=Me(t);return{section:Se(e.section,Be),slot:re(e.slot,40,/^[\\w-]+$/)}}function It(t){let e=Me(t),n=re(e.id,200);return!Tt.test(n)&&!we.test(n)&&!_t.test(n)&&!Pt(n)&&ie(),{...$n(e),id:n}}function In(t){let e=Me(t);return e.piece!==void 0?{piece:It(e.piece)}:{address:re(e.address,200,ft)}}var xr=Math.max(Ge,U);function Nt(t,e){try{let n=Me(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:re(n.kind,40,/^[\\w-]+$/),own:On(n.own)};return n.piece!==void 0&&(o.piece=It(n.piece)),n.block!==void 0&&(o.block=re(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:Se(n.phase,["move","up","cancel"]),x:$t(n.x),y:$t(n.y)};case"find":return{t:"find",gen:e,hex:re(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:Se(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:In(n.ref)};case"step":return{t:"step",gen:e,key:Se(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof Ee)return null;throw n}}var Nn={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Dn=["wrapper","profile","memberlist_row","mini_profile","post_row"],W="Can\'t go here.";function Ke(t,e){if(t.fields&&!Dn.includes(e))return`${W} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${W} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?Nn[n]:void 0;return o?`${W} This piece shows ${o}.`:`${W} This spot does not take this piece.`}var ke=12,se=24,Gt=48,Bn={w:4,h:1},Ye=(t,e)=>t.section===e.section&&t.slot===e.slot,ve=t=>(t.right-t.left)*(t.bottom-t.top),Wt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Gn(t){let e={left:t.left-ke,top:t.top-ke,right:t.right+ke,bottom:t.bottom+ke};if(e.bottom-e.top<se){let n=(e.top+e.bottom)/2;e.top=n-se/2,e.bottom=n+se/2}if(e.right-e.left<se){let n=(e.left+e.right)/2;e.left=n-se/2,e.right=n+se/2}return e}var zt=(t,e,n)=>{let o=!!n?.piece&&Ye(n.piece,t.slot),r=Gn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function pe(t,e,n){let o=e.el;if(o){if(!t.template)return`${W} This spot does not take this piece.`;if(!o.fits.includes(t.template))return Ke({fits:o.fits},t.template);if(o.from&&!Ot(o.from).includes(t.template))return`${W} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${W} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${W} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${W} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${W} This spot does not take this piece.`:r.fits.includes(t.template)?null:Ke(r,t.template)}function Wn(t,e,n,o){return!(!zt(t,e,n)||pe(t,n,o)||n.self?.some(r=>Wt(t.rect,r)))}function Ft(t,e,n,o){let r=t.filter(i=>zt(i,e,n)&&!n.self?.some(s=>Wt(i.rect,s))).map(i=>({at:i,reason:pe(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||ve(i.at.rect)-ve(s.at.rect)),r[0]??null}function Ht(t,e,n,o){let r=t.filter(a=>Wn(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||ve(a.rect)-ve(d.rect));let i=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom,s=r[0];if(s.empty){let a=s,d=h=>h.left>a.rect.left+2&&h.top<=a.rect.top+2&&h.bottom>a.rect.top,m=r.find(h=>!h.empty&&h.depth>=a.depth&&i(h.base??h.rect)&&d(h.base??h.rect));m&&(s=m)}if(!s.empty&&!i(s.base??s.rect)&&t.some(a=>a!==s&&a.depth>=s.depth&&i(a.rect)&&pe(a,n,o)))return null;let l=s.mode==="grid"||s.xs?Xn(s,e,n):Fn(s,e,n);return l.kind==="cell"&&s.fine&&(l.fine=s.fine),{target:l,at:s}}function zn(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function Fn(t,e,n){let o=n.piece&&Ye(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&zn(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Dt(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Bt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var Hn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function Ve(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&Hn(o.cell,e)).map(o=>o.id)}function Xn(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&Ye(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,m=!l&&!!n.piece&&!!n.self?.[0]&&n.piece.section===t.slot.section&&ze(n.piece.slot)&&ze(t.slot.slot),h=o[0]?o[0][1]-o[0][0]:0,g=m&&h>0?{w:Math.max(1,Math.ceil((n.self[0].right-n.self[0].left-1)/h)),h:1}:null,f=l&&n.size?n.size:g??t.sizes?.[n.kind]??Bn,y=t.fineRows&&!l?{w:f.w,h:Math.max(1,Math.round(d/B))}:f,w=Math.max(1,Math.min(i,y.w)),v=Math.max(1,Math.min(s,y.h)),T=(O,N)=>l&&n.grab?n.grab:[Math.floor((O-1)/2),Math.floor((N-1)/2)],R=Dt(o,e.x),k=Dt(r,e.y),A=l?n.corner:void 0,$=(O,N)=>A?{c:Math.max(1,Math.min(i-O+1,Bt(o,A.x))),w:O,r:Math.max(1,Math.min(s-N+1,Bt(r,A.y))),h:N}:{c:Math.max(1,Math.min(i-O+1,R-Math.min(T(O,N)[0],O-1))),w:O,r:Math.max(1,Math.min(s-N+1,k-Math.min(T(O,N)[1],N-1))),h:N},I=$(w,v);if(!l&&!Ve(t,{c:R,w:1,r:k,h:1}).length){for(;w>1&&Ve(t,I=$(w,v)).length;)w--;for(;!t.fineRows&&v>1&&Ve(t,I=$(w,v)).length;)v--;I=$(w,v)}return{kind:"cell",slot:t.slot,cell:I}}var Kn=4;function fe(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function me(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var Xt=(t,e)=>t.section===e.section&&t.slot===e.slot;function Vn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!pe(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?Ft(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],w=e.ys??[[e.rect.top,e.rect.bottom]],v={target:n,spots:s,box:me(y,w,n.cell)},T=o.piece&&Xt(o.piece,e.slot)?o.piece.id:void 0,R=e.cells?.length?e.cells.filter(A=>A.id!==T).map(A=>me(y,w,A.cell)):e.pieces.filter(A=>A.id!==T).map(A=>A.rect),k=Yn(v.box,e.rect,R);k.length&&(v.guides=k);{let A=w[0][0],$=w[Math.max(0,w.length-1-(e.spare??2))][1];v.grid=y.map(([I,O])=>({left:I,right:O,top:A,bottom:Math.max($,A+24)}))}return v}let l=o.piece&&Xt(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:s,box:e.rect};let d=3,m=a[n.index],h=a[n.index-1];if(e.axis==="column"){let y=m?m.rect.top-d:h.rect.bottom+d,w=(m??h).rect;return{target:n,spots:s,bar:{left:w.left,right:w.right,top:y-2,bottom:y+2}}}let g=(m??h).rect,f=m?g.left-d:g.right+d;return{target:n,spots:s,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var je=2;function Yn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],i=d=>[d.top,(d.top+d.bottom)/2,d.bottom],s=new Set,l=d=>{let m=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;s.has(m)||(s.add(m),o.push(d))};for(let d of n){for(let m of r(t))for(let h of r(d))Math.abs(m-h)<=je&&l({left:h-.5,right:h+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let m of i(t))for(let h of i(d))Math.abs(m-h)<=je&&l({top:h-.5,bottom:h+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let a=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-a)<=je&&l({left:a-.5,right:a+.5,top:e.top,bottom:e.bottom}),o}function jn(t,e,n,o,r,i){let{c:s,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:a-s+1,h:d-l+1}}function Un(t,e,n,o,r){let i=t.c,s=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&s-i+1<o&&(e.includes("w")?i=Math.max(1,s-o+1):s=Math.min(n,i+o-1)),r&&(i=Math.min(i,r.c),l=Math.min(l,r.r),s=Math.max(s,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:i,r:l,w:s-i+1,h:a-l+1}}var Ae=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<Kn)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let a=i.size;a&&(a.c!==s.cell.c||a.r!==s.cell.r||a.w!==s.cell.w||a.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:a.c,r:a.r,w:a.w,h:a.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=Un(jn(o.cell,o.edge,fe(o.xs,e),fe(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:me(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=Ht(this.scene,i,o.info,s);this.now=Vn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Zn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Kt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Zn,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let d=l[a],m=o.getComputedStyle(d);if(m.display==="none"||m.visibility==="hidden")continue;let h=d.getBoundingClientRect();if(h.width<2||h.height<2)continue;let g=!1;n==="text"?g=m.color===i&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(m.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&m.getPropertyValue(`border-${f.toLowerCase()}-color`)===i):g=m.backgroundColor===i&&!s.some(f=>f.contains(d)),g&&s.push(d)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}function Vt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),i=0,s=0;for(let l=o.nextNode();l&&s<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++s>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let m=0;for(let h of r.getClientRects())m+=h.width;i=Math.max(i,m)}}return i}function Yt(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let i=r.getBoundingClientRect();if(!i.height)continue;let s=r.ownerDocument.createRange();s.selectNodeContents(r);let l=[...s.getClientRects()].reduce((h,g)=>g.height>0?Math.max(h,g.bottom):h,i.bottom),a=Math.ceil((l-i.top-ht)/z),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),m=d?Number(d[1]):Math.round(i.height/z);a>m&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function jt(t){let e=null,n=[],o={dx:0,dy:0},r,i=a=>n.push({el:a,style:a.getAttribute("style")}),s=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,m){if(e!==a){clearTimeout(r),s(),e=a,i(a);let h=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=h.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=a.style;h.getComputedStyle(a).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:m},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(s,1500):s())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var Ut="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function qn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Zt(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=qn(i);l?e(l):n(Ut,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(Ut,o.target.getBoundingClientRect().bottom)},!0)}var Y="#c2185b",Qn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${Y};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${Y};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${Y};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${Y};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Re=["n","ne","e","se","s","sw","w","nw"];function V(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Ce=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=Qn;let o=(a,d,m,h="")=>{let g=e.createElement(a);return g.id=d,h&&(g.textContent=h),m.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of Re){let d=o("button",`h-${a}`,i);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,s[a]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(qt(e,"forward")),this.tools.backward.append(qt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,V(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of n.others){let A=a.createElement("div");V(A,k),this.ghosts.appendChild(A)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:m,backward:h}=this.tools;m.disabled=!!n.stack&&!n.stack.up,h.disabled=!!n.stack&&!n.stack.down,m.title=m.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",h.title=h.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let w=i.n.offsetWidth||24,v=e.right-e.left<40||e.bottom-e.top<40?w/2:0,T={w:e.left-v,c:(e.left+e.right)/2,e:e.right+v},R={n:e.top-v,c:(e.top+e.bottom)/2,s:e.bottom+v};for(let k of n.edges??Re){let A=k.includes("w")?T.w:k.includes("e")?T.e:T.c,$=k.includes("n")?R.n:k.includes("s")?R.s:R.c,I=i[k];I.style.display="flex",I.style.left=`${A-w/2}px`,I.style.top=`${$-w/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,V(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");V(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",V(r,o),this.grid.appendChild(r)}e.bar&&V(this.bar,e.bar),e.box&&V(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(V(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function qt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,a)=>{let d=t.createElementNS(n,"rect");for(let[m,h]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":Y}))d.setAttribute(m,String(h));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var Jn=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}[data-mw-card] [data-mw-canvas]{outline:1px dashed rgba(255,46,136,.28);outline-offset:-1px}\';function eo(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function to(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=eo(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Te=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function no(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ue(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:no(t)+(o?` in ${o}`:"")}function Qt(t,e){let n=t.document,o=[];for(let l=Te(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:to(t,l)}),!(o.length>12));l=Te(l.parentElement));if(!o.length)return o;let r=Te(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function Jt(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=Jn,t.head.append(i);let s=null,l=(a,d,m)=>{if(a===n.host){n.showTag(null);return}let h=o()?null:Te(a);h!==s&&(s?.removeAttribute("data-mw-hover"),s=h,s?.setAttribute("data-mw-hover","")),n.showTag(h?Ue(h,e.names):null,d,m)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function en(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ze={w:160,wMax:480},nn=40,ae=12;function qe(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((i-r)/B));if(a+ae>ne)return;for(let m=0;m<a;m++)s.push([r+m*B,r+(m+1)*B]);let d=(t.cells??[]).map(({id:m,cell:h})=>{let g=o[Math.min(o.length,h.r)-1]??t.ys[0],f=o[Math.min(o.length,h.r+h.h-1)-1]??g,y=Math.max(1,Math.min(a,Math.round((g[0]-r)/B)+1)),w=Math.max(1,Math.min(ne-y+1,Math.round((f[1]-g[0])/B)));return{id:m,cell:{...h,r:y,h:w}}});t.cells=d,t.fine={rows:a,cells:d}}let l=s[s.length-1][1];for(let a=0;a<ae;a++)s.push([l+a*B,l+(a+1)*B]);t.ys=s,t.spare=ae,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+ae*B)}}var X="data-mw-piece";function J(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var oo=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function _e(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(X)&&e++;return e}function ro(t){let[e,n]=t.split("/");return{section:e,slot:n}}function on(t,e){let n=[];for(let o of t){let r=o.getAttribute(X);if(!r||!r.startsWith(e+"/"))continue;let i=J(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Le(t,e,n,o,r){return{slot:ro(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function tn(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let d=[l,l+a];return l+=a+o,d})}function Qe(t,e,n,o){let r=J(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=T=>parseFloat(T)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),m=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),h=s(i.columnGap),g=s(i.rowGap),f=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),y=tn(i.gridTemplateColumns,l,d,h,n.cols??12),w=tn(i.gridTemplateRows,a,m,g,f);for(let T=0;T<2;T++){let R=w[w.length-1][1];w.push([R+g,R+g+nn])}let v=Le(e,n,o,{...r,bottom:Math.max(r.bottom,w[w.length-1][1])},_e(t));return v.base=r,v.pieces=on([...t.children],e).map(({id:T,rect:R})=>({id:T,rect:R})),v.xs=y,v.ys=w,v.cells=n.cells??[],qe(v,n,2),v}function Pe(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function io(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=Pe(t.rect.left,t.rect.right,e.cols,8),t.ys=so(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+nn])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,qe(t,e,2)}function so(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(m=>m.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=Pe(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let a=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],a+1),m=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);m<=d&&(m=d+8),s.push([d,m])}return s}function ao(t,e,n,o){let r=J(t);if(!r)return null;let i=t.hasAttribute("data-mw-canvas-pre"),s=t.ownerDocument.defaultView.getComputedStyle(t),l=T=>parseFloat(T)||0,a=r.left,d=r.right,m=r.top;if(i){a+=l(s.paddingLeft)+l(s.borderLeftWidth),d-=l(s.paddingRight)+l(s.borderRightWidth),m+=l(s.paddingTop)+l(s.borderTopWidth);let T=d-a;T>be&&(a+=(T-be)/2,d=a+be)}let h=n.cols??U,g=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-m)/z)),y=(d-a)/h,w=Le(e,n,o,{left:a,top:m,right:d,bottom:m+f*z},_e(t));w.base={...w.rect};let v=()=>[...t.matches(`[${X}^="${e}/"]`)?[t]:[],...t.querySelectorAll(`[${X}^="${e}/"]`)];if(w.pieces=v().flatMap(T=>{let R=J(T);return R?[{id:T.getAttribute(X).slice(e.length+1),rect:R}]:[]}),w.xs=Array.from({length:h},(T,R)=>[a+R*y,a+(R+1)*y]),w.ys=Array.from({length:f+ae},(T,R)=>[m+R*z,m+(R+1)*z]),w.spare=ae,w.fineRows=!0,w.cells=n.cells??[],i){let T=new Map(v().map(k=>[k.getAttribute(X).slice(e.length+1),k.getAttribute("data-mw-kind")??""])),R=w.pieces.map(({id:k,rect:A})=>{let $=xe.includes(T.get(k)??""),I=Math.max(1,Math.min(h,$?Math.ceil((A.right-A.left+gt)/y):Math.round((A.right-A.left)/y))),O=Math.max(1,Math.round((A.left-a)/y)+1),N=Math.min(O,Math.max(1,h-Math.round((A.right-A.left)/y)+1)),G=Math.max(1,Math.min(I,h-N+1)),K=Math.max(1,Math.round((A.top-m)/z)+1),ee=(A.bottom-A.top)/z;return{id:k,cell:{c:N,w:G,r:K,h:Math.max(1,$?Math.ceil(ee-.05):Math.round(ee))}}});for(let k of v()){let A=k===t?null:k.parentElement?.closest(`[${X}^="${e}/"]`),$=R.find(O=>O.id===k.getAttribute(X).slice(e.length+1)),I=A&&R.find(O=>O.id===A.getAttribute(X).slice(e.length+1));$&&I&&($.cell=lo($.cell,I.cell))}w.cells=[...R,...w.cells.filter(k=>!R.some(A=>A.id===k.id))],w.fine={rows:f,cells:R}}return w.rect={...w.rect,bottom:w.ys[w.ys.length-1][1]},w}function lo(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function Je(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let i=r.getAttribute("data-mw-canvas"),s=e.slots[i],l=s?.canvas&&ao(r,i,s,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&a.push(g);let d=on(a,l),m=oo(d.map(g=>g.rect));if(!m)continue;let h=Le(l,s,e,m,_e(r));h.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),io(h,s),n.push(h)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Qe(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:Ze.w,m=Math.max(Ze.w,Math.min(Ze.wMax,d)),h=Le(i,s,e,{left:l.left,top:l.top,right:l.left+m,bottom:l.top+Gt},_e(r));if(s.mode==="flow"&&!s.lined&&s.cols){h.xs=Pe(h.rect.left,h.rect.right,s.cols,8),h.ys=[[h.rect.top,h.rect.bottom]],h.cells=[];let g=h.rect;qe(h,s,0),h.rect=g}h.empty=!0,n.push(h)}return co(n.filter(r=>r.empty)),n}function co(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=Pe(l.rect.left,l.rect.right,l.xs.length,8))})}}var rn=["data-mw-piece","data-mw-el"];function uo(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function po(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function fo(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!rn.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||uo(e,r))continue;let i=rn.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${po(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function mo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function sn(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=mo(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function an(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(fo(t)),100)},!0)}var he=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Oe=(t,e)=>he(t)===he(e);function ln(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function cn(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>Oe(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function et(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:ln(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?ln(n,n.parent(o)):null};case"tab":return{selected:cn(n,o,1)};case"shiftTab":return{selected:cn(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var tt=-2,ho=1500,go=4;function bo(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),i=n.mode==="edit",s=new Ce(o),l=!1,a=jt(o),d=new Ae({scene:()=>a.without(()=>Je(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(G(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),ee())}}),m=()=>d.state==="dragging";d.listen(t),en(o,c=>r({t:"key",...c})),Zt(o,c=>r({t:"go",page:c}),(c,u)=>s.note(c,u));let h=Jt(o,n,s,m);i&&yt(o,()=>!m(),c=>r(c));let g=null,f=null,y=null,w=wt(o,()=>f),v=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,R=c=>Ue(c,n.names),k=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],A=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&k(u)?.movable?u:null},$=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&k(u)?.movable===!1},I=(c,u)=>{let p=k(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},O=c=>{let u=A(c);if(!u)return null;let p=F(v(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=J(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...S?{self:[S]}:{}}}},N=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=Qt(t,f);if(!u.length)return;let p=F(v(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function G(c,u=!0){let p=c?Z(c):null,b=!Oe(p,g)||c!==f;g=p,f=c,s.toggleMenu(!1),ee(),u&&b&&N()}function K(c){let u=et({selected:g},c,w).selected;if(!u)return G(null);let p=oe(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;G(b??ue(t,p))}function ee(){if(m())return;let c=f&&f.isConnected?D(f):null;if(!f||!c){s.showSelection(null);return}let u=Q(f);if(u){let C=i&&!!n.page;s.showSelection(c,{name:ge(u).replace(/^The /,""),chain:[],move:C,remove:C&&te(u),addBox:C,handles:C,edges:["e","w","s"],sizing:C,layers:!1,copy:!1,others:[],ref:he(g)});return}let p=v(f),b=p===f,S=b?null:A(f),x=!b&&$(f),M=oe(o,Z(f)).filter(C=>C!==f).map(D).filter(C=>!!C),E=[];for(let C=q(f);C&&E.length<12;C=q(C))!ye(C)&&D(C)&&E.push(R(C));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!S&&_.push(`Moves the ${R(p)}`),M.length&&_.push(`Changes every one (${M.length+1})`),s.showSelection(c,{name:R(f),chain:E,move:i&&!x&&(S?!!O(f):!!p&&!!$e(p,c.left,c.top)),remove:i&&!x&&(!!S||!!p),handles:i&&b&&!!ot(p,"se"),layers:i&&!S&&!!p&&(!!T(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:dn(p)}:{},copy:i&&!S&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:M,ref:he(g)})}let dn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=E=>mt.includes(E.getAttribute("data-mw-kind")??""),S=E=>parseInt(t.getComputedStyle(E).zIndex,10)||0,x=c.getBoundingClientRect(),M=E=>p.hasAttribute("data-mw-canvas")?E.closest("[data-mw-canvas]")===p:E.parentElement===p;for(let E of p.querySelectorAll("[data-mw-piece]")){if(E===c||!M(E)||E.contains(c)||c.contains(E)||b(E)!==b(c))continue;let _=E.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let C=!!(c.compareDocumentPosition(E)&Node.DOCUMENT_POSITION_FOLLOWING);S(E)>S(c)||S(E)===S(c)&&C?u.up=!0:u.down=!0}return u},nt=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=T(c);return S?Qe(S,b,p,n):Je(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(M=>M.id===u.id))??null},$e=(c,u,p)=>{let b=F(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,M=J(c),E={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!we.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...M?{self:[M]}:{}}};b.id.startsWith("el:")&&k(b.id.slice(3))&&(E.info.el=I(b.id.slice(3),S.template));let _=S.cells?.some(P=>P.id===b.id)?nt(c,b,S):null,C=_?.cells?.find(P=>P.id===b.id)?.cell;return C&&_?.xs&&_.ys&&(E.info.size={w:C.w,h:C.h},E.info.cells=me(_.xs,_.ys,C),E.info.grab=[Math.max(0,Math.min(C.w-1,fe(_.xs,u)-C.c)),Math.max(0,Math.min(C.h-1,fe(_.ys,p)-C.r))]),E},ot=(c,u)=>{let p=F(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(E=>E.id===p.id)?nt(c,p,b):null,x=S?.cells?.find(E=>E.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let M={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(M,un(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),M},un=(c,u,p,b,S,x)=>{let M={},E=S.length?S[0][1]-S[0][0]:0,_=Vt(c);if(E>0&&_>0&&(M.least=Math.max(1,Math.ceil(_/E))),x){let C=b.filter(P=>P.id!==u&&P.cell.c>=p.c&&P.cell.r>=p.r&&P.cell.c+P.cell.w<=p.c+p.w&&P.cell.r+P.cell.h<=p.r+p.h).map(P=>P.cell);if(C.length){let P=Math.min(...C.map(H=>H.c)),ce=Math.min(...C.map(H=>H.r));M.hold={c:P,r:ce,w:Math.max(...C.map(H=>H.c+H.w))-P,h:Math.max(...C.map(H=>H.r+H.h))-ce}}}return M},rt=(c,u)=>{let p=Q(f);return!!p&&!!n.page&&j(u,At(o,p,n.page,n.nav??"bar"),c)},j=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},it=()=>{if($(f))return;let c=Q(f);if(c){i&&te(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=A(f);if(i&&u&&v(f)!==f){r({t:"hideEl",el:u}),G(null,!1);return}let p=F(v(f)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),G(null,!1))};if(i){let{move:c,trash:u,handles:p}=s.tools;c.addEventListener("pointerdown",x=>{let M=v(f);x.button===0&&($(f)||rt(c,x)||(f&&A(f)?j(x,O(f),c):M&&j(x,$e(M,x.clientX,x.clientY),c)))});for(let x of Re)p[x].addEventListener("pointerdown",M=>{let E=v(f),_=Q(f);M.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?j(M,Rt(o,_,x,n.page),p[x]):M.button===0&&E&&E===f&&j(M,ot(E,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",M=>d.lost(M.pointerId));u.addEventListener("click",()=>it());let b=x=>{let M=Q(f);M&&n.page&&r({t:"page",edit:Ct(n.page,M,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=Q(f),M=n.page,E=x&&M&&Object.keys(M.regions).find(_=>M.regions[_].includes(x));E&&r({t:"page",edit:{t:"addBox",region:E,index:M.regions[E].indexOf(x)+1}})});let S=x=>{let M=F(v(f)?.getAttribute("data-mw-piece")??null);M&&r({t:"layer",piece:M,to:x})};s.tools.copy.addEventListener("click",()=>st()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let M=He(x.target);if(!M)return;let E=f&&(f===M||f.contains(M));if(E&&$(f))return;if(f===M&&rt(null,x)){y=null;return}if(E&&A(f)){y=null,j(x,O(f),null);return}let _=E?v(f):null,C=_??v(M);C&&(y=_?null:C,j(x,$e(C,x.clientX,x.clientY),null)||(y=null))},!0)}let Ie={x:0,y:0};o.addEventListener("pointerdown",c=>Ie={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===s.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-Ie.x,c.clientY-Ie.y)>go)return;let u=He(c.target);if(!u)return K({t:"background"});let p=et({selected:g},{t:"click",target:Z(u)},w).selected,b=u;for(;b&&p&&!Oe(Z(b),p);)b=q(b);G(p?b:null)},!0);let{name:pn,parent:fn,settings:mn,menu:hn}=s.tools;pn.addEventListener("click",()=>s.toggleMenu()),fn.addEventListener("click",()=>K({t:"escape"})),mn.addEventListener("click",()=>N(!0)),hn.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=q(p),p&&!ye(p)&&D(p)&&b++;p&&G(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)K({t:"escape"});else if(u==="Tab"&&g)K({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)K({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&i)it();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&i)st();else if(u.startsWith("Arrow")&&g&&i)gn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function st(){let c=F(v(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function gn(c,u){let p=v(f),b=F(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find(P=>P.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let M=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,E=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let P=x.w+M,ce=x.h+E;P>=1&&ce>=1&&x.c+P-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:P,h:ce});return}let _=x.c+M,C=x.r+E;_<1||C<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:C}}})}let Ne=0,at=()=>{Ne||(Ne=t.requestAnimationFrame(()=>{Ne=0,d.state==="idle"&&ee()}))};t.addEventListener("scroll",at,!0),t.addEventListener("resize",at),o.addEventListener("pointermove",c=>h.hover(c.target,c.clientX,c.clientY),!0);let le=null,bn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=Nt(c.data,n.gen);if(u){if(u.t==="select")G(u.ref?ue(t,oe(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")K({t:"escape"});else if(u.t==="find")r({t:"found",count:Kt(o,u.hex,u.kind)});else if(u.t==="armAdd")le=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")le=null,d.cancel();else if(d.state==="idle"&&le&&u.phase==="move"){let p=bn(le);p&&d.press(tt,u.x,u.y,p,!0)}else u.phase==="move"?d.move(tt,u.x,u.y):(le=null,d.release(tt,u.x,u.y))}}),an(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,ho))])).then(()=>{if(sn(o,n.scroll),n.selected){let c=ue(t,oe(o,n.selected));c&&D(c)?G(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>xo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),i)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Yt(c,u,xe);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function xo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}bo(window);})();\n'),m),ol(),t.textContent=""}catch(n){console.error(n),u0("The preview didn't load. Please refresh the page and try again.")}d0?.draw();for(let n of document.querySelectorAll("[data-page]"))n.setAttribute("aria-pressed",String(n.dataset.page===q.page));for(let n of document.querySelectorAll("[data-theme-pick]"))n.setAttribute("aria-pressed",String(!q.extra&&n.dataset.themePick===q.theme));for(let n of document.querySelectorAll("[data-viewer]"))n.setAttribute("aria-pressed",String(n.dataset.viewer===q.viewer));for(let n of document.querySelectorAll("[data-width]"))n.setAttribute("aria-pressed",String(n.dataset.width===q.width))}var a0={desktop:1280,tablet:768,phone:375};function ol(){let e=we("pv-fit"),t=we("pv-zoom"),n=e.parentElement,o=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),s=Math.max(200,n.clientWidth-o),r=q.width==="desktop"?Math.max(s,a0.desktop):a0[q.width],i=s<r,a=i&&!q.zoom?s/r:1,l=Math.round(innerHeight*(sl.matches?.42:.8));for(let c of ho.all())c.style.width=`${r}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(s,r*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",i&&q.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(q.zoom)),t.textContent=q.zoom?"Fit to screen":"Zoom in"}var l0,Zv=()=>{clearTimeout(l0),l0=setTimeout(()=>{Jn()},180)};async function Gv(){let[e,t,n,o]=await Promise.all([No("specs.json"),No("parts.json"),No("fonts.json"),No("library.json")]);ft=o,ir=e,ho=new Qa(we("pv-fit"),we("pv-frame"),_v,o0);let s=we("pv-spec");for(let b of e)s.append(Object.assign(document.createElement("option"),{value:b.id,textContent:b.name}));e.length===1&&(s.hidden=!0,s.previousElementSibling?.removeAttribute("for"),Object.assign(we("pv-base"),{hidden:!1,textContent:e[0].name})),q.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(q.theme="dark");let r=Mg(we("pv-tune"),{parts:t,lib:ft,dispatch(b){Qn=null;let v=wn().dispatch(b);return v.ok&&v.notes.length&&Rt(v.notes.join(". ")+"."),v},fonts:n.groups,spec:On,theme:()=>{let b=On().tokens.themes;return b[q.theme]||(q.theme=b.light?"light":"dark"),q.theme},extra:()=>q.extra,viewExtra(b){q.extra=b,r.redraw(),Jn()},change(b,v){Qn=null,wn().look("panel",b),v?r.redraw():r.refresh(),Zv()},fieldRoles:()=>Ed,picked:()=>q.selected,splitParts:b=>Rv(b).map(v=>Jt[v]),splitPiece:b=>{let v=f0(b);if(!v)return;ar();let k=wn().dispatch({t:"split",piece:v});k.ok||(Rt(k.reason),r.redraw())},selectPiece(b){ho.post({t:"select",ref:{piece:b}})},pick(b){if(!b){ar(),ho.post({t:"select",ref:null}),r.redraw();return}let v=q.selected;if(v?.address===b){r.redraw();return}let k=v?v.parents.findIndex(C=>C.address===b):-1;v&&k>=0?q.selected={address:b,name:v.parents[k].name,parents:v.parents.slice(k+1),now:{...v.now,padX:0,padY:0,radius:0,color:"",background:""},seen:v.parents[k].seen,phone:v.phone}:q.selected={address:b,name:b0(b),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:q.width==="phone"},q.selectedRef={address:b},ho.post({t:"select",ref:{address:b}}),r.redraw()},showColor(b,v){Qn={hex:b,kind:v,pages:["index","topic","profile","forum","members"].filter(k=>k!==q.page)},o0()},showPage(b){q.page!==b&&(q.page=b,q.scroll=null,Jn())},reset(){bd()}});il=()=>r.redraw(),d0=new el(we("pv-add"),we("pv-drawer"),{spec:On,lib:()=>ft,page:()=>q.page,phone:()=>q.width==="phone"||sl.matches,stage:()=>ho,componentName:(b,v)=>b==="wrapper"?"Header and menu":g0[b.split(":")[1]??""]??rd[v],arm:(b,v,k)=>zo=b?{entry:b,...v?{block:v}:{},...k?{settings:k}:{}}:null}),bd=()=>{let b=ze.spec??(ir.find(v=>v.id===q.spec)??ir[0]).spec;wn().load(b),tl()},we("pv-back").addEventListener("click",()=>bd()),addEventListener("keydown",b=>{b.key==="Escape"&&q.selected&&!b.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&ho.post({t:"step",key:"Escape"})});let i=()=>r.redraw();ze.member=await Zg();let a=new URLSearchParams(location.search).get("skin"),l=Jg();if(ze.member){await Sd().catch(()=>{});let b=a??l?.savedId;if(b&&ze.list.some(v=>v.id===b)){await t0(b,i);let v=l&&l.savedId===b?yd(l.spec):null;l&&v&&(wn().load(v),we("pv-name").value=l.name,Rt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!ze.id&&l&&!l.savedId&&ir.some(b=>b.id===l.base)?yd(l.spec):null;l&&c&&(q.spec=l.base,s.value=l.base,wn().load(c,!0),we("pv-name").value=l.name,Rt(ze.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),rl(),we("pv-name").addEventListener("input",kd),we("pv-save").addEventListener("click",()=>{n0(!1)}),we("pv-save-new").addEventListener("click",()=>{n0(!0)}),we("pv-saved").addEventListener("change",b=>{let v=b.target.value;v&&t0(v,i)}),we("pv-delete").addEventListener("click",async()=>{let b=we("pv-name").value||"this skin";if(!(!ze.id||!confirm(`Delete ${b}? This can't be undone.`))){try{await Kg(ze.id),ze.id="",ze.spec=null,history.replaceState(null,"",location.pathname),await Sd(),kd(),Rt(`Deleted ${b}. What's on screen stays until you leave or press Undo all changes.`)}catch(v){Rt(v.message)}rl()}}),we("pv-zoom").addEventListener("click",()=>{q.zoom=!q.zoom,ol()}),new ResizeObserver(()=>ol()).observe(we("pv-fit").parentElement);let p=()=>ol();sl.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=we("pv-a11y-btn"),f=we("pv-a11y-menu");for(let b of f.querySelectorAll("input[data-a11y]")){let v=b.dataset.a11y;b.checked=!!u[v],document.body.classList.toggle(`pv-${v}`,b.checked),b.addEventListener("change",()=>{u[v]=b.checked,document.body.classList.toggle(`pv-${v}`,b.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let m=b=>{f.hidden=!b,h.setAttribute("aria-expanded",String(b))};h.addEventListener("click",()=>{m(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",b=>{b.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",b=>{!f.hidden&&!b.target.closest?.(".pv-a11y")&&m(!1)});let g="musewith-preview-tips";try{we("pv-tips").hidden=localStorage.getItem(g)==="seen"}catch{we("pv-tips").hidden=!1}we("pv-tips-ok").addEventListener("click",()=>{we("pv-tips").hidden=!0;try{localStorage.setItem(g,"seen")}catch{}});let w=b=>b?wn().undo():wn().redo();we("pv-undo").addEventListener("click",()=>w(!0)),we("pv-redo").addEventListener("click",()=>w(!1));let y=b=>{if(!(b.ctrlKey||b.metaKey))return!1;let v=b.key.toLowerCase();if(v==="z")w(!b.shiftKey);else if(v==="y")w(!1);else return!1;return!0};addEventListener("keydown",b=>{let v=b.target;v&&(v.closest("input, textarea, [contenteditable]")||v.tagName==="WA-INPUT")||y(b)&&b.preventDefault()}),p0=y,$d(),h0=()=>{if(r.redraw(),we("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let b=document.querySelector(".tune-inspect h3");b&&(b.tabIndex=-1,b.focus())}},s.addEventListener("change",()=>{q.spec=s.value,q.scroll=null,r.redraw(),Jn()}),document.addEventListener("click",b=>{let v=b.target.closest(".pv-tools button, .pv-framebar button");if(v){if(v.dataset.page)q.page=v.dataset.page,q.scroll=null;else if(v.dataset.themePick)q.theme=v.dataset.themePick,q.extra=null;else if(v.dataset.viewer)q.viewer=v.dataset.viewer;else if(v.dataset.width)q.width=v.dataset.width,q.zoom=!1;else return;r.redraw(),Jn()}}),await Jn(),r.redraw()}Gv().catch(e=>{console.error(e),u0("The builder didn't load. Please refresh the page and try again.")});})();
